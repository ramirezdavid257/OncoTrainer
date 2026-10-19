-- OncoTrainer · 0009 · Cola de la mesa de revisión
--
-- Una sola vista con todo lo pendiente de revisar, de cualquier tipo de contenido,
-- con el número de verificaciones automáticas que bloquean su versión actual.

create view public.review_queue
with (security_invoker = true) as
with items as (
  select 'questions'::text as entity_type, id, coalesce(title, left(stem, 140)) as label, status, version,
         origin, scenario_id, updated_at, review_note from public.questions
  union all
  select 'route_chapters', id, position || '. ' || title, status, version, origin, scenario_id, updated_at, review_note from public.route_chapters
  union all
  select 'flashcards', id, left(front, 140), status, version, origin, scenario_id, updated_at, review_note from public.flashcards
  union all
  select 'algorithm_nodes', id, title, status, version, origin, scenario_id, updated_at, review_note from public.algorithm_nodes
  union all
  select 'trials', id, acronym || ' (' || year || ')', status, version, origin, null::uuid, updated_at, review_note from public.trials
  union all
  select 'drugs', id, generic_name, status, version, origin, null::uuid, updated_at, review_note from public.drugs
  union all
  select 'drug_families', id, name, status, version, origin, null::uuid, updated_at, review_note from public.drug_families
  union all
  select 'regimens', id, name, status, version, origin, null::uuid, updated_at, review_note from public.regimens
  union all
  select 'toxicities', id, name, status, version, origin, null::uuid, updated_at, review_note from public.toxicities
  union all
  select 'scenarios', id, name, status, version, origin, id, updated_at, review_note from public.scenarios
  union all
  select 'pathologies', id, name, status, version, origin, null::uuid, updated_at, review_note from public.pathologies
  union all
  select 'blocks', id, name, status, version, origin, null::uuid, updated_at, review_note from public.blocks
)
select
  i.*,
  r.label as entity_label,
  r.sort  as entity_sort,
  (select count(*) from public.verification_checks vc
    where vc.entity_type = i.entity_type and vc.entity_id = i.id and vc.version = i.version
      and not vc.passed and vc.severity = 'block') as blocking_checks,
  (select count(*) from public.verification_checks vc
    where vc.entity_type = i.entity_type and vc.entity_id = i.id and vc.version = i.version
      and not vc.passed and vc.severity = 'warn') as warnings
from items i
join public.content_registry r on r.entity_type = i.entity_type
where i.status in ('auto_verified', 'in_review', 'changes_requested');

comment on view public.review_queue is 'Cola de la mesa de revisión. Solo devuelve filas a revisores (hereda el RLS de cada tabla).';

-- Conteo por estado y tipo, para el tablero del editor
create view public.content_pipeline_summary
with (security_invoker = true) as
select entity_type, status, count(*) as items
from (
  select 'questions' as entity_type, status from public.questions
  union all select 'route_chapters', status from public.route_chapters
  union all select 'flashcards', status from public.flashcards
  union all select 'algorithm_nodes', status from public.algorithm_nodes
  union all select 'trials', status from public.trials
  union all select 'drugs', status from public.drugs
  union all select 'toxicities', status from public.toxicities
  union all select 'regimens', status from public.regimens
) x
group by entity_type, status;
