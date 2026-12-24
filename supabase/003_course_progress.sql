-- Motorsport AS: progreso del curso. Pegar entero en Supabase → SQL Editor → Run (una vez).
create table if not exists public.course_progress (
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  session_id  text not null,                 -- "w01-s1"
  done_at     timestamptz,                   -- null = empezada, sin terminar
  quiz_score  int,                           -- aciertos del mini test
  quiz_total  int,
  notes       text,                          -- tus apuntes de la sesión
  updated_at  timestamptz not null default now(),
  primary key (user_id, session_id)
);

alter table public.course_progress enable row level security;

drop policy if exists "own progress" on public.course_progress;
create policy "own progress" on public.course_progress
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));
