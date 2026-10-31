export interface ExtractedStatistic {
  type: 'hr' | 'ci' | 'p_value' | 'percentage' | 'median' | 'sample_size';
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
 * Comprueba si una cifra específica aparece explícitamente como porcentaje en el texto
 * (ej. "3 %", "3%", "[3%]", "(3%)", "3 percent", "12 percent", "89.4%").
 * Evita falsos positivos con enteros en fechas (ej. "Oct 4") o años ("4-year").
 */
export function isPercentageInText(numStr: string, text: string): boolean {
  if (!numStr || !text) return false;
  const normText = text
    .replace(/&#xb7;|&middot;|·/gi, '.')
    .replace(/\s+/g, ' ');
  const cleanNum = normalizeNumberStr(numStr);
  const escaped = cleanNum.replace('.', '[.,]');

  const patterns: string[] = [escaped];
  if (!cleanNum.includes('.')) {
    patterns.push(cleanNum + '[.,]0');
    patterns.push(cleanNum + '[.,]00');
  } else if (cleanNum.endsWith('.0')) {
    patterns.push(cleanNum.slice(0, -2));
  }

  const patternUnion = `(?:${patterns.join('|')})`;

  // 1. Número seguido de indicador porcentual (%, percent, por ciento, puntos porcentuales)
  const pctRegex = new RegExp(
    `(^|[^0-9.])(${patternUnion})\\s*(?:%|percent|por\\s*ciento|puntos\\s+porcentuales)([^0-9.]|$)`,
    'i'
  );
  if (pctRegex.test(normText)) return true;

  // 2. Número entre corchetes o paréntesis con porcentaje (ej. "[3%]", "(3%)")
  const bracketRegex = new RegExp(`[\\[(]\\s*(${patternUnion})\\s*%[\\])]`, 'i');
  if (bracketRegex.test(normText)) return true;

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
 * Extrae estadísticas clínicas (HR, IC nivel variable ej. 95% o 90%, p-value, tasas, medianas, tamaño muestral n, margen) de un texto clínico.
 */
export function extractClinicalStatistics(text: string, ciLevel = 95): ExtractedStatistic[] {
  if (!text) return [];

  const results: ExtractedStatistic[] = [];

  // 1. Hazard Ratio (HR): ej. "HR 0.62", "HR: 0,62", "HR = 0.75", "hazard ratio de 0.54", "HR 1.25"
  const hrRegex = /\b(?:HR|hazard\s+ratio)\b(?:\s+de\s+[a-záéíóúñA-ZÁÉÍÓÚÑ\s]{1,40}|\s*[:=,]|\s+de)?\s*([0-9]+[.,][0-9]+)\b/gi;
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

  // 3. P-valor (p): ej. "p < 0.001", "p = 0.03", "p: 0,045", "p = 0.019", "P=0.02"
  const pRegex = /\b(?:p|P)\s*([<>=:])\s*([0-9]+[.,][0-9]+)\b/gi;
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

  // 5. Tasas y porcentajes relevantes: ej. "88.3 %", "77,0%", "4 %", "8 %", "3 %", "33 %", "19 %", "24 %"
  const pctRegex = /\b([0-9]+(?:[.,][0-9]+)?)\s*%/gi;
  while ((match = pctRegex.exec(text)) !== null) {
    const rawMatch = match[0];
    const val = normalizeNumberStr(match[1]);
    // Ignorar si es el nivel de intervalo de confianza (ej. "IC 95 %", "CI 90 %", "confianza del 95 %")
    const matchIndex = match.index;
    const prefix = text.slice(Math.max(0, matchIndex - 30), matchIndex);
    if (/(?:IC|CI|confianza|confidence)\s*(?:del\s+|de\s+)?$/i.test(prefix)) {
      continue;
    }
    results.push({
      type: 'percentage',
      raw: rawMatch,
      numbers: [val]
    });
  }

  // 6. Tamaño muestral n: ej. "n = 4089", "n = 4805", "(n = 4089)"
  const nRegex = /\b(?:n|N)\s*[:=]\s*([0-9]{2,6})\b/gi;
  while ((match = nRegex.exec(text)) !== null) {
    results.push({
      type: 'sample_size',
      raw: match[0],
      numbers: [normalizeNumberStr(match[1])]
    });
  }

  // 7. Margen de no inferioridad o límite numérico si se especifica como razón de riesgo: ej. "por debajo de 1.25", "margen de no inferioridad de 1.25"
  const marginRegex = /\b(?:margen(?:\s+de\s+no\s+inferioridad)?|por\s+debajo\s+de)\s*[:=]?\s*([0-9]+[.,][0-9]+)\b/gi;
  while ((match = marginRegex.exec(text)) !== null) {
    results.push({
      type: 'hr',
      raw: match[0],
      numbers: [normalizeNumberStr(match[1])]
    });
  }

  return results;
}

/**
 * Verifica si todas las cifras estadísticas citadas en el texto aparecen en el abstract de PubMed
 * y que las cifras relacionadas de un desenlace (HR, IC, p) coexistan en la misma oración o ventana de texto.
 */
export function verifyStatisticsInAbstract(
  rationaleText: string,
  abstractText: string,
  ciLevel = 95,
  trialN?: number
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
      if (stat.type === 'percentage') {
        const directMatch = isPercentageInText(num, abstractText);
        // También verificar si corresponde a la reducción relativa del riesgo (1 - HR) de un HR presente en el abstract
        let rrrMatch = false;
        const numVal = parseFloat(num);
        if (!directMatch && !isNaN(numVal) && numVal > 0 && numVal < 100) {
          const expectedHr = Math.round((1 - numVal / 100) * 100) / 100;
          const expectedHrAlt = Math.round((1 - (numVal + 1) / 100) * 100) / 100;
          const expectedHrAlt2 = Math.round((1 - (numVal - 1) / 100) * 100) / 100;
          const hrCandidates = [expectedHr.toFixed(2), expectedHrAlt.toFixed(2), expectedHrAlt2.toFixed(2)];
          if (hrCandidates.some((h) => isNumberInText(h, abstractText))) {
            rrrMatch = true;
          }
        }

        if (!directMatch && !rrrMatch) {
          missing.push(`PERCENTAGE: ${num}% (citado en '${stat.raw}')`);
        }
      } else if (stat.type === 'sample_size') {
        const matchesAbstract = isNumberInText(num, abstractText);
        const matchesN = trialN !== undefined && Number(num) === Number(trialN);
        if (!matchesAbstract && !matchesN) {
          missing.push(`SAMPLE_SIZE: ${num} (citado en '${stat.raw}')`);
        }
      } else {
        if (!isNumberInText(num, abstractText)) {
          missing.push(`${stat.type.toUpperCase()}: ${num} (citado en '${stat.raw}')`);
        }
      }
    }
  }

  // 2. Comprobar co-ocurrencia para desenlaces con HR e IC
  const hrStats = stats.filter((s) => s.type === 'hr');
  const ciStats = stats.filter((s) => s.type === 'ci');
  const pctStats = stats.filter((s) => s.type === 'percentage');

  if (hrStats.length > 0 && ciStats.length > 0 && missing.length === 0) {
    for (const hr of hrStats) {
      let targetCis: ExtractedStatistic[] = [];
      if (hrStats.length === 1 && ciStats.length === 1) {
        targetCis = ciStats;
      } else {
        // Encontrar el CI más cercano a este HR en el texto (ventana de proximidad <= 100 caracteres)
        const hrIdx = rationaleText.indexOf(hr.raw);
        let bestCi: ExtractedStatistic | null = null;
        let minDistance = Infinity;

        for (const ci of ciStats) {
          const ciIdx = rationaleText.indexOf(ci.raw);
          if (hrIdx !== -1 && ciIdx !== -1) {
            const dist = Math.abs(ciIdx - hrIdx);
            if (dist < minDistance && dist <= 100) {
              minDistance = dist;
              bestCi = ci;
            }
          }
        }
        if (bestCi) {
          targetCis = [bestCi];
        }
      }

      for (const ci of targetCis) {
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

export interface TrialDoiInfo {
  doi: string;
  acronym?: string;
}

/**
 * Normaliza un identificador DOI eliminando prefijos url o protocolo.
 */
function normalizeDoiString(doi: string): string {
  return doi.replace(/^https?:\/\/doi\.org\//i, '').replace(/^doi:/i, '').toLowerCase().trim();
}

/**
 * Genera tokens de coincidencia para un acrónimo de ensayo clínico.
 * Para 'NSABP B-31 / NCCTG N9831', produce:
 * ['NSABP B-31 / NCCTG N9831', 'NSABP B-31', 'NCCTG N9831', 'NSABP', 'B-31', 'NCCTG', 'N9831']
 */
export function getAcronymTokens(acronym?: string): string[] {
  if (!acronym) return [];
  const tokens = new Set<string>();
  const trimmed = acronym.trim();
  if (trimmed) tokens.add(trimmed);

  if (trimmed.includes('/')) {
    const parts = trimmed.split('/').map((p) => p.trim()).filter(Boolean);
    for (const part of parts) {
      tokens.add(part);
      const subParts = part.split(/\s+/);
      for (const sp of subParts) {
        if (sp.length >= 3) {
          tokens.add(sp);
        }
      }
    }
  }

  return Array.from(tokens);
}

export function sentenceMentionsToken(sentence: string, token: string): boolean {
  if (!token || !token.trim()) return false;
  const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`(^|[^a-zA-Z0-9_-])${escaped}([^a-zA-Z0-9_-]|$)`, 'i');
  return pattern.test(sentence);
}

/**
 * Extrae la porción del texto de justificación que corresponde a un DOI específico
 * cuando una pregunta referencia múltiples ensayos clínicos.
 * Asigna cada oración a un ensayo por su acrónimo (case-insensitive) y por su DOI.
 * Una oración que no menciona ningún acrónimo ni DOI se verifica contra todos los abstracts citados.
 */
export function extractRationaleForDoi(
  rationale: string,
  targetDoi: string,
  allDoisOrTrials: string[] | TrialDoiInfo[],
  trialsInfo?: TrialDoiInfo[]
): string {
  if (!allDoisOrTrials || allDoisOrTrials.length === 0) return rationale;

  // Normalizar lista de ensayos involucrados
  const trialsMap = new Map<string, { doi: string; acronym?: string; tokens: string[] }>();

  // Si se pasaron elementos en allDoisOrTrials
  for (const item of allDoisOrTrials) {
    if (typeof item === 'string') {
      const norm = normalizeDoiString(item);
      trialsMap.set(norm, { doi: norm, tokens: [norm] });
    } else if (item && item.doi) {
      const norm = normalizeDoiString(item.doi);
      const acronymTokens = getAcronymTokens(item.acronym);
      trialsMap.set(norm, { doi: norm, acronym: item.acronym, tokens: [norm, ...acronymTokens] });
    }
  }

  // Si además se pasó trialsInfo como argumento adicional
  if (trialsInfo && Array.isArray(trialsInfo)) {
    for (const info of trialsInfo) {
      const norm = normalizeDoiString(info.doi);
      const existing = trialsMap.get(norm) || { doi: norm, tokens: [norm] };
      const acronymTokens = getAcronymTokens(info.acronym);
      trialsMap.set(norm, {
        doi: norm,
        acronym: info.acronym || existing.acronym,
        tokens: Array.from(new Set([...existing.tokens, ...acronymTokens]))
      });
    }
  }

  if (trialsMap.size <= 1) return rationale;

  const normTarget = normalizeDoiString(targetDoi);
  const targetTrial = trialsMap.get(normTarget);
  const otherTrials = Array.from(trialsMap.values()).filter((t) => t.doi !== normTarget);

  if (otherTrials.length === 0) return rationale;

  const targetTokens = targetTrial?.tokens || [normTarget];
  const paragraphs = rationale.split(/\r?\n\s*\r?\n/);

  const keptSentences: string[] = [];

  for (const paragraph of paragraphs) {
    const trimmed = paragraph.trim();
    if (!trimmed) continue;

    const pMentionsTarget = targetTokens.some((tok) => sentenceMentionsToken(trimmed, tok));
    const pMentionsOther = otherTrials.some((other) =>
      other.tokens.some((tok) => sentenceMentionsToken(trimmed, tok))
    );

    // Si el párrafo completo solo menciona el ensayo objetivo y ningún otro, se conservan todas sus oraciones
    if (pMentionsTarget && !pMentionsOther) {
      keptSentences.push(...splitIntoSentences(trimmed));
      continue;
    }

    // Si el párrafo completo solo menciona otros ensayos y NO el objetivo, se descarta por completo
    if (!pMentionsTarget && pMentionsOther) {
      continue;
    }

    // Si el párrafo menciona ambos ensayos o ninguno, se evalúa oración por oración
    const sentences = splitIntoSentences(trimmed);

    for (const sentence of sentences) {
      const mentionsTarget = targetTokens.some((tok) => sentenceMentionsToken(sentence, tok));
      const mentionsOther = otherTrials.some((other) =>
        other.tokens.some((tok) => sentenceMentionsToken(sentence, tok))
      );

      if (mentionsTarget) {
        keptSentences.push(sentence);
      } else if (mentionsOther) {
        // Excluir
      } else {
        // Oración neutra sin acrónimos: se conserva para todos los abstracts citados
        keptSentences.push(sentence);
      }
    }
  }

  return keptSentences.length > 0 ? keptSentences.join(' ') : rationale;
}
