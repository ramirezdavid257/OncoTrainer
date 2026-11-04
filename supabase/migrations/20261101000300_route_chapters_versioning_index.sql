-- Migration: 20261101000300_route_chapters_versioning_index.sql
-- Reemplaza la restricción única estricta (scenario_id, position) de route_chapters
-- por un índice único parcial que excluye 'superseded' y 'rejected', permitiendo
-- el versionado oficial (version + 1) cuando la versión anterior pasa a superseded.

ALTER TABLE public.route_chapters
  DROP CONSTRAINT IF EXISTS route_chapters_scenario_id_position_key;

DROP INDEX IF EXISTS public.route_chapters_scenario_position_idx;

CREATE UNIQUE INDEX route_chapters_scenario_position_idx
  ON public.route_chapters (scenario_id, position)
  WHERE status NOT IN ('superseded', 'rejected');
