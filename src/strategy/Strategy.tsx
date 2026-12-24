import { useCallback, useEffect, useState } from "react";
import { supabase } from "../supabase";
import { checkLap, formatLapTime, toRow, type LapMessage } from "../lap";
import Viewer from "../Viewer";

const LAB_URL = ((import.meta.env.VITE_LAB_URL as string | undefined) || "http://localhost:3100").replace(/\/+$/, "");
const SESSION_TITLE = "Estrategia · LC26";
const MAX_LAPS = 30;

type Compound = "soft" | "medium" | "hard";
interface Stint {
  compound: Compound;
  laps: number;
}
interface LapSummary {
  lap: number;
  stint: number;
  compound: Compound;
  lapTimeMs: number;
  valid: boolean;
  wearPct: number[];
  fuelKg: number;
  tyreTempC: number[];
  understeer: number;
  oversteer: number;
  vmaxKmh: number;
}
interface Result {
  stints: Stint[];
  pitLossS: number;
  lapsDone: number;
  totalMs: number;
  summaries: LapSummary[];
  laps: unknown[];
}
interface SavedRow {
  id: string;
  created_at: string;
  meta: { strategy?: { mode: "stint" | "race"; stints: Stint[]; pitLossS: number; totalMs: number; summaries: LapSummary[]; pair?: string } };
}

const NAME: Record<Compound, string> = { soft: "Blando", medium: "Medio", hard: "Duro" };
const COLOR: Record<Compound, string> = { soft: "#e76624", medium: "#c8f31d", hard: "#e8e9ec" };

const fmtTotal = (ms: number) => {
  const s = ms / 1000;
  const m = Math.floor(s / 60);
  return `${m}:${(s - m * 60).toFixed(3).padStart(6, "0")}`;
};
const stintText = (st: Stint[]) => st.map((s) => `${NAME[s.compound]} ${s.laps}`).join(" → ");

export default function Strategy() {
  const [mode, setMode] = useState<"stint" | "race">("stint");
  const [stint, setStint] = useState<Stint>({ compound: "medium", laps: 12 });
  const [race, setRace] = useState<Stint[]>([{ compound: "soft", laps: 12 }, { compound: "medium", laps: 13 }]);
  const [pitLossS, setPitLossS] = useState(22);
  const [lab, setLab] = useState<"checking" | "ok" | "down">("checking");
  const [running, setRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ mode: "stint" | "race"; stints: Stint[]; pitLossS: number; totalMs: number; summaries: LapSummary[] } | null>(null);
  const [pair, setPair] = useState<[LapMessage, LapMessage] | null>(null);
  const [history, setHistory] = useState<SavedRow[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);

  const checkLab = useCallback(async () => {
    setLab("checking");
    try {
      await (await fetch(`${LAB_URL}/api/health`)).json();
      setLab("ok");
    } catch {
      setLab("down");
    }
  }, []);
  useEffect(() => {
    checkLab();
  }, [checkLab]);

  const loadHistory = useCallback(async () => {
    let id = sessionId;
    if (!id) {
      const { data } = await supabase.from("sessions").select("id").eq("title", SESSION_TITLE).limit(1);
      id = data?.[0]?.id ?? null;
      if (!id) return;
      setSessionId(id);
    }
    // Solo la primera vuelta de cada simulación lleva el resumen
    const { data, error } = await supabase.from("laps").select("id, created_at, meta").eq("session_id", id).not("meta->strategy", "is", null).order("created_at", { ascending: false });
    if (error) return setError(error.message);
    setHistory(data as SavedRow[]);
  }, [sessionId]);
  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  async function ensureSession(): Promise<string> {
    if (sessionId) return sessionId;
    const { data, error } = await supabase.from("sessions").insert({ title: SESSION_TITLE, car: "lc26" }).select("id").single();
    if (error) throw new Error(error.message);
    setSessionId(data.id);
    return data.id;
  }

  const raceLaps = race.reduce((a, s) => a + s.laps, 0);

  async function simulate() {
    setRunning(true);
    setError(null);
    setPair(null);
    try {
      const body = mode === "stint" ? { compound: stint.compound, laps: stint.laps } : { stints: race, pitLossS };
      const r = await fetch(`${LAB_URL}/api/${mode}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const j = (await r.json()) as Result & { error?: string };
      if (!r.ok) throw new Error(j.error ?? `HTTP ${r.status}`);
      const strategy = { mode, stints: j.stints, pitLossS: j.pitLossS, totalMs: j.totalMs, summaries: j.summaries };
      setResult(strategy);
      const laps = j.laps.map((raw) => {
        const c = checkLap(raw);
        if ("error" in c) throw new Error(`Vuelta no válida: ${c.error}`);
        return c.lap;
      });
      if (laps.length === 2) setPair([laps[0], laps[1]]);
      // Guarda la primera y la última vuelta; la primera lleva el resumen de la simulación
      const sid = await ensureSession();
      for (let i = 0; i < laps.length; i++) {
        const lap = laps[i];
        if (i === 0) lap.meta = { ...lap.meta, strategy } as LapMessage["meta"];
        const { error } = await supabase.from("laps").insert(toRow(lap, sid));
        if (error) throw new Error(error.message);
      }
      loadHistory();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setRunning(false);
    }
  }

  const estimate = mode === "stint" ? stint.laps * 7 : raceLaps * 5.2;

  return (
    <main className="card tunnel">
      <h1>Estrategia · LC26</h1>
      <p className="muted">
        Simula tandas largas y carreras del LC26 en RISE con desgaste de neumáticos y consumo de combustible (1,26 kg por vuelta, depósito para 30 vueltas).
        La IA conduce siempre igual: las diferencias vienen del compuesto, del desgaste, del peso y de las paradas.
      </p>

      {lab === "down" && (
        <div className="msg error">
          <p>No encuentro el laboratorio en {LAB_URL}. Ábrelo en otra terminal, dentro de <code>librecorsa-telemetry</code>:</p>
          <pre>npm run as:lab</pre>
          <button className="secondary" onClick={checkLab}>Reintentar</button>
        </div>
      )}

      <div className="seg" style={{ marginBottom: 16 }}>
        <button className={mode === "stint" ? "on" : ""} onClick={() => setMode("stint")}>Tanda larga</button>
        <button className={mode === "race" ? "on" : ""} onClick={() => setMode("race")}>Carrera</button>
      </div>

      {mode === "stint" ? (
        <div className="controls">
          <h3>Compuesto</h3>
          <CompoundPicker value={stint.compound} onChange={(c) => setStint((s) => ({ ...s, compound: c }))} />
          <label className="slider">
            <span>Vueltas <strong>{stint.laps}</strong></span>
            <input type="range" min={1} max={MAX_LAPS} value={stint.laps} onChange={(e) => setStint((s) => ({ ...s, laps: Number(e.target.value) }))} />
          </label>
        </div>
      ) : (
        <div className="controls">
          <h3>Tandas (máximo {MAX_LAPS} vueltas en total)</h3>
          {race.map((s, i) => (
            <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", marginBottom: 8 }}>
              <strong>Tanda {i + 1}</strong>
              <CompoundPicker value={s.compound} onChange={(c) => setRace((r) => r.map((x, k) => (k === i ? { ...x, compound: c } : x)))} />
              <label className="slider" style={{ minWidth: 220 }}>
                <span>Vueltas <strong>{s.laps}</strong></span>
                <input type="range" min={1} max={MAX_LAPS} value={s.laps} onChange={(e) => setRace((r) => r.map((x, k) => (k === i ? { ...x, laps: Number(e.target.value) } : x)))} />
              </label>
              {race.length > 1 && <button className="link" onClick={() => setRace((r) => r.filter((_, k) => k !== i))}>Quitar</button>}
            </div>
          ))}
          {race.length < 4 && <button className="secondary" onClick={() => setRace((r) => [...r, { compound: "medium", laps: 5 }])}>Añadir parada</button>}
          <label className="slider" style={{ marginTop: 12 }}>
            <span>Tiempo perdido por parada <strong>{pitLossS} s</strong></span>
            <input type="range" min={0} max={40} value={pitLossS} onChange={(e) => setPitLossS(Number(e.target.value))} />
          </label>
          <p className={raceLaps > MAX_LAPS ? "msg error" : "muted small"}>
            {raceLaps} vueltas, {race.length - 1} parada{race.length - 1 === 1 ? "" : "s"}. {raceLaps > MAX_LAPS ? `Pasa de ${MAX_LAPS}: no hay combustible para tanto.` : ""}
          </p>
        </div>
      )}

      <button className="wide-btn" disabled={lab !== "ok" || running || (mode === "race" && raceLaps > MAX_LAPS)} onClick={simulate} style={{ marginTop: 12 }}>
        {running ? "Simulando…" : mode === "stint" ? "Simular la tanda" : "Simular la carrera"}
      </button>
      {running && <p className="muted small">Tarda unos {Math.round(estimate / 10) * 10} segundos. No cierres la pestaña.</p>}
      {error && <p className="msg error">{error}</p>}

      {result && <ResultView r={result} />}
      {pair && (
        <section className="sweep">
          <h2>Primera frente a última vuelta</h2>
          <p className="muted small">A = vuelta 1 (neumáticos nuevos, depósito lleno). B = última vuelta. Mira el grupo Neumáticos y el de Balance.</p>
          <Viewer a={{ label: "Vuelta 1", lap: pair[0] }} b={{ label: `Vuelta ${result?.summaries.length ?? ""}`, lap: pair[1] }} />
        </section>
      )}

      <section className="sweep">
        <h2>Simulaciones guardadas</h2>
        {history.length === 0 ? (
          <p className="empty">Aún no hay simulaciones.</p>
        ) : (
          <table>
            <thead>
              <tr><th>Tipo</th><th>Tandas</th><th>Vueltas</th><th>Total</th><th>Mejor vuelta</th><th /></tr>
            </thead>
            <tbody>
              {history.map((h) => {
                const s = h.meta.strategy!;
                const best = Math.min(...s.summaries.filter((l) => l.valid).map((l) => l.lapTimeMs));
                return (
                  <tr key={h.id}>
                    <td>{s.mode === "race" ? "Carrera" : "Tanda"}</td>
                    <td>{stintText(s.stints)}{s.mode === "race" && s.stints.length > 1 ? ` · parada ${s.pitLossS} s` : ""}</td>
                    <td>{s.summaries.length}</td>
                    <td>{fmtTotal(s.totalMs)}</td>
                    <td>{Number.isFinite(best) ? formatLapTime(best) : "—"}</td>
                    <td><button className="link" onClick={() => setResult(s)}>Ver</button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </section>
    </main>
  );
}

function CompoundPicker({ value, onChange }: { value: Compound; onChange: (c: Compound) => void }) {
  return (
    <div className="seg">
      {(Object.keys(NAME) as Compound[]).map((c) => (
        <button key={c} className={value === c ? "on" : ""} onClick={() => onChange(c)}>
          <span style={{ display: "inline-block", width: 8, height: 8, borderRadius: 4, background: COLOR[c], marginRight: 6 }} />
          {NAME[c]}
        </button>
      ))}
    </div>
  );
}

function ResultView({ r }: { r: { mode: "stint" | "race"; stints: Stint[]; pitLossS: number; totalMs: number; summaries: LapSummary[] } }) {
  const stops = r.stints.length - 1;
  const lapsMs = r.summaries.reduce((a, l) => a + l.lapTimeMs, 0);
  return (
    <section className="sweep">
      <h2>{r.mode === "race" ? "Resultado de la carrera" : "Resultado de la tanda"}</h2>
      <div className="readout">
        <div><small>Tiempo total</small><strong>{fmtTotal(r.totalMs)}</strong><small>{r.mode === "race" && stops ? `${fmtTotal(lapsMs)} en pista + ${stops} × ${r.pitLossS} s` : `${r.summaries.length} vueltas`}</small></div>
        <div><small>Mejor vuelta</small><strong>{formatLapTime(Math.min(...r.summaries.map((l) => l.lapTimeMs)))}</strong><small>{stintText(r.stints)}</small></div>
        <div><small>Desgaste trasero al final</small><strong>{r.summaries.length ? `${r.summaries[r.summaries.length - 1].wearPct[2].toFixed(0)} %` : "—"}</strong><small>trasero izquierdo</small></div>
        <div><small>Vueltas inválidas</small><strong>{r.summaries.filter((l) => !l.valid).length}</strong><small>pisó fuera o trompo</small></div>
      </div>
      <div className="sweep-charts" style={{ marginTop: 16 }}>
        <LapChart title="Tiempo por vuelta (s)" summaries={r.summaries} get={(l) => l.lapTimeMs / 1000} clipTop />
        <LapChart title="Desgaste del trasero izquierdo (%)" summaries={r.summaries} get={(l) => l.wearPct[2]} />
      </div>
      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Vuelta</th><th>Neumático</th><th>Tiempo</th><th>Desgaste (DI/DD/TI/TD)</th><th>Temp. neumáticos (°C)</th><th>Combustible</th><th>Subv./Sobrev.</th><th>Punta</th></tr>
          </thead>
          <tbody>
            {r.summaries.map((l) => (
              <tr key={l.lap}>
                <td>{l.lap}</td>
                <td><span style={{ color: COLOR[l.compound] }}>●</span> {NAME[l.compound]}</td>
                <td>{formatLapTime(l.lapTimeMs)}{!l.valid && <small className="muted"> (inválida)</small>}</td>
                <td>{l.wearPct.map((w) => w.toFixed(1)).join(" / ")} %</td>
                <td>{l.tyreTempC.map((t) => Math.round(t)).join(" / ")}</td>
                <td>{l.fuelKg.toFixed(1)} kg</td>
                <td>{l.understeer.toFixed(1)} / {l.oversteer.toFixed(1)}</td>
                <td>{Math.round(l.vmaxKmh)} km/h</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted small">Desgaste: DI delantero izquierdo, DD delantero derecho, TI trasero izquierdo, TD trasero derecho. Subv./Sobrev.: media del canal en la vuelta (%).</p>
    </section>
  );
}

/** Gráfica pequeña vuelta a vuelta, coloreada por compuesto; las vueltas muy lentas se cortan arriba */
function LapChart({ title, summaries, get, clipTop }: { title: string; summaries: LapSummary[]; get: (l: LapSummary) => number; clipTop?: boolean }) {
  const W = 420, H = 220, L = 50, R = 12, T = 16, B = 30;
  if (!summaries.length) return null;
  const ys = summaries.map(get);
  const sorted = [...ys].sort((a, b) => a - b);
  let yMin = sorted[0], yMax = sorted[sorted.length - 1];
  if (clipTop) yMax = Math.min(yMax, sorted[Math.floor(sorted.length * 0.5)] + 1.2);
  const pad = (yMax - yMin) * 0.08 || 0.5;
  yMin -= pad;
  yMax += pad;
  const n = summaries.length;
  const sx = (i: number) => L + (n === 1 ? 0.5 : i / (n - 1)) * (W - L - R);
  const sy = (y: number) => T + (1 - (Math.min(y, yMax) - yMin) / (yMax - yMin)) * (H - T - B);
  const ticks = [0, 0.5, 1].map((t) => yMin + t * (yMax - yMin));
  return (
    <div className="sweep-chart">
      <div className="chart-title">{title}</div>
      <svg viewBox={`0 0 ${W} ${H}`}>
        {ticks.map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={sy(v)} y2={sy(v)} stroke="#2a2d35" />
            <text x={L - 6} y={sy(v) + 4} fill="#9a9ca5" fontSize={11} textAnchor="end">{v.toFixed(yMax - yMin < 5 ? 1 : 0)}</text>
          </g>
        ))}
        {summaries.slice(1).map((l, k) => (
          <line key={l.lap} x1={sx(k)} y1={sy(ys[k])} x2={sx(k + 1)} y2={sy(ys[k + 1])} stroke={l.stint === summaries[k].stint ? COLOR[l.compound] : "#3a3e48"} strokeWidth={2} strokeDasharray={l.stint === summaries[k].stint ? undefined : "3 3"} />
        ))}
        {summaries.map((l, i) => (
          <circle key={l.lap} cx={sx(i)} cy={sy(ys[i])} r={l.valid ? 3 : 4.5} fill={l.valid ? COLOR[l.compound] : "#16181d"} stroke={COLOR[l.compound]} strokeWidth={1.5}>
            <title>{`Vuelta ${l.lap}: ${ys[i].toFixed(clipTop ? 3 : 1)}${l.valid ? "" : " (inválida)"}`}</title>
          </circle>
        ))}
        {[1, Math.ceil(n / 2), n].filter((v, i, a) => a.indexOf(v) === i).map((lap) => (
          <text key={lap} x={sx(lap - 1)} y={H - B + 16} fill="#9a9ca5" fontSize={11} textAnchor="middle">{lap}</text>
        ))}
        <text x={(L + W - R) / 2} y={H - 2} fill="#9a9ca5" fontSize={11} textAnchor="middle">vuelta</text>
      </svg>
    </div>
  );
}
