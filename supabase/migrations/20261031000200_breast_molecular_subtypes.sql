-- 20261031000200_breast_molecular_subtypes.sql
-- Taxonomía de mama por subtipo molecular (Luminal A, Luminal B HER2-, Luminal B HER2+, HER2 enriquecido, Triple negativo)

-- 1. Tipo enum molecular_subtype
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'molecular_subtype') THEN
    CREATE TYPE public.molecular_subtype AS ENUM (
      'luminal_a',
      'luminal_b_her2neg',
      'luminal_b_her2pos',
      'her2_enriquecido',
      'triple_negativo'
    );
  END IF;
END $$;

-- 2. Actualizar content_payload para excluir molecular_subtypes de cambios de versión en caliente
CREATE OR REPLACE FUNCTION public.content_payload(r jsonb)
RETURNS jsonb
LANGUAGE sql
IMMUTABLE
AS $$
  SELECT r - array['status', 'version', 'updated_at', 'reviewed_by', 'reviewed_at',
                   'published_at', 'review_note', 'created_at', 'generation_job_id',
                   'disputed', 'search_vector', 'source_key', 'molecular_subtypes'];
$$;

-- 3. Columna molecular_subtypes en questions
ALTER TABLE public.questions
  ADD COLUMN IF NOT EXISTS molecular_subtypes public.molecular_subtype[] DEFAULT '{}';

CREATE INDEX IF NOT EXISTS questions_molecular_subtypes_idx
  ON public.questions USING GIN (molecular_subtypes);

-- 4. Columna molecular_subtypes en scenarios y tabla de relación normalizada
ALTER TABLE public.scenarios
  ADD COLUMN IF NOT EXISTS molecular_subtypes public.molecular_subtype[] DEFAULT '{}';

CREATE TABLE IF NOT EXISTS public.scenario_molecular_subtypes (
  scenario_id uuid NOT NULL REFERENCES public.scenarios(id) ON DELETE CASCADE,
  subtype public.molecular_subtype NOT NULL,
  PRIMARY KEY (scenario_id, subtype)
);

ALTER TABLE public.scenario_molecular_subtypes ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE tablename = 'scenario_molecular_subtypes' AND policyname = 'scenario_molecular_subtypes_read'
  ) THEN
    CREATE POLICY "scenario_molecular_subtypes_read"
      ON public.scenario_molecular_subtypes
      FOR SELECT TO authenticated
      USING (true);
  END IF;
END $$;

-- 5. Triggers para mantener sincronizados los nombres de escenarios y los subtipos moleculares
CREATE OR REPLACE FUNCTION public.scenarios_molecular_subtypes_sync()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  IF NEW.slug = 'rh-adyuvante' THEN
    NEW.name := 'RH+/HER2− temprano';
    NEW.molecular_subtypes := ARRAY['luminal_a'::public.molecular_subtype, 'luminal_b_her2neg'::public.molecular_subtype];
  ELSIF NEW.slug = 'rh-metastasico' THEN
    NEW.name := 'RH+/HER2− metastásico';
    NEW.molecular_subtypes := ARRAY['luminal_a'::public.molecular_subtype, 'luminal_b_her2neg'::public.molecular_subtype];
  ELSIF NEW.slug IN ('her2-temprano', 'her2-metastasico') THEN
    NEW.molecular_subtypes := ARRAY['luminal_b_her2pos'::public.molecular_subtype, 'her2_enriquecido'::public.molecular_subtype];
  ELSIF NEW.slug IN ('tn-temprano', 'tn-metastasico') THEN
    NEW.molecular_subtypes := ARRAY['triple_negativo'::public.molecular_subtype];
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS scenarios_molecular_subtypes_sync_trigger ON public.scenarios;
CREATE TRIGGER scenarios_molecular_subtypes_sync_trigger
BEFORE INSERT OR UPDATE ON public.scenarios
FOR EACH ROW EXECUTE FUNCTION public.scenarios_molecular_subtypes_sync();

CREATE OR REPLACE FUNCTION public.scenarios_after_molecular_subtypes_sync()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  IF NEW.molecular_subtypes IS NOT NULL AND array_length(NEW.molecular_subtypes, 1) > 0 THEN
    INSERT INTO public.scenario_molecular_subtypes (scenario_id, subtype)
    SELECT NEW.id, unnest(NEW.molecular_subtypes)
    ON CONFLICT DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS scenarios_after_molecular_subtypes_sync_trigger ON public.scenarios;
CREATE TRIGGER scenarios_after_molecular_subtypes_sync_trigger
AFTER INSERT OR UPDATE ON public.scenarios
FOR EACH ROW EXECUTE FUNCTION public.scenarios_after_molecular_subtypes_sync();

-- 6. Actualizar vista questions_public exponiendo molecular_subtypes
CREATE OR REPLACE VIEW public.questions_public AS
 SELECT id,
    kind,
    scenario_id,
    chapter_id,
    tier,
    competency,
    difficulty,
    title,
    vignette,
    vignette_data,
    stem,
    guideline_ref,
    is_real_case,
    disputed,
    version,
    publication_mode,
    molecular_subtypes
   FROM public.questions
  WHERE status = 'published'::public.content_status;

-- 7. Configurar escenarios clínicos de mama y subtipos moleculares en bases existentes
UPDATE public.scenarios
SET name = 'RH+/HER2− temprano',
    molecular_subtypes = ARRAY['luminal_a'::public.molecular_subtype, 'luminal_b_her2neg'::public.molecular_subtype]
WHERE slug = 'rh-adyuvante';

UPDATE public.scenarios
SET name = 'RH+/HER2− metastásico',
    molecular_subtypes = ARRAY['luminal_a'::public.molecular_subtype, 'luminal_b_her2neg'::public.molecular_subtype]
WHERE slug = 'rh-metastasico';

UPDATE public.scenarios
SET molecular_subtypes = ARRAY['luminal_b_her2pos'::public.molecular_subtype, 'her2_enriquecido'::public.molecular_subtype]
WHERE slug IN ('her2-temprano', 'her2-metastasico');

UPDATE public.scenarios
SET molecular_subtypes = ARRAY['triple_negativo'::public.molecular_subtype]
WHERE slug IN ('tn-temprano', 'tn-metastasico');

-- Poblar tabla scenario_molecular_subtypes para escenarios existentes
INSERT INTO public.scenario_molecular_subtypes (scenario_id, subtype)
SELECT s.id, unnest(s.molecular_subtypes)
FROM public.scenarios s
WHERE s.molecular_subtypes IS NOT NULL AND array_length(s.molecular_subtypes, 1) > 0
ON CONFLICT DO NOTHING;

-- 8. Etiquetado molecular de las preguntas de her2-temprano

-- Luminal B HER2+ (viñetas con RE+ o RP+)
UPDATE public.questions
SET molecular_subtypes = ARRAY['luminal_b_her2pos'::public.molecular_subtype]
WHERE id IN (
  'f2c6ae48-6060-4cd3-8116-f2faee9b677c',
  'b5447cfc-acf2-49de-ab7f-7003d671bdc6',
  'fc67da34-845a-4b23-8400-adbeb210c838',
  'e7585a57-9224-45f9-b2ec-31ad54d7aaa5',
  '5a7571bd-fd1c-49f3-8f95-dbf0117ce637',
  '051c3daa-85a3-4f93-a864-7bfdc36b0bf1',
  '8b533c24-f0da-49fa-b4ca-2720504a3528'
) OR source_key IN (
  'her2-temprano/02-casos-a.json#2',
  'her2-temprano/02-casos-b.json#0',
  'her2-temprano/02-casos-b.json#2',
  'her2-temprano/02-casos-c.json#0',
  'her2-temprano/02-casos-c.json#3',
  'her2-temprano/02-casos-nuevos.json#4',
  'her2-temprano/02-casos-nuevos.json#5'
);

-- HER2 enriquecido (viñetas con RE- / RP-)
UPDATE public.questions
SET molecular_subtypes = ARRAY['her2_enriquecido'::public.molecular_subtype]
WHERE id IN (
  'd958170e-b00d-4b86-90b9-075c229d51ec',
  'd96a17ee-dd8a-4964-a4b5-e2e764cb90af',
  '5c04e125-3403-4d81-a165-ffa9ce63b53e',
  '44f4eb45-e860-414f-ae71-3e2861808306',
  '89d94d8a-9f3e-4d17-92f8-869c0d2a1db7',
  '92456bfe-e198-4751-bd4f-6a46ac8b3be1',
  'a1b11916-4e02-49d4-90e7-5fbcfbea1ba3',
  '920f72e1-829a-44e2-8a4c-c904c4428fe7'
) OR source_key IN (
  'her2-temprano/02-casos-a.json#0',
  'her2-temprano/02-casos-a.json#1',
  'her2-temprano/02-casos-a.json#3',
  'her2-temprano/02-casos-a.json#4',
  'her2-temprano/02-casos-b.json#1',
  'her2-temprano/02-casos-b.json#3',
  'her2-temprano/02-casos-c.json#1',
  'her2-temprano/02-casos-c.json#2'
);

-- Ambos HER2+ (criterios ISH diagnósticos generales, toxicidad cardíaca general, duración)
UPDATE public.questions
SET molecular_subtypes = ARRAY['luminal_b_her2pos'::public.molecular_subtype, 'her2_enriquecido'::public.molecular_subtype]
WHERE id IN (
  'd4eca6e8-c0e9-4365-b422-18a0833dacab',
  '27fbc284-4650-4bbe-9084-101c40a8a339',
  'beaf2823-8d5c-411c-ad5f-a07e31247621',
  'cc2e2287-9f32-40b5-81e6-63bf74567f5b',
  'a08501d2-39dd-49cb-8067-a29d8096f757',
  'efbb779a-66c6-4aa0-a6e5-0c590a60264b',
  '37d04e66-f81c-4cc2-9c94-052c635a558e'
) OR source_key IN (
  'her2-temprano/02-casos-c.json#4',
  'her2-temprano/02-casos-nuevos.json#1',
  'her2-temprano/02-casos-nuevos.json#2',
  'her2-temprano/02-casos-nuevos.json#3',
  'her2-temprano/02-casos-nuevos.json#6',
  'her2-temprano/02-casos-nuevos.json#7',
  'her2-temprano/02-casos-nuevos.json#8',
  'her2-temprano/02-casos-nuevos.json#9'
);

-- HER2 equívoco (2+ por IHC sin ISH): asigna los subtipos compatibles según RE
-- RE < 1 %: her2_enriquecido + triple_negativo
UPDATE public.questions
SET molecular_subtypes = ARRAY['her2_enriquecido'::public.molecular_subtype, 'triple_negativo'::public.molecular_subtype]
WHERE id = 'ddf6d573-a2c7-464c-816c-b3ac88f0e6fb' OR source_key = 'her2-temprano/02-casos-b.json#4';

-- RE ≥ 1 % con Ki-67 < 20 % y RP ≥ 20 %: luminal_b_her2pos + luminal_a
UPDATE public.questions
SET molecular_subtypes = ARRAY['luminal_b_her2pos'::public.molecular_subtype, 'luminal_a'::public.molecular_subtype]
WHERE id = 'b2453e6c-de7d-4410-b69f-1ffc0325606f' OR source_key = 'her2-temprano/02-casos-nuevos.json#0';

-- RE ≥ 1 % con Ki-67 ≥ 20 % o RP < 20 %: luminal_b_her2pos + luminal_b_her2neg
UPDATE public.questions
SET molecular_subtypes = ARRAY['luminal_b_her2pos'::public.molecular_subtype, 'luminal_b_her2neg'::public.molecular_subtype]
WHERE id = '1ddd00e6-2d6a-4590-81dd-f23d51caebcf';

-- 9. Trigger para validar que los subtipos de una pregunta pertenezcan a los permitidos de su escenario
CREATE OR REPLACE FUNCTION public.check_question_molecular_subtypes()
RETURNS trigger
LANGUAGE plpgsql
AS $$
DECLARE
  allowed_subtypes public.molecular_subtype[];
BEGIN
  IF NEW.molecular_subtypes IS NOT NULL AND array_length(NEW.molecular_subtypes, 1) > 0 THEN
    SELECT s.molecular_subtypes INTO allowed_subtypes
    FROM public.scenarios s
    WHERE s.id = NEW.scenario_id;

    IF allowed_subtypes IS NULL OR array_length(allowed_subtypes, 1) IS NULL THEN
      RAISE EXCEPTION 'El escenario % no permite subtipos moleculares', NEW.scenario_id;
    END IF;

    -- Validar que al menos un subtipo pertenezca a los permitidos del escenario
    IF NOT (NEW.molecular_subtypes && allowed_subtypes) THEN
      RAISE EXCEPTION 'Ninguno de los subtipos moleculares declarados en la pregunta pertenece a los permitidos para el escenario %', NEW.scenario_id;
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS check_question_molecular_subtypes_trigger ON public.questions;
CREATE TRIGGER check_question_molecular_subtypes_trigger
BEFORE INSERT OR UPDATE OF molecular_subtypes, scenario_id ON public.questions
FOR EACH ROW EXECUTE FUNCTION public.check_question_molecular_subtypes();

-- 10. Registrar evento de metadatos en review_events para las preguntas clasificadas
INSERT INTO public.review_events (entity_type, entity_id, version, from_status, to_status, actor, actor_type, note)
SELECT 'question', q.id, q.version, q.status, q.status, NULL, 'system', 'Clasificación por subtipo molecular'
FROM public.questions q
WHERE q.scenario_id = (SELECT id FROM scenarios WHERE slug = 'her2-temprano')
  AND q.molecular_subtypes IS NOT NULL AND array_length(q.molecular_subtypes, 1) > 0;

