import crypto from 'crypto';
import type { SupabaseClient } from '@supabase/supabase-js';
import { resolveDbScenarioSlug } from './scenarioSlug';

export interface OptionItem {
  id?: string;
  letter?: string;
  body: string;
  hint?: string | null;
  is_correct?: boolean;
  explanation?: string;
  drugs_used?: string[];
  [key: string]: unknown;
}

export const LETTER_MENTION_REGEX = /\b(?:la\s+opci[oó]n|opci[oó]n)\s+[A-E]\b|\b[A-E]\s*\)/i;

/**
 * Verifica si el texto de opciones o justificación menciona una letra explícita (ej. "la opción A", "B)").
 */
export function checkLetterMention(
  options: OptionItem[],
  rationale?: string | null
): { mentioned: boolean; detail?: string } {
  if (rationale && LETTER_MENTION_REGEX.test(rationale)) {
    return {
      mentioned: true,
      detail: `La justificación (rationale) menciona una letra de opción explícita.`
    };
  }

  for (const opt of options) {
    if (opt.body && LETTER_MENTION_REGEX.test(opt.body)) {
      return {
        mentioned: true,
        detail: `El enunciado de la opción (${opt.letter || '?'}) menciona una letra explícita.`
      };
    }
    if (opt.hint && LETTER_MENTION_REGEX.test(opt.hint)) {
      return {
        mentioned: true,
        detail: `La pista (hint) de la opción (${opt.letter || '?'}) menciona una letra explícita.`
      };
    }
    if (opt.explanation && LETTER_MENTION_REGEX.test(opt.explanation)) {
      return {
        mentioned: true,
        detail: `La explicación de la opción (${opt.letter || '?'}) menciona una letra explícita.`
      };
    }
  }

  return { mentioned: false };
}

function mulberry32(a: number): () => number {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Mezcla 5 opciones de forma determinista usando el hash del contenido como semilla.
 * Si se detecta mención a letras, NO mezcla y emite advertencia.
 */
export function shuffleOptionsDeterministically<T extends OptionItem>(
  options: T[],
  seedContent: string,
  salt: string = ''
): { shuffledOptions: T[]; shuffled: boolean; warning?: string } {
  const check = checkLetterMention(options);
  if (check.mentioned) {
    return {
      shuffledOptions: [...options],
      shuffled: false,
      warning: check.detail
    };
  }

  if (options.length <= 1) {
    return { shuffledOptions: [...options], shuffled: true };
  }

  const hash = crypto
    .createHash('sha256')
    .update(seedContent + (salt ? `|${salt}` : ''))
    .digest('hex');
  const seed = parseInt(hash.slice(0, 8), 16);
  const prng = mulberry32(seed);

  const shuffled = [...options];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(prng() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  const letters = ['A', 'B', 'C', 'D', 'E'];
  const finalOptions = shuffled.map((opt, idx) => ({
    ...opt,
    letter: letters[idx] || String.fromCharCode(65 + idx)
  }));

  return { shuffledOptions: finalOptions, shuffled: true };
}

export interface BalanceCheckResult {
  passed: boolean;
  severity: 'block' | 'warn';
  total: number;
  letterCounts: Record<string, number>;
  dominantLetter?: string;
  dominantPercentage: number;
  zeroCountLetters?: string[];
  reason?: string;
}

/**
 * Control answer_position_balance:
 * Si en un lote o escenario más del 40 % de las respuestas correctas cae en la misma letra -> falla con block.
 * Si alguna letra tiene 0 respuestas correctas en un escenario con >= 10 preguntas -> emite warn (no block).
 */
export function checkAnswerPositionBalance(
  items: Array<{
    id?: string;
    correctLetter?: string;
    options?: Array<{ letter?: string; is_correct?: boolean }>;
  }>
): BalanceCheckResult {
  const counts: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  let total = 0;

  for (const item of items) {
    let letter = item.correctLetter;
    if (!letter && item.options) {
      const correctOpt = item.options.find((o) => Boolean(o.is_correct));
      if (correctOpt?.letter) {
        letter = correctOpt.letter.trim().toUpperCase();
      }
    }
    if (letter && counts[letter] !== undefined) {
      counts[letter]++;
      total++;
    }
  }

  if (total === 0) {
    return {
      passed: true,
      severity: 'block',
      total: 0,
      letterCounts: counts,
      dominantPercentage: 0
    };
  }

  let dominantLetter = 'A';
  let maxCount = -1;

  for (const [letra, cnt] of Object.entries(counts)) {
    if (cnt > maxCount) {
      maxCount = cnt;
      dominantLetter = letra;
    }
  }

  const dominantPercentage = (maxCount / total) * 100;
  const isDominantOk = dominantPercentage <= 40.0;
  const zeroCountLetters = ['A', 'B', 'C', 'D', 'E'].filter((l) => (counts[l] || 0) === 0);

  if (!isDominantOk) {
    return {
      passed: false,
      severity: 'block',
      total,
      letterCounts: counts,
      dominantLetter,
      dominantPercentage: Math.round(dominantPercentage * 10) / 10,
      zeroCountLetters,
      reason: `Desbalance de posición en respuestas correctas: la letra '${dominantLetter}' concentra el ${dominantPercentage.toFixed(
        1
      )} % (> 40.0 % permitido).`
    };
  }

  if (total >= 10 && zeroCountLetters.length > 0) {
    return {
      passed: false,
      severity: 'warn',
      total,
      letterCounts: counts,
      dominantLetter,
      dominantPercentage: Math.round(dominantPercentage * 10) / 10,
      zeroCountLetters,
      reason: `Distribución de opciones: las siguientes letras no tienen respuestas correctas en el escenario (${total} preguntas): ${zeroCountLetters.join(
        ', '
      )}`
    };
  }

  return {
    passed: true,
    severity: 'block',
    total,
    letterCounts: counts,
    dominantLetter,
    dominantPercentage: Math.round(dominantPercentage * 10) / 10,
    zeroCountLetters
  };
}

export interface ReshuffleReport {
  scenarioSlug: string;
  totalQuestions: number;
  shuffledQuestions: number;
  skippedQuestions: number;
  distributionBefore: Record<string, number>;
  distributionAfter: Record<string, number>;
  balanceCheck: BalanceCheckResult;
}

/**
 * Reshuffle de opciones para preguntas existentes en la base de datos de un escenario.
 * Registra evento en review_events por cada pieza actualizada.
 */
export async function reshuffleScenarioQuestions(
  supabase: SupabaseClient,
  scenarioSlug: string
): Promise<ReshuffleReport> {
  const dbSlug = resolveDbScenarioSlug(scenarioSlug);
  const { data: scData, error: scErr } = await supabase
    .from('scenarios')
    .select('id, slug')
    .eq('slug', dbSlug)
    .single();

  if (scErr || !scData) {
    throw new Error(`Escenario '${scenarioSlug}' no encontrado en la base.`);
  }

  const { data: questions, error: qErr } = await supabase
    .from('questions')
    .select('id, title, stem, vignette, rationale, version, status')
    .eq('scenario_id', scData.id);

  if (qErr || !questions) {
    throw new Error(`Error cargando preguntas del escenario: ${qErr?.message}`);
  }

  const distributionBefore: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  const distributionAfter: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  let shuffledCount = 0;
  let skippedCount = 0;

  const questionOptionsMap = new Map<string, OptionItem[]>();

  for (const q of questions) {
    const { data: opts } = await supabase
      .from('question_options')
      .select('letter, body, hint, is_correct, explanation')
      .eq('question_id', q.id)
      .order('letter', { ascending: true });

    const options = (opts || []) as OptionItem[];
    questionOptionsMap.set(q.id, options);

    const prevCorrect = options.find((o) => o.is_correct);
    if (prevCorrect?.letter && distributionBefore[prevCorrect.letter] !== undefined) {
      distributionBefore[prevCorrect.letter]++;
    }
  }

  // Mezclar deterministamente hasta que el lote completo esté balanceado (máximo 10 iteraciones de salting si hiciera falta)
  let saltAttempt = 0;
  let balanced = false;
  const finalShuffledOptionsMap = new Map<string, OptionItem[]>();

  while (!balanced && saltAttempt < 10) {
    const candidateAnswers: Array<{ id: string; correctLetter: string }> = [];

    for (const q of questions) {
      const options = questionOptionsMap.get(q.id) || [];
      const seedContent = (q.title || '') + '|' + (q.stem || '') + '|' + (q.vignette || '');
      const salt = saltAttempt === 0 ? '' : `attempt_${saltAttempt}`;
      const { shuffledOptions, shuffled } = shuffleOptionsDeterministically(options, seedContent, salt);

      finalShuffledOptionsMap.set(q.id, shuffledOptions);
      const corr = shuffledOptions.find((o) => o.is_correct);
      if (corr?.letter) {
        candidateAnswers.push({ id: q.id, correctLetter: corr.letter });
      }
      if (!shuffled) {
        skippedCount++;
      }
    }

    const check = checkAnswerPositionBalance(candidateAnswers);
    if (check.passed) {
      balanced = true;
    } else {
      saltAttempt++;
    }
  }

  // Aplicar actualización a la base de datos
  for (const q of questions) {
    const shuffledOpts = finalShuffledOptionsMap.get(q.id) || [];
    if (shuffledOpts.length === 0) continue;

    await supabase.from('question_options').delete().eq('question_id', q.id);
    await supabase.from('question_options').insert(
      shuffledOpts.map((opt) => ({
        question_id: q.id,
        letter: String(opt.letter),
        body: String(opt.body),
        hint: (opt.hint as string) || null,
        is_correct: Boolean(opt.is_correct),
        explanation: String(opt.explanation)
      }))
    );

    const newCorrect = shuffledOpts.find((o) => o.is_correct);
    if (newCorrect?.letter && distributionAfter[newCorrect.letter] !== undefined) {
      distributionAfter[newCorrect.letter]++;
    }

    // Registrar evento de review
    await supabase.from('review_events').insert({
      entity_type: 'questions',
      entity_id: q.id,
      version: q.version || 1,
      from_status: q.status,
      to_status: q.status,
      note: `Mezcla determinista de opciones (answer_position_balance): respuesta correcta ahora en posición '${newCorrect?.letter || '?'}'`
    });

    shuffledCount++;
  }

  const finalCheck = checkAnswerPositionBalance(
    questions.map((q) => {
      const opts = finalShuffledOptionsMap.get(q.id) || [];
      const corr = opts.find((o) => o.is_correct);
      return { id: q.id, correctLetter: corr?.letter };
    })
  );

  return {
    scenarioSlug,
    totalQuestions: questions.length,
    shuffledQuestions: shuffledCount,
    skippedQuestions: skippedCount,
    distributionBefore,
    distributionAfter,
    balanceCheck: finalCheck
  };
}
