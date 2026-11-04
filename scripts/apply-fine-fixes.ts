import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient.js';

async function main() {
  const sb = createPipelineSupabaseClient();
  console.log('=== APLICANDO CORRECCIONES FINAS LITERALES ===');

  // Buscar ID de HERA
  const { data: heraTrials } = await sb.from('trials').select('id, acronym').ilike('acronym', 'HERA');
  const heraId = heraTrials?.[0]?.id;
  console.log('HERA trial ID:', heraId);

  // 1. Flashcard 7df44643: vincular al trial HERA
  if (heraId) {
    const { error: errFc } = await sb
      .from('flashcards')
      .update({ trial_id: heraId })
      .gte('id', '7df44643-0000-0000-0000-000000000000')
      .lte('id', '7df44643-ffff-ffff-ffff-ffffffffffff');
    console.log('Flashcard 7df44643 vinculada a HERA:', errFc || 'OK');
  }

  // 2. PALOMA-3 aa81543b
  const { error: errPaloma } = await sb
    .from('trials')
    .update({
      hr: 0.42,
      ci_low: 0.32,
      ci_high: 0.56,
      ci_level: 95,
      p_value: '0.001',
      key_results:
        'Mediana de supervivencia libre de progresión (PFS): 9.2 meses (IC 95 % 7.5–no estimable) con palbociclib más fulvestrant vs 3.8 meses (IC 95 % 3.5–5.5) con placebo más fulvestrant (HR 0.42; IC 95 % 0.32–0.56; p < 0.001).'
    })
    .gte('id', 'aa81543b-0000-0000-0000-000000000000')
    .lte('id', 'aa81543b-ffff-ffff-ffff-ffffffffffff');
  console.log('PALOMA-3 actualizado:', errPaloma || 'OK');

  // 3. MONARCH 3 2fb0362a
  const { error: errMonarch3 } = await sb
    .from('trials')
    .update({
      hr: 0.54,
      ci_low: 0.41,
      ci_high: 0.72,
      ci_level: 95,
      p_value: '0.000021',
      key_results:
        'La mediana de PFS fue significativamente superior en el grupo abemaciclib (no alcanzada vs 14.7 meses; HR 0.54; IC 95 % 0.41–0.72; p = 0.000021). Tasa de respuesta objetiva del 59 % vs 44 % (p = 0.004) en pacientes con enfermedad medible.'
    })
    .gte('id', '2fb0362a-0000-0000-0000-000000000000')
    .lte('id', '2fb0362a-ffff-ffff-ffff-ffffffffffff');
  console.log('MONARCH 3 actualizado:', errMonarch3 || 'OK');

  // 4. DESTINY-Breast06 1d2892b5
  const { error: errDb06 } = await sb
    .from('trials')
    .update({
      hr: 0.62,
      ci_low: 0.52,
      ci_high: 0.75,
      ci_level: 95,
      p_value: '0.001',
      key_results:
        'En pacientes con enfermedad HER2-low, la mediana de supervivencia libre de progresión (PFS) fue 13.2 meses (IC 95 % 11.4–15.2) con T-DXd frente a 8.1 meses (IC 95 % 7.0–9.0) con quimioterapia (HR 0.62; IC 95 % 0.52–0.75; p < 0.001), con resultados consistentes en la población exploratoria con expresión ultrabaja de HER2 (HER2-ultralow).'
    })
    .gte('id', '1d2892b5-0000-0000-0000-000000000000')
    .lte('id', '1d2892b5-ffff-ffff-ffff-ffffffffffff');
  console.log('DESTINY-Breast06 actualizado:', errDb06 || 'OK');

  // 5. TROPION-Breast01 a3941e85
  const { error: errTropion } = await sb
    .from('trials')
    .update({
      hr: 0.63,
      ci_low: 0.52,
      ci_high: 0.76,
      ci_level: 95,
      p_value: '0.0001',
      key_results:
        'La mediana de PFS fue significativamente superior con Dato-DXd (6.9 meses vs 4.9 meses con quimioterapia; HR 0.63; IC 95 % 0.52–0.76; p < 0.0001). Menor tasa de eventos adversos grado ≥3 relacionados con el tratamiento (20.8 % vs 44.7 %).'
    })
    .gte('id', 'a3941e85-0000-0000-0000-000000000000')
    .lte('id', 'a3941e85-ffff-ffff-ffff-ffffffffffff');
  console.log('TROPION-Breast01 actualizado:', errTropion || 'OK');

  // 6. GBG 26 f79c8224
  const { error: errGbg26 } = await sb
    .from('trials')
    .update({
      key_results:
        'Tiempo hasta la progresión (TTP): 8.2 meses con capecitabina más trastuzumab vs 5.6 meses con capecitabina sola (HR 0.69; IC 95 % 0.48–0.97; p = 0.0338). Tasa de respuesta objetiva (ORR): 48.1 % vs 27.0 % (OR 2.50; p = 0.0115). Supervivencia global (SG): 25.5 vs 20.4 meses (p = 0.257).'
    })
    .gte('id', 'f79c8224-0000-0000-0000-000000000000')
    .lte('id', 'f79c8224-ffff-ffff-ffff-ffffffffffff');
  console.log('GBG 26 actualizado:', errGbg26 || 'OK');

  // 7. IMpassion130 eeebc486
  const { error: errImpassion } = await sb
    .from('trials')
    .update({
      key_results:
        'En pacientes con tumores PD-L1 positivos, la adición de atezolizumab mejoró significativamente la PFS (7.5 meses vs 5.0 meses; HR 0.62; IC 95 % 0.49–0.78; p < 0.001) y la mediana de supervivencia global fue 25.0 vs 15.5 meses (HR 0.62; IC 95 % 0.45–0.86).'
    })
    .gte('id', 'eeebc486-0000-0000-0000-000000000000')
    .lte('id', 'eeebc486-ffff-ffff-ffff-ffffffffffff');
  console.log('IMpassion130 actualizado:', errImpassion || 'OK');
}

main().catch(console.error);
