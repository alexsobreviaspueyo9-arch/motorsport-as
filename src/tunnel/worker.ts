/// <reference lib="webworker" />
// Corre la simulación del túnel fuera del hilo de la página y manda un fotograma cada ~33 ms.
import { Lbm } from "./lbm";
import { rasterize, type WingParams } from "./geometry";

import { GRID } from "./config";

export type ToWorker =
  | { type: "wing"; wing: WingParams }
  | { type: "reset" }
  | { type: "pause"; paused: boolean }
  | { type: "sweep"; from: number; to: number; step: number };

export interface Frame {
  type: "frame";
  ux: Float32Array;
  uy: Float32Array;
  rho: Float32Array;
  steps: number;
  /** Coeficientes medios (carga + = hacia el suelo si el alerón está invertido; + = hacia arriba si no) */
  cl: number;
  cd: number;
  settled: boolean;
}
export type FromWorker =
  | Frame
  | { type: "solid"; solid: Uint8Array; shapes: [number, number][][]; x0: number; y0: number }
  | { type: "sweepPoint"; aoa: number; cl: number; cd: number }
  | { type: "sweepDone" }
  | { type: "unstable" };

const post = (m: FromWorker, transfer: Transferable[] = []) => (self as DedicatedWorkerGlobalScope).postMessage(m, transfer);

const sim = new Lbm({ nx: GRID.nx, ny: GRID.ny, u0: GRID.u0, nu: GRID.nu, movingGround: false });
let wing: WingParams | null = null;
let paused = false;
// Media de fuerzas desde el último cambio (se descartan los primeros pasos, mientras el flujo se adapta)
const SETTLE = 1800;
let sinceChange = 0, sumL = 0, sumD = 0, count = 0;
let sweep: { list: number[]; i: number } | null = null;

function applyWing(w: WingParams) {
  // Cambios grandes (suelo, invertir) arrancan el flujo de cero: cambiar las paredes con el aire en marcha lo desestabiliza
  const restart = !wing || wing.ground !== w.ground || wing.inverted !== w.inverted;
  wing = w;
  sim.movingGround = w.ground;
  const r = rasterize(w, GRID.nx, GRID.ny, GRID.chord);
  sim.setSolid(r.solid);
  if (restart) sim.reset();
  sinceChange = sumL = sumD = count = 0;
  post({ type: "solid", solid: r.solid.slice(), shapes: r.shapes, x0: r.place.x0, y0: r.place.y0 });
}

function coeffs() {
  const q = 0.5 * GRID.u0 * GRID.u0 * GRID.chord;
  // fy de la malla va hacia abajo: con el alerón invertido es carga; sin invertir, la sustentación es hacia arriba
  const sign = wing?.inverted ? 1 : -1;
  return count ? { cl: (sign * sumL) / count / q, cd: sumD / count / q } : { cl: NaN, cd: NaN };
}

self.onmessage = (e: MessageEvent<ToWorker>) => {
  const m = e.data;
  if (m.type === "wing") {
    sweep = null;
    applyWing(m.wing);
  } else if (m.type === "reset") {
    sim.reset();
    sinceChange = sumL = sumD = count = 0;
  } else if (m.type === "pause") paused = m.paused;
  else if (m.type === "sweep" && wing) {
    const list: number[] = [];
    for (let a = m.from; a <= m.to + 1e-9; a += m.step) list.push(+a.toFixed(2));
    sweep = { list, i: 0 };
    applyWing({ ...wing, aoa: list[0] });
  }
};

function tick() {
  if (!paused && wing) {
    const t0 = performance.now();
    while (performance.now() - t0 < 25) {
      sim.step();
      sinceChange++;
      if (sinceChange > SETTLE) {
        sumL += sim.fy;
        sumD += sim.fx;
        count++;
      }
      if (sweep && count >= 1000) {
        const c = coeffs();
        post({ type: "sweepPoint", aoa: sweep.list[sweep.i], cl: c.cl, cd: c.cd });
        sweep.i++;
        if (sweep.i >= sweep.list.length) {
          sweep = null;
          post({ type: "sweepDone" });
        } else applyWing({ ...wing, aoa: sweep.list[sweep.i] });
      }
    }
    if (sim.unstable()) {
      post({ type: "unstable" });
      sim.reset();
      sinceChange = sumL = sumD = count = 0;
      setTimeout(tick, 8);
      return;
    }
    const c = coeffs();
    const ux = sim.ux.slice(), uy = sim.uy.slice(), rho = sim.rho.slice();
    post({ type: "frame", ux, uy, rho, steps: sim.steps, cl: c.cl, cd: c.cd, settled: count > 300 }, [ux.buffer, uy.buffer, rho.buffer]);
  }
  setTimeout(tick, 8);
}
tick();
