-- OncoTrainer · 0004 · Contenido de aprendizaje
--
-- Ruta de aprendizaje (capítulos que cuentan la evolución del tratamiento),
-- preguntas (casos clínicos y preguntas de control), flashcards y casos reales.

-- ---------------------------------------------------------------------------
-- Ruta de aprendizaje
-- ---------------------------------------------------------------------------

create table public.route_chapters (
  id            uuid primary key default gen_random_uuid(),
  scenario_id   uuid not null references public.scenarios (id) on delete cascade,
  position      smallint not null check (position > 0),
  title         text not null,               -- 'El problema: HER2+ antes del trastuzumab'
  era           text,                        -- '1998–2005'
  narrative     text not null,               -- texto del capítulo (Markdown)
  paradigm_shift text,                       -- 'Cambio de estándar' resaltado al final
  reading_minutes smallint,
  status            public.content_status not null default 'draft_ai',
  version           integer not null default 1,
  origin            public.content_origin not null default 'ai',
  generation_job_id uuid references public.generation_jobs (id) on delete set null,
  review_note       text,
  reviewed_by       uuid references public.profiles (id),
  reviewed_at       timestamptz,
  published_at      timestamptz,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  unique (scenario_id, position)
);
select public.attach_content_workflow('route_chapters');

-- Ensayos que presenta cada capítulo (con su tarjeta)
create table public.chapter_trials (
  chapter_id uuid not null references public.route_chapters (id) on delete cascade,
  trial_id   uuid not null references public.trials (id) on delete restrict,
  sort       smallint not null default 0,
  primary key (chapter_id, trial_id)
);

-- Fármacos que aparecen en el capítulo (chips)
create table public.chapter_drugs (
  chapter_id uuid not null references public.route_chapters (id) on delete cascade,
  drug_id    uuid not null references public.drugs (id) on delete restrict,
  emphasis   boolean not null default false,
  primary key (chapter_id, drug_id)
);

-- Nodos del algoritmo que "enciende" cada capítulo. El algoritmo parcial de
-- un capítulo = todos los nodos de los capítulos con position <= la suya.
create table public.chapter_nodes (
  chapter_id uuid not null references public.route_chapters (id) on delete cascade,
  node_id    uuid not null references public.algorithm_nodes (id) on delete cascade,
  primary key (chapter_id, node_id)
);

-- ---------------------------------------------------------------------------
-- Preguntas: casos clínicos y preguntas de control de capítulo
-- ---------------------------------------------------------------------------

create table public.questions (
  id             uuid primary key default gen_random_uuid(),
  kind           text not null check (kind in ('clinical_case', 'chapter_check')),
  scenario_id    uuid not null references public.scenarios (id) on delete cascade,
  chapter_id     uuid references public.route_chapters (id) on delete set null,
  tier           smallint not null check (tier between 1 and 3),
  competency     public.competency not null,
  difficulty     smallint not null default 2 check (difficulty between 1 and 3),
  title          text,                       -- 'Carcinoma de mama HER2+ con enfermedad residual'
  vignette       text,                       -- viñeta clínica (casos)
  vignette_data  jsonb not null default '[]',-- celdas estructuradas: [{"label":"FEVI","value":"58 %"}]
  stem           text not null,              -- la pregunta en sí
  rationale      text not null,              -- justificación clínica de la correcta
  guideline_ref  text,                       -- 'ESMO 2023: Nivel I, A'
  is_real_case   boolean not null default false,
  real_outcome   text,                       -- desenlace real, se desbloquea tras responder
  real_case_id   uuid,                       -- envío de la comunidad que lo originó
  disputed       boolean not null default false,
  search_vector  tsvector generated always as (
                   to_tsvector('spanish', coalesce(title, '') || ' ' || coalesce(stem, ''))
                 ) stored,
  status            public.content_status not null default 'draft_ai',
  version           integer not null default 1,
  origin            public.content_origin not null default 'ai',
  generation_job_id uuid references public.generation_jobs (id) on delete set null,
  review_note       text,
  reviewed_by       uuid references public.profiles (id),
  reviewed_at       timestamptz,
  published_at      timestamptz,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  check (kind <> 'chapter_check' or chapter_id is not null),
  check (kind <> 'clinical_case' or vignette is not null)
);
select public.attach_content_workflow('questions');
create index questions_scenario_idx on public.questions (scenario_id, kind, tier);
create index questions_chapter_idx on public.questions (chapter_id);
create index questions_search_idx on public.questions using gin (search_vector);

create table public.question_options (
  question_id  uuid not null references public.questions (id) on delete cascade,
  letter       char(1) not null check (letter in ('A', 'B', 'C', 'D', 'E')),
  body         text not null,
  hint         text,                         -- línea gris bajo la opción ('Estrategia pre-KATHERINE')
  is_correct   boolean not null default false,
  explanation  text not null,                -- por qué es correcta o por qué falla
  primary key (question_id, letter)
);
create unique index question_options_one_correct on public.question_options (question_id) where is_correct;

create table public.question_trials (
  question_id uuid not null references public.questions (id) on delete cascade,
  trial_id    uuid not null references public.trials (id) on delete restrict,
  primary key (question_id, trial_id)
);

create table public.question_drugs (
  question_id uuid not null references public.questions (id) on delete cascade,
  drug_id     uuid not null references public.drugs (id) on delete restrict,
  primary key (question_id, drug_id)
);

-- Regla de publicación: 5 opciones A–E, exactamente 1 correcta, todas explicadas,
-- y al menos un ensayo publicado que la respalde (salvo preguntas de farmacología pura).
create or replace function public.questions_publish_gate()
returns trigger
language plpgsql
as $$
declare
  n_opts int;
  n_correct int;
  n_trials int;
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
   where qt.question_id = new.id and t.status = 'published';

  if n_trials = 0 and new.competency <> 'pharmacology' then
    raise exception 'Pregunta %: necesita al menos un ensayo publicado como evidencia', new.id;
  end if;

  return new;
end;
$$;
create trigger questions_publish_gate before update on public.questions
  for each row execute function public.questions_publish_gate();

-- Cambiar opciones o evidencia de una pregunta publicada también crea versión nueva
create or replace function public.bump_parent_question_version()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  qid uuid := coalesce(new.question_id, old.question_id);
begin
  update public.questions
     set version = version + 1, updated_at = now()
   where id = qid and status = 'published';
  return null;
end;
$$;
create trigger question_options_bump after insert or update or delete on public.question_options
  for each row execute function public.bump_parent_question_version();
create trigger question_trials_bump after insert or update or delete on public.question_trials
  for each row execute function public.bump_parent_question_version();

-- La foto publicada de una pregunta incluye sus opciones y su evidencia,
-- y la de un capítulo sus ensayos, fármacos y nodos.
create or replace function public.content_snapshot(tbl text, rec jsonb)
returns jsonb
language plpgsql
stable
as $$
declare
  rid uuid := (rec ->> 'id')::uuid;
begin
  if tbl = 'questions' then
    return rec || jsonb_build_object(
      'options', (select coalesce(jsonb_agg(to_jsonb(o) - 'question_id' order by o.letter), '[]')
                    from public.question_options o where o.question_id = rid),
      'trial_ids', (select coalesce(jsonb_agg(trial_id), '[]') from public.question_trials where question_id = rid),
      'drug_ids', (select coalesce(jsonb_agg(drug_id), '[]') from public.question_drugs where question_id = rid));
  elsif tbl = 'route_chapters' then
    return rec || jsonb_build_object(
      'trial_ids', (select coalesce(jsonb_agg(trial_id order by sort), '[]') from public.chapter_trials where chapter_id = rid),
      'drug_ids', (select coalesce(jsonb_agg(drug_id), '[]') from public.chapter_drugs where chapter_id = rid),
      'node_ids', (select coalesce(jsonb_agg(node_id), '[]') from public.chapter_nodes where chapter_id = rid));
  end if;
  return rec;
end;
$$;

-- ---------------------------------------------------------------------------
-- Flashcards
-- ---------------------------------------------------------------------------

create table public.flashcards (
  id           uuid primary key default gen_random_uuid(),
  block_id     uuid references public.blocks (id) on delete cascade,   -- mazo por categoría
  deck         text not null default 'general' check (deck in ('general', 'pharmacology', 'toxicity', 'trials', 'staging')),
  scenario_id  uuid references public.scenarios (id) on delete set null,
  drug_id      uuid references public.drugs (id) on delete set null,
  trial_id     uuid references public.trials (id) on delete set null,
  toxicity_id  uuid references public.toxicities (id) on delete set null,
  front        text not null,
  back         text not null,
  detail       text,
  status            public.content_status not null default 'draft_ai',
  version           integer not null default 1,
  origin            public.content_origin not null default 'ai',
  generation_job_id uuid references public.generation_jobs (id) on delete set null,
  review_note       text,
  reviewed_by       uuid references public.profiles (id),
  reviewed_at       timestamptz,
  published_at      timestamptz,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);
select public.attach_content_workflow('flashcards');
create index flashcards_block_deck_idx on public.flashcards (block_id, deck);

-- ---------------------------------------------------------------------------
-- Casos reales enviados por la comunidad (entran a la fábrica como borrador)
-- ---------------------------------------------------------------------------

create table public.real_case_submissions (
  id              uuid primary key default gen_random_uuid(),
  submitted_by    uuid not null references public.profiles (id) on delete cascade,
  scenario_id     uuid references public.scenarios (id) on delete set null,
  hospital_tier   smallint not null check (hospital_tier between 1 and 3),
  summary         text not null,             -- ya anonimizado por quien lo envía
  decision_taken  text not null,
  outcome         text,
  anonymized_ack  boolean not null check (anonymized_ack),  -- declara que no hay datos identificables
  status          text not null default 'submitted' check (status in ('submitted', 'converted', 'rejected')),
  question_id     uuid references public.questions (id) on delete set null,
  created_at      timestamptz not null default now()
);

alter table public.questions
  add constraint questions_real_case_fk foreign key (real_case_id)
  references public.real_case_submissions (id) on delete set null;

insert into public.content_registry (entity_type, label, sort) values
  ('route_chapters', 'Capítulos de la Ruta', 100),
  ('questions', 'Preguntas', 110),
  ('flashcards', 'Flashcards', 120);
