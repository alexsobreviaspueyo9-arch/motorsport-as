import { useCallback, useEffect, useRef, useState, type ChangeEvent } from "react";
import { supabase, type Session } from "./supabase";
import { checkLap, formatLapTime, lapsFromFile, toRow, type LapMessage, type LapRow } from "./lap";
import Viewer, { type ViewerLap } from "./Viewer";

const SIM_URL = ((import.meta.env.VITE_SIM_URL as string | undefined) || "http://localhost:3000").replace(/\/+$/, "");
const SIM_ORIGIN = new URL(SIM_URL).origin;
const DRIVER_LABEL: Record<string, string> = { player: "Tú", ai: "IA", alumno: "Alumno" };

export default function SessionView({ session, onBack }: { session: Session; onBack: () => void }) {
  const [laps, setLaps] = useState<LapRow[] | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const simRef = useRef<Window | null>(null);
  const [selA, setSelA] = useState<string | null>(null);
  const [selB, setSelB] = useState<string | null>(null);
  const [full, setFull] = useState<Record<string, LapMessage>>({});

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("laps")
      .select("id, driver, car, track, lap_number, lap_time_ms, valid, created_at")
      .eq("session_id", session.id)
      .order("created_at", { ascending: true });
    if (error) setError(error.message);
    else setLaps(data);
  }, [session.id]);

  useEffect(() => {
    load();
  }, [load]);

  // Por defecto, A = la mejor vuelta válida
  useEffect(() => {
    if (selA || !laps?.length) return;
    const valid = laps.filter((l) => l.valid && l.lap_time_ms);
    const pick = (valid.length ? valid : laps).reduce((b, l) => ((l.lap_time_ms ?? Infinity) < (b.lap_time_ms ?? Infinity) ? l : b));
    setSelA(pick.id);
  }, [laps, selA]);

  // Descarga los canales de las vueltas elegidas (solo una vez cada una)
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

  const label = (id: string) => {
    const l = laps?.find((x) => x.id === id);
    return l ? `Vuelta ${l.lap_number} (${DRIVER_LABEL[l.driver] ?? l.driver})` : "";
  };
  const viewA: ViewerLap | null = selA && full[selA] ? { label: label(selA), lap: full[selA] } : null;
  const viewB: ViewerLap | null = selB && selB !== selA && full[selB] ? { label: label(selB), lap: full[selB] } : null;

  /** Guarda vueltas ya validadas; las repetidas (misma fecha y número) se ignoran */
  const save = useCallback(
    async (items: LapMessage[]) => {
      let saved = 0;
      for (const lap of items) {
        const { error } = await supabase
          .from("laps")
          .upsert(toRow(lap, session.id), { onConflict: "session_id,lap_key", ignoreDuplicates: true });
        if (error) {
          setError(`Vuelta ${lap.meta.lapNumber}: ${error.message}`);
          continue;
        }
        saved++;
      }
      await load();
      return saved;
    },
    [session.id, load]
  );

  // Vueltas que manda el simulador al cerrar cada una (postMessage desde la ventana que abrimos)
  useEffect(() => {
    const onMessage = async (e: MessageEvent) => {
      if (e.origin !== SIM_ORIGIN) return;
      if ((e.data as { type?: string } | null)?.type !== "motorsportas:lap") return;
      const res = checkLap(e.data);
      if ("error" in res) return setError(`Vuelta rechazada: ${res.error}`);
      setStatus(`Guardando vuelta ${res.lap.meta.lapNumber} (${formatLapTime(res.lap.meta.lapTimeMs)})…`);
      await save([res.lap]);
      setStatus(`Vuelta ${res.lap.meta.lapNumber} guardada. Esperando la siguiente…`);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [save]);

  function openSim() {
    // Sin noopener: el simulador necesita window.opener para enviarnos las vueltas
    simRef.current = window.open(`${SIM_URL}/play?telemetry=1`, "motorsportas-sim");
    setError(null);
    setStatus(simRef.current ? "Simulador abierto. Cada vuelta completa aparecerá aquí sola." : "El navegador ha bloqueado la ventana: permite ventanas emergentes para localhost:5173.");
  }

  async function importFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setError(null);
    let json: unknown;
    try {
      json = JSON.parse(await file.text());
    } catch {
      return setError("El archivo no es un JSON válido");
    }
    const good: LapMessage[] = [];
    const bad: string[] = [];
    lapsFromFile(json).forEach((x, i) => {
      const r = checkLap(x);
      if ("error" in r) bad.push(`#${i + 1}: ${r.error}`);
      else good.push(r.lap);
    });
    setStatus(`Importando ${good.length} vuelta(s)…`);
    const saved = await save(good);
    setStatus(`${saved} vuelta(s) importadas de ${file.name}.`);
    if (bad.length) setError(`Rechazadas: ${bad.join("; ")}`);
  }

  async function remove(id: string) {
    const { error } = await supabase.from("laps").delete().eq("id", id);
    if (error) setError(error.message);
    else load();
  }

  const best = laps?.filter((l) => l.valid && l.lap_time_ms).reduce<number | null>((b, l) => (b == null || l.lap_time_ms! < b ? l.lap_time_ms : b), null);

  return (
    <main className="card wide">
      <button className="link" onClick={onBack}>
        ← Sesiones
      </button>
      <h1>{session.title}</h1>
      <div className="actions">
        <button onClick={openSim}>Abrir simulador</button>
        <label className="button secondary">
          Importar JSON (F9)
          <input type="file" accept=".json,application/json" onChange={importFile} hidden />
        </label>
      </div>
      {status && <p className="msg">{status}</p>}
      {error && <p className="msg error">{error}</p>}
      {laps === null && !error && <p>Cargando…</p>}
      {laps?.length === 0 && <p className="empty">Aún no hay vueltas. Abre el simulador y da una vuelta completa, o importa un JSON.</p>}
      {laps && laps.length > 0 && (
        <table>
          <thead>
            <tr>
              <th title="Vuelta de referencia">A</th>
              <th title="Vuelta a comparar">B</th>
              <th>Vuelta</th>
              <th>Tiempo</th>
              <th>Piloto</th>
              <th>Coche · Circuito</th>
              <th>Válida</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {laps.map((l) => (
              <tr key={l.id} className={l.lap_time_ms === best ? "best" : undefined}>
                <td>
                  <input type="radio" name="selA" checked={selA === l.id} onChange={() => setSelA(l.id)} aria-label="Referencia A" />
                </td>
                <td>
                  <input
                    type="radio"
                    name="selB"
                    checked={selB === l.id}
                    onChange={() => setSelB(l.id)}
                    onClick={() => selB === l.id && setSelB(null)}
                    aria-label="Comparar B"
                  />
                </td>
                <td>{l.lap_number ?? "—"}</td>
                <td className="mono">{formatLapTime(l.lap_time_ms)}</td>
                <td>{DRIVER_LABEL[l.driver] ?? l.driver}</td>
                <td>
                  {l.car} · {l.track}
                </td>
                <td>{l.valid ? "Sí" : "No"}</td>
                <td>
                  <button className="link" onClick={() => remove(l.id)} title="Borrar vuelta">
                    Borrar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {laps && laps.length > 0 && <p className="muted small">Elige A (referencia) y B (la que quieres analizar). Vuelve a pulsar B para quitarla.</p>}
      {viewA && <Viewer a={viewA} b={viewB} />}
      {selA && !viewA && <p>Cargando canales…</p>}
    </main>
  );
}
