-- OncoTrainer · 0001 · Fundaciones: extensiones, tipos, perfiles, roles y utilidades comunes

create extension if not exists pgcrypto;
create extension if not exists pg_trgm;

-- ---------------------------------------------------------------------------
-- Tipos
-- ---------------------------------------------------------------------------

-- Rol académico y de plataforma. El peso de una apelación sale de aquí.
create type public.user_role as enum ('resident', 'specialist', 'validator', 'editor', 'admin');

-- Ciclo de vida de TODA pieza de contenido generada por IA o por humanos.
--   draft_ai          generada por la IA, sin verificar
--   auto_verified     pasó las verificaciones automáticas (DOI, esquema, duplicados)
--   in_review         en la cola de la mesa de revisión
--   changes_requested el revisor pidió regenerar o corregir (ver review_note)
--   approved          aprobada, aún no visible en la app
--   published         visible para los usuarios
--   rejected          descartada
--   archived          retirada de la app, se conserva por historial
create type public.content_status as enum (
  'draft_ai', 'auto_verified', 'in_review', 'changes_requested',
  'approved', 'published', 'rejected', 'archived'
);

create type public.competency as enum (
  'treatment_selection', 'toxicity_management', 'dose_adjustment',
  'progression_strategy', 'diagnosis_staging', 'pharmacology'
);

create type public.content_origin as enum ('ai', 'human', 'community');

-- ---------------------------------------------------------------------------
-- Perfiles
-- ---------------------------------------------------------------------------

create table public.profiles (
  id                 uuid primary key references auth.users (id) on delete cascade,
  full_name          text,
  display_name       text,
  role               public.user_role not null default 'resident',
  residency_year     smallint check (residency_year between 1 and 6),
  specialty          text default 'Oncología médica',
  institution        text,
  country            text,
  years_experience   smallint check (years_experience >= 0),
  default_tier       smallint not null default 2 check (default_tier between 1 and 3),
  locale             text not null default 'es' check (locale in ('es', 'en', 'pt')),
  orcid              text,
  researchgate_url   text,
  linkedin_url       text,
  x_handle           text,
  avatar_url         text,
  onboarding_done    boolean not null default false,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

comment on table public.profiles is 'Un perfil por usuario de Supabase Auth. role define permisos y peso de apelación.';
comment on column public.profiles.default_tier is 'Nivel de recursos del hospital del usuario; los casos se ofrecen en este Tier por defecto.';

-- Crea el perfil automáticamente al registrarse (Google OAuth u otro proveedor).
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, display_name, avatar_url)
  values (
    new.id,
    new.raw_user_meta_data ->> 'full_name',
    coalesce(new.raw_user_meta_data ->> 'name', new.raw_user_meta_data ->> 'full_name'),
    new.raw_user_meta_data ->> 'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Utilidades de permisos (security definer para evitar recursión en RLS)
-- ---------------------------------------------------------------------------

create or replace function public.current_role_name()
returns public.user_role
language sql
stable
security definer
set search_path = public
as $$
  select role from public.profiles where id = auth.uid();
$$;

create or replace function public.is_editor()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((select role in ('editor', 'admin') from public.profiles where id = auth.uid()), false);
$$;

create or replace function public.is_reviewer()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((select role in ('validator', 'editor', 'admin') from public.profiles where id = auth.uid()), false);
$$;

-- Evita que un usuario se cambie el rol a sí mismo desde el cliente.
create or replace function public.protect_profile_role()
returns trigger
language plpgsql
as $$
begin
  if new.role is distinct from old.role and not public.is_editor() and auth.uid() is not null then
    raise exception 'Solo un editor puede cambiar el rol de un usuario';
  end if;
  return new;
end;
$$;

create trigger profiles_protect_role
  before update on public.profiles
  for each row execute function public.protect_profile_role();

-- updated_at genérico
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger profiles_touch before update on public.profiles
  for each row execute function public.touch_updated_at();

-- array_to_string no es inmutable; esta envoltura sí, para columnas generadas de búsqueda
create or replace function public.immutable_array_to_string(arr text[], sep text)
returns text
language sql
immutable
parallel safe
as $$
  select array_to_string(arr, sep);
$$;
