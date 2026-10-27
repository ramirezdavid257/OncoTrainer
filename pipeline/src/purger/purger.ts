import { SupabaseClient } from '@supabase/supabase-js';
import { createPipelineSupabaseClient } from '../db/supabaseClient';

export interface PurgeResult {
  jobId: string;
  purgedQuestions: number;
  purgedChapters: number;
  purgedFlashcards: number;
  purgedTrials: number;
  purgedJob: boolean;
}

export async function purgeJob(
  jobId: string,
  client?: SupabaseClient
): Promise<PurgeResult> {
  const supabase = client || createPipelineSupabaseClient();

  // 1. Verificar que el job existe y tiene scope.is_fixture === true
  const { data: job, error: jobErr } = await supabase
    .from('generation_jobs')
    .select('id, scope')
    .eq('id', jobId)
    .maybeSingle();

  if (jobErr || !job) {
    throw new Error(`Trabajo de generación '${jobId}' no encontrado: ${jobErr?.message || 'sin resultados'}`);
  }

  const scope = (job.scope as Record<string, unknown>) || {};
  const isFixture = scope.is_fixture === true;

  if (!isFixture) {
    throw new Error(
      `Seguridad: El trabajo de generación '${jobId}' NO está marcado como FIXTURE (is_fixture: true). ` +
        `El comando purge solo puede eliminar datos de prueba FIXTURE para proteger el contenido clínico real.`
    );
  }

  // 2. Eliminar preguntas asociadas al job
  const { data: delQ, error: qErr } = await supabase
    .from('questions')
    .delete()
    .eq('generation_job_id', jobId)
    .select('id');

  if (qErr) {
    throw new Error(`Error purgando preguntas del job '${jobId}': ${qErr.message}`);
  }

  // Limpiar verification_checks y review_events de las preguntas eliminadas
  if (delQ && delQ.length > 0) {
    const qIds = delQ.map((q) => q.id);
    await supabase.from('verification_checks').delete().in('entity_id', qIds);
    await supabase.from('review_events').delete().in('entity_id', qIds);
  }

  // 3. Eliminar capítulos de ruta creados por este job
  // Para no violar la restricción questions_check (kind = 'chapter_check' exige chapter_id not null),
  // se eliminan primero las preguntas que aún referencien estos capítulos
  const { data: chList } = await supabase
    .from('route_chapters')
    .select('id')
    .eq('generation_job_id', jobId);

  if (chList && chList.length > 0) {
    const chIds = chList.map((c) => c.id);
    const { data: lingeringQ } = await supabase
      .from('questions')
      .select('id')
      .in('chapter_id', chIds);

    if (lingeringQ && lingeringQ.length > 0) {
      const lqIds = lingeringQ.map((q) => q.id);
      await supabase.from('verification_checks').delete().in('entity_id', lqIds);
      await supabase.from('review_events').delete().in('entity_id', lqIds);
      await supabase.from('questions').delete().in('id', lqIds);
    }
  }

  const { data: delCh, error: chErr } = await supabase
    .from('route_chapters')
    .delete()
    .eq('generation_job_id', jobId)
    .select('id');

  if (chErr) {
    throw new Error(`Error purgando capítulos del job '${jobId}': ${chErr.message}`);
  }

  // 4. Eliminar flashcards creadas por este job
  const { data: delF, error: fErr } = await supabase
    .from('flashcards')
    .delete()
    .eq('generation_job_id', jobId)
    .select('id');

  if (fErr) {
    throw new Error(`Error purgando flashcards del job '${jobId}': ${fErr.message}`);
  }

  // 5. Eliminar ensayos creados por este job
  const { data: delT, error: tErr } = await supabase
    .from('trials')
    .delete()
    .eq('generation_job_id', jobId)
    .select('id');

  if (tErr) {
    throw new Error(`Error purgando ensayos del job '${jobId}': ${tErr.message}`);
  }

  if (delT && delT.length > 0) {
    const tIds = delT.map((t) => t.id);
    await supabase.from('verification_checks').delete().in('entity_id', tIds);
    await supabase.from('review_events').delete().in('entity_id', tIds);
  }

  // 6. Eliminar el generation_job
  const { error: delJobErr } = await supabase.from('generation_jobs').delete().eq('id', jobId);
  if (delJobErr) {
    throw new Error(`Error eliminando generation_job '${jobId}': ${delJobErr.message}`);
  }

  return {
    jobId,
    purgedQuestions: (delQ?.length ?? 0),
    purgedChapters: delCh?.length ?? 0,
    purgedFlashcards: delF?.length ?? 0,
    purgedTrials: delT?.length ?? 0,
    purgedJob: true
  };
}
