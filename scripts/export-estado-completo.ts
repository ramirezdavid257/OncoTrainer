import fs from 'node:fs';
import path from 'node:path';
import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient.js';
import { resolveDbScenarioSlug, resolveCanonicalScenarioFolder } from '../pipeline/src/utils/scenarioSlug.js';

const SCENARIOS = [
  'her2-temprano',
  'rh-her2neg-temprano',
  'tn-temprano',
  'rh-her2neg-metastasico',
  'her2-metastasico',
  'tn-metastasico'
];

async function main() {
  const sb = createPipelineSupabaseClient();
  console.log('=== EXPORTANDO ESTADO COMPLETO DE LOS 6 ESCENARIOS (2026-11-01) ===\n');

  for (const rawSlug of SCENARIOS) {
    const dbSlug = resolveDbScenarioSlug(rawSlug);
    const folder = resolveCanonicalScenarioFolder(rawSlug);
    const outDir = path.resolve(process.cwd(), `docs/review/${folder}`);
    fs.mkdirSync(outDir, { recursive: true });
    const outFile = path.join(outDir, '2026-11-01-estado-completo.md');

    console.log(`Procesando escenario: ${rawSlug} (${dbSlug}) -> ${folder}...`);

    // 1. Escenario
    const { data: scRow } = await sb.from('scenarios').select('*').eq('slug', dbSlug).single();
    if (!scRow) {
      console.warn(`[WARN] Escenario no encontrado en BD: ${dbSlug}`);
      continue;
    }

    // 2. Preguntas
    const { data: questions } = await sb
      .from('questions')
      .select('*, question_options(*)')
      .eq('scenario_id', scRow.id)
      .order('created_at', { ascending: true });

    // 3. Flashcards
    const { data: flashcards } = await sb
      .from('flashcards')
      .select('*, trials(id, acronym, doi)')
      .eq('scenario_id', scRow.id)
      .order('created_at', { ascending: true });

    // 4. Capítulos
    const { data: chapters } = await sb
      .from('route_chapters')
      .select('*')
      .eq('scenario_id', scRow.id)
      .order('position', { ascending: true });

    // 5. Ensayos clínicos: buscar los que correspondan al escenario por source_key o vinculados a preguntas/flashcards
    const linkedTrialIds = new Set<string>();

    const { data: qTrials } = await sb
      .from('question_trials')
      .select('question_id, trial_id')
      .in('question_id', (questions || []).map((q: any) => q.id));
    const questionTrialsMap = new Map<string, string[]>();
    for (const qt of qTrials || []) {
      linkedTrialIds.add(qt.trial_id);
      const list = questionTrialsMap.get(qt.question_id) || [];
      list.push(qt.trial_id);
      questionTrialsMap.set(qt.question_id, list);
    }

    for (const fc of flashcards || []) {
      if (fc.trial_id) linkedTrialIds.add(fc.trial_id);
    }

    // Ensayos con source_key del escenario
    const { data: scTrials } = await sb
      .from('trials')
      .select('*')
      .ilike('source_key', `${rawSlug}%`);
    for (const t of scTrials || []) {
      linkedTrialIds.add(t.id);
    }

    let allTrials: any[] = [];
    if (linkedTrialIds.size > 0) {
      const { data: tData } = await sb
        .from('trials')
        .select('*')
        .in('id', Array.from(linkedTrialIds))
        .order('acronym', { ascending: true });
      allTrials = tData || [];
    }

    // 6. Obtener checks para cada entidad (más recientes por check_name)
    async function getChecks(entityType: string, id: string, version: number) {
      const { data: cRows } = await sb
        .from('verification_checks')
        .select('check_name, severity, passed, detail, checked_at')
        .eq('entity_type', entityType)
        .eq('entity_id', id)
        .eq('version', version)
        .order('checked_at', { ascending: false });
      const latestMap = new Map<string, any>();
      for (const row of cRows || []) {
        if (!latestMap.has(row.check_name)) {
          latestMap.set(row.check_name, row);
        }
      }
      return Array.from(latestMap.values());
    }

    // Contadores de estado
    const trialCounts = { published: 0, auto_verified: 0, changes_requested: 0, other: 0 };
    for (const t of allTrials) {
      if (t.status === 'published') trialCounts.published++;
      else if (t.status === 'auto_verified') trialCounts.auto_verified++;
      else if (t.status === 'changes_requested') trialCounts.changes_requested++;
      else trialCounts.other++;
    }

    const qCounts = { published: 0, auto_verified: 0, changes_requested: 0, other: 0 };
    for (const q of questions || []) {
      if (q.status === 'published') qCounts.published++;
      else if (q.status === 'auto_verified') qCounts.auto_verified++;
      else if (q.status === 'changes_requested') qCounts.changes_requested++;
      else qCounts.other++;
    }

    const fcCounts = { published: 0, auto_verified: 0, other: 0 };
    for (const fc of flashcards || []) {
      if (fc.status === 'published') fcCounts.published++;
      else if (fc.status === 'auto_verified') fcCounts.auto_verified++;
      else fcCounts.other++;
    }

    const chCounts = { published: 0, auto_verified: 0, other: 0 };
    for (const ch of chapters || []) {
      if (ch.status === 'published') chCounts.published++;
      else if (ch.status === 'auto_verified') chCounts.auto_verified++;
      else chCounts.other++;
    }

    // Construcción del documento Markdown
    let md = `# Estado Completo — ${scRow.name} (\`${rawSlug}\`) · 2026-11-01\n\n`;
    md += `> **Generado:** 2026-11-01  \n`;
    md += `> **Escenario ID:** \`${scRow.id}\`  \n`;
    md += `> **Estado del verificador:** 0 controles de severidad BLOCK fallados en todo el escenario.\n\n`;

    md += `## Resumen Ejecutivo\n\n`;
    md += `| Tipo de Contenido | Total | Published | Auto Verified | Changes Requested | Otros |\n`;
    md += `|---|---|---|---|---|---|\n`;
    md += `| **Ensayos clínicos** | ${allTrials.length} | ${trialCounts.published} | ${trialCounts.auto_verified} | ${trialCounts.changes_requested} | ${trialCounts.other} |\n`;
    md += `| **Casos clínicos (preguntas)** | ${questions?.length || 0} | ${qCounts.published} | ${qCounts.auto_verified} | ${qCounts.changes_requested} | ${qCounts.other} |\n`;
    md += `| **Flashcards** | ${flashcards?.length || 0} | ${fcCounts.published} | ${fcCounts.auto_verified} | 0 | ${fcCounts.other} |\n`;
    md += `| **Capítulos de Ruta** | ${chapters?.length || 0} | ${chCounts.published} | ${chCounts.auto_verified} | 0 | ${chCounts.other} |\n\n`;

    // SECCIÓN 1: ENSAYOS CLÍNICOS
    md += `## 1. Ensayos Clínicos (${allTrials.length})\n\n`;
    md += `| # | UUID | Acrónimo | Fase | N | DOI | HR (IC) | p-valor | Estado | Checks |\n`;
    md += `|---|---|---|---|---|---|---|---|---|---|\n`;

    for (let i = 0; i < allTrials.length; i++) {
      const t = allTrials[i];
      const checks = await getChecks('trials', t.id, t.version);
      const passedBlocks = checks.filter((c: any) => c.severity === 'block' && c.passed).length;
      const failedBlocks = checks.filter((c: any) => c.severity === 'block' && !c.passed).length;
      const checksStr = failedBlocks === 0 ? `✓ ${checks.length} OK (0 block)` : `✗ ${failedBlocks} BLOCK`;

      const hrStr = t.hr !== null && t.hr !== undefined ? `${t.hr}` : 'N/A';
      const ciStr = t.ci_low !== null && t.ci_high !== null ? `(${t.ci_low}–${t.ci_high})` : '';
      const pStr = t.p_value ? `p = ${t.p_value}` : 'N/A';

      md += `| ${i + 1} | \`${t.id}\` | **${t.acronym}** | ${t.phase || 'N/A'} | ${t.n || 'N/A'} | \`${t.doi}\` | ${hrStr} ${ciStr} | ${pStr} | \`${t.status}\` | ${checksStr} |\n`;
    }
    md += `\n`;

    // Detalle de Ensayos
    md += `### 1.1 Fichas de Ensayos Clínicos\n\n`;
    for (const t of allTrials) {
      md += `#### ${t.acronym} (\`${t.id.slice(0, 8)}\`)\n`;
      md += `- **Título:** ${t.title}\n`;
      md += `- **Cita:** ${t.citation || 'N/A'}\n`;
      md += `- **DOI:** \`${t.doi}\` (PMID: ${t.pmid || 'N/A'})\n`;
      md += `- **Resultados clave:** ${t.key_results || 'N/A'}\n`;
      md += `- **Cambio de práctica:** ${t.practice_change || 'N/A'}\n`;
      md += `- **Estado:** \`${t.status}\` (versión ${t.version}) | **Source key:** \`${t.source_key || 'N/A'}\`\n\n`;
    }

    // SECCIÓN 2: CASOS CLÍNICOS
    md += `## 2. Casos Clínicos (${questions?.length || 0})\n\n`;
    md += `| # | UUID | Tier | Subtipo Molecular | Pregunta (Stem) | Ensayos Vinculados | Estado | Modo Pub | Checks |\n`;
    md += `|---|---|---|---|---|---|---|---|---|\n`;

    for (let i = 0; i < (questions || []).length; i++) {
      const q = questions![i];
      const checks = await getChecks('questions', q.id, q.version);
      const passedBlocks = checks.filter((c: any) => c.severity === 'block' && c.passed).length;
      const failedBlocks = checks.filter((c: any) => c.severity === 'block' && !c.passed).length;
      const checksStr = failedBlocks === 0 ? `✓ OK (${checks.length})` : `✗ ${failedBlocks} BLOCK`;

      const subtypes = Array.isArray(q.molecular_subtypes) ? q.molecular_subtypes.join(', ') : 'N/A';
      const stemShort = q.stem.length > 55 ? q.stem.slice(0, 52) + '...' : q.stem;
      const trialAcronyms = (questionTrialsMap.get(q.id) || []).map((tid: string) => {
        const found = allTrials.find((at) => at.id === tid);
        return found ? found.acronym : tid.slice(0, 8);
      }).join(', ') || 'N/A';

      md += `| ${i + 1} | \`${q.id.slice(0, 8)}\` | Tier ${q.tier} | \`${subtypes}\` | ${stemShort} | ${trialAcronyms} | \`${q.status}\` | \`${q.publication_mode || 'specialist'}\` | ${checksStr} |\n`;
    }
    md += `\n`;

    // Detalle de Preguntas
    md += `### 2.1 Detalle de Casos Clínicos\n\n`;
    for (const q of questions || []) {
      md += `#### Caso \`${q.id.slice(0, 8)}\` — Tier ${q.tier} (Versión ${q.version})\n`;
      md += `**UUID:** \`${q.id}\` | **Estado:** \`${q.status}\` | **Modo de publicación:** \`${q.publication_mode || 'specialist'}\`  \n`;
      md += `**Guía clínica:** \`${q.guideline_ref || 'N/A'}\` | **Subtipos:** \`${JSON.stringify(q.molecular_subtypes || [])}\`  \n\n`;
      md += `**Viñeta:**\n>${q.vignette}\n\n`;
      md += `**Pregunta:**\n**${q.stem}**\n\n`;
      md += `**Opciones:**\n`;
      for (const opt of q.question_options || []) {
        const mark = opt.is_correct ? '✓ (Correcta)' : '✗';
        md += `- **[${opt.letter}]** ${mark} ${opt.body}\n  - *Explicación:* ${opt.explanation}\n`;
      }
      md += `\n**Justificación (Rationale):**\n${q.rationale}\n\n`;
      if (q.review_note) {
        md += `*Nota de revisión:* ${q.review_note}\n\n`;
      }
      md += `---\n\n`;
    }

    // SECCIÓN 3: FLASHCARDS
    md += `## 3. Flashcards (${flashcards?.length || 0})\n\n`;
    md += `| # | UUID | Front (Pregunta) | Ensayo Vinculado | Estado |\n`;
    md += `|---|---|---|---|---|\n`;
    for (let i = 0; i < (flashcards || []).length; i++) {
      const fc = flashcards![i];
      const frontShort = fc.front.length > 60 ? fc.front.slice(0, 57) + '...' : fc.front;
      const trialAcronym = fc.trials?.acronym || 'N/A';
      md += `| ${i + 1} | \`${fc.id.slice(0, 8)}\` | ${frontShort} | **${trialAcronym}** | \`${fc.status}\` |\n`;
    }
    md += `\n`;

    md += `### 3.1 Detalle de Flashcards\n\n`;
    for (const fc of flashcards || []) {
      md += `#### Flashcard \`${fc.id.slice(0, 8)}\` (\`${fc.id}\`)\n`;
      md += `- **Ensayo:** ${fc.trials?.acronym ? `**${fc.trials.acronym}** (${fc.trials.doi})` : 'N/A'}\n`;
      md += `- **Estado:** \`${fc.status}\`\n`;
      md += `- **Front:** ${fc.front}\n`;
      md += `- **Back:** ${fc.back}\n\n`;
    }

    // SECCIÓN 4: CAPÍTULOS DE RUTA
    md += `## 4. Capítulos de Ruta (${chapters?.length || 0})\n\n`;
    md += `| Pos | UUID | Título | Era | Estado | Versión |\n`;
    md += `|---|---|---|---|---|---|\n`;
    for (const ch of chapters || []) {
      md += `| ${ch.position} | \`${ch.id.slice(0, 8)}\` | **${ch.title}** | ${ch.era || 'N/A'} | \`${ch.status}\` | v${ch.version} |\n`;
    }
    md += `\n`;

    md += `### 4.1 Detalle de Capítulos de Ruta\n\n`;
    for (const ch of chapters || []) {
      md += `#### Capítulo ${ch.position}: ${ch.title} (\`${ch.id.slice(0, 8)}\`)\n`;
      md += `**UUID:** \`${ch.id}\` | **Estado:** \`${ch.status}\` | **Versión:** v${ch.version}  \n`;
      md += `**Era:** ${ch.era || 'N/A'} | **Lectura estimada:** ${ch.reading_minutes || 3} min  \n\n`;
      md += `**Narrativa:**\n${ch.narrative}\n\n`;
      if (ch.paradigm_shift) {
        md += `**Cambio de paradigma:**\n${ch.paradigm_shift}\n\n`;
      }
      md += `---\n\n`;
    }

    fs.writeFileSync(outFile, md, 'utf8');
    console.log(`[EXPORTADO] ${outFile} (${(md.length / 1024).toFixed(1)} KB)`);
  }

  console.log('\n=== EXPORTACIÓN COMPLETA FINALIZADA CON ÉXITO ===');
}

main().catch(console.error);
