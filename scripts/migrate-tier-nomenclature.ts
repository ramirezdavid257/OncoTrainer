import { createClient } from '@supabase/supabase-js';
import fs from 'node:fs';
import path from 'node:path';
import { replaceTierNomenclature } from './test-replacement-rules';
import { validateAgainstSchema } from '../pipeline/src/validate/schemaValidator';

const env = Object.fromEntries(
  fs.readFileSync('pipeline/.env.local', 'utf-8')
    .split('\n')
    .filter((l) => l.includes('='))
    .map((l) => [l.split('=')[0].trim(), l.slice(l.indexOf('=') + 1).trim()])
);

const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);

interface OptionChange {
  match_body: string;
  body?: string;
  explanation?: string;
}

interface VerdictChanges {
  tier?: number;
  vignette?: string;
  stem?: string;
  rationale?: string;
  title?: string;
  front?: string;
  back?: string;
  narrative?: string;
  paradigm_shift?: string;
  options?: OptionChange[];
}

interface VerdictItem {
  id: string;
  entity_type: 'questions' | 'trials' | 'flashcards' | 'route_chapters';
  action: 'edit_and_approve';
  review_note: string;
  changes: VerdictChanges;
}

interface VerdictFile {
  scenario: string;
  reviewer: string;
  date: string;
  note: string;
  items: VerdictItem[];
}

async function main() {
  console.log('--- Iniciando generación de veredictos para cambio de nomenclatura de Tiers ---');

  const outDir = path.resolve('docs/review/tier-nomenclatura');
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  // 1. Obtener escenarios
  const { data: scenarios, error: scErr } = await supabase.from('scenarios').select('id, slug, name');
  if (scErr || !scenarios) {
    throw new Error(`Error obteniendo escenarios: ${scErr?.message}`);
  }

  const scenarioMap = new Map(scenarios.map((s) => [s.id, s.slug]));

  // 2. Procesar preguntas por escenario
  const questionsByScenario: Record<string, VerdictItem[]> = {
    'her2-temprano': [],
    'her2-metastasico': [],
    'rh-adyuvante': [],
    'rh-metastasico': [],
    'tn-temprano': [],
    'tn-metastasico': []
  };

  const beforeAfterExamples: Array<{
    id: string;
    entity_type: string;
    field: string;
    before: string;
    after: string;
  }> = [];

  const { data: questions, error: qErr } = await supabase
    .from('questions')
    .select(`
      id,
      scenario_id,
      stem,
      vignette,
      rationale,
      title,
      tier,
      status,
      question_options (letter, body, explanation)
    `)
    .not('status', 'eq', 'superseded');

  if (qErr || !questions) {
    throw new Error(`Error obteniendo preguntas: ${qErr?.message}`);
  }

  console.log(`Total de preguntas activas en base de datos: ${questions.length}`);

  let totalQuestionsChanged = 0;

  for (const q of questions) {
    const scenarioSlug = scenarioMap.get(q.scenario_id) || 'desconocido';
    const changes: VerdictChanges = {};
    let itemHasChanges = false;

    // Vignette
    if (q.vignette) {
      const newVignette = replaceTierNomenclature(q.vignette);
      if (newVignette !== q.vignette) {
        changes.vignette = newVignette;
        itemHasChanges = true;
        if (beforeAfterExamples.length < 15) {
          beforeAfterExamples.push({
            id: q.id,
            entity_type: 'questions',
            field: 'vignette',
            before: q.vignette,
            after: newVignette
          });
        }
      }
    }

    // Stem
    if (q.stem) {
      const newStem = replaceTierNomenclature(q.stem);
      if (newStem !== q.stem) {
        changes.stem = newStem;
        itemHasChanges = true;
        if (beforeAfterExamples.length < 15) {
          beforeAfterExamples.push({
            id: q.id,
            entity_type: 'questions',
            field: 'stem',
            before: q.stem,
            after: newStem
          });
        }
      }
    }

    // Rationale
    if (q.rationale) {
      const newRationale = replaceTierNomenclature(q.rationale);
      if (newRationale !== q.rationale) {
        changes.rationale = newRationale;
        itemHasChanges = true;
        if (beforeAfterExamples.length < 15) {
          beforeAfterExamples.push({
            id: q.id,
            entity_type: 'questions',
            field: 'rationale',
            before: q.rationale,
            after: newRationale
          });
        }
      }
    }

    // Title
    if (q.title) {
      const newTitle = replaceTierNomenclature(q.title);
      if (newTitle !== q.title) {
        changes.title = newTitle;
        itemHasChanges = true;
      }
    }

    // Options
    const optionChanges: OptionChange[] = [];
    for (const opt of q.question_options || []) {
      const newBody = replaceTierNomenclature(opt.body || '');
      const newExplanation = replaceTierNomenclature(opt.explanation || '');
      const bodyChanged = newBody !== (opt.body || '');
      const expChanged = newExplanation !== (opt.explanation || '');

      if (bodyChanged || expChanged) {
        itemHasChanges = true;
        const optChange: OptionChange = {
          match_body: opt.body
        };
        if (bodyChanged) optChange.body = newBody;
        if (expChanged) optChange.explanation = newExplanation;
        optionChanges.push(optChange);

        if (beforeAfterExamples.length < 15 && expChanged) {
          beforeAfterExamples.push({
            id: q.id,
            entity_type: 'questions',
            field: `option_${opt.letter}_explanation`,
            before: opt.explanation,
            after: newExplanation
          });
        }
      }
    }

    if (optionChanges.length > 0) {
      changes.options = optionChanges;
    }

    // Si el texto del enunciado declara un contexto de recursos que difiere de q.tier en la base
    const fullEnunciado = `${changes.vignette || q.vignette || ''} ${changes.stem || q.stem || ''}`.toLowerCase();
    if (fullEnunciado.includes('recursos limitados con pago parcial') && q.tier !== 2) {
      changes.tier = 2;
      itemHasChanges = true;
    } else if (
      fullEnunciado.includes('recursos limitados') &&
      !fullEnunciado.includes('recursos limitados con pago parcial') &&
      q.tier !== 3
    ) {
      changes.tier = 3;
      itemHasChanges = true;
    } else if (fullEnunciado.includes('acceso completo') && q.tier !== 1) {
      changes.tier = 1;
      itemHasChanges = true;
    }

    if (itemHasChanges) {
      totalQuestionsChanged++;
      const verdictItem: VerdictItem = {
        id: q.id,
        entity_type: 'questions',
        action: 'edit_and_approve',
        review_note: 'cambio de nomenclatura de Tiers',
        changes
      };

      if (questionsByScenario[scenarioSlug]) {
        questionsByScenario[scenarioSlug].push(verdictItem);
      } else {
        console.warn(`Escenario desconocido para pregunta ${q.id}: ${scenarioSlug}`);
      }
    }
  }

  // 3. Procesar Flashcards y Capítulos de Ruta
  const flashcardAndChapterItems: VerdictItem[] = [];

  const { data: flashcards } = await supabase
    .from('flashcards')
    .select('id, front, back, status')
    .not('status', 'eq', 'superseded');

  let totalFlashcardsChanged = 0;
  for (const fc of flashcards || []) {
    const newFront = replaceTierNomenclature(fc.front || '');
    const newBack = replaceTierNomenclature(fc.back || '');
    const frontChanged = newFront !== (fc.front || '');
    const backChanged = newBack !== (fc.back || '');

    if (frontChanged || backChanged) {
      totalFlashcardsChanged++;
      const changes: VerdictChanges = {};
      if (frontChanged) changes.front = newFront;
      if (backChanged) changes.back = newBack;

      flashcardAndChapterItems.push({
        id: fc.id,
        entity_type: 'flashcards',
        action: 'edit_and_approve',
        review_note: 'cambio de nomenclatura de Tiers',
        changes
      });

      beforeAfterExamples.push({
        id: fc.id,
        entity_type: 'flashcards',
        field: frontChanged ? 'front' : 'back',
        before: frontChanged ? fc.front : fc.back,
        after: frontChanged ? newFront : newBack
      });
    }
  }

  const { data: chapters } = await supabase
    .from('route_chapters')
    .select('id, title, narrative, paradigm_shift, status')
    .not('status', 'eq', 'superseded');

  let totalChaptersChanged = 0;
  for (const rc of chapters || []) {
    const newTitle = replaceTierNomenclature(rc.title || '');
    const newNarrative = replaceTierNomenclature(rc.narrative || '');
    const newShift = replaceTierNomenclature(rc.paradigm_shift || '');
    const titleChanged = newTitle !== (rc.title || '');
    const narrativeChanged = newNarrative !== (rc.narrative || '');
    const shiftChanged = newShift !== (rc.paradigm_shift || '');

    if (titleChanged || narrativeChanged || shiftChanged) {
      totalChaptersChanged++;
      const changes: VerdictChanges = {};
      if (titleChanged) changes.title = newTitle;
      if (narrativeChanged) changes.narrative = newNarrative;
      if (shiftChanged) changes.paradigm_shift = newShift;

      flashcardAndChapterItems.push({
        id: rc.id,
        entity_type: 'route_chapters',
        action: 'edit_and_approve',
        review_note: 'cambio de nomenclatura de Tiers',
        changes
      });

      beforeAfterExamples.push({
        id: rc.id,
        entity_type: 'route_chapters',
        field: narrativeChanged ? 'narrative' : 'paradigm_shift',
        before: narrativeChanged ? rc.narrative : rc.paradigm_shift,
        after: narrativeChanged ? newNarrative : newShift
      });
    }
  }

  console.log(`\nResumen de piezas a modificar:`);
  console.log(`- Preguntas: ${totalQuestionsChanged}`);
  console.log(`- Flashcards: ${totalFlashcardsChanged}`);
  console.log(`- Capítulos de ruta: ${totalChaptersChanged}`);
  console.log(`- Total de piezas afectadas: ${totalQuestionsChanged + totalFlashcardsChanged + totalChaptersChanged}\n`);

  // 4. Escribir los 7 archivos JSON y validarlos con el esquema
  const schemaPath = path.resolve('pipeline/schemas/veredicto.schema.json');

  const verdictFiles: Array<{ filename: string; scenario: string; items: VerdictItem[] }> = [
    {
      filename: '2026-11-04-veredicto-tier-her2-temprano.json',
      scenario: 'her2-temprano',
      items: questionsByScenario['her2-temprano']
    },
    {
      filename: '2026-11-04-veredicto-tier-her2-metastasico.json',
      scenario: 'her2-metastasico',
      items: questionsByScenario['her2-metastasico']
    },
    {
      filename: '2026-11-04-veredicto-tier-rh-adyuvante.json',
      scenario: 'rh-adyuvante',
      items: questionsByScenario['rh-adyuvante']
    },
    {
      filename: '2026-11-04-veredicto-tier-rh-metastasico.json',
      scenario: 'rh-metastasico',
      items: questionsByScenario['rh-metastasico']
    },
    {
      filename: '2026-11-04-veredicto-tier-tn-temprano.json',
      scenario: 'tn-temprano',
      items: questionsByScenario['tn-temprano']
    },
    {
      filename: '2026-11-04-veredicto-tier-tn-metastasico.json',
      scenario: 'tn-metastasico',
      items: questionsByScenario['tn-metastasico']
    },
    {
      filename: '2026-11-04-veredicto-tier-flashcards-chapters.json',
      scenario: 'multiescenario',
      items: flashcardAndChapterItems
    }
  ];

  for (const vf of verdictFiles) {
    const payload: VerdictFile = {
      scenario: vf.scenario,
      reviewer: 'coordinador-ia@oncotrainer.local',
      date: '2026-11-04',
      note: 'Cambio de nomenclatura de Tiers (decisión del Dr. Ramírez): Acceso completo (1), Recursos limitados con pago parcial (2), Recursos limitados (3).',
      items: vf.items
    };

    // Validar esquema
    const val = validateAgainstSchema(schemaPath, payload);
    if (!val.valid) {
      console.error(`Error de validación de esquema en ${vf.filename}:`, val.errors);
      throw new Error(`Fallo de esquema en ${vf.filename}`);
    }

    const filePath = path.join(outDir, vf.filename);
    fs.writeFileSync(filePath, JSON.stringify(payload, null, 2), 'utf8');
    console.log(`[OK] Guardado y validado: ${filePath} (${vf.items.length} piezas)`);
  }

  // Guardar ejemplos antes/después para el reporte
  fs.writeFileSync(
    'scripts/before-after-examples.json',
    JSON.stringify(beforeAfterExamples, null, 2),
    'utf8'
  );

  console.log('\n--- Generación completada con éxito ---');
}

main().catch((err) => {
  console.error('Error fatal:', err);
  process.exit(1);
});
