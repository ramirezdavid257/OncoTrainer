import { chromium } from 'playwright';
import { createClient } from '@supabase/supabase-js';
import path from 'node:path';
import fs from 'node:fs';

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
const PROD_URL = 'https://oncotrainer.vercel.app';

const supabaseAdmin = createClient(REMOTE_URL, REMOTE_SERVICE, {
  auth: { autoRefreshToken: false, persistSession: false }
});

async function main() {
  const residentId = 'ff30ac3d-2347-41b4-ada5-0a47fde42b20';
  const outDir = path.resolve(__dirname, '../docs/handoff/screenshots');

  console.log('1. Iniciando navegador Chromium a 390x844...');
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });

  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1'
  });

  const page = await context.newPage();

  // Paso 1: Pantalla de Bienvenida (Login con Google)
  console.log('2. Capturando 01-login-390px.png...');
  await page.goto(PROD_URL, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(outDir, '01-login-390px.png'), fullPage: true });
  console.log('-> 01-login-390px.png guardado');

  // Paso 2: Autenticar en la app mediante window.supabase
  console.log('3. Autenticando sesión de Dr. Residente en la app...');
  await page.evaluate(async () => {
    const sb = (window as any).supabase;
    await sb.auth.signInWithPassword({
      email: 'ramirezdavid257+residente@gmail.com',
      password: 'QQww11223311'
    });
  });
  await page.waitForTimeout(1500);

  // Paso 3: Onboarding
  console.log('4. Configurando temporalmente onboarding_done = false para capturar Onboarding...');
  await supabaseAdmin.from('profiles').update({ onboarding_done: false }).eq('id', residentId);

  await page.goto(`${PROD_URL}/onboarding`, { waitUntil: 'networkidle' });
  await page.waitForSelector('text=Paso 1 de 3', { timeout: 10000 });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(outDir, '02-onboarding-390px.png'), fullPage: true });
  console.log('-> 02-onboarding-390px.png guardado');

  // Restaurar onboarding_done = true
  await supabaseAdmin.from('profiles').update({ onboarding_done: true }).eq('id', residentId);

  // Paso 4: Navegar a Practicar y arrancar sesión
  console.log('5. Navegando a /practicar...');
  await page.goto(`${PROD_URL}/practicar`, { waitUntil: 'networkidle' });
  await page.waitForSelector('button:has-text("Comenzar práctica")', { timeout: 15000 });
  await page.waitForTimeout(1000);

  console.log('6. Iniciando práctica clínica...');
  const startBtn = page.locator('button:has-text("Comenzar práctica")');
  await startBtn.click();

  // Esperar a que cargue la pregunta del caso clínico
  console.log('7. Esperando a que monte el caso clínico...');
  await page.waitForSelector('text=Caso Clínico:', { timeout: 15000 });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: path.join(outDir, '03-practicar-caso-390px.png'), fullPage: true });
  console.log('-> 03-practicar-caso-390px.png guardado');

  // Paso 5: Responder caso clínico
  console.log('8. Seleccionando la opción A...');
  const optionA = page.locator('button[class*="opt"]').first();
  await optionA.click();
  await page.waitForTimeout(800);

  console.log('9. Confirmando respuesta...');
  const confirmBtn = page.locator('button:has-text("Confirmar")');
  await confirmBtn.click();

  // Esperar feedback
  console.log('10. Esperando FeedbackPanel...');
  await page.waitForSelector('button:has-text("Siguiente caso")', { timeout: 15000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(outDir, '04-feedback-390px.png'), fullPage: true });
  console.log('-> 04-feedback-390px.png guardado');

  // Copiar capturas al directorio de artefactos para el reporte
  const artifactDir = 'C:\\Users\\David Ramirez\\.gemini\\antigravity\\brain\\2c367ecf-6fb0-4c52-aba2-1e6ef595ed64';
  fs.copyFileSync(path.join(outDir, '01-login-390px.png'), path.join(artifactDir, '01-login-390px.png'));
  fs.copyFileSync(path.join(outDir, '02-onboarding-390px.png'), path.join(artifactDir, '02-onboarding-390px.png'));
  fs.copyFileSync(path.join(outDir, '03-practicar-caso-390px.png'), path.join(artifactDir, '03-practicar-caso-390px.png'));
  fs.copyFileSync(path.join(outDir, '04-feedback-390px.png'), path.join(artifactDir, '04-feedback-390px.png'));

  await browser.close();
  console.log('--- Flujo E2E completado al 100% y capturas sincronizadas ---');
}

main().catch(console.error);
