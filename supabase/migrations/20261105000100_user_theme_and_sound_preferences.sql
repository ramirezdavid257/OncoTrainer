-- OncoTrainer · 0022 · Preferencias de tema y sonido del usuario (F1.4 UX Pass)
--
-- Agrega soporte de persistencia de tema visual ('claro' | 'oscuro' | 'sistema'),
-- habilitación de efectos sonoros y hápticos (boolean, por defecto true),
-- función RPC set_preferences(...) para actualizar únicamente esas dos columnas,
-- y protección para que un usuario nunca pueda modificar su rol directamente.

-- 1. Columnas de preferencias en profiles
alter table public.profiles
  add column if not exists theme text not null default 'sistema'
    check (theme in ('claro', 'oscuro', 'sistema')),
  add column if not exists sound_enabled boolean not null default true;

comment on column public.profiles.theme is 'Preferencia de tema de interfaz: claro, oscuro o sistema (prefers-color-scheme).';
comment on column public.profiles.sound_enabled is 'Preferencia de efectos sonoros y feedback auditivo en casos clínicos y tarjetas.';

-- 2. Trigger para impedir que usuarios no-editores alteren su rol o su id
create or replace function public.protect_profile_privileged_fields()
returns trigger
language plpgsql
as $$
begin
  if auth.uid() is not null and not public.is_editor() then
    if new.role is distinct from old.role then
      raise exception 'Solo un editor puede cambiar roles de usuario';
    end if;
    if new.id is distinct from old.id then
      raise exception 'No se puede modificar el id de usuario';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_protect_privileged_fields on public.profiles;
create trigger profiles_protect_privileged_fields
  before update on public.profiles
  for each row execute function public.protect_profile_privileged_fields();

-- 3. RPC set_preferences para que el usuario actualice de manera segura y atómica solo sus preferencias
create or replace function public.set_preferences(
  theme text,
  sound_enabled boolean
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
begin
  if v_uid is null then
    raise exception 'Usuario no autenticado';
  end if;

  if set_preferences.theme not in ('claro', 'oscuro', 'sistema') then
    raise exception 'Tema inválido: %', set_preferences.theme;
  end if;

  update public.profiles
  set theme = set_preferences.theme,
      sound_enabled = set_preferences.sound_enabled,
      updated_at = now()
  where id = v_uid;
end;
$$;

revoke all on function public.set_preferences(text, boolean) from public;
grant execute on function public.set_preferences(text, boolean) to authenticated;
