import { createPipelineSupabaseClient } from '../src/db/supabaseClient';

const supabase = createPipelineSupabaseClient();

async function main() {
  console.log('--- Corrigiendo los casos observados de rh-adyuvante ---');

  // 1. 51332823 (Tier 1, NATALEE)
  await supabase
    .from('questions')
    .update({
      rationale: 'El ensayo de fase III NATALEE evaluó la adición de ribociclib (400 mg diarios por 3 años) a la hormonoterapia adyuvante en pacientes con cáncer de mama temprano RH+/HER2- en estadio II o III. A los 3 años, la supervivencia libre de enfermedad invasiva fue del 90.4% con ribociclib más IA frente al 87.1% con IA sola (hazard ratio 0.75; IC 95% 0.62 a 0.91; P=0.003). En Nivel de Recursos 1, donde ribociclib adyuvante está plenamente disponible, esta intensificación es la conducta recomendada para reducir el riesgo de recurrencia.',
      status: 'draft_ai'
    })
    .eq('id', '51332823-68f2-4b30-a8e2-8df298f263f4');

  await supabase
    .from('question_options')
    .update({
      explanation: 'Correcto. El estudio NATALEE demostró que la adición de ribociclib a la terapia endocrina por 3 años reduce significativamente el riesgo de recurrencia invasiva (HR 0.75; IC 95% 0.62 a 0.91; P=0.003), siendo una opción recomendada en Tier 1.'
    })
    .eq('question_id', '51332823-68f2-4b30-a8e2-8df298f263f4')
    .eq('letter', 'C');

  // 2. 99228071 (Tier 1, USOR 9735)
  await supabase
    .from('questions')
    .update({
      rationale: 'El ensayo USOR 9735 comparó 4 ciclos de docetaxel más ciclofosfamida (TC) frente a 4 ciclos de doxorrubicina más ciclofosfamida (AC) en cáncer de mama operable temprano. Con un seguimiento prolongado a 7 años, el régimen TC demostró una supervivencia libre de enfermedad significativamente superior (HR 0.74; IC 95% 0.56 a 0.98; P=0.033) y una supervivencia global significativamente superior (HR 0.69; IC 95% 0.50 a 0.97; P=0.032), sin la cardiotoxicidad acumulativa de las antraciclinas.',
      status: 'draft_ai'
    })
    .eq('id', '99228071-9fb4-4166-a729-e3a3fe6fd2ec');

  await supabase
    .from('question_options')
    .update({
      explanation: 'Incorrecto. La monoterapia endocrina sola es subóptima para un tumor de 3 cm con receptores hormonales moderados en una paciente fit de 62 años que tolera esquemas no antracíclicos.'
    })
    .eq('question_id', '99228071-9fb4-4166-a729-e3a3fe6fd2ec')
    .eq('letter', 'D');

  // 3. 8baf43ff (Tier 2, SOFT/TEXT)
  await supabase
    .from('questions')
    .update({
      vignette: 'Contexto: Recursos Nivel 2 (Tier 2). Una paciente de 38 años, premenopáusica, fue diagnosticada con carcinoma ductal invasivo de mama izquierda de 2.6 cm y 2 ganglios axilares macrometastásicos (pT2 pN1a). La inmunohistoquímica mostró receptores de estrógeno positivos (90%), receptores de progesterona positivos (85%), HER2 negativo (IHC 0) y Ki-67 del 26%. Recibió quimioterapia adyuvante con esquema AC seguido de paclitaxel completada con éxito. En la consulta multidisciplinaria se evalúa la mejor estrategia de hormonoterapia adyuvante disponible en su nivel hospitalario.',
      vignette_data: {
        age: 38,
        tumor_size_cm: 2.6,
        lymph_nodes_positive: 2,
        re_pct: 90,
        rp_pct: 85,
        ki67_pct: 26,
        her2_status: 'negative'
      },
      molecular_subtypes: ['luminal_b_her2neg'],
      rationale: 'Para pacientes premenopáusicas con cáncer de mama temprano RH+/HER2- de alto riesgo que requirieron quimioterapia adyuvante, el análisis conjunto de los ensayos de fase III SOFT y TEXT demostró que la supresión de la función ovárica combinada con exemestano reduce significativamente el riesgo de recurrencia invasiva frente a tamoxifeno con supresión ovárica (HR 0.72; IC 95% 0.60 a 0.85; P<0.001) a 5 años, con tasas de supervivencia libre de enfermedad del 91.1% vs 87.3%. En Tier 2, la supresión ovárica mediante análogos de LHRH junto con un inhibidor de aromatasa está plenamente disponible y constituye el estándar de máxima protección.',
      status: 'draft_ai'
    })
    .eq('id', '8baf43ff-d56e-40fb-b47a-d9e1a3eca73a');

  // 4. bdf226d4 (Tier 2, monarchE)
  await supabase
    .from('questions')
    .update({
      vignette: 'Contexto: Recursos Nivel 2 (Tier 2). Una mujer de 54 años, posmenopáusica reciente, consulta tras completar cirugía conservadora y vaciamiento axilar por carcinoma lobulillar invasivo de mama derecha de 3.8 cm con 5 ganglios positivos (pT2 pN2a). La biología tumoral confirma RE 85%, RP 70%, HER2 negativo (IHC 1+) y Ki-67 del 22%. Finalizó 4 ciclos de doxorrubicina-ciclofosfamida seguidos de 12 semanas de paclitaxel. Presenta ECOG 0 y analítica hepática y hematológica rigurosamente normal. Se planifica la consolidación sistémica adyuvante.',
      vignette_data: {
        age: 54,
        tumor_size_cm: 3.8,
        lymph_nodes_positive: 5,
        re_pct: 85,
        rp_pct: 70,
        ki67_pct: 22,
        her2_status: 'negative'
      },
      rationale: 'El ensayo fase III monarchE demostró que la adición de abemaciclib (150 mg dos veces al día por 2 años) a la terapia endocrina estándar en pacientes con cáncer de mama RH+/HER2- de alto riesgo (definido por ≥4 ganglios linfáticos positivos, o 1-3 ganglios con tamaño ≥5 cm o grado 3) mejora significativamente la supervivencia libre de enfermedad invasiva a 2 años (92.2% vs 88.7%; hazard ratio 0.75; IC 95% 0.60 a 0.93; P=0.01). En Tier 2, abemaciclib adyuvante se encuentra aprobado y disponible para esta indicación.',
      status: 'draft_ai'
    })
    .eq('id', 'bdf226d4-ce1c-4845-9d3d-f9d91e63651d');

  // 5. 2a2f6684 (Tier 2, monarchE / SOFT)
  await supabase
    .from('questions')
    .update({
      vignette: 'Contexto: Recursos Nivel 2 (Tier 2). Una paciente de 41 años, premenopáusica, con carcinoma ductal invasivo pT3 pN1a (tumor de 5.2 cm, 2 ganglios axilares positivos, RE 95%, RP 80%, HER2 negativo IHC 0, Ki-67 28%), completa quimioterapia adyuvante con esquema AC-T en dosis densas. Se encuentra asintomática, con función medular y hepática conservadas. Se discute la combinación endocrina y dirigida adyuvante óptima.',
      rationale: 'En pacientes premenopáusicas de muy alto riesgo por gran tamaño tumoral (pT3 ≥5 cm) y ganglios axilares positivos, la estrategia adyuvante óptima en Recursos Nivel 2 integra supresión ovárica con agonistas de GnRH más un inhibidor de aromatasa (basado en el beneficio de SOFT/TEXT) y la adición del inhibidor de CDK4/6 abemaciclib por 2 años (basado en monarchE, hazard ratio 0.75; IC 95% 0.60 a 0.93; P=0.01). Ambos componentes están disponibles en Tier 2.',
      status: 'draft_ai'
    })
    .eq('id', '2a2f6684-cc7f-43de-b13e-e83031233118');

  // 6. 5bb47ef8 (Tier 2, RxPONDER)
  await supabase
    .from('questions')
    .update({
      rationale: 'El ensayo de fase III RxPONDER evaluó el impacto de la quimioterapia adyuvante añadida a la hormonoterapia en pacientes con cáncer de mama RH+/HER2- y 1 a 3 ganglios positivos con Recurrence Score (RS) de 0 a 25. En mujeres posmenopáusicas, la supervivencia libre de enfermedad invasiva a 5 años fue del 91.9% en el grupo de terapia endocrina sola y del 91.3% en el grupo de quimioendocrinoterapia, sin ningún beneficio de la quimioterapia (hazard ratio 1.02; IC 95% 0.82 a 1.26; P=0.89). En consecuencia, para una paciente posmenopáusica con RS bajo o intermedio y ganglios positivos limitados, la hormonoterapia adyuvante en monoterapia con un inhibidor de aromatasa es la conducta de elección.',
      status: 'draft_ai'
    })
    .eq('id', '5bb47ef8-8a8e-466c-b1c9-c883e72d15e4');

  // 7. 627663dd (Tier 3, Premenopáusica estándar)
  await supabase
    .from('questions')
    .update({
      title: 'Hormonoterapia adyuvante en premenopáusica de riesgo intermedio en hospital con recursos esenciales (Tier 3)',
      vignette: 'Contexto: Recursos Nivel 3 (Tier 3). Una paciente de 44 años, premenopáusica, sin comorbilidades, fue intervenida mediante tumorectomía y biopsia de ganglio centinela negativa (0/3 ganglios). El informe de anatomía patológica documenta carcinoma ductal invasivo de 2.4 cm (pT2 pN0), grado histológico 2, con receptores de estrógeno positivos (80%), receptores de progesterona positivos (75%), HER2 negativo (IHC 1+) y Ki-67 del 14%. En este centro hospitalario no se dispone de plataformas genómicas, pruebas moleculares avanzadas ni inhibidores de CDK4/6. Se evalúa el plan terapéutico adyuvante esencial.',
      vignette_data: {
        age: 44,
        tumor_size_cm: 2.4,
        lymph_nodes_positive: 0,
        re_pct: 80,
        rp_pct: 75,
        ki67_pct: 14,
        her2_status: 'negative'
      },
      rationale: 'En un entorno de Recursos Nivel 3 (Tier 3), para una paciente premenopáusica con tumor temprano pT2 pN0, biología Luminal A y receptores hormonales fuertemente positivos, el tratamiento adyuvante de elección de la lista de medicamentos esenciales de la OMS es tamoxifeno 20 mg al día por 5 a 10 años, complementado con radioterapia adyuvante según técnica conservadora. Las guías internacionales respaldan el tamoxifeno como la intervención endocrina más accesible y con sólida reducción de la mortalidad por cáncer de mama en ausencia de plataformas de expresión génica.',
      status: 'draft_ai'
    })
    .eq('id', '627663dd-5f34-45e0-9fa2-81553b3013b4');

  // 8. 9351d139 (Tier 3, Osteopenia y bifosfonatos)
  await supabase
    .from('questions')
    .update({
      title: 'Selección de hormonoterapia y protección ósea en posmenopáusica con osteopenia en hospital esencial (Tier 3)',
      vignette: 'Contexto: Recursos Nivel 3 (Tier 3). Una mujer de 69 años, posmenopáusica, con diagnóstico previo de osteopenia moderada (densitometría con T-score de -2.1 en fémur total), se somete a mastectomía por carcinoma ductal invasivo de 1.6 cm con ganglio centinela negativo (pT1c pN0). La biología tumoral revela RE 95%, RP 90%, HER2 negativo (IHC 0) y Ki-67 del 8%. En este nivel asistencial se cuenta con fármacos esenciales de la lista OMS (tamoxifeno, inhibidores de aromatasa no esteroideos, ácido zoledrónico) pero no con denosumab ni pruebas genómicas multigen. Se define la estrategia adyuvante.',
      vignette_data: {
        age: 69,
        tumor_size_cm: 1.6,
        lymph_nodes_positive: 0,
        re_pct: 95,
        rp_pct: 90,
        ki67_pct: 8,
        her2_status: 'negative'
      },
      rationale: 'En mujeres posmenopáusicas con cáncer de mama temprano RH+/HER2-, los inhibidores de aromatasa (letrozol o anastrozol) ofrecen una modesta pero consistente reducción de la recurrencia frente a tamoxifeno. Sin embargo, agravan la resorción ósea. En presencia de osteopenia basal en Tier 3, la administración complementaria de bifosfonatos adyuvantes (ácido zoledrónico 4 mg IV cada 6 meses) previene la desmineralización y reduce adicionalmente el riesgo de recurrencia ósea según el metaanálisis del EBCTCG.',
      status: 'draft_ai'
    })
    .eq('id', '9351d139-91e1-4274-8fa0-7163a676fd1c');

  // 9. 961e5631 (Tier 3, Quimioterapia no antracíclica por cardiopatía)
  await supabase
    .from('questions')
    .update({
      title: 'Quimioterapia adyuvante no antracíclica en paciente de edad avanzada con cardiopatía isquémica en hospital esencial (Tier 3)',
      vignette: 'Contexto: Recursos Nivel 3 (Tier 3). Una paciente de 73 años, posmenopáusica, con antecedentes de infarto de miocardio antiguo y disfunción ventricular izquierda moderada (FEVI calculada en 44%), fue intervenida quirúrgicamente de carcinoma ductal invasivo de mama derecha de 3.2 cm con 2 ganglios axilares comprometidos de 11 extirpados (pT2 pN1a). Los marcadores tumorales muestran RE 80%, RP 65%, HER2 negativo (IHC 1+) y Ki-67 del 32%. Presenta ECOG 1. En este hospital se dispone de citostáticos convencionales de la lista OMS.',
      vignette_data: {
        age: 73,
        tumor_size_cm: 3.2,
        lymph_nodes_positive: 2,
        re_pct: 80,
        rp_pct: 65,
        ki67_pct: 32,
        her2_status: 'negative'
      },
      rationale: 'En pacientes de alto riesgo clínico-ganglionar (pT2 pN1a) con antecedentes cardiovasculares graves o disfunción ventricular izquierda, el uso de quimioterapia basada en antraciclinas (doxorrubicina/epirrubicina) conlleva un riesgo desproporcionado de miocardiopatía y descompensación cardíaca irreversible. En Recursos Nivel 3, el régimen no antracíclico TC (docetaxel más ciclofosfamida por 4 ciclos) demostró en el estudio USOR 9735 un beneficio equivalente o superior en supervivencia global frente a AC con ausencia de cardiotoxicidad inducida por antraciclinas, seguido de letrozol adyuvante.',
      status: 'draft_ai'
    })
    .eq('id', '961e5631-c7b0-4a7d-98c9-dacd6b3cd302');

  // 10. c499df68 (Tier 3, Contraindicación tromboembólica a tamoxifeno)
  await supabase
    .from('questions')
    .update({
      title: 'Manejo endocrino adyuvante ante contraindicación tromboembólica mayor en hospital esencial (Tier 3)',
      vignette: 'Contexto: Recursos Nivel 3 (Tier 3). Una paciente de 49 años, perimenopáusica, con antecedente documentado de tromboembolismo pulmonar masivo postparto hace 12 años, consulta tras cuadrantectomía y biopsia de ganglio centinela negativa por carcinoma lobulillar invasivo de 1.9 cm (pT1c pN0). El estudio patológico confirma RE 95%, RP 90%, HER2 negativo (IHC 0) y Ki-67 del 10%. En Recursos Nivel 3 se dispone de opciones quirúrgicas, tamoxifeno, inhibidores de aromatasa y análogos de GnRH.',
      vignette_data: {
        age: 49,
        tumor_size_cm: 1.9,
        lymph_nodes_positive: 0,
        re_pct: 95,
        rp_pct: 90,
        ki67_pct: 10,
        her2_status: 'negative'
      },
      molecular_subtypes: ['luminal_a'],
      rationale: 'El tamoxifeno está formalmente contraindicado en pacientes con antecedentes de trombosis venosa profunda o tromboembolismo pulmonar mayor debido al incremento del riesgo trombogénico mediado por el receptor de estrógeno venoso. En una paciente no claramente posmenopáusica en un hospital esencial (Tier 3), la alternativa segura y eficaz es la ablación ovárica (quirúrgica mediante ooforectomía bilateral o médica con análogo de LHRH) combinada con un inhibidor de aromatasa (letrozol o anastrozol), evitando por completo el tamoxifeno.',
      status: 'draft_ai'
    })
    .eq('id', 'c499df68-a636-420c-8557-e4b0cff0fde7');

  console.log('Actualización finalizada con éxito.');
}

main().catch(console.error);
