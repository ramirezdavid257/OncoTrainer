import { applyVerdict } from '../pipeline/src/review/verdictApplier';
import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient';
import fs from 'fs';

async function main() {
  const supabase = createPipelineSupabaseClient();
  const { data: rc } = await supabase
    .from('route_chapters')
    .select('*')
    .eq('status', 'published')
    .ilike('title', '%KATHERINE%')
    .single();

  if (!rc) {
    console.error('No chapter found');
    return;
  }

  // Eliminar la viñeta de pago parcial / duplicada
  let cleanNarrative = rc.narrative.replace(
    /\s*-\s*recursos óptimos:\s*Si no se dispone de conjugados anticuerpo-fármaco \(ADC\), se completa el año de tratamiento con trastuzumab en monoterapia\./gi,
    ''
  );
  cleanNarrative = cleanNarrative.replace(/\s+/g, ' ').trim();

  const verdictPath = 'docs/review/her2-temprano/2026-11-08-veredicto-capitulo5-fix.json';
  const payload = {
    scenario: 'her2-temprano',
    reviewer: 'coordinador-ia@oncotrainer.local',
    date: '2026-11-08',
    note: 'Eliminación obligatoria de la viñeta de recursos intermedios en Capítulo 5 (KATHERINE) conforme al ítem 9 del veredicto del coordinador.',
    items: [
      {
        id: rc.id,
        entity_type: 'route_chapters',
        action: 'edit_and_approve',
        review_note: 'Eliminada la viñeta intermedia en la narrativa según el ítem 9 del veredicto del coordinador 2026-11-08.',
        changes: {
          narrative: cleanNarrative
        }
      }
    ]
  };

  fs.writeFileSync(verdictPath, JSON.stringify(payload, null, 2), 'utf8');
  console.log('Aplicando veredicto para capitulo 5...');
  const res = await applyVerdict(verdictPath, { dryRun: false });
  console.log('Resultado aplicación capitulo 5:', res.editedAndApprovedCount);
}

main();
