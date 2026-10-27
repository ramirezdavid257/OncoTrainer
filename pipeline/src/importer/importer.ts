import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { SupabaseClient } from '@supabase/supabase-js';
import { detectEntityType, validateEntity } from '../validate/entityValidator';
import { createPipelineSupabaseClient } from '../db/supabaseClient';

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
    errors: []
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

  // Si es --dry-run o no hay válidos, retornar reporte preliminar sin tocar la BD
  if (options.dryRun || validItemsToInsert.length === 0) {
    return report;
  }

  const supabase = options.client || createPipelineSupabaseClient();

  // Obtener escenario por defecto si los items lo requieren
  let defaultScenarioId: string | null = null;
  let defaultChapterId: string | null = null;

  if (options.scenarioSlug) {
    const { data: scData } = await supabase
      .from('scenarios')
      .select('id')
      .eq('slug', options.scenarioSlug)
      .maybeSingle();
    defaultScenarioId = scData?.id ?? null;
  }

  if (!defaultScenarioId) {
    const { data: scData } = await supabase.from('scenarios').select('id').limit(1).maybeSingle();
    defaultScenarioId = scData?.id ?? null;
  }

  if (defaultScenarioId) {
    const { data: chData } = await supabase
      .from('route_chapters')
      .select('id')
      .eq('scenario_id', defaultScenarioId)
      .limit(1)
      .maybeSingle();
    defaultChapterId = chData?.id ?? null;
  }

  // Crear generation_job para este lote
  const allHashes = validItemsToInsert.map((i) => i.hash);
  const { data: jobData, error: jobErr } = await supabase
    .from('generation_jobs')
    .insert({
      entity_type: validItemsToInsert[0]?.type || 'questions',
      prompt_key: 'manual_import',
      prompt_version: 'v1',
      model: 'manual',
      status: 'running',
      scope: {
        origin: 'manual',
        is_fixture: Boolean(options.isFixture),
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
    // Idempotencia: comprobar si ya existe pregunta idéntica en el escenario
    if (item.type === 'pregunta_control' || item.type === 'caso_clinico') {
      const stemText = String(item.data.stem || '');
      const itemTier = Number(item.data.tier || 1);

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

      const isCase = item.type === 'caso_clinico';
      const scenarioId = (item.data.scenario_id as string) || defaultScenarioId;
      let chapterId = (item.data.chapter_id as string) || defaultChapterId;

      // Si es control y no hay chapter_id, crear un capítulo fixture para satisfacer el check constraint
      if (!isCase && !chapterId && scenarioId) {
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
      }

      const { data: insertedQ, error: qErr } = await supabase
        .from('questions')
        .insert({
          kind: isCase ? 'clinical_case' : 'chapter_check',
          scenario_id: scenarioId,
          chapter_id: chapterId,
          tier: itemTier,
          competency: (item.data.competency as string) || 'treatment_selection',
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

      if (qErr) {
        report.errors.push({
          file: item.file,
          index: 0,
          type: item.type,
          errors: [`Error insertando pregunta en BD: ${qErr.message}`]
        });
        continue;
      }

      // Insertar opciones
      const optionsList = (item.data.options as Array<Record<string, unknown>>) || [];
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
        report.errors.push({
          file: item.file,
          index: 0,
          type: item.type,
          errors: [`Error insertando opciones en BD: ${optErr.message}`]
        });
      } else {
        report.createdCount++;
      }
    } else if (item.type === 'flashcard') {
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
