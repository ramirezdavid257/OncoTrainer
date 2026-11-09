-- 20261106000100_two_tier_model.sql
-- Transición al modelo de dos entornos: 3 = Recursos limitados, 1 = Recursos óptimos.
-- Tier 2 queda retirado (decisión clínica del Dr. David Ramírez, 2026-11-06).

-- 1. Actualizar perfiles con default_tier = 2 a 3
UPDATE public.profiles
SET default_tier = 3
WHERE default_tier = 2;

-- 2. Modificar el default de default_tier en profiles a 3
ALTER TABLE public.profiles
  ALTER COLUMN default_tier SET DEFAULT 3;

-- 3. Actualizar comentario documental en la columna
COMMENT ON COLUMN public.profiles.default_tier IS 'Columna heredada, sin uso: el entorno de recursos (3 = Recursos limitados, 1 = Recursos óptimos) es contexto de cada caso y no filtra ni condiciona la práctica del usuario (decisión del Dr. Ramírez, 2026-11-06). Tier 2 retirado.';

-- 4. Restricción final de integridad sobre questions.tier:
-- Solo admite entornos 1 (óptimos) y 3 (limitados) para piezas activas (no superseded ni rejected).
-- Las versiones históricas superseded o rejected conservan tier = 2 por trazabilidad inmutable.
ALTER TABLE public.questions
  DROP CONSTRAINT IF EXISTS questions_active_tier_check;

ALTER TABLE public.questions
  ADD CONSTRAINT questions_active_tier_check
  CHECK (status IN ('superseded', 'rejected') OR tier IN (1, 3));
