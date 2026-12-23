// Túnel de viento 2D: Lattice Boltzmann D2Q9 (BGK). Unidades de malla: celda = 1, paso = 1, densidad ~ 1.
// Entrada a la izquierda con velocidad u0, salida libre a la derecha, paredes arriba/abajo deslizantes
// (o suelo móvil abajo para el efecto suelo). Fuerzas sobre el sólido por intercambio de momento.

const CX = [0, 1, 0, -1, 0, 1, -1, -1, 1];
const CY = [0, 0, 1, 0, -1, 1, 1, -1, -1]; // y de la malla hacia abajo
const W = [4 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 36, 1 / 36, 1 / 36, 1 / 36];
const OPP = [0, 3, 4, 1, 2, 7, 8, 5, 6];
/** Dirección reflejada en una pared horizontal (cambia el signo de cy) */
const REFL_Y = [0, 1, 4, 3, 2, 8, 7, 6, 5];

export interface LbmOptions {
  nx: number;
  ny: number;
  u0: number;
  /** Viscosidad cinemática de malla */
  nu: number;
  /** Suelo móvil (fila ny-1) a la velocidad del aire, como la pista bajo el coche */
  movingGround: boolean;
}

export class Lbm {
  readonly nx: number;
  readonly ny: number;
  readonly n: number;
  u0: number;
  omega: number;
  movingGround: boolean;
  solid: Uint8Array;
  private f: Float32Array;
  private g: Float32Array;
  readonly rho: Float32Array;
  readonly ux: Float32Array;
  readonly uy: Float32Array;
  /** Fuerza sobre el sólido en el último paso (unidades de malla; y hacia abajo) */
  fx = 0;
  fy = 0;
  steps = 0;
  /** 1 = celda interior de fluido con sus 8 vecinas de fluido dentro de la malla (camino rápido) */
  private simple: Uint8Array;
  private fin = new Float64Array(9);
  private feqBuf = new Float64Array(9);
  /** Constante de Smagorinsky */
  cs = 0.18;
  /** Columnas de la zona de esponja a la salida */
  sponge = 40;

  constructor(o: LbmOptions) {
    this.nx = o.nx;
    this.ny = o.ny;
    this.n = o.nx * o.ny;
    this.u0 = o.u0;
    this.omega = 1 / (3 * o.nu + 0.5);
    this.movingGround = o.movingGround;
    this.solid = new Uint8Array(this.n);
    this.f = new Float32Array(9 * this.n);
    this.g = new Float32Array(9 * this.n);
    this.rho = new Float32Array(this.n);
    this.ux = new Float32Array(this.n);
    this.uy = new Float32Array(this.n);
    this.simple = new Uint8Array(this.n);
    this.computeSimple();
    this.reset();
  }

  private computeSimple(): void {
    const { nx, ny, solid } = this;
    for (let y = 0; y < ny; y++)
      for (let x = 0; x < nx; x++) {
        const k = y * nx + x;
        let ok = x > 0 && x < nx - 1 && y > 0 && y < ny - 1 && !solid[k];
        if (ok) for (let i = 1; i < 9 && ok; i++) if (solid[(y - CY[i]) * nx + x - CX[i]]) ok = false;
        this.simple[k] = ok ? 1 : 0;
      }
  }

  private feq(i: number, rho: number, ux: number, uy: number): number {
    const cu = 3 * (CX[i] * ux + CY[i] * uy);
    return W[i] * rho * (1 + cu + 0.5 * cu * cu - 1.5 * (ux * ux + uy * uy));
  }

  reset(): void {
    for (let k = 0; k < this.n; k++) {
      const u = this.solid[k] ? 0 : this.u0;
      for (let i = 0; i < 9; i++) this.f[i * this.n + k] = this.feq(i, 1, u, 0);
      this.rho[k] = 1;
      this.ux[k] = u;
      this.uy[k] = 0;
    }
    this.steps = 0;
  }

  setSolid(solid: Uint8Array): void {
    this.solid = solid;
    // Las celdas que pasan a sólido pierden su fluido; las que dejan de serlo arrancan en equilibrio
    for (let k = 0; k < this.n; k++) {
      if (solid[k]) {
        this.ux[k] = this.uy[k] = 0;
        this.rho[k] = 1;
      }
    }
    this.computeSimple();
  }

  step(): void {
    const { nx, ny, n, f, g, solid, omega, u0 } = this;
    const fin = this.fin;
    const feq = this.feqBuf;
    const tau0 = 1 / omega;
    const smag = 18 * Math.SQRT2 * this.cs * this.cs;
    let fx = 0, fy = 0;
    const inflow = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => this.feq(i, 1, u0, 0));
    for (let y = 0; y < ny; y++) {
      for (let x = 0; x < nx; x++) {
        const k = y * nx + x;
        if (solid[k]) continue;
        if (this.simple[k]) {
          // Camino rápido: interior sin paredes ni sólidos alrededor, todo desenrollado
          const f0 = f[k], f1 = f[n + k - 1], f2 = f[2 * n + k - nx], f3 = f[3 * n + k + 1], f4 = f[4 * n + k + nx];
          const f5 = f[5 * n + k - nx - 1], f6 = f[6 * n + k - nx + 1], f7 = f[7 * n + k + nx + 1], f8 = f[8 * n + k + nx - 1];
          const rho = f0 + f1 + f2 + f3 + f4 + f5 + f6 + f7 + f8;
          const ir = 1 / rho;
          const ux = (f1 - f3 + f5 - f6 - f7 + f8) * ir;
          const uy = (f2 - f4 + f5 + f6 - f7 - f8) * ir;
          this.rho[k] = rho;
          this.ux[k] = ux;
          this.uy[k] = uy;
          const usq = 1.5 * (ux * ux + uy * uy);
          const r9 = rho * (4 / 9), r1 = rho / 9, r36 = rho / 36;
          const cx = 3 * ux, cy = 3 * uy, cp = 3 * (ux + uy), cm = 3 * (uy - ux);
          const e0 = r9 * (1 - usq);
          const e1 = r1 * (1 + cx + 0.5 * cx * cx - usq), e3 = r1 * (1 - cx + 0.5 * cx * cx - usq);
          const e2 = r1 * (1 + cy + 0.5 * cy * cy - usq), e4 = r1 * (1 - cy + 0.5 * cy * cy - usq);
          const e5 = r36 * (1 + cp + 0.5 * cp * cp - usq), e7 = r36 * (1 - cp + 0.5 * cp * cp - usq);
          const e6 = r36 * (1 + cm + 0.5 * cm * cm - usq), e8 = r36 * (1 - cm + 0.5 * cm * cm - usq);
          const d1 = f1 - e1, d2 = f2 - e2, d3 = f3 - e3, d4 = f4 - e4, d5 = f5 - e5, d6 = f6 - e6, d7 = f7 - e7, d8 = f8 - e8;
          const diag = d5 + d6 + d7 + d8;
          const pxx = d1 + d3 + diag, pyy = d2 + d4 + diag, pxy = d5 - d6 + d7 - d8;
          const qn = Math.sqrt(2 * (pxx * pxx + pyy * pyy + 2 * pxy * pxy));
          const om = 2 / (tau0 + Math.sqrt(tau0 * tau0 + smag * qn * ir));
          g[k] = f0 + om * (e0 - f0);
          g[n + k] = f1 - om * d1;
          g[2 * n + k] = f2 - om * d2;
          g[3 * n + k] = f3 - om * d3;
          g[4 * n + k] = f4 - om * d4;
          g[5 * n + k] = f5 - om * d5;
          g[6 * n + k] = f6 - om * d6;
          g[7 * n + k] = f7 - om * d7;
          g[8 * n + k] = f8 - om * d8;
          continue;
        } else {
        // Propagación (pull): cada población viene de la celda vecina en sentido contrario
        for (let i = 0; i < 9; i++) {
          let sx = x - CX[i];
          const sy = y - CY[i];
          if (sx < 0) {
            fin[i] = inflow[i];
            continue;
          }
          if (sx >= nx) sx = nx - 1; // salida: gradiente nulo
          if (sy < 0) {
            // Techo deslizante: la población entra reflejada
            fin[i] = f[REFL_Y[i] * n + y * nx + sx];
            continue;
          }
          if (sy >= ny) {
            if (this.movingGround) {
              // Suelo móvil (rebote con velocidad de pared u0)
              const j = OPP[i];
              fin[i] = f[j * n + k] + 6 * W[i] * CX[i] * u0;
            } else fin[i] = f[REFL_Y[i] * n + y * nx + sx];
            continue;
          }
          const s = sy * nx + sx;
          if (solid[s]) {
            // Rebote en el sólido: vuelve la población que salió hacia él; el sólido recibe 2·f·c
            const j = OPP[i];
            const fj = f[j * n + k];
            fin[i] = fj;
            fx += 2 * fj * CX[j];
            fy += 2 * fj * CY[j];
            continue;
          }
          fin[i] = f[i * n + s];
        }
        }
        // Colisión BGK con modelo de Smagorinsky (LES): sube la viscosidad local donde el flujo se corta mucho,
        // lo que permite números de Reynolds más altos sin que la simulación explote
        let rho = 0, mx = 0, my = 0;
        for (let i = 0; i < 9; i++) {
          rho += fin[i];
          mx += fin[i] * CX[i];
          my += fin[i] * CY[i];
        }
        const ux = mx / rho, uy = my / rho;
        this.rho[k] = rho;
        this.ux[k] = ux;
        this.uy[k] = uy;
        const usq = 1.5 * (ux * ux + uy * uy);
        let pxx = 0, pyy = 0, pxy = 0;
        for (let i = 0; i < 9; i++) {
          const cu = 3 * (CX[i] * ux + CY[i] * uy);
          const eq = W[i] * rho * (1 + cu + 0.5 * cu * cu - usq);
          feq[i] = eq;
          const d = fin[i] - eq;
          pxx += CX[i] * CX[i] * d;
          pyy += CY[i] * CY[i] * d;
          pxy += CX[i] * CY[i] * d;
        }
        const qn = Math.sqrt(2 * (pxx * pxx + pyy * pyy + 2 * pxy * pxy));
        const tau = 0.5 * (tau0 + Math.sqrt(tau0 * tau0 + smag * qn / rho));
        const om = 1 / tau;
        for (let i = 0; i < 9; i++) g[i * n + k] = fin[i] + om * (feq[i] - fin[i]);
      }
    }
    // Zona de esponja a la salida: relaja el flujo hacia la corriente libre para que las ondas no reboten hacia el alerón
    const sponge = this.sponge;
    for (let x = nx - sponge; x < nx; x++) {
      const a = 0.1 * ((x - (nx - sponge)) / sponge) ** 2;
      for (let y = 0; y < ny; y++) {
        const k = y * nx + x;
        if (solid[k]) continue;
        for (let i = 0; i < 9; i++) g[i * n + k] += a * (inflow[i] - g[i * n + k]);
      }
    }
    this.f = g;
    this.g = f;
    this.fx = fx;
    this.fy = fy;
    this.steps++;
  }

  /** La simulación se ha vuelto inestable */
  unstable(): boolean {
    for (let k = 0; k < this.n; k += 37) {
      const u = this.ux[k];
      if (!Number.isFinite(u) || Math.abs(u) > 0.5) return true;
    }
    return false;
  }

}
