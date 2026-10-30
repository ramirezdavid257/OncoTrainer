import fs from 'node:fs';
import path from 'node:path';
import { getRepoRoot } from '../../prompts/promptLoader';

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

export function loadTiersData(): TiersData {
  if (cachedTiersData) return cachedTiersData;

  const root = getRepoRoot();
  const tiersJsonPath = path.resolve(root, 'pipeline/data/tiers.json');

  if (!fs.existsSync(tiersJsonPath)) {
    throw new Error(`No se encontró pipeline/data/tiers.json en ${tiersJsonPath}. Ejecuta 'npm run build:tiers'.`);
  }

  const raw = fs.readFileSync(tiersJsonPath, 'utf8');
  cachedTiersData = JSON.parse(raw) as TiersData;
  return cachedTiersData;
}

/**
 * Normaliza texto para búsqueda de palabras clave de fármacos/recursos.
 */
function normalizeForKeywords(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[-/]/g, ' ')
    .replace(/\s+/g, ' ');
}

/**
 * Verifica si los fármacos o esquemas declarados en drugs_used de la opción correcta
 * son compatibles con el nivel de recursos (Tier).
 *
 * Solo evalúa los fármacos listados en drugs_used, permitiendo que la justificación
 * o los distractores mencionen libremente terapias no disponibles sin falsos bloqueos.
 */
export function checkTierCoherenceFromDrugsUsed(
  drugsUsed: string[],
  tier: number,
  tiersData: TiersData = loadTiersData()
): TierCoherenceResult {
  if (tier === 1) {
    return { coherent: true, tier };
  }

  for (const drug of drugsUsed || []) {
    const normDrug = normalizeForKeywords(drug);

    for (const resource of tiersData.resources) {
      let isAllowed = true;
      if (tier === 3) {
        isAllowed = resource.tier3;
      } else if (tier === 2) {
        isAllowed = resource.tier2;
      }

      if (!isAllowed) {
        for (const kw of resource.keywords) {
          const normKw = normalizeForKeywords(kw);
          const regex = new RegExp(`(^|\\s)${normKw.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')}(\\s|$)`, 'i');
          if (regex.test(normDrug)) {
            return {
              coherent: false,
              disallowedResource: resource.name,
              matchedKeyword: kw,
              tier,
              reason: `La opción correcta prescribe el fármaco '${drug}' (recurso '${resource.name}'), el cual NO está disponible en Tier ${tier} según docs/TIERS.md.`
            };
          }
        }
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
  // En Tier 1 (recursos óptimos), todos los recursos de guía están disponibles
  if (tier === 1) {
    return { coherent: true, tier };
  }

  const targetText = normalizeForKeywords(`${correctOptionBody} ${correctOptionExplanation}`);

  for (const resource of tiersData.resources) {
    let isAllowed = true;
    if (tier === 3) {
      isAllowed = resource.tier3;
    } else if (tier === 2) {
      isAllowed = resource.tier2;
    }

    if (!isAllowed) {
      for (const kw of resource.keywords) {
        const normKw = normalizeForKeywords(kw);
        // Comprobar coincidencia como palabra o frase completa
        const regex = new RegExp(`(^|\\s)${normKw.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')}(\\s|$)`, 'i');
        if (regex.test(targetText)) {
          return {
            coherent: false,
            disallowedResource: resource.name,
            matchedKeyword: kw,
            tier,
            reason: `La opción correcta utiliza el recurso '${resource.name}' (${kw}), el cual NO está disponible en Tier ${tier} según docs/TIERS.md.`
          };
        }
      }
    }
  }

  return { coherent: true, tier };
}
