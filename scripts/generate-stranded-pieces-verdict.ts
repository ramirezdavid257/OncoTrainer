import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const root = path.resolve(__dirname, '..');
  const verdictMdPath = path.resolve(root, 'docs/review/entornos/2026-11-09-veredicto-piezas-varadas.md');
  if (!fs.existsSync(verdictMdPath)) {
    throw new Error(`No se encontró ${verdictMdPath}`);
  }
  const verdictMd = fs.readFileSync(verdictMdPath, 'utf8');

  // Verificar que el veredicto mande restaurar y contenga las reglas
  if (!verdictMd.includes('fca0b05c') || !verdictMd.includes('eb483bc1')) {
    throw new Error('El archivo md no referencia fca0b05c y eb483bc1');
  }

  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);

  const targets = [
    {
      id: 'fca0b05c-1e01-4eb5-8eb5-87b19df172bb',
      shortId: 'fca0b05c',
      note: 'Restaurada y publicada en recursos óptimos tras veredicto de piezas varadas (2026-11-09)'
    },
    {
      id: 'eb483bc1-2968-4ce4-9c3d-de1b10481ec4',
      shortId: 'eb483bc1',
      note: 'Restaurada y publicada en recursos óptimos tras veredicto de piezas varadas (2026-11-09)'
    }
  ];

  console.log('=== COMPROBACIÓN AUTOMÁTICA DE DIFERENCIAS CAMPO POR CAMPO ===\n');

  const verdictItems = [];

  for (const t of targets) {
    const { data: q, error: qErr } = await supabase
      .from('questions')
      .select('*')
      .eq('id', t.id)
      .single();

    if (qErr || !q) {
      throw new Error(`Error cargando pregunta ${t.id}: ${qErr?.message}`);
    }

    const origTitle = q.title || '';
    const origVignette = q.vignette || '';

    // Sustituciones de la regla 1 ordenadas por el coordinador:
    // - título: "en acceso completo" → "en recursos óptimos";
    // - viñeta: "Contexto: Acceso completo." → "Contexto: Recursos óptimos."
    const newTitle = origTitle.replace(/en acceso completo/gi, 'en recursos óptimos');
    const newVignette = origVignette.replace(/Contexto:\s*Acceso completo\./gi, 'Contexto: Recursos óptimos.');

    console.log(`--- [Pieza ${t.shortId}] (v${q.version} -> v${q.version + 1}) ---`);
    console.log(`Campo: title`);
    console.log(`  [-] Antes:  "${origTitle}"`);
    console.log(`  [+] Después: "${newTitle}"`);
    console.log(`Campo: vignette`);
    console.log(`  [-] Antes:  "${origVignette}"`);
    console.log(`  [+] Después: "${newVignette}"`);
    console.log(`Campo: stem (sin cambios): "${q.stem}"`);
    console.log(`Campo: rationale (sin cambios): "${q.rationale.slice(0, 80)}..."`);
    console.log(`Campo: tier: ${q.tier} (Recursos óptimos)\n`);

    if (origTitle === newTitle) {
      throw new Error(`La sustitución de título no produjo cambios en ${t.id}`);
    }
    if (origVignette === newVignette) {
      throw new Error(`La sustitución de viñeta no produjo cambios en ${t.id}`);
    }

    verdictItems.push({
      id: q.id,
      entity_type: 'questions',
      action: 'restore_superseded',
      review_note: t.note,
      target_tier: 1,
      changes: {
        title: newTitle,
        vignette: newVignette
      }
    });
  }

  const payload = {
    scenario: 'her2-temprano',
    reviewer: 'coordinador-ia@oncotrainer.local',
    date: '2026-11-09',
    note: 'Veredicto determinista de aplicación para piezas varadas fca0b05c y eb483bc1',
    items: verdictItems
  };

  const outJsonPath = path.resolve(root, 'docs/review/entornos/2026-11-09-veredicto-piezas-varadas.json');
  fs.writeFileSync(outJsonPath, JSON.stringify(payload, null, 2), 'utf8');
  console.log(`✅ Archivo de veredicto generado exitosamente: ${outJsonPath}`);
}

main().catch((err) => {
  console.error('Error:', err);
  process.exit(1);
});
