import { createPipelineSupabaseClient } from '../src/db/supabaseClient';

const supabase = createPipelineSupabaseClient();

interface ModifiedItem {
  id: string;
  scenario: string;
  whatChanged: string;
  reason: string;
}

const MODIFIED_ITEMS: ModifiedItem[] = [
  // 6 piezas de fix-rh-her2neg-metastasico.ts
  {
    id: '2e17da74-c946-4120-853d-5b02e56c3220',
    scenario: 'rh-her2neg-metastasico',
    whatChanged: 'Actualización de viñeta, vignette_data (RE 90%, RP 75%, Ki-67 12%), molecular_subtypes (luminal_a) y justificación',
    reason: 'Corrección de consistencia clínica para 1L con ribociclib + letrozol (MONALEESA-2) en Tier 1'
  },
  {
    id: 'a0892522-2d90-4818-9973-379d479a202d',
    scenario: 'rh-her2neg-metastasico',
    whatChanged: 'Actualización de viñeta clínica, vignette_data, molecular_subtypes y justificación',
    reason: 'Corrección de elegibilidad genómica (mutación AKT1 E17K en ctDNA para CAPItello-291) en Tier 1'
  },
  {
    id: '655fa8a1-39b5-4179-b60f-95ca1da0206a',
    scenario: 'rh-her2neg-metastasico',
    whatChanged: 'Actualización de viñeta, vignette_data, molecular_subtypes y justificación',
    reason: 'Ajuste de primera línea en Tier 2 (CDK4/6i disponible según TIERS.md)'
  },
  {
    id: 'b8799861-9843-4e0d-ada7-2a8df22b0ac7',
    scenario: 'rh-her2neg-metastasico',
    whatChanged: 'Título, viñeta, vignette_data (Ki-67 28%), molecular_subtypes (luminal_b_her2neg) y justificación',
    reason: 'Diferenciación biológica para evitar near_duplicate con 655fa8a1'
  },
  {
    id: '6e237a2e-6d89-4668-84c0-1b2d754c4223',
    scenario: 'rh-her2neg-metastasico',
    whatChanged: 'Viñeta, vignette_data, molecular_subtypes y justificación',
    reason: 'Adecuación estricta a Tier 3 esencial (sin CDK4/6i, monoterapia endocrina)'
  },
  {
    id: 'd77b9490-02fe-40d3-96de-895fea346074',
    scenario: 'rh-her2neg-metastasico',
    whatChanged: 'Viñeta, vignette_data, molecular_subtypes y justificación',
    reason: 'Segunda línea en Tier 3 con everolimus + exemestano (BOLERO-2)'
  },

  // 10 piezas de fix-rh-her2neg-temprano.ts
  {
    id: '51332823-68f2-4b30-a8e2-8df298f263f4',
    scenario: 'rh-her2neg-temprano',
    whatChanged: 'Justificación general y explicación de la opción C',
    reason: 'Cifras exactas del abstract de NATALEE (HR 0.75; IC 95% 0.62 a 0.91; P=0.003) a 3 años en Tier 1'
  },
  {
    id: '99228071-9fb4-4166-a729-e3a3fe6fd2ec',
    scenario: 'rh-her2neg-temprano',
    whatChanged: 'Justificación general y explicación de la opción D',
    reason: 'Cifras exactas del abstract de USOR 9735 (HR 0.74 DFS, HR 0.69 OS a 7 años)'
  },
  {
    id: '8baf43ff-d56e-40fb-b47a-d9e1a3eca73a',
    scenario: 'rh-her2neg-temprano',
    whatChanged: 'Viñeta, vignette_data, molecular_subtypes y justificación',
    reason: 'Ajuste de OFS + exemestano en premenopáusica según análisis conjunto SOFT/TEXT en Tier 2'
  },
  {
    id: 'bdf226d4-ce1c-4845-9d3d-f9d91e63651d',
    scenario: 'rh-her2neg-temprano',
    whatChanged: 'Viñeta, vignette_data y justificación general',
    reason: 'Criterios de alto riesgo ganglionar (≥4 ganglios) y cifras de monarchE a 2 años en Tier 2'
  },
  {
    id: '2a2f6684-cc7f-43de-b13e-e83031233118',
    scenario: 'rh-her2neg-temprano',
    whatChanged: 'Viñeta y justificación general',
    reason: 'Premenopáusica pT3 pN1a de muy alto riesgo: combinación OFS + IA + abemaciclib en Tier 2'
  },
  {
    id: '5bb47ef8-8a8e-466c-b1c9-c883e72d15e4',
    scenario: 'rh-her2neg-temprano',
    whatChanged: 'Justificación general',
    reason: 'Cifras exactas del abstract de RxPONDER en posmenopáusicas (HR 1.02; IC 95% 0.82 a 1.26; P=0.89)'
  },
  {
    id: '627663dd-5f34-45e0-9fa2-81553b3013b4',
    scenario: 'rh-her2neg-temprano',
    whatChanged: 'Título, viñeta, vignette_data y justificación',
    reason: 'Premenopáusica pT2 pN0 Luminal A: tamoxifeno 20 mg adyuvante en Tier 3 esencial'
  },
  {
    id: '9351d139-91e1-4274-8fa0-7163a676fd1c',
    scenario: 'rh-her2neg-temprano',
    whatChanged: 'Título, viñeta, vignette_data y justificación',
    reason: 'Manejo en posmenopáusica con osteopenia y bifosfonato adyuvante (ácido zoledrónico) en Tier 3'
  },
  {
    id: '961e5631-c7b0-4a7d-98c9-dacd6b3cd302',
    scenario: 'rh-her2neg-temprano',
    whatChanged: 'Título, viñeta, vignette_data y justificación',
    reason: 'Quimioterapia adyuvante no antracíclica (TC x 4) por disfunción ventricular (FEVI 44%) en Tier 3'
  },
  {
    id: 'c499df68-a636-420c-8557-e4b0cff0fde7',
    scenario: 'rh-her2neg-temprano',
    whatChanged: 'Título, viñeta, vignette_data, molecular_subtypes y justificación',
    reason: 'Contraindicación tromboembólica mayor a tamoxifeno: ooforectomía/análogo + IA en Tier 3'
  },

  // 1 pieza en rh-her2neg-metastasico
  {
    id: '48137d09-75a1-4ba3-aa83-60ea58baed5e',
    scenario: 'rh-her2neg-metastasico',
    whatChanged: 'Ajuste de viñeta y justificación para SOLAR-1 / INAVO120',
    reason: 'Segunda línea con inhibidor de PI3K (alpelisib/inavolisib) + fulvestrant en Tier 1'
  }
];

async function main() {
  console.log('=== TRAZABILIDAD OLA 2: MODELOS Y EVENTOS RETROACTIVOS ===\n');

  // 1. Análisis de modelos en generation_jobs
  const { data: allJobs } = await supabase
    .from('generation_jobs')
    .select('id, model, prompt_version, prompt_key, created_at, status')
    .order('created_at', { ascending: false });

  const modelCounts: Record<string, number> = {};
  for (const j of allJobs || []) {
    const m = j.model || 'sin_modelo';
    modelCounts[m] = (modelCounts[m] || 0) + 1;
  }

  console.log('--- Modelos efectivos en generation_jobs ---');
  for (const [m, count] of Object.entries(modelCounts)) {
    console.log(`  - ${m}: ${count} jobs`);
  }

  // Identificar preguntas vinculadas a gemini-3.5-flash-lite
  const { data: liteQuestions } = await supabase
    .from('questions')
    .select('id, title, stem, tier, scenario_id, generation_job_id, generation_jobs!inner(model)')
    .like('generation_jobs.model', '%lite%');

  console.log(`\n--- Preguntas generadas con modelo lite (${liteQuestions?.length || 0} encontradas) ---`);
  for (const q of liteQuestions || []) {
    console.log(`  - [${q.id.slice(0, 8)}] Tier ${q.tier} | ${(q.title || q.stem || '').slice(0, 60)}...`);
  }

  // 2. Registro de review_events retroactivos
  console.log(`\n--- Registrando review_events retroactivos para las ${MODIFIED_ITEMS.length} piezas ---`);
  let insertedCount = 0;
  let alreadyExistCount = 0;

  for (const item of MODIFIED_ITEMS) {
    const { data: q } = await supabase
      .from('questions')
      .select('id, version, status')
      .eq('id', item.id)
      .maybeSingle();

    if (!q) {
      console.warn(`  [!] Pregunta ${item.id} no encontrada en la BD.`);
      continue;
    }

    // Verificar si ya tiene un evento de trazabilidad retroactivo registrado
    const { data: existing } = await supabase
      .from('review_events')
      .select('id')
      .eq('entity_id', item.id)
      .like('note', '%[Trazabilidad retroactiva SQL/fix script]%')
      .maybeSingle();

    if (existing) {
      alreadyExistCount++;
      continue;
    }

    const note = `[Trazabilidad retroactiva SQL/fix script] Modificación técnica/clínica fuera de flujo formal. ${item.whatChanged}. Motivo: ${item.reason}.`;

    const { error: insErr } = await supabase.from('review_events').insert({
      entity_type: 'questions',
      entity_id: item.id,
      version: q.version,
      from_status: q.status,
      to_status: q.status,
      actor: null,
      actor_type: 'system',
      note
    });

    if (insErr) {
      console.error(`  [!] Error insertando review_event para ${item.id}:`, insErr.message);
    } else {
      insertedCount++;
    }
  }

  console.log(`\nResultado de trazabilidad:`);
  console.log(`  - Nuevos review_events insertados: ${insertedCount}`);
  console.log(`  - Eventos previamente existentes: ${alreadyExistCount}`);
  console.log(`  - Total piezas rastreadas:        ${MODIFIED_ITEMS.length}`);
}

main().catch(console.error);
