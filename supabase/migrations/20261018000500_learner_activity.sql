-- OncoTrainer · 0005 · Actividad del estudiante: respuestas, progreso en la Ruta,
-- repetición espaciada (SM-2) y detección de debilidades.

-- ---------------------------------------------------------------------------
-- Respuestas
-- ---------------------------------------------------------------------------

create table public.question_attempts (
  id                bigint generated always as identity primary key,
  user_id           uuid not null references public.profiles (id) on delete cascade,
  question_id       uuid not null references public.questions (id) on delete cascade,
  question_version  integer not null,          -- la versión que vio el usuario
  selected_letter   char(1) not null check (selected_letter in ('A', 'B', 'C', 'D', 'E')),
  is_correct        boolean not null,
  mode              text not null default 'study' check (mode in ('study', 'exam', 'chapter')),
  session_id        uuid,
  time_ms           integer check (time_ms >= 0),
  created_at        timestamptz not null default now()
);
create index question_attempts_user_idx on public.question_attempts (user_id, created_at desc);
create index question_attempts_question_idx on public.question_attempts (question_id);

-- El cliente no decide si acertó: se calcula aquí a partir de las opciones.
create or replace function public.answer_question(
  p_question_id uuid,
  p_letter char(1),
  p_mode text default 'study',
  p_session_id uuid default null,
  p_time_ms integer default null
)
returns table (is_correct boolean, correct_letter char(1), xp_awarded integer, real_outcome text)
language plpgsql
security definer
set search_path = public
as $$
#variable_conflict use_column
declare
  q public.questions;
  v_correct char(1);
  v_ok boolean;
  v_xp integer;
  v_first boolean;
begin
  if auth.uid() is null then
    raise exception 'Requiere sesión';
  end if;

  select * into q from public.questions where id = p_question_id and status = 'published';
  if not found then
    raise exception 'Pregunta no disponible';
  end if;

  select letter into v_correct from public.question_options where question_id = q.id and question_options.is_correct;
  v_ok := (upper(p_letter) = v_correct);

  select not exists (
    select 1 from public.question_attempts a where a.user_id = auth.uid() and a.question_id = q.id
  ) into v_first;

  insert into public.question_attempts (user_id, question_id, question_version, selected_letter, is_correct, mode, session_id, time_ms)
  values (auth.uid(), q.id, q.version, upper(p_letter), v_ok, p_mode, p_session_id, p_time_ms);

  -- XP solo en el primer intento de cada pregunta
  v_xp := case
            when not v_first then 0
            when q.kind = 'clinical_case' and v_ok then 15
            when q.kind = 'clinical_case' then 3
            when v_ok then 5
            else 1
          end;

  if v_xp > 0 then
    perform public.award_xp(auth.uid(), v_xp, 'question_answered', 'questions', q.id);
  end if;

  return query select v_ok, v_correct, v_xp, case when q.is_real_case then q.real_outcome end;
end;
$$;

-- ---------------------------------------------------------------------------
-- Progreso en la Ruta
-- ---------------------------------------------------------------------------

create table public.chapter_progress (
  user_id       uuid not null references public.profiles (id) on delete cascade,
  chapter_id    uuid not null references public.route_chapters (id) on delete cascade,
  started_at    timestamptz not null default now(),
  completed_at  timestamptz,
  primary key (user_id, chapter_id)
);

create or replace function public.complete_chapter(p_chapter_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  already timestamptz;
begin
  if auth.uid() is null then
    raise exception 'Requiere sesión';
  end if;

  select completed_at into already from public.chapter_progress
   where user_id = auth.uid() and chapter_id = p_chapter_id;

  insert into public.chapter_progress (user_id, chapter_id, completed_at)
  values (auth.uid(), p_chapter_id, now())
  on conflict (user_id, chapter_id) do update set completed_at = coalesce(chapter_progress.completed_at, now());

  if already is null then
    perform public.award_xp(auth.uid(), 30, 'chapter_completed', 'route_chapters', p_chapter_id);
  end if;
end;
$$;

-- Progreso por escenario: capítulos completados / publicados
create view public.scenario_progress
with (security_invoker = true) as
select
  s.id as scenario_id,
  p.id as user_id,
  count(c.id) as chapters_total,
  count(cp.completed_at) as chapters_done,
  case when count(c.id) > 0 and count(c.id) = count(cp.completed_at) then true else false end as route_completed
from public.scenarios s
cross join public.profiles p
join public.route_chapters c on c.scenario_id = s.id and c.status = 'published'
left join public.chapter_progress cp on cp.chapter_id = c.id and cp.user_id = p.id
where p.id = auth.uid()
group by s.id, p.id;

-- ---------------------------------------------------------------------------
-- Repetición espaciada (SM-2)
-- ---------------------------------------------------------------------------

create table public.srs_cards (
  user_id       uuid not null references public.profiles (id) on delete cascade,
  flashcard_id  uuid not null references public.flashcards (id) on delete cascade,
  ease          numeric(4, 2) not null default 2.50,
  interval_days integer not null default 0,
  repetitions   integer not null default 0,
  lapses        integer not null default 0,
  due_at        timestamptz not null default now(),
  last_rating   text check (last_rating in ('again', 'hard', 'good', 'easy')),
  last_review_at timestamptz,
  primary key (user_id, flashcard_id)
);
create index srs_cards_due_idx on public.srs_cards (user_id, due_at);

create table public.srs_reviews (
  id            bigint generated always as identity primary key,
  user_id       uuid not null references public.profiles (id) on delete cascade,
  flashcard_id  uuid not null references public.flashcards (id) on delete cascade,
  rating        text not null check (rating in ('again', 'hard', 'good', 'easy')),
  interval_days integer not null,
  reviewed_at   timestamptz not null default now()
);

-- Califica una tarjeta y programa el próximo repaso.
-- again: vuelve en 10 min · hard: ×1.2 · good: ×ease · easy: ×ease×1.3
create or replace function public.review_flashcard(p_flashcard_id uuid, p_rating text)
returns table (next_due timestamptz, interval_days integer, ease numeric)
language plpgsql
security definer
set search_path = public
as $$
#variable_conflict use_column
declare
  c public.srs_cards;
  q integer;
  v_interval integer;
  v_ease numeric(4, 2);
  v_due timestamptz;
begin
  if auth.uid() is null then
    raise exception 'Requiere sesión';
  end if;
  if p_rating not in ('again', 'hard', 'good', 'easy') then
    raise exception 'Calificación inválida: %', p_rating;
  end if;

  insert into public.srs_cards (user_id, flashcard_id)
  values (auth.uid(), p_flashcard_id)
  on conflict do nothing;

  select * into c from public.srs_cards
   where user_id = auth.uid() and flashcard_id = p_flashcard_id
   for update;

  q := case p_rating when 'again' then 1 when 'hard' then 3 when 'good' then 4 else 5 end;
  v_ease := greatest(1.30, c.ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));

  if p_rating = 'again' then
    v_interval := 0;
    v_due := now() + interval '10 minutes';
    update public.srs_cards
       set repetitions = 0, lapses = lapses + 1, ease = v_ease, interval_days = 0,
           due_at = v_due, last_rating = p_rating, last_review_at = now()
     where user_id = auth.uid() and flashcard_id = p_flashcard_id;
  else
    v_interval := case
      when c.repetitions = 0 then case p_rating when 'hard' then 1 when 'good' then 1 else 4 end
      when c.repetitions = 1 then case p_rating when 'hard' then 3 when 'good' then 6 else 8 end
      else ceil(c.interval_days * case p_rating when 'hard' then 1.2 when 'good' then v_ease else v_ease * 1.3 end)::integer
    end;
    v_due := now() + make_interval(days => v_interval);
    update public.srs_cards
       set repetitions = repetitions + 1, ease = v_ease, interval_days = v_interval,
           due_at = v_due, last_rating = p_rating, last_review_at = now()
     where user_id = auth.uid() and flashcard_id = p_flashcard_id;
  end if;

  insert into public.srs_reviews (user_id, flashcard_id, rating, interval_days)
  values (auth.uid(), p_flashcard_id, p_rating, v_interval);

  perform public.award_xp(auth.uid(), 2, 'flashcard_reviewed', 'flashcards', p_flashcard_id);

  return query select v_due, v_interval, v_ease;
end;
$$;

-- ---------------------------------------------------------------------------
-- Debilidades: precisión por bloque × competencia (para "Tus debilidades")
-- ---------------------------------------------------------------------------

create view public.my_competency_stats
with (security_invoker = true) as
select
  a.user_id,
  b.id   as block_id,
  b.name as block_name,
  q.competency,
  count(*)                                   as attempts,
  count(*) filter (where a.is_correct)       as correct,
  round(100.0 * count(*) filter (where a.is_correct) / count(*), 1) as accuracy_pct,
  max(a.created_at)                          as last_attempt_at
from public.question_attempts a
join public.questions q   on q.id = a.question_id
join public.scenarios s   on s.id = q.scenario_id
join public.pathologies p on p.id = s.pathology_id
join public.blocks b      on b.id = p.block_id
where a.user_id = auth.uid()
group by a.user_id, b.id, b.name, q.competency;

-- Peor primero, con mínimo de 5 intentos para no alarmar por ruido
create view public.my_weaknesses
with (security_invoker = true) as
select *
from public.my_competency_stats
where attempts >= 5
order by accuracy_pct asc, attempts desc;
