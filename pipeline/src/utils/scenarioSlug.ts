/**
 * pipeline/src/utils/scenarioSlug.ts
 *
 * Mapeo y resolución de slugs de escenarios clínicos entre
 * la denominación de carpetas clínicas y la base de datos Supabase.
 */

export const SCENARIO_SLUG_ALIASES: Record<string, string> = {
  'rh-her2neg-temprano': 'rh-adyuvante',
  'rh-her2neg-metastasico': 'rh-metastasico'
};

export const SCENARIO_CANONICAL_FOLDER: Record<string, string> = {
  'rh-adyuvante': 'rh-her2neg-temprano',
  'rh-metastasico': 'rh-her2neg-metastasico'
};

export function resolveDbScenarioSlug(slug: string): string {
  if (!slug) return slug;
  return SCENARIO_SLUG_ALIASES[slug] || slug;
}

export function resolveCanonicalScenarioFolder(slug: string): string {
  if (!slug) return slug;
  return SCENARIO_CANONICAL_FOLDER[slug] || slug;
}
