import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);
  const scenarioId = '67a6a2ab-d15d-4998-8bae-7fed2da04334';

  const { data: nodes, error: nErr } = await supabase
    .from('algorithm_nodes')
    .select('id, kind, kicker, title, detail, tiers, tier_note, evidence_level, sort')
    .eq('scenario_id', scenarioId)
    .order('sort', { ascending: true });

  if (nErr || !nodes) throw new Error(nErr?.message);

  const { data: edges, error: eErr } = await supabase
    .from('algorithm_edges')
    .select('id, from_node, to_node, label, tone, sort')
    .eq('scenario_id', scenarioId)
    .order('sort', { ascending: true });

  if (eErr || !edges) throw new Error(eErr?.message);

  const fixtureCode = `

export const FIXTURE_RH_TEMPRANO_NODES: AlgorithmNodeItem[] = ${JSON.stringify(nodes, null, 2)};

export const FIXTURE_RH_TEMPRANO_EDGES: AlgorithmEdgeItem[] = ${JSON.stringify(edges, null, 2)};
`;

  const targetPath = path.resolve('app/src/dev/fixtures/algorithmFixtures.ts');
  let content = fs.readFileSync(targetPath, 'utf8');
  if (!content.includes('FIXTURE_RH_TEMPRANO_NODES')) {
    content += fixtureCode;
    fs.writeFileSync(targetPath, content, 'utf8');
    console.log('✓ FIXTURE_RH_TEMPRANO_NODES y FIXTURE_RH_TEMPRANO_EDGES añadidos a algorithmFixtures.ts');
  } else {
    console.log('✓ Ya estaban presentes en algorithmFixtures.ts');
  }
}

main().catch(console.error);
