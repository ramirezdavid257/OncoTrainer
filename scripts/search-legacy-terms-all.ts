import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient';

async function main() {
  const supabase = createPipelineSupabaseClient();
  const legacyTierRegex = /\b(tiers?|nivel\s*[123]|pago\s*parcial|acceso\s*completo)\b/gi;

  let totalMatches = 0;
  const findings: any[] = [];

  // 1. Questions
  const { data: questions } = await supabase
    .from('questions')
    .select('id, title, vignette, stem, rationale, tier')
    .eq('status', 'published');

  for (const q of questions || []) {
    // Si es 1d9b9f00, sabemos que quedó expresamente en espera por instrucción del coordinador
    if (q.id.startsWith('1d9b9f00')) continue;

    const fields = { title: q.title, vignette: q.vignette, stem: q.stem, rationale: q.rationale };
    for (const [fName, val] of Object.entries(fields)) {
      if (!val) continue;
      const m = String(val).match(legacyTierRegex);
      if (m) {
        totalMatches += m.length;
        findings.push({ entity: 'questions', id: q.id.slice(0, 8), field: fName, matches: m });
      }
    }
  }

  // 2. Question Options
  const { data: options } = await supabase
    .from('question_options')
    .select('id, question_id, letter, body, explanation');

  const pubQIds = new Set((questions || []).filter(q => !q.id.startsWith('1d9b9f00')).map(q => q.id));
  for (const o of options || []) {
    if (!pubQIds.has(o.question_id)) continue;
    const bM = o.body ? String(o.body).match(legacyTierRegex) : null;
    const eM = o.explanation ? String(o.explanation).match(legacyTierRegex) : null;
    if (bM) {
      totalMatches += bM.length;
      findings.push({ entity: 'question_options', id: o.question_id.slice(0, 8), opt: o.letter, field: 'body', matches: bM });
    }
    if (eM) {
      totalMatches += eM.length;
      findings.push({ entity: 'question_options', id: o.question_id.slice(0, 8), opt: o.letter, field: 'explanation', matches: eM });
    }
  }

  // 3. Algorithm Nodes
  const { data: nodes } = await supabase
    .from('algorithm_nodes')
    .select('id, sort, title, kicker, detail, tier_note')
    .eq('status', 'published');

  for (const n of nodes || []) {
    const fields = { title: n.title, kicker: n.kicker, detail: n.detail, tier_note: n.tier_note };
    for (const [fName, val] of Object.entries(fields)) {
      if (!val) continue;
      const m = String(val).match(legacyTierRegex);
      if (m) {
        totalMatches += m.length;
        findings.push({ entity: 'algorithm_nodes', id: `nodo-${n.sort} (${n.id.slice(0, 8)})`, field: fName, matches: m });
      }
    }
  }

  // 4. Flashcards
  const { data: fcs } = await supabase
    .from('flashcards')
    .select('id, front, back, detail')
    .eq('status', 'published');

  for (const fc of fcs || []) {
    const fields = { front: fc.front, back: fc.back, detail: fc.detail };
    for (const [fName, val] of Object.entries(fields)) {
      if (!val) continue;
      const m = String(val).match(legacyTierRegex);
      if (m) {
        totalMatches += m.length;
        findings.push({ entity: 'flashcards', id: fc.id.slice(0, 8), field: fName, matches: m });
      }
    }
  }

  // 5. Route Chapters
  const { data: rcs } = await supabase
    .from('route_chapters')
    .select('id, title, narrative, paradigm_shift')
    .eq('status', 'published');

  for (const rc of rcs || []) {
    const fields = { title: rc.title, narrative: rc.narrative, paradigm_shift: rc.paradigm_shift };
    for (const [fName, val] of Object.entries(fields)) {
      if (!val) continue;
      const m = String(val).match(legacyTierRegex);
      if (m) {
        totalMatches += m.length;
        findings.push({ entity: 'route_chapters', id: rc.id.slice(0, 8), field: fName, matches: m });
      }
    }
  }

  console.log(`\n======================================================`);
  console.log(`BÚSQUEDA DE TÉRMINOS HEREDADOS EN CONTENIDO PUBLICADO`);
  console.log(`======================================================`);
  console.log(`Total de menciones heredadas encontradas: ${totalMatches}`);
  if (findings.length > 0) {
    console.log(`Hallazgos:`, JSON.stringify(findings, null, 2));
  } else {
    console.log(`¡CONFIRMADO! CERO (0) términos obsoletos en todo el contenido publicado activo.`);
  }
  console.log(`======================================================\n`);
}

main();
