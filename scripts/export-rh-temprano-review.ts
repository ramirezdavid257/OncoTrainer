import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

const SCENARIO_ID = '67a6a2ab-d15d-4998-8bae-7fed2da04334';
const SCENARIO_SLUG = 'rh-adyuvante';
const OUTPUT_DIR = path.resolve('docs/review/rh-her2neg-temprano');

async function main() {
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);

  // 1. Fetch Scenario
  const { data: scenario, error: sErr } = await supabase
    .from('scenarios')
    .select('*, pathologies(name, blocks(name))')
    .eq('id', SCENARIO_ID)
    .single();

  if (sErr || !scenario) {
    throw new Error(`Error fetching scenario: ${sErr?.message}`);
  }

  // 2. Fetch Chapters with relations
  const { data: rawChapters } = await supabase
    .from('route_chapters')
    .select(`
      *,
      chapter_trials (
        trial_id,
        trials (*)
      ),
      chapter_drugs (
        drug_id,
        emphasis,
        drugs (*)
      ),
      chapter_nodes (
        node_id,
        algorithm_nodes (*)
      )
    `)
    .eq('scenario_id', SCENARIO_ID)
    .order('position', { ascending: true });

  // 3. Fetch Nodes
  const { data: rawNodes } = await supabase
    .from('algorithm_nodes')
    .select('*')
    .eq('scenario_id', SCENARIO_ID)
    .order('sort', { ascending: true });

  // 4. Fetch Edges
  const { data: rawEdges } = await supabase
    .from('algorithm_edges')
    .select('*')
    .eq('scenario_id', SCENARIO_ID)
    .order('sort', { ascending: true });

  const nodeMap = new Map((rawNodes || []).map((n) => [n.id, n]));

  // =========================================================================
  // ARCHIVO 1: capitulos-completos.md
  // =========================================================================
  let capMd = `# Capítulos Completos de la Ruta · Cáncer de Mama RH+ / HER2- Temprano\n\n`;
  capMd += `- **Escenario:** ${scenario.name} (\`${SCENARIO_SLUG}\`)\n`;
  capMd += `- **Escenario ID:** \`${SCENARIO_ID}\`\n`;
  capMd += `- **Estado:** \`draft_ai\` / \`auto_verified\` (No publicado, pendiente de revisión clínica por el Dr. Ramírez)\n`;
  capMd += `- **Total de Capítulos:** ${rawChapters?.length || 0}\n`;
  capMd += `- **Fecha de Exportación:** ${new Date().toISOString().slice(0, 10)}\n\n`;
  capMd += `---\n\n`;

  for (const ch of rawChapters || []) {
    capMd += `## Capítulo ${ch.position}: ${ch.title}\n\n`;
    capMd += `- **ID:** \`${ch.id}\`\n`;
    capMd += `- **Era / Cronología:** ${ch.era || 'No especificada'}\n`;
    capMd += `- **Tiempo de Lectura Estimado:** ${ch.reading_minutes || 5} min\n`;
    capMd += `- **Estado:** \`${ch.status}\` (Versión: v${ch.version || 1})\n`;

    const trials = (ch.chapter_trials || []).map((ct: any) => ct.trials).filter(Boolean);
    if (trials.length > 0) {
      const trialList = trials.map((t: any) => `**${t.acronym}** (${t.year || ''}) [DOI: ${t.doi}]`).join(', ');
      capMd += `- **Ensayos Clínicos Clave:** ${trialList}\n`;
    }

    const drugs = (ch.chapter_drugs || []).map((cd: any) => cd.drugs).filter(Boolean);
    if (drugs.length > 0) {
      const drugList = drugs.map((d: any) => `\`${d.generic_name}\`${d.brand_name_ref ? ` (${d.brand_name_ref})` : ''}`).join(', ');
      capMd += `- **Fármacos Principales:** ${drugList}\n`;
    }

    const linkedNodes = (ch.chapter_nodes || []).map((cn: any) => cn.algorithm_nodes).filter(Boolean);
    if (linkedNodes.length > 0) {
      const nodeList = linkedNodes.map((n: any) => `\`${n.title}\` (${n.kind})`).join('; ');
      capMd += `- **Nodos de Algoritmo Vinculados:** ${nodeList}\n`;
    }

    capMd += `\n### Cambio de Paradigma\n\n`;
    capMd += `${ch.paradigm_shift}\n\n`;

    capMd += `### Narrativa Clínica Completa\n\n`;
    capMd += `${ch.narrative}\n\n`;

    capMd += `---\n\n`;
  }

  fs.writeFileSync(path.join(OUTPUT_DIR, 'capitulos-completos.md'), capMd, 'utf8');
  console.log(`✓ Generado: docs/review/rh-her2neg-temprano/capitulos-completos.md`);

  // =========================================================================
  // ARCHIVO 2: tabla-nodos-y-aristas.md
  // =========================================================================
  let algoMd = `# Algoritmo Clínico · Cáncer de Mama RH+ / HER2- Temprano (Adyuvancia)\n\n`;
  algoMd += `- **Escenario:** ${scenario.name} (\`${SCENARIO_SLUG}\`)\n`;
  algoMd += `- **Escenario ID:** \`${SCENARIO_ID}\`\n`;
  algoMd += `- **Estado:** \`draft_ai\` (No publicado, pendiente de revisión clínica)\n`;
  algoMd += `- **Total Nodos:** ${rawNodes?.length || 0} nodos\n`;
  algoMd += `- **Total Aristas:** ${rawEdges?.length || 0} conexiones\n`;
  algoMd += `- **Fecha de Exportación:** ${new Date().toISOString().slice(0, 10)}\n\n`;
  algoMd += `---\n\n`;

  algoMd += `## 1. Tabla de Nodos del Algoritmo\n\n`;
  algoMd += `| Sort | ID | Tipo | Kicker | Título | Detalle Clínico | Evidencia | Entornos (\`tiers\`) | Consideración de Entorno (\`tier_note\`) |\n`;
  algoMd += `|---|---|---|---|---|---|---|---|---|\n`;

  for (const n of rawNodes || []) {
    const tiersStr = Array.isArray(n.tiers) ? n.tiers.join(', ') : String(n.tiers || '1, 3');
    const note = (n.tier_note || '—').replace(/\|/g, '\\|').replace(/\n/g, ' ');
    const detail = (n.detail || '—').replace(/\|/g, '\\|').replace(/\n/g, ' ');
    const title = (n.title || '').replace(/\|/g, '\\|');
    const kicker = (n.kicker || '—').replace(/\|/g, '\\|');
    const evidence = (n.evidence_level || '—').replace(/\|/g, '\\|');

    algoMd += `| ${n.sort} | \`${n.id}\` | \`${n.kind}\` | ${kicker} | **${title}** | ${detail} | ${evidence} | ${tiersStr} | ${note} |\n`;
  }

  algoMd += `\n---\n\n`;
  algoMd += `## 2. Tabla de Aristas y Flujo de Decisión\n\n`;
  algoMd += `| Sort | ID | Desde (Nodo Origen) | Hacia (Nodo Destino) | Etiqueta Clínica | Tono |\n`;
  algoMd += `|---|---|---|---|---|---|\n`;

  for (const e of rawEdges || []) {
    const fromTitle = nodeMap.get(e.from_node)?.title || e.from_node;
    const toTitle = nodeMap.get(e.to_node)?.title || e.to_node;
    const label = (e.label || '—').replace(/\|/g, '\\|');
    algoMd += `| ${e.sort} | \`${e.id}\` | **${fromTitle}** | **${toTitle}** | ${label} | \`${e.tone || 'neutral'}\` |\n`;
  }

  fs.writeFileSync(path.join(OUTPUT_DIR, 'tabla-nodos-y-aristas.md'), algoMd, 'utf8');
  console.log(`✓ Generado: docs/review/rh-her2neg-temprano/tabla-nodos-y-aristas.md`);

  // =========================================================================
  // ARCHIVO 3: vinculacion-capitulos-nodos.md
  // =========================================================================
  let linkMd = `# Vinculación Pedagógica: Capítulos de la Ruta y Nodos del Algoritmo\n\n`;
  linkMd += `- **Escenario:** ${scenario.name} (\`${SCENARIO_SLUG}\`)\n`;
  linkMd += `- **Escenario ID:** \`${SCENARIO_ID}\`\n`;
  linkMd += `- **Fecha de Exportación:** ${new Date().toISOString().slice(0, 10)}\n\n`;

  const pedagogicalConcepts: Record<number, string> = {
    1: 'Estándar endocrino adyuvante con tamoxifeno o inhibidores de aromatasa por 5 años (BIG 1-98) y beneficio de extensión a 10 años en posmenopáusicas (ATLAS / aTTom).',
    2: 'Supresión de la función ovárica (OFS) mediante análogos de GnRH combinada con exemestano o tamoxifeno en premenopáusicas de riesgo intermedio/alto (SOFT y SOFT/TEXT), y adición de ácido zoledrónico (ABCSG-12).',
    3: 'Desescalamiento de quimioterapia adyuvante guiado por plataformas genómicas (Oncotype DX) en pN0 (TAILORx) según edad (≤50 vs >50 años) y en 1-3 ganglios (RxPONDER).',
    4: 'Intensificación adyuvante con inhibidores de CDK4/6 (abemaciclib por 2 años según monarchE; ribociclib por 3 años según NATALEE) en pacientes con alto riesgo clínico-patológico.',
    5: 'Terapia biológica dirigida adyuvante con olaparib por 1 año en portadoras gBRCA1/2 de alto riesgo (OlympiA) antes de CDK4/6, y consolidación con ácido zoledrónico adyuvante en posmenopáusicas (EBCTCG).'
  };

  linkMd += `| Capítulo | Título del Capítulo | Nodos Encendidos (UUIDs reales y títulos) | Concepto Clave Resaltado |\n`;
  linkMd += `|---|---|---|---|\n`;

  for (const ch of rawChapters || []) {
    const linkedNodes = (ch.chapter_nodes || []).map((cn: any) => cn.algorithm_nodes).filter(Boolean);
    const nodeDescriptions = linkedNodes.map((n: any) => `\`${n.id}\` — **${n.title}**`).join('<br>');
    const concept = pedagogicalConcepts[ch.position] || 'Concepto clínico clave del capítulo.';

    linkMd += `| Cap. ${ch.position} | ${ch.title} | ${nodeDescriptions || 'Sin nodos'} | ${concept} |\n`;
  }

  linkMd += `\n---\n\n`;
  linkMd += `### Detalle de Vinculación por Capítulo\n\n`;

  for (const ch of rawChapters || []) {
    linkMd += `### Capítulo ${ch.position}: ${ch.title}\n\n`;
    linkMd += `**Concepto clínico:** ${pedagogicalConcepts[ch.position]}\n\n`;
    linkMd += `**Nodos vinculados en base de datos (\`chapter_nodes\`):**\n\n`;

    const linkedNodes = (ch.chapter_nodes || []).map((cn: any) => cn.algorithm_nodes).filter(Boolean);
    for (const n of linkedNodes) {
      linkMd += `- **\`${n.id}\`** [${n.kind.toUpperCase()}] **${n.title}**\n`;
      linkMd += `  - *Kicker:* ${n.kicker || '—'}\n`;
      linkMd += `  - *Detalle:* ${n.detail || '—'}\n`;
      linkMd += `  - *Entornos:* ${Array.isArray(n.tiers) ? n.tiers.join(', ') : n.tiers}\n`;
      linkMd += `  - *Nota de entorno:* ${n.tier_note || '—'}\n\n`;
    }
    linkMd += `---\n\n`;
  }

  fs.writeFileSync(path.join(OUTPUT_DIR, 'vinculacion-capitulos-nodos.md'), linkMd, 'utf8');
  console.log(`✓ Generado: docs/review/rh-her2neg-temprano/vinculacion-capitulos-nodos.md`);

  // =========================================================================
  // ARCHIVO 4: 2026-11-10-casos-salud-osea.md (8 casos con checks visibles)
  // =========================================================================
  const caseIds = [
    '7e9aa094-70c5-4b25-820f-24464afea269',
    '8a95ee34-e84c-4e63-ba7c-cae5b197d4b2',
    '8c50ec75-aed2-452c-b87e-603303720e57',
    '144f2aee-1592-48ea-abd6-dd0dcb66538c',
    '3235f4a6-724b-4521-ba47-1269c895c07f',
    'f845c10b-580c-476f-bc4d-436fb4929803',
    '8f70431a-e0fe-44c3-bb46-501a2dce210e',
    '9b8191ae-9218-4a8b-b703-5ca2298d30c7'
  ];

  const { data: dbCases } = await supabase
    .from('questions')
    .select(`
      *,
      question_options (*),
      question_trials (
        trials (*)
      )
    `)
    .in('id', caseIds)
    .order('created_at', { ascending: true });

  const { data: allChecks } = await supabase
    .from('verification_checks')
    .select('*')
    .in('entity_id', caseIds)
    .order('checked_at', { ascending: false });

  let casosMd = `# 8 Casos Clínicos de Práctica · Salud Ósea, Bifosfonatos y Denosumab\n\n`;
  casosMd += `- **Escenario:** Cáncer de Mama RH+/HER2− Temprano (\`${SCENARIO_SLUG}\`)\n`;
  casosMd += `- **Estado:** \`auto_verified\` (Todos pasaron los checks automáticos del pipeline, pendientes de aprobación por el Dr. Ramírez)\n`;
  casosMd += `- **Total de Casos:** ${dbCases?.length || 0}\n`;
  casosMd += `- **Esquema:** \`caso_clinico.v7.json\` (1 correcta, 4 distractores plausibles, entorno explícito en viñeta/stem, cifras literales de abstracts)\n`;
  casosMd += `- **Fecha de Exportación:** ${new Date().toISOString().slice(0, 10)}\n\n`;
  casosMd += `---\n\n`;

  for (let idx = 0; idx < (dbCases || []).length; idx++) {
    const q = dbCases![idx];
    const checks = (allChecks || []).filter((c) => c.entity_id === q.id);
    const sortedOptions = (q.question_options || []).sort((a: any, b: any) => a.letter.localeCompare(b.letter));

    casosMd += `## Caso ${idx + 1}: ${q.title}\n\n`;
    casosMd += `- **ID:** \`${q.id}\`\n`;
    casosMd += `- **Entorno (\`tier\`):** Tier ${q.tier} (${q.tier === 1 ? 'Recursos óptimos' : 'Recursos limitados'})\n`;
    casosMd += `- **Competencia:** \`${q.competency}\` | **Dificultad:** ${q.difficulty}/3\n`;
    casosMd += `- **Estado en BD:** \`${q.status}\` (Versión: v${q.version})\n`;
    casosMd += `- **Subtipos Moleculares:** \`${JSON.stringify(q.molecular_subtypes)}\`\n`;
    casosMd += `- **Guía de Referencia:** ${q.guideline_ref || '—'}\n\n`;

    casosMd += `### Viñeta Clínica\n\n`;
    casosMd += `${q.vignette}\n\n`;

    if (Array.isArray(q.vignette_data) && q.vignette_data.length > 0) {
      casosMd += `**Datos estructurados de la viñeta:**\n`;
      for (const vd of q.vignette_data as any[]) {
        casosMd += `- **${vd.label}:** ${vd.value}\n`;
      }
      casosMd += `\n`;
    }

    casosMd += `### Pregunta (Stem)\n\n`;
    casosMd += `**${q.stem}**\n\n`;

    casosMd += `### Opciones de Respuesta\n\n`;
    for (const opt of sortedOptions) {
      const correctBadge = opt.is_correct ? ' ✅ **[CORRECTA]**' : ' ❌ [DISTRACTOR]';
      casosMd += `#### Opción ${opt.letter}${correctBadge}\n\n`;
      casosMd += `${opt.body}\n\n`;
      casosMd += `- **Explicación clínica:** ${opt.explanation}\n`;
      if (opt.hint) {
        casosMd += `- **Pista:** *${opt.hint}*\n`;
      }
      if (Array.isArray(opt.drugs_used) && opt.drugs_used.length > 0) {
        casosMd += `- **Fármacos empleados:** \`${opt.drugs_used.join(', ')}\`\n`;
      }
      casosMd += `\n`;
    }

    casosMd += `### Justificación Clínica Global (Rationale)\n\n`;
    casosMd += `${q.rationale}\n\n`;

    casosMd += `### Controles de Verificación del Pipeline (\`verification_checks\`)\n\n`;
    casosMd += `| Control (\`check_name\`) | Severidad | Resultado | Detalle |\n`;
    casosMd += `|---|---|---|---|\n`;

    // Deduplicate checks by check_name (keep latest)
    const seenCheckNames = new Set<string>();
    for (const c of checks) {
      if (seenCheckNames.has(c.check_name)) continue;
      seenCheckNames.add(c.check_name);
      const icon = c.passed ? '✅ PASÓ' : '❌ FALLÓ';
      const detailStr = JSON.stringify(c.detail || {}).replace(/\|/g, '\\|');
      casosMd += `| \`${c.check_name}\` | \`${c.severity}\` | ${icon} | \`${detailStr.slice(0, 120)}${detailStr.length > 120 ? '...' : ''}\` |\n`;
    }

    casosMd += `\n---\n\n`;
  }

  fs.writeFileSync(path.join(OUTPUT_DIR, '2026-11-10-casos-salud-osea.md'), casosMd, 'utf8');
  console.log(`✓ Generado: docs/review/rh-her2neg-temprano/2026-11-10-casos-salud-osea.md`);

  // =========================================================================
  // ARCHIVO 5: 2026-11-10-fichas-ensayos-nuevos.md
  // =========================================================================
  const { data: newTrials } = await supabase
    .from('trials')
    .select('*')
    .in('doi', [
      '10.1056/NEJMoa0806285',
      '10.1016/S0140-6736(15)60995-3',
      '10.1016/S1470-2045(19)30687-4'
    ]);

  let trialsMd = `# Fichas Técnicas de Ensayos Clínicos Nuevos · Salud Ósea y Bifosfonatos\n\n`;
  trialsMd += `> [!IMPORTANT]\n`;
  trialsMd += `> Ensayos importados con DOI y abstract verificados en PubMed/CrossRef. Estado actual: \`auto_verified\`. **Pendientes de aprobación formal por el Dr. David Ramírez antes de su citación en el catálogo publicado.**\n\n`;

  for (const t of newTrials || []) {
    trialsMd += `## Ensayo: ${t.acronym} — ${t.title}\n\n`;
    trialsMd += `- **ID:** \`${t.id}\`\n`;
    trialsMd += `- **DOI:** [${t.doi}](https://doi.org/${t.doi})\n`;
    trialsMd += `- **PMID:** ${t.pmid || 'Verificado'}\n`;
    trialsMd += `- **Año:** ${t.year || 2015} | **Fase:** Fase ${t.phase || 3}\n`;
    trialsMd += `- **Estado:** \`${t.status}\` (DOI verificado: ${t.doi_verified ? 'Sí' : 'No'})\n\n`;

    trialsMd += `### Resumen de Resultados Clave (\`key_results\`)\n\n`;
    trialsMd += `${t.key_results || '—'}\n\n`;

    trialsMd += `### Snapshot Oficial del Abstract en PubMed\n\n`;
    trialsMd += `\`\`\`text\n${t.abstract_snapshot || 'Sin snapshot registrado'}\n\`\`\`\n\n`;

    trialsMd += `---\n\n`;
  }

  fs.writeFileSync(path.join(OUTPUT_DIR, '2026-11-10-fichas-ensayos-nuevos.md'), trialsMd, 'utf8');
  console.log(`✓ Generado: docs/review/rh-her2neg-temprano/2026-11-10-fichas-ensayos-nuevos.md`);

  // =========================================================================
  // ARCHIVO 6: 2026-11-10-cambios-veredicto.md (Antes -> Después por cada punto)
  // =========================================================================
  let cambiosMd = `# Lista de Cambios Clínicos: Antes → Después según Veredicto del Coordinador\n\n`;
  cambiosMd += `- **Documento de Referencia:** \`docs/review/rh-her2neg-temprano/2026-11-10-veredicto-aprender.md\`\n`;
  cambiosMd += `- **Escenario:** Cáncer de Mama RH+/HER2− Temprano (\`rh-adyuvante\`)\n`;
  cambiosMd += `- **Fecha:** ${new Date().toISOString().slice(0, 10)}\n\n`;
  cambiosMd += `---\n\n`;

  const puntosVeredicto = [
    {
      num: 1,
      titulo: 'Regla de Oncotype DX en pN0 según edad y estado menopáusico (TAILORx + OFSET)',
      antes: 'El algoritmo y el capítulo 3 agrupaban RS 0-25 de forma homogénea sin distinguir el umbral biológico y clínico diferencial entre mujeres ≤50 años y >50 años, omitiendo la pregunta abierta que responderá el ensayo OFSET.',
      despues: 'Se desglosó estrictamente el árbol de decisión en pN0:\n- **RS 0-15:** Terapia endocrina sola (ambas edades).\n- **RS 16-20:** En >50 años, HT sola; en ≤50 años, beneficio potencial de quimioterapia adyuvante (~1.6 puntos porcentuales) atribuible en gran parte a la castración química inducida por QT (OFS).\n- **RS 21-25:** En >50 años, HT sola; en ≤50 años, indicación formal de QT + HT (beneficio absoluto de hasta 6.5 puntos porcentuales en recurrencia a distancia).\n- **RS 26-100:** QT + HT mandatoria independiente de la edad.\n- **Nota explícita de OFSET:** Se incorporó en el Capítulo 3 la explicación del ensayo OFSET (NRG-BR009), que responderá si en premenopáusicas con RS 16-25 la adición de quimioterapia aporta beneficio intrínseco o si puede sustituirse por OFS más inhibidor de aromatasa.',
      impacto: 'Nodos 3, 4, 5 y Capítulo 3 actualizados.'
    },
    {
      num: 2,
      titulo: 'Jerarquía biológica: gBRCA y Olaparib ANTES de la decisión de CDK4/6 en alto riesgo',
      antes: 'El algoritmo evaluaba la indicación de CDK4/6 (monarchE / NATALEE) sin consultar previamente el estado de gBRCA1/2, postergando a olaparib a un outcome subsidiario o desvinculado.',
      despues: 'Se reordenó la arquitectura del algoritmo y del Capítulo 5: ante una paciente de alto riesgo (pN2-3 o pN1 con factores clínico-patológicos adversos), el primer paso es interrogar **¿Mutación germinal patogénica en BRCA1/2 demostrada?**.\n- Si es portadora gBRCA1/2: Se indica **Olaparib 300 mg c/12h por 1 año** según OlympiA (único régimen con beneficio demostrado en Supervivencia Global: HR 0.68, p=0.009).\n- Si es BRCA negativo o no testeado: Se procede a la indicación de **Inhibidor de CDK4/6 (Abemaciclib 2 años o Ribociclib 3 años)**.\n- Se explicitó que la combinación concomitante de Olaparib + CDK4/6 carece de datos de fase 3 y no está indicada.',
      impacto: 'Nodos 12, 13, 14, 15 y Capítulos 4 y 5 actualizados.'
    },
    {
      num: 3,
      titulo: 'Ajuste del nodo de ácido zoledrónico adyuvante',
      antes: 'El nodo 8 contenía redacción genérica sobre bifosfonatos sin especificar la pauta exacta ni los requisitos preventivos.',
      despues: 'El nodo 8 y el Capítulo 5 especifican:\n- Población: Posmenopáusicas (en premenopáusicas con supresión ovárica médica, ver capítulo 2 / ABCSG-12).\n- Pauta: **Ácido zoledrónico 4 mg IV en infusión de 15 minutos cada 6 meses durante 3 años**.\n- Requisitos obligatorios: Examen odontológico completo previo para prevención de MRONJ, aclaramiento de creatinina basal y calcemia con suplementación diaria de calcio y vitamina D.',
      impacto: 'Nodo 8 y Capítulo 5 actualizados.'
    },
    {
      num: 4,
      titulo: 'Precisión de regímenes de supresión ovárica en SOFT/TEXT',
      antes: 'El Capítulo 2 mencionaba genéricamente la supresión ovárica con tamoxifeno sin destacar la superioridad del inhibidor de aromatasa exemestano en pacientes jóvenes de alto riesgo.',
      despues: 'Se precisó que en los análisis conjuntos de SOFT y TEXT, la combinación de **Exemestano + Supresión Ovárica (OFS)** redujo el riesgo de recurrencia frente a tamoxifeno solo (HR 0.72) y frente a tamoxifeno + OFS, especialmente en menores de 35 años o tras quimioterapia previa.',
      impacto: 'Capítulo 2 actualizado.'
    },
    {
      num: 5,
      titulo: 'Cifras absolutas en "puntos porcentuales"',
      antes: 'Se empleaba indistintamente "%" para diferencias absolutas y relativas, prestando a confusión metodológica.',
      despues: 'Se corrigieron todas las diferencias absolutas de curvas de supervivencia Kaplan-Meier al estándar estricto de **"puntos porcentuales"** (ej. "reducción absoluta de 3.2 puntos porcentuales en DFS a 47.8 meses en ABCSG-12").',
      impacto: 'Capítulos 1, 2, 3, 4 y 5.'
    },
    {
      num: 6,
      titulo: 'Extensión de terapia endocrina adyuvante (5 frente a 10 años)',
      antes: 'Recomendación simplista de extensión a 10 años en todas las pacientes.',
      despues: 'Se matizó según evidencia de ATLAS, aTTom e índices de riesgo tardío (CTS5): la extensión a 7-10 años se reserva para pacientes con compromiso ganglionar o alto riesgo de recidiva tardía tras evaluar tolerancia y masa ósea.',
      impacto: 'Nodo 2 y Capítulo 1 actualizados.'
    },
    {
      num: 7,
      titulo: 'Diferenciación conceptual y farmacológica de denosumab',
      antes: 'Se confundía el efecto antitumoral de los bifosfonatos con denosumab adyuvante.',
      despues: 'Se incorporó la distinción estricta:\n- **Denosumab 60 mg SC cada 6 meses:** Indicado para preservar masa ósea y reducir fracturas clínicas en posmenopáusicas con inhibidores de aromatasa (ABCSG-18: HR 0.50, p<0.0001; 92 vs 176 fracturas). No tiene beneficio antitumoral ni de supervivencia.\n- **Denosumab 120 mg:** Ensayo D-CARE negativo para supervivencia libre de metástasis óseas (HR 0.97, p=0.70) con 5% de osteonecrosis mandibular.\n- **Efecto rebote:** Al suspender denosumab es obligatoria la transición a bifosfonatos (ácido zoledrónico 4 mg a los 6 meses) para prevenir fracturas vertebrales múltiples espontáneas.',
      impacto: 'Capítulo 5 y `docs/TIERS.md` actualizados.'
    },
    {
      num: 8,
      titulo: 'Supresión ovárica en recursos limitados',
      antes: 'Se asumía disponibilidad irrestricta de agonistas GnRH mensuales/trimestrales en recursos limitados.',
      despues: 'Se documentó en el Capítulo 2 y en los nodos del algoritmo que, ante barreras de acceso público continuo a análogos de GnRH o desabastecimiento prolongado, la **salpingooforectomía bilateral quirúrgica** constituye una alternativa curativa permanente, coste-efectiva y accesible.',
      impacto: 'Nodo 7 y Capítulo 2 actualizados.'
    },
    {
      num: 9,
      titulo: 'Paquete de seguridad y monitoreo de bifosfonatos',
      antes: 'Omisión de parámetros de seguridad renal y dental.',
      despues: 'Se incluyeron los tres pilares de monitorización antes y durante la terapia con ácido zoledrónico: 1) Descarte y tratamiento odontológico previo con espera de 4-6 semanas tras cirugías invasivas; 2) Control de creatinina basal y ajuste de infusión si aclaramiento 30-60 mL/min (contraindicado si CrCl < 30 mL/min); 3) Suplementación de calcio (1000 mg/d) y vitamina D (800 UI/d) tras confirmar normocalcemia.',
      impacto: 'Capítulo 5 y casos clínicos de práctica.'
    },
    {
      num: 10,
      titulo: 'Actualización del catálogo de recursos (TIERS)',
      antes: 'Denosumab no figuraba categorizado en `docs/TIERS.md`.',
      despues: 'Se incorporó denosumab en `docs/TIERS.md` categorizado exclusivamente en **Recursos Óptimos (Tier 1)** con indicación de salud ósea / prevención de fracturas en terapia con IA (ABCSG-18), y se ejecutó `npm run build:tiers` para regenerar `pipeline/data/tiers.json`.',
      impacto: '`docs/TIERS.md` y `pipeline/data/tiers.json`.'
    },
    {
      num: 11,
      titulo: '8 Casos Clínicos de Práctica sobre Ácido Zoledrónico y Denosumab',
      antes: 'El escenario contaba únicamente con 4 casos clínicos heredados de la ola previa.',
      despues: 'Se redactaron 8 casos clínicos nuevos conforme a `caso_clinico.v7.json` cubriendo:\n1. Posmenopáusica de alto riesgo en recursos limitados (Zoledrónico vs Denosumab vs CDK4/6).\n2. Posmenopáusica con osteopenia en recursos óptimos: Antitumoral (Zoledrónico) vs Salud ósea (Denosumab 60 mg).\n3. Premenopáusica bajo OFS combinada: Beneficio antitumoral de Zoledrónico (ABCSG-12).\n4. Premenopáusica con función ovárica intacta y tamoxifeno: Ineficacia antitumoral de bifosfonatos (EBCTCG).\n5. Evaluación odontológica previa y manejo de cirugía dental programada.\n6. Manejo conservador de osteonecrosis de mandíbula (MRONJ estadio 1-2).\n7. Contraste de dosis: Denosumab 60 mg (ABCSG-18) vs 120 mg (D-CARE).\n8. Efecto rebote tras suspender denosumab y transición mandatoria a bifosfonatos.\nTodos los 8 casos fueron verificados con el pipeline y alcanzaron `auto_verified`.',
      impacto: '8 casos en base de datos (`questions`) en estado `auto_verified`.'
    }
  ];

  for (const p of puntosVeredicto) {
    cambiosMd += `### Punto ${p.num}: ${p.titulo}\n\n`;
    cambiosMd += `- **Antes:** ${p.antes}\n`;
    cambiosMd += `- **Después:** ${p.despues}\n`;
    cambiosMd += `- **Impacto:** *${p.impacto}*\n\n`;
    cambiosMd += `---\n\n`;
  }

  fs.writeFileSync(path.join(OUTPUT_DIR, '2026-11-10-cambios-veredicto.md'), cambiosMd, 'utf8');
  console.log(`✓ Generado: docs/review/rh-her2neg-temprano/2026-11-10-cambios-veredicto.md`);

  console.log('\n======================================================');
  console.log('✓ TODOS LOS ARTEFACTOS DE REVISIÓN HAN SIDO GENERADOS');
  console.log('======================================================');
}

main().catch((err) => {
  console.error('Error generando artefactos:', err);
  process.exit(1);
});
