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
 * Comprueba si un número específico aparece en el texto como token numérico
 * (soporta comas o puntos, así como diferencias leves de ceros finales como 0.5 vs 0.50).
 */
export function isNumberInText(numStr: string, text: string): boolean {
  if (!numStr || !text) return false;
  const normText = text.replace(/\s+/g, ' ');
  const cleanNum = normalizeNumberStr(numStr);

  const regex = new RegExp(`(^|[^0-9.])${cleanNum.replace('.', '[.,]')}([^0-9.]|$)`);
  if (regex.test(normText)) return true;

  // Manejar cero final si aplica (ej. 0.5 <-> 0.50)
  if (cleanNum.endsWith('.0')) {
    const withoutZero = cleanNum.slice(0, -2);
    const r2 = new RegExp(`(^|[^0-9.])${withoutZero.replace('.', '[.,]')}([^0-9.]|$)`);
    if (r2.test(normText)) return true;
  } else if (cleanNum.includes('.') && cleanNum.split('.')[1].length === 1) {
    const withZero = cleanNum + '0';
    const r3 = new RegExp(`(^|[^0-9.])${withZero.replace('.', '[.,]')}([^0-9.]|$)`);
    if (r3.test(normText)) return true;
  }

  return false;
}

/**
 * Extrae estadísticas clínicas (HR, IC nivel variable ej. 95% o 90%, p-value, tasas, medianas) de un texto clínico.
 */
export function extractClinicalStatistics(text: string, ciLevel = 95): ExtractedStatistic[] {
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

  // 2. Intervalo de Confianza (IC 95%, IC 90%, etc.): ej. "IC 95%: 0.39–0.64", "[0.39-0.64]", "0,39 a 0,64"
  const ciRegex = new RegExp(
    `(?:IC|CI)\\s*(?:${ciLevel}|\\d{2})?\\s*%?\\s*[:=]?\\s*\\[?\\s*([0-9]+[.,][0-9]+)\\s*(?:a|–|-|to)\\s*([0-9]+[.,][0-9]+)\\s*\\]?`,
    'gi'
  );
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
  abstractText: string,
  ciLevel = 95
): NumbersCheckResult {
  if (!abstractText) {
    return {
      passed: false,
      citedStatistics: [],
      missingNumbers: ['Abstract vacío o ausente']
    };
  }

  const stats = extractClinicalStatistics(rationaleText, ciLevel);
  if (stats.length === 0) {
    return {
      passed: true,
      citedStatistics: [],
      missingNumbers: []
    };
  }

  const missing: string[] = [];

  for (const stat of stats) {
    for (const num of stat.numbers) {
      if (!isNumberInText(num, abstractText)) {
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
