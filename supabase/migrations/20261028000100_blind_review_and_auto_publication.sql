-- OncoTrainer · 20261028000100 · Revisión automática en bucle y cola ciega
--
-- 1. Tipo enum publication_mode ('specialist', 'ai_verified')
-- 2. Columnas publication_mode, is_exception, exception_reason, exception_at, human_edited_at en questions
-- 3. Columna publication_mode en content_versions
-- 4. Tabla ai_reviews con RLS (residentes no la leen)
-- 5. Columna actor_type en review_events
-- 6. Trigger content_after_write() adaptado a publication_mode y actor_type
-- 7. Trigger content_before_update() para ciclo de vida de is_exception
-- 8. Gate reforzado: autopublicación exige todos los ensayos publicados con DOI verificado
--    y prohíbe autopublicar piezas con edición humana
-- 9. Actualización de vista questions_public (expone publication_mode)
-- 10. Actualización de review_queue (excluye auto_verified salvo excepción o human_edited_at)
-- 11. Vista blind_review_exceptions para la mesa ciega

-- 1. Tipo enum publication_mode
create type public.publication_mode as enum ('specialist', 'ai_verified');

-- 2. Columnas en questions
alter table public.questions
  add column publication_mode public.publication_mode not null default 'specialist',
  add column is_exception boolean not null default false,
  add column exception_reason text,
  add column exception_at timestamptz,
  add column human_edited_at timestamptz;

create index questions_exception_idx on public.questions (is_exception) where is_exception;

-- 3. Columna en content_versions
alter table public.content_versions
  add column publication_mode public.publication_mode not null default 'specialist';

-- 4. Tabla ai_reviews
create table public.ai_reviews (
  id              bigint generated always as identity primary key,
  entity_type     text not null default 'questions',
  entity_id       uuid not null,
  version         integer not null,
  reviewer_role   text not null check (reviewer_role in ('reviewer_a', 'reviewer_b')),
  model           text not null,
  selected_letter char(1) not null check (selected_letter in ('A', 'B', 'C', 'D', 'E')),
  matches_key     boolean not null,
  rubric          jsonb not null default '{}',
  critique        text,
  tokens_used     integer,
  latency_ms      integer,
  created_at      timestamptz not null default now()
);

create index ai_reviews_entity_idx on public.ai_reviews (entity_type, entity_id, version);

-- RLS en ai_reviews: los residentes NO pueden leerla; solo revisores leen, solo editores escriben
alter table public.ai_reviews enable row level security;

create policy ai_reviews_read on public.ai_reviews
  for select to authenticated using (public.is_reviewer());

create policy ai_reviews_write on public.ai_reviews
  for all to authenticated using (public.is_editor()) with check (public.is_editor());

-- 5. Columna actor_type en review_events
alter table public.review_events
  add column actor_type text not null default 'user' check (actor_type in ('user', 'system'));

-- 6. Trigger content_after_write(): soporta publication_mode y actor_type 'system'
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
  v_actor_type text := case when auth.uid() is null then 'system' else 'user' end;
begin
  if tg_op = 'INSERT' or new.status is distinct from old_status then
    insert into public.review_events (entity_type, entity_id, version, from_status, to_status, actor, actor_type, note)
    values (tg_table_name, new.id, new.version, old_status, new.status, auth.uid(), v_actor_type, new.review_note);
  end if;

  if tg_table_name = 'questions' then
    v_mode := coalesce(new.publication_mode, 'specialist');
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

-- 7. Trigger content_before_update(): limpiar is_exception al aprobar, rechazar o regenerar
create or replace function public.content_before_update()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();

  -- Editar una pieza ya publicada crea una versión nueva.
  if old.status = 'published'
     and public.content_payload(to_jsonb(new)) is distinct from public.content_payload(to_jsonb(old)) then
    new.version := old.version + 1;
  end if;

  if new.status is distinct from old.status then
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

-- 8. Gate reforzado de preguntas (questions_publish_gate)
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

  -- Para autopublicación por IA:
  if new.publication_mode = 'ai_verified' then
    -- Toda pieza con edición humana debe ser publicada por especialista
    if new.human_edited_at is not null then
      raise exception 'Pregunta %: pieza con edición humana debe ser validada y publicada por especialista', new.id;
    end if;

    -- NINGÚN ensayo vinculado puede estar sin publicar o sin DOI verificado
    select count(*) into n_unverified_trials
      from public.question_trials qt
      join public.trials t on t.id = qt.trial_id
     where qt.question_id = new.id
       and (t.status <> 'published' or not coalesce(t.doi_verified, false));

    if n_unverified_trials > 0 then
      raise exception 'Pregunta %: no puede autopublicarse con ensayos pendientes o sin DOI verificado', new.id;
    end if;
  end if;

  return new;
end;
$$;

-- 9. Actualizar vista questions_public (expone publication_mode)
create or replace view public.questions_public as
select id, kind, scenario_id, chapter_id, tier, competency, difficulty, title,
       vignette, vignette_data, stem, guideline_ref, is_real_case, disputed, version,
       publication_mode
from public.questions
where status = 'published';

-- 10. Actualizar vista review_queue (excluye auto_verified ordinario para questions)
create or replace view public.review_queue
with (security_invoker = true) as
with items as (
  select 'questions'::text as entity_type, id, coalesce(title, left(stem, 140)) as label, status, version,
         origin, scenario_id, updated_at, review_note, is_exception
  from public.questions
  where status in ('in_review', 'changes_requested')
     or (status = 'auto_verified' and (is_exception = true or human_edited_at is not null))
  union all
  select 'route_chapters', id, position || '. ' || title, status, version, origin, scenario_id, updated_at, review_note, false from public.route_chapters where status in ('auto_verified', 'in_review', 'changes_requested')
  union all
  select 'flashcards', id, left(front, 140), status, version, origin, scenario_id, updated_at, review_note, false from public.flashcards where status in ('auto_verified', 'in_review', 'changes_requested')
  union all
  select 'algorithm_nodes', id, title, status, version, origin, scenario_id, updated_at, review_note, false from public.algorithm_nodes where status in ('auto_verified', 'in_review', 'changes_requested')
  union all
  select 'trials', id, acronym || ' (' || year || ')', status, version, origin, null::uuid, updated_at, review_note, false from public.trials where status in ('auto_verified', 'in_review', 'changes_requested')
  union all
  select 'drugs', id, generic_name, status, version, origin, null::uuid, updated_at, review_note, false from public.drugs where status in ('auto_verified', 'in_review', 'changes_requested')
  union all
  select 'drug_families', id, name, status, version, origin, null::uuid, updated_at, review_note, false from public.drug_families where status in ('auto_verified', 'in_review', 'changes_requested')
  union all
  select 'regimens', id, name, status, version, origin, null::uuid, updated_at, review_note, false from public.regimens where status in ('auto_verified', 'in_review', 'changes_requested')
  union all
  select 'toxicities', id, name, status, version, origin, null::uuid, updated_at, review_note, false from public.toxicities where status in ('auto_verified', 'in_review', 'changes_requested')
  union all
  select 'scenarios', id, name, status, version, origin, id, updated_at, review_note, false from public.scenarios where status in ('auto_verified', 'in_review', 'changes_requested')
  union all
  select 'pathologies', id, name, status, version, origin, null::uuid, updated_at, review_note, false from public.pathologies where status in ('auto_verified', 'in_review', 'changes_requested')
  union all
  select 'blocks', id, name, status, version, origin, null::uuid, updated_at, review_note, false from public.blocks where status in ('auto_verified', 'in_review', 'changes_requested')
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
      and not vc.passed and vc.severity = 'warn') as warnings
from items i
join public.content_registry r on r.entity_type = i.entity_type;

-- 11. Vista para pestaña de Excepciones (mesa ciega)
create or replace view public.blind_review_exceptions
with (security_invoker = true) as
select
  q.id,
  q.kind,
  q.scenario_id,
  q.chapter_id,
  q.tier,
  q.competency,
  q.difficulty,
  q.title,
  q.vignette,
  q.vignette_data,
  q.stem,
  q.status,
  q.version,
  q.is_exception,
  q.exception_reason,
  q.exception_at,
  q.human_edited_at,
  q.review_note,
  q.updated_at,
  (select count(*) from public.ai_reviews ar where ar.entity_type = 'questions' and ar.entity_id = q.id) as review_count,
  (select count(*) from public.verification_checks vc
    where vc.entity_type = 'questions' and vc.entity_id = q.id and vc.version = q.version
      and not vc.passed and vc.severity = 'block') as blocking_checks
from public.questions q
where q.is_exception = true and q.status <> 'published';

grant select on public.blind_review_exceptions to authenticated;
