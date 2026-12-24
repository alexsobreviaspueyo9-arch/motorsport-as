import { useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "../supabase";
import { checkLap, formatLapTime, toRow, type LapMessage } from "../lap";
import Viewer, { type ViewerLap } from "../Viewer";

const LAB_URL = ((import.meta.env.VITE_LAB_URL as string | undefined) || "http://localhost:3100").replace(/\/+$/, "");
const SESSION_TITLE = "Ingeniero aero · LC26";

type Pkg = "low_downforce" | "balanced" | "high_downforce";
interface AeroSetup {
  aeroPackage: Pkg;
  frontWingClicks: number;
  rearWingClicks: number;
  rideHeightFrontMm: number;
  rideHeightRearMm: number;
}
interface AeroReport {
  downforceCoef: number;
  dragCoef: number;
  efficiency: number;
  frontShare: number;
  speeds: { kmh: number; downforceKg: number; dragKg: number }[];
  heaveCurve: { mm: number; downforceKg: number; frontShare: number }[];
  trimDeg: { front: number; rear: number };
}
interface RunRow {
  id: string;
  lap_number: number | null;
  lap_time_ms: number | null;
  valid: boolean | null;
  created_at: string;
  meta: { setup?: AeroSetup; summary?: { topSpeedKmh: number; minSpeedKmh: number } };
}

const BASE: AeroSetup = { aeroPackage: "balanced", frontWingClicks: 0, rearWingClicks: 0, rideHeightFrontMm: 0, rideHeightRearMm: 0 };
const PKG_LABEL: Record<Pkg, string> = { low_downforce: "Poca carga", balanced: "Equilibrado", high_downforce: "Mucha carga" };
const COLOR_YOU = "#338ced";
const COLOR_BASE = "#9a9ca5";

async function postJson<T>(path: string, body: unknown): Promise<T> {
  const r = await fetch(`${LAB_URL}${path}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const j = await r.json();
  if (!r.ok) throw new Error(j.error ?? `HTTP ${r.status}`);
  return j as T;
}

const signed = (v: number, d = 0) => `${v > 0 ? "+" : ""}${v.toFixed(d)}`;
const setupText = (s?: AeroSetup) =>
  s
    ? `${PKG_LABEL[s.aeroPackage]} · alerón del. ${signed(s.frontWingClicks)} · tras. ${signed(s.rearWingClicks)} · altura ${signed(s.rideHeightFrontMm)}/${signed(s.rideHeightRearMm)} mm`
    : "—";

export default function AeroEngineer() {
  const [setup, setSetup] = useState<AeroSetup>(BASE);
  const [report, setReport] = useState<AeroReport | null>(null);
  const [base, setBase] = useState<AeroReport | null>(null);
  const [lab, setLab] = useState<"checking" | "ok" | "down">("checking");
  const [tracks, setTracks] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [runs, setRuns] = useState<RunRow[]>([]);
  const [selA, setSelA] = useState<string | null>(null);
  const [selB, setSelB] = useState<string | null>(null);
  const [full, setFull] = useState<Record<string, LapMessage>>({});

  const checkLab = useCallback(async () => {
    setLab("checking");
    try {
      const r = await fetch(`${LAB_URL}/api/health`);
      const j = await r.json();
      setTracks(j.tracks ?? []);
      setLab("ok");
      setBase(await postJson<AeroReport>("/api/aero", BASE));
    } catch {
      setLab("down");
    }
  }, []);

  useEffect(() => {
    checkLab();
  }, [checkLab]);

  // Cifras aero al momento con cada cambio de reglaje
  useEffect(() => {
    if (lab !== "ok") return;
    let alive = true;
    postJson<AeroReport>("/api/aero", setup)
      .then((r) => alive && setReport(r))
      .catch((e) => alive && setError(String(e.message ?? e)));
    return () => {
      alive = false;
    };
  }, [setup, lab]);

  // La sesión donde se guardan las pruebas (se crea la primera vez)
  const loadRuns = useCallback(async () => {
    let id = sessionId;
    if (!id) {
      const { data } = await supabase.from("sessions").select("id").eq("title", SESSION_TITLE).limit(1);
      id = data?.[0]?.id ?? null;
      if (!id) return;
      setSessionId(id);
    }
    const { data, error } = await supabase
      .from("laps")
      .select("id, lap_number, lap_time_ms, valid, created_at, meta")
      .eq("session_id", id)
      .order("created_at", { ascending: true });
    if (error) return setError(error.message);
    setRuns(data as RunRow[]);
  }, [sessionId]);

  useEffect(() => {
    loadRuns();
  }, [loadRuns]);

  async function ensureSession(): Promise<string> {
    if (sessionId) return sessionId;
    const { data, error } = await supabase.from("sessions").insert({ title: SESSION_TITLE, car: "lc26" }).select("id").single();
    if (error) throw new Error(error.message);
    setSessionId(data.id);
    return data.id;
  }

  async function testOnTrack() {
    setRunning(true);
    setError(null);
    try {
      const { laps } = await postJson<{ laps: unknown[] }>("/api/run", { setup, laps: 2 });
      const sid = await ensureSession();
      let last: string | null = null;
      for (const raw of laps) {
        const c = checkLap(raw);
        if ("error" in c) throw new Error(`Vuelta no válida: ${c.error}`);
        const sp = c.lap.channels.speed ?? [];
        c.lap.meta = { ...c.lap.meta, summary: { topSpeedKmh: Math.max(...sp), minSpeedKmh: Math.min(...sp) } } as LapMessage["meta"];
        const { data, error } = await supabase.from("laps").insert(toRow(c.lap, sid)).select("id").single();
        if (error) throw new Error(error.message);
        last = data.id;
      }
      await loadRuns();
      if (last) {
        if (!selA) setSelA(last);
        else setSelB(last);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setRunning(false);
    }
  }

  async function removeRun(id: string) {
    await supabase.from("laps").delete().eq("id", id);
    if (selA === id) setSelA(null);
    if (selB === id) setSelB(null);
    loadRuns();
  }

  // Canales de las vueltas elegidas para el visor
  useEffect(() => {
    const want = [selA, selB].filter((id): id is string => !!id && !full[id]);
    if (!want.length) return;
    supabase
      .from("laps")
      .select("id, schema_version, meta, channels")
      .in("id", want)
      .then(({ data, error }) => {
        if (error) return setError(error.message);
        setFull((f) => {
          const next = { ...f };
          for (const r of data ?? []) next[r.id] = { type: "motorsportas:lap", schemaVersion: r.schema_version, meta: r.meta, channels: r.channels };
          return next;
        });
      });
  }, [selA, selB, full]);

  const best = useMemo(() => runs.reduce<RunRow | null>((b, r) => (!b || (r.lap_time_ms ?? Infinity) < (b.lap_time_ms ?? Infinity) ? r : b), null), [runs]);
  const runLabel = (id: string) => {
    const i = runs.findIndex((r) => r.id === id);
    return i >= 0 ? `Prueba ${i + 1}` : "";
  };
  const viewA: ViewerLap | null = selA && full[selA] ? { label: runLabel(selA), lap: full[selA] } : null;
  const viewB: ViewerLap | null = selB && selB !== selA && full[selB] ? { label: runLabel(selB), lap: full[selB] } : null;

  const set = <K extends keyof AeroSetup>(k: K, v: AeroSetup[K]) => setSetup((s) => ({ ...s, [k]: v }));
  const at250 = (r: AeroReport | null) => r?.speeds.find((s) => s.kmh === 250);
  const you = at250(report);
  const ref = at250(base);

  return (
    <main className="card tunnel">
      <h1>Ingeniero aero · LC26</h1>
      <p className="muted">
        Cambia el reglaje aerodinámico del coche, mira cómo cambian la carga, la resistencia y el balance, y manda a la IA a pista para ver si la
        vuelta es más rápida. Cada prueba se guarda y la puedes comparar con otra en el visor.
      </p>

      {lab === "down" && (
        <div className="msg error">
          <p>
            No encuentro el laboratorio en {LAB_URL}. Ábrelo en otra terminal, dentro de <code>librecorsa-telemetry</code>:
          </p>
          <pre>npm run as:lab</pre>
          <button className="secondary" onClick={checkLab}>Reintentar</button>
        </div>
      )}
      {lab === "ok" && tracks.length === 0 && (
        <p className="msg error">
          El laboratorio no tiene el circuito descargado: las cifras aero funcionan, pero para probar en pista ejecuta antes{" "}
          <code>npm run fetch-dev-content</code> en <code>librecorsa-telemetry</code>.
        </p>
      )}

      <div className="tunnel-grid">
        <div>
          <div className="readout">
            <Tile label="Carga a 250 km/h" value={you ? `${Math.round(you.downforceKg)} kg` : "—"} delta={you && ref ? you.downforceKg - ref.downforceKg : null} unit="kg" />
            <Tile label="Resistencia a 250 km/h" value={you ? `${Math.round(you.dragKg)} kg` : "—"} delta={you && ref ? you.dragKg - ref.dragKg : null} unit="kg" />
            <Tile label="Eficiencia (carga / resistencia)" value={report ? report.efficiency.toFixed(2) : "—"} delta={report && base ? report.efficiency - base.efficiency : null} digits={2} />
            <Tile label="Balance (carga delante)" value={report ? `${(report.frontShare * 100).toFixed(1)} %` : "—"} delta={report && base ? (report.frontShare - base.frontShare) * 100 : null} unit="pt" digits={1} />
          </div>
          <p className="muted small">Las diferencias (+/−) son respecto al reglaje base: paquete equilibrado y todo a 0.</p>

          <div className="sweep-charts" style={{ marginTop: 16 }}>
            <HeaveChart you={report} base={base} />
            <SpeedChart you={report} base={base} />
          </div>
          <p className="muted small">
            Izquierda: el efecto suelo. El fondo plano y el difusor dan más carga cuanto más cerca del suelo van, por eso bajar el coche suma carga.
            Derecha: la carga y la resistencia crecen con el cuadrado de la velocidad (el doble de rápido, cuatro veces más).
          </p>
        </div>

        <div className="controls">
          <h3>Paquete aerodinámico</h3>
          <div className="seg">
            {(Object.keys(PKG_LABEL) as Pkg[]).map((p) => (
              <button key={p} className={setup.aeroPackage === p ? "on" : ""} onClick={() => set("aeroPackage", p)}>
                {PKG_LABEL[p]}
              </button>
            ))}
          </div>
          <h3>Alerones (clics)</h3>
          <Slider label="Alerón delantero" min={-25} max={25} value={setup.frontWingClicks} onChange={(v) => set("frontWingClicks", v)} hint={report ? `${signed(report.trimDeg.front, 1)}°` : ""} />
          <Slider label="Alerón trasero" min={-25} max={25} value={setup.rearWingClicks} onChange={(v) => set("rearWingClicks", v)} hint={report ? `${signed(report.trimDeg.rear, 1)}°` : ""} />
          <h3>Altura (mm desde la base)</h3>
          <Slider label="Delante" min={-15} max={15} value={setup.rideHeightFrontMm} onChange={(v) => set("rideHeightFrontMm", v)} hint="mm" />
          <Slider label="Detrás" min={-15} max={15} value={setup.rideHeightRearMm} onChange={(v) => set("rideHeightRearMm", v)} hint="mm" />
          <button className="link" onClick={() => setSetup(BASE)}>Volver al reglaje base</button>

          <button className="wide-btn" disabled={lab !== "ok" || running || tracks.length === 0} onClick={testOnTrack} style={{ marginTop: 16 }}>
            {running ? "La IA está en pista…" : "Probar en pista (2 vueltas)"}
          </button>
          {running && <p className="muted small">Simula 2 vueltas del LC26 en RISE con este reglaje. Tarda unos 20-30 segundos. La IA conduce siempre igual, así que la diferencia de tiempo viene solo del reglaje.</p>}
          {error && <p className="msg error">{error}</p>}
        </div>
      </div>

      <section className="sweep">
        <h2>Pruebas en pista</h2>
        {runs.length === 0 ? (
          <p className="empty">Aún no hay pruebas. Elige un reglaje y pulsa «Probar en pista».</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>A</th>
                <th>B</th>
                <th>Prueba</th>
                <th>Reglaje</th>
                <th>Vuelta</th>
                <th>Punta</th>
                <th>Mínima</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {runs.map((r, i) => (
                <tr key={r.id}>
                  <td><input type="radio" name="aeroA" checked={selA === r.id} onChange={() => setSelA(r.id)} /></td>
                  <td><input type="radio" name="aeroB" checked={selB === r.id} onChange={() => setSelB(r.id)} /></td>
                  <td>{i + 1}</td>
                  <td>{setupText(r.meta.setup)}</td>
                  <td>
                    {formatLapTime(r.lap_time_ms)}
                    {best?.id === r.id && runs.length > 1 ? " ★" : ""}
                    {r.valid === false && <small className="muted"> (pisó fuera)</small>}
                  </td>
                  <td>{r.meta.summary ? `${Math.round(r.meta.summary.topSpeedKmh)} km/h` : "—"}</td>
                  <td>{r.meta.summary ? `${Math.round(r.meta.summary.minSpeedKmh)} km/h` : "—"}</td>
                  <td><button className="link" onClick={() => removeRun(r.id)}>Borrar</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {viewA && <Viewer a={viewA} b={viewB} />}
      </section>
    </main>
  );
}

function Tile({ label, value, delta, unit = "", digits = 0 }: { label: string; value: string; delta: number | null; unit?: string; digits?: number }) {
  const shown = delta != null && Math.abs(delta) >= 0.5 * 10 ** -digits;
  return (
    <div>
      <small>{label}</small>
      <strong>{value}</strong>
      <small>{shown ? `${signed(delta!, digits)} ${unit}`.trim() : "igual que la base"}</small>
    </div>
  );
}

function Slider(props: { label: string; min: number; max: number; value: number; onChange: (v: number) => void; hint?: string }) {
  return (
    <label className="slider">
      <span>
        {props.label} <strong>{signed(props.value)}</strong> <span className="muted">{props.hint}</span>
      </span>
      <input type="range" min={props.min} max={props.max} step={1} value={props.value} onChange={(e) => props.onChange(Number(e.target.value))} />
    </label>
  );
}

/** Gráfica de líneas pequeña en SVG: tu reglaje (azul) frente a la base (gris, discontinua) */
function LineChart(props: {
  title: string;
  xLabel: string;
  xs: number[];
  series: { name: string; color: string; ys: number[]; dashed?: boolean }[];
  marker?: { x: number; y: number };
}) {
  const W = 420, H = 230, L = 50, R = 12, T = 30, B = 34;
  const all = props.series.flatMap((s) => s.ys);
  if (!all.length) return <div className="sweep-chart"><div className="chart-title">{props.title}</div></div>;
  const yMin = Math.min(...all) * 0.97, yMax = Math.max(...all) * 1.03;
  const xMin = Math.min(...props.xs), xMax = Math.max(...props.xs);
  const sx = (x: number) => L + ((x - xMin) / (xMax - xMin || 1)) * (W - L - R);
  const sy = (y: number) => T + (1 - (y - yMin) / (yMax - yMin || 1)) * (H - T - B);
  const ticks = [0, 0.5, 1].map((t) => yMin + t * (yMax - yMin));
  return (
    <div className="sweep-chart">
      <div className="chart-title">{props.title}</div>
      <svg viewBox={`0 0 ${W} ${H}`}>
        {props.series.map((s, k) => (
          <g key={s.name} transform={`translate(${L + k * 120}, 14)`}>
            <line x1={0} x2={18} y1={0} y2={0} stroke={s.color} strokeWidth={2} strokeDasharray={s.dashed ? "4 3" : undefined} />
            <text x={24} y={4} fill="#c9cbd2" fontSize={12}>{s.name}</text>
          </g>
        ))}
        {ticks.map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={sy(v)} y2={sy(v)} stroke="#2a2d35" />
            <text x={L - 6} y={sy(v) + 4} fill="#9a9ca5" fontSize={11} textAnchor="end">{Math.round(v)}</text>
          </g>
        ))}
        {props.xs.map((x) => (
          <text key={x} x={sx(x)} y={H - B + 16} fill="#9a9ca5" fontSize={11} textAnchor="middle">{x}</text>
        ))}
        <text x={(L + W - R) / 2} y={H - 4} fill="#9a9ca5" fontSize={11} textAnchor="middle">{props.xLabel}</text>
        {props.series.map((s) => (
          <polyline key={s.name} fill="none" stroke={s.color} strokeWidth={2} strokeDasharray={s.dashed ? "4 3" : undefined}
            points={s.ys.map((y, i) => `${sx(props.xs[i])},${sy(y)}`).join(" ")} />
        ))}
        {props.marker && <circle cx={sx(props.marker.x)} cy={sy(props.marker.y)} r={5} fill={COLOR_YOU} stroke="#16181d" strokeWidth={2} />}
      </svg>
    </div>
  );
}

function HeaveChart({ you, base }: { you: AeroReport | null; base: AeroReport | null }) {
  const xs = (you ?? base)?.heaveCurve.map((h) => h.mm) ?? [];
  const series = [
    ...(you ? [{ name: "Tu reglaje", color: COLOR_YOU, ys: you.heaveCurve.map((h) => h.downforceKg) }] : []),
    ...(base ? [{ name: "Base", color: COLOR_BASE, ys: base.heaveCurve.map((h) => h.downforceKg), dashed: true }] : []),
  ];
  const zero = you?.heaveCurve.find((h) => h.mm === 0);
  return (
    <LineChart title="Carga a 250 km/h (kg) al subir o bajar todo el coche" xLabel="mm respecto a tu reglaje (− = más bajo)" xs={xs} series={series}
      marker={zero ? { x: 0, y: zero.downforceKg } : undefined} />
  );
}

function SpeedChart({ you, base }: { you: AeroReport | null; base: AeroReport | null }) {
  const xs = (you ?? base)?.speeds.map((s) => s.kmh) ?? [];
  const series = [
    ...(you ? [{ name: "Tu reglaje", color: COLOR_YOU, ys: you.speeds.map((s) => s.downforceKg) }] : []),
    ...(base ? [{ name: "Base", color: COLOR_BASE, ys: base.speeds.map((s) => s.downforceKg), dashed: true }] : []),
  ];
  return <LineChart title="Carga (kg) según la velocidad" xLabel="km/h" xs={xs} series={series} />;
}
