import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient';
import fs from 'fs';

async function exportChapter5AndAlgorithm() {
  const supabase = createPipelineSupabaseClient();

  // 1. Exportar Capítulo 5
  const { data: rc, error: rcErr } = await supabase
    .from('route_chapters')
    .select('*')
    .eq('status', 'published')
    .ilike('title', '%KATHERINE%')
    .single();

  if (rcErr || !rc) {
    console.error('Error fetching chapter 5:', rcErr);
  } else {
    const rcMd = `# Capítulo 5 Publicado · HER2+ Temprano (v${rc.version})

- **ID:** \`${rc.id}\`
- **Título:** ${rc.title}
- **Estado:** \`${rc.status}\`
- **Versión:** v${rc.version}
- **Tiempo de lectura estimado:** ${rc.reading_minutes} min
- **Fecha de publicación:** ${rc.published_at || new Date().toISOString()}

---

## Cambio de Paradigma

${rc.paradigm_shift}

---

## Narrativa Clínica

${rc.narrative}
`;
    fs.writeFileSync('docs/review/her2-temprano/2026-11-08-capitulo-5-publicado.md', rcMd, 'utf8');
    console.log('Guardado docs/review/her2-temprano/2026-11-08-capitulo-5-publicado.md');
  }

  // 2. Exportar lista de tier_notes de los 13 nodos del algoritmo
  const { data: nodes, error: nErr } = await supabase
    .from('algorithm_nodes')
    .select('*')
    .eq('status', 'published')
    .order('sort');

  if (nErr || !nodes) {
    console.error('Error fetching nodes:', nErr);
  } else {
    let algoMd = `# Algoritmo Clínico Publicado · HER2+ Temprano (Modelo de Dos Entornos)

- **Escenario:** HER2+ temprano: neoadyuvancia y adyuvancia
- **Estado:** \`published\`
- **Fecha de exporte:** 2026-11-08
- **Nodos:** ${nodes.length} nodos publicados

---

## Lista de Nodos y Consideraciones de Entorno (\`tier_note\`)

| Sort | ID | Tipo | Kicker | Título | Entornos (\`tiers\`) | Consideración de Entorno (\`tier_note\`) |
|---|---|---|---|---|---|---|
`;

    for (const n of nodes) {
      const tiersStr = Array.isArray(n.tiers) ? n.tiers.join(', ') : String(n.tiers);
      algoMd += `| ${n.sort} | \`${n.id.slice(0, 8)}\` | \`${n.kind}\` | ${n.kicker || '-'} | **${n.title}** | [${tiersStr}] | ${n.tier_note || '-'} |\n`;
    }

    fs.writeFileSync('docs/review/her2-temprano/2026-11-08-algoritmo-publicado.md', algoMd, 'utf8');
    console.log('Guardado docs/review/her2-temprano/2026-11-08-algoritmo-publicado.md');
  }
}

exportChapter5AndAlgorithm();
