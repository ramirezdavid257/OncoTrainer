import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient.js';
import { checkTextIntegrity } from '../pipeline/src/verify/utils/textIntegrity.js';
import { verifyTextEfficacySentenceBySentence } from '../pipeline/src/verify/utils/numbersExtractor.js';
import { loadCatalogTrials } from '../pipeline/src/verify/verifier.js';
import fs from 'node:fs';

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
  console.log('=== VERIFICANDO TODO EL CONTENIDO DE LOS 6 ESCENARIOS (CON MOTOR v2) ===\n');

  const issues: BlockIssue[] = [];

  // Cargar catálogo de ensayos completo
  const catalogTrials = await loadCatalogTrials(sb);
  console.log(`Catálogo de ensayos cargados: ${catalogTrials.length}`);

  // 1. ENSAYOS (trials)
  console.log('--- 1. Ensayos clínicos (trials) ---');
  const { data: trials } = await sb.from('trials').select('*');
  console.log(`Total ensayos encontrados: ${trials?.length || 0}`);

  for (const t of trials || []) {
    const shortId = t.id.slice(0, 8);

    // a) text_integrity en key_results, practice_change
    for (const f of ['key_results', 'practice_change']) {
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

    // b) numbers_match_abstract en key_results (frase por frase)
    if (t.key_results) {
      const numRes = verifyTextEfficacySentenceBySentence(t.key_results, {
        linkedDois: t.doi ? [t.doi] : [],
        catalogTrials,
        ciLevel: Number(t.ci_level || 95),
        fieldLabel: `ensayo ${t.acronym} key_results`
      });
      if (!numRes.passed) {
        for (const m of numRes.errorMessages) {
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

  const { data: allQuestionTrials } = await sb.from('question_trials').select('question_id, trial_id');
  const questionTrialsMap = new Map<string, string[]>();
  for (const qt of allQuestionTrials || []) {
    const list = questionTrialsMap.get(qt.question_id) || [];
    list.push(qt.trial_id);
    questionTrialsMap.set(qt.question_id, list);
  }

  const trialMap = new Map<string, any>();
  for (const t of trials || []) {
    trialMap.set(t.id, t);
  }

  for (const q of questions || []) {
    const shortId = q.id.slice(0, 8);
    const scenario = q.scenarios?.slug;

    // Dois vinculados a la pregunta (de question_trials y guideline_ref)
    const linkedTrialIds: string[] = questionTrialsMap.get(q.id) || [];
    const linkedDois: string[] = [];
    for (const tid of linkedTrialIds) {
      const tr = trialMap.get(tid);
      if (tr?.doi && !linkedDois.includes(tr.doi)) linkedDois.push(tr.doi);
    }
    if (q.guideline_ref?.match(/10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+/)) {
      const m = q.guideline_ref.match(/10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+/);
      if (m && !linkedDois.includes(m[0])) linkedDois.push(m[0]);
    }

    // Contexto textual completo de la pregunta
    const fullQuestionText = `${q.rationale || ''} ${q.stem || ''} ${q.guideline_ref || ''} ${(q.question_options || []).map((o: any) => o.explanation || '').join(' ')}`;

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

    // b) numbers_match_abstract en rationale (frase por frase)
    if (q.rationale) {
      const numRes = verifyTextEfficacySentenceBySentence(q.rationale, {
        linkedDois,
        catalogTrials,
        ciLevel: 95,
        vignetteText: q.vignette,
        parentText: fullQuestionText,
        fieldLabel: `caso ${shortId} rationale`
      });
      if (!numRes.passed) {
        for (const m of numRes.errorMessages) {
          issues.push({
            entityType: 'questions',
            id: q.id,
            shortId,
            scenario,
            field: 'rationale',
            check: 'numbers_match_abstract',
            error: m,
            snippet: q.rationale?.slice(0, 100)
          });
        }
      }
    }

    // c) numbers_match_abstract en explanations de cada opción (frase por frase)
    for (const opt of q.question_options || []) {
      if (opt.explanation) {
        const numRes = verifyTextEfficacySentenceBySentence(opt.explanation, {
          linkedDois,
          catalogTrials,
          ciLevel: 95,
          vignetteText: q.vignette,
          parentText: fullQuestionText,
          fieldLabel: `caso ${shortId} opt ${opt.letter}`
        });
        if (!numRes.passed) {
          for (const m of numRes.errorMessages) {
            issues.push({
              entityType: 'questions',
              id: q.id,
              shortId,
              scenario,
              field: `option_${opt.letter}_explanation`,
              check: 'numbers_match_abstract',
              error: m,
              snippet: opt.explanation?.slice(0, 100)
            });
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

    const linkedDois: string[] = [];
    if (fc.trial_id) {
      const tr = trialMap.get(fc.trial_id);
      if (tr?.doi) linkedDois.push(tr.doi);
    }

    if (fc.back) {
      const numRes = verifyTextEfficacySentenceBySentence(fc.back, {
        linkedDois,
        catalogTrials,
        ciLevel: 95,
        fieldLabel: `flashcard ${shortId}`
      });
      if (!numRes.passed) {
        for (const m of numRes.errorMessages) {
          issues.push({
            entityType: 'flashcards',
            id: fc.id,
            shortId,
            field: 'back',
            check: 'numbers_match_abstract',
            error: m,
            snippet: fc.back?.slice(0, 100)
          });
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

        const numRes = verifyTextEfficacySentenceBySentence(val, {
          catalogTrials,
          ciLevel: 95,
          fieldLabel: `capítulo ${shortId} ${f}`
        });
        if (!numRes.passed) {
          for (const m of numRes.errorMessages) {
            issues.push({
              entityType: 'route_chapters',
              id: ch.id,
              shortId,
              field: f,
              check: 'numbers_match_abstract',
              error: m,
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
