-- 20261106000100_two_tier_model.sql
-- Transición al modelo de dos entornos: 3 = Recursos limitados, 1 = Recursos óptimos.
-- Tier 2 queda retirado.
-- 1. Actualiza perfiles existentes que tengan default_tier = 2 a 3.
-- 2. Cambia el valor por defecto de profiles.default_tier a 3.
-- La columna no se usa para seleccionar preguntas: el entorno es contexto del caso, no del usuario.
-- NOTA: No se agrega aún restricción CHECK sobre questions.tier porque existen piezas en Tier 2 pendientes de reclasificación por el coordinador.

-- 1. Actualizar perfiles con default_tier = 2 a 3
UPDATE public.profiles
SET default_tier = 3
WHERE default_tier = 2;

-- 2. Modificar el default de default_tier en profiles a 3
ALTER TABLE public.profiles
  ALTER COLUMN default_tier SET DEFAULT 3;

-- 3. Actualizar comentario documental en la columna
COMMENT ON COLUMN public.profiles.default_tier IS 'Columna heredada, sin uso: el entorno de recursos (3 = Recursos limitados, 1 = Recursos óptimos) es contexto de cada caso y no filtra ni condiciona la práctica del usuario (decisión del Dr. Ramírez, 2026-11-06). Tier 2 retirado.';
