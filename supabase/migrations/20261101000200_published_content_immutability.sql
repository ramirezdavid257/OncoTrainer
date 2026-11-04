-- 20261101000200_published_content_immutability.sql
-- OncoTrainer · Inmutabilidad de contenido publicado
-- Impide modificaciones en sitio de piezas con status = 'published' (textos, opciones, cifras, tier, guideline_ref).
-- Solo se permite: cambio de status a superseded/archived por flujo oficial, y creación de versión nueva.

-- 1. Actualizar content_payload para excluir todos los metadatos no clínicos
create or replace function public.content_payload(r jsonb)
returns jsonb
language sql
immutable
as $$
  select r - array['status', 'version', 'updated_at', 'reviewed_by', 'reviewed_at',
                   'published_at', 'review_note', 'created_at', 'generation_job_id',
                   'disputed', 'search_vector', 'source_key',
                   'human_edited_at', 'publication_mode', 'is_exception',
                   'exception_reason', 'exception_at'];
$$;

-- 2. Función para validar inmutabilidad de preguntas
create or replace function public.check_questions_immutability()
returns trigger
language plpgsql
as $$
begin
  if tg_op = 'UPDATE' and old.status = 'published' then
    if public.content_payload(to_jsonb(new)) is distinct from public.content_payload(to_jsonb(old)) then
      raise exception 'No se puede modificar el contenido clínico de una pregunta publicada (%). Las modificaciones requieren una nueva versión.', old.id;
    end if;
  end if;

  return new;
end;
$$;

-- 3. Función para validar inmutabilidad de question_options
create or replace function public.check_question_options_immutability()
returns trigger
language plpgsql
as $$
declare
  v_qid uuid;
  v_status public.content_status;
begin
  v_qid := coalesce(new.question_id, old.question_id);
  select status into v_status from public.questions where id = v_qid;

  if v_status = 'published' then
    raise exception 'No se pueden modificar las opciones de una pregunta publicada (%). Las modificaciones requieren una nueva versión.', v_qid;
  end if;

  return coalesce(new, old);
end;
$$;

-- 4. Función para validar inmutabilidad de ensayos clínicos (trials)
create or replace function public.check_trials_immutability()
returns trigger
language plpgsql
as $$
begin
  if tg_op = 'UPDATE' and old.status = 'published' then
    if public.content_payload(to_jsonb(new)) is distinct from public.content_payload(to_jsonb(old)) then
      raise exception 'No se puede modificar el contenido de un ensayo clínico publicado (%). Las modificaciones requieren una nueva versión.', old.id;
    end if;
  end if;

  return new;
end;
$$;

-- 5. Función para validar inmutabilidad de flashcards y route_chapters
create or replace function public.check_general_content_immutability()
returns trigger
language plpgsql
as $$
begin
  if tg_op = 'UPDATE' and old.status = 'published' then
    if public.content_payload(to_jsonb(new)) is distinct from public.content_payload(to_jsonb(old)) then
      raise exception 'No se puede modificar el contenido de una pieza publicada (%). Las modificaciones requieren una nueva versión.', old.id;
    end if;
  end if;

  return new;
end;
$$;

-- 6. Crear o reemplazar triggers BEFORE UPDATE
drop trigger if exists questions_immutability_trigger on public.questions;
create trigger questions_immutability_trigger
  before update on public.questions
  for each row execute function public.check_questions_immutability();

drop trigger if exists question_options_immutability_trigger on public.question_options;
create trigger question_options_immutability_trigger
  before insert or update or delete on public.question_options
  for each row execute function public.check_question_options_immutability();

drop trigger if exists trials_immutability_trigger on public.trials;
create trigger trials_immutability_trigger
  before update on public.trials
  for each row execute function public.check_trials_immutability();

drop trigger if exists flashcards_immutability_trigger on public.flashcards;
create trigger flashcards_immutability_trigger
  before update on public.flashcards
  for each row execute function public.check_general_content_immutability();

drop trigger if exists route_chapters_immutability_trigger on public.route_chapters;
create trigger route_chapters_immutability_trigger
  before update on public.route_chapters
  for each row execute function public.check_general_content_immutability();

-- 7. Actualizar índices de source_key para permitir reutilización en piezas superseded/rejected
drop index if exists public.questions_scenario_source_key_idx;
create unique index questions_scenario_source_key_idx
  on public.questions (scenario_id, source_key)
  where source_key is not null and status not in ('superseded', 'rejected');

drop index if exists public.trials_source_key_idx;
create unique index trials_source_key_idx
  on public.trials (source_key)
  where source_key is not null and status not in ('superseded', 'rejected');
