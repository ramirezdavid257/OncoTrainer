import { createClient } from '@supabase/supabase-js';
import fs from 'node:fs';

const lines = fs.readFileSync('app/.env.local', 'utf8').split('\n');
const env: Record<string, string> = {};
for (const l of lines) {
  const idx = l.indexOf('=');
  if (idx > 0) {
    env[l.substring(0, idx).trim()] = l.substring(idx + 1).trim().replace(/^['"]|['"]$/g, '');
  }
}

const sb = createClient(env.VITE_SUPABASE_URL, env.E2E_SUPABASE_SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false }
});

async function main() {
  const { data: jobs } = await sb.from('generation_jobs').select('id, scope').contains('scope', { is_fixture: true });
  console.log('Fixture jobs found:', jobs?.length || 0);
  for (const j of jobs || []) {
    const { data: qs } = await sb.from('questions').select('id').eq('generation_job_id', j.id);
    const qIds = (qs || []).map((q) => q.id);
    if (qIds.length > 0) {
      await sb.from('question_options').delete().in('question_id', qIds);
      await sb.from('questions').delete().eq('generation_job_id', j.id);
    }
    await sb.from('route_chapters').delete().eq('generation_job_id', j.id);
    await sb.from('generation_jobs').delete().eq('id', j.id);
  }
  const { data: delSources } = await sb.from('content_sources').delete().like('name', '%FIXTURE%').select('id');
  console.log('Deleted fixture sources:', delSources?.length || 0);
  console.log('Remote cleanup finished.');
}

main().catch(console.error);
