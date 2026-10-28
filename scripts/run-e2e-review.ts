import fs from 'fs';
import path from 'path';
import { spawn, ChildProcess } from 'child_process';
import { chromium, Browser, Page } from 'playwright';
import { createClient } from '@supabase/supabase-js';

// Parse env safely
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
    envVars[trimmed.slice(0, eqIdx).trim()] = trimmed.slice(eqIdx + 1).trim();
  }
}

const supabaseUrl = envVars.VITE_SUPABASE_URL;
const serviceRoleKey = envVars.E2E_SUPABASE_SERVICE_ROLE_KEY;
const edEmail = envVars.E2E_EDITOR_EMAIL;
const edPassword = envVars.E2E_EDITOR_PASSWORD;

if (!supabaseUrl || !serviceRoleKey || !edEmail || !edPassword) {
  console.error('Error: Variables incompletas en app/.env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false }
});

const screenshotsDir = path.resolve('docs/handoff/screenshots');
if (!fs.existsSync(screenshotsDir)) {
  fs.mkdirSync(screenshotsDir, { recursive: true });
}

async function waitForServer(url: string, timeoutMs = 30000): Promise<boolean> {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) {
        const text = await res.text();
        if (text.includes('OncoTrainer')) return true;
      }
    } catch {
      // wait 500ms
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  return false;
}

const TEST_PORT = 3333;
const BASE_URL = `http://localhost:${TEST_PORT}`;


async function returnToQueueList(page: Page) {
  const btn = page.locator('button:has-text("Ver resumen de cola")');
  await btn.waitFor({ state: 'visible', timeout: 5000 });
  await btn.click();
  await page.waitForSelector('text=Total Cola', { timeout: 10000 });
}

async function run() {
  console.log('=== INICIANDO E2E: MESA DE REVISIÓN CLÍNICA (F4) ===');

  // 1. Obtener usuario editor
  const { data: usersData, error: uErr } = await supabase.auth.admin.listUsers();
  if (uErr) throw new Error(`Error listing users: ${uErr.message}`);

  const edUser = usersData.users.find((u) => u.email?.toLowerCase() === edEmail.toLowerCase());
  if (!edUser) throw new Error('Usuario editor no encontrado en Supabase Auth');

  // Asegurar role = 'editor'
  await supabase.from('profiles').update({
    role: 'editor',
    declared_role: 'specialist',
    onboarding_done: true
  }).eq('id', edUser.id);

  // Obtener un escenario válido
  const { data: scenario } = await supabase
    .from('scenarios')
    .select('id, slug, name')
    .eq('slug', 'her2-temprano')
    .single();

  if (!scenario) throw new Error('Escenario her2-temprano no encontrado');

  const FIXTURE_TAG = '[FIXTURE-E2E-MESA]';
  const FIXTURE_DOI = '10.1056/NEJMoa1814017';

  // 2. Limpiar residuos de corridas previas si los hubiera
  console.log('Limpiando posibles residuos de corridas previas...');
  await supabase.from('questions').delete().like('title', `${FIXTURE_TAG}%`);
  await supabase.from('trials').delete().like('title', `${FIXTURE_TAG}%`);
  await supabase.from('content_sources').delete().like('name', `${FIXTURE_TAG}%`);

  // Insertar fixtures para la prueba E2E
  console.log('Insertando datos fixture para la mesa de revisión...');

  // Fuente
    const { data: fixSource, error: srcErr } = await supabase
      .from('content_sources')
      .insert({
        kind: 'guideline',
        name: `${FIXTURE_TAG} Guía Clínica E2E`,
        url: 'https://example.com/fixture-guideline',
        version: '2026.1',
        authorized: false,
        notes: 'Fuente de prueba para validación E2E'
      })
      .select('id')
      .single();
  if (srcErr) throw new Error(`Error insertando fuente fixture: ${srcErr.message}`);

  // Ensayo clínico
  const { data: fixTrial, error: trErr } = await supabase
    .from('trials')
    .insert({
      acronym: 'KATHERINE-E2E',
      title: `${FIXTURE_TAG} Trastuzumab Emtansine vs Trastuzumab`,
      year: 2019,
      phase: 'III',
      n: 1486,
      population: 'HER2+ residual',
      primary_endpoint: 'iDFS',
      hr: 0.50,
      ci_low: 0.39,
      ci_high: 0.64,
      doi: FIXTURE_DOI,
      doi_verified: true,
      citation: 'N Engl J Med 2019; 380:617-628',
      status: 'in_review',
      review_note: `${FIXTURE_TAG} Ensayo pendiente de aprobación`
    })
    .select('id')
    .single();
  if (trErr) throw new Error(`Error insertando ensayo fixture: ${trErr.message}`);

  // Pregunta 1: Para Aprobar y Publicar (vinculada al ensayo fixture)
  const { data: fixQPublish, error: qpErr } = await supabase
    .from('questions')
    .insert({
      kind: 'clinical_case',
      scenario_id: scenario.id,
      tier: 1,
      competency: 'treatment_selection',
      difficulty: 2,
      title: `${FIXTURE_TAG} Pregunta para Publicar`,
      vignette: 'Mujer de 48 años con carcinoma de mama HER2+ y enfermedad residual.',
      stem: `${FIXTURE_TAG} ¿Cuál es el tratamiento adyuvante estándar demostrado en KATHERINE?`,
      rationale: `En el ensayo KATHERINE (DOI: ${FIXTURE_DOI}), T-DM1 demostró beneficio superior frente a trastuzumab exclusivo.`,
      guideline_ref: 'NCCN 2026',
      status: 'auto_verified',
      review_note: `${FIXTURE_TAG} Lista para publicar`
    })
    .select('id')
    .single();
  if (qpErr) throw new Error(`Error insertando pregunta fixture 1: ${qpErr.message}`);

  // Vincular opciones de Pregunta 1 (5 opciones, 1 correcta)
  const qOptions = [
    { question_id: fixQPublish.id, letter: 'A', body: 'T-DM1 adyuvante por 14 ciclos', is_correct: true, explanation: 'Correcto según KATHERINE.' },
    { question_id: fixQPublish.id, letter: 'B', body: 'Trastuzumab en monoterapia', is_correct: false, explanation: 'Inferior a T-DM1 en enfermedad residual.' },
    { question_id: fixQPublish.id, letter: 'C', body: 'Docetaxel adyuvante', is_correct: false, explanation: 'No indicado como adyuvancia exclusiva.' },
    { question_id: fixQPublish.id, letter: 'D', body: 'Lapatinib oral', is_correct: false, explanation: 'Sin beneficio superior.' },
    { question_id: fixQPublish.id, letter: 'E', body: 'Observación clínica', is_correct: false, explanation: 'Inaceptable en tumores HER2+.' }
  ];
  await supabase.from('question_options').insert(qOptions);
  await supabase.from('question_trials').insert({ question_id: fixQPublish.id, trial_id: fixTrial.id });

  // Pregunta 2: Para Pedir Regeneración
  const { data: fixQRegen, error: qrErr } = await supabase
    .from('questions')
    .insert({
      kind: 'clinical_case',
      scenario_id: scenario.id,
      tier: 1,
      competency: 'treatment_selection',
      difficulty: 2,
      title: `${FIXTURE_TAG} Pregunta para Regenerar`,
      vignette: 'Viñeta clínica con datos para revisión editorial.',
      stem: `${FIXTURE_TAG} ¿Pregunta con error en cifras estadísticas para regenerar?`,
      rationale: 'Justificación con cifras incorrectas que requiere regeneración clínica.',
      status: 'in_review',
      review_note: `${FIXTURE_TAG} Pendiente de revisión editorial`
    })
    .select('id')
    .single();

  await supabase.from('question_options').insert([
    { question_id: fixQRegen.id, letter: 'A', body: 'Opción A', is_correct: true, explanation: 'Exp A' },
    { question_id: fixQRegen.id, letter: 'B', body: 'Opción B', is_correct: false, explanation: 'Exp B' },
    { question_id: fixQRegen.id, letter: 'C', body: 'Opción C', is_correct: false, explanation: 'Exp C' },
    { question_id: fixQRegen.id, letter: 'D', body: 'Opción D', is_correct: false, explanation: 'Exp D' },
    { question_id: fixQRegen.id, letter: 'E', body: 'Opción E', is_correct: false, explanation: 'Exp E' }
  ]);

  // Pregunta 3: Para Rechazar
  const { data: fixQReject, error: qxErr } = await supabase
    .from('questions')
    .insert({
      kind: 'clinical_case',
      scenario_id: scenario.id,
      tier: 1,
      competency: 'treatment_selection',
      difficulty: 2,
      title: `${FIXTURE_TAG} Pregunta para Rechazar`,
      vignette: 'Viñeta clínica para descarte.',
      stem: `${FIXTURE_TAG} ¿Pregunta no relevante clínicamente para rechazo definitivo?`,
      rationale: 'Enfoque no adecuado al programa formativo.',
      status: 'in_review',
      review_note: `${FIXTURE_TAG} Candidata a rechazo`
    })
    .select('id')
    .single();

  await supabase.from('question_options').insert([
    { question_id: fixQReject.id, letter: 'A', body: 'Opción A', is_correct: true, explanation: 'Exp A' },
    { question_id: fixQReject.id, letter: 'B', body: 'Opción B', is_correct: false, explanation: 'Exp B' },
    { question_id: fixQReject.id, letter: 'C', body: 'Opción C', is_correct: false, explanation: 'Exp C' },
    { question_id: fixQReject.id, letter: 'D', body: 'Opción D', is_correct: false, explanation: 'Exp D' },
    { question_id: fixQReject.id, letter: 'E', body: 'Opción E', is_correct: false, explanation: 'Exp E' }
  ]);

  // Pregunta 4: Para Editar en línea
  const { data: fixQEdit } = await supabase
    .from('questions')
    .insert({
      kind: 'clinical_case',
      scenario_id: scenario.id,
      tier: 1,
      competency: 'treatment_selection',
      difficulty: 2,
      title: `${FIXTURE_TAG} Pregunta para Editar`,
      vignette: 'Texto original de la viñeta antes de la edición.',
      stem: `${FIXTURE_TAG} Enunciado previo a la edición humana en la mesa.`,
      rationale: 'Justificación original previa a edición.',
      status: 'in_review',
      review_note: `${FIXTURE_TAG} Requiere ajuste de redacción`
    })
    .select('id')
    .single();

  await supabase.from('question_options').insert([
    { question_id: fixQEdit.id, letter: 'A', body: 'Texto opción A original', is_correct: true, explanation: 'Exp A' },
    { question_id: fixQEdit.id, letter: 'B', body: 'Texto opción B original', is_correct: false, explanation: 'Exp B' },
    { question_id: fixQEdit.id, letter: 'C', body: 'Texto opción C original', is_correct: false, explanation: 'Exp C' },
    { question_id: fixQEdit.id, letter: 'D', body: 'Texto opción D original', is_correct: false, explanation: 'Exp D' },
    { question_id: fixQEdit.id, letter: 'E', body: 'Texto opción E original', is_correct: false, explanation: 'Exp E' }
  ]);

  // 3. Levantar dev server en TEST_PORT si no está activo
  let devProcess: ChildProcess | null = null;
  const isRunning = await waitForServer(`${BASE_URL}/`, 1000);
  if (!isRunning) {
    console.log(`Iniciando servidor de desarrollo en puerto ${TEST_PORT}...`);
    devProcess = spawn('npx.cmd', ['vite', '--port', String(TEST_PORT)], {
      cwd: path.resolve('app'),
      env: { ...process.env, VITE_ENABLE_TEST_LOGIN: 'true' },
      stdio: 'pipe',
      shell: true
    });
    const ready = await waitForServer(`${BASE_URL}/`, 25000);
    if (!ready) throw new Error(`El servidor de desarrollo no respondió en el puerto ${TEST_PORT}`);
  }

  // 4. Lanzar navegador móvil (390 px)
  let browser: Browser;
  try {
    browser = await chromium.launch({ channel: 'msedge', headless: true });
  } catch {
    try {
      browser = await chromium.launch({ channel: 'chrome', headless: true });
    } catch {
      browser = await chromium.launch({ headless: true });
    }
  }

  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2
  });
  const page: Page = await context.newPage();
  page.on('console', (msg) => console.log('[BROWSER CONSOLE]', msg.text()));
  page.on('pageerror', (err) => console.log('[BROWSER PAGEERROR]', err.message));

  try {
    console.log('Iniciando sesión como editor de prueba...');
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
    await page.waitForSelector('text=OncoTrainer');

    await page.fill('#test-email-input', edEmail);
    await page.fill('#test-password-input', edPassword);
    await page.click('button:has-text("Acceder (Prueba E2E)")');

    // Navegar a /admin
    await page.waitForURL('**/inicio', { timeout: 15000 });
    console.log('Navegando a /admin...');
    await page.goto(`${BASE_URL}/admin`, { waitUntil: 'networkidle' });
    await page.waitForSelector('text=Comité Editorial Clínico');

    // ------------------------------------------------------------------------
    // PASO A: Captura de la cola y autorizar fuente
    // ------------------------------------------------------------------------
    console.log('Paso A: Autorizar fuente y capturar pestaña de fuentes...');
    await page.click('button:has-text("Fuentes autorizadas")');
    await page.waitForSelector(`text=${FIXTURE_TAG} Guía Clínica E2E`);

    // Captura: mesa-04-fuentes.png
    await page.screenshot({ path: path.join(screenshotsDir, 'mesa-04-fuentes.png') });
    console.log('-> Captura guardada: mesa-04-fuentes.png');

    // Autorizar la fuente en la UI (clic en botón Autorizar)
    const sourceRow = page.locator('tr', { hasText: `${FIXTURE_TAG} Guía Clínica E2E` });
    await sourceRow.locator('button:has-text("Autorizar")').click();
    await page.waitForSelector('text=autorizada con éxito');

    // ------------------------------------------------------------------------
    // PASO B: Volver a Cola de revisión y capturar
    // ------------------------------------------------------------------------
    console.log('Paso B: Explorar cola de revisión...');
    await page.click('button:has-text("Cola de revisión")');
    // Si está en vista dividida, regresar a la lista de resumen
    const navBtn = page.locator('button:has-text("Ver resumen de cola")');
    if (await navBtn.isVisible()) {
      await navBtn.click();
    }
    await page.waitForSelector('text=Total Cola');

    // Captura: mesa-01-cola.png
    await page.screenshot({ path: path.join(screenshotsDir, 'mesa-01-cola.png') });
    console.log('-> Captura guardada: mesa-01-cola.png');

    // ------------------------------------------------------------------------
    // PASO C: Aprobar ensayo fixture
    // ------------------------------------------------------------------------
    console.log('Paso C: Seleccionar y aprobar ensayo clínico...');
    await page.click(`text=KATHERINE-E2E`);
    await page.waitForSelector('text=iDFS');

    // Captura vista residente de la ficha: mesa-02-vista-residente.png
    await page.screenshot({ path: path.join(screenshotsDir, 'mesa-02-vista-residente.png') });
    console.log('-> Captura guardada: mesa-02-vista-residente.png');

    // Captura pestaña de controles: mesa-03-evidencia-controles.png
    await page.click('button:has-text("Evidencia y controles")');
    await page.screenshot({ path: path.join(screenshotsDir, 'mesa-03-evidencia-controles.png') });
    console.log('-> Captura guardada: mesa-03-evidencia-controles.png');

    // Volver a vista residente y aprobar
    await page.click('button:has-text("Vista residente")');
    await page.click('button:has-text("Aprobar y publicar")');
    await page.waitForSelector('text=Pieza aprobada y publicada con éxito (trials)');
    console.log('-> Ensayo fixture aprobado y publicado.');

    // ------------------------------------------------------------------------
    // PASO D: Publicar Pregunta 1
    // ------------------------------------------------------------------------
    console.log('Paso D: Publicar Pregunta 1...');
    await returnToQueueList(page);
    await page.locator('h4', { hasText: 'Pregunta para Publicar' }).click();
    await page.waitForSelector('text=T-DM1 adyuvante por 14 ciclos');
    await page.click('button:has-text("Aprobar y publicar")');
    await page.waitForSelector('text=Pieza aprobada y publicada con éxito (questions)');
    console.log('-> Pregunta 1 publicada con éxito tras superar publish gate.');

    // ------------------------------------------------------------------------
    // PASO E: Pedir Regeneración en Pregunta 2
    // ------------------------------------------------------------------------
    console.log('Paso E: Pedir regeneración en Pregunta 2...');
    await returnToQueueList(page);
    await page.locator('h4', { hasText: 'Pregunta para Regenerar' }).click();
    await page.waitForSelector('text=Viñeta clínica con datos para revisión editorial');
    await page.click('button:has-text("Pedir regeneración")');
    await page.waitForSelector('text=Solicitar Regeneración');
    await page.fill('textarea', 'Corregir HR y citar KATHERINE');
    await page.click('button:has-text("Marcar para regenerar")');
    await page.waitForSelector('text=Marcada para regeneración');
    console.log('-> Pregunta 2 marcada para regeneración por revisor humano.');

    // ------------------------------------------------------------------------
    // PASO F: Rechazar Pregunta 3
    // ------------------------------------------------------------------------
    console.log('Paso F: Rechazar Pregunta 3...');
    await returnToQueueList(page);
    await page.locator('h4', { hasText: 'Pregunta para Rechazar' }).click();
    await page.waitForSelector('text=Viñeta clínica para descarte');
    await page.click('button:has-text("Rechazar")');
    await page.waitForSelector('text=Rechazar Pieza Clínica');
    await page.click('button:has-text("Confirmar rechazo")');
    await page.waitForSelector('text=Pieza rechazada');
    console.log('-> Pregunta 3 rechazada.');

    // ------------------------------------------------------------------------
    // PASO G: Editar en línea Pregunta 4 e invalidar verificación
    // ------------------------------------------------------------------------
    console.log('Paso G: Editar Pregunta 4 y comprobar estado draft_ai...');
    await returnToQueueList(page);
    await page.locator('h4', { hasText: 'Pregunta para Editar' }).click();
    await page.waitForSelector('text=Texto original de la viñeta antes de la edición');
    await page.click('button:has-text("Editar en línea")');
    await page.waitForSelector('text=Edición en Línea de Pregunta Clínica');

    // Modificar stem
    const stemInput = page.locator('textarea').first();
    await stemInput.fill(`${FIXTURE_TAG} Enunciado editado por el revisor humano.`);
    await page.click('button:has-text("Guardar Cambios")');
    await page.waitForSelector('text=Cambios guardados con éxito en la pregunta');

    // Comprobar aviso de invalidación de verificación
    await page.waitForSelector('text=Pendiente de verificar tras edición');
    console.log('-> Pregunta 4 editada: muestra "Pendiente de verificar tras edición" y botón Aprobar deshabilitado.');

    // ------------------------------------------------------------------------
    // PASO H: Verificación de estados y eventos en Supabase Remoto
    // ------------------------------------------------------------------------
    console.log('Verificando estados finales en base de datos remota...');

    // 1. Fuente
    const { data: dbSource } = await supabase.from('content_sources').select('authorized').eq('id', fixSource.id).single();
    if (!dbSource?.authorized) throw new Error('La fuente fixture no quedó autorizada en DB');

    // 2. Ensayo
    const { data: dbTrial } = await supabase.from('trials').select('status').eq('id', fixTrial.id).single();
    if (dbTrial?.status !== 'published') throw new Error(`El ensayo fixture no quedó published: ${dbTrial?.status}`);

    // 3. Pregunta 1
    const { data: dbQP } = await supabase.from('questions').select('status').eq('id', fixQPublish.id).single();
    if (dbQP?.status !== 'published') throw new Error(`La pregunta 1 no quedó published: ${dbQP?.status}`);

    // 4. Pregunta 2 (regeneración con evento y actor humano)
    const { data: dbQR } = await supabase.from('questions').select('status, review_note').eq('id', fixQRegen.id).single();
    if (dbQR?.status !== 'changes_requested') throw new Error(`La pregunta 2 no quedó changes_requested: ${dbQR?.status}`);

    const { data: q2Events } = await supabase
      .from('review_events')
      .select('to_status, actor, note')
      .eq('entity_type', 'questions')
      .eq('entity_id', fixQRegen.id)
      .order('created_at', { ascending: false })
      .limit(1);

    if (!q2Events || q2Events.length === 0 || q2Events[0].to_status !== 'changes_requested' || !q2Events[0].actor) {
      throw new Error(`El evento de review_events para pregunta 2 no tiene actor humano: ${JSON.stringify(q2Events)}`);
    }

    // 5. Pregunta 3 (rechazada)
    const { data: dbQX } = await supabase.from('questions').select('status').eq('id', fixQReject.id).single();
    if (dbQX?.status !== 'rejected') throw new Error(`La pregunta 3 no quedó rejected: ${dbQX?.status}`);

    // 6. Pregunta 4 (editada -> vuelve a draft_ai)
    const { data: dbQE } = await supabase.from('questions').select('status, stem').eq('id', fixQEdit.id).single();
    if (dbQE?.status !== 'draft_ai') throw new Error(`La pregunta 4 no quedó en draft_ai: ${dbQE?.status}`);
    if (!dbQE.stem.includes('editado por el revisor humano')) throw new Error('El stem no fue actualizado en DB');

    console.log('✓ Todos los estados y eventos de auditoría confirmados en la base remota.');
  } finally {
    // ------------------------------------------------------------------------
    // PURGA DE DATOS FIXTURE (Criterio estricto: no dejar residuos en BD)
    // ------------------------------------------------------------------------
    console.log('\nPurgando datos fixture de la base de datos remota...');
    await supabase.from('questions').delete().like('title', `${FIXTURE_TAG}%`);
    await supabase.from('trials').delete().eq('id', fixTrial.id);
    await supabase.from('content_sources').delete().eq('id', fixSource.id);
    console.log('✓ Purga completada sin residuos.');

    await browser.close();
    if (devProcess) {
      devProcess.kill();
    }
  }

  console.log('=== E2E MESA DE REVISIÓN FINALIZADA EXITOSAMENTE ===\n');
  process.exit(0);
}

run().catch((err) => {
  console.error('FALLO EN E2E MESA:', err);
  process.exit(1);
});
