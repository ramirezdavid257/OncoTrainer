import path from 'node:path';
import { SupabaseClient } from '@supabase/supabase-js';
import { createPipelineSupabaseClient } from '../db/supabaseClient';
import { CrossrefClient } from './clients/crossrefClient';
import { PubMedClient } from './clients/pubmedClient';
import { LlmClient } from '../llm/client';
import { calculateStringSimilarity, normalizeText } from './utils/similarity';
import {
  verifyStatisticsInAbstract,
  isNumberInText,
  extractClinicalStatistics,
  doNumbersCooccur,
  normalizeNumberStr,
  extractRationaleForDoi,
  getAcronymTokens,
  sentenceMentionsToken,
  verifyTextEfficacySentenceBySentence,
  CatalogTrialEntry
} from './utils/numbersExtractor';
import { checkTierCoherenceFromDrugsUsed } from './utils/tierCoherence';
import { checkVignetteRationaleCoherence } from './utils/vignetteCoherence';
import { regenerateEntity } from '../generator/regenerator';
import { normalizeDoi } from '../importer/importer';
import { checkAnswerPositionBalance, reshuffleScenarioQuestions } from '../utils/shuffleOptions';
import { validateAgainstSchema } from '../validate/schemaValidator';
import { getRepoRoot } from '../prompts/promptLoader';
import { classifyMolecularSubtypes, MolecularSubtype } from '../utils/molecularSubtype';
import { resolveDbScenarioSlug } from '../utils/scenarioSlug';
import { checkTextIntegrity } from './utils/textIntegrity';

export interface VerificationCheckItem {
  check_name: string;
  passed: boolean;
  severity: 'block' | 'warn' | 'info';
  detail: Record<string, unknown>;
}

export interface VerifyQuestionResult {
  questionId: string;
  finalStatus: 'auto_verified' | 'changes_requested' | 'rejected' | 'draft_ai' | 'published';
  checks: VerificationCheckItem[];
  blockFailures: string[];
  warnings: string[];
  regenerationsCount: number;
}

export interface VerifyTrialResult {
  trialId: string;
  acronym: string;
  doi: string;
  finalStatus: 'auto_verified' | 'changes_requested' | 'published';
  checks: VerificationCheckItem[];
  blockFailures: string[];
  warnings: string[];
}

export interface VerifyReport {
  totalProcessed: number;
  autoVerified: number;
  changesRequested: number;
  regenerated: number;
  results: VerifyQuestionResult[];
  trialResults?: VerifyTrialResult[];
}

export interface VerifyOptions {
  jobId?: string;
  limit?: number;
  scenarioSlug?: string;
  entityId?: string;
  client?: SupabaseClient;
  crossrefClient?: CrossrefClient;
  pubmedClient?: PubMedClient;
  llmClient?: LlmClient;
  maxRegenAttempts?: number;
  duplicateThreshold?: number;
  all?: boolean;
}

/**
 * Extrae DOIs citados en un texto mediante expresión regular estándar.
 */
export function extractDoisInText(text: string): string[] {
  if (!text) return [];
  const doiRegex = /\b10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+/g;
  const matches = text.match(doiRegex) || [];
  // Limpiar posibles signos de puntuación pegados al final y normalizar
  const cleaned = matches.map((d) => normalizeDoi(d.replace(/[,;.)]+$/, ''))).filter(Boolean);
  return Array.from(new Set(cleaned));
}

export async function loadCatalogTrials(
  supabase: SupabaseClient,
  optionsCatalog?: CatalogTrialEntry[],
  pubmed?: PubMedClient
): Promise<CatalogTrialEntry[]> {
  let list: CatalogTrialEntry[] = [];
  if (optionsCatalog && optionsCatalog.length > 0) {
    list = [...optionsCatalog];
  } else {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const query: any = supabase
        .from('trials')
        .select('id, acronym, doi, abstract_snapshot, ci_level, n');

      if (query && typeof query.not === 'function') {
        const notRes = query.not('abstract_snapshot', 'is', null);
        if (notRes && typeof notRes.then === 'function') {
          const { data } = await notRes;
          list = (data as CatalogTrialEntry[]) || [];
        } else if (notRes && notRes.data) {
          list = (notRes.data as CatalogTrialEntry[]) || [];
        } else if (typeof query.then === 'function') {
          const { data } = await query;
          list = (data as CatalogTrialEntry[]) || [];
        }
      } else if (query && typeof query.then === 'function') {
        const { data } = await query;
        list = (data as CatalogTrialEntry[]) || [];
      }
    } catch {
      list = [];
    }
  }

  if (pubmed) {
    for (const t of list) {
      if (!t.abstract_snapshot && t.doi) {
        try {
          const art = await pubmed.getArticleByDoi(t.doi);
          if (art?.abstract) {
            t.abstract_snapshot = art.abstract;
          }
        } catch {
          // ignore
        }
      }
    }
  }

  return list;
}

/**
 * Realiza las comprobaciones de verificación sobre un ensayo clínico individual (trials):
 * 1. Comprueba existencia del DOI en Crossref.
 * 2. Valida concordancia de título oficial en Crossref (similitud >= 0.85, normalizando HTML).
 * 3. Valida registro y abstract en PubMed, actualizando PMID si aplica.
 * 4. Valida concordancia de cifras estadísticas (HR, IC nivel variable, p-value, key_results) contra abstract de PubMed.
 */
export async function verifySingleTrial(
  trial: Record<string, unknown>,
  options: {
    client: SupabaseClient;
    crossrefClient: CrossrefClient;
    pubmedClient: PubMedClient;
    catalogTrials?: CatalogTrialEntry[];
  }
): Promise<{
  checks: VerificationCheckItem[];
  blockFailures: string[];
  warnings: string[];
  abstractSnapshot?: string;
  pmid?: string;
}> {
  const crossref = options.crossrefClient;
  const pubmed = options.pubmedClient;

  const checks: VerificationCheckItem[] = [];
  const blockFailures: string[] = [];
  const warnings: string[] = [];

  const rawDoi = String(trial.doi || '');
  const doi = normalizeDoi(rawDoi);
  const trialTitle = String(trial.title || '').trim();
  const expectedPmid = trial.pmid ? String(trial.pmid).trim() : null;

  // 1. Crossref: DOI existe (block)
  const work = await crossref.getWork(doi);
  const doiExists = work.exists;
  checks.push({
    check_name: 'doi_exists',
    passed: doiExists,
    severity: 'block',
    detail: { doi, crossrefWork: work }
  });

  if (!doiExists) {
    blockFailures.push(`El DOI '${doi}' no existe en Crossref: ${work.error || 'No encontrado'}`);
  }

  // 2. Crossref: Título coincide (similitud >= 0.85) (block)
  if (doiExists && work.title) {
    const sim = calculateStringSimilarity(trialTitle, work.title);
    const matchOk = sim >= 0.85;
    checks.push({
      check_name: 'doi_title_match',
      passed: matchOk,
      severity: 'block',
      detail: { doi, trialTitle, crossrefTitle: work.title, similarity: sim }
    });
    if (!matchOk) {
      blockFailures.push(
        `El título del ensayo registrado ('${trialTitle.slice(0, 50)}...') difiere del título oficial en Crossref ('${work.title.slice(0, 50)}...') [similitud: ${sim.toFixed(2)} < 0.85].`
      );
    }
  }

  // 3. PubMed: artículo y abstract presentes (block)
  const pubmedArticle = await pubmed.getArticleByDoi(doi);
  const pubmedFound = pubmedArticle.found && Boolean(pubmedArticle.abstract);
  checks.push({
    check_name: 'pubmed_match',
    passed: pubmedFound,
    severity: 'block',
    detail: {
      doi,
      pmid: pubmedArticle.pmid,
      expectedPmid,
      hasAbstract: Boolean(pubmedArticle.abstract)
    }
  });

  if (!pubmedFound) {
    blockFailures.push(`No se encontró registro o abstract en PubMed para el DOI '${doi}'.`);
  } else if (expectedPmid && pubmedArticle.pmid && expectedPmid !== pubmedArticle.pmid) {
    warnings.push(`El PMID registrado '${expectedPmid}' difiere del PMID devuelto por PubMed '${pubmedArticle.pmid}'.`);
  }

  // 4. Check: numbers_match_abstract (block)
  if (pubmedFound && pubmedArticle.abstract) {
    const missingNumbers: string[] = [];
    const verifiedNumbers: string[] = [];
    const ciLevel = Number(trial.ci_level || 95);

    // HR
    if (trial.hr !== undefined && trial.hr !== null && trial.hr !== '') {
      const hrStr = String(trial.hr);
      if (isNumberInText(hrStr, pubmedArticle.abstract)) {
        verifiedNumbers.push(`HR: ${hrStr}`);
      } else {
        missingNumbers.push(`HR: ${hrStr}`);
      }
    }

    // CI
    if (trial.ci_low !== undefined && trial.ci_low !== null && trial.ci_low !== '') {
      const ciLowStr = String(trial.ci_low);
      if (isNumberInText(ciLowStr, pubmedArticle.abstract)) {
        verifiedNumbers.push(`CI_LOW: ${ciLowStr}`);
      } else {
        missingNumbers.push(`CI_LOW: ${ciLowStr}`);
      }
    }

    if (trial.ci_high !== undefined && trial.ci_high !== null && trial.ci_high !== '') {
      const ciHighStr = String(trial.ci_high);
      if (isNumberInText(ciHighStr, pubmedArticle.abstract)) {
        verifiedNumbers.push(`CI_HIGH: ${ciHighStr}`);
      } else {
        missingNumbers.push(`CI_HIGH: ${ciHighStr}`);
      }
    }

    // p-value
    if (trial.p_value) {
      const pValStr = String(trial.p_value);
      const numMatches = pValStr.match(/[0-9]+[.,][0-9]+/g);
      if (numMatches) {
        for (const num of numMatches) {
          if (isNumberInText(num, pubmedArticle.abstract)) {
            verifiedNumbers.push(`p_value: ${num}`);
          } else {
            missingNumbers.push(`p_value: ${num} (de '${pValStr}')`);
          }
        }
      }
    }

    // key_results y results_summary (texto libre del ensayo)
    const trialFreeTexts = [trial.key_results, trial.results_summary]
      .filter(Boolean)
      .map(String)
      .join(' ');
    if (trialFreeTexts) {
      const trialEntry: CatalogTrialEntry = {
        id: (trial.id as string) || 'current-trial',
        acronym: (trial.acronym as string) || '',
        doi,
        abstract_snapshot: pubmedArticle.abstract,
        ci_level: ciLevel,
        n: trial.n !== null && trial.n !== undefined ? Number(trial.n) : undefined
      };
      const allCatalog = options.catalogTrials || [trialEntry];
      const sentenceCheck = verifyTextEfficacySentenceBySentence(trialFreeTexts, {
        linkedDois: [doi],
        catalogTrials: allCatalog.some((c) => c.doi === doi) ? allCatalog : [trialEntry, ...allCatalog],
        ciLevel,
        fieldLabel: 'resultados clave'
      });
      if (!sentenceCheck.passed) {
        missingNumbers.push(...sentenceCheck.errorMessages);
      }

      const freeTextCheck = verifyStatisticsInAbstract(
        trialFreeTexts,
        pubmedArticle.abstract,
        ciLevel,
        trial.n !== null && trial.n !== undefined ? Number(trial.n) : undefined
      );
      for (const s of freeTextCheck.citedStatistics) {
        for (const num of s.numbers) {
          if (!freeTextCheck.missingNumbers.some((m) => m.includes(num))) {
            verifiedNumbers.push(`${s.type}: ${num}`);
          }
        }
      }
      if (!freeTextCheck.passed) {
        for (const m of freeTextCheck.missingNumbers) {
          if (!missingNumbers.includes(m)) {
            missingNumbers.push(m);
          }
        }
      }
    }

        // Co-ocurrencia de cifras principales de eficacia en la misma oración o ventana de texto
    const efficacyNumbers: string[] = [];
    if (trial.hr !== undefined && trial.hr !== null && trial.hr !== '') {
      efficacyNumbers.push(normalizeNumberStr(String(trial.hr)));
    }
    if (trial.ci_low !== undefined && trial.ci_low !== null && trial.ci_low !== '') {
      efficacyNumbers.push(normalizeNumberStr(String(trial.ci_low)));
    }
    if (trial.ci_high !== undefined && trial.ci_high !== null && trial.ci_high !== '') {
      efficacyNumbers.push(normalizeNumberStr(String(trial.ci_high)));
    }

    if (efficacyNumbers.length > 1 && !doNumbersCooccur(efficacyNumbers, pubmedArticle.abstract)) {
      missingNumbers.push(
        `Las cifras principales del ensayo (HR ${trial.hr}, IC ${trial.ci_low}-${trial.ci_high}) no coexisten en la misma oración o ventana de texto del abstract.`
      );
    } else if (efficacyNumbers.length <= 1 && (trial.hr === null || trial.hr === undefined || trial.hr === '')) {
      // Ensayos de un solo brazo (sin HR): verificar co-ocurrencia de tasa del endpoint e IC reportados en key_results
      if (trial.key_results) {
        const stats = extractClinicalStatistics(String(trial.key_results), ciLevel);
        const pctStats = stats.filter((s) => s.type === 'percentage');
        const ciStats = stats.filter((s) => s.type === 'ci');
        if (pctStats.length > 0 && ciStats.length > 0) {
          let anyCooccurs = false;
          for (const pct of pctStats) {
            for (const ci of ciStats) {
              const singleArmNums = [...pct.numbers, ...ci.numbers];
              if (doNumbersCooccur(singleArmNums, pubmedArticle.abstract)) {
                anyCooccurs = true;
                break;
              }
            }
            if (anyCooccurs) break;
          }
          if (!anyCooccurs) {
            missingNumbers.push(
              `Las cifras clave del endpoint (${pctStats[0].raw}, ${ciStats[0].raw}) no coexisten en la misma oración o ventana de texto del abstract.`
            );
          }
        }
      }
    }

    if (Array.isArray(trial.arms)) {
      for (const arm of trial.arms as Array<Record<string, unknown>>) {
        const armNumbers: string[] = [];
        if (arm.hr) armNumbers.push(normalizeNumberStr(String(arm.hr)));
        if (arm.ci_low) armNumbers.push(normalizeNumberStr(String(arm.ci_low)));
        if (arm.ci_high) armNumbers.push(normalizeNumberStr(String(arm.ci_high)));
        if (armNumbers.length > 1 && !doNumbersCooccur(armNumbers, pubmedArticle.abstract)) {
          missingNumbers.push(
            `Las cifras del brazo '${arm.label}' (HR ${arm.hr}, IC ${arm.ci_low}-${arm.ci_high}) no coexisten en la misma oración o ventana de texto del abstract.`
          );
        }
      }
    }

    const numbersPassed = missingNumbers.length === 0;
    checks.push({
      check_name: 'numbers_match_abstract',
      passed: numbersPassed,
      severity: 'block',
      detail: {
        doi,
        verifiedCount: verifiedNumbers.length,
        missingNumbers,
        ci_level: ciLevel
      }
    });

    if (!numbersPassed) {
      blockFailures.push(
        `Cifras estadísticas del ensayo no encontradas en el abstract oficial de PubMed: ${missingNumbers.join('; ')}`
      );
    }
  }

  // Control de integridad textual
  const trialTexts = [
    trial.title as string,
    trial.population as string,
    trial.design as string,
    trial.primary_endpoint as string,
    trial.key_results as string,
    trial.results_summary as string,
    trial.practice_change as string
  ];
  const integrity = checkTextIntegrity(trialTexts);
  checks.push({
    check_name: 'text_integrity',
    passed: integrity.passed,
    severity: 'block',
    detail: integrity.passed ? {} : { failures: integrity.failures }
  });
  if (!integrity.passed) {
    blockFailures.push(...integrity.failures);
  }

  return {
    checks,
    blockFailures,
    warnings,
    abstractSnapshot: pubmedArticle.abstract,
    pmid: pubmedArticle.pmid || expectedPmid || undefined
  };
}

/**
 * Realiza todas las comprobaciones de verificación sobre una pregunta individual.
 */
/**
 * Obtiene todos los IDs de la cadena de regeneración (ancestros y descendientes en ambos sentidos)
 * a partir de regenerate_of en generation_jobs y eventos de reemplazo.
 */
export async function getRegenerationChainIds(
  supabase: SupabaseClient,
  questionId: string
): Promise<Set<string>> {
  const chain = new Set<string>([questionId]);
  if (!questionId) return chain;

  let added = true;
  let iterations = 0;

  while (added && iterations < 10) {
    added = false;
    iterations++;
    const currentIds = Array.from(chain);

    try {
      // 1. Ancestros: preguntas que originaron los jobs de las preguntas en la cadena
      const { data: qRows } = await supabase
        .from('questions')
        .select('id, generation_job_id')
        .in('id', currentIds);

      const jobIds = ((qRows || []) as Array<{ id: string; generation_job_id?: string | null }>)
        .map((q) => q.generation_job_id)
        .filter((jid): jid is string => Boolean(jid));

      if (jobIds.length > 0) {
        const { data: jobRows } = await supabase
          .from('generation_jobs')
          .select('id, regenerate_of, scope')
          .in('id', jobIds);

        for (const job of ((jobRows || []) as Array<{ id: string; regenerate_of?: string | null; scope?: Record<string, unknown> | null }>)) {
          if (job.regenerate_of && !chain.has(job.regenerate_of)) {
            chain.add(job.regenerate_of);
            added = true;
          }
          const regenFrom = job.scope?.regenerated_from;
          if (typeof regenFrom === 'string' && !chain.has(regenFrom)) {
            chain.add(regenFrom);
            added = true;
          }
        }
      }

      // 2. Descendientes: jobs cuyo regenerate_of o scope.regenerated_from apunte a alguna pregunta de la cadena
      const { data: childJobs } = await supabase
        .from('generation_jobs')
        .select('id, regenerate_of')
        .in('regenerate_of', currentIds);

      const { data: allJobsWithScope } = await supabase
        .from('generation_jobs')
        .select('id, scope')
        .not('scope', 'is', null)
        .order('created_at', { ascending: false })
        .limit(100);

      const descendantJobIds = new Set<string>();
      for (const j of childJobs || []) {
        descendantJobIds.add(j.id);
      }
      for (const j of allJobsWithScope || []) {
        const rf = (j.scope as Record<string, unknown> | null)?.regenerated_from;
        if (typeof rf === 'string' && currentIds.includes(rf)) {
          descendantJobIds.add(j.id);
        }
      }

      if (descendantJobIds.size > 0) {
        const { data: childQuestions } = await supabase
          .from('questions')
          .select('id')
          .in('generation_job_id', Array.from(descendantJobIds));

        for (const cq of ((childQuestions || []) as Array<{ id: string }>)) {
          if (!chain.has(cq.id)) {
            chain.add(cq.id);
            added = true;
          }
        }
      }
    } catch {
      break;
    }
  }

  return chain;
}
export async function verifySingleQuestion(
  question: Record<string, unknown>,
  options: {
    client: SupabaseClient;
    crossrefClient: CrossrefClient;
    pubmedClient: PubMedClient;
    duplicateThreshold?: number;
    isNewPiece?: boolean;
    catalogTrials?: CatalogTrialEntry[];
    excludeQuestionIds?: string[];
  }
): Promise<{ checks: VerificationCheckItem[]; blockFailures: string[]; warnings: string[] }> {
  const supabase = options.client;
  const crossref = options.crossrefClient;
  const pubmed = options.pubmedClient;
  const duplicateThreshold = options.duplicateThreshold ?? 0.85;

  const checks: VerificationCheckItem[] = [];
  const blockFailures: string[] = [];
  const warnings: string[] = [];

  const questionId = question.id as string;
  const stem = String(question.stem || '');
  const vignette = question.vignette ? String(question.vignette) : '';
  const rationale = String(question.rationale || '');
  const guidelineRef = String(question.guideline_ref || '');
  const tier = Number(question.tier || 1);
  const scenarioId = question.scenario_id as string;
  const rawOpts = (question.question_options as Array<Record<string, unknown>>) || [];
  const questionOpts = [...rawOpts].sort((a, b) => String(a.letter || '').localeCompare(String(b.letter || '')));

  // Determinar si es pieza nueva (generada con plantilla v2+) o heredada (v1/import previo)
  let isNewPiece = options.isNewPiece ?? false;
  if (!isNewPiece && question.generation_job_id) {
    try {
      const { data: job } = await supabase
        .from('generation_jobs')
        .select('prompt_version, prompt_key')
        .eq('id', question.generation_job_id as string)
        .maybeSingle();

      if (job?.prompt_version) {
        const vMatch = job.prompt_version.match(/^v(\d+)/i);
        if (vMatch && parseInt(vMatch[1], 10) >= 2) {
          isNewPiece = true;
        }
      }
    } catch {
      // Ignorar error de consulta y usar valor por defecto
    }
  }

  // 1. Check: schema_valid (block)
  const hasStem = Boolean(stem.trim());
  const hasRationale = Boolean(rationale.trim());
  const schemaValid = hasStem && hasRationale && tier >= 1 && tier <= 3;
  checks.push({
    check_name: 'schema_valid',
    passed: schemaValid,
    severity: 'block',
    detail: { hasStem, hasRationale, tier }
  });
  if (!schemaValid) blockFailures.push('Campos requeridos de la pregunta incompletos.');

  // 1b. Check: no_retired_tier_two (block en contenido nuevo)
  if (isNewPiece) {
    const isTierTwo = tier === 2;
    checks.push({
      check_name: 'no_retired_tier_two',
      passed: !isTierTwo,
      severity: 'block',
      detail: { tier, isNewPiece }
    });
    if (isTierTwo) {
      blockFailures.push(
        'El nivel de recursos Tier 2 ha sido retirado (modelo de dos entornos, decisión 2026-11-06). Todo contenido nuevo debe usar Tier 1 (Recursos óptimos) o Tier 3 (Recursos limitados).'
      );
    }
  }

  // 2. Check: one_correct_four_distractors (block)
  const totalOptions = questionOpts.length;
  const correctOptions = questionOpts.filter((o) => o.is_correct);
  const allHaveExplanation = questionOpts.every((o) => o.explanation && String(o.explanation).trim().length > 0);
  const correctLetters = ['A', 'B', 'C', 'D', 'E'];
  const hasValidLetters = questionOpts.every((o, idx) => o.letter === correctLetters[idx]);

  const structureOk = totalOptions === 5 && correctOptions.length === 1 && allHaveExplanation && hasValidLetters;
  checks.push({
    check_name: 'one_correct_four_distractors',
    passed: structureOk,
    severity: 'block',
    detail: {
      totalOptions,
      correctCount: correctOptions.length,
      allHaveExplanation,
      hasValidLetters
    }
  });
  if (!structureOk) {
    blockFailures.push(
      `Estructura de opciones no cumple: se requieren exactamente 5 opciones (A-E), exactamente 1 correcta y todas con explicación (tiene ${totalOptions} opciones y ${correctOptions.length} correctas).`
    );
  }

  // 2b. Check: explanation_polarity (block)
  // La opción correcta no puede tener una explicación que empiece por "Incorrecta"
  // y un distractor no puede empezar por "Correcta". Exactamente una opción correcta.
  const polarityErrors: string[] = [];
  if (correctOptions.length !== 1) {
    polarityErrors.push(`Se requiere exactamente 1 opción correcta (tiene ${correctOptions.length})`);
  }
  for (const o of questionOpts) {
    const rawExp = String(o.explanation || '').trim();
    const exp = rawExp.replace(/^["'«»“”(]+\s*/, '');
    if (o.is_correct && /^incorrect[ao]/i.test(exp)) {
      polarityErrors.push(`La opción correcta (${o.letter}) tiene una explicación que empieza por 'Incorrecta'`);
    }
    if (!o.is_correct && /^correct[ao]/i.test(exp)) {
      polarityErrors.push(`El distractor (${o.letter}) tiene una explicación que empieza por 'Correcta'`);
    }
  }

  const polarityOk = polarityErrors.length === 0;
  checks.push({
    check_name: 'explanation_polarity',
    passed: polarityOk,
    severity: 'block',
    detail: { polarityErrors, totalErrors: polarityErrors.length }
  });
  if (!polarityOk) {
    blockFailures.push(
      `Polaridad de explicación inválida: ${polarityErrors.join('; ')}.`
    );
  }

  // 3. Check: scenario_and_tier_in_stem (block)
  // Acepta únicamente los dos nombres oficiales aprobados:
  // - "Recursos óptimos" para Tier 1
  // - "Recursos limitados" para Tier 3
  const fullEnunciado = `${vignette} ${stem}`.toLowerCase();
  const mentionsTier1 =
    fullEnunciado.includes('recursos optimos') ||
    fullEnunciado.includes('recursos óptimos');
  const mentionsTier3 =
    fullEnunciado.includes('recursos limitados') &&
    !fullEnunciado.includes('pago parcial');

  let tierMismatch = false;
  let detectedTierText = '';
  let validTierMention = false;

  if (tier === 1) {
    if (mentionsTier1 && !mentionsTier3) {
      validTierMention = true;
    } else if (mentionsTier3) {
      tierMismatch = true;
      detectedTierText = 'Recursos limitados (Tier 3)';
    }
  } else if (tier === 3) {
    if (mentionsTier3 && !mentionsTier1) {
      validTierMention = true;
    } else if (mentionsTier1) {
      tierMismatch = true;
      detectedTierText = 'Recursos óptimos (Tier 1)';
    }
  } else {
    tierMismatch = true;
    detectedTierText = `Tier ${tier} (retirado)`;
  }

  // Verificar si menciona patología o escenario
  const mentionsScenario =
    fullEnunciado.includes('mama') ||
    fullEnunciado.includes('her2') ||
    fullEnunciado.includes('carcinoma') ||
    fullEnunciado.includes('paciente') ||
    fullEnunciado.includes('cancer') ||
    fullEnunciado.includes('cáncer');

  const scenarioAndTierOk = validTierMention && mentionsScenario && !tierMismatch;
  checks.push({
    check_name: 'scenario_and_tier_in_stem',
    passed: scenarioAndTierOk,
    severity: 'block',
    detail: { validTierMention, mentionsScenario, tier, mentionsTier1, mentionsTier3, tierMismatch }
  });
  if (!scenarioAndTierOk) {
    if (tierMismatch) {
      blockFailures.push(
        `Discrepancia en contexto de recursos: el enunciado/viñeta declara contexto ${detectedTierText} pero el campo tier de la pieza es Tier ${tier}.`
      );
    } else {
      blockFailures.push(
        'El enunciado o viñeta debe declarar explícitamente el escenario patológico y el contexto de recursos utilizando exclusivamente los nombres oficiales: "Recursos óptimos" o "Recursos limitados".'
      );
    }
  }

  // 3a. Check: no_legacy_tier_mentions (block)
  // Rechaza explícitamente menciones obsoletas de "Tier", "Tier 1/2/3", "Nivel 1/2/3", "pago parcial" y "acceso completo" en textos visibles
  const allQuestionVisibleText = [
    String(question.title || ''),
    vignette,
    stem,
    rationale,
    ...questionOpts.map((o) => String(o.body || '')),
    ...questionOpts.map((o) => String(o.explanation || ''))
  ].join('\n');

  const legacyTierRegex = /\b(tiers?|nivel\s*[123]|pago\s*parcial|acceso\s*completo)\b/gi;
  const legacyTierMatches = Array.from(new Set(allQuestionVisibleText.match(legacyTierRegex) || []));
  const noLegacyTierPassed = legacyTierMatches.length === 0;

  checks.push({
    check_name: 'no_legacy_tier_mentions',
    passed: noLegacyTierPassed,
    severity: 'block',
    detail: { matches: legacyTierMatches }
  });

  if (!noLegacyTierPassed) {
    blockFailures.push(
      `Se detectó mención obsoleta o prohibida de nomenclatura (${legacyTierMatches.join(', ')}). Debe utilizarse exclusivamente la nueva nomenclatura: 'Recursos óptimos' o 'Recursos limitados'.`
    );
  }

  // 3b. Check: vignette_rationale_coherence (block)
  const vignetteCoh = checkVignetteRationaleCoherence({
    vignette,
    vignette_data: (question.vignette_data as Record<string, unknown>) || null,
    rationale,
    options: questionOpts.map(o => ({
      letter: String(o.letter || ''),
      body: String(o.body || ''),
      is_correct: Boolean(o.is_correct),
      explanation: String(o.explanation || '')
    }))
  });

  checks.push({
    check_name: 'vignette_rationale_coherence',
    passed: vignetteCoh.passed,
    severity: 'block',
    detail: vignetteCoh.details
  });

  if (!vignetteCoh.passed) {
    for (const f of vignetteCoh.failures) {
      blockFailures.push(f);
    }
  }

  // 4. Check: tier_drugs_available (evalúa drugs_used si está presente; warn si falta)
  const correctOption = correctOptions[0];
  if (correctOption) {
    const hasDrugsUsed = Array.isArray(correctOption.drugs_used);

    if (hasDrugsUsed) {
      const coherence = checkTierCoherenceFromDrugsUsed(
        correctOption.drugs_used as string[],
        tier
      );
      checks.push({
        check_name: 'tier_drugs_available',
        passed: coherence.coherent,
        severity: 'block',
        detail: coherence as unknown as Record<string, unknown>
      });
      if (!coherence.coherent) {
        blockFailures.push(coherence.reason || `Conducta de la opción correcta incompatible con Tier ${tier}`);
      }
    } else if (options.isNewPiece) {
      // Pieza nueva durante generación en memoria: drugs_used es OBLIGATORIO -> block
      checks.push({
        check_name: 'tier_drugs_available',
        passed: false,
        severity: 'block',
        detail: {
          error: "La opción correcta no especifica el campo 'drugs_used' obligatorio en plantillas v2 o superior.",
          tier
        }
      });
      blockFailures.push("La opción correcta no contiene el campo 'drugs_used' obligatorio en plantillas v2 o superior.");
    } else {
      // Pieza persistida en BD o sin drugs_used en objeto -> warn, no block
      checks.push({
        check_name: 'tier_drugs_available',
        passed: true,
        severity: 'warn',
        detail: {
          warning: "La opción correcta no especifica el campo 'drugs_used' (pieza heredada sin drugs_used).",
          tier
        }
      });
      warnings.push("La opción correcta no contiene el campo 'drugs_used' (advertencia no bloqueante para pieza heredada).");
    }
  }

  // 4b. Check: molecular_subtypes_match (block)
  // El generador declara molecular_subtypes y el verificador comprueba con molecularSubtype.ts que coincida con la viñeta (block)
  const declaredSubtypes = Array.isArray(question.molecular_subtypes)
    ? (question.molecular_subtypes as string[])
    : [];

  const classification = classifyMolecularSubtypes({
    vignette_data: question.vignette_data,
    vignette,
    title: (question.title as string) || null,
    stem,
    options: questionOpts
  });

  if (declaredSubtypes.length > 0 || (isNewPiece && classification.canClassify)) {
    let subtypesMatch = false;
    if (classification.canClassify && classification.subtypes.length > 0 && declaredSubtypes.length > 0) {
      // Coincide si los subtipos calculados según la viñeta pertenecen a los declarados,
      // o si hay intersección (ej. caso específico Luminal B dentro de un escenario Luminal A/B)
      subtypesMatch =
        classification.subtypes.every((st) => declaredSubtypes.includes(st)) ||
        declaredSubtypes.some((st) => classification.subtypes.includes(st as MolecularSubtype));
    } else if (!classification.canClassify || classification.subtypes.length === 0) {
      // Si la viñeta no contiene marcadores de biopsia explícitos (ej. toxicidad, seguimiento), se acepta lo declarado
      subtypesMatch = declaredSubtypes.length > 0;
    }

    checks.push({
      check_name: 'molecular_subtypes_match',
      passed: subtypesMatch,
      severity: 'block',
      detail: {
        declared: declaredSubtypes,
        classified: classification.subtypes,
        profile: classification.extractedProfile,
        warnings: classification.warnings
      }
    });

    if (!subtypesMatch) {
      blockFailures.push(
        declaredSubtypes.length === 0
          ? 'Falta declarar el campo obligatorio molecular_subtypes en la pregunta.'
          : `Discrepancia en subtipo molecular: declarados [${declaredSubtypes.join(', ')}], calculados según viñeta [${classification.subtypes.join(', ')}].`
      );
    }
  }

  // 5. Extraer DOIs citados
  const citedDois = extractDoisInText(`${rationale} ${guidelineRef} ${stem} ` + questionOpts.map((o) => o.explanation).join(' '));

  // Buscar también si está enlazado a trials en Supabase (por questionId o por IDs previos en excludeQuestionIds)
  const lookupQuestionIds = [questionId, ...(options.excludeQuestionIds || [])];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const qtQuery: any = supabase
    .from('question_trials')
    .select('trial_id, trials(doi, title)');

  const { data: linkedTrials } = typeof qtQuery?.in === 'function'
    ? await qtQuery.in('question_id', lookupQuestionIds)
    : typeof qtQuery?.eq === 'function'
      ? await qtQuery.eq('question_id', questionId)
      : { data: [] };

  for (const lt of linkedTrials || []) {
    const rawD = (lt.trials as { doi?: string; title?: string })?.doi;
    if (rawD) {
      const d = normalizeDoi(rawD);
      if (d && !citedDois.includes(d)) citedDois.push(d);
    }
  }

  // Si la pregunta en memoria incluye trial_ids (antes de insertar en question_trials)
  const memoryTrialIds: string[] = Array.isArray(question.trial_ids)
    ? (question.trial_ids as string[])
    : Array.isArray((question as Record<string, unknown>).question_trials)
      ? ((question as Record<string, unknown>).question_trials as Array<{ trial_id?: string; id?: string }>).map((t) => t.trial_id || t.id || '').filter(Boolean)
      : [];

  if (memoryTrialIds.length > 0) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const memQuery: any = supabase
      .from('trials')
      .select('id, doi, title');
    const { data: memTrials } = typeof memQuery?.in === 'function'
      ? await memQuery.in('id', memoryTrialIds)
      : typeof memQuery?.eq === 'function'
        ? await memQuery.eq('id', memoryTrialIds[0])
        : { data: [] };
    for (const mt of memTrials || []) {
      if (mt.doi) {
        const d = normalizeDoi(mt.doi);
        if (d && !citedDois.includes(d)) citedDois.push(d);
      }
    }
  }

  if (citedDois.length === 0) {
    checks.push({
      check_name: 'doi_exists',
      passed: false,
      severity: 'block',
      detail: { reason: 'No se detectó ningún DOI citado en la justificación o referencia' }
    });
    blockFailures.push('Debe citar al menos un ensayo clínico clave por su DOI.');
  } else {
    // Para cada DOI citado, verificar en Crossref y PubMed
    for (const doi of citedDois) {
      // 5a. Check: doi_exists (block)
      const work = await crossref.getWork(doi);
      const doiExists = work.exists;
      checks.push({
        check_name: 'doi_exists',
        passed: doiExists,
        severity: 'block',
        detail: { doi, crossrefWork: work }
      });
      if (!doiExists) {
        blockFailures.push(`El DOI citado '${doi}' no existe en Crossref: ${work.error || 'No encontrado'}`);
      }

      // 5b. Check: doi_title_match (block)
      if (doiExists && work.title) {
        // Verificar contra el título citado en rationale o en tabla trials si existe
        let titleToCompare = '';
        const matchingLinked = linkedTrials?.find(
          (lt: { trials?: unknown }) => normalizeDoi(((lt.trials as { doi?: string })?.doi) || '') === doi
        );
        if (matchingLinked) {
          titleToCompare = (matchingLinked.trials as { title?: string })?.title || '';
        }

        if (titleToCompare) {
          const sim = calculateStringSimilarity(titleToCompare, work.title);
          const matchOk = sim >= 0.85;
          checks.push({
            check_name: 'doi_title_match',
            passed: matchOk,
            severity: 'block',
            detail: { doi, citedTitle: titleToCompare, crossrefTitle: work.title, similarity: sim }
          });
          if (!matchOk) {
            blockFailures.push(
              `El título del ensayo citado ('${titleToCompare.slice(0, 50)}...') difiere del título oficial en Crossref ('${work.title.slice(0, 50)}...') [similitud: ${sim.toFixed(2)} < 0.85].`
            );
          }
        } else {
          // Si no había título explícito guardado, Crossref confirmó el título oficial
          checks.push({
            check_name: 'doi_title_match',
            passed: true,
            severity: 'block',
            detail: { doi, crossrefTitle: work.title, note: 'Título confirmado por Crossref' }
          });
        }
      }

      // 5c. Check: PubMed y Cifras numéricas (block)
      const pubmedArticle = await pubmed.getArticleByDoi(doi);
      const pubmedFound = pubmedArticle.found && Boolean(pubmedArticle.abstract);
      checks.push({
        check_name: 'pubmed_exists',
        passed: pubmedFound,
        severity: 'block',
        detail: { doi, pmid: pubmedArticle.pmid, hasAbstract: Boolean(pubmedArticle.abstract) }
      });

      if (!pubmedFound) {
        blockFailures.push(`No se encontró registro o abstract en PubMed para el DOI '${doi}'.`);
      } else if (pubmedArticle.abstract) {
        // Actualizar abstract_snapshot en trials si el ensayo ya existe en la base de datos
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const trialQ: any = supabase
          .from('trials')
          .select('id, abstract_snapshot, pmid, ci_level, n')
          .eq('doi', doi);
        const { data: dbTrial } = (typeof trialQ?.maybeSingle === 'function' ? await trialQ.maybeSingle() : await trialQ) || { data: null };

        if (dbTrial) {
          await supabase
            .from('trials')
            .update({
              abstract_snapshot: pubmedArticle.abstract,
              pmid: pubmedArticle.pmid || dbTrial.pmid,
              doi_verified: true
            })
            .eq('id', dbTrial.id);
        }
      }

      // 5d. Check: trial_registered (warn)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const regQ: any = supabase
        .from('trials')
        .select('id')
        .eq('doi', doi);
      const { data: registeredTrial } = (typeof regQ?.maybeSingle === 'function' ? await regQ.maybeSingle() : await regQ) || { data: null };

      const isRegistered = Boolean(registeredTrial);
      checks.push({
        check_name: 'trial_registered',
        passed: isRegistered,
        severity: 'warn',
        detail: { doi, registered: isRegistered }
      });
      if (!isRegistered) {
        warnings.push(`El DOI '${doi}' aún no está registrado en la tabla 'trials'.`);
      }
    }

    // 5c. Check: numbers_match_abstract (block)
    // Atribución por frase: cada cifra de eficacia se contrasta con el abstract del ensayo nombrado en esa frase
    // (acrónimo del catálogo o DOI). Si la frase no nombra ningún ensayo, se usa el ensayo vinculado a la pieza.
    // Si no hay ninguno, el check falla. Aplica a rationale y a todas las question_options.explanation.
    const catalogTrials = await loadCatalogTrials(supabase, options.catalogTrials, pubmed);

    for (const doi of citedDois) {
      if (!catalogTrials.some((ct) => normalizeDoi(ct.doi) === normalizeDoi(doi))) {
        const art = await pubmed.getArticleByDoi(doi);
        if (art?.abstract) {
          catalogTrials.push({
            id: `doi-${doi}`,
            acronym: art.title || doi,
            doi,
            abstract_snapshot: art.abstract
          });
        }
      }
    }

    const questionNumbersFailures: string[] = [];

    // 1. Justificación (Rationale)
    if (rationale) {
      const ratRes = verifyTextEfficacySentenceBySentence(rationale, {
        linkedDois: citedDois,
        catalogTrials,
        vignetteText: question.vignette as string,
        ciLevel: 95,
        fieldLabel: 'justificación'
      });
      if (!ratRes.passed) {
        questionNumbersFailures.push(...ratRes.errorMessages);
      }
    }

    // 2. Explicaciones de todas las opciones
    for (const opt of questionOpts || []) {
      if (opt.explanation) {
        const optRes = verifyTextEfficacySentenceBySentence(String(opt.explanation), {
          linkedDois: citedDois,
          catalogTrials,
          vignetteText: question.vignette as string,
          ciLevel: 95,
          fieldLabel: `opción ${opt.letter}`
        });
        if (!optRes.passed) {
          questionNumbersFailures.push(...optRes.errorMessages);
        }
      }
    }

    const numbersPassed = questionNumbersFailures.length === 0;
    checks.push({
      check_name: 'numbers_match_abstract',
      passed: numbersPassed,
      severity: 'block',
      detail: {
        citedDois,
        failuresCount: questionNumbersFailures.length,
        missingNumbers: questionNumbersFailures
      }
    });

    if (!numbersPassed) {
      blockFailures.push(
        `Cifras clínicas no encontradas en el abstract oficial de PubMed: ${questionNumbersFailures.join('; ')}`
      );
    }

    // 5e. Check: rationale_contains_doi (warn)
    const doiPattern = /10\.\d{4,9}\//;
    const rationaleHasDoi = doiPattern.test(rationale);
    const explanationsWithDoi = questionOpts.filter(
      (o) => typeof o.explanation === 'string' && doiPattern.test(o.explanation)
    );
    const hasDoiInText = rationaleHasDoi || explanationsWithDoi.length > 0;

    checks.push({
      check_name: 'rationale_contains_doi',
      passed: !hasDoiInText,
      severity: 'warn',
      detail: {
        rationaleHasDoi,
        explanationsWithDoi: explanationsWithDoi.map((o) => o.letter)
      }
    });

    if (hasDoiInText) {
      warnings.push(
        'La justificación o explicación contiene un DOI en el texto clínico. Los DOIs deben registrarse únicamente en trial_dois.'
      );
    }
  }

  // 6. Check: drugs_in_catalog (warn)
  const { count: publishedDrugsCount } = await supabase
    .from('drugs')
    .select('id', { count: 'exact', head: true })
    .eq('status', 'published');

  checks.push({
    check_name: 'drugs_in_catalog',
    passed: true,
    severity: 'warn',
    detail: { publishedDrugsCount: publishedDrugsCount ?? 0 }
  });

  // 7. Check: near_duplicate (block)
  // Excluye la cadena de regeneración completa (en ambos sentidos) y las piezas en rejected o reemplazadas.
  const chainIds = await getRegenerationChainIds(supabase, questionId);
  const excludeIds = new Set<string>([...(options.excludeQuestionIds || [])]);

  interface SiblingOption {
    letter?: string;
    body?: string;
    is_correct?: boolean;
    drugs_used?: string[];
  }
  interface SiblingQuestion {
    id: string;
    tier?: number;
    stem?: string;
    vignette?: string | null;
    status?: string;
    review_note?: string;
    question_options?: SiblingOption[];
  }

  let siblingQuestions: SiblingQuestion[] = [];
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let qQuery: any = supabase
      .from('questions')
      .select('id, tier, stem, vignette, status, review_note, question_options(letter, is_correct, drugs_used, body)')
      .eq('scenario_id', scenarioId);
    if (qQuery && typeof qQuery.neq === 'function') {
      qQuery = qQuery.neq('id', questionId);
    }
    const { data } = (await qQuery) || { data: null };
    siblingQuestions = (data as SiblingQuestion[]) || [];
  } catch {
    siblingQuestions = [];
  }

  let maxSim = 0;
  let duplicateOfId: string | null = null;
  let duplicateReason = '';
  let hasSameConduct = false;
  let sameConductSiblingId: string | null = null;
  const currentFullText = (vignette ? vignette + ' ' : '') + stem;
  const currentNormText = normalizeText(currentFullText);

  // Fármacos de la opción correcta actual
  const currentCorrectDrugs = ((correctOption?.drugs_used as string[]) || [])
    .map(d => d.trim().toLowerCase())
    .sort();

  for (const sibling of siblingQuestions || []) {
    // Excluir si pertenece a la cadena de regeneración o a IDs explícitamente excluidos (ej. versión previa que será reemplazada)
    if (chainIds.has(sibling.id) || excludeIds.has(sibling.id)) continue;
    // Excluir piezas en rejected o superseded
    if (sibling.status === 'rejected' || sibling.status === 'superseded') continue;

    // Control informativo/aviso: dos casos del mismo escenario y Tier con la misma conducta correcta (severidad warn)
    const siblingTier = Number(sibling.tier ?? tier);
    if (siblingTier === tier && currentCorrectDrugs.length > 0 && !hasSameConduct) {
      const siblingOpts = sibling.question_options || [];
      const siblingCorrect = siblingOpts.find(o => o.is_correct === true);
      const siblingCorrectDrugs = ((siblingCorrect?.drugs_used as string[]) || [])
        .map(d => d.trim().toLowerCase())
        .sort();

      if (
        siblingCorrectDrugs.length > 0 &&
        siblingCorrectDrugs.length === currentCorrectDrugs.length &&
        siblingCorrectDrugs.every((d, i) => d === currentCorrectDrugs[i])
      ) {
        hasSameConduct = true;
        sameConductSiblingId = sibling.id;
      }
    }

    const siblingFullText = (sibling.vignette ? sibling.vignette + ' ' : '') + (sibling.stem || '');
    const siblingNormText = normalizeText(siblingFullText);
    const sim = calculateStringSimilarity(currentNormText, siblingNormText);
    if (sim > maxSim) {
      maxSim = sim;
      duplicateOfId = sibling.id;
      duplicateReason = `similitud de caso clínico de ${(sim * 100).toFixed(1)}% (umbral: ${duplicateThreshold * 100}%)`;
    }
  }

  // near_duplicate bloquea solo copias casi literales (similitud de texto >= 0.85 en viñeta + enunciado)
  const isDuplicate = maxSim >= duplicateThreshold;
  checks.push({
    check_name: 'near_duplicate',
    passed: !isDuplicate,
    severity: 'block',
    detail: { maxSimilarity: maxSim, threshold: duplicateThreshold, duplicateOfId, duplicateReason }
  });

  if (isDuplicate) {
    blockFailures.push(
      `Posible duplicado detectado: ${duplicateReason || `similitud de ${(maxSim * 100).toFixed(1)}%`} con pregunta '${duplicateOfId}'.`
    );
  }

  // Que dos casos del mismo escenario y entorno tengan la misma conducta correcta pasa a severidad warn
  checks.push({
    check_name: 'same_conduct_sibling',
    passed: !hasSameConduct,
    severity: 'warn',
    detail: {
      hasSameConduct,
      siblingId: sameConductSiblingId,
      drugs: currentCorrectDrugs,
      tier
    }
  });

  if (hasSameConduct) {
    warnings.push(
      `Misma conducta farmacológica correcta (${currentCorrectDrugs.join(', ')}) detectada en pregunta '${sameConductSiblingId}' del mismo escenario y entorno.`
    );
  }

  // 8. Check: answer_position_balance (block)
  let balancePassed = true;
  let balanceDetail: Record<string, unknown> = {};

  if (scenarioId) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const siblingQuestionsQuery: any = supabase
      .from('questions')
      .select('id, question_options(letter, is_correct)')
      .eq('scenario_id', scenarioId);
    const { data: siblingQuestionsData } = (await siblingQuestionsQuery) || { data: null };

    const allPositions: Array<{ id: string; correctLetter?: string }> = [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    for (const sq of (siblingQuestionsData || []) as any[]) {
      if (sq.id === questionId) continue;
      const opts = sq.question_options || [];
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const corr = opts.find((o: any) => o.is_correct);
      if (corr?.letter) {
        allPositions.push({ id: sq.id, correctLetter: corr.letter });
      }
    }

    const currentCorrect = correctOptions[0];
    if (currentCorrect?.letter) {
      allPositions.push({ id: questionId, correctLetter: String(currentCorrect.letter) });
    }

    if (allPositions.length >= 5) {
      const balance = checkAnswerPositionBalance(allPositions);
      balancePassed = balance.passed;
      balanceDetail = {
        total: balance.total,
        letterCounts: balance.letterCounts,
        dominantLetter: balance.dominantLetter,
        dominantPercentage: balance.dominantPercentage,
        zeroCountLetters: balance.zeroCountLetters,
        reason: balance.reason
      };
      if (!balancePassed) {
        if (balance.severity === 'warn') {
          warnings.push(
            balance.reason ||
              `Distribución de opciones: una o más letras no tienen respuestas correctas en el escenario.`
          );
        } else {
          blockFailures.push(
            balance.reason ||
              `Desbalance de posición: la letra '${balance.dominantLetter}' supera el 40 % de respuestas correctas en el lote/escenario.`
          );
        }
      }
      checks.push({
        check_name: 'answer_position_balance',
        passed: balancePassed,
        severity: balance.severity || 'block',
        detail: balanceDetail
      });
    } else {
      balanceDetail = { total: allPositions.length, note: 'Lote menor a 5 preguntas; balance de posición no evaluable aún.' };
      checks.push({
        check_name: 'answer_position_balance',
        passed: true,
        severity: 'block',
        detail: balanceDetail
      });
    }
  }

  // Control de integridad textual
  const questionTexts = [
    question.title as string,
    question.vignette as string,
    question.stem as string,
    question.rationale as string,
    ...(questionOpts || []).map((o) => (o.body as string) || ''),
    ...(questionOpts || []).map((o) => (o.explanation as string) || '')
  ];
  const qIntegrity = checkTextIntegrity(questionTexts);
  checks.push({
    check_name: 'text_integrity',
    passed: qIntegrity.passed,
    severity: 'block',
    detail: qIntegrity.passed ? {} : { failures: qIntegrity.failures }
  });
  if (!qIntegrity.passed) {
    blockFailures.push(...qIntegrity.failures);
  }

  return { checks, blockFailures, warnings };
}

export async function verifySingleFlashcard(
  fc: Record<string, unknown>,
  options: {
    client: SupabaseClient;
    catalogTrials?: Array<{
      id: string;
      acronym: string;
      doi: string;
      abstract_snapshot?: string | null;
      n?: number | null;
      ci_level?: number | null;
    }>;
  }
): Promise<{ checks: VerificationCheckItem[]; blockFailures: string[]; warnings: string[] }> {
  const supabase = options.client;
  let catalogTrials = options.catalogTrials;
  if (!catalogTrials) {
    const { data: dbTrials } = await supabase
      .from('trials')
      .select('id, acronym, doi, abstract_snapshot, n, ci_level')
      .not('abstract_snapshot', 'is', null);
    catalogTrials = dbTrials || [];
  }

  let trialDoi = 'general';
  if (fc.trial_id) {
    const found = catalogTrials.find((t) => t.id === fc.trial_id);
    if (found) {
      trialDoi = found.doi;
    } else {
      const { data: tr } = await supabase.from('trials').select('doi').eq('id', fc.trial_id as string).maybeSingle();
      if (tr?.doi) trialDoi = tr.doi;
    }
  }

  const schemaRes = validateAgainstSchema(
    path.resolve(getRepoRoot(), 'pipeline/schemas/flashcard.schema.json'),
    {
      deck: fc.deck,
      front: fc.front,
      back: fc.back,
      detail: fc.detail || '',
      entity_type: fc.trial_id ? 'trial' : 'general',
      entity_identifier: trialDoi
    }
  );

  const fcText = `${fc.front} ${fc.back}`;
  const associatedTrials: Array<{
    id: string;
    acronym: string;
    doi: string;
    abstract_snapshot?: string | null;
    n?: number | null;
    ci_level?: number | null;
  }> = [];

  if (fc.trial_id) {
    const linked = catalogTrials.find((t) => t.id === fc.trial_id);
    if (linked) associatedTrials.push(linked);
  }

  for (const t of catalogTrials) {
    if (associatedTrials.some((at) => at.id === t.id)) continue;
    const tokens = getAcronymTokens(t.acronym);
    if (tokens.some((tok) => sentenceMentionsToken(fcText, tok))) {
      associatedTrials.push(t);
    }
  }

  const fcNumbersFailures: string[] = [];

  const sentRes = verifyTextEfficacySentenceBySentence(String(fc.back || ''), {
    linkedDois: associatedTrials.map((t) => t.doi),
    catalogTrials: catalogTrials as CatalogTrialEntry[],
    fieldLabel: 'reverso de flashcard'
  });
  if (!sentRes.passed) {
    fcNumbersFailures.push(...sentRes.errorMessages);
  }

  if (associatedTrials.length > 0) {
    const trialsInfo = associatedTrials.map((at) => ({ doi: at.doi, acronym: at.acronym }));
    for (const t of associatedTrials) {
      if (!t.abstract_snapshot) continue;
      const relevantText = extractRationaleForDoi(fcText, t.doi, trialsInfo);
      const numRes = verifyStatisticsInAbstract(relevantText, t.abstract_snapshot, t.ci_level || 95, t.n || undefined);
      if (!numRes.passed) {
        for (const m of numRes.missingNumbers) {
          const formatted = `[${t.acronym}] ${m}`;
          if (!fcNumbersFailures.includes(formatted)) {
            fcNumbersFailures.push(formatted);
          }
        }
      }
    }
  }

  const numbersPassed = fcNumbersFailures.length === 0;
  const blockFailures: string[] = [];
  if (!schemaRes.valid) {
    blockFailures.push(`valid_json_schema: ${schemaRes.errors.join(', ')}`);
  }
  if (!numbersPassed) {
    blockFailures.push(`numbers_match_abstract: ${fcNumbersFailures.join(', ')}`);
  }

  const fcIntegrity = checkTextIntegrity([fc.front as string, fc.back as string]);
  if (!fcIntegrity.passed) {
    blockFailures.push(...fcIntegrity.failures);
  }

  const fcLegacyMatches = Array.from(new Set(fcText.match(/\b(tiers?|nivel\s*[123]|pago\s*parcial|acceso\s*completo)\b/gi) || []));
  const noLegacyTierPassed = fcLegacyMatches.length === 0;
  if (!noLegacyTierPassed) {
    blockFailures.push(`no_legacy_tier_mentions: Se detectó mención obsoleta o prohibida (${fcLegacyMatches.join(', ')}).`);
  }

  const checks: VerificationCheckItem[] = [
    {
      check_name: 'valid_json_schema',
      passed: schemaRes.valid,
      severity: 'block',
      detail: schemaRes.valid ? {} : { errors: schemaRes.errors }
    },
    {
      check_name: 'numbers_match_abstract',
      passed: numbersPassed,
      severity: 'block',
      detail: {
        associatedTrialsCount: associatedTrials.length,
        missingNumbers: fcNumbersFailures
      }
    },
    {
      check_name: 'text_integrity',
      passed: fcIntegrity.passed,
      severity: 'block',
      detail: fcIntegrity.passed ? {} : { failures: fcIntegrity.failures }
    },
    {
      check_name: 'no_legacy_tier_mentions',
      passed: noLegacyTierPassed,
      severity: 'block',
      detail: { matches: fcLegacyMatches }
    }
  ];

  return { checks, blockFailures, warnings: [] };
}

export async function verifySingleRouteChapter(
  rc: Record<string, unknown>,
  options: {
    client: SupabaseClient;
    catalogTrials?: Array<{
      id: string;
      acronym: string;
      doi: string;
      abstract_snapshot?: string | null;
      n?: number | null;
      ci_level?: number | null;
    }>;
  }
): Promise<{ checks: VerificationCheckItem[]; blockFailures: string[]; warnings: string[] }> {
  const supabase = options.client;
  let catalogTrials = options.catalogTrials;
  if (!catalogTrials) {
    const { data: dbTrials } = await supabase
      .from('trials')
      .select('id, acronym, doi, abstract_snapshot, n, ci_level')
      .not('abstract_snapshot', 'is', null);
    catalogTrials = dbTrials || [];
  }

  const schemaRes = validateAgainstSchema(
    path.resolve(getRepoRoot(), 'pipeline/schemas/capitulo_ruta.schema.json'),
    {
      position: rc.position,
      title: rc.title,
      era: rc.era || '',
      narrative: rc.narrative,
      paradigm_shift: rc.paradigm_shift || '',
      reading_minutes: rc.reading_minutes || 5,
      trial_acronyms: [],
      drug_names: [],
      node_titles: []
    }
  );

  const rcText = `${rc.narrative}\n\n${rc.paradigm_shift || ''}`;
  const referencedTrials: Array<{
    id: string;
    acronym: string;
    doi: string;
    abstract_snapshot?: string | null;
    n?: number | null;
    ci_level?: number | null;
  }> = [];

  try {
    const { data: linkedCts } = await supabase.from('chapter_trials').select('trial_id').eq('chapter_id', rc.id as string);
    if (linkedCts && linkedCts.length > 0) {
      for (const ct of linkedCts) {
        const found = catalogTrials.find((t) => t.id === ct.trial_id);
        if (found && !referencedTrials.some((rt) => rt.id === found.id)) {
          referencedTrials.push(found);
        }
      }
    }
  } catch {
    // ignore
  }

  for (const t of catalogTrials) {
    if (referencedTrials.some((rt) => rt.id === t.id)) continue;
    const tokens = getAcronymTokens(t.acronym);
    if (tokens.some((tok) => sentenceMentionsToken(rcText, tok))) {
      referencedTrials.push(t);
    }
  }

  const rcNumbersFailures: string[] = [];

  if (rc.narrative) {
    const narrRes = verifyTextEfficacySentenceBySentence(String(rc.narrative), {
      linkedDois: referencedTrials.map((t) => t.doi),
      catalogTrials: catalogTrials as CatalogTrialEntry[],
      fieldLabel: 'narrativa del capítulo'
    });
    if (!narrRes.passed) {
      rcNumbersFailures.push(...narrRes.errorMessages);
    }
  }

  if (rc.paradigm_shift) {
    const psRes = verifyTextEfficacySentenceBySentence(String(rc.paradigm_shift), {
      linkedDois: referencedTrials.map((t) => t.doi),
      catalogTrials: catalogTrials as CatalogTrialEntry[],
      fieldLabel: 'cambio de paradigma'
    });
    if (!psRes.passed) {
      rcNumbersFailures.push(...psRes.errorMessages);
    }
  }

  if (referencedTrials.length > 0) {
    const trialsInfo = referencedTrials.map((rt) => ({ doi: rt.doi, acronym: rt.acronym }));
    for (const t of referencedTrials) {
      if (!t.abstract_snapshot) continue;
      const relevantText = extractRationaleForDoi(rcText, t.doi, trialsInfo);
      const numRes = verifyStatisticsInAbstract(relevantText, t.abstract_snapshot, t.ci_level || 95, t.n || undefined);
      if (!numRes.passed) {
        for (const m of numRes.missingNumbers) {
          const formatted = `[${t.acronym}] ${m}`;
          if (!rcNumbersFailures.includes(formatted)) {
            rcNumbersFailures.push(formatted);
          }
        }
      }
    }
  }

  const numbersPassed = rcNumbersFailures.length === 0;
  const blockFailures: string[] = [];
  if (!schemaRes.valid) {
    blockFailures.push(`valid_json_schema: ${schemaRes.errors.join(', ')}`);
  }
  if (!numbersPassed) {
    blockFailures.push(`numbers_match_abstract: ${rcNumbersFailures.join(', ')}`);
  }

  const rcIntegrity = checkTextIntegrity([rc.title as string, rc.narrative as string, rc.paradigm_shift as string]);
  if (!rcIntegrity.passed) {
    blockFailures.push(...rcIntegrity.failures);
  }

  const rcLegacyMatches = Array.from(new Set(rcText.match(/\b(tiers?|nivel\s*[123]|pago\s*parcial|acceso\s*completo)\b/gi) || []));
  const noLegacyTierPassed = rcLegacyMatches.length === 0;
  if (!noLegacyTierPassed) {
    blockFailures.push(`no_legacy_tier_mentions: Se detectó mención obsoleta o prohibida (${rcLegacyMatches.join(', ')}).`);
  }

  const checks: VerificationCheckItem[] = [
    {
      check_name: 'valid_json_schema',
      passed: schemaRes.valid,
      severity: 'block',
      detail: schemaRes.valid ? {} : { errors: schemaRes.errors }
    },
    {
      check_name: 'numbers_match_abstract',
      passed: numbersPassed,
      severity: 'block',
      detail: {
        referencedTrialsCount: referencedTrials.length,
        missingNumbers: rcNumbersFailures
      }
    },
    {
      check_name: 'text_integrity',
      passed: rcIntegrity.passed,
      severity: 'block',
      detail: rcIntegrity.passed ? {} : { failures: rcIntegrity.failures }
    },
    {
      check_name: 'no_legacy_tier_mentions',
      passed: noLegacyTierPassed,
      severity: 'block',
      detail: { matches: rcLegacyMatches }
    }
  ];

  return { checks, blockFailures, warnings: [] };
}

export async function verifySingleAlgorithmNode(
  node: Record<string, unknown>,
  options: {
    client: SupabaseClient;
    catalogTrials?: Array<{
      id: string;
      acronym: string;
      doi: string;
      abstract_snapshot?: string | null;
      n?: number | null;
      ci_level?: number | null;
    }>;
  }
): Promise<{ checks: VerificationCheckItem[]; blockFailures: string[]; warnings: string[] }> {
  const supabase = options.client;
  let catalogTrials = options.catalogTrials;
  if (!catalogTrials) {
    const { data: dbTrials } = await supabase
      .from('trials')
      .select('id, acronym, doi, abstract_snapshot, n, ci_level')
      .not('abstract_snapshot', 'is', null);
    catalogTrials = dbTrials || [];
  }

  const nodeText = `${node.title || ''}\n\n${node.kicker || ''}\n\n${node.detail || ''}\n\n${node.tier_note || ''}`;
  const referencedTrials: Array<{
    id: string;
    acronym: string;
    doi: string;
    abstract_snapshot?: string | null;
    n?: number | null;
    ci_level?: number | null;
  }> = [];

  try {
    const { data: linkedNts } = await supabase
      .from('node_trials')
      .select('trial_id')
      .eq('node_id', node.id as string);
    if (linkedNts && linkedNts.length > 0) {
      for (const nt of linkedNts) {
        const found = catalogTrials.find((t) => t.id === nt.trial_id);
        if (found && !referencedTrials.some((rt) => rt.id === found.id)) {
          referencedTrials.push(found);
        }
      }
    }
  } catch {
    // ignore
  }

  for (const t of catalogTrials) {
    if (referencedTrials.some((rt) => rt.id === t.id)) continue;
    const tokens = getAcronymTokens(t.acronym);
    if (tokens.some((tok) => sentenceMentionsToken(nodeText, tok))) {
      referencedTrials.push(t);
    }
  }

  const nodeNumbersFailures: string[] = [];

  if (node.detail) {
    const detailRes = verifyTextEfficacySentenceBySentence(String(node.detail), {
      linkedDois: referencedTrials.map((t) => t.doi),
      catalogTrials: catalogTrials as CatalogTrialEntry[],
      parentText: `${node.kicker || ''} ${node.title || ''}`,
      fieldLabel: 'detalle del nodo (detail)'
    });
    if (!detailRes.passed) {
      nodeNumbersFailures.push(...detailRes.errorMessages);
    }
  }

  if (node.tier_note) {
    const tierNoteRes = verifyTextEfficacySentenceBySentence(String(node.tier_note), {
      linkedDois: referencedTrials.map((t) => t.doi),
      catalogTrials: catalogTrials as CatalogTrialEntry[],
      parentText: `${node.kicker || ''} ${node.title || ''}`,
      fieldLabel: 'nota de adaptación por recursos (tier_note)'
    });
    if (!tierNoteRes.passed) {
      nodeNumbersFailures.push(...tierNoteRes.errorMessages);
    }
  }

  if (referencedTrials.length > 0) {
    const trialsInfo = referencedTrials.map((rt) => ({ doi: rt.doi, acronym: rt.acronym }));
    const textToCheck = `${node.detail || ''}\n\n${node.tier_note || ''}`;
    for (const t of referencedTrials) {
      if (!t.abstract_snapshot) continue;
      const relevantText = extractRationaleForDoi(textToCheck, t.doi, trialsInfo);
      const numRes = verifyStatisticsInAbstract(relevantText, t.abstract_snapshot, t.ci_level || 95, t.n || undefined);
      if (!numRes.passed) {
        for (const m of numRes.missingNumbers) {
          const formatted = `[${t.acronym}] ${m}`;
          if (!nodeNumbersFailures.includes(formatted)) {
            nodeNumbersFailures.push(formatted);
          }
        }
      }
    }
  }

  const numbersPassed = nodeNumbersFailures.length === 0;
  const blockFailures: string[] = [];
  if (!numbersPassed) {
    blockFailures.push(`numbers_match_abstract: ${nodeNumbersFailures.join(', ')}`);
  }

  const nodeIntegrity = checkTextIntegrity([
    node.title as string,
    node.kicker as string,
    node.detail as string,
    node.tier_note as string
  ]);
  if (!nodeIntegrity.passed) {
    blockFailures.push(...nodeIntegrity.failures);
  }

  const nodeLegacyMatches = Array.from(new Set(nodeText.match(/\b(tier\s*[123]|tiers|nivel\s*[123]|pago\s*parcial|acceso\s*completo)\b/gi) || []));
  const noLegacyTierPassed = nodeLegacyMatches.length === 0;
  if (!noLegacyTierPassed) {
    blockFailures.push(`no_legacy_tier_mentions: Se detectó mención obsoleta o prohibida (${nodeLegacyMatches.join(', ')}).`);
  }

  const checks: VerificationCheckItem[] = [
    {
      check_name: 'numbers_match_abstract',
      passed: numbersPassed,
      severity: 'block',
      detail: numbersPassed ? {} : { failures: nodeNumbersFailures }
    },
    {
      check_name: 'text_integrity',
      passed: nodeIntegrity.passed,
      severity: 'block',
      detail: nodeIntegrity.passed ? {} : { failures: nodeIntegrity.failures }
    },
    {
      check_name: 'no_legacy_tier_mentions',
      passed: noLegacyTierPassed,
      severity: 'block',
      detail: { matches: nodeLegacyMatches }
    }
  ];

  return { checks, blockFailures, warnings: [] };
}

/**
 * Orquestador principal: recorre piezas en draft_ai (trials y questions), ejecuta verificaciones,
 * escribe verification_checks y gestiona reintentos de regeneración.
 */
export async function verifyDraftAi(options: VerifyOptions = {}): Promise<VerifyReport> {
  const supabase = options.client || createPipelineSupabaseClient();
  const crossref = options.crossrefClient || new CrossrefClient();
  const pubmed = options.pubmedClient || new PubMedClient();
  const llm = options.llmClient || new LlmClient();
  const maxRegens = options.maxRegenAttempts ?? 2;
  const duplicateThreshold = options.duplicateThreshold ?? 0.85;

  const report: VerifyReport = {
    totalProcessed: 0,
    autoVerified: 0,
    changesRequested: 0,
    regenerated: 0,
    results: [],
    trialResults: []
  };

  let allCatalogTrials: Array<{
    id: string;
    acronym: string;
    doi: string;
    title: string;
    abstract_snapshot?: string | null;
    n?: number | null;
    ci_level?: number | null;
  }> = [];

  try {
    const { data: ctRows } = await supabase
      .from('trials')
      .select('id, acronym, doi, title, abstract_snapshot, n, ci_level');
    if (ctRows) allCatalogTrials = ctRows;
  } catch {
    // fallback si tabla trials no existe o está mockeada
  }

  // Precargar catálogo de ensayos clínicos para atribución por frase
  const catalogTrials = await loadCatalogTrials(supabase, undefined, pubmed);

  // ---------------------------------------------------------------------------
  // 1. Verificación de ensayos clínicos (trials) en draft_ai
  // ---------------------------------------------------------------------------
  let trialQuery = supabase
    .from('trials')
    .select(`
      id,
      acronym,
      title,
      year,
      phase,
      hr,
      ci_low,
      ci_high,
      ci_level,
      p_value,
      key_results,
      doi,
      pmid,
      status,
      version,
      generation_job_id,
      trial_arms(label, description, is_control)
    `);

  if (options.entityId) {
    if (options.entityId.length === 36) {
      trialQuery = trialQuery.eq('id', options.entityId);
    } else {
      const { data: idList } = await supabase.from('trials').select('id');
      const matched = idList?.filter((r) => r.id.toLowerCase().startsWith(options.entityId!.toLowerCase())) || [];
      if (matched.length > 0) {
        trialQuery = trialQuery.in('id', matched.map((m) => m.id));
      } else {
        trialQuery = trialQuery.eq('id', '00000000-0000-0000-0000-000000000000');
      }
    }
  } else if (options.all) {
    trialQuery = trialQuery.not('status', 'in', '("superseded","rejected")');
  } else {
    trialQuery = trialQuery.eq('status', 'draft_ai');
  }

  if (options.jobId) {
    trialQuery = trialQuery.eq('generation_job_id', options.jobId);
  }
  trialQuery = trialQuery.order('created_at', { ascending: true });
  if (options.limit && options.limit > 0) {
    trialQuery = trialQuery.limit(options.limit);
  }

  const { data: draftTrials, error: trialError } = await trialQuery;
  if (trialError) {
    throw new Error(`Error consultando ensayos: ${trialError.message}`);
  }

  for (const t of draftTrials || []) {
    console.log(`[pipeline verify] Verificando ensayo '${t.acronym}' (${t.doi})...`);
    const trialWithArms = {
      ...t,
      arms: Array.isArray(t.trial_arms) ? t.trial_arms : []
    };
    const { checks, blockFailures, warnings, abstractSnapshot, pmid } = await verifySingleTrial(trialWithArms, {
      client: supabase,
      crossrefClient: crossref,
      pubmedClient: pubmed,
      catalogTrials
    });

    const checkRows = checks.map((c) => ({
      entity_type: 'trials',
      entity_id: t.id,
      version: t.version,
      check_name: c.check_name,
      passed: c.passed,
      severity: c.severity,
      detail: c.detail,
      checked_at: new Date().toISOString()
    }));
    await supabase.from('verification_checks').insert(checkRows);

    const isPublished = t.status === 'published';
    let finalStatus: 'auto_verified' | 'changes_requested' | 'published' = isPublished ? 'published' : 'changes_requested';
    if (blockFailures.length === 0) {
      if (!isPublished) {
        finalStatus = 'auto_verified';
        await supabase
          .from('trials')
          .update({
            status: 'auto_verified',
            doi_verified: true,
            abstract_snapshot: abstractSnapshot,
            pmid: pmid || t.pmid
          })
          .eq('id', t.id);

        await supabase.from('review_events').insert({
          entity_type: 'trials',
          entity_id: t.id,
          version: t.version,
          from_status: t.status,
          to_status: 'auto_verified',
          note: 'Verificación automática de ensayo superada (DOI y PubMed confirmados).'
        });

        console.log(`[pipeline verify] Ensayo '${t.acronym}' -> auto_verified (doi_verified = true)`);
      } else {
        console.log(`[pipeline verify] Ensayo '${t.acronym}' (published) -> verificación superada`);
      }
      report.autoVerified++;
    } else {
      if (!isPublished) {
        finalStatus = 'changes_requested';
        await supabase
          .from('trials')
          .update({
            status: 'changes_requested',
            review_note: blockFailures.join('\n')
          })
          .eq('id', t.id);

        await supabase.from('review_events').insert({
          entity_type: 'trials',
          entity_id: t.id,
          version: t.version,
          from_status: t.status,
          to_status: 'changes_requested',
          note: `Fallos de verificación de ensayo: ${blockFailures.join('; ')}`
        });

        console.log(`[pipeline verify] Ensayo '${t.acronym}' -> changes_requested`);
      } else {
        console.log(`[pipeline verify] Ensayo '${t.acronym}' (published) -> falló verificación: ${blockFailures.join('; ')}`);
      }
      report.changesRequested++;
    }

    report.trialResults?.push({
      trialId: t.id,
      acronym: t.acronym,
      doi: t.doi,
      finalStatus,
      checks,
      blockFailures,
      warnings
    });
  }

  // ---------------------------------------------------------------------------
  // 2. Verificación de preguntas / casos clínicos (questions) en draft_ai
  // ---------------------------------------------------------------------------
  let query = supabase
    .from('questions')
    .select(`
      id,
      kind,
      scenario_id,
      chapter_id,
      tier,
      competency,
      difficulty,
      title,
      vignette,
      vignette_data,
      stem,
      rationale,
      guideline_ref,
      status,
      version,
      generation_job_id,
      review_note,
      molecular_subtypes,
      question_options (letter, body, hint, is_correct, explanation)
    `);

  if (options.entityId) {
    if (options.entityId.length === 36) {
      query = query.eq('id', options.entityId);
    } else {
      const { data: qList } = await supabase.from('questions').select('id');
      const matched = qList?.filter((r) => r.id.toLowerCase().startsWith(options.entityId!.toLowerCase())) || [];
      if (matched.length > 0) {
        query = query.in('id', matched.map((m) => m.id));
      } else {
        query = query.eq('id', '00000000-0000-0000-0000-000000000000');
      }
    }
  } else if (options.all) {
    query = query.not('status', 'in', '("superseded","rejected")');
  } else {
    query = query.eq('status', 'draft_ai');
  }

  let targetScenarioId: string | undefined;
  if (options.scenarioSlug) {
    const dbSlug = resolveDbScenarioSlug(options.scenarioSlug);
    const { data: sc } = await supabase
      .from('scenarios')
      .select('id')
      .eq('slug', dbSlug)
      .maybeSingle();
    if (sc) {
      targetScenarioId = sc.id;
      query = query.eq('scenario_id', sc.id);
    }
  }

  if (options.jobId) {
    query = query.eq('generation_job_id', options.jobId);
  }
  query = query.order('created_at', { ascending: true });
  if (options.limit && options.limit > 0) {
    query = query.limit(options.limit);
  }

  const { data: questions, error } = await query;
  if (error) {
    throw new Error(`Error consultando piezas: ${error.message}`);
  }

  report.totalProcessed = (draftTrials?.length ?? 0) + (questions?.length ?? 0);

  for (const q of questions || []) {
    let currentQ = q;
    let regensForThisQuestion = 0;
    const isPublished = currentQ.status === 'published';
    let finalStatus: 'auto_verified' | 'changes_requested' | 'rejected' | 'draft_ai' | 'published' = isPublished ? 'published' : 'draft_ai';
    let lastChecks: VerificationCheckItem[] = [];
    let lastBlockFailures: string[] = [];
    let lastWarnings: string[] = [];

    // Comprobar si la pieza fue editada por un humano (en review_events con actor != null o nota de edición)
    const { data: humanEvents } = await supabase
      .from('review_events')
      .select('id, actor, note')
      .eq('entity_type', 'questions')
      .eq('entity_id', currentQ.id)
      .not('actor', 'is', null);

    const isHumanEdited =
      (humanEvents && humanEvents.length > 0) ||
      Boolean(currentQ.review_note && currentQ.review_note.includes('Editado en mesa'));

    // Tras una edición humana, si la pieza está en published, o si options.all es true:
    // NO se regenera automáticamente.
    const effectiveMaxRegens = (isHumanEdited || isPublished || options.all) ? 0 : maxRegens;

    while (regensForThisQuestion <= effectiveMaxRegens) {
      console.log(`[pipeline verify] Verificando pregunta ${currentQ.id} (intento ${regensForThisQuestion + 1}/${maxRegens + 1})...`);

      const { checks, blockFailures, warnings } = await verifySingleQuestion(currentQ, {
        client: supabase,
        crossrefClient: crossref,
        pubmedClient: pubmed,
        duplicateThreshold,
        catalogTrials
      });

      lastChecks = checks;
      lastBlockFailures = blockFailures;
      lastWarnings = warnings;

      // Persistir verification_checks en Supabase
      const checkRows = checks.map((c) => ({
        entity_type: 'questions',
        entity_id: currentQ.id,
        version: currentQ.version,
        check_name: c.check_name,
        passed: c.passed,
        severity: c.severity,
        detail: c.detail,
        checked_at: new Date().toISOString()
      }));
      await supabase.from('verification_checks').insert(checkRows);

      if (blockFailures.length === 0) {
        if (!isPublished) {
          // ¡Pasa todos los controles bloqueantes! Mover a auto_verified
          await supabase
            .from('questions')
            .update({ status: 'auto_verified' })
            .eq('id', currentQ.id);

          await supabase.from('review_events').insert({
            entity_type: 'questions',
            entity_id: currentQ.id,
            version: currentQ.version,
            from_status: currentQ.status,
            to_status: 'auto_verified',
            note: 'Verificación automática superada exitosamente.'
          });

          finalStatus = 'auto_verified';
          console.log(`[pipeline verify] Pregunta ${currentQ.id} -> auto_verified`);
        } else {
          finalStatus = 'published';
          console.log(`[pipeline verify] Pregunta ${currentQ.id} (published) -> verificación superada`);
        }
        report.autoVerified++;
        break;
      }

      // Si el fallo es por 'answer_position_balance', se corrige volviendo a mezclar (sin regenerar con el LLM)
      const hasOnlyBalanceFailure = blockFailures.every((f) => f.includes('Desbalance de posición'));
      if (hasOnlyBalanceFailure && currentQ.scenario_id && !isPublished && !options.all) {
        console.log(`[pipeline verify] Pregunta ${currentQ.id} falló por 'answer_position_balance'. Corrigiendo mediante remezclado determinista sin LLM...`);
        const { data: sc } = await supabase.from('scenarios').select('slug').eq('id', currentQ.scenario_id).maybeSingle();
        if (sc?.slug) {
          await reshuffleScenarioQuestions(supabase, sc.slug);
          const { data: reloadedQ } = await supabase
            .from('questions')
            .select(`
              id,
              kind,
              scenario_id,
              chapter_id,
              tier,
              competency,
              difficulty,
              title,
              vignette,
              vignette_data,
              stem,
              rationale,
              guideline_ref,
              status,
              version,
              generation_job_id,
              review_note,
              molecular_subtypes,
              question_options (letter, body, hint, is_correct, explanation)
            `)
            .eq('id', currentQ.id)
            .single();
          if (reloadedQ) {
            currentQ = reloadedQ;
            continue;
          }
        }
      }

      // Si falla algún control block: evaluar regeneración
      if (regensForThisQuestion < effectiveMaxRegens) {
        regensForThisQuestion++;
        report.regenerated++;
        console.log(
          `[pipeline verify] Pregunta ${currentQ.id} falló ${blockFailures.length} controles block. Lanzando regeneración #${regensForThisQuestion}...`
        );

        const regenResult = await regenerateEntity({
          entityType: 'questions',
          id: currentQ.id,
          verificationErrors: blockFailures,
          client: supabase,
          llmClient: llm
        });

        if (regenResult.success && regenResult.newId) {
          // Consultar la nueva pieza reemplazante para verificarla en el siguiente ciclo
          const { data: newQ } = await supabase
            .from('questions')
            .select(`
              id,
              kind,
              scenario_id,
              chapter_id,
              tier,
              competency,
              difficulty,
              title,
              vignette,
              vignette_data,
              stem,
              rationale,
              guideline_ref,
              status,
              version,
              generation_job_id,
              review_note,
              molecular_subtypes,
              question_options (letter, body, hint, is_correct, explanation)
            `)
            .eq('id', regenResult.newId)
            .single();

          if (newQ) {
            currentQ = newQ;
            continue;
          }
        }
      }

      // Si se agotaron los reintentos o es edición humana/published/all y sigue fallando
      if (!isPublished) {
        finalStatus = 'changes_requested';
        await supabase
          .from('questions')
          .update({
            status: 'changes_requested',
            review_note: isHumanEdited
              ? `Pendiente de decisión médica tras edición humana:\n${blockFailures.join('\n')}`
              : blockFailures.join('\n')
          })
          .eq('id', currentQ.id);

        await supabase.from('review_events').insert({
          entity_type: 'questions',
          entity_id: currentQ.id,
          version: currentQ.version,
          from_status: currentQ.status,
          to_status: 'changes_requested',
          note: isHumanEdited
            ? `Edición humana no superó verificación (sin regeneración automática): ${blockFailures.join('; ')}`
            : `Fallos de verificación tras regeneraciones: ${blockFailures.join('; ')}`
        });
        console.log(`[pipeline verify] Pregunta ${currentQ.id} -> changes_requested tras agotar reintentos`);
      } else {
        finalStatus = 'published';
        console.log(`[pipeline verify] Pregunta ${currentQ.id} (published) -> fallaron ${blockFailures.length} controles block (inmutable en BD)`);
      }

      report.changesRequested++;
      break;
    }

    report.results.push({
      questionId: currentQ.id,
      finalStatus,
      checks: lastChecks,
      blockFailures: lastBlockFailures,
      warnings: lastWarnings,
      regenerationsCount: regensForThisQuestion
    });
  }

  // ---------------------------------------------------------------------------
  // 3. Verificación de flashcards en draft_ai, auto_verified y changes_requested
  // ---------------------------------------------------------------------------
  try {
    const fcTable = supabase.from('flashcards');
    if (fcTable && typeof fcTable.select === 'function') {
      let fcQuery = fcTable
        .select('id, deck, front, back, detail, trial_id, scenario_id, status, version, generation_job_id')
        .in('status', ['draft_ai', 'auto_verified', 'changes_requested']);

      if (typeof (fcQuery as unknown as { order: unknown }).order === 'function') {
        fcQuery = fcQuery.order('created_at', { ascending: true });
      }

      if (targetScenarioId && typeof (fcQuery as unknown as { eq: unknown }).eq === 'function') {
        fcQuery = fcQuery.eq('scenario_id', targetScenarioId);
      }
      if (options.jobId && typeof (fcQuery as unknown as { eq: unknown }).eq === 'function') {
        fcQuery = fcQuery.eq('generation_job_id', options.jobId);
      }

      const { data: draftFlashcards } = await fcQuery;
      for (const fc of draftFlashcards || []) {
        report.totalProcessed++;
        const { checks, blockFailures } = await verifySingleFlashcard(fc, {
          client: supabase,
          catalogTrials: allCatalogTrials
        });

        const checkRows = checks.map((c) => ({
          entity_type: 'flashcards',
          entity_id: fc.id,
          version: fc.version || 1,
          check_name: c.check_name,
          passed: c.passed,
          severity: c.severity,
          detail: c.detail,
          checked_at: new Date().toISOString()
        }));
        await supabase.from('verification_checks').insert(checkRows);

        if (blockFailures.length === 0) {
          await supabase.from('flashcards').update({ status: 'auto_verified' }).eq('id', fc.id);
          if (fc.status !== 'auto_verified') {
            await supabase.from('review_events').insert({
              entity_type: 'flashcards',
              entity_id: fc.id,
              version: fc.version || 1,
              from_status: fc.status,
              to_status: 'auto_verified',
              note: 'Verificación automática de flashcard superada.'
            });
          }
          report.autoVerified++;
          console.log(`[pipeline verify] Flashcard '${fc.front.slice(0, 40)}...' -> auto_verified`);
        } else {
          await supabase
            .from('flashcards')
            .update({ status: 'changes_requested', review_note: blockFailures.join('\n') })
            .eq('id', fc.id);
          if (fc.status !== 'changes_requested') {
            await supabase.from('review_events').insert({
              entity_type: 'flashcards',
              entity_id: fc.id,
              version: fc.version || 1,
              from_status: fc.status,
              to_status: 'changes_requested',
              note: `Verificación automática fallida: ${blockFailures.join('; ')}`
            });
          }
          report.changesRequested++;
          console.log(`[pipeline verify] Flashcard '${fc.front.slice(0, 40)}...' -> changes_requested (${blockFailures.length} fallos)`);
        }
      }
    }
  } catch {
    // Graceful fallback if flashcards table or mock not found
  }

  // ---------------------------------------------------------------------------
  // 4. Verificación de capítulos de ruta (route_chapters) en draft_ai, auto_verified y changes_requested
  // ---------------------------------------------------------------------------
  try {
    const rcTable = supabase.from('route_chapters');
    if (rcTable && typeof rcTable.select === 'function') {
      let rcQuery = rcTable
        .select('id, position, title, era, narrative, paradigm_shift, reading_minutes, scenario_id, status, version, generation_job_id')
        .in('status', ['draft_ai', 'auto_verified', 'changes_requested']);

      if (typeof (rcQuery as unknown as { order: unknown }).order === 'function') {
        rcQuery = rcQuery.order('position', { ascending: true });
      }

      if (targetScenarioId && typeof (rcQuery as unknown as { eq: unknown }).eq === 'function') {
        rcQuery = rcQuery.eq('scenario_id', targetScenarioId);
      }
      if (options.jobId && typeof (rcQuery as unknown as { eq: unknown }).eq === 'function') {
        rcQuery = rcQuery.eq('generation_job_id', options.jobId);
      }

      const { data: draftChapters } = await rcQuery;
      for (const rc of draftChapters || []) {
        report.totalProcessed++;
        const { checks, blockFailures } = await verifySingleRouteChapter(rc, {
          client: supabase,
          catalogTrials: allCatalogTrials
        });

        const checkRows = checks.map((c) => ({
          entity_type: 'route_chapters',
          entity_id: rc.id,
          version: rc.version || 1,
          check_name: c.check_name,
          passed: c.passed,
          severity: c.severity,
          detail: c.detail,
          checked_at: new Date().toISOString()
        }));
        await supabase.from('verification_checks').insert(checkRows);

        if (blockFailures.length === 0) {
          await supabase.from('route_chapters').update({ status: 'auto_verified' }).eq('id', rc.id);
          if (rc.status !== 'auto_verified') {
            await supabase.from('review_events').insert({
              entity_type: 'route_chapters',
              entity_id: rc.id,
              version: rc.version || 1,
              from_status: rc.status,
              to_status: 'auto_verified',
              note: 'Verificación automática de capítulo superada.'
            });
          }
          report.autoVerified++;
          console.log(`[pipeline verify] Capítulo #${rc.position} '${rc.title}' -> auto_verified`);
        } else {
          await supabase
            .from('route_chapters')
            .update({ status: 'changes_requested', review_note: blockFailures.join('\n') })
            .eq('id', rc.id);
          if (rc.status !== 'changes_requested') {
            await supabase.from('review_events').insert({
              entity_type: 'route_chapters',
              entity_id: rc.id,
              version: rc.version || 1,
              from_status: rc.status,
              to_status: 'changes_requested',
              note: `Verificación automática fallida: ${blockFailures.join('; ')}`
            });
          }
          report.changesRequested++;
          console.log(`[pipeline verify] Capítulo #${rc.position} '${rc.title}' -> changes_requested (${blockFailures.length} fallos)`);
        }
      }
    }
  } catch {
    // Graceful fallback if route_chapters table or mock not found
  }

  // ---------------------------------------------------------------------------
  // 5. Verificación de nodos de algoritmo (algorithm_nodes) en draft_ai, auto_verified y changes_requested
  // ---------------------------------------------------------------------------
  try {
    const anTable = supabase.from('algorithm_nodes');
    if (anTable && typeof anTable.select === 'function') {
      let anQuery = anTable
        .select('id, scenario_id, kind, kicker, title, detail, tier_note, tiers, evidence_level, sort, status, version, generation_job_id')
        .in('status', ['draft_ai', 'auto_verified', 'changes_requested']);

      if (typeof (anQuery as unknown as { order: unknown }).order === 'function') {
        anQuery = anQuery.order('sort', { ascending: true });
      }

      if (targetScenarioId && typeof (anQuery as unknown as { eq: unknown }).eq === 'function') {
        anQuery = anQuery.eq('scenario_id', targetScenarioId);
      }
      if (options.jobId && typeof (anQuery as unknown as { eq: unknown }).eq === 'function') {
        anQuery = anQuery.eq('generation_job_id', options.jobId);
      }

      const { data: draftNodes } = await anQuery;
      for (const an of draftNodes || []) {
        report.totalProcessed++;
        const { checks, blockFailures } = await verifySingleAlgorithmNode(an, {
          client: supabase,
          catalogTrials: allCatalogTrials
        });

        const checkRows = checks.map((c) => ({
          entity_type: 'algorithm_nodes',
          entity_id: an.id,
          version: an.version || 1,
          check_name: c.check_name,
          passed: c.passed,
          severity: c.severity,
          detail: c.detail,
          checked_at: new Date().toISOString()
        }));
        await supabase.from('verification_checks').insert(checkRows);

        if (blockFailures.length === 0) {
          await supabase.from('algorithm_nodes').update({ status: 'auto_verified' }).eq('id', an.id);
          if (an.status !== 'auto_verified') {
            await supabase.from('review_events').insert({
              entity_type: 'algorithm_nodes',
              entity_id: an.id,
              version: an.version || 1,
              from_status: an.status,
              to_status: 'auto_verified',
              note: 'Verificación automática de nodo de algoritmo superada.'
            });
          }
          report.autoVerified++;
          console.log(`[pipeline verify] Nodo #${an.sort} '${an.title}' -> auto_verified`);
        } else {
          await supabase
            .from('algorithm_nodes')
            .update({ status: 'changes_requested', review_note: blockFailures.join('\n') })
            .eq('id', an.id);
          if (an.status !== 'changes_requested') {
            await supabase.from('review_events').insert({
              entity_type: 'algorithm_nodes',
              entity_id: an.id,
              version: an.version || 1,
              from_status: an.status,
              to_status: 'changes_requested',
              note: `Verificación automática fallida: ${blockFailures.join('; ')}`
            });
          }
          report.changesRequested++;
          console.log(`[pipeline verify] Nodo #${an.sort} '${an.title}' -> changes_requested (${blockFailures.length} fallos)`);
        }
      }
    }
  } catch {
    // Graceful fallback if algorithm_nodes table or mock not found
  }

  return report;
}
