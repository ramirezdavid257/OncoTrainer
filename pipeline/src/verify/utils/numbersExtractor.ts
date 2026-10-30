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
  const normText = text
    .replace(/&#xb7;|&middot;|·/gi, '.')
    .replace(/\s+/g, ' ');
  const cleanNum = normalizeNumberStr(numStr);

  const regex = new RegExp(`(^|[^0-9.])${cleanNum.replace('.', '[.,]')}([^0-9.]|$)`);
  if (regex.test(normText)) return true;

  // Manejar cero final si aplica (ej. 0.5 <-> 0.50, o 1 <-> 1.0 <-> 1.00)
  if (!cleanNum.includes('.')) {
    const withDotZero = cleanNum + '.0';
    const withDotZeroZero = cleanNum + '.00';
    const rInt = new RegExp(`(^|[^0-9.])(${withDotZero.replace('.', '[.,]')}|${withDotZeroZero.replace('.', '[.,]')})([^0-9.]|$)`);
    if (rInt.test(normText)) return true;
  } else if (cleanNum.endsWith('.0')) {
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
 * Divide un texto en oraciones sin romper por el punto de números decimales (ej. 0.48, 1.07)
 * ni por abreviaturas clínicas habituales (ej. vs., et al., no., fig., tab.).
 */
export function splitIntoSentences(text: string): string[] {
  if (!text) return [];
  const normalized = text
    .replace(/&#xb7;|&middot;|·/gi, '.')
    .replace(/\r?\n+/g, ' ')
    .trim();
  // Divide por punto, signo de exclamación o interrogación seguido de espacio y mayúscula/dígito,
  // protegiendo decimales (ej. 0.48) y abreviaturas comunes.
  const rawSentences = normalized.split(/(?<=[.!?])\s+(?=[A-Z0-9"'(])/g);
  return rawSentences.map((s) => s.trim()).filter(Boolean);
}

/**
 * Comprueba si un conjunto de números coexisten en la misma oración o dentro de una ventana de texto continua
 * (por defecto 350 caracteres) en el abstract.
 */
export function doNumbersCooccur(
  numbers: string[],
  abstractText: string,
  windowSize = 350
): boolean {
  if (!abstractText || numbers.length === 0) return false;
  if (numbers.length === 1) {
    return isNumberInText(numbers[0], abstractText);
  }

  // Si algún número ni siquiera existe en el texto, falla de inmediato
  for (const n of numbers) {
    if (!isNumberInText(n, abstractText)) {
      return false;
    }
  }

  // 1. Probar por oración completa
  const sentences = splitIntoSentences(abstractText);
  for (const sentence of sentences) {
    const allInSentence = numbers.every((num) => isNumberInText(num, sentence));
    if (allInSentence) return true;
  }

  // 2. Probar mediante ventanas deslizantes con solapamiento (ej. 350 caracteres, paso de 100)
  const cleanAbstract = abstractText
    .replace(/&#xb7;|&middot;|·/gi, '.')
    .replace(/\r?\n+/g, ' ');
  const step = 100;
  for (let i = 0; i < cleanAbstract.length; i += step) {
    const window = cleanAbstract.slice(i, i + windowSize);
    const allInWindow = numbers.every((num) => isNumberInText(num, window));
    if (allInWindow) return true;
    if (i + windowSize >= cleanAbstract.length) break;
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
 * Verifica si todas las cifras estadísticas citadas en la justificación aparecen en el abstract de PubMed
 * y que las cifras relacionadas de un desenlace (HR, IC, p) coexistan en la misma oración o ventana de texto.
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

  // 1. Comprobar existencia individual
  for (const stat of stats) {
    for (const num of stat.numbers) {
      if (!isNumberInText(num, abstractText)) {
        missing.push(`${stat.type.toUpperCase()}: ${num} (citado en '${stat.raw}')`);
      }
    }
  }

  // 2. Comprobar co-ocurrencia para desenlaces con HR e IC
  const hrStats = stats.filter((s) => s.type === 'hr');
  const ciStats = stats.filter((s) => s.type === 'ci');
  const pctStats = stats.filter((s) => s.type === 'percentage');

  if (hrStats.length > 0 && ciStats.length > 0 && missing.length === 0) {
    for (const hr of hrStats) {
      for (const ci of ciStats) {
        const outcomeNums = [...hr.numbers, ...ci.numbers];
        if (!doNumbersCooccur(outcomeNums, abstractText)) {
          missing.push(
            `Las cifras del desenlace (${hr.raw}, ${ci.raw}) no coexisten en la misma oración o ventana de texto del abstract.`
          );
        }
      }
    }
  } else if (hrStats.length === 0 && pctStats.length > 0 && ciStats.length > 0 && missing.length === 0) {
    // Para ensayos de un solo brazo sin HR (ej. APT): verificar que el porcentaje del endpoint y el IC coexistan
    let anyCooccurs = false;
    for (const pct of pctStats) {
      for (const ci of ciStats) {
        const outcomeNums = [...pct.numbers, ...ci.numbers];
        if (doNumbersCooccur(outcomeNums, abstractText)) {
          anyCooccurs = true;
          break;
        }
      }
      if (anyCooccurs) break;
    }
    if (!anyCooccurs) {
      missing.push(
        `Las cifras del endpoint (${pctStats[0].raw}, ${ciStats[0].raw}) no coexisten en la misma oración o ventana de texto del abstract.`
      );
    }
  }

  return {
    passed: missing.length === 0,
    citedStatistics: stats,
    missingNumbers: missing
  };
}

/**
 * Extrae la porción del texto de justificación que corresponde a un DOI específico
 * cuando una pregunta referencia múltiples ensayos clínicos.
 */
export function extractRationaleForDoi(
  rationale: string,
  targetDoi: string,
  allDois: string[]
): string {
  if (!allDois || allDois.length <= 1) return rationale;
  const normTarget = targetDoi.replace(/^https?:\/\/doi\.org\//i, '').replace(/^doi:/i, '').toLowerCase().trim();
  const otherDois = allDois
    .map((d) => d.replace(/^https?:\/\/doi\.org\//i, '').replace(/^doi:/i, '').toLowerCase().trim())
    .filter((d) => d !== normTarget);

  if (otherDois.length === 0) return rationale;

  const sentences = splitIntoSentences(rationale);
  // Conservar oraciones que no citen explícitamente otro DOI diferente al target
  const kept = sentences.filter((sentence) => {
    const sLower = sentence.toLowerCase();
    const hasOtherDoi = otherDois.some((other) => sLower.includes(other));
    return !hasOtherDoi;
  });

  return kept.length > 0 ? kept.join(' ') : rationale;
}
