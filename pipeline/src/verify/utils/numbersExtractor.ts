/**
 * Extractor y validador de estadísticas clínicas vs abstract de PubMed para OncoTrainer.
 * Verifica que toda cifra en contexto de eficacia citada en cualquier pieza
 * (ensayos, casos, explicaciones, flashcards, capítulos) exista literal en el abstract en caché
 * contrastada frase a frase con el ensayo correspondiente.
 */

export interface ExtractedStatistic {
  type: 'hr' | 'or' | 'rr' | 'ci' | 'p_value' | 'percentage' | 'median' | 'months' | 'sample_size' | 'rate';
  raw: string;
  numbers: string[]; // Números normalizados con punto decimal (ej: ["0.68"])
}

export interface NumbersCheckResult {
  passed: boolean;
  citedStatistics: ExtractedStatistic[];
  missingNumbers: string[];
}

export interface CatalogTrialEntry {
  id: string;
  acronym: string;
  doi: string;
  abstract_snapshot?: string | null;
  ci_level?: number | null;
  n?: number | null;
}

export interface SentenceAttributionFailure {
  sentence: string;
  attributedTrial: string;
  missingNumber: string;
  type: string;
  raw: string;
}

export interface SentenceAttributionResult {
  passed: boolean;
  failures: SentenceAttributionFailure[];
  errorMessages: string[];
  totalSentencesEvaluated: number;
  totalStatisticsChecked: number;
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
  a = a.replace(/[\u00a0\u2000-\u200b\u202f]/g, ' ');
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
 * Normaliza una cadena DOI quitando prefijos URL y convirtiendo a minúsculas.
 */
export function normalizeDoiString(doi: string): string {
  if (!doi) return '';
  return doi
    .replace(/^https?:\/\/doi\.org\//i, '')
    .replace(/^doi:/i, '')
    .toLowerCase()
    .trim();
}

/**
 * Divide un texto en oraciones protegiendo decimales, acrónimos y abreviaturas clínicas habituales.
 */
export function splitIntoSentences(text: string): string[] {
  if (!text) return [];
  let normalized = normalizeAbstractText(text).replace(/\r?\n+/g, ' ').trim();
  // Proteger abreviaturas frecuentes para evitar falsas divisiones de frases
  normalized = normalized.replace(/\b(vs|al|ej|Dr|Dra|Fig|sec)\.\s+/gi, '$1_DOT_ ');
  const rawSentences = normalized.split(/(?<=[.!?])\s+(?=[A-Z0-9"'(])/g);
  return rawSentences
    .map((s) => s.replace(/_DOT_\s*/g, '. ').trim())
    .filter(Boolean);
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
 * Comprueba si un número específico aparece en el texto del abstract como token numérico literal.
 * REGLA AUDITORÍA: "24.0" NO puede validarse encontrando "24".
 * Las equivalencias por cero final solo se aceptan si el número del abstract está en el mismo tipo de contexto
 * (meses con meses, % con %, HR con HR).
 */
export function isNumberInText(
  numStr: string,
  text: string,
  contextType?: ExtractedStatistic['type']
): boolean {
  if (!numStr || !text) return false;
  const cleanNum = normalizeNumberStr(numStr);
  const normText = normalizeAbstractText(text).replace(/\s+/g, ' ');

  const postBoundary = '(?![0-9])(?!(?:\\.\\d))';
  const regex = new RegExp(`(^|[^0-9.])${cleanNum.replace('.', '\\.')}${postBoundary}`);
  if (regex.test(normText)) return true;

  // Equivalencias por cero final estrictamente contextualizadas
  if (cleanNum.endsWith('.0')) {
    const withoutZero = cleanNum.slice(0, -2);
    if (contextType === 'months' || contextType === 'median') {
      const rMonths = new RegExp(
        `(^|[^0-9.])${withoutZero.replace('.', '\\.')}\\s*(?:months?|meses?)${postBoundary}`,
        'i'
      );
      if (rMonths.test(normText)) return true;
    } else if (contextType === 'percentage' || contextType === 'rate') {
      const rPct = new RegExp(`(^|[^0-9.])${withoutZero.replace('.', '\\.')}\\s*%${postBoundary}`);
      if (rPct.test(normText)) return true;
    } else if (contextType === 'hr' || contextType === 'or' || contextType === 'rr') {
      const rHr = new RegExp(
        `\\b(?:HR|hazard\\s+ratio|OR|RR)\\b[^\n.]{0,40}?(^|[^0-9.])${withoutZero.replace('.', '\\.')}${postBoundary}`,
        'i'
      );
      if (rHr.test(normText)) return true;
    }
    // Si no está en el mismo tipo de contexto, NO se acepta "24" para "24.0"
  } else if (!cleanNum.includes('.')) {
    // Si el texto cita un entero (ej: "24"), solo acepta "24.0" si coincide en contexto
    const withDotZero = `${cleanNum}.0`;
    if (contextType === 'months' || contextType === 'median') {
      const rMonths = new RegExp(
        `(^|[^0-9.])${withDotZero.replace('.', '\\.')}\\s*(?:months?|meses?)${postBoundary}`,
        'i'
      );
      if (rMonths.test(normText)) return true;
    } else if (contextType === 'percentage' || contextType === 'rate') {
      const rPct = new RegExp(`(^|[^0-9.])${withDotZero.replace('.', '\\.')}\\s*%${postBoundary}`);
      if (rPct.test(normText)) return true;
    }
  } else if (cleanNum.includes('.') && cleanNum.split('.')[1].length === 1 && !cleanNum.endsWith('.0')) {
    // Fracción con 1 decimal no cero (ej: 0.5 <-> 0.50)
    const withZero = `${cleanNum}0`;
    const r3 = new RegExp(`(^|[^0-9.])${withZero.replace('.', '\\.')}${postBoundary}`);
    if (r3.test(normText)) return true;
  }

  return false;
}

/**
 * Comprueba si una cifra aparece explícitamente como porcentaje en el abstract.
 */
export function isPercentageInText(numStr: string, text: string): boolean {
  if (!numStr || !text) return false;
  const cleanNum = normalizeNumberStr(numStr);
  const normText = normalizeAbstractText(text).replace(/\s+/g, ' ');
  const escaped = cleanNum.replace('.', '\\.');

  // 1. Literal con % o percent
  const pctRegex = new RegExp(
    `(^|[^0-9.])(${escaped})\\s*(?:%|percent|por\\s*ciento|puntos\\s+porcentuales)([^0-9.]|$)`,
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

  // Solución antiséptica o tópica: "clorhexidina al 0.12 %", "solución al 2 %"
  if (/(?:clorhexidina|soluci[oó]n|enjuague|colutorio|gel|crema)\s+(?:al\s+)?\d+(?:\.\d+)?\s*%/i.test(contextSnippet)) return true;
  if (new RegExp(`(?:clorhexidina|soluci[oó]n|enjuague|colutorio)\\s+al\\s+${clean.replace('.', '\\.')}\\s*%`, 'i').test(contextSnippet)) return true;

  // 1. Dosis y posología: ej. "300 mg", "10 mg/kg", "1250 mg/m2", "AUC 5", "600 mg", "cada 3 semanas"
  const doseRegex = new RegExp(
    `\\b${clean.replace('.', '\\.')}\\s*(?:mg(?:\\/kg|\\/m[²2]|\\/d[íi]a|\\/dia|\\s+bid|\\s+cada\\s+\\d+\\s+horas)?|mcg|µg|g|AUC|UI)\\b|cada\\s+${clean.replace('.', '\\.')}\\s*(?:semanas?|días?|meses?|horas?)\\b`,
    'i'
  );
  if (doseRegex.test(contextSnippet)) return true;

  // 2. Datos de la viñeta clínica y duraciones de tratamiento:
  // a) Edad y duración en años: ej. "52 años", "1 año", "2 años", "5 años", "10 años"
  if (new RegExp(`\\b${clean}\\s+años?\\b`, 'i').test(contextSnippet)) return true;
  if (new RegExp(`\\b(?:durante|por|completar|hasta|de|tras|trascurrido|duración\\s+de)\\s+${clean}\\s+(?:años?|meses?|semanas?|días?|ciclos?)\\b`, 'i').test(contextSnippet)) return true;
  if (new RegExp(`\\b${clean}\\s+(?:años?|meses?|semanas?|ciclos?)\\s+(?:de\\s+tratamiento|de\\s+trastuzumab|de\\s+adyuvancia|de\\s+bloqueo|de\\s+quimioterapia|adicionales?|previos?)\\b`, 'i').test(contextSnippet)) return true;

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
  // Biomarcadores y cortes: "CPS ≥ 10", "PD-L1 ≥ 1 %", "IC ≥ 1 %", "IHC 1+", "RE 0 %", "RP 0 %", "ER < 10 %", "RE <10 %", "RE 90 %", "receptores de estrógeno 1-10 %"
  if (new RegExp(`\\b(?:CPS|PD-L1|SP142|IC|IHC|RE|RP|ER|PR|HER2|Ki-?67|receptores?(?:\\s+de\\s+estrógeno)?)\\b[^.\\n]{0,35}?[≤<≥>=]?\\s*(?:\\d+[-–])?${clean.replace('.', '\\.')}\\s*%?`, 'i').test(contextSnippet)) return true;
  if (clean === '0' && /(?:receptores|hormonales|expresi[oó]n|negativos?|IHC|RE|RP|ER|PR)/i.test(contextSnippet)) return true;
  if (/(?:reducci[oó]n|ajuste|nivel|escal[oó]n|modificaci[oó]n)\s+(?:de\s+dosis\s+)?(?:del?\s+)?\d+\s*%(?:\s*\([^)]*dosis[^)]*\))?/i.test(contextSnippet)) return true;
  if (new RegExp(`\\b${clean.replace('.', '\\.')}\\s*%\\s*de\\s+la\\s+dosis\\b`, 'i').test(contextSnippet)) return true;
  if (/(?:receptores?\s+de\s+estrógeno|receptores?\s+hormonales)\s+bajos?\s*\([^)]*\d+[-–]\d+\s*%\)/i.test(contextSnippet)) return true;

  // c) Tamaño tumoral: "2.5 cm", "30 mm"
  if (new RegExp(`\\b${clean.replace('.', '\\.')}\\s*(?:cm|mm)\\b`, 'i').test(contextSnippet)) return true;

  // d) Tiempos de viñeta: "ciclo 4", "semana 8", "10 días de evolución", "4 días de evolución", "durante 5 años"
  if (new RegExp(`(?:ciclo|semana)\\s+${clean}\\b|\\b${clean}\\.?º?\\s+ciclo\\b|\\b${clean}\\s+días\\b`, 'i').test(contextSnippet)) return true;

  // 3. Metadatos de diseño clínico:
  // Acrónimos y códigos de ensayos clínicos: ej. "ABCSG-12", "ABCSG-18", "B-31", "DB-03"
  if (new RegExp(`[A-Za-z]+[-–]${clean}\\b`, 'i').test(contextSnippet)) return true;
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
 * - Medianas "X meses vs Y meses", "X vs Y meses", "mediana de X meses"
 * - Tasas con y sin "%"
 * - p-valores en cualquier formato ("p = 0.0093", "p<0.001", "P = .02", "P=.0001", "p bilateral = 0.0185")
 * - HR, OR, RR e IC de cualquier nivel
 */
export function extractClinicalStatistics(text: string, _ciLevel = 95): ExtractedStatistic[] {
  if (!text) return [];

  const norm = normalizeAbstractText(text);
  const results: ExtractedStatistic[] = [];

  // 1. Hazard Ratio (HR): ej. "HR 0.68", "HR = 0.75", "hazard ratio de 0.54", "hazard ratio para muerte 0.64"
  const hrRegex = /\b(?:HR|hazard\s+ratio)\b(?:\s+de\s+[a-záéíóúñA-ZÁÉÍÓÚÑ\s]{1,40}|\s*[:=,]|\s+de|\s+para\s+[a-záéíóúñA-ZÁÉÍÓÚÑ\s]{1,30})?\s*([0-9]*(?:\.[0-9]+))\b/gi;
  let match: RegExpExecArray | null;
  while ((match = hrRegex.exec(norm)) !== null) {
    const val = normalizeNumberStr(match[1]);
    if (val && !isNaN(Number(val))) {
      results.push({
        type: 'hr',
        raw: match[0],
        numbers: [val]
      });
    }
  }

  // 2. Odds Ratio (OR): ej. "OR 1.71", "odds ratio 2.50"
  const orRegex = /\b(?:OR|odds\s+ratio)\b(?:\s+de\s+[a-záéíóúñA-ZÁÉÍÓÚÑ\s]{1,40}|\s*[:=,]|\s+de)?\s*([0-9]*(?:\.[0-9]+))\b/gi;
  while ((match = orRegex.exec(norm)) !== null) {
    const val = normalizeNumberStr(match[1]);
    if (val && !isNaN(Number(val))) {
      results.push({
        type: 'or',
        raw: match[0],
        numbers: [val]
      });
    }
  }

  // 3. Risk Ratio / Relative Risk (RR): ej. "RR 0.86", "RR 0.87", "riesgo relativo 0.86"
  const rrRegex = /\b(?:RR|riesgo\s+relativo|risk\s+ratio)\b(?:\s+de\s+[a-záéíóúñA-ZÁÉÍÓÚÑ\s]{1,40}|\s*[:=,]|\s+de|\s+para\s+[a-záéíóúñA-ZÁÉÍÓÚÑ\s]{1,30})?\s*([0-9]*(?:\.[0-9]+))\b/gi;
  while ((match = rrRegex.exec(norm)) !== null) {
    const val = normalizeNumberStr(match[1]);
    if (val && !isNaN(Number(val))) {
      results.push({
        type: 'rr',
        raw: match[0],
        numbers: [val]
      });
    }
  }

  // 4. Intervalo de Confianza (IC / CI) de cualquier nivel: ej. "IC 99 % 0.44–1.05", "IC 95 % 0.55-0.95", "[0.44-1.05]", "IC 90 % 0.93-1.24"
  const ciRegex = /(?:IC|CI)\s*(?:[0-9]+(?:\.[0-9]+)?)?\s*%?\s*[:=]?\s*\[?\s*([0-9]*(?:\.[0-9]+))\s*(?:a|–|-|to)\s*([0-9]*(?:\.[0-9]+))\s*\]?/gi;
  while ((match = ciRegex.exec(norm)) !== null) {
    const low = normalizeNumberStr(match[1]);
    const high = normalizeNumberStr(match[2]);
    if (low && high) {
      results.push({
        type: 'ci',
        raw: match[0],
        numbers: [low, high]
      });
    }
  }

  // 5. P-valor en cualquier formato: "p = 0.0093", "p<0.001", "P = .02", "P=.0001", "p bilateral = 0.0185", "p = 0.0338", "p = 0.0001", "p = 0.056"
  const pRegex = /\b(?:p|P)(?:\s*[-_]?\s*val(?:ue|or))?(?:\s+bilateral|\s+unilateral)?\s*([<>=:])\s*([0-9]*(?:\.[0-9]+))\b/gi;
  while ((match = pRegex.exec(norm)) !== null) {
    const val = normalizeNumberStr(match[2]);
    if (val) {
      results.push({
        type: 'p_value',
        raw: match[0],
        numbers: [val]
      });
    }
  }

  // 6. Medianas y meses de supervivencia:
  // a) "X meses vs Y meses"
  const monthsComp1Regex = /([0-9]+(?:\.[0-9]+)?)\s*meses?\s*(?:vs|frente\s+a)\s*([0-9]+(?:\.[0-9]+)?)\s*meses?/gi;
  while ((match = monthsComp1Regex.exec(norm)) !== null) {
    results.push({
      type: 'months',
      raw: match[0],
      numbers: [normalizeNumberStr(match[1]), normalizeNumberStr(match[2])]
    });
  }

  // b) "X vs Y meses"
  const monthsComp2Regex = /([0-9]+(?:\.[0-9]+)?)\s*(?:vs|frente\s+a)\s*([0-9]+(?:\.[0-9]+)?)\s*meses\b/gi;
  while ((match = monthsComp2Regex.exec(norm)) !== null) {
    const n1 = normalizeNumberStr(match[1]);
    const n2 = normalizeNumberStr(match[2]);
    if (!results.some((r) => r.numbers.includes(n1) && r.numbers.includes(n2))) {
      results.push({
        type: 'months',
        raw: match[0],
        numbers: [n1, n2]
      });
    }
  }

  // c) "mediana de X meses" / "mediana de X meses vs Y meses" / "mediana ... X meses"
  const medianRegex = /\b(?:mediana|median)(?:[^\n.]{0,60}?)\b([0-9]+(?:\.[0-9]+)?)\s*meses\b(?:\s*(?:vs|frente\s+a)\s*([0-9]+(?:\.[0-9]+)?)\s*meses\b)?/gi;
  while ((match = medianRegex.exec(norm)) !== null) {
    const n1 = normalizeNumberStr(match[1]);
    const nums = [n1];
    if (match[2]) nums.push(normalizeNumberStr(match[2]));
    if (!results.some((r) => r.numbers.includes(n1))) {
      results.push({
        type: 'median',
        raw: match[0],
        numbers: nums
      });
    }
  }

  // d) Cifras individuales con meses en contexto de eficacia (PFS, SLP, SG, OS, DFS, iDFS, DDFS, TTP, seguimiento, supervivencia)
  const survMonthsRegex = /\b(?:PFS|SLP|SG|OS|DFS|iDFS|DDFS|TTP|supervivencia|progresi[oó]n|seguimiento)\b[^\n.]{0,40}?\b([0-9]+(?:\.[0-9]+)?)\s*meses\b/gi;
  while ((match = survMonthsRegex.exec(norm)) !== null) {
    const val = normalizeNumberStr(match[1]);
    if (!results.some((r) => r.numbers.includes(val))) {
      results.push({
        type: 'months',
        raw: match[0],
        numbers: [val]
      });
    }
  }

  // 7. Porcentajes de eficacia y tasas con "%"
  const pctRegex = /\b([0-9]+(?:\.[0-9]+)?)\s*%/gi;
  while ((match = pctRegex.exec(norm)) !== null) {
    const rawMatch = match[0];
    const val = normalizeNumberStr(match[1]);
    const idx = match.index;
    const prefix = norm.slice(Math.max(0, idx - 40), idx);

    if (isExemptClinicalNumber(val, prefix + rawMatch)) {
      continue;
    }

    results.push({
      type: 'percentage',
      raw: rawMatch,
      numbers: [val]
    });
  }

  // 8. Tasas y porcentajes sin "%" en comparaciones ("X vs Y %" o "X vs Y" tras término de eficacia)
  const pctCompRegex = /\b([0-9]+\.[0-9]+)\s*(?:%?\s*(?:vs|frente\s+a)\s*([0-9]+\.[0-9]+)\s*%|\s*vs\s*([0-9]+\.[0-9]+)\b)/gi;
  while ((match = pctCompRegex.exec(norm)) !== null) {
    const n1 = normalizeNumberStr(match[1]);
    const n2 = normalizeNumberStr(match[2] || match[3]);
    if (n1 && n2) {
      if (!results.some((r) => r.numbers.includes(n1) && r.numbers.includes(n2))) {
        if (!isExemptClinicalNumber(n1, match[0]) && !isExemptClinicalNumber(n2, match[0])) {
          results.push({
            type: 'rate',
            raw: match[0],
            numbers: [n1, n2]
          });
        }
      }
    }
  }

  // 9. Cifras directas junto a endpoints clínicos (pCR, SG, OS, SLP, PFS, DFS, iDFS, DDFS, SLE, ORR, tasa)
  const endpointRegex = /(?:(?<![a-záéíóúñA-ZÁÉÍÓÚÑ])(?:pCR|SG|OS|SLP|PFS|DFS|iDFS|DDFS|SLE|ORR)(?![a-záéíóúñA-ZÁÉÍÓÚÑ])|\b(?:tasa|Tasa)(?:\s+de\s+[a-záéíóúñA-ZÁÉÍÓÚÑ]{1,25})?\b)[^\n.]{0,45}?\b([0-9]+(?:\.[0-9]+)?)\b/g;
  while ((match = endpointRegex.exec(norm)) !== null) {
    const val = normalizeNumberStr(match[1]);
    const snippet = norm.slice(Math.max(0, match.index - 20), Math.min(norm.length, match.index + 50));
    if (isExemptClinicalNumber(val, snippet)) {
      continue;
    }
    const alreadyCaptured = results.some((r) => r.numbers.includes(val));
    if (!alreadyCaptured) {
      results.push({
        type: 'rate',
        raw: match[0],
        numbers: [val]
      });
    }
  }

  // 10. Tamaño muestral n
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
 * Construye el mapa de acrónimos, DOIs y alias conocidos de los ensayos del catálogo.
 */
export function buildTrialAliasMap(catalogTrials: CatalogTrialEntry[]): Map<string, CatalogTrialEntry[]> {
  const map = new Map<string, CatalogTrialEntry[]>();

  function addAlias(alias: string, trial: CatalogTrialEntry) {
    const key = alias.trim().toLowerCase();
    if (!key) return;
    const list = map.get(key) || [];
    if (!list.some((t) => t.id === trial.id || t.doi === trial.doi)) {
      list.push(trial);
    }
    map.set(key, list);
  }

  for (const t of catalogTrials) {
    if (t.doi) {
      addAlias(normalizeDoiString(t.doi), t);
    }
    if (t.acronym) {
      addAlias(t.acronym, t);
      // Nombre base sin paréntesis (ej. "CLEOPATRA (OS)" -> "CLEOPATRA")
      const base = t.acronym.replace(/\s*\(.*?\)$/, '').trim();
      if (base && base !== t.acronym) {
        addAlias(base, t);
      }
      // Barras (ej. "SOFT/TEXT" -> "SOFT", "TEXT")
      if (t.acronym.includes('/')) {
        for (const part of t.acronym.split('/')) {
          if (part.trim().length >= 3) {
            addAlias(part.trim(), t);
          }
        }
      }
      // Si el acrónimo incluye "+", registrar variantes léxicas y combinadas
      if (t.acronym.includes('+')) {
        addAlias(t.acronym.replace(/\+/g, 'más'), t);
        addAlias(t.acronym.replace(/\+/g, 'y'), t);
        addAlias(t.acronym.replace(/\+/g, '-'), t);
        addAlias(t.acronym.replace(/\+/g, '/'), t);
        addAlias(t.acronym.replace(/\s*\+\s*/g, ' plus '), t);
      }
    }
  }

  // Alias clínicos estándar
  const aliasLookup: Record<string, string[]> = {
    'destiny-breast03': ['db-03', 'db03', 'destiny-breast 03'],
    'destiny-breast04': ['db-04', 'db04', 'destiny-breast 04'],
    'destiny-breast06': ['db-06', 'db06', 'destiny-breast 06'],
    'destiny-breast05': ['db-05', 'db05', 'destiny-breast 05'],
    'destiny-breast09': ['db-09', 'db09', 'destiny-breast 09'],
    'tropion-breast01': ['tb-01', 'tb01', 'tropion-breast-01', 'tropion-breast 01'],
    'tropion-breast02': ['tb-02', 'tb02', 'tropion-breast-02', 'tropion-breast 02'],
    'nsabp b-31/n9831': ['nsabp b-31', 'n9831', 'b-31', 'romond'],
    'gbg 26': ['gbg-26', 'gbg26'],
    'calgb 40603': ['calgb'],
    'usor 9735': ['usor'],
    'ebctcg dosis densas': [
      'ebctcg dose-dense',
      'ebctcg dose dense',
      'dosis densas ebctcg',
      'ebctcg (dosis densas)',
      'early breast cancer trialists dosis densas',
      'early breast cancer trialists',
      'ebctcg'
    ],
    'ebctcg bifosfonatos': [
      'ebctcg bisfosfonatos',
      'ebctcg bisphosphonates',
      'ebctcg'
    ],
    'ea1131': [
      'ea-1131',
      'ea 1131',
      'ecog-acrin ea1131',
      'ecog ea1131',
      'mayer',
      'mayer 2021',
      'ensayo ea1131',
      'estudio ea1131'
    ],
    'lapatinib + capecitabina': [
      'lapatinib plus capecitabine',
      'lapatinib más capecitabina',
      'lapatinib y capecitabina',
      'lapatinib-capecitabina',
      'lapatinib/capecitabina',
      'geyer',
      'geyer 2006',
      'ensayo de geyer',
      'estudio de geyer'
    ]
  };

  for (const [canon, aliases] of Object.entries(aliasLookup)) {
    const trials = map.get(canon) || [];
    for (const t of trials) {
      for (const a of aliases) {
        addAlias(a, t);
      }
    }
  }

  return map;
}

/**
 * Identifica los ensayos clínicos del catálogo (o no reconocidos) nombrados en una oración.
 */
export function findTrialsMentionedInSentence(
  sentence: string,
  aliasMap: Map<string, CatalogTrialEntry[]>
): {
  namedTrials: CatalogTrialEntry[];
  unmatchedTrialNames: string[];
} {
  const namedTrials: CatalogTrialEntry[] = [];
  const addedIds = new Set<string>();

  // 1. Identificar DOIs en la frase
  const doiRegex = /10\.\d{4,9}\/[^\s,;)\]]+/g;
  let m: RegExpExecArray | null;
  while ((m = doiRegex.exec(sentence)) !== null) {
    const normDoi = normalizeDoiString(m[0]);
    const matches = aliasMap.get(normDoi) || [];
    for (const t of matches) {
      if (!addedIds.has(t.id)) {
        addedIds.add(t.id);
        namedTrials.push(t);
      }
    }
  }

  // 2. Identificar acrónimos y alias en la frase (ordenados por longitud descendente)
  const sortedKeys = Array.from(aliasMap.keys()).sort((a, b) => b.length - a.length);
  for (const key of sortedKeys) {
    if (key.startsWith('10.')) continue;
    if (key.length < 3) continue;
    const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
    const pattern = new RegExp(`(?<![a-zA-Z0-9_-])${escaped}(?![a-zA-Z0-9_-])`, 'i');
    if (pattern.test(sentence)) {
      const trials = aliasMap.get(key) || [];
      for (const t of trials) {
        if (!addedIds.has(t.id)) {
          addedIds.add(t.id);
          namedTrials.push(t);
        }
      }
    }
  }

  // 3. Detectar menciones explícitas de ensayos no reconocidos ("ensayo KEYNOTE-B49", "estudio XYZ")
  const unmatchedTrialNames: string[] = [];
  const trialMentionRegex = /\b(?:ensayo(?:s)?|estudio(?:s)?)\s+([A-Z0-9][A-Za-z0-9_/-]{2,25})\b/gi;
  while ((m = trialMentionRegex.exec(sentence)) !== null) {
    const candidate = m[1].trim();
    if (/^(?:fase|cl[ií]nicos?|aleatorizados?|pivotales?|interinos?|multic[eé]ntricos?|cooperativos?|internacionales?|hist[oó]ricos?)$/i.test(candidate)) continue;
    const candNorm = candidate.toLowerCase();

    // Si ya se identificó un ensayo en la frase cuyo acrónimo, título o DOI coincida con el candidato
    const isNamed = namedTrials.some((t) => {
      const acr = (t.acronym || '').toLowerCase();
      return acr.includes(candNorm) || candNorm.includes(acr);
    });
    if (isNamed) continue;

    // Si el candidato precede directamente a un DOI identificado en la frase (ej. "ensayo KATHERINE (DOI: 10.1056/...)")
    const escapedCand = candidate.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (namedTrials.length > 0 && new RegExp(`${escapedCand}\\s*\\([^)]*10\\.\\d{4,9}`, 'i').test(sentence)) {
      continue;
    }

    const hasMatch = Array.from(aliasMap.keys()).some(
      (k) => k === candNorm || candNorm.includes(k) || k.includes(candNorm)
    );
    if (!hasMatch) {
      unmatchedTrialNames.push(candidate);
    }
  }

  return { namedTrials, unmatchedTrialNames };
}

/**
 * Atribución por frase: cada cifra de eficacia se contrasta con el abstract del ensayo nombrado en esa frase
 * (acrónimo del catálogo o DOI). Si la frase no nombra ningún ensayo, se usa el ensayo vinculado a la pieza.
 * Si no hay ninguno, el check falla.
 * Aplica a rationale, a todas las question_options.explanation, a flashcards.back, a capítulos y a trials.key_results/results_summary.
 */
export function verifyTextEfficacySentenceBySentence(
  text: string,
  options: {
    linkedDois?: string[];
    catalogTrials: CatalogTrialEntry[];
    vignetteText?: string;
    parentText?: string;
    ciLevel?: number;
    fieldLabel?: string;
  }
): SentenceAttributionResult {
  const { linkedDois = [], catalogTrials = [], vignetteText, parentText, ciLevel = 95, fieldLabel = 'texto' } = options;
  const aliasMap = buildTrialAliasMap(catalogTrials);
  const sentences = splitIntoSentences(text);

  const failures: SentenceAttributionFailure[] = [];
  const errorMessages: string[] = [];
  let totalStatisticsChecked = 0;

  // Ensayos vinculados por DOI
  const normLinkedDois = linkedDois.map(normalizeDoiString);
  const linkedTrials = catalogTrials.filter((t) => normLinkedDois.includes(normalizeDoiString(t.doi)));

  // Si el texto de la pieza o parentText nombra ensayos del catálogo, también actúan como ensayos de contexto vinculados
  if (parentText || text) {
    const parentContext = parentText ? `${parentText} ${text}` : text;
    const { namedTrials: parentNamed } = findTrialsMentionedInSentence(parentContext, aliasMap);
    for (const pt of parentNamed) {
      if (!linkedTrials.some((t) => t.id === pt.id || t.doi === pt.doi)) {
        linkedTrials.push(pt);
      }
    }
  }

  for (const sentence of sentences) {
    const stats = extractClinicalStatistics(sentence, ciLevel);
    if (stats.length === 0) continue;

    // Filtrar cifras exentas
    const nonExemptStats: ExtractedStatistic[] = [];
    for (const st of stats) {
      const nonExemptNums = st.numbers.filter((num) => {
        if (isExemptClinicalNumber(num, sentence)) return false;
        if (vignetteText && isExemptClinicalNumber(num, vignetteText)) return false;
        if (st.type === 'percentage' && vignetteText && isPercentageInText(num, vignetteText)) return false;
        return true;
      });
      if (nonExemptNums.length > 0) {
        nonExemptStats.push({
          type: st.type,
          raw: st.raw,
          numbers: nonExemptNums
        });
      }
    }

    if (nonExemptStats.length === 0) continue;

    totalStatisticsChecked += nonExemptStats.reduce((acc, s) => acc + s.numbers.length, 0);

    // Identificar ensayos en la frase
    const { namedTrials, unmatchedTrialNames } = findTrialsMentionedInSentence(sentence, aliasMap);

    let targetTrials: CatalogTrialEntry[] = [];
    if (namedTrials.length > 0) {
      targetTrials = namedTrials;
    } else if (unmatchedTrialNames.length > 0) {
      const msg = `En ${fieldLabel}: El ensayo '${unmatchedTrialNames.join(', ')}' citado en la frase no existe en el catálogo de ensayos ni cuenta con abstract registrado: "${sentence.trim()}"`;
      errorMessages.push(msg);
      failures.push({
        sentence: sentence.trim(),
        attributedTrial: unmatchedTrialNames.join(', '),
        missingNumber: 'ENSAYO_NO_REGISTRADO',
        type: 'trial_not_found',
        raw: sentence.trim()
      });
      continue;
    } else if (linkedTrials.length > 0) {
      targetTrials = linkedTrials;
    } else {
      const msg = `En ${fieldLabel}: Cifras de eficacia citadas en la frase sin ensayo identificado ni vinculado en la pieza: "${sentence.trim()}"`;
      errorMessages.push(msg);
      failures.push({
        sentence: sentence.trim(),
        attributedTrial: 'NINGUNO',
        missingNumber: 'SIN_ENSAYO_ATRIBUIDO',
        type: 'no_trial',
        raw: sentence.trim()
      });
      continue;
    }

    // Verificar contra abstracts
    const targetAbstracts = targetTrials.map((t) => t.abstract_snapshot).filter(Boolean) as string[];
    if (targetAbstracts.length === 0) {
      const msg = `En ${fieldLabel}: No se encontró abstract en PubMed para el ensayo '${targetTrials.map((t) => t.acronym).join(', ')}' (${targetTrials.map((t) => t.doi).join(', ')}).`;
      errorMessages.push(msg);
      failures.push({
        sentence: sentence.trim(),
        attributedTrial: targetTrials.map((t) => t.acronym).join(', '),
        missingNumber: 'ABSTRACT_FALTANTE',
        type: 'missing_abstract',
        raw: sentence.trim()
      });
      continue;
    }

    // Comprobar cada estadística clínica no exenta
    for (const stat of nonExemptStats) {
      for (const num of stat.numbers) {
        let foundInAnyTrial = false;

        for (const trial of targetTrials) {
          if (!trial.abstract_snapshot) continue;
          const poolData = getAbstractNumbersPool(trial.abstract_snapshot);

          // 1. Coincidencia directa
          if (stat.type === 'percentage') {
            if (isPercentageInText(num, trial.abstract_snapshot)) {
              foundInAnyTrial = true;
              break;
            }
          } else if (stat.type === 'p_value') {
            if (isNumberInText(num, trial.abstract_snapshot, 'p_value')) {
              foundInAnyTrial = true;
              break;
            }
          } else {
            if (isNumberInText(num, trial.abstract_snapshot, stat.type)) {
              foundInAnyTrial = true;
              break;
            }
          }

          // 2. Derivados exactos declarados (porcentaje o tasa)
          if (stat.type === 'percentage' || stat.type === 'rate') {
            const numVal = parseFloat(num);
            if (!isNaN(numVal) && numVal > 0 && numVal < 100) {
              // Reducción relativa del riesgo: (1 - HR) * 100
              for (const hr of poolData.hrs) {
                const expectedRrr = Math.round((1 - hr) * 100);
                if (Math.abs(expectedRrr - numVal) <= 1) {
                  foundInAnyTrial = true;
                  break;
                }
              }
              if (foundInAnyTrial) break;

              // Diferencia absoluta de dos porcentajes
              if (poolData.percentages.length >= 2) {
                for (let i = 0; i < poolData.percentages.length; i++) {
                  for (let j = i + 1; j < poolData.percentages.length; j++) {
                    const diff = Math.abs(poolData.percentages[i] - poolData.percentages[j]);
                    const diff1Dec = Math.round(diff * 10) / 10;
                    const diffInt = Math.round(diff);
                    if (Math.abs(diff1Dec - numVal) < 0.05 || Math.abs(diffInt - numVal) < 0.05) {
                      foundInAnyTrial = true;
                      break;
                    }
                  }
                  if (foundInAnyTrial) break;
                }
              }
              if (foundInAnyTrial) break;
            }
          }

          // 3. Tamaño muestral n
          if (stat.type === 'sample_size' && trial.n !== null && trial.n !== undefined) {
            if (Number(num) === Number(trial.n)) {
              foundInAnyTrial = true;
              break;
            }
          }
        }

        if (!foundInAnyTrial) {
          const trialNames = targetTrials.map((t) => t.acronym).join(', ');
          const trialDois = targetTrials.map((t) => t.doi).join(', ');
          const msg = `En ${fieldLabel}: Cifra ${stat.type.toUpperCase()} '${num}' (citada en '${stat.raw}') no existe en el abstract del ensayo '${trialNames}' [${trialDois}]: "${sentence.trim()}"`;
          errorMessages.push(msg);
          failures.push({
            sentence: sentence.trim(),
            attributedTrial: trialNames,
            missingNumber: num,
            type: stat.type,
            raw: stat.raw
          });
        }
      }
    }
  }

  return {
    passed: failures.length === 0 && errorMessages.length === 0,
    failures,
    errorMessages,
    totalSentencesEvaluated: sentences.length,
    totalStatisticsChecked
  };
}

/**
 * Función legacy mantenida para compatibilidad con pruebas unitarias directas de abstract único.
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

      if (stat.type === 'percentage') {
        if (isPercentageInText(cleanNum, poolData.rawAbstract)) {
          continue;
        }
      } else if (stat.type === 'p_value') {
        if (isNumberInText(cleanNum, poolData.rawAbstract, 'p_value')) {
          continue;
        }
      } else {
        if (poolData.numbers.has(cleanNum) || isNumberInText(cleanNum, poolData.rawAbstract, stat.type)) {
          continue;
        }
      }

      if (stat.type === 'percentage' || stat.type === 'rate') {
        let rrrMatch = false;
        const numVal = parseFloat(cleanNum);
        if (!isNaN(numVal) && numVal > 0 && numVal < 100) {
          for (const hr of poolData.hrs) {
            const expectedRrr = Math.round((1 - hr) * 100);
            if (Math.abs(expectedRrr - numVal) <= 1) {
              rrrMatch = true;
              break;
            }
          }
        }
        if (rrrMatch) {
          continue;
        }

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

      if (stat.type === 'sample_size' && trialN !== undefined && Number(cleanNum) === Number(trialN)) {
        continue;
      }

      missing.push(`${stat.type.toUpperCase()}: ${num} (citado en '${stat.raw}')`);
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

  if (trimmed.includes('+')) {
    tokens.add(trimmed.replace(/\+/g, 'más'));
    tokens.add(trimmed.replace(/\+/g, 'y'));
    tokens.add(trimmed.replace(/\+/g, '-'));
    tokens.add(trimmed.replace(/\s*\+\s*/g, ' plus '));
  }

  return Array.from(tokens);
}

export function sentenceMentionsToken(sentence: string, token: string): boolean {
  if (!token || !token.trim()) return false;
  const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
  const pattern = new RegExp(`(^|[^a-zA-Z0-9_/-])${escaped}([^a-zA-Z0-9_/-]|$)`, 'i');
  return pattern.test(sentence);
}

/**
 * Función legacy mantenida para compatibilidad retroactiva.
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

  // Limpiar colisiones entre ensayos: si el acrónimo completo de un ensayo T1 es idéntico a un subtoken de T2,
  // remover ese subtoken de T2 para que las oraciones de T1 no se atribuyan erróneamente a T2 (ej. 'SOFT' vs 'SOFT/TEXT').
  const allFullAcronyms = new Set(
    Array.from(trialsMap.values())
      .map((t) => t.acronym?.trim().toLowerCase())
      .filter(Boolean) as string[]
  );

  for (const entry of trialsMap.values()) {
    entry.tokens = entry.tokens.filter((tok) => {
      const tokLower = tok.trim().toLowerCase();
      if (entry.acronym && tokLower !== entry.acronym.trim().toLowerCase() && allFullAcronyms.has(tokLower)) {
        return false;
      }
      return true;
    });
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
