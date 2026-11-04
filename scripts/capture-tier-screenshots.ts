import { chromium } from 'playwright';
import path from 'node:path';
import fs from 'node:fs';
import http from 'node:http';
import { createClient } from '@supabase/supabase-js';

const env = Object.fromEntries(
  fs.readFileSync('pipeline/.env.local', 'utf-8')
    .split('\n')
    .filter((l) => l.includes('='))
    .map((l) => [l.split('=')[0].trim(), l.slice(l.indexOf('=') + 1).trim()])
);

const supabaseAdmin = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
const anonClient = createClient(env.SUPABASE_URL, 'sb_publishable_FGL7iqQFo4tnIDiTLrKlaw_ioydAMNZ');

function createStaticServer(distDir: string, port: number): Promise<http.Server> {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let reqPath = req.url?.split('?')[0] || '/';
      let filePath = path.join(distDir, reqPath === '/' ? 'index.html' : reqPath);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(distDir, 'index.html');
      }

      const ext = path.extname(filePath);
      const mimeTypes: Record<string, string> = {
        '.html': 'text/html',
        '.js': 'application/javascript',
        '.css': 'text/css',
        '.json': 'application/json',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.woff2': 'font/woff2',
        '.woff': 'font/woff',
        '.svg': 'image/svg+xml'
      };

      try {
        const content = fs.readFileSync(filePath);
        res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
        res.end(content);
      } catch {
        res.writeHead(404);
        res.end();
      }
    });

    server.listen(port, () => {
      resolve(server);
    });
  });
}

async function main() {
  const distDir = path.resolve(__dirname, '../app/dist');
  const port = 4210;
  const server = await createStaticServer(distDir, port);
  console.log(`Servidor local montado en http://localhost:${port}`);

  const outDir = path.resolve(__dirname, '../docs/handoff/screenshots');
  const artifactDir = 'C:/Users/David Ramirez/.gemini/antigravity/brain/2c367ecf-6fb0-4c52-aba2-1e6ef595ed64';
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  console.log('1. Generando sesión autenticada para Dr. David Ramirez...');
  const { data: linkData, error: linkErr } = await supabaseAdmin.auth.admin.generateLink({
    type: 'magiclink',
    email: 'ramirezdavid257@gmail.com'
  });
  if (linkErr) throw linkErr;

  const { data: sessionData, error: otpErr } = await anonClient.auth.verifyOtp({
    token_hash: linkData.properties.hashed_token,
    type: 'magiclink'
  });
  if (otpErr || !sessionData.session) throw otpErr || new Error('No session');

  const accessToken = sessionData.session.access_token;
  const refreshToken = sessionData.session.refresh_token;

  console.log('2. Iniciando navegador Chromium a 390x844...');
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });

  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1'
  });

  const page = await context.newPage();

  // 3. Cargar la app y establecer la sesión en localStorage / supabase client
  console.log('3. Cargando app y estableciendo sesión...');
  await page.goto(`http://localhost:${port}/`, { waitUntil: 'networkidle' });

  await page.evaluate(async ({ accessToken, refreshToken }) => {
    const sb = (window as any).supabase;
    await sb.auth.setSession({
      access_token: accessToken,
      refresh_token: refreshToken
    });
  }, { accessToken, refreshToken });

  await page.waitForTimeout(1000);

  // 4. Navegar a /practicar
  console.log('4. Navegando a /practicar...');
  await page.goto(`http://localhost:${port}/practicar`, { waitUntil: 'networkidle' });
  await page.waitForSelector('button:has-text("Comenzar práctica")', { timeout: 15000 });
  await page.waitForTimeout(1000);

  // Captura 1: El selector de práctica con la nota de Tiers nuevos
  const file09 = path.join(outDir, '09-practice-selector-new-tiers-390px.png');
  await page.screenshot({ path: file09, fullPage: true });
  fs.copyFileSync(file09, path.join(artifactDir, '09-practice-selector-new-tiers-390px.png'));
  console.log('-> 09-practice-selector-new-tiers-390px.png guardado');

  // 5. Iniciar práctica para capturar un caso clínico con la nueva insignia
  console.log('5. Iniciando práctica clínica...');
  const startBtn = page.locator('button:has-text("Comenzar práctica")');
  await startBtn.click();

  console.log('6. Esperando a que monte el caso clínico...');
  await page.waitForSelector('text=Caso Clínico:', { timeout: 15000 });
  await page.waitForTimeout(1500);

  // Captura 2: Caso clínico con la insignia de contexto de recursos
  const file10 = path.join(outDir, '10-case-view-new-tier-badge-390px.png');
  await page.screenshot({ path: file10, fullPage: true });
  fs.copyFileSync(file10, path.join(artifactDir, '10-case-view-new-tier-badge-390px.png'));
  console.log('-> 10-case-view-new-tier-badge-390px.png guardado');

  await browser.close();
  server.close();
  console.log('Capturas completadas con éxito.');
}

main().catch(console.error);
