import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

const config = loadPipelineConfig();
const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey || config.supabaseAnonKey || '');

async function fetchAll(table: string, select = '*') {
  let all: any[] = [];
  let from = 0;
  const batchSize = 1000;
  while (true) {
    const { data, error } = await supabase
      .from(table)
      .select(select)
      .range(from, from + batchSize - 1)
      .order('id', { ascending: true });
    if (error) throw error;
    if (!data || data.length === 0) break;
    all = all.concat(data);
    if (data.length < batchSize) break;
    from += batchSize;
  }
  return all;
}

async function main() {
  const [questions, events] = await Promise.all([
    fetchAll('questions', 'id, version, status, tier, title, scenario_id, created_at'),
    fetchAll('review_events', 'id, entity_type, entity_id, version, from_status, to_status, actor_type, note, created_at')
  ]);

  const qEvents = events
    .filter((e: any) => e.entity_type === 'questions')
    .sort((a: any, b: any) => a.id - b.id);

  // 1. Obtener las 236 piezas publicadas al cierre del 2026-11-06 (evento <= 4353)
  const versionStatusAt20261106 = new Map<string, { status: string; eventId: number }>();
  for (const e of qEvents) {
    if (e.id > 4353) break;
    versionStatusAt20261106.set(`${e.entity_id}::${e.version}`, { status: e.to_status, eventId: e.id });
  }

  const entityMaxVAt20261106 = new Map<string, number>();
  for (const key of versionStatusAt20261106.keys()) {
    const [id, vStr] = key.split('::');
    const v = parseInt(vStr, 10);
    if (v > (entityMaxVAt20261106.get(id) || 0)) {
      entityMaxVAt20261106.set(id, v);
    }
  }

  const published236 = new Map<string, { version: number; title: string; tier: number }>();
  for (const [id, v] of entityMaxVAt20261106.entries()) {
    const st = versionStatusAt20261106.get(`${id}::${v}`);
    if (st && st.status === 'published') {
      const q = questions.find((x: any) => x.id === id && x.version === v);
      published236.set(id, { version: v, title: q?.title, tier: q?.tier });
    }
  }

  console.log(`Verificación: total piezas publicadas al corte 2026-11-06: ${published236.size}`);

  // 2. Construir mapa de reemplazos a partir de review_events y questions
  // Para cada entity_id, ver si una nota indica sucesor:
  // "Reemplazada por v... (UUID)" o "Sustituida por ... (UUID)"
  const successorMap = new Map<string, string>(); // fromEntityId -> toEntityId
  for (const e of qEvents) {
    if (e.to_status === 'superseded' && e.note) {
      const match = e.note.match(/(?:Reemplazada por v\d+|Sustituida por.*?)\s*\(([a-f0-9-]{36})\)/i);
      if (match) {
        successorMap.set(e.entity_id, match[1]);
      }
    }
  }

  // También verificar si hay versiones superiores del mismo UUID
  // 3. Estado vigente actual de todas las entidades en questions
  const currentEntityMaxV = new Map<string, number>();
  for (const q of questions) {
    if (q.version > (currentEntityMaxV.get(q.id) || 0)) {
      currentEntityMaxV.set(q.id, q.version);
    }
  }

  const currentQuestionsMap = new Map<string, any>();
  for (const q of questions) {
    if (q.version === currentEntityMaxV.get(q.id)) {
      currentQuestionsMap.set(q.id, q);
    }
  }

  // 4. Rastrear cada una de las 236 piezas hacia el presente
  interface LineageResult {
    initialId: string;
    initialVersion: number;
    initialTitle: string;
    initialTier: number;
    terminalId: string;
    terminalVersion: number;
    terminalStatus: string;
    terminalTier: number;
    terminalTitle: string;
    chain: string[];
  }

  function traceLineage(startId: string): LineageResult {
    let currId = startId;
    const chain = [startId];
    while (successorMap.has(currId)) {
      const nextId = successorMap.get(currId)!;
      if (chain.includes(nextId)) break; // evitar loops
      chain.push(nextId);
      currId = nextId;
    }

    const startInfo = published236.get(startId)!;
    const terminalQ = currentQuestionsMap.get(currId);

    return {
      initialId: startId,
      initialVersion: startInfo.version,
      initialTitle: startInfo.title,
      initialTier: startInfo.tier,
      terminalId: currId,
      terminalVersion: terminalQ ? terminalQ.version : -1,
      terminalStatus: terminalQ ? terminalQ.status : 'not_found',
      terminalTier: terminalQ ? terminalQ.tier : -1,
      terminalTitle: terminalQ ? terminalQ.title : '',
      chain
    };
  }

  const lineages: LineageResult[] = [];
  for (const id of published236.keys()) {
    lineages.push(traceLineage(id));
  }

  // Agrupar por terminalStatus
  const byTerminalStatus: Record<string, LineageResult[]> = {};
  for (const l of lineages) {
    byTerminalStatus[l.terminalStatus] = byTerminalStatus[l.terminalStatus] || [];
    byTerminalStatus[l.terminalStatus].push(l);
  }

  console.log('\n=== Resumen de linajes de las 236 piezas de 2026-11-06 hacia hoy ===');
  for (const [st, list] of Object.entries(byTerminalStatus)) {
    console.log(`Estado terminal '${st}': ${list.length} piezas`);
  }

  // 5. Ver las piezas que terminaron en status DISTINTO a 'published'
  const notPublished = lineages.filter(l => l.terminalStatus !== 'published');
  console.log(`\n=== Piezas de las 236 que NO terminaron en 'published' (${notPublished.length} piezas) ===`);
  for (const np of notPublished) {
    console.log(`\n[${np.initialId.slice(0, 8)}] v${np.initialVersion} -> Terminal [${np.terminalId.slice(0, 8)}] v${np.terminalVersion} status=${np.terminalStatus} tier=${np.terminalTier}`);
    console.log(`  Título: ${np.initialTitle}`);
    console.log(`  Cadena: ${np.chain.map(x => x.slice(0, 8)).join(' -> ')}`);
    // Mostrar eventos de review de la terminal y de la inicial
    const evs = qEvents.filter(e => np.chain.includes(e.entity_id));
    console.log(`  Eventos relevantes:`);
    for (const e of evs.filter(e => e.id >= 4300)) {
      console.log(`    #${e.id} [${e.entity_id.slice(0, 8)} v${e.version}]: ${e.from_status} -> ${e.to_status} (${e.actor_type}) | ${e.note?.slice(0, 70)}`);
    }
  }

  // 6. Piezas publicadas hoy que NO provienen de las 236
  const terminalPublishedIds = new Set(lineages.filter(l => l.terminalStatus === 'published').map(l => l.terminalId));
  const allCurrentPublished = Array.from(currentQuestionsMap.values()).filter(q => q.status === 'published');
  const newPublished = allCurrentPublished.filter(q => !terminalPublishedIds.has(q.id));
  console.log(`\n=== Piezas publicadas hoy que NO provienen del linaje de las 236 (${newPublished.length} piezas) ===`);
  for (const np of newPublished) {
    console.log(`  [${np.id.slice(0, 8)}] v${np.version} tier=${np.tier} title=${np.title?.slice(0, 60)}`);
  }
}

main().catch(console.error);
