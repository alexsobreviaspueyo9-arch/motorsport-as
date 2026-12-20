-- Motorsport AS: tablas del curso. Pegar entero en Supabase → SQL Editor → Run.
-- Cada fila es de un usuario (user_id) y RLS solo deja ver y tocar las propias.

create table if not exists public.sessions (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title       text not null,
  track       text,
  car         text,
  case_id     text,                      -- caso del piloto alumno, si aplica
  created_at  timestamptz not null default now()
);

create table if not exists public.laps (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null default auth.uid() references auth.users (id) on delete cascade,
  session_id      uuid references public.sessions (id) on delete cascade,
  schema_version  int  not null,
  driver          text not null default 'player',   -- player | ai | alumno
  car             text,
  track           text,
  lap_number      int,
  lap_time_ms     int,
  valid           boolean,
  meta            jsonb not null,        -- meta completo del mensaje motorsportas:lap
  channels        jsonb not null,        -- { canal: number[] } a 50 Hz (TELEMETRY_SCHEMA.md)
  created_at      timestamptz not null default now()
);

create table if not exists public.notes (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  session_id  uuid not null references public.sessions (id) on delete cascade,
  lap_id      uuid references public.laps (id) on delete set null,
  body        text not null,
  created_at  timestamptz not null default now()
);

create index if not exists sessions_user_idx on public.sessions (user_id, created_at desc);
create index if not exists laps_session_idx  on public.laps (session_id);
create index if not exists laps_user_idx     on public.laps (user_id, created_at desc);
create index if not exists notes_session_idx on public.notes (session_id);

alter table public.sessions enable row level security;
alter table public.laps     enable row level security;
alter table public.notes    enable row level security;

drop policy if exists "own sessions" on public.sessions;
create policy "own sessions" on public.sessions for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

drop policy if exists "own laps" on public.laps;
create policy "own laps" on public.laps for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

drop policy if exists "own notes" on public.notes;
create policy "own notes" on public.notes for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
