import { createClient } from '@supabase/supabase-js';
import crypto from 'node:crypto';
import { verifySingleQuestion, verifySingleTrial } from '../pipeline/src/verify/verifier.js';
import { CrossrefClient } from '../pipeline/src/verify/clients/crossrefClient.js';
import { PubMedClient } from '../pipeline/src/verify/clients/pubmedClient.js';
import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient.js';

const JWT_SECRET = 'super-secret-jwt-token-with-at-least-32-characters-long';
const now = Math.floor(Date.now() / 1000);
const payload = {
  role: 'authenticated',
  sub: '00000000-0000-0000-0000-0000000000ea',
  email: 'coordinador-ia@oncotrainer.local',
  aud: 'authenticated',
  iat: now,
  exp: now + 3600
};
const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
const body = Buffer.from(JSON.stringify(payload)).toString('base64url');
const sig = crypto.createHmac('sha256', JWT_SECRET).update(`${header}.${body}`).digest('base64url');
const token = `${header}.${body}.${sig}`;

// Cliente con token del Coordinador IA
const sbCoord = createClient('http://127.0.0.1:54321', token, {
  auth: { autoRefreshToken: false, persistSession: false },
  global: { headers: { Authorization: `Bearer ${token}` } }
});

// Cliente service role para operaciones de verificación
const sbService = createPipelineSupabaseClient();

async function main() {
  const crossref = new CrossrefClient();
  const pubmed = new PubMedClient();

  console.log('=== PUBLICACIÓN DE PIEZAS PENDIENTES CON COORDINADOR IA ===');

  // --- 1. PERSEPHONE ---
  const { data: trial } = await sbService
    .from('trials')
    .select('*')
    .ilike('acronym', 'PERSEPHONE')
    .single();

  console.log(`Verificando ensayo ${trial.acronym} (ID: ${trial.id}, Versión: ${trial.version})...`);
  const trialRes = await verifySingleTrial(trial, {
    client: sbService,
    crossrefClient: crossref,
    pubmedClient: pubmed
  });

  if (trialRes.blockFailures.length > 0) {
    throw new Error(`PERSEPHONE tiene bloqueos: ${trialRes.blockFailures.join(', ')}`);
  }

  // Refrescar verification_checks de la versión actual
  await sbService
    .from('verification_checks')
    .delete()
    .eq('entity_type', 'trials')
    .eq('entity_id', trial.id)
    .eq('version', trial.version);

  const trialCheckRows = trialRes.checks.map((c) => ({
    entity_type: 'trials',
    entity_id: trial.id,
    version: trial.version,
    check_name: c.check_name,
    passed: c.passed,
    severity: c.severity,
    detail: c.detail || {},
    checked_at: new Date().toISOString()
  }));
  await sbService.from('verification_checks').insert(trialCheckRows);

  // Publicar PERSEPHONE con coordinador IA
  const { data: pubTrial, error: errTrial } = await sbCoord
    .from('trials')
    .update({
      status: 'published',
      ci_level: 90,
      ci_low: 0.93,
      ci_high: 1.24,
      review_note: 'Aprobado y publicado por Coordinador Clínico IA: ci_level = 90 (IC 90 % 0.93–1.24) verificado sin bloqueos.'
    })
    .eq('id', trial.id)
    .select();

  if (errTrial) {
    console.error('Error publicando PERSEPHONE:', errTrial);
  } else {
    console.log('PERSEPHONE publicado exitosamente:', pubTrial?.[0]?.status);
  }

  // --- 2. Caso a08501d2 ---
  const { data: q } = await sbService
    .from('questions')
    .select('*, question_options(*)')
    .gte('id', 'a08501d2-0000-0000-0000-000000000000')
    .lte('id', 'a08501d2-ffff-ffff-ffff-ffffffffffff')
    .single();

  console.log(`Verificando caso clínico a08501d2 (ID: ${q.id}, Versión: ${q.version})...`);
  const qRes = await verifySingleQuestion(q, {
    client: sbService,
    crossrefClient: crossref,
    pubmedClient: pubmed
  });

  if (qRes.blockFailures.length > 0) {
    throw new Error(`Caso a08501d2 tiene bloqueos: ${qRes.blockFailures.join(', ')}`);
  }

  // Refrescar verification_checks de la versión actual
  await sbService
    .from('verification_checks')
    .delete()
    .eq('entity_type', 'questions')
    .eq('entity_id', q.id)
    .eq('version', q.version);

  const qCheckRows = qRes.checks.map((c) => ({
    entity_type: 'questions',
    entity_id: q.id,
    version: q.version,
    check_name: c.check_name,
    passed: c.passed,
    severity: c.severity,
    detail: c.detail || {},
    checked_at: new Date().toISOString()
  }));
  await sbService.from('verification_checks').insert(qCheckRows);

  // Publicar caso a08501d2 con coordinador IA
  const { data: pubQ, error: errQ } = await sbCoord
    .from('questions')
    .update({
      status: 'published',
      publication_mode: 'ai_coordinator',
      review_note: 'Aprobado y publicado por Coordinador Clínico IA conforme a la edición del veredicto-4.'
    })
    .eq('id', q.id)
    .select();

  if (errQ) {
    console.error('Error publicando caso a08501d2:', errQ);
  } else {
    console.log('Caso a08501d2 publicado exitosamente:', pubQ?.[0]?.status, pubQ?.[0]?.publication_mode);
  }

  // Verificar versiones finales
  const { data: cvTrial } = await sbService
    .from('content_versions')
    .select('*')
    .eq('entity_type', 'trials')
    .eq('entity_id', trial.id)
    .order('version', { ascending: false })
    .limit(1);
  console.log('PERSEPHONE latest content_version:', cvTrial?.[0]);

  const { data: cvQ } = await sbService
    .from('content_versions')
    .select('*')
    .eq('entity_type', 'questions')
    .eq('entity_id', q.id)
    .order('version', { ascending: false })
    .limit(1);
  console.log('a08501d2 latest content_version:', cvQ?.[0]);
}

main().catch(console.error);
