import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

const config = loadPipelineConfig();
const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey || config.supabaseAnonKey || '');

async function main() {
  // Let's get all review_events since 2026-11-05
  const { data: events } = await supabase
    .from('review_events')
    .select('*')
    .eq('entity_type', 'questions')
    .gte('created_at', '2026-11-05T00:00:00Z')
    .order('id', { ascending: true });

  console.log(`Total review_events en questions desde 2026-11-05: ${events?.length}`);

  // Buscar todos los eventos donde to_status = 'published' o from_status = 'published'
  const pubTransitions = events?.filter(e => e.from_status === 'published' || e.to_status === 'published') || [];
  console.log(`Transiciones que involucran published: ${pubTransitions.length}`);
  for (const t of pubTransitions) {
    console.log(`ev #${t.id} (${t.created_at?.slice(0, 19)}): ${t.entity_id?.slice(0, 8)} v${t.version} [${t.from_status} -> ${t.to_status}] actor=${t.actor_type} note=${t.note?.slice(0, 50)}`);
  }
}

main().catch(console.error);
