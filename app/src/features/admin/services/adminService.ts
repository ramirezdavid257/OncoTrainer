import { supabase } from '../../../lib/supabase';
import type { Database } from '../../../lib/database.types';

export type ReviewQueueItem = Database['public']['Views']['review_queue']['Row'];
export type ContentPipelineSummaryItem = Database['public']['Views']['content_pipeline_summary']['Row'];
export type VerificationCheckRow = Database['public']['Tables']['verification_checks']['Row'];
export type ReviewEventRow = Database['public']['Tables']['review_events']['Row'];
export type ContentSourceRow = Database['public']['Tables']['content_sources']['Row'];

export interface ContentSourceWithStats extends ContentSourceRow {
  dependentPiecesCount: number;
  scenarioNames: string[];
}

export interface QuestionDetail {
  id: string;
  kind: 'clinical_case' | 'chapter_check' | string;
  scenario_id: string;
  chapter_id: string | null;
  tier: number;
  competency: string;
  difficulty: number;
  title: string | null;
  vignette: string | null;
  vignette_data: unknown;
  stem: string;
  rationale: string;
  guideline_ref: string | null;
  status: Database['public']['Enums']['content_status'];
  version: number;
  molecular_subtypes?: string[] | null;
  origin: Database['public']['Enums']['content_origin'];
  generation_job_id: string | null;
  review_note: string | null;
  question_options: Array<{
    letter: string;
    body: string;
    hint: string | null;
    is_correct: boolean;
    explanation: string;
  }>;
  trials?: Array<{
    id: string;
    acronym: string;
    name: string;
    doi: string;
    status: string;
  }>;
  generation_job?: {
    model: string;
    prompt_version: string;
    scope: unknown;
    created_at: string;
  } | null;
}

export interface TrialDetail {
  id: string;
  acronym: string;
  title: string;
  year: number;
  phase: string | null;
  n: number | null;
  population: string | null;
  design: string | null;
  primary_endpoint: string | null;
  hr: number | null;
  ci_low: number | null;
  ci_high: number | null;
  ci_level?: number;
  p_value: string | null;
  key_results: string | null;
  practice_change: string | null;
  citation: string | null;
  doi: string;
  pmid: string | null;
  doi_verified: boolean;
  abstract_snapshot: string | null;
  status: Database['public']['Enums']['content_status'];
  version: number;
  molecular_subtypes?: string[];
  review_note: string | null;
  trial_arms: Array<{
    id: string;
    label: string;
    description: string;
    is_control: boolean;
    sort: number;
  }>;
  generation_job?: {
    model: string;
    prompt_version: string;
    created_at: string;
  } | null;
}

export interface FlashcardDetail {
  id: string;
  front: string;
  back: string;
  detail: string | null;
  deck: string;
  status: Database['public']['Enums']['content_status'];
  version: number;
  molecular_subtypes?: string[];
  review_note: string | null;
}

export function mapPublishError(err: Error | { message?: string }): string {
  const msg = err.message || '';
  if (msg.includes('necesita 5 opciones y 1 correcta')) {
    return 'No se puede publicar: La pregunta debe contener exactamente 5 opciones y 1 marcada como correcta.';
  }
  if (msg.includes('necesita al menos un ensayo publicado como evidencia')) {
    return 'No se puede publicar: La pregunta requiere al menos un ensayo clínico publicado como evidencia de respaldo.';
  }
  if (msg.includes('sin DOI verificado') || msg.includes('doi_verified = true')) {
    return 'No se puede publicar: El ensayo clínico citado debe tener su DOI verificado (doi_verified = true).';
  }
  if (msg.includes('violates row-level security policy')) {
    return 'Permisos insuficientes: Solo un usuario con rol de Editor puede publicar contenido clínico.';
  }
  return `Error de validación al publicar: ${msg}`;
}

export const adminService = {
  async fetchPipelineSummary(): Promise<ContentPipelineSummaryItem[]> {
    const { data, error } = await supabase.from('content_pipeline_summary').select('*');
    if (error) throw new Error(`Error cargando resumen del pipeline: ${error.message}`);
    return data || [];
  },

  async fetchReviewQueue(filters: {
    entityType?: string;
    scenarioId?: string;
    status?: string;
    publicationMode?: string;
  }): Promise<ReviewQueueItem[]> {
    let query = supabase.from('review_queue').select('*');

    if (filters.entityType && filters.entityType !== 'all') {
      query = query.eq('entity_type', filters.entityType);
    }
    if (filters.scenarioId && filters.scenarioId !== 'all') {
      query = query.eq('scenario_id', filters.scenarioId);
    }
    if (filters.status && filters.status !== 'all') {
      query = query.eq('status', filters.status as Database['public']['Enums']['content_status']);
    }
    if (filters.publicationMode && filters.publicationMode !== 'all') {
      query = query.eq('publication_mode', filters.publicationMode);
    }

    const { data, error } = await query.order('entity_sort', { ascending: true }).order('updated_at', { ascending: false });
    if (error) throw new Error(`Error cargando cola de revisión: ${error.message}`);

    const baseItems: ReviewQueueItem[] = (data || []) as ReviewQueueItem[];

    // Incluir piezas en draft_ai editadas en la mesa para que no desaparezcan tras guardar
    if (!filters.status || filters.status === 'all' || filters.status === 'draft_ai') {
      if (!filters.entityType || filters.entityType === 'all' || filters.entityType === 'questions') {
        let qQuery = supabase
          .from('questions')
          .select('id, title, stem, status, version, origin, scenario_id, updated_at, review_note')
          .eq('status', 'draft_ai')
          .like('review_note', '%Editado en mesa%');

        if (filters.scenarioId && filters.scenarioId !== 'all') {
          qQuery = qQuery.eq('scenario_id', filters.scenarioId);
        }

        const { data: editedQ } = await qQuery;
        for (const eq of editedQ || []) {
          if (!baseItems.some((bi) => bi.id === eq.id)) {
            baseItems.push({
              entity_type: 'questions',
              id: eq.id,
              label: eq.title || (eq.stem ? eq.stem.slice(0, 140) : eq.id),
              status: 'draft_ai',
              version: eq.version,
              origin: eq.origin,
              scenario_id: eq.scenario_id,
              updated_at: eq.updated_at,
              review_note: eq.review_note,
              entity_label: 'Casos y preguntas',
              entity_sort: 1,
              blocking_checks: 0,
              warnings: 0,
              publication_mode: null
            });
          }
        }
      }

      if (!filters.entityType || filters.entityType === 'all' || filters.entityType === 'trials') {
        const { data: editedT } = await supabase
          .from('trials')
          .select('id, acronym, year, status, version, origin, updated_at, review_note')
          .eq('status', 'draft_ai')
          .like('review_note', '%Editado en mesa%');

        for (const et of editedT || []) {
          if (!baseItems.some((bi) => bi.id === et.id)) {
            baseItems.push({
              entity_type: 'trials',
              id: et.id,
              label: `${et.acronym || 'Ensayo'} (${et.year || ''})`,
              status: 'draft_ai',
              version: et.version,
              origin: et.origin,
              scenario_id: null,
              updated_at: et.updated_at,
              review_note: et.review_note,
              entity_label: 'Ensayos clínicos',
              entity_sort: 3,
              blocking_checks: 0,
              warnings: 0,
              publication_mode: null
            });
          }
        }
      }
    }

    return baseItems;
  },

  async fetchScenarios(): Promise<Array<{ id: string; slug: string; name: string }>> {
    const { data, error } = await supabase.from('scenarios').select('id, slug, name').order('name');
    if (error) throw new Error(`Error cargando escenarios: ${error.message}`);
    return data || [];
  },

  async fetchQuestionDetail(id: string): Promise<QuestionDetail> {
    const { data: q, error: qErr } = await supabase
      .from('questions')
      .select(`
        id, kind, scenario_id, chapter_id, tier, competency, difficulty,
        title, vignette, vignette_data, stem, rationale, guideline_ref,
        status, version, origin, generation_job_id, review_note, molecular_subtypes,
        question_options(letter, body, hint, is_correct, explanation)
      `)
      .eq('id', id)
      .single();

    if (qErr || !q) throw new Error(`Error cargando pregunta ${id}: ${qErr?.message || 'no encontrada'}`);

    // Ensayos vinculados
    const { data: qTrials } = await supabase
      .from('question_trials')
      .select('trial_id, trials(id, acronym, title, doi, status)')
      .eq('question_id', id);

    const trialsList = (qTrials || [])
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .map((item: any) => item.trials)
      .filter(Boolean);

    // Datos del trabajo de generación
    let genJob = null;
    if (q.generation_job_id) {
      const { data: job } = await supabase
        .from('generation_jobs')
        .select('model, prompt_version, scope, created_at')
        .eq('id', q.generation_job_id)
        .maybeSingle();
      genJob = job;
    }

    return {
      ...q,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      question_options: ((q.question_options as any[]) || []).sort((a, b) => a.letter.localeCompare(b.letter)),
      trials: trialsList,
      generation_job: genJob
    };
  },

  async fetchTrialDetail(id: string): Promise<TrialDetail> {
    const { data: t, error: tErr } = await supabase
      .from('trials')
      .select(`
        id, acronym, title, year, phase, n, population, design, primary_endpoint,
        hr, ci_low, ci_high, ci_level, p_value, key_results, practice_change, citation,
        doi, pmid, doi_verified, abstract_snapshot, status, version, review_note,
        generation_job_id,
        trial_arms(id, label, description, is_control, sort)
      `)
      .eq('id', id)
      .single();

    if (tErr || !t) throw new Error(`Error cargando ensayo ${id}: ${tErr?.message || 'no encontrado'}`);

    let genJob = null;
    if (t.generation_job_id) {
      const { data: job } = await supabase
        .from('generation_jobs')
        .select('model, prompt_version, created_at')
        .eq('id', t.generation_job_id)
        .maybeSingle();
      genJob = job;
    }

    return {
      ...t,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      trial_arms: ((t.trial_arms as any[]) || []).sort((a, b) => a.sort - b.sort),
      generation_job: genJob
    };
  },

  async fetchFlashcardDetail(id: string): Promise<FlashcardDetail> {
    const { data, error } = await supabase
      .from('flashcards')
      .select('id, front, back, detail, deck, status, version, review_note')
      .eq('id', id)
      .single();

    if (error || !data) throw new Error(`Error cargando flashcard: ${error?.message || 'no encontrada'}`);
    return data;
  },

  async fetchVerificationChecks(entityType: string, entityId: string, version: number): Promise<VerificationCheckRow[]> {
    const { data, error } = await supabase
      .from('verification_checks')
      .select('*')
      .eq('entity_type', entityType)
      .eq('entity_id', entityId)
      .eq('version', version)
      .order('id', { ascending: true });

    if (error) throw new Error(`Error cargando verificaciones: ${error.message}`);
    return data || [];
  },

  async fetchReviewEvents(entityType: string, entityId: string): Promise<ReviewEventRow[]> {
    const { data, error } = await supabase
      .from('review_events')
      .select('*')
      .eq('entity_type', entityType)
      .eq('entity_id', entityId)
      .order('created_at', { ascending: false });

    if (error) throw new Error(`Error cargando bitácora de revisión: ${error.message}`);
    return data || [];
  },

  async approveAndPublish(entityType: string, id: string): Promise<void> {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabase.from(entityType as any) as any)
      .update({ status: 'published' })
      .eq('id', id);

    if (error) {
      throw new Error(mapPublishError(error));
    }
  },

  async requestRegeneration(entityType: string, id: string, note: string): Promise<void> {
    const { data: userData } = await supabase.auth.getUser();
    const actorId = userData?.user?.id || null;

    // Obtener estado y versión previos
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data: current } = await (supabase.from(entityType as any) as any)
      .select('status, version')
      .eq('id', id)
      .maybeSingle();

    const oldStatus = current?.status;
    const version = current?.version || 1;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabase.from(entityType as any) as any)
      .update({
        status: 'changes_requested',
        review_note: note,
        reviewed_by: actorId,
        reviewed_at: new Date().toISOString()
      })
      .eq('id', id);

    if (error) throw new Error(`Error marcando para regeneración: ${error.message}`);

    // Si el estado ya era 'changes_requested', el trigger de la base no dispara
    // (porque new.status = old.status). Registramos explícitamente en review_events
    // para que quede el pedido humano con su actor y nota.
    if (oldStatus === 'changes_requested') {
      await supabase.from('review_events').insert({
        entity_type: entityType,
        entity_id: id,
        version: version,
        from_status: 'changes_requested',
        to_status: 'changes_requested',
        actor: actorId,
        note: note
      });
    }
  },

  async rejectPiece(entityType: string, id: string, note?: string): Promise<void> {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabase.from(entityType as any) as any)
      .update({
        status: 'rejected',
        review_note: note || 'Rechazado en mesa de revisión'
      })
      .eq('id', id);

    if (error) throw new Error(`Error rechazando pieza: ${error.message}`);
  },

  async updateQuestionContent(
    id: string,
    payload: {
      stem?: string;
      title?: string;
      rationale?: string;
      guideline_ref?: string;
      vignette?: string;
    },
    options?: Array<{ letter: string; body: string; hint?: string | null; is_correct?: boolean; explanation?: string }>
  ): Promise<void> {
    const { data: userData } = await supabase.auth.getUser();
    const actorId = userData?.user?.id || null;

    // Obtener estado y versión previos para la bitácora
    const { data: prevQ } = await supabase
      .from('questions')
      .select('status, version')
      .eq('id', id)
      .maybeSingle();

    const prevStatus = prevQ?.status || null;
    const prevVersion = prevQ?.version || 1;

    // Al guardar una edición en la mesa, la pieza vuelve a draft_ai para invalidar la verificación previa
    // y fija human_edited_at para que quede excluida de cualquier autopublicación
    const updatePayload = {
      ...payload,
      status: 'draft_ai' as const,
      review_note: 'Editado en mesa de revisión. Pendiente de verificar tras edición.',
      reviewed_by: actorId,
      human_edited_at: new Date().toISOString()
    };

    const { error: qErr } = await supabase.from('questions').update(updatePayload).eq('id', id);
    if (qErr) throw new Error(`Error actualizando pregunta: ${qErr.message}`);

    // Registrar explícitamente en review_events la edición humana
    await supabase.from('review_events').insert({
      entity_type: 'questions',
      entity_id: id,
      version: prevVersion,
      from_status: prevStatus,
      to_status: 'draft_ai',
      actor: actorId,
      note: 'Edición en línea realizada por el revisor desde la mesa de revisión.'
    });

    if (options && options.length > 0) {
      for (const opt of options) {
        const { error: optErr } = await supabase
          .from('question_options')
          .update({
            body: opt.body,
            hint: opt.hint ?? null,
            is_correct: opt.is_correct ?? false,
            explanation: opt.explanation || ''
          })
          .eq('question_id', id)
          .eq('letter', opt.letter);
        if (optErr) throw new Error(`Error actualizando opción: ${optErr.message}`);
      }
    }
  },

  async updateTrialContent(
    id: string,
    payload: Partial<{
      acronym: string;
      title: string;
      year: number;
      key_results: string;
      practice_change: string;
      citation: string;
      doi: string;
      pmid: string;
      doi_verified: boolean;
      population: string;
      design: string;
      primary_endpoint: string;
      hr: number | null;
      ci_low: number | null;
      ci_high: number | null;
      ci_level: number;
      p_value: string;
    }>
  ): Promise<void> {
    const { data: userData } = await supabase.auth.getUser();
    const actorId = userData?.user?.id || null;

    // Obtener estado y versión previos para la bitácora
    const { data: prevT } = await supabase
      .from('trials')
      .select('status, version')
      .eq('id', id)
      .maybeSingle();

    const prevStatus = prevT?.status || null;
    const prevVersion = prevT?.version || 1;

    // Al guardar una edición en la mesa, el ensayo vuelve a draft_ai para invalidar la verificación previa
    const updatePayload = {
      ...payload,
      status: 'draft_ai' as const,
      review_note: 'Editado en mesa de revisión. Pendiente de verificar tras edición.',
      reviewed_by: actorId
    };

    const { error } = await supabase.from('trials').update(updatePayload).eq('id', id);
    if (error) throw new Error(`Error actualizando ensayo: ${error.message}`);

    // Registrar explícitamente en review_events la edición humana
    await supabase.from('review_events').insert({
      entity_type: 'trials',
      entity_id: id,
      version: prevVersion,
      from_status: prevStatus,
      to_status: 'draft_ai',
      actor: actorId,
      note: 'Edición en línea realizada por el revisor desde la mesa de revisión.'
    });
  },

  async fetchContentSources(): Promise<ContentSourceWithStats[]> {
    const { data: sources, error } = await supabase
      .from('content_sources')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw new Error(`Error cargando fuentes de contenido: ${error.message}`);
    if (!sources || sources.length === 0) return [];

    // Cargar jobs para asociar fuentes con piezas generadas y escenarios
    const { data: jobs } = await supabase
      .from('generation_jobs')
      .select('id, source_ids, scope, items_created');

    const { data: scenarios } = await supabase
      .from('scenarios')
      .select('id, name');

    const scenarioMap = new Map<string, string>();
    (scenarios || []).forEach((s) => scenarioMap.set(s.id, s.name));

    return sources.map((src) => {
      let count = 0;
      const matchedScenarioNames = new Set<string>();

      (jobs || []).forEach((j) => {
        const sourceIds: string[] = Array.isArray(j.source_ids) ? j.source_ids : [];
        if (sourceIds.includes(src.id)) {
          count += j.items_created || 0;
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const scId = (j.scope as any)?.scenario_id;
          if (scId && scenarioMap.has(scId)) {
            matchedScenarioNames.add(scenarioMap.get(scId)!);
          }
        }
      });

      return {
        ...src,
        dependentPiecesCount: count,
        scenarioNames: Array.from(matchedScenarioNames)
      };
    });
  },

  async toggleSourceAuthorization(id: string, authorized: boolean): Promise<void> {
    const { error } = await supabase
      .from('content_sources')
      .update({ authorized })
      .eq('id', id);

    if (error) throw new Error(`Error modificando autorización de fuente: ${error.message}`);
  }
};
