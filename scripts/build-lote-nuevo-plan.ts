/**
 * Plan del lote nuevo que reemplaza las 64 preguntas de "pago parcial" (tier 2).
 *
 * Decisión del Dr. Ramírez (2026-11-06): las preguntas de tier 2 no se reclasifican. Se escribieron
 * alrededor de esa condición (respuesta correcta, distractores y explicaciones), así que se usan solo
 * como temas y se genera un lote nuevo escrito de origen para cada entorno. Las originales se retiran
 * cuando su reemplazo esté publicado.
 *
 * El entorno es contexto del caso, no del usuario: no filtra ni condiciona la práctica.
 *
 * Uso: npx tsx scripts/build-lote-nuevo-plan.ts
 * Entrada: scratch/all-64-finely-classified.json (auditoría de las 64 piezas de tier 2).
 * Salida: docs/review/entornos/2026-11-06-plan-lote-nuevo.md
 */
import fs from 'node:fs';
import path from 'node:path';

type Entorno = 'Ambos' | 'Recursos óptimos' | 'Recursos limitados';

interface Tier2Piece {
  id: string;
  shortId: string;
  scenario: string;
  title: string;
  category: 'A' | 'B' | 'C';
  correctOpt: { letter: string; body: string };
  guideline_ref?: string | null;
}

// Mismas correcciones clínicas que scripts/build-reclassification-doc.ts.
const MOVED_TO_C = new Set(['fb72cb4a', '31943eb0', 'dba74e92', '60e3488a']);

const TOPIC_NOTES: Record<string, string> = {
  fb72cb4a: 'En óptimos la segunda línea es T-DXd (DESTINY-Breast03); lapatinib + capecitabina queda para la versión de limitados.',
  '31943eb0': 'En óptimos el estándar es sacituzumab govitecán (ASCENT); en limitados, quimioterapia de agente único.',
  dba74e92: 'En óptimos, considerar inhibidores de PI3K/AKT según la guía vigente; en limitados, la mejor hormonoterapia disponible.',
  '60e3488a': 'En óptimos, tucatinib + trastuzumab + capecitabina (HER2CLIMB) o T-DXd; en limitados, tratamiento local + la mejor terapia anti-HER2 disponible.',
  '1bcd1fc2': 'Confirmar PD-L1 del caso: si es positivo, quimioterapia + pembrolizumab (KEYNOTE-355) compite con olaparib.'
};

// Ajustes de entorno donde la regla automática no basta (revisión del 2026-11-06).
const ENTORNO_OVERRIDES: Record<string, { entorno: Entorno; why: string }> = {
  ff1c3673: {
    entorno: 'Recursos óptimos',
    why: 'El tema es la elegibilidad para pembrolizumab (KEYNOTE-522): solo tiene sentido donde el pembrolizumab existe.'
  },
  '47557d6a': {
    entorno: 'Ambos',
    why: 'En óptimos, valorar iCDK4/6 adyuvante (monarchE, NATALEE) según el riesgo; en limitados, supresión ovárica + inhibidor de aromatasa.'
  },
  '6d401975': {
    entorno: 'Ambos',
    why: 'En óptimos cambian la estratificación (firma genómica) y el iCDK4/6 adyuvante; en limitados, TC por la cardiopatía.'
  },
  '1d9b9f00': {
    entorno: 'Ambos',
    why: 'La plantilla v7 lista la radiocirugía solo en recursos óptimos; en limitados, la alternativa disponible es la radioterapia convencional. Confirmar si el IOLR la ofrece y ajustar docs/TIERS.md.'
  }
};

// Temas de toxicidad de un fármaco que no existe en limitados: no tienen par en ese entorno.
const TOXICITY_TOPIC = /toxicidad|inmunomediad|hipotiroid|hipofisitis|neumonitis|colitis|hepatitis|eventos? adversos?|grado [1-4]/i;

function suggestEntorno(q: Tier2Piece): { entorno: Entorno; why: string } {
  const override = ENTORNO_OVERRIDES[q.shortId];
  if (override) return override;
  const category = MOVED_TO_C.has(q.shortId) ? 'C' : q.category;
  if (category === 'A') {
    return {
      entorno: 'Recursos limitados',
      why: 'La conducta usa solo la canasta básica; añadir par en óptimos solo si la conducta de guía cambia.'
    };
  }
  if (category === 'B' && TOXICITY_TOPIC.test(q.title)) {
    return {
      entorno: 'Recursos óptimos',
      why: 'Toxicidad de un fármaco que no está disponible en recursos limitados.'
    };
  }
  if (category === 'B') {
    return {
      entorno: 'Ambos',
      why: 'Óptimos con la conducta de guía; limitados con la mejor alternativa sin el recurso de alto costo.'
    };
  }
  return {
    entorno: 'Ambos',
    why: 'Óptimos con el esquema completo de guía; limitados con la alternativa que asumía la pregunta original, reescrita.'
  };
}

function cleanTitle(title: string): string {
  return title
    .replace(/\s*\(?\s*(en\s+)?recursos\s+limitados\s+con\s+pago\s+parcial\s*\)?/gi, '')
    .replace(/\s*\(?\s*(en\s+)?(recursos\s+intermedios|pago\s+parcial)\s*\)?/gi, '')
    .replace(/\s+:/g, ':')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function cell(text: string): string {
  return text.replace(/\|/g, '/').replace(/\n/g, ' ');
}

function main(): void {
  const pieces: Tier2Piece[] = JSON.parse(fs.readFileSync('scratch/all-64-finely-classified.json', 'utf8'));
  const scenarios = ['tn-temprano', 'her2-temprano', 'rh-adyuvante', 'her2-metastasico', 'rh-metastasico', 'tn-metastasico'];

  const rows = pieces.map((q) => ({ q, ...suggestEntorno(q) }));
  const count = (sc: string, e: Entorno) => rows.filter((r) => r.q.scenario === sc && r.entorno === e).length;

  let md = '';
  md += `# Plan del lote nuevo · reemplazo de las preguntas de "pago parcial"\n\n`;
  md += `**Fecha:** 2026-11-06 · **Estado:** propuesta para revisión del Dr. Ramírez · **Sin cambios en la base de datos**\n\n`;
  md += `## Decisión\n\n`;
  md += `Las ${pieces.length} preguntas publicadas con \`tier = 2\` no se reclasifican. Su respuesta correcta, sus distractores y sus explicaciones se escribieron alrededor de la condición de "pago parcial", y la auditoría mostró que cambiar el entorno las vuelve incorrectas o falsas (4 respuestas que cambian en recursos óptimos y 8 explicaciones que quedan falsas). Se usan solo como **temas**: cada una marca un punto de decisión que vale la pena enseñar, y se genera un lote nuevo escrito de origen para cada entorno con \`pipeline/prompts/caso_clinico.v7.md\`.\n\n`;
  md += `El entorno es contexto del caso, no del usuario. No filtra ni condiciona la práctica: el residente o especialista encuentra casos de ambos entornos mezclados, como en la consulta real.\n\n`;
  md += `Las categorías A, B y C de \`2026-11-06-propuesta-reclasificacion.md\` quedan sustituidas por este plan. Siguen vigentes de ese documento la Categoría D (solo texto, con \`edit_and_approve\`) y las secciones de nodos de algoritmo, flashcards y capítulos.\n\n`;

  md += `## Resumen por escenario\n\n`;
  md += `"Ambos" significa un par de casos sobre el mismo perfil clínico: uno en recursos óptimos y otro en recursos limitados.\n\n`;
  md += `| Escenario | Temas | Ambos | Solo óptimos | Solo limitados | Preguntas nuevas |\n|---|:---:|:---:|:---:|:---:|:---:|\n`;
  let totT = 0, totA = 0, totO = 0, totL = 0;
  for (const sc of scenarios) {
    const t = rows.filter((r) => r.q.scenario === sc).length;
    const a = count(sc, 'Ambos'), o = count(sc, 'Recursos óptimos'), l = count(sc, 'Recursos limitados');
    totT += t; totA += a; totO += o; totL += l;
    md += `| \`${sc}\` | ${t} | ${a} | ${o} | ${l} | **${2 * a + o + l}** |\n`;
  }
  md += `| **Total** | **${totT}** | **${totA}** | **${totO}** | **${totL}** | **${2 * totA + totO + totL}** |\n\n`;
  md += `El entorno sugerido sale de una regla automática (categoría de la auditoría y tipo de tema). Es un punto de partida: cámbialo en la tabla donde tu criterio clínico diga otra cosa.\n\n`;

  for (const sc of scenarios) {
    const scRows = rows.filter((r) => r.q.scenario === sc);
    if (scRows.length === 0) continue;
    md += `## \`${sc}\`\n\n`;
    md += `| N.º | Pieza original | Tema | Punto de decisión de la original | Entorno sugerido | Nota |\n|:---:|:---:|---|---|---|---|\n`;
    scRows.forEach((r, i) => {
      const note = [TOPIC_NOTES[r.q.shortId], r.why].filter(Boolean).join(' ');
      md += `| ${i + 1} | \`${r.q.shortId}\` | ${cell(cleanTitle(r.q.title))} | ${cell(r.q.correctOpt.body)} | **${r.entorno}** | ${cell(note)} |\n`;
    });
    md += `\n`;
  }

  md += `## Cómo se ejecuta\n\n`;
  md += `1. **Revisión de este plan:** el Dr. Ramírez confirma o cambia el entorno de cada tema.\n`;
  md += `2. **Redacción:** cada tema se escribe con \`caso_clinico.v7.md\` en el entorno indicado; en "Ambos", como par calibrado sobre el mismo perfil clínico (regla de distribución 1 de la plantilla). El texto de la pregunta original no se reutiliza: solo el punto de decisión.\n`;
  md += `3. **Verificación y revisión:** el lote nuevo pasa por \`pipeline verify\` y la mesa de revisión como cualquier otro lote.\n`;
  md += `4. **Retiro de las originales:** solo cuando el reemplazo de un tema está publicado, la pieza original se retira con un veredicto \`reject\` (nota: "Retirada por el modelo de dos entornos; reemplazada por <id nuevo>"). Así ningún escenario queda con huecos.\n`;
  md += `5. **Cierre:** cuando no quede ninguna pregunta activa con \`tier = 2\`, se añade la restricción CHECK que lo impida.\n`;

  const outDir = path.resolve('docs/review/entornos');
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, '2026-11-06-plan-lote-nuevo.md');
  fs.writeFileSync(outPath, md, 'utf8');
  console.log(`Plan generado en ${outPath} (${rows.length} temas, ${2 * totA + totO + totL} preguntas nuevas)`);
}

main();
