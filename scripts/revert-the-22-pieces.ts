import { getAuthenticatedCoordinatorClient } from '../pipeline/src/review/verdictApplier.js';

interface ReversionTarget {
  id: string;
  shortId: string;
  origPrefix: string;
  scenario: string;
  targetStatus: 'changes_requested' | 'rejected' | 'auto_verified';
  note: string;
}

const TARGETS: ReversionTarget[] = [
  // 12 pieces from changes_requested
  {
    id: 'ff4c64f0-1b48-4960-b21e-e5832b5f7c14',
    shortId: 'ff4c64f0',
    origPrefix: '34cee02a',
    scenario: 'tn-metastasico',
    targetStatus: 'changes_requested',
    note: 'reversión: publicada por error en cambio de nomenclatura\n\n[Instrucciones del coordinador IA]:\nEribulina no está disponible en Tier 3: la correcta debe ser capecitabina o vinorelbina. Usa solo recursos disponibles en el Tier del caso según docs/TIERS.md; la viñeta, la justificación general y las de cada opción deben describir la misma paciente.'
  },
  {
    id: 'e7714cac-ecbc-4599-a2f4-f1c5602430c7',
    shortId: 'e7714cac',
    origPrefix: '4ad2ad42',
    scenario: 'tn-metastasico',
    targetStatus: 'changes_requested',
    note: 'reversión: publicada por error en cambio de nomenclatura\n\n[Instrucciones del coordinador IA]:\nEribulina no está disponible en Tier 3: la correcta debe usar vinorelbina (u otro agente de Tier 3 no usado antes). Usa solo recursos disponibles en el Tier del caso según docs/TIERS.md; la viñeta, la justificación general y las de cada opción deben describir la misma paciente.'
  },
  {
    id: '293b1adf-2cde-49f4-85c2-8990fe9f6e55',
    shortId: '293b1adf',
    origPrefix: '3c5e9fc2',
    scenario: 'rh-metastasico',
    targetStatus: 'changes_requested',
    note: 'reversión: publicada por error en cambio de nomenclatura\n\n[Instrucciones del coordinador IA]:\nError de ficha técnica: con neutropenia grado 3 en el día 15 de los ciclos 1-2 de palbociclib se continúa la dosis actual y se repite el hemograma el día 22; la interrupción corresponde al día 1. Ubicar el hallazgo en el día 1 de un ciclo o cambiar la correcta. Mantén el Tier del caso según docs/TIERS.md; toda cifra de un ensayo debe figurar literalmente en su abstract_snapshot; la viñeta, la justificación general y las justificaciones de cada opción deben describir la misma paciente (edad, estado menopáusico, TNM, Ki-67).'
  },
  {
    id: 'c5500f3c-fdec-4201-ba78-e50478338dba',
    shortId: 'c5500f3c',
    origPrefix: '1485f471',
    scenario: 'rh-adyuvante',
    targetStatus: 'changes_requested',
    note: 'reversión: publicada por error en cambio de nomenclatura\n\n[Instrucciones del coordinador IA]:\nDos respuestas defendibles: supresión ovárica + tamoxifeno (correcta) y supresión ovárica + exemestano (distractor D) para pN1 premenopáusica. Reemplazar el distractor D o definir un riesgo en que solo una sea la mejor. Mantén el Tier del caso según docs/TIERS.md; toda cifra de un ensayo debe figurar literalmente en su abstract_snapshot; la viñeta, la justificación general y las justificaciones de cada opción deben describir la misma paciente (edad, estado menopáusico, TNM, Ki-67).'
  },
  {
    id: '1a7ed325-7620-4349-b15e-b57eb3f136f4',
    shortId: '1a7ed325',
    origPrefix: '2a2f6684',
    scenario: 'rh-adyuvante',
    targetStatus: 'changes_requested',
    note: 'reversión: publicada por error en cambio de nomenclatura\n\n[Instrucciones del coordinador IA]:\nLa justificación describe enfermedad residual ypN1 y Ki-67 35%; la viñeta es adyuvancia pT3 pN1a con Ki-67 28%. Alinear la justificación con la viñeta. Mantén el Tier del caso según docs/TIERS.md; toda cifra de un ensayo debe figurar literalmente en su abstract_snapshot; la viñeta, la justificación general y las justificaciones de cada opción deben describir la misma paciente (edad, estado menopáusico, TNM, Ki-67).'
  },
  {
    id: '4b4bbd2d-1f9e-4aa7-978e-a676845e9a1e',
    shortId: '4b4bbd2d',
    origPrefix: '627663dd',
    scenario: 'rh-adyuvante',
    targetStatus: 'changes_requested',
    note: 'reversión: publicada por error en cambio de nomenclatura\n\n[Instrucciones del coordinador IA]:\nPremenopáusica pT2 pN0 Luminal A: tamoxifeno 20 mg adyuvante en Tier 3 esencial.'
  },
  {
    id: 'c14f7e69-3e99-46ce-a896-257712ee9341',
    shortId: 'c14f7e69',
    origPrefix: '99228071',
    scenario: 'rh-adyuvante',
    targetStatus: 'changes_requested',
    note: 'reversión: publicada por error en cambio de nomenclatura\n\n[Instrucciones del coordinador IA]:\nCifras exactas del abstract de USOR 9735 (HR 0.74 DFS, HR 0.69 OS a 7 años).'
  },
  {
    id: 'c63296d3-95c4-4888-ae5c-5cc45c4171e0',
    shortId: 'c63296d3',
    origPrefix: 'a66bc9cd',
    scenario: 'rh-adyuvante',
    targetStatus: 'changes_requested',
    note: 'reversión: publicada por error en cambio de nomenclatura\n\n[Instrucciones del coordinador IA]:\nError de elegibilidad: en OlympiA las pacientes RH+ tras neoadyuvancia requerían enfermedad residual y puntaje CPS+EG ≥3; con pCR (ypT0 ypN0) olaparib no está indicado. O la correcta pasa a supresión ovárica + terapia endocrina, o la viñeta describe enfermedad residual con CPS+EG ≥3. Mantén el Tier del caso según docs/TIERS.md; toda cifra de un ensayo debe figurar literalmente en su abstract_snapshot; la viñeta, la justificación general y las justificaciones de cada opción deben describir la misma paciente (edad, estado menopáusico, TNM, Ki-67).'
  },
  {
    id: '2aced0ba-6d60-4e7e-9f64-80b200454298',
    shortId: '2aced0ba',
    origPrefix: 'c499df68',
    scenario: 'rh-adyuvante',
    targetStatus: 'changes_requested',
    note: 'reversión: publicada por error en cambio de nomenclatura\n\n[Instrucciones del coordinador IA]:\nContraindicación tromboembólica mayor a tamoxifeno: ooforectomía/análogo + IA en Tier 3.'
  },
  {
    id: '49209cac-1fa3-4688-8ae5-f4de4d0d6995',
    shortId: '49209cac',
    origPrefix: 'd26c84b2',
    scenario: 'rh-adyuvante',
    targetStatus: 'changes_requested',
    note: 'reversión: publicada por error en cambio de nomenclatura\n\n[Instrucciones del coordinador IA]:\nError de dosis: en NATALEE el ribociclib adyuvante es 400 mg/día (3 semanas sí, 1 no) por 3 años; 600 mg es la dosis metastásica. La opción correcta debe ser 400 mg y la de 600 mg, un distractor explicado. Mantén el Tier del caso según docs/TIERS.md; toda cifra de un ensayo debe figurar literalmente en su abstract_snapshot; la viñeta, la justificación general y las justificaciones de cada opción deben describir la misma paciente (edad, estado menopáusico, TNM, Ki-67).'
  },
  {
    id: 'ba7439ec-71de-4b14-9c36-e1264295864c',
    shortId: 'ba7439ec',
    origPrefix: 'eadbbe1d',
    scenario: 'rh-adyuvante',
    targetStatus: 'changes_requested',
    note: 'reversión: publicada por error en cambio de nomenclatura\n\n[Instrucciones del coordinador IA]:\nError de evidencia: en RxPONDER las premenopáusicas con 1-3 ganglios y RS ≤25 SÍ obtuvieron beneficio de la quimioterapia. La correcta debe ser quimioterapia seguida de terapia endocrina (con supresión ovárica), o bien reescribir el caso como posmenopáusica, donde la terapia endocrina sola es correcta. Mantén el Tier del caso según docs/TIERS.md; toda cifra de un ensayo debe figurar literalmente en su abstract_snapshot; la viñeta, la justificación general y las justificaciones de cada opción deben describir la misma paciente (edad, estado menopáusico, TNM, Ki-67).'
  },
  {
    id: '54dc31a1-c651-4876-be30-b7d90ac7d18f',
    shortId: '54dc31a1',
    origPrefix: '4aedff40',
    scenario: 'her2-metastasico',
    targetStatus: 'changes_requested',
    note: 'reversión: publicada por error en cambio de nomenclatura\n\n[Instrucciones del coordinador IA]:\nLa viñeta describe una primera línea con pertuzumab, que no existe en Tier 2. Cambiarla a docetaxel + trastuzumab; la conducta correcta (lapatinib + capecitabina) puede mantenerse. Usa solo recursos disponibles en el Tier del caso según docs/TIERS.md; la viñeta, la justificación general y las de cada opción deben describir la misma paciente.'
  },

  // 7 pieces returning to rejected
  {
    id: 'a76804b3-7d34-42d6-af45-e0d6b0439a80',
    shortId: 'a76804b3',
    origPrefix: '3dcbec1f',
    scenario: 'tn-metastasico',
    targetStatus: 'rejected',
    note: 'reversión: publicada por error en cambio de nomenclatura: duplicado rechazado por el coordinador (3dcbec1f).'
  },
  {
    id: 'bcbbec5d-2338-4916-8cbe-83aefe00580f',
    shortId: 'bcbbec5d',
    origPrefix: '807041e5',
    scenario: 'tn-metastasico',
    targetStatus: 'rejected',
    note: 'reversión: publicada por error en cambio de nomenclatura: duplicado rechazado por el coordinador (807041e5).'
  },
  {
    id: '3d76ab3d-f69b-4b65-ba1b-82b978675b48',
    shortId: '3d76ab3d',
    origPrefix: '8db7163d',
    scenario: 'tn-metastasico',
    targetStatus: 'rejected',
    note: 'reversión: publicada por error en cambio de nomenclatura: rechazado por el coordinador (8db7163d).'
  },
  {
    id: '5a4d6e53-6768-4e0b-ae15-37009aeeaba6',
    shortId: '5a4d6e53',
    origPrefix: '987582da',
    scenario: 'tn-metastasico',
    targetStatus: 'rejected',
    note: 'reversión: publicada por error en cambio de nomenclatura: duplicado rechazado por el coordinador (987582da).'
  },
  {
    id: '899577aa-014e-4232-963a-1d1d3cd53e6d',
    shortId: '899577aa',
    origPrefix: 'c0653243',
    scenario: 'tn-metastasico',
    targetStatus: 'rejected',
    note: 'reversión: publicada por error en cambio de nomenclatura: duplicado rechazado por el coordinador (c0653243).'
  },
  {
    id: '3bd0aa33-8355-4fef-9abe-6875cf9c205a',
    shortId: '3bd0aa33',
    origPrefix: 'eb7bfcff',
    scenario: 'tn-metastasico',
    targetStatus: 'rejected',
    note: 'reversión: publicada por error en cambio de nomenclatura: duplicado rechazado por el coordinador (eb7bfcff).'
  },
  {
    id: '7947d5a1-9742-406e-807f-6d3d044cfb8a',
    shortId: '7947d5a1',
    origPrefix: 'e8eb7db0',
    scenario: 'rh-metastasico',
    targetStatus: 'rejected',
    note: 'reversión: publicada por error en cambio de nomenclatura: rechazado por el coordinador (e8eb7db0).'
  },

  // 3 pieces returning to auto_verified
  {
    id: '15953151-d97a-4052-8ce1-4e162d4cd932',
    shortId: '15953151',
    origPrefix: '723d9c9f',
    scenario: 'tn-metastasico',
    targetStatus: 'auto_verified',
    note: 'reversión: publicada por error en cambio de nomenclatura; retorna a auto_verified pendiente de revisión del coordinador.'
  },
  {
    id: '687ecd79-af06-4f8e-ab09-8e1fe3a718b0',
    shortId: '687ecd79',
    origPrefix: '047b6344',
    scenario: 'tn-temprano',
    targetStatus: 'auto_verified',
    note: 'reversión: publicada por error en cambio de nomenclatura; retorna a auto_verified pendiente de revisión del coordinador.'
  },
  {
    id: 'cf5b8b2c-c562-4b05-9173-54f565034a8e',
    shortId: 'cf5b8b2c',
    origPrefix: 'a63b0f7b',
    scenario: 'rh-metastasico',
    targetStatus: 'auto_verified',
    note: 'reversión: publicada por error en cambio de nomenclatura; retorna a auto_verified pendiente de revisión del coordinador.'
  }
];

async function main() {
  const isDryRun = process.argv.includes('--dry-run');
  console.log(`=== REVERSIÓN DE LAS 22 PIEZAS PUBLICADAS INDEBIDAMENTE (${isDryRun ? 'DRY-RUN' : 'EJECUCIÓN REAL'}) ===\n`);

  const supabase = await getAuthenticatedCoordinatorClient();
  const { data: userRes } = await supabase.auth.getUser();
  const coordinatorUserId = userRes.user?.id;
  console.log(`Autenticado como Coordinador IA: ${userRes.user?.email} (ID: ${coordinatorUserId})`);

  // Pre-verificar que las 22 existen y están actualmente en 'published'
  const ids = TARGETS.map((t) => t.id);
  const { data: dbQuestions, error: qErr } = await supabase
    .from('questions')
    .select('id, version, status, scenario_id')
    .in('id', ids);

  if (qErr || !dbQuestions) {
    throw new Error(`Error consultando preguntas en BD: ${qErr?.message}`);
  }

  console.log(`Consultadas ${dbQuestions.length} de las 22 piezas.`);
  const qMap = new Map(dbQuestions.map((q) => [q.id, q]));

  for (const t of TARGETS) {
    const q = qMap.get(t.id);
    if (!q) {
      throw new Error(`Pieza no encontrada en BD: ${t.id} (${t.shortId})`);
    }
    if (q.status !== 'published') {
      console.warn(`[WARN] Pieza ${t.id} (${t.shortId}) no está en 'published' (estado actual: '${q.status}')`);
    }
  }

  if (isDryRun) {
    console.log('\n[DRY RUN] Validación exitosa para las 22 piezas. No se aplicaron cambios.');
    TARGETS.forEach((t, idx) => {
      console.log(`  ${idx + 1}. [${t.shortId}] -> ${t.targetStatus} (${t.scenario})`);
    });
    return;
  }

  // Aplicar reversión real
  let appliedCount = 0;
  for (let i = 0; i < TARGETS.length; i++) {
    const t = TARGETS[i];
    const q = qMap.get(t.id)!;
    console.log(`[${i + 1}/${TARGETS.length}] Revirtiendo ${t.shortId} (${t.id}) de 'published' a '${t.targetStatus}'...`);

    const { error: updErr } = await supabase
      .from('questions')
      .update({
        status: t.targetStatus,
        review_note: t.note
      })
      .eq('id', t.id);

    if (updErr) {
      throw new Error(`Error actualizando pregunta ${t.id}: ${updErr.message}`);
    }

    // Insertar review_event explícito si el trigger no capturó o para garantizar consistencia
    await supabase.from('review_events').insert({
      entity_type: 'questions',
      entity_id: t.id,
      version: q.version,
      from_status: 'published',
      to_status: t.targetStatus,
      actor: coordinatorUserId,
      note: t.note
    });

    appliedCount++;
  }

  console.log(`\nReversión completada con éxito: ${appliedCount} piezas revertidas a su estado previo.`);

  // Verificación post-reversión:
  const { data: pubRemaining } = await supabase.from('questions_public').select('id');
  console.log(`\n=== VERIFICACIÓN FINAL ===`);
  console.log(`Preguntas en questions_public ahora: ${pubRemaining?.length}`);

  const stillInPublic = TARGETS.filter(t => (pubRemaining || []).some(qp => qp.id === t.id));
  console.log(`Piezas de las 22 aún presentes en questions_public: ${stillInPublic.length}`);
  if (stillInPublic.length > 0) {
    console.error('ERROR: Algunas piezas revertidas aún aparecen en questions_public!', stillInPublic);
  } else {
    console.log('CONFIRMADO: Ninguna de las 22 piezas está en questions_public.');
  }
}

main().catch(console.error);
