import fs from 'node:fs';
import path from 'node:path';
import { SupabaseClient } from '@supabase/supabase-js';
import { LlmClient } from '../llm/client';
import { loadPrompt, loadTiersDefinition, getRepoRoot } from '../prompts/promptLoader';
import { validateEntity } from '../validate/entityValidator';
import { createPipelineSupabaseClient } from '../db/supabaseClient';

export interface GenerateOptions {
  type: string;
  scenarioSlug: string;
  count?: number;
  tier?: number;
  dryRun?: boolean;
  isFixture?: boolean;
  client?: SupabaseClient;
  llmClient?: LlmClient;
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

export async function generateContent(options: GenerateOptions): Promise<GenerateReport> {
  const type = options.type;
  const count = options.count ?? 1;
  const tier = options.tier ?? 1;
  const supabase = options.client || createPipelineSupabaseClient();
  const llm = options.llmClient || new LlmClient();

  // 1. Obtener escenario de la base de datos
  const { data: scenario, error: scErr } = await supabase
    .from('scenarios')
    .select('id, slug, name, subtype, stage')
    .eq('slug', options.scenarioSlug)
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

  // 4. Cargar tabla de Tiers y plantilla de prompt
  const tiersText = loadTiersDefinition();
  const loadedPrompt = loadPrompt(type);

  const contextMap: Record<string, string> = {
    '{{fuentes_autorizadas}}': authorizedSourcesText,
    '{{tabla_tiers}}': tiersText,
    '{{entidades_publicadas}}': publishedEntitiesText,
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
        model: loadedPrompt.frontmatter.model_env,
        source_ids: sources.map((s) => s.id),
        status: 'running',
        scope: {
          scenario_id: scenario.id,
          scenario_slug: scenario.slug,
          count,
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

  // Generar cada elemento solicitado
  for (let i = 0; i < count; i++) {
    console.log(`[pipeline gen] Generando elemento ${i + 1}/${count} para escenario '${scenario.slug}' (Tier ${tier})...`);
    const promptInstruction =
      `${compiledPrompt}\n\n` +
      `Genera el elemento #${i + 1} para el escenario: '${scenario.name}', asignado a: Recursos Nivel ${tier} (Tier ${tier}). ` +
      `Asegúrate de declarar explícitamente en el enunciado o viñeta: 'Contexto: Recursos Nivel ${tier} (Tier ${tier})'.\n\n` +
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
    const maxRetries = 2; // Máximo 2 reintentos si falla la validación (total 3 llamadas)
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
      // Inyectar o normalizar tier si vino ausente
      if (itemData.tier === undefined) {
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

      const validation = validateEntity(type, itemData);
      if (validation.valid) {
        itemValid = true;
        itemErrors = [];
      } else {
        itemErrors = validation.errors;
        if (attempts <= maxRetries) {
          // Reintentar con los errores como instrucción correctiva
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

    // Si es válido y no es dry-run, escribir en la base de datos
    if (!options.dryRun && jobId) {
      if (type === 'caso_clinico' || type === 'pregunta_control') {
        const isCase = type === 'caso_clinico';

        // Para preguntas de control, se requiere chapter_id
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
            // Crear capítulo fixture para sostener la pregunta de control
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

        const { data: insertedQ, error: qErr } = await supabase
          .from('questions')
          .insert({
            kind: isCase ? 'clinical_case' : 'chapter_check',
            scenario_id: scenario.id,
            chapter_id: chapterId,
            tier,
            competency: (itemData.competency as string) || 'treatment_selection',
            difficulty: Number(itemData.difficulty || 2),
            title: (itemData.title as string) || String(itemData.stem).slice(0, 80),
            vignette: (itemData.vignette as string) || (isCase ? 'Viñeta clínica' : null),
            vignette_data: (itemData.vignette_data as unknown[]) || [],
            stem: String(itemData.stem),
            rationale: finalRationale,
            guideline_ref: (itemData.guideline_ref as string) || null,
            status: 'draft_ai',
            origin: 'ai',
            generation_job_id: jobId
          })
          .select('id')
          .single();

        if (qErr) {
          report.rejectedCount++;
          report.items[i].valid = false;
          report.items[i].errors.push(`Error en Supabase insertando pregunta: ${qErr.message}`);
          continue;
        }

        // Vincular en question_trials si el ensayo ya existe en la base de datos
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

        const { error: optErr } = await supabase.from('question_options').insert(optionsToInsert);
        if (optErr) {
          report.rejectedCount++;
          report.items[i].valid = false;
          report.items[i].errors.push(`Error en Supabase insertando opciones: ${optErr.message}`);
        } else {
          report.createdCount++;
        }
      }
    } else if (options.dryRun && itemValid) {
      report.createdCount++;
    }
  }

  // Actualizar job en Supabase al concluir
  if (!options.dryRun && jobId) {
    const finalStatus = report.createdCount > 0 ? 'done' : 'failed';
    await supabase
      .from('generation_jobs')
      .update({
        model: report.model,
        status: finalStatus,
        items_created: report.createdCount,
        items_rejected_auto: report.rejectedCount,
        finished_at: new Date().toISOString()
      })
      .eq('id', jobId);
  }

  return report;
}
