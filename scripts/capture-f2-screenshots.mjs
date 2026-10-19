import fs from 'fs';
import path from 'path';
import { chromium } from 'playwright';
import { createClient } from '@supabase/supabase-js';

const outDir = path.resolve('docs/handoff/screenshots');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// Parse environment variables safely from app/.env.local
const envPath = path.resolve('app/.env.local');
if (!fs.existsSync(envPath)) {
  console.error('Error: app/.env.local not found');
  process.exit(1);
}

const envContent = fs.readFileSync(envPath, 'utf8');
const envVars = {};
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
  console.error('Error: Credenciales incompletas en app/.env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false }
});

const BASE_URL = 'http://localhost:3333';

async function run() {
  console.log('=== CAPTURANDO PANTALLAS F2 CON AUTENTICACIÓN REAL (390px) ===');

  // 1. Obtener usuario residente y resetear su perfil para capturar el onboarding
  const { data: usersData, error: uErr } = await supabase.auth.admin.listUsers();
  if (uErr) throw new Error(`Error listing users: ${uErr.message}`);

  const resUser = usersData.users.find((u) => u.email?.toLowerCase() === resEmail.toLowerCase());
  const edUser = usersData.users.find((u) => u.email?.toLowerCase() === edEmail.toLowerCase());

  if (!resUser || !edUser) throw new Error('Usuarios de prueba no encontrados en Supabase Auth');

  console.log('Restableciendo perfil del residente (onboarding_done = false)...');
  await supabase.from('profiles').update({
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

  // Asegurar que editor tenga rol editor
  await supabase.from('profiles').update({
    role: 'editor',
    declared_role: 'specialist',
    onboarding_done: true
  }).eq('id', edUser.id);

  // Lanzar navegador
  let browser;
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

  const page = await context.newPage();

  // 1. Bienvenida
  console.log('1. Capturando f2-01-bienvenida.png...');
  await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
  await page.waitForSelector('text=OncoTrainer');
  await page.screenshot({ path: path.join(outDir, 'f2-01-bienvenida.png'), fullPage: true });

  // Iniciar sesión como residente
  console.log('Iniciando sesión como residente...');
  await page.fill('#test-email-input', resEmail);
  await page.fill('#test-password-input', resPassword);
  await page.click('button:has-text("Acceder (Prueba E2E)")');
  await page.waitForURL('**/onboarding', { timeout: 15000 });

  // 2. Onboarding Paso 1
  console.log('2. Capturando f2-02-onboarding-paso1.png...');
  await page.waitForSelector('text=1. Rol y Formación Médica');
  await page.click('button:has-text("Médico Especialista")');
  await page.locator('#specialist-exp-select').selectOption({ index: 2 });
  await page.locator('#specialty-select').selectOption({ index: 1 });
  await page.fill('#inst-input', 'Hospital Universitario de Caracas');
  await page.fill('#country-input', 'Venezuela');
  await page.screenshot({ path: path.join(outDir, 'f2-02-onboarding-paso1.png'), fullPage: true });

  // Avanzar a Paso 2
  await page.click('button:has-text("Continuar")');

  // 3. Onboarding Paso 2
  console.log('3. Capturando f2-03-onboarding-paso2.png...');
  await page.waitForSelector('text=2. Bloques de Interés');
  await page.waitForSelector('button:has-text("Mama")');
  const chipButtons = page.locator('button[aria-pressed]');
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
  await page.screenshot({ path: path.join(outDir, 'f2-03-onboarding-paso2.png'), fullPage: true });

  // Avanzar a Paso 3
  await page.click('button:has-text("Continuar")');

  // 4. Onboarding Paso 3
  console.log('4. Capturando f2-04-onboarding-paso3.png...');
  await page.waitForSelector('text=3. Recursos del Hospital');
  await page.screenshot({ path: path.join(outDir, 'f2-04-onboarding-paso3.png'), fullPage: true });

  // Avanzar a Paso 4
  await page.click('button:has-text("Continuar")');

  // 5. Onboarding Paso 4
  console.log('5. Capturando f2-05-onboarding-paso4.png...');
  await page.waitForSelector('text=4. Diagnóstico Inicial');
  await page.waitForSelector('text=Tu perfil de especialista será verificado por el equipo editorial. Mientras tanto participas con perfil de residente.');
  await page.waitForSelector('text=Disponible cuando haya casos publicados');
  await page.screenshot({ path: path.join(outDir, 'f2-05-onboarding-paso4.png'), fullPage: true });

  // Finalizar onboarding y llegar a /inicio
  await page.click('button:has-text("Finalizar y Comenzar")');
  await page.waitForURL('**/inicio', { timeout: 15000 });

  // 6. Tab Inicio
  console.log('6. Capturando f2-06-tab-inicio.png...');
  await page.waitForSelector('text=Tu panel clínico está listo');
  await page.screenshot({ path: path.join(outDir, 'f2-06-tab-inicio.png'), fullPage: true });

  // 7. Tab Aprender
  console.log('7. Capturando f2-07-tab-aprender.png...');
  await page.click('button:has-text("Aprender")');
  await page.waitForURL('**/aprender');
  await page.waitForSelector('text=Ruta clínica en preparación');
  await page.screenshot({ path: path.join(outDir, 'f2-07-tab-aprender.png'), fullPage: true });

  // 8. Tab Practicar
  console.log('8. Capturando f2-08-tab-practicar.png...');
  await page.click('button:has-text("Practicar")');
  await page.waitForURL('**/practicar');
  await page.waitForSelector('text=Sin casos clínicos publicados');
  await page.screenshot({ path: path.join(outDir, 'f2-08-tab-practicar.png'), fullPage: true });

  // 9. Tab Farmacología
  console.log('9. Capturando f2-09-tab-farmacologia.png...');
  await page.click('button:has-text("Fármacos")');
  await page.waitForURL('**/farmacologia');
  await page.waitForSelector('text=Vademécum en construcción');
  await page.screenshot({ path: path.join(outDir, 'f2-09-tab-farmacologia.png'), fullPage: true });

  // 10. Tab Perfil
  console.log('10. Capturando f2-10-tab-perfil.png...');
  await page.click('button:has-text("Perfil")');
  await page.waitForURL('**/perfil');
  await page.waitForSelector('text=Identidad Médica');
  await page.screenshot({ path: path.join(outDir, 'f2-10-tab-perfil.png'), fullPage: true });

  // Cerrar sesión
  console.log('Cerrando sesión del residente...');
  await page.click('button:has-text("Cerrar sesión")');
  await page.waitForURL(`${BASE_URL}/`, { timeout: 10000 });

  // 11. Mesa de Revisión (/admin) como Editor
  console.log('11. Capturando f2-11-admin-review.png...');
  await page.fill('#test-email-input', edEmail);
  await page.fill('#test-password-input', edPassword);
  await page.click('button:has-text("Acceder (Prueba E2E)")');
  await page.waitForURL('**/inicio', { timeout: 15000 });
  await page.goto(`${BASE_URL}/admin`, { waitUntil: 'networkidle' });
  await page.waitForSelector('text=Mesa de Revisión Editorial');
  await page.waitForSelector('text=Cola de revisión vacía');
  await page.screenshot({ path: path.join(outDir, 'f2-11-admin-review.png'), fullPage: true });

  await browser.close();
  console.log('\n=== ¡TODAS LAS 11 CAPTURAS REGENERADAS CON ÉXITO A 390px! ===');
}

run().catch((err) => {
  console.error('Error capturando pantallas:', err);
  process.exit(1);
});
