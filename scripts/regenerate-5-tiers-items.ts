import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';
import { verifyDraftAi } from '../pipeline/src/verify/verifier';

interface OptionDef {
  letter: string;
  body: string;
  hint?: string | null;
  is_correct: boolean;
  explanation: string;
}

interface NewQuestionDef {
  previousIdPrefix: string;
  scenarioSlug: string;
  title: string;
  vignette: string;
  vignetteData: Array<{ label: string; value: string }>;
  stem: string;
  rationale: string;
  guidelineRef: string;
  tier: number;
  difficulty: number;
  competency: string;
  molecularSubtypes: string[];
  trialAcronym: string;
  trialDoi: string;
  options: OptionDef[];
}

const itemsToRegen: NewQuestionDef[] = [
  // 1. 123ee13e (her2-metastasico, tier 3 - recursos limitados)
  {
    previousIdPrefix: '123ee13e',
    scenarioSlug: 'her2-metastasico',
    title: 'Continuación de trastuzumab más allá de la progresión con capecitabina en cáncer de mama HER2+ metastásico en recursos limitados',
    vignette: 'Mujer de 59 años con cáncer de mama HER2 positivo metastásico (inmunohistoquímica 3+, RE 0 %, RP 0 %) con metástasis pulmonares y hepáticas en progresión radiológica tras primera línea con docetaxel y trastuzumab. Es atendida en un hospital público de recursos limitados donde no se dispone de inhibidores de tirosina quinasa (lapatinib, tucatinib) ni anticuerpos conjugados (trastuzumab deruxtecan ni trastuzumab emtansina), pero la farmacia del hospital cuenta con capecitabina oral, vinorelbina y biosimilar de trastuzumab intravenoso. Su estado funcional es ECOG 1 y su FEVI es de 56 %. Contexto: Recursos limitados.',
    vignetteData: [
      { label: 'Edad', value: '59 años' },
      { label: 'Diagnóstico', value: 'Cáncer de mama HER2+ metastásico (IHC 3+, RE 0 %, RP 0 %)' },
      { label: 'Línea previa', value: 'Docetaxel + trastuzumab' },
      { label: 'Situación clínica', value: 'Progresión pulmonar y hepática' },
      { label: 'FEVI', value: '56 %' },
      { label: 'ECOG', value: '1' },
      { label: 'Contexto de recursos', value: 'Recursos limitados' }
    ],
    stem: '¿Cuál es la estrategia de tratamiento sistémico de segunda línea de elección recomendada y respaldada por el ensayo fase III GBG 26?',
    rationale: 'En el ensayo clínico aleatorizado de fase III GBG 26 / BIG 03-05 (von Minckwitz et al., J Clin Oncol 2009), en mujeres con cáncer de mama HER2 positivo avanzado que progresaron durante el tratamiento con trastuzumab, la continuación de trastuzumab combinada con capecitabina prolongó significativamente el tiempo hasta la progresión en comparación con capecitabina en monoterapia (mediana de 8.2 meses vs 5.6 meses; hazard ratio no ajustado 0.69; IC 95 % 0.48 a 0.97; p = 0.0338) e incrementó la tasa de respuesta objetiva (48.1 % vs 27.0 %; odds ratio 2.50; p = 0.0115). En un entorno de recursos limitados, donde no se dispone de anticuerpos conjugados ni de inhibidores de tirosina quinasa, mantener el bloqueo de HER2 con trastuzumab cambiando el citotóxico a capecitabina constituye la conducta de elección.',
    guidelineRef: 'ESMO Metastatic Breast Cancer CPG 2026: Sec 4.1; NCCN Breast Cancer Guidelines v4.2026: BINV-16',
    tier: 3,
    difficulty: 2,
    competency: 'treatment_selection',
    molecularSubtypes: ['her2_enriquecido'],
    trialAcronym: 'GBG 26',
    trialDoi: '10.1200/jco.2008.19.6618',
    options: [
      {
        letter: 'A',
        body: 'Continuar el bloqueo con trastuzumab intravenoso y cambiar el agente citotóxico a capecitabina oral (o vinorelbina intravenosa).',
        hint: null,
        is_correct: true,
        explanation: 'En el ensayo fase III GBG 26, continuar trastuzumab más allá de la progresión junto con capecitabina demostró una mediana de tiempo hasta la progresión significativamente superior frente a capecitabina sola (8.2 meses vs 5.6 meses; HR 0.69; IC 95 % 0.48 a 0.97; p = 0.0338) y una tasa de respuesta global del 48.1 % vs 27.0 % (p = 0.0115). En recursos limitados, mantener trastuzumab y rotar el citotóxico es la alternativa disponible y demostrada.'
      },
      {
        letter: 'B',
        body: 'Lapatinib oral continuo en combinación con capecitabina oral.',
        hint: null,
        is_correct: false,
        explanation: 'En la canasta básica de recursos limitados, el inhibidor de tirosina quinasa lapatinib no se encuentra disponible; su indicación requiere al menos un entorno de recursos limitados con pago parcial.'
      },
      {
        letter: 'C',
        body: 'Capecitabina oral en monoterapia suspendiendo de forma definitiva el tratamiento anti-HER2.',
        hint: null,
        is_correct: false,
        explanation: 'Suspender el agente anti-HER2 tras progresión es inferior a mantenerlo; en el ensayo GBG 26 la capecitabina sola obtuvo un tiempo hasta la progresión de solo 5.6 meses frente a 8.2 meses con la adición de trastuzumab.'
      },
      {
        letter: 'D',
        body: 'Trastuzumab emtansina (T-DM1) intravenoso en monoterapia cada 3 semanas.',
        hint: null,
        is_correct: false,
        explanation: 'Trastuzumab emtansina es un anticuerpo conjugado de alto costo restringido a entornos de acceso completo y no está disponible en la cobertura de recursos limitados.'
      },
      {
        letter: 'E',
        body: 'Monoterapia con tamoxifeno oral diario.',
        hint: null,
        is_correct: false,
        explanation: 'El tumor presenta receptores de estrógeno al 0 % (negativo), por lo que la manipulación endocrina carece de diana biológica y de actividad antitumoral.'
      }
    ]
  },

  // 2. f7d934ce (her2-metastasico, tier 1 - acceso completo)
  {
    previousIdPrefix: 'f7d934ce',
    scenarioSlug: 'her2-metastasico',
    title: 'Triplete con tucatinib, trastuzumab y capecitabina tras progresión a terapia anti-HER2 en acceso completo',
    vignette: 'Mujer de 51 años con cáncer de mama metastásico HER2 positivo (IHC 3+, RE 0 %, RP 0 %) con metástasis pulmonares y óseas en progresión radiológica tras haber recibido tratamiento previo con taxano y doble bloqueo con trastuzumab y pertuzumab, seguido de progresión posterior. Es atendida en un centro oncológico de tercer nivel con cobertura farmacológica integral de inhibidores de tirosina quinasa y anticuerpos conjugados. Contexto: Acceso completo.',
    vignetteData: [
      { label: 'Edad', value: '51 años' },
      { label: 'Diagnóstico', value: 'Cáncer de mama HER2+ metastásico (IHC 3+, RE 0 %, RP 0 %)' },
      { label: 'Diseminación', value: 'Metástasis pulmonares y óseas' },
      { label: 'Líneas previas', value: 'Taxano + doble bloqueo previo' },
      { label: 'Contexto de recursos', value: 'Acceso completo' }
    ],
    stem: '¿Cuál es el régimen terapéutico oral y dirigido respaldado por el ensayo fase III HER2CLIMB que demostró ganancia estadísticamente significativa tanto en supervivencia libre de progresión como en supervivencia global?',
    rationale: 'En el ensayo clínico de fase III HER2CLIMB (Murthy et al., N Engl J Med 2020), la adición del inhibidor tirosina quinasa altamente selectivo de HER2 tucatinib a la combinación de trastuzumab y capecitabina redujo significativamente el riesgo de progresión o muerte en un 46 % (mediana de supervivencia libre de progresión de 7.8 meses vs 5.6 meses; hazard ratio 0.54; IC 95 % 0.42 a 0.71; p < 0.001; tasa de PFS a 1 año de 33.1 % vs 12.3 %) y el riesgo de muerte en un 34 % (mediana de supervivencia global de 21.9 meses vs 17.4 meses; hazard ratio 0.66; IC 95 % 0.50 a 0.88; p = 0.005; tasa de supervivencia global a 2 años de 44.9 % vs 26.6 %). En un entorno de acceso completo, este régimen triplete representa una opción preferencial de alta eficacia y penetración en el sistema nervioso central.',
    guidelineRef: 'ESMO Metastatic Breast Cancer CPG 2026: Sec 4.1; NCCN Breast Cancer Guidelines v4.2026: BINV-16',
    tier: 1,
    difficulty: 2,
    competency: 'treatment_selection',
    molecularSubtypes: ['her2_enriquecido'],
    trialAcronym: 'HER2CLIMB',
    trialDoi: '10.1056/nejmoa1914609',
    options: [
      {
        letter: 'A',
        body: 'Triplete consistente en tucatinib oral (300 mg cada 12 horas) en combinación con trastuzumab y capecitabina oral (1000 mg/m2 dos veces al día, días 1 a 14 cada 21 días).',
        hint: null,
        is_correct: true,
        explanation: 'En el ensayo fase III HER2CLIMB, la adición de tucatinib a trastuzumab y capecitabina prolongó significativamente la supervivencia libre de progresión (mediana de 7.8 meses vs 5.6 meses; HR 0.54; IC 95 % 0.42 a 0.71; p < 0.001) y la supervivencia global (mediana de 21.9 meses vs 17.4 meses; HR 0.66; IC 95 % 0.50 a 0.88; p = 0.005). En acceso completo, este triplete es un estándar aprobado con beneficio demostrado.'
      },
      {
        letter: 'B',
        body: 'Capecitabina oral en monoterapia suspendiendo de forma definitiva los tratamientos dirigidos contra HER2.',
        hint: null,
        is_correct: false,
        explanation: 'Abandonar el bloqueo de la vía oncogénica HER2 conduce a un rápido deterioro y priva a la paciente del beneficio en supervivencia demostrado con el bloqueo continuado.'
      },
      {
        letter: 'C',
        body: 'Reintroducción de paclitaxel en monoterapia semanal duplicando la dosis previa recibida.',
        hint: null,
        is_correct: false,
        explanation: 'La reexposición a dosis tóxicas de un taxano previo sin agente dirigido anti-HER2 genera neurotoxicidad acumulativa sin eficacia frente a la refractariedad tumoral.'
      },
      {
        letter: 'D',
        body: 'Terapia endocrina con anastrozol oral en monoterapia.',
        hint: null,
        is_correct: false,
        explanation: 'El tumor presenta receptores de estrógeno y progesterona al 0 % (negativos), careciendo por completo de indicación para inhibidores de aromatasa.'
      },
      {
        letter: 'E',
        body: 'Suspensión de todo tratamiento antineoplásico activo e ingreso exclusivo en cuidados paliativos terminales.',
        hint: null,
        is_correct: false,
        explanation: 'La paciente conserva buen estado funcional y dispone en acceso completo de regímenes dirigidos con beneficio demostrado en supervivencia global.'
      }
    ]
  },

  // 3. 6052605b (her2-metastasico, tier 1 - acceso completo)
  {
    previousIdPrefix: '6052605b',
    scenarioSlug: 'her2-metastasico',
    title: 'Manejo de diarrea y transaminitis grado 2 asociadas al régimen con tucatinib en acceso completo',
    vignette: 'Mujer de 50 años con cáncer de mama HER2 positivo metastásico (inmunohistoquímica 3+, RE 0 %) en tratamiento de tercera línea con tucatinib (300 mg cada 12 horas), trastuzumab y capecitabina. En el día 14 del ciclo 2 presenta diarrea con 5 deposiciones líquidas al día sobre su hábito basal (grado 2 CTCAE) asociadas a dolor cólico leve, afebril y sin signos de deshidratación grave ni compromiso hemodinámico. El perfil hepático de control evidencia ALT 2.5 veces el límite superior de la normalidad (grado 1 CTCAE), con bilirrubina total normal (0.8 mg/dL). Contexto: Acceso completo.',
    vignetteData: [
      { label: 'Edad', value: '50 años' },
      { label: 'Diagnóstico', value: 'Cáncer de mama HER2+ metastásico (IHC 3+, RE 0 %)' },
      { label: 'Régimen', value: 'Tucatinib (300 mg c/12 h) + trastuzumab + capecitabina (ciclo 2, día 14)' },
      { label: 'Toxicidad digestiva', value: 'Diarrea grado 2 (5 deposiciones líquidas al día)' },
      { label: 'Hepatograma', value: 'ALT 2.5x LSN, bilirrubina normal (0.8 mg/dL)' },
      { label: 'Estado hemodinámico', value: 'Estable, afebril' },
      { label: 'Contexto de recursos', value: 'Acceso completo' }
    ],
    stem: '¿Cuál es la conducta terapéutica inicial más adecuada para el manejo de este evento adverso gastrointestinal y hepático?',
    rationale: 'En el ensayo fase III HER2CLIMB (Murthy et al., N Engl J Med 2020), la diarrea y la elevación de aminotransferasas fueron los eventos adversos más frecuentes del régimen con tucatinib. Ante diarrea no complicada de grado 2 (4 a 6 deposiciones sobre el basal) y transaminitis leve (ALT 2.5 veces el límite superior de la normalidad, grado 1) sin hiperbilirrubinemia, la conducta indicada consiste en iniciar soporte antidiarreico de primera línea con loperamida, realizar hidratación oral y suspender temporalmente tucatinib y capecitabina si la sintomatología persiste o empeora hasta que se resuelva a grado ≤ 1, para luego reanudar el tratamiento bajo vigilancia estrecha. En acceso completo, la monitorización continua permite optimizar la adherencia sin suspensiones prematuras.',
    guidelineRef: 'ESMO Metastatic Breast Cancer CPG 2026: Sec 4.1; NCCN Breast Cancer Guidelines v4.2026: BINV-18',
    tier: 1,
    difficulty: 2,
    competency: 'toxicity_management',
    molecularSubtypes: ['her2_enriquecido'],
    trialAcronym: 'HER2CLIMB',
    trialDoi: '10.1056/nejmoa1914609',
    options: [
      {
        letter: 'A',
        body: 'Suspender definitivamente el esquema con tucatinib y sustituir de inmediato por quimioterapia con antraciclinas.',
        hint: null,
        is_correct: false,
        explanation: 'Suspender definitivamente una terapia dirigida de alta eficacia por un evento grado 2 reversible y manejable con loperamida e interrupción temporal es una conducta médica desproporcionada.'
      },
      {
        letter: 'B',
        body: 'Iniciar tratamiento sintomático con loperamida, evaluar hidratación oral, interrumpir temporalmente tucatinib y capecitabina hasta resolución a grado 0 o 1, y reanudar bajo monitorización clínica y analítica estrecha.',
        hint: null,
        is_correct: true,
        explanation: 'En el protocolo del ensayo HER2CLIMB y las guías de toxicidad de ESMO/NCCN, la diarrea grado 2 se maneja tempranamente con loperamida e hidratación oral, interrumpiendo temporalmente los fármacos orales (tucatinib y capecitabina) si la diarrea no se resuelve en 24 a 48 horas hasta remitir a grado ≤ 1, permitiendo una reanudación segura.'
      },
      {
        letter: 'C',
        body: 'Continuar ambos fármacos orales a dosis plenas sin interrupción posológica y pautar exclusivamente loperamida.',
        hint: null,
        is_correct: false,
        explanation: 'Mantener dosis plenas de tucatinib y capecitabina ante diarrea grado 2 persistente con dolor cólico y alteración transaminásica aumenta el riesgo de progresión a deshidratación severa y toxicidad grado 3 o 4.'
      },
      {
        letter: 'D',
        body: 'Iniciar terapia con corticosteroides sistémicos a dosis altas (prednisona 1 a 2 mg/kg/día de forma continuada) por sospecha de toxicidad inmunomediada.',
        hint: null,
        is_correct: false,
        explanation: 'La diarrea y la elevación de transaminasas por tucatinib obedecen a un mecanismo tóxico directo y farmacológico del inhibidor de tirosina quinasa, no a una colitis autoinmune por inhibidores de punto de control (anti-PD-1/PD-L1), por lo que los corticoides no están indicados.'
      },
      {
        letter: 'E',
        body: 'Indicar hospitalización urgente en unidad de cuidados intensivos para soporte vasoactivo y diálisis profiláctica.',
        hint: null,
        is_correct: false,
        explanation: 'La paciente se encuentra afebril, hemodinámicamente estable y con función renal conservada, tratándose de un evento manejable en el ámbito ambulatorio.'
      }
    ]
  },

  // 4. e3183cc0 (her2-metastasico, tier 1 - acceso completo)
  {
    previousIdPrefix: 'e3183cc0',
    scenarioSlug: 'her2-metastasico',
    title: 'Hepatotoxicidad y diarrea grado 2 por tucatinib: conducta y algoritmo de ajuste posológico en acceso completo',
    vignette: 'Mujer de 50 años con cáncer de mama HER2 positivo metastásico en tratamiento de tercera línea con tucatinib (300 mg cada 12 horas), trastuzumab y capecitabina. En el día 14 del ciclo 2 presenta diarrea con 5 deposiciones blandas al día (grado 2 CTCAE). En la analítica de control se aprecia: AST 145 UI/L (3.5 veces el límite superior de la normalidad [LSN], grado 2) y ALT 160 UI/L (4 veces el LSN, grado 2), con bilirrubina total 0.8 mg/dL y fosfatasa alcalina normal. No presenta fiebre, ictericia ni dolor abdominal. Contexto: Acceso completo.',
    vignetteData: [
      { label: 'Edad', value: '50 años' },
      { label: 'Diagnóstico', value: 'Cáncer de mama HER2+ metastásico' },
      { label: 'Esquema activo', value: 'Tucatinib (300 mg c/12 h) + trastuzumab + capecitabina' },
      { label: 'Diarrea', value: 'Grado 2 CTCAE (5 deposiciones blandas al día)' },
      { label: 'Transaminasas', value: 'AST 145 UI/L (3.5x LSN, grado 2), ALT 160 UI/L (4x LSN, grado 2)' },
      { label: 'Bilirrubina total', value: '0.8 mg/dL (normal)' },
      { label: 'Contexto de recursos', value: 'Acceso completo' }
    ],
    stem: '¿Cuál es la conducta recomendada según la ficha técnica y el protocolo del ensayo fase III HER2CLIMB?',
    rationale: 'En el ensayo clínico de fase III HER2CLIMB (Murthy et al., N Engl J Med 2020) y en la ficha técnica de tucatinib, las elevaciones de aminotransferasas de grado 2 (AST o ALT entre 3 y 5 veces el límite superior de la normalidad) con bilirrubina total normal no exigen la suspensión inmediata obligatoria de tucatinib si no hay síntomas clínicos de daño hepático, pero requieren monitorización analítica semanal estricta del perfil hepático. Si las transaminasas progresan a grado 3 (> 5 veces el LSN) o la bilirrubina supera 2 veces el LSN, se interrumpe temporalmente tucatinib hasta la resolución a grado ≤ 1 y se reinicia con reducción posológica a 250 mg cada 12 horas. La diarrea grado 2 concomitante debe tratarse activamente con hidratación oral y loperamida. En un centro con acceso completo, el seguimiento analítico protocolizado garantiza la seguridad del paciente.',
    guidelineRef: 'ESMO Metastatic Breast Cancer CPG 2026: Sec 4.1; Ficha técnica de Tucatinib EMA/FDA',
    tier: 1,
    difficulty: 2,
    competency: 'toxicity_management',
    molecularSubtypes: ['her2_enriquecido'],
    trialAcronym: 'HER2CLIMB',
    trialDoi: '10.1056/nejmoa1914609',
    options: [
      {
        letter: 'A',
        body: 'Duplicar la dosis diaria de capecitabina para compensar la toxicidad metabólica hepática.',
        hint: null,
        is_correct: false,
        explanation: 'Incrementar la dosis de capecitabina exacerbaría la toxicidad digestiva y el riesgo de insuficiencia hepatocelular grave.'
      },
      {
        letter: 'B',
        body: 'Iniciar inmediatamente pulsos de metilprednisolona intravenosa a dosis inmunosupresoras.',
        hint: null,
        is_correct: false,
        explanation: 'Tucatinib es un inhibidor de tirosina quinasa de pequeña molécula, no un anticuerpo anti-CTLA-4 o anti-PD-1; la elevación transitoria de transaminasas no es autoinmune y no requiere corticoterapia en pulsos.'
      },
      {
        letter: 'C',
        body: 'Indicar ingreso hospitalario urgente para evaluación de trasplante hepático de emergencia.',
        hint: null,
        is_correct: false,
        explanation: 'La paciente mantiene función de síntesis hepática intacta (bilirrubina normal y coagulación conservada) sin signos de insuficiencia hepática aguda fulminante.'
      },
      {
        letter: 'D',
        body: 'Suspender permanentemente y de forma definitiva tucatinib y trastuzumab tras este primer episodio analítico.',
        hint: null,
        is_correct: false,
        explanation: 'La elevación de transaminasas grado 2 aislada es reversible; la suspensión permanente de tucatinib se reserva para toxicidades de grado 4 o recurrencia grave tras reducciones de dosis.'
      },
      {
        letter: 'E',
        body: 'Iniciar loperamida e hidratación oral para la diarrea; mantener la dosis de tucatinib con monitorización semanal del hepatograma; si las transaminasas progresan a más de 5 veces el límite superior de la normalidad (grado 3), suspender temporalmente tucatinib hasta resolver a grado 1 o menor y reiniciar reduciendo la dosis a 250 mg cada 12 horas.',
        hint: null,
        is_correct: true,
        explanation: 'En el protocolo de HER2CLIMB y en las recomendaciones regulatorias de tucatinib, la hepatotoxicidad grado 2 aislada (AST/ALT entre 3 y 5 veces el LSN sin hiperbilirrubinemia) permite continuar tucatinib bajo monitorización semanal; si evoluciona a grado 3 (> 5x LSN), se interrumpe tucatinib hasta grado ≤ 1 y se reanuda con reducción posológica. La diarrea grado 2 se maneja concomitantemente con loperamida.'
      }
    ]
  },

  // 5. c0288ae6 (tn-metastasico, tier 3 - recursos limitados)
  {
    previousIdPrefix: 'c0288ae6',
    scenarioSlug: 'tn-metastasico',
    title: 'Carboplatino frente a docetaxel en cáncer de mama triple negativo metastásico con mutación germinal en BRCA1 en recursos limitados',
    vignette: 'Mujer de 47 años con cáncer de mama triple negativo metastásico pulmonar y óseo de novo (receptores de estrógeno 0 %, receptores de progesterona 0 %, HER2 0 por inmunohistoquímica) es atendida en un hospital público comarcal. La paciente es portadora conocida de una mutación patogénica germinal en BRCA1, la cual fue documentada previamente sin costo para la paciente a través de un programa colaborativo de asesoramiento genético familiar e investigación institucional. En este centro de recursos limitados no se dispone de inhibidores de PARP (olaparib ni talazoparib) ni de inmunoterapia (pembrolizumab), pero la farmacia cuenta con sales de platino (carboplatino, cisplatino), taxanos (docetaxel, paclitaxel) y antraciclinas. El comité oncológico evalúa si iniciar quimioterapia de primera línea con carboplatino o con docetaxel. Contexto: Recursos limitados.',
    vignetteData: [
      { label: 'Edad', value: '47 años' },
      { label: 'Diagnóstico', value: 'Cáncer de mama triple negativo metastásico (RE 0 %, RP 0 %, HER2 0)' },
      { label: 'Diseminación', value: 'Pulmonar y ósea de novo' },
      { label: 'Genética', value: 'Mutación germinal patogénica en BRCA1 (estudio familiar sin costo)' },
      { label: 'Disponibilidad terapéutica', value: 'Platinos, taxanos y antraciclinas; sin PARPi ni inmunoterapia' },
      { label: 'Contexto de recursos', value: 'Recursos limitados' }
    ],
    stem: '¿Cuál es el agente de quimioterapia de elección en primera línea según los resultados del ensayo clínico aleatorizado fase III TNT?',
    rationale: 'En el ensayo clínico aleatorizado de fase III TNT (Tutt et al., Nat Med 2018), en la población general no seleccionada con cáncer de mama triple negativo metastásico (376 pacientes), el carboplatino no demostró mayor actividad que el docetaxel (tasa de respuesta objetiva de 31.4 % vs 34.0 %; p = 0.66). Por el contrario, en el subgrupo preespecificado con mutación patogénica germinal en BRCA1 o BRCA2, el carboplatino duplicó la tasa de respuesta objetiva en comparación con docetaxel (68 % vs 33 %; interacción biomarcador-tratamiento p = 0.01). En un hospital de recursos limitados sin disponibilidad de inhibidores de PARP, el carboplatino en monoterapia constituye el tratamiento de primera línea preferencial debido a la hipersensibilidad de las células deficientes en recombinación homóloga a los agentes inductores de enlaces cruzados en el ADN.',
    guidelineRef: 'ESMO Metastatic Breast Cancer CPG 2026: Sec 5.1; NCCN Breast Cancer Guidelines v4.2026: BINV-20',
    tier: 3,
    difficulty: 2,
    competency: 'treatment_selection',
    molecularSubtypes: ['triple_negativo'],
    trialAcronym: 'TNT',
    trialDoi: '10.1038/s41591-018-0009-7',
    options: [
      {
        letter: 'A',
        body: 'Docetaxel en monoterapia cada 3 semanas, por considerarse el taxano de mayor eficacia frente a cualquier platino en el ensayo TNT.',
        hint: null,
        is_correct: false,
        explanation: 'En el ensayo TNT, en pacientes con mutación germinal en BRCA1/2, docetaxel obtuvo una tasa de respuesta objetiva de solo el 33 % frente al 68 % con carboplatino, demostrando inferioridad en este subgrupo con deficiencia de recombinación homóloga.'
      },
      {
        letter: 'B',
        body: 'Trastuzumab intravenoso en monoterapia cada 3 semanas.',
        hint: null,
        is_correct: false,
        explanation: 'El tumor es biológicamente triple negativo con HER2 0 por inmunohistoquímica, por lo que carece por completo de sobreexpresión del receptor HER2.'
      },
      {
        letter: 'C',
        body: 'Doxorrubicina liposomal pegilada en monoterapia.',
        hint: null,
        is_correct: false,
        explanation: 'Aunque disponible, la evidencia de máxima respuesta frente a taxanos en portadoras de mutación germinal en BRCA proviene específicamente de las sales de platino como el carboplatino según el ensayo TNT.'
      },
      {
        letter: 'D',
        body: 'Tamoxifeno oral en monoterapia diaria.',
        hint: null,
        is_correct: false,
        explanation: 'El tumor es receptor de estrógeno 0 %, por lo que la hormonoterapia no tiene ningún papel terapéutico.'
      },
      {
        letter: 'E',
        body: 'Carboplatino en monoterapia (AUC 6 cada 3 semanas), aprovechando la sensibilidad del déficit de recombinación homóloga demostrada en el ensayo TNT.',
        hint: null,
        is_correct: true,
        explanation: 'En el ensayo fase III TNT, en pacientes con cáncer de mama avanzado y mutación patogénica germinal en BRCA1/2, el carboplatino duplicó la tasa de respuesta objetiva en comparación con docetaxel (68 % vs 33 %; interacción biomarcador-tratamiento p = 0.01). En recursos limitados sin acceso a inhibidores de PARP, el carboplatino es el tratamiento de primera elección.'
      }
    ]
  }
];

async function main() {
  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);

  console.log('=== INICIANDO REGENERACIÓN MANUAL DE LAS 5 PIEZAS DE TIERS ===\n');

  for (const item of itemsToRegen) {
    console.log(`----------------------------------------------------------------`);
    console.log(`Procesando regeneración para prefijo: ${item.previousIdPrefix} (${item.scenarioSlug})...`);

    // 1. Buscar la pregunta anterior
    const minUuid = `${item.previousIdPrefix}-0000-0000-0000-000000000000`;
    const maxUuid = `${item.previousIdPrefix}-ffff-ffff-ffff-ffffffffffff`;
    const { data: oldQs, error: oldQErr } = await supabase
      .from('questions')
      .select('id, version, kind, scenario_id, chapter_id, generation_job_id, status')
      .gte('id', minUuid)
      .lte('id', maxUuid)
      .order('version', { ascending: false })
      .limit(1);

    if (oldQErr || !oldQs || oldQs.length === 0) {
      console.error(`No se encontró la pregunta anterior con prefijo ${item.previousIdPrefix}`);
      continue;
    }
    const oldQ = oldQs[0];
    console.log(`Encontrada versión previa: ${oldQ.id} (v${oldQ.version}, status: ${oldQ.status})`);

    // 2. Buscar el trial correspondiente en la base de datos
    const { data: trialRow, error: trialErr } = await supabase
      .from('trials')
      .select('id, acronym, doi')
      .eq('doi', item.trialDoi)
      .maybeSingle();

    if (trialErr || !trialRow) {
      console.error(`No se encontró el ensayo con DOI ${item.trialDoi} en trials:`, trialErr);
      continue;
    }
    console.log(`Trial vinculado: ${trialRow.acronym} (${trialRow.id})`);

    // 3. Insertar la nueva versión en 'draft_ai'
    const newVersion = (oldQ.version || 1) + 1;
    const { data: insertedQ, error: insertErr } = await supabase
      .from('questions')
      .insert({
        kind: oldQ.kind,
        scenario_id: oldQ.scenario_id,
        chapter_id: oldQ.chapter_id,
        tier: item.tier,
        competency: item.competency,
        difficulty: item.difficulty,
        title: item.title,
        vignette: item.vignette,
        vignette_data: item.vignetteData,
        stem: item.stem,
        rationale: item.rationale,
        guideline_ref: item.guidelineRef,
        molecular_subtypes: item.molecularSubtypes,
        status: 'draft_ai',
        version: newVersion,
        origin: 'ai',
        generation_job_id: oldQ.generation_job_id
      })
      .select('id')
      .single();

    if (insertErr || !insertedQ) {
      console.error(`Error insertando nueva pregunta:`, insertErr);
      continue;
    }

    console.log(`✓ Nueva pregunta creada: ${insertedQ.id} (v${newVersion})`);

    // 4. Insertar question_trials
    const { error: qtErr } = await supabase.from('question_trials').insert({
      question_id: insertedQ.id,
      trial_id: trialRow.id
    });
    if (qtErr) console.error('Error insertando question_trials:', qtErr);

    // 5. Insertar question_options
    const optionsToInsert = item.options.map((opt) => ({
      question_id: insertedQ.id,
      letter: opt.letter,
      body: opt.body,
      hint: opt.hint || null,
      is_correct: opt.is_correct,
      explanation: opt.explanation
    }));

    const { error: optErr } = await supabase.from('question_options').insert(optionsToInsert);
    if (optErr) console.error('Error insertando question_options:', optErr);

    // 6. Marcar la versión previa como 'superseded' y registrar review_events
    const replaceNote = `Sustituida por regeneración manual del agente (${insertedQ.id}): corrección de entornos según docs/TIERS.md solicitada por el coordinador.`;
    await supabase
      .from('questions')
      .update({
        status: 'superseded',
        review_note: replaceNote
      })
      .eq('id', oldQ.id);

    await supabase.from('review_events').insert({
      entity_type: 'questions',
      entity_id: oldQ.id,
      version: oldQ.version,
      from_status: oldQ.status,
      to_status: 'superseded',
      note: replaceNote
    });

    console.log(`✓ Versión previa ${oldQ.id} marcada como 'superseded'.`);

    // 7. Ejecutar verifyDraftAi para la nueva entidad
    console.log(`Ejecutando verifyDraftAi para ${insertedQ.id}...`);
    const verifyReport = await verifyDraftAi({
      entityId: insertedQ.id,
      maxRegenAttempts: 0
    });

    console.log(`Resultado de verify: autoVerified=${verifyReport.autoVerified}, changesRequested=${verifyReport.changesRequested}`);
    if (verifyReport.results.length > 0) {
      const res = verifyReport.results[0];
      console.log(`Estado resultante: ${res.status}`);
      if (res.checks && res.checks.length > 0) {
        const failures = res.checks.filter((c) => !c.passed);
        if (failures.length > 0) {
          console.warn('❌ Checks fallidos:', failures);
        } else {
          console.log(`✓ Todos los ${res.checks.length} checks pasaron exitosamente.`);
        }
      }
    }
  }

  console.log('\n=== REGENERACIÓN Y VERIFICACIÓN COMPLETADAS ===');
}

main().catch(console.error);
