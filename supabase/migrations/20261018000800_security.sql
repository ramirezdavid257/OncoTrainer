-- OncoTrainer · 0008 · Seguridad: Row Level Security, vistas para estudiantes y permisos.
--
-- Principios:
--   · Los usuarios solo ven contenido publicado. Revisores y editores ven todo.
--   · Solo editores (y el pipeline con service_role) escriben contenido.
--   · La respuesta correcta y la justificación nunca viajan al cliente antes de responder:
--     los estudiantes leen preguntas y opciones por vistas sin esos campos, y reciben el
--     feedback de get_question_feedback() solo si ya respondieron.
--   · XP, rachas, apelaciones y respuestas se escriben solo por funciones del servidor.

-- ---------------------------------------------------------------------------
-- RLS en todas las tablas
-- ---------------------------------------------------------------------------

do $$
declare
  t text;
begin
  for t in
    select tablename from pg_tables where schemaname = 'public'
  loop
    execute format('alter table public.%I enable row level security', t);
  end loop;
end;
$$;

-- ---------------------------------------------------------------------------
-- Tablas de contenido con estado (las del content_registry)
-- ---------------------------------------------------------------------------

do $$
declare
  t text;
begin
  for t in select entity_type from public.content_registry loop
    if t in ('questions') then
      execute format($p$create policy %I on public.%I for select to authenticated using (public.is_reviewer())$p$, t || '_read', t);
    else
      execute format($p$create policy %I on public.%I for select to authenticated using (status = 'published' or public.is_reviewer())$p$, t || '_read', t);
    end if;
    execute format($p$create policy %I on public.%I for all to authenticated using (public.is_editor()) with check (public.is_editor())$p$, t || '_write', t);
  end loop;
end;
$$;

-- ---------------------------------------------------------------------------
-- Tablas hijas del grafo (sin estado propio): lectura para usuarios con sesión
-- ---------------------------------------------------------------------------

do $$
declare
  t text;
begin
  foreach t in array array[
    'drug_tier_availability', 'toxicity_grades', 'drug_adverse_events', 'regimen_drugs',
    'trial_arms', 'algorithm_edges', 'node_trials', 'chapter_trials', 'chapter_drugs',
    'chapter_nodes', 'question_trials', 'question_drugs'
  ] loop
    execute format($p$create policy %I on public.%I for select to authenticated using (true)$p$, t || '_read', t);
    execute format($p$create policy %I on public.%I for all to authenticated using (public.is_editor()) with check (public.is_editor())$p$, t || '_write', t);
  end loop;
end;
$$;

-- Opciones: solo revisores leen la tabla (tiene is_correct y explanation)
create policy question_options_read on public.question_options
  for select to authenticated using (public.is_reviewer());
create policy question_options_write on public.question_options
  for all to authenticated using (public.is_editor()) with check (public.is_editor());

-- ---------------------------------------------------------------------------
-- Vistas para estudiantes (sin respuesta correcta ni justificación)
-- ---------------------------------------------------------------------------

create view public.questions_public as
select id, kind, scenario_id, chapter_id, tier, competency, difficulty, title,
       vignette, vignette_data, stem, guideline_ref, is_real_case, disputed, version
from public.questions
where status = 'published';

create view public.question_options_public as
select o.question_id, o.letter, o.body, o.hint
from public.question_options o
join public.questions q on q.id = o.question_id and q.status = 'published';

revoke all on public.questions_public, public.question_options_public from anon;
grant select on public.questions_public, public.question_options_public to authenticated;

-- Feedback completo, solo si el usuario ya respondió esa pregunta
create or replace function public.get_question_feedback(p_question_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  q public.questions;
begin
  if not exists (select 1 from public.question_attempts where user_id = auth.uid() and question_id = p_question_id)
     and not public.is_reviewer() then
    raise exception 'Responde la pregunta para ver la justificación';
  end if;

  select * into q from public.questions where id = p_question_id and (status = 'published' or public.is_reviewer());
  if not found then
    raise exception 'Pregunta no disponible';
  end if;

  return jsonb_build_object(
    'question_id', q.id,
    'version', q.version,
    'rationale', q.rationale,
    'guideline_ref', q.guideline_ref,
    'real_outcome', case when q.is_real_case then q.real_outcome end,
    'options', (select jsonb_agg(jsonb_build_object('letter', o.letter, 'body', o.body, 'is_correct', o.is_correct,
                                                    'explanation', o.explanation) order by o.letter)
                  from public.question_options o where o.question_id = q.id),
    'trials', (select coalesce(jsonb_agg(jsonb_build_object('id', t.id, 'acronym', t.acronym, 'year', t.year,
                                                           'doi', t.doi, 'citation', t.citation)), '[]')
                 from public.question_trials qt join public.trials t on t.id = qt.trial_id
                where qt.question_id = q.id and t.status = 'published')
  );
end;
$$;

-- ---------------------------------------------------------------------------
-- Fábrica de contenido: solo revisores ven, solo editores escriben
-- ---------------------------------------------------------------------------

do $$
declare
  t text;
begin
  foreach t in array array['content_sources', 'generation_jobs', 'verification_checks',
                           'review_events', 'content_versions', 'content_registry'] loop
    execute format($p$create policy %I on public.%I for select to authenticated using (public.is_reviewer())$p$, t || '_read', t);
    execute format($p$create policy %I on public.%I for all to authenticated using (public.is_editor()) with check (public.is_editor())$p$, t || '_write', t);
  end loop;
end;
$$;

-- ---------------------------------------------------------------------------
-- Perfiles
-- ---------------------------------------------------------------------------

create policy profiles_read_own on public.profiles
  for select to authenticated using (id = auth.uid() or public.is_editor());
create policy profiles_update_own on public.profiles
  for update to authenticated using (id = auth.uid() or public.is_editor()) with check (id = auth.uid() or public.is_editor());

revoke all on public.public_profiles from anon;
grant select on public.public_profiles to authenticated;

-- ---------------------------------------------------------------------------
-- Actividad del estudiante: cada quien ve lo suyo; se escribe por funciones
-- ---------------------------------------------------------------------------

do $$
declare
  t text;
begin
  foreach t in array array['question_attempts', 'chapter_progress', 'srs_cards', 'srs_reviews',
                           'xp_events', 'user_stats'] loop
    execute format($p$create policy %I on public.%I for select to authenticated using (user_id = auth.uid() or public.is_editor())$p$, t || '_read_own', t);
  end loop;
end;
$$;

-- Logros: catálogo y logros obtenidos son públicos entre usuarios
create policy achievements_read on public.achievements for select to authenticated using (true);
create policy achievements_write on public.achievements for all to authenticated using (public.is_editor()) with check (public.is_editor());
create policy user_achievements_read on public.user_achievements for select to authenticated using (true);

-- ---------------------------------------------------------------------------
-- Comunidad
-- ---------------------------------------------------------------------------

create policy question_comments_read on public.question_comments
  for select to authenticated using (not hidden or user_id = auth.uid() or public.is_reviewer());
create policy question_comments_insert on public.question_comments
  for insert to authenticated with check (user_id = auth.uid());
create policy question_comments_update on public.question_comments
  for update to authenticated using (user_id = auth.uid() or public.is_reviewer())
  with check (user_id = auth.uid() or public.is_reviewer());
create policy question_comments_delete on public.question_comments
  for delete to authenticated using (user_id = auth.uid() or public.is_editor());

-- Un autor edita su texto; destacar u ocultar es solo de revisores
create or replace function public.comments_protect_moderation()
returns trigger
language plpgsql
as $$
begin
  if (new.highlighted is distinct from old.highlighted or new.hidden is distinct from old.hidden)
     and not public.is_reviewer() then
    raise exception 'Solo un revisor puede destacar u ocultar comentarios';
  end if;
  if new.user_id is distinct from old.user_id or new.question_id is distinct from old.question_id then
    raise exception 'No se puede mover un comentario';
  end if;
  return new;
end;
$$;
create trigger question_comments_protect before update on public.question_comments
  for each row execute function public.comments_protect_moderation();

create policy appeals_read on public.appeals for select to authenticated using (true);
create policy appeal_supports_read on public.appeal_supports for select to authenticated using (true);
create policy validator_blocks_read on public.validator_blocks for select to authenticated using (true);
create policy validator_blocks_write on public.validator_blocks
  for all to authenticated using (public.is_editor()) with check (public.is_editor());

create policy real_cases_insert on public.real_case_submissions
  for insert to authenticated with check (submitted_by = auth.uid());
create policy real_cases_read on public.real_case_submissions
  for select to authenticated using (submitted_by = auth.uid() or public.is_reviewer());
create policy real_cases_update on public.real_case_submissions
  for update to authenticated using (public.is_reviewer()) with check (public.is_reviewer());

-- Al convertir un caso real en pregunta publicada, el autor suma impacto
create or replace function public.real_case_published_impact()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  author uuid;
begin
  if new.status = 'published' and old.status is distinct from 'published' and new.real_case_id is not null then
    select submitted_by into author from public.real_case_submissions where id = new.real_case_id;
    if author is not null and not exists (
      select 1 from public.xp_events where user_id = author and reason = 'real_case_published' and ref_id = new.id
    ) then
      perform public.add_impact(author, 15);
      perform public.award_xp(author, 40, 'real_case_published', 'questions', new.id);
    end if;
  end if;
  return null;
end;
$$;
create trigger questions_real_case_impact after update of status on public.questions
  for each row execute function public.real_case_published_impact();

-- ---------------------------------------------------------------------------
-- Funciones internas: el cliente no las llama directamente
-- ---------------------------------------------------------------------------

revoke execute on function public.award_xp(uuid, integer, text, text, uuid) from public, anon, authenticated;
revoke execute on function public.add_impact(uuid, integer) from public, anon, authenticated;
revoke execute on function public.touch_streak(uuid) from public, anon, authenticated;
revoke execute on function public.evaluate_achievements(uuid) from public, anon, authenticated;
revoke execute on function public.attach_content_workflow(text) from public, anon, authenticated;

-- Funciones que la app llama por RPC (solo con sesión)
revoke execute on function public.answer_question(uuid, char, text, uuid, integer) from public, anon;
revoke execute on function public.complete_chapter(uuid) from public, anon;
revoke execute on function public.review_flashcard(uuid, text) from public, anon;
revoke execute on function public.get_question_feedback(uuid) from public, anon;
revoke execute on function public.open_appeal(uuid, text, text, char) from public, anon;
revoke execute on function public.support_appeal(uuid, text, text) from public, anon;
revoke execute on function public.resolve_appeal(uuid, boolean, text) from public, anon;
grant execute on function public.answer_question(uuid, char, text, uuid, integer) to authenticated;
grant execute on function public.complete_chapter(uuid) to authenticated;
grant execute on function public.review_flashcard(uuid, text) to authenticated;
grant execute on function public.get_question_feedback(uuid) to authenticated;
grant execute on function public.open_appeal(uuid, text, text, char) to authenticated;
grant execute on function public.support_appeal(uuid, text, text) to authenticated;
grant execute on function public.resolve_appeal(uuid, boolean, text) to authenticated;
