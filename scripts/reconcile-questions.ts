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
  console.log('Total registros en questions:', questions.length);

  // Agrupar por id para encontrar la versión máxima (versión vigente)
  const byId = new Map<string, any>();
  for (const q of questions) {
    if (!byId.has(q.id) || byId.get(q.id).version < q.version) {
      byId.set(q.id, q);
    }
  }

  const latest = Array.from(byId.values());
  console.log('Total piezas únicas (versiones vigentes):', latest.length);

  // Conteo por status en versión vigente
  const statusCounts: Record<string, number> = {};
  for (const q of latest) {
    statusCounts[q.status] = (statusCounts[q.status] || 0) + 1;
  }
  console.log('\n--- Conteo por STATUS (versión vigente) ---');
  console.table(statusCounts);

  // Conteo por (status, tier) en versión vigente
  const statusTierCounts: Record<string, Record<string, number>> = {};
  for (const q of latest) {
    const st = q.status;
    const t = String(q.tier);
    if (!statusTierCounts[st]) statusTierCounts[st] = {};
    statusTierCounts[st][t] = (statusTierCounts[st][t] || 0) + 1;
  }
  console.log('\n--- Conteo por STATUS y TIER (versión vigente) ---');
  console.table(statusTierCounts);

  // Conteo de registros con status = 'published' (independiente de si es la última versión)
  const allPub = questions.filter(q => q.status === 'published');
  console.log('\nTotal registros con status = published:', allPub.length);
  const allPubByTier: Record<string, number> = {};
  for (const q of allPub) {
    allPubByTier[q.tier] = (allPubByTier[q.tier] || 0) + 1;
  }
  console.log('Todos los registros published por tier:', allPubByTier);

  // Si alguna pieza tiene más de un registro published o si la vigente no es published pero una anterior sí
  const piecesWithPublished = new Map<string, any[]>();
  for (const q of allPub) {
    if (!piecesWithPublished.has(q.id)) piecesWithPublished.set(q.id, []);
    piecesWithPublished.get(q.id)!.push(q);
  }
  console.log('Piezas únicas que tienen al menos un registro published:', piecesWithPublished.size);

  // Chequear 246ca23d, ed465a76, 1d9b9f00
  console.log('\n--- Inspección de 246ca23d ---');
  console.log(questions.filter(q => q.id.startsWith('246ca23d')));

  console.log('\n--- Inspección de ed465a76 ---');
  console.log(questions.filter(q => q.id.startsWith('ed465a76')));

  console.log('\n--- Inspección de 1d9b9f00 ---');
  console.log(questions.filter(q => q.id.startsWith('1d9b9f00')));

  // Revisar si 246ca23d y ed465a76 están entre las vigentes y su status
  const q246_latest = latest.find(q => q.id.startsWith('246ca23d'));
  const qed4_latest = latest.find(q => q.id.startsWith('ed465a76'));
  console.log('246ca23d latest:', q246_latest);
  console.log('ed465a76 latest:', qed4_latest);

  // Buscar piezas donde latest.status !== 'published' pero tienen un version published previa
  for (const [id, pubs] of piecesWithPublished.entries()) {
    const lat = byId.get(id);
    if (lat.status !== 'published') {
      console.log(`Pieza ${id} tiene latest.status = ${lat.status} (v${lat.version}) pero tiene published previo:`, pubs.map(p => `v${p.version}`));
    }
  }

  // Buscar piezas published por escenario
  const pubByScenario: Record<string, number> = {};
  for (const q of latest.filter(q => q.status === 'published')) {
    pubByScenario[q.scenario_id] = (pubByScenario[q.scenario_id] || 0) + 1;
  }
  console.log('\n--- Published por escenario (versión vigente) ---');
  console.table(pubByScenario);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
