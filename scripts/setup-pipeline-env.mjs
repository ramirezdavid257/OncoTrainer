import fs from 'node:fs';
import path from 'node:path';

let apiKey = '';
const oncoEnvPath = 'C:/Users/David Ramirez/.gemini/antigravity/scratch/onco-app/.env.local';
const oncoEnvFallback = 'C:/Users/David Ramirez/.gemini/antigravity/scratch/onco-app/.env';

for (const p of [oncoEnvPath, oncoEnvFallback]) {
  if (fs.existsSync(p)) {
    const lines = fs.readFileSync(p, 'utf8').split('\n');
    for (const l of lines) {
      const match = l.match(/^\s*GOOGLE_API_KEY\s*=\s*(.*)$/);
      if (match) {
        apiKey = match[1].trim().replace(/^['"]|['"]$/g, '');
        if (apiKey) break;
      }
    }
  }
  if (apiKey) break;
}

if (!apiKey) {
  console.error('ERROR: Could not find GOOGLE_API_KEY in onco-app');
  process.exit(1);
}

const pipelineDir = path.resolve('pipeline');
if (!fs.existsSync(pipelineDir)) {
  fs.mkdirSync(pipelineDir, { recursive: true });
}

const envLocalContent = [
  'LLM_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai/',
  `LLM_API_KEY=${apiKey}`,
  'LLM_MODEL=gemini-3.5-flash',
  'LLM_MAX_TOKENS=16384'
].join('\n') + '\n';

fs.writeFileSync(path.join(pipelineDir, '.env.local'), envLocalContent, 'utf8');

const envExampleContent = [
  'LLM_BASE_URL=',
  'LLM_API_KEY=',
  'LLM_MODEL='
].join('\n') + '\n';

fs.writeFileSync(path.join(pipelineDir, '.env.example'), envExampleContent, 'utf8');

console.log('pipeline/.env.local and pipeline/.env.example created successfully.');
