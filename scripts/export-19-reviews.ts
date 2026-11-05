import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient';
import { resolveCanonicalScenarioFolder } from '../pipeline/src/utils/scenarioSlug';
import * as fs from 'fs';
import * as path from 'path';

const TARGET_19_IDS = [
  // tn-metastasico (3)
  '15953151-d97a-4052-8ce1-4e162d4cd932',
  '3d0ce28c-dd98-485e-9da6-008436012a9f',
  'a6b80bd0-1912-4810-8cd4-403d6317be3b',

  // tn-temprano (1)
  '687ecd79-af06-4f8e-ab09-8e1fe3a718b0',

  // rh-her2neg-metastasico (2)
  'cf5b8b2c-c562-4b05-9173-54f565034a8e',
  'bc9ee6f4-3638-4e70-a5c9-68a6fe1140d8',

  // her2-metastasico (4)
  '66cf5f16-78ae-4bf8-8f63-b0573a4f267f',
  'e1ea6d87-74af-47dc-a393-e8da7643fd7e',
  '4c385a74-e040-40ba-a9fe-f8311dadc8b7',
  '601de8f9-5f07-4ea9-84a9-8b319554e99d',

  // rh-her2neg-temprano (9)
  '0b150529-5333-4eb5-83da-ea6314301a54',
  '11205aea-c410-4852-93bd-09d2bfbbe20d',
  '3a84b945-5187-48db-a7b9-d001a7ef5e3d',
  '8776b407-5be5-4f72-9ac1-8284776d32be',
  '8a54306f-2e21-4e42-b1c3-468363f803ac',
  'dfed3d9e-2618-49f2-b3bc-3daf1c21f88b',
  '9f8f2afa-0eed-4503-b813-f4b53d9b755b',
  'c7f3393c-f256-4336-9b1d-73e622f06f7f',
  'fcf93892-687d-44d9-99d4-507ee6b8b14e'
];

async function exportReview19() {
  const sb = createPipelineSupabaseClient();

  const { data: questions, error: qErr } = await sb
    .from('questions')
    .select('*, scenarios(slug, name)')
    .in('id', TARGET_19_IDS);

  if (qErr || !questions) {
    throw new Error(`Error loading questions: ${qErr?.message}`);
  }

  const { data: options } = await sb
    .from('question_options')
    .select('*')
    .in('question_id', TARGET_19_IDS);

  const { data: qTrials } = await sb
    .from('question_trials')
    .select('*, trials(*)')
    .in('question_id', TARGET_19_IDS);

  const { data: checks } = await sb
    .from('verification_checks')
    .select('*')
    .in('entity_id', TARGET_19_IDS);

  // Group by canonical scenario folder
  const groups = new Map<string, any[]>();
  for (const q of questions) {
    const rawSlug = q.scenarios?.slug;
    const folder = resolveCanonicalScenarioFolder(rawSlug);
    const list = groups.get(folder) || [];
    list.push(q);
    groups.set(folder, list);
  }

  for (const [folder, qList] of groups.entries()) {
    const outDir = path.resolve('docs/review', folder);
    if (!fs.existsSync(outDir)) {
      fs.mkdirSync(outDir, { recursive: true });
    }
    const outFile = path.join(outDir, '2026-11-05-regeneradas.md');

    const lines: string[] = [];
    lines.push(`# Lote de Revisión · Regeneradas y Auto-Verificadas`);
    lines.push(`**Fecha:** 2026-11-05 | **Escenario:** \`${folder}\` | **Total piezas:** ${qList.length}`);
    lines.push(`**Estado:** \`auto_verified\` (pendientes de aprobación editorial del Dr. David Ramírez)`);
    lines.push('');
    lines.push('---');
    lines.push('');

    qList.forEach((q, idx) => {
      const qOpts = (options || [])
        .filter(o => o.question_id === q.id)
        .sort((a, b) => a.letter.localeCompare(b.letter));
      const qTrs = (qTrials || [])
        .filter(qt => qt.question_id === q.id)
        .map(qt => qt.trials)
        .filter(Boolean);
      const qChecks = (checks || []).filter(c => c.entity_id === q.id && c.version === q.version);

      const shortId = q.id.slice(0, 8);
      lines.push(`## ${idx + 1}. [CASO CLÍNICO] ${q.title || shortId} — ID corto: \`${shortId}\``);
      lines.push(`- **UUID:** \`${q.id}\` | **Tipo:** \`${q.kind}\` | **Tier:** ${q.tier} | **Competencia:** \`${q.competency}\``);
      lines.push(`- **Dificultad:** ${q.difficulty}/3 | **Versión:** v${q.version} | **Estado:** \`${q.status}\``);
      lines.push(`- **Guía clínica:** ${q.guideline_ref || 'N/A'}`);
      if (qTrs.length > 0) {
        const trialsStr = qTrs.map((tr: any) => `**${tr.acronym}** (${tr.doi})`).join(', ');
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
      qOpts.forEach((opt: any) => {
        const correctBadge = opt.is_correct ? ' **(CORRECTA)**' : '';
        lines.push(`- **[${opt.letter}]** ${opt.body}${correctBadge}`);
        lines.push(`  - *Justificación:* ${opt.explanation}`);
      });

      lines.push('');
      lines.push(`**Justificación general:** ${q.rationale}`);

      lines.push('');
      lines.push('**Checks de verificación:**');
      if (qChecks.length === 0) {
        lines.push('- ⚠️ **SIN VERIFICAR**: Sin checks registrados');
      } else {
        qChecks.forEach((c: any) => {
          const icon = c.passed ? '✅' : c.severity === 'block' ? '❌ [BLOCK]' : '⚠️ [WARN]';
          lines.push(`- ${icon} \`${c.check_name}\`: ${c.detail?.reason || c.detail?.message || 'OK'}`);
        });
      }

      lines.push('');
      lines.push('---');
      lines.push('');
    });

    fs.writeFileSync(outFile, lines.join('\n'), 'utf-8');
    console.log(`Generated: ${outFile} (${qList.length} pieces)`);
  }
}

exportReview19().catch(console.error);
