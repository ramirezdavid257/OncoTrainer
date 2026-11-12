import { createClient } from '@supabase/supabase-js';
import fs from 'node:fs';
import path from 'node:path';

function parseEnvFile(filePath: string): Record<string, string> {
  const result: Record<string, string> = {};
  if (!fs.existsSync(filePath)) return result;
  const content = fs.readFileSync(filePath, 'utf8');
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx !== -1) {
      result[trimmed.slice(0, eqIdx).trim()] = trimmed.slice(eqIdx + 1).trim();
    }
  }
  return result;
}

const pipelineEnv = parseEnvFile(path.resolve(__dirname, '../pipeline/.env.local'));
const remoteEnv = parseEnvFile(path.resolve(__dirname, '../app/.env.remote'));

const REMOTE_URL = process.env.VITE_SUPABASE_URL || remoteEnv.VITE_SUPABASE_URL || pipelineEnv.SUPABASE_URL || 'https://zrkyigwdaubndlsmjcux.supabase.co';
const REMOTE_SERVICE = process.env.SUPABASE_SERVICE_ROLE_KEY || remoteEnv.E2E_SUPABASE_SERVICE_ROLE_KEY || pipelineEnv.SUPABASE_SERVICE_ROLE_KEY;

if (!REMOTE_SERVICE) {
  throw new Error('Clave service_role no encontrada en variables de entorno, app/.env.remote ni pipeline/.env.local');
}

const supabase = createClient(REMOTE_URL, REMOTE_SERVICE, {
  auth: { autoRefreshToken: false, persistSession: false }
});

async function main() {
  const { data: jobs, error } = await supabase
    .from('generation_jobs')
    .select('id, entity_type, prompt_key, prompt_version, model, status, items_created, scope, created_at')
    .eq('model', 'manual')
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Error fetching manual jobs:', error);
    return;
  }

  console.log(`Encontrados ${jobs.length} jobs con model = 'manual':\n`);
  for (const j of jobs) {
    // Check what content each job produced
    let producedSummary = '';
    if (j.entity_type === 'trials') {
      const { data: trials } = await supabase.from('trials').select('acronym, doi, status').eq('generation_job_id', j.id);
      producedSummary = `Trials (${trials?.length}): ` + (trials?.map(t => `${t.acronym} [${t.status}]`).join(', ') || 'ninguno');
    } else if (j.entity_type === 'questions') {
      const { data: qs } = await supabase.from('questions').select('id, title, status').eq('generation_job_id', j.id);
      producedSummary = `Questions (${qs?.length}): ` + (qs?.map(q => `${q.id.slice(0, 8)} [${q.status}]`).join(', ') || 'ninguna');
    } else if (j.entity_type === 'flashcards') {
      const { data: fc } = await supabase.from('flashcards').select('id, deck, status').eq('generation_job_id', j.id);
      producedSummary = `Flashcards (${fc?.length}): ` + (fc?.map(f => `${f.deck} [${f.status}]`).join(', ') || 'ninguna');
    } else if (j.entity_type === 'route_chapters') {
      const { data: ch } = await supabase.from('route_chapters').select('id, title, status').eq('generation_job_id', j.id);
      producedSummary = `Chapters (${ch?.length}): ` + (ch?.map(c => `${c.title} [${c.status}]`).join(', ') || 'ninguno');
    }
    console.log(`- Job ${j.id.slice(0, 8)} | ${j.entity_type} | ${j.prompt_key} | items: ${j.items_created} | fecha: ${j.created_at?.slice(0, 10)}`);
    console.log(`  Contenido: ${producedSummary}`);
    console.log(`  Scope: ${JSON.stringify(j.scope)}`);
  }
}

main().catch(console.error);
