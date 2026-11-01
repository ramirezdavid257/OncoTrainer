-- OncoTrainer · 0019 · Gate de publicación: evalúa solo el check más reciente por versión
-- Regla de integridad:
-- 1. No se puede publicar una pieza (pregunta o ensayo) si no tiene controles registrados en su versión actual.
-- 2. Si tiene controles, evalúa el resultado MÁS RECIENTE de cada check_name (por checked_at desc, id desc).
--    Si el resultado más reciente de algún control con severidad 'block' es passed = false, bloquea la publicación.
--    Las ejecuciones históricas fallidas no bloquean si la corrida más reciente para ese control pasó (passed = true).

create or replace function public.publish_requires_checks_gate()
returns trigger
language plpgsql
as $$
declare
  v_has_checks boolean;
  v_has_failed_block boolean;
begin
  if new.status = 'published' then
    -- 1. Requiere que la pieza tenga al menos un control registrado en su versión actual
    select exists (
      select 1
      from public.verification_checks
      where entity_type = tg_table_name
        and entity_id = new.id
        and version = new.version
    ) into v_has_checks;

    if not v_has_checks then
      raise exception 'No se puede publicar % % (versión %): no tiene controles de verificación registrados en su versión actual',
        tg_table_name, new.id, new.version;
    end if;

    -- 2. Evaluar solo el resultado más reciente de cada check_name (por checked_at desc, id desc)
    select exists (
      select 1
      from (
        select distinct on (check_name) check_name, severity, passed
        from public.verification_checks
        where entity_type = tg_table_name
          and entity_id = new.id
          and version = new.version
        order by check_name, checked_at desc, id desc
      ) latest_checks
      where latest_checks.severity = 'block'
        and latest_checks.passed = false
    ) into v_has_failed_block;

    if v_has_failed_block then
      raise exception 'No se puede publicar % % (versión %): tiene controles de verificación bloqueantes fallidos',
        tg_table_name, new.id, new.version;
    end if;
  end if;

  return new;
end;
$$;

comment on function public.publish_requires_checks_gate() is
  'Impide publicar preguntas o ensayos sin checks o cuyo resultado más reciente de un check block haya fallado';
