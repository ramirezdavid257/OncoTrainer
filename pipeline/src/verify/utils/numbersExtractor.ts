/**
 * Extractor y validador de estadísticas clínicas vs abstract de PubMed para OncoTrainer.
 * Verifica que toda cifra en contexto de eficacia citada en cualquier pieza
 * (ensayos, casos, explicaciones, flashcards, capítulos) exista literal en el abstract en caché.
 */

export interface ExtractedStatistic {
  type: 'hr' | 'or' | 'ci' | 'p_value' | 'percentage' | 'median' | 'months' | 'sample_size' | 'rate';
  raw: string;
  numbers: string[]; // Números normalizados con punto decimal (ej: ["0.68"])
}

export interface NumbersCheckResult {
  passed: boolean;
  citedStatistics: ExtractedStatistic[];
  missingNumbers: string[];
}

/**
 * Decodifica entidades HTML habituales en abstracts de PubMed.
 */
export function decodeHtmlEntities(str: string): string {
  if (!str) return '';
  return str
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&plusmn;/g, '±')
    .replace(/&#xb7;/g, '.')
    .replace(/&middot;/g, '.')
    .replace(/&#x2013;/g, '-')
    .replace(/&#x2014;/g, '-')
    .replace(/&#x2009;/g, ' ')
    .replace(/&ndash;/g, '-')
    .replace(/&mdash;/g, '-')
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}

/**
 * Normaliza el texto de un abstract para comparación textual estricta de números:
 * - Decodifica entidades HTML
 * - Convierte puntos medios "·" a "."
 * - Normaliza espacios duros/delgados
 * - Elimina separadores de miles entre dígitos (ej. 1,550 o 1 550 -> 1550)
 * - Agrega cero inicial en decimales omitidos (ej. .0338 -> 0.0338)
 * - Normaliza guiones y en-dashes a "-"
 */
export function normalizeAbstractText(abstractText: string): string {
  if (!abstractText) return '';
  let a = decodeHtmlEntities(abstractText);
  a = a.replace(/·|&#xb7;|&middot;/g, '.');
  a = a.replace(/[\u00a0\u2009\u202f]/g, ' ');
  // Separador de miles entre dígitos (ej. "1,550", "4,089" -> "1550", "4089")
  a = a.replace(/(?<=\d)[ ,](?=\d{3}\b)/g, '');
  // Cero inicial omitido en decimales (ej. ".0338" -> "0.0338", ".001" -> "0.001")
  a = a.replace(/(?<![\d.])\.(\d+)/g, '0.$1');
  // Normalizar guiones
  a = a.replace(/[–—]/g, '-');
  return a;
}

/**
 * Normaliza un string numérico reemplazando coma por punto, quitando espacios
 * y agregando cero inicial si empieza con punto (ej. ".0338" -> "0.0338").
 */
export function normalizeNumberStr(val: string): string {
  if (!val) return '';
  let v = val.replace(',', '.').trim();
  if (v.startsWith('.')) v = '0' + v;
  return v;
}

/**
 * Divide un texto en oraciones protegiendo decimales y abreviaturas clínicas.
 */
export function splitIntoSentences(text: string): string[] {
  if (!text) return [];
  const normalized = normalizeAbstractText(text).replace(/\r?\n+/g, ' ').trim();
  const rawSentences = normalized.split(/(?<=[.!?])\s+(?=[A-Z0-9"'(])/g);
  return rawSentences.map((s) => s.trim()).filter(Boolean);
}

/**
 * Extrae todos los números escalares presentes en el abstract como un Set de strings normalizados
 * y calcula los derivados exactos declarados:
 * - Reducción relativa del riesgo: (1 - HR) * 100 redondeado a entero
 * - Diferencia absoluta: resta exacta Math.abs(A - B) de dos porcentajes del abstract
 */
export function getAbstractNumbersPool(abstractText: string): {
  numbers: Set<string>;
  rawAbstract: string;
  hrs: number[];
  percentages: number[];
} {
  const norm = normalizeAbstractText(abstractText);
  const pool = new Set<string>();
  const hrs: number[] = [];
  const percentages: number[] = [];

  // Buscar todos los números en el abstract
  const numRegex = /(?<![\w.])\d+(?:\.\d+)?(?![\w])/g;
  let m: RegExpExecArray | null;
  while ((m = numRegex.exec(norm)) !== null) {
    const rawVal = m[0];
    const clean = normalizeNumberStr(rawVal);
    pool.add(clean);

    // Equivalencias de ceros decimales
    if (!clean.includes('.')) {
      pool.add(`${clean}.0`);
      pool.add(`${clean}.00`);
    } else if (clean.endsWith('.0')) {
      pool.add(clean.slice(0, -2));
    } else if (clean.includes('.') && clean.split('.')[1].length === 1) {
      pool.add(`${clean}0`);
    }
  }

  // Extraer HRs presentes en el abstract para derivados de RRR
  const hrRegex = /\b(?:HR|hazard\s+ratio)\b[^\n\d]{0,120}?([0-9]+\.[0-9]+)\b/gi;
  while ((m = hrRegex.exec(norm)) !== null) {
    const v = parseFloat(m[1]);
    if (!isNaN(v) && v > 0 && v < 2) {
      hrs.push(v);
    }
  }

  // Extraer porcentajes presentes en el abstract para derivadas de diferencias absolutas
  const pctRegex = /\b([0-9]+(?:\.[0-9]+)?)\s*%/g;
  while ((m = pctRegex.exec(norm)) !== null) {
    const v = parseFloat(m[1]);
    if (!isNaN(v)) {
      percentages.push(v);
    }
  }

  return { numbers: pool, rawAbstract: norm, hrs, percentages };
}

/**
 * Comprueba si un número específico aparece en el texto del abstract como token numérico literal
 * (o con diferencias leves de ceros finales como 0.5 vs 0.50).
 */
export function isNumberInText(numStr: string, text: string): boolean {
  if (!numStr || !text) return false;
  const cleanNum = normalizeNumberStr(numStr);
  const normText = normalizeAbstractText(text).replace(/\s+/g, ' ');

  const postBoundary = '(?![0-9])(?!(?:\\.\\d))';
  const regex = new RegExp(`(^|[^0-9.])${cleanNum.replace('.', '\\.')}${postBoundary}`);
  if (regex.test(normText)) return true;

  // Manejar cero final si aplica (ej. 0.5 <-> 0.50, o 1 <-> 1.0 <-> 1.00)
  if (!cleanNum.includes('.')) {
    const withDotZero = `${cleanNum}.0`;
    const withDotZeroZero = `${cleanNum}.00`;
    const rInt = new RegExp(`(^|[^0-9.])(${withDotZero.replace('.', '\\.')}|${withDotZeroZero.replace('.', '\\.')})${postBoundary}`);
    if (rInt.test(normText)) return true;
  } else if (cleanNum.endsWith('.0')) {
    const withoutZero = cleanNum.slice(0, -2);
    const r2 = new RegExp(`(^|[^0-9.])${withoutZero.replace('.', '\\.')}${postBoundary}`);
    if (r2.test(normText)) return true;
  } else if (cleanNum.includes('.') && cleanNum.split('.')[1].length === 1) {
    const withZero = `${cleanNum}0`;
    const r3 = new RegExp(`(^|[^0-9.])${withZero.replace('.', '\\.')}${postBoundary}`);
    if (r3.test(normText)) return true;
  }

  return false;
}

/**
 * Comprueba si una cifra aparece explícitamente como porcentaje en el abstract
 * o si coincide con un derivado exacto (1 - HR) o diferencia absoluta de dos porcentajes.
 */
export function isPercentageInText(numStr: string, text: string): boolean {
  if (!numStr || !text) return false;
  const cleanNum = normalizeNumberStr(numStr);
  const normText = normalizeAbstractText(text).replace(/\s+/g, ' ');
  const escaped = cleanNum.replace('.', '\\.');

  // 1. Literal con % o percent
  const pctRegex = new RegExp(
    `(^|[^0-9.])(${escaped}|${cleanNum}\\.0)\\s*(?:%|percent|por\\s*ciento|puntos\\s+porcentuales)([^0-9.]|$)`,
    'i'
  );
  if (pctRegex.test(normText)) return true;

  // 2. Entre corchetes o paréntesis con %: [19%], (24%)
  const bracketRegex = new RegExp(`[\\[(]\\s*${escaped}\\s*%[\\])]`, 'i');
  if (bracketRegex.test(normText)) return true;

  return false;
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

  const cleanAbstract = normalizeAbstractText(abstractText).replace(/\r?\n+/g, ' ');

  // Si algún número ni siquiera existe en el texto, falla de inmediato
  for (const n of numbers) {
    if (!isNumberInText(n, cleanAbstract)) {
      return false;
    }
  }

  // 1. Probar por oración completa
  const sentences = splitIntoSentences(cleanAbstract);
  for (const sentence of sentences) {
    const allInSentence = numbers.every((num) => isNumberInText(num, sentence));
    if (allInSentence) return true;
  }

  // 2. Probar mediante ventanas deslizantes con solapamiento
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
 * Verifica si un número corresponde a una excepción clínica que NO debe ser marcada como falta:
 * - Dosis farmacológica (mg, mg/kg, mg/m², AUC, etc.)
 * - Datos de la viñeta del paciente (edad, laboratorios, constantes vitales, tamaño tumoral, tiempos de tratamiento previos)
 * - Metadatos de diseño (fase 3, grado 3, línea 1, nivel de IC)
 */
export function isExemptClinicalNumber(numStr: string, contextSnippet: string): boolean {
  if (!numStr || !contextSnippet) return false;
  const clean = normalizeNumberStr(numStr);

  // 1. Dosis y posología: ej. "300 mg", "10 mg/kg", "1250 mg/m2", "AUC 5", "600 mg", "cada 3 semanas"
  const doseRegex = new RegExp(
    `\\b${clean.replace('.', '\\.')}\\s*(?:mg(?:\\/kg|\\/m[²2]|\\/d[íi]a|\\/dia|\\s+bid|\\s+cada\\s+\\d+\\s+horas)?|mcg|µg|g|AUC|UI)\\b|cada\\s+${clean.replace('.', '\\.')}\\s*(?:semanas?|días?|meses?|horas?)\\b`,
    'i'
  );
  if (doseRegex.test(contextSnippet)) return true;

  // 2. Datos de la viñeta clínica:
  // a) Edad: ej. "52 años", "Paciente de 52 años"
  if (new RegExp(`\\b${clean}\\s+años\\b`, 'i').test(contextSnippet)) return true;

  // b) Constantes vitales, laboratorio y biomarcadores:
  // FEVI: "FEVI 55 %", "FEVI ≥ 50 %", "FEVI del 52 %", "FEVI basal limítrofe (52 %)", "FEVI de 52 %"
  if (new RegExp(`FEVI[^.\\n]{0,40}?\\b${clean.replace('.', '\\.')}\\b\\s*%?`, 'i').test(contextSnippet)) return true;
  // Presión arterial: "85/50 mmHg"
  if (new RegExp(`\\b${clean}\\/\\d+\\s*mmHg|\\d+\\/${clean}\\s*mmHg`, 'i').test(contextSnippet)) return true;
  // Frecuencia cardíaca: "98 lpm"
  if (new RegExp(`\\b${clean}\\s*lpm\\b`, 'i').test(contextSnippet)) return true;
  // Temperatura: "38.1 °C"
  if (new RegExp(`\\b${clean.replace('.', '\\.')}\\s*°C\\b`, 'i').test(contextSnippet)) return true;
  // Bioquímica: glucemia 285 mg/dL, sodio 127 mEq/L, potasio 4.2 mEq/L, hemoglobina 12.1 g/dL, plaquetas 210.000/mm3, neutrófilos 420/mm3
  if (new RegExp(`\\b${clean.replace('.', '\\.')}\\s*(?:mg\\/dL|mEq\\/L|g\\/dL|\\/mm3|\\/mm³)\\b`, 'i').test(contextSnippet)) return true;
  // Biomarcadores y cortes: "CPS ≥ 10", "PD-L1 ≥ 1 %", "IC ≥ 1 %", "IHC 1+"
  if (new RegExp(`\\b(?:CPS|PD-L1|SP142|IC|IHC)\\b[^.\\n]{0,25}?[≤<≥>=]?\\s*${clean.replace('.', '\\.')}\\s*%?`, 'i').test(contextSnippet)) return true;

  // c) Tamaño tumoral: "2.5 cm", "30 mm"
  if (new RegExp(`\\b${clean.replace('.', '\\.')}\\s*(?:cm|mm)\\b`, 'i').test(contextSnippet)) return true;

  // d) Tiempos de viñeta: "ciclo 4", "semana 8", "10 días de evolución", "4 días de evolución", "durante 5 años"
  if (new RegExp(`(?:ciclo|semana)\\s+${clean}\\b|\\b${clean}\\.?º?\\s+ciclo\\b|\\b${clean}\\s+días\\b`, 'i').test(contextSnippet)) return true;

  // 3. Metadatos de diseño clínico:
  // Nivel de intervalo de confianza: "IC 95 %", "CI 90 %", "IC 99 %", "IC 99.5 %"
  if (['95', '90', '99', '99.5', '80'].includes(clean) && /(?:IC|CI|confianza)\s*(?:del\s+|de\s+)?$/i.test(contextSnippet)) return true;
  // Grados CTCAE: "grado 3", "grado 4", "grado 1", "grado 2", "grado 3-4"
  if (new RegExp(`grado\\s*(?:CTCAE\\s*)?[≤<≥>]?\\s*${clean}\\b`, 'i').test(contextSnippet)) return true;
  // Líneas de tratamiento: "primera línea", "segunda línea", "1.ª línea", "2.ª línea"
  if (new RegExp(`\\b${clean}\\.?ª?\\s+línea\\b`, 'i').test(contextSnippet)) return true;
  // Fases de ensayo: "fase 3", "fase 2", "fase 1"
  if (new RegExp(`fase\\s+${clean}\\b`, 'i').test(contextSnippet)) return true;

  return false;
}

/**
 * Extrae estadísticas clínicas en contexto de eficacia:
 * Toda cifra junto a HR, OR, IC/CI, p, meses, %, pCR, SG/OS, SLP/PFS, DFS/iDFS/DDFS, ORR, mediana, tasa.
 */
export function extractClinicalStatistics(text: string, ciLevel = 95): ExtractedStatistic[] {
  if (!text) return [];

  const norm = normalizeAbstractText(text);
  const results: ExtractedStatistic[] = [];

  // 1. Hazard Ratio (HR): ej. "HR 0.68", "HR = 0.75", "hazard ratio de 0.54", "hazard ratio para muerte 0.64"
  const hrRegex = /\b(?:HR|hazard\s+ratio)\b(?:\s+de\s+[a-záéíóúñA-ZÁÉÍÓÚÑ\s]{1,40}|\s*[:=,]|\s+de|\s+para\s+[a-záéíóúñA-ZÁÉÍÓÚÑ\s]{1,30})?\s*([0-9]+\.[0-9]+)\b/gi;
  let match: RegExpExecArray | null;
  while ((match = hrRegex.exec(norm)) !== null) {
    results.push({
      type: 'hr',
      raw: match[0],
      numbers: [normalizeNumberStr(match[1])]
    });
  }

  // 2. Odds Ratio (OR): ej. "OR 1.71", "odds ratio 2.50"
  const orRegex = /\b(?:OR|odds\s+ratio)\b(?:\s+de\s+[a-záéíóúñA-ZÁÉÍÓÚÑ\s]{1,40}|\s*[:=,]|\s+de)?\s*([0-9]+\.[0-9]+)\b/gi;
  while ((match = orRegex.exec(norm)) !== null) {
    results.push({
      type: 'or',
      raw: match[0],
      numbers: [normalizeNumberStr(match[1])]
    });
  }

  // 3. Intervalo de Confianza (IC / CI): ej. "IC 99 % 0.44–1.05", "IC 95 % 0.55-0.95", "[0.44-1.05]"
  const ciRegex = new RegExp(
    `(?:IC|CI)\\s*(?:${ciLevel}|95|90|99|99\\.5|\\d{2})?\\s*%?\\s*[:=]?\\s*\\[?\\s*([0-9]+\\.[0-9]+)\\s*(?:a|–|-|to)\\s*([0-9]+\\.[0-9]+)\\s*\\]?`,
    'gi'
  );
  while ((match = ciRegex.exec(norm)) !== null) {
    results.push({
      type: 'ci',
      raw: match[0],
      numbers: [normalizeNumberStr(match[1]), normalizeNumberStr(match[2])]
    });
  }

  // 4. P-valor (p): ej. "p = 0.02", "p bilateral = 0.0185", "p < 0.001", "p = 0.0338"
  const pRegex = /\b(?:p|P)(?:\s+bilateral|\s+unilateral)?\s*([<>=:])\s*([0-9]+\.[0-9]+)\b/gi;
  while ((match = pRegex.exec(norm)) !== null) {
    results.push({
      type: 'p_value',
      raw: match[0],
      numbers: [normalizeNumberStr(match[2])]
    });
  }

  // 5. Mediana de supervivencia / seguimiento: ej. "mediana de 16.4 meses", "mediana 28.18 vs 14.76 meses"
  const medianRegex = /\b(?:mediana|median)(?:\s+de)?\s*([0-9]+\.[0-9]+)(?:\s*(?:vs|frente\s+a)\s*([0-9]+\.[0-9]+))?(?:\s*meses|\s*años|\s*semanas)?\b/gi;
  while ((match = medianRegex.exec(norm)) !== null) {
    const nums = [normalizeNumberStr(match[1])];
    if (match[2]) nums.push(normalizeNumberStr(match[2]));
    results.push({
      type: 'median',
      raw: match[0],
      numbers: nums
    });
  }

  // 6. Meses de supervivencia / tiempo en contexto de eficacia: ej. "23.0 vs 16.1 meses", "16.6 meses vs 13.8 meses"
  const monthsRegex = /\b([0-9]+\.[0-9]+)\s*(?:vs|frente\s+a)\s*([0-9]+\.[0-9]+)\s*meses\b/gi;
  while ((match = monthsRegex.exec(norm)) !== null) {
    results.push({
      type: 'months',
      raw: match[0],
      numbers: [normalizeNumberStr(match[1]), normalizeNumberStr(match[2])]
    });
  }

  // 7. Porcentajes de eficacia y tasas: ej. "85.9 %", "77.1 %", "92.2 % vs 88.7 %"
  const pctRegex = /\b([0-9]+(?:\.[0-9]+)?)\s*%/gi;
  while ((match = pctRegex.exec(norm)) !== null) {
    const rawMatch = match[0];
    const val = normalizeNumberStr(match[1]);
    const idx = match.index;
    const prefix = norm.slice(Math.max(0, idx - 40), idx);

    // Descartar si es excepción de dosis o diseño
    if (isExemptClinicalNumber(val, prefix + rawMatch)) {
      continue;
    }

    results.push({
      type: 'percentage',
      raw: rawMatch,
      numbers: [val]
    });
  }

  // 8. Cifras directas junto a endpoints clínicos: pCR, SG/OS, SLP/PFS, DFS/iDFS/DDFS, SLE, ORR, tasa
  const endpointRegex = /\b(?:pCR|SG|OS|SLP|PFS|DFS|iDFS|DDFS|SLE|ORR|tasa(?:\s+de\s+[a-záéíóúñA-ZÁÉÍÓÚÑ]{1,25})?)\b[^\n.]{0,35}?\b([0-9]+(?:\.[0-9]+)?)\b/gi;
  while ((match = endpointRegex.exec(norm)) !== null) {
    const val = normalizeNumberStr(match[1]);
    const snippet = norm.slice(Math.max(0, match.index - 20), Math.min(norm.length, match.index + 50));
    if (isExemptClinicalNumber(val, snippet)) {
      continue;
    }
    // Evitar duplicar si ya fue capturado como porcentaje o HR
    const alreadyCaptured = results.some((r) => r.numbers.includes(val));
    if (!alreadyCaptured) {
      results.push({
        type: 'rate',
        raw: match[0],
        numbers: [val]
      });
    }
  }

  // 9. Tamaño muestral n: ej. "n = 4089", "n = 1836"
  const nRegex = /\b(?:n|N)\s*[:=]\s*([0-9]{2,6})\b/gi;
  while ((match = nRegex.exec(norm)) !== null) {
    results.push({
      type: 'sample_size',
      raw: match[0],
      numbers: [normalizeNumberStr(match[1])]
    });
  }

  return results;
}

/**
 * Verifica si todas las cifras estadísticas de eficacia citadas en el texto aparecen en el abstract de PubMed
 * o corresponden a derivados exactos declarados ((1 - HR) o diferencia absoluta de dos porcentajes del abstract).
 */
export function verifyStatisticsInAbstract(
  rationaleText: string,
  abstractText: string,
  ciLevel = 95,
  trialN?: number,
  vignetteText?: string
): NumbersCheckResult {
  if (!abstractText) {
    return {
      passed: false,
      citedStatistics: [],
      missingNumbers: ['Abstract vacío o ausente']
    };
  }

  const poolData = getAbstractNumbersPool(abstractText);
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
      const cleanNum = normalizeNumberStr(num);

      // 1. Excepciones: dosis, laboratorios o datos de la viñeta
      if (isExemptClinicalNumber(cleanNum, stat.raw)) {
        continue;
      }
      if (vignetteText) {
        if (isExemptClinicalNumber(cleanNum, vignetteText)) {
          continue;
        }
        if (stat.type === 'percentage' && isPercentageInText(cleanNum, vignetteText)) {
          continue;
        }
      }

      // 2. Coincidencia literal directa en el abstract
      if (stat.type === 'percentage') {
        if (isPercentageInText(cleanNum, poolData.rawAbstract)) {
          continue;
        }
      } else if (stat.type === 'p_value') {
        // Un p-valor debe existir literal en el abstract (ej. "P=0.02", "P<0.001", "0.02", ".02")
        if (isNumberInText(cleanNum, poolData.rawAbstract)) {
          continue;
        }
      } else {
        if (poolData.numbers.has(cleanNum) || isNumberInText(cleanNum, poolData.rawAbstract)) {
          continue;
        }
      }

      // 3. Derivados exactos declarados (solo aplicables a porcentajes / tasas de reducción o diferencias)
      if (stat.type === 'percentage' || stat.type === 'rate') {
        // a) Reducción relativa del riesgo: (1 - HR) * 100 redondeado a entero
        let rrrMatch = false;
        const numVal = parseFloat(cleanNum);
        if (!isNaN(numVal) && numVal > 0 && numVal < 100) {
          for (const hr of poolData.hrs) {
            const expectedRrr = Math.round((1 - hr) * 100);
            if (Math.abs(expectedRrr - numVal) <= 1) { // Tolerar redondeo entero exacto ±1
              rrrMatch = true;
              break;
            }
          }
        }
        if (rrrMatch) {
          continue;
        }

        // b) Diferencia absoluta: resta exacta Math.abs(A - B) de dos porcentajes del abstract
        let diffMatch = false;
        if (!isNaN(numVal) && poolData.percentages.length >= 2) {
          for (let i = 0; i < poolData.percentages.length; i++) {
            for (let j = i + 1; j < poolData.percentages.length; j++) {
              const diff = Math.abs(poolData.percentages[i] - poolData.percentages[j]);
              const diff1Dec = Math.round(diff * 10) / 10;
              const diffInt = Math.round(diff);
              if (Math.abs(diff1Dec - numVal) < 0.05 || Math.abs(diffInt - numVal) < 0.05) {
                diffMatch = true;
                break;
              }
            }
            if (diffMatch) break;
          }
        }
        if (diffMatch) {
          continue;
        }
      }

      // c) Tamaño muestral n
      if (stat.type === 'sample_size' && trialN !== undefined && Number(cleanNum) === Number(trialN)) {
        continue;
      }

      // Si no coincide literal ni por derivada permitida, es falta
      missing.push(`${stat.type.toUpperCase()}: ${num} (citado en '${stat.raw}')`);
    }
  }

  // 4. Comprobación de co-ocurrencia para desenlaces con HR e IC
  const hrStats = stats.filter((s) => s.type === 'hr');
  const ciStats = stats.filter((s) => s.type === 'ci');

  if (hrStats.length > 0 && ciStats.length > 0 && missing.length === 0) {
    for (const hr of hrStats) {
      let targetCis: ExtractedStatistic[] = [];
      if (hrStats.length === 1 && ciStats.length === 1) {
        targetCis = ciStats;
      } else {
        const hrIdx = rationaleText.indexOf(hr.raw);
        let bestCi: ExtractedStatistic | null = null;
        let minDistance = Infinity;

        for (const ci of ciStats) {
          const ciIdx = rationaleText.indexOf(ci.raw);
          if (hrIdx !== -1 && ciIdx !== -1) {
            const dist = Math.abs(ciIdx - hrIdx);
            if (dist < minDistance && dist <= 120) {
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
        if (!doNumbersCooccur(outcomeNums, poolData.rawAbstract)) {
          missing.push(
            `Las cifras del desenlace (${hr.raw}, ${ci.raw}) no coexisten en la misma oración o ventana de texto del abstract.`
          );
        }
      }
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

function normalizeDoiString(doi: string): string {
  return doi.replace(/^https?:\/\/doi\.org\//i, '').replace(/^doi:/i, '').toLowerCase().trim();
}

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
 * Extrae la porción del texto que corresponde a un DOI específico cuando se citan múltiples ensayos.
 */
export function extractRationaleForDoi(
  rationale: string,
  targetDoi: string,
  allDoisOrTrials: string[] | TrialDoiInfo[],
  trialsInfo?: TrialDoiInfo[]
): string {
  if (!allDoisOrTrials || allDoisOrTrials.length === 0) return rationale;

  const trialsMap = new Map<string, { doi: string; acronym?: string; tokens: string[] }>();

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

    if (pMentionsTarget && !pMentionsOther) {
      keptSentences.push(...splitIntoSentences(trimmed));
      continue;
    }

    if (!pMentionsTarget && pMentionsOther) {
      continue;
    }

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
        keptSentences.push(sentence);
      }
    }
  }

  return keptSentences.length > 0 ? keptSentences.join(' ') : rationale;
}
