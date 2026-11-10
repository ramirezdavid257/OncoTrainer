import fs from 'node:fs';
import path from 'node:path';

function findConfigs(dir: string, depth = 0) {
  if (depth > 4) return;
  try {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const e of entries) {
      if (e.isDirectory()) {
        if (e.name === '.git') {
          const cfg = path.join(dir, e.name, 'config');
          if (fs.existsSync(cfg)) {
            const txt = fs.readFileSync(cfg, 'utf8');
            if (txt.includes('OncoTrainer') || txt.includes('oncotrainer')) {
              console.log('MATCH:', cfg);
              console.log(txt);
            }
          }
        } else if (!e.name.startsWith('.') && e.name !== 'node_modules' && e.name !== 'AppData') {
          findConfigs(path.join(dir, e.name), depth + 1);
        }
      }
    }
  } catch(e) {}
}

findConfigs('C:/Users/David Ramirez');
