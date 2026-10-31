-- 20261031000100_source_key.sql
-- Clave estable de importación (source_key) para questions y trials

-- 1. Actualizar content_payload para excluir source_key de la detección de cambio de contenido
create or replace function public.content_payload(r jsonb)
returns jsonb
language sql
immutable
as $$
  select r - array['status', 'version', 'updated_at', 'reviewed_by', 'reviewed_at',
                   'published_at', 'review_note', 'created_at', 'generation_job_id',
                   'disputed', 'search_vector', 'source_key'];
$$;

-- 2. Asegurar que los gates de publicación validen únicamente la TRANSICIÓN hacia 'published'
-- (evitando que updates de metadatos en piezas ya publicadas fallen por falta de sesión auth)
create or replace function public.trials_publish_gate()
returns trigger
language plpgsql
as $$
begin
  if new.status = 'published' and (tg_op = 'INSERT' or old.status is distinct from 'published') then
    if auth.uid() is null then
      raise exception 'Los ensayos clínicos nunca se autopublican: requieren aprobación en la mesa editorial';
    end if;

    if not new.doi_verified then
      raise exception 'El ensayo % no puede publicarse: el DOI % no está verificado', new.acronym, new.doi;
    end if;
  end if;

  return new;
end;
$$;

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
  if new.status <> 'published' or (tg_op = 'UPDATE' and old.status = 'published') then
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

  if new.publication_mode = 'specialist' and auth.uid() is null then
    raise exception 'Pregunta %: publicación por especialista requiere sesión de usuario', new.id;
  end if;

  if new.publication_mode = 'ai_coordinator' and auth.uid() is null then
    raise exception 'Pregunta %: publicación por coordinador IA requiere sesión de usuario', new.id;
  end if;

  -- Para modos automáticos o de coordinador IA:
  if new.publication_mode in ('ai_verified', 'ai_coordinator') then
    select count(*) into n_unverified_trials
      from public.question_trials qt
      join public.trials t on t.id = qt.trial_id
     where qt.question_id = new.id
       and (t.status <> 'published' or not coalesce(t.doi_verified, false));

    if n_unverified_trials > 0 then
      raise exception 'Pregunta %: no puede autopublicarse con ensayos pendientes o sin DOI verificado', new.id;
    end if;
  end if;

  if new.publication_mode = 'ai_verified' and new.human_edited_at is not null then
    raise exception 'Pregunta %: pieza con edición humana debe ser validada y publicada por especialista', new.id;
  end if;

  return new;
end;
$$;

-- 3. Agregar source_key a questions y trials
alter table public.questions add column if not exists source_key text;
create unique index if not exists questions_scenario_source_key_idx
  on public.questions (scenario_id, source_key)
  where source_key is not null;

alter table public.trials add column if not exists source_key text;
create unique index if not exists trials_source_key_idx
  on public.trials (source_key)
  where source_key is not null;

-- 4. Rellenar source_key en los 6 ensayos clínicos del lote de calibración
update public.trials set source_key = 'her2-temprano/01-ensayos.json#0' where acronym = 'KATHERINE' and source_key is null;
update public.trials set source_key = 'her2-temprano/01-ensayos.json#1' where acronym = 'APHINITY' and source_key is null;
update public.trials set source_key = 'her2-temprano/01-ensayos.json#2' where acronym = 'HERA' and source_key is null;
update public.trials set source_key = 'her2-temprano/01-ensayos.json#3' where acronym = 'NSABP B-31 / NCCTG N9831' and source_key is null;
update public.trials set source_key = 'her2-temprano/01-ensayos.json#4' where acronym = 'PERSEPHONE' and source_key is null;
update public.trials set source_key = 'her2-temprano/01-ensayos.json#5' where acronym = 'APT' and source_key is null;

-- 5. Rellenar source_key en los 15 casos clínicos del lote de calibración
-- Archivo 02-casos-a.json
update public.questions set source_key = 'her2-temprano/02-casos-a.json#0'
  where title = 'HER2+ con enfermedad residual invasiva tras neoadyuvancia' and source_key is null;
update public.questions set source_key = 'her2-temprano/02-casos-a.json#1'
  where title = 'HER2+ con enfermedad residual en un centro con recursos limitados' and source_key is null;
update public.questions set source_key = 'her2-temprano/02-casos-a.json#2'
  where title = 'HER2+ con receptores hormonales positivos y enfermedad residual' and source_key is null;
update public.questions set source_key = 'her2-temprano/02-casos-a.json#3'
  where title = 'HER2+ con respuesta patológica completa' and source_key is null;
update public.questions set source_key = 'her2-temprano/02-casos-a.json#4'
  where title = 'HER2+ con ganglios positivos operada de entrada' and source_key is null;

-- Archivo 02-casos-b.json
update public.questions set source_key = 'her2-temprano/02-casos-b.json#0'
  where title = 'HER2+ pequeño con ganglios negativos: ¿doble bloqueo?' and source_key is null;
update public.questions set source_key = 'her2-temprano/02-casos-b.json#1'
  where title = 'HER2+ con ganglios positivos operada de entrada en recursos limitados' and source_key is null;
update public.questions set source_key = 'her2-temprano/02-casos-b.json#2'
  where title = 'Vigilancia cardíaca durante trastuzumab adyuvante' and source_key is null;
update public.questions set source_key = 'her2-temprano/02-casos-b.json#3'
  where title = 'Trastuzumab tras completar la quimioterapia adyuvante' and source_key is null;
update public.questions set source_key = 'her2-temprano/02-casos-b.json#4'
  where title = 'HER2 equívoco (2+) por inmunohistoquímica' and source_key is null;

-- Archivo 02-casos-c.json
update public.questions set source_key = 'her2-temprano/02-casos-c.json#0'
  where title = 'Duración de trastuzumab con suministro restringido' and source_key is null;
update public.questions set source_key = 'her2-temprano/02-casos-c.json#1'
  where title = 'Toxicidad esperable con el doble bloqueo adyuvante' and source_key is null;
update public.questions set source_key = 'her2-temprano/02-casos-c.json#2'
  where title = 'Respuesta patológica completa en recursos limitados' and source_key is null;
update public.questions set source_key = 'her2-temprano/02-casos-c.json#3'
  where title = 'Enfermedad residual en HER2+ con receptores hormonales positivos' and source_key is null;
update public.questions set source_key = 'her2-temprano/02-casos-c.json#4'
  where title = 'Caída de la FEVI durante el bloqueo anti-HER2 adyuvante' and source_key is null;
