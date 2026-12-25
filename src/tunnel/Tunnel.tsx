import { useEffect, useRef, useState } from "react";
import { tr } from "../lang";
import { DEFAULT_WING, type WingParams } from "./geometry";
import { GRID } from "./config";
import type { FromWorker, ToWorker } from "./worker";
import { makeSeeds, traceStreamlines, turbo, type Field } from "./streamlines";
import Tunnel3D, { type Scene3DInput } from "./Tunnel3D";

type View = "pressure" | "speed" | "lines" | "3d";
interface SweepRun {
  label: string;
  color: string;
  points: { aoa: number; cl: number; cd: number }[];
}

// Colores (skill dataviz, modo oscuro): presión divergente azul ↔ gris ↔ rojo; velocidad secuencial azul
const DIV_LOW = ["#9dc8f7", "#338ced", "#1b64be"];
const DIV_MID = "#383838";
const DIV_HIGH = ["#a84243", "#eb6263", "#f5a3a3"];
const SEQ = ["#0f2a52", "#0f4a96", "#1b64be", "#257de0", "#519ced", "#84b9f3", "#b6d5f8", "#e6f1fe"];
const RUN_COLORS = ["#338ced", "#e76624", "#00a888"];

const hex = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
function rampLut(stops: string[], n = 256): Uint8Array {
  const c = stops.map(hex);
  const out = new Uint8Array(n * 3);
  for (let i = 0; i < n; i++) {
    const t = (i / (n - 1)) * (c.length - 1);
    const a = Math.floor(t), b = Math.min(c.length - 1, a + 1), f = t - a;
    for (let k = 0; k < 3; k++) out[i * 3 + k] = Math.round(c[a][k] + (c[b][k] - c[a][k]) * f);
  }
  return out;
}
const LUT_P = rampLut([...DIV_LOW, DIV_MID, ...DIV_HIGH]); // azul (baja presión) → gris → rojo (alta)
const LUT_V = rampLut(SEQ);

const N_PARTICLES = 1400;
const VMAX = GRID.u0 * 1.8;
const TURBO_CSS = Array.from({ length: 9 }, (_, i) => `rgb(${turbo(i / 8).join(",")})`).join(",");
const BUCKETS = 32;
const BUCKET_COLORS = Array.from({ length: BUCKETS }, (_, i) => `rgb(${turbo((i + 0.5) / BUCKETS).join(",")})`);

export default function Tunnel() {
  const [wing, setWing] = useState<WingParams>(DEFAULT_WING);
  const [view, setView] = useState<View>("pressure");
  const [particles, setParticles] = useState(true);
  const [paused, setPaused] = useState(false);
  const [coef, setCoef] = useState<{ cl: number; cd: number; settled: boolean; steps: number }>({ cl: NaN, cd: NaN, settled: false, steps: 0 });
  const [runs, setRuns] = useState<SweepRun[]>([]);
  const [sweeping, setSweeping] = useState(false);
  const [warn, setWarn] = useState<string | null>(null);
  const workerRef = useRef<Worker | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const solidRef = useRef<Uint8Array | null>(null);
  const viewRef = useRef(view);
  const fieldRef = useRef<Field | null>(null);
  const shapesRef = useRef<{ shapes: [number, number][][]; x0: number; y0: number; ground: boolean } | null>(null);
  const wingRef = useRef(wing);
  wingRef.current = wing;
  const scene3d = useRef<Scene3DInput>({ field: () => fieldRef.current, shapes: () => shapesRef.current, vmax: VMAX }).current;
  const partRef = useRef(particles);
  viewRef.current = view;
  partRef.current = particles;

  useEffect(() => {
    const w = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
    workerRef.current = w;
    const ctx = canvasRef.current!.getContext("2d")!;
    const { nx, ny } = GRID;
    const img = ctx.createImageData(nx, ny);
    const off = document.createElement("canvas");
    off.width = nx;
    off.height = ny;
    const octx = off.getContext("2d")!;
    const px = new Float32Array(N_PARTICLES), py = new Float32Array(N_PARTICLES);
    const seed = (i: number, anywhere: boolean) => {
      px[i] = anywhere ? Math.random() * nx : Math.random() * 3;
      py[i] = Math.random() * ny;
    };
    for (let i = 0; i < N_PARTICLES; i++) seed(i, true);
    // Presión media en el tiempo: quita las ondas de sonido de la malla y deja el campo que importa
    const pAvg = new Float32Array(nx * ny).fill(1);
    let lastLines = 0;
    // Velocidad media en el tiempo para las líneas de corriente: muestra el flujo medio (como un CFD estacionario)
    const avgUx = new Float32Array(nx * ny).fill(GRID.u0), avgUy = new Float32Array(nx * ny);

    w.onmessage = (e: MessageEvent<FromWorker>) => {
      const m = e.data;
      if (m.type === "solid") {
        solidRef.current = m.solid;
        shapesRef.current = { shapes: m.shapes, x0: m.x0, y0: m.y0, ground: wingRef.current.ground };
      }
      else if (m.type === "unstable") setWarn(tr("La simulación se ha vuelto inestable y se ha reiniciado. Prueba un ángulo menor o más altura.", "The simulation went unstable and was reset. Try a smaller angle or more ride height."));
      else if (m.type === "sweepPoint") {
        setRuns((r) => {
          const copy = r.slice();
          const last = copy[copy.length - 1];
          copy[copy.length - 1] = { ...last, points: [...last.points, { aoa: m.aoa, cl: m.cl, cd: m.cd }] };
          return copy;
        });
      } else if (m.type === "sweepDone") setSweeping(false);
      else if (m.type === "frame") {
        setCoef({ cl: m.cl, cd: m.cd, settled: m.settled, steps: m.steps });
        const solid = solidRef.current;
        for (let k = 0; k < nx * ny; k++) {
          const a = m.ux[k], b = m.uy[k];
          if (!Number.isFinite(a + b)) continue; // un fotograma inestable no debe envenenar la media
          avgUx[k] += 0.06 * (a - avgUx[k]);
          avgUy[k] += 0.06 * (b - avgUy[k]);
        }
        fieldRef.current = { nx, ny, ux: avgUx, uy: avgUy, solid };
        if (viewRef.current === "3d") return;
        if (viewRef.current === "lines") {
          // Trazar las líneas cuesta: como mucho ~6 veces por segundo
          const now = performance.now();
          if (now - lastLines < 160) return;
          lastLines = now;
          drawStreamlines(ctx, canvasRef.current!, fieldRef.current, shapesRef.current);
          lastLines = performance.now();
          return;
        }
        const d = img.data;
        const q = 0.5 * GRID.u0 * GRID.u0;
        for (let k = 0; k < nx * ny; k++) if (Number.isFinite(m.rho[k])) pAvg[k] += 0.15 * (m.rho[k] - pAvg[k]);
        // Referencia: presión media de la corriente libre a la entrada
        let ref = 0;
        for (let y = 0; y < ny; y++) ref += pAvg[y * nx + 2];
        ref /= ny;
        for (let k = 0; k < nx * ny; k++) {
          const o = k * 4;
          if (solid?.[k]) {
            d[o] = d[o + 1] = d[o + 2] = 210;
            d[o + 3] = 255;
            continue;
          }
          let idx: number, lut: Uint8Array;
          if (viewRef.current === "pressure") {
            // Coeficiente de presión Cp = (p − p∞) / q, con p = ρ/3 en la malla; −2..+1 → azul..rojo
            const cp = (pAvg[k] - ref) / 3 / q;
            const t = cp < 0 ? 0.5 + Math.max(-1, cp / 2) * 0.5 : 0.5 + Math.min(1, cp) * 0.5;
            idx = Math.round(t * 255);
            lut = LUT_P;
          } else {
            const v = Math.hypot(m.ux[k], m.uy[k]) / (GRID.u0 * 2);
            idx = Math.round(Math.min(1, v) * 255);
            lut = LUT_V;
          }
          d[o] = lut[idx * 3];
          d[o + 1] = lut[idx * 3 + 1];
          d[o + 2] = lut[idx * 3 + 2];
          d[o + 3] = 255;
        }
        octx.putImageData(img, 0, 0);
        const cv = canvasRef.current!;
        const s = cv.width / nx;
        ctx.imageSmoothingEnabled = true;
        ctx.drawImage(off, 0, 0, cv.width, cv.height);
        if (partRef.current) {
          // Partículas arrastradas por el flujo (dibujadas a la escala del lienzo)
          ctx.fillStyle = viewRef.current === "speed" ? "rgba(10,14,22,0.7)" : "rgba(255,255,255,0.75)";
          for (let i = 0; i < N_PARTICLES; i++) {
            const x = px[i] | 0, y = py[i] | 0;
            const k = y * nx + x;
            if (!(x >= 0 && x < nx && y >= 0 && y < ny) || solid?.[k] || !Number.isFinite(px[i] + py[i])) {
              seed(i, false);
              continue;
            }
            px[i] += m.ux[k] * 40;
            py[i] += m.uy[k] * 40;
            if (px[i] >= nx - 1) seed(i, false);
            ctx.fillRect(px[i] * s, py[i] * s, 1.6, 1.6);
          }
        }
      }
    };
    return () => w.terminate();
  }, []);

  // Cada cambio del alerón va al simulador (sin reiniciar el flujo, que se adapta solo)
  useEffect(() => {
    if (!sweeping) workerRef.current?.postMessage({ type: "wing", wing } satisfies ToWorker);
    setWarn(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wing]);
  useEffect(() => workerRef.current?.postMessage({ type: "pause", paused } satisfies ToWorker), [paused]);

  const set = <K extends keyof WingParams>(k: K, v: WingParams[K]) => setWing((w) => ({ ...w, [k]: v }));
  const naca = `NACA ${wing.camber}${wing.camberPos}${String(wing.thickness).padStart(2, "0")}`;

  function startSweep() {
    const label = `${naca}${wing.flapChord > 0 ? ` + flap ${wing.flapAngle}°` : ""}${wing.ground ? ` · ${tr("suelo", "ground")} ${wing.rideHeight}c` : ""}`;
    setRuns((r) => [...r.slice(-2), { label, color: "", points: [] }].map((x, i) => ({ ...x, color: RUN_COLORS[i] })));
    setSweeping(true);
    workerRef.current?.postMessage({ type: "sweep", from: -4, to: 20, step: 2 } satisfies ToWorker);
  }

  const label = wing.inverted ? tr("Carga (CL hacia el suelo)", "Downforce (CL towards the ground)") : tr("Sustentación CL", "Lift CL");
  const fmt = (v: number, dp = 3) => (Number.isFinite(v) ? v.toFixed(dp) : "—");

  return (
    <main className="card wide tunnel">
      <h1>{tr("Túnel de viento 2D", "2D wind tunnel")}</h1>
      <div className="tunnel-grid">
        <div>
          <canvas
            ref={canvasRef}
            width={1200}
            height={600}
            className="tunnel-canvas"
            style={{ display: view === "3d" ? "none" : "block" }}
            aria-label={tr("Flujo alrededor del alerón", "Flow around the wing")}
          />
          {view === "3d" && <Tunnel3D input={scene3d} />}
          <div className="ramp">
            {view === "lines" || view === "3d" ? (
              <>
                <span>{tr("Velocidad 0", "Speed 0")}</span>
                <div style={{ background: `linear-gradient(to right, ${TURBO_CSS})` }} />
                <span>{(VMAX / GRID.u0).toFixed(1)}× {tr("la del aire libre", "free stream")}</span>
              </>
            ) : view === "pressure" ? (
              <>
                <span>{tr("Baja presión (succión)", "Low pressure (suction)")}</span>
                <div style={{ background: `linear-gradient(to right, ${[...DIV_LOW, DIV_MID, ...DIV_HIGH].join(",")})` }} />
                <span>{tr("Alta presión", "High pressure")}</span>
              </>
            ) : (
              <>
                <span>{tr("Lento", "Slow")}</span>
                <div style={{ background: `linear-gradient(to right, ${SEQ.join(",")})` }} />
                <span>{tr("Rápido", "Fast")}</span>
              </>
            )}
          </div>
          <div className="readout">
            <div>
              <small>{label}</small>
              <strong>{fmt(coef.cl)}</strong>
            </div>
            <div>
              <small>{tr("Resistencia CD", "Drag CD")}</small>
              <strong>{fmt(coef.cd)}</strong>
            </div>
            <div>
              <small>{tr("Eficiencia CL/CD", "Efficiency CL/CD")}</small>
              <strong>{fmt(coef.cl / coef.cd, 2)}</strong>
            </div>
            <div>
              <small>{tr("Estado", "State")}</small>
              <strong className="state">{paused ? tr("En pausa", "Paused") : sweeping ? tr("Barrido…", "Sweeping…") : coef.settled ? tr("Estable", "Stable") : tr("Estabilizando…", "Settling…")}</strong>
            </div>
          </div>
          {warn && <p className="msg error">{warn}</p>}
          <p className="muted small">
            {tr(
              "El aire entra por la izquierda. Tras cada cambio el flujo tarda unos segundos en estabilizarse: espera a «Estable» antes de leer los números. Es una simulación 2D a número de Reynolds bajo (≈2.400; un alerón real va por ~1.000.000): las tendencias son reales, los valores exactos no. Por eso, por ejemplo, la carga cae cuando el alerón se acerca mucho al suelo antes de lo que pasaría en un coche real.",
              "Air comes in from the left. After each change the flow takes a few seconds to settle: wait for “Stable” before reading the numbers. It is a 2D lattice-Boltzmann simulation at a low Reynolds number (≈2,400; a real wing runs at ~1,000,000): the trends are real, the exact values are not. That is why, for example, downforce drops earlier than on a real car when the wing gets very close to the ground."
            )}
          </p>
        </div>

        <div className="controls">
          <div className="seg">
            <button className={view === "pressure" ? "on" : ""} onClick={() => setView("pressure")}>{tr("Presión", "Pressure")}</button>
            <button className={view === "speed" ? "on" : ""} onClick={() => setView("speed")}>{tr("Velocidad", "Velocity")}</button>
          </div>
          <div className="seg">
            <button className={view === "lines" ? "on" : ""} onClick={() => setView("lines")}>{tr("Líneas de corriente", "Streamlines")}</button>
            <button className={view === "3d" ? "on" : ""} onClick={() => setView("3d")}>3D</button>
          </div>
          {(view === "pressure" || view === "speed") && (
            <label className="check">
              <input type="checkbox" checked={particles} onChange={(e) => setParticles(e.target.checked)} /> {tr("Partículas", "Particles")}
            </label>
          )}
          {view === "3d" && <p className="muted small">{tr("Arrastra para girar, rueda para acercar. El flujo es el de la simulación 2D, repetido a lo largo de la envergadura.", "Drag to rotate, scroll to zoom. The flow is the 2D simulation repeated along the span.")}</p>}

          <h3>{tr("Perfil", "Airfoil")} · {naca}</h3>
          <Slider label={tr("Ángulo de ataque", "Angle of attack")} unit="°" min={-6} max={24} step={1} value={wing.aoa} onChange={(v) => set("aoa", v)} />
          <Slider label={tr("Curvatura", "Camber")} unit="%" min={0} max={9} step={1} value={wing.camber} onChange={(v) => set("camber", v)} />
          <Slider label={tr("Posición de la curvatura", "Camber position")} unit="/10" min={2} max={6} step={1} value={wing.camberPos} onChange={(v) => set("camberPos", v)} />
          <Slider label={tr("Grosor", "Thickness")} unit="%" min={6} max={24} step={1} value={wing.thickness} onChange={(v) => set("thickness", v)} />
          <label className="check">
            <input type="checkbox" checked={wing.inverted} onChange={(e) => set("inverted", e.target.checked)} /> {tr("Invertido (como en un F1)", "Inverted (as on an F1 car)")}
          </label>

          <h3>Flap</h3>
          <label className="check">
            <input type="checkbox" checked={wing.flapChord > 0} onChange={(e) => set("flapChord", e.target.checked ? 0.38 : 0)} /> {tr("Añadir flap", "Add flap")}
          </label>
          {wing.flapChord > 0 && (
            <Slider label={tr("Ángulo del flap", "Flap angle")} unit="°" min={0} max={45} step={1} value={wing.flapAngle} onChange={(v) => set("flapAngle", v)} />
          )}

          <h3>{tr("Efecto suelo", "Ground effect")}</h3>
          <label className="check">
            <input type="checkbox" checked={wing.ground} onChange={(e) => set("ground", e.target.checked)} /> {tr("Suelo móvil debajo", "Moving ground below")}
          </label>
          {wing.ground && (
            <Slider label={tr("Altura al suelo", "Ground clearance")} unit={tr(" cuerdas", " chords")} min={0.05} max={1} step={0.05} value={wing.rideHeight} onChange={(v) => set("rideHeight", v)} />
          )}

          <div className="actions">
            <button onClick={() => setPaused((p) => !p)}>{paused ? tr("Seguir", "Resume") : tr("Pausa", "Pause")}</button>
            <button className="secondary" onClick={() => workerRef.current?.postMessage({ type: "reset" } satisfies ToWorker)}>
              {tr("Reiniciar flujo", "Reset flow")}
            </button>
          </div>
          <button className="secondary wide-btn" disabled={sweeping} onClick={startSweep}>
            {sweeping ? tr("Barrido en curso…", "Sweep running…") : tr("Barrido de ángulos (−4° a 20°)", "Angle sweep (−4° to 20°)")}
          </button>
          <button className="link" onClick={() => setWing(DEFAULT_WING)}>{tr("Volver al alerón por defecto", "Back to the default wing")}</button>
        </div>
      </div>

      {runs.length > 0 && (
        <section className="sweep">
          <div className="legend">
            {runs.map((r) => (
              <span key={r.label + r.color}>
                <i style={{ background: r.color }} /> {r.label}
              </span>
            ))}
          </div>
          <div className="sweep-charts">
            <SweepChart runs={runs} y="cl" title={wing.inverted ? tr("Carga CL frente a ángulo", "Downforce CL vs angle") : tr("CL frente a ángulo", "CL vs angle")} />
            <SweepChart runs={runs} y="cd" title={tr("Resistencia CD frente a ángulo", "Drag CD vs angle")} />
          </div>
          <p className="muted small">{tr("Cada punto tarda unos segundos (el barrido completo, 1-3 minutos). Fíjate dónde la carga deja de subir: es la entrada en pérdida.", "Each point takes a few seconds (the full sweep, 1-3 minutes). Look for where downforce stops rising: that is the stall.")}</p>
        </section>
      )}
    </main>
  );
}

/** Vista de líneas de corriente: fondo claro, alerón gris con contorno, líneas coloreadas por velocidad (turbo) */
function drawStreamlines(
  ctx: CanvasRenderingContext2D,
  cv: HTMLCanvasElement,
  f: Field,
  sh: { shapes: [number, number][][]; x0: number; y0: number; ground: boolean } | null
) {
  const s = cv.width / f.nx;
  const ch = GRID.chord;
  ctx.fillStyle = "#f6f7f9";
  ctx.fillRect(0, 0, cv.width, cv.height);
  let yc = f.ny / 2;
  if (sh) {
    const all = sh.shapes.flat();
    yc = sh.y0 - ((Math.max(...all.map((p) => p[1])) + Math.min(...all.map((p) => p[1]))) / 2) * ch;
  }
  const lines = traceStreamlines(f, makeSeeds(f.ny, yc, ch * 1.1, 60, 14), 1.2, 900);
  ctx.lineWidth = 1.3;
  ctx.lineCap = "round";
  const paths = Array.from({ length: BUCKETS }, () => new Path2D());
  for (const l of lines) {
    for (let i = 0; i + 1 < l.n; i++) {
      const b = Math.max(0, Math.min(BUCKETS - 1, Math.floor((l.v[i] / VMAX) * BUCKETS)));
      if (!Number.isFinite(b) || !Number.isFinite(l.x[i + 1] + l.y[i + 1])) continue;
      paths[b].moveTo(l.x[i] * s, l.y[i] * s);
      paths[b].lineTo(l.x[i + 1] * s, l.y[i + 1] * s);
    }
  }
  paths.forEach((p, b) => {
    ctx.strokeStyle = BUCKET_COLORS[b];
    ctx.stroke(p);
  });
  if (sh) {
    for (const poly of sh.shapes) {
      ctx.beginPath();
      poly.forEach(([x, y], i) => {
        const px = (sh.x0 + x * ch) * s, py = (sh.y0 - y * ch) * s;
        if (i) ctx.lineTo(px, py);
        else ctx.moveTo(px, py);
      });
      ctx.closePath();
      const g = ctx.createLinearGradient(0, (yc - ch * 0.2) * s, 0, (yc + ch * 0.2) * s);
      g.addColorStop(0, "#e4e6ea");
      g.addColorStop(1, "#9aa0aa");
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = "#2b2f36";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    if (sh.ground) {
      ctx.fillStyle = "#9aa0aa";
      ctx.fillRect(0, cv.height - 3, cv.width, 3);
    }
  }
}

function Slider(p: { label: string; unit: string; min: number; max: number; step: number; value: number; onChange: (v: number) => void }) {
  return (
    <label className="slider">
      <span>
        {p.label} <strong>{p.value}{p.unit}</strong>
      </span>
      <input type="range" min={p.min} max={p.max} step={p.step} value={p.value} onChange={(e) => p.onChange(+e.target.value)} />
    </label>
  );
}

function SweepChart({ runs, y, title }: { runs: SweepRun[]; y: "cl" | "cd"; title: string }) {
  const W = 420, H = 220, L = 44, R = 10, T = 10, B = 30;
  const all = runs.flatMap((r) => r.points.map((p) => p[y])).filter(Number.isFinite);
  const yMin = Math.min(0, ...all), yMax = Math.max(0.1, ...all) * 1.1;
  const sx = (a: number) => L + ((a + 4) / 26) * (W - L - R);
  const sy = (v: number) => T + (1 - (v - yMin) / (yMax - yMin || 1)) * (H - T - B);
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => yMin + t * (yMax - yMin));
  const [hover, setHover] = useState<{ x: number; y: number; text: string } | null>(null);
  return (
    <div className="sweep-chart">
      <div className="chart-title">{title}</div>
      <svg viewBox={`0 0 ${W} ${H}`} onMouseLeave={() => setHover(null)}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={sy(t)} y2={sy(t)} stroke="#2a2d35" />
            <text x={L - 6} y={sy(t) + 4} textAnchor="end" fontSize="11" fill="#9a9ca5">{t.toFixed(2)}</text>
          </g>
        ))}
        {[-4, 0, 4, 8, 12, 16, 20].map((a) => (
          <text key={a} x={sx(a)} y={H - 10} textAnchor="middle" fontSize="11" fill="#9a9ca5">{a}°</text>
        ))}
        {runs.map((r) => (
          <g key={r.label + r.color}>
            <polyline fill="none" stroke={r.color} strokeWidth={2} points={r.points.map((p) => `${sx(p.aoa)},${sy(p[y])}`).join(" ")} />
            {r.points.map((p) => (
              <circle
                key={p.aoa}
                cx={sx(p.aoa)}
                cy={sy(p[y])}
                r={4}
                fill={r.color}
                stroke="#1a1d24"
                strokeWidth={2}
                onMouseEnter={() => setHover({ x: sx(p.aoa), y: sy(p[y]), text: `${r.label}: ${p.aoa}° → ${p[y].toFixed(3)}` })}
              />
            ))}
          </g>
        ))}
        {hover && (
          <text x={Math.min(hover.x, W - 150)} y={Math.max(14, hover.y - 10)} fontSize="12" fill="#e8e8ea">{hover.text}</text>
        )}
      </svg>
    </div>
  );
}
