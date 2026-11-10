import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);

  const { data: drugs } = await supabase
    .from('drugs')
    .select('id, generic_name')
    .order('generic_name');

  const names = [
    'tamoxifeno',
    'letrozol',
    'anastrozol',
    'exemestano',
    'goserelina',
    'abemaciclib',
    'ribociclib',
    'olaparib',
    'ácido zoledrónico',
    'acido zoledronico'
  ];

  console.log('Buscando fármacos:');
  for (const d of drugs || []) {
    if (names.some(n => d.generic_name.toLowerCase().includes(n.toLowerCase()))) {
      console.log(`- ${d.generic_name} (ID: ${d.id})`);
    }
  }
}

main().catch(console.error);
