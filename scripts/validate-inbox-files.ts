import fs from 'fs';
import path from 'path';
import { validateAgainstSchema } from '../pipeline/src/validate/schemaValidator';

function main() {
  // 1. Validar Capítulos
  const chSchemaPath = path.resolve('pipeline/schemas/capitulo_ruta.schema.json');
  const chapters = JSON.parse(fs.readFileSync('pipeline/inbox/rh-her2neg-temprano/04-capitulos.json', 'utf8'));

  let allValid = true;
  console.log(`--- VALIDANDO CAPÍTULOS (${chapters.length}) ---`);
  for (let i = 0; i < chapters.length; i++) {
    const res = validateAgainstSchema(chSchemaPath, chapters[i]);
    if (!res.valid) {
      console.error(`Error in chapter ${i + 1}:`, res.errors);
      allValid = false;
    } else {
      console.log(`Chapter ${i + 1} (${chapters[i].title}): VALID`);
    }
  }

  // 2. Validar Nodos
  const nodeSchemaPath = path.resolve('pipeline/schemas/nodo_algoritmo.schema.json');
  const nodes = JSON.parse(fs.readFileSync('pipeline/inbox/rh-her2neg-temprano/05-nodos.json', 'utf8'));

  console.log(`\n--- VALIDANDO NODOS (${nodes.length}) ---`);
  for (let i = 0; i < nodes.length; i++) {
    const res = validateAgainstSchema(nodeSchemaPath, nodes[i]);
    if (!res.valid) {
      console.error(`Error in node ${i + 1} (${nodes[i].title}):`, res.errors);
      allValid = false;
    } else {
      console.log(`Node ${i + 1} [sort ${nodes[i].sort}] (${nodes[i].title.slice(0, 40)}...): VALID`);
    }
  }

  // 3. Validar Aristas
  const edgeSchemaPath = path.resolve('pipeline/schemas/arista_algoritmo.schema.json');
  const edges = JSON.parse(fs.readFileSync('pipeline/inbox/rh-her2neg-temprano/06-aristas.json', 'utf8'));

  console.log(`\n--- VALIDANDO ARISTAS (${edges.length}) ---`);
  for (let i = 0; i < edges.length; i++) {
    const res = validateAgainstSchema(edgeSchemaPath, edges[i]);
    if (!res.valid) {
      console.error(`Error in edge ${i + 1}:`, res.errors);
      allValid = false;
    } else {
      console.log(`Edge ${i + 1} [sort ${edges[i].sort}] (${edges[i].label}): VALID`);
    }
  }

  if (allValid) {
    console.log('\n>>> TODOS LOS ARCHIVOS FUENTE SON 100% VÁLIDOS SEGÚN SUS ESQUEMAS JSON <<<');
  } else {
    process.exit(1);
  }
}

main();
