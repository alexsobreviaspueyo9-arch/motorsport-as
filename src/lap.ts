// Contrato con el simulador: librecorsa-telemetry/TELEMETRY_SCHEMA.md (schemaVersion 1)
export const LAP_MESSAGE_TYPE = "motorsportas:lap";
export const SCHEMA_VERSION = 1;

export interface LapMeta {
  source: string;
  car: string;
  track: string;
  date: string;
  lapNumber: number;
  lapTimeMs: number;
  valid: boolean;
  sampleHz: number;
  samples: number;
  steerLockDeg: number | null;
  units: Record<string, string>;
  driver?: "player" | "ai" | "alumno";
}

export interface LapMessage {
  type: typeof LAP_MESSAGE_TYPE;
  schemaVersion: number;
  meta: LapMeta;
  channels: Record<string, number[]>;
}

export interface LapRow {
  id: string;
  driver: string;
  car: string | null;
  track: string | null;
  lap_number: number | null;
  lap_time_ms: number | null;
  valid: boolean | null;
  created_at: string;
}

/** Comprueba que un objeto es una vuelta válida del contrato. Devuelve el motivo si no lo es */
export function checkLap(x: unknown): { lap: LapMessage } | { error: string } {
  const m = x as Partial<LapMessage> | null;
  if (!m || typeof m !== "object") return { error: "no es un objeto" };
  if (m.type !== LAP_MESSAGE_TYPE) return { error: `type no es ${LAP_MESSAGE_TYPE}` };
  if (m.schemaVersion !== SCHEMA_VERSION) return { error: `schemaVersion ${m.schemaVersion}, se esperaba ${SCHEMA_VERSION}` };
  const meta = m.meta;
  if (!meta || typeof meta.lapTimeMs !== "number" || typeof meta.samples !== "number") return { error: "meta incompleto" };
  const ch = m.channels;
  if (!ch || typeof ch !== "object" || !Array.isArray(ch.t)) return { error: "faltan canales" };
  for (const [name, values] of Object.entries(ch)) {
    if (!Array.isArray(values) || values.length !== meta.samples) return { error: `canal ${name}: longitud distinta de meta.samples` };
    if (values.some((v) => typeof v !== "number" || !Number.isFinite(v))) return { error: `canal ${name}: valores no numéricos` };
  }
  return { lap: m as LapMessage };
}

/** Saca las vueltas de un JSON descargado con F9 ({schemaVersion, laps}) o de una vuelta suelta */
export function lapsFromFile(json: unknown): unknown[] {
  const j = json as { laps?: unknown[] } | null;
  if (j && Array.isArray(j.laps)) return j.laps;
  return [json];
}

export function toRow(lap: LapMessage, sessionId: string) {
  return {
    session_id: sessionId,
    schema_version: lap.schemaVersion,
    driver: lap.meta.driver ?? "player",
    car: lap.meta.car || null,
    track: lap.meta.track || null,
    lap_number: lap.meta.lapNumber,
    lap_time_ms: Math.round(lap.meta.lapTimeMs),
    valid: lap.meta.valid,
    meta: lap.meta,
    channels: lap.channels,
  };
}

export function formatLapTime(ms: number | null): string {
  if (ms == null) return "—";
  const m = Math.floor(ms / 60000);
  const s = ((ms % 60000) / 1000).toFixed(3).padStart(6, "0");
  return `${m}:${s}`;
}
