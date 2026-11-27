import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { SupabaseClient } from '@supabase/supabase-js';
import { detectEntityType, validateEntity } from '../validate/entityValidator';
import { createPipelineSupabaseClient } from '../db/supabaseClient';
import { shuffleOptionsDeterministically, type OptionItem } from '../utils/shuffleOptions';
import { classifyMolecularSubtypes } from '../utils/molecularSubtype';
import { resolveDbScenarioSlug } from '../utils/scenarioSlug';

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

function isTrialContentEqual(
  existing: Record<string, unknown>,
  incoming: Record<string, unknown>,
  incomingDoi: string
): boolean {
  if (String(incoming.acronym || '').trim() !== String(existing.acronym || '').trim()) return false;
  if (String(incoming.title || '').trim() !== String(existing.title || '').trim()) return false;
  if (Number(incoming.year) !== Number(existing.year)) return false;
  if ((incoming.phase as string || null) !== (existing.phase as string || null)) return false;

  const inN = incoming.n !== undefined && incoming.n !== null ? Number(incoming.n) : null;
  const exN = existing.n !== undefined && existing.n !== null ? Number(existing.n) : null;
  if (inN !== exN) return false;

  if ((incoming.population as string || null) !== (existing.population as string || null)) return false;
  if ((incoming.design as string || null) !== (existing.design as string || null)) return false;
  if ((incoming.primary_endpoint as string || null) !== (existing.primary_endpoint as string || null)) return false;

  const inHr = incoming.hr !== undefined && incoming.hr !== null ? Number(incoming.hr) : null;
  const exHr = existing.hr !== undefined && existing.hr !== null ? Number(existing.hr) : null;
  if (inHr !== exHr) return false;

  const inLow = incoming.ci_low !== undefined && incoming.ci_low !== null ? Number(incoming.ci_low) : null;
  const exLow = existing.ci_low !== undefined && existing.ci_low !== null ? Number(existing.ci_low) : null;
  if (inLow !== exLow) return false;

  const inHigh = incoming.ci_high !== undefined && incoming.ci_high !== null ? Number(incoming.ci_high) : null;
  const exHigh = existing.ci_high !== undefined && existing.ci_high !== null ? Number(existing.ci_high) : null;
  if (inHigh !== exHigh) return false;

  const inLevel = incoming.ci_level !== undefined && incoming.ci_level !== null ? Number(incoming.ci_level) : 95;
  const exLevel = existing.ci_level !== undefined && existing.ci_level !== null ? Number(existing.ci_level) : 95;
  if (inLevel !== exLevel) return false;

  if ((incoming.p_value as string || null) !== (existing.p_value as string || null)) return false;
  if ((incoming.key_results as string || null) !== (existing.key_results as string || null)) return false;
  if ((incoming.practice_change as string || null) !== (existing.practice_change as string || null)) return false;
  if ((incoming.citation as string || null) !== (existing.citation as string || null)) return false;
  if (incomingDoi !== String(existing.doi || '').toLowerCase().trim()) return false;
  if ((incoming.pmid as string || null) !== (existing.pmid as string || null)) return false;

  return true;
}

function areOptionsEqual(
  existingOpts: Array<{ letter: string; body: string; hint: string | null; is_correct: boolean; explanation: string }>,
  incomingOpts: OptionItem[]
): boolean {
  if (existingOpts.length !== incomingOpts.length) return false;
  const sortEx = [...existingOpts].sort((a, b) => a.body.trim().localeCompare(b.body.trim()));
  const sortIn = [...incomingOpts].sort((a, b) => a.body.trim().localeCompare(b.body.trim()));

  for (let i = 0; i < sortEx.length; i++) {
    const e = sortEx[i];
    const n = sortIn[i];
    if (e.body.trim() !== n.body.trim()) return false;
    if ((e.hint || null) !== (n.hint || null)) return false;
    if (Boolean(e.is_correct) !== Boolean(n.is_correct)) return false;
    if ((e.explanation || '').trim() !== (n.explanation || '').trim()) return false;
  }
  return true;
}

function areStringArraysEqual(a: string[] = [], b: string[] = []): boolean {
  if (a.length !== b.length) return false;
  const sA = [...a].sort();
  const sB = [...b].sort();
  return sA.every((v, i) => v === sB[i]);
}

function isQuestionContentEqual(
  existing: Record<string, unknown>,
  incoming: Record<string, unknown>,
  dbCompetency: string,
  existingOpts: Array<{ letter: string; body: string; hint: string | null; is_correct: boolean; explanation: string }>,
  incomingOpts: OptionItem[],
  existingTrialDois: string[] = []
): boolean {
  if (Number(incoming.tier || 1) !== Number(existing.tier)) return false;
  if (dbCompetency !== String(existing.competency || '')) return false;
  if (Number(incoming.difficulty || 2) !== Number(existing.difficulty)) return false;
  if (((incoming.title as string) || null) !== ((existing.title as string) || null)) return false;
  if (((incoming.vignette as string) || null) !== ((existing.vignette as string) || null)) return false;
  if (String(incoming.stem || '').trim() !== String(existing.stem || '').trim()) return false;
  if (String(incoming.rationale || '').trim() !== String(existing.rationale || '').trim()) return false;
  if (((incoming.guideline_ref as string) || null) !== ((existing.guideline_ref as string) || null)) return false;

  const existingSubtypes = Array.isArray(existing.molecular_subtypes) ? (existing.molecular_subtypes as string[]) : [];
  const incomingSubtypes = Array.isArray(incoming.molecular_subtypes) ? (incoming.molecular_subtypes as string[]) : [];
  if (!areStringArraysEqual(existingSubtypes, incomingSubtypes)) return false;

  const incomingDois = Array.isArray(incoming.trial_dois) ? (incoming.trial_dois as string[]).map(normalizeDoi) : [];
  if (!areStringArraysEqual(existingTrialDois.map(normalizeDoi), incomingDois)) return false;

  if (!areOptionsEqual(existingOpts, incomingOpts)) return false;

  return true;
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
    sourceKey: string;
    itemIndex: number;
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

      if (type === 'caso_clinico' && (!itemObj.molecular_subtypes || !Array.isArray(itemObj.molecular_subtypes))) {
        const classification = classifyMolecularSubtypes(itemObj);
        if (classification.canClassify) {
          itemObj.molecular_subtypes = classification.subtypes;
        } else if (options.scenarioSlug === 'her2-temprano') {
          itemObj.molecular_subtypes = ['luminal_b_her2pos', 'her2_enriquecido'];
        }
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

      const fileName = path.basename(file);
      const explicitKey = itemObj.key || itemObj.source_key;
      const scenarioPrefix = options.scenarioSlug || 'her2-temprano';
      const sourceKey = explicitKey
        ? String(explicitKey)
        : `${scenarioPrefix}/${fileName}#${idx}`;

      report.validCount++;
      const hash = computeContentHash(itemObj);
      validItemsToInsert.push({
        type,
        data: itemObj,
        hash,
        file,
        sourceKey,
        itemIndex: idx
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

  // Ordenar items para procesar: ensayos, capítulos, nodos, aristas, luego preguntas y flashcards
  const typePriority: Record<string, number> = {
    ensayo: 1,
    capitulo_ruta: 2,
    nodo_algoritmo: 3,
    arista_algoritmo: 4,
    flashcard: 5,
    pregunta_control: 6,
    caso_clinico: 7
  };
  validItemsToInsert.sort((a, b) => (typePriority[a.type] || 99) - (typePriority[b.type] || 99));

  // Validar escenario obligatorio si hay preguntas o casos clínicos
  const hasQuestions = validItemsToInsert.some(
    (i) => i.type === 'caso_clinico' || i.type === 'pregunta_control'
  );

  let defaultScenarioId: string | null = null;
  let defaultChapterId: string | null = null;

  if (options.scenarioSlug) {
    const dbSlug = resolveDbScenarioSlug(options.scenarioSlug);
    const { data: scData, error: scErr } = await supabase
      .from('scenarios')
      .select('id, slug')
      .eq('slug', dbSlug)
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
  } else if (hasQuestions) {
    throw new Error('El parámetro --scenario <slug> es obligatorio para importar casos y preguntas.');
  }

  // Pre-cargar catálogo de fármacos para vinculación rápida y advertencias
  const { data: catalogDrugs } = await supabase
    .from('drugs')
    .select('id, generic_name, abbreviation, brand_names');

  // Mapa de DOI (minúsculas) -> trial_id para vincular question_trials
  const doiToTrialId = new Map<string, string>();
  const cleanedEdgeScenarios = new Set<string>();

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

      // Buscar primero por DOI (identificador único canónico del ensayo) para reconciliación
      const { data: byDoi } = await supabase
        .from('trials')
        .select('*')
        .eq('doi', doi)
        .maybeSingle();

      let matchedTrial = byDoi;
      if (!matchedTrial && item.sourceKey) {
        const { data: bySourceKey } = await supabase
          .from('trials')
          .select('*')
          .eq('source_key', item.sourceKey)
          .maybeSingle();
        matchedTrial = bySourceKey;
      }

      if (matchedTrial) {
        doiToTrialId.set(doi, matchedTrial.id);

        const isSame = isTrialContentEqual(matchedTrial, item.data, doi);
        if (isSame) {
          // Reconciliar source_key si cambió o faltaba, sin crear versión ni despublicar
          if (item.sourceKey && matchedTrial.source_key !== item.sourceKey) {
            await supabase.from('trials').update({ source_key: item.sourceKey }).eq('id', matchedTrial.id);
            matchedTrial.source_key = item.sourceKey;
          }
          report.skippedCount++;
          continue;
        }

        // Si cambió el contenido: devolver a draft_ai (y si estaba published, crear content_versions y evento)
        const wasPublished = matchedTrial.status === 'published';
        const newStatus = 'draft_ai';
        const newVersion = wasPublished ? Number(matchedTrial.version || 1) + 1 : Number(matchedTrial.version || 1);

        if (wasPublished) {
          await supabase.from('content_versions').insert({
            entity_type: 'trials',
            entity_id: matchedTrial.id,
            version: matchedTrial.version || 1,
            snapshot: matchedTrial,
            published_by: (matchedTrial as Record<string, unknown>).reviewed_by || null,
            publication_mode: (matchedTrial as Record<string, unknown>).publication_mode || 'specialist'
          });

          await supabase.from('review_events').insert({
            entity_type: 'trials',
            entity_id: matchedTrial.id,
            version: newVersion,
            from_status: 'published',
            to_status: 'draft_ai',
            actor: null,
            actor_type: 'system',
            review_note: 'Despublicado automáticamente por reimportación con contenido modificado'
          });
        }

        const { error: updErr } = await supabase
          .from('trials')
          .update({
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
            source_key: item.sourceKey,
            status: newStatus,
            version: newVersion,
            review_note: wasPublished ? 'Despublicado por cambio de contenido en reimportación' : matchedTrial.review_note
          })
          .eq('id', matchedTrial.id);

        if (updErr) {
          report.errors.push({
            file: item.file,
            index: item.itemIndex,
            type: item.type,
            errors: [`Error actualizando ensayo '${item.data.acronym}': ${updErr.message}`]
          });
          continue;
        }

        // Actualizar brazos si se proporcionaron
        const arms = (item.data.arms as Array<Record<string, unknown>>) || [];
        if (arms.length > 0) {
          await supabase.from('trial_arms').delete().eq('trial_id', matchedTrial.id);
          const armsToInsert = arms.map((arm, armIdx) => ({
            trial_id: matchedTrial.id,
            label: String(arm.label || `Brazo ${armIdx + 1}`),
            description: String(arm.description || ''),
            is_control: Boolean(arm.is_control),
            sort: armIdx
          }));
          await supabase.from('trial_arms').insert(armsToInsert);
        }

        report.createdCount++;
        continue;
      }

      // No existe: INSERT nuevo
      const { data: insertedTrial, error: trialErr } = await supabase
        .from('trials')
        .insert({
          source_key: item.sourceKey,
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
          index: item.itemIndex,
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
            index: item.itemIndex,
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
      const isCase = item.type === 'caso_clinico';
      const scenarioId = (item.data.scenario_id as string) || defaultScenarioId;

      // Buscar si ya existe por scenario_id + source_key
      const { data: existingQ } = await supabase
        .from('questions')
        .select('*')
        .eq('scenario_id', scenarioId)
        .eq('source_key', item.sourceKey)
        .neq('status', 'superseded')
        .maybeSingle();

      let matchedQ = existingQ;
      if (!matchedQ) {
        if (isCase && item.data.title) {
          const { data: byTitle } = await supabase
            .from('questions')
            .select('*')
            .eq('scenario_id', scenarioId)
            .eq('title', String(item.data.title))
            .is('source_key', null)
            .neq('status', 'superseded')
            .maybeSingle();
          if (byTitle) {
            matchedQ = byTitle;
            await supabase.from('questions').update({ source_key: item.sourceKey }).eq('id', matchedQ.id);
            matchedQ.source_key = item.sourceKey;
          }
        } else {
          const { data: byStem } = await supabase
            .from('questions')
            .select('*')
            .eq('scenario_id', scenarioId)
            .eq('stem', stemText)
            .eq('tier', itemTier)
            .is('source_key', null)
            .neq('status', 'superseded')
            .maybeSingle();
          if (byStem) {
            matchedQ = byStem;
            await supabase.from('questions').update({ source_key: item.sourceKey }).eq('id', matchedQ.id);
            matchedQ.source_key = item.sourceKey;
          }
        }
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
          index: item.itemIndex,
          type: item.type,
          errors: [`El ensayo con DOI '${missingDoi}' no existe en la base de datos ni en el lote.`]
        });
        continue; // REGLA: no se importa la pieza si el ensayo no existe
      }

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
            index: item.itemIndex,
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
      const rawOptions = (item.data.options as OptionItem[]) || [];

      if (matchedQ) {
        // Fetch existing options and trials
        const { data: existingOpts } = await supabase
          .from('question_options')
          .select('letter, body, hint, is_correct, explanation')
          .eq('question_id', matchedQ.id);

        const { data: existingQt } = await supabase
          .from('question_trials')
          .select('trials(doi)')
          .eq('question_id', matchedQ.id);
        const existingTrialDois = (existingQt || [])
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          .map((row: any) => row.trials?.doi)
          .filter(Boolean);

        const isSame = isQuestionContentEqual(
          matchedQ,
          item.data,
          dbCompetency,
          existingOpts || [],
          rawOptions,
          existingTrialDois
        );
        if (isSame) {
          if (item.sourceKey && matchedQ.source_key !== item.sourceKey) {
            await supabase.from('questions').update({ source_key: item.sourceKey }).eq('id', matchedQ.id);
            matchedQ.source_key = item.sourceKey;
          }
          report.skippedCount++;
          continue;
        }

        // Si cambió el contenido: devolver a draft_ai (y si estaba published, crear content_versions y evento)
        const wasPublished = matchedQ.status === 'published';
        const newStatus = 'draft_ai';
        const newVersion = wasPublished ? Number(matchedQ.version || 1) + 1 : Number(matchedQ.version || 1);

        if (wasPublished) {
          await supabase.from('content_versions').insert({
            entity_type: 'questions',
            entity_id: matchedQ.id,
            version: matchedQ.version || 1,
            snapshot: { ...matchedQ, options: existingOpts || [] },
            published_by: (matchedQ as Record<string, unknown>).reviewed_by || null,
            publication_mode: (matchedQ as Record<string, unknown>).publication_mode || 'specialist'
          });

          await supabase.from('review_events').insert({
            entity_type: 'questions',
            entity_id: matchedQ.id,
            version: newVersion,
            from_status: 'published',
            to_status: 'draft_ai',
            actor: null,
            actor_type: 'system',
            review_note: 'Despublicada automáticamente por reimportación con contenido modificado'
          });
        }

        const { error: updQErr } = await supabase
          .from('questions')
          .update({
            tier: itemTier,
            competency: dbCompetency,
            difficulty: Number(item.data.difficulty || 2),
            title: (item.data.title as string) || stemText.slice(0, 80),
            vignette: (item.data.vignette as string) || (isCase ? 'Viñeta clínica de prueba' : null),
            vignette_data: (item.data.vignette_data as unknown[]) || [],
            stem: stemText,
            rationale: (item.data.rationale as string) || 'Justificación clínica de la opción correcta.',
            guideline_ref: (item.data.guideline_ref as string) || null,
            molecular_subtypes: Array.isArray(item.data.molecular_subtypes) ? item.data.molecular_subtypes : (matchedQ.molecular_subtypes || []),
            source_key: item.sourceKey,
            status: newStatus,
            version: newVersion,
            review_note: wasPublished ? 'Despublicado por cambio de contenido en reimportación' : matchedQ.review_note
          })
          .eq('id', matchedQ.id);

        if (updQErr) {
          report.errors.push({
            file: item.file,
            index: item.itemIndex,
            type: item.type,
            errors: [`Error actualizando pregunta en BD: ${updQErr.message}`]
          });
          continue;
        }

        // Reemplazar opciones
        await supabase.from('question_options').delete().eq('question_id', matchedQ.id);
        const seedContent = `${item.data.title || ''}|${item.data.stem || ''}|${item.data.vignette || ''}`;
        const { shuffledOptions, warning } = shuffleOptionsDeterministically(rawOptions, seedContent);
        if (warning) {
          report.warnings = report.warnings || [];
          report.warnings.push(`[${item.file}] Pregunta '${item.data.title || item.data.stem}': ${warning}`);
        }
        const optionsToInsert = shuffledOptions.map((opt) => ({
          question_id: matchedQ.id,
          letter: String(opt.letter),
          body: String(opt.body),
          hint: (opt.hint as string) || null,
          is_correct: Boolean(opt.is_correct),
          explanation: String(opt.explanation)
        }));
        await supabase.from('question_options').insert(optionsToInsert);

        // Reemplazar question_trials
        await supabase.from('question_trials').delete().eq('question_id', matchedQ.id);
        if (resolvedTrialIds.length > 0) {
          const trialLinks = resolvedTrialIds.map((tId) => ({
            question_id: matchedQ.id,
            trial_id: tId
          }));
          await supabase.from('question_trials').insert(trialLinks);
        }

        // Reemplazar question_drugs
        await supabase.from('question_drugs').delete().eq('question_id', matchedQ.id);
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

            if (matched && !drugIdsToLink.includes(matched.id)) {
              drugIdsToLink.push(matched.id);
            }
          }

          if (drugIdsToLink.length > 0) {
            const drugLinks = drugIdsToLink.map((dId) => ({
              question_id: matchedQ.id,
              drug_id: dId
            }));
            await supabase.from('question_drugs').insert(drugLinks);
          }
        }

        report.createdCount++;
        continue;
      }

      // No existe: INSERT nuevo
      const { data: insertedQ, error: qErr } = await supabase
        .from('questions')
        .insert({
          source_key: item.sourceKey,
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
          molecular_subtypes: Array.isArray(item.data.molecular_subtypes) ? item.data.molecular_subtypes : [],
          status: 'draft_ai',
          origin: 'ai',
          generation_job_id: jobId
        })
        .select('id')
        .single();

      if (qErr || !insertedQ) {
        report.errors.push({
          file: item.file,
          index: item.itemIndex,
          type: item.type,
          errors: [`Error insertando pregunta en BD: ${qErr?.message || 'Fallo desconocido'}`]
        });
        report.invalidCount++;
        continue;
      }

      // Insertar opciones (mezcladas deterministamente)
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
          index: item.itemIndex,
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
            index: item.itemIndex,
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
              index: item.itemIndex,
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
      const scenarioId = (item.data.scenario_id as string) || defaultScenarioId;
      let linkedTrialId: string | null = null;
      if (item.data.entity_type === 'trial' && item.data.entity_identifier) {
        const norm = normalizeDoi(String(item.data.entity_identifier));
        linkedTrialId = doiToTrialId.get(norm) || null;
        if (!linkedTrialId) {
          const { data: t } = await supabase.from('trials').select('id').eq('doi', norm).maybeSingle();
          if (t) linkedTrialId = t.id;
        }
      }

      // Comprobar si ya existe una flashcard con el mismo anverso en este escenario
      const frontText = String(item.data.front);
      let existingFcQuery = supabase.from('flashcards').select('id, front, back, detail, deck').eq('front', frontText);
      if (scenarioId) {
        existingFcQuery = existingFcQuery.eq('scenario_id', scenarioId);
      }
      const { data: existingFc } = await existingFcQuery.maybeSingle();

      if (existingFc) {
        const isFcSame =
          existingFc.front === frontText &&
          existingFc.back === String(item.data.back) &&
          (existingFc.detail || null) === ((item.data.detail as string) || (item.data.explanation as string) || null) &&
          existingFc.deck === ((item.data.deck as string) || 'general');

        if (isFcSame) {
          report.skippedCount++;
          continue;
        }

        // Actualizar flashcard existente
        await supabase
          .from('flashcards')
          .update({
            back: String(item.data.back),
            detail: (item.data.explanation as string) || (item.data.detail as string) || null,
            deck: (item.data.deck as string) || 'general',
            trial_id: linkedTrialId,
            status: 'draft_ai'
          })
          .eq('id', existingFc.id);

        report.createdCount++;
        continue;
      }

      const { error: fErr } = await supabase.from('flashcards').insert({
        scenario_id: scenarioId,
        trial_id: linkedTrialId,
        front: frontText,
        back: String(item.data.back),
        detail: (item.data.explanation as string) || (item.data.detail as string) || null,
        deck: (item.data.deck as string) || 'general',
        status: 'draft_ai',
        origin: 'ai',
        generation_job_id: jobId
      });

      if (fErr) {
        report.errors.push({
          file: item.file,
          index: item.itemIndex,
          type: item.type,
          errors: [`Error insertando flashcard en BD: ${fErr.message}`]
        });
        report.invalidCount++;
      } else {
        report.createdCount++;
      }
    }

    // 4. Tipo: CAPITULO_RUTA
    else if (item.type === 'capitulo_ruta') {
      const scenarioId = (item.data.scenario_id as string) || defaultScenarioId;
      const position = Number(item.data.position || 1);
      const title = String(item.data.title);
      const narrative = String(item.data.narrative);

      // Comprobar si ya existe por (scenario_id, position)
      let chQuery = supabase.from('route_chapters').select('*').eq('position', position);
      if (scenarioId) {
        chQuery = chQuery.eq('scenario_id', scenarioId);
      }
      const { data: existingCh } = await chQuery.maybeSingle();

      let chapterId: string | null = null;
      if (existingCh) {
        chapterId = existingCh.id;
        const isChSame =
          existingCh.title === title &&
          existingCh.narrative === narrative &&
          (existingCh.era || null) === ((item.data.era as string) || null) &&
          (existingCh.paradigm_shift || null) === ((item.data.paradigm_shift as string) || null);

        if (isChSame) {
          report.skippedCount++;
        } else {
          await supabase
            .from('route_chapters')
            .update({
              title,
              era: (item.data.era as string) || null,
              narrative,
              paradigm_shift: (item.data.paradigm_shift as string) || null,
              reading_minutes: Number(item.data.reading_minutes || 5),
              status: 'draft_ai'
            })
            .eq('id', existingCh.id);
          report.createdCount++;
        }
      } else {
        const { data: newCh, error: chErr } = await supabase
          .from('route_chapters')
          .insert({
            scenario_id: scenarioId,
            position,
            title,
            era: (item.data.era as string) || null,
            narrative,
            paradigm_shift: (item.data.paradigm_shift as string) || null,
            reading_minutes: Number(item.data.reading_minutes || 5),
            status: 'draft_ai',
            origin: 'ai',
            generation_job_id: jobId
          })
          .select('id')
          .single();

        if (chErr || !newCh) {
          report.errors.push({
            file: item.file,
            index: item.itemIndex,
            type: item.type,
            errors: [`Error insertando capítulo en BD: ${chErr?.message || 'Fallo desconocido'}`]
          });
          report.invalidCount++;
          continue;
        }
        chapterId = newCh.id;
        report.createdCount++;
      }

      // Vincular chapter_trials si se proveyeron trial_acronyms
      if (chapterId && Array.isArray(item.data.trial_acronyms)) {
        if (typeof supabase.from('chapter_trials').delete === 'function') {
          await supabase.from('chapter_trials').delete().eq('chapter_id', chapterId);
        }
        for (const acr of item.data.trial_acronyms as string[]) {
          const { data: tr } = await supabase.from('trials').select('id').eq('acronym', acr).maybeSingle();
          if (tr) {
            await supabase.from('chapter_trials').insert({
              chapter_id: chapterId,
              trial_id: tr.id
            });
          }
        }
      }

      // Vincular chapter_drugs si se proveyeron drug_names
      if (chapterId && Array.isArray(item.data.drug_names)) {
        if (typeof supabase.from('chapter_drugs').delete === 'function') {
          await supabase.from('chapter_drugs').delete().eq('chapter_id', chapterId);
        }
        for (const dName of item.data.drug_names as string[]) {
          const norm = normalizeDrugName(dName);
          const dr = (catalogDrugs || []).find((cd) => {
            if (normalizeDrugName(cd.generic_name) === norm) return true;
            if (cd.abbreviation && normalizeDrugName(cd.abbreviation) === norm) return true;
            if (Array.isArray(cd.brand_names) && cd.brand_names.some((bn: string) => normalizeDrugName(bn) === norm)) return true;
            return false;
          });
          if (dr) {
            await supabase.from('chapter_drugs').insert({
              chapter_id: chapterId,
              drug_id: dr.id,
              emphasis: 'primary'
            });
          }
        }
      }
    }

    // 5. Tipo: NODO_ALGORITMO
    else if (item.type === 'nodo_algoritmo') {
      const scenarioId = (item.data.scenario_id as string) || defaultScenarioId;
      const title = String(item.data.title);
      const kind = String(item.data.kind);
      const sort = Number(item.data.sort || 0);

      if (!scenarioId) {
        report.errors.push({
          file: item.file,
          index: item.itemIndex,
          type: item.type,
          errors: ['scenario_id es obligatorio para importar nodo_algoritmo.']
        });
        report.invalidCount++;
        continue;
      }

      // Comprobar si ya existe por (scenario_id, title) o por (scenario_id, sort) si está en draft_ai
      let existingNode = null;
      const { data: byTitle } = await supabase
        .from('algorithm_nodes')
        .select('*')
        .eq('scenario_id', scenarioId)
        .eq('title', title)
        .neq('status', 'superseded')
        .maybeSingle();
      existingNode = byTitle;

      if (!existingNode && sort !== undefined) {
        const { data: bySort } = await supabase
          .from('algorithm_nodes')
          .select('*')
          .eq('scenario_id', scenarioId)
          .eq('sort', sort)
          .eq('status', 'draft_ai')
          .maybeSingle();
        existingNode = bySort;
      }

      const rawTiers = Array.isArray(item.data.tiers) ? (item.data.tiers as number[]) : [1, 3];
      const tiers = rawTiers.filter((t) => t === 1 || t === 3);

      const nodePayload = {
        scenario_id: scenarioId,
        kind,
        kicker: (item.data.kicker as string) || null,
        title,
        detail: (item.data.detail as string) || null,
        regimen_id: null,
        tiers,
        tier_note: (item.data.tier_note as string) || null,
        evidence_level: (item.data.evidence_level as string) || null,
        sort,
        status: 'draft_ai',
        origin: 'ai',
        generation_job_id: jobId
      };

      let nodeId: string | null = null;
      if (existingNode) {
        const isSame =
          existingNode.kind === kind &&
          (existingNode.kicker || null) === nodePayload.kicker &&
          (existingNode.detail || null) === nodePayload.detail &&
          (existingNode.tier_note || null) === nodePayload.tier_note &&
          (existingNode.evidence_level || null) === nodePayload.evidence_level &&
          existingNode.sort === sort &&
          JSON.stringify(existingNode.tiers || []) === JSON.stringify(tiers);

        if (isSame) {
          report.skippedCount++;
          nodeId = existingNode.id;
        } else {
          await supabase.from('algorithm_nodes').update(nodePayload).eq('id', existingNode.id);
          nodeId = existingNode.id;
          report.createdCount++;
        }
      } else {
        const { data: newNode, error: nErr } = await supabase
          .from('algorithm_nodes')
          .insert(nodePayload)
          .select('id')
          .single();

        if (nErr || !newNode) {
          report.errors.push({
            file: item.file,
            index: item.itemIndex,
            type: item.type,
            errors: [`Error insertando nodo de algoritmo: ${nErr?.message || 'Fallo desconocido'}`]
          });
          report.invalidCount++;
          continue;
        }
        nodeId = newNode.id;
        report.createdCount++;
      }

      // Vincular node_trials si se proveyeron trial_acronyms
      if (nodeId && Array.isArray(item.data.trial_acronyms)) {
        for (const acr of item.data.trial_acronyms as string[]) {
          const { data: tr } = await supabase.from('trials').select('id').eq('acronym', acr).maybeSingle();
          if (tr) {
            await supabase
              .from('node_trials')
              .upsert({ node_id: nodeId, trial_id: tr.id }, { onConflict: 'node_id,trial_id' });
          }
        }
      }
    }

    // 6. Tipo: ARISTA_ALGORITMO
    else if (item.type === 'arista_algoritmo') {
      const scenarioId = (item.data.scenario_id as string) || defaultScenarioId;
      const fromTitle = String(item.data.from_node_title);
      const toTitle = String(item.data.to_node_title);
      const label = (item.data.label as string) || null;
      const tone = (item.data.tone as string) || 'neutral';
      const sort = Number(item.data.sort || 0);

      if (!scenarioId) {
        report.errors.push({
          file: item.file,
          index: item.itemIndex,
          type: item.type,
          errors: ['scenario_id es obligatorio para importar arista_algoritmo.']
        });
        report.invalidCount++;
        continue;
      }

      if (!cleanedEdgeScenarios.has(scenarioId)) {
        if (typeof supabase.from('algorithm_edges').delete === 'function') {
          await supabase.from('algorithm_edges').delete().eq('scenario_id', scenarioId);
        }
        cleanedEdgeScenarios.add(scenarioId);
      }

      // Buscar nodos origen y destino por título y scenario_id
      const { data: fromNode } = await supabase
        .from('algorithm_nodes')
        .select('id')
        .eq('scenario_id', scenarioId)
        .eq('title', fromTitle)
        .neq('status', 'superseded')
        .maybeSingle();

      const { data: toNode } = await supabase
        .from('algorithm_nodes')
        .select('id')
        .eq('scenario_id', scenarioId)
        .eq('title', toTitle)
        .neq('status', 'superseded')
        .maybeSingle();

      if (!fromNode || !toNode) {
        report.errors.push({
          file: item.file,
          index: item.itemIndex,
          type: item.type,
          errors: [
            `No se pudieron resolver los nodos para la arista: from='${fromTitle}' (${fromNode?.id}), to='${toTitle}' (${toNode?.id})`
          ]
        });
        report.invalidCount++;
        continue;
      }

      // Comprobar si ya existe la arista (scenario_id, from_node, to_node)
      const { data: existingEdge } = await supabase
        .from('algorithm_edges')
        .select('id, label, tone, sort')
        .eq('scenario_id', scenarioId)
        .eq('from_node', fromNode.id)
        .eq('to_node', toNode.id)
        .maybeSingle();

      if (existingEdge) {
        const isSame =
          (existingEdge.label || null) === label &&
          existingEdge.tone === tone &&
          existingEdge.sort === sort;

        if (isSame) {
          report.skippedCount++;
        } else {
          await supabase
            .from('algorithm_edges')
            .update({ label, tone, sort })
            .eq('id', existingEdge.id);
          report.createdCount++;
        }
      } else {
        const { error: eErr } = await supabase.from('algorithm_edges').insert({
          scenario_id: scenarioId,
          from_node: fromNode.id,
          to_node: toNode.id,
          label,
          tone,
          sort
        });

        if (eErr) {
          report.errors.push({
            file: item.file,
            index: item.itemIndex,
            type: item.type,
            errors: [`Error insertando arista en BD: ${eErr.message}`]
          });
          report.invalidCount++;
          continue;
        }
        report.createdCount++;
      }
    }
  }

  // Post-proceso: vincular chapter_nodes si los capítulos importados especificaron node_titles
  for (const item of validItemsToInsert.filter((i) => i.type === 'capitulo_ruta')) {
    if (Array.isArray(item.data.node_titles) && item.data.node_titles.length > 0) {
      const scenarioId = (item.data.scenario_id as string) || defaultScenarioId;
      const position = Number(item.data.position || 1);
      const { data: ch } = await supabase
        .from('route_chapters')
        .select('id')
        .eq('scenario_id', scenarioId)
        .eq('position', position)
        .maybeSingle();

      if (ch) {
        if (typeof supabase.from('chapter_nodes').delete === 'function') {
          await supabase.from('chapter_nodes').delete().eq('chapter_id', ch.id);
        }
        for (const nTitle of item.data.node_titles as string[]) {
          const { data: node } = await supabase
            .from('algorithm_nodes')
            .select('id')
            .eq('scenario_id', scenarioId)
            .eq('title', nTitle)
            .neq('status', 'superseded')
            .maybeSingle();

          if (node) {
            await supabase
              .from('chapter_nodes')
              .upsert(
                { chapter_id: ch.id, node_id: node.id },
                { onConflict: 'chapter_id,node_id' }
              );
          }
        }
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
