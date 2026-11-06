import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const cfg = loadPipelineConfig();
  const supabase = createClient(cfg.supabaseUrl, cfg.supabaseServiceRoleKey);

  const targets = [
    {
      newId: 'cd9beb56-2b08-4207-a1ef-6ed689de1fbd',
      scenarioSlug: 'rh-her2neg-temprano',
      previousId: '8a54306f'
    },
    {
      newId: 'c53b3af3-dcdc-4913-b190-e4f1dd80bf1f',
      scenarioSlug: 'rh-her2neg-temprano',
      previousId: '11205aea'
    },
    {
      newId: '60e3488a-d502-4016-9ed4-c1ad2d2a3112',
      scenarioSlug: 'her2-metastasico',
      previousId: '601de8f9'
    }
  ];

  for (const t of targets) {
    const { data: q, error: qErr } = await supabase
      .from('questions')
      .select(`
        id,
        kind,
        scenario_id,
        tier,
        difficulty,
        competency,
        title,
        vignette,
        stem,
        rationale,
        guideline_ref,
        status,
        version,
        review_note,
        question_options (
          letter,
          body,
          hint,
          is_correct,
          explanation
        ),
        question_trials (
          trial_id,
          trials (
            id,
            acronym,
            doi,
            citation
          )
        )
      `)
      .eq('id', t.newId)
      .single();

    if (qErr || !q) {
      console.error('Error fetching question:', qErr);
      continue;
    }

    // Consulta correcta de verification_checks: columna 'detail' (sin 's') y versión de la pregunta
    const { data: checks, error: chkErr } = await supabase
      .from('verification_checks')
      .select('check_name, passed, severity, detail, version')
      .eq('entity_id', t.newId)
      .eq('version', q.version);

    if (chkErr) {
      console.error(`Error fetching checks for ${t.newId}:`, chkErr);
      continue;
    }

    const trial = q.question_trials?.[0]?.trials;
    const shortId = q.id.slice(0, 8);
    const tierName = q.tier === 1 ? 'Acceso completo' : q.tier === 2 ? 'Recursos limitados con pago parcial' : 'Recursos limitados';

    let md = `\n### Caso Clínico Regenerado: \`${shortId}\` (sustituye a \`${t.previousId}\`)\n\n`;
    md += `- **ID corto:** \`${shortId}\` | **ID previo sustituido:** \`${t.previousId}\`\n`;
    md += `- **UUID:** \`${q.id}\` | **Tipo:** \`${q.kind}\` | **Tier:** ${q.tier} (${tierName}) | **Competencia:** \`${q.competency}\`\n`;
    md += `- **Dificultad:** ${q.difficulty}/3 | **Versión:** v${q.version} | **Estado:** \`${q.status}\`\n`;
    md += `- **Guía clínica:** ${q.guideline_ref}\n`;
    if (trial) {
      md += `- **Ensayos respaldados:** **${trial.acronym}** (${trial.doi})\n`;
    }

    md += `\n**Viñeta clínica:**\n> ${q.vignette}\n\n`;
    md += `**Pregunta:** ${q.stem}\n\n`;
    md += `**Opciones:**\n`;

    const sortedOptions = (q.question_options || []).sort((a: any, b: any) => a.letter.localeCompare(b.letter));
    for (const opt of sortedOptions) {
      const correctBadge = opt.is_correct ? ' **(CORRECTA)**' : '';
      md += `- **[${opt.letter}]** ${opt.body}${correctBadge}\n`;
      md += `  - *Justificación:* ${opt.explanation}\n`;
    }

    md += `\n**Justificación general:** ${q.rationale}\n\n`;
    md += `**Verificación automática (${checks?.length || 0} checks en BD):**\n`;
    const passedCount = checks?.filter((c: any) => c.passed).length || 0;
    md += `- Total: ${checks?.length || 0} | Aprobados: ${passedCount} | Fallidos: ${(checks?.length || 0) - passedCount}\n`;
    for (const c of checks || []) {
      const icon = c.passed ? '✅' : '❌';
      md += `- ${icon} \`${c.check_name}\`: ${c.passed ? 'passed' : 'FAILED'}\n`;
    }
    md += `\n---\n`;

    const exportPath = path.resolve(`docs/review/${t.scenarioSlug}/2026-11-05-regeneradas.md`);
    if (fs.existsSync(exportPath)) {
      let content = fs.readFileSync(exportPath, 'utf8');
      // Reemplazar la sección vieja si existe
      const targetHeader = `### Caso Clínico Regenerado: \`${shortId}\``;
      const idx = content.indexOf(targetHeader);
      if (idx !== -1) {
        // Encontrar siguiente separador o final
        const nextSep = content.indexOf('\n---\n', idx);
        const endIdx = nextSep !== -1 ? nextSep + 5 : content.length;
        content = content.substring(0, idx) + md.trim() + '\n\n' + content.substring(endIdx);
      } else {
        content += md;
      }
      fs.writeFileSync(exportPath, content, 'utf8');
      console.log(`✓ Actualizado ${shortId} con sus ${checks?.length} checks en ${exportPath}`);
    }
  }
}

main().catch(console.error);
