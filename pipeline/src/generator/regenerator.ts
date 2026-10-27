import { SupabaseClient } from '@supabase/supabase-js';
import fs from 'node:fs';
import path from 'node:path';
import { createPipelineSupabaseClient } from '../db/supabaseClient';
import { LlmClient } from '../llm/client';
import { loadPrompt, getRepoRoot, loadTiersDefinition } from '../prompts/promptLoader';
import { validateEntity } from '../validate/entityValidator';
import { loadPipelineConfig } from '../config/env';

export interface RegenerateOptions {
  entityType: 'questions' | string;
  id: string;
  note?: string;
  verificationErrors?: string[];
  client?: SupabaseClient;
  llmClient?: LlmClient;
}

export interface RegenerateReport {
  previousId: string;
  newId?: string;
  jobId?: string;
  success: boolean;
  model: string;
  totalTokens: number;
  errors: string[];
}

const STYLE_GUIDE = `
- Español profesional entre pares; se trata de tú al usuario.
- Fármacos por su nombre genérico; siglas establecidas sin expandir (HR, IC, pCR, iDFS, ADC, iTKI).
- Cifras estadísticas completas y exactas según la literatura citada.
- Exactamente 5 opciones A–E, exactamente una correcta, todas con justificación exhaustiva.
- El enunciado debe declarar el escenario y el contexto de recursos (Tier).
`.trim();

export async function regenerateEntity(options: RegenerateOptions): Promise<RegenerateReport> {
  const supabase = options.client || createPipelineSupabaseClient();
  const config = loadPipelineConfig();
  const llm =
    options.llmClient ||
    new LlmClient({
      config: {
        ...config,
        llmModel: config.llmModelRegen
      }
    });
  const entityType = options.entityType;
  const entityId = options.id;

  if (entityType !== 'questions') {
    throw new Error(`Regeneración aún no implementada para la entidad '${entityType}' (solo 'questions' en F3.4).`);
  }

  // 1. Obtener la pieza previa de la base de datos
  const { data: oldQuestion, error: fetchErr } = await supabase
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
      question_options (letter, body, hint, is_correct, explanation)
    `)
    .eq('id', entityId)
    .single();

  if (fetchErr || !oldQuestion) {
    throw new Error(`Pregunta con ID '${entityId}' no encontrada en Supabase: ${fetchErr?.message || 'sin datos'}`);
  }

  // Obtener job previo para heredar scope (ej. is_fixture)
  let isFixture = false;
  if (oldQuestion.generation_job_id) {
    const { data: oldJob } = await supabase
      .from('generation_jobs')
      .select('scope')
      .eq('id', oldQuestion.generation_job_id)
      .maybeSingle();

    if (oldJob?.scope && typeof oldJob.scope === 'object') {
      isFixture = Boolean((oldJob.scope as Record<string, unknown>).is_fixture);
    }
  }

  // Obtener escenario
  const { data: scenario } = await supabase
    .from('scenarios')
    .select('id, slug, name')
    .eq('id', oldQuestion.scenario_id)
    .single();

  // Fuentes autorizadas
  const { data: sources } = await supabase
    .from('content_sources')
    .select('id, name, version, notes')
    .eq('authorized', true);

  const authorizedSourcesText = (sources || [])
    .map((s) => `- ${s.name} (${s.version || 'versión vigente'}): ${s.notes || 'Guía clínica autorizada'}`)
    .join('\n');

  // Determinar prompt_key según kind
  const promptKey = oldQuestion.kind === 'clinical_case' ? 'caso_clinico' : 'pregunta_control';
  const loadedPrompt = loadPrompt(promptKey);

  const contextMap: Record<string, string> = {
    '{{fuentes_autorizadas}}': authorizedSourcesText || 'Fuentes autorizadas vigentes.',
    '{{tabla_tiers}}': loadTiersDefinition(),
    '{{entidades_publicadas}}': 'Entidades previas publicadas del escenario.',
    '{{guia_estilo}}': STYLE_GUIDE
  };
  const compiledPrompt = loadedPrompt.render(contextMap);

  // Armar notas de corrección
  const failureNotes: string[] = [];
  if (options.verificationErrors && options.verificationErrors.length > 0) {
    failureNotes.push('FALLOS DETECTADOS POR EL VERIFICADOR AUTOMÁTICO:\n' + options.verificationErrors.map((e) => `- ${e}`).join('\n'));
  }
  if (options.note) {
    failureNotes.push(`NOTA EDITORIAL / CRÍTICA: ${options.note}`);
  }

  const combinedNotes = failureNotes.join('\n\n') || 'Regeneración solicitada por revisión técnica.';

  // 2. Crear nuevo generation_job con regenerate_of
  const { data: newJob, error: jobErr } = await supabase
    .from('generation_jobs')
    .insert({
      entity_type: 'questions',
      prompt_key: promptKey,
      prompt_version: `v${loadedPrompt.frontmatter.version || 1}`,
      model: loadedPrompt.frontmatter.model_env,
      source_ids: (sources || []).map((s) => s.id),
      status: 'running',
      regenerate_of: oldQuestion.id,
      regenerate_note: combinedNotes,
      scope: {
        scenario_id: oldQuestion.scenario_id,
        scenario_slug: scenario?.slug || '',
        tier: oldQuestion.tier,
        is_fixture: isFixture,
        regenerated_from: oldQuestion.id
      },
      items_created: 0,
      started_at: new Date().toISOString()
    })
    .select('id')
    .single();

  if (jobErr || !newJob) {
    throw new Error(`Error creando generation_job para regeneración: ${jobErr?.message}`);
  }

  const root = getRepoRoot();
  const schemaPath = path.resolve(root, `pipeline/${loadedPrompt.frontmatter.schema}`);
  const schemaContent = fs.existsSync(schemaPath) ? fs.readFileSync(schemaPath, 'utf8') : '';

  // 3. Preparar prompt de regeneración con la pieza previa y las críticas
  const previousItemPayload = {
    stem: oldQuestion.stem,
    tier: oldQuestion.tier,
    competency: oldQuestion.competency,
    difficulty: oldQuestion.difficulty,
    vignette: oldQuestion.vignette,
    vignette_data: oldQuestion.vignette_data,
    options: oldQuestion.question_options,
    rationale: oldQuestion.rationale,
    guideline_ref: oldQuestion.guideline_ref
  };

  const regenInstruction =
    `${compiledPrompt}\n\n` +
    `ESTA ES UNA REGENERACIÓN CORRECTIVA para el escenario '${scenario?.name || 'Escenario'}' (Tier ${oldQuestion.tier}).\n\n` +
    `VERSIÓN ANTERIOR GENERADA QUE DEBE SER CORREGIDA:\n\`\`\`json\n${JSON.stringify(previousItemPayload, null, 2)}\n\`\`\`\n\n` +
    `MOTIVOS DEL RECHAZO / CORRECCIONES REQUERIDAS:\n${combinedNotes}\n\n` +
    `INSTRUCCIÓN ESPECÍFICA:\n` +
    `- Corrige estrictamente todos los motivos señalados.\n` +
    `- La opción correcta debe ser 100% coherente con los recursos disponibles en Tier ${oldQuestion.tier}.\n` +
    `- Cada cifra clínica (HR, IC, p, mediana) citada en la justificación debe ser veraz y demostrable.\n` +
    `- Cita al menos un DOI real verificado.\n\n` +
    `Estructura el JSON obligatoriamente respetando este JSON Schema:\n\`\`\`json\n${schemaContent}\n\`\`\`\n` +
    `IMPORTANTE: En las opciones usa estrictamente el campo 'body' (NO 'text') para el texto de la opción.`;

  const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
    {
      role: 'system',
      content:
        'Eres el motor de regeneración clínica estructurada de OncoTrainer. Corrige minuciosamente la pieza médica según las críticas y genera JSON estrictamente válido.'
    },
    { role: 'user', content: regenInstruction }
  ];

  let attempts = 0;
  const maxRetries = 2;
  let itemValid = false;
  let itemData: Record<string, unknown> = {};
  let totalTokens = 0;
  let reportedModel = '';
  let itemErrors: string[] = [];

  while (attempts <= maxRetries && !itemValid) {
    attempts++;
    const { data, result } = await llm.completeJson<Record<string, unknown>>(messages, {
      temperature: loadedPrompt.frontmatter.temperature ?? 0.2
    });

    reportedModel = result.reportedModel;
    totalTokens += result.usage.totalTokens;
    itemData = data;

    if (itemData.tier === undefined) itemData.tier = oldQuestion.tier;
    if (Array.isArray(itemData.options)) {
      itemData.options = (itemData.options as Array<Record<string, unknown>>).map((opt) => {
        if (opt && typeof opt === 'object') {
          if (opt.text && !opt.body) opt.body = opt.text;
          if (opt.hint === undefined) opt.hint = '';
        }
        return opt;
      });
    }

    if (promptKey === 'pregunta_control') {
      if (itemData.chapter_position === undefined) itemData.chapter_position = 1;
      if (!itemData.notes_for_reviewer) itemData.notes_for_reviewer = 'Regenerado automáticamente';
      if (!itemData.guideline_ref) itemData.guideline_ref = 'Guía clínica vigente';
    }

    const validation = validateEntity(promptKey, itemData);
    if (validation.valid) {
      itemValid = true;
      itemErrors = [];
    } else {
      itemErrors = validation.errors;
      if (attempts <= maxRetries) {
        messages.push({ role: 'assistant', content: JSON.stringify(itemData) });
        messages.push({
          role: 'user',
          content: `La respuesta no cumple las reglas de validación:\n` + validation.errors.map((e) => `- ${e}`).join('\n') + `\nCorrige y devuelve JSON válido.`
        });
      }
    }
  }

  if (!itemValid) {
    await supabase.from('generation_jobs').update({
      status: 'failed',
      model: reportedModel,
      error: `Validación fallida tras ${attempts} intentos: ${itemErrors.join('; ')}`,
      finished_at: new Date().toISOString()
    }).eq('id', newJob.id);

    return {
      previousId: oldQuestion.id,
      success: false,
      jobId: newJob.id,
      model: reportedModel,
      totalTokens,
      errors: itemErrors
    };
  }

  // 4. Insertar la nueva pieza reemplazante en draft_ai
  const isCase = oldQuestion.kind === 'clinical_case';
  let finalRationale = String(itemData.rationale || oldQuestion.rationale);
  const trialDois = Array.isArray(itemData.trial_dois) ? (itemData.trial_dois as string[]) : [];
  for (const d of trialDois) {
    if (!finalRationale.includes(d)) {
      finalRationale += ` (DOI: ${d})`;
    }
  }

  const { data: insertedQ, error: insertErr } = await supabase
    .from('questions')
    .insert({
      kind: oldQuestion.kind,
      scenario_id: oldQuestion.scenario_id,
      chapter_id: oldQuestion.chapter_id,
      tier: Number(itemData.tier || oldQuestion.tier),
      competency: (itemData.competency as string) || oldQuestion.competency,
      difficulty: Number(itemData.difficulty || oldQuestion.difficulty),
      title: (itemData.title as string) || String(itemData.stem).slice(0, 80),
      vignette: (itemData.vignette as string) || (isCase ? oldQuestion.vignette : null),
      vignette_data: (itemData.vignette_data as unknown[]) || oldQuestion.vignette_data || [],
      stem: String(itemData.stem),
      rationale: finalRationale,
      guideline_ref: (itemData.guideline_ref as string) || oldQuestion.guideline_ref,
      status: 'draft_ai',
      version: oldQuestion.version + 1,
      origin: 'ai',
      generation_job_id: newJob.id
    })
    .select('id')
    .single();

  if (insertErr || !insertedQ) {
    throw new Error(`Error insertando pregunta regenerada: ${insertErr?.message}`);
  }

  // Vincular en question_trials si el ensayo ya existe en trials
  for (const d of trialDois) {
    const { data: matchedTrial } = await supabase
      .from('trials')
      .select('id')
      .eq('doi', d)
      .maybeSingle();

    if (matchedTrial) {
      await supabase.from('question_trials').insert({
        question_id: insertedQ.id,
        trial_id: matchedTrial.id
      });
    }
  }

  // Insertar opciones
  const optionsList = (itemData.options as Array<Record<string, unknown>>) || [];
  const optionsToInsert = optionsList.map((opt) => ({
    question_id: insertedQ.id,
    letter: String(opt.letter),
    body: String(opt.body),
    hint: (opt.hint as string) || null,
    is_correct: Boolean(opt.is_correct),
    explanation: String(opt.explanation)
  }));
  await supabase.from('question_options').insert(optionsToInsert);

  // 5. Marcar la pieza anterior como rejected con evento en review_events
  await supabase
    .from('questions')
    .update({
      status: 'rejected',
      review_note: combinedNotes
    })
    .eq('id', oldQuestion.id);

  await supabase.from('review_events').insert({
    entity_type: 'questions',
    entity_id: oldQuestion.id,
    version: oldQuestion.version,
    from_status: oldQuestion.status,
    to_status: 'rejected',
    note: `Reemplazada por regeneración (${insertedQ.id}): ${combinedNotes}`
  });

  // Marcar job como done
  await supabase
    .from('generation_jobs')
    .update({
      status: 'done',
      model: reportedModel,
      items_created: 1,
      finished_at: new Date().toISOString()
    })
    .eq('id', newJob.id);

  return {
    previousId: oldQuestion.id,
    newId: insertedQ.id,
    jobId: newJob.id,
    success: true,
    model: reportedModel,
    totalTokens,
    errors: []
  };
}

export async function regeneratePending(
  client?: SupabaseClient,
  limit = 50
): Promise<RegenerateReport[]> {
  const supabase = client || createPipelineSupabaseClient();
  const { data: pending, error } = await supabase
    .from('questions')
    .select('id, review_note')
    .eq('status', 'changes_requested')
    .limit(limit);

  if (error) {
    throw new Error(`Error consultando piezas pendientes: ${error.message}`);
  }

  const reports: RegenerateReport[] = [];
  for (const q of pending || []) {
    const rep = await regenerateEntity({
      entityType: 'questions',
      id: q.id,
      note: q.review_note || undefined,
      client: supabase
    });
    reports.push(rep);
  }
  return reports;
}
