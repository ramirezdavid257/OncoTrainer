-- OncoTrainer · 0003 · Taxonomía y grafo de conocimiento
--
-- Bloque → patología → escenario (subtipo / estadio / línea)
-- Grafo: familias de fármacos, fármacos, esquemas, ensayos, toxicidades
--        y los nodos del algoritmo de cada escenario.
-- Todos los módulos de la app (Ruta, casos, flashcards, farmacología,
-- toxicidades) leen de estas mismas tablas.

-- ---------------------------------------------------------------------------
-- Taxonomía
-- ---------------------------------------------------------------------------

create table public.blocks (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,          -- 'mama', 'ginecologico', 'prostata'
  name        text not null,
  description text,
  sort        smallint not null default 0,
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
select public.attach_content_workflow('blocks');

create table public.pathologies (
  id          uuid primary key default gen_random_uuid(),
  block_id    uuid not null references public.blocks (id) on delete cascade,
  slug        text not null,
  name        text not null,                 -- 'Cáncer de mama HER2+'
  description text,
  sort        smallint not null default 0,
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
  unique (block_id, slug)
);
select public.attach_content_workflow('pathologies');

create table public.scenarios (
  id            uuid primary key default gen_random_uuid(),
  pathology_id  uuid not null references public.pathologies (id) on delete cascade,
  slug          text not null,
  name          text not null,               -- 'HER2+ temprano: neoadyuvancia y adyuvancia'
  subtype       text,                        -- 'HER2+ / RH+'
  stage         text,                        -- 'II–III'
  setting       text check (setting in ('neoadjuvant', 'adjuvant', 'perioperative', 'first_line',
                                          'second_line', 'later_line', 'maintenance', 'localized', 'other')),
  summary       text,
  sort          smallint not null default 0,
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
  unique (pathology_id, slug)
);
select public.attach_content_workflow('scenarios');

-- ---------------------------------------------------------------------------
-- Fármacos
-- ---------------------------------------------------------------------------

create table public.drug_families (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,          -- 'anti-her2', 'taxanos', 'adc'
  name        text not null,                 -- 'Anticuerpos anti-HER2'
  short_label text not null,                 -- 'Anti-HER2' (etiqueta del chip)
  mechanism   text,                          -- mecanismo común de la familia
  moa_template text,                         -- clave del esquema visual: 'her2', 'microtubule', 'dna-crosslink', 'pd1', 'cdk46', 'parp'…
  sort        smallint not null default 0,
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
select public.attach_content_workflow('drug_families');

create table public.drugs (
  id                  uuid primary key default gen_random_uuid(),
  family_id           uuid references public.drug_families (id) on delete set null,
  generic_name        text not null unique,  -- 'Trastuzumab'
  abbreviation        text,                  -- 'T-DM1'
  brand_names         text[] not null default '{}',
  target              text,                  -- 'Dominio IV de HER2'
  mechanism           text,                  -- mecanismo de acción en 2–4 frases
  moa_template        text,                  -- sobreescribe el de la familia si hace falta
  routes              text[] not null default '{}',  -- {'IV','SC'}
  usual_dosing        text,                  -- 'Carga 8 mg/kg, luego 6 mg/kg IV q3w'
  renal_adjustment    text,
  hepatic_adjustment  text,
  premedication       text,
  interactions        text,
  monitoring          text,                  -- 'FEVI basal y cada 3 meses'
  pearls              text,                  -- perlas clínicas breves
  search_vector       tsvector generated always as (
                        to_tsvector('spanish', coalesce(generic_name, '') || ' ' || coalesce(abbreviation, '') || ' ' ||
                                    public.immutable_array_to_string(brand_names, ' ') || ' ' || coalesce(target, ''))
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
  updated_at        timestamptz not null default now()
);
select public.attach_content_workflow('drugs');
create index drugs_search_idx on public.drugs using gin (search_vector);
create index drugs_name_trgm_idx on public.drugs using gin (generic_name gin_trgm_ops);

-- Disponibilidad por nivel de recursos: criterio clínico del editor, no de la IA
create table public.drug_tier_availability (
  drug_id    uuid not null references public.drugs (id) on delete cascade,
  tier       smallint not null check (tier between 1 and 3),
  available  boolean not null,
  notes      text,                           -- 'Solo biosimilar', 'Acceso por programa de donación'
  updated_by uuid references public.profiles (id),
  updated_at timestamptz not null default now(),
  primary key (drug_id, tier)
);

comment on table public.drug_tier_availability is 'Tabla de Tiers. La define el editor y alimenta todos los prompts: un caso Tier 3 nunca ofrece como correcto un fármaco no disponible en Tier 3.';

-- ---------------------------------------------------------------------------
-- Toxicidades (bloque transversal)
-- ---------------------------------------------------------------------------

create table public.toxicities (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique,
  name         text not null,                -- 'Neumonitis inmunomediada'
  category     text not null check (category in ('irAE', 'TKI', 'ADC', 'chemotherapy', 'hormonal', 'oncologic_emergency', 'other')),
  ctcae_term   text,                         -- término CTCAE v5.0
  summary      text,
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
select public.attach_content_workflow('toxicities');

create table public.toxicity_grades (
  toxicity_id  uuid not null references public.toxicities (id) on delete cascade,
  grade        smallint not null check (grade between 1 and 5),
  definition   text not null,                -- definición CTCAE del grado
  management   text not null,                -- conducta
  rescue       text,                         -- rescate si no responde
  resume_rule  text,                         -- cuándo y cómo reiniciar el fármaco
  primary key (toxicity_id, grade)
);

-- Efectos adversos por fármaco; must_know = "los que no pueden faltar"
create table public.drug_adverse_events (
  id           uuid primary key default gen_random_uuid(),
  drug_id      uuid not null references public.drugs (id) on delete cascade,
  toxicity_id  uuid references public.toxicities (id) on delete set null,
  event        text not null,                -- 'Cardiotoxicidad (caída de FEVI)'
  frequency    text,                         -- 'Muy frecuente', '2–4 %'
  must_know    boolean not null default false,
  management   text,
  sort         smallint not null default 0
);
create index drug_adverse_events_drug_idx on public.drug_adverse_events (drug_id);

-- ---------------------------------------------------------------------------
-- Esquemas de tratamiento
-- ---------------------------------------------------------------------------

create table public.regimens (
  id                 uuid primary key default gen_random_uuid(),
  name               text not null unique,   -- 'TCHP', 'AC-THP', 'FOLFIRINOX'
  description        text,
  cycle_length_days  smallint,
  cycles             text,                   -- '6 ciclos', 'hasta progresión'
  emetogenic_risk    text check (emetogenic_risk in ('minimal', 'low', 'moderate', 'high')),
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
select public.attach_content_workflow('regimens');

create table public.regimen_drugs (
  regimen_id  uuid not null references public.regimens (id) on delete cascade,
  drug_id     uuid not null references public.drugs (id) on delete restrict,
  dose        text not null,                 -- '75 mg/m²'
  route       text,
  schedule    text,                          -- 'D1 q21d'
  sort        smallint not null default 0,
  primary key (regimen_id, drug_id)
);

-- ---------------------------------------------------------------------------
-- Ensayos clínicos
-- ---------------------------------------------------------------------------

create table public.trials (
  id                uuid primary key default gen_random_uuid(),
  acronym           text not null,           -- 'KATHERINE'
  title             text not null,
  year              smallint not null,
  phase             text,                    -- 'III'
  n                 integer,
  population        text,
  design            text,                    -- 'Aleatorizado, abierto, multicéntrico'
  primary_endpoint  text,                    -- 'iDFS'
  hr                numeric(5, 3),
  ci_low            numeric(5, 3),
  ci_high           numeric(5, 3),
  p_value           text,                    -- '< 0.001'
  key_results       text,                    -- '88.3 % vs 77.0 % a 3 años'
  practice_change   text,                    -- qué cambió en la práctica, en una frase
  citation          text,                    -- 'N Engl J Med 2019; 380:617-628'
  doi               text not null unique check (doi ~* '^10\.\d{4,9}/\S+$'),
  pmid              text,
  doi_verified      boolean not null default false,   -- lo marca el verificador automático
  abstract_snapshot text,                    -- abstract real (PubMed) que el revisor ve al lado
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
select public.attach_content_workflow('trials');
create index trials_acronym_trgm_idx on public.trials using gin (acronym gin_trgm_ops);

create table public.trial_arms (
  id          uuid primary key default gen_random_uuid(),
  trial_id    uuid not null references public.trials (id) on delete cascade,
  label       text not null,                 -- 'Brazo experimental'
  description text not null,                 -- 'T-DM1 3.6 mg/kg IV q3w (14 ciclos)'
  regimen_id  uuid references public.regimens (id) on delete set null,
  is_control  boolean not null default false,
  sort        smallint not null default 0
);

-- Un ensayo no se publica sin DOI verificado
create or replace function public.trials_publish_gate()
returns trigger
language plpgsql
as $$
begin
  if new.status = 'published' and not new.doi_verified then
    raise exception 'El ensayo % no puede publicarse: el DOI % no está verificado', new.acronym, new.doi;
  end if;
  return new;
end;
$$;
create trigger trials_publish_gate before insert or update on public.trials
  for each row execute function public.trials_publish_gate();

-- ---------------------------------------------------------------------------
-- Algoritmos: un grafo por escenario, guardado como datos
-- ---------------------------------------------------------------------------

create table public.algorithm_nodes (
  id           uuid primary key default gen_random_uuid(),
  scenario_id  uuid not null references public.scenarios (id) on delete cascade,
  kind         text not null check (kind in ('start', 'decision', 'outcome')),
  kicker       text,                         -- 'Evaluación patológica'
  title        text not null,                -- '¿Respuesta patológica completa?'
  detail       text,                         -- 'ypT0/is ypN0'
  regimen_id   uuid references public.regimens (id) on delete set null,
  tiers        smallint[] not null default '{1,2,3}' check (tiers <@ array[1,2,3]::smallint[]),
  tier_note    text,                         -- 'En Tier 3: trastuzumab biosimilar sin pertuzumab'
  evidence_level text,                       -- 'ESMO I, A'
  sort         smallint not null default 0,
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
select public.attach_content_workflow('algorithm_nodes');
create index algorithm_nodes_scenario_idx on public.algorithm_nodes (scenario_id);

create table public.algorithm_edges (
  id          uuid primary key default gen_random_uuid(),
  scenario_id uuid not null references public.scenarios (id) on delete cascade,
  from_node   uuid not null references public.algorithm_nodes (id) on delete cascade,
  to_node     uuid not null references public.algorithm_nodes (id) on delete cascade,
  label       text,                          -- 'NO (residual)'
  tone        text not null default 'neutral' check (tone in ('yes', 'no', 'neutral')),
  sort        smallint not null default 0,
  check (from_node <> to_node)
);
create index algorithm_edges_scenario_idx on public.algorithm_edges (scenario_id);

create table public.node_trials (
  node_id  uuid not null references public.algorithm_nodes (id) on delete cascade,
  trial_id uuid not null references public.trials (id) on delete restrict,
  primary key (node_id, trial_id)
);

insert into public.content_registry (entity_type, label, sort) values
  ('blocks', 'Bloques', 10),
  ('pathologies', 'Patologías', 20),
  ('scenarios', 'Escenarios', 30),
  ('drug_families', 'Familias de fármacos', 40),
  ('drugs', 'Fármacos', 50),
  ('toxicities', 'Toxicidades', 60),
  ('regimens', 'Esquemas', 70),
  ('trials', 'Ensayos clínicos', 80),
  ('algorithm_nodes', 'Nodos de algoritmo', 90);
