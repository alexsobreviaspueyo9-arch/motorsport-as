// Líneas de corriente: curvas tangentes a la velocidad, integradas (RK2) sobre el campo de la malla.

/** Mapa de color «turbo» (azul → verde → amarillo → rojo), el estándar visual de los programas de CFD */
export function turbo(t: number): [number, number, number] {
  t = Math.min(1, Math.max(0, t));
  const r = 0.13572138 + t * (4.6153926 + t * (-42.66032258 + t * (132.13108234 + t * (-152.94239396 + t * 59.28637943))));
  const g = 0.09140261 + t * (2.19418839 + t * (4.84296658 + t * (-14.18503333 + t * (4.27729857 + t * 2.82956604))));
  const b = 0.1066733 + t * (12.64194608 + t * (-60.58204836 + t * (110.36276771 + t * (-89.90310912 + t * 27.34824973))));
  return [Math.round(255 * Math.min(1, Math.max(0, r))), Math.round(255 * Math.min(1, Math.max(0, g))), Math.round(255 * Math.min(1, Math.max(0, b)))];
}

export interface Field {
  nx: number;
  ny: number;
  ux: Float32Array;
  uy: Float32Array;
  solid: Uint8Array | null;
}

/** Una línea: puntos (x, y en celdas) y la velocidad en cada uno */
export interface Streamline {
  x: Float32Array;
  y: Float32Array;
  v: Float32Array;
  n: number;
}

function sample(f: Field, x: number, y: number, out: [number, number]): boolean {
  const { nx, ny, ux, uy, solid } = f;
  const gx = x - 0.5, gy = y - 0.5;
  const i = Math.floor(gx), j = Math.floor(gy);
  if (i < 0 || j < 0 || i >= nx - 1 || j >= ny - 1) return false;
  const k = j * nx + i;
  if (solid && (solid[k] || solid[k + 1] || solid[k + nx] || solid[k + nx + 1])) {
    // Junto al sólido: si la celda que contiene el punto es sólida, se para
    if (solid[Math.floor(y) * nx + Math.floor(x)]) return false;
  }
  const fx = gx - i, fy = gy - j;
  const a = (1 - fx) * (1 - fy), b = fx * (1 - fy), c = (1 - fx) * fy, d = fx * fy;
  out[0] = a * ux[k] + b * ux[k + 1] + c * ux[k + nx] + d * ux[k + nx + 1];
  out[1] = a * uy[k] + b * uy[k + 1] + c * uy[k + nx] + d * uy[k + nx + 1];
  return true;
}

/** Integra líneas desde semillas en la entrada (izquierda), con paso de `h` celdas */
export function traceStreamlines(f: Field, seeds: number[], h = 0.8, maxSteps = 1400): Streamline[] {
  const v1: [number, number] = [0, 0], v2: [number, number] = [0, 0];
  const lines: Streamline[] = [];
  for (const sy of seeds) {
    const X = new Float32Array(maxSteps), Y = new Float32Array(maxSteps), V = new Float32Array(maxSteps);
    let x = 1.0, y = sy, n = 0;
    for (; n < maxSteps; n++) {
      if (!sample(f, x, y, v1)) break;
      const s1 = Math.hypot(v1[0], v1[1]);
      if (!(s1 >= 1e-5)) break; // también corta si es NaN
      X[n] = x;
      Y[n] = y;
      V[n] = s1;
      const mx = x + (0.5 * h * v1[0]) / s1, my = y + (0.5 * h * v1[1]) / s1;
      if (!sample(f, mx, my, v2)) break;
      const s2 = Math.hypot(v2[0], v2[1]);
      if (!(s2 >= 1e-5)) break;
      x += (h * v2[0]) / s2;
      y += (h * v2[1]) / s2;
    }
    if (n > 1) lines.push({ x: X, y: Y, v: V, n });
  }
  return lines;
}

/** Semillas: más densas alrededor del alerón (yc ± banda), y algunas por el resto */
export function makeSeeds(ny: number, yc: number, band: number, dense = 70, sparse = 16): number[] {
  const s: number[] = [];
  for (let i = 0; i < dense; i++) s.push(yc - band + (2 * band * (i + 0.5)) / dense);
  for (let i = 0; i < sparse; i++) {
    const y = 1 + ((ny - 2) * (i + 0.5)) / sparse;
    if (Math.abs(y - yc) > band) s.push(y);
  }
  return s.filter((y) => y > 1 && y < ny - 1);
}
