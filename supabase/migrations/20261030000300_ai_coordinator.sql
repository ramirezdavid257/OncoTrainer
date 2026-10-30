-- OncoTrainer · 0015 · Rol "Coordinador clínico IA" como revisor y publicador
-- 1. publication_mode: añade 'ai_coordinator'
-- 2. review_events.actor_type: amplía CHECK a ('user', 'system', 'ai_coordinator')
-- 3. profiles: añade columna is_ai
-- 4. Cuenta local coordinador-ia@oncotrainer.local
-- 5. Triggers: sincronización automática de publication_mode y actor_type

-- 1. publication_mode enum
alter type public.publication_mode add value if not exists 'ai_coordinator';

-- 2. review_events actor_type CHECK
alter table public.review_events drop constraint if exists review_events_actor_type_check;
alter table public.review_events add constraint review_events_actor_type_check
  check (actor_type in ('user', 'system', 'ai_coordinator'));

-- 3. profiles is_ai
alter table public.profiles
  add column if not exists is_ai boolean not null default false;

-- 4. Cuenta local coordinador-ia@oncotrainer.local
insert into auth.users (id, email, raw_user_meta_data)
values (
  '00000000-0000-0000-0000-0000000000ea',
  'coordinador-ia@oncotrainer.local',
  '{"full_name":"Coordinador Clínico IA"}'
)
on conflict (id) do nothing;

update public.profiles
set role = 'editor',
    is_ai = true,
    onboarding_done = true,
    full_name = 'Coordinador Clínico IA',
    display_name = 'Coordinador Clínico IA'
where id = '00000000-0000-0000-0000-0000000000ea';

-- 5. Triggers de sincronización

-- 5a. content_before_update: fija publication_mode en questions según el actor
create or replace function public.content_before_update()
returns trigger
language plpgsql
as $$
declare
  v_is_ai boolean := false;
begin
  new.updated_at := now();

  -- Editar una pieza ya publicada crea una versión nueva.
  if tg_op = 'UPDATE' and old.status = 'published'
     and public.content_payload(to_jsonb(new)) is distinct from public.content_payload(to_jsonb(old)) then
    new.version := old.version + 1;
  end if;

  if auth.uid() is not null then
    select coalesce(is_ai, false) into v_is_ai from public.profiles where id = auth.uid();
  end if;

  if tg_table_name = 'questions' and new.status = 'published' then
    if v_is_ai then
      new.publication_mode := 'ai_coordinator';
    elsif auth.uid() is not null and new.publication_mode <> 'ai_verified' then
      new.publication_mode := 'specialist';
    end if;
  end if;

  if tg_op = 'INSERT' or new.status is distinct from old.status then
    if new.status in ('approved', 'rejected', 'changes_requested', 'published') then
      new.reviewed_by := coalesce(auth.uid(), new.reviewed_by);
      new.reviewed_at := now();
    end if;
    if new.status = 'published' then
      new.published_at := now();
    end if;

    -- Ciclo de vida de is_exception: se limpia al aprobar, rechazar o regenerar (changes_requested)
    if tg_table_name = 'questions' and new.status in ('approved', 'rejected', 'changes_requested') then
      new.is_exception := false;
      new.exception_reason := null;
      new.exception_at := null;
    end if;
  end if;

  return new;
end;
$$;

-- 5b. content_after_write: actor_type y content_versions adaptados a is_ai
create or replace function public.content_after_write()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  old_status public.content_status := case when tg_op = 'UPDATE' then old.status end;
  old_version integer := case when tg_op = 'UPDATE' then old.version end;
  v_mode public.publication_mode := 'specialist';
  v_actor_type text := 'user';
  v_is_ai boolean := false;
begin
  if auth.uid() is not null then
    select coalesce(is_ai, false) into v_is_ai from public.profiles where id = auth.uid();
  end if;

  if auth.uid() is null then
    v_actor_type := 'system';
  elsif v_is_ai then
    v_actor_type := 'ai_coordinator';
  else
    v_actor_type := 'user';
  end if;

  if tg_op = 'INSERT' or new.status is distinct from old_status then
    insert into public.review_events (entity_type, entity_id, version, from_status, to_status, actor, actor_type, note)
    values (tg_table_name, new.id, new.version, old_status, new.status, auth.uid(), v_actor_type, new.review_note);
  end if;

  if tg_table_name = 'questions' then
    v_mode := coalesce(new.publication_mode, 'specialist');
  else
    if v_is_ai then
      v_mode := 'ai_coordinator';
    elsif auth.uid() is null then
      v_mode := 'ai_verified';
    else
      v_mode := 'specialist';
    end if;
  end if;

  if new.status = 'published'
     and (tg_op = 'INSERT' or old_status is distinct from 'published' or new.version <> old_version) then
    insert into public.content_versions (entity_type, entity_id, version, snapshot, published_by, publication_mode)
    values (tg_table_name, new.id, new.version, public.content_snapshot(tg_table_name, to_jsonb(new)), auth.uid(), v_mode)
    on conflict (entity_type, entity_id, version)
      do update set snapshot = excluded.snapshot, published_at = now(), publication_mode = excluded.publication_mode;
  end if;

  return null;
end;
$$;

-- 5c. questions_publish_gate: validación de publicación según modo
create or replace function public.questions_publish_gate()
returns trigger
language plpgsql
as $$
declare
  n_opts int;
  n_correct int;
  n_trials int;
  n_unverified_trials int;
begin
  if new.status <> 'published' then
    return new;
  end if;

  select count(*), count(*) filter (where is_correct)
    into n_opts, n_correct
    from public.question_options where question_id = new.id;

  if n_opts <> 5 or n_correct <> 1 then
    raise exception 'Pregunta %: necesita 5 opciones y 1 correcta (tiene % y %)', new.id, n_opts, n_correct;
  end if;

  select count(*) into n_trials
    from public.question_trials qt join public.trials t on t.id = qt.trial_id
   where qt.question_id = new.id and t.status = 'published' and coalesce(t.doi_verified, false);

  if n_trials = 0 and new.competency <> 'pharmacology' then
    raise exception 'Pregunta %: necesita al menos un ensayo publicado y verificado como evidencia', new.id;
  end if;

  -- Publicación por especialista requiere sesión de usuario
  if new.publication_mode = 'specialist' and auth.uid() is null then
    raise exception 'Pregunta %: publicación por especialista requiere sesión de usuario', new.id;
  end if;

  -- Publicación por coordinador IA requiere sesión de usuario
  if new.publication_mode = 'ai_coordinator' and auth.uid() is null then
    raise exception 'Pregunta %: publicación por coordinador IA requiere sesión de usuario', new.id;
  end if;

  -- Para modos automáticos o de coordinador IA:
  if new.publication_mode in ('ai_verified', 'ai_coordinator') then
    select count(*) into n_unverified_trials
      from public.question_trials qt
      join public.trials t on t.id = qt.trial_id
     where qt.question_id = new.id
       and (t.status <> 'published' or not coalesce(t.doi_verified, false));

    if n_unverified_trials > 0 then
      raise exception 'Pregunta %: no puede autopublicarse con ensayos pendientes o sin DOI verificado', new.id;
    end if;
  end if;

  if new.publication_mode = 'ai_verified' and new.human_edited_at is not null then
    raise exception 'Pregunta %: pieza con edición humana debe ser validada y publicada por especialista', new.id;
  end if;

  return new;
end;
$$;


-- 6. Actualización de review_queue para exponer publication_mode y admitir piezas publicadas
create or replace view public.review_queue
with (security_invoker = true) as
with items as (
  select 'questions'::text as entity_type, id, coalesce(title, left(stem, 140)) as label, status, version,
         origin, scenario_id, updated_at, review_note, is_exception,
         publication_mode::text as publication_mode
  from public.questions
  where status in ('in_review', 'changes_requested', 'published')
     or (status = 'auto_verified' and (is_exception = true or human_edited_at is not null))
  union all
  select 'route_chapters', id, position || '. ' || title, status, version, origin, scenario_id, updated_at, review_note, false,
         (select cv.publication_mode::text from public.content_versions cv where cv.entity_type = 'route_chapters' and cv.entity_id = rc.id and cv.version = rc.version limit 1)
  from public.route_chapters rc where status in ('auto_verified', 'in_review', 'changes_requested', 'published')
  union all
  select 'flashcards', id, left(front, 140), status, version, origin, scenario_id, updated_at, review_note, false,
         (select cv.publication_mode::text from public.content_versions cv where cv.entity_type = 'flashcards' and cv.entity_id = fc.id and cv.version = fc.version limit 1)
  from public.flashcards fc where status in ('auto_verified', 'in_review', 'changes_requested', 'published')
  union all
  select 'algorithm_nodes', id, title, status, version, origin, scenario_id, updated_at, review_note, false,
         (select cv.publication_mode::text from public.content_versions cv where cv.entity_type = 'algorithm_nodes' and cv.entity_id = an.id and cv.version = an.version limit 1)
  from public.algorithm_nodes an where status in ('auto_verified', 'in_review', 'changes_requested', 'published')
  union all
  select 'trials', id, acronym || ' (' || year || ')', status, version, origin, null::uuid, updated_at, review_note, false,
         (select cv.publication_mode::text from public.content_versions cv where cv.entity_type = 'trials' and cv.entity_id = t.id and cv.version = t.version limit 1)
  from public.trials t where status in ('auto_verified', 'in_review', 'changes_requested', 'published')
  union all
  select 'drugs', id, generic_name, status, version, origin, null::uuid, updated_at, review_note, false, null::text from public.drugs where status in ('auto_verified', 'in_review', 'changes_requested')
  union all
  select 'drug_families', id, name, status, version, origin, null::uuid, updated_at, review_note, false, null::text from public.drug_families where status in ('auto_verified', 'in_review', 'changes_requested')
  union all
  select 'regimens', id, name, status, version, origin, null::uuid, updated_at, review_note, false, null::text from public.regimens where status in ('auto_verified', 'in_review', 'changes_requested')
  union all
  select 'toxicities', id, name, status, version, origin, null::uuid, updated_at, review_note, false, null::text from public.toxicities where status in ('auto_verified', 'in_review', 'changes_requested')
  union all
  select 'scenarios', id, name, status, version, origin, id, updated_at, review_note, false, null::text from public.scenarios where status in ('auto_verified', 'in_review', 'changes_requested')
  union all
  select 'pathologies', id, name, status, version, origin, null::uuid, updated_at, review_note, false, null::text from public.pathologies where status in ('auto_verified', 'in_review', 'changes_requested')
  union all
  select 'blocks', id, name, status, version, origin, null::uuid, updated_at, review_note, false, null::text from public.blocks where status in ('auto_verified', 'in_review', 'changes_requested')
)
select
  i.entity_type,
  i.id,
  i.label,
  i.status,
  i.version,
  i.origin,
  i.scenario_id,
  i.updated_at,
  i.review_note,
  r.label as entity_label,
  r.sort  as entity_sort,
  (select count(*) from public.verification_checks vc
    where vc.entity_type = i.entity_type and vc.entity_id = i.id and vc.version = i.version
      and not vc.passed and vc.severity = 'block') as blocking_checks,
  (select count(*) from public.verification_checks vc
    where vc.entity_type = i.entity_type and vc.entity_id = i.id and vc.version = i.version
      and not vc.passed and vc.severity = 'warn') as warnings,
  i.publication_mode
from items i
join public.content_registry r on r.entity_type = i.entity_type;

-- 7. Tabla appeals_intent para registro rápido de apelaciones en estudio
create table if not exists public.appeals_intent (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.questions(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete set null,
  note text,
  created_at timestamptz not null default now()
);

alter table public.appeals_intent enable row level security;
create policy appeals_intent_insert on public.appeals_intent for insert to authenticated with check (true);
create policy appeals_intent_select on public.appeals_intent for select to authenticated using (true);
