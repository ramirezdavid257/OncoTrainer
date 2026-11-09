import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

const config = loadPipelineConfig();
const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey || config.supabaseAnonKey || '');

async function fetchAll(table: string, select = '*') {
  let all: any[] = [];
  let from = 0;
  const batchSize = 1000;
  while (true) {
    const { data, error } = await supabase
      .from(table)
      .select(select)
      .range(from, from + batchSize - 1)
      .order('id', { ascending: true });
    if (error) throw error;
    if (!data || data.length === 0) break;
    all = all.concat(data);
    if (data.length < batchSize) break;
    from += batchSize;
  }
  return all;
}

async function main() {
  const [questions, events] = await Promise.all([
    fetchAll('questions', 'id, version, status, tier, title, scenario_id, created_at'),
    fetchAll('review_events', 'id, entity_type, entity_id, version, from_status, to_status, actor_type, note, created_at')
  ]);

  const qEvents = events
    .filter((e: any) => e.entity_type === 'questions')
    .sort((a: any, b: any) => a.id - b.id);

  console.log(`Preguntas: ${questions.length}, Eventos: ${qEvents.length}`);

  // Función para obtener el estado al corte de un event_id máximo (o timestamp)
  function getPublishedPiecesAtEvent(maxEventId: number) {
    // Mapa: entity_id -> { version, status, lastEventId }
    // Ojo: una entity puede tener múltiples versiones.
    // Queremos saber cuáles piezas tenían una versión con status = 'published' en ese momento.
    // Además, rastreamos el linaje de reemplazo si hay notas de "Reemplazada por vX (UUID)".
    const versionStatus = new Map<string, { status: string; lastEventId: number; tier?: number; title?: string }>();
    
    for (const e of qEvents) {
      if (e.id > maxEventId) break;
      const key = `${e.entity_id}::${e.version}`;
      versionStatus.set(key, { status: e.to_status, lastEventId: e.id });
    }

    // Encontrar la versión más reciente conocida para cada entity_id hasta ese corte
    const entityLatestVersion = new Map<string, number>();
    for (const [key, val] of versionStatus.entries()) {
      const [entityId, vStr] = key.split('::');
      const v = parseInt(vStr, 10);
      const curMax = entityLatestVersion.get(entityId) || 0;
      if (v > curMax) {
        entityLatestVersion.set(entityId, v);
      }
    }

    // Piezas cuyo latest version hasta maxEventId es 'published'
    const publishedAtCutoff = new Map<string, { version: number; tier?: number; title?: string }>();
    for (const [entityId, v] of entityLatestVersion.entries()) {
      const st = versionStatus.get(`${entityId}::${v}`);
      if (st && st.status === 'published') {
        const qRow = questions.find((q: any) => q.id === entityId && q.version === v);
        publishedAtCutoff.set(entityId, { version: v, tier: qRow?.tier, title: qRow?.title });
      }
    }

    return publishedAtCutoff;
  }

  // Corte 2026-11-06 (evento 4353)
  const publishedAt20261106 = getPublishedPiecesAtEvent(4353);
  console.log(`\n=== Publicadas al cierre del 2026-11-06 (evento <= 4353) ===`);
  console.log(`Total: ${publishedAt20261106.size}`);

  // Corte hoy (todos los eventos)
  const lastEventId = qEvents[qEvents.length - 1].id;
  const publishedToday = getPublishedPiecesAtEvent(lastEventId);
  console.log(`\n=== Publicadas hoy (evento <= ${lastEventId}) ===`);
  console.log(`Total: ${publishedToday.size}`);

  // Comparar con questions table directamente
  // En questions table: las versiones vigentes published
  const byId = new Map<string, any>();
  for (const q of questions) {
    if (!byId.has(q.id) || byId.get(q.id).version < q.version) {
      byId.set(q.id, q);
    }
  }
  const publishedInDbToday = Array.from(byId.values()).filter(q => q.status === 'published');
  console.log(`Publicadas según questions.status = 'published' vigente hoy: ${publishedInDbToday.length}`);

  // Verificar si publishedAt20261106 tiene 236 piezas
  console.log(`\n¿publishedAt20261106 tiene 236? ${publishedAt20261106.size === 236} (tiene ${publishedAt20261106.size})`);
}

main().catch(console.error);
