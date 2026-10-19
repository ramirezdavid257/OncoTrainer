-- OncoTrainer · 0010 · Datos de onboarding en el perfil
--
-- declared_role: lo que el usuario DECLARA ser (residente o especialista). Es solo
--   información de perfil. NO da permisos ni peso en apelaciones.
-- role: permisos y peso de apelación. Todos empiezan como 'resident' y solo un editor
--   lo cambia (a 'specialist' tras verificar, o a 'validator'/'editor').
--   Así nadie obtiene peso 2 en apelaciones con solo marcar una casilla.
-- interest_block_ids: bloques que el usuario eligió en el onboarding.

alter table public.profiles
  add column declared_role text not null default 'resident'
    check (declared_role in ('resident', 'specialist')),
  add column interest_block_ids uuid[] not null default '{}',
  add column specialist_verified_at timestamptz,
  add column specialist_verified_by uuid references public.profiles (id);

comment on column public.profiles.declared_role is 'Autodeclarado en el onboarding. Informativo; no otorga permisos.';
comment on column public.profiles.role is 'Permisos y peso de apelación. Solo un editor lo cambia.';

-- Los bloques elegidos deben existir y estar publicados
create or replace function public.validate_interest_blocks()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.interest_block_ids is distinct from old.interest_block_ids
     and exists (
       select 1 from unnest(new.interest_block_ids) b(id)
       where not exists (select 1 from public.blocks x where x.id = b.id and x.status = 'published')
     ) then
    raise exception 'Bloque de interés inválido';
  end if;
  return new;
end;
$$;

create trigger profiles_validate_interest_blocks
  before update on public.profiles
  for each row execute function public.validate_interest_blocks();

-- Solo un editor marca a alguien como especialista verificado
create or replace function public.protect_specialist_verification()
returns trigger
language plpgsql
as $$
begin
  if (new.specialist_verified_at is distinct from old.specialist_verified_at
      or new.specialist_verified_by is distinct from old.specialist_verified_by)
     and auth.uid() is not null and not public.is_editor() then
    raise exception 'Solo un editor verifica especialistas';
  end if;
  return new;
end;
$$;

create trigger profiles_protect_specialist_verification
  before update on public.profiles
  for each row execute function public.protect_specialist_verification();

-- Cola para que el editor verifique a quienes se declararon especialistas
create view public.specialist_verification_queue
with (security_invoker = true) as
select p.id, coalesce(p.display_name, p.full_name) as name, p.institution, p.country,
       p.years_experience, p.orcid, p.linkedin_url, p.created_at
from public.profiles p
where p.declared_role = 'specialist'
  and p.role = 'resident'
  and p.onboarding_done;
