/**
 * scripts/export-repaired-pieces.ts
 *
 * Exporta SOLO las piezas reparadas y la nueva 9319c580 a docs/review/<escenario>/2026-10-31-lote-reparadas.md
 */

import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient';
import fs from 'node:fs';
import path from 'node:path';

const SCENARIO_MAP: Record<string, { slug: string; name: string; folder: string; pieces: string[] }> = {
  'her2-temprano': {
    slug: 'her2-temprano',
    name: 'Cáncer de mama HER2+ temprano',
    folder: 'docs/review/her2-temprano',
    // 7 preguntas reparadas
    pieces: ['e5e8b4df', '86d96d77', '7346c7d7', '5bc3af83', 'df937f01', '7c14c588', 'deade073']
  },
  'rh-her2neg-temprano': {
    slug: 'rh-her2neg-temprano',
    name: 'Cáncer de mama RH+/HER2− temprano',
    folder: 'docs/review/rh-her2neg-temprano',
    // 5 ensayos y 6 preguntas
    pieces: ['5ad52b63', '1ef24630', '994015db', '539f64e6', 'e1ec6ee8', '1c03ef30', '1b967cdd', '1a61bac5', '96fff277', '08928c8f', 'a15056ee']
  },
  'tn-temprano': {
    slug: 'tn-temprano',
    name: 'Cáncer de mama triple negativo temprano',
    folder: 'docs/review/tn-temprano',
    // 5 ensayos y 6 preguntas
    pieces: ['1ef24630', '41c9bb92', '416ab87a', 'b0f9203c', '3de38ca7', 'de7437dc', 'c565e4c1', '5423c943', 'e92e5177', 'dfbc1966', 'c75f5a11']
  },
  'rh-her2neg-metastasico': {
    slug: 'rh-her2neg-metastasico',
    name: 'Cáncer de mama RH+/HER2− metastásico',
    folder: 'docs/review/rh-her2neg-metastasico',
    // 4 ensayos y 7 preguntas
    pieces: ['3e7c5531', 'e51919fa', 'f5aee1f6', 'e4e8c5fb', 'c8d207ee', '17ebf7f2', 'be99f159', '26314e85', 'cae31eeb', '5fa0ef87', 'b03d4595']
  },
  'her2-metastasico': {
    slug: 'her2-metastasico',
    name: 'Cáncer de mama HER2+ metastásico',
    folder: 'docs/review/her2-metastasico',
    // 3 ensayos y 2 preguntas
    pieces: ['e4d4dbdd', 'f79c8224', '64a633e9', '70f6b543', '03c8d34e']
  },
  'tn-metastasico': {
    slug: 'tn-metastasico',
    name: 'Cáncer de mama triple negativo metastásico',
    folder: 'docs/review/tn-metastasico',
    // 1 ensayo, 2 preguntas reparadas + 1 nueva pregunta regenerada (83487f24 v2)
    pieces: ['457f00c5', '29c8101a', '60cb2e27', '83487f24']
  }
};

async function main() {
  const sb = createPipelineSupabaseClient();

  const { data: allTrials } = await sb.from('trials').select('*');
  const { data: allQuestions } = await sb.from('questions').select('*');
  const { data: allOptions } = await sb.from('question_options').select('*');
  const { data: allQT } = await sb.from('question_trials').select('*');

  for (const [scKey, scDef] of Object.entries(SCENARIO_MAP)) {
    console.log(`\nExporting repaired batch for ${scKey}...`);
    const lines: string[] = [];

    lines.push(`# Lote de Revisión Clínica (Piezas Reparadas) · ${scDef.name}`);
    lines.push(`- **Escenario:** \`${scDef.slug}\``);
    lines.push(`- **Fecha:** 2026-10-31`);
    lines.push(`- **Piezas:** ${scDef.pieces.length} (reparadas / regenerada Tier 2)`);
    lines.push(`- **Destinatario:** Coordinador Clínico IA (Claude)`);
    lines.push('');
    lines.push('---');
    lines.push('');

    let itemNum = 1;

    for (const shortId of scDef.pieces) {
      // Check if trial
      const trial = allTrials?.find(t => t.id.startsWith(shortId));
      if (trial) {
        lines.push(`## ${itemNum}. [ENSAYO] ${trial.acronym} (${trial.year}) · ID corto: \`${shortId}\``);
        lines.push(`- **ID completo:** \`${trial.id}\``);
        lines.push(`- **Título:** ${trial.title}`);
        lines.push(`- **Fase:** ${trial.phase || 'N/A'}`);
        lines.push(`- **DOI:** ${trial.doi}`);
        lines.push(`- **Versión:** ${trial.version} · **Estado:** \`${trial.status}\``);
        lines.push(`- **Resultados clave:** ${trial.key_results}`);
        if (trial.citation) lines.push(`- **Cita:** ${trial.citation}`);
        lines.push('');
        lines.push('---');
        lines.push('');
        itemNum++;
        continue;
      }

      // Check if question
      const q = allQuestions?.find(x => x.id.startsWith(shortId));
      if (q) {
        const qOptions = allOptions?.filter(o => o.question_id === q.id).sort((a, b) => a.letter.localeCompare(b.letter)) || [];
        const qTrials = allQT?.filter(qt => qt.question_id === q.id) || [];
        const linkedAcronyms = qTrials.map(qt => {
          const t = allTrials?.find(tr => tr.id === qt.trial_id);
          return t ? `${t.acronym} (${t.id.slice(0, 8)})` : qt.trial_id.slice(0, 8);
        });

        lines.push(`## ${itemNum}. [CASO CLÍNICO] ${q.title} · ID corto: \`${shortId}\``);
        lines.push(`- **ID completo:** \`${q.id}\``);
        lines.push(`- **Tier:** ${q.tier} · **Dificultad:** ${q.difficulty} · **Competencia:** \`${q.competency}\``);
        lines.push(`- **Versión:** ${q.version} · **Estado:** \`${q.status}\``);
        lines.push(`- **Guía clínica de referencia:** ${q.guideline_ref || 'N/A'}`);
        if (linkedAcronyms.length > 0) {
          lines.push(`- **Ensayos vinculados:** ${linkedAcronyms.join(', ')}`);
        }
        lines.push('');
        lines.push(`### Viñeta clínica`);
        lines.push(q.vignette || '');
        lines.push('');
        lines.push(`### Pregunta`);
        lines.push(`**${q.stem}**`);
        lines.push('');
        lines.push(`### Opciones`);
        for (const opt of qOptions) {
          const marker = opt.is_correct ? '**(CORRECTA)**' : '';
          lines.push(`- **${opt.letter}** ${marker}: ${opt.body}`);
          if (opt.hint) lines.push(`  - *Pista:* ${opt.hint}`);
          lines.push(`  - *Explicación:* ${opt.explanation}`);
        }
        lines.push('');
        lines.push(`### Justificación`);
        lines.push(q.rationale || '');
        lines.push('');
        lines.push('---');
        lines.push('');
        itemNum++;
      }
    }

    const outPath = path.join(scDef.folder, '2026-10-31-lote-reparadas.md');
    fs.mkdirSync(scDef.folder, { recursive: true });
    fs.writeFileSync(outPath, lines.join('\n'), 'utf8');
    console.log(`Generated: ${outPath} (${itemNum - 1} pieces)`);
  }
}

main().catch(console.error);
