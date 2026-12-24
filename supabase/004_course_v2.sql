-- Motorsport AS: curso v2 (sesiones de 1 h). Pegar entero en Supabase → SQL Editor → Run (una vez).

-- Más datos por sesión: minutos reales y aciertos de las preguntas sobre las gráficas
alter table public.course_progress add column if not exists minutes int;
alter table public.course_progress add column if not exists checks_score int;
alter table public.course_progress add column if not exists checks_total int;

-- Tarjetas de repaso espaciado (SM-2)
create table if not exists public.course_cards (
  user_id       uuid not null default auth.uid() references auth.users (id) on delete cascade,
  card_id       text not null,               -- "w01-s1-c0"
  ease          real not null default 2.5,
  interval_days int  not null default 0,
  reps          int  not null default 0,
  due           date not null default current_date,
  updated_at    timestamptz not null default now(),
  primary key (user_id, card_id)
);

alter table public.course_cards enable row level security;

drop policy if exists "own cards" on public.course_cards;
create policy "own cards" on public.course_cards
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));
