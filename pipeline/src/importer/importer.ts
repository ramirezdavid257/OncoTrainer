import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { SupabaseClient } from '@supabase/supabase-js';
import { detectEntityType, validateEntity } from '../validate/entityValidator';
import { createPipelineSupabaseClient } from '../db/supabaseClient';
import { shuffleOptionsDeterministically, type OptionItem } from '../utils/shuffleOptions';

export interface ImportItemError {
  file: string;
  index: number;
  type?: string;
  errors: string[];
}

export interface ImportReport {
  dryRun: boolean;
  totalFiles: number;
  totalItems: number;
  validCount: number;
  invalidCount: number;
  skippedCount: number;
  createdCount: number;
  jobId?: string;
  errors: ImportItemError[];
  warnings?: string[];
  breakdown?: Record<string, number>;
}

export interface ImportOptions {
  dryRun?: boolean;
  isFixture?: boolean;
  scenarioSlug?: string;
  client?: SupabaseClient;
}

export function computeContentHash(content: unknown): string {
  const canonical = JSON.stringify(content, Object.keys(content as object).sort());
  return crypto.createHash('sha256').update(canonical).digest('hex');
}

export function normalizeDoi(raw: string): string {
  if (!raw) return '';
  return raw
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\/(dx\.)?doi\.org\//i, '')
    .replace(/^doi:\s*/i, '')
    .trim();
}

function normalizeDrugName(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export async function importFromPath(
  sourcePath: string,
  options: ImportOptions = {}
): Promise<ImportReport> {
  const resolvedPath = path.resolve(sourcePath);
  if (!fs.existsSync(resolvedPath)) {
    throw new Error(`Ruta no encontrada: ${resolvedPath}`);
  }

  const files: string[] = [];
  const stat = fs.statSync(resolvedPath);
  if (stat.isDirectory()) {
    const entries = fs.readdirSync(resolvedPath);
    for (const entry of entries) {
      if (entry.endsWith('.json')) {
        files.push(path.join(resolvedPath, entry));
      }
    }
  } else if (resolvedPath.endsWith('.json')) {
    files.push(resolvedPath);
  } else {
    throw new Error(`El archivo proporcionado no es un JSON: ${resolvedPath}`);
  }

  const report: ImportReport = {
    dryRun: Boolean(options.dryRun),
    totalFiles: files.length,
    totalItems: 0,
    validCount: 0,
    invalidCount: 0,
    skippedCount: 0,
    createdCount: 0,
    errors: [],
    warnings: []
  };

  const validItemsToInsert: Array<{
    type: string;
    data: Record<string, unknown>;
    hash: string;
    file: string;
  }> = [];

  for (const file of files) {
    const rawContent = fs.readFileSync(file, 'utf8');
    let parsed: unknown;
    try {
      parsed = JSON.parse(rawContent);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      report.errors.push({
        file,
        index: 0,
        errors: [`Error de sintaxis JSON: ${msg}`]
      });
      continue;
    }

    const items = Array.isArray(parsed) ? parsed : [parsed];

    items.forEach((item, idx) => {
      report.totalItems++;
      if (!item || typeof item !== 'object') {
        report.invalidCount++;
        report.errors.push({
          file,
          index: idx,
          errors: ['El elemento debe ser un objeto JSON válido']
        });
        return;
      }

      const itemObj = item as Record<string, unknown>;
      const type = detectEntityType(itemObj, file);

      if (!type) {
        report.invalidCount++;
        report.errors.push({
          file,
          index: idx,
          errors: ['No se pudo determinar el tipo de entidad clínica para este objeto']
        });
        return;
      }

      const validation = validateEntity(type, itemObj);
      if (!validation.valid) {
        report.invalidCount++;
        report.errors.push({
          file,
          index: idx,
          type,
          errors: validation.errors
        });
        return;
      }

      report.validCount++;
      const hash = computeContentHash(itemObj);
      validItemsToInsert.push({
        type,
        data: itemObj,
        hash,
        file
      });
    });
  }

  const breakdown: Record<string, number> = {};
  for (const item of validItemsToInsert) {
    breakdown[item.type] = (breakdown[item.type] || 0) + 1;
  }
  report.breakdown = breakdown;

  // Si es --dry-run o no hay válidos, retornar reporte preliminar sin tocar la BD
  if (options.dryRun || validItemsToInsert.length === 0) {
    return report;
  }

  const supabase = options.client || createPipelineSupabaseClient();

  // Ordenar items para procesar ensayos antes que preguntas y casos
  validItemsToInsert.sort((a, b) => {
    if (a.type === 'ensayo' && b.type !== 'ensayo') return -1;
    if (a.type !== 'ensayo' && b.type === 'ensayo') return 1;
    return 0;
  });

  // Validar escenario obligatorio si hay preguntas o casos clínicos
  const hasQuestions = validItemsToInsert.some(
    (i) => i.type === 'caso_clinico' || i.type === 'pregunta_control'
  );

  let defaultScenarioId: string | null = null;
  let defaultChapterId: string | null = null;

  if (hasQuestions) {
    if (!options.scenarioSlug) {
      throw new Error('El parámetro --scenario <slug> es obligatorio para importar casos y preguntas.');
    }

    const { data: scData, error: scErr } = await supabase
      .from('scenarios')
      .select('id, slug')
      .eq('slug', options.scenarioSlug)
      .maybeSingle();

    if (scErr || !scData) {
      throw new Error(`El escenario con slug '${options.scenarioSlug}' no existe en la base de datos.`);
    }

    defaultScenarioId = scData.id;

    // Buscar capítulo existente en este escenario
    const { data: chData } = await supabase
      .from('route_chapters')
      .select('id')
      .eq('scenario_id', defaultScenarioId)
      .order('position', { ascending: true })
      .limit(1)
      .maybeSingle();

    defaultChapterId = chData?.id ?? null;
  }

  // Pre-cargar catálogo de fármacos para vinculación rápida y advertencias
  const { data: catalogDrugs } = await supabase
    .from('drugs')
    .select('id, generic_name, abbreviation, brand_names');

  // Mapa de DOI (minúsculas) -> trial_id para vincular question_trials
  const doiToTrialId = new Map<string, string>();

  // Crear generation_job para este lote
  const allHashes = validItemsToInsert.map((i) => i.hash);
  const primaryType =
    validItemsToInsert.find((i) => i.type === 'ensayo')?.type ||
    validItemsToInsert[0]?.type ||
    'questions';

  const { data: jobData, error: jobErr } = await supabase
    .from('generation_jobs')
    .insert({
      entity_type: primaryType,
      prompt_key: 'manual_import',
      prompt_version: 'v1',
      model: 'manual',
      status: 'running',
      scope: {
        origin: 'manual',
        is_fixture: Boolean(options.isFixture),
        scenario_slug: options.scenarioSlug || null,
        hashes: allHashes
      },
      items_created: 0,
      items_rejected_auto: report.invalidCount,
      started_at: new Date().toISOString()
    })
    .select('id')
    .single();

  if (jobErr) {
    throw new Error(`Error creando generation_job en Supabase: ${jobErr.message}`);
  }

  const jobId = jobData.id;
  report.jobId = jobId;

  for (const item of validItemsToInsert) {
    // 1. Tipo: ENSAYO
    if (item.type === 'ensayo') {
      const rawDoi = String(item.data.doi || '');
      const doi = normalizeDoi(rawDoi);

      // Idempotencia: comprobar si ya existe en la tabla trials con igualdad exacta
      const { data: existingTrial } = await supabase
        .from('trials')
        .select('id, doi')
        .eq('doi', doi)
        .maybeSingle();

      if (existingTrial && existingTrial.id) {
        report.skippedCount++;
        doiToTrialId.set(doi, existingTrial.id as string);
        continue;
      }

      const { data: insertedTrial, error: trialErr } = await supabase
        .from('trials')
        .insert({
          acronym: String(item.data.acronym),
          title: String(item.data.title),
          year: Number(item.data.year),
          phase: (item.data.phase as string) || null,
          n: item.data.n !== undefined && item.data.n !== null ? Number(item.data.n) : null,
          population: (item.data.population as string) || null,
          design: (item.data.design as string) || null,
          primary_endpoint: (item.data.primary_endpoint as string) || null,
          hr: item.data.hr !== undefined && item.data.hr !== null ? Number(item.data.hr) : null,
          ci_low: item.data.ci_low !== undefined && item.data.ci_low !== null ? Number(item.data.ci_low) : null,
          ci_high: item.data.ci_high !== undefined && item.data.ci_high !== null ? Number(item.data.ci_high) : null,
          ci_level: item.data.ci_level !== undefined && item.data.ci_level !== null ? Number(item.data.ci_level) : 95,
          p_value: (item.data.p_value as string) || null,
          key_results: (item.data.key_results as string) || null,
          practice_change: (item.data.practice_change as string) || null,
          citation: (item.data.citation as string) || null,
          doi,
          pmid: (item.data.pmid as string) || null,
          doi_verified: false,
          status: 'draft_ai',
          origin: 'ai',
          generation_job_id: jobId
        })
        .select('id')
        .single();

      if (trialErr || !insertedTrial) {
        report.errors.push({
          file: item.file,
          index: 0,
          type: item.type,
          errors: [`Error insertando ensayo '${item.data.acronym}' en BD: ${trialErr?.message || 'Fallo desconocido'}`]
        });
        report.invalidCount++;
        continue;
      }

      doiToTrialId.set(doi, insertedTrial.id);

      // Insertar brazos del ensayo (trial_arms)
      const arms = (item.data.arms as Array<Record<string, unknown>>) || [];
      if (arms.length > 0) {
        const armsToInsert = arms.map((arm, armIdx) => ({
          trial_id: insertedTrial.id,
          label: String(arm.label || `Brazo ${armIdx + 1}`),
          description: String(arm.description || ''),
          is_control: Boolean(arm.is_control),
          sort: armIdx
        }));

        const { error: armsErr } = await supabase.from('trial_arms').insert(armsToInsert);
        if (armsErr) {
          report.errors.push({
            file: item.file,
            index: 0,
            type: item.type,
            errors: [`Error insertando brazos de ensayo '${item.data.acronym}': ${armsErr.message}`]
          });
        }
      }

      report.createdCount++;
    }

    // 2. Tipo: PREGUNTA_CONTROL o CASO_CLINICO
    else if (item.type === 'pregunta_control' || item.type === 'caso_clinico') {
      const stemText = String(item.data.stem || '');
      const itemTier = Number(item.data.tier || 1);

      // Idempotencia: comprobar si ya existe pregunta idéntica en el escenario y tier
      const { data: existingQ } = await supabase
        .from('questions')
        .select('id')
        .eq('stem', stemText)
        .eq('tier', itemTier)
        .maybeSingle();

      if (existingQ) {
        report.skippedCount++;
        continue;
      }

      // Validar DOIs de ensayos citados en trial_dois con normalización e igualdad exacta
      const trialDois = Array.isArray(item.data.trial_dois) ? (item.data.trial_dois as string[]) : [];
      const resolvedTrialIds: string[] = [];
      let missingDoi: string | null = null;

      for (const rawDoi of trialDois) {
        const cleanDoi = normalizeDoi(rawDoi);
        let trialId = doiToTrialId.get(cleanDoi);

        if (!trialId) {
          const { data: dbTrial } = await supabase
            .from('trials')
            .select('id')
            .eq('doi', cleanDoi)
            .maybeSingle();

          if (dbTrial && dbTrial.id) {
            trialId = dbTrial.id as string;
            doiToTrialId.set(cleanDoi, trialId);
          }
        }

        if (!trialId) {
          missingDoi = cleanDoi;
          break;
        }

        if (!resolvedTrialIds.includes(trialId)) {
          resolvedTrialIds.push(trialId);
        }
      }

      if (missingDoi) {
        report.invalidCount++;
        report.errors.push({
          file: item.file,
          index: 0,
          type: item.type,
          errors: [`El ensayo con DOI '${missingDoi}' no existe en la base de datos ni en el lote.`]
        });
        continue; // REGLA: no se importa la pieza si el ensayo no existe
      }

      const isCase = item.type === 'caso_clinico';
      const scenarioId = (item.data.scenario_id as string) || defaultScenarioId;
      let chapterId = (item.data.chapter_id as string) || (isCase ? null : defaultChapterId);

      // Si es pregunta_control y no hay chapter_id, validar regla de no fixtures en importaciones reales
      if (!isCase && !chapterId) {
        if (options.isFixture && scenarioId) {
          const { data: newCh } = await supabase
            .from('route_chapters')
            .insert({
              scenario_id: scenarioId,
              position: 1,
              title: 'Capítulo Inicial (FIXTURE)',
              narrative: 'Narrativa formativa de prueba para capítulo de Ruta.',
              status: 'draft_ai',
              origin: 'ai',
              generation_job_id: jobId
            })
            .select('id')
            .single();
          chapterId = newCh?.id ?? null;
        } else {
          report.invalidCount++;
          report.errors.push({
            file: item.file,
            index: 0,
            type: item.type,
            errors: ['Una pregunta de control sin capítulo es un error (no se permiten capítulos FIXTURE en importaciones reales).']
          });
          continue;
        }
      }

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
      const dbCompetency = competencyMap[String(item.data.competency || '')] || 'treatment_selection';

      const { data: insertedQ, error: qErr } = await supabase
        .from('questions')
        .insert({
          kind: isCase ? 'clinical_case' : 'chapter_check',
          scenario_id: scenarioId,
          chapter_id: chapterId,
          tier: itemTier,
          competency: dbCompetency,
          difficulty: Number(item.data.difficulty || 2),
          title: (item.data.title as string) || stemText.slice(0, 80),
          vignette: (item.data.vignette as string) || (isCase ? 'Viñeta clínica de prueba' : null),
          vignette_data: (item.data.vignette_data as unknown[]) || [],
          stem: stemText,
          rationale: (item.data.rationale as string) || 'Justificación clínica de la opción correcta.',
          guideline_ref: (item.data.guideline_ref as string) || null,
          status: 'draft_ai',
          origin: 'ai',
          generation_job_id: jobId
        })
        .select('id')
        .single();

      if (qErr || !insertedQ) {
        report.errors.push({
          file: item.file,
          index: 0,
          type: item.type,
          errors: [`Error insertando pregunta en BD: ${qErr?.message || 'Fallo desconocido'}`]
        });
        report.invalidCount++;
        continue;
      }

      // Insertar opciones (mezcladas deterministamente)
      const rawOptions = (item.data.options as OptionItem[]) || [];
      const seedContent = `${item.data.title || ''}|${item.data.stem || ''}|${item.data.vignette || ''}`;
      const { shuffledOptions, warning } = shuffleOptionsDeterministically(rawOptions, seedContent);
      if (warning) {
        report.warnings = report.warnings || [];
        report.warnings.push(`[${item.file}] Pregunta '${item.data.title || item.data.stem}': ${warning}`);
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
        report.errors.push({
          file: item.file,
          index: 0,
          type: item.type,
          errors: [`Error insertando opciones en BD: ${optErr.message}`]
        });
      }

      // Vincular question_trials
      if (resolvedTrialIds.length > 0) {
        const trialLinks = resolvedTrialIds.map((tId) => ({
          question_id: insertedQ.id,
          trial_id: tId
        }));
        const { error: qtErr } = await supabase.from('question_trials').insert(trialLinks);
        if (qtErr) {
          report.errors.push({
            file: item.file,
            index: 0,
            type: item.type,
            errors: [`Error vinculando question_trials: ${qtErr.message}`]
          });
        }
      }

      // Vincular question_drugs si existen en el catálogo, con advertencia si no
      const drugNames = Array.isArray(item.data.drug_names) ? (item.data.drug_names as string[]) : [];
      if (drugNames.length > 0 && catalogDrugs) {
        const drugIdsToLink: string[] = [];
        for (const dName of drugNames) {
          const cleanName = String(dName).trim();
          const norm = normalizeDrugName(cleanName);
          const matched = catalogDrugs.find((d) => {
            if (normalizeDrugName(d.generic_name) === norm) return true;
            if (d.abbreviation && normalizeDrugName(d.abbreviation) === norm) return true;
            if (
              Array.isArray(d.brand_names) &&
              d.brand_names.some((b: string) => normalizeDrugName(b) === norm)
            ) {
              return true;
            }
            return false;
          });

          if (matched) {
            if (!drugIdsToLink.includes(matched.id)) {
              drugIdsToLink.push(matched.id);
            }
          } else {
            if (!report.warnings) report.warnings = [];
            report.warnings.push(
              `Fármaco '${cleanName}' citado en '${item.data.title || item.data.stem}' no está registrado en el catálogo.`
            );
          }
        }

        if (drugIdsToLink.length > 0) {
          const drugLinks = drugIdsToLink.map((dId) => ({
            question_id: insertedQ.id,
            drug_id: dId
          }));
          const { error: qdErr } = await supabase.from('question_drugs').insert(drugLinks);
          if (qdErr) {
            report.errors.push({
              file: item.file,
              index: 0,
              type: item.type,
              errors: [`Error vinculando question_drugs: ${qdErr.message}`]
            });
          }
        }
      }

      report.createdCount++;
    }

    // 3. Tipo: FLASHCARD
    else if (item.type === 'flashcard') {
      const { error: fErr } = await supabase.from('flashcards').insert({
        front: String(item.data.front),
        back: String(item.data.back),
        detail: (item.data.explanation as string) || null,
        deck: 'general',
        status: 'draft_ai',
        origin: 'ai',
        generation_job_id: jobId
      });

      if (fErr) {
        report.errors.push({
          file: item.file,
          index: 0,
          type: item.type,
          errors: [`Error insertando flashcard en BD: ${fErr.message}`]
        });
        report.invalidCount++;
      } else {
        report.createdCount++;
      }
    }
  }

  // Actualizar generation_job con estado final
  await supabase
    .from('generation_jobs')
    .update({
      status: 'done',
      items_created: report.createdCount,
      finished_at: new Date().toISOString()
    })
    .eq('id', jobId);

  return report;
}
