import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient';

async function check() {
  const sb = createPipelineSupabaseClient();
  const { data: questions } = await sb.from('questions').select('id, version, status, title');
  const prefixes = ['9030a20a', 'fc91bca6', '900e7a41', 'bdf226d4', 'a083015b', '5196e9cc', '50adf779', '93e63682'];
  for (const p of ['a083015b', '5196e9cc', '50adf779', '93e63682']) {
    const match = questions?.filter(q => q.id.toLowerCase().startsWith(p));
    console.log(p, match?.map(m => m.id));
  }
}
check();
