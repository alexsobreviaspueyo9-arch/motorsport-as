import { useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "../supabase";
import { checkLap, formatLapTime, toRow, type LapMessage } from "../lap";
import Viewer, { type ViewerLap } from "../Viewer";

const LAB_URL = ((import.meta.env.VITE_LAB_URL as string | undefined) || "http://localhost:3100").replace(/\/+$/, "");
const SESSION_TITLE = "Ingeniero de mecánica · LC26";

/** Reglaje mecánico (offsets sobre la base del coche) y mandos del volante */
interface Mech {
  arbFrontPct: number;
  arbRearPct: number;
  springFrontPct: number;
  springRearPct: number;
  brakeDuctFront: number;
  brakeBiasPct: number;
  diffEntry: number;
  diffExit: number;
}
interface Summary {
  understeerPct: number;
  oversteerPeakPct: number;
  t4MinKmh: number;
  t14MinKmh: number;
  brakeFrontMaxC: number;
  brakeRearMaxC: number;
  rearSpinMax: number;
}
interface RunRow {
  id: string;
  lap_time_ms: number | null;
  valid: boolean | null;
  created_at: string;
  meta: { mech?: Mech; summary?: Summary };
}

const BASE: Mech = { arbFrontPct: 0, arbRearPct: 0, springFrontPct: 0, springRearPct: 0, brakeDuctFront: 0, brakeBiasPct: 56, diffEntry: 3, diffExit: 5 };

async function postJson<T>(path: string, body: unknown): Promise<T> {
  const r = await fetch(`${LAB_URL}${path}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const j = await r.json();
  if (!r.ok) throw new Error(j.error ?? `HTTP ${r.status}`);
  return j as T;
}

const signed = (v: number, d = 0) => `${v > 0 ? "+" : ""}${v.toFixed(d)}`;

/** Lo que cambia frente a la base, en palabras cortas */
export function mechText(m?: Mech): string {
  if (!m) return "—";
  const out: string[] = [];
  if (m.arbFrontPct) out.push(`barra del. ${signed(m.arbFrontPct)} %`);
  if (m.arbRearPct) out.push(`barra tras. ${signed(m.arbRearPct)} %`);
  if (m.springFrontPct) out.push(`muelle del. ${signed(m.springFrontPct)} %`);
  if (m.springRearPct) out.push(`muelle tras. ${signed(m.springRearPct)} %`);
  if (m.brakeBiasPct !== BASE.brakeBiasPct) out.push(`frenada ${m.brakeBiasPct} % del.`);
  if (m.brakeDuctFront) out.push(`toma freno del. ${signed(m.brakeDuctFront)}`);
  if (m.diffEntry !== BASE.diffEntry) out.push(`dif. entrada ${m.diffEntry}`);
  if (m.diffExit !== BASE.diffExit) out.push(`dif. salida ${m.diffExit}`);
  return out.length ? out.join(" · ") : "Base";
}

/** Números clave de una vuelta para la tabla */
function summarize(lap: LapMessage): Summary {
  const c = lap.channels;
  const n = c.t.length;
  const pick = (k: string) => c[k] ?? new Array(n).fill(0);
  const ay = pick("ay"), us = pick("understeer"), os = pick("oversteer"), d = pick("lapDist"), v = pick("speed");
  const inCorner = [...Array(n).keys()].filter((i) => Math.abs(ay[i]) > 1.5);
  const vmin = (a: number, b: number) => Math.min(...[...Array(n).keys()].filter((i) => d[i] >= a && d[i] <= b).map((i) => v[i]));
  const max = (k: string) => Math.max(...pick(k));
  return {
    understeerPct: inCorner.length ? inCorner.reduce((s, i) => s + us[i], 0) / inCorner.length : 0,
    oversteerPeakPct: Math.max(...os),
    t4MinKmh: vmin(2250, 2400),
    t14MinKmh: vmin(4800, 5300),
    brakeFrontMaxC: Math.max(max("brakeTempFL"), max("brakeTempFR")),
    brakeRearMaxC: Math.max(max("brakeTempRL"), max("brakeTempRR")),
    rearSpinMax: Math.max(max("slipRatioRL"), max("slipRatioRR")),
  };
}

export default function MechEngineer() {
  const [mech, setMech] = useState<Mech>(BASE);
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
      const j = await (await fetch(`${LAB_URL}/api/health`)).json();
      setTracks(j.tracks ?? []);
      setLab("ok");
    } catch {
      setLab("down");
    }
  }, []);
  useEffect(() => {
    checkLab();
  }, [checkLab]);

  const loadRuns = useCallback(async () => {
    let id = sessionId;
    if (!id) {
      const { data } = await supabase.from("sessions").select("id").eq("title", SESSION_TITLE).limit(1);
      id = data?.[0]?.id ?? null;
      if (!id) return;
      setSessionId(id);
    }
    const { data, error } = await supabase.from("laps").select("id, lap_time_ms, valid, created_at, meta").eq("session_id", id).order("created_at", { ascending: true });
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
      const { arbFrontPct, arbRearPct, springFrontPct, springRearPct, brakeDuctFront, brakeBiasPct, diffEntry, diffExit } = mech;
      const { laps } = await postJson<{ laps: unknown[] }>("/api/run", {
        laps: 1,
        setup: { arbFrontPct, arbRearPct, springFrontPct, springRearPct, brakeDuctFront },
        tuner: { brakeBiasPct, diffEntry, diffExit },
      });
      const c = checkLap(laps[laps.length - 1]);
      if ("error" in c) throw new Error(`Vuelta no válida: ${c.error}`);
      c.lap.meta = { ...c.lap.meta, mech, summary: summarize(c.lap) } as LapMessage["meta"];
      const sid = await ensureSession();
      const { data, error } = await supabase.from("laps").insert(toRow(c.lap, sid)).select("id").single();
      if (error) throw new Error(error.message);
      await loadRuns();
      if (!selA) setSelA(data.id);
      else setSelB(data.id);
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

  const baseRun = useMemo(() => runs.find((r) => mechText(r.meta.mech) === "Base"), [runs]);
  const best = useMemo(() => runs.filter((r) => r.valid !== false).reduce<RunRow | null>((b, r) => (!b || (r.lap_time_ms ?? Infinity) < (b.lap_time_ms ?? Infinity) ? r : b), null), [runs]);
  const runLabel = (id: string) => {
    const i = runs.findIndex((r) => r.id === id);
    return i >= 0 ? `Prueba ${i + 1}` : "";
  };
  const viewA: ViewerLap | null = selA && full[selA] ? { label: runLabel(selA), lap: full[selA] } : null;
  const viewB: ViewerLap | null = selB && selB !== selA && full[selB] ? { label: runLabel(selB), lap: full[selB] } : null;
  const set = <K extends keyof Mech>(k: K, v: Mech[K]) => setMech((s) => ({ ...s, [k]: v }));

  return (
    <main className="card tunnel">
      <h1>Ingeniero de mecánica · LC26</h1>
      <p className="muted">
        Cambia barras, muelles, frenos y diferencial, manda a la IA a dar una vuelta en RISE y compara con la base en el visor. La IA conduce siempre
        igual, así que cualquier diferencia viene del reglaje. Prueba un cambio cada vez.
      </p>

      {lab === "down" && (
        <div className="msg error">
          <p>No encuentro el laboratorio en {LAB_URL}. Ábrelo en otra terminal, dentro de <code>librecorsa-telemetry</code>:</p>
          <pre>npm run as:lab</pre>
          <button className="secondary" onClick={checkLab}>Reintentar</button>
        </div>
      )}
      {lab === "ok" && tracks.length === 0 && (
        <p className="msg error">El laboratorio no tiene el circuito descargado: ejecuta antes <code>npm run fetch-dev-content</code> en <code>librecorsa-telemetry</code>.</p>
      )}

      <div className="tunnel-grid">
        <div className="controls">
          <h3>Suspensión (respecto a la base)</h3>
          <Slider label="Barra estabilizadora delantera" unit="%" min={-50} max={50} step={5} value={mech.arbFrontPct} onChange={(v) => set("arbFrontPct", v)} />
          <Slider label="Barra estabilizadora trasera" unit="%" min={-50} max={50} step={5} value={mech.arbRearPct} onChange={(v) => set("arbRearPct", v)} />
          <Slider label="Muelle delantero" unit="%" min={-30} max={30} step={3} value={mech.springFrontPct} onChange={(v) => set("springFrontPct", v)} />
          <Slider label="Muelle trasero" unit="%" min={-30} max={30} step={3} value={mech.springRearPct} onChange={(v) => set("springRearPct", v)} />
          <p className="muted small">Más rígido en un eje = menos agarre en ese eje. Más rígido delante → más subviraje.</p>
        </div>
        <div className="controls">
          <h3>Frenos</h3>
          <Slider label="Reparto de frenada (delante)" unit="%" min={50} max={66} step={1} value={mech.brakeBiasPct} onChange={(v) => set("brakeBiasPct", v)} plain />
          <Slider label="Toma de aire de freno delantera" unit="" min={-3} max={3} step={1} value={mech.brakeDuctFront} onChange={(v) => set("brakeDuctFront", v)} />
          <h3>Diferencial (1 = abierto, 12 = muy bloqueado)</h3>
          <Slider label="Entrada (frenando)" unit="" min={1} max={12} step={1} value={mech.diffEntry} onChange={(v) => set("diffEntry", v)} plain />
          <Slider label="Salida (acelerando)" unit="" min={1} max={12} step={1} value={mech.diffExit} onChange={(v) => set("diffExit", v)} plain />
          <button className="link" onClick={() => setMech(BASE)}>Volver a la base</button>
          <button className="wide-btn" disabled={lab !== "ok" || running || tracks.length === 0} onClick={testOnTrack} style={{ marginTop: 16 }}>
            {running ? "La IA está en pista…" : "Probar en pista (1 vuelta)"}
          </button>
          {running && <p className="muted small">Simula una vuelta del LC26 en RISE con este reglaje. Tarda unos 20-30 segundos.</p>}
          {!baseRun && lab === "ok" && <p className="muted small">Consejo: tu primera prueba debería ser la base (todo de serie), para comparar con ella.</p>}
          {error && <p className="msg error">{error}</p>}
        </div>
      </div>

      <section className="sweep">
        <h2>Hoja de reglajes</h2>
        {runs.length === 0 ? (
          <p className="empty">Aún no hay pruebas. Empieza por la base y pulsa «Probar en pista».</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table>
              <thead>
                <tr>
                  <th>A</th><th>B</th><th>#</th><th>Cambio</th><th>Vuelta</th><th>Δ base</th><th>Subviraje medio</th><th>Pico sobreviraje</th>
                  <th>Mín. T4</th><th>Mín. T14</th><th>Disco del./tras.</th><th />
                </tr>
              </thead>
              <tbody>
                {runs.map((r, i) => {
                  const s = r.meta.summary;
                  const d = baseRun?.lap_time_ms && r.lap_time_ms ? (r.lap_time_ms - baseRun.lap_time_ms) / 1000 : null;
                  return (
                    <tr key={r.id}>
                      <td><input type="radio" name="mechA" checked={selA === r.id} onChange={() => setSelA(r.id)} /></td>
                      <td><input type="radio" name="mechB" checked={selB === r.id} onChange={() => setSelB(r.id)} /></td>
                      <td>{i + 1}</td>
                      <td>{mechText(r.meta.mech)}</td>
                      <td>
                        {formatLapTime(r.lap_time_ms)}
                        {best?.id === r.id && runs.length > 1 ? " ★" : ""}
                        {r.valid === false && <small className="muted"> (pisó fuera)</small>}
                      </td>
                      <td>{d == null || r.id === baseRun?.id ? "—" : `${signed(d, 3)} s`}</td>
                      <td>{s ? `${s.understeerPct.toFixed(1)} %` : "—"}</td>
                      <td>{s ? `${Math.round(s.oversteerPeakPct)} %` : "—"}</td>
                      <td>{s ? `${s.t4MinKmh.toFixed(1)} km/h` : "—"}</td>
                      <td>{s ? `${s.t14MinKmh.toFixed(1)} km/h` : "—"}</td>
                      <td>{s ? `${Math.round(s.brakeFrontMaxC)} / ${Math.round(s.brakeRearMaxC)} °C` : "—"}</td>
                      <td><button className="link" onClick={() => removeRun(r.id)}>Borrar</button></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        <p className="muted small">
          Subviraje medio: media del canal de subviraje en curva (por encima de 1,5 g). Pico de sobreviraje: el valor más alto de la vuelta. Elige A y B
          para compararlas en el visor (grupos Balance y aero y Neumáticos).
        </p>
        {viewA && <Viewer a={viewA} b={viewB} />}
      </section>
    </main>
  );
}

function Slider(props: { label: string; unit: string; min: number; max: number; step: number; value: number; onChange: (v: number) => void; plain?: boolean }) {
  return (
    <label className="slider">
      <span>
        {props.label} <strong>{props.plain ? props.value : signed(props.value)}{props.unit ? ` ${props.unit}` : ""}</strong>
      </span>
      <input type="range" min={props.min} max={props.max} step={props.step} value={props.value} onChange={(e) => props.onChange(Number(e.target.value))} />
    </label>
  );
}
