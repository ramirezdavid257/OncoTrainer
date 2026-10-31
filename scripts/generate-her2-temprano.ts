import fs from 'node:fs';
import path from 'node:path';
import { validateAgainstSchema } from '../pipeline/src/validate/schemaValidator';
import { shuffleOptionsDeterministically, type OptionItem } from '../pipeline/src/utils/shuffleOptions';

const root = path.resolve(__dirname, '..');
const caseSchemaPath = path.resolve(root, 'pipeline/schemas/caso_clinico.schema.json');
const flashcardSchemaPath = path.resolve(root, 'pipeline/schemas/flashcard.schema.json');
const chapterSchemaPath = path.resolve(root, 'pipeline/schemas/capitulo_ruta.schema.json');

// =============================================================================
// 1. CASOS CLÍNICOS NUEVOS (10)
// =============================================================================
const rawCases = [
  // 1. Par HER2 IHC 2+ en Tier 3 (sin ISH local)
  {
    tier: 3,
    competency: 'biomarker_interpretation',
    difficulty: 2,
    title: 'HER2 equívoco (2+) en centro de recursos limitados sin hibridación in situ',
    vignette: 'Mujer de 54 años posmenopáusica consulta en un hospital distrital tras resección de carcinoma ductal infiltrante de mama de 2.2 cm, grado 2, con 0 de 3 ganglios comprometidos (pT2 pN0). El informe de patología local reporta receptores de estrógeno 80 %, receptores de progesterona 70 %, Ki-67 18 % e inmunohistoquímica para HER2 con tinción de membrana débil a moderada, circunferencial, en el 35 % de las células invasivas (puntuación 2+, equívoco). El centro no cuenta con equipo de hibridación in situ (FISH ni CISH) ni patólogo molecular in situ. Contexto: recursos restringidos.',
    vignette_data: [
      { label: 'Estadio patológico', value: 'pT2 pN0 M0' },
      { label: 'IHC HER2', value: '2+ (equívoco)' },
      { label: 'ISH local', value: 'No disponible' }
    ],
    stem: '¿Cuál es la conducta más apropiada respecto a la determinación de HER2 y el plan adyuvante?',
    options: [
      {
        letter: 'A',
        body: 'Enviar el bloque de parafina a un laboratorio de referencia para hibridación in situ antes de decidir la terapia anti-HER2.',
        hint: 'Confirmación diagnóstica externa obligatoria',
        is_correct: true,
        explanation: 'Correcta. Según las guías ASCO/CAP y ESMO, un resultado 2+ por inmunohistoquímica es equívoco y no autoriza tratamiento anti-HER2 sin confirmación por hibridación in situ (ISH/FISH). En un hospital de recursos limitados sin ISH local, la conducta estándar y obligatoria es remitir el bloque tumoral a un centro de referencia con control de calidad acreditado antes de cualquier decisión terapéutica.',
        drugs_used: []
      },
      {
        letter: 'B',
        body: 'Tratar como HER2 positivo de entrada e iniciar trastuzumab adyuvante sin confirmación adicional.',
        hint: 'Tratamiento empírico',
        is_correct: false,
        explanation: 'Incorrecta. Tratar como HER2 positivo a un tumor 2+ sin amplificación génica comprobada expone a la paciente a cardiotoxicidad y costos innecesarios; solo un 15-20 % de los casos 2+ demuestran amplificación en ISH.',
        drugs_used: ['Trastuzumab']
      },
      {
        letter: 'C',
        body: 'Asumir el tumor como HER2 negativo y limitar el tratamiento sistémico adyuvante a hormonoterapia con tamoxifeno.',
        hint: 'Omitir evaluación molecular',
        is_correct: false,
        explanation: 'Incorrecta. Si el tumor estuviera amplificado para HER2, omitir el bloqueo anti-HER2 aumentaría drásticamente el riesgo de recaída a distancia, privándola del beneficio demostrado en ensayos como HERA.',
        drugs_used: ['Tamoxifeno']
      },
      {
        letter: 'D',
        body: 'Repetir la inmunohistoquímica en el mismo laboratorio local dentro de 6 meses.',
        hint: 'Demora diagnóstica',
        is_correct: false,
        explanation: 'Incorrecta. La inmunohistoquímica repetida en el mismo tejido fijado con la misma técnica no resolverá el estado equívoco y demoraría inaceptablemente el inicio de la terapia adyuvante.',
        drugs_used: []
      },
      {
        letter: 'E',
        body: 'Solicitar una plataforma multigénica de 21 genes (Oncotype DX) para definir el beneficio de trastuzumab.',
        hint: 'Plataforma multigénica',
        is_correct: false,
        explanation: 'Incorrecta. Oncotype DX no define la indicación de terapias dirigidas anti-HER2 y no está disponible ni validado en Tier 3 para resolver ambigüedades en HER2.',
        drugs_used: []
      }
    ],
    rationale: 'En tumores con HER2 equívoco (2+) por inmunohistoquímica, las guías internacionales exigen confirmación por hibridación in situ (FISH/CISH) para definir la amplificación de ERBB2. En entornos de recursos restringidos (Tier 3) sin ISH local, el estándar consiste en enviar el bloque de parafina al laboratorio de referencia nacional o regional. El bloqueo con trastuzumab demostró en HERA (HR 0.54, IC 95 % 0.43–0.67, p < 0.0001) reducir las recurrencias solo en tumores HER2 confirmados.',
    guideline_ref: 'ASCO/CAP 2023 / ESMO 2024: Nivel I, A',
    trial_dois: ['10.1056/nejmoa052306'],
    drug_names: ['Trastuzumab', 'Tamoxifeno'],
    notes_for_reviewer: 'Caso especificado por el coordinador clínico: Tier 3, competency biomarker_interpretation, distractores obligatorios.'
  },

  // 2. Par HER2 IHC 2+ en Tier 1 (con FISH en el hospital)
  {
    tier: 1,
    competency: 'biomarker_interpretation',
    difficulty: 2,
    title: 'HER2 equívoco (2+) en centro de recursos óptimos con laboratorio de citogenética molecular',
    vignette: 'Mujer de 51 años premenopáusica acude a control posoperatorio tras cuadrantectomía y biopsia de ganglio centinela por adenocarcinoma de mama ductal invasivo de 1.8 cm, grado 3, pT1c pN0. La inmunohistoquímica informa receptores de estrógeno 90 %, receptores de progesterona 60 %, Ki-67 25 % y HER2 con tinción de membrana moderada y completa en el 40 % de células neoplásicas (puntuación 2+, equívoco). El hospital cuenta con laboratorio institucional de patología molecular de alta complejidad. Contexto: recursos óptimos.',
    vignette_data: [
      { label: 'Estadio patológico', value: 'pT1c pN0 M0' },
      { label: 'IHC HER2', value: '2+ (equívoco)' },
      { label: 'Recursos', value: 'Laboratorio ISH institucional disponible' }
    ],
    stem: '¿Cuál es la conducta diagnóstica y terapéutica inicial inmediata más adecuada?',
    options: [
      {
        letter: 'A',
        body: 'Solicitar hibridación in situ fluorescente (FISH) de doble sonda en el bloque tisular para determinar la amplificación génica de HER2 antes de definir quimioterapia y terapia anti-HER2.',
        hint: 'Prueba molecular diagnóstica refleja en el centro',
        is_correct: true,
        explanation: 'Correcta. En un centro con recursos óptimos (Tier 1), el resultado de HER2 2+ por inmunohistoquímica desencadena de inmediato la prueba refleja de FISH (o CISH) de doble sonda (HER2/CEP17) en el laboratorio local. Se requiere una relación HER2/CEP17 ≥ 2.0 o un número medio de copias de HER2 ≥ 6.0 señales por célula para clasificarlo como HER2 positivo y prescribir terapia anti-HER2.',
        drugs_used: []
      },
      {
        letter: 'B',
        body: 'Iniciar quimioterapia con paclitaxel semanal y trastuzumab según el ensayo APT sin esperar el resultado de FISH.',
        hint: 'Terapia empírica anticipada',
        is_correct: false,
        explanation: 'Incorrecta. El ensayo APT exigió confirmación estricta de sobreexpresión de HER2 (IHC 3+ o ISH positivo). Tratar sin confirmación expone a la paciente a toxicidad innecesaria si resulta FISH negativo.',
        drugs_used: ['Paclitaxel', 'Trastuzumab']
      },
      {
        letter: 'C',
        body: 'Iniciar doble bloqueo adyuvante con pertuzumab y trastuzumab asociado a docetaxel y carboplatino.',
        hint: 'Sobretatamiento intensivo',
        is_correct: false,
        explanation: 'Incorrecta. Además de carecer de confirmación molecular, en tumores pT1c pN0 el doble bloqueo con pertuzumab no demostró beneficio estadísticamente significativo en APHINITY.',
        drugs_used: ['Docetaxel', 'Carboplatino', 'Trastuzumab', 'Pertuzumab']
      },
      {
        letter: 'D',
        body: 'Descartar sobreexpresión de HER2 y prescribir únicamente tamoxifeno con supresión ovárica.',
        hint: 'Falso negativo presuntivo',
        is_correct: false,
        explanation: 'Incorrecta. Un resultado 2+ no es negativo; aproximadamente uno de cada cinco casos presenta amplificación génica por ISH y requiere trastuzumab adyuvante para optimizar el iDFS.',
        drugs_used: ['Tamoxifeno']
      },
      {
        letter: 'E',
        body: 'Enviar el bloque a secuenciación de nueva generación (NGS) de panel amplio de 500 genes como primer paso confirmatorio.',
        hint: 'NGS para diagnóstico primario de HER2',
        is_correct: false,
        explanation: 'Incorrecta. La hibridación in situ (FISH) es el estándar de oro validado clínica y analíticamente por ASCO/CAP para dirimir casos equívocos, no el NGS como primer paso.',
        drugs_used: []
      }
    ],
    rationale: 'El diagnóstico de amplificación de HER2 en casos equívocos (IHC 2+) requiere confirmación mediante hibridación in situ (FISH) según las recomendaciones ASCO/CAP. En Tier 1 se dispone de la prueba en el propio centro. La terapia anti-HER2 (como trastuzumab adyuvante validado en HERA con HR 0.54, IC 95 % 0.43–0.67, p < 0.0001) solo está indicada tras la confirmación inequívoca de amplificación.',
    guideline_ref: 'ASCO/CAP 2023 / NCCN 2024: Categoría 1',
    trial_dois: ['10.1056/nejmoa052306'],
    drug_names: ['Trastuzumab', 'Paclitaxel', 'Docetaxel', 'Carboplatino', 'Pertuzumab', 'Tamoxifeno'],
    notes_for_reviewer: 'Par de caso 1 en Tier 1: biomarker_interpretation, confirma FISH en el propio centro antes de tratar.'
  },

  // 3. Cardiotoxicidad en Tier 1: reinicio tras recuperar FEVI
  {
    tier: 1,
    competency: 'adverse_event_management',
    difficulty: 2,
    title: 'Disfunción ventricular asintomática por trastuzumab y reinicio tras normalización en recursos óptimos',
    vignette: 'Mujer de 56 años con carcinoma de mama HER2+ pT2 pN1a M0 recibe trastuzumab adyuvante tras completar 4 ciclos de doxorrubicina más ciclofosfamida (AC) seguidos de paclitaxel. La fracción de eyección del ventrículo izquierdo (FEVI) basal era del 64 %. En el ecocardiograma de control a los 6 meses de trastuzumab, la paciente se encuentra completamente asintomática (clase funcional NYHA I), pero la FEVI desciende al 46 % (caída absoluta de 18 puntos porcentuales respecto al valor basal y por debajo del límite institucional del 50 %). Se suspende temporalmente el trastuzumab y se inicia enalapril y carvedilol por cardio-oncología. Cuatro semanas después, un ecocardiograma de control muestra recuperación de la FEVI al 54 %. Contexto: recursos óptimos.',
    vignette_data: [
      { label: 'FEVI basal', value: '64 %' },
      { label: 'FEVI a 6 meses', value: '46 % (asintomática)' },
      { label: 'FEVI control a 4 semanas', value: '54 %' }
    ],
    stem: '¿Cuál es la conducta médica más apropiada respecto a la continuidad de la terapia adyuvante?',
    options: [
      {
        letter: 'A',
        body: 'Reiniciar trastuzumab adyuvante con monitoreo ecocardiográfico estrecho cada 6 a 8 semanas, manteniendo la medicación cardioprotectora.',
        hint: 'Reintroducción segura tras recuperación de FEVI',
        is_correct: true,
        explanation: 'Correcta. En pacientes con descenso asintomático de la FEVI que recuperan valores ≥ 50 % tras la suspensión temporal, las guías de cardio-oncología y los protocolos de los ensayos pivotales (NSABP B-31 / NCCTG N9831 y APT) respaldan reiniciar el trastuzumab con vigilancia ecocardiográfica periódica. La cardiotoxicidad por trastuzumab (tipo II) no suele producir daño ultraestructural permanente y es predominantemente reversible.',
        drugs_used: ['Trastuzumab']
      },
      {
        letter: 'B',
        body: 'Suspender definitivamente el trastuzumab y cambiar a trastuzumab emtansina (T-DM1).',
        hint: 'Cambio injustificado de agente',
        is_correct: false,
        explanation: 'Incorrecta. T-DM1 tiene como columna vertebral el mismo anticuerpo monoclonal (trastuzumab) y presenta riesgo similar de cardiotoxicidad; además su indicación adyuvante aprobada por KATHERINE es en enfermedad residual invasiva posneoadyuvante, no en respuesta de toxicidad.',
        drugs_used: ['Trastuzumab emtansina']
      },
      {
        letter: 'C',
        body: 'Suspender de forma permanente cualquier terapia anti-HER2 y dar por concluido el tratamiento sistémico.',
        hint: 'Pérdida del beneficio oncológico',
        is_correct: false,
        explanation: 'Incorrecta. La suspensión definitiva no está indicada ante disfunción asintomática reversible; privaría a la paciente con ganglios positivos del beneficio en supervivencia demostrado en los ensayos pivotales.',
        drugs_used: []
      },
      {
        letter: 'D',
        body: 'Reiniciar trastuzumab agregando pertuzumab para mejorar la cardioprotección miocárdica.',
        hint: 'Doble bloqueo sin indicación cardioprotectora',
        is_correct: false,
        explanation: 'Incorrecta. El pertuzumab es un anticuerpo anti-HER2 adicional, no un agente cardioprotector, y no reduce el riesgo cardíaco del trastuzumab.',
        drugs_used: ['Trastuzumab', 'Pertuzumab']
      },
      {
        letter: 'E',
        body: 'Reiniciar trastuzumab reduciendo la dosis fija al 50 % de la pauta habitual.',
        hint: 'Reducción de dosis en anticuerpos monoclonales',
        is_correct: false,
        explanation: 'Incorrecta. Los anticuerpos monoclonales como trastuzumab no se ajustan por reducción de dosis; la pauta ante toxicidad cardíaca es la interrupción temporal y el reinicio a dosis plena una vez recuperada la FEVI.',
        drugs_used: ['Trastuzumab']
      }
    ],
    rationale: 'La cardiotoxicidad de tipo II asociada a trastuzumab se caracteriza por disfunción miocárdica no dependiente de dosis acumulativa y reversible en la gran mayoría de casos. En el análisis conjunto NSABP B-31 / NCCTG N9831 (donde la incidencia de insuficiencia cardíaca o muerte cardíaca fue de 4.1 % en B-31 y 2.9 % en N9831), los algoritmos de manejo establecen que ante una caída asintomática por debajo del 50 % que luego se recupera a ≥ 50 %, el trastuzumab debe reintroducirse con monitoreo estricto para no comprometer el beneficio en supervivencia libre de enfermedad (HR 0.48, p < 0.0001).',
    guideline_ref: 'ESMO Cardio-Oncology Guidelines 2023 / NCCN 2024',
    trial_dois: ['10.1056/nejmoa052122'],
    drug_names: ['Trastuzumab', 'Doxorrubicina', 'Ciclofosfamida', 'Paclitaxel', 'Trastuzumab emtansina', 'Pertuzumab'],
    notes_for_reviewer: 'Caso de cardiotoxicidad Tier 1: reinicio de trastuzumab tras recuperar FEVI.'
  },

  // 4. Cardiotoxicidad en Tier 3: reinicio vs consolidación con PERSEPHONE
  {
    tier: 3,
    competency: 'adverse_event_management',
    difficulty: 2,
    title: 'Caída asintomática de la FEVI y reevaluación de duración en hospital distrital',
    vignette: 'Mujer de 59 años con cáncer de mama temprano HER2+ pT2 pN0 recibe trastuzumab adyuvante en un centro regional con recursos limitados tras completar quimioterapia. Ha completado 6 meses de trastuzumab sin incidencias. En un ecocardiograma institucional de control, la FEVI cae del 62 % al 47 % de forma asintomática (caída absoluta de 15 puntos). Se suspende el fármaco e inicia enalapril. A las 4 semanas, la FEVI se recupera al 52 %. El centro enfrenta escasez intermitente del anticuerpo y dificultades para ecocardiogramas seriados frecuentes. Contexto: recursos restringidos.',
    vignette_data: [
      { label: 'Tiempo de tratamiento', value: '6 meses completados' },
      { label: 'FEVI control inicial', value: '47 % (asintomática)' },
      { label: 'FEVI a 4 semanas', value: '52 % (recuperada)' }
    ],
    stem: '¿Cuál es la conducta médica más razonable y sustentada en la evidencia para esta paciente en Tier 3?',
    options: [
      {
        letter: 'A',
        body: 'Reiniciar trastuzumab para continuar hasta 12 meses si se garantiza monitoreo de FEVI, o considerar consolidar el tratamiento en los 6 meses recibidos basándose en la no inferioridad de PERSEPHONE.',
        hint: 'Estrategia respaldada en recursos restringidos',
        is_correct: true,
        explanation: 'Correcta. Si bien 12 meses es el estándar óptimo, en contextos con toxicidad cardíaca previa y limitaciones para ecocardiogramas seriados en Tier 3, el ensayo PERSEPHONE demostró que 6 meses de trastuzumab no fue inferior a 12 meses en supervivencia libre de enfermedad (DFS a 4 años 89.4 % vs 89.8 %, HR 1.07, IC 90 % 0.93–1.24, p = 0.011), reduciendo a más de la mitad los eventos cardíacos severos (3 % vs 8 %, p < 0.0001). Si el monitoreo riguroso es viable, reiniciar es prudente; si no, consolidar 6 meses es una alternativa segura.',
        drugs_used: ['Trastuzumab']
      },
      {
        letter: 'B',
        body: 'Iniciar inmediatamente trastuzumab deruxtecan por 14 ciclos para evitar toxicidad cardíaca.',
        hint: 'ADC no indicado en adyuvancia estándar ni disponible en Tier 3',
        is_correct: false,
        explanation: 'Incorrecta. Trastuzumab deruxtecan no está aprobado en adyuvancia estándar pT2 pN0 y no está disponible en Tier 3.',
        drugs_used: ['Trastuzumab deruxtecan']
      },
      {
        letter: 'C',
        body: 'Administrar doxorrubicina adicional para consolidar el control locorregional.',
        hint: 'Antraciclina en contexto de disfunción miocárdica',
        is_correct: false,
        explanation: 'Incorrecta. Las antraciclinas son altamente cardiotóxicas y están formalmente contraindicadas tras una caída de la fracción de eyección.',
        drugs_used: ['Doxorrubicina']
      },
      {
        letter: 'D',
        body: 'Reiniciar trastuzumab a dosis doble para recuperar las 4 semanas de interrupción.',
        hint: 'Sobredosificación de anticuerpos',
        is_correct: false,
        explanation: 'Incorrecta. No se administran dosis dobles acumulativas compensatorias de anticuerpos monoclonales; esto incrementaría el riesgo miocárdico.',
        drugs_used: ['Trastuzumab']
      },
      {
        letter: 'E',
        body: 'Indicar radioterapia cardíaca complementaria profiláctica.',
        hint: 'Conducta sin fundamento',
        is_correct: false,
        explanation: 'Incorrecta. La radioterapia no tiene ningún papel cardioprotector ni sistémico.',
        drugs_used: []
      }
    ],
    rationale: 'En el ensayo PERSEPHONE (4089 pacientes), 6 meses de trastuzumab no fue inferior a 12 meses para supervivencia libre de enfermedad (DFS a 4 años 89.4 % vs 89.8 %, HR 1.07, IC 90 % 0.93–1.24, no inferioridad p = 0.011), con una tasa de eventos cardíacos severos significativamente menor con 6 meses (3 % vs 8 %, p < 0.0001). Esto proporciona un marco de seguridad clínica en entornos de recursos restringidos (Tier 3) cuando surgen toxicidades cardíacas o barreras de seguimiento ecocardiográfico.',
    guideline_ref: 'ESMO Clinical Practice Guidelines / ASCO Resource-Stratified 2023',
    trial_dois: ['10.1016/s0140-6736(19)30650-6'],
    drug_names: ['Trastuzumab', 'Trastuzumab deruxtecan', 'Doxorrubicina'],
    notes_for_reviewer: 'Par de cardiotoxicidad en Tier 3: sustenta reinicio vs consolidación con PERSEPHONE.'
  },

  // 5. Paciente ≥70 años con pT1b-c pN0 en Tier 1 (desescalamiento con APT)
  {
    tier: 1,
    competency: 'treatment_selection',
    difficulty: 2,
    title: 'Desescalamiento adyuvante con paclitaxel semanal y trastuzumab en mujer de 72 años en recursos óptimos',
    vignette: 'Mujer de 72 años con antecedentes de hipertensión arterial controlada acude a oncología médica tras mastectomía parcial y ganglio centinela por carcinoma ductal infiltrante HER2 positivo (IHC 3+), receptor de estrógeno 85 %, receptor de progesterona 75 %, grado 2. La patología final confirma tumor de 1.4 cm con márgenes libres y 0 de 2 ganglios centinela afectados (pT1c pN0 M0). Su FEVI basal es del 65 % y su estado funcional es ECOG 0. Contexto: recursos óptimos.',
    vignette_data: [
      { label: 'Edad', value: '72 años' },
      { label: 'Estadio', value: 'pT1c pN0 M0' },
      { label: 'Biomarcadores', value: 'HER2 3+, RE 85 %, RP 75 %' }
    ],
    stem: '¿Cuál es el esquema de tratamiento adyuvante sistémico más apropiado según la evidencia?',
    options: [
      {
        letter: 'A',
        body: 'Paclitaxel semanal más trastuzumab durante 12 semanas, seguido de trastuzumab en monoterapia hasta completar 1 año, asociado a terapia endocrina con un inhibidor de aromatasa.',
        hint: 'Régimen desescalado del ensayo APT',
        is_correct: true,
        explanation: 'Correcta. El ensayo APT evaluó de forma prospectiva paclitaxel semanal (80 mg/m²) con trastuzumab por 12 semanas seguido de trastuzumab hasta completar 1 año en 406 pacientes con tumores HER2+ ≤ 3 cm y ganglios negativos (predominantemente estadio I). Demostró una iDFS a 3 años del 98.7 % (IC 95 % 97.6–99.8) con excelente tolerancia y baja cardiotoxicidad (insuficiencia cardíaca sintomática en solo 0.5 %), convirtiéndose en el estándar de desescalamiento preferido en bajo riesgo.',
        drugs_used: ['Paclitaxel', 'Trastuzumab', 'Anastrozol']
      },
      {
        letter: 'B',
        body: 'Doxorrubicina más ciclofosfamida seguida de paclitaxel con trastuzumab y pertuzumab (AC-THP).',
        hint: 'Régimen intensivo de alto riesgo',
        is_correct: false,
        explanation: 'Incorrecta. En un tumor pT1c pN0 en una paciente de 72 años, el esquema AC-THP representa un sobretratamiento flagrante con elevado riesgo de toxicidad cardíaca (antraciclinas) y diarrea severa (pertuzumab), sin beneficio comprobado en ganglios negativos.',
        drugs_used: ['Doxorrubicina', 'Ciclofosfamida', 'Paclitaxel', 'Trastuzumab', 'Pertuzumab']
      },
      {
        letter: 'C',
        body: 'Trastuzumab emtansina (T-DM1) en monoterapia durante 14 ciclos adyuvantes.',
        hint: 'T-DM1 adyuvante de entrada',
        is_correct: false,
        explanation: 'Incorrecta. T-DM1 demostró beneficio en KATHERINE exclusivamente en pacientes con enfermedad residual invasiva posneoadyuvante, no en el escenario adyuvante de entrada en tumores pT1c.',
        drugs_used: ['Trastuzumab emtansina']
      },
      {
        letter: 'D',
        body: 'Omitir la quimioterapia y el trastuzumab administrando exclusivamente inhibidores de aromatasa.',
        hint: 'Omitir terapia dirigida anti-HER2',
        is_correct: false,
        explanation: 'Incorrecta. Aunque el tumor sea pT1c, la biología HER2 positiva confiere un riesgo significativo de recaída que se reduce sustancialmente con el esquema desescalado de paclitaxel y trastuzumab.',
        drugs_used: ['Anastrozol']
      },
      {
        letter: 'E',
        body: 'Trastuzumab en monoterapia durante 2 años sin quimioterapia.',
        hint: 'Duración prolongada sin quimioterapia',
        is_correct: false,
        explanation: 'Incorrecta. El ensayo HERA demostró que 2 años de trastuzumab no aporta beneficio frente a 1 año; además el bloqueo debe iniciarse en combinación con quimioterapia (taxano) para lograr máxima eficacia citotóxica y sinérgica.',
        drugs_used: ['Trastuzumab']
      }
    ],
    rationale: 'Para tumores HER2+ pequeños con ganglios negativos (pT1b-c pN0), el ensayo APT de Tolaney et al. (406 pacientes) estableció el régimen desescalado de paclitaxel semanal con trastuzumab por 12 semanas seguido de trastuzumab hasta 1 año, reportando una supervivencia libre de enfermedad invasiva (iDFS) a 3 años del 98.7 % (IC 95 % 97.6–99.8) con toxicidad cardíaca sintomática mínima (0.5 %). Este esquema evita la toxicidad de las antraciclinas y el sobretratamiento en pacientes mayores.',
    guideline_ref: 'NCCN Guidelines 2024 / ESMO 2024: Nivel I, A',
    trial_dois: ['10.1056/nejmoa1406281'],
    drug_names: ['Paclitaxel', 'Trastuzumab', 'Anastrozol', 'Doxorrubicina', 'Ciclofosfamida', 'Pertuzumab', 'Trastuzumab emtansina'],
    notes_for_reviewer: 'Caso de paciente de 72 años pT1c pN0 en Tier 1: desescalamiento con APT.'
  },

  // 6. Paciente ≥70 años con pT1b-c pN0 en Tier 3 (desescalamiento con recursos limitados)
  {
    tier: 3,
    competency: 'treatment_selection',
    difficulty: 2,
    title: 'Desescalamiento terapéutico en mujer de 74 años en hospital de recursos limitados',
    vignette: 'Mujer de 74 años acude a consulta en un hospital general provincial tras lumpectomía con márgenes amplios por carcinoma ductal infiltrante de 1.2 cm, grado 2, con biopsia de ganglio centinela negativa (pT1c pN0 M0). La inmunohistoquímica confirma HER2 3+, RE 90 %, RP 80 %, Ki-67 15 %. La paciente tiene antecedentes de artrosis y aclaramiento de creatinina de 55 mL/min; FEVI normal (60 %). El hospital dispone de paclitaxel genérico, trastuzumab y tamoxifeno en el petitorio oficial. Contexto: recursos restringidos.',
    vignette_data: [
      { label: 'Edad', value: '74 años' },
      { label: 'Estadio', value: 'pT1c pN0 M0' },
      { label: 'Recursos', value: 'Paclitaxel, trastuzumab y tamoxifeno disponibles' }
    ],
    stem: '¿Cuál es la mejor recomendación terapéutica en este contexto de Tier 3?',
    options: [
      {
        letter: 'A',
        body: 'Administrar paclitaxel semanal con trastuzumab por 12 semanas y completar trastuzumab hasta 1 año (esquema APT), asociado a terapia endocrina.',
        hint: 'Esquema desescalado factible con petitorio básico',
        is_correct: true,
        explanation: 'Correcta. El esquema APT (paclitaxel semanal con trastuzumab por 12 semanas seguido de trastuzumab) es plenamente aplicable en Tier 3, ya que utiliza fármacos genéricos de costo accesible y evita la toxicidad hematológica, cardíaca y necesidad de factores estimulantes de colonias asociados a regímenes con antraciclinas. Con una iDFS a 3 años del 98.7 % (IC 95 % 97.6–99.8) demostrada en 406 pacientes, ofrece la máxima eficacia oncológica con mínima morbilidad.',
        drugs_used: ['Paclitaxel', 'Trastuzumab', 'Tamoxifeno']
      },
      {
        letter: 'B',
        body: 'Remitir para pertuzumab intravenoso cada 3 semanas durante 1 año.',
        hint: 'Anticuerpo no disponible en Tier 3',
        is_correct: false,
        explanation: 'Incorrecta. Pertuzumab no está disponible en Tier 3 según la estratificación de recursos y no tiene indicación en tumores pT1c pN0.',
        drugs_used: ['Pertuzumab']
      },
      {
        letter: 'C',
        body: 'Prescribir poliquimioterapia con doxorrubicina, ciclofosfamida y fluorouracilo (FAC).',
        hint: 'Quimioterapia con antraciclinas sin terapia anti-HER2',
        is_correct: false,
        explanation: 'Incorrecta. En un tumor HER2 positivo, omitir el bloqueo anti-HER2 compromete el control sistémico, y administrar antraciclinas añade toxicidad innecesaria en una paciente de 74 años.',
        drugs_used: ['Doxorrubicina', 'Ciclofosfamida']
      },
      {
        letter: 'D',
        body: 'Omitir todo tratamiento y vigilar con ecografía mamaria anual.',
        hint: 'Abandono terapéutico',
        is_correct: false,
        explanation: 'Incorrecta. Los tumores HER2+ pT1c tienen un riesgo de recidiva distante que justifica plenamente la terapia sistémica con paclitaxel y trastuzumab.',
        drugs_used: []
      },
      {
        letter: 'E',
        body: 'Tratar con capecitabina oral en monoterapia durante 1 año.',
        hint: 'Fármaco sin indicación adyuvante de entrada en HER2+',
        is_correct: false,
        explanation: 'Incorrecta. Capecitabina en monoterapia no es un esquema estándar adyuvante para cáncer de mama HER2+ temprano.',
        drugs_used: ['Capecitabina']
      }
    ],
    rationale: 'El régimen del ensayo APT (paclitaxel semanal 80 mg/m² con trastuzumab por 12 semanas, luego trastuzumab hasta 1 año) es una de las mayores intervenciones costo-efectivas en oncología mamaria. En 406 pacientes con tumores ≤ 3 cm y ganglios negativos logró un 98.7 % de iDFS a 3 años (IC 95 % 97.6–99.8), permitiendo su implementación segura y óptima en hospitales con recursos restringidos (Tier 3).',
    guideline_ref: 'ASCO Resource-Stratified Guidelines 2023 / NCCN 2024',
    trial_dois: ['10.1056/nejmoa1406281'],
    drug_names: ['Paclitaxel', 'Trastuzumab', 'Tamoxifeno', 'Pertuzumab', 'Doxorrubicina', 'Ciclofosfamida', 'Capecitabina'],
    notes_for_reviewer: 'Par de desescalamiento en Tier 3: aplicación de APT con petitorio básico.'
  },

  // 7. Duración de trastuzumab en Tier 2 con PERSEPHONE (sustituye SC vs IV)
  {
    tier: 2,
    competency: 'treatment_selection',
    difficulty: 2,
    title: 'Duración del trastuzumab adyuvante en hospital provincial con restricciones de suministro (Tier 2)',
    vignette: 'Mujer de 52 años posmenopáusica con adenocarcinoma mamario ductal infiltrante HER2+ pT2 pN0 M0 completa 6 meses de quimioterapia adyuvante más trastuzumab en un hospital provincial intermedio. Durante el curso de tratamiento, el servicio farmacéutico informa un desabastecimiento prolongado y dificultades de suministro regional de trastuzumab que ponen en riesgo la continuidad de los 12 meses planeados. La paciente se encuentra asintomática y su ecocardiograma muestra FEVI estable del 58 %. Contexto: recursos intermedios.',
    vignette_data: [
      { label: 'Estadio patológico', value: 'pT2 pN0 M0' },
      { label: 'Tratamiento recibido', value: '6 meses de trastuzumab completados' },
      { label: 'Suministro', value: 'Restricción regional de abastecimiento' }
    ],
    stem: '¿Qué opción de manejo cuenta con respaldo científico de no inferioridad para orientar a la paciente en este escenario de Tier 2?',
    options: [
      {
        letter: 'A',
        body: 'Explicar que 6 meses de trastuzumab demostró no inferioridad en supervivencia libre de enfermedad frente a 12 meses en el ensayo PERSEPHONE, consolidando el beneficio obtenido sin comprometer el pronóstico.',
        hint: 'No inferioridad demostrada en 4089 pacientes',
        is_correct: true,
        explanation: 'Correcta. El ensayo de fase III PERSEPHONE aleatorizó a 4089 pacientes a 6 meses frente a 12 meses de trastuzumab concurrente o secuencial con quimioterapia. Demostró la no inferioridad de 6 meses con una DFS a 4 años del 89.4 % vs 89.8 %, HR 1.07 (IC 90 % 0.93–1.24, p = 0.011 para no inferioridad respecto al margen de 1.25), con menor incidencia de eventos adversos graves grado 3-4 (19 % vs 24 %, p = 0.0002) y menor cardiotoxicidad severa (3 % vs 8 %, p < 0.0001). Esto ofrece un respaldo riguroso cuando existen barreras de suministro en Tier 2.',
        drugs_used: ['Trastuzumab']
      },
      {
        letter: 'B',
        body: 'Sustituir inmediatamente por pertuzumab en monoterapia por 6 meses adicionales.',
        hint: 'Fármaco no disponible en Tier 2 ni indicado en monoterapia',
        is_correct: false,
        explanation: 'Incorrecta. Pertuzumab no está disponible en Tier 2 según la tabla de recursos de OncoTrainer y no tiene indicación como monoterapia adyuvante sin trastuzumab.',
        drugs_used: ['Pertuzumab']
      },
      {
        letter: 'C',
        body: 'Indicar 6 ciclos de capecitabina oral como sustituto equivalente de trastuzumab.',
        hint: 'Falso sustituto en tumores operados de entrada',
        is_correct: false,
        explanation: 'Incorrecta. Capecitabina no sustituye al bloqueo anti-HER2 en adyuvancia; su rol demostrado en CREATE-X fue en carcinoma triple negativo con residuo posneoadyuvante.',
        drugs_used: ['Capecitabina']
      },
      {
        letter: 'D',
        body: 'Suspender todo tratamiento y catalogar a la paciente como tratamiento incompleto de alto riesgo de falla inmediata.',
        hint: 'Alarmismo sin sustento en la evidencia de no inferioridad',
        is_correct: false,
        explanation: 'Incorrecta. La paciente ya completó 6 meses de tratamiento, duración que en PERSEPHONE ofreció una supervivencia libre de enfermedad casi idéntica a los 12 meses.',
        drugs_used: []
      },
      {
        letter: 'E',
        body: 'Cambiar a trastuzumab deruxtecan durante 1 año.',
        hint: 'ADC no disponible en Tier 2 ni aprobado en este contexto',
        is_correct: false,
        explanation: 'Incorrecta. Trastuzumab deruxtecan no está disponible en Tier 2 y no está aprobado en adyuvancia de cáncer de mama temprano operable de entrada.',
        drugs_used: ['Trastuzumab deruxtecan']
      }
    ],
    rationale: 'El ensayo PERSEPHONE (4089 pacientes) demostró que 6 meses de trastuzumab no fue inferior a 12 meses en términos de supervivencia libre de enfermedad a 4 años (89.4 % con 6 meses vs 89.8 % con 12 meses, HR 1.07, IC 90 % 0.93–1.24, margen de no inferioridad 1.25, p = 0.011), asociándose a menor toxicidad cardíaca severa (3 % vs 8 %, p < 0.0001). Este ensayo respalda clínicamente la toma de decisiones en centros intermedios (Tier 2) con limitaciones de suministro o toxicidad.',
    guideline_ref: 'Lancet 2020 (PERSEPHONE) / ESMO Clinical Practice Guidelines 2024',
    trial_dois: ['10.1016/s0140-6736(19)30650-6'],
    drug_names: ['Trastuzumab', 'Pertuzumab', 'Capecitabina', 'Trastuzumab deruxtecan'],
    notes_for_reviewer: 'Caso de sustitución de SC vs IV por duración en Tier 2 con PERSEPHONE, según regla 2.1.'
  },

  // 8. Duración de trastuzumab en Tier 3 con PERSEPHONE
  {
    tier: 3,
    competency: 'treatment_selection',
    difficulty: 2,
    title: 'Optimización de la duración de trastuzumab en hospital distrital ante desabastecimiento (Tier 3)',
    vignette: 'Mujer de 48 años con carcinoma ductal infiltrante HER2+ pT1c pN0 M0 acude a control en un hospital distrital tras recibir 6 meses de trastuzumab adyuvante con buena tolerancia y ecocardiograma normal. El centro enfrenta una ruptura de stock farmacéutico nacional y no recibirá más viales de trastuzumab durante los próximos meses. La paciente expresa angustia por no poder alcanzar los 12 meses recomendados tradicionalmente. Contexto: recursos restringidos.',
    vignette_data: [
      { label: 'Estadio', value: 'pT1c pN0 M0' },
      { label: 'Tratamiento acumulado', value: '6 meses de trastuzumab' },
      { label: 'Situación de recursos', value: 'Agotamiento de stock en Tier 3' }
    ],
    stem: '¿Cuál es la conducta médica más adecuada para tranquilizar y orientar a la paciente con base en la evidencia?',
    options: [
      {
        letter: 'A',
        body: 'Explicar que haber completado 6 meses de trastuzumab confiere una protección oncológica excelente respaldada por el ensayo PERSEPHONE, que demostró no inferioridad frente a 12 meses con 89.4 % de DFS a 4 años.',
        hint: 'Evidencia de no inferioridad de 6 meses',
        is_correct: true,
        explanation: 'Correcta. El ensayo PERSEPHONE demostró en 4089 pacientes que 6 meses de trastuzumab no fue inferior a 12 meses (DFS a 4 años 89.4 % vs 89.8 %, HR 1.07, IC 90 % 0.93–1.24, p = 0.011), con más de la mitad de reducción en eventos cardíacos severos (3 % vs 8 %, p < 0.0001). En un tumor pT1c pN0 en Tier 3, haber completado 6 meses proporciona un beneficio oncológico sustancial y permite cerrar la etapa de terapia biológica con tranquilidad cuando no hay suministro disponible.',
        drugs_used: ['Trastuzumab']
      },
      {
        letter: 'B',
        body: 'Indicar compra privada urgente de trastuzumab emtansina para no interrumpir el bloqueo.',
        hint: 'Gasto catastrófico en fármaco no indicado',
        is_correct: false,
        explanation: 'Incorrecta. T-DM1 es un fármaco de altísimo costo no disponible en Tier 3 y sin indicación en adyuvancia estándar pT1c pN0.',
        drugs_used: ['Trastuzumab emtansina']
      },
      {
        letter: 'C',
        body: 'Administrar quimioterapia de mantenimiento con ciclofosfamida oral diaria durante 2 años.',
        hint: 'Metronómica sin beneficio demostrado',
        is_correct: false,
        explanation: 'Incorrecta. La ciclofosfamida de mantenimiento no tiene eficacia demostrada para reemplazar al trastuzumab en cáncer de mama HER2+ temprano.',
        drugs_used: ['Ciclofosfamida']
      },
      {
        letter: 'D',
        body: 'Reiniciar desde el ciclo 1 cuando vuelva a haber suministro, administrando 12 meses completos adicionales.',
        hint: 'Reinicio innecesario de 12 meses',
        is_correct: false,
        explanation: 'Incorrecta. No existe justificación para reiniciar la pauta desde cero ni prolongar el tratamiento más allá de lo necesario; aumentaría la toxicidad cardíaca.',
        drugs_used: ['Trastuzumab']
      },
      {
        letter: 'E',
        body: 'Enviar a radioterapia de cuerpo entero para esterilizar micrometástasis.',
        hint: 'Conducta inapropiada y tóxica',
        is_correct: false,
        explanation: 'Incorrecta. La radioterapia de cuerpo entero está totalmente fuera de lugar en cáncer de mama y produce toxicidad letal.',
        drugs_used: []
      }
    ],
    rationale: 'El ensayo PERSEPHONE (4089 pacientes) valida que la duración de 6 meses de trastuzumab logra un control oncológico no inferior a 12 meses (DFS a 4 años de 89.4 % frente a 89.8 %, HR 1.07, IC 90 % 0.93–1.24, no inferioridad p = 0.011), con reducción significativa de toxicidad cardíaca severa (3 % vs 8 %, p < 0.0001). Esto brinda un fundamento ético y clínico de primer nivel en sistemas de salud con recursos restringidos (Tier 3).',
    guideline_ref: 'ASCO Resource-Stratified Guidelines 2023 / PERSEPHONE Lancet 2020',
    trial_dois: ['10.1016/s0140-6736(19)30650-6'],
    drug_names: ['Trastuzumab', 'Trastuzumab emtansina', 'Ciclofosfamida'],
    notes_for_reviewer: 'Par de duración en Tier 3: sustenta consolidación con PERSEPHONE ante desabastecimiento.'
  },

  // 9. Pareja "omitir antraciclina" en Tier 1: TCH vs AC-TH con B-31/N9831
  {
    tier: 1,
    competency: 'treatment_selection',
    difficulty: 2,
    title: 'Selección de régimen adyuvante sin antraciclinas (TCH) frente a AC-TH en paciente con riesgo cardíaco limítrofe en recursos óptimos',
    vignette: 'Mujer de 63 años con carcinoma ductal infiltrante HER2+ de 2.5 cm con 2 ganglios axilares macrometastásicos (pT2 pN1a M0). Tiene antecedentes de hipertensión arterial de larga data y dislipidemia; el ecocardiograma basal informa FEVI del 52 % (en el límite inferior normal). La paciente desea minimizar el riesgo de insuficiencia cardíaca. Se discuten las opciones de poliquimioterapia adyuvante combinada con trastuzumab. Contexto: recursos óptimos.',
    vignette_data: [
      { label: 'Estadio patológico', value: 'pT2 pN1a M0' },
      { label: 'FEVI basal', value: '52 % (límite normal-bajo)' },
      { label: 'Comorbilidad', value: 'Hipertensión arterial' }
    ],
    stem: '¿Cuál es la conducta terapéutica más adecuada considerando el perfil de riesgo cardiovascular y oncológico?',
    options: [
      {
        letter: 'A',
        body: 'Indicar un régimen no antracilínico con docetaxel, carboplatino y trastuzumab (TCH) para evitar la cardiotoxicidad acumulativa de la doxorrubicina manteniendo eficacia oncológica.',
        hint: 'Régimen libre de antraciclinas para protección miocárdica',
        is_correct: true,
        explanation: 'Correcta. El análisis conjunto NSABP B-31 / NCCTG N9831 demostró la gran eficacia de añadir trastuzumab a la quimioterapia con antraciclinas (AC-TH), logrando un HR de 0.48 en DFS (p < 0.0001) y una reducción del 33 % en el riesgo de muerte (p = 0.015), pero a costa de una tasa de insuficiencia cardíaca congestiva o muerte cardíaca del 4.1 % en B-31 y 2.9 % en N9831 (frente a 0.8 % y 0.0 % con AC-T). En una paciente con FEVI limítrofe (52 %) e hipertensión, el esquema no antracilínico TCH (docetaxel, carboplatino, trastuzumab) ofrece un control oncológico comparable evitando el daño miocárdico irreversible de la doxorrubicina.',
        drugs_used: ['Docetaxel', 'Carboplatino', 'Trastuzumab']
      },
      {
        letter: 'B',
        body: 'Administrar doxorrubicina y ciclofosfamida seguidas de paclitaxel y trastuzumab (AC-TH) a dosis escaladas.',
        hint: 'Mayor riesgo cardíaco con doxorrubicina',
        is_correct: false,
        explanation: 'Incorrecta. Con una FEVI basal limítrofe del 52 %, el uso de doxorrubicina incrementa drásticamente el riesgo de insuficiencia cardíaca clínica severa, como se reportó en el 4.1 % de las pacientes del ensayo NSABP B-31.',
        drugs_used: ['Doxorrubicina', 'Ciclofosfamida', 'Paclitaxel', 'Trastuzumab']
      },
      {
        letter: 'C',
        body: 'Omitir la quimioterapia y administrar únicamente trastuzumab en monoterapia durante 6 meses.',
        hint: 'Subtratamiento en ganglios positivos',
        is_correct: false,
        explanation: 'Incorrecta. En enfermedad con ganglios axilares comprometidos (pN1a), omitir la quimioterapia citotóxica sinérgica compromete gravemente el control de recurrencias.',
        drugs_used: ['Trastuzumab']
      },
      {
        letter: 'D',
        body: 'Administrar trastuzumab emtansina (T-DM1) en monoterapia adyuvante.',
        hint: 'T-DM1 de entrada en adyuvancia',
        is_correct: false,
        explanation: 'Incorrecta. T-DM1 adyuvante está validado en KATHERINE para rescate posneoadyuvante con residuo invasivo, no como esquema adyuvante de entrada en lugar de la quimioterapia estándar.',
        drugs_used: ['Trastuzumab emtansina']
      },
      {
        letter: 'E',
        body: 'Iniciar hormonoterapia con tamoxifeno posponiendo la quimioterapia por 2 años.',
        hint: 'Demora injustificada',
        is_correct: false,
        explanation: 'Incorrecta. La quimioterapia adyuvante no debe demorarse; el beneficio se pierde si no se inicia en los primeros meses tras la cirugía.',
        drugs_used: ['Tamoxifeno']
      }
    ],
    rationale: 'En el análisis conjunto NSABP B-31 / NCCTG N9831 (3351 pacientes), la adición de trastuzumab concurrente con taxanos tras AC redujo la recurrencia con HR 0.48 (p < 0.0001) y el riesgo de muerte en un 33 % (p = 0.015), pero causó insuficiencia cardíaca de 4.1 % en B-31 y 2.9 % en N9831. Para pacientes con riesgo cardiovascular elevado o FEVI limítrofe, los esquemas sin antraciclinas (TCH: docetaxel, carboplatino, trastuzumab) previenen la toxicidad miocárdica de la doxorrubicina.',
    guideline_ref: 'NCCN Guidelines 2024 / ASCO 2023: Categoría 1',
    trial_dois: ['10.1056/nejmoa052122'],
    drug_names: ['Docetaxel', 'Carboplatino', 'Trastuzumab', 'Doxorrubicina', 'Ciclofosfamida', 'Paclitaxel', 'Trastuzumab emtansina', 'Tamoxifeno'],
    notes_for_reviewer: 'Caso de omitir antraciclina en Tier 1: compara TCH vs AC-TH usando datos de toxicidad cardíaca de B-31/N9831.'
  },

  // 10. Pareja "omitir antraciclina" en Tier 2
  {
    tier: 2,
    competency: 'treatment_selection',
    difficulty: 2,
    title: 'Selección de esquema no antracilínico con carboplatino vs AC-TH en hospital general de recursos intermedios',
    vignette: 'Mujer de 61 años diabética e hipertensa es evaluada en un hospital general provincial tras mastectomía y vaciamiento axilar por carcinoma ductal infiltrante HER2+ de 2.8 cm con 1 de 12 ganglios comprometidos (pT2 pN1a M0). Su FEVI basal es del 53 %. El centro cuenta con oncología médica, soporte para toxicidad hematológica, carboplatino, docetaxel, paclitaxel, doxorrubicina, ciclofosfamida y trastuzumab. Se busca un equilibrio entre alta eficacia curativa y seguridad cardíaca sin pertuzumab ni T-DM1. Contexto: recursos intermedios.',
    vignette_data: [
      { label: 'Estadio patológico', value: 'pT2 pN1a M0' },
      { label: 'FEVI', value: '53 %' },
      { label: 'Comorbilidades', value: 'Diabetes tipo 2, Hipertensión' }
    ],
    stem: '¿Cuál es el esquema de tratamiento más recomendado para optimizar la supervivencia evitando la toxicidad de antraciclinas en Tier 2?',
    options: [
      {
        letter: 'A',
        body: 'Docetaxel, carboplatino y trastuzumab (esquema TCH) por 6 ciclos, seguido de trastuzumab en monoterapia hasta completar 1 año.',
        hint: 'Régimen no antracilínico seguro y disponible en Tier 2',
        is_correct: true,
        explanation: 'Correcta. El esquema TCH (docetaxel, carboplatino y trastuzumab por 6 ciclos, seguido de trastuzumab hasta 1 año) está disponible en Tier 2 y ofrece una protección oncológica de alto nivel evitando la cardiotoxicidad miocárdica de las antraciclinas. El ensayo NSABP B-31 / NCCTG N9831 demostró la magnitud del beneficio del bloqueo anti-HER2 (HR 0.48 en DFS, p < 0.0001), pero alertó sobre una incidencia de insuficiencia cardíaca severa del 4.1 % en B-31 y 2.9 % en N9831 cuando se combina con doxorrubicina. En pacientes con riesgo metabólico y cardíaco en Tier 2, TCH es la alternativa preferida.',
        drugs_used: ['Docetaxel', 'Carboplatino', 'Trastuzumab']
      },
      {
        letter: 'B',
        body: 'Doble bloqueo con pertuzumab, trastuzumab, docetaxel y carboplatino (TCHP).',
        hint: 'Pertuzumab no disponible en Tier 2',
        is_correct: false,
        explanation: 'Incorrecta. Pertuzumab no está disponible en Tier 2 según la estratificación hospitalaria de recursos de OncoTrainer.',
        drugs_used: ['Docetaxel', 'Carboplatino', 'Trastuzumab', 'Pertuzumab']
      },
      {
        letter: 'C',
        body: 'Ciclofosfamida, metotrexato y fluorouracilo (CMF) oral sin trastuzumab.',
        hint: 'Omisión de terapia anti-HER2',
        is_correct: false,
        explanation: 'Incorrecta. El esquema CMF sin terapia dirigida anti-HER2 es obsoleto y privaría a la paciente de la reducción sustancial de recurrencia que aporta el trastuzumab.',
        drugs_used: ['Ciclofosfamida']
      },
      {
        letter: 'D',
        body: 'Trastuzumab en monoterapia durante 2 años sin quimioterapia.',
        hint: 'Duración no superior y sin quimioterapia sinérgica',
        is_correct: false,
        explanation: 'Incorrecta. HERA demostró que 2 años no supera a 1 año; además el trastuzumab sin quimioterapia pierde la sinergia citotóxica indispensable en estadios con ganglios positivos.',
        drugs_used: ['Trastuzumab']
      },
      {
        letter: 'E',
        body: 'Trastuzumab deruxtecan durante 14 ciclos adyuvantes.',
        hint: 'ADC no disponible en Tier 2',
        is_correct: false,
        explanation: 'Incorrecta. Trastuzumab deruxtecan no está disponible en Tier 2 y no tiene indicación adyuvante en este escenario.',
        drugs_used: ['Trastuzumab deruxtecan']
      }
    ],
    rationale: 'Para evitar la cardiotoxicidad demostrada en el análisis conjunto NSABP B-31 / NCCTG N9831 (hasta 4.1 % de insuficiencia cardíaca clínica severa o muerte cardíaca con esquemas basados en AC), el régimen sin antraciclinas TCH (docetaxel + carboplatino + trastuzumab) proporciona un estándar curativo sin comprometer la función ventricular, siendo plenamente ejecutable en hospitales generales de recursos intermedios (Tier 2).',
    guideline_ref: 'ESMO Clinical Practice Guidelines 2024 / NCCN 2024',
    trial_dois: ['10.1056/nejmoa052122'],
    drug_names: ['Docetaxel', 'Carboplatino', 'Trastuzumab', 'Pertuzumab', 'Ciclofosfamida', 'Trastuzumab deruxtecan'],
    notes_for_reviewer: 'Caso de omitir antraciclina en Tier 2: esquema TCH factible en centro intermedio.'
  }
];

// Mezclar opciones determinísticamente para cada caso
const cases = rawCases.map((c) => {
  const seedContent = `${c.title}|${c.stem}|${c.vignette}`;
  const { shuffledOptions } = shuffleOptionsDeterministically(c.options as OptionItem[], seedContent);
  return {
    ...c,
    options: shuffledOptions
  };
});

// =============================================================================
// 2. FLASHCARDS (30) - 5 por ensayo del catálogo
// =============================================================================
const flashcards = [
  // KATHERINE (10.1056/nejmoa1814017)
  {
    deck: 'trials',
    front: '¿Cuál fue el diseño metodológico principal del ensayo clínico KATHERINE en cáncer de mama HER2+?',
    back: 'Fase III aleatorizado (n = 1486) que comparó 14 ciclos de trastuzumab emtansina (T-DM1, 3.6 mg/kg IV cada 3 semanas) frente a trastuzumab en pacientes con enfermedad residual invasiva tras neoadyuvancia.',
    detail: 'Incluyó pacientes con cáncer de mama HER2+ temprano que tenían tumor residual invasivo en mama o ganglios tras recibir taxano y trastuzumab neoadyuvante.',
    entity_type: 'trial',
    entity_identifier: '10.1056/nejmoa1814017'
  },
  {
    deck: 'trials',
    front: '¿Cuál fue la población diana evaluada en el ensayo KATHERINE?',
    back: '1486 pacientes con cáncer de mama HER2 positivo con enfermedad residual invasiva en la pieza quirúrgica tras completar quimioterapia neoadyuvante con taxanos y trastuzumab.',
    detail: 'Se excluyeron pacientes con respuesta patológica completa (ypT0/is ypN0), quienes continuaron con trastuzumab estándar.',
    entity_type: 'trial',
    entity_identifier: '10.1056/nejmoa1814017'
  },
  {
    deck: 'trials',
    front: '¿Cuál fue el objetivo primario (primary endpoint) del ensayo KATHERINE?',
    back: 'Supervivencia libre de enfermedad invasiva (iDFS) a 3 años de seguimiento.',
    detail: 'Definida como el tiempo desde la aleatorización hasta la primera recurrencia invasiva ipsilateral, regional, a distancia, segundo primario invasivo o muerte por cualquier causa.',
    entity_type: 'trial',
    entity_identifier: '10.1056/nejmoa1814017'
  },
  {
    deck: 'trials',
    front: '¿Cuáles fueron los resultados principales de eficacia del ensayo KATHERINE a 3 años?',
    back: 'iDFS a 3 años del 88.3 % con T-DM1 frente al 77.0 % con trastuzumab (HR 0.50, IC 95 % 0.39–0.64; p < 0.001), con reducción relativa del 50 % en el riesgo de recurrencia o muerte.',
    detail: 'La tasa de recurrencia a distancia fue significativamente menor en el grupo de T-DM1 (10.5 % vs 15.9 %).',
    entity_type: 'trial',
    entity_identifier: '10.1056/nejmoa1814017'
  },
  {
    deck: 'trials',
    front: '¿Cuál fue el cambio de práctica clínica derivado del ensayo KATHERINE?',
    back: 'Estableció 14 ciclos de trastuzumab emtansina (T-DM1) adyuvante como el estándar de cuidado indiscutible en pacientes con enfermedad residual invasiva posneoadyuvante.',
    detail: 'En Tier 1 sustituye al trastuzumab estándar. En Tier 3 con recursos limitados donde T-DM1 no está disponible, se mantiene trastuzumab en monoterapia.',
    entity_type: 'trial',
    entity_identifier: '10.1056/nejmoa1814017'
  },

  // APHINITY (10.1056/nejmoa1703643)
  {
    deck: 'trials',
    front: '¿Cuál fue el diseño y la intervención experimental del ensayo APHINITY en adyuvancia?',
    back: 'Fase III aleatorizado doble ciego (n = 4805) que comparó quimioterapia adyuvante más trastuzumab con pertuzumab o placebo durante 1 año.',
    detail: 'Evaluó el doble bloqueo vertical anti-HER2 dirigido a dominios distintos de dimerización del receptor HER2.',
    entity_type: 'trial',
    entity_identifier: '10.1056/nejmoa1703643'
  },
  {
    deck: 'trials',
    front: '¿Qué características clínicas definían a la población del ensayo APHINITY?',
    back: '4805 pacientes con cáncer de mama temprano HER2 positivo operable de entrada con ganglios positivos o ganglios negativos de alto riesgo.',
    detail: 'Aproximadamente el 63 % de la población del estudio presentaba compromiso ganglionar axilar positivo.',
    entity_type: 'trial',
    entity_identifier: '10.1056/nejmoa1703643'
  },
  {
    deck: 'trials',
    front: '¿Cuál fue el objetivo primario de eficacia del ensayo APHINITY?',
    back: 'Supervivencia libre de enfermedad invasiva (iDFS) en la población con intención de tratar.',
    detail: 'Evaluada en un análisis primario con seguimiento mediano de 45.4 meses (3 años).',
    entity_type: 'trial',
    entity_identifier: '10.1056/nejmoa1703643'
  },
  {
    deck: 'trials',
    front: '¿Cuáles fueron los resultados principales del ensayo APHINITY a 3 años?',
    back: 'iDFS a 3 años del 94.1 % con pertuzumab vs 93.2 % con placebo (HR 0.81, IC 95 % 0.66–1.00; p = 0.045); en el subgrupo con ganglios positivos el HR fue 0.77 (IC 95 % 0.62–0.96; p = 0.019).',
    detail: 'En pacientes con ganglios negativos no se observó beneficio estadísticamente significativo (HR 1.13, IC 95 % 0.68–1.86). La diarrea grado ≥3 fue más frecuente con pertuzumab (9.8 % vs 3.7 %).',
    entity_type: 'trial',
    entity_identifier: '10.1056/nejmoa1703643'
  },
  {
    deck: 'trials',
    front: '¿Cuál es el cambio de práctica clínica derivado del ensayo APHINITY?',
    back: 'Indicación del doble bloqueo adyuvante (trastuzumab + pertuzumab por 1 año) restringido a pacientes con cáncer de mama HER2+ y ganglios axilares positivos (alto riesgo).',
    detail: 'No se recomienda adicionar pertuzumab en adyuvancia en enfermedad con ganglios negativos ni en Tier 2 o Tier 3 donde no está disponible.',
    entity_type: 'trial',
    entity_identifier: '10.1056/nejmoa1703643'
  },

  // HERA (10.1056/nejmoa052306)
  {
    deck: 'trials',
    front: '¿Cuál fue el diseño metodológico del ensayo pivotal HERA?',
    back: 'Fase III multicéntrico internacional aleatorizado (n = 5081 en análisis interino) que comparó 1 año o 2 años de trastuzumab cada 3 semanas frente a observación tras quimioterapia adyuvante.',
    detail: 'Las pacientes debían haber completado la cirugía locorregional y al menos 4 ciclos de quimioterapia neoadyuvante o adyuvante aprobada.',
    entity_type: 'trial',
    entity_identifier: '10.1056/nejmoa052306'
  },
  {
    deck: 'trials',
    front: '¿Qué población de pacientes se incluyó en el ensayo HERA?',
    back: 'Mujeres con cáncer de mama temprano invasivo HER2 positivo con sobreexpresión confirmada centralmente (IHC 3+ o FISH positivo), tanto con ganglios negativos como positivos.',
    detail: 'Se requería una fracción de eyección del ventrículo izquierdo (FEVI) ≥ 55 % tras la quimioterapia antes de iniciar el trastuzumab.',
    entity_type: 'trial',
    entity_identifier: '10.1056/nejmoa052306'
  },
  {
    deck: 'trials',
    front: '¿Cuál fue el endpoint primario del ensayo HERA en su análisis interino primario?',
    back: 'Supervivencia libre de enfermedad (DFS), evaluando eventos de recurrencia local, regional, a distancia, contralateral o muerte.',
    detail: 'El análisis interino planeado se ejecutó con un seguimiento mediano de 1 año tras registrarse 347 eventos.',
    entity_type: 'trial',
    entity_identifier: '10.1056/nejmoa052306'
  },
  {
    deck: 'trials',
    front: '¿Cuáles fueron los resultados principales de eficacia del ensayo HERA con 1 año de trastuzumab?',
    back: 'Reducción del riesgo de evento en 46 % con HR 0.54 (IC 95 % 0.43–0.67; p < 0.0001), representando una ganancia absoluta en DFS a 2 años de 8.4 puntos porcentuales. Cardiotoxicidad severa en 0.5 %.',
    detail: 'Hubo 127 eventos en el grupo de trastuzumab frente a 220 en el grupo de observación. La supervivencia global a corto plazo no mostró diferencia estadísticamente significativa en ese corte.',
    entity_type: 'trial',
    entity_identifier: '10.1056/nejmoa052306'
  },
  {
    deck: 'trials',
    front: '¿Cuál fue el cambio de práctica clínica fundamental establecido por el ensayo HERA?',
    back: 'Consagró 1 año de trastuzumab adyuvante secuencial a la quimioterapia como estándar internacional incuestionable en cáncer de mama temprano HER2 positivo.',
    detail: 'Análisis posteriores demostraron que extender el trastuzumab a 2 años no aportaba beneficio adicional en supervivencia frente a 1 año.',
    entity_type: 'trial',
    entity_identifier: '10.1056/nejmoa052306'
  },

  // NSABP B-31 / NCCTG N9831 (10.1056/nejmoa052122)
  {
    deck: 'trials',
    front: '¿Cuál fue el diseño del análisis conjunto de los ensayos NSABP B-31 y NCCTG N9831?',
    back: 'Análisis conjunto de 3351 pacientes que evaluó la adición de trastuzumab concurrente con paclitaxel tras doxorrubicina y ciclofosfamida (AC-TH) frente a quimioterapia sola (AC-T).',
    detail: 'Estudió la concurrencia del anticuerpo monoclonal con el taxano tras el régimen con antraciclinas.',
    entity_type: 'trial',
    entity_identifier: '10.1056/nejmoa052122'
  },
  {
    deck: 'trials',
    front: '¿Qué población se analizó en el estudio conjunto NSABP B-31 / NCCTG N9831?',
    back: '3351 mujeres con cáncer de mama operable HER2 positivo con ganglios axilares positivos o ganglios negativos de alto riesgo.',
    detail: 'Se exigió función ventricular basal normal (FEVI ≥ 50 %) previo al inicio del régimen adyuvante.',
    entity_type: 'trial',
    entity_identifier: '10.1056/nejmoa052122'
  },
  {
    deck: 'trials',
    front: '¿Cuáles fueron los endpoints primarios y secundarios del análisis conjunto B-31/N9831?',
    back: 'Endpoint primario: supervivencia libre de enfermedad (DFS). Endpoint secundario clave: supervivencia global (OS) e incidencia acumulada de insuficiencia cardíaca congestiva.',
    detail: 'El análisis de eficacia conjunto se activó tras el primer análisis interino conjunto formal.',
    entity_type: 'trial',
    entity_identifier: '10.1056/nejmoa052122'
  },
  {
    deck: 'trials',
    front: '¿Cuáles fueron los resultados clave de eficacia y toxicidad cardíaca en el estudio conjunto B-31/N9831?',
    back: 'Reducción del 52 % en el riesgo de recurrencia (DFS: HR 0.48, IC 95 % 0.39–0.59; p < 0.0001) y 33 % en mortalidad (OS: HR 0.67, IC 95 % 0.48–0.93; p = 0.015). Insuficiencia cardíaca congestiva severa o muerte cardíaca en 4.1 % (B-31) y 2.9 % (N9831).',
    detail: 'En los brazos control sin trastuzumab, la incidencia de eventos cardíacos severos fue de 0.8 % en B-31 y 0.0 % en N9831.',
    entity_type: 'trial',
    entity_identifier: '10.1056/nejmoa052122'
  },
  {
    deck: 'trials',
    front: '¿Cuál fue el cambio de práctica clínica introducido por NSABP B-31 y NCCTG N9831?',
    back: 'Estableció el estándar adyuvante de trastuzumab concurrente con taxanos tras antraciclinas (esquema AC-TH) e instauró la monitorización ecocardiográfica obligatoria de la FEVI.',
    detail: 'Demostró que la concurrencia con taxanos ofrece un impacto curativo sinérgico superior al uso puramente tardío secuencial.',
    entity_type: 'trial',
    entity_identifier: '10.1056/nejmoa052122'
  },

  // PERSEPHONE (10.1016/s0140-6736(20)32005-0)
  {
    deck: 'trials',
    front: '¿Cuál fue el diseño metodológico y el margen de no inferioridad del ensayo PERSEPHONE?',
    back: 'Fase III de no inferioridad (n = 4089) que comparó 6 meses frente a 12 meses de trastuzumab adyuvante con un margen de no inferioridad predefinido de HR 1.25.',
    detail: 'El tratamiento con trastuzumab se administró concurrente o secuencial con regímenes basados en antraciclinas o taxanos según la práctica del centro.',
    entity_type: 'trial',
    entity_identifier: '10.1016/s0140-6736(19)30650-6'
  },
  {
    deck: 'trials',
    front: '¿Qué población clínica participó en el ensayo de no inferioridad PERSEPHONE?',
    back: '4089 pacientes con cáncer de mama temprano HER2 positivo que requerían quimioterapia (neoadyuvante o adyuvante) y trastuzumab.',
    detail: 'Fue el mayor ensayo clínico aleatorizado de duración de trastuzumab realizado en el Reino Unido.',
    entity_type: 'trial',
    entity_identifier: '10.1016/s0140-6736(19)30650-6'
  },
  {
    deck: 'trials',
    front: '¿Cuál fue el objetivo primario de eficacia evaluado en el ensayo PERSEPHONE?',
    back: 'Supervivencia libre de enfermedad (DFS) a 4 años con un límite superior del intervalo de confianza bilateral del 90 % por debajo de 1.25.',
    detail: 'Diseñado específicamente para contrastar la hipótesis de no inferioridad clínica y evaluar reducciones en cardiotoxicidad.',
    entity_type: 'trial',
    entity_identifier: '10.1016/s0140-6736(19)30650-6'
  },
  {
    deck: 'trials',
    front: '¿Cuáles fueron los resultados principales de eficacia y toxicidad en el ensayo PERSEPHONE?',
    back: 'DFS a 4 años del 89.4 % con 6 meses frente a 89.8 % con 12 meses (HR 1.07, IC 90 % 0.93–1.24; p = 0.011 para no inferioridad). Menor cardiotoxicidad severa con 6 meses (4 % vs 8 %; p < 0.0001) y menos eventos grado 3-4 (19 % vs 24 %; p = 0.0002).',
    detail: 'Demostró de manera formal la no inferioridad de 6 meses según el margen preestablecido de 1.25, con un perfil de seguridad cardíaca significativamente superior.',
    entity_type: 'trial',
    entity_identifier: '10.1016/s0140-6736(19)30650-6'
  },
  {
    deck: 'trials',
    front: '¿Cuál es el valor y cambio de práctica derivado del ensayo PERSEPHONE en sistemas de salud?',
    back: 'Proporciona una opción respaldada de no inferioridad de 6 meses para pacientes con toxicidad cardíaca o centros con recursos restringidos (Tier 3) y desabastecimiento farmacéutico.',
    detail: 'Aunque 12 meses sigue siendo el estándar en Tier 1, PERSEPHONE legitima éticamente esquemas de 6 meses cuando el acceso a 12 meses no es viable.',
    entity_type: 'trial',
    entity_identifier: '10.1016/s0140-6736(19)30650-6'
  },

  // APT (10.1056/nejmoa1406281)
  {
    deck: 'trials',
    front: '¿Cuál fue el diseño del ensayo clínico APT de desescalamiento en cáncer de mama HER2+?',
    back: 'Fase II multicéntrico de un solo brazo (n = 406) que evaluó paclitaxel semanal (80 mg/m²) con trastuzumab por 12 semanas, seguido de trastuzumab en monoterapia cada 3 semanas hasta completar 1 año.',
    detail: 'Diseñado por Tolaney y colaboradores para investigar una pauta no antracilínica desescalada en tumores con bajo riesgo anatómico.',
    entity_type: 'trial',
    entity_identifier: '10.1056/nejmoa1406281'
  },
  {
    deck: 'trials',
    front: '¿Qué criterios anatómicos definieron a la población del ensayo APT?',
    back: '406 pacientes con tumores mamarios HER2 positivos de hasta 3 cm de diámetro mayor con ganglios axilares negativos (pT1a-c pN0 o pT2 pN0 ≤ 3 cm).',
    detail: 'El 67 % de los tumores tenían receptores hormonales positivos y el 49 % medían 1 cm o menos (pT1a-b).',
    entity_type: 'trial',
    entity_identifier: '10.1056/nejmoa1406281'
  },
  {
    deck: 'trials',
    front: '¿Cuál fue el endpoint primario evaluado en el ensayo APT?',
    back: 'Supervivencia libre de enfermedad invasiva (iDFS) a 3 años de seguimiento.',
    detail: 'El objetivo era demostrar que la tasa de iDFS a 3 años superaba holgadamente el 95 % con un régimen libre de doxorrubicina.',
    entity_type: 'trial',
    entity_identifier: '10.1056/nejmoa1406281'
  },
  {
    deck: 'trials',
    front: '¿Cuáles fueron los resultados principales de eficacia y seguridad del ensayo APT a 3 años?',
    back: 'iDFS a 3 años del 98.7 % (IC 95 % 97.6–99.8). Tasa de insuficiencia cardíaca sintomática de solo 0.5 % (2 pacientes) y neuropatía periférica grado 3 en 3.2 %.',
    detail: 'Ambas pacientes con insuficiencia cardíaca normalizaron la fracción de eyección tras suspender el trastuzumab.',
    entity_type: 'trial',
    entity_identifier: '10.1056/nejmoa1406281'
  },
  {
    deck: 'trials',
    front: '¿Cuál fue el cambio de práctica clínica global derivado del ensayo APT?',
    back: 'Consagró el esquema paclitaxel semanal más trastuzumab (esquema TH) como el estándar de elección de desescalamiento no antracilínico en tumores HER2+ pT1a-c pN0.',
    detail: 'Adoptado de forma unánime por las guías NCCN, ASCO y ESMO como régimen preferido para estadio I por su eficacia estelar y mínima toxicidad.',
    entity_type: 'trial',
    entity_identifier: '10.1056/nejmoa1406281'
  }
];

// =============================================================================
// 3. CAPÍTULOS DE LA RUTA (5) - Evolución histórica del tratamiento de HER2+ temprano
// =============================================================================
const chapters = [
  {
    position: 1,
    title: 'La era de la amplificación de HER2: De la biología molecular al diagnóstico estandarizado',
    era: '1987–2000',
    narrative: `El descubrimiento del protooncogén HER2/neu (ERBB2) por Dennis Slamon en 1987 transformó la oncología mamaria. La amplificación del gen en el cromosoma 17q12, presente en el 15 al 20 % de los carcinomas de mama invasivos, induce una sobreexpresión masiva de una proteína transmembrana tirosina cinasa que promueve una proliferación celular acelerada, invasión estromal y una tasa marcadamente elevada de recurrencia metastásica. Históricamente, el diagnóstico de un tumor HER2 positivo representaba un factor de mal pronóstico sombrío, refractario a la quimioterapia convencional de la época.

La revolución terapéutica exigió una revolución paralela en el rigor anatomopatológico. Para identificar a las pacientes con posibilidad de respuesta, las guías de la Sociedad Americana de Oncología Clínica y el Colegio Americano de Patólogos (ASCO/CAP) estandarizaron la determinación en tejido fijado en formol e incluido en parafina. La inmunohistoquímica (IHC) evalúa la intensidad y circunferencia de la tinción membranaria: 0 y 1+ se consideran negativos, 3+ fuertemente positivo (sobreexpresión homogénea en más del 10 % de las células invasivas), y 2+ define una categoría equívoca obligada a confirmación molecular.

En los casos 2+, la hibridación in situ (FISH o CISH) cuantifica de manera directa la amplificación génica midiendo la relación entre señales de HER2 y el centrómero del cromosoma 17 (CEP17). Una relación HER2/CEP17 ≥ 2.0 o una media ≥ 6.0 copias de HER2 por núcleo confirma la positividad biológica. Esta rigurosidad técnica es el pilar de la oncología de precisión: garantiza que ningún paciente reciba un tratamiento fútil ni se prive a un caso con amplificación real de una terapia curativa.`,
    paradigm_shift: 'La amplificación de HER2 pasó de ser un marcador biológico de pronóstico infausto a una diana molecular accionable que redefinió la clasificación y el diagnóstico del cáncer de mama.',
    reading_minutes: 4,
    trial_acronyms: [],
    drug_names: ['Trastuzumab'],
    node_titles: ['Determinación de HER2 por IHC y FISH']
  },
  {
    position: 2,
    title: 'La revolución adyuvante: Trastuzumab cambia la historia natural (HERA y NSABP B-31 / NCCTG N9831)',
    era: '2005–2010',
    narrative: `En 2005 se publicaron los resultados simultáneos que modificaron para siempre el pronóstico del cáncer de mama operable. Tras comprobarse la actividad del anticuerpo monoclonal humanizado trastuzumab en enfermedad metastásica, los consorcios internacionales evaluaron su impacto en adyuvancia tras la cirugía curativa. El ensayo europeo HERA demostró que un año de trastuzumab cada 3 semanas tras la quimioterapia adyuvante redujo a la mitad el riesgo de recurrencia con un hazard ratio (HR) de 0.54 (IC 95 % 0.43–0.67, p < 0.0001), brindando una ganancia neta en supervivencia libre de enfermedad a 2 años de 8.4 puntos porcentuales.

De manera complementaria, el análisis conjunto norteamericano NSABP B-31 y NCCTG N9831 evaluó la administración de trastuzumab concurrentemente con paclitaxel tras cuatro ciclos de doxorrubicina y ciclofosfamida (AC-TH). El impacto oncológico fue rotundo: reducción del 52 % en eventos de recurrencia (DFS: HR 0.48, IC 95 % 0.39–0.59, p < 0.0001) y una reducción del 33 % en la mortalidad global (OS: HR 0.67, IC 95 % 0.48–0.93, p = 0.015). La concurrencia con taxanos potenció la destrucción celular en micrometástasis tempranas.

Sin embargo, estos hitos revelaron un nuevo desafío clínico: la cardiotoxicidad de tipo II por bloqueo de HER2 en cardiomiocitos. En B-31 y N9831, la incidencia de insuficiencia cardíaca congestiva severa o muerte cardíaca alcanzó el 4.1 % y 2.9 %, respectivamente, frente a menos del 1 % con quimioterapia sin trastuzumab. A diferencia del daño irreversible por antraciclinas, la toxicidad por trastuzumab no depende de dosis acumulativa y es predominantemente reversible al suspender el fármaco e instaurar IECA y betabloqueantes. Así nació la cardio-oncología moderna y la necesidad de monitoreo ecocardiográfico periódico cada 3 meses durante el año de tratamiento.`,
    paradigm_shift: 'La incorporación de 12 meses de trastuzumab adyuvante redujo la recurrencia y la mortalidad en un tercio a la mitad, instituyendo el monitoreo cardíaco preventivo de la FEVI.',
    reading_minutes: 5,
    trial_acronyms: ['HERA', 'NSABP B-31 / NCCTG N9831'],
    drug_names: ['Trastuzumab', 'Doxorrubicina', 'Ciclofosfamida', 'Paclitaxel'],
    node_titles: ['Quimioterapia adyuvante con trastuzumab', 'Monitoreo de cardiotoxicidad']
  },
  {
    position: 3,
    title: 'Desescalamiento y optimización de recursos: Esquema APT y duración en PERSEPHONE',
    era: '2015–2020',
    narrative: `Consolidada la eficacia del bloqueo de HER2, la oncología médica enfrentó la pregunta inversa: ¿todos los pacientes necesitan la máxima toxicidad citotóxica? En tumores con bajo riesgo anatómico (estadio I, ≤ 3 cm y ganglios negativos), el riesgo basal de recurrencia es menor, por lo que someter a estas pacientes a antraciclinas (con sus riesgos de leucemia secundaria, insuficiencia cardíaca y alopecia) representaba un sobretratamiento inaceptable.

Para responder a esta necesidad, Sara Tolaney lideró el ensayo de fase II APT en 406 pacientes con tumores pT1-2 pN0 ≤ 3 cm. El régimen prescindió por completo de las antraciclinas, combinando paclitaxel semanal (80 mg/m²) con trastuzumab durante 12 semanas, seguido de 9 meses de trastuzumab en monoterapia. Los resultados fueron excepcionales: supervivencia libre de enfermedad invasiva (iDFS) a 3 años del 98.7 % (IC 95 % 97.6–99.8) y toxicidad cardíaca clínica en apenas el 0.5 %. El esquema TH se convirtió de inmediato en el estándar global de desescalamiento en bajo riesgo anatómico.

Simultáneamente, en el Reino Unido se cuestionó si la duración de 12 meses de trastuzumab era estrictamente necesaria en todos los escenarios. El ensayo de no inferioridad PERSEPHONE aleatorizó a 4089 pacientes a 6 meses frente a 12 meses de trastuzumab. Demostró que 6 meses no fue inferior a 12 meses en supervivencia libre de enfermedad a 4 años (89.4 % vs 89.8 %, HR 1.07, IC 90 % 0.93–1.24, p = 0.011), reduciendo a la mitad la cardiotoxicidad severa (4 % vs 8 %, p < 0.0001). Aunque 12 meses sigue siendo el objetivo en sistemas de salud óptimos, PERSEPHONE legitimó una ventana de seguridad en pacientes con toxicidad cardíaca o en centros con recursos restringidos (Tier 3) ante desabastecimiento de medicamentos.`,
    paradigm_shift: 'La desescalada terapéutica demostró que regímenes sin antraciclinas (APT) y pautas más cortas en contextos seleccionados (PERSEPHONE) mantienen un control oncológico superior con sustancial reducción de toxicidades.',
    reading_minutes: 5,
    trial_acronyms: ['APT', 'PERSEPHONE'],
    drug_names: ['Paclitaxel', 'Trastuzumab'],
    node_titles: ['Desescalamiento en bajo riesgo estadio I', 'Duración y ajuste de trastuzumab']
  },
  {
    position: 4,
    title: 'Doble bloqueo sinérgico: Pertuzumab y trastuzumab en enfermedad ganglionar positiva (APHINITY)',
    era: '2017–2021',
    narrative: `A pesar de los logros de trastuzumab, una proporción de tumores HER2+ presenta resistencia primaria o adquirida mediada por la heterodimerización con otros receptores de la familia ErbB, particularmente HER3. Pertuzumab es un anticuerpo monoclonal diseñado específicamente para unirse al dominio II extracelular de HER2, impidiendo estéricamente la formación de heterodímeros HER2/HER3 y bloqueando de manera potente la vía de señalización intracelular PI3K/Akt.

Tras demostrar un incremento notable en la tasa de respuesta patológica completa en neoadyuvancia (ensayo NeoSphere), el ensayo de fase III APHINITY evaluó la adición de pertuzumab al régimen adyuvante estándar de quimioterapia y trastuzumab durante 1 año en 4805 pacientes con cáncer de mama operable. El análisis primario reportó una modesta pero estadísticamente significativa mejoría en la supervivencia libre de enfermedad invasiva a 3 años (94.1 % con pertuzumab vs 93.2 % con placebo, HR 0.81, IC 95 % 0.66–1.00, p = 0.045).

La clave clínica de APHINITY radicó en la estratificación por riesgo anatómico. El beneficio del doble bloqueo se concentró de forma casi exclusiva en el subgrupo de pacientes con ganglios axilares positivos, donde redujo el riesgo relativo de recurrencia en 23 % (HR 0.77, IC 95 % 0.62–0.96, p = 0.019), con una ganancia que se amplió a largo plazo. Por el contrario, en pacientes con ganglios negativos no hubo beneficio demostrable (HR 1.13). Por ello, las guías internacionales reservan el doble bloqueo adyuvante para enfermedad ganglionar positiva en sistemas de salud de recursos óptimos (Tier 1), reconociendo además la mayor incidencia de diarrea de grado 3 (9.8 % vs 3.7 %).`,
    paradigm_shift: 'El doble bloqueo anti-HER2 adyuvante con pertuzumab y trastuzumab intensifica el control sistémico específicamente en enfermedad con afectación ganglionar axilar (alto riesgo).',
    reading_minutes: 5,
    trial_acronyms: ['APHINITY'],
    drug_names: ['Trastuzumab', 'Pertuzumab', 'Docetaxel', 'Carboplatino'],
    node_titles: ['Doble bloqueo en alto riesgo ganglionar']
  },
  {
    position: 5,
    title: 'Terapia posneoadyuvante guiada por respuesta patológica: El salto de KATHERINE y el algoritmo por recursos',
    era: '2019–presente',
    narrative: `El paradigma moderno del tratamiento de HER2 temprano se articula en torno a la neoadyuvancia como prueba de sensibilidad in vivo. Administrar quimioterapia con bloqueo anti-HER2 antes de la cirugía no solo permite aumentar las tasas de cirugía conservadora y evaluar la respuesta biológica, sino que ofrece la oportunidad de modular el tratamiento posquirúrgico según la presencia o ausencia de enfermedad residual invasiva (respuesta patológica completa, pCR: ypT0/is ypN0).

Aquellas pacientes que logran pCR tienen un pronóstico excelente y completan el año de tratamiento con trastuzumab (asociado a pertuzumab si tenían ganglios positivos iniciales). En cambio, quienes presentan residuo invasivo en la mama o en los ganglios tienen un riesgo residual de recaída elevado. El ensayo KATHERINE revolucionó este escenario al aleatorizar a 1486 pacientes con residuo invasivo a continuar con trastuzumab o cambiar a trastuzumab emtansina (T-DM1), un conjugado anticuerpo-fármaco (ADC) que une trastuzumab al citotóxico antimitótico DM1.

Los resultados de KATHERINE fueron históricos: T-DM1 redujo el riesgo de recurrencia invasiva o muerte en un 50 % (iDFS a 3 años del 88.3 % vs 77.0 %, HR 0.50, IC 95 % 0.39–0.64, p < 0.001), estableciéndose como el estándar obligatorio de rescate. El algoritmo integral se estratifica según la realidad de recursos del hospital:
- Tier 1 (Óptimo): Neoadyuvancia con doble bloqueo (TCHP). Si pCR, completar 1 año de trastuzumab ± pertuzumab. Si residuo invasivo, cambiar a T-DM1 por 14 ciclos. En estadio I operable de entrada, esquema desescalado APT (TH).
- Tier 2 (Intermedio): Monoterapia con trastuzumab adyuvante o esquema TCH sin pertuzumab. Si hay residuo posneoadyuvante y T-DM1 no está cubierto, completar trastuzumab hasta 1 año.
- Tier 3 (Restringido): Priorizar trastuzumab en monoterapia con quimioterapia accesible (APT o AC-T). Si surge desabastecimiento o toxicidad cardíaca tras 6 meses, consolidar según PERSEPHONE sin comprometer el control oncológico.`,
    paradigm_shift: 'La evaluación histopatológica posneoadyuvante define la bifurcación terapéutica: desescalamiento y mantenimiento en respuesta patológica completa, frente a intensificación biológica con T-DM1 en enfermedad residual.',
    reading_minutes: 6,
    trial_acronyms: ['KATHERINE'],
    drug_names: ['Trastuzumab', 'Trastuzumab emtansina', 'Pertuzumab'],
    node_titles: ['Manejo de enfermedad residual posneoadyuvante', 'Algoritmo estratificado por Tier']
  }
];

// =============================================================================
// VALIDACIÓN Y ESCRITURA
// =============================================================================
function main() {
  console.log('=== VALIDACIÓN DE CONTENIDO HER2-TEMPRANO ===');

  // 1. Validar casos clínicos
  console.log(`\nValidando ${cases.length} casos clínicos nuevos contra caso_clinico.schema.json...`);
  cases.forEach((c, idx) => {
    const res = validateAgainstSchema(caseSchemaPath, c);
    if (!res.valid) {
      console.error(`ERROR en caso #${idx + 1} (${c.title}):`);
      res.errors.forEach((e) => console.error(`  - ${e}`));
      process.exit(1);
    }
  });
  console.log(`OK: Los ${cases.length} casos clínicos cumplen estrictamente el esquema JSON.`);

  // 2. Validar flashcards
  console.log(`\nValidando ${flashcards.length} flashcards contra flashcard.schema.json...`);
  flashcards.forEach((f, idx) => {
    const res = validateAgainstSchema(flashcardSchemaPath, f);
    if (!res.valid) {
      console.error(`ERROR en flashcard #${idx + 1} (${f.front.slice(0, 30)}...):`);
      res.errors.forEach((e) => console.error(`  - ${e}`));
      process.exit(1);
    }
  });
  console.log(`OK: Las ${flashcards.length} flashcards cumplen estrictamente el esquema JSON.`);

  // 3. Validar capítulos de la ruta
  console.log(`\nValidando ${chapters.length} capítulos contra capitulo_ruta.schema.json...`);
  chapters.forEach((ch, idx) => {
    const res = validateAgainstSchema(chapterSchemaPath, ch);
    if (!res.valid) {
      console.error(`ERROR en capítulo #${idx + 1} (${ch.title}):`);
      res.errors.forEach((e) => console.error(`  - ${e}`));
      process.exit(1);
    }
  });
  console.log(`OK: Los ${chapters.length} capítulos cumplen estrictamente el esquema JSON.`);

  // Escribir en pipeline/inbox/her2-temprano/
  const inboxDir = path.resolve(root, 'pipeline/inbox/her2-temprano');
  fs.mkdirSync(inboxDir, { recursive: true });

  const casesFile = path.join(inboxDir, '02-casos-nuevos.json');
  fs.writeFileSync(casesFile, JSON.stringify(cases, null, 2), 'utf8');
  console.log(`\nEscrito: ${casesFile} (${cases.length} casos)`);

  const flashcardsFile = path.join(inboxDir, '03-flashcards.json');
  fs.writeFileSync(flashcardsFile, JSON.stringify(flashcards, null, 2), 'utf8');
  console.log(`Escrito: ${flashcardsFile} (${flashcards.length} flashcards)`);

  const chaptersFile = path.join(inboxDir, '04-capitulos.json');
  fs.writeFileSync(chaptersFile, JSON.stringify(chapters, null, 2), 'utf8');
  console.log(`Escrito: ${chaptersFile} (${chapters.length} capítulos)`);

  console.log('\n=== GENERACIÓN Y VALIDACIÓN FINALIZADA CON ÉXITO ===');
}

main();
