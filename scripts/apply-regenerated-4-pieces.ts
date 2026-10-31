import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient';

async function main() {
  const sb = createPipelineSupabaseClient();

  // 1. Flashcard 6cbe2a0c
  const fcId = '6cbe2a0c-78fa-40e9-9137-3b54eeee88f6';
  const newFcBack = 'DFS a 4 años del 89.4 % con 6 meses frente a 89.8 % con 12 meses (HR 1.07, IC 90 % 0.93–1.24; p = 0.011 para no inferioridad). Menor suspensión por cardiotoxicidad con 6 meses (3 % vs 8 %; p < 0.0001) y menos eventos adversos graves (19 % vs 24 %; p = 0.0002).';

  console.log('Actualizando FC 6cbe2a0c...');
  const { error: e1 } = await sb.from('flashcards').update({
    back: newFcBack,
    status: 'draft_ai',
    review_note: 'Regenerada según veredicto 4 (eventos adversos graves).'
  }).eq('id', fcId);
  if (e1) throw e1;

  await sb.from('review_events').insert({
    entity_type: 'flashcards',
    entity_id: fcId,
    version: 1,
    from_status: 'changes_requested',
    to_status: 'draft_ai',
    note: 'Regeneración según instrucciones clínicas del coordinador IA.'
  });

  // 2. Route Chapter f7b5ff01
  const rc1Id = 'f7b5ff01-1ccc-4b92-a11c-b9486ccf6fdf';
  const { data: rc1 } = await sb.from('route_chapters').select('narrative').eq('id', rc1Id).single();
  if (!rc1) throw new Error('RC f7b5ff01 no encontrado');

  const oldSentence = 'El descubrimiento del protooncogén HER2/neu (ERBB2) por Dennis Slamon en 1987 transformó la oncología mamaria.';
  const newSentence = 'En 1987, Slamon y colaboradores demostraron que la amplificación del gen HER2 (ERBB2) en el cáncer de mama se asociaba a menor supervivencia y mayor recurrencia, lo que lo convirtió en un marcador pronóstico y, después, en una diana terapéutica.';
  const newNarrative = rc1.narrative.replace(oldSentence, newSentence);

  console.log('Actualizando RC f7b5ff01...');
  const { error: e2 } = await sb.from('route_chapters').update({
    narrative: newNarrative,
    status: 'draft_ai',
    review_note: 'Regenerado según veredicto 4 (dato histórico de Slamon corregido).'
  }).eq('id', rc1Id);
  if (e2) throw e2;

  await sb.from('review_events').insert({
    entity_type: 'route_chapters',
    entity_id: rc1Id,
    version: 1,
    from_status: 'changes_requested',
    to_status: 'draft_ai',
    note: 'Regeneración según instrucciones clínicas del coordinador IA.'
  });

  // 3. Route Chapter 1a9a3f31
  const rc2Id = '1a9a3f31-893c-4d51-8551-7f9a1db6da3f';
  const newShift2 = 'La desescalada demostró que un régimen sin antraciclinas en tumores pequeños sin ganglios (APT) y una duración más corta de trastuzumab en contextos seleccionados (PERSEPHONE, no inferior a 12 meses) mantienen un control oncológico excelente con menos toxicidad.';

  console.log('Actualizando RC 1a9a3f31...');
  const { error: e3 } = await sb.from('route_chapters').update({
    paradigm_shift: newShift2,
    status: 'draft_ai',
    review_note: 'Regenerado según veredicto 4 (paradigm_shift corregido sin superior).'
  }).eq('id', rc2Id);
  if (e3) throw e3;

  await sb.from('review_events').insert({
    entity_type: 'route_chapters',
    entity_id: rc2Id,
    version: 1,
    from_status: 'changes_requested',
    to_status: 'draft_ai',
    note: 'Regeneración según instrucciones clínicas del coordinador IA.'
  });

  // 4. Route Chapter f3597c1f
  const rc3Id = 'f3597c1f-c667-4f2f-b529-1a8516b0dc7f';
  const newShift3 = 'La respuesta patológica tras la neoadyuvancia define la conducta adyuvante: completar el bloqueo anti-HER2 en la respuesta completa, T-DM1 en la enfermedad residual (KATHERINE) y trastuzumab deruxtecan en la residual de alto riesgo cuando está disponible (DESTINY-Breast05).';

  console.log('Actualizando RC f3597c1f...');
  const { error: e4 } = await sb.from('route_chapters').update({
    paradigm_shift: newShift3,
    status: 'draft_ai',
    review_note: 'Regenerado según veredicto 4 (paradigm_shift completo con DESTINY-Breast05).'
  }).eq('id', rc3Id);
  if (e4) throw e4;

  await sb.from('review_events').insert({
    entity_type: 'route_chapters',
    entity_id: rc3Id,
    version: 1,
    from_status: 'changes_requested',
    to_status: 'draft_ai',
    note: 'Regeneración según instrucciones clínicas del coordinador IA.'
  });

  console.log('✅ Las 4 piezas fueron regeneradas exitosamente en la base de datos.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
