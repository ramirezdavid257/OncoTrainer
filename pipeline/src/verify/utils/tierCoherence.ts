import fs from 'node:fs';
import path from 'node:path';
import { getRepoRoot } from '../../prompts/promptLoader';
import { parseTiersMarkdown } from '../../../../scripts/build-tiers';

export interface TierResource {
  name: string;
  block: string;
  tier1: boolean;
  tier2: boolean;
  tier3: boolean;
  keywords: string[];
}

export interface TiersData {
  version: string;
  resources: TierResource[];
}

export interface TierCoherenceResult {
  coherent: boolean;
  disallowedResource?: string;
  matchedKeyword?: string;
  tier: number;
  reason?: string;
}

let cachedTiersData: TiersData | null = null;

export function loadTiersData(forceRefresh = false): TiersData {
  if (cachedTiersData && !forceRefresh) return cachedTiersData;

  const root = getRepoRoot();
  const tiersMdPath = path.resolve(root, 'docs/TIERS.md');

  if (fs.existsSync(tiersMdPath)) {
    const raw = fs.readFileSync(tiersMdPath, 'utf8');
    cachedTiersData = parseTiersMarkdown(raw);
    return cachedTiersData;
  }

  const tiersJsonPath = path.resolve(root, 'pipeline/data/tiers.json');
  if (fs.existsSync(tiersJsonPath)) {
    const raw = fs.readFileSync(tiersJsonPath, 'utf8');
    cachedTiersData = JSON.parse(raw) as TiersData;
    return cachedTiersData;
  }

  throw new Error(`No se encontró docs/TIERS.md ni pipeline/data/tiers.json`);
}

/**
 * Normaliza texto para búsqueda de palabras clave de fármacos/recursos.
 */
export function normalizeForKeywords(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[-/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Verifica si los fármacos o esquemas declarados en drugs_used de la opción correcta
 * son compatibles con el nivel de recursos (Tier).
 *
 * Aplica la Regla 4 de docs/TIERS.md:
 * "Cualquier recurso que no figure en esta tabla se considera solo de recursos óptimos (Tier 1)
 * hasta que el Dr. Ramírez lo clasifique."
 */
export function checkTierCoherenceFromDrugsUsed(
  drugsUsed: string[],
  tier: number,
  tiersData: TiersData = loadTiersData()
): TierCoherenceResult {
  // En Tier 1 (recursos óptimos), todos los fármacos de guías vigentes están disponibles
  if (tier === 1) {
    return { coherent: true, tier };
  }

  const drugs = (drugsUsed || []).map((d) => d.trim()).filter(Boolean);
  if (drugs.length === 0) {
    return { coherent: true, tier };
  }

  for (const drug of drugs) {
    const normDrug = normalizeForKeywords(drug);

    // Buscar recursos clasificados que coincidan con este fármaco
    const matchingResources: Array<{ resource: TierResource; keyword: string }> = [];

    for (const resource of tiersData.resources) {
      for (const kw of resource.keywords) {
        const normKw = normalizeForKeywords(kw);
        const regex = new RegExp(`(^|\\s)${normKw.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')}(\\s|$)`, 'i');
        if (regex.test(normDrug)) {
          matchingResources.push({ resource, keyword: kw });
          break;
        }
      }
    }

    // Regla 4 de TIERS.md: Lo no listado en la tabla es SOLO de recursos óptimos (Tier 1)
    if (matchingResources.length === 0) {
      return {
        coherent: false,
        disallowedResource: drug,
        tier,
        reason: `El recurso o fármaco '${drug}' no figura en la tabla de docs/TIERS.md y, según la regla 4, se considera disponible únicamente en Recursos óptimos (Tier 1) hasta que sea clasificado formalmente.`
      };
    }

    // Si coincide con recursos, comprobar que estén permitidos para este Tier
    for (const match of matchingResources) {
      const isAllowed = tier === 3 ? match.resource.tier3 : (tier === 1 ? true : false);
      if (!isAllowed) {
        return {
          coherent: false,
          disallowedResource: match.resource.name,
          matchedKeyword: match.keyword,
          tier,
          reason: `La opción correcta prescribe el fármaco '${drug}' (recurso '${match.resource.name}'), el cual NO está disponible en ${tier === 3 ? 'Recursos limitados' : `Tier ${tier}`} según docs/TIERS.md.`
        };
      }
    }
  }

  return { coherent: true, tier };
}

/**
 * Verifica si la conducta de la respuesta correcta es coherente con los recursos disponibles en el Tier.
 * Regla: La respuesta correcta NO puede usar recursos marcados con "No" para ese Tier en docs/TIERS.md.
 */
export function checkTierCoherence(
  correctOptionBody: string,
  correctOptionExplanation: string,
  tier: number,
  tiersData: TiersData = loadTiersData()
): TierCoherenceResult {
  if (tier === 1) {
    return { coherent: true, tier };
  }

  const targetText = normalizeForKeywords(`${correctOptionBody} ${correctOptionExplanation}`);

  for (const resource of tiersData.resources) {
    let isAllowed = true;
    if (tier === 3) {
      isAllowed = resource.tier3;
    } else if (tier === 2) {
      isAllowed = false;
    }

    if (!isAllowed) {
      for (const kw of resource.keywords) {
        const normKw = normalizeForKeywords(kw);
        const regex = new RegExp(`(^|\\s)${normKw.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')}(\\s|$)`, 'i');
        if (regex.test(targetText)) {
          return {
            coherent: false,
            disallowedResource: resource.name,
            matchedKeyword: kw,
            tier,
            reason: `La opción correcta utiliza el recurso '${resource.name}' (${kw}), el cual NO está disponible en ${tier === 3 ? 'Recursos limitados' : `Tier ${tier}`} según docs/TIERS.md.`
          };
        }
      }
    }
  }

  return { coherent: true, tier };
}
