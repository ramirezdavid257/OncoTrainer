import { chromium } from 'playwright';
import { preview } from 'vite';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Cargar configuración de Supabase para obtener respuestas correctas
function parseEnvFile(filePath) {
  const vars = {};
  if (!fs.existsSync(filePath)) return vars;
  const content = fs.readFileSync(filePath, 'utf8');
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx !== -1) {
      const keyName = trimmed.slice(0, eqIdx).trim();
      const val = trimmed.slice(eqIdx + 1).trim().replace(/^['"]|['"]$/g, '');
      vars[keyName] = val;
    }
  }
  return vars;
}

const pipelineEnv = parseEnvFile(path.resolve(__dirname, '../pipeline/.env.local'));
const appEnv = parseEnvFile(path.resolve(__dirname, '../app/.env.local'));
const supabaseUrl = pipelineEnv.VITE_SUPABASE_URL || appEnv.VITE_SUPABASE_URL || 'http://127.0.0.1:54321';
const serviceRoleKey = pipelineEnv.SUPABASE_SERVICE_ROLE_KEY || pipelineEnv.VITE_SUPABASE_SERVICE_ROLE_KEY;
const supabase = createClient(supabaseUrl, serviceRoleKey);

const repoOutDir = path.resolve(__dirname, '../docs/handoff/screenshots');
const artifactOutDir = 'C:\\Users\\David Ramirez\\.gemini\\antigravity\\brain\\99f988d8-06ed-4a67-99d0-244cbba5457a\\screenshots';

for (const dir of [repoOutDir, artifactOutDir]) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

async function saveScreenshot(page, filename) {
  const repoPath = path.join(repoOutDir, filename);
  const artifactPath = path.join(artifactOutDir, filename);
  await page.screenshot({ path: repoPath, fullPage: true });
  fs.copyFileSync(repoPath, artifactPath);
  console.log(`[Screenshot] Guardado: ${filename}`);
}

async function setTheme(page, theme) {
  await page.evaluate((t) => {
    if (t === 'oscuro') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }, theme);
  await page.waitForTimeout(400);
}

async function main() {
  console.log('1. Levantando servidor Vite Preview en puerto 4173...');
  const server = await preview({
    root: path.resolve(__dirname, '../app'),
    preview: { port: 4173 }
  });

  const serverUrl = 'http://localhost:4173';
  console.log(`Vite Preview corriendo en ${serverUrl}`);

  console.log('2. Iniciando navegador Chromium...');
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });

  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1'
  });

  const page = await context.newPage();

  try {
    console.log('3. Navegando y autenticando con coordinador-ia@oncotrainer.local...');
    await page.goto(serverUrl, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);

    await page.evaluate(async () => {
      const sb = window.supabase;
      if (sb) {
        await sb.auth.signInWithPassword({
          email: 'coordinador-ia@oncotrainer.local',
          password: 'CoordinadorIA_pwd_2026_local'
        });
      }
    });
    await page.waitForTimeout(1500);

    // ==========================================
    // CAPTURAS DE PERFIL (390px y 1180px)
    // ==========================================
    console.log('4. Verificando /perfil...');
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${serverUrl}/perfil`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1200);

    await setTheme(page, 'oscuro');
    await saveScreenshot(page, 'f14-perfil-390-oscuro.png');

    await page.setViewportSize({ width: 1180, height: 820 });
    await page.waitForTimeout(500);
    await saveScreenshot(page, 'f14-perfil-1180-oscuro.png');

    // ==========================================
    // CAPTURAS DE SELECTOR EN TABLETA Y ESCRITORIO
    // ==========================================
    console.log('5. Navegando a /practicar para selector...');
    await page.goto(`${serverUrl}/practicar`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1500);

    // Tableta vertical 820px
    await page.setViewportSize({ width: 820, height: 1180 });
    await setTheme(page, 'claro');
    await saveScreenshot(page, 'f14-app-820-claro.png');
    await setTheme(page, 'oscuro');
    await saveScreenshot(page, 'f14-app-820-oscuro.png');

    // Escritorio 1440px
    await page.setViewportSize({ width: 1440, height: 900 });
    await setTheme(page, 'claro');
    await saveScreenshot(page, 'f14-app-1440-claro.png');
    await setTheme(page, 'oscuro');
    await saveScreenshot(page, 'f14-app-1440-oscuro.png');

    // ==========================================
    // INICIAR ENTRENAMIENTO DE CASOS CLÍNICOS
    // ==========================================
    console.log('6. Consultando preguntas publicadas en Supabase...');
    const { data: dbQuestions } = await supabase
      .from('questions')
      .select('id, stem, question_options(letter, is_correct)')
      .eq('status', 'published');

    console.log(`Preguntas publicadas en memoria: ${dbQuestions?.length || 0}`);

    console.log('Esperando botón "Comenzar práctica"...');
    const startTrainingBtn = page.locator('button:has-text("Comenzar práctica")').first();
    await startTrainingBtn.waitFor({ state: 'visible', timeout: 15000 });
    await page.waitForTimeout(500);
    await startTrainingBtn.click();
    console.log('Comenzar práctica pulsado. Esperando que cargue el caso...');
    await page.waitForTimeout(2500);

    let hasCapturedCorrect = false;
    let hasCapturedIncorrect = true; // Ya capturado en la corrida anterior
    let attempts = 0;

    while (!hasCapturedCorrect && attempts < 10) {
      attempts++;
      console.log(`Intento ${attempts}: evaluando pregunta en pantalla...`);

      const stemElem = page.locator('h3').first();
      await stemElem.waitFor({ state: 'visible', timeout: 5000 });
      const stemText = (await stemElem.textContent()) || '';

      const matchedQ = dbQuestions?.find((q) =>
        stemText.toLowerCase().includes(q.stem.slice(0, 25).toLowerCase()) ||
        q.stem.toLowerCase().includes(stemText.slice(0, 25).toLowerCase())
      );

      const correctOpt = matchedQ?.question_options?.find((o) => o.is_correct);
      const correctLetter = correctOpt?.letter || 'A';
      console.log(`Pregunta detectada. Letra correcta: ${correctLetter}`);

      // Buscar el botón correspondiente a la letra correcta
      const optBtn = page.locator(`button[aria-pressed]:has-text("${correctLetter}")`).first();
      if (await optBtn.isVisible()) {
        await optBtn.click();
      } else {
        const optionButtons = page.locator('button[aria-pressed]');
        await optionButtons.first().click();
      }
      await page.waitForTimeout(400);

      const confirmBtn = page.locator('button:has-text("Confirmar y ver justificación")').first();
      await confirmBtn.waitFor({ state: 'visible', timeout: 5000 });
      await confirmBtn.click();
      await page.waitForTimeout(2000);

      const feedbackSection = page.locator('text=Conducta');
      const feedbackText = await feedbackSection.first().textContent().catch(() => '');
      const isCorrect = feedbackText.includes('Conducta Correcta');

      console.log(`Resultado de la respuesta: ${isCorrect ? 'CORRECTA' : 'INCORRECTA'}`);

      if (isCorrect && !hasCapturedCorrect) {
        console.log('Capturando caso clínico CORRECTO a 390px y 1180px...');
        // 390px Móvil
        await page.setViewportSize({ width: 390, height: 844 });
        await setTheme(page, 'claro');
        await page.waitForTimeout(400);
        await saveScreenshot(page, 'f14-caso-correcto-390-claro.png');
        await setTheme(page, 'oscuro');
        await page.waitForTimeout(400);
        await saveScreenshot(page, 'f14-caso-correcto-390-oscuro.png');

        // 1180px Tableta horizontal (Vista en 2 columnas)
        await page.setViewportSize({ width: 1180, height: 820 });
        await setTheme(page, 'claro');
        await page.waitForTimeout(400);
        await saveScreenshot(page, 'f14-caso-correcto-1180-claro.png');
        await setTheme(page, 'oscuro');
        await page.waitForTimeout(400);
        await saveScreenshot(page, 'f14-caso-correcto-1180-oscuro.png');

        hasCapturedCorrect = true;
      }

      if (!hasCapturedCorrect) {
        const nextBtn = page.locator('button:has-text("Siguiente caso clínico")').first();
        if (await nextBtn.isVisible()) {
          console.log('Pasando al siguiente caso...');
          await nextBtn.click();
          await page.waitForTimeout(2000);
        } else {
          break;
        }
      }
    }

    console.log(`¡Capturas de casos completadas! Correcto: ${hasCapturedCorrect}, Incorrecto: ${hasCapturedIncorrect}`);
  } catch (err) {
    console.error('Error durante la captura:', err);
  } finally {
    await browser.close();
    server.httpServer.close();
    console.log('Servidor y navegador cerrados.');
  }
}

main().catch(console.error);
