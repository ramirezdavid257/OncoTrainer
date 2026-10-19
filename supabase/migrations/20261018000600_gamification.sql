-- OncoTrainer · 0006 · Gamificación: XP, rachas con Pase de Guardia, logros,
-- Academic Impact Score y niveles.

create table public.xp_events (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references public.profiles (id) on delete cascade,
  amount      integer not null,
  reason      text not null,   -- 'question_answered', 'chapter_completed', 'flashcard_reviewed',
                               -- 'appeal_upheld', 'real_case_published', 'achievement'
  ref_type    text,
  ref_id      uuid,
  created_at  timestamptz not null default now()
);
create index xp_events_user_idx on public.xp_events (user_id, created_at desc);

create table public.user_stats (
  user_id           uuid primary key references public.profiles (id) on delete cascade,
  xp_total          integer not null default 0,
  current_streak    integer not null default 0,
  longest_streak    integer not null default 0,
  last_active_date  date,
  guard_passes      smallint not null default 0 check (guard_passes between 0 and 2),
  impact_score      integer not null default 0,
  updated_at        timestamptz not null default now()
);

comment on column public.user_stats.guard_passes is 'Pase de Guardia: 1 por cada 7 días de racha, máximo 2. Salva la racha si falta un día.';

-- Fecha "de estudio" en hora de Caracas, para que la racha no se corte a medianoche UTC
create or replace function public.study_date(ts timestamptz default now())
returns date
language sql
stable
as $$
  select (ts at time zone 'America/Caracas')::date;
$$;

-- Actualiza la racha. Un día sin actividad se cubre con un Pase de Guardia;
-- dos o más días sin actividad (o sin pases) reinician la racha.
create or replace function public.touch_streak(p_user uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  s public.user_stats;
  today date := public.study_date();
  gap integer;
  new_streak integer;
  passes smallint;
begin
  insert into public.user_stats (user_id) values (p_user) on conflict do nothing;
  select * into s from public.user_stats where user_id = p_user for update;

  if s.last_active_date = today then
    return;
  end if;

  gap := case when s.last_active_date is null then null else today - s.last_active_date end;
  passes := s.guard_passes;

  if gap = 1 then
    new_streak := s.current_streak + 1;
  elsif gap = 2 and passes > 0 then
    passes := passes - 1;
    new_streak := s.current_streak + 1;
  else
    new_streak := 1;
  end if;

  if new_streak > 0 and new_streak % 7 = 0 and passes < 2 then
    passes := passes + 1;
  end if;

  update public.user_stats
     set current_streak = new_streak,
         longest_streak = greatest(longest_streak, new_streak),
         last_active_date = today,
         guard_passes = passes,
         updated_at = now()
   where user_id = p_user;
end;
$$;

-- Única puerta para sumar XP (la llaman las funciones de la app, no el cliente)
create or replace function public.award_xp(p_user uuid, p_amount integer, p_reason text, p_ref_type text default null, p_ref_id uuid default null)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.xp_events (user_id, amount, reason, ref_type, ref_id)
  values (p_user, p_amount, p_reason, p_ref_type, p_ref_id);

  insert into public.user_stats (user_id, xp_total) values (p_user, p_amount)
  on conflict (user_id) do update set xp_total = user_stats.xp_total + excluded.xp_total, updated_at = now();

  perform public.touch_streak(p_user);
  perform public.evaluate_achievements(p_user);
end;
$$;

-- ---------------------------------------------------------------------------
-- Logros
-- ---------------------------------------------------------------------------

create table public.achievements (
  code        text primary key,
  name        text not null,
  description text not null,
  kind        text not null check (kind in ('streak', 'xp', 'route', 'cases', 'flashcards', 'community')),
  threshold   integer not null,
  xp_reward   integer not null default 0,
  sort        smallint not null default 0
);

create table public.user_achievements (
  user_id     uuid not null references public.profiles (id) on delete cascade,
  code        text not null references public.achievements (code) on delete cascade,
  earned_at   timestamptz not null default now(),
  primary key (user_id, code)
);

create or replace function public.evaluate_achievements(p_user uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  a record;
  v_value integer;
begin
  for a in
    select * from public.achievements x
     where not exists (select 1 from public.user_achievements ua where ua.user_id = p_user and ua.code = x.code)
  loop
    v_value := case a.kind
      when 'streak'     then (select current_streak from public.user_stats where user_id = p_user)
      when 'xp'         then (select xp_total from public.user_stats where user_id = p_user)
      when 'route'      then (select count(*) from public.chapter_progress where user_id = p_user and completed_at is not null)
      when 'cases'      then (select count(distinct question_id) from public.question_attempts qa
                                join public.questions q on q.id = qa.question_id
                               where qa.user_id = p_user and qa.is_correct and q.kind = 'clinical_case')
      when 'flashcards' then (select count(*) from public.srs_reviews where user_id = p_user)
      when 'community'  then (select impact_score from public.user_stats where user_id = p_user)
    end;

    if coalesce(v_value, 0) >= a.threshold then
      insert into public.user_achievements (user_id, code) values (p_user, a.code) on conflict do nothing;
      if a.xp_reward > 0 then
        -- directo a la tabla para no reentrar en award_xp
        insert into public.xp_events (user_id, amount, reason, ref_type)
        values (p_user, a.xp_reward, 'achievement', a.code);
        update public.user_stats set xp_total = xp_total + a.xp_reward where user_id = p_user;
      end if;
    end if;
  end loop;
end;
$$;

insert into public.achievements (code, name, description, kind, threshold, xp_reward, sort) values
  ('streak_7',     'Primera semana',          '7 días seguidos de estudio',                 'streak',     7,   20, 10),
  ('streak_30',    'Guardia completa',        '30 días seguidos de estudio',                'streak',     30, 100, 20),
  ('route_1',      'Primer capítulo',         'Completaste tu primer capítulo de la Ruta', 'route',      1,   10, 30),
  ('route_25',     'Lector de seminario',     '25 capítulos completados',                   'route',      25, 100, 40),
  ('cases_50',     'Cincuenta decisiones',    '50 casos clínicos resueltos correctamente',  'cases',      50,  50, 50),
  ('cases_250',    'Criterio clínico',        '250 casos clínicos resueltos correctamente', 'cases',      250, 200, 60),
  ('cards_500',    'Memoria de trabajo',      '500 repasos de flashcards',                  'flashcards', 500,  50, 70),
  ('impact_10',    'Primera contribución',    'Tu primera apelación aceptada',              'community',  10,  30, 80);

-- ---------------------------------------------------------------------------
-- Academic Impact Score y nivel
-- ---------------------------------------------------------------------------
-- Apelación aceptada: +10 · caso real publicado: +15 · comentario con DOI destacado: +2

create or replace function public.add_impact(p_user uuid, p_points integer)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.user_stats (user_id, impact_score) values (p_user, p_points)
  on conflict (user_id) do update set impact_score = user_stats.impact_score + excluded.impact_score, updated_at = now();
  perform public.evaluate_achievements(p_user);
end;
$$;

create or replace function public.academic_level(p_role public.user_role, p_impact integer)
returns text
language sql
immutable
as $$
  select case
    when p_role in ('validator', 'editor', 'admin') then 'Validador de Bloque'
    when p_impact >= 150 then 'Par Revisor'
    when p_impact >= 50  then 'Autor Destacado'
    else 'Colaborador Clínico'
  end;
$$;

-- Tarjeta pública de cada usuario (perfil, nivel, XP, racha) — también sirve para la clasificación
create view public.public_profiles
with (security_invoker = false) as
select
  p.id,
  coalesce(p.display_name, p.full_name) as name,
  p.role,
  p.residency_year,
  p.institution,
  p.country,
  p.years_experience,
  p.avatar_url,
  p.orcid,
  p.researchgate_url,
  p.linkedin_url,
  p.x_handle,
  coalesce(s.xp_total, 0)       as xp_total,
  coalesce(s.current_streak, 0) as current_streak,
  coalesce(s.impact_score, 0)   as impact_score,
  public.academic_level(p.role, coalesce(s.impact_score, 0)) as academic_level
from public.profiles p
left join public.user_stats s on s.user_id = p.id;

comment on view public.public_profiles is 'Solo campos públicos. Se consulta con sesión iniciada; no expone correo ni datos privados.';
