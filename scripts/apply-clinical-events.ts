import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient';

const EDITOR_ID = '00000000-0000-0000-0000-0000000000e2';

const EDITED_CASES = [
  {
    title: 'HER2+ con enfermedad residual invasiva tras neoadyuvancia',
    note: 'Corrección clínica 3.1: Estadio cT2 cN0 M0, mastectomía con biopsia de ganglio centinela (ypN0). En opción T-DXd se aclara que DESTINY-Breast05 evalúa residual de alto riesgo y en ypN0 el estándar sigue siendo T-DM1 (KATHERINE).'
  },
  {
    title: 'Enfermedad residual en HER2+ con receptores hormonales positivos',
    note: 'Corrección clínica 3.2: Estadio cT2 cN0 M0, ganglio centinela negativo (ypN0), radioterapia de pared según indicación posmastectomía para diferenciar de residual de alto riesgo DESTINY-Breast05.'
  },
  {
    title: 'Duración de trastuzumab con suministro restringido',
    note: 'Corrección clínica 3.3: Duración de trastuzumab en suministro restringido (Tier 3). Se actualizó opción de 12 meses (riesgo de interrupciones por desabastecimiento) y opción de 6 meses respaldada por PERSEPHONE con menor cardiotoxicidad.'
  },
  {
    title: 'HER2+ pequeño con ganglios negativos: ¿doble bloqueo?',
    note: 'Corrección clínica 3.4: Cita y contrasta ensayo APT (10.1056/NEJMoa1406281) para desescalamiento en bajo riesgo y APHINITY (10.1056/NEJMoa1703643) sin beneficio de doble bloqueo en N0.'
  },
  {
    title: 'HER2 equívoco (2+) por inmunohistoquímica',
    note: 'Corrección clínica 3.5: Actualización de referencia a guía ASCO/CAP 2018 (Wolff AC et al.) y actualización ASCO/CAP 2023.'
  }
];

async function main() {
  const supabase = createPipelineSupabaseClient();
  const now = new Date().toISOString();

  for (const item of EDITED_CASES) {
    const { data: q, error: qErr } = await supabase
      .from('questions')
      .select('id, title, status, version')
      .eq('title', item.title)
      .single();

    if (qErr || !q) {
      console.error(`No se encontró la pregunta '${item.title}':`, qErr);
      continue;
    }

    const { error: updErr } = await supabase
      .from('questions')
      .update({
        human_edited_at: now,
        status: 'draft_ai'
      })
      .eq('id', q.id);

    if (updErr) {
      console.error(`Error actualizando pregunta '${item.title}':`, updErr);
      continue;
    }

    const { error: evErr } = await supabase.from('review_events').insert({
      entity_type: 'questions',
      entity_id: q.id,
      version: q.version,
      from_status: q.status || 'auto_verified',
      to_status: 'draft_ai',
      actor: EDITOR_ID,
      actor_type: 'user',
      note: item.note,
      created_at: now
    });

    if (evErr) {
      console.error(`Error insertando review_event para '${item.title}':`, evErr);
    } else {
      console.log(`[OK] '${item.title}' (${q.id}) -> human_edited_at fijado y review_event registrado`);
    }
  }
}

main().catch(console.error);
