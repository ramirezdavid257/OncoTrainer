-- OncoTrainer · 0016 · Blindaje de publicación: requiere controles sin bloqueos
-- Regla de integridad: Ni humanos ni agentes IA pueden pasar a 'published' una pieza
-- (pregunta o ensayo) que tenga en verification_checks algún control de severidad 'block'
-- fallado (passed = false) en su versión actual.

create or replace function public.publish_requires_checks_gate()
returns trigger
language plpgsql
as $$
begin
  if new.status = 'published' then
    if exists (
      select 1
      from public.verification_checks
      where entity_type = tg_table_name
        and entity_id = new.id
        and version = new.version
        and severity = 'block'
        and passed = false
    ) then
      raise exception 'No se puede publicar % % (versión %): tiene controles de verificación bloqueantes fallidos',
        tg_table_name, new.id, new.version;
    end if;
  end if;

  return new;
end;
$$;

comment on function public.publish_requires_checks_gate() is
  'Impide publicar preguntas o ensayos con checks de severidad block fallados en su versión actual';

drop trigger if exists publish_requires_checks on public.questions;
create trigger publish_requires_checks
  before insert or update on public.questions
  for each row execute function public.publish_requires_checks_gate();

drop trigger if exists publish_requires_checks on public.trials;
create trigger publish_requires_checks
  before insert or update on public.trials
  for each row execute function public.publish_requires_checks_gate();
