-- Motorsport AS: evita guardar la misma vuelta dos veces en una sesión (p. ej. llega por el simulador y luego
-- se importa el JSON de F9). Pegar en Supabase → SQL Editor → Run, una vez, después de schema.sql.
alter table public.laps
  add column if not exists lap_key text
  generated always as (coalesce(meta->>'date', '') || '#' || coalesce(lap_number::text, '')) stored;

create unique index if not exists laps_session_lap_key_uidx on public.laps (session_id, lap_key);
