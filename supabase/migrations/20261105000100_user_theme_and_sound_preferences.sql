-- OncoTrainer · 0022 · Preferencias de tema y sonido del usuario (F1.4 UX Pass)
--
-- Agrega soporte de persistencia de tema visual ('claro' | 'oscuro' | 'sistema') y
-- habilitación de efectos sonoros y hápticos (boolean, por defecto true).

alter table public.profiles
  add column if not exists theme text not null default 'sistema'
    check (theme in ('claro', 'oscuro', 'sistema')),
  add column if not exists sound_enabled boolean not null default true;

comment on column public.profiles.theme is 'Preferencia de tema de interfaz: claro, oscuro o sistema (prefers-color-scheme).';
comment on column public.profiles.sound_enabled is 'Preferencia de efectos sonoros y feedback auditivo en casos clínicos y tarjetas.';
