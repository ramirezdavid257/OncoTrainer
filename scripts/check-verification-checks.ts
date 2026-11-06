import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const cfg = loadPipelineConfig();
  const supabase = createClient(cfg.supabaseUrl, cfg.supabaseServiceRoleKey);

  const ids = [
    'cd9beb56-2b08-4207-a1ef-6ed689de1fbd',
    'c53b3af3-dcdc-4913-b190-e4f1dd80bf1f',
    '60e3488a-d502-4016-9ed4-c1ad2d2a3112'
  ];

  for (const id of ids) {
    const { data: q } = await supabase.from('questions').select('id, version, status').eq('id', id).single();
    console.log(`Pregunta: ${id} | status: ${q?.status} | version: ${q?.version}`);

    const { data: checks, error } = await supabase
      .from('verification_checks')
      .select('id, entity_type, entity_id, version, check_name, passed, severity')
      .eq('entity_id', id);

    if (error) {
      console.error(`Error fetching checks for ${id}:`, error);
    } else {
      console.log(`  Total checks en BD para entity_id=${id}: ${checks?.length}`);
      if (checks && checks.length > 0) {
        console.log(`  Ejemplo: ${checks[0].check_name} (passed: ${checks[0].passed}, v${checks[0].version})`);
      }
    }
  }
}

main().catch(console.error);
