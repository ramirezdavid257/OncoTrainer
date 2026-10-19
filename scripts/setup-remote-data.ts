import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';

// Parse environment variables from app/.env.local safely
const envPath = path.resolve('app/.env.local');
if (!fs.existsSync(envPath)) {
  console.error('Error: app/.env.local not found');
  process.exit(1);
}

const envContent = fs.readFileSync(envPath, 'utf8');
const envVars: Record<string, string> = {};
for (const line of envContent.split('\n')) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith('#')) continue;
  const eqIdx = trimmed.indexOf('=');
  if (eqIdx !== -1) {
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim();
    envVars[key] = val;
  }
}

const supabaseUrl = envVars.VITE_SUPABASE_URL;
const serviceRoleKey = envVars.E2E_SUPABASE_SERVICE_ROLE_KEY;
const residentEmail = envVars.E2E_RESIDENT_EMAIL;
const editorEmail = envVars.E2E_EDITOR_EMAIL;

if (!supabaseUrl || !serviceRoleKey) {
  console.error('Error: Missing VITE_SUPABASE_URL or E2E_SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false }
});

async function main() {
  console.log('--- 1. APLICANDO SEMILLA (seed.sql) ---');

  // 1. Bloques
  const blocks = [
    { slug: 'mama', name: 'Mama', description: 'Cáncer de mama temprano y metastásico por subtipo', sort: 10, status: 'published', origin: 'human' },
    { slug: 'ginecologico', name: 'Ginecológico', description: 'Ovario, endometrio y cuello uterino', sort: 20, status: 'published', origin: 'human' },
    { slug: 'genitourinario', name: 'Genitourinario', description: 'Próstata, vejiga, riñón y testículo', sort: 30, status: 'published', origin: 'human' },
    { slug: 'digestivo', name: 'Digestivo', description: 'Esófago, estómago, colorrectal, páncreas, hígado y vías biliares', sort: 40, status: 'published', origin: 'human' },
    { slug: 'pulmon', name: 'Pulmón y tórax', description: 'CPCNP por biomarcador, CPCP y mesotelioma', sort: 50, status: 'published', origin: 'human' },
    { slug: 'cabeza-cuello', name: 'Cabeza y cuello', description: 'Carcinoma escamoso y tumores de glándulas salivales', sort: 60, status: 'published', origin: 'human' },
    { slug: 'sarcomas', name: 'Sarcomas y GIST', description: 'Partes blandas, óseos y GIST', sort: 70, status: 'published', origin: 'human' },
    { slug: 'melanoma', name: 'Melanoma y piel', description: 'Melanoma y carcinomas cutáneos', sort: 80, status: 'published', origin: 'human' },
    { slug: 'snc', name: 'Sistema nervioso central', description: 'Gliomas y metástasis cerebrales', sort: 90, status: 'published', origin: 'human' },
    { slug: 'toxicidades', name: 'Toxicidades y urgencias', description: 'irAEs, TKIs, ADCs, quimioterapia y urgencias oncológicas', sort: 100, status: 'published', origin: 'human' }
  ];

  for (const block of blocks) {
    const { error } = await supabase.from('blocks').upsert(block, { onConflict: 'slug' });
    if (error) throw new Error(`Error inserting block ${block.slug}: ${error.message}`);
  }

  // Get mama block ID
  const { data: mamaBlock, error: mamaErr } = await supabase.from('blocks').select('id').eq('slug', 'mama').single();
  if (mamaErr || !mamaBlock) throw new Error(`Mama block not found: ${mamaErr?.message}`);

  // 2. Patologías
  const pathologies = [
    { block_id: mamaBlock.id, slug: 'her2-positivo', name: 'Cáncer de mama HER2+', sort: 10, status: 'in_review', origin: 'human' },
    { block_id: mamaBlock.id, slug: 'rh-positivo', name: 'Cáncer de mama RH+ / HER2−', sort: 20, status: 'in_review', origin: 'human' },
    { block_id: mamaBlock.id, slug: 'triple-negativo', name: 'Cáncer de mama triple negativo', sort: 30, status: 'in_review', origin: 'human' }
  ];

  for (const pathol of pathologies) {
    const { error } = await supabase.from('pathologies').upsert(pathol, { onConflict: 'block_id, slug' });
    if (error) throw new Error(`Error inserting pathology ${pathol.slug}: ${error.message}`);
  }

  // Get pathology IDs
  const { data: pathols, error: patholsErr } = await supabase.from('pathologies').select('id, slug');
  if (patholsErr) throw new Error(`Error fetching pathologies: ${patholsErr.message}`);
  const patholMap = new Map(pathols.map((p) => [p.slug, p.id]));

  // 3. Escenarios
  const scenarios = [
    { pathology_slug: 'her2-positivo', slug: 'her2-temprano', name: 'HER2+ temprano: neoadyuvancia y adyuvancia', subtype: 'HER2+ (RH+ o RH−)', stage: 'I–III', setting: 'perioperative', sort: 10, status: 'in_review', origin: 'human' },
    { pathology_slug: 'her2-positivo', slug: 'her2-metastasico', name: 'HER2+ metastásico', subtype: 'HER2+', stage: 'IV', setting: 'first_line', sort: 20, status: 'in_review', origin: 'human' },
    { pathology_slug: 'rh-positivo', slug: 'rh-adyuvante', name: 'RH+ temprano: adyuvancia', subtype: 'RH+ / HER2−', stage: 'I–III', setting: 'adjuvant', sort: 10, status: 'in_review', origin: 'human' },
    { pathology_slug: 'rh-positivo', slug: 'rh-metastasico', name: 'RH+ metastásico', subtype: 'RH+ / HER2−', stage: 'IV', setting: 'first_line', sort: 20, status: 'in_review', origin: 'human' },
    { pathology_slug: 'triple-negativo', slug: 'tn-temprano', name: 'Triple negativo temprano', subtype: 'RH− / HER2−', stage: 'I–III', setting: 'perioperative', sort: 10, status: 'in_review', origin: 'human' },
    { pathology_slug: 'triple-negativo', slug: 'tn-metastasico', name: 'Triple negativo metastásico', subtype: 'RH− / HER2−', stage: 'IV', setting: 'first_line', sort: 20, status: 'in_review', origin: 'human' }
  ];

  for (const sc of scenarios) {
    const pid = patholMap.get(sc.pathology_slug);
    if (!pid) throw new Error(`Pathology ${sc.pathology_slug} not found`);
    const { pathology_slug, ...rest } = sc;
    const { error } = await supabase.from('scenarios').upsert({ ...rest, pathology_id: pid }, { onConflict: 'pathology_id, slug' });
    if (error) throw new Error(`Error inserting scenario ${sc.slug}: ${error.message}`);
  }

  // 4. Content Sources
  const sources = [
    { kind: 'guideline', name: 'NCCN Guidelines: Breast Cancer', version: null, url: 'https://www.nccn.org/guidelines/category_1', authorized: false, notes: 'Confirmar versión vigente antes de autorizar' },
    { kind: 'guideline', name: 'ESMO Clinical Practice Guidelines: Early Breast Cancer', version: null, url: 'https://www.esmo.org/guidelines', authorized: false, notes: 'Confirmar versión vigente antes de autorizar' },
    { kind: 'guideline', name: 'ESMO Clinical Practice Guidelines: Metastatic Breast Cancer', version: null, url: 'https://www.esmo.org/guidelines', authorized: false, notes: 'Confirmar versión vigente antes de autorizar' }
  ];

  for (const src of sources) {
    const { data: existing } = await supabase.from('content_sources').select('id').eq('name', src.name).maybeSingle();
    if (!existing) {
      const { error } = await supabase.from('content_sources').insert(src);
      if (error) throw new Error(`Error inserting source ${src.name}: ${error.message}`);
    }
  }

  // Verificación de conteos
  const { count: blockCount } = await supabase.from('blocks').select('*', { count: 'exact', head: true }).eq('status', 'published');
  const { count: patholCount } = await supabase.from('pathologies').select('*', { count: 'exact', head: true });
  const { count: scenarioCount } = await supabase.from('scenarios').select('*', { count: 'exact', head: true });

  console.log(`Verificación de contenido de semilla:`);
  console.log(`- Bloques publicados: ${blockCount} (esperado: 10)`);
  console.log(`- Patologías: ${patholCount} (esperado: 3)`);
  console.log(`- Escenarios: ${scenarioCount} (esperado: 6)`);

  console.log('\n--- 2. CONFIGURANDO USUARIOS DE PRUEBA ---');
  const { data: usersData, error: usersErr } = await supabase.auth.admin.listUsers();
  if (usersErr) throw new Error(`Error listing auth users: ${usersErr.message}`);

  const users = usersData.users;
  const resUser = users.find((u) => u.email?.toLowerCase() === residentEmail?.toLowerCase());
  const edUser = users.find((u) => u.email?.toLowerCase() === editorEmail?.toLowerCase());

  if (!resUser) throw new Error(`Usuario residente no encontrado en Auth: ${residentEmail}`);
  if (!edUser) throw new Error(`Usuario editor no encontrado en Auth: ${editorEmail}`);

  // Asegurar fila en public.profiles para residente
  const { data: resProfile } = await supabase.from('profiles').select('*').eq('id', resUser.id).maybeSingle();
  if (!resProfile) {
    const { error: insErr } = await supabase.from('profiles').insert({
      id: resUser.id,
      role: 'resident',
      declared_role: 'resident',
      display_name: 'Dr. Residente',
      full_name: 'Dr. Residente',
      default_tier: 2,
      onboarding_done: false
    });
    if (insErr) throw new Error(`Error creando perfil para residente: ${insErr.message}`);
  } else {
    // Resetear a onboarding_done = false para la prueba
    await supabase.from('profiles').update({
      role: 'resident',
      declared_role: 'resident',
      onboarding_done: false,
      interest_block_ids: []
    }).eq('id', resUser.id);
  }

  // Asegurar fila en public.profiles para editor con role = 'editor'
  const { data: edProfile } = await supabase.from('profiles').select('*').eq('id', edUser.id).maybeSingle();
  if (!edProfile) {
    const { error: insErr } = await supabase.from('profiles').insert({
      id: edUser.id,
      role: 'editor',
      declared_role: 'specialist',
      display_name: 'Dr. Editor',
      full_name: 'Dr. Editor',
      default_tier: 1,
      onboarding_done: true
    });
    if (insErr) throw new Error(`Error creando perfil para editor: ${insErr.message}`);
  } else {
    const { error: updErr } = await supabase.from('profiles').update({
      role: 'editor',
      declared_role: 'specialist',
      onboarding_done: true
    }).eq('id', edUser.id);
    if (updErr) throw new Error(`Error actualizando rol de editor: ${updErr.message}`);
  }

  // Consultar y mostrar el estado de ambos usuarios
  const { data: finalRes } = await supabase.from('profiles').select('id, role, onboarding_done').eq('id', resUser.id).single();
  const { data: finalEd } = await supabase.from('profiles').select('id, role, onboarding_done').eq('id', edUser.id).single();

  console.log('\nUsuarios de prueba verificados:');
  console.log(`1. Residente: correo=${resUser.email} | role=${finalRes?.role} | onboarding_done=${finalRes?.onboarding_done}`);
  console.log(`2. Editor: correo=${edUser.email} | role=${finalEd?.role} | onboarding_done=${finalEd?.onboarding_done}`);
}

main().catch((err) => {
  console.error('Error:', err);
  process.exit(1);
});
