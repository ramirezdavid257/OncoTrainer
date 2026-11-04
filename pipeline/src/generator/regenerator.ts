import { SupabaseClient } from '@supabase/supabase-js';
import fs from 'node:fs';
import path from 'node:path';
import { createPipelineSupabaseClient } from '../db/supabaseClient';
import { LlmClient } from '../llm/client';
import { loadPrompt, getRepoRoot, loadTiersDefinition } from '../prompts/promptLoader';
import { validateEntity } from '../validate/entityValidator';
import { loadPipelineConfig } from '../config/env';
import { normalizeDoi } from '../importer/importer';
import { shuffleOptionsDeterministically, type OptionItem } from '../utils/shuffleOptions';

export interface RegenerateOptions {
  entityType: 'questions' | 'trials' | 'flashcards' | 'route_chapters' | string;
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

export interface RegeneratePendingOptions {
  client?: SupabaseClient;
  limit?: number;
  dryRun?: boolean;
}

const STYLE_GUIDE = `
- Español profesional entre pares; se trata de tú al usuario.
- Fármacos por su nombre genérico; siglas establecidas sin expandir (HR, IC, pCR, iDFS, ADC, iTKI).
- Cifras estadísticas completas y exactas según la literatura citada.
- Exactamente 5 opciones A–E, exactamente una correcta, todas con justificación exhaustiva.
- El enunciado debe declarar el escenario y el contexto de recursos (Tier).
`.trim();

function resolveEffectiveRegenModel(modelEnv?: string): string {
  const cfg = loadPipelineConfig();
  if (modelEnv && process.env[modelEnv]) {
    return process.env[modelEnv]!;
  }
  return cfg.llmModelRegen || cfg.llmModel || 'gemini-3.5-flash';
}

export async function regenerateEntity(options: RegenerateOptions): Promise<RegenerateReport> {
  const supabase = options.client || createPipelineSupabaseClient();
  const config = loadPipelineConfig();
  const entityType = options.entityType;
  const entityId = options.id;

  const taskModel = entityType === 'flashcards' ? config.llmModelFlashcard : config.llmModelRegen;
  const llm =
    options.llmClient ||
    new LlmClient({
      config: {
        ...config,
        llmModel: taskModel
      }
    });

  // Fuentes autorizadas
  const { data: sources } = await supabase
    .from('content_sources')
    .select('id, name, version, notes')
    .eq('authorized', true);

  const authorizedSourcesText = (sources || [])
    .map((s) => `- ${s.name} (${s.version || 'versión vigente'}): ${s.notes || 'Guía clínica autorizada'}`)
    .join('\n');

  // Armar notas de corrección
  const failureNotes: string[] = [];
  if (options.verificationErrors && options.verificationErrors.length > 0) {
    failureNotes.push('FALLOS DETECTADOS POR EL VERIFICADOR AUTOMÁTICO:\n' + options.verificationErrors.map((e) => `- ${e}`).join('\n'));
  }
  if (options.note) {
    failureNotes.push(`NOTA EDITORIAL / CRÍTICA: ${options.note}`);
  }
  const combinedNotes = failureNotes.join('\n\n') || 'Regeneración solicitada por revisión técnica.';

  // =========================================================================
  // 1. REGENERACIÓN DE PREGUNTAS (questions)
  // =========================================================================
  if (entityType === 'questions') {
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
        molecular_subtypes,
        generation_job_id,
        question_options (letter, body, hint, is_correct, explanation)
      `)
      .eq('id', entityId)
      .single();

    if (fetchErr || !oldQuestion) {
      throw new Error(`Pregunta con ID '${entityId}' no encontrada en Supabase: ${fetchErr?.message || 'sin datos'}`);
    }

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

    const { data: scenario } = await supabase
      .from('scenarios')
      .select('id, slug, name')
      .eq('id', oldQuestion.scenario_id)
      .single();

    const promptKey = oldQuestion.kind === 'clinical_case' ? 'caso_clinico' : 'pregunta_control';
    const loadedPrompt = loadPrompt(promptKey);

    const contextMap: Record<string, string> = {
      '{{fuentes_autorizadas}}': authorizedSourcesText || 'Fuentes autorizadas vigentes.',
      '{{tabla_tiers}}': loadTiersDefinition(),
      '{{entidades_publicadas}}': 'Entidades previas publicadas del escenario.',
      '{{guia_estilo}}': STYLE_GUIDE
    };
    const compiledPrompt = loadedPrompt.render(contextMap);

    const { data: newJob, error: jobErr } = await supabase
      .from('generation_jobs')
      .insert({
        entity_type: 'questions',
        prompt_key: promptKey,
        prompt_version: `v${loadedPrompt.frontmatter.version || 1}`,
        model: resolveEffectiveRegenModel(loadedPrompt.frontmatter.model_env),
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

    // Catálogo de ensayos en base de datos para validación estricta de DOIs
    const { data: dbTrials } = await supabase
      .from('trials')
      .select('id, doi, acronym');

    const availableDois = (dbTrials || [])
      .map((t) => (t.doi ? normalizeDoi(t.doi) : ''))
      .filter(Boolean);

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
      let doiValidationPassed = true;
      let doiErrorMsg = '';

      if (validation.valid) {
        const rawDois = Array.isArray(itemData.trial_dois) ? (itemData.trial_dois as string[]) : [];
        const missingDois: string[] = [];

        for (const rawDoi of rawDois) {
          const clean = normalizeDoi(rawDoi);
          const found = availableDois.includes(clean);
          if (!found) {
            missingDois.push(rawDoi);
          }
        }

        if (missingDois.length > 0) {
          doiValidationPassed = false;
          doiErrorMsg = `Los siguientes DOIs citados no existen en el catálogo de ensayos de la base de datos: ${missingDois.join(", ")}. Usa solo estos DOIs: ${availableDois.join(", ")}`;
        }
      }

      if (validation.valid && doiValidationPassed) {
        itemValid = true;
        itemErrors = [];
      } else {
        itemErrors = validation.valid ? [doiErrorMsg] : validation.errors;
        if (validation.valid && !doiValidationPassed) {
          itemErrors = [doiErrorMsg];
        }
        if (attempts <= maxRetries) {
          messages.push({ role: "assistant", content: JSON.stringify(itemData) });
          const userCorrection = !doiValidationPassed
            ? `${doiErrorMsg}\nCorrige y devuelve JSON válido usando únicamente los DOIs autorizados.`
            : `La respuesta no cumple las reglas de validación:\n` + validation.errors.map((e) => "- " + e).join("\n") + `\nCorrige y devuelve JSON válido.`;
          messages.push({
            role: "user",
            content: userCorrection
          });
        }
      }
    }

    if (!itemValid) {
      await supabase.from('generation_jobs').update({
        status: 'failed',
        model: reportedModel || resolveEffectiveRegenModel(loadedPrompt.frontmatter.model_env),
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

    // Insertar la nueva pieza reemplazante en draft_ai
    const isCase = oldQuestion.kind === 'clinical_case';
    const finalRationale = String(itemData.rationale || oldQuestion.rationale);

    const competencyMap: Record<string, string> = {
      adverse_event_management: 'toxicity_management',
      staging: 'diagnosis_staging',
      biomarker_interpretation: 'diagnosis_staging',
      prognostication: 'progression_strategy',
      dose_adjustment: 'dose_adjustment',
      treatment_selection: 'treatment_selection',
      toxicity_management: 'toxicity_management',
      diagnosis_staging: 'diagnosis_staging',
      pharmacology: 'pharmacology',
      progression_strategy: 'progression_strategy'
    };
    const rawCompetency = (itemData.competency as string) || oldQuestion.competency;
    const dbCompetency = competencyMap[rawCompetency] || rawCompetency || 'treatment_selection';

    const { data: insertedQ, error: insertErr } = await supabase
      .from('questions')
      .insert({
        kind: oldQuestion.kind,
        scenario_id: oldQuestion.scenario_id,
        chapter_id: oldQuestion.chapter_id,
        tier: Number(itemData.tier || oldQuestion.tier),
        competency: dbCompetency,
        difficulty: Number(itemData.difficulty || oldQuestion.difficulty),
        title: (itemData.title as string) || String(itemData.stem).slice(0, 80),
        vignette: (itemData.vignette as string) || (isCase ? oldQuestion.vignette : null),
        vignette_data: (itemData.vignette_data as unknown[]) || oldQuestion.vignette_data || [],
        stem: String(itemData.stem),
        rationale: finalRationale,
        guideline_ref: (itemData.guideline_ref as string) || oldQuestion.guideline_ref,
        molecular_subtypes: Array.isArray(itemData.molecular_subtypes) && itemData.molecular_subtypes.length > 0
          ? itemData.molecular_subtypes
          : (oldQuestion.molecular_subtypes || null),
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

    const trialDois = (itemData.trial_dois as string[]) || [];
    for (const d of trialDois) {
      const { data: matchedTrial } = await supabase
        .from('trials')
        .select('id')
        .eq('doi', normalizeDoi(d))
        .maybeSingle();

      if (matchedTrial) {
        await supabase.from('question_trials').insert({
          question_id: insertedQ.id,
          trial_id: matchedTrial.id
        });
      }
    }

    const rawOptions = (itemData.options as OptionItem[]) || [];
    const seedContent = `${itemData.title || ''}|${itemData.stem || ''}|${itemData.vignette || ''}`;
    const { shuffledOptions, warning } = shuffleOptionsDeterministically(rawOptions, seedContent);
    if (warning) {
      console.warn(`[pipeline regen] Advertencia: ${warning}`);
    }

    const optionsToInsert = shuffledOptions.map((opt) => ({
      question_id: insertedQ.id,
      letter: String(opt.letter),
      body: String(opt.body),
      hint: (opt.hint as string) || null,
      is_correct: Boolean(opt.is_correct),
      explanation: String(opt.explanation)
    }));
    await supabase.from('question_options').insert(optionsToInsert);

    // Marcar la pieza anterior como superseded con evento en review_events
    const replaceNote = `Sustituida por regeneración (${insertedQ.id}): ${combinedNotes}`;
    await supabase
      .from('questions')
      .update({
        status: 'superseded',
        review_note: replaceNote
      })
      .eq('id', oldQuestion.id);

    await supabase.from('review_events').insert({
      entity_type: 'questions',
      entity_id: oldQuestion.id,
      version: oldQuestion.version,
      from_status: oldQuestion.status,
      to_status: 'superseded',
      note: replaceNote
    });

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

  // =========================================================================
  // 2. REGENERACIÓN DE ENSAYOS CLÍNICOS (trials)
  // =========================================================================
  if (entityType === 'trials') {
    const { data: oldTrial, error: fetchErr } = await supabase
      .from('trials')
      .select('*')
      .eq('id', entityId)
      .single();

    if (fetchErr || !oldTrial) {
      throw new Error(`Ensayo con ID '${entityId}' no encontrado en Supabase: ${fetchErr?.message || 'sin datos'}`);
    }

    const loadedPrompt = loadPrompt('ensayo');
    const root = getRepoRoot();
    const schemaPath = path.resolve(root, `pipeline/${loadedPrompt.frontmatter.schema}`);
    const schemaContent = fs.existsSync(schemaPath) ? fs.readFileSync(schemaPath, 'utf8') : '';

    const { data: newJob, error: jobErr } = await supabase
      .from('generation_jobs')
      .insert({
        entity_type: 'trials',
        prompt_key: 'ensayo',
        prompt_version: `v${loadedPrompt.frontmatter.version || 1}`,
        model: resolveEffectiveRegenModel(loadedPrompt.frontmatter.model_env),
        source_ids: (sources || []).map((s) => s.id),
        status: 'running',
        regenerate_of: oldTrial.id,
        regenerate_note: combinedNotes,
        scope: {
          regenerated_from: oldTrial.id,
          acronym: oldTrial.acronym,
          doi: oldTrial.doi
        },
        items_created: 0,
        started_at: new Date().toISOString()
      })
      .select('id')
      .single();

    if (jobErr || !newJob) {
      throw new Error(`Error creando generation_job para ensayo: ${jobErr?.message}`);
    }

    const previousTrialPayload = {
      acronym: oldTrial.acronym,
      title: oldTrial.title,
      year: oldTrial.year,
      phase: oldTrial.phase,
      n: oldTrial.n,
      population: oldTrial.population,
      design: oldTrial.design,
      primary_endpoint: oldTrial.primary_endpoint,
      hr: oldTrial.hr,
      ci_low: oldTrial.ci_low,
      ci_high: oldTrial.ci_high,
      p_value: oldTrial.p_value,
      key_results: oldTrial.key_results,
      practice_change: oldTrial.practice_change,
      citation: oldTrial.citation,
      doi: oldTrial.doi,
      pmid: oldTrial.pmid
    };

    const regenInstruction =
      `${loadedPrompt.render({ '{{fuentes_autorizadas}}': authorizedSourcesText })}\n\n` +
      `ESTA ES UNA REGENERACIÓN CORRECTIVA para el ensayo clínico '${oldTrial.acronym}' (${oldTrial.year}).\n\n` +
      `VERSIÓN ANTERIOR GENERADA:\n\`\`\`json\n${JSON.stringify(previousTrialPayload, null, 2)}\n\`\`\`\n\n` +
      `MOTIVOS DEL RECHAZO / CORRECCIONES REQUERIDAS:\n${combinedNotes}\n\n` +
      `INSTRUCCIÓN ESPECÍFICA:\n` +
      `- Corrige estrictamente todos los campos señalados.\n` +
      `- El DOI debe ser exacto y coincidir con la publicación formal.\n` +
      `- Estructura el JSON conforme a este JSON Schema:\n\`\`\`json\n${schemaContent}\n\`\`\``;

    const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
      {
        role: 'system',
        content:
          'Eres el motor de verificación y síntesis de ensayos oncológicos de OncoTrainer. Genera datos precisos, exactos y demostrables en JSON estrictamente válido.'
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

      const validation = validateEntity('ensayo', itemData);
      if (validation.valid) {
        itemValid = true;
        itemErrors = [];
      } else {
        itemErrors = validation.errors;
        if (attempts <= maxRetries) {
          messages.push({ role: 'assistant', content: JSON.stringify(itemData) });
          messages.push({
            role: 'user',
            content: `La ficha del ensayo no cumple las reglas de validación:\n` + validation.errors.map((e) => `- ${e}`).join('\n') + `\nCorrige y devuelve JSON válido.`
          });
        }
      }
    }

    if (!itemValid) {
      await supabase.from('generation_jobs').update({
        status: 'failed',
        model: reportedModel,
        error: `Validación fallida: ${itemErrors.join('; ')}`,
        finished_at: new Date().toISOString()
      }).eq('id', newJob.id);

      return {
        previousId: oldTrial.id,
        success: false,
        jobId: newJob.id,
        model: reportedModel,
        totalTokens,
        errors: itemErrors
      };
    }

    // Actualizar en base de datos el ensayo existente con nueva versión e invalidar verificación (vuelve a draft_ai)
    const { error: updErr } = await supabase
      .from('trials')
      .update({
        acronym: String(itemData.acronym || oldTrial.acronym),
        title: String(itemData.title || oldTrial.title),
        year: Number(itemData.year || oldTrial.year),
        phase: itemData.phase ? String(itemData.phase) : oldTrial.phase,
        n: itemData.n ? Number(itemData.n) : oldTrial.n,
        population: itemData.population ? String(itemData.population) : oldTrial.population,
        design: itemData.design ? String(itemData.design) : oldTrial.design,
        primary_endpoint: itemData.primary_endpoint ? String(itemData.primary_endpoint) : oldTrial.primary_endpoint,
        hr: itemData.hr !== undefined && itemData.hr !== null ? Number(itemData.hr) : oldTrial.hr,
        ci_low: itemData.ci_low !== undefined && itemData.ci_low !== null ? Number(itemData.ci_low) : oldTrial.ci_low,
        ci_high: itemData.ci_high !== undefined && itemData.ci_high !== null ? Number(itemData.ci_high) : oldTrial.ci_high,
        p_value: itemData.p_value ? String(itemData.p_value) : oldTrial.p_value,
        key_results: itemData.key_results ? String(itemData.key_results) : oldTrial.key_results,
        practice_change: itemData.practice_change ? String(itemData.practice_change) : oldTrial.practice_change,
        citation: itemData.citation ? String(itemData.citation) : oldTrial.citation,
        ci_level: itemData.ci_level !== undefined && itemData.ci_level !== null ? Number(itemData.ci_level) : oldTrial.ci_level || 95,
        doi: normalizeDoi(String(itemData.doi || oldTrial.doi)),
        pmid: itemData.pmid ? String(itemData.pmid) : oldTrial.pmid,
        doi_verified: false,
        status: 'draft_ai',
        version: oldTrial.version + 1,
        generation_job_id: newJob.id,
        review_note: null
      })
      .eq('id', oldTrial.id);

    if (updErr) {
      throw new Error(`Error actualizando ensayo regenerado: ${updErr.message}`);
    }

    if (Array.isArray(itemData.arms)) {
      await supabase.from('trial_arms').delete().eq('trial_id', oldTrial.id);
      for (let aIdx = 0; aIdx < itemData.arms.length; aIdx++) {
        const arm = itemData.arms[aIdx] as Record<string, unknown>;
        await supabase.from('trial_arms').insert({
          trial_id: oldTrial.id,
          label: String(arm.label || `Brazo ${aIdx + 1}`),
          description: String(arm.description || ''),
          is_control: Boolean(arm.is_control),
          sort: aIdx
        });
      }
    }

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
      previousId: oldTrial.id,
      newId: oldTrial.id,
      jobId: newJob.id,
      success: true,
      model: reportedModel,
      totalTokens,
      errors: []
    };
  }

  // =========================================================================
  // 3. REGENERACIÓN DE FLASHCARDS (flashcards)
  // =========================================================================
  if (entityType === 'flashcards') {
    const { data: oldCard, error: fetchErr } = await supabase
      .from('flashcards')
      .select('*')
      .eq('id', entityId)
      .single();

    if (fetchErr || !oldCard) {
      throw new Error(`Flashcard con ID '${entityId}' no encontrada en Supabase: ${fetchErr?.message || 'sin datos'}`);
    }

    const loadedPrompt = loadPrompt('flashcard');
    const root = getRepoRoot();
    const schemaPath = path.resolve(root, `pipeline/${loadedPrompt.frontmatter.schema}`);
    const schemaContent = fs.existsSync(schemaPath) ? fs.readFileSync(schemaPath, 'utf8') : '';

    const { data: newJob, error: jobErr } = await supabase
      .from('generation_jobs')
      .insert({
        entity_type: 'flashcards',
        prompt_key: 'flashcard',
        prompt_version: `v${loadedPrompt.frontmatter.version || 1}`,
        model: resolveEffectiveRegenModel(loadedPrompt.frontmatter.model_env),
        source_ids: (sources || []).map((s) => s.id),
        status: 'running',
        regenerate_of: oldCard.id,
        regenerate_note: combinedNotes,
        scope: {
          regenerated_from: oldCard.id,
          scenario_id: oldCard.scenario_id
        },
        items_created: 0,
        started_at: new Date().toISOString()
      })
      .select('id')
      .single();

    if (jobErr || !newJob) {
      throw new Error(`Error creando generation_job para flashcard: ${jobErr?.message}`);
    }

    const regenInstruction =
      `${loadedPrompt.render({ '{{fuentes_autorizadas}}': authorizedSourcesText })}\n\n` +
      `ESTA ES UNA REGENERACIÓN CORRECTIVA para la tarjeta mnemotécnica:\n\n` +
      `VERSIÓN ANTERIOR:\n\`\`\`json\n${JSON.stringify({ front: oldCard.front, back: oldCard.back, detail: oldCard.detail, deck: oldCard.deck }, null, 2)}\n\`\`\`\n\n` +
      `MOTIVOS DEL RECHAZO / CORRECCIONES REQUERIDAS:\n${combinedNotes}\n\n` +
      `INSTRUCCIÓN ESPECÍFICA:\n` +
      `- Corrige estrictamente todos los puntos señalados.\n` +
      `- Estructura conforme al JSON Schema:\n\`\`\`json\n${schemaContent}\n\`\`\``;

    const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
      { role: 'system', content: 'Eres el motor de flashcards de OncoTrainer. Genera flashcards de alta rentabilidad clínica en JSON válido.' },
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

      const validation = validateEntity('flashcard', itemData);
      if (validation.valid) {
        itemValid = true;
        itemErrors = [];
      } else {
        itemErrors = validation.errors;
        if (attempts <= maxRetries) {
          messages.push({ role: 'assistant', content: JSON.stringify(itemData) });
          messages.push({
            role: 'user',
            content: `Errores de validación:\n` + validation.errors.map((e) => `- ${e}`).join('\n') + `\nCorrige y devuelve JSON válido.`
          });
        }
      }
    }

    if (!itemValid) {
      await supabase.from('generation_jobs').update({
        status: 'failed',
        model: reportedModel,
        error: `Validación fallida: ${itemErrors.join('; ')}`,
        finished_at: new Date().toISOString()
      }).eq('id', newJob.id);

      return {
        previousId: oldCard.id,
        success: false,
        jobId: newJob.id,
        model: reportedModel,
        totalTokens,
        errors: itemErrors
      };
    }

    const { error: updErr } = await supabase
      .from('flashcards')
      .update({
        front: String(itemData.front || oldCard.front),
        back: String(itemData.back || oldCard.back),
        detail: itemData.detail ? String(itemData.detail) : oldCard.detail,
        deck: (itemData.deck as string) || oldCard.deck,
        status: 'draft_ai',
        version: oldCard.version + 1,
        generation_job_id: newJob.id,
        review_note: null
      })
      .eq('id', oldCard.id);

    if (updErr) {
      throw new Error(`Error actualizando flashcard regenerada: ${updErr.message}`);
    }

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
      previousId: oldCard.id,
      newId: oldCard.id,
      jobId: newJob.id,
      success: true,
      model: reportedModel,
      totalTokens,
      errors: []
    };
  }

  // =========================================================================
  // 4. REGENERACIÓN DE CAPÍTULOS DE RUTA (route_chapters)
  // =========================================================================
  if (entityType === 'route_chapters') {
    const { data: oldChapter, error: fetchErr } = await supabase
      .from('route_chapters')
      .select('*')
      .eq('id', entityId)
      .single();

    if (fetchErr || !oldChapter) {
      throw new Error(`Capítulo con ID '${entityId}' no encontrado en Supabase: ${fetchErr?.message || 'sin datos'}`);
    }

    const loadedPrompt = loadPrompt('capitulo_ruta');
    const root = getRepoRoot();
    const schemaPath = path.resolve(root, `pipeline/${loadedPrompt.frontmatter.schema}`);
    const schemaContent = fs.existsSync(schemaPath) ? fs.readFileSync(schemaPath, 'utf8') : '';

    const { data: newJob, error: jobErr } = await supabase
      .from('generation_jobs')
      .insert({
        entity_type: 'route_chapters',
        prompt_key: 'capitulo_ruta',
        prompt_version: `v${loadedPrompt.frontmatter.version || 1}`,
        model: resolveEffectiveRegenModel(loadedPrompt.frontmatter.model_env),
        source_ids: (sources || []).map((s) => s.id),
        status: 'running',
        regenerate_of: oldChapter.id,
        regenerate_note: combinedNotes,
        scope: {
          regenerated_from: oldChapter.id,
          scenario_id: oldChapter.scenario_id,
          position: oldChapter.position
        },
        items_created: 0,
        started_at: new Date().toISOString()
      })
      .select('id')
      .single();

    if (jobErr || !newJob) {
      throw new Error(`Error creando generation_job para capítulo: ${jobErr?.message}`);
    }

    const regenInstruction =
      `${loadedPrompt.render({ '{{fuentes_autorizadas}}': authorizedSourcesText })}\n\n` +
      `ESTA ES UNA REGENERACIÓN CORRECTIVA para el capítulo '${oldChapter.position}. ${oldChapter.title}':\n\n` +
      `VERSIÓN ANTERIOR:\n\`\`\`json\n${JSON.stringify({
        position: oldChapter.position,
        title: oldChapter.title,
        era: oldChapter.era,
        narrative: oldChapter.narrative,
        paradigm_shift: oldChapter.paradigm_shift,
        reading_minutes: oldChapter.reading_minutes
      }, null, 2)}\n\`\`\`\n\n` +
      `MOTIVOS DEL RECHAZO / CORRECCIONES REQUERIDAS:\n${combinedNotes}\n\n` +
      `INSTRUCCIÓN ESPECÍFICA:\n` +
      `- Corrige estrictamente todos los puntos señalados.\n` +
      `- Estructura conforme al JSON Schema:\n\`\`\`json\n${schemaContent}\n\`\`\``;

    const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
      { role: 'system', content: 'Eres el motor de generación narrativa de la Ruta de OncoTrainer. Genera prosa médica académica y rigurosa en JSON válido.' },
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

      const validation = validateEntity('capitulo_ruta', itemData);
      if (validation.valid) {
        itemValid = true;
        itemErrors = [];
      } else {
        itemErrors = validation.errors;
        if (attempts <= maxRetries) {
          messages.push({ role: 'assistant', content: JSON.stringify(itemData) });
          messages.push({
            role: 'user',
            content: `Errores de validación:\n` + validation.errors.map((e) => `- ${e}`).join('\n') + `\nCorrige y devuelve JSON válido.`
          });
        }
      }
    }

    if (!itemValid) {
      await supabase.from('generation_jobs').update({
        status: 'failed',
        model: reportedModel,
        error: `Validación fallida: ${itemErrors.join('; ')}`,
        finished_at: new Date().toISOString()
      }).eq('id', newJob.id);

      return {
        previousId: oldChapter.id,
        success: false,
        jobId: newJob.id,
        model: reportedModel,
        totalTokens,
        errors: itemErrors
      };
    }

    const { error: updErr } = await supabase
      .from('route_chapters')
      .update({
        title: String(itemData.title || oldChapter.title),
        era: itemData.era ? String(itemData.era) : oldChapter.era,
        narrative: String(itemData.narrative || oldChapter.narrative),
        paradigm_shift: itemData.paradigm_shift ? String(itemData.paradigm_shift) : oldChapter.paradigm_shift,
        reading_minutes: itemData.reading_minutes ? Number(itemData.reading_minutes) : oldChapter.reading_minutes,
        status: 'draft_ai',
        version: oldChapter.version + 1,
        generation_job_id: newJob.id,
        review_note: null
      })
      .eq('id', oldChapter.id);

    if (updErr) {
      throw new Error(`Error actualizando capítulo regenerado: ${updErr.message}`);
    }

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
      previousId: oldChapter.id,
      newId: oldChapter.id,
      jobId: newJob.id,
      success: true,
      model: reportedModel,
      totalTokens,
      errors: []
    };
  }

  throw new Error(`Tipo de entidad no soportado para regeneración: '${entityType}'`);
}

export async function regeneratePending(
  optionsOrClient?: RegeneratePendingOptions | SupabaseClient,
  limitArg = 50
): Promise<RegenerateReport[]> {
  let supabase: SupabaseClient;
  let limit = limitArg;
  let dryRun = false;

  if (optionsOrClient && 'from' in optionsOrClient) {
    supabase = optionsOrClient as SupabaseClient;
  } else {
    const opts = (optionsOrClient || {}) as RegeneratePendingOptions;
    supabase = opts.client || createPipelineSupabaseClient();
    limit = opts.limit ?? limitArg;
    dryRun = Boolean(opts.dryRun);
  }

  const entityTypes = ['questions', 'trials', 'flashcards', 'route_chapters'] as const;
  const pendingHumanPieces: Array<{
    entityType: 'questions' | 'trials' | 'flashcards' | 'route_chapters';
    id: string;
    label: string;
    actorId: string;
    reviewerNote: string;
    currentVersion: number;
  }> = [];

  for (const entityType of entityTypes) {
    let selectFields = 'id, status, version, review_note';
    if (entityType === 'questions') selectFields += ', title, stem';
    else if (entityType === 'trials') selectFields += ', acronym, title, year';
    else if (entityType === 'flashcards') selectFields += ', front, deck';
    else if (entityType === 'route_chapters') selectFields += ', title, position';

    const { data: rows, error: qErr } = await supabase
      .from(entityType)
      .select(selectFields)
      .eq('status', 'changes_requested')
      .limit(limit);

    if (qErr) {
      console.warn(`[pipeline regen] Error consultando tabla '${entityType}': ${qErr.message}`);
      continue;
    }

    for (const row of ((rows || []) as unknown as Array<Record<string, unknown>>)) {
      // Consultar los eventos de revisión para esta pieza ordenados cronológicamente descendente
      const { data: events } = await supabase
        .from('review_events')
        .select('id, entity_type, entity_id, to_status, actor, note, created_at')
        .eq('entity_type', entityType)
        .eq('entity_id', row.id as string)
        .eq('to_status', 'changes_requested')
        .order('created_at', { ascending: false })
        .order('id', { ascending: false });

      // Buscar el evento de solicitud de cambios del revisor/coordinador (ignorando logs automáticos de sistema)
      const reviewEvent = (events || []).find(
        (e) => (e.actor || (e.note && !e.note.includes('[Trazabilidad retroactiva')))
      ) || events?.[0];

      if (reviewEvent || row.review_note) {
        let label = String(row.id);
        if (entityType === 'questions') label = String(row.title || (row.stem ? String(row.stem).slice(0, 60) : row.id));
        else if (entityType === 'trials') label = `${row.acronym || 'Ensayo'} (${row.year || ''})`;
        else if (entityType === 'flashcards') label = row.front ? String(row.front).slice(0, 60) : String(row.id);
        else if (entityType === 'route_chapters') label = `${row.position || ''}. ${row.title || ''}`;

        pendingHumanPieces.push({
          entityType,
          id: row.id as string,
          label,
          actorId: reviewEvent?.actor || 'coordinador-ia',
          reviewerNote: (row.review_note as string) || reviewEvent?.note || 'Regeneración solicitada por revisión del coordinador',
          currentVersion: Number(row.version || 1)
        });
      }
    }
  }

  if (dryRun) {
    console.log('\n=== PIPELINE REGEN (--dry-run): Pedidos de regeneración humanos pendientes ===');
    if (pendingHumanPieces.length === 0) {
      console.log('No se encontraron piezas pendientes con pedido de regeneración hecho por un revisor humano.');
      console.log('Solicitudes de cuota estimadas: 0 llamadas API LLM.\n');
      return [];
    }

    console.log(`Se encontraron ${pendingHumanPieces.length} pieza(s) con solicitud humana de regeneración:\n`);
    console.table(
      pendingHumanPieces.map((p) => ({
        Tipo: p.entityType,
        ID: p.id,
        Etiqueta: p.label.slice(0, 40),
        'Revisor (UUID)': p.actorId,
        'Nota del revisor': p.reviewerNote.slice(0, 50),
        'Cuota estimada': '1 solicitud LLM'
      }))
    );
    console.log(`\nCosto total estimado en cuota: ${pendingHumanPieces.length} solicitud(es) de API LLM (nivel gratuito: 0 USD).`);
    console.log('Modo --dry-run: ninguna llamada a la API ni modificación de base de datos fue realizada.\n');
    return [];
  }

  const reports: RegenerateReport[] = [];
  for (let i = 0; i < pendingHumanPieces.length; i++) {
    const piece = pendingHumanPieces[i];
    if (i > 0) {
      // Pausa prudencial entre llamadas para respetar límites de cuota (RPM)
      await new Promise((resolve) => setTimeout(resolve, 3000));
    }
    const rep = await regenerateEntity({
      entityType: piece.entityType,
      id: piece.id,
      note: piece.reviewerNote,
      client: supabase
    });
    reports.push(rep);
  }
  return reports;
}
