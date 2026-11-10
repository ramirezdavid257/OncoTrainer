import fs from 'node:fs';
import path from 'node:path';

function searchTranscripts(dir: string) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      searchTranscripts(fullPath);
    } else if (entry.name.endsWith('.jsonl')) {
      try {
        const lines = fs.readFileSync(fullPath, 'utf8').split('\n');
        for (let i = 0; i < lines.length; i++) {
          const l = lines[i];
          if (l.includes('remote add') || l.includes('remote set-url') || (l.includes('github.com') && l.includes('origin'))) {
            console.log(fullPath, i, l.slice(0, 300));
          }
        }
      } catch (e) {}
    }
  }
}

searchTranscripts('C:/Users/David Ramirez/.gemini/antigravity/brain');
