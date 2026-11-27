import { supabase } from '../../../lib/supabase';
import type { Database } from '../../../lib/database.types';

export type QuestionPublicRow = Database['public']['Views']['questions_public']['Row'];
export type QuestionOptionPublicRow = Database['public']['Views']['question_options_public']['Row'];

export interface QuestionWithPublicOptions {
  question: QuestionPublicRow;
  options: QuestionOptionPublicRow[];
}

export interface AnswerResult {
  is_correct: boolean;
  correct_letter: string;
  xp_awarded: number;
  real_outcome: string | null;
}

export interface QuestionFeedback {
  question_id: string;
  version: number;
  rationale: string;
  guideline_ref: string | null;
  real_outcome: string | null;
  options: Array<{
    letter: string;
    body: string;
    is_correct: boolean;
    explanation: string;
  }>;
  trials: Array<{
    id: string;
    acronym: string;
    year: number;
    doi: string;
    citation: string | null;
  }>;
}

export interface ScenarioWithCounts {
  id: string;
  slug: string;
  name: string;
  pathologyId: string;
  pathologyName: string;
  blockId: string;
  blockName: string;
  molecular_subtypes?: string[];
  publishedQuestionsCount: number;
  publishedCountBySubtype?: Record<string, number | undefined>;
}

export interface BlockTaxonomy {
  id: string;
  name: string;
  slug: string;
  pathologies: Array<{
    id: string;
    name: string;
    slug: string;
    scenarios: ScenarioWithCounts[];
  }>;
}

export const practiceService = {
  /**
   * Obtiene la taxonomía de bloques, patologías y escenarios con el recuento
   * de preguntas publicadas disponibles (solo status = 'published' vía questions_public).
   */
  async fetchTaxonomyWithQuestionCounts(): Promise<BlockTaxonomy[]> {
    // 1. Obtener todas las preguntas públicas para contar por escenario y por subtipo molecular
    const { data: questions, error: qErr } = await supabase
      .from('questions_public')
      .select('id, scenario_id, molecular_subtypes');

    if (qErr) throw new Error(`Error cargando preguntas públicas: ${qErr.message}`);

    const countsByScenario = new Map<string, number>();
    const countsByScenarioSubtype = new Map<string, Map<string, number>>();

    (questions || []).forEach((q) => {
      if (q.scenario_id) {
        countsByScenario.set(q.scenario_id, (countsByScenario.get(q.scenario_id) || 0) + 1);

        if (Array.isArray(q.molecular_subtypes)) {
          if (!countsByScenarioSubtype.has(q.scenario_id)) {
            countsByScenarioSubtype.set(q.scenario_id, new Map());
          }
          const subMap = countsByScenarioSubtype.get(q.scenario_id)!;
          for (const st of q.molecular_subtypes) {
            subMap.set(st, (subMap.get(st) || 0) + 1);
          }
        }
      }
    });

    // 2. Obtener bloques, patologías y escenarios
    const [blocksRes, pathsRes, scensRes] = await Promise.all([
      supabase.from('blocks').select('id, name, slug, sort').order('sort'),
      supabase.from('pathologies').select('id, block_id, name, slug, sort').order('sort'),
      supabase.from('scenarios').select('id, pathology_id, name, slug, sort, molecular_subtypes').order('sort')
    ]);

    if (blocksRes.error) throw new Error(`Error cargando bloques: ${blocksRes.error.message}`);
    if (pathsRes.error) throw new Error(`Error cargando patologías: ${pathsRes.error.message}`);
    if (scensRes.error) throw new Error(`Error cargando escenarios: ${scensRes.error.message}`);

    const blocks = blocksRes.data || [];
    const pathologies = pathsRes.data || [];
    const scenarios = scensRes.data || [];

    // Estructurar árbol jerárquico
    return blocks.map((b) => {
      const blockPaths = pathologies.filter((p) => p.block_id === b.id);
      return {
        id: b.id,
        name: b.name,
        slug: b.slug,
        pathologies: blockPaths.map((p) => {
          const pathScens = scenarios.filter((s) => s.pathology_id === p.id);
          return {
            id: p.id,
            name: p.name,
            slug: p.slug,
            scenarios: pathScens.map((s) => {
              const subMap = countsByScenarioSubtype.get(s.id);
              const publishedCountBySubtype: Record<string, number> = {};
              if (subMap) {
                for (const [st, cnt] of subMap.entries()) {
                  publishedCountBySubtype[st] = cnt;
                }
              }

              return {
                id: s.id,
                slug: s.slug,
                name: s.name,
                pathologyId: p.id,
                pathologyName: p.name,
                blockId: b.id,
                blockName: b.name,
                molecular_subtypes: (s.molecular_subtypes as string[]) || [],
                publishedQuestionsCount: countsByScenario.get(s.id) || 0,
                publishedCountBySubtype
              };
            })
          };
        })
      };
    });
  },

  /**
   * Carga preguntas públicas y sus opciones públicas para un escenario determinado.
   * Admite filtrado opcional por subtipo molecular si se especifica.
   * La respuesta correcta y justificación NUNCA se reciben en esta llamada.
   */
  async fetchQuestionsForScenario(
    scenarioId: string,
    limit = 25,
    subtypeFilter?: string
  ): Promise<QuestionWithPublicOptions[]> {
    let query = supabase
      .from('questions_public')
      .select('*')
      .eq('scenario_id', scenarioId);

    if (subtypeFilter && subtypeFilter !== 'all') {
      query = query.contains('molecular_subtypes', [subtypeFilter]);
    }

    let { data: questions, error: qErr } = await query.limit(limit);

    // Fallback: si con el filtro específico de subtipo no hay casos disponibles,
    // recuperar todos los casos publicados del escenario para no bloquear la práctica.
    if (!qErr && (!questions || questions.length === 0) && subtypeFilter && subtypeFilter !== 'all') {
      const fallback = await supabase
        .from('questions_public')
        .select('*')
        .eq('scenario_id', scenarioId)
        .limit(limit);
      questions = fallback.data;
      qErr = fallback.error;
    }

    if (qErr) throw new Error(`Error cargando preguntas: ${qErr.message}`);
    if (!questions || questions.length === 0) return [];

    const questionIds = questions.map((q) => q.id).filter(Boolean) as string[];

    const { data: options, error: optErr } = await supabase
      .from('question_options_public')
      .select('*')
      .in('question_id', questionIds);

    if (optErr) throw new Error(`Error cargando opciones: ${optErr.message}`);

    const optionsByQuestion = new Map<string, QuestionOptionPublicRow[]>();
    (options || []).forEach((opt) => {
      if (opt.question_id) {
        const list = optionsByQuestion.get(opt.question_id) || [];
        list.push(opt);
        optionsByQuestion.set(opt.question_id, list);
      }
    });

    return questions.map((q) => ({
      question: q,
      options: (optionsByQuestion.get(q.id!) || []).sort((a, b) =>
        (a.letter || '').localeCompare(b.letter || '')
      )
    }));
  },

  /**
   * Envía la respuesta elegida por el residente a la función RPC answer_question.
   */
  async submitAnswer(
    questionId: string,
    letter: string,
    mode: 'study' | 'exam' | 'chapter',
    sessionId?: string,
    timeMs?: number
  ): Promise<AnswerResult> {
    const { data, error } = await supabase.rpc('answer_question', {
      p_question_id: questionId,
      p_letter: letter,
      p_mode: mode,
      p_session_id: sessionId || undefined,
      p_time_ms: timeMs ?? undefined
    });

    if (error) throw new Error(`Error al registrar respuesta: ${error.message}`);
    const row = data?.[0];
    if (!row) throw new Error('Respuesta no devuelta por el servidor');

    return {
      is_correct: Boolean(row.is_correct),
      correct_letter: row.correct_letter || '',
      xp_awarded: row.xp_awarded || 0,
      real_outcome: row.real_outcome || null
    };
  },

  /**
   * Obtiene la justificación clínica, desglose de opciones y ensayos citados
   * una vez que la pregunta ha sido respondida en la base de datos.
   */
  async fetchQuestionFeedback(questionId: string): Promise<QuestionFeedback> {
    const { data, error } = await supabase.rpc('get_question_feedback', {
      p_question_id: questionId
    });

    if (error) throw new Error(`Error obteniendo retroalimentación: ${error.message}`);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return data as any;
  },

  /**
   * Registra la intención de apelación de una pregunta publicada en appeals_intent.
   */
  async recordAppealIntent(questionId: string, note?: string): Promise<void> {
    const { data: authData } = await supabase.auth.getUser();
    const user = authData?.user;

    const { error } = await supabase.from('appeals_intent').insert({
      question_id: questionId,
      user_id: user?.id || null,
      note: note || 'Apelación registrada desde la vista de práctica'
    });

    if (error) {
      console.warn('Error registrando appeals_intent:', error.message);
    }
  }
};
