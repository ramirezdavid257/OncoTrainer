/**
 * 20 Casos Ancla para casesTnMetastasico
 */

export const casesTnMetastasico = [
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Triple negativo metastásico de novo con PD-L1 CPS ≥10: pembrolizumab combinado con quimioterapia",
    "vignette": "Mujer de 48 años sin comorbilidades (ECOG 0) acude por tos seca y astenia. La tomografía computarizada demuestra una masa en mama derecha de 3.8 cm con múltiples metástasis pulmonares bilaterales y adenopatías mediastínicas. La biopsia con aguja gruesa pulmonar confirma adenocarcinoma metastásico triple negativo: receptores de estrógeno 0 %, receptores de progesterona 0 %, HER2 0 e Ki-67 80 %. El estudio anatomopatológico con el anticuerpo 22C3 reporta una expresión de PD-L1 con Combined Positive Score (CPS) de 25 (positivo con CPS ≥10). El estudio genético germinal descarta mutaciones en BRCA1 y BRCA2. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Presentación",
        "value": "De novo, metástasis pulmonares y mediastínicas"
      },
      {
        "label": "Inmunohistoquímica",
        "value": "RE 0%, RP 0%, HER2 0, Ki-67 80%"
      },
      {
        "label": "Biomarcadores",
        "value": "PD-L1 CPS 25 (anticuerpo 22C3), gBRCA wild-type"
      }
    ],
    "stem": "¿Cuál es el tratamiento sistémico de primera línea de elección que prolonga significativamente la supervivencia global?",
    "options": [
      {
        "letter": "A",
        "body": "Inmunoterapia con pembrolizumab intravenoso (200 mg cada 3 semanas o 400 mg cada 6 semanas) combinada con quimioterapia (nab-paclitaxel, paclitaxel semanal o gemcitabina-carboplatino).",
        "hint": "Esquema pivotal con beneficio en supervivencia global demostrado en KEYNOTE-355",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo clínico de fase III KEYNOTE-355, en pacientes con cáncer de mama triple negativo metastásico cuyos tumores expresaban PD-L1 con un CPS ≥10, la adición de pembrolizumab a la quimioterapia prolongó significativamente la mediana de supervivencia global en casi 7 meses frente a placebo más quimioterapia (23.0 meses vs 16.1 meses; hazard ratio para muerte 0.73; p = 0.0093) y la supervivencia libre de progresión (9.7 meses vs 5.6 meses; HR 0.65; p = 0.0012).",
        "drugs_used": [
          "Pembrolizumab",
          "Nab-paclitaxel"
        ]
      },
      {
        "letter": "B",
        "body": "Quimioterapia exclusiva con paclitaxel en monoterapia sin inmunoterapia.",
        "hint": "Omisión del inhibidor de punto de control en tumor con biomarcador positivo",
        "is_correct": false,
        "explanation": "Incorrecta. Omitir pembrolizumab en una paciente con CPS ≥10 priva a la enferma de una ganancia probada de supervivencia global de 7 meses.",
        "drugs_used": [
          "Paclitaxel"
        ]
      },
      {
        "letter": "C",
        "body": "Pembrolizumab en monoterapia sin quimioterapia citotóxica.",
        "hint": "Monoterapia de inmunoterapia en primera línea",
        "is_correct": false,
        "explanation": "Incorrecta. En primera línea de cáncer de mama triple negativo, la monoterapia con pembrolizumab rinde bajas tasas de respuesta; la quimioterapia es sinérgica y mandatoria para inducir muerte celular inmunogénica.",
        "drugs_used": [
          "Pembrolizumab"
        ]
      },
      {
        "letter": "D",
        "body": "Sacituzumab govitecan en monoterapia de primera línea.",
        "hint": "ADC posicionado en líneas posteriores",
        "is_correct": false,
        "explanation": "Incorrecta. El ensayo ASCENT validó sacituzumab govitecan tras al menos dos líneas sistémicas previas (o una línea con recaída rápida posneoadyuvancia); no sustituye al estándar de primera línea en PD-L1 CPS ≥10.",
        "drugs_used": [
          "Sacituzumab govitecan"
        ]
      },
      {
        "letter": "E",
        "body": "Tratar con tamoxifeno 20 mg/día por vía oral.",
        "hint": "Hormonoterapia en tumor sin receptores hormonales",
        "is_correct": false,
        "explanation": "Incorrecta. Los receptores hormonales son completamente negativos (0 %); la hormonoterapia carece de diana biológica.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      }
    ],
    "rationale": "En el ensayo clínico de fase III KEYNOTE-355, en pacientes con cáncer de mama triple negativo metastásico previamente no tratado con expresión de PD-L1 con Combined Positive Score (CPS) ≥10, la adición de pembrolizumab a la quimioterapia (taxano o gemcitabina-carboplatino) demostró una prolongación estadísticamente significativa de la supervivencia global ( meses vs 16.1 meses; hazard ratio para muerte 0.73) y de la supervivencia libre de progresión ( meses vs 5.6 meses).",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 5.1; NCCN Breast Cancer Guidelines v4.2026: BINV-20",
    "trial_dois": [
      "10.1016/S0140-6736(20)32531-9",
      "10.1056/NEJMoa2202809"
    ],
    "drug_names": [
      "Pembrolizumab",
      "Nab-paclitaxel"
    ],
    "notes_for_reviewer": "Dato decisivo: Metastásico TNBC con PD-L1 CPS ≥10 en Tier 1; pembrolizumab + quimioterapia con prolongación de OS a 23.0 meses según ensayo KEYNOTE-355.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 2,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Triple negativo metastásico en Tier 2 con PD-L1 CPS ≥10: pembrolizumab más paclitaxel convencional semanal",
    "vignette": "Mujer de 52 años con carcinoma mamario ductal infiltrante triple negativo metastásico (RE 0 %, RP 0 %, HER2 0) de novo con metástasis hepáticas y ganglionares. El laboratorio de patología molecular reporta PD-L1 CPS de 18 (positivo ≥10 con anticuerpo 22C3). El hospital de Tier 2 dispone de pembrolizumab y de quimioterapias citotóxicas estándar (paclitaxel convencional, gemcitabina, carboplatino), pero no dispone de nab-paclitaxel por limitaciones de catálogo. La paciente tolera premedicación con dexametasona y antihistamínicos. Contexto: recursos intermedios [Tier 2].",
    "vignette_data": [
      {
        "label": "PD-L1",
        "value": "CPS 18 (positivo ≥10)"
      },
      {
        "label": "Disponibilidad Tier 2",
        "value": "Pembrolizumab y paclitaxel convencional disponibles; sin nab-paclitaxel"
      },
      {
        "label": "Estado funcional",
        "value": "ECOG 1, función hepática conservada"
      }
    ],
    "stem": "¿Cuál es la combinación de primera línea de elección alcanzable en este centro?",
    "options": [
      {
        "letter": "A",
        "body": "Pembrolizumab intravenoso combinado con paclitaxel convencional semanal (80-90 mg/m2 los días 1, 8 y 15 cada 28 días) o gemcitabina más carboplatino.",
        "hint": "Esquema validado en KEYNOTE-355 utilizando quimioterapia convencional",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo KEYNOTE-355, los compañeros de quimioterapia permitidos incluyeron paclitaxel convencional semanal, nab-paclitaxel o gemcitabina-carboplatino, demostrando beneficio consistente en todos los estratos de quimioterapia. En centros de Tier 2 sin nab-paclitaxel, la combinación de pembrolizumab con paclitaxel convencional semanal (con premedicación estándar) o gemcitabina-carboplatino es el tratamiento de elección.",
        "drugs_used": [
          "Pembrolizumab",
          "Paclitaxel"
        ]
      },
      {
        "letter": "B",
        "body": "Suspender pembrolizumab y administrar únicamente paclitaxel convencional por falta de nab-paclitaxel.",
        "hint": "Renuncia innecesaria al beneficio de supervivencia de la inmunoterapia",
        "is_correct": false,
        "explanation": "Incorrecta. El beneficio de pembrolizumab fue idéntico con paclitaxel convencional y con nab-paclitaxel; prescindir de la inmunoterapia teniendo el fármaco disponible empeora el pronóstico.",
        "drugs_used": [
          "Paclitaxel"
        ]
      },
      {
        "letter": "C",
        "body": "Monoterapia con capecitabina oral.",
        "hint": "Tratamiento subóptimo en primera línea metastásica con diana inmunológica",
        "is_correct": false,
        "explanation": "Incorrecta. La capecitabina en monoterapia no sustituye al estándar de quimioinmunoterapia de primera línea.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "D",
        "body": "Trastuzumab más pembrolizumab.",
        "hint": "Terapia anti-HER2 en tumor HER2 0",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es HER2 0; los agentes anti-HER2 carecen de actividad.",
        "drugs_used": [
          "Trastuzumab"
        ]
      },
      {
        "letter": "E",
        "body": "Observación clínica diferiendo el inicio hasta que aparezcan síntomas graves.",
        "hint": "Nihilismo terapéutico en metástasis hepáticas activas",
        "is_correct": false,
        "explanation": "Incorrecta. El cáncer triple negativo metastásico progresa rápidamente y requiere tratamiento inmediato.",
        "drugs_used": []
      }
    ],
    "rationale": "En el ensayo clínico de fase III KEYNOTE-355, el beneficio de pembrolizumab en supervivencia global y libre de progresión fue consistente independientemente de si el socio de quimioterapia utilizado fue paclitaxel convencional, nab-paclitaxel o gemcitabina-carboplatino, respaldando plenamente el uso de paclitaxel convencional en entornos de Tier 2.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 5.1; NCCN Breast Cancer Guidelines v4.2026: BINV-20",
    "trial_dois": [
      "10.1056/NEJMoa2202809"
    ],
    "drug_names": [
      "Pembrolizumab",
      "Paclitaxel"
    ],
    "notes_for_reviewer": "Dato decisivo: Metastásico TNBC con CPS ≥10 en Tier 2 sin nab-paclitaxel; pembrolizumab con paclitaxel convencional es el estándar según KEYNOTE-355.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Triple negativo metastásico en centro sin acceso a inmunoterapia (Tier 3): quimioterapia citotóxica secuencial",
    "vignette": "Mujer de 50 años consulta en un hospital público comarcal por masa mamaria izquierda ulcerada de 4 cm y múltiples metástasis pulmonares y pleurales de novo. La biopsia confirma carcinoma ductal infiltrante grado 3, RE 0 %, RP 0 %, HER2 0, Ki-67 80 %. El centro no dispone de pruebas de PD-L1 ni de inhibidores de punto de control inmunitario ni de inhibidores de PARP por falta de cobertura. Dispone de quimioterapia citotóxica esencial: paclitaxel, docetaxel, carboplatino, doxorrubicina y capecitabina. La paciente tiene un ECOG 1 y analítica general normal. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Diagnóstico",
        "value": "Metastásico de novo pulmonar y pleural"
      },
      {
        "label": "Biomarcadores",
        "value": "RE 0%, RP 0%, HER2 0 (Sin determinación de PD-L1)"
      },
      {
        "label": "Disponibilidad Tier 3",
        "value": "Quimioterapia esencial disponible; sin inmunoterapia"
      }
    ],
    "stem": "¿Cuál es el tratamiento de primera línea de elección en este entorno de recursos limitados?",
    "options": [
      {
        "letter": "A",
        "body": "Quimioterapia en monoterapia con paclitaxel semanal (80 mg/m2 los días 1, 8 y 15 cada 28 días) o carboplatino intravenoso (AUC 5-6 cada 3 semanas).",
        "hint": "Monoterapia citotóxica estándar de primera línea en ausencia de inmunoterapia",
        "is_correct": true,
        "explanation": "Correcta. En centros de Tier 3 donde no se dispone de pembrolizumab ni de determinación de PD-L1, el estándar de tratamiento de primera línea de acuerdo con las guías de la OMS y consensos internacionales es la quimioterapia secuencial en monoterapia con un taxano (paclitaxel semanal) o una sal de platino (carboplatino), ofreciendo tasas elevadas de respuesta con toxicidad manejable.",
        "drugs_used": [
          "Paclitaxel"
        ]
      },
      {
        "letter": "B",
        "body": "Poliquimioterapia triple con doxorrubicina, paclitaxel y ciclofosfamida cada 2 semanas.",
        "hint": "Alta toxicidad sin beneficio demostrado en supervivencia global",
        "is_correct": false,
        "explanation": "Incorrecta. Las combinaciones triples citotóxicas inducen mielosupresión grave sin aportar ganancia en supervivencia global frente al uso secuencial en monoterapia.",
        "drugs_used": [
          "Doxorrubicina",
          "Paclitaxel",
          "Ciclofosfamida"
        ]
      },
      {
        "letter": "C",
        "body": "Hormonoterapia empírica con tamoxifeno.",
        "hint": "Tratamiento hormonal en tumor triple negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor carece de receptores de estrógeno y progesterona (0 %); el tamoxifeno no tiene ninguna actividad biológica.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "D",
        "body": "Trastuzumab deruxtecan intravenoso.",
        "hint": "ADC no disponible en Tier 3 y sin indicación en primera línea HER2 0",
        "is_correct": false,
        "explanation": "Incorrecta. T-DXd no está disponible en Tier 3 y carece de aprobación en primera línea en tumores HER2 0.",
        "drugs_used": [
          "Trastuzumab deruxtecan"
        ]
      },
      {
        "letter": "E",
        "body": "Derivar exclusivamente a sedación paliativa terminal.",
        "hint": "Abandono de paciente candidata a tratamiento citotóxico",
        "is_correct": false,
        "explanation": "Incorrecta. Con un ECOG 1 la paciente tiene alta probabilidad de respuesta y mejoría clínica con quimioterapia estándar.",
        "drugs_used": []
      }
    ],
    "rationale": "En entornos de recursos limitados (Tier 3) sin acceso a inmunoterapia o determinación de PD-L1, las guías internacionales (ESMO/NCCN) indican el inicio de quimioterapia sistémica en monoterapia (paclitaxel semanal o carboplatino), reservando combinaciones de quimioterapia exclusivamente para situaciones de crisis visceral.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 5.2; NCCN Breast Cancer Guidelines v4.2026: BINV-20",
    "trial_dois": [
      "10.1016/S0140-6736(20)32531-9"
    ],
    "drug_names": [
      "Paclitaxel"
    ],
    "notes_for_reviewer": "Dato decisivo: Metastásico TNBC en Tier 3 sin inmunoterapia ni prueba de PD-L1; quimioterapia en monoterapia con paclitaxel semanal o carboplatino.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 1,
    "competency": "biomarker_interpretation",
    "difficulty": 2,
    "title": "Evaluación diagnóstica de PD-L1 en cáncer triple negativo metastásico: diferencias entre CPS (22C3) y células inmunes (SP142)",
    "vignette": "Mujer de 54 años con diagnóstico reciente de recurrencia metastásica pleural de carcinoma triple negativo. El patólogo del hospital remite informe inmunohistoquímico que evalúa la expresión de PD-L1. El oncólogo médico debe decidir la indicación de inmunoterapia de primera línea y revisa la metodología analítica empleada. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Biomarcador solicitado",
        "value": "PD-L1 en muestra tumoral metastásica"
      },
      {
        "label": "Anticuerpo disponible",
        "value": "Clon 22C3 (Dako PharmDx)"
      },
      {
        "label": "Objetivo clínico",
        "value": "Selección de inmunoterapia de primera línea"
      }
    ],
    "stem": "¿Cuál es la regla de puntuación y el punto de corte establecido para indicar pembrolizumab según el ensayo pivotal KEYNOTE-355?",
    "options": [
      {
        "letter": "A",
        "body": "Se debe emplear el Combined Positive Score (CPS) evaluado con el anticuerpo 22C3, calculando el número de células PD-L1 positivas (células tumorales, linfocitos y macrófagos) dividido entre el número total de células tumorales viables multiplicado por 100, siendo el punto de corte positivo para pembrolizumab un CPS ≥10.",
        "hint": "Fórmula estandarizada de CPS y corte de eficacia de KEYNOTE-355",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo pivotal fase III KEYNOTE-355, la selección de pacientes para pembrolizumab se basó en el anticuerpo 22C3 y el algoritmo Combined Positive Score (CPS). El beneficio estadísticamente significativo en supervivencia global se demostró exclusivamente en el subgrupo con CPS ≥10. El anticuerpo SP142 (usado con atezolizumab) evalúa porcentaje de área de células inmunes (IC ≥1 %), siendo plataformas no intercambiables.",
        "drugs_used": [
          "Pembrolizumab"
        ]
      },
      {
        "letter": "B",
        "body": "Evaluar exclusivamente el porcentaje de células tumorales (TPS) con un punto de corte de ≥50 %, ignorando las células inmunes.",
        "hint": "Algoritmo TPS utilizado en cáncer de pulmón no microcítico, no en mama",
        "is_correct": false,
        "explanation": "Incorrecta. El TPS excluye a los linfocitos y macrófagos intratumorales; en cáncer de mama triple negativo el algoritmo validado es el CPS (Combined Positive Score).",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Los ensayos con 22C3 y SP142 son totalmente intercambiables con cualquier corte numérico.",
        "hint": "Concordancia discordante demostrada en estudios analíticos",
        "is_correct": false,
        "explanation": "Incorrecta. Los estudios analíticos demostraron que SP142 y 22C3 tienen tasas de positividad dispares y no son metodológicamente intercambiables.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Cualquier expresión de PD-L1 con CPS ≥1 justifica el uso de pembrolizumab con beneficio demostrado en supervivencia global.",
        "hint": "Falta de significación estadística en OS para CPS ≥1 en KEYNOTE-355",
        "is_correct": false,
        "explanation": "Incorrecta. En KEYNOTE-355, en la población con CPS ≥1 la supervivencia global no alcanzó significación estadística (p = 0.056); el beneficio se restringe a CPS ≥10.",
        "drugs_used": []
      },
      {
        "letter": "E",
        "body": "La determinación de PD-L1 en sangre circulante sustituye a la biopsia de tejido.",
        "hint": "Prueba no validada",
        "is_correct": false,
        "explanation": "Incorrecta. La evaluación de PD-L1 debe realizarse obligatoriamente en biopsia de tejido tumoral fijado en formalina.",
        "drugs_used": []
      }
    ],
    "rationale": "El ensayo fase III KEYNOTE-355 estableció de forma rigurosa que el ensayo de diagnóstico acompañante para pembrolizumab en cáncer de mama avanzado es el anticuerpo 22C3 evaluado mediante el Combined Positive Score (CPS), que cuantifica la tinción de membrana en células tumorales y células inmunes mononucleares estromales en relación con las células tumorales viables, demostrando prolongación de la supervivencia global únicamente en pacientes con CPS ≥10.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 2.1 / Sec 5.1; NCCN Breast Cancer Guidelines v4.2026: BINV-20",
    "trial_dois": [
      "10.1056/NEJMoa2202809"
    ],
    "drug_names": [
      "Pembrolizumab"
    ],
    "notes_for_reviewer": "Dato decisivo: Evaluación diagnóstica de PD-L1 en TNBC metastásico en Tier 1; algoritmo CPS con anticuerpo 22C3 y punto de corte CPS ≥10 según ensayo KEYNOTE-355.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 2,
    "competency": "biomarker_interpretation",
    "difficulty": 1,
    "title": "Recaída metastásica de cáncer triple negativo: estudio obligatorio de PD-L1 y secuenciación germinal de BRCA1/2",
    "vignette": "Mujer de 42 años intervenida hace 2 años por cáncer de mama triple negativo operable consulta por disnea y nódulo supraclavicular izquierdo. La biopsia ganglionar supraclavicular confirma adenocarcinoma metastásico triple negativo (RE 0 %, RP 0 %, HER2 0). La paciente no contaba con estudios genéticos previos. El equipo de oncología planifica el abordaje molecular para seleccionar la terapia sistémica de primera línea. Contexto: recursos intermedios con acceso a inmunoterapia y pruebas germinales [Tier 2].",
    "vignette_data": [
      {
        "label": "Diagnóstico",
        "value": "Recidiva metastásica de carcinoma triple negativo"
      },
      {
        "label": "Antecedentes genéticos",
        "value": "Sin estudio previo de BRCA"
      },
      {
        "label": "Objetivo",
        "value": "Planificación de biomarcadores de primera línea"
      }
    ],
    "stem": "¿Cuáles son los dos biomarcadores prioritarios que deben determinarse de forma mandatoria según las guías ESMO y NCCN?",
    "options": [
      {
        "letter": "A",
        "body": "Determinación de la expresión de PD-L1 en la biopsia metastásica (mediante CPS con anticuerpo 22C3) y solicitud de secuenciación genética germinal para variantes patogénicas en BRCA1 y BRCA2.",
        "hint": "Biomarcadores mandatorios de primera línea en cáncer triple negativo metastásico",
        "is_correct": true,
        "explanation": "Correcta. De acuerdo con las guías de ESMO (2026) y NCCN, en toda paciente con cáncer de mama triple negativo metastásico es obligatorio determinar de forma inmediata la expresión de PD-L1 en el tejido tumoral (para definir la adición de pembrolizumab en primera línea) y realizar estudio genético germinal de BRCA1 y BRCA2 (para definir la indicación de inhibidores de PARP como olaparib/talazoparib o platinos).",
        "drugs_used": []
      },
      {
        "letter": "B",
        "body": "Solicitar únicamente mutaciones en ESR1 en sangre y posponer cualquier otro estudio.",
        "hint": "Biomarcador exclusivo de resistencia a inhibidores de aromatasa en tumores luminales",
        "is_correct": false,
        "explanation": "Incorrecta. Las mutaciones en ESR1 son exclusivas de tumores luminales con receptores hormonales positivos y carecen de relevancia en cáncer triple negativo.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "No realizar ningún biomarcador y prescribir quimioterapia empírica sin más estudios.",
        "hint": "Pérdida de oportunidad de inmunoterapia y terapias dirigidas",
        "is_correct": false,
        "explanation": "Incorrecta. Determinar PD-L1 y gBRCA impacta directamente en la elección de la terapia y en la supervivencia de la paciente.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Solicitar únicamente niveles séricos de antígeno carcinoembrionario (CEA) para guiar la quimioterapia.",
        "hint": "Marcador tumoral inespecífico no accionable para dianas terapéuticas",
        "is_correct": false,
        "explanation": "Incorrecta. Los marcadores tumorales séricos no condicionan la indicación de inmunoterapia ni de fármacos dirigidos.",
        "drugs_used": []
      },
      {
        "letter": "E",
        "body": "Determinar únicamente amplificación de HER2 mediante PCR en orina.",
        "hint": "Técnica no validada",
        "is_correct": false,
        "explanation": "Incorrecta. La determinación de HER2 en orina carece de base científica y validación.",
        "drugs_used": []
      }
    ],
    "rationale": "Las recomendaciones de práctica clínica de la ESMO (2026) y de la NCCN dictaminan que al diagnóstico de cáncer de mama triple negativo metastásico, la determinación de la expresión de PD-L1 en el tejido tumoral reciente y el asesoramiento genético con estudio de mutaciones germinales en BRCA1/2 son esenciales para guiar las decisiones terapéuticas de primera línea.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 2.1 / Sec 5.1; NCCN Breast Cancer Guidelines v4.2026: BINV-20",
    "trial_dois": [
      "10.1056/NEJMoa2202809",
      "10.1056/NEJMoa1706450"
    ],
    "drug_names": [],
    "notes_for_reviewer": "Dato decisivo: Recaída de TNBC metastásico en Tier 2; indicación obligada de PD-L1 CPS (para pembrolizumab) y estudio germinal de BRCA1/2 (para PARPi).",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Triple negativo metastásico con mutación en gBRCA1 y PD-L1 negativo: terapia dirigida con olaparib (OlympiAD)",
    "vignette": "Mujer de 38 años portadora confirmada de mutación patogénica germinal en BRCA1 (185delAG) presenta recaída metastásica ósea y pulmonar de adenocarcinoma mamario triple negativo (RE 0 %, RP 0 %, HER2 0). El análisis de PD-L1 con anticuerpo 22C3 resulta negativo con CPS de 2 (inferior al umbral de 10). Mantiene ECOG 0 con analítica hematológica y renal normales. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Mutación germinal",
        "value": "BRCA1 patogénica confirmada"
      },
      {
        "label": "PD-L1",
        "value": "CPS 2 (negativo, <10)"
      },
      {
        "label": "Subtipo",
        "value": "Triple negativo metastásico"
      }
    ],
    "stem": "¿Cuál es la terapia oral de elección que demostró superioridad frente a quimioterapia en el ensayo fase III OlympiAD?",
    "options": [
      {
        "letter": "A",
        "body": "Olaparib oral (300 mg dos veces al día en comprimidos) en monoterapia.",
        "hint": "Inhibidor de PARP con superioridad demostrada en OlympiAD frente a quimioterapia",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo clínico aleatorizado de fase III OlympiAD, en pacientes con cáncer de mama metastásico HER2 negativo y mutación patogénica germinal en BRCA1 o BRCA2, la monoterapia con olaparib demostró una prolongación estadísticamente significativa de la supervivencia libre de progresión frente a la quimioterapia estándar a elección del investigador (7.0 meses vs 4.2 meses; HR 0.58; p < 0.001) y una tasa de respuesta del 59.9 % vs 28.8 % con menor toxicidad.",
        "drugs_used": [
          "Olaparib"
        ]
      },
      {
        "letter": "B",
        "body": "Pembrolizumab combinado con paclitaxel.",
        "hint": "Inmunoterapia en tumor PD-L1 negativo (CPS <10)",
        "is_correct": false,
        "explanation": "Incorrecta. En pacientes con CPS <10, el ensayo KEYNOTE-355 no demostró beneficio estadísticamente significativo en supervivencia global de pembrolizumab.",
        "drugs_used": [
          "Pembrolizumab",
          "Paclitaxel"
        ]
      },
      {
        "letter": "C",
        "body": "Hormonoterapia con anastrozol oral.",
        "hint": "Ineficacia en tumores con receptores de estrógeno 0%",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es triple negativo y no expresa receptores de estrógeno.",
        "drugs_used": [
          "Anastrozol"
        ]
      },
      {
        "letter": "D",
        "body": "Trastuzumab deruxtecan de entrada.",
        "hint": "ADC en tumor HER2 0 sin líneas previas",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es HER2 0 estricto y no cumple criterios de HER2-low ni de líneas previas de tratamiento.",
        "drugs_used": [
          "Trastuzumab deruxtecan"
        ]
      },
      {
        "letter": "E",
        "body": "Observación y analgesia paliativa sin tratamiento sistémico antitumoral.",
        "hint": "Nihilismo terapéutico inapropiado",
        "is_correct": false,
        "explanation": "Incorrecta. La paciente es joven, ECOG 0 y candidata prioritaria a tratamiento dirigido activo.",
        "drugs_used": []
      }
    ],
    "rationale": "El ensayo de fase III OlympiAD demostró que en pacientes con cáncer de mama avanzado HER2 negativo y mutación germinal en BRCA1 o BRCA2, la terapia dirigida con el inhibidor de PARP olaparib en monoterapia ofrece una prolongación significativa de la supervivencia libre de progresión en comparación con la quimioterapia estándar (mediana de 7.0 meses vs 4.2 meses; hazard ratio para progresión o muerte 0.58; IC 95 % 0.43 a 0.80; p < 0.001).",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 5.1; NCCN Breast Cancer Guidelines v4.2026: BINV-20",
    "trial_dois": [
      "10.1056/NEJMoa1706450"
    ],
    "drug_names": [
      "Olaparib"
    ],
    "notes_for_reviewer": "Dato decisivo: Metastásico TNBC con gBRCA1 mutado y PD-L1 CPS <10 en Tier 1; olaparib en monoterapia según ensayo OlympiAD.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 2,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Triple negativo metastásico con mutación en gBRCA1/2 en Tier 2: monoterapia con talazoparib (EMBRACA)",
    "vignette": "Mujer de 44 años con cáncer de mama metastásico triple negativo (RE 0 %, RP 0 %, HER2 0, Ki-67 75 %) y confirmación de mutación patogénica en BRCA2 presenta progresión tras una primera línea de quimioterapia. El hospital dispone de cobertura de inhibidores de PARP orales (talazoparib y olaparib), pero no de anticuerpos conjugados. La paciente mantiene ECOG 1 con hemoglobina de 11.2 g/dL y plaquetas de 180.000/mm3. Contexto: recursos intermedios [Tier 2].",
    "vignette_data": [
      {
        "label": "Mutación",
        "value": "BRCA2 patogénica germinal"
      },
      {
        "label": "Disponibilidad Tier 2",
        "value": "PARPi (talazoparib/olaparib) disponibles; sin ADCs"
      },
      {
        "label": "Subtipo",
        "value": "Triple negativo metastásico"
      }
    ],
    "stem": "¿Cuál es el inhibidor de PARP y su evidencia de superioridad según el ensayo fase III EMBRACA?",
    "options": [
      {
        "letter": "A",
        "body": "Talazoparib oral (1 mg una vez al día en monoterapia); el ensayo EMBRACA demostró prolongar significativamente la supervivencia libre de progresión frente a quimioterapia citotóxica.",
        "hint": "Evidencia del ensayo EMBRACA con talazoparib en gBRCA mutado",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo de fase III EMBRACA, talazoparib oral en monoterapia prolongó significativamente la supervivencia libre de progresión en comparación con la quimioterapia estándar a elección del investigador (8.6 meses vs 5.6 meses; HR 0.54; p < 0.001) y más que duplicó la tasa de respuesta objetiva (62.6 % vs 27.2 %), con un perfil favorable de tolerancia.",
        "drugs_used": [
          "Talazoparib"
        ]
      },
      {
        "letter": "B",
        "body": "Poliquimioterapia con doxorrubicina y ciclofosfamida.",
        "hint": "Quimioterapia agresiva cuando hay opción oral dirigida disponible",
        "is_correct": false,
        "explanation": "Incorrecta. Disponiendo de talazoparib, la terapia oral con PARPi es de primera elección sobre esquemas citotóxicos basados en antraciclinas.",
        "drugs_used": [
          "Doxorrubicina",
          "Ciclofosfamida"
        ]
      },
      {
        "letter": "C",
        "body": "Tratar con tamoxifeno oral en monoterapia.",
        "hint": "Ineficacia en tumor receptor negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es triple negativo y la hormonoterapia carece de diana terapéutica.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "D",
        "body": "Prescribir pembrolizumab en monoterapia.",
        "hint": "Monoterapia de inmunoterapia sin determinación de PD-L1",
        "is_correct": false,
        "explanation": "Incorrecta. Pembrolizumab en monoterapia no sustituye a un inhibidor de PARP con diana genética específica comprobada.",
        "drugs_used": [
          "Pembrolizumab"
        ]
      },
      {
        "letter": "E",
        "body": "Suspender todo tratamiento y diferir controles.",
        "hint": "Omisión terapéutica en paciente candidata a tratamiento activo",
        "is_correct": false,
        "explanation": "Incorrecta. La paciente presenta una alteración molecular altamente sensible a inhibidores de PARP.",
        "drugs_used": []
      }
    ],
    "rationale": "En el ensayo clínico de fase III EMBRACA, en pacientes con cáncer de mama avanzado portadoras de mutaciones germinales en BRCA1 o BRCA2, talazoparib mejoró significativamente la supervivencia libre de progresión frente a la quimioterapia estándar (mediana de 8.6 meses vs 5.6 meses; hazard ratio para progresión o muerte 0.54; IC 95 % 0.41 a 0.71; p < 0.001).",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 5.1; NCCN Breast Cancer Guidelines v4.2026: BINV-20",
    "trial_dois": [
      "10.1056/NEJMoa1802905"
    ],
    "drug_names": [
      "Talazoparib"
    ],
    "notes_for_reviewer": "Dato decisivo: Metastásico TNBC con mutación en gBRCA2 en Tier 2; talazoparib en monoterapia según ensayo EMBRACA.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Triple negativo metastásico con mutación en gBRCA1 en Tier 3: superioridad del carboplatino sobre taxanos (ensayo TNT)",
    "vignette": "Mujer de 47 años con cáncer de mama triple negativo metastásico pulmonar y óseo de novo portadora conocida de mutación patogénica en BRCA1 consulta en un hospital público comarcal. El centro de Tier 3 no tiene disponibilidad de inhibidores de PARP (olaparib, talazoparib) ni inmunoterapia, pero cuenta con sales de platino (carboplatino, cisplatino), taxanos (docetaxel, paclitaxel) y antraciclinas. El comité debate entre iniciar con carboplatino o con docetaxel. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Mutación germinal",
        "value": "BRCA1 patogénica confirmada"
      },
      {
        "label": "Disponibilidad Tier 3",
        "value": "Carboplatino y docetaxel disponibles; sin PARPi"
      },
      {
        "label": "Dilema clínico",
        "value": "Selección del citotóxico preferido en gBRCA mutado"
      }
    ],
    "stem": "¿Cuál es el agente de quimioterapia de elección según los resultados del ensayo fase III TNT (Tutt et al., Nature Medicine 2018)?",
    "options": [
      {
        "letter": "A",
        "body": "Carboplatino en monoterapia (AUC 6 cada 3 semanas); en el ensayo TNT duplicó la tasa de respuesta objetiva frente a docetaxel en pacientes con mutación germinal en BRCA1/2.",
        "hint": "Evidencia pivotal del ensayo TNT en el subgrupo gBRCA mutado",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo aleatorizado fase III TNT, en la población global con cáncer triple negativo no seleccionado no hubo diferencias entre carboplatino y docetaxel. Sin embargo, en el subgrupo preespecificado con mutación germinal en BRCA1/2, el carboplatino duplicó la tasa de respuesta objetiva en comparación con docetaxel (68 % vs 33 %; p = 0.01) y prolongó significativamente la supervivencia libre de progresión.",
        "drugs_used": [
          "Carboplatino"
        ]
      },
      {
        "letter": "B",
        "body": "Docetaxel cada 3 semanas por considerarse el estándar superior a cualquier platino en el ensayo TNT.",
        "hint": "Error en la interpretación de los subgrupos de TNT",
        "is_correct": false,
        "explanation": "Incorrecta. El ensayo TNT demostró específicamente que en presencia de mutación en gBRCA1/2 el carboplatino es categóricamente superior a docetaxel.",
        "drugs_used": [
          "Docetaxel"
        ]
      },
      {
        "letter": "C",
        "body": "Tamoxifeno oral en monoterapia.",
        "hint": "Hormonoterapia en tumor receptor negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es RE 0 % y el tamoxifeno carece de actividad.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "D",
        "body": "Doxorrubicina liposomal pegilada en monoterapia.",
        "hint": "Fármaco que no aprovecha la deficiencia de recombinación homóloga",
        "is_correct": false,
        "explanation": "Incorrecta. Las células con deficiencia de recombinación homóloga por déficit de BRCA son exquisitamente sensibles a los agentes inductores de enlaces cruzados en el ADN como el carboplatino.",
        "drugs_used": [
          "Doxorrubicina liposomal pegilada"
        ]
      },
      {
        "letter": "E",
        "body": "Trastuzumab en monoterapia.",
        "hint": "Terapia anti-HER2 en tumor HER2 0",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es HER2 negativo.",
        "drugs_used": [
          "Trastuzumab"
        ]
      }
    ],
    "rationale": "En el ensayo clínico de fase III TNT (Nature Medicine 2018), en pacientes con cáncer de mama avanzado y mutación patogénica germinal en BRCA1 o BRCA2, el carboplatino demostró una tasa de respuesta objetiva del 68 % frente al 33 % con docetaxel (interacción biomarcador-tratamiento p = 0.01) y una duplicación de la supervivencia libre de progresión, confirmando al platino como la quimioterapia de primera elección en gBRCA mutado en ausencia de PARPi.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 5.1; NCCN Breast Cancer Guidelines v4.2026: BINV-20",
    "trial_dois": [
      "10.1038/s41591-018-0009-7"
    ],
    "drug_names": [
      "Carboplatino"
    ],
    "notes_for_reviewer": "Dato decisivo: Metastásico TNBC con gBRCA1 mutado en Tier 3 sin PARPi; carboplatino duplica la tasa de respuesta frente a docetaxel según ensayo TNT.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Triple negativo metastásico sin dianas moleculares (PD-L1 negativo, gBRCA salvaje): quimioterapia estándar de primera línea",
    "vignette": "Mujer de 56 años con adenocarcinoma mamario ductal infiltrante triple negativo metastásico hepático y ganglionar de novo (RE 0 %, RP 0 %, HER2 0). El estudio molecular reporta PD-L1 CPS de 2 (negativo, corte <10) y panel germinal sin mutaciones en BRCA1 ni BRCA2. La paciente presenta buen estado general (ECOG 0) y función orgánica normal. El equipo médico evalúa si existe indicación de añadir pembrolizumab a la quimioterapia. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "PD-L1",
        "value": "CPS 2 (negativo, umbral <10)"
      },
      {
        "label": "Estudio germinal",
        "value": "BRCA1/2 salvaje (wild-type)"
      },
      {
        "label": "Subtipo",
        "value": "Triple negativo metastásico"
      }
    ],
    "stem": "¿Cuál es la recomendación terapéutica de primera línea sustentada en los resultados de KEYNOTE-355?",
    "options": [
      {
        "letter": "A",
        "body": "Quimioterapia estándar (como paclitaxel semanal, nab-paclitaxel o gemcitabina con carboplatino) sin pembrolizumab; en el ensayo KEYNOTE-355 no se demostró beneficio estadísticamente significativo en supervivencia con CPS <10.",
        "hint": "Omisión de inmunoterapia en tumores con CPS <10",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo de fase III KEYNOTE-355, la adición de pembrolizumab a la quimioterapia no demostró beneficio estadísticamente significativo en supervivencia libre de progresión ni en supervivencia global en pacientes cuyos tumores expresaban PD-L1 con un CPS <10. Por tanto, en pacientes PD-L1 negativas sin mutación en BRCA, el estándar de primera línea es la quimioterapia sola.",
        "drugs_used": [
          "Paclitaxel"
        ]
      },
      {
        "letter": "B",
        "body": "Añadir pembrolizumab a la quimioterapia independientemente del resultado de CPS.",
        "hint": "Uso de inmunoterapia sin respaldo de eficacia en biomarcador negativo",
        "is_correct": false,
        "explanation": "Incorrecta. En la enfermedad metastásica (a diferencia del escenario neoadyuvante temprano), el beneficio de pembrolizumab está estrictamente restringido a pacientes con CPS ≥10.",
        "drugs_used": [
          "Pembrolizumab"
        ]
      },
      {
        "letter": "C",
        "body": "Olaparib en monoterapia.",
        "hint": "PARPi en paciente con BRCA salvaje",
        "is_correct": false,
        "explanation": "Incorrecta. Olaparib carece de indicación en ausencia de mutación germinal patogénica en BRCA1/2.",
        "drugs_used": [
          "Olaparib"
        ]
      },
      {
        "letter": "D",
        "body": "Tratar con anastrozol oral en monoterapia.",
        "hint": "Hormonoterapia en tumor sin diana endocrina",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es RE 0 % y los inhibidores de aromatasa no tienen diana.",
        "drugs_used": [
          "Anastrozol"
        ]
      },
      {
        "letter": "E",
        "body": "Sacituzumab govitecan en primera línea de entrada.",
        "hint": "Uso prematuro de ADC",
        "is_correct": false,
        "explanation": "Incorrecta. Sacituzumab govitecan está aprobado a partir de la segunda línea tras tratamiento citotóxico previo.",
        "drugs_used": [
          "Sacituzumab govitecan"
        ]
      }
    ],
    "rationale": "En el ensayo clínico fase III KEYNOTE-355, la adición de pembrolizumab a la quimioterapia de primera línea en cáncer de mama triple negativo avanzado no aportó una mejoría estadísticamente significativa en supervivencia en la población con intención de tratar ni en el grupo con CPS <10, por lo que las guías ESMO y NCCN reservan la inmunoterapia exclusivamente para pacientes con CPS ≥10.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 5.1; NCCN Breast Cancer Guidelines v4.2026: BINV-20",
    "trial_dois": [
      "10.1016/S0140-6736(20)32531-9",
      "10.1056/NEJMoa2202809"
    ],
    "drug_names": [
      "Paclitaxel"
    ],
    "notes_for_reviewer": "Dato decisivo: Metastásico TNBC con PD-L1 CPS <10 y gBRCA salvaje en Tier 1; quimioterapia sola sin pembrolizumab al no demostrar beneficio en CPS <10 según KEYNOTE-355.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 3,
    "title": "Recaída metastásica precoz durante pembrolizumab adyuvante: manejo de refractariedad inmune",
    "vignette": "Mujer de 46 años completó quimioterapia neoadyuvante con el régimen KEYNOTE-522 (carboplatino/paclitaxel + pembrolizumab seguido de AC + pembrolizumab) por cáncer triple negativo cT2 cN1. La cirugía reveló respuesta patológica parcial (ypT1c ypN1a). Durante el 4.º ciclo de pembrolizumab adyuvante presenta astenia y disnea. La tomografía computarizada y biopsia confirman múltiples metástasis hepáticas y pulmonares (recaída precoz en curso de inmunoterapia adyuvante). El nuevo análisis de PD-L1 en la metástasis hepática reporta CPS de 15. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Tratamiento previo",
        "value": "Régimen KEYNOTE-522 perioperatorio"
      },
      {
        "label": "Momento de recaída",
        "value": "Durante el pembrolizumab adyuvante"
      },
      {
        "label": "PD-L1 actual",
        "value": "CPS 15"
      }
    ],
    "stem": "¿Cuál es la conducta recomendada respecto al uso de inmunoterapia en esta paciente con recaída metastásica precoz?",
    "options": [
      {
        "letter": "A",
        "body": "No reexponer a pembrolizumab en primera línea metastásica; la paciente se clasifica como refractaria a la inmunoterapia al progresar mientras recibía el agente, debiendo seleccionarse una nueva línea con quimioterapia citotóxica no cruzada o un anticuerpo conjugado como sacituzumab govitecan.",
        "hint": "Principio de refractariedad inmune tras progresión bajo inhibidor de PD-1",
        "is_correct": true,
        "explanation": "Correcta. De acuerdo con los consensos de ESMO 2026 y NCCN, los pacientes que sufren una recaída metastásica mientras reciben pembrolizumab adyuvante o dentro de los 6 a 12 meses de su finalización se consideran biológicamente refractarios a la inhibición de PD-1. En ellos, la reexposición a pembrolizumab (incluso con CPS ≥10) no tiene respaldo clínico y se debe pasar a alternativas no cruzadas como quimioterápicos citotóxicos no expuestos previamente o sacituzumab govitecan.",
        "drugs_used": [
          "Sacituzumab govitecan"
        ]
      },
      {
        "letter": "B",
        "body": "Reintroducir pembrolizumab combinado con gemcitabina y carboplatino argumentando que el CPS actual es ≥10.",
        "hint": "Error al aplicar el criterio de CPS en tumor con progresión reciente bajo pembrolizumab",
        "is_correct": false,
        "explanation": "Incorrecta. El ensayo KEYNOTE-355 exigía un intervalo libre de enfermedad de al menos 6 meses tras la adyuvancia para reusar quimioterapia previa y no incluyó pacientes que hubieran progresado recibiendo pembrolizumab adyuvante.",
        "drugs_used": [
          "Pembrolizumab",
          "Carboplatino"
        ]
      },
      {
        "letter": "C",
        "body": "Administrar tamoxifeno en monoterapia.",
        "hint": "Hormonoterapia en tumor receptor negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es completamente negativo para receptores de estrógeno.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "D",
        "body": "Tratar con monoterapia de paclitaxel a dosis reducida.",
        "hint": "Reexposición a taxano recientemente administrado en neoadyuvancia",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor ya demostró falta de respuesta completa a paclitaxel en la fase neoadyuvante reciente.",
        "drugs_used": [
          "Paclitaxel"
        ]
      },
      {
        "letter": "E",
        "body": "Suspender todo tratamiento y derivar a cuidados paliativos terminales.",
        "hint": "Abandono prematuro en paciente joven ECOG 1",
        "is_correct": false,
        "explanation": "Incorrecta. La paciente es candidata a tratamientos de rescate activos.",
        "drugs_used": []
      }
    ],
    "rationale": "Las guías de práctica clínica de ESMO (2026) establecen que la recurrencia durante el tratamiento adyuvante con pembrolizumab define refractariedad primaria a la inmunoterapia. El ensayo KEYNOTE-355 evaluó pacientes vírgenes de inmunoterapia previa; por consiguiente, los pacientes refractarios deben ser tratados con opciones alternativas como sacituzumab govitecan o quimioterapias no administradas previamente.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 5.1 / Sec 5.3; NCCN Breast Cancer Guidelines v4.2026: BINV-20",
    "trial_dois": [
      "10.1056/NEJMoa2028485"
    ],
    "drug_names": [
      "Sacituzumab govitecan"
    ],
    "notes_for_reviewer": "Dato decisivo: Recaída metastásica durante pembrolizumab adyuvante en Tier 1; define refractariedad inmune, no reexponer a pembrolizumab e iniciar sacituzumab govitecan.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Segunda línea metastásica en cáncer triple negativo: prolongación masiva de supervivencia con sacituzumab govitecan (ASCENT)",
    "vignette": "Mujer de 53 años con cáncer de mama triple negativo metastásico que ha progresado tras primera línea con carboplatino y paclitaxel. Presenta progresión de nódulos pulmonares y adenopatías mediastínicas. La paciente mantiene un buen estado general (ECOG 0) con función hematopoyética, renal y hepática normales. La resonancia cerebral descarta metástasis en sistema nervioso central. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Línea previa",
        "value": "Progresión a platino + taxano"
      },
      {
        "label": "SNC",
        "value": "Sin metástasis cerebrales"
      },
      {
        "label": "Estado general",
        "value": "ECOG 0"
      }
    ],
    "stem": "¿Cuál es el anticuerpo conjugado preferido de segunda línea respaldado por el ensayo fase III ASCENT?",
    "options": [
      {
        "letter": "A",
        "body": "Sacituzumab govitecan intravenoso (10 mg/kg los días 1 y 8 de cada ciclo de 21 días) en monoterapia.",
        "hint": "ADC anti-Trop-2 con duplicación de la supervivencia global en ASCENT",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo pivotal fase III ASCENT, en pacientes con cáncer de mama triple negativo metastásico previamente tratadas con taxanos y al menos una línea sistémica previa, el anticuerpo conjugado dirigido contra Trop-2 sacituzumab govitecan demostró una superioridad masiva frente a la quimioterapia estándar a elección del médico, triplicando la mediana de supervivencia libre de progresión (5.6 meses vs 1.7 meses; HR 0.41; p < 0.001) y casi duplicando la supervivencia global (12.1 meses vs 6.7 meses; HR 0.48; p < 0.001).",
        "drugs_used": [
          "Sacituzumab govitecan"
        ]
      },
      {
        "letter": "B",
        "body": "Quimioterapia en monoterapia con eribulina.",
        "hint": "Comparador del grupo control de ASCENT con supervivencia inferior",
        "is_correct": false,
        "explanation": "Incorrecta. El ensayo ASCENT demostró que sacituzumab govitecan es categóricamente superior a eribulina, capecitabina, gemcitabina o vinorelbina.",
        "drugs_used": [
          "Eribulina"
        ]
      },
      {
        "letter": "C",
        "body": "Trastuzumab emtansina (T-DM1) en monoterapia.",
        "hint": "Fármaco dirigido contra HER2 en tumor triple negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es HER2 negativo (IHC 0); T-DM1 carece de receptor diana y carece de eficacia.",
        "drugs_used": [
          "Trastuzumab emtansina"
        ]
      },
      {
        "letter": "D",
        "body": "Monoterapia con anastrozol oral.",
        "hint": "Ineficacia en ausencia de receptores de estrógeno",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es RE 0 % y los inhibidores de aromatasa no tienen diana biológica.",
        "drugs_used": [
          "Anastrozol"
        ]
      },
      {
        "letter": "E",
        "body": "Suspensión del tratamiento antitumoral y pase a sedación paliativa.",
        "hint": "Nihilismo terapéutico en paciente ECOG 0",
        "is_correct": false,
        "explanation": "Incorrecta. Sacituzumab govitecan ofrece un beneficio sustancial en calidad de vida y supervivencia.",
        "drugs_used": []
      }
    ],
    "rationale": "En el ensayo clínico aleatorizado de fase III ASCENT, sacituzumab govitecan redujo el riesgo de progresión o muerte en un 59 % en comparación con la quimioterapia a elección del médico en pacientes con cáncer de mama triple negativo avanzado sin metástasis cerebrales (mediana de PFS 5.6 meses vs 1.7 meses; hazard ratio 0.41; IC 95 % 0.32 a 0.52; p < 0.001) y redujo el riesgo de muerte en un 52 % (mediana de supervivencia global 12.1 meses vs 6.7 meses; hazard ratio 0.48; p < 0.001).",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 5.3; NCCN Breast Cancer Guidelines v4.2026: BINV-21",
    "trial_dois": [
      "10.1056/NEJMoa2028485"
    ],
    "drug_names": [
      "Sacituzumab govitecan"
    ],
    "notes_for_reviewer": "Dato decisivo: Segunda línea metastásica TNBC en Tier 1; sacituzumab govitecan es el estándar categórico con ganancia en OS de 12.1 vs 6.7 meses según ASCENT.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Cáncer triple negativo metastásico con expresión HER2-low tras progresión a quimioterapia: opción de trastuzumab deruxtecan",
    "vignette": "Mujer de 51 años con cáncer de mama triple negativo metastásico tratada sucesivamente con paclitaxel/carboplatino en primera línea y sacituzumab govitecan en segunda línea. Presenta nueva progresión hepática. La biopsia hepática de reevaluación confirma carcinoma RE 0 %, RP 0 % y una expresión débil de HER2 con IHC 1+ (HER2-low). La paciente mantiene ECOG 1 con función pulmonar normal. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Líneas previas",
        "value": "1L platino/taxano -> 2L sacituzumab govitecan"
      },
      {
        "label": "Expresión HER2 actual",
        "value": "IHC 1+ (HER2-low)"
      },
      {
        "label": "Subtipo biológico",
        "value": "Triple negativo HER2-low avanzado"
      }
    ],
    "stem": "¿Cuál es el anticuerpo conjugado indicado respaldado por la cohorte con receptores negativos del ensayo fase III DESTINY-Breast04?",
    "options": [
      {
        "letter": "A",
        "body": "Trastuzumab deruxtecan (T-DXd) intravenoso a dosis de 5.4 mg/kg cada 3 semanas en monoterapia.",
        "hint": "Evidencia en el subgrupo de receptores hormonales negativos de DESTINY-Breast04",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo clínico de fase III DESTINY-Breast04, se incluyó una cohorte preespecificada de pacientes con cáncer de mama avanzado HER2-low con receptores hormonales negativos (cáncer triple negativo HER2-low). En este subgrupo, T-DXd demostró una mejoría estadísticamente significativa en la supervivencia libre de progresión (8.5 meses vs 2.9 meses; HR 0.46) y en la supervivencia global (18.2 meses vs 8.3 meses; HR 0.48) frente a la quimioterapia estándar.",
        "drugs_used": [
          "Trastuzumab deruxtecan"
        ]
      },
      {
        "letter": "B",
        "body": "Trastuzumab convencional combinado con paclitaxel.",
        "hint": "Anticuerpo desnudo ineficaz en HER2-low",
        "is_correct": false,
        "explanation": "Incorrecta. El trastuzumab estándar carece de actividad en tumores HER2-low sin amplificación génica.",
        "drugs_used": [
          "Trastuzumab",
          "Paclitaxel"
        ]
      },
      {
        "letter": "C",
        "body": "Hormonoterapia con letrozol oral.",
        "hint": "Tumor sin receptores de estrógeno",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es RE 0 % y la hormonoterapia carece de diana terapéutica.",
        "drugs_used": [
          "Letrozol"
        ]
      },
      {
        "letter": "D",
        "body": "Reiniciar carboplatino y paclitaxel a dosis altas.",
        "hint": "Reexposición a régimen previamente fracasado",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor ya progresó bajo este esquema; repetir la quimioterapia añade toxicidad sin vencer la resistencia.",
        "drugs_used": [
          "Carboplatino",
          "Paclitaxel"
        ]
      },
      {
        "letter": "E",
        "body": "Omitir cualquier tratamiento sistémico activo.",
        "hint": "Nihilismo terapéutico en paciente ECOG 1",
        "is_correct": false,
        "explanation": "Incorrecta. T-DXd ofrece una opción terapéutica activa con ganancia comprobada en supervivencia.",
        "drugs_used": []
      }
    ],
    "rationale": "En el ensayo clínico de fase III DESTINY-Breast04, en la cohorte exploratoria de pacientes con cáncer de mama metastásico HER2-low con receptores de estrógeno y progesterona negativos (cáncer triple negativo HER2-low), la administración de trastuzumab deruxtecan casi triplicó la mediana de supervivencia libre de progresión (8.5 meses vs 2.9 meses) y duplicó la supervivencia global (18.2 meses vs 8.3 meses) frente a la quimioterapia del médico.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 5.3; NCCN Breast Cancer Guidelines v4.2026: BINV-21",
    "trial_dois": [
      "10.1056/NEJMoa2203690"
    ],
    "drug_names": [
      "Trastuzumab deruxtecan"
    ],
    "notes_for_reviewer": "Dato decisivo: Metastásico TNBC HER2-low tras quimioterapia y sacituzumab en Tier 1; T-DXd indicado con beneficio en OS de 18.2 vs 8.3 meses según DESTINY-Breast04.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 2,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Segunda línea metastásica en Tier 2: quimioterapia citotóxica secuencial con eribulina o capecitabina",
    "vignette": "Mujer de 55 años con cáncer de mama triple negativo metastásico en progresión objetiva pulmonar y ganglionar tras haber completado primera línea con paclitaxel y carboplatino. En el centro de salud de Tier 2 no se cuenta con anticuerpos conjugados (sacituzumab govitecan ni T-DXd), pero se dispone de eribulina, capecitabina, vinorelbina y gemcitabina. La paciente mantiene un buen estado general (ECOG 1) y adecuada función hematológica. Contexto: recursos intermedios [Tier 2].",
    "vignette_data": [
      {
        "label": "Progresión",
        "value": "A taxano y platino de 1L"
      },
      {
        "label": "Disponibilidad Tier 2",
        "value": "Eribulina, capecitabina y vinorelbina disponibles; sin ADCs"
      },
      {
        "label": "Estado funcional",
        "value": "ECOG 1"
      }
    ],
    "stem": "¿Cuál es la estrategia terapéutica de segunda línea recomendada en este entorno?",
    "options": [
      {
        "letter": "A",
        "body": "Quimioterapia citotóxica secuencial en monoterapia con eribulina intravenosa (o capecitabina oral), seleccionando agentes con mecanismos de acción no cruzados.",
        "hint": "Monoterapia citotóxica secuencial estándar en ausencia de ADCs",
        "is_correct": true,
        "explanation": "Correcta. En centros de Tier 2 donde no se dispone de sacituzumab govitecan, las guías internacionales (ESMO y NCCN) recomiendan el uso secuencial de quimioterapia citotóxica en monoterapia. La eribulina (inhibidor no taxano de los microtúbulos con beneficio en supervivencia global en el ensayo EMBRACE) o la capecitabina oral representan los estándares citotóxicos preferidos tras fallo a taxanos y platinos.",
        "drugs_used": [
          "Eribulina"
        ]
      },
      {
        "letter": "B",
        "body": "Poliquimioterapia cuádruple intravenosa para forzar una respuesta rápida.",
        "hint": "Alta tasa de toxicidad letal sin beneficio en supervivencia",
        "is_correct": false,
        "explanation": "Incorrecta. Las combinaciones multidroga incrementan la toxicidad hematológica y digestiva sin demostrar prolongación de la supervivencia global frente a monoterapias secuenciales.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Tratar con letrozol oral en monoterapia.",
        "hint": "Fármaco sin actividad en tumor RE negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es RE 0 % y los inhibidores de aromatasa son ineficaces.",
        "drugs_used": [
          "Letrozol"
        ]
      },
      {
        "letter": "D",
        "body": "Trastuzumab en monoterapia.",
        "hint": "Terapia dirigida en tumor HER2 0",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es HER2 negativo.",
        "drugs_used": [
          "Trastuzumab"
        ]
      },
      {
        "letter": "E",
        "body": "Suspender todo tratamiento antineoplásico y remitir a cuidados terminales.",
        "hint": "Abandono injustificado en paciente ECOG 1",
        "is_correct": false,
        "explanation": "Incorrecta. La paciente mantiene un buen estado general y dispone de opciones citotóxicas activas con beneficio clínico.",
        "drugs_used": []
      }
    ],
    "rationale": "En entornos de recursos intermedios (Tier 2) sin disponibilidad de anticuerpos conjugados dirigidos, el consenso clínico internacional (ABC6 y ESMO 2026) recomienda el empleo secuencial de quimioterapia en monoterapia, siendo la eribulina o la capecitabina las opciones con mayor nivel de respaldo empírico tras la exposición previa a taxanos y platinos.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 5.3; NCCN Breast Cancer Guidelines v4.2026: BINV-21",
    "trial_dois": [
      "10.1056/NEJMoa2028485"
    ],
    "drug_names": [
      "Eribulina"
    ],
    "notes_for_reviewer": "Dato decisivo: Progresión a 1L en Tier 2 sin acceso a sacituzumab; quimioterapia secuencial en monoterapia con eribulina o capecitabina.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Segunda línea metastásica en Tier 3: capecitabina oral en monoterapia tras fallo a paclitaxel",
    "vignette": "Mujer de 58 años con cáncer de mama triple negativo metastásico pulmonar que ha recibido paclitaxel semanal en primera línea durante 8 meses hasta progresión radiológica con aumento del tamaño de los nódulos pulmonares. La paciente presenta astenia leve (ECOG 1) y desea una opción terapéutica que no requiera traslados semanales al hospital de provincia. El hospital comarcal dispone de capecitabina oral, vinorelbina y doxorrubicina. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Progresión",
        "value": "A paclitaxel semanal de 1L"
      },
      {
        "label": "Preferencia de la paciente",
        "value": "Tratamiento oral domiciliario"
      },
      {
        "label": "Disponibilidad Tier 3",
        "value": "Capecitabina oral y citotóxicos esenciales"
      }
    ],
    "stem": "¿Cuál es la terapia de segunda línea de elección que cumple con los objetivos clínicos y preferencias de la paciente?",
    "options": [
      {
        "letter": "A",
        "body": "Capecitabina oral en monoterapia (1000-1250 mg/m2 dos veces al día, días 1 a 14 cada 21 días) con educación estricta sobre la prevención del síndrome mano-pie.",
        "hint": "Opción oral de excelente tolerabilidad y eficacia demostrada en segunda línea",
        "is_correct": true,
        "explanation": "Correcta. En pacientes con cáncer triple negativo metastásico que progresaron a taxanos en entornos de recursos limitados (Tier 3), la capecitabina oral en monoterapia es un tratamiento de segunda línea estándar, altamente eficaz, con tasas de control tumoral prolongadas y la gran ventaja de su administración domiciliaria sin requerir accesos venosos frecuentes.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "B",
        "body": "Reintroducir paclitaxel semanal a dosis escalada al 150 %.",
        "hint": "Reexposición con toxicidad aumentada a fármaco en progresión",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor ya demostró resistencia adquirida a paclitaxel; aumentar la dosis incrementa el riesgo de neuropatía sin vencer la resistencia.",
        "drugs_used": [
          "Paclitaxel"
        ]
      },
      {
        "letter": "C",
        "body": "Hormonoterapia con anastrozol oral.",
        "hint": "Ineficacia en tumor receptor negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es RE 0 % y la hormonoterapia no tiene diana.",
        "drugs_used": [
          "Anastrozol"
        ]
      },
      {
        "letter": "D",
        "body": "Doxorrubicina en bolo intravenoso cada semana sin descanso.",
        "hint": "Cardiotoxicidad acumulativa severa",
        "is_correct": false,
        "explanation": "Incorrecta. Los regímenes no convencionales de antraciclinas acumulan toxicidad miocárdica sin ventajas sobre capecitabina.",
        "drugs_used": [
          "Doxorrubicina"
        ]
      },
      {
        "letter": "E",
        "body": "Suspender todo tratamiento antineoplásico.",
        "hint": "Abandono de paciente con buen estado general",
        "is_correct": false,
        "explanation": "Incorrecta. La paciente mantiene un buen estado general y dispone de opciones orales eficaces.",
        "drugs_used": []
      }
    ],
    "rationale": "Las guías clínicas internacionales reconocen a la capecitabina oral en monoterapia como una opción de segunda línea citotóxica preferente tras fracaso a taxanos en cáncer de mama avanzado, optimizando el balance entre beneficio clínico, calidad de vida y comodidad de administración domiciliaria.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 5.3; NCCN Breast Cancer Guidelines v4.2026: BINV-21",
    "trial_dois": [
      "10.1056/NEJMoa2028485"
    ],
    "drug_names": [
      "Capecitabina"
    ],
    "notes_for_reviewer": "Dato decisivo: Progresión a taxano en Tier 3; capecitabina oral en monoterapia como estándar citotóxico de segunda línea domiciliario.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Metástasis cerebrales sintomáticas en cáncer triple negativo: prioridad de radioterapia ablativa local (SRS) o neurocirugía",
    "vignette": "Mujer de 45 años con cáncer de mama triple negativo metastásico pulmonar y hepático en tratamiento con quimioterapia presenta cefalea hemicraneal progresiva de inicio reciente, náuseas matutinas y dismetría en extremidad superior derecha. La resonancia magnética cerebral urgente demuestra una metástasis solitaria de 2.6 cm en hemisferio cerebeloso derecho con edema vasogénico compresivo sobre el cuarto ventrículo sin hidrocefalia. Se administra dexametasona con alivio parcial de síntomas. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Metástasis cerebral",
        "value": "Lesión cerebelosa única de 2.6 cm con efecto de masa"
      },
      {
        "label": "Clínica neurológica",
        "value": "Cefalea matutina, náuseas, dismetría derecha"
      },
      {
        "label": "Urgencia",
        "value": "Riesgo de herniación o colapso ventricular"
      }
    ],
    "stem": "¿Cuál es la conducta terapéutica prioritaria de elección para el control de la lesión en SNC?",
    "options": [
      {
        "letter": "A",
        "body": "Resección neuroquirúrgica de la metástasis cerebelosa sintomática con efecto de masa (o radiocirugía estereotáctica ablativa [SRS] de rescate si no es quirúrgica), seguido de reevaluación sistémica.",
        "hint": "Prioridad de descompresión local quirúrgica o ablativa en lesión cerebelosa con efecto de masa",
        "is_correct": true,
        "explanation": "Correcta. En pacientes con metástasis cerebrales sintomáticas de cáncer de mama, especialmente en fosa posterior (cerebelo) con riesgo de efecto de masa y compromiso del cuarto ventrículo, la prioridad inmediata es el tratamiento local ablativo mediante resección neuroquirúrgica o radiocirugía estereotáctica (SRS) para resolver la hipertensión intracraneal y evitar secuelas neurológicas permanentes, coordinando posteriormente la terapia sistémica.",
        "drugs_used": [
          "Dexametasona"
        ]
      },
      {
        "letter": "B",
        "body": "Iniciar quimioterapia sistémica con carboplatino y diferir cualquier tratamiento local en el encéfalo.",
        "hint": "Retraso crítico de descompresión neuroquirúrgica",
        "is_correct": false,
        "explanation": "Incorrecta. Una lesión de 2.6 cm en cerebelo con edema y efecto de masa requiere descompresión urgente; la quimioterapia sola no alivia el riesgo inminente de enclavamiento.",
        "drugs_used": [
          "Carboplatino"
        ]
      },
      {
        "letter": "C",
        "body": "Radioterapia holocraneal de urgencia a dosis de 40 Gy sin evaluar cirugía ni SRS.",
        "hint": "Técnica con menor tasa de descompresión rápida y alta neurotoxicidad",
        "is_correct": false,
        "explanation": "Incorrecta. En oligometástasis única accesible con edema, la cirugía o la SRS son categóricamente preferidas sobre la radiación de encéfalo total para descomprimir rápidamente y evitar daño cognitivo.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Iniciar hormonoterapia con tamoxifeno en monoterapia.",
        "hint": "Ineficacia en tumor receptor negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es triple negativo y carece de sensibilidad a la hormonoterapia.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "E",
        "body": "Suspender todo tratamiento y derivar a sedación paliativa.",
        "hint": "Nihilismo ante complicación local aguda resecable",
        "is_correct": false,
        "explanation": "Incorrecta. La resección quirúrgica o SRS de oligometástasis en pacientes jóvenes permite recuperar la función y prolongar la supervivencia.",
        "drugs_used": []
      }
    ],
    "rationale": "Las guías de práctica clínica de ESMO (2026), EANO y NCCN dictaminan que las metástasis cerebrales de gran tamaño (>2 cm), sintomáticas o con riesgo inminente de herniación (como las ubicadas en fosa posterior) deben ser manejadas prioritariamente con abordaje local ablativo urgente mediante resección quirúrgica o radiocirugía estereotáctica (SRS), garantizando la estabilidad neurológica antes de proseguir con la terapia sistémica.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 5.3; NCCN Guidelines for Central Nervous System Cancers v1.2026",
    "trial_dois": [
      "10.1056/NEJMoa2028485"
    ],
    "drug_names": [
      "Dexametasona"
    ],
    "notes_for_reviewer": "Dato decisivo: Metástasis cerebelosa de 2.6 cm sintomática con efecto de masa en Tier 1; prioridad de neurocirugía o SRS urgente antes de ajustar la terapia sistémica.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 1,
    "competency": "adverse_event_management",
    "difficulty": 2,
    "title": "Manejo de toxicidad por sacituzumab govitecan: neutropenia grado 4 y diarrea grado 3",
    "vignette": "Paciente de 52 años con cáncer de mama metastásico triple negativo en su 2.º ciclo de sacituzumab govitecan (10 mg/kg días 1 y 8 cada 21 días) acude a urgencias el día 12 del ciclo por diarrea severa con 7 deposiciones líquidas al día (grado 3 CTCAE) acompañada de febrícula (38.1 °C). El hemograma urgente informa: neutrófilos totales 420/mm3 (grado 4 CTCAE, <500/mm3), hemoglobina 9.8 g/dL y plaquetas 110.000/mm3 (neutropenia febril grado 4). Se sospecha susceptibilidad farmacogenética por polimorfismo de UGT1A1. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Tratamiento",
        "value": "Sacituzumab govitecan (ciclo 2, día 12)"
      },
      {
        "label": "Hemograma",
        "value": "Neutrófilos 420/mm3 (Grado 4 CTCAE, neutropenia febril)"
      },
      {
        "label": "Gastrointestinal",
        "value": "7 deposiciones/día líquidas (Grado 3 CTCAE)"
      }
    ],
    "stem": "¿Cuál es la conducta médica inmediata y el ajuste posológico requerido para los siguientes ciclos?",
    "options": [
      {
        "letter": "A",
        "body": "Ingresar para hidratación intravenosa, antibióticos empíricos de amplio espectro, soporte con factor estimulante de colonias granulocíticas (G-CSF) y loperamida; retrasar el siguiente ciclo hasta que los neutrófilos alcancen ≥1500/mm3 y la diarrea resuelva a grado ≤1, y reiniciar sacituzumab con una reducción de dosis del 25 % (a 7.5 mg/kg) asociando profilaxis secundaria con G-CSF.",
        "hint": "Protocolo de manejo de neutropenia febril y diarrea grado 3 con reducción del 25 % de dosis según ensayo ASCENT",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo fase III ASCENT y en la ficha técnica de sacituzumab govitecan, los eventos adversos limitantes de dosis más frecuentes son la neutropenia y la diarrea (debido a su carga tóxica de SN-38). Ante neutropenia febril grado 4 o diarrea grado 3, se requiere tratamiento urgente con antibióticos, G-CSF y loperamida; tras la recuperación hematológica y digestiva, el fármaco se reinicia obligatoriamente con una reducción del 25 % de la dosis (de 10 mg/kg a 7.5 mg/kg) y soporte profiláctico de G-CSF.",
        "drugs_used": [
          "Sacituzumab govitecan",
          "Filgrastim",
          "Loperamida"
        ]
      },
      {
        "letter": "B",
        "body": "Continuar sacituzumab govitecan a la misma dosis de 10 mg/kg sin reducción en el día planificado.",
        "hint": "Riesgo inminente de sepsis neutropénica letal",
        "is_correct": false,
        "explanation": "Incorrecta. No ajustar la dosis tras neutropenia grado 4 y diarrea severa expone a sepsis fulminante y muerte tóxica.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Suspender permanentemente sacituzumab govitecan de forma irreversible al primer episodio.",
        "hint": "Retiro prematuro de fármaco de alta eficacia en segunda línea",
        "is_correct": false,
        "explanation": "Incorrecta. El primer episodio de neutropenia febril se maneja adecuadamente con reducción de dosis al 25 % y soporte con G-CSF; la discontinuación definitiva se reserva para toxicidades recurrentes tras reducciones sucesivas.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Administrar corticoides en pulsos intravenosos asumiendo colitis inmunomediada.",
        "hint": "Confusión con diarrea por inhibidores de checkpoint",
        "is_correct": false,
        "explanation": "Incorrecta. La toxicidad digestiva de sacituzumab se debe a la acción citotóxica directa de SN-38 sobre los enterocitos, no a una causa autoinmune; los corticoides en neutropenia febril aumentan el riesgo infeccioso.",
        "drugs_used": [
          "Metilprednisolona"
        ]
      },
      {
        "letter": "E",
        "body": "Cambiar de inmediato a tamoxifeno en monoterapia.",
        "hint": "Hormonoterapia en tumor receptor negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es triple negativo y la hormonoterapia no tiene diana.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      }
    ],
    "rationale": "En el ensayo clínico de fase III ASCENT, las toxicidades de grado 3 o superior más frecuentes con sacituzumab govitecan fueron la neutropenia (51 %) y la diarrea (10 %). El protocolo de modificación de dosis estipula que tras la aparición de neutropenia de grado 4 o diarrea de grado 3, se debe diferir el tratamiento hasta la recuperación a grado ≤1 y reanudar con una reducción de dosis del 25 % (a 7.5 mg/kg), implementando soporte rutinario con factores estimulantes de colonias (G-CSF).",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 5.3; Ficha técnica de Sacituzumab govitecan EMA/FDA",
    "trial_dois": [
      "10.1056/NEJMoa2028485"
    ],
    "drug_names": [
      "Sacituzumab govitecan",
      "Filgrastim",
      "Loperamida"
    ],
    "notes_for_reviewer": "Dato decisivo: Neutropenia febril grado 4 y diarrea grado 3 por sacituzumab en Tier 1; suspender temporalmente, tratar con G-CSF/antibióticos y reanudar con reducción del 25 % de dosis según ASCENT.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 1,
    "competency": "adverse_event_management",
    "difficulty": 2,
    "title": "Pembrolizumab más quimioterapia: manejo de neumonitis inmunomediada sintomática grado 2",
    "vignette": "Paciente de 49 años con cáncer de mama metastásico triple negativo en tratamiento de primera línea con paclitaxel y pembrolizumab (ciclo 4) acude por tos seca irritativa de 10 días de evolución, febrícula (37.7 °C) y disnea de esfuerzo moderado (grado 2 según CTCAE). La saturación de oxígeno basal es de 95 % en aire ambiente. La tomografía torácica revela nuevas áreas de consolidación y opacidades multifocales en vidrio deslustrado bilaterales. Se descarta infección por panel microbiológico y PCR respiratoria viral. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Tratamiento",
        "value": "Pembrolizumab + Paclitaxel (ciclo 4)"
      },
      {
        "label": "Clínica",
        "value": "Tos seca, disnea de moderado esfuerzo (Grado 2 CTCAE)"
      },
      {
        "label": "TAC tórax",
        "value": "Vidrio deslustrado multifocal bilateral (neumonitis)"
      }
    ],
    "stem": "¿Cuál es la conducta terapéutica indicada respecto a la inmunoterapia y la terapia antiinflamatoria?",
    "options": [
      {
        "letter": "A",
        "body": "Suspender temporalmente pembrolizumab e iniciar prednisona oral a dosis de 1 a 2 mg/kg/día (o metilprednisolona equivalente), realizando una pauta descendente lenta en un mínimo de 4 a 6 semanas tras mejoría clínica y radiológica.",
        "hint": "Corticoterapia sistémica y suspensión temporal en neumonitis Grado 2 inmunomediada",
        "is_correct": true,
        "explanation": "Correcta. De acuerdo con las guías de toxicidad por inhibidores de punto de control inmunitario (ASCO y ESMO), la neumonitis de grado 2 (sintomática con disnea de esfuerzo moderado) requiere la interrupción inmediata de pembrolizumab y el tratamiento con corticosteroides sistémicos a dosis de 1 a 2 mg/kg/día de prednisona/metilprednisolona, manteniendo una reducción muy gradual en al menos 4 a 6 semanas para prevenir el rebote inflamatorio.",
        "drugs_used": [
          "Pembrolizumab",
          "Prednisona"
        ]
      },
      {
        "letter": "B",
        "body": "Continuar pembrolizumab a dosis plena prescribiendo inhaladores de salbutamol.",
        "hint": "Riesgo crítico de progresión a insuficiencia respiratoria aguda",
        "is_correct": false,
        "explanation": "Incorrecta. Mantener la inmunoterapia ante una neumonitis sintomática activa puede precipitar una neumonitis fulminante de grado 3-4 con fallo respiratorio mortal.",
        "drugs_used": [
          "Salbutamol"
        ]
      },
      {
        "letter": "C",
        "body": "Suspender permanentemente la quimioterapia y continuar pembrolizumab en monoterapia.",
        "hint": "Retiro del fármaco equivocado",
        "is_correct": false,
        "explanation": "Incorrecta. El fármaco causante de la neumonitis inmunomediada es el inhibidor de PD-1 pembrolizumab, no el taxano.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Administrar exclusivamente antibióticos orales ambulatorios sin corticoides.",
        "hint": "Infección descartada; cuadro autoinmune no tratado",
        "is_correct": false,
        "explanation": "Incorrecta. Habiendo descartado agentes infecciosos, la causa es inflamatoria autoinmune y requiere inmunosupresión con esteroides.",
        "drugs_used": []
      },
      {
        "letter": "E",
        "body": "Intubar de urgencia e iniciar ventilación mecánica.",
        "hint": "Medida innecesaria con saturación de oxígeno del 95 %",
        "is_correct": false,
        "explanation": "Incorrecta. La paciente mantiene una oxigenación adecuada y no presenta criterios de insuficiencia respiratoria aguda grave.",
        "drugs_used": []
      }
    ],
    "rationale": "Las guías de ASCO/ESMO sobre el manejo de eventos adversos inmunomediados establecen que la neumonitis grado 2 inducida por inhibidores de PD-1 (pembrolizumab) debe tratarse suspendiendo temporalmente la inmunoterapia e iniciando glucocorticoides sistémicos a dosis de 1 a 2 mg/kg/día de prednisona equivalente, con una pauta de descenso pausado en 4 a 6 semanas para evitar recidivas.",
    "guideline_ref": "ESMO Clinical Practice Guideline for the Management of Toxicities from Immunotherapy 2022; ASCO Management of Immune-Related Adverse Events Guideline 2021",
    "trial_dois": [
      "10.1056/NEJMoa2202809"
    ],
    "drug_names": [
      "Pembrolizumab",
      "Prednisona"
    ],
    "notes_for_reviewer": "Dato decisivo: Neumonitis inmunomediada grado 2 por pembrolizumab en Tier 1; suspender temporalmente pembrolizumab y tratar con prednisona 1-2 mg/kg/día con pauta descendente.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 2,
    "competency": "adverse_event_management",
    "difficulty": 2,
    "title": "Manejo de toxicidad por inhibidores de PARP: anemia grado 3 inducida por talazoparib u olaparib",
    "vignette": "Mujer de 48 años con cáncer de mama triple negativo metastásico con mutación en BRCA1 en tratamiento con talazoparib (1 mg/día oral en ciclo 3). Acude a consulta refiriendo astenia marcada de esfuerzo, taquicardia y mareos ortostáticos en la última semana. En la analítica se observa: hemoglobina 7.4 g/dL (grado 3 CTCAE, <8.0 g/dL; basal 11.5 g/dL), volumen corpuscular medio 102 fL, plaquetas 145.000/mm3 y neutrófilos 1.800/mm3. No presenta sangrado activo visible. Contexto: recursos intermedios [Tier 2].",
    "vignette_data": [
      {
        "label": "Fármaco",
        "value": "Talazoparib 1 mg/día (ciclo 3)"
      },
      {
        "label": "Hemoglobina",
        "value": "7.4 g/dL (Grado 3 CTCAE)"
      },
      {
        "label": "Clínica",
        "value": "Astenia severa, taquicardia, mareo ortostático"
      }
    ],
    "stem": "¿Cuál es la conducta terapéutica inmediata y el ajuste posológico requerido en la ficha técnica?",
    "options": [
      {
        "letter": "A",
        "body": "Interrumpir temporalmente talazoparib, transfundir concentrado de hematíes para aliviar los síntomas y recuperar cifras de hemoglobina, y tras la resolución a grado ≤1 (hemoglobina ≥9.0 g/dL), reiniciar talazoparib reduciendo la dosis a 0.75 mg/día.",
        "hint": "Algoritmo de manejo de anemia Grado 3 con interrupción, transfusión y reducción de dosis",
        "is_correct": true,
        "explanation": "Correcta. La anemia es la toxicidad hematológica más común de los inhibidores de PARP (hasta un 40 % de anemia grado 3-4 con talazoparib en el ensayo EMBRACA). Ante anemia grado 3 (<8.0 g/dL), la pauta estipulada es suspender temporalmente el fármaco, transfundir si hay síntomas o descompensación hemodinámica y, una vez que la hemoglobina se recupere a ≥9.0 g/dL, reanudar talazoparib con una reducción de dosis (de 1 mg a 0.75 mg/día).",
        "drugs_used": [
          "Talazoparib"
        ]
      },
      {
        "letter": "B",
        "body": "Continuar talazoparib a 1 mg/día e iniciar suplementos de hierro oral como única medida.",
        "hint": "Riesgo de claudicación hemodinámica aguda e insuficiencia coronaria",
        "is_correct": false,
        "explanation": "Incorrecta. El mecanismo es mielosupresión por atrapamiento de PARP, no ferropenia; continuar la dosis completa expone a anemia refractaria profunda.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Suspender permanentemente talazoparib de forma definitiva sin posibilidad de reintroducción.",
        "hint": "Retiro definitivo prematuro en toxicidad habitual manejable",
        "is_correct": false,
        "explanation": "Incorrecta. La anemia por PARPi se controla eficazmente con soporte transfusional y reducciones de dosis; el retiro definitivo se reserva para síndrome mielodisplásico o toxicidad intratable.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Administrar eritropoyetina a megadosis sin suspender talazoparib.",
        "hint": "Fármaco con alertas de seguridad que no sustituye la interrupción del causante",
        "is_correct": false,
        "explanation": "Incorrecta. La interrupción del inhibidor de PARP es obligada ante cifras de hemoglobina <8 g/dL.",
        "drugs_used": [
          "Eritropoyetina"
        ]
      },
      {
        "letter": "E",
        "body": "Iniciar quimioterapia intravenosa con cisplatino de inmediato.",
        "hint": "Agravamiento crítico de la toxicidad hematológica",
        "is_correct": false,
        "explanation": "Incorrecta. Administrar platino con hemoglobina de 7.4 g/dL causaría mielosupresión masiva.",
        "drugs_used": [
          "Cisplatino"
        ]
      }
    ],
    "rationale": "En el ensayo clínico de fase III EMBRACA y en la ficha técnica de talazoparib/olaparib, ante una anemia de grado 3 (hemoglobina <8.0 g/dL), se debe suspender temporalmente el tratamiento hasta que la hemoglobina recupere valores ≥9.0 g/dL (administrando transfusiones de soporte según criterio clínico) y reiniciar el tratamiento con una reducción del nivel de dosis (0.75 mg/día para talazoparib).",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 5.1; Ficha técnica de Talazoparib EMA/FDA",
    "trial_dois": [
      "10.1056/NEJMoa1802905"
    ],
    "drug_names": [
      "Talazoparib"
    ],
    "notes_for_reviewer": "Dato decisivo: Anemia grado 3 (Hb 7.4 g/dL) por talazoparib en Tier 2; suspender temporalmente, transfundir y reanudar con reducción a 0.75 mg/día tras Hb >=9 g/dL.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Selección de quimioterapia citotóxica en Tier 3: superioridad del enfoque secuencial en monoterapia frente a combinaciones en ausencia de crisis visceral",
    "vignette": "Mujer de 53 años con cáncer de mama triple negativo metastásico óseo y ganglionar axilar de novo (RE 0 %, RP 0 %, HER2 0, Ki-67 70 %). La paciente se encuentra con dolor moderado pero sin afectación visceral masiva ni disfunción orgánica (ECOG 1, bilirrubina y transaminasas normales). En el hospital de Tier 3, un médico residente propone administrar poliquimioterapia combinada de entrada con doxorrubicina, paclitaxel y carboplatino simultáneos para maximizar la tasa de respuesta. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Presentación",
        "value": "Metástasis ósea y ganglionar sin crisis visceral"
      },
      {
        "label": "Propuesta debatida",
        "value": "Poliquimioterapia triple vs monoterapia secuencial"
      },
      {
        "label": "Estado funcional",
        "value": "ECOG 1"
      }
    ],
    "stem": "¿Cuál es el principio terapéutico respaldado por los consensos internacionales (ABC6 / ESMO 2026)?",
    "options": [
      {
        "letter": "A",
        "body": "Indicar quimioterapia en monoterapia secuencial (como paclitaxel semanal o carboplatino); las poliquimioterapias combinadas duplican la toxicidad sin prolongar la supervivencia global, debiendo reservarse exclusivamente para situaciones de crisis visceral aguda.",
        "hint": "Principio de quimioterapia secuencial en monoterapia como estándar de oro",
        "is_correct": true,
        "explanation": "Correcta. En cáncer de mama metastásico triple negativo sin crisis visceral, las guías de la International Consensus Conference for Advanced Breast Cancer (ABC6) y ESMO 2026 dictaminan que la quimioterapia debe administrarse en monoterapia secuencial. Aunque las combinaciones pueden incrementar discretamente la tasa de respuesta inmediata, generan una incidencia sustancialmente mayor de neutropenia febril, mucositis y hospitalizaciones sin mejorar la supervivencia global.",
        "drugs_used": [
          "Paclitaxel"
        ]
      },
      {
        "letter": "B",
        "body": "Aceptar la propuesta de poliquimioterapia triple de entrada por demostrar mayor supervivencia global en todos los ensayos.",
        "hint": "Error conceptual sobre el beneficio de las combinaciones citotóxicas",
        "is_correct": false,
        "explanation": "Incorrecta. Ningún ensayo clínico ha demostrado superioridad en supervivencia global de las combinaciones de poliquimioterapia frente a la administración secuencial de monoterapias en ausencia de crisis visceral.",
        "drugs_used": [
          "Doxorrubicina",
          "Paclitaxel",
          "Carboplatino"
        ]
      },
      {
        "letter": "C",
        "body": "Iniciar hormonoterapia con tamoxifeno para evitar toxicidades.",
        "hint": "Ineficacia en tumor receptor negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es triple negativo y carece de receptores de estrógeno.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "D",
        "body": "Suspender el tratamiento activo y derivar a cuidados paliativos terminales.",
        "hint": "Nihilismo terapéutico inapropiado",
        "is_correct": false,
        "explanation": "Incorrecta. La paciente mantiene un buen estado general y dispone de opciones citotóxicas activas con control tumoral probado.",
        "drugs_used": []
      },
      {
        "letter": "E",
        "body": "Tratar exclusivamente con suplementos vitamínicos orales.",
        "hint": "Omisión de tratamiento oncológico",
        "is_correct": false,
        "explanation": "Incorrecta. Los suplementos vitamínicos no controlan el crecimiento neoplásico.",
        "drugs_used": []
      }
    ],
    "rationale": "El consenso internacional para el cáncer de mama avanzado (ABC6 / ESMO 2026) establece que la quimioterapia de primera línea en enfermedad metastásica sin crisis visceral debe administrarse de forma secuencial en monoterapia, optimizando la duración del control de la enfermedad y la preservación de la calidad de vida, sin comprometer la supervivencia global.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 5.2; ABC6 International Consensus Guidelines for Advanced Breast Cancer",
    "trial_dois": [
      "10.1038/s41591-018-0009-7"
    ],
    "drug_names": [
      "Paclitaxel"
    ],
    "notes_for_reviewer": "Dato decisivo: Metastásico TNBC sin crisis visceral en Tier 3; principio de monoterapia secuencial (paclitaxel o carboplatino) frente a poliquimioterapia combinada.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Adulta mayor frágil con cáncer triple negativo metastásico: quimioterapia oral adaptada con capecitabina a dosis reducida",
    "vignette": "Mujer de 76 años con hipertensión arterial, cardiopatía hipertensiva con FEVI 55 % y aclaramiento de creatinina de 48 mL/min (insuficiencia renal moderada) consulta por nódulo mamario ulcerado y metástasis pulmonares bilaterales por carcinoma triple negativo (RE 0 %, RP 0 %, HER2 0). Presenta fragilidad clínica moderada (ECOG 2) y vive sola, mostrando rechazo a acudir semanalmente al hospital de día para infusiones intravenosas. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Edad y fragilidad",
        "value": "76 años, ECOG 2, vive sola"
      },
      {
        "label": "Función renal",
        "value": "Aclaramiento de creatinina 48 mL/min (moderado)"
      },
      {
        "label": "Subtipo",
        "value": "Triple negativo metastásico"
      }
    ],
    "stem": "¿Cuál es el régimen terapéutico oral más apropiado adaptado a su edad y función renal según las guías geriátricas (SIOG/ESMO)?",
    "options": [
      {
        "letter": "A",
        "body": "Capecitabina oral en monoterapia con reducción de dosis basal por aclaramiento renal (a 750-1000 mg/m2 dos veces al día, días 1 a 14 cada 21 días), con seguimiento telefónico estrecho.",
        "hint": "Esquema oral adaptado a la función renal en paciente anciana frágil",
        "is_correct": true,
        "explanation": "Correcta. En pacientes ancianas con fragilidad o comorbilidades (ECOG 2, aclaramiento de creatinina entre 30 y 50 mL/min), las guías de la SIOG y ESMO recomiendan el empleo de capecitabina oral en monoterapia con un ajuste inicial del 25 % de la dosis (a 750-1000 mg/m2 dos veces al día). Este esquema ofrece un control paliativo de síntomas eficaz con baja toxicidad hematológica y evita visitas hospitalarias invasivas.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "B",
        "body": "Esquema intravenoso con doxorrubicina y ciclofosfamida a dosis plenas cada 3 semanas.",
        "hint": "Alta cardiotoxicidad y sepsis neutropénica en paciente de 76 años",
        "is_correct": false,
        "explanation": "Incorrecta. Administrar esquemas intensivos basados en antraciclinas a dosis plenas en una paciente anciana con insuficiencia renal y ECOG 2 conlleva un riesgo prohibitivo de mortalidad tóxica.",
        "drugs_used": [
          "Doxorrubicina",
          "Ciclofosfamida"
        ]
      },
      {
        "letter": "C",
        "body": "Anastrozol en monoterapia oral.",
        "hint": "Ineficacia en tumor receptor negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es RE 0 % y los inhibidores de aromatasa carecen de actividad biológica.",
        "drugs_used": [
          "Anastrozol"
        ]
      },
      {
        "letter": "D",
        "body": "Denegar cualquier tratamiento antineoplásico por tener más de 75 años.",
        "hint": "Nihilismo por edad cronológica",
        "is_correct": false,
        "explanation": "Incorrecta. La edad cronológica aislada no justifica privar a una paciente de alivio sintomático y control tumoral.",
        "drugs_used": []
      },
      {
        "letter": "E",
        "body": "Radioterapia holocraneal profiláctica.",
        "hint": "Procedimiento innecesario sin metástasis en SNC",
        "is_correct": false,
        "explanation": "Incorrecta. No existe indicación de irradiación craneal profiláctica.",
        "drugs_used": []
      }
    ],
    "rationale": "Las recomendaciones de la SIOG (Sociedad Internacional de Oncología Geriátrica) y de ESMO para pacientes mayores frágiles con cáncer de mama avanzado establecen que la quimioterapia oral con capecitabina adaptada a la función renal (dosis inicial reducida según aclaramiento de creatinina) proporciona un control paliativo excelente con preservación de la autonomía funcional y mínimo riesgo de hospitalización por toxicidad.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 5.3; SIOG Recommendations for Older Adults with Breast Cancer",
    "trial_dois": [
      "10.1056/NEJMoa2028485"
    ],
    "drug_names": [
      "Capecitabina"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente de 76 años ECOG 2 con aclaramiento 48 mL/min en Tier 1; capecitabina oral adaptada con reducción de dosis basal según guías SIOG.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  }
];
