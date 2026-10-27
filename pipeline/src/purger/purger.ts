import { SupabaseClient } from '@supabase/supabase-js';
import { createPipelineSupabaseClient } from '../db/supabaseClient';

export interface PurgeReport {
  jobId: string;
  isFixture: boolean;
  purgedQuestions: number;
  purgedChapters: number;
  purgedFlashcards: number;
  purgedJob: boolean;
}

export async function purgeJob(
  jobId: string,
  client?: SupabaseClient
): Promise<PurgeReport> {
  const supabase = client || createPipelineSupabaseClient();

  // 1. Obtener el generation_job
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

  // 2. Eliminar preguntas asociadas (question_options se eliminan en cascada según la migración 0004)
  const { data: delQ, error: qErr } = await supabase
    .from('questions')
    .delete()
    .eq('generation_job_id', jobId)
    .select('id');

  if (qErr) {
    throw new Error(`Error purgando preguntas del job '${jobId}': ${qErr.message}`);
  }

  // 3. Eliminar capítulos de ruta creados por este job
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

  // 5. Eliminar el generation_job
  const { error: delJobErr } = await supabase.from('generation_jobs').delete().eq('id', jobId);
  if (delJobErr) {
    throw new Error(`Error eliminando el job '${jobId}': ${delJobErr.message}`);
  }

  return {
    jobId,
    isFixture: true,
    purgedQuestions: delQ?.length ?? 0,
    purgedChapters: delCh?.length ?? 0,
    purgedFlashcards: delF?.length ?? 0,
    purgedJob: true
  };
}
