import fs from 'node:fs';
import path from 'node:path';
import { SupabaseClient } from '@supabase/supabase-js';
import { createPipelineSupabaseClient } from '../db/supabaseClient';
import { getRepoRoot } from '../prompts/promptLoader';

export interface ExportReviewOptions {
  scenarioSlug: string;
  status?: string;
  outputDir?: string;
  maxPerBatch?: number;
  date?: string;
  supabase?: SupabaseClient;
}

export interface ExportReviewResult {
  scenarioSlug: string;
  totalPieces: number;
  files: string[];
}

interface QuestionExportRow {
  id: string;
  kind: string;
  tier: number;
  competency: string;
  difficulty: number;
  version: number;
  status: string;
  title: string | null;
  vignette: string | null;
  stem: string;
  rationale: string;
  guideline_ref: string | null;
  generation_job_id: string | null;
  options: Array<{
    letter: string;
    body: string;
    is_correct: boolean;
    explanation: string;
  }>;
  trials: Array<{
    id: string;
    acronym: string;
    doi: string;
  }>;
  checks: Array<{
    check_name: string;
    severity: string;
    passed: boolean;
    reason: string | null;
  }>;
  prompt_version?: string;
}

interface TrialExportRow {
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
  ci_level: number;
  p_value: string | null;
  key_results: string | null;
  practice_change: string | null;
  citation: string | null;
  doi: string;
  pmid: string | null;
  doi_verified: boolean;
  abstract_snapshot: string | null;
  status: string;
  version: number;
  generation_job_id: string | null;
  arms: Array<{
    label: string;
    description: string;
    is_control: boolean;
    sort: number;
  }>;
  checks: Array<{
    check_name: string;
    severity: string;
    passed: boolean;
    reason: string | null;
  }>;
  prompt_version?: string;
}

type ExportPiece =
  | { type: 'trial'; data: TrialExportRow }
  | { type: 'question'; data: QuestionExportRow };

function formatCheckReason(detail: unknown, passed: boolean): string {
  if (detail && typeof detail === 'object') {
    const d = detail as Record<string, unknown>;
    if (Array.isArray(d.missingNumbers) && d.missingNumbers.length > 0) {
      return d.missingNumbers.join('; ');
    }
    if (typeof d.reason === 'string' && d.reason.trim()) return d.reason;
    if (typeof d.error === 'string' && d.error.trim()) return d.error;
    if (typeof d.message === 'string' && d.message.trim()) return d.message;
    if (!passed) {
      const keys = Object.keys(d);
      if (keys.length > 0) return JSON.stringify(d);
    }
  }
  return passed ? 'OK' : 'Fallo de verificación';
}

export async function exportReviewBatch(options: ExportReviewOptions): Promise<ExportReviewResult> {
  const root = getRepoRoot();
  const supabase = options.supabase || createPipelineSupabaseClient();
  const scenarioSlug = options.scenarioSlug;
  const maxPerBatch = options.maxPerBatch || 20;
  const dateStr = options.date || new Date().toISOString().slice(0, 10);
  const outDir = options.outputDir || path.resolve(root, `docs/review/${scenarioSlug}`);

  // 1. Obtener escenario
  const { data: scenario, error: scErr } = await supabase
    .from('scenarios')
    .select('id, slug, name')
    .eq('slug', scenarioSlug)
    .single();

  if (scErr || !scenario) {
    throw new Error(`Escenario no encontrado: ${scenarioSlug}`);
  }

  // 2. Obtener preguntas no publicadas (ni superseded)
  let qQuery = supabase
    .from('questions')
    .select(`
      id, kind, tier, competency, difficulty, version, status,
      title, vignette, stem, rationale, guideline_ref, generation_job_id
    `)
    .eq('scenario_id', scenario.id)
    .neq('status', 'published')
    .neq('status', 'superseded');

  if (options.status) {
    qQuery = qQuery.eq('status', options.status);
  }

  const { data: questionsData, error: qErr } = await qQuery.order('created_at', { ascending: true });
  if (qErr) {
    throw new Error(`Error consultando preguntas: ${qErr.message}`);
  }

  const questionIds = (questionsData || []).map((q) => q.id);

  // 3. Consultar opciones, vínculos a ensayos, checks y prompt_version de preguntas
  const questions: QuestionExportRow[] = [];
  const referencedTrialIds = new Set<string>();

  if (questionIds.length > 0) {
    const { data: optsData } = await supabase
      .from('question_options')
      .select('question_id, letter, body, is_correct, explanation')
      .in('question_id', questionIds)
      .order('letter', { ascending: true });

    const { data: qTrialsData } = await supabase
      .from('question_trials')
      .select('question_id, trial_id, trials(id, acronym, doi)')
      .in('question_id', questionIds);

    const { data: qChecksData } = await supabase
      .from('verification_checks')
      .select('entity_id, version, check_name, severity, passed, detail')
      .eq('entity_type', 'questions')
      .in('entity_id', questionIds);

    const jobIds = Array.from(new Set((questionsData || []).map((q) => q.generation_job_id).filter(Boolean)));
    const jobPromptMap: Record<string, string> = {};
    if (jobIds.length > 0) {
      const { data: jobsData } = await supabase
        .from('generation_jobs')
        .select('id, prompt_version')
        .in('id', jobIds);
      (jobsData || []).forEach((j) => {
        jobPromptMap[j.id] = j.prompt_version;
      });
    }

    const optsByQ: Record<string, QuestionExportRow['options']> = {};
    (optsData || []).forEach((opt) => {
      if (!optsByQ[opt.question_id]) optsByQ[opt.question_id] = [];
      optsByQ[opt.question_id].push({
        letter: opt.letter,
        body: opt.body,
        is_correct: opt.is_correct,
        explanation: opt.explanation
      });
    });

    const trialsByQ: Record<string, QuestionExportRow['trials']> = {};
    ((qTrialsData as unknown as Array<{ question_id: string; trials: { id: string; acronym: string; doi: string } | null }>) || []).forEach((qt) => {
      if (!trialsByQ[qt.question_id]) trialsByQ[qt.question_id] = [];
      if (qt.trials) {
        trialsByQ[qt.question_id].push({
          id: qt.trials.id,
          acronym: qt.trials.acronym,
          doi: qt.trials.doi
        });
        referencedTrialIds.add(qt.trials.id);
      }
    });

    const checksByQ: Record<string, QuestionExportRow['checks']> = {};
    (qChecksData || []).forEach((c) => {
      const key = `${c.entity_id}:${c.version}`;
      if (!checksByQ[key]) checksByQ[key] = [];
      const reason = (c as { reason?: string }).reason || formatCheckReason((c as { detail?: unknown }).detail, c.passed);
      checksByQ[key].push({
        check_name: c.check_name,
        severity: c.severity,
        passed: c.passed,
        reason
      });
    });

    for (const q of questionsData || []) {
      const checksKey = `${q.id}:${q.version}`;
      questions.push({
        ...q,
        options: optsByQ[q.id] || [],
        trials: trialsByQ[q.id] || [],
        checks: checksByQ[checksKey] || [],
        prompt_version: q.generation_job_id ? jobPromptMap[q.generation_job_id] : undefined
      });
    }
  }

  // 4. Obtener ensayos vinculados que NO estén publicados
  const trials: TrialExportRow[] = [];
  const trialIdList = Array.from(referencedTrialIds);

  if (trialIdList.length > 0) {
    let tQuery = supabase
      .from('trials')
      .select(`
        id, acronym, title, year, phase, n, population, design, primary_endpoint,
        hr, ci_low, ci_high, ci_level, p_value, key_results, practice_change,
        citation, doi, pmid, doi_verified, abstract_snapshot, status, version, generation_job_id
      `)
      .in('id', trialIdList)
      .neq('status', 'published');

    if (options.status) {
      tQuery = tQuery.eq('status', options.status);
    }

    const { data: trialsData, error: tErr } = await tQuery;
    if (tErr) {
      throw new Error(`Error consultando ensayos: ${tErr.message}`);
    }

    if (trialsData && trialsData.length > 0) {
      const tIds = trialsData.map((t) => t.id);
      const { data: armsData } = await supabase
        .from('trial_arms')
        .select('trial_id, label, description, is_control, sort')
        .in('trial_id', tIds)
        .order('sort', { ascending: true });

      const { data: tChecksData } = await supabase
        .from('verification_checks')
        .select('entity_id, version, check_name, severity, passed, detail')
        .eq('entity_type', 'trials')
        .in('entity_id', tIds);

      const armsByT: Record<string, TrialExportRow['arms']> = {};
      (armsData || []).forEach((a) => {
        if (!armsByT[a.trial_id]) armsByT[a.trial_id] = [];
        armsByT[a.trial_id].push({
          label: a.label,
          description: a.description,
          is_control: a.is_control,
          sort: a.sort
        });
      });

      const checksByT: Record<string, TrialExportRow['checks']> = {};
      (tChecksData || []).forEach((c) => {
        const key = `${c.entity_id}:${c.version}`;
        if (!checksByT[key]) checksByT[key] = [];
        const reason = (c as { reason?: string }).reason || formatCheckReason((c as { detail?: unknown }).detail, c.passed);
        checksByT[key].push({
          check_name: c.check_name,
          severity: c.severity,
          passed: c.passed,
          reason
        });
      });

      for (const t of trialsData) {
        const checksKey = `${t.id}:${t.version}`;
        trials.push({
          ...t,
          ci_level: t.ci_level || 95,
          arms: armsByT[t.id] || [],
          checks: checksByT[checksKey] || []
        });
      }
    }
  }

  // 5. Agrupar piezas (ensayos primero, luego casos)
  const allPieces: ExportPiece[] = [
    ...trials.map((t) => ({ type: 'trial' as const, data: t })),
    ...questions.map((q) => ({ type: 'question' as const, data: q }))
  ];

  if (allPieces.length === 0) {
    return {
      scenarioSlug,
      totalPieces: 0,
      files: []
    };
  }

  // 6. Dividir en lotes de máximo maxPerBatch (20)
  fs.mkdirSync(outDir, { recursive: true });
  const generatedFiles: string[] = [];
  const totalBatches = Math.ceil(allPieces.length / maxPerBatch);

  for (let batchIdx = 0; batchIdx < totalBatches; batchIdx++) {
    const batchNumber = batchIdx + 1;
    const batchPieces = allPieces.slice(batchIdx * maxPerBatch, (batchIdx + 1) * maxPerBatch);
    const fileName = `${dateStr}-lote-${batchNumber}.md`;
    const filePath = path.join(outDir, fileName);

    const mdContent = renderBatchMarkdown({
      scenarioName: scenario.name,
      scenarioSlug: scenario.slug,
      batchNumber,
      totalBatches,
      date: dateStr,
      pieces: batchPieces
    });

    fs.writeFileSync(filePath, mdContent, 'utf8');
    generatedFiles.push(filePath);
  }

  return {
    scenarioSlug,
    totalPieces: allPieces.length,
    files: generatedFiles
  };
}

function renderBatchMarkdown(params: {
  scenarioName: string;
  scenarioSlug: string;
  batchNumber: number;
  totalBatches: number;
  date: string;
  pieces: ExportPiece[];
}): string {
  const lines: string[] = [];

  lines.push(`# Lote de Revisión Clínica · ${params.scenarioName}`);
  lines.push(`- **Escenario:** \`${params.scenarioSlug}\``);
  lines.push(`- **Fecha de exportación:** ${params.date}`);
  lines.push(`- **Lote:** ${params.batchNumber} de ${params.totalBatches} (${params.pieces.length} piezas)`);
  lines.push(`- **Destinatario:** Coordinador Clínico IA (Claude)`);
  lines.push('');
  lines.push('---');
  lines.push('');

  params.pieces.forEach((piece, idx) => {
    const itemNum = idx + 1;

    if (piece.type === 'trial') {
      const t = piece.data;
      const shortId = t.id.slice(0, 8);
      lines.push(`## ${itemNum}. [ENSAYO] ${t.acronym} (${t.year}) · ID corto: \`${shortId}\``);
      if (t.checks.length === 0) {
        lines.push('');
        lines.push('> ⚠️ **SIN VERIFICAR** — Esta ficha no tiene checks de verificación registrados.');
      }
      lines.push(`- **UUID:** \`${t.id}\` | **Versión:** v${t.version} | **Estado:** \`${t.status}\``);
      lines.push(`- **Título:** ${t.title}`);
      lines.push(`- **DOI:** [${t.doi}](https://doi.org/${t.doi}) (${t.doi_verified ? 'DOI Verificado' : 'DOI NO verificado'}) | **PMID:** ${t.pmid || 'N/A'}`);
      lines.push(`- **Fase:** ${t.phase || 'N/A'} | **N:** ${t.n || 'N/A'} | **Diseño:** ${t.design || 'N/A'}`);
      lines.push(`- **Población:** ${t.population || 'N/A'}`);
      lines.push(`- **Endpoint primario:** ${t.primary_endpoint || 'N/A'}`);
      lines.push(`- **Resultados:** HR = ${t.hr ?? 'N/A'} (IC ${t.ci_level}%: ${t.ci_low ?? 'N/A'}–${t.ci_high ?? 'N/A'}, p = ${t.p_value ?? 'N/A'})`);
      if (t.key_results) lines.push(`- **Key Results:** ${t.key_results}`);
      if (t.practice_change) lines.push(`- **Cambio de práctica:** ${t.practice_change}`);

      if (t.arms && t.arms.length > 0) {
        lines.push('');
        lines.push('**Brazos:**');
        t.arms.forEach((arm) => {
          lines.push(`- **${arm.label}** (${arm.is_control ? 'Control' : 'Experimental'}): ${arm.description}`);
        });
      }

      if (t.abstract_snapshot) {
        lines.push('');
        lines.push('**Abstract Snapshot:**');
        lines.push(`> ${t.abstract_snapshot.replace(/\n/g, ' ')}`);
      }

      lines.push('');
      lines.push('**Checks de verificación:**');
      if (t.checks.length === 0) {
        lines.push('- ⚠️ **SIN VERIFICAR**: Sin checks registrados');
      } else {
        t.checks.forEach((c) => {
          const icon = c.passed ? '✅' : c.severity === 'block' ? '❌ [BLOCK]' : '⚠️ [WARN]';
          lines.push(`- ${icon} \`${c.check_name}\`: ${c.reason || 'OK'}`);
        });
      }
    } else {
      const q = piece.data;
      const shortId = q.id.slice(0, 8);
      lines.push(`## ${itemNum}. [CASO CLÍNICO] ${q.title || shortId} · ID corto: \`${shortId}\``);
      if (q.checks.length === 0) {
        lines.push('');
        lines.push('> ⚠️ **SIN VERIFICAR** — Esta pieza no tiene checks de verificación registrados.');
      }
      lines.push(`- **UUID:** \`${q.id}\` | **Tipo:** \`${q.kind}\` | **Tier:** ${q.tier} | **Competencia:** \`${q.competency}\``);
      lines.push(`- **Dificultad:** ${q.difficulty}/3 | **Versión:** v${q.version} | **Prompt:** \`${q.prompt_version || 'v2'}\` | **Estado:** \`${q.status}\``);
      lines.push(`- **Guía clínica:** ${q.guideline_ref || 'N/A'}`);
      if (q.trials.length > 0) {
        const trialsStr = q.trials.map((tr) => `**${tr.acronym}** (${tr.doi})`).join(', ');
        lines.push(`- **Ensayos respaldados:** ${trialsStr}`);
      }

      if (q.vignette) {
        lines.push('');
        lines.push('**Viñeta clínica:**');
        lines.push(`> ${q.vignette}`);
      }

      lines.push('');
      lines.push(`**Pregunta:** ${q.stem}`);
      lines.push('');
      lines.push('**Opciones:**');
      q.options.forEach((opt) => {
        const correctBadge = opt.is_correct ? ' **(CORRECTA)**' : '';
        lines.push(`- **[${opt.letter}]** ${opt.body}${correctBadge}`);
        lines.push(`  - *Justificación:* ${opt.explanation}`);
      });

      lines.push('');
      lines.push(`**Justificación general:** ${q.rationale}`);

      lines.push('');
      lines.push('**Checks de verificación:**');
      if (q.checks.length === 0) {
        lines.push('- ⚠️ **SIN VERIFICAR**: Sin checks registrados');
      } else {
        q.checks.forEach((c) => {
          const icon = c.passed ? '✅' : c.severity === 'block' ? '❌ [BLOCK]' : '⚠️ [WARN]';
          lines.push(`- ${icon} \`${c.check_name}\`: ${c.reason || 'OK'}`);
        });
      }
    }

    lines.push('');
    lines.push('---');
    lines.push('');
  });

  return lines.join('\n');
}
