import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient';
import fs from 'fs';

const supabase = createPipelineSupabaseClient();
const legacyTierRegex = /\b(tiers?|nivel\s*[123]|pago\s*parcial|acceso\s*completo)\b/gi;

async function checkNoLegacy() {
  const files = [
    'docs/review/rh-her2neg-temprano/2026-11-08-veredicto-entornos.json',
    'docs/review/tn-temprano/2026-11-08-veredicto-entornos.json',
    'docs/review/her2-temprano/2026-11-08-veredicto-entornos.json',
    'docs/review/her2-metastasico/2026-11-08-veredicto-entornos.json',
    'docs/review/rh-her2neg-metastasico/2026-11-08-veredicto-entornos.json',
    'docs/review/tn-metastasico/2026-11-08-veredicto-entornos.json',
    'docs/review/entornos/2026-11-08-veredicto-nodos-fc-rc.json'
  ];

  let badCount = 0;
  for (const f of files) {
    if (!fs.existsSync(f)) continue;
    const v = JSON.parse(fs.readFileSync(f, 'utf8'));
    for (const item of v.items || []) {
      const c = item.changes || {};
      const texts: string[] = [
        c.title, c.vignette, c.stem, c.rationale, c.tier_note, c.front, c.back, c.detail, c.narrative, c.paradigm_shift
      ];
      for (const opt of c.options || []) {
        texts.push(opt.body);
        texts.push(opt.explanation);
      }
      for (const t of texts) {
        if (!t) continue;
        const m = t.match(legacyTierRegex);
        if (m) {
          badCount++;
          console.error(`[${item.id.slice(0, 8)}] Match in verdict changes:`, m, `Text preview: "${t.slice(0, 80)}..."`);
        }
      }
    }
  }
  console.log(`Verificación de veredictos: ${badCount} menciones obsoletas encontradas.`);
}

checkNoLegacy();
