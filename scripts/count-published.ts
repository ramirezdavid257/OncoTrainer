import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);

  const { data: questions, error } = await supabase
    .from('questions')
    .select('id, version, status, tier, title, source_key')
    .eq('status', 'published');

  if (error) {
    console.error('Error fetching questions:', error);
    return;
  }

  const tier1 = questions.filter(q => q.tier === 1);
  const tier2 = questions.filter(q => q.tier === 2);
  const tier3 = questions.filter(q => q.tier === 3);

  console.log('=== CONTEO DE PREGUNTAS PUBLICADAS (VIGENTES) ===');
  console.log(`Recursos óptimos (Tier 1):   ${tier1.length}`);
  console.log(`Tier 2 (obsoleto/retirado):  ${tier2.length}`);
  console.log(`Recursos limitados (Tier 3): ${tier3.length}`);
  console.log(`TOTAL PUBLICADAS:             ${questions.length}`);

  // Verificar las dos nuevas versiones restauradas
  const keys = ['her2-temprano/02-casos-ancla.json#7', 'her2-temprano/02-casos-ancla.json#11'];
  const { data: newRestored } = await supabase
    .from('questions')
    .select('id, version, status, tier, title, source_key')
    .in('source_key', keys);

  console.log('\n--- Linaje de las piezas restauradas ---');
  for (const q of newRestored || []) {
    console.log(`[${q.source_key}] v${q.version} (${q.id.slice(0, 8)}) status=${q.status} tier=${q.tier}: "${q.title}"`);
  }
}

main().catch(console.error);
