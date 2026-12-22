// Cálculos del visor: llevar vueltas a una rejilla común de distancia y calcular el delta de tiempo.
import type { LapMessage } from "./lap";

/** Distancia monótona (la de la vuelta puede tener pequeños retrocesos por ruido) */
function monotonic(d: number[]): number[] {
  const out = new Array<number>(d.length);
  let m = -Infinity;
  for (let i = 0; i < d.length; i++) out[i] = m = Math.max(m, d[i]);
  return out;
}

/** Interpola y(x) con x creciente; fuera de rango, el extremo */
function interp(xs: number[], ys: number[], x: number, hint: { i: number }): number {
  let i = hint.i;
  while (i < xs.length - 2 && xs[i + 1] < x) i++;
  hint.i = i;
  const x0 = xs[i], x1 = xs[i + 1];
  if (x <= x0) return ys[i];
  if (x >= x1) return ys[i + 1];
  return ys[i] + ((ys[i + 1] - ys[i]) * (x - x0)) / (x1 - x0);
}

/** Valor previo (canales discretos como la marcha) */
function hold(xs: number[], ys: number[], x: number, hint: { i: number }): number {
  let i = hint.i;
  while (i < xs.length - 1 && xs[i + 1] <= x) i++;
  hint.i = i;
  return ys[i];
}

export const DISCRETE = new Set(["gear", "sector"]);

export interface Aligned {
  dist: number[];
  /** Por vuelta: canal → valores sobre `dist` */
  laps: Record<string, number[]>[];
  /** Tiempo de B menos tiempo de A en cada distancia (s); + = B pierde */
  delta: number[] | null;
}

/** Lleva 1 o 2 vueltas a una rejilla común de distancia (paso en m) */
export function align(laps: LapMessage[], channels: string[], stepM = 2): Aligned {
  const dists = laps.map((l) => monotonic(l.channels.lapDist));
  const end = Math.min(...dists.map((d) => d[d.length - 1]));
  const start = Math.max(...dists.map((d) => d[0]));
  const dist: number[] = [];
  for (let x = Math.ceil(start); x <= end; x += stepM) dist.push(x);
  const out = laps.map((lap, k) => {
    const res: Record<string, number[]> = {};
    for (const name of [...channels, "t", "x", "z"]) {
      const ys = lap.channels[name];
      if (!ys) continue;
      const hint = { i: 0 };
      const f = DISCRETE.has(name) ? hold : interp;
      res[name] = dist.map((x) => f(dists[k], ys, x, hint));
    }
    return res;
  });
  const delta = out.length === 2 ? dist.map((_, i) => (out[1].t[i] - out[0].t[i]) / 1000) : null;
  return { dist, laps: out, delta };
}

export interface Loss {
  fromM: number;
  toM: number;
  seconds: number;
}

/** Los tramos (de `windowM` metros) donde el delta más crece: dónde B pierde más tiempo frente a A */
export function biggestLosses(dist: number[], delta: number[], windowM = 200, count = 3): Loss[] {
  const step = dist[1] - dist[0] || 1;
  const w = Math.max(1, Math.round(windowM / step));
  const cands: Loss[] = [];
  for (let i = 0; i + w < dist.length; i++) cands.push({ fromM: dist[i], toM: dist[i + w], seconds: delta[i + w] - delta[i] });
  cands.sort((a, b) => b.seconds - a.seconds);
  const picked: Loss[] = [];
  for (const c of cands) {
    if (c.seconds <= 0.005 || picked.length >= count) break;
    if (picked.every((p) => c.toM <= p.fromM || c.fromM >= p.toM)) picked.push(c);
  }
  return picked;
}
