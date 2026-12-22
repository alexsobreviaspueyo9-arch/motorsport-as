// Geometría del túnel: perfiles NACA de 4 dígitos, flap opcional y rasterizado a la malla.

export interface WingParams {
  /** Curvatura máxima (% de la cuerda), primer dígito NACA */
  camber: number;
  /** Posición de la curvatura máxima (décimas de cuerda), segundo dígito */
  camberPos: number;
  /** Grosor máximo (% de la cuerda), últimos dos dígitos */
  thickness: number;
  /** Ángulo de ataque (°). + = el borde de ataque apunta hacia arriba (en un alerón invertido, hacia abajo) */
  aoa: number;
  /** Flap: 0 = sin flap */
  flapChord: number; // fracción de la cuerda principal
  flapAngle: number; // ° extra respecto al principal
  /** Alerón invertido como en un F1: la curvatura empuja hacia el suelo */
  inverted: boolean;
  /** Efecto suelo: suelo móvil abajo y altura del punto más bajo del alerón (fracción de la cuerda) */
  ground: boolean;
  rideHeight: number;
}

export const DEFAULT_WING: WingParams = {
  camber: 4,
  camberPos: 4,
  thickness: 12,
  aoa: 10,
  flapChord: 0,
  flapAngle: 20,
  inverted: true,
  ground: false,
  rideHeight: 0.3,
};

type Pt = [number, number];

/** Contorno de un NACA 4 dígitos con cuerda 1, borde de ataque en (0,0), y hacia arriba */
export function nacaOutline(camber: number, camberPos: number, thickness: number, n = 80): Pt[] {
  const m = camber / 100, p = Math.max(0.1, camberPos / 10), t = thickness / 100;
  const upper: Pt[] = [], lower: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const beta = (Math.PI * i) / n;
    const x = (1 - Math.cos(beta)) / 2; // más puntos en los bordes
    const yt = 5 * t * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1036 * x ** 4);
    let yc = 0, dyc = 0;
    if (m > 0) {
      if (x < p) {
        yc = (m / (p * p)) * (2 * p * x - x * x);
        dyc = ((2 * m) / (p * p)) * (p - x);
      } else {
        yc = (m / ((1 - p) ** 2)) * (1 - 2 * p + 2 * p * x - x * x);
        dyc = ((2 * m) / ((1 - p) ** 2)) * (p - x);
      }
    }
    const th = Math.atan(dyc);
    upper.push([x - yt * Math.sin(th), yc + yt * Math.cos(th)]);
    lower.push([x + yt * Math.sin(th), yc - yt * Math.cos(th)]);
  }
  return [...upper, ...lower.reverse()];
}

/** Gira un contorno alrededor de (cx, cy) un ángulo en grados (+ = sentido antihorario, nariz arriba) */
function rotate(pts: Pt[], deg: number, cx: number, cy: number): Pt[] {
  const a = (-deg * Math.PI) / 180; // nariz arriba con el flujo hacia +x = giro horario visto con y hacia arriba
  const c = Math.cos(a), s = Math.sin(a);
  return pts.map(([x, y]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]);
}

/** Contornos (en cuerdas) del alerón completo: principal y flap, con y hacia arriba */
export function wingShapes(w: WingParams): Pt[][] {
  const main = nacaOutline(w.camber, w.camberPos, w.thickness);
  const shapes: Pt[][] = [];
  const mainChord = w.flapChord > 0 ? 1 - w.flapChord * 0.85 : 1;
  const scaled = main.map(([x, y]) => [x * mainChord, y * mainChord] as Pt);
  shapes.push(scaled);
  if (w.flapChord > 0) {
    const fc = w.flapChord;
    // Flap: mismo perfil, más fino, con su borde de ataque bajo el borde de salida principal (deja una ranura)
    const flap = nacaOutline(w.camber, w.camberPos, Math.max(12, w.thickness)).map(([x, y]) => [x * fc, y * fc] as Pt);
    const lx = mainChord - 0.06, ly = -0.04;
    const placed = rotate(
      flap.map(([x, y]) => [x + lx, y + ly] as Pt),
      w.flapAngle, // + = borde de salida del flap hacia abajo: más curvatura total, más carga
      lx,
      ly
    );
    shapes.push(placed);
  }
  // Ángulo de ataque del conjunto, alrededor del cuarto de cuerda
  let out = shapes.map((s) => rotate(s, w.aoa, 0.25, 0));
  if (w.inverted) out = out.map((s) => s.map(([x, y]) => [x, -y] as Pt));
  return out;
}

function inside(pt: Pt, poly: Pt[]): boolean {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > pt[1] !== yj > pt[1] && pt[0] < ((xj - xi) * (pt[1] - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

export interface Placement {
  /** Malla */
  nx: number;
  ny: number;
  /** Cuerda en celdas */
  chord: number;
  /** Borde de ataque (celdas) */
  x0: number;
  y0: number;
}

/** Coloca el alerón en la malla (y de la malla hacia abajo) y devuelve la máscara de sólidos */
export function rasterize(w: WingParams, nx: number, ny: number, chord: number): { solid: Uint8Array; place: Placement; shapes: Pt[][] } {
  const shapes = wingShapes(w);
  const all = shapes.flat();
  const minY = Math.min(...all.map((p) => p[1]));
  const maxY = Math.max(...all.map((p) => p[1]));
  const x0 = Math.round(nx * 0.22);
  // Sin suelo: centrado. Con suelo: el punto más bajo a rideHeight cuerdas del suelo (fila ny-1)
  const y0 = w.ground ? ny - 1 - w.rideHeight * chord + minY * chord : ny / 2 + ((maxY + minY) / 2) * chord;
  const solid = new Uint8Array(nx * ny);
  const toCell = ([x, y]: Pt): Pt => [x0 + x * chord, y0 - y * chord];
  for (const s of shapes) {
    const poly = s.map(toCell);
    const xs = poly.map((p) => p[0]), ys = poly.map((p) => p[1]);
    const xa = Math.max(0, Math.floor(Math.min(...xs))), xb = Math.min(nx - 1, Math.ceil(Math.max(...xs)));
    const ya = Math.max(0, Math.floor(Math.min(...ys))), yb = Math.min(ny - 1, Math.ceil(Math.max(...ys)));
    for (let y = ya; y <= yb; y++) for (let x = xa; x <= xb; x++) if (inside([x + 0.5, y + 0.5], poly)) solid[y * nx + x] = 1;
    // El contorno también es sólido: así los bordes de salida finos no se pierden al pasar a celdas
    for (let i = 0; i < poly.length; i++) {
      const [ax, ay] = poly[i], [bx, by] = poly[(i + 1) % poly.length];
      const steps = Math.ceil(Math.hypot(bx - ax, by - ay) * 2) + 1;
      for (let t = 0; t <= steps; t++) {
        const x = Math.floor(ax + ((bx - ax) * t) / steps), y = Math.floor(ay + ((by - ay) * t) / steps);
        if (x >= 0 && x < nx && y >= 0 && y < ny) solid[y * nx + x] = 1;
      }
    }
  }
  return { solid, place: { nx, ny, chord, x0, y0 }, shapes };
}
