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
const edEmail = envVars.E2E_EDITOR_EMAIL;
const edPassword = envVars.E2E_EDITOR_PASSWORD;

if (!supabaseUrl || !serviceRoleKey || !resEmail || !resPassword || !edEmail || !edPassword) {
  console.error('Error: Variables incompletas en app/.env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false }
});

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
  console.log('=== INICIANDO PRUEBA E2E ONCOTRAINER (Supabase Remoto) ===');

  // 1. Obtener IDs de usuarios
  const { data: usersData, error: uErr } = await supabase.auth.admin.listUsers();
  if (uErr) throw new Error(`Error listing users: ${uErr.message}`);

  const resUser = usersData.users.find((u) => u.email?.toLowerCase() === resEmail.toLowerCase());
  const edUser = usersData.users.find((u) => u.email?.toLowerCase() === edEmail.toLowerCase());

  if (!resUser || !edUser) throw new Error('Usuarios de prueba no encontrados en Supabase Auth');

  // 2. Restablecer perfil del residente antes de la corrida
  console.log('Restableciendo perfil del residente de prueba (onboarding_done = false)...');
  const { error: resetErr } = await supabase.from('profiles').update({
    role: 'resident',
    declared_role: 'resident',
    interest_block_ids: [],
    onboarding_done: false,
    residency_year: null,
    years_experience: null,
    institution: null,
    country: null,
    specialty: null
  }).eq('id', resUser.id);
  if (resetErr) throw new Error(`Error restableciendo perfil del residente: ${resetErr.message}`);

  // Asegurar que editor tenga role = 'editor'
  await supabase.from('profiles').update({
    role: 'editor',
    declared_role: 'specialist',
    onboarding_done: true
  }).eq('id', edUser.id);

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

  // 4. Lanzar navegador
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

  try {
    // ------------------------------------------------------------------------
    // FLUJO RESIDENTE
    // ------------------------------------------------------------------------
    console.log('\n--- Probando Flujo de Residente ---');
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
    await page.waitForSelector('text=OncoTrainer');

    // Iniciar sesión con formulario de prueba
    console.log('1. Iniciando sesión como residente...');
    await page.fill('#test-email-input', resEmail);
    await page.fill('#test-password-input', resPassword);
    await page.click('button:has-text("Acceder (Prueba E2E)")');

    // Debe ser redirigido a /onboarding porque onboarding_done = false
    await page.waitForURL('**/onboarding', { timeout: 15000 });
    console.log('-> Redirigido exitosamente a /onboarding');

    // Paso 1: Rol y Formación
    console.log('2. Completando Paso 1 (declarando especialista)...');
    await page.waitForSelector('text=1. Rol y Formación Médica');
    await page.click('button:has-text("Médico Especialista")');
    await page.locator('#specialist-exp-select').selectOption({ index: 2 });
    await page.locator('#specialty-select').selectOption({ index: 1 });
    await page.fill('#inst-input', 'Hospital Universitario');
    await page.fill('#country-input', 'Venezuela');
    await page.click('button:has-text("Continuar")');

    // Paso 2: Bloques de Interés
    console.log('3. Completando Paso 2 (seleccionando 2 bloques)...');
    await page.waitForSelector('text=2. Bloques de Interés');
    // Esperar a que se carguen los bloques publicados de la base remota
    await page.waitForSelector('button:has-text("Mama")');
    const chipButtons = page.locator('button[aria-pressed]');
    const chipCount = await chipButtons.count();
    console.log(`-> Bloques disponibles en UI: ${chipCount}`);
    if (chipCount < 2) throw new Error(`Se esperaban al menos 2 bloques, se encontraron ${chipCount}`);
    const firstPressed = await chipButtons.nth(0).getAttribute('aria-pressed');
    if (firstPressed !== 'true') {
      await chipButtons.nth(0).click();
      await page.waitForTimeout(200);
    }
    const secondPressed = await chipButtons.nth(1).getAttribute('aria-pressed');
    if (secondPressed !== 'true') {
      await chipButtons.nth(1).click();
      await page.waitForTimeout(200);
    }
    await page.click('button:has-text("Continuar")');

    // Paso 3: Recursos
    console.log('4. Completando Paso 3 (recursos)...');
    await page.waitForSelector('text=3. Recursos del Hospital');
    await page.click('button:has-text("Continuar")');

    // Paso 4: Diagnóstico y finalización
    console.log('5. Verificando Paso 4 (nota especialista y diagnóstico deshabilitado)...');
    await page.waitForSelector('text=4. Diagnóstico Inicial');
    await page.waitForSelector('text=Tu perfil de especialista será verificado por el equipo editorial. Mientras tanto participas con perfil de residente.');
    await page.waitForSelector('text=Disponible cuando haya casos publicados');

    await page.click('button:has-text("Finalizar y Comenzar")');

    // Debe llegar a /inicio
    await page.waitForURL('**/inicio', { timeout: 15000 });
    console.log('-> Llegó a /inicio tras completar onboarding');

    // Verificar en Supabase remoto que:
    // role = 'resident' (no cambió a especialista en la base)
    // declared_role = 'specialist'
    // interest_block_ids tiene 2 IDs
    // onboarding_done = true
    console.log('6. Verificando base de datos remota...');
    const { data: updatedProfile, error: profErr } = await supabase
      .from('profiles')
      .select('role, declared_role, interest_block_ids, onboarding_done')
      .eq('id', resUser.id)
      .single();

    if (profErr) throw new Error(`Error consultando perfil actualizado: ${profErr.message}`);

    console.log('Datos en BD remota para el residente:', updatedProfile);
    if (updatedProfile.role !== 'resident') {
      throw new Error(`FALLO: role debió permanecer como 'resident', pero es: ${updatedProfile.role}`);
    }
    if (updatedProfile.declared_role !== 'specialist') {
      throw new Error(`FALLO: declared_role debió ser 'specialist', pero es: ${updatedProfile.declared_role}`);
    }
    if (!Array.isArray(updatedProfile.interest_block_ids) || updatedProfile.interest_block_ids.length !== 2) {
      throw new Error(`FALLO: interest_block_ids debió tener 2 elementos, tiene: ${updatedProfile.interest_block_ids?.length}`);
    }
    if (updatedProfile.onboarding_done !== true) {
      throw new Error(`FALLO: onboarding_done debió ser true`);
    }
    console.log('-> Verificación en BD remota EXITOSA: role=resident, declared_role=specialist, interest_block_ids=2, onboarding_done=true');

    // Recorrer las 5 pestañas
    console.log('7. Navegando por las 5 pestañas...');
    await page.click('button:has-text("Aprender")');
    await page.waitForURL('**/aprender');
    await page.waitForSelector('text=Ruta clínica en preparación');

    await page.click('button:has-text("Practicar")');
    await page.waitForURL('**/practicar');
    await page.waitForSelector('text=Sin casos clínicos publicados');

    await page.click('button:has-text("Fármacos")');
    await page.waitForURL('**/farmacologia');
    await page.waitForSelector('text=Vademécum en construcción');

    await page.click('button:has-text("Perfil")');
    await page.waitForURL('**/perfil');
    await page.waitForSelector('text=Identidad Médica');

    await page.click('button:has-text("Inicio")');
    await page.waitForURL('**/inicio');
    await page.waitForSelector('text=Tu panel clínico está listo');
    console.log('-> Recorrido de 5 pestañas completado exitosamente');

    // Verificar control de rol en /admin: residente debe ser redirigido a /inicio
    console.log('8. Verificando que residente no puede acceder a /admin...');
    await page.goto(`${BASE_URL}/admin`, { waitUntil: 'networkidle' });
    await page.waitForURL('**/inicio');
    console.log('-> Redirección de seguridad a /inicio verificada');

    // Cerrar sesión
    console.log('9. Cerrando sesión del residente...');
    await page.click('button:has-text("Perfil")');
    await page.waitForSelector('button:has-text("Cerrar sesión")');
    await page.click('button:has-text("Cerrar sesión")');
    await page.waitForURL(`${BASE_URL}/`, { timeout: 10000 });
    console.log('-> Sesión cerrada exitosamente');

    // ------------------------------------------------------------------------
    // FLUJO EDITOR
    // ------------------------------------------------------------------------
    console.log('\n--- Probando Flujo de Editor ---');
    console.log('10. Iniciando sesión como editor...');
    await page.fill('#test-email-input', edEmail);
    await page.fill('#test-password-input', edPassword);
    await page.click('button:has-text("Acceder (Prueba E2E)")');

    await page.waitForURL('**/inicio', { timeout: 15000 });
    console.log('-> Editor ingresó a /inicio');

    console.log('11. Accediendo a /admin...');
    await page.goto(`${BASE_URL}/admin`, { waitUntil: 'networkidle' });
    await page.waitForSelector('text=Mesa de Revisión Editorial');
    await page.waitForSelector('text=Cola de revisión vacía');
    console.log('-> Editor accedió a /admin correctamente');

    console.log('\n=== ¡TODAS LAS ASERCIONES E2E PASARON EXITOSAMENTE! ===\n');
  } finally {
    await browser.close();
    if (devProcess) {
      devProcess.kill();
    }
  }
}

run().catch((err) => {
  console.error('\n*** ERROR EN PRUEBA E2E ***\n', err);
  process.exit(1);
});
