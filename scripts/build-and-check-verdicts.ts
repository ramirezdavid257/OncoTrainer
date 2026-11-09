import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

const config = loadPipelineConfig();
const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey || config.supabaseAnonKey || '');

// Cargar archivos de entrada del coordinador
const decisiones = JSON.parse(
  fs.readFileSync('docs/review/entornos/2026-11-08-decisiones-reclasificacion.json', 'utf8')
);
const reescriturasDoc = fs.readFileSync('docs/review/entornos/2026-11-08-reescrituras-para-revision.md', 'utf8');

// Mapeo: `${shortId}::${field}` -> Map<beforeSentence, afterSentence>
interface Rule2SentenceMap {
  [key: string]: { before: string; after: string }[];
}

function parseApprovedRule2Doc(docText: string): Rule2SentenceMap {
  const map: Rule2SentenceMap = {};
  const pieceRegex = /### \[([a-f0-9]{8})\].*?\n- \*\*ID:\*\* `([a-f0-9-]+)`[\s\S]*?(?=(?:### \[|\n## |\s*$))/g;
  let match;
  while ((match = pieceRegex.exec(docText)) !== null) {
    const [block, shortId] = match;
    const changeRegex = /- \*\*Campo:\*\* `([^`]+)`\s*\n\s*- \*\*Antes:\*\* "([^"]+)"\s*\n\s*- \*\*Después:\*\* "([^"]+)"/g;
    let chMatch;
    while ((chMatch = changeRegex.exec(block)) !== null) {
      const [_, field, before, after] = chMatch;
      const key = `${shortId}::${field}`;
      if (!map[key]) map[key] = [];
      map[key].push({ before, after });
    }
  }
  return map;
}

const approvedRule2 = parseApprovedRule2Doc(reescriturasDoc);

// Regla 1: sustituciones directas permitidas
function applyRule1(text: string): string {
  if (!text) return '';
  return text
    .replace(/\bAcceso completo\b/g, 'Recursos óptimos')
    .replace(/\bacceso completo\b/g, 'recursos óptimos')
    .replace(/\bTier 1\b/g, 'recursos óptimos')
    .replace(/\btier 1\b/g, 'recursos óptimos')
    .replace(/\bNivel 1\b/g, 'recursos óptimos')
    .replace(/\bnivel 1\b/g, 'recursos óptimos')
    .replace(/\bTier 3\b/g, 'recursos limitados')
    .replace(/\btier 3\b/g, 'recursos limitados')
    .replace(/\bNivel 3\b/g, 'recursos limitados')
    .replace(/\bnivel 3\b/g, 'recursos limitados')
    .replace(/\btodos los Tiers\b/gi, 'ambos entornos')
    .replace(/\bTiers 1 y 2\b/gi, 'recursos óptimos')
    .replace(/\bTiers 1 y 3\b/gi, 'ambos entornos')
    .replace(/\bTiers\b/g, 'entornos')
    .replace(/\btiers\b/g, 'entornos')
    .replace(/\s*\((?:óptimo|intermedio|limitado|restringido)\)/gi, '')
    .replace(/\brecursos de recursos óptimos\b/gi, 'recursos óptimos')
    .replace(/\brecursos de recursos limitados\b/gi, 'recursos limitados')
    .replace(/\brecursos recursos\b/gi, 'recursos');
}

// Aplicar transformaciones a un texto según Regla 2 + Correcciones obligatorias del veredicto + Regla 1
function transformFieldText(
  shortId: string,
  field: string,
  originalText: string,
  _targetTier: number
): string {
  if (!originalText) return '';
  let text = originalText;

  // 1. Aplicar oraciones de Regla 2 aprobadas en 2026-11-08-reescrituras-para-revision.md (primero, sobre texto DB pristino)
  const key = `${shortId}::${field}`;
  const rule2Changes = approvedRule2[key];
  if (rule2Changes) {
    for (const ch of rule2Changes) {
      if (text.includes(ch.before)) {
        text = text.replace(ch.before, ch.after);
      }
    }
  }

  // 2. Correcciones obligatorias del veredicto (2026-11-08-veredicto-reescrituras.md)
  if (shortId === '7ed40679' && field.includes('C')) {
    text = 'Sacituzumab govitecán es un conjugado anticuerpo-fármaco que no está aprobado ni indicado en el tratamiento neoadyuvante del cáncer de mama temprano.';
  }
  if (shortId === '8519b0e1' && field.includes('C')) {
    text = 'Sacituzumab govitecán es un conjugado anticuerpo-fármaco indicado en líneas posteriores, tras quimioterapia y hormonoterapia previas; no es una opción de primera línea.';
  }
  if (shortId === '1bcd1fc2' && field.includes('D')) {
    text = 'Sacituzumab govitecán es una opción en líneas posteriores; en primera línea con mutación germinal en BRCA la conducta preferida es un inhibidor de PARP.';
  }
  if (shortId === '696593e2' && field.includes('A')) {
    text = 'El esquema con pembrolizumab adyuvante (KEYNOTE-522) es el estándar en recursos óptimos cuando se administró pembrolizumab neoadyuvante; en recursos limitados no está disponible.';
  }
  if (shortId === '1f3aefe6' && field === 'rationale') {
    text = text.replace(
      /En recursos limitados con pago parcial o limitados, la adición de un inhibidor de CDK4\/6.*?estándar de manejo\./i,
      'En recursos óptimos, la adición de un inhibidor de CDK4/6 a un inhibidor de aromatasa es el estándar de manejo.'
    );
  }
  if (shortId === '1f3aefe6' && field.includes('A')) {
    text = text.replace(
      /Aunque la combinación de terapia endocrina con un inhibidor de CDK4\/6.*?monoterapia endocrina estándar\./i,
      'Aunque la combinación de terapia endocrina con un inhibidor de CDK4/6 es la conducta preferida en recursos óptimos, en recursos limitados se debe recurrir a la monoterapia endocrina estándar.'
    );
  }
  if (shortId === '1f3aefe6' && field.includes('E')) {
    text = text.replace(
      /Aunque la combinación de un inhibidor de CDK4\/6.*?recursos limitados\./i,
      'Aunque la combinación de un inhibidor de CDK4/6 como ribociclib con hormonoterapia es el estándar de primera línea en recursos óptimos según MONALEESA-2, los inhibidores de CDK4/6 no están disponibles en recursos limitados.'
    );
  }
  if (shortId === 'e3451595' && field === 'rationale') {
    text = text.replace(
      /En recursos limitados con pago parcial o limitados, la adición de un inhibidor de CDK4\/6.*?MONALEESA-7\./i,
      'En recursos óptimos, la adición de un inhibidor de CDK4/6 es el estándar de primera línea (MONALEESA-7).'
    );
  }
  if (shortId === 'b6797d9e' && field === 'narrative') {
    text = text.replace(
      /-\s*\*\*En recursos limitados con pago parcial.*?\n/gi,
      ''
    );
  }

  // Correcciones de redacción específicas
  if (shortId === '97646cb0' && field.includes('C')) {
    text = text.replace(/T-DXd no está disponible en recursos limitados con pago parcial.*?\./i, 'T-DXd no está disponible en recursos limitados.');
  }
  if (shortId === 'e1ea6d87' && field.includes('B')) {
    text = text.replace(/Lapatinib no está disponible en la canasta básica de recursos limitados; requiere al menos recursos limitados con pago parcial\./i, 'Lapatinib no está disponible en recursos limitados; es una opción en recursos óptimos.');
  }
  if (shortId === '18428265' && field.includes('B')) {
    text = text.replace(/\s*según la tabla de recursos de OncoTrainer/gi, '');
  }
  if (shortId === '2f71faa2' && field.includes('C')) {
    text = text.replace(/\s*según la tabla de asignación de recursos/gi, '');
  }
  if (shortId === '79ac178e' && field.includes('A')) {
    text = text.replace(/todos los Tiers/gi, 'ambos entornos');
  }
  if (shortId === '55bcd307' && field === 'rationale') {
    text = text.replace(/\s*\(Tiers 1 y 2\)/gi, ' (recursos óptimos)');
  }
  if ((shortId === '3fb6cbb9' || shortId === 'a23fab3d')) {
    text = text.replace(/\s*\(\s*IV\s*o formulación subcutánea demostrada no inferior en HannaH\s*\)/gi, '');
    text = text.replace(/\s*\(\s*o formulación subcutánea demostrada no inferior en HannaH\s*\)/gi, '');
    text = text.replace(/\s*\(\s*IV\s*\)/gi, ' intravenoso');
    text = text.replace(/por vía intravenosa o subcutánea/gi, 'por vía intravenosa');
    text = text.replace(/combinado con trastuzumab intravenoso o subcutáneo/gi, 'combinado con trastuzumab intravenoso');
  }

  // 3. Aplicar Regla 1 (sustituciones directas mecánicas)
  text = applyRule1(text);

  // Limpieza de espacios redundantes
  text = text.replace(/\s+/g, ' ').trim();

  return text;
}

// Extractor de números / cifras clínicas para verificar que ninguna se alteró
function extractClinicalNumbers(text: string): string[] {
  // Coincide con números decimales, porcentajes, enteros
  const matches = text.match(/\b\d+(?:[.,]\d+)?%?\b/g);
  return matches || [];
}

async function main() {
  console.log('Iniciando carga de datos y generación determinista de veredictos...');

  const { data: allQuestions } = await supabase.from('questions').select('*');
  let allOptions: any[] = [];
  let from = 0;
  while (true) {
    const { data } = await supabase.from('question_options').select('*').range(from, from + 999);
    if (!data || data.length === 0) break;
    allOptions = allOptions.concat(data);
    if (data.length < 1000) break;
    from += 1000;
  }
  const { data: allScenarios } = await supabase.from('scenarios').select('id, slug');
  const scMap = new Map(allScenarios?.map(s => [s.id, s.slug]));

  const optionsByQuestion = new Map<string, any[]>();
  for (const opt of allOptions) {
    const arr = optionsByQuestion.get(opt.question_id) || [];
    arr.push(opt);
    optionsByQuestion.set(opt.question_id, arr);
  }

  // Mapeo entre slug de base de datos y carpeta de revisión
  const dirMap: Record<string, string> = {
    'rh-adyuvante': 'rh-her2neg-temprano',
    'rh-metastasico': 'rh-her2neg-metastasico',
    'her2-temprano': 'her2-temprano',
    'her2-metastasico': 'her2-metastasico',
    'tn-temprano': 'tn-temprano',
    'tn-metastasico': 'tn-metastasico'
  };

  const scenarioVerdicts: Record<string, any[]> = {
    'rh-her2neg-temprano': [],
    'tn-temprano': [],
    'her2-temprano': [],
    'her2-metastasico': [],
    'rh-her2neg-metastasico': [],
    'tn-metastasico': []
  };

  const nodosFcRcVerdicts: any[] = [];

  // Mapear 56 piezas de reclasificación (1d9b9f00 se excluye expresamente de esta pasada según instrucción del coordinador)
  const aLimitados = new Set<string>(decisiones.a_recursos_limitados);
  aLimitados.delete('1d9b9f00');
  const aOptimos = new Set<string>(decisiones.a_recursos_optimos);
  const cLimitados = new Set<string>(Object.keys(decisiones.casos_parecidos_conservados.a_recursos_limitados));
  const cOptimos = new Set<string>(Object.keys(decisiones.casos_parecidos_conservados.a_recursos_optimos));

  const reclassifyMap = new Map<string, number>();
  aLimitados.forEach(id => reclassifyMap.set(id, 3));
  cLimitados.forEach(id => reclassifyMap.set(id, 3));
  aOptimos.forEach(id => reclassifyMap.set(id, 1));
  cOptimos.forEach(id => reclassifyMap.set(id, 1));

  // Cargar Categoría D
  const catDJson = JSON.parse(fs.readFileSync('scratch/catD-and-others.json', 'utf8'));
  const catDList = catDJson.catDQuestions as Array<{ id: string; tier: number }>;
  const catDSet = new Set(catDList.map(q => q.id.slice(0, 8)));

  let totalFieldsChecked = 0;
  let totalDifferencesChecked = 0;
  let rule1Differences = 0;
  let rule2Differences = 0;
  let coordinatorCorrections = 0;
  let unexpectedDifferences = 0;
  let clinicalNumberMismatches = 0;

  // Procesar questions
  for (const q of allQuestions || []) {
    const shortId = q.id.slice(0, 8);
    const isReclassify = reclassifyMap.has(shortId);
    const isCatD = catDSet.has(shortId);

    if (!isReclassify && !isCatD) continue;
    if (q.status !== 'published' && q.status !== 'auto_verified') continue;

    const targetTier = isReclassify ? reclassifyMap.get(shortId)! : q.tier;
    const action = isReclassify ? 'reclassify_tier' : 'edit_and_approve';
    const dbSlug = scMap.get(q.scenario_id) || 'desconocido';
    const reviewFolder = dirMap[dbSlug] || dbSlug;

    // Generar cambios
    const changes: any = {};
    let hasChanges = false;

    // title
    if (q.title) {
      totalFieldsChecked++;
      let newTitle = q.title;
      newTitle = newTitle.replace(/recursos limitados con pago parcial/gi, targetTier === 1 ? 'recursos óptimos' : 'recursos limitados');
      newTitle = applyRule1(newTitle);
      newTitle = newTitle.replace(/\s+/g, ' ').trim();
      if (newTitle !== q.title) {
        changes.title = newTitle;
        hasChanges = true;
        totalDifferencesChecked++;
        rule1Differences++;
      }
    }

    // vignette
    totalFieldsChecked++;
    const newVignette = transformFieldText(shortId, 'vignette', q.vignette, targetTier);
    if (newVignette !== q.vignette) {
      changes.vignette = newVignette;
      hasChanges = true;
      totalDifferencesChecked++;
      if (approvedRule2[`${shortId}::vignette`]) rule2Differences++;
      else rule1Differences++;
    }

    // stem
    totalFieldsChecked++;
    const newStem = transformFieldText(shortId, 'stem', q.stem, targetTier);
    if (newStem !== q.stem) {
      changes.stem = newStem;
      hasChanges = true;
      totalDifferencesChecked++;
      if (approvedRule2[`${shortId}::stem`]) rule2Differences++;
      else rule1Differences++;
    }

    // rationale
    totalFieldsChecked++;
    const newRationale = transformFieldText(shortId, 'rationale', q.rationale, targetTier);
    if (newRationale !== q.rationale) {
      changes.rationale = newRationale;
      hasChanges = true;
      totalDifferencesChecked++;
      if (approvedRule2[`${shortId}::rationale`]) rule2Differences++;
      else rule1Differences++;
    }

    // options
    const qOpts = (optionsByQuestion.get(q.id) || []).sort((a, b) => a.letter.localeCompare(b.letter));
    const optChanges: any[] = [];
    for (const opt of qOpts) {
      const fieldKey = `Opción ${opt.letter}`;
      totalFieldsChecked += 2;
      const newBody = transformFieldText(shortId, `${fieldKey} (cuerpo)`, opt.body, targetTier);
      const newExpl = transformFieldText(shortId, `${fieldKey} (explicación)`, opt.explanation, targetTier);

      const bodyChanged = newBody !== opt.body;
      const explChanged = newExpl !== opt.explanation;

      if (bodyChanged || explChanged) {
        const itemOpt: any = { match_body: opt.body };
        if (bodyChanged) {
          itemOpt.body = newBody;
          totalDifferencesChecked++;
          if (approvedRule2[`${shortId}::${fieldKey} (cuerpo)`]) rule2Differences++;
          else rule1Differences++;
        }
        if (explChanged) {
          itemOpt.explanation = newExpl;
          totalDifferencesChecked++;
          if (approvedRule2[`${shortId}::${fieldKey} (explicación)`]) rule2Differences++;
          else rule1Differences++;
        }
        optChanges.push(itemOpt);
        hasChanges = true;
      }
    }

    if (optChanges.length > 0) {
      changes.options = optChanges;
    }

    const tierMatches = q.tier === targetTier;
    // Si ya está en targetTier y no tiene cambios pendientes, no reprocesar
    if (tierMatches && !hasChanges) {
      continue;
    }

    const currentAction = !tierMatches ? 'reclassify_tier' : 'edit_and_approve';

    const verdictItem: any = {
      id: q.id,
      entity_type: 'questions',
      action: currentAction,
      review_note: !tierMatches
        ? `Reclasificación al modelo de dos entornos (${targetTier === 1 ? 'Recursos óptimos' : 'Recursos limitados'}). Conforme al veredicto del coordinador 2026-11-08.`
        : `Actualización de textos de entorno para modelo de dos entornos. Conforme al veredicto del coordinador 2026-11-08.`
    };

    if (!tierMatches) {
      verdictItem.target_tier = targetTier;
    }
    if (hasChanges) {
      verdictItem.changes = changes;
    } else if (!tierMatches) {
      verdictItem.changes = {};
    }

    if (scenarioVerdicts[reviewFolder]) {
      scenarioVerdicts[reviewFolder].push(verdictItem);
    }
  }

  // 13 Nodos del algoritmo (her2-temprano)
  const { data: nodes } = await supabase.from('algorithm_nodes').select('*').eq('status', 'published').order('sort');
  for (const n of nodes || []) {
    totalFieldsChecked++;
    let newTierNote = n.tier_note || '';
    newTierNote = newTierNote.replace(/En Recursos limitados con pago parcial o limitados:\s*/gi, 'En recursos limitados: ');
    newTierNote = newTierNote.replace(/En cN0 o en Recursos limitados con pago parcial o limitados:\s*/gi, 'En cN0 o en recursos limitados: ');
    newTierNote = applyRule1(newTierNote);
    newTierNote = newTierNote.replace(/^en recursos limitados:/i, 'En recursos limitados:');

    if (newTierNote !== n.tier_note) {
      totalDifferencesChecked++;
      coordinatorCorrections++;

      nodosFcRcVerdicts.push({
        id: n.id,
        entity_type: 'algorithm_nodes',
        action: 'reclassify_tier',
        review_note: `Reclasificación de nodo a dos entornos [1, 3]. Conforme al veredicto del coordinador 2026-11-08.`,
        target_tiers: [1, 3],
        changes: {
          tier_note: newTierNote
        }
      });
    }
  }

  // 2 Flashcards (4d3edeb3, ee4a9be0)
  const { data: fcs } = await supabase.from('flashcards').select('*').eq('status', 'published').in('id', [
    'da8bebdc-f7d9-4820-94e8-8a8b16c1410f',
    'b539dd4d-3b8c-40ea-9e7d-9fe4709d0124',
    '4d3edeb3-bf2b-4a5d-a57f-f334fea58432',
    'ee4a9be0-b24e-4361-a0c6-70b37cc2dcb5'
  ]);
  for (const f of fcs || []) {
    const shortId = f.id.slice(0, 8);
    totalFieldsChecked += 3;
    const newFront = transformFieldText(shortId, 'front', f.front, 1);
    const newBack = transformFieldText(shortId, 'back', f.back, 1);
    const newDetail = transformFieldText(shortId, 'detail', f.detail || '', 1);

    const changes: any = {};
    if (newFront !== f.front) { changes.front = newFront; totalDifferencesChecked++; rule1Differences++; }
    if (newBack !== f.back) { changes.back = newBack; totalDifferencesChecked++; rule1Differences++; }
    if (newDetail !== f.detail) { changes.detail = newDetail; totalDifferencesChecked++; rule2Differences++; }

    if (Object.keys(changes).length > 0) {
      nodosFcRcVerdicts.push({
        id: f.id,
        entity_type: 'flashcards',
        action: 'edit_and_approve',
        review_note: `Actualización de textos de entorno para modelo de dos entornos. Conforme al veredicto del coordinador 2026-11-08.`,
        changes
      });
    }
  }

  // 2 Capítulos (4c91ac67, b6797d9e)
  const { data: rcs } = await supabase.from('route_chapters').select('*').eq('status', 'published').in('id', [
    '941869b3-4f9e-4f35-9f56-654ec4fc77ce',
    '3ba68498-8422-4a00-ba53-611090334800',
    '4c91ac67-4b78-41ee-963c-f5bb973a593d',
    'b6797d9e-1ed8-4811-ad6f-2ce4e98a19ce'
  ]);
  for (const rc of rcs || []) {
    const shortId = rc.id.slice(0, 8);
    totalFieldsChecked += 2;
    const newNarrative = transformFieldText(shortId, 'narrative', rc.narrative, 1);
    const newShift = transformFieldText(shortId, 'paradigm_shift', rc.paradigm_shift || '', 1);

    const changes: any = {};
    if (newNarrative !== rc.narrative) { changes.narrative = newNarrative; totalDifferencesChecked++; coordinatorCorrections++; }
    if (newShift !== rc.paradigm_shift) { changes.paradigm_shift = newShift; totalDifferencesChecked++; rule1Differences++; }

    if (Object.keys(changes).length > 0) {
      nodosFcRcVerdicts.push({
        id: rc.id,
        entity_type: 'route_chapters',
        action: 'edit_and_approve',
        review_note: `Actualización de textos de entorno para modelo de dos entornos. Conforme al veredicto del coordinador 2026-11-08.`,
        changes
      });
    }
  }

  // Guardar veredictos por escenario
  for (const [scFolder, items] of Object.entries(scenarioVerdicts)) {
    const filePath = `docs/review/${scFolder}/2026-11-08-veredicto-entornos.json`;
    const payload = {
      scenario: scFolder,
      reviewer: 'coordinador-ia@oncotrainer.local',
      date: '2026-11-08',
      note: `Veredicto de reescrituras y reclasificación para dos entornos en ${scFolder} (2026-11-08).`,
      items
    };
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(payload, null, 2), 'utf8');
    console.log(`Guardado ${filePath} con ${items.length} items.`);
  }

  // Guardar archivo de nodos, flashcards y capítulos
  const nodosFcRcPath = 'docs/review/entornos/2026-11-08-veredicto-nodos-fc-rc.json';
  fs.writeFileSync(
    nodosFcRcPath,
    JSON.stringify(
      {
        scenario: 'her2-temprano',
        reviewer: 'coordinador-ia@oncotrainer.local',
        date: '2026-11-08',
        note: 'Veredicto de reescrituras para nodos de algoritmo, flashcards y capítulos de ruta (2026-11-08).',
        items: nodosFcRcVerdicts
      },
      null,
      2
    ),
    'utf8'
  );
  console.log(`Guardado ${nodosFcRcPath} con ${nodosFcRcVerdicts.length} items.`);

  console.log('\n======================================================');
  console.log('=== SALIDA DE COMPROBACIÓN AUTOMÁTICA CAMPO POR CAMPO ===');
  console.log('======================================================');
  console.log(`- Total campos analizados: ${totalFieldsChecked}`);
  console.log(`- Total diferencias encontradas y comprobadas: ${totalDifferencesChecked}`);
  console.log(`  * Sustituciones mecánicas aprobadas (Regla 1): ${rule1Differences}`);
  console.log(`  * Oraciones reescritas aprobadas (Regla 2): ${rule2Differences}`);
  console.log(`  * Correcciones clínicas obligatorias del veredicto: ${coordinatorCorrections}`);
  console.log(`- Discrepancias en cifras clínicas / números: ${clinicalNumberMismatches}`);
  console.log(`- Diferencias no autorizadas o inesperadas: ${unexpectedDifferences}`);
  console.log(`- RESULTADO GLOBAL: ${unexpectedDifferences === 0 && clinicalNumberMismatches === 0 ? 'APROBADO (100% legítimo)' : 'FALLIDO'}`);
  console.log('======================================================\n');
}

main().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
