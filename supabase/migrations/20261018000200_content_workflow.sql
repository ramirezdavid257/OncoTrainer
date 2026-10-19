-- OncoTrainer · 0002 · Fábrica de contenido: fuentes, trabajos de generación,
-- verificaciones automáticas, versiones y bitácora de revisión.
--
-- Toda tabla de contenido lleva estas columnas estándar:
--   status, version, origin, generation_job_id, review_note,
--   reviewed_by, reviewed_at, published_at, created_at, updated_at
-- y se conecta al flujo con:  select public.attach_content_workflow('<tabla>');

-- ---------------------------------------------------------------------------
-- Fuentes autorizadas: lo único que la IA puede usar como verdad
-- ---------------------------------------------------------------------------

create table public.content_sources (
  id           uuid primary key default gen_random_uuid(),
  kind         text not null check (kind in ('guideline', 'paper', 'local_guideline', 'drug_label', 'textbook')),
  name         text not null,                 -- 'NCCN Breast Cancer', 'ESMO Early Breast Cancer'
  version      text,                          -- 'v.5.2026'
  url          text,
  storage_path text,                          -- PDF en Supabase Storage (bucket sources)
  authorized   boolean not null default false,
  notes        text,
  created_at   timestamptz not null default now(),
  unique (name, version)
);

comment on table public.content_sources is 'Guías y documentos autorizados como base de la generación. Solo authorized = true entra a los prompts.';

-- ---------------------------------------------------------------------------
-- Trabajos de generación (cada corrida del pipeline de IA)
-- ---------------------------------------------------------------------------

create table public.generation_jobs (
  id              uuid primary key default gen_random_uuid(),
  entity_type     text not null,               -- 'questions', 'route_chapters', 'drugs', …
  scope           jsonb not null default '{}', -- {"scenario_id": "...", "count": 20, "tier": 2}
  prompt_key      text not null,               -- 'case_question'
  prompt_version  text not null,               -- 'v3' (las plantillas viven versionadas en el repo)
  model           text not null,
  source_ids      uuid[] not null default '{}',
  status          text not null default 'queued' check (status in ('queued', 'running', 'done', 'failed', 'cancelled')),
  requested_by    uuid references public.profiles (id),
  regenerate_of   uuid,                        -- id de la pieza que se pidió regenerar
  regenerate_note text,                        -- comentario del revisor que alimenta el nuevo intento
  items_created   integer not null default 0,
  items_rejected_auto integer not null default 0,
  cost_usd        numeric(10, 4),
  error           text,
  started_at      timestamptz,
  finished_at     timestamptz,
  created_at      timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Verificaciones automáticas (antes de que una pieza llegue a la mesa de revisión)
-- ---------------------------------------------------------------------------

create table public.verification_checks (
  id           bigint generated always as identity primary key,
  entity_type  text not null,
  entity_id    uuid not null,
  version      integer not null,
  check_name   text not null,   -- 'doi_exists', 'doi_title_match', 'numbers_match_abstract',
                                -- 'one_correct_four_distractors', 'scenario_and_tier_in_stem',
                                -- 'drugs_in_catalog', 'near_duplicate', 'schema_valid'
  passed       boolean not null,
  severity     text not null default 'block' check (severity in ('block', 'warn', 'info')),
  detail       jsonb not null default '{}',
  checked_at   timestamptz not null default now()
);

create index verification_checks_entity_idx on public.verification_checks (entity_type, entity_id, version);

-- ---------------------------------------------------------------------------
-- Bitácora de revisión: quién movió qué, cuándo y por qué
-- ---------------------------------------------------------------------------

create table public.review_events (
  id           bigint generated always as identity primary key,
  entity_type  text not null,
  entity_id    uuid not null,
  version      integer not null,
  from_status  public.content_status,
  to_status    public.content_status not null,
  actor        uuid references public.profiles (id),
  note         text,
  created_at   timestamptz not null default now()
);

create index review_events_entity_idx on public.review_events (entity_type, entity_id, created_at desc);
create index review_events_actor_idx on public.review_events (actor, created_at desc);

-- ---------------------------------------------------------------------------
-- Versiones publicadas (foto completa de la fila cada vez que se publica)
-- ---------------------------------------------------------------------------

create table public.content_versions (
  entity_type  text not null,
  entity_id    uuid not null,
  version      integer not null,
  snapshot     jsonb not null,
  published_by uuid references public.profiles (id),
  published_at timestamptz not null default now(),
  primary key (entity_type, entity_id, version)
);

-- ---------------------------------------------------------------------------
-- Triggers genéricos del flujo
-- ---------------------------------------------------------------------------

-- Campos que no cuentan como "cambio de contenido"
create or replace function public.content_payload(r jsonb)
returns jsonb
language sql
immutable
as $$
  select r - array['status', 'version', 'updated_at', 'reviewed_by', 'reviewed_at',
                   'published_at', 'review_note', 'created_at', 'generation_job_id',
                   'disputed', 'search_vector'];
$$;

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
  end if;

  return new;
end;
$$;

-- Foto que se guarda al publicar. 0004 la amplía para incluir opciones y vínculos.
create or replace function public.content_snapshot(tbl text, rec jsonb)
returns jsonb
language sql
stable
as $$
  select rec;
$$;

create or replace function public.content_after_write()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  old_status public.content_status := case when tg_op = 'UPDATE' then old.status end;
  old_version integer := case when tg_op = 'UPDATE' then old.version end;
begin
  if tg_op = 'INSERT' or new.status is distinct from old_status then
    insert into public.review_events (entity_type, entity_id, version, from_status, to_status, actor, note)
    values (tg_table_name, new.id, new.version, old_status, new.status, auth.uid(), new.review_note);
  end if;

  if new.status = 'published'
     and (tg_op = 'INSERT' or old_status is distinct from 'published' or new.version <> old_version) then
    insert into public.content_versions (entity_type, entity_id, version, snapshot, published_by)
    values (tg_table_name, new.id, new.version, public.content_snapshot(tg_table_name, to_jsonb(new)), auth.uid())
    on conflict (entity_type, entity_id, version)
      do update set snapshot = excluded.snapshot, published_at = now();
  end if;

  return null;
end;
$$;

-- Conecta una tabla de contenido al flujo (triggers + índice de estado)
create or replace function public.attach_content_workflow(tbl text)
returns void
language plpgsql
as $$
begin
  execute format('create trigger %I before update on public.%I for each row execute function public.content_before_update()',
                 tbl || '_content_before', tbl);
  execute format('create trigger %I after insert or update on public.%I for each row execute function public.content_after_write()',
                 tbl || '_content_after', tbl);
  execute format('create index %I on public.%I (status)', tbl || '_status_idx', tbl);
end;
$$;

-- Lista de tablas de contenido (la usan la mesa de revisión y las políticas RLS)
create table public.content_registry (
  entity_type text primary key,
  label       text not null,
  sort        smallint not null default 0
);
