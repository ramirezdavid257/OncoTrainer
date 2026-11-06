import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';
import { checkTierCoherence, loadTiersData } from '../pipeline/src/verify/utils/tierCoherence';

async function main() {
  const cfg = loadPipelineConfig();
  const supabase = createClient(cfg.supabaseUrl, cfg.supabaseServiceRoleKey);

  console.log('=== AUDITORÍA DE FÁRMACOS EN PREGUNTAS PUBLICADAS (tier_drugs_available) ===\n');

  // Asegurar que tiersData está cargado fresco con las 3 filas nuevas
  const tiersData = loadTiersData(true);
  console.log(`Catálogo de recursos cargado desde docs/TIERS.md: ${tiersData.resources.length} recursos clasificados.`);

  // Consultar todas las preguntas publicadas
  const { data: questions, error } = await supabase
    .from('questions')
    .select(`
      id,
      scenario_id,
      tier,
      stem,
      scenarios (
        slug,
        name
      ),
      question_options (
        letter,
        body,
        is_correct,
        explanation
      )
    `)
    .eq('status', 'published');

  if (error || !questions) {
    console.error('Error fetching published questions:', error);
    process.exit(1);
  }

  console.log(`Total de preguntas publicadas a auditar: ${questions.length}\n`);

  const violations: Array<{
    id: string;
    scenario: string;
    tier: number;
    letter: string;
    body: string;
    disallowedResource: string;
    reason: string;
  }> = [];

  for (const q of questions) {
    const correctOpt = q.question_options?.find((o: any) => o.is_correct);
    if (!correctOpt) {
      console.warn(`[WARN] Pregunta publicada sin opción correcta: ${q.id}`);
      continue;
    }

    // Evaluamos el cuerpo de la opción correcta (la conducta farmacológica elegida)
    const check = checkTierCoherence(correctOpt.body, '', q.tier, tiersData);
    if (!check.coherent) {
      violations.push({
        id: q.id,
        scenario: (q.scenarios as any)?.slug || 'desconocido',
        tier: q.tier,
        letter: correctOpt.letter,
        body: correctOpt.body,
        disallowedResource: check.disallowedResource || 'desconocido',
        reason: check.reason || 'No disponible en el Tier asignado'
      });
    }
  }

  console.log('========================================');
  console.log(`RESULTADO DE LA AUDITORÍA:`);
  console.log(`Preguntas evaluadas: ${questions.length}`);
  console.log(`Infracciones detectadas: ${violations.length}`);
  console.log('========================================\n');

  if (violations.length === 0) {
    console.log('Resultado: NINGUNA. Todas las 238 preguntas publicadas cumplen estrictamente la disponibilidad de fármacos de su entorno.');
  } else {
    console.log('LISTA DE INFRACCIONES DETECTADAS (para revisión del Dr. Ramírez, sin modificar):');
    violations.forEach((v, idx) => {
      console.log(`${idx + 1}. ID: ${v.id.slice(0, 8)} (${v.id}) | Escenario: ${v.scenario} | Tier: ${v.tier}`);
      console.log(`   Fármaco detectado no disponible: ${v.disallowedResource}`);
      console.log(`   Opción [${v.letter}]: ${v.body}`);
      console.log(`   Motivo: ${v.reason}\n`);
    });
  }
}

main().catch(console.error);
