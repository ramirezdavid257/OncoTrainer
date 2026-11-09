import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

const config = loadPipelineConfig();
const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey || config.supabaseAnonKey || '');

async function fetchAllQuestions() {
  let all: any[] = [];
  let from = 0;
  const batchSize = 1000;
  while (true) {
    const { data, error } = await supabase
      .from('questions')
      .select('id, version, status, tier, scenario_id, title, created_at')
      .range(from, from + batchSize - 1)
      .order('id', { ascending: true })
      .order('version', { ascending: true });
    if (error) throw error;
    if (!data || data.length === 0) break;
    all = all.concat(data);
    if (data.length < batchSize) break;
    from += batchSize;
  }
  return all;
}

async function main() {
  const questions = await fetchAllQuestions();
  console.log('Total registros cargados:', questions.length);

  // Buscar por prefijo en questions
  function findByPrefix(p: string) {
    return questions.filter(q => q.id.startsWith(p));
  }

  const checkPrefixes = [
    'e19c95a7',
    '8a746a67',
    '069231b7',
    'b63841a5',
    '246ca23d',
    'ed465a76',
    '1d9b9f00',
    // 7 rechazos:
    'fb72cb4a',
    '31943eb0',
    'eacee77f',
    'dba74e92',
    '60e3488a',
    '8c9c0541',
    'fcacbd59'
  ];

  for (const p of checkPrefixes) {
    const matches = findByPrefix(p);
    console.log(`\nPrefix ${p}: found ${matches.length} rows`);
    for (const m of matches) {
      console.log(`  id=${m.id} v${m.version} status=${m.status} tier=${m.tier}`);
    }
  }

  // Let's inspect review_events
  const { data: revEvents } = await supabase
    .from('review_events')
    .select('id, entity_type, entity_id, version, from_status, to_status, note, created_at')
    .eq('entity_type', 'questions')
    .order('id', { ascending: false })
    .limit(50);
  
  console.log('\n--- Últimos 30 review_events en questions ---');
  for (const ev of (revEvents || []).slice(0, 30)) {
    console.log(`ev #${ev.id}: ${ev.entity_id?.slice(0, 8)} v${ev.version} ${ev.from_status} -> ${ev.to_status} | ${ev.note?.slice(0, 60)} | ${ev.created_at}`);
  }

  // Ahora, ¿cuántas piezas distintas existen con versión vigente = published?
  const byId = new Map<string, any>();
  for (const q of questions) {
    if (!byId.has(q.id) || byId.get(q.id).version < q.version) {
      byId.set(q.id, q);
    }
  }
  const latest = Array.from(byId.values());
  const pubLatest = latest.filter(q => q.status === 'published');
  console.log('\n--- Versiones vigentes published ---');
  console.log(`Total: ${pubLatest.length}`);
  const tierCounts: Record<number, number> = {};
  for (const q of pubLatest) {
    tierCounts[q.tier] = (tierCounts[q.tier] || 0) + 1;
  }
  console.log('Por tier:', tierCounts);

  // ¿Hay alguna pieza que tenga status = 'published' pero NO sea la versión más alta?
  const nonLatestPub = questions.filter(q => q.status === 'published' && byId.get(q.id).version !== q.version);
  console.log('\nRegistros published que NO son la versión vigente de su ID:', nonLatestPub.length);
  for (const n of nonLatestPub) {
    console.log(`  id=${n.id} v${n.version} (vigente es v${byId.get(n.id).version} con status ${byId.get(n.id).status})`);
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
