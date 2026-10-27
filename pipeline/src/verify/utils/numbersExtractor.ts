export interface ExtractedStatistic {
  type: 'hr' | 'ci' | 'p_value' | 'percentage' | 'median';
  raw: string;
  numbers: string[]; // Números normalizados con punto decimal (ej: ["0.62"])
}

export interface NumbersCheckResult {
  passed: boolean;
  citedStatistics: ExtractedStatistic[];
  missingNumbers: string[];
}

/**
 * Normaliza un número reemplazando comas por puntos y quitando espacios.
 */
export function normalizeNumberStr(val: string): string {
  return val.replace(',', '.').trim();
}

/**
 * Extrae estadísticas clínicas (HR, IC 95%, p-value, tasas, medianas) de un texto clínico (justificación/rationale).
 */
export function extractClinicalStatistics(text: string): ExtractedStatistic[] {
  if (!text) return [];

  const results: ExtractedStatistic[] = [];

  // 1. Hazard Ratio (HR): ej. "HR 0.62", "HR: 0,62", "HR = 0.75"
  const hrRegex = /\bHR\s*[:=]?\s*([0-9]+[.,][0-9]+)\b/gi;
  let match: RegExpExecArray | null;
  while ((match = hrRegex.exec(text)) !== null) {
    results.push({
      type: 'hr',
      raw: match[0],
      numbers: [normalizeNumberStr(match[1])]
    });
  }

  // 2. Intervalo de Confianza (IC 95% / 95% CI): ej. "IC 95%: 0.39–0.64", "[0.39-0.64]", "0,39 a 0,64"
  const ciRegex = /(?:IC|CI)\s*95\s*%?\s*[:=]?\s*\[?\s*([0-9]+[.,][0-9]+)\s*(?:a|–|-|to)\s*([0-9]+[.,][0-9]+)\s*\]?/gi;
  while ((match = ciRegex.exec(text)) !== null) {
    results.push({
      type: 'ci',
      raw: match[0],
      numbers: [normalizeNumberStr(match[1]), normalizeNumberStr(match[2])]
    });
  }

  // 3. P-valor (p): ej. "p < 0.001", "p = 0.03", "p: 0,045"
  const pRegex = /\bp\s*([<>=:])\s*([0-9]+[.,][0-9]+)\b/gi;
  while ((match = pRegex.exec(text)) !== null) {
    results.push({
      type: 'p_value',
      raw: match[0],
      numbers: [normalizeNumberStr(match[2])]
    });
  }

  // 4. Mediana de supervivencia / seguimiento: ej. "mediana de 19.8 meses", "median: 24,5"
  const medianRegex = /\b(?:mediana|median)[^0-9\n]{1,25}([0-9]+[.,][0-9]+)\b/gi;
  while ((match = medianRegex.exec(text)) !== null) {
    results.push({
      type: 'median',
      raw: match[0],
      numbers: [normalizeNumberStr(match[1])]
    });
  }

  // 5. Tasas y porcentajes relevantes: ej. "88.3 %", "77,0%"
  const pctRegex = /\b([0-9]+[.,][0-9]+)\s*%/gi;
  while ((match = pctRegex.exec(text)) !== null) {
    results.push({
      type: 'percentage',
      raw: match[0],
      numbers: [normalizeNumberStr(match[1])]
    });
  }

  return results;
}

/**
 * Verifica si todas las cifras estadísticas citadas en la justificación aparecen en el abstract de PubMed.
 */
export function verifyStatisticsInAbstract(
  rationaleText: string,
  abstractText: string
): NumbersCheckResult {
  if (!abstractText) {
    return {
      passed: false,
      citedStatistics: [],
      missingNumbers: ['Abstract vacío o ausente']
    };
  }

  const stats = extractClinicalStatistics(rationaleText);
  if (stats.length === 0) {
    // Si no se citaron cifras estadísticas numéricas específicas, pasa el control
    return {
      passed: true,
      citedStatistics: [],
      missingNumbers: []
    };
  }

  // Normalizar el abstract creando versiones con punto y con coma
  const normAbstract = abstractText.replace(/\s+/g, ' ');

  const missing: string[] = [];

  for (const stat of stats) {
    for (const num of stat.numbers) {
      const dotVersion = num;

      // Buscar si el número exacto aparece en el abstract como token numérico
      const regex = new RegExp(`(^|[^0-9.])${dotVersion.replace('.', '[.,]')}([^0-9.]|$)`);
      if (!regex.test(normAbstract)) {
        missing.push(`${stat.type.toUpperCase()}: ${num} (citado en '${stat.raw}')`);
      }
    }
  }

  return {
    passed: missing.length === 0,
    citedStatistics: stats,
    missingNumbers: missing
  };
}
