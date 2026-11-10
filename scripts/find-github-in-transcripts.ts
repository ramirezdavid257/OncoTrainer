import fs from 'node:fs';
import path from 'node:path';

function searchDir(dir: string) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      searchDir(fullPath);
    } else if (entry.name === 'transcript.jsonl') {
      try {
        const content = fs.readFileSync(fullPath, 'utf8');
        const matches = content.match(/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+/g);
        if (matches) {
          const unique = Array.from(new Set(matches)).filter(m => !m.includes('actions/') && !m.includes('vercel/'));
          if (unique.length > 0) {
            console.log(fullPath, unique);
          }
        }
      } catch (e) {}
    }
  }
}

searchDir('C:/Users/David Ramirez/.gemini/antigravity/brain');
