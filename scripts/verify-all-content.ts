import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient.js';
import { checkTextIntegrity } from '../pipeline/src/verify/utils/textIntegrity.js';
import { verifyStatisticsInAbstract } from '../pipeline/src/verify/utils/numbersExtractor.js';
import fs from 'node:fs';
import path from 'node:path';

function loadCachedAbstract(doi: string): string | null {
  if (!doi) return null;
  const safeDoi = doi.replace(/[\/\\:]/g, '_');
  const cachePath = path.resolve(process.cwd(), 'pipeline/.cache/pubmed', `${safeDoi}.json`);
  if (fs.existsSync(cachePath)) {
    try {
      const data = JSON.parse(fs.readFileSync(cachePath, 'utf8'));
      return data.abstract || null;
    } catch {
      return null;
    }
  }
  return null;
}

interface BlockIssue {
  entityType: 'trials' | 'questions' | 'flashcards' | 'route_chapters';
  id: string;
  shortId: string;
  scenario?: string;
  field: string;
  check: 'text_integrity' | 'numbers_match_abstract';
  error: string;
  snippet?: string;
}

async function main() {
  const sb = createPipelineSupabaseClient();
  console.log('=== VERIFICANDO TODO EL CONTENIDO DE LOS 6 ESCENARIOS ===\n');

  const issues: BlockIssue[] = [];

  // 1. ENSAYOS (trials)
  console.log('--- 1. Ensayos clínicos (trials) ---');
  const { data: trials } = await sb.from('trials').select('*');
  console.log(`Total ensayos encontrados: ${trials?.length || 0}`);

  for (const t of trials || []) {
    const shortId = t.id.slice(0, 8);
    // a) text_integrity en key_results, results_summary, practice_change
    const fields = ['key_results', 'practice_change'];
    for (const f of fields) {
      const val = t[f] || '';
      if (val) {
        const textRes = checkTextIntegrity(val);
        if (!textRes.passed) {
          for (const err of textRes.errors) {
            issues.push({
              entityType: 'trials',
              id: t.id,
              shortId,
              field: f,
              check: 'text_integrity',
              error: err,
              snippet: val.slice(0, 100)
            });
          }
        }
      }
    }

    // b) numbers_match_abstract en key_results
    const abs = t.abstract_snapshot || loadCachedAbstract(t.doi);
    if (abs && t.key_results) {
      const numRes = verifyStatisticsInAbstract(t.key_results, abs, Number(t.ci_level || 95), t.n || undefined);
      if (!numRes.passed) {
        for (const m of numRes.missingNumbers) {
          issues.push({
            entityType: 'trials',
            id: t.id,
            shortId,
            field: 'key_results',
            check: 'numbers_match_abstract',
            error: m,
            snippet: t.key_results.slice(0, 100)
          });
        }
      }
    }
  }

  // 2. PREGUNTAS (questions + question_options)
  console.log('--- 2. Casos clínicos (questions) ---');
  const { data: questions } = await sb.from('questions').select('*, question_options(*), scenarios(slug)');
  console.log(`Total preguntas encontradas: ${questions?.length || 0}`);

  // Mapa de ensayos por ID
  const trialMap = new Map<string, any>();
  for (const t of trials || []) {
    trialMap.set(t.id, t);
  }

  for (const q of questions || []) {
    const shortId = q.id.slice(0, 8);
    const scenario = q.scenarios?.slug;

    // a) text_integrity en rationale y explanations
    const ratRes = checkTextIntegrity(q.rationale || '');
    if (!ratRes.passed) {
      for (const err of ratRes.errors) {
        issues.push({
          entityType: 'questions',
          id: q.id,
          shortId,
          scenario,
          field: 'rationale',
          check: 'text_integrity',
          error: err,
          snippet: q.rationale?.slice(0, 100)
        });
      }
    }

    for (const opt of q.question_options || []) {
      const expRes = checkTextIntegrity(opt.explanation || '');
      if (!expRes.passed) {
        for (const err of expRes.errors) {
          issues.push({
            entityType: 'questions',
            id: q.id,
            shortId,
            scenario,
            field: `option_${opt.letter}_explanation`,
            check: 'text_integrity',
            error: err,
            snippet: opt.explanation?.slice(0, 100)
          });
        }
      }
    }

    // b) numbers_match_abstract contra ensayos vinculados
    const linkedTrialIds: string[] = q.trial_ids || [];
    for (const tid of linkedTrialIds) {
      const tr = trialMap.get(tid);
      if (tr) {
        const abs = tr.abstract_snapshot || loadCachedAbstract(tr.doi);
        if (abs && q.rationale) {
          const numRes = verifyStatisticsInAbstract(
            q.rationale,
            abs,
            Number(tr.ci_level || 95),
            tr.n || undefined,
            q.vignette
          );
          if (!numRes.passed) {
            for (const m of numRes.missingNumbers) {
              issues.push({
                entityType: 'questions',
                id: q.id,
                shortId,
                scenario,
                field: 'rationale',
                check: 'numbers_match_abstract',
                error: `[Ensayo ${tr.acronym}]: ${m}`,
                snippet: q.rationale?.slice(0, 100)
              });
            }
          }
        }
      }
    }
  }

  // 3. FLASHCARDS
  console.log('--- 3. Flashcards ---');
  const { data: flashcards } = await sb.from('flashcards').select('*');
  console.log(`Total flashcards encontradas: ${flashcards?.length || 0}`);

  for (const fc of flashcards || []) {
    const shortId = fc.id.slice(0, 8);
    const textRes = checkTextIntegrity(fc.back || '');
    if (!textRes.passed) {
      for (const err of textRes.errors) {
        issues.push({
          entityType: 'flashcards',
          id: fc.id,
          shortId,
          field: 'back',
          check: 'text_integrity',
          error: err,
          snippet: fc.back?.slice(0, 100)
        });
      }
    }

    // Si tiene trial vinculado en metadata o mención
    if (fc.trial_id) {
      const tr = trialMap.get(fc.trial_id);
      if (tr) {
        const abs = tr.abstract_snapshot || loadCachedAbstract(tr.doi);
        if (abs && fc.back) {
          const numRes = verifyStatisticsInAbstract(fc.back, abs, Number(tr.ci_level || 95), tr.n || undefined);
          if (!numRes.passed) {
            for (const m of numRes.missingNumbers) {
              issues.push({
                entityType: 'flashcards',
                id: fc.id,
                shortId,
                field: 'back',
                check: 'numbers_match_abstract',
                error: `[Ensayo ${tr.acronym}]: ${m}`,
                snippet: fc.back?.slice(0, 100)
              });
            }
          }
        }
      }
    }
  }

  // 4. CAPÍTULOS DE RUTA (route_chapters)
  console.log('--- 4. Capítulos de Ruta (route_chapters) ---');
  const { data: chapters } = await sb.from('route_chapters').select('*');
  console.log(`Total capítulos encontrados: ${chapters?.length || 0}`);

  for (const ch of chapters || []) {
    const shortId = ch.id.slice(0, 8);
    for (const f of ['narrative', 'paradigm_shift']) {
      const val = ch[f] || '';
      if (val) {
        const textRes = checkTextIntegrity(val);
        if (!textRes.passed) {
          for (const err of textRes.errors) {
            issues.push({
              entityType: 'route_chapters',
              id: ch.id,
              shortId,
              field: f,
              check: 'text_integrity',
              error: err,
              snippet: val.slice(0, 100)
            });
          }
        }
      }
    }
  }

  console.log(`\n=== RESULTADO TOTAL DE BLOQUEOS (BLOCK): ${issues.length} ===`);
  for (const iss of issues) {
    console.log(`[BLOCK] ${iss.entityType} ${iss.shortId} | Campo: ${iss.field} | Check: ${iss.check} | Error: ${iss.error}`);
    if (iss.snippet) console.log(`  Texto: "${iss.snippet}..."`);
  }

  fs.writeFileSync('scripts/audit-issues-all.json', JSON.stringify(issues, null, 2), 'utf8');
}

main().catch(console.error);
