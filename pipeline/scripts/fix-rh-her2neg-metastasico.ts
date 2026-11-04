import { createPipelineSupabaseClient } from '../src/db/supabaseClient';

const supabase = createPipelineSupabaseClient();

async function main() {
  console.log('--- Corrigiendo los 6 casos de rh-metastasico ---');

  // 1. 2e17da74 (Tier 1, MONALEESA-2)
  await supabase
    .from('questions')
    .update({
      vignette: 'Contexto: Recursos Nivel 1 (Tier 1). Una paciente de 62 años, posmenopáusica, consulta por dolor óseo lumbar persistente. Los estudios de imagen de estadificación revelan múltiples metástasis óseas en columna y pelvis, y un nódulo hepático de 1.8 cm en segmento VI, sin evidencia de crisis visceral. La biopsia hepática guiada por ecografía confirma adenocarcinoma con receptores de estrógeno positivos (90%), receptores de progesterona positivos (75%), HER2 negativo (IHC 0) y Ki-67 del 12%. Presenta ECOG 1, con función renal y hepática conservadas. Se planifica el tratamiento sistémico de primera línea en un hospital con disponibilidad completa de fármacos.',
      vignette_data: {
        age: 62,
        re_pct: 90,
        rp_pct: 75,
        ki67_pct: 12,
        her2_status: 'negative'
      },
      molecular_subtypes: ['luminal_a'],
      rationale: 'El estándar de primera línea para el cáncer de mama metastásico receptor hormonal positivo y HER2 negativo (RH+/HER2−) en pacientes sin crisis visceral es la combinación de terapia endocrina (inhibidor de aromatasa o fulvestrant) con un inhibidor de CDK4/6 (ribociclib, abemaciclib o palbociclib). En el estudio MONALEESA-2, la adición de ribociclib a letrozol demostró una mejora estadísticamente significativa tanto en la supervivencia libre de progresión como en la supervivencia global frente a letrozol más placebo en mujeres posmenopáusicas. Dado el contexto de recursos óptimos (Tier 1) y el perfil adecuado de la paciente, la combinación de letrozol con ribociclib es la conducta clínica de primera elección.',
      status: 'draft_ai'
    })
    .eq('id', '2e17da74-c946-4120-853d-5b02e56c3220');

  // 2. a0892522 (Tier 1, CAPItello-291)
  await supabase
    .from('questions')
    .update({
      vignette: 'Contexto: Recursos Nivel 1 (Tier 1). Una paciente de 56 años, posmenopáusica, con cáncer de mama metastásico RH+/HER2− (RE 90%, RP 60%, HER2 negativo IHC 1+, Ki-67 10%), presenta progresión de enfermedad ósea y hepática tras 18 meses de respuesta a letrozol más palbociclib en primera línea. La biopsia líquida mediante secuenciación de nueva generación (NGS) en ctDNA detecta una mutación patogénica activadora en AKT1 (E17K), sin alteraciones en ESR1 ni PIK3CA. La paciente mantiene ECOG 1 y analítica general adecuada. Se evalúa la terapia dirigida de segunda línea en un entorno con recursos de Nivel 1.',
      vignette_data: {
        age: 56,
        re_pct: 90,
        rp_pct: 60,
        ki67_pct: 10,
        her2_status: 'negative'
      },
      molecular_subtypes: ['luminal_a'],
      rationale: 'En el estudio de fase 3 CAPItello-291, la adición del inhibidor selectivo de AKT capivasertib a fulvestrant mejoró significativamente la supervivencia libre de progresión frente a placebo más fulvestrant en pacientes con cáncer de mama avanzado RH+/HER2− que progresaron a terapia endocrina con o sin CDK4/6. El beneficio fue especialmente pronunciado en el grupo con tumores portadores de alteraciones genéticas en la vía PI3K/AKT/PTEN (tales como mutaciones activadoras en AKT1). Por consiguiente, en Tier 1, capivasertib combinado con fulvestrant es la conducta clínica indicada.',
      status: 'draft_ai'
    })
    .eq('id', 'a0892522-2d90-4818-9973-379d479a202d');

  // 3. 655fa8a1 (Tier 2, Primera línea)
  await supabase
    .from('questions')
    .update({
      vignette: 'Contexto: Recursos Nivel 2 (Tier 2). Mujer de 64 años, postmenopáusica, diagnosticada de carcinoma ductal infiltrante de mama metastásico de novo con afectación ósea múltiple y hepática leve. ECOG 0. Se realizan estudios moleculares y de biomarcadores que confirman receptor de estrógenos positivo (95%), receptor de progesterona positivo (60%), HER2 negativo (0 por inmunohistoquímica), Ki-67 del 14% y mutación germinal en BRCA1/2 negativa. Se valora el inicio de tratamiento sistémico de primera línea adecuado para este contexto.',
      vignette_data: {
        age: 64,
        re_pct: 95,
        rp_pct: 60,
        ki67_pct: 14,
        her2_status: 'negative'
      },
      molecular_subtypes: ['luminal_a'],
      rationale: 'En pacientes postmenopáusicas con cáncer de mama avanzado RH+/HER2−, la combinación de un inhibidor de CDK4/6 (como ribociclib, palbociclib o abemaciclib) con terapia endocrina (inhibidor de aromatasa o fulvestrant) es el estándar de manejo avalado por guías internacionales y disponible en recursos de Tier 2, logrando incrementos significativos en la supervivencia libre de progresión y global frente a la hormonoterapia sola.',
      status: 'draft_ai'
    })
    .eq('id', '655fa8a1-39b5-4179-b60f-95ca1da0206a');

  // 4. b8799861 (Tier 2, Luminal B, diferenciada para evitar duplicado)
  await supabase
    .from('questions')
    .update({
      title: 'Terapia de primera línea en posmenopáusica con metástasis óseas y pulmonares RH+/HER2− de biología agresiva (Tier 2)',
      vignette: 'Contexto: Recursos Nivel 2 (Tier 2). Mujer de 71 años, postmenopáusica, con antecedentes de hipertensión arterial leve, que consulta por dolor lumbar persistente de tres meses de evolución. La tomografía computarizada y gammagrafía confirman múltiples lesiones líticas en columna dorsal y fémur izquierdo, así como dos nódulos pulmonares periféricos en lóbulo inferior derecho, sin disnea ni crisis visceral. La biopsia ósea bajo TAC demuestra metástasis de adenocarcinoma mamario con RE 90%, RP 45%, HER2 negativo (IHC 0) y Ki-67 del 28%. Mantiene ECOG 1 con perfil metabólico normal. En Recursos Nivel 2, se selecciona la terapia inicial.',
      vignette_data: {
        age: 71,
        re_pct: 90,
        rp_pct: 45,
        ki67_pct: 28,
        her2_status: 'negative'
      },
      molecular_subtypes: ['luminal_b_her2neg'],
      rationale: 'Para una paciente posmenopáusica con metástasis óseas y pulmonares de cáncer de mama RH+/HER2- sin compromiso orgánico crítico, las guías internacionales establecen de forma unánime que la combinación de un inhibidor de aromatasa (letrozol) junto a un inhibidor de CDK4/6 (ribociclib o abemaciclib) es superior a la hormonoterapia sola o a la quimioterapia, prolongando la supervivencia libre de progresión y global con preservación de la calidad de vida. Este régimen se encuentra cubierto y disponible en Nivel 2.',
      status: 'draft_ai'
    })
    .eq('id', 'b8799861-9843-4e0d-ada7-2a8df22b0ac7');

  // 5. 6e237a2e (Tier 3, Primera línea esencial)
  await supabase
    .from('questions')
    .update({
      vignette: 'Contexto: Recursos Nivel 3 (Tier 3). Una paciente de 66 años, posmenopáusica, consulta en un hospital provincial con acceso a medicamentos esenciales de la OMS por lumbalgia mecánica. El estudio radiológico revela lesiones osteoblásticas múltiples en columna lumbosacra. La biopsia percutánea de cresta ilíaca confirma adenocarcinoma mamario con receptores de estrógeno positivos (100%), receptores de progesterona positivos (80%), HER2 negativo (IHC 0) y Ki-67 del 12%. Presenta ECOG 1 y ausencia de dolor incontrolable o disfunción orgánica. En este hospital no se dispone de inhibidores de CDK4/6 ni pruebas genómicas avanzadas. Se define el esquema sistémico inicial.',
      vignette_data: {
        age: 66,
        re_pct: 100,
        rp_pct: 80,
        ki67_pct: 12,
        her2_status: 'negative'
      },
      molecular_subtypes: ['luminal_a'],
      rationale: 'El tratamiento de primera línea para pacientes posmenopáusicas con cáncer de mama metastásico RH+/HER2− sin crisis visceral se basa primordialmente en la hormonoterapia. En contextos de recursos óptimos e intermedios (Tier 1 y 2), la adición de un inhibidor de CDK4/6 a un inhibidor de aromatasa es el estándar de manejo. Sin embargo, en un contexto de recursos restringidos (Tier 3), los inhibidores de CDK4/6 no se encuentran disponibles. Por consiguiente, la mejor conducta alcanzable es la monoterapia endocrina con un inhibidor de aromatasa no esteroideo (como letrozol) o fulvestrant, complementado con bifosfonatos para la afección ósea, logrando un control efectivo de la enfermedad sin la toxicidad de la quimioterapia.',
      status: 'draft_ai'
    })
    .eq('id', '6e237a2e-6d89-4668-84c0-1b2d754c4223');

  // 6. d77b9490 (Tier 3, Segunda línea BOLERO-2)
  await supabase
    .from('questions')
    .update({
      vignette: 'Contexto: Recursos Nivel 3 (Tier 3). Una mujer de 63 años, posmenopáusica, con cáncer de mama metastásico óseo y pleural RH+/HER2− (RE 95%, RP 60%, HER2 negativo IHC 1+, Ki-67 14%), experimenta progresión tumoral tras 16 meses de respuesta inicial a letrozol en monoterapia. Presenta dolor óseo leve pero mantiene ECOG 1 y función hematológica, hepática y renal normales. En este hospital esencial no se dispone de secuenciación NGS para ctDNA (mutaciones ESR1, PIK3CA, AKT) ni de degradadores selectivos de receptores de estrógeno orales nuevos. Se cuenta con tamoxifeno, exemestano, fulvestrant y everolimus. Se evalúa la segunda línea.',
      vignette_data: {
        age: 63,
        re_pct: 95,
        rp_pct: 60,
        ki67_pct: 14,
        her2_status: 'negative'
      },
      molecular_subtypes: ['luminal_a'],
      rationale: 'Tras la progresión a un inhibidor de aromatasa no esteroideo (como letrozol o anastrozol) en una paciente posmenopáusica con cáncer de mama metastásico RH+/HER2−, el objetivo es superar la resistencia endocrina. En un entorno de recursos esenciales (Tier 3), la combinación del inhibidor de mTOR everolimus con el inhibidor de aromatasa esteroideo exemestano demostró en el ensayo BOLERO-2 una prolongación clínicamente significativa de la supervivencia libre de progresión frente a exemestano solo, encontrándose accesible en este nivel hospitalario.',
      status: 'draft_ai'
    })
    .eq('id', 'd77b9490-02fe-40d3-96de-895fea346074');

  console.log('Actualización de los 6 casos de rh-metastasico completada.');
}

main().catch(console.error);
