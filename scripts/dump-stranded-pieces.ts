import { executeRemoteSql } from './remote-sql';

async function main() {
  const pieces = await executeRemoteSql(`
    SELECT q.id, q.version, q.status, q.tier, q.scenario_id, q.title, q.vignette, q.stem, q.rationale,
           json_agg(json_build_object('letter', o.letter, 'body', o.body, 'explanation', o.explanation, 'is_correct', o.is_correct) ORDER BY o.letter) as options
    FROM questions q
    JOIN question_options o ON o.question_id = q.id
    WHERE q.id IN ('fca0b05c-1e01-4eb5-8eb5-87b19df172bb', 'eb483bc1-2968-4ce4-9c3d-de1b10481ec4')
    GROUP BY q.id, q.version, q.status, q.tier, q.scenario_id, q.title, q.vignette, q.stem, q.rationale;
  `);

  console.log('=== PIEZAS VARADAS EN SUPERSEDED ===');
  for (const p of pieces) {
    console.log(`\n--------------------------------------------------`);
    console.log(`ID: ${p.id} (v${p.version})`);
    console.log(`Status: ${p.status} | Tier: ${p.tier}`);
    console.log(`Title: ${p.title}`);
    console.log(`Vignette: ${p.vignette}`);
    console.log(`Stem: ${p.stem}`);
    console.log(`Rationale: ${p.rationale}`);
    console.log(`Options:`);
    for (const opt of p.options) {
      console.log(`  [${opt.letter}] ${opt.is_correct ? '(CORRECTA)' : '(INCORRECTA)'} ${opt.body}`);
      console.log(`      Explicación: ${opt.explanation}`);
    }
  }

  // Eventos de ambas piezas
  const events = await executeRemoteSql(`
    SELECT * FROM review_events
    WHERE entity_id IN ('fca0b05c-1e01-4eb5-8eb5-87b19df172bb', 'eb483bc1-2968-4ce4-9c3d-de1b10481ec4', 'ae492711-c407-46d5-b3c6-4eea352447a1', 'f8c0f87a-6d43-4779-87d5-acf8e1abc912')
    ORDER BY id ASC;
  `);
  console.log('\n=== HISTORIAL COMPLETO DE REVIEW_EVENTS ===');
  console.table(events);
}

main().catch(console.error);
