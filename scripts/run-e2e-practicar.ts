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
const resEmail = envVars.E2E_RESIDENT_EMAIL;
const resPassword = envVars.E2E_RESIDENT_PASSWORD;

if (!supabaseUrl || !serviceRoleKey || !resEmail || !resPassword) {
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

async function run() {
  console.log('=== INICIANDO E2E: PRACTICAR CASOS CLÍNICOS Y SEGURIDAD (F6.1) ===');

  const { data: usersData, error: uErr } = await supabase.auth.admin.listUsers();
  if (uErr) throw new Error(`Error listing users: ${uErr.message}`);

  const resUser = usersData.users.find((u) => u.email?.toLowerCase() === resEmail.toLowerCase());
  if (!resUser) throw new Error('Usuario residente no encontrado en Supabase Auth');

  // Asegurar perfil listo para navegar
  await supabase.from('profiles').update({
    role: 'resident',
    declared_role: 'resident',
    onboarding_done: true
  }).eq('id', resUser.id);

  // Obtener escenario her2-temprano
  const { data: scenario } = await supabase
    .from('scenarios')
    .select('id, slug, name')
    .eq('slug', 'her2-temprano')
    .single();

  if (!scenario) throw new Error('Escenario her2-temprano no encontrado');

  const FIXTURE_TAG = '[FIXTURE-E2E-PRACTICAR]';
  const KATHERINE_DOI = '10.1056/NEJMoa1814017';

  // Asegurar que la patología y escenario base estén en status = 'published' para que los residentes puedan verlos
  await supabase.from('pathologies').update({ status: 'published' }).eq('slug', 'her2-positivo');
  await supabase.from('scenarios').update({ status: 'published' }).eq('slug', 'her2-temprano');

  // Limpiar posibles residuos previos
  console.log('Limpiando residuos de pruebas previas...');
  await supabase.from('question_attempts').delete().eq('user_id', resUser.id);
  await supabase.from('questions').delete().like('title', `${FIXTURE_TAG}%`);
  await supabase.from('trials').delete().like('title', `${FIXTURE_TAG}%`);

  // 1. Crear ensayo publicado de evidencia
  console.log('Insertando datos fixture para Practicar...');
  const { data: fixTrial } = await supabase
    .from('trials')
    .insert({
      acronym: 'KATHERINE-PRACTICE',
      title: `${FIXTURE_TAG} Trastuzumab Emtansine Trial`,
      year: 2019,
      phase: 'III',
      n: 1486,
      population: 'HER2+ residual',
      primary_endpoint: 'iDFS',
      hr: 0.50,
      ci_low: 0.39,
      ci_high: 0.64,
      doi: KATHERINE_DOI,
      doi_verified: true,
      status: 'published'
    })
    .select('id')
    .single();

  // 2. Insertar 2 preguntas publicadas
  const { data: fixQ1 } = await supabase
    .from('questions')
    .insert({
      kind: 'clinical_case',
      scenario_id: scenario.id,
      tier: 1,
      competency: 'treatment_selection',
      difficulty: 2,
      title: `${FIXTURE_TAG} Caso Adyuvancia HER2+`,
      vignette: 'Mujer de 52 años postmenopáusica con tumor mamario de 2.2 cm, ganglios negativos y enfermedad invasiva residual.',
      stem: `${FIXTURE_TAG} ¿Cuál es el tratamiento adyuvante con mayor beneficio demostrado en SLP?`,
      rationale: `En KATHERINE (DOI: ${KATHERINE_DOI}), T-DM1 demostró reducción de recurrencia invasiva (HR 0.50).`,
      guideline_ref: 'NCCN 2026',
      status: 'draft_ai',
      review_note: `${FIXTURE_TAG}`
    })
    .select('id')
    .single();

  const optionsQ1 = [
    { question_id: fixQ1.id, letter: 'A', body: 'Trastuzumab emtansina (T-DM1) adyuvante', is_correct: true, explanation: 'Régimen preferido según KATHERINE.' },
    { question_id: fixQ1.id, letter: 'B', body: 'Trastuzumab en monoterapia', is_correct: false, explanation: 'Subóptimo ante enfermedad residual.' },
    { question_id: fixQ1.id, letter: 'C', body: 'Docetaxel en monoterapia', is_correct: false, explanation: 'No indicado sin terapia dirigida.' },
    { question_id: fixQ1.id, letter: 'D', body: 'Lapatinib oral', is_correct: false, explanation: 'Sin ventaja demostrada.' },
    { question_id: fixQ1.id, letter: 'E', body: 'Observación clínica', is_correct: false, explanation: 'Inaceptable en tumores HER2+.' }
  ];
  await supabase.from('question_options').insert(optionsQ1);
  if (fixTrial) {
    await supabase.from('question_trials').insert({ question_id: fixQ1.id, trial_id: fixTrial.id });
  }
  await supabase.from('questions').update({ status: 'published' }).eq('id', fixQ1.id);

  const { data: fixQ2 } = await supabase
    .from('questions')
    .insert({
      kind: 'clinical_case',
      scenario_id: scenario.id,
      tier: 2,
      competency: 'treatment_selection',
      difficulty: 2,
      title: `${FIXTURE_TAG} Caso Recursos Intermedios`,
      vignette: 'Paciente de 60 años tratada en hospital con recursos intermedios [Tier 2].',
      stem: `${FIXTURE_TAG} ¿Cuál es el esquema adyuvante preferido considerando disponibilidad Tier 2?`,
      rationale: 'En contexto de recursos intermedios [Tier 2], paclitaxel semanal + trastuzumab es el esquema estándar.',
      guideline_ref: 'ESMO Guidelines 2026',
      status: 'draft_ai',
      review_note: `${FIXTURE_TAG}`
    })
    .select('id')
    .single();

  const optionsQ2 = [
    { question_id: fixQ2.id, letter: 'A', body: 'Paclitaxel semanal + Trastuzumab por 1 año', is_correct: true, explanation: 'Esquema óptimo en Tier 2.' },
    { question_id: fixQ2.id, letter: 'B', body: 'Doble bloqueo con pertuzumab', is_correct: false, explanation: 'No disponible en Tier 2.' },
    { question_id: fixQ2.id, letter: 'C', body: 'T-DM1 adyuvante', is_correct: false, explanation: 'No disponible en Tier 2.' },
    { question_id: fixQ2.id, letter: 'D', body: 'Tamoxifeno exclusivo', is_correct: false, explanation: 'No omite terapia anti-HER2.' },
    { question_id: fixQ2.id, letter: 'E', body: 'Observación', is_correct: false, explanation: 'Inaceptable.' }
  ];
  await supabase.from('question_options').insert(optionsQ2);
  if (fixTrial) {
    await supabase.from('question_trials').insert({ question_id: fixQ2.id, trial_id: fixTrial.id });
  }
  await supabase.from('questions').update({ status: 'published' }).eq('id', fixQ2.id);

  // 3. Levantar dev server si no está activo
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

  // INTERCEPTACIÓN DE RED PARA VERIFICAR SEGURIDAD CLÍNICA
  let answerRpcCalled = false;
  const securityViolations: string[] = [];

  page.on('response', async (res) => {
    const url = res.url();
    if (url.includes('/rest/v1/rpc/answer_question')) {
      answerRpcCalled = true;
    }

    // Si aún no se ha llamado answer_question, verificar que NINGUNA respuesta de Supabase traiga is_correct, rationale o explanation
    if (!answerRpcCalled && (url.includes('/rest/v1/questions_public') || url.includes('/rest/v1/question_options_public'))) {
      try {
        const text = await res.text();
        if (text.includes('"is_correct"')) {
          securityViolations.push(`Fallo de seguridad: is_correct expuesto antes de responder en ${url}`);
        }
        if (text.includes('"rationale"')) {
          securityViolations.push(`Fallo de seguridad: rationale expuesto antes de responder en ${url}`);
        }
        if (text.includes('"explanation"')) {
          securityViolations.push(`Fallo de seguridad: explanation expuesto antes de responder en ${url}`);
        }
      } catch {
        // Ignorar respuestas sin texto
      }
    }
  });

  try {
    console.log('Iniciando sesión como residente de prueba...');
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
    await page.waitForSelector('text=OncoTrainer');

    await page.fill('#test-email-input', resEmail);
    await page.fill('#test-password-input', resPassword);
    await page.click('button:has-text("Acceder (Prueba E2E)")');

    await page.waitForURL('**/inicio', { timeout: 15000 });

    // Navegar a /practicar
    console.log('Navegando a /practicar...');
    await page.goto(`${BASE_URL}/practicar`, { waitUntil: 'networkidle' });
    await page.waitForSelector('text=Elige subtipo y fase, text=Configurar Sesión de Casos Clínicos');

    // ------------------------------------------------------------------------
    // REGLA A1: Comprobación de no-desborde horizontal a 390 px
    // ------------------------------------------------------------------------
    const hasOverflow = await page.evaluate(() => {
      return (
        document.documentElement.scrollWidth > window.innerWidth ||
        document.body.scrollWidth > window.innerWidth
      );
    });
    if (hasOverflow) {
      const docW = await page.evaluate(() => document.documentElement.scrollWidth);
      const winW = await page.evaluate(() => window.innerWidth);
      throw new Error(`Fallo E2E A1: Desborde horizontal detectado a 390 px en /practicar (${docW}px > ${winW}px)`);
    }
    console.log('-> Verificación A1: No hay desborde horizontal a 390 px.');

    // ------------------------------------------------------------------------
    // Captura: practicar-01-seleccion.png
    // ------------------------------------------------------------------------
    await page.screenshot({ path: path.join(screenshotsDir, 'practicar-01-seleccion.png') });
    console.log('-> Captura guardada: practicar-01-seleccion.png');

    // Seleccionar escenario her2-temprano si está disponible el select antiguo, o verificar subtipo activo
    const scenarioSelect = await page.$('#scenario-select');
    if (scenarioSelect) {
      await page.selectOption('#scenario-select', scenario.id);
    } else {
      const earlyStageBtn = await page.$('[data-testid="stage-early"]');
      if (earlyStageBtn) {
        await earlyStageBtn.click();
      }
    }

    // ------------------------------------------------------------------------
    // MODO ESTUDIO: Pregunta con feedback correcto
    // ------------------------------------------------------------------------
    console.log('Iniciando sesión en Modo Estudio...');
    await page.click('button:has-text("Comenzar práctica")');
    await page.waitForSelector(`text=${FIXTURE_TAG}`);

    // Captura: practicar-02-enunciado.png
    await page.screenshot({ path: path.join(screenshotsDir, 'practicar-02-enunciado.png') });
    console.log('-> Captura guardada: practicar-02-enunciado.png');

    // Seleccionar opción A (correcta)
    await page.click('text=Trastuzumab emtansina (T-DM1) adyuvante');

    // Captura: practicar-03-opcion-elegida.png
    await page.screenshot({ path: path.join(screenshotsDir, 'practicar-03-opcion-elegida.png') });
    console.log('-> Captura guardada: practicar-03-opcion-elegida.png');

    // Enviar respuesta
    await page.click('button:has-text("Confirmar y ver justificación")');
    await page.waitForSelector('text=Conducta Correcta');

    // Captura: practicar-04-feedback-correcto.png
    await page.screenshot({ path: path.join(screenshotsDir, 'practicar-04-feedback-correcto.png') });
    console.log('-> Captura guardada: practicar-04-feedback-correcto.png');

    // Avanzar a la siguiente pregunta en modo estudio para probar feedback incorrecto
    await page.click('button:has-text("Siguiente caso clínico")');
    await page.waitForSelector('text=¿Cuál es el esquema adyuvante preferido considerando disponibilidad Tier 2?');

    // Seleccionar opción incorrecta (B)
    await page.click('text=Doble bloqueo con pertuzumab');
    await page.click('button:has-text("Confirmar y ver justificación")');
    await page.waitForSelector('text=Conducta No Óptima');

    // Captura: practicar-05-feedback-incorrecto.png
    await page.screenshot({ path: path.join(screenshotsDir, 'practicar-05-feedback-incorrecto.png') });
    console.log('-> Captura guardada: practicar-05-feedback-incorrecto.png');

    // Terminar sesión de estudio
    await page.click('button:has-text("Finalizar sesión y ver resumen")');
    await page.waitForSelector('text=Resumen de la Sesión (Modo Estudio)');

    // ------------------------------------------------------------------------
    // MODO EXAMEN CRONOMETRADO: Resumen de examen y tiempo
    // ------------------------------------------------------------------------
    console.log('Iniciando Modo Examen Cronometrado...');
    await page.click('button:has-text("Nueva Sesión de Casos Clínicos")');
    await page.waitForSelector('text=Configurar Sesión de Casos Clínicos');

    // Seleccionar Modo Examen
    await page.click('button:has-text("Modo Examen Cronometrado")');
    await page.selectOption('#scenario-select', scenario.id);
    await page.click('button:has-text("Comenzar práctica")');

    await page.waitForSelector('text=Modo Examen');

    // Responder la primera pregunta
    await page.click('text=Trastuzumab emtansina (T-DM1) adyuvante');
    await page.click('button:has-text("Confirmar y siguiente")');

    // Pregunta 2: responder
    await page.waitForSelector('text=¿Cuál es el esquema adyuvante preferido');
    await page.click('text=Paclitaxel semanal + Trastuzumab por 1 año');
    await page.click('button:has-text("Confirmar y siguiente")');

    // Resumen de Examen
    await page.waitForSelector('text=Resumen de la Sesión (Modo Examen)');

    // Captura: practicar-06-resumen-examen.png
    await page.screenshot({ path: path.join(screenshotsDir, 'practicar-06-resumen-examen.png') });
    console.log('-> Captura guardada: practicar-06-resumen-examen.png');

    // ------------------------------------------------------------------------
    // VALIDACIÓN DE SEGURIDAD CLÍNICA
    // ------------------------------------------------------------------------
    if (securityViolations.length > 0) {
      throw new Error(`Violaciones de seguridad detectadas:\n${securityViolations.join('\n')}`);
    }
    console.log('✓ SEGURIDAD CLÍNICA VERIFICADA: Cero respuestas o explicaciones expuestas antes de responder.');

  } finally {
    // ------------------------------------------------------------------------
    // PURGA DE DATOS FIXTURE
    // ------------------------------------------------------------------------
    console.log('\nPurgando preguntas e intentos fixture de la base de datos remota...');
    await supabase.from('question_attempts').delete().eq('user_id', resUser.id);
    await supabase.from('questions').delete().like('title', `${FIXTURE_TAG}%`);
    if (fixTrial) {
      await supabase.from('trials').delete().eq('id', fixTrial.id);
    }
    console.log('✓ Purga de Practicar completada sin residuos.');

    await browser.close();
    if (devProcess) {
      devProcess.kill();
    }
  }

  console.log('=== E2E PRACTICAR FINALIZADA EXITOSAMENTE ===\n');
  process.exit(0);
}

run().catch((err) => {
  console.error('FALLO EN E2E PRACTICAR:', err);
  process.exit(1);
});
