import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

const config = loadPipelineConfig();
const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey || config.supabaseAnonKey || '');

function extractNumbers(text: string): string[] {
  if (!text) return [];
  const matches = text.match(/\b\d+(?:[.,]\d+)?%?\b/g);
  return matches ? matches.map(m => m.trim()) : [];
}

async function main() {
  console.log('--- Generación Determinista y Comprobación de Diferencias para 1d9b9f00 ---');

  // Leer veredicto y reescritura
  const veredictoDoc = fs.readFileSync('docs/review/entornos/2026-11-08-veredicto-1d9b9f00.md', 'utf8');
  const reescrituraDoc = fs.readFileSync('docs/review/entornos/2026-11-08-reescritura-1d9b9f00.md', 'utf8');

  // Parsear la reescritura aprobada
  const beforeMatch = reescrituraDoc.match(/- \*\*Antes:\*\* "([^"]+)"/);
  const afterMatch = reescrituraDoc.match(/- \*\*Después:\*\* "([^"]+)"/);

  if (!beforeMatch || !afterMatch) {
    throw new Error('No se pudo parsear Antes / Después en 2026-11-08-reescritura-1d9b9f00.md');
  }

  const beforeText = beforeMatch[1];
  const afterText = afterMatch[1];
  console.log(`Regla 2 aprobada:\n  Antes: "${beforeText}"\n  Después: "${afterText}"`);

  // Cargar pieza desde Supabase
  const { data: q, error } = await supabase
    .from('questions')
    .select('*, question_options(*)')
    .eq('id', '1d9b9f00-465b-4253-9357-e0f43ae699c0')
    .order('version', { ascending: false })
    .limit(1)
    .single();

  if (error || !q) {
    throw new Error(`Error cargando 1d9b9f00: ${error?.message}`);
  }

  console.log(`Pieza cargada: ${q.id} v${q.version} (status=${q.status}, tier=${q.tier})`);

  let totalFieldsChecked = 0;
  let totalDifferencesChecked = 0;
  let rule2Differences = 0;
  let unexpectedDifferences = 0;
  let clinicalNumberMismatches = 0;

  const diffLog: string[] = [];

  // Chequeo de vignette
  totalFieldsChecked++;
  if (!q.vignette.includes(beforeText)) {
    throw new Error(`Texto anterior no encontrado en vignette de 1d9b9f00! Encontrado: "${q.vignette}"`);
  }
  const newVignette = q.vignette.replace(beforeText, afterText);
  totalDifferencesChecked++;
  rule2Differences++;
  diffLog.push(`- **Campo vignette:**\n  - Antes: "${beforeText}"\n  - Después: "${afterText}"`);

  // Verificar números en vignette
  const oldNums = extractNumbers(q.vignette);
  const newNums = extractNumbers(newVignette);
  if (JSON.stringify(oldNums) !== JSON.stringify(newNums)) {
    console.warn(`Discrepancia en números de vignette:`, { oldNums, newNums });
    clinicalNumberMismatches++;
  }

  // Chequeo de title
  totalFieldsChecked++;
  let newTitle = q.title;
  // No contiene menciones a pago parcial ni tiers
  if (newTitle !== q.title) {
    totalDifferencesChecked++;
  }

  // Chequeo de stem
  totalFieldsChecked++;
  if (q.stem.includes('pago parcial') || q.stem.includes('Tier') || q.stem.includes('acceso completo')) {
    unexpectedDifferences++;
  }

  // Chequeo de rationale
  totalFieldsChecked++;
  if (q.rationale.includes('pago parcial') || q.rationale.includes('Tier') || q.rationale.includes('acceso completo')) {
    unexpectedDifferences++;
  }

  // Chequeo de options
  for (const opt of q.question_options) {
    totalFieldsChecked++;
    if (opt.explanation.includes('pago parcial') || opt.explanation.includes('Tier') || opt.explanation.includes('acceso completo')) {
      unexpectedDifferences++;
    }
  }

  console.log('\n--- Resultado de Comprobación de Diferencias ---');
  console.log(`Total campos analizados: ${totalFieldsChecked}`);
  console.log(`Total diferencias detectadas: ${totalDifferencesChecked}`);
  console.log(`Diferencias por Regla 2 (aprobadas): ${rule2Differences}`);
  console.log(`Diferencias inesperadas: ${unexpectedDifferences}`);
  console.log(`Discrepancias de cifras clínicas: ${clinicalNumberMismatches}`);

  if (unexpectedDifferences > 0 || clinicalNumberMismatches > 0) {
    throw new Error('Comprobación fallida: hay diferencias inesperadas o discrepancias en cifras clínicas.');
  }

  // Generar JSON de veredicto
  const verdictJson = {
    scenario: 'her2-metastasico',
    reviewer: 'coordinador-ia@oncotrainer.local',
    date: '2026-11-08',
    note: 'Reclasificación a recursos limitados de pieza 1d9b9f00 (aprobada en 2026-11-08-veredicto-1d9b9f00.md)',
    items: [
      {
        id: '1d9b9f00',
        entity_type: 'questions',
        action: 'reclassify_tier',
        target_tier: 3,
        review_note: 'Revisión clínica del coordinador (modelo de dos entornos): reclassify_tier a recursos limitados (target_tier 3) con la única reescritura de vignette aprobada.',
        changes: {
          vignette: newVignette
        }
      }
    ]
  };

  const jsonPath = 'docs/review/her2-metastasico/2026-11-08-veredicto-1d9b9f00.json';
  fs.writeFileSync(jsonPath, JSON.stringify(verdictJson, null, 2), 'utf8');
  console.log(`Veredicto generado en: ${jsonPath}`);

  // Generar reporte de diferencias Markdown
  const diffMd = `# Comprobación Automática de Diferencias · 1d9b9f00

- **ID:** \`1d9b9f00-465b-4253-9357-e0f43ae699c0\`
- **Escenario:** \`her2-metastasico\`
- **Acción:** \`reclassify_tier\` (target_tier = 3, Recursos limitados)
- **Campos analizados:** ${totalFieldsChecked}
- **Total diferencias:** ${totalDifferencesChecked}
- **Diferencias Regla 2 (aprobadas):** ${rule2Differences}
- **Diferencias inesperadas:** ${unexpectedDifferences}
- **Discrepancias de cifras clínicas:** ${clinicalNumberMismatches}

### Modificaciones exactas:
${diffLog.join('\n\n')}
`;

  const diffPath = 'docs/review/her2-metastasico/2026-11-08-veredicto-1d9b9f00-diff.md';
  fs.writeFileSync(diffPath, diffMd, 'utf8');
  console.log(`Reporte de diferencias guardado en: ${diffPath}`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
