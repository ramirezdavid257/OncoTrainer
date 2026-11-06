import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

interface ExportItemDef {
  newId: string;
  previousShortId: string;
  scenarioSlug: string;
}

const itemsToExport: ExportItemDef[] = [
  { newId: 'ed5acff6-74de-4034-995a-19e6fbdeb765', previousShortId: '123ee13e', scenarioSlug: 'her2-metastasico' },
  { newId: 'e19c95a7-5523-4a27-8ef0-97cbf446a609', previousShortId: 'f7d934ce', scenarioSlug: 'her2-metastasico' },
  { newId: 'd83890a2-7c7b-4aa2-883b-d97291a2dedb', previousShortId: '6052605b', scenarioSlug: 'her2-metastasico' },
  { newId: '8a746a67-0f6a-4191-822c-cf14ba3303f1', previousShortId: 'e3183cc0', scenarioSlug: 'her2-metastasico' },
  { newId: '069231b7-1d6b-4faa-9afb-42951f4635d5', previousShortId: 'c0288ae6', scenarioSlug: 'tn-metastasico' }
];

async function main() {
  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);

  const byScenario: Record<string, any[]> = {};

  for (const def of itemsToExport) {
    const { data: q, error: qErr } = await supabase
      .from('questions')
      .select('id, version, kind, tier, competency, difficulty, title, vignette, stem, rationale, guideline_ref, status')
      .eq('id', def.newId)
      .single();

    if (qErr || !q) {
      console.error(`Error fetching question ${def.newId}:`, qErr);
      continue;
    }

    const { data: opts } = await supabase
      .from('question_options')
      .select('letter, body, is_correct, explanation')
      .eq('question_id', q.id)
      .order('letter');

    const { data: trials } = await supabase
      .from('question_trials')
      .select('trial_id, trials(acronym, doi, citation)')
      .eq('question_id', q.id);

    const { data: checks } = await supabase
      .from('verification_checks')
      .select('check_name, passed, severity, detail')
      .eq('entity_id', q.id)
      .order('created_at', { ascending: true });

    if (!byScenario[def.scenarioSlug]) {
      byScenario[def.scenarioSlug] = [];
    }

    byScenario[def.scenarioSlug].push({
      def,
      q,
      opts: opts || [],
      trials: trials || [],
      checks: checks || []
    });
  }

  for (const [scenario, list] of Object.entries(byScenario)) {
    const outDir = path.resolve(process.cwd(), `docs/review/${scenario}`);
    if (!fs.existsSync(outDir)) {
      fs.mkdirSync(outDir, { recursive: true });
    }
    const outFile = path.join(outDir, '2026-11-06-regeneradas.md');

    let md = `# Lote de Revisión · Regeneradas v4 tras TIERS.md\n`;
    md += `**Fecha:** 2026-11-06 | **Escenario:** \`${scenario}\` | **Total piezas:** ${list.length}\n`;
    md += `**Estado:** \`auto_verified\` (pendientes de aprobación editorial del Dr. David Ramírez)\n\n`;
    md += `---\n\n`;

    list.forEach((item, idx) => {
      const { def, q, opts, trials, checks } = item;
      const trialInfo = trials
        .map((t: any) => `**${t.trials?.acronym}** (${t.trials?.doi})`)
        .join(', ');

      md += `## ${idx + 1}. [CASO CLÍNICO] ${q.title} — ID corto: \`${q.id.slice(0, 8)}\` (anterior: \`${def.previousShortId}\`)\n`;
      md += `- **UUID:** \`${q.id}\` | **Tipo:** \`${q.kind}\` | **Tier:** ${q.tier} | **Competencia:** \`${q.competency}\`\n`;
      md += `- **Dificultad:** ${q.difficulty}/3 | **Versión:** v${q.version} | **Estado:** \`${q.status}\`\n`;
      md += `- **Guía clínica:** ${q.guideline_ref}\n`;
      md += `- **Ensayos respaldados:** ${trialInfo || 'Ninguno'}\n\n`;

      md += `**Viñeta clínica:**\n`;
      md += `> ${q.vignette}\n\n`;

      md += `**Pregunta:** ${q.stem}\n\n`;

      md += `**Opciones:**\n`;
      opts.forEach((o: any) => {
        const correctTag = o.is_correct ? ' **(CORRECTA)**' : '';
        md += `- **[${o.letter}]** ${o.body}${correctTag}\n`;
        md += `  - *Justificación:* ${o.explanation}\n`;
      });
      md += `\n`;

      md += `**Justificación general:** ${q.rationale}\n\n`;

      md += `**Checks de verificación (${checks.length} checks):**\n`;
      checks.forEach((c: any) => {
        md += `- ${c.passed ? '✅' : '❌'} \`${c.check_name}\`: ${c.passed ? 'OK' : 'FALLÓ'}\n`;
      });
      md += `\n---\n\n`;
    });

    fs.writeFileSync(outFile, md, 'utf8');
    console.log(`✓ Archivo exportado: ${outFile} (${list.length} piezas)`);
  }
}

main().catch(console.error);
