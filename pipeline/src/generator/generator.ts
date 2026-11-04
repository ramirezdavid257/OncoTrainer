import fs from 'node:fs';
import path from 'node:path';
import { SupabaseClient } from '@supabase/supabase-js';
import { LlmClient } from '../llm/client';
import { loadPrompt, loadTiersDefinition, getRepoRoot } from '../prompts/promptLoader';
import { validateEntity } from '../validate/entityValidator';
import { createPipelineSupabaseClient } from '../db/supabaseClient';
import { loadPipelineConfig } from '../config/env';
import { normalizeDoi } from '../importer/importer';
import { shuffleOptionsDeterministically, type OptionItem } from '../utils/shuffleOptions';
import { resolveDbScenarioSlug } from '../utils/scenarioSlug';

export interface GenerateOptions {
  type: string;
  scenarioSlug: string;
  count?: number;
  batch?: boolean;
  batchSize?: number;
  tier?: number;
  dryRun?: boolean;
  isFixture?: boolean;
  client?: SupabaseClient;
  llmClient?: LlmClient;
  focusNotes?: string;
}

export interface GenerateResultItem {
  index: number;
  data: Record<string, unknown>;
  valid: boolean;
  attempts: number;
  errors: string[];
}

export interface GenerateReport {
  dryRun: boolean;
  type: string;
  scenarioSlug: string;
  tier: number;
  requestedCount: number;
  createdCount: number;
  rejectedCount: number;
  jobId?: string;
  model: string;
  totalTokens: number;
  items: GenerateResultItem[];
}

const STYLE_GUIDE = `
- Español profesional entre pares clínicos; se trata de tú al médico en formación.
- Fármacos por su nombre genérico oficial; siglas oncológicas establecidas sin expandir (HR, IC, pCR, iDFS, ADC, iTKI).
- Dosis completas: ej. '3.6 mg/kg IV q3w × 14 ciclos'. Estadística completa: 'HR 0.50 (IC 95%: 0.39–0.64); p < 0.001'.
- Viñetas de 80 a 160 palabras; enunciados de una sola pregunta directa; opciones de longitud semejante.
- Todas las 5 opciones A–E deben llevar explicación exhaustiva ('explanation') justificando el porqué es la conducta correcta o por qué falla en este escenario y Tier.
`.trim();

export function resolveEffectiveModel(modelEnv?: string): string {
  const cfg = loadPipelineConfig();
  if (modelEnv && process.env[modelEnv]) {
    return process.env[modelEnv]!;
  }
  return cfg.llmModelGen || cfg.llmModel || 'gemini-3.5-flash';
}

export function normalizeEntityItem(type: string, itemData: Record<string, unknown>, tier: number): void {
  if ((type === 'caso_clinico' || type === 'pregunta_control') && itemData.tier === undefined) {
    itemData.tier = tier;
  }

  // Normalizaciones menores si el modelo usó sinónimos en opciones
  if (Array.isArray(itemData.options)) {
    itemData.options = (itemData.options as Array<Record<string, unknown>>).map((opt) => {
      if (opt && typeof opt === 'object') {
        if (opt.text && !opt.body) opt.body = opt.text;
        if (opt.hint === undefined) opt.hint = '';
      }
      return opt;
    });
  }

  if (type === 'pregunta_control') {
    if (itemData.chapter_position === undefined) itemData.chapter_position = 1;
    if (!itemData.notes_for_reviewer) itemData.notes_for_reviewer = 'Generado automáticamente por IA';
    if (!itemData.guideline_ref) itemData.guideline_ref = 'Guía clínica vigente autorizada';
  }
}

export async function saveEntityToDatabase(
  supabase: SupabaseClient,
  type: string,
  scenario: { id: string; slug: string },
  itemData: Record<string, unknown>,
  tier: number,
  jobId: string
): Promise<void> {
  if (type === 'caso_clinico' || type === 'pregunta_control') {
    const isCase = type === 'caso_clinico';

    let chapterId: string | null = null;
    if (!isCase) {
      const { data: ch } = await supabase
        .from('route_chapters')
        .select('id')
        .eq('scenario_id', scenario.id)
        .limit(1)
        .maybeSingle();

      if (ch) {
        chapterId = ch.id;
      } else {
        const { data: newCh } = await supabase
          .from('route_chapters')
          .insert({
            scenario_id: scenario.id,
            position: 1,
            title: 'Capítulo Inicial del Escenario (FIXTURE)',
            narrative: 'Narrativa formativa de prueba.',
            status: 'draft_ai',
            origin: 'ai',
            generation_job_id: jobId
          })
          .select('id')
          .single();
        chapterId = newCh?.id ?? null;
      }
    }

    let finalRationale = String(itemData.rationale || 'Justificación clínica.');
    const trialDois = Array.isArray(itemData.trial_dois) ? (itemData.trial_dois as string[]) : [];
    for (const d of trialDois) {
      if (!finalRationale.includes(d)) {
        finalRationale += ` (DOI: ${d})`;
      }
    }

    const competencyMap: Record<string, string> = {
      treatment_selection: 'treatment_selection',
      staging: 'diagnosis_staging',
      diagnosis_staging: 'diagnosis_staging',
      adverse_event_management: 'toxicity_management',
      toxicity_management: 'toxicity_management',
      biomarker_interpretation: 'diagnosis_staging',
      prognostication: 'progression_strategy',
      progression_strategy: 'progression_strategy',
      dose_adjustment: 'dose_adjustment',
      pharmacology: 'pharmacology'
    };
    const dbCompetency = competencyMap[(itemData.competency as string) || 'treatment_selection'] || 'treatment_selection';

    const { data: insertedQ, error: qErr } = await supabase
      .from('questions')
      .insert({
        kind: isCase ? 'clinical_case' : 'chapter_check',
        scenario_id: scenario.id,
        chapter_id: chapterId,
        tier,
        competency: dbCompetency,
        difficulty: Number(itemData.difficulty || 2),
        title: (itemData.title as string) || String(itemData.stem).slice(0, 80),
        vignette: (itemData.vignette as string) || (isCase ? 'Viñeta clínica' : null),
        vignette_data: (itemData.vignette_data as unknown[]) || [],
        stem: String(itemData.stem),
        rationale: finalRationale,
        guideline_ref: (itemData.guideline_ref as string) || null,
        molecular_subtypes: Array.isArray(itemData.molecular_subtypes) && itemData.molecular_subtypes.length > 0
          ? itemData.molecular_subtypes
          : null,
        status: 'draft_ai',
        origin: 'ai',
        generation_job_id: jobId
      })
      .select('id')
      .single();

    if (qErr) {
      throw new Error(`Error en Supabase insertando pregunta: ${qErr.message}`);
    }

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
      console.warn(`[pipeline gen] Advertencia: ${warning}`);
    }

    const optionsToInsert = shuffledOptions.map((opt) => ({
      question_id: insertedQ.id,
      letter: String(opt.letter),
      body: String(opt.body),
      hint: (opt.hint as string) || null,
      is_correct: Boolean(opt.is_correct),
      explanation: String(opt.explanation)
    }));

    const { error: optErr } = await supabase.from('question_options').insert(optionsToInsert);
    if (optErr) {
      throw new Error(`Error en Supabase insertando opciones: ${optErr.message}`);
    }
  } else if (type === 'ensayo') {
    const { data: insertedTrial, error: tErr } = await supabase
      .from('trials')
      .insert({
        acronym: String(itemData.acronym),
        title: String(itemData.title),
        year: Number(itemData.year),
        phase: itemData.phase ? String(itemData.phase) : null,
        n: itemData.n ? Number(itemData.n) : null,
        population: itemData.population ? String(itemData.population) : null,
        design: itemData.design ? String(itemData.design) : null,
        primary_endpoint: itemData.primary_endpoint ? String(itemData.primary_endpoint) : null,
        hr: itemData.hr !== undefined && itemData.hr !== null ? Number(itemData.hr) : null,
        ci_low: itemData.ci_low !== undefined && itemData.ci_low !== null ? Number(itemData.ci_low) : null,
        ci_high: itemData.ci_high !== undefined && itemData.ci_high !== null ? Number(itemData.ci_high) : null,
        p_value: itemData.p_value ? String(itemData.p_value) : null,
        key_results: itemData.key_results ? String(itemData.key_results) : null,
        practice_change: itemData.practice_change ? String(itemData.practice_change) : null,
        citation: itemData.citation ? String(itemData.citation) : null,
        ci_level: itemData.ci_level !== undefined && itemData.ci_level !== null ? Number(itemData.ci_level) : 95,
        doi: normalizeDoi(String(itemData.doi)),
        pmid: itemData.pmid ? String(itemData.pmid) : null,
        doi_verified: false,
        status: 'draft_ai',
        origin: 'ai',
        generation_job_id: jobId
      })
      .select('id')
      .single();

    if (tErr) {
      throw new Error(`Error en Supabase insertando ensayo: ${tErr.message}`);
    }

    if (Array.isArray(itemData.arms) && insertedTrial) {
      for (let aIdx = 0; aIdx < itemData.arms.length; aIdx++) {
        const arm = itemData.arms[aIdx] as Record<string, unknown>;
        await supabase.from('trial_arms').insert({
          trial_id: insertedTrial.id,
          label: String(arm.label || `Brazo ${aIdx + 1}`),
          description: String(arm.description || ''),
          is_control: Boolean(arm.is_control),
          sort: aIdx
        });
      }
    }
  } else if (type === 'flashcard') {
    const { error: fErr } = await supabase
      .from('flashcards')
      .insert({
        scenario_id: scenario.id,
        deck: (itemData.deck as string) || 'general',
        front: String(itemData.front),
        back: String(itemData.back),
        detail: (itemData.detail as string) || null,
        status: 'draft_ai',
        origin: 'ai',
        generation_job_id: jobId
      });

    if (fErr) {
      throw new Error(`Error en Supabase insertando flashcard: ${fErr.message}`);
    }
  }
}

function validateEntityWithDois(
  type: string,
  data: Record<string, unknown>,
  availableDois: string[]
): { valid: boolean; errors: string[] } {
  const result = validateEntity(type, data);
  if (result.valid && (type === 'caso_clinico' || type === 'pregunta_control') && availableDois.length > 0) {
    const citedDois = Array.isArray(data.trial_dois)
      ? (data.trial_dois as string[]).map((d) => normalizeDoi(String(d)))
      : [];
    const invalidDois = citedDois.filter((d) => !availableDois.includes(d));
    if (invalidDois.length > 0) {
      return {
        valid: false,
        errors: [
          ...result.errors,
          `Los siguientes DOIs citados no existen en los ensayos del escenario: ${invalidDois.join(', ')}. Usa solo estos DOIs: ${availableDois.join(', ')}.`
        ]
      };
    }
  }
  return result;
}

export async function generateContent(options: GenerateOptions): Promise<GenerateReport> {
  const type = options.type;
  const isBatchMode = Boolean(options.batch || options.batchSize);
  const count = options.count ?? (isBatchMode ? (options.batchSize || 5) : 1);
  const tier = options.tier ?? 1;
  const supabase = options.client || createPipelineSupabaseClient();

  const config = loadPipelineConfig();
  const taskModel = type === 'flashcard' ? config.llmModelFlashcard : config.llmModelGen;
  const llm =
    options.llmClient ||
    new LlmClient({
      config: {
        ...config,
        llmModel: taskModel
      }
    });

  // 1. Obtener escenario de la base de datos
  const dbScenarioSlug = resolveDbScenarioSlug(options.scenarioSlug);
  const { data: scenario, error: scErr } = await supabase
    .from('scenarios')
    .select('id, slug, name, subtype, stage')
    .eq('slug', dbScenarioSlug)
    .maybeSingle();

  if (scErr || !scenario) {
    throw new Error(
      `Escenario con slug '${options.scenarioSlug}' no encontrado en Supabase: ${scErr?.message || 'sin resultados'}`
    );
  }

  // 2. Verificar fuentes autorizadas (content_sources where authorized = true)
  const { data: sources, error: srcErr } = await supabase
    .from('content_sources')
    .select('id, name, version, notes')
    .eq('authorized', true);

  if (srcErr) {
    throw new Error(`Error consultando fuentes autorizadas: ${srcErr.message}`);
  }

  if (!sources || sources.length === 0) {
    throw new Error(
      `Generación rechazada: El escenario '${scenario.name}' (${scenario.slug}) no cuenta con fuentes autorizadas (authorized = true). ` +
        `Conforme a la regla de seguridad clínica de OncoTrainer, el Director del Producto (Dr. Ramírez) debe autorizar al menos una fuente médica en content_sources antes de generar contenido con IA.`
    );
  }

  const authorizedSourcesText = sources
    .map((s) => `- ${s.name} (${s.version || 'versión vigente'}): ${s.notes || 'Guía clínica autorizada'}`)
    .join('\n');

  // 3. Entidades ya publicadas del escenario (para no contradecirlas ni duplicarlas)
  const { data: publishedTrials } = await supabase
    .from('trials')
    .select('acronym, name, primary_endpoint, doi')
    .eq('status', 'published')
    .limit(5);

  const publishedEntitiesText =
    publishedTrials && publishedTrials.length > 0
      ? publishedTrials.map((t) => `- Ensayo ${t.acronym}: ${t.name} (DOI: ${t.doi || 'N/A'})`).join('\n')
      : 'Ninguna entidad publicada aún en este escenario.';

  // 3b. Perfiles clínicos existentes en el escenario (para evitar duplicados intra e inter-lotes)
  interface ExistingCaseProfile {
    id: string;
    title: string | null;
    vignette: string | null;
    stem: string;
    tier: number;
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let existingQuery: any = supabase
    .from('questions')
    .select('id, title, vignette, stem, tier')
    .eq('scenario_id', scenario.id);
  if (existingQuery && typeof existingQuery.order === 'function') {
    existingQuery = existingQuery.order('created_at', { ascending: false });
  }
  if (existingQuery && typeof existingQuery.limit === 'function') {
    existingQuery = existingQuery.limit(10);
  }
  const existingRes = await existingQuery;
  const existingCases: ExistingCaseProfile[] = (existingRes && Array.isArray(existingRes.data)) ? existingRes.data : [];

  const existingProfilesText =
    existingCases.length > 0
      ? existingCases
          .map(
            (c: ExistingCaseProfile, i: number) =>
              `- Perfil #${i + 1} (${c.title || 'Sin título'}, Tier ${c.tier}): ${
                c.vignette ? c.vignette.slice(0, 140) + '...' : c.stem.slice(0, 100)
              }`
          )
          .join('\n')
      : 'No hay perfiles previos registrados en este escenario.';

  // 3c. Ensayos clínicos disponibles en el escenario (para vinculación estricta de DOIs)
  interface ScenarioTrialItem {
    id: string;
    acronym: string;
    title: string | null;
    doi: string;
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let trialsQuery: any = supabase
    .from('trials')
    .select('id, acronym, title, doi');
  if (trialsQuery && typeof trialsQuery.order === 'function') {
    trialsQuery = trialsQuery.order('created_at', { ascending: true });
  }
  const trialsRes = await trialsQuery;
  const scenarioTrials: ScenarioTrialItem[] = (trialsRes && Array.isArray(trialsRes.data)) ? trialsRes.data : [];

  const availableTrialsText =
    scenarioTrials.length > 0
      ? scenarioTrials
          .map((t: ScenarioTrialItem) => `- Ensayo ${t.acronym}: ${t.title || 'Ensayo clínico'} (DOI: ${t.doi})`)
          .join('\n')
      : 'No hay ensayos registrados aún en este escenario.';

  const availableDois = scenarioTrials
    .map((t: ScenarioTrialItem) => t.doi)
    .filter(Boolean)
    .map(normalizeDoi);

  // 4. Cargar tabla de Tiers y plantilla de prompt
  const tiersText = loadTiersDefinition();
  const loadedPrompt = loadPrompt(type);

  const contextMap: Record<string, string> = {
    '{{fuentes_autorizadas}}': authorizedSourcesText,
    '{{tabla_tiers}}': tiersText,
    '{{entidades_publicadas}}': publishedEntitiesText,
    '{{perfiles_existentes}}': existingProfilesText,
    '{{ensayos_disponibles}}': availableTrialsText,
    '{{guia_estilo}}': STYLE_GUIDE
  };

  const compiledPrompt = loadedPrompt.render(contextMap);

  // Cargar contenido del esquema para guiar la respuesta del LLM
  const root = getRepoRoot();
  const schemaPath = path.resolve(root, `pipeline/${loadedPrompt.frontmatter.schema}`);
  const schemaContent = fs.existsSync(schemaPath) ? fs.readFileSync(schemaPath, 'utf8') : '';

  const report: GenerateReport = {
    dryRun: Boolean(options.dryRun),
    type,
    scenarioSlug: scenario.slug,
    tier,
    requestedCount: count,
    createdCount: 0,
    rejectedCount: 0,
    model: '',
    totalTokens: 0,
    items: []
  };

  // Crear generation_job si no es --dry-run
  let jobId: string | undefined;
  if (!options.dryRun) {
    const { data: job, error: jobErr } = await supabase
      .from('generation_jobs')
      .insert({
        entity_type: type === 'caso_clinico' || type === 'pregunta_control' ? 'questions' : type,
        prompt_key: type,
        prompt_version: `v${loadedPrompt.frontmatter.version || 1}`,
        model: resolveEffectiveModel(loadedPrompt.frontmatter.model_env),
        source_ids: sources.map((s) => s.id),
        status: 'running',
        scope: {
          scenario_id: scenario.id,
          scenario_slug: scenario.slug,
          count,
          batch: isBatchMode,
          tier,
          is_fixture: Boolean(options.isFixture)
        },
        items_created: 0,
        items_rejected_auto: 0,
        started_at: new Date().toISOString()
      })
      .select('id')
      .single();

    if (jobErr) {
      throw new Error(`Error creando generation_job: ${jobErr.message}`);
    }
    jobId = job.id;
    report.jobId = jobId;
  }

  if (isBatchMode) {
    // ==========================================
    // MODO POR LOTES (--batch, default 5)
    // ==========================================
    const defaultBatchSize = options.batchSize || 5;
    let offset = 0;

    while (offset < count) {
      const currentBatchCount = Math.min(defaultBatchSize, count - offset);
      console.log(
        `[pipeline gen] Solicitando lote de ${currentBatchCount} elementos (${offset + 1} a ${offset + currentBatchCount} de ${count}) para escenario '${scenario.slug}' (Tier ${tier})...`
      );

      const batchInstruction =
        `${compiledPrompt}\n\n` +
        `Genera un lote de ${currentBatchCount} elementos para el escenario: '${scenario.name}', asignado a: Recursos Nivel ${tier} (Tier ${tier}).\n` +
        `Asegúrate de declarar explícitamente en cada enunciado o viñeta: 'Contexto: Recursos Nivel ${tier} (Tier ${tier})'.\n` +
        (options.focusNotes ? `\nENFOQUE CLÍNICO PRIORITARIO Y FAMILIAS ASIGNADAS:\n${options.focusNotes}\n\n` : '') +
        `Cada uno de los ${currentBatchCount} elementos debe ser clínicamente distinto.\n\n` +
        `Estructura tu respuesta como un objeto JSON con una única propiedad 'items' que contenga el array de los ${currentBatchCount} elementos:\n` +
        `{\n  "items": [\n    /* ${currentBatchCount} elementos aquí */\n  ]\n}\n\n` +
        `Cada elemento dentro del array 'items' debe cumplir estrictamente este JSON Schema individual:\n\`\`\`json\n${schemaContent}\n\`\`\`\n` +
        `IMPORTANTE: En las opciones de cada elemento, usa estrictamente el campo 'body' (NO 'text') para el texto de la opción. Incluye todos los campos requeridos por el esquema para cada uno.`;

      const batchMessages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
        {
          role: 'system',
          content:
            'Eres el motor de generación clínica estructurada de OncoTrainer. Responde únicamente con JSON estrictamente válido conforme al esquema requerido.'
        },
        { role: 'user', content: batchInstruction }
      ];

      const { data: batchData, result: batchResult } = await llm.completeJson<Record<string, unknown>>(batchMessages, {
        temperature: loadedPrompt.frontmatter.temperature ?? 0.2
      });

      report.model = batchResult.reportedModel;
      report.totalTokens += batchResult.usage.totalTokens;

      let rawList: Array<Record<string, unknown>> = [];
      if (Array.isArray(batchData)) {
        rawList = batchData as Array<Record<string, unknown>>;
      } else if (batchData && typeof batchData === 'object') {
        const obj = batchData as Record<string, unknown>;
        if (Array.isArray(obj.items)) rawList = obj.items as Array<Record<string, unknown>>;
        else if (Array.isArray(obj.data)) rawList = obj.data as Array<Record<string, unknown>>;
        else rawList = [obj];
      }

      // Procesar y validar cada elemento del lote individualmente
      for (let k = 0; k < currentBatchCount; k++) {
        const itemNumber = offset + k + 1;
        let itemData = rawList[k] || {};
        normalizeEntityItem(type, itemData, tier);

        let validation = validateEntityWithDois(type, itemData, availableDois);
        let attempts = 1;

        // Si falla la validación, reintentar SOLO este elemento individual
        if (!validation.valid) {
          console.log(
            `[pipeline gen] Elemento #${itemNumber} del lote inválido. Reintentando SOLO este elemento...`,
            validation.errors
          );
          let retryAttempts = 0;
          const maxRetries = 2;

          const retryMessages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
            {
              role: 'system',
              content:
                'Eres el motor de generación clínica estructurada de OncoTrainer. Responde únicamente con JSON estrictamente válido conforme al esquema individual.'
            },
            {
              role: 'user',
              content:
                `${compiledPrompt}\n\n` +
                `Genera el elemento #${itemNumber} para el escenario: '${scenario.name}', asignado a: Recursos Nivel ${tier} (Tier ${tier}). ` +
                `Asegúrate de declarar explícitamente en el enunciado o viñeta: 'Contexto: Recursos Nivel ${tier} (Tier ${tier})'.\n\n` +
                `Estructura el JSON obligatoriamente respetando este JSON Schema individual:\n\`\`\`json\n${schemaContent}\n\`\`\`\n` +
                `IMPORTANTE: En las opciones, usa estrictamente el campo 'body' (NO 'text') para el texto de la opción. Incluye todos los campos requeridos por el esquema.`
            },
            {
              role: 'assistant',
              content: JSON.stringify(itemData)
            },
            {
              role: 'user',
              content:
                `El elemento generado no cumple con las reglas de validación clínica:\n` +
                validation.errors.map((e) => `- ${e}`).join('\n') +
                `\nPor favor corrige estrictamente estos errores y devuelve el objeto JSON corregido conforme al esquema individual.`
            }
          ];

          while (retryAttempts < maxRetries && !validation.valid) {
            retryAttempts++;
            attempts++;
            const { data: fixedData, result: fixResult } = await llm.completeJson<Record<string, unknown>>(
              retryMessages,
              {
                temperature: loadedPrompt.frontmatter.temperature ?? 0.2
              }
            );
            report.totalTokens += fixResult.usage.totalTokens;
            normalizeEntityItem(type, fixedData, tier);
            validation = validateEntityWithDois(type, fixedData, availableDois);
            itemData = fixedData;

            if (!validation.valid && retryAttempts < maxRetries) {
              retryMessages.push({ role: 'assistant', content: JSON.stringify(fixedData) });
              retryMessages.push({
                role: 'user',
                content:
                  `Aún presenta errores:\n` +
                  validation.errors.map((e) => `- ${e}`).join('\n') +
                  `\nCorrige y devuelve JSON válido.`
              });
            }
          }
        }

        const itemValid = validation.valid;
        report.items.push({
          index: itemNumber,
          data: itemData,
          valid: itemValid,
          attempts,
          errors: validation.errors
        });

        if (!itemValid) {
          console.log(`[pipeline gen] Elemento #${itemNumber} RECHAZADO tras ${attempts} intentos:`, validation.errors);
          report.rejectedCount++;
          continue;
        }

        console.log(`[pipeline gen] Elemento #${itemNumber} VÁLIDO tras ${attempts} intento(s). Escribiendo en BD...`);

        if (!options.dryRun && jobId) {
          try {
            await saveEntityToDatabase(supabase, type, scenario, itemData, tier, jobId);
            report.createdCount++;
          } catch (err: unknown) {
            report.rejectedCount++;
            report.items[report.items.length - 1].valid = false;
            report.items[report.items.length - 1].errors.push((err as Error).message);
          }
        } else if (options.dryRun) {
          report.createdCount++;
        }
      }

      offset += currentBatchCount;
    }
  } else {
    // ==========================================
    // MODO INDIVIDUAL SECUENCIAL
    // ==========================================
    for (let i = 0; i < count; i++) {
      console.log(`[pipeline gen] Generando elemento ${i + 1}/${count} para escenario '${scenario.slug}' (Tier ${tier})...`);
      const promptInstruction =
        `${compiledPrompt}\n\n` +
        `Genera el elemento #${i + 1} para el escenario: '${scenario.name}', asignado a: Recursos Nivel ${tier} (Tier ${tier}). ` +
        `Asegúrate de declarar explícitamente en el enunciado o viñeta: 'Contexto: Recursos Nivel ${tier} (Tier ${tier})'.\n\n` +
        (options.focusNotes ? `ENFOQUE CLÍNICO PRIORITARIO Y FAMILIAS ASIGNADAS:\n${options.focusNotes}\n\n` : '') +
        `Estructura el JSON obligatoriamente respetando este JSON Schema:\n\`\`\`json\n${schemaContent}\n\`\`\`\n` +
        `IMPORTANTE: En las opciones, usa estrictamente el campo 'body' (NO 'text') para el texto de la opción. Incluye todos los campos requeridos por el esquema.`;

      const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
        {
          role: 'system',
          content:
            'Eres el motor de generación clínica estructurada de OncoTrainer. Responde únicamente con JSON estrictamente válido conforme al esquema requerido.'
        },
        { role: 'user', content: promptInstruction }
      ];

      let attempts = 0;
      const maxRetries = 2;
      let itemValid = false;
      let itemData: Record<string, unknown> = {};
      let itemErrors: string[] = [];

      while (attempts <= maxRetries && !itemValid) {
        attempts++;
        const { data, result } = await llm.completeJson<Record<string, unknown>>(messages, {
          temperature: loadedPrompt.frontmatter.temperature ?? 0.2
        });

        report.model = result.reportedModel;
        report.totalTokens += result.usage.totalTokens;

        itemData = data;
        normalizeEntityItem(type, itemData, tier);

        const validation = validateEntityWithDois(type, itemData, availableDois);
        if (validation.valid) {
          itemValid = true;
          itemErrors = [];
        } else {
          itemErrors = validation.errors;
          if (attempts <= maxRetries) {
            messages.push({
              role: 'assistant',
              content: JSON.stringify(itemData)
            });
            messages.push({
              role: 'user',
              content:
                `La respuesta generada no cumple con las reglas de validación clínica:\n` +
                validation.errors.map((e) => `- ${e}`).join('\n') +
                `\nPor favor corrige estrictamente estos errores y devuelve el objeto JSON corregido.`
            });
          }
        }
      }

      report.items.push({
        index: i + 1,
        data: itemData,
        valid: itemValid,
        attempts,
        errors: itemErrors
      });

      if (!itemValid) {
        console.log(`[pipeline gen] Elemento ${i + 1}/${count} RECHAZADO tras ${attempts} intentos:`, itemErrors);
        report.rejectedCount++;
        continue;
      }

      console.log(`[pipeline gen] Elemento ${i + 1}/${count} VÁLIDO tras ${attempts} intento(s). Escribiendo en BD...`);

      if (!options.dryRun && jobId) {
        try {
          await saveEntityToDatabase(supabase, type, scenario, itemData, tier, jobId);
          report.createdCount++;
        } catch (err: unknown) {
          report.rejectedCount++;
          report.items[i].valid = false;
          report.items[i].errors.push((err as Error).message);
        }
      } else if (options.dryRun && itemValid) {
        report.createdCount++;
      }
    }
  }

  // Actualizar job en Supabase al concluir
  if (!options.dryRun && jobId) {
    const finalStatus = report.createdCount > 0 ? 'done' : 'failed';
    await supabase
      .from('generation_jobs')
      .update({
        model: report.model || resolveEffectiveModel(loadedPrompt.frontmatter.model_env),
        status: finalStatus,
        items_created: report.createdCount,
        items_rejected_auto: report.rejectedCount,
        finished_at: new Date().toISOString()
      })
      .eq('id', jobId);
  }

  return report;
}
