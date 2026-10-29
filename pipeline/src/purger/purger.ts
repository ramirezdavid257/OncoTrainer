import { SupabaseClient } from '@supabase/supabase-js';
import { createPipelineSupabaseClient } from '../db/supabaseClient';

export interface PurgeOptions {
  dryRun?: boolean;
}

export interface PurgeResult {
  jobId?: string;
  jobIds: string[];
  purgedQuestions: number;
  purgedChapters: number;
  purgedFlashcards: number;
  purgedTrials: number;
  purgedTrialArms: number;
  purgedOptions: number;
  purgedChecks: number;
  purgedEvents: number;
  purgedJobsCount: number;
  purgedJob: boolean;
  staleJobsTimedOut: number;
  dryRun: boolean;
  details: {
    jobs: string[];
    questions: { id: string; stem?: string }[];
    chapters: { id: string; title?: string }[];
    trials: { id: string; acronym?: string }[];
    flashcards: string[];
  };
}

function chunk<T>(arr: T[], size = 100): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

/**
 * Pasa a estado 'failed' cualquier trabajo que haya permanecido en 'running'
 * por más de 1 hora al terminar o iniciar un proceso.
 */
export async function failStaleRunningJobs(
  client?: SupabaseClient,
  thresholdMs = 60 * 60 * 1000
): Promise<string[]> {
  const supabase = client || createPipelineSupabaseClient();
  const cutoffTime = new Date(Date.now() - thresholdMs).toISOString();

  const { data: staleJobs, error: fetchErr } = await supabase
    .from('generation_jobs')
    .select('id, created_at, status')
    .eq('status', 'running')
    .lt('created_at', cutoffTime);

  if (fetchErr) {
    console.warn(`[purger] Error buscando trabajos atascados en running: ${fetchErr.message}`);
    return [];
  }

  if (!staleJobs || staleJobs.length === 0) {
    return [];
  }

  const failedIds: string[] = [];
  for (const job of staleJobs) {
    const { error: updErr } = await supabase
      .from('generation_jobs')
      .update({
        status: 'failed',
        error: 'Tiempo límite excedido: el trabajo quedó en running por más de 1 hora.',
        finished_at: new Date().toISOString()
      })
      .eq('id', job.id);

    if (!updErr) {
      failedIds.push(job.id);
    } else {
      console.warn(`[purger] Error actualizando job ${job.id} a failed: ${updErr.message}`);
    }
  }

  return failedIds;
}

interface TargetGraph {
  jobIds: Set<string>;
  questionIds: Set<string>;
  chapterIds: Set<string>;
  trialIds: Set<string>;
  flashcardIds: Set<string>;
  questions: { id: string; stem?: string }[];
  chapters: { id: string; title?: string }[];
  trials: { id: string; acronym?: string }[];
  flashcards: string[];
  optionCount: number;
  checkIds: number[];
  eventIds: number[];
}

async function buildFixtureGraph(
  options: { jobId?: string; allFixtures?: boolean },
  supabase: SupabaseClient
): Promise<TargetGraph> {
  // 1. Obtener todos los generation_jobs para analizar dependencias y metadatos
  const { data: allJobsRaw, error: jobsErr } = await supabase
    .from('generation_jobs')
    .select('id, scope, status, created_at, regenerate_of');

  if (jobsErr) {
    throw new Error(`Error consultando generation_jobs: ${jobsErr.message}`);
  }
  const allJobs = allJobsRaw || [];

  const jobIds = new Set<string>();

  if (options.jobId) {
    const targetJob = allJobs.find((j) => j.id === options.jobId);
    if (!targetJob) {
      throw new Error(`Trabajo de generación '${options.jobId}' no encontrado.`);
    }
    const scope = (targetJob.scope as Record<string, unknown>) || {};
    const isFixture = scope.is_fixture === true || scope.origin === 'fixture';
    if (!isFixture) {
      throw new Error(
        `Seguridad: El trabajo de generación '${options.jobId}' NO está marcado como FIXTURE (is_fixture: true). ` +
          `El comando purge solo puede eliminar datos de prueba FIXTURE para proteger el contenido clínico real.`
      );
    }
    jobIds.add(options.jobId);
  } else if (options.allFixtures) {
    for (const j of allJobs) {
      const scope = (j.scope as Record<string, unknown>) || {};
      if (scope.is_fixture === true || scope.origin === 'fixture') {
        jobIds.add(j.id);
      }
    }
  }

  // 2. Obtener piezas existentes para mapear el grafo completo
  const { data: allQuestionsRaw } = await supabase
    .from('questions')
    .select('id, stem, generation_job_id, chapter_id');
  const allQuestions = allQuestionsRaw || [];

  const { data: allChaptersRaw } = await supabase
    .from('route_chapters')
    .select('id, title, generation_job_id, scenario_id');
  const allChapters = allChaptersRaw || [];

  const { data: allTrialsRaw } = await supabase
    .from('trials')
    .select('id, acronym, title, generation_job_id');
  const allTrials = allTrialsRaw || [];

  const { data: allFlashcardsRaw } = await supabase
    .from('flashcards')
    .select('id, generation_job_id');
  const allFlashcards = allFlashcardsRaw || [];

  const questionIds = new Set<string>();
  const chapterIds = new Set<string>();
  const trialIds = new Set<string>();
  const flashcardIds = new Set<string>();

  // Si se purgan todos los fixtures, agregar capítulos o ensayos que tengan FIXTURE en su título
  if (options.allFixtures) {
    for (const c of allChapters) {
      if (c.title && c.title.toLowerCase().includes('fixture')) {
        chapterIds.add(c.id);
      }
    }
    for (const t of allTrials) {
      if (
        (t.title && t.title.toLowerCase().includes('fixture')) ||
        (t.acronym && t.acronym.toLowerCase().includes('fixture'))
      ) {
        trialIds.add(t.id);
      }
    }
  }

  // 3. Expansión recursiva / cierre transitivo (fixture -> regen -> downstream jobs)
  let changed = true;
  while (changed) {
    changed = false;

    // Preguntas asociadas a jobs conocidos o capítulos conocidos
    for (const q of allQuestions) {
      if (!questionIds.has(q.id)) {
        const belongsToJob = q.generation_job_id && jobIds.has(q.generation_job_id);
        const belongsToChapter = q.chapter_id && chapterIds.has(q.chapter_id);
        if (belongsToJob || belongsToChapter) {
          questionIds.add(q.id);
          changed = true;
        }
      }
    }

    // Capítulos asociados a jobs conocidos o referenciados por preguntas conocidas
    for (const c of allChapters) {
      if (!chapterIds.has(c.id)) {
        const belongsToJob = c.generation_job_id && jobIds.has(c.generation_job_id);
        if (belongsToJob) {
          chapterIds.add(c.id);
          changed = true;
        }
      }
    }

    // Ensayos asociados a jobs conocidos
    for (const t of allTrials) {
      if (!trialIds.has(t.id)) {
        if (t.generation_job_id && jobIds.has(t.generation_job_id)) {
          trialIds.add(t.id);
          changed = true;
        }
      }
    }

    // Flashcards asociadas a jobs conocidos
    for (const f of allFlashcards) {
      if (!flashcardIds.has(f.id)) {
        if (f.generation_job_id && jobIds.has(f.generation_job_id)) {
          flashcardIds.add(f.id);
          changed = true;
        }
      }
    }

    // Jobs aguas abajo: trabajos creados por regeneración de piezas conocidas
    for (const j of allJobs) {
      if (!jobIds.has(j.id)) {
        const scope = (j.scope as Record<string, unknown>) || {};
        const regenFrom = (scope.regenerated_from as string) || j.regenerate_of;
        const parentJob = scope.parent_job_id as string;
        if (
          (regenFrom && questionIds.has(regenFrom)) ||
          (parentJob && jobIds.has(parentJob))
        ) {
          jobIds.add(j.id);
          changed = true;
        }
      }
    }
  }

  // 4. Conteo de opciones de preguntas
  let optionCount = 0;
  if (questionIds.size > 0) {
    const qIdArr = Array.from(questionIds);
    for (const batch of chunk(qIdArr, 100)) {
      const { data: opts } = await supabase
        .from('question_options')
        .select('question_id, letter')
        .in('question_id', batch);
      optionCount += opts?.length || 0;
    }
  }

  // 5. Verification checks a eliminar
  const checkIds: number[] = [];
  const entityTypes = ['questions', 'trials', 'flashcards', 'route_chapters'];

  if (options.allFixtures) {
    // Conjunto de entidades reales legítimas (que no están marcadas para purga)
    const realQuestionIds = new Set(allQuestions.filter((q) => !questionIds.has(q.id)).map((q) => q.id));
    const realChapterIds = new Set(allChapters.filter((c) => !chapterIds.has(c.id)).map((c) => c.id));
    const realTrialIds = new Set(allTrials.filter((t) => !trialIds.has(t.id)).map((t) => t.id));
    const realFlashcardIds = new Set(allFlashcards.filter((f) => !flashcardIds.has(f.id)).map((f) => f.id));

    const { data: allChecks } = await supabase
      .from('verification_checks')
      .select('id, entity_type, entity_id')
      .in('entity_type', entityTypes);

    for (const chk of allChecks || []) {
      const isFixtureTarget =
        questionIds.has(chk.entity_id) ||
        chapterIds.has(chk.entity_id) ||
        trialIds.has(chk.entity_id) ||
        flashcardIds.has(chk.entity_id);

      const isOrphaned =
        (chk.entity_type === 'questions' && !realQuestionIds.has(chk.entity_id)) ||
        (chk.entity_type === 'route_chapters' && !realChapterIds.has(chk.entity_id)) ||
        (chk.entity_type === 'trials' && !realTrialIds.has(chk.entity_id)) ||
        (chk.entity_type === 'flashcards' && !realFlashcardIds.has(chk.entity_id));

      if (isFixtureTarget || isOrphaned) {
        checkIds.push(chk.id);
      }
    }
  } else {
    const targetEntities = [
      ...Array.from(questionIds),
      ...Array.from(chapterIds),
      ...Array.from(trialIds),
      ...Array.from(flashcardIds)
    ];
    if (targetEntities.length > 0) {
      for (const batch of chunk(targetEntities, 100)) {
        const { data: checks } = await supabase
          .from('verification_checks')
          .select('id')
          .in('entity_id', batch);
        for (const c of checks || []) checkIds.push(c.id);
      }
    }
  }

  // 6. Review events a eliminar (NUNCA bloques, patologías ni escenarios)
  const eventIds: number[] = [];
  if (options.allFixtures) {
    const realQuestionIds = new Set(allQuestions.filter((q) => !questionIds.has(q.id)).map((q) => q.id));
    const realChapterIds = new Set(allChapters.filter((c) => !chapterIds.has(c.id)).map((c) => c.id));
    const realTrialIds = new Set(allTrials.filter((t) => !trialIds.has(t.id)).map((t) => t.id));
    const realFlashcardIds = new Set(allFlashcards.filter((f) => !flashcardIds.has(f.id)).map((f) => f.id));

    const { data: allEvents } = await supabase
      .from('review_events')
      .select('id, entity_type, entity_id')
      .in('entity_type', entityTypes);

    for (const evt of allEvents || []) {
      const isFixtureTarget =
        questionIds.has(evt.entity_id) ||
        chapterIds.has(evt.entity_id) ||
        trialIds.has(evt.entity_id) ||
        flashcardIds.has(evt.entity_id);

      const isOrphaned =
        (evt.entity_type === 'questions' && !realQuestionIds.has(evt.entity_id)) ||
        (evt.entity_type === 'route_chapters' && !realChapterIds.has(evt.entity_id)) ||
        (evt.entity_type === 'trials' && !realTrialIds.has(evt.entity_id)) ||
        (evt.entity_type === 'flashcards' && !realFlashcardIds.has(evt.entity_id));

      if (isFixtureTarget || isOrphaned) {
        eventIds.push(evt.id);
      }
    }
  } else {
    const targetEntities = [
      ...Array.from(questionIds),
      ...Array.from(chapterIds),
      ...Array.from(trialIds),
      ...Array.from(flashcardIds)
    ];
    if (targetEntities.length > 0) {
      for (const batch of chunk(targetEntities, 100)) {
        const { data: evts } = await supabase
          .from('review_events')
          .select('id')
          .in('entity_type', entityTypes)
          .in('entity_id', batch);
        for (const e of evts || []) eventIds.push(e.id);
      }
    }
  }

  const detailedQuestions = allQuestions
    .filter((q) => questionIds.has(q.id))
    .map((q) => ({ id: q.id, stem: q.stem }));
  const detailedChapters = allChapters
    .filter((c) => chapterIds.has(c.id))
    .map((c) => ({ id: c.id, title: c.title }));
  const detailedTrials = allTrials
    .filter((t) => trialIds.has(t.id))
    .map((t) => ({ id: t.id, acronym: t.acronym }));

  return {
    jobIds,
    questionIds,
    chapterIds,
    trialIds,
    flashcardIds,
    questions: detailedQuestions,
    chapters: detailedChapters,
    trials: detailedTrials,
    flashcards: Array.from(flashcardIds),
    optionCount,
    checkIds,
    eventIds
  };
}

async function executeDeletions(graph: TargetGraph, supabase: SupabaseClient): Promise<void> {
  const qArr = Array.from(graph.questionIds);
  const chArr = Array.from(graph.chapterIds);
  const tArr = Array.from(graph.trialIds);
  const fArr = Array.from(graph.flashcardIds);
  const jArr = Array.from(graph.jobIds);

  // 1. Checks y review events
  if (graph.checkIds.length > 0) {
    for (const batch of chunk(graph.checkIds, 100)) {
      await supabase.from('verification_checks').delete().in('id', batch);
    }
  }
  if (graph.eventIds.length > 0) {
    for (const batch of chunk(graph.eventIds, 100)) {
      await supabase.from('review_events').delete().in('id', batch);
    }
  }

  // 2. Tablas hijas de questions
  if (qArr.length > 0) {
    for (const batch of chunk(qArr, 100)) {
      await supabase.from('question_options').delete().in('question_id', batch);
      await supabase.from('question_trials').delete().in('question_id', batch);
      await supabase.from('question_drugs').delete().in('question_id', batch);
      await supabase.from('question_comments').delete().in('question_id', batch);
      await supabase.from('question_attempts').delete().in('question_id', batch);
      await supabase.from('appeals').delete().in('question_id', batch);
    }
  }

  // 3. Tablas hijas de trials
  if (tArr.length > 0) {
    for (const batch of chunk(tArr, 100)) {
      await supabase.from('trial_arms').delete().in('trial_id', batch);
      await supabase.from('chapter_trials').delete().in('trial_id', batch);
      await supabase.from('node_trials').delete().in('trial_id', batch);
      await supabase.from('question_trials').delete().in('trial_id', batch);
    }
  }

  // 4. Tablas hijas de route_chapters
  if (chArr.length > 0) {
    for (const batch of chunk(chArr, 100)) {
      await supabase.from('chapter_trials').delete().in('chapter_id', batch);
      await supabase.from('chapter_drugs').delete().in('chapter_id', batch);
      await supabase.from('chapter_nodes').delete().in('chapter_id', batch);
      await supabase.from('chapter_progress').delete().in('chapter_id', batch);
    }
  }

  // 5. Entidades principales
  if (qArr.length > 0) {
    for (const batch of chunk(qArr, 100)) {
      const { error: err } = await supabase.from('questions').delete().in('id', batch);
      if (err) throw new Error(`Error eliminando questions: ${err.message}`);
    }
  }
  if (tArr.length > 0) {
    for (const batch of chunk(tArr, 100)) {
      const { error: err } = await supabase.from('trials').delete().in('id', batch);
      if (err) throw new Error(`Error eliminando trials: ${err.message}`);
    }
  }
  if (fArr.length > 0) {
    for (const batch of chunk(fArr, 100)) {
      const { error: err } = await supabase.from('flashcards').delete().in('id', batch);
      if (err) throw new Error(`Error eliminando flashcards: ${err.message}`);
    }
  }
  if (chArr.length > 0) {
    for (const batch of chunk(chArr, 100)) {
      const { error: err } = await supabase.from('route_chapters').delete().in('id', batch);
      if (err) throw new Error(`Error eliminando route_chapters: ${err.message}`);
    }
  }

  // 6. Trabajos de generación
  if (jArr.length > 0) {
    for (const batch of chunk(jArr, 100)) {
      const { error: err } = await supabase.from('generation_jobs').delete().in('id', batch);
      if (err) throw new Error(`Error eliminando generation_jobs: ${err.message}`);
    }
  }
}

/**
 * Purga un trabajo FIXTURE específico y toda su cadena transitiva
 * (preguntas regeneradas, capítulos, ensayos, checks, review_events y jobs hijos).
 */
export async function purgeJob(
  jobId: string,
  optionsOrClient?: PurgeOptions | SupabaseClient,
  client?: SupabaseClient
): Promise<PurgeResult> {
  let options: PurgeOptions = {};
  let supabaseClient: SupabaseClient | undefined;

  if (optionsOrClient && typeof (optionsOrClient as SupabaseClient).from === 'function') {
    supabaseClient = optionsOrClient as SupabaseClient;
  } else {
    options = (optionsOrClient as PurgeOptions) || {};
    supabaseClient = client;
  }

  const supabase = supabaseClient || createPipelineSupabaseClient();
  const dryRun = Boolean(options.dryRun);

  // Marcar jobs atascados en running (>1h)
  const staleJobsTimedOut = await failStaleRunningJobs(supabase);

  // Construir grafo
  const graph = await buildFixtureGraph({ jobId }, supabase);

  let trialArmsCount = 0;
  if (graph.trialIds.size > 0) {
    const { data: arms } = await supabase
      .from('trial_arms')
      .select('id')
      .in('trial_id', Array.from(graph.trialIds));
    trialArmsCount = arms?.length || 0;
  }

  if (!dryRun) {
    await executeDeletions(graph, supabase);
  }

  return {
    jobId,
    jobIds: Array.from(graph.jobIds),
    purgedQuestions: graph.questionIds.size,
    purgedChapters: graph.chapterIds.size,
    purgedFlashcards: graph.flashcardIds.size,
    purgedTrials: graph.trialIds.size,
    purgedTrialArms: trialArmsCount,
    purgedOptions: graph.optionCount,
    purgedChecks: graph.checkIds.length,
    purgedEvents: graph.eventIds.length,
    purgedJobsCount: graph.jobIds.size,
    purgedJob: graph.jobIds.size > 0,
    staleJobsTimedOut: staleJobsTimedOut.length,
    dryRun,
    details: {
      jobs: Array.from(graph.jobIds),
      questions: graph.questions,
      chapters: graph.chapters,
      trials: graph.trials,
      flashcards: graph.flashcards
    }
  };
}

/**
 * Purga todos los registros FIXTURE de la base de datos siguiendo la cadena completa
 * y eliminando cualquier registro huérfano de pruebas anteriores.
 */
export async function purgeAllFixtures(
  options: PurgeOptions = {},
  client?: SupabaseClient
): Promise<PurgeResult> {
  const supabase = client || createPipelineSupabaseClient();
  const dryRun = Boolean(options.dryRun);

  // 1. Marcar jobs atascados en running (>1h)
  const staleJobsTimedOut = await failStaleRunningJobs(supabase);

  // 2. Construir grafo completo de fixtures
  const graph = await buildFixtureGraph({ allFixtures: true }, supabase);

  let trialArmsCount = 0;
  if (graph.trialIds.size > 0) {
    const { data: arms } = await supabase
      .from('trial_arms')
      .select('id')
      .in('trial_id', Array.from(graph.trialIds));
    trialArmsCount = arms?.length || 0;
  }

  // 3. Ejecutar eliminaciones si no es dry-run
  if (!dryRun) {
    await executeDeletions(graph, supabase);
  }

  return {
    jobIds: Array.from(graph.jobIds),
    purgedQuestions: graph.questionIds.size,
    purgedChapters: graph.chapterIds.size,
    purgedFlashcards: graph.flashcardIds.size,
    purgedTrials: graph.trialIds.size,
    purgedTrialArms: trialArmsCount,
    purgedOptions: graph.optionCount,
    purgedChecks: graph.checkIds.length,
    purgedEvents: graph.eventIds.length,
    purgedJobsCount: graph.jobIds.size,
    purgedJob: graph.jobIds.size > 0,
    staleJobsTimedOut: staleJobsTimedOut.length,
    dryRun,
    details: {
      jobs: Array.from(graph.jobIds),
      questions: graph.questions,
      chapters: graph.chapters,
      trials: graph.trials,
      flashcards: graph.flashcards
    }
  };
}
