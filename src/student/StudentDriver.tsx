import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { supabase } from "../supabase";
import { checkLap, formatLapTime, toRow, type LapMessage } from "../lap";
import { align } from "../analysis";
import Viewer from "../Viewer";

const LAB_URL = ((import.meta.env.VITE_LAB_URL as string | undefined) || "http://localhost:3100").replace(/\/+$/, "");
/** Diferencia con la referencia por debajo de la cual el caso cuenta como resuelto (s) */
const SOLVED_S = 0.02;

type Action = "brakeLater" | "brakeEarlier" | "moreApexSpeed" | "lessApexSpeed" | "throttleEarlier" | "throttleLater";
interface Instruction {
  corner: string;
  action: Action;
  amount: number;
}
interface Corner {
  corner: string;
  fromM: number;
  toM: number;
}
interface Case {
  id: string;
  title: string;
  brief: string;
  track: string;
  corners: Corner[];
}
interface LapRowMeta {
  reference?: boolean;
  instructions?: Instruction[];
  round?: Instruction[];
}
interface Row {
  id: string;
  driver: string;
  lap_time_ms: number | null;
  valid: boolean | null;
  created_at: string;
  meta: LapRowMeta;
}

const ACTIONS: { id: Action; label: string }[] = [
  { id: "brakeLater", label: "Frena más tarde" },
  { id: "brakeEarlier", label: "Frena antes" },
  { id: "moreApexSpeed", label: "Lleva más velocidad en la curva" },
  { id: "lessApexSpeed", label: "Entra más despacio" },
  { id: "throttleEarlier", label: "Acelera antes" },
  { id: "throttleLater", label: "Acelera más tarde" },
];
const AMOUNTS = [
  { v: 1, label: "un poco" },
  { v: 2, label: "bastante" },
  { v: 3, label: "mucho" },
];
const actionLabel = (a: Action) => ACTIONS.find((x) => x.id === a)?.label ?? a;
const amountLabel = (v: number) => AMOUNTS.find((x) => x.v === v)?.label ?? String(v);

/** "T3" → "Curva 3", "T6-7" → "Curvas 6-7", "T8-9-10-11-12-13" → "Curvas 8 a 13" */
export function cornerName(label: string): string {
  const nums = label.replace(/^T/, "").split("-");
  if (nums.length === 1) return `Curva ${nums[0]}`;
  if (nums.length === 2) return `Curvas ${nums[0]}-${nums[1]}`;
  return `Curvas ${nums[0]} a ${nums[nums.length - 1]}`;
}

async function lab<T>(path: string, body?: unknown): Promise<T> {
  const r = await fetch(`${LAB_URL}${path}`, body === undefined ? undefined : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const j = await r.json();
  if (!r.ok) throw new Error(j.error ?? `HTTP ${r.status}`);
  return j as T;
}

export default function StudentDriver({ initialCaseId }: { initialCaseId?: string }) {
  const [cases, setCases] = useState<Case[] | null>(null);
  const [labDown, setLabDown] = useState(false);
  const [open, setOpen] = useState<Case | null>(null);

  const load = useCallback(() => {
    setLabDown(false);
    lab<{ cases: Case[] }>("/api/student/cases")
      .then((j) => {
        setCases(j.cases);
        const start = j.cases.find((c) => c.id === initialCaseId);
        if (start) setOpen(start);
      })
      .catch(() => setLabDown(true));
  }, [initialCaseId]);
  useEffect(load, [load]);

  if (open) return <CaseView c={open} onBack={() => setOpen(null)} />;

  return (
    <main className="card wide">
      <h1>Piloto alumno</h1>
      <p className="muted">
        Cada caso es un piloto con fallos escondidos en algunas curvas. Tu trabajo como ingeniero: comparar su vuelta con la de referencia, encontrar
        dónde y por qué pierde tiempo, y darle órdenes hasta que iguale a la referencia.
      </p>
      {labDown && (
        <div className="msg error">
          <p>
            No encuentro el laboratorio en {LAB_URL}. Ábrelo en otra terminal, dentro de <code>librecorsa-telemetry</code>:
          </p>
          <pre>npm run as:lab</pre>
          <button className="secondary" onClick={load}>Reintentar</button>
        </div>
      )}
      {cases === null && !labDown && <p>Cargando…</p>}
      <ul className="cases">
        {cases?.map((c) => {
          const m = c.title.match(/^Caso (\d+) · (.*)$/);
          return (
            <li key={c.id} className="clickable" onClick={() => setOpen(c)}>
              <span className="n">{m ? m[1].padStart(2, "0") : ""}</span>
              <strong>{m ? m[2] : c.title}</strong>
              <small>{c.brief}</small>
            </li>
          );
        })}
      </ul>
    </main>
  );
}

function CaseView({ c, onBack }: { c: Case; onBack: () => void }) {
  const title = `Piloto alumno · ${c.title}`;
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [rows, setRows] = useState<Row[] | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [sel, setSel] = useState<string | null>(null);
  const [full, setFull] = useState<Record<string, LapMessage>>({});
  const [draft, setDraft] = useState<Instruction[]>([]);
  // También en una ref: varias llamadas seguidas dentro de la misma función ven el valor nuevo
  const sessionRef = useRef<string | null>(null);

  const load = useCallback(async (known?: string) => {
    let id = known ?? sessionRef.current;
    if (!id) {
      const { data } = await supabase.from("sessions").select("id").eq("title", title).limit(1);
      id = data?.[0]?.id ?? null;
      if (!id) return setRows([]);
      sessionRef.current = id;
      setSessionId(id);
    }
    const { data, error } = await supabase
      .from("laps")
      .select("id, driver, lap_time_ms, valid, created_at, meta")
      .eq("session_id", id)
      .order("created_at", { ascending: true });
    if (error) return setError(error.message);
    setRows(data as Row[]);
  }, [title]);
  useEffect(() => {
    load();
  }, [load]);

  const reference = rows?.find((r) => r.meta?.reference) ?? null;
  const attempts = useMemo(() => (rows ?? []).filter((r) => r.driver === "alumno"), [rows]);
  const last = attempts[attempts.length - 1] ?? null;
  const shown = attempts.find((a) => a.id === sel) ?? last;
  const gap = (r: Row | null) => (r && reference && r.lap_time_ms != null && reference.lap_time_ms != null ? (r.lap_time_ms - reference.lap_time_ms) / 1000 : null);
  const solved = last && last.valid !== false && gap(last) !== null && gap(last)! <= SOLVED_S;

  // Canales de la referencia y del intento que se ve
  useEffect(() => {
    const want = [reference?.id, shown?.id].filter((id): id is string => !!id && !full[id]);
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
  }, [reference?.id, shown?.id, full]);

  async function ensureSession(): Promise<string> {
    if (sessionRef.current) return sessionRef.current;
    const { data, error } = await supabase.from("sessions").insert({ title, track: c.track, car: "lc26", case_id: c.id }).select("id").single();
    if (error) throw new Error(error.message);
    sessionRef.current = data.id;
    setSessionId(data.id);
    return data.id;
  }

  async function runAndSave(body: Record<string, unknown>, extraMeta: Record<string, unknown> = {}) {
    const { laps } = await lab<{ laps: unknown[] }>("/api/student/run", { caseId: c.id, laps: 1, ...body });
    const sid = await ensureSession();
    let id: string | null = null;
    for (const raw of laps) {
      const ch = checkLap(raw);
      if ("error" in ch) throw new Error(`Vuelta no válida: ${ch.error}`);
      ch.lap.meta = { ...ch.lap.meta, ...extraMeta } as LapMessage["meta"];
      const { data, error } = await supabase.from("laps").insert(toRow(ch.lap, sid)).select("id").single();
      if (error) throw new Error(error.message);
      id = data.id;
    }
    await load(sid);
    return id;
  }

  async function start() {
    setError(null);
    try {
      setBusy("Vuelta de referencia…");
      if (!reference) await runAndSave({ reference: true });
      setBusy("Primera vuelta del piloto…");
      await runAndSave({ instructions: [] }, { round: [] });
      setSel(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(null);
    }
  }

  async function send() {
    const round = draft.filter((d) => d.corner);
    if (!round.length) return;
    setError(null);
    setBusy("El piloto está en pista con tus órdenes…");
    try {
      const instructions = [...(last?.meta.instructions ?? []), ...round];
      await runAndSave({ instructions }, { round });
      setDraft([]);
      setSel(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(null);
    }
  }

  async function restart() {
    if (!sessionId) return;
    await supabase.from("laps").delete().eq("session_id", sessionId).eq("driver", "alumno");
    setSel(null);
    await load();
  }

  const refLap = reference ? full[reference.id] : undefined;
  const shownLap = shown ? full[shown.id] : undefined;
  const cornerLoss = useMemo(() => (refLap && shownLap ? lossPerCorner(refLap, shownLap, c.corners) : null), [refLap, shownLap, c.corners]);

  return (
    <main className="card tunnel">
      <button className="link" onClick={onBack}>← Casos</button>
      <h1>{c.title}</h1>
      <p className="muted">{c.brief}</p>
      {error && <p className="msg error">{error}</p>}
      {rows === null && <p>Cargando…</p>}

      {rows !== null && !last && (
        <button disabled={!!busy} onClick={start}>{busy ?? "Empezar el caso"}</button>
      )}

      {last && (
        <>
          {solved && (
            <p className="msg solved">
              Caso resuelto en {attempts.length - 1} {attempts.length - 1 === 1 ? "ronda" : "rondas"} de órdenes: el piloto ya va igual que la referencia.
            </p>
          )}
          <table>
            <thead>
              <tr>
                <th />
                <th>Intento</th>
                <th>Vuelta</th>
                <th>Frente a la referencia</th>
                <th>Órdenes de esa ronda</th>
              </tr>
            </thead>
            <tbody>
              {reference && (
                <tr>
                  <td />
                  <td>Referencia</td>
                  <td>{formatLapTime(reference.lap_time_ms)}</td>
                  <td>—</td>
                  <td className="muted">Sin fallos</td>
                </tr>
              )}
              {attempts.map((a, i) => {
                const g = gap(a);
                return (
                  <tr key={a.id}>
                    <td><input type="radio" name="attempt" checked={shown?.id === a.id} onChange={() => setSel(a.id)} /></td>
                    <td>{i + 1}</td>
                    <td>
                      {formatLapTime(a.lap_time_ms)}
                      {a.valid === false && <small className="muted"> (pisó fuera)</small>}
                    </td>
                    <td>{g === null ? "—" : `${g >= 0 ? "+" : ""}${g.toFixed(3)} s`}</td>
                    <td>
                      {(a.meta.round ?? []).length === 0
                        ? <span className="muted">{i === 0 ? "Su vuelta de partida" : "—"}</span>
                        : a.meta.round!.map((r, k) => <div key={k}>{cornerName(r.corner)}: {actionLabel(r.action).toLowerCase()}, {amountLabel(r.amount)}</div>)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="tunnel-grid" style={{ marginTop: 20 }}>
            <div>
              <h2>Tiempo perdido por curva</h2>
              <p className="muted small">Intento {attempts.findIndex((a) => a.id === shown?.id) + 1} frente a la referencia. + = el piloto pierde tiempo ahí.</p>
              {cornerLoss ? (
                <CornerBars items={cornerLoss} />
              ) : (
                <p>Cargando…</p>
              )}
            </div>
            <div className="controls">
              <h3>Órdenes al piloto</h3>
              {draft.map((d, i) => (
                <div key={i} className="order">
                  <select value={d.corner} onChange={(e) => setDraft((x) => x.map((y, k) => (k === i ? { ...y, corner: e.target.value } : y)))}>
                    {c.corners.map((k) => <option key={k.corner} value={k.corner}>{cornerName(k.corner)}</option>)}
                  </select>
                  <select value={d.action} onChange={(e) => setDraft((x) => x.map((y, k) => (k === i ? { ...y, action: e.target.value as Action } : y)))}>
                    {ACTIONS.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}
                  </select>
                  <select value={d.amount} onChange={(e) => setDraft((x) => x.map((y, k) => (k === i ? { ...y, amount: Number(e.target.value) } : y)))}>
                    {AMOUNTS.map((a) => <option key={a.v} value={a.v}>{a.label}</option>)}
                  </select>
                  <button className="link" onClick={() => setDraft((x) => x.filter((_, k) => k !== i))}>Quitar</button>
                </div>
              ))}
              <button className="secondary wide-btn" onClick={() => setDraft((x) => [...x, { corner: c.corners[0]?.corner ?? "", action: "brakeLater", amount: 1 }])}>
                + Añadir orden
              </button>
              <button className="wide-btn" disabled={!!busy || draft.length === 0} onClick={send}>{busy ?? "Mandar al piloto a pista"}</button>
              <p className="muted small">
                Las órdenes se suman a las de rondas anteriores: el piloto no olvida lo que ya le dijiste. Si te pasas corrigiendo, cometerá el
                error contrario.
              </p>
              <button className="link" disabled={!!busy} onClick={restart}>Reiniciar el caso</button>
            </div>
          </div>

          {refLap && shownLap && (
            <Viewer a={{ label: "Referencia", lap: refLap }} b={{ label: `Intento ${attempts.findIndex((a) => a.id === shown?.id) + 1}`, lap: shownLap }} />
          )}
        </>
      )}
    </main>
  );
}

/** Tiempo que B pierde frente a A en cada curva (s): el delta al final del tramo menos al principio */
function lossPerCorner(a: LapMessage, b: LapMessage, corners: Corner[]) {
  const { dist, delta } = align([a, b], []);
  if (!delta || dist.length < 2) return [];
  const at = (m: number) => {
    if (m <= dist[0]) return delta[0];
    if (m >= dist[dist.length - 1]) return delta[delta.length - 1];
    const i = Math.min(dist.length - 2, Math.floor((m - dist[0]) / (dist[1] - dist[0])));
    return delta[i];
  };
  const end = dist[dist.length - 1];
  return corners.map((k) => ({
    corner: k.corner,
    seconds: k.fromM <= k.toM ? at(k.toM) - at(k.fromM) : at(end) - at(k.fromM) + at(k.toM) - at(0),
  }));
}

function CornerBars({ items }: { items: { corner: string; seconds: number }[] }) {
  const max = Math.max(0.05, ...items.map((i) => Math.abs(i.seconds)));
  return (
    <div className="corner-bars">
      {items.map((i) => {
        const w = (Math.abs(i.seconds) / max) * 50;
        const lose = i.seconds > 0.005;
        const gain = i.seconds < -0.005;
        return (
          <div key={i.corner} className="corner-bar">
            <span>{cornerName(i.corner)}</span>
            <div className="track">
              <div className="mid" />
              {(lose || gain) && <div className={lose ? "bar lose" : "bar gain"} style={lose ? { left: "50%", width: `${w}%` } : { right: "50%", width: `${w}%` }} />}
            </div>
            <strong>{`${i.seconds >= 0 ? "+" : ""}${i.seconds.toFixed(3)} s`}</strong>
          </div>
        );
      })}
    </div>
  );
}
