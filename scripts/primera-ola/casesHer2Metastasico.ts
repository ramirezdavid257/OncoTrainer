/**
 * 20 Casos Ancla para casesHer2Metastasico
 */

export const casesHer2Metastasico = [
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "HER2+ metastásico de novo: primera línea con docetaxel, trastuzumab y pertuzumab",
    "vignette": "Mujer de 52 años sin comorbilidades (ECOG 0, FEVI basal 65 %) consulta por disnea progresiva de esfuerzo y dolor en hipocondrio derecho. La tomografía computarizada revela una masa mamaria izquierda de 4.2 cm con adenopatías axilares y múltiples metástasis hepáticas y pulmonares bilaterales (cT2 cN1 M1). La biopsia hepática confirma carcinoma ductal infiltrante grado 3, receptores de estrógeno 0 %, receptores de progesterona 0 %, Ki-67 60 % y sobreexpresión de HER2 (IHC 3+). Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Presentación",
        "value": "De novo, metástasis hepáticas y pulmonares"
      },
      {
        "label": "Inmunohistoquímica",
        "value": "RE 0%, RP 0%, HER2 3+, Ki-67 60%"
      },
      {
        "label": "FEVI basal",
        "value": "65%"
      }
    ],
    "stem": "¿Cuál es el tratamiento sistémico de primera línea de elección respaldado por el ensayo fase III CLEOPATRA?",
    "options": [
      {
        "letter": "A",
        "body": "Docetaxel combinado con doble bloqueo anti-HER2 mediante trastuzumab y pertuzumab intravenosos por 6 a 8 ciclos, continuando posteriormente con mantenimiento de trastuzumab y pertuzumab hasta la progresión.",
        "hint": "Esquema THP pivotal con prolongación de la supervivencia global en CLEOPATRA",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo fase III CLEOPATRA, la adición de pertuzumab a docetaxel y trastuzumab como primera línea en pacientes con cáncer de mama HER2+ metastásico prolongó significativamente la mediana de supervivencia global en 15.7 meses frente a placebo más docetaxel y trastuzumab (56.5 meses vs 40.8 meses; HR 0.68; p < 0.001) y la supervivencia libre de progresión (18.5 meses vs 12.4 meses; HR 0.62; p < 0.001), constituyendo el estándar categórico de referencia.",
        "drugs_used": [
          "Docetaxel",
          "Trastuzumab",
          "Pertuzumab"
        ]
      },
      {
        "letter": "B",
        "body": "Trastuzumab emtansina (T-DM1) en monoterapia de primera línea.",
        "hint": "ADC evaluado en segunda línea o adyuvancia residual",
        "is_correct": false,
        "explanation": "Incorrecta. En el ensayo MARIANNE, T-DM1 no demostró superioridad frente a trastuzumab más docetaxel y no supera al triplete de CLEOPATRA en primera línea.",
        "drugs_used": [
          "Trastuzumab emtansina"
        ]
      },
      {
        "letter": "C",
        "body": "Trastuzumab deruxtecan (T-DXd) en monoterapia de entrada.",
        "hint": "ADC de segunda línea preferida",
        "is_correct": false,
        "explanation": "Incorrecta. El estándar aprobado de primera línea continúa siendo el régimen de CLEOPATRA (THP); T-DXd es el tratamiento de elección tras progresión a taxano y trastuzumab (DESTINY-Breast03).",
        "drugs_used": [
          "Trastuzumab deruxtecan"
        ]
      },
      {
        "letter": "D",
        "body": "Lapatinib oral combinado con capecitabina.",
        "hint": "Terapia oral de líneas posteriores",
        "is_correct": false,
        "explanation": "Incorrecta. Lapatinib más capecitabina está validado en líneas posteriores tras progresión a anticuerpos monoclonales y taxanos, con eficacia muy inferior al régimen de CLEOPATRA en primera línea.",
        "drugs_used": [
          "Lapatinib",
          "Capecitabina"
        ]
      },
      {
        "letter": "E",
        "body": "Hormonoterapia con letrozol en monoterapia oral.",
        "hint": "Hormonoterapia en tumor con receptores de estrógeno 0%",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es completamente negativo para receptores hormonales (RE 0 %, RP 0 %); los inhibidores de aromatasa no tienen diana.",
        "drugs_used": [
          "Letrozol"
        ]
      }
    ],
    "rationale": "En el ensayo clínico aleatorizado de fase III CLEOPATRA, la combinación de pertuzumab, trastuzumab y docetaxel como tratamiento de primera línea en cáncer de mama HER2 positivo metastásico produjo una prolongación estadísticamente significativa y clínicamente masiva de la supervivencia global ( meses frente a 40.8 meses con placebo, trastuzumab y docetaxel; p < 0.001) y de la supervivencia libre de progresión (18.5 meses vs 12.4 meses; p < 0.001).",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 4.1; NCCN Breast Cancer Guidelines v4.2026: BINV-16",
    "trial_dois": [
      "10.1056/NEJMoa1113216",
      "10.1056/NEJMoa1413513"
    ],
    "drug_names": [
      "Docetaxel",
      "Trastuzumab",
      "Pertuzumab"
    ],
    "notes_for_reviewer": "Dato decisivo: Metastásico HER2+ de novo en Tier 1; triplete docetaxel + trastuzumab + pertuzumab con beneficio en OS de 56.5 meses según CLEOPATRA.",
    "molecular_subtypes": [
      "her2_enriquecido"
    ]
  },
  {
    "tier": 2,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "HER2+ metastásico en centro con recursos intermedios (Tier 2): quimioterapia con taxano más trastuzumab",
    "vignette": "Mujer de 55 años con cáncer de mama HER2 positivo (IHC 3+, RE 0 %, RP 0 %) metastásico óseo y pulmonar de novo. El centro de salud dispone de formulación subcutánea e intravenosa de trastuzumab, taxanos (paclitaxel, docetaxel), capecitabina y tucatinib, pero no tiene cobertura para pertuzumab ni para anticuerpos conjugados en primera línea. FEVI basal 62 %. Contexto: recursos intermedios [Tier 2].",
    "vignette_data": [
      {
        "label": "Disponibilidad Tier 2",
        "value": "Trastuzumab y taxanos disponibles; sin pertuzumab"
      },
      {
        "label": "Subtipo biológico",
        "value": "RE 0%, RP 0%, HER2 3+"
      },
      {
        "label": "Función cardíaca",
        "value": "FEVI 62%"
      }
    ],
    "stem": "¿Cuál es el régimen de primera línea de elección alcanzable en este centro según la evidencia pivotal?",
    "options": [
      {
        "letter": "A",
        "body": "Taxano (paclitaxel semanal o docetaxel cada 3 semanas) combinado con trastuzumab (intravenoso o subcutáneo) hasta progresión o toxicidad limitante.",
        "hint": "Evidencia clásica del ensayo pivotal de Slamon et al. 2001",
        "is_correct": true,
        "explanation": "Correcta. En Tier 2, donde no se dispone de pertuzumab, la combinación de un taxano (paclitaxel semanal o docetaxel) con trastuzumab constituye el estándar de tratamiento, respaldado por el ensayo pivotal de Slamon et al. (NEJM 2001), que demostró una prolongación significativa de la supervivencia global (25.1 meses vs 20.3 meses; p = 0.01) y duplicación de la tasa de respuesta objetiva.",
        "drugs_used": [
          "Paclitaxel",
          "Trastuzumab"
        ]
      },
      {
        "letter": "B",
        "body": "Tucatinib combinado con capecitabina como primera línea de entrada.",
        "hint": "TKI en primera línea sin taxano previo",
        "is_correct": false,
        "explanation": "Incorrecta. Tucatinib está validado para su uso en segunda línea o posteriores tras exposición previa a taxanos y trastuzumab; no sustituye a la quimioterapia con taxano en primera línea.",
        "drugs_used": [
          "Tucatinib",
          "Capecitabina"
        ]
      },
      {
        "letter": "C",
        "body": "Trastuzumab en monoterapia sin quimioterapia citotóxica.",
        "hint": "Monoterapia biológica sin quimioterapia en primera línea",
        "is_correct": false,
        "explanation": "Incorrecta. El ensayo de Slamon demostró que la quimioterapia combinada con trastuzumab es categóricamente superior a la monoterapia o a la quimioterapia sola.",
        "drugs_used": [
          "Trastuzumab"
        ]
      },
      {
        "letter": "D",
        "body": "Quimioterapia exclusiva con paclitaxel omitiendo el trastuzumab para ahorrar costes.",
        "hint": "Omisión del fármaco biológico indispensable",
        "is_correct": false,
        "explanation": "Incorrecta. El bloqueo de HER2 con trastuzumab es la intervención determinante de la supervivencia en enfermedad HER2 sobreexpresada.",
        "drugs_used": [
          "Paclitaxel"
        ]
      },
      {
        "letter": "E",
        "body": "Tamoxifeno oral en monoterapia.",
        "hint": "Ineficacia en tumor RE 0%",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es RE 0 % y carece de sensibilidad a la hormonoterapia.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      }
    ],
    "rationale": "El ensayo de referencia de Slamon et al. (NEJM 2001) demostró que en pacientes con cáncer de mama metastásico con sobreexpresión de HER2, la adición de trastuzumab a la quimioterapia (paclitaxel o antraciclina-ciclofosfamida) incrementó la tasa de respuesta objetiva (50 % vs 32 %; p < 0.001) y la supervivencia global (mediana de 25.1 meses vs 20.3 meses; p = 0.01) con una reducción del 20 % en el riesgo de muerte.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 4.1; NCCN Breast Cancer Guidelines v4.2026: BINV-16",
    "trial_dois": [
      "10.1056/NEJM200103153441101"
    ],
    "drug_names": [
      "Paclitaxel",
      "Trastuzumab"
    ],
    "notes_for_reviewer": "Dato decisivo: Metastásico HER2+ en Tier 2 sin pertuzumab; taxano + trastuzumab es el estándar de primera línea según ensayo de Slamon 2001.",
    "molecular_subtypes": [
      "her2_enriquecido"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "HER2+ metastásico en hospital con recursos restringidos (Tier 3): opción de vinorelbina más trastuzumab IV (HERNATA)",
    "vignette": "Mujer de 68 años con antecedentes de neuropatía periférica sensitiva leve preexistente consulta por disnea y nódulo mamario con metástasis pulmonares bilaterales por carcinoma infiltrante HER2 positivo (IHC 3+, RE 0 %). El hospital público dispone de biosimilar de trastuzumab intravenoso (lista de medicamentos esenciales de la OMS), vinorelbina, paclitaxel y capecitabina, pero no cuenta con pertuzumab ni formulaciones subcutáneas. Se busca un régimen de primera línea eficaz que minimice el riesgo de neurotoxicidad. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Neuropatía basal",
        "value": "Sensitiva leve (desaconseja taxanos a dosis plenas)"
      },
      {
        "label": "Disponibilidad Tier 3",
        "value": "Trastuzumab IV y quimioterápicos esenciales disponibles"
      },
      {
        "label": "Subtipo",
        "value": "HER2 3+, RE 0%"
      }
    ],
    "stem": "¿Cuál es el régimen alternativo respaldado por el ensayo aleatorizado fase III HERNATA?",
    "options": [
      {
        "letter": "A",
        "body": "Vinorelbina intravenosa (o vía oral) combinada con trastuzumab intravenoso cada 3 semanas.",
        "hint": "Ensayo fase III HERNATA que comparó vinorelbina vs docetaxel con trastuzumab",
        "is_correct": true,
        "explanation": "Correcta. El ensayo aleatorizado fase III HERNATA demostró que la combinación de vinorelbina más trastuzumab ofrece una eficacia antitumoral similar en tiempo hasta la progresión (15.3 meses vs 12.4 meses) y supervivencia global a docetaxel más trastuzumab, pero con un perfil de toxicidad marcadamente más favorable, con significativamente menor neurotoxicidad, alopecia y neutropenia febril, siendo una excelente opción en Tier 3.",
        "drugs_used": [
          "Vinorelbina",
          "Trastuzumab"
        ]
      },
      {
        "letter": "B",
        "body": "Docetaxel a dosis escaladas de 120 mg/m2 en monoterapia sin trastuzumab.",
        "hint": "Exacerbación de neurotoxicidad y omisión de anti-HER2",
        "is_correct": false,
        "explanation": "Incorrecta. Dosis elevadas de docetaxel agravarían la neuropatía previa y omitir el trastuzumab compromete críticamente la supervivencia.",
        "drugs_used": [
          "Docetaxel"
        ]
      },
      {
        "letter": "C",
        "body": "Doxorrubicina combinada simultáneamente con trastuzumab por 8 ciclos.",
        "hint": "Cardiotoxicidad sinérgica severa",
        "is_correct": false,
        "explanation": "Incorrecta. La administración concurrente de doxorrubicina con trastuzumab provoca una tasa prohibitiva de miocardiopatía tóxica (hasta 27 % de insuficiencia cardíaca clase III/IV en el ensayo de Slamon).",
        "drugs_used": [
          "Doxorrubicina",
          "Trastuzumab"
        ]
      },
      {
        "letter": "D",
        "body": "Tratar con anastrozol oral en monoterapia.",
        "hint": "Tumor sin receptores de estrógeno",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es RE 0 % y los inhibidores de aromatasa son inútiles.",
        "drugs_used": [
          "Anastrozol"
        ]
      },
      {
        "letter": "E",
        "body": "Remitir a la paciente a compra privada de trastuzumab deruxtecan.",
        "hint": "Desvío inapropiado a fármaco inaccesible de segunda línea",
        "is_correct": false,
        "explanation": "Incorrecta. La vinorelbina con trastuzumab IV es un tratamiento plenamente disponible y validado en primera línea.",
        "drugs_used": []
      }
    ],
    "rationale": "En el ensayo clínico de fase III HERNATA, la combinación de vinorelbina y trastuzumab demostró una eficacia comparable en supervivencia libre de progresión y supervivencia global a la combinación de docetaxel y trastuzumab en primera línea metastásica, pero con una incidencia significativamente inferior de eventos adversos graves de grado 3-4 (neuropatía, edema y neutropenia febril).",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 4.1; NCCN Breast Cancer Guidelines v4.2026: BINV-16",
    "trial_dois": [
      "10.1200/JCO.2010.30.8213"
    ],
    "drug_names": [
      "Vinorelbina",
      "Trastuzumab"
    ],
    "notes_for_reviewer": "Dato decisivo: HER2+ metastásico con neuropatía previa en Tier 3; vinorelbina + trastuzumab IV es un régimen con similar eficacia y menor neurotoxicidad según ensayo HERNATA.",
    "molecular_subtypes": [
      "her2_enriquecido"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Mantenimiento en cáncer metastásico doble positivo (RH+/HER2+): adición de hormonoterapia tras suspender el taxano",
    "vignette": "Mujer de 58 años posmenopáusica con cáncer de mama luminal B HER2 positivo metastásico (RE 80 %, RP 60 %, HER2 3+, Ki-67 30 %) con metástasis óseas y hepáticas completó 6 ciclos de primera línea con docetaxel, trastuzumab y pertuzumab alcanzando respuesta parcial profunda. Desarrolló neuropatía periférica sensitiva grado 2 y astenia por lo que se decide descontinuar el docetaxel. FEVI de control: 60 %. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Respuesta",
        "value": "Respuesta parcial profunda tras 6 ciclos de THP"
      },
      {
        "label": "Inmunohistoquímica",
        "value": "RE 80%, RP 60%, HER2 3+ (Doble positivo)"
      },
      {
        "label": "Situación",
        "value": "Suspensión de docetaxel por neurotoxicidad"
      }
    ],
    "stem": "¿Cuál es la estrategia de mantenimiento recomendada según el diseño de CLEOPATRA y las guías clínicas?",
    "options": [
      {
        "letter": "A",
        "body": "Continuar el doble bloqueo anti-HER2 con trastuzumab y pertuzumab cada 3 semanas y adicionar terapia endocrina con un inhibidor de aromatasa (letrozol) junto con un agente óseo.",
        "hint": "Mantenimiento dual: anti-HER2 continuo más hormonoterapia en tumores RH+",
        "is_correct": true,
        "explanation": "Correcta. En pacientes con cáncer de mama metastásico doble positivo (RH+/HER2+), las guías ESMO y NCCN (y el protocolo de CLEOPATRA) estipulan que, tras finalizar la fase de quimioterapia con taxano, se debe mantener el doble bloqueo con trastuzumab y pertuzumab y asociar terapia endocrina (letrozol/anastrozol) para mantener la presión biológica sobre ambos receptores oncogénicos.",
        "drugs_used": [
          "Trastuzumab",
          "Pertuzumab",
          "Letrozol"
        ]
      },
      {
        "letter": "B",
        "body": "Suspender todo tratamiento anti-HER2 e indicar letrozol en monoterapia oral.",
        "hint": "Abandono del bloqueo anti-HER2 en respuesta",
        "is_correct": false,
        "explanation": "Incorrecta. El mantenimiento continuo con anticuerpos anti-HER2 es el pilar de la prolongación de la supervivencia global en CLEOPATRA.",
        "drugs_used": [
          "Letrozol"
        ]
      },
      {
        "letter": "C",
        "body": "Cambiar de inmediato a trastuzumab deruxtecan a pesar de estar en respuesta tumoral.",
        "hint": "Cambio de línea prematuro en paciente respondedora",
        "is_correct": false,
        "explanation": "Incorrecta. No se debe cambiar la línea de tratamiento mientras la paciente mantenga una respuesta o enfermedad controlada sin progresión objetiva.",
        "drugs_used": [
          "Trastuzumab deruxtecan"
        ]
      },
      {
        "letter": "D",
        "body": "Sustituir docetaxel por paclitaxel semanal de forma indefinida hasta progresión.",
        "hint": "Insistencia en taxanos a pesar de neurotoxicidad",
        "is_correct": false,
        "explanation": "Incorrecta. Mantener la quimioterapia con taxanos en presencia de neuropatía grado 2 conduce a daño axonal irreversible sin aportar ganancia probada sobre el mantenimiento sin quimioterapia.",
        "drugs_used": [
          "Paclitaxel"
        ]
      },
      {
        "letter": "E",
        "body": "Suspender toda la terapia y mantener observación periódica cada 3 meses.",
        "hint": "Descanso terapéutico completo no justificado",
        "is_correct": false,
        "explanation": "Incorrecta. Suspender el bloqueo anti-HER2 conduce a una rápida progresión metastásica.",
        "drugs_used": []
      }
    ],
    "rationale": "En pacientes con cáncer de mama avanzado que expresan tanto HER2 como receptores hormonales (tumores doble positivos), tras la obtención de máxima respuesta o toxicidad acumulativa al taxano, las guías internacionales recomiendan mantener el bloqueo anti-HER2 (trastuzumab + pertuzumab) y asociar hormonoterapia (inhibidor de aromatasa), garantizando el control sinérgico de ambas vías proliferativas.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 4.1; NCCN Breast Cancer Guidelines v4.2026: BINV-16",
    "trial_dois": [
      "10.1056/NEJMoa1413513"
    ],
    "drug_names": [
      "Trastuzumab",
      "Pertuzumab",
      "Letrozol"
    ],
    "notes_for_reviewer": "Dato decisivo: Metastásico doble positivo (RH+/HER2+) en respuesta tras suspender docetaxel; mantenimiento con trastuzumab + pertuzumab + letrozol.",
    "molecular_subtypes": [
      "luminal_b_her2pos"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 3,
    "title": "Recaída metastásica precoz durante trastuzumab adyuvante: indicación de trastuzumab deruxtecan",
    "vignette": "Mujer de 47 años tratada con quimioterapia neoadyuvante (TCHP) por carcinoma ductal HER2 positivo (IHC 3+, RE 0 %) pT2 cN1. Tras cirugía con respuesta patológica completa inició trastuzumab de mantenimiento adyuvante. A los 5 meses de completar la quimioterapia y mientras recibe trastuzumab adyuvante, presenta dolor óseo e ictericia leve. La tomografía y biopsia confirman múltiples metástasis hepáticas y óseas HER2 positivas (recaída precoz durante la terapia anti-HER2 adyuvante). Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Intervalo de recaída",
        "value": "5 meses tras QT (durante trastuzumab adyuvante)"
      },
      {
        "label": "Tratamiento previo reciente",
        "value": "Taxano, carboplatino, trastuzumab y pertuzumab"
      },
      {
        "label": "Subtipo",
        "value": "HER2+ (IHC 3+, RE 0%)"
      }
    ],
    "stem": "¿Cuál es la conducta terapéutica sistémica de elección según las guías ESMO 2026?",
    "options": [
      {
        "letter": "A",
        "body": "Iniciar directamente segunda línea con trastuzumab deruxtecan (T-DXd); al haber recaído durante o dentro de los 6 meses de la terapia anti-HER2 adyuvante con taxanos, la paciente se clasifica funcionalmente como refractaria a primera línea.",
        "hint": "Criterio de refractariedad temprana que posiciona a T-DXd como tratamiento de elección",
        "is_correct": true,
        "explanation": "Correcta. De acuerdo con las guías ESMO 2026 y NCCN, las pacientes que experimentan una recaída metastásica durante o dentro de los 6 meses de haber finalizado el tratamiento curativo con quimioterapia y anticuerpos anti-HER2 adyuvantes se consideran biológicamente resistentes a la primera línea estándar (CLEOPATRA). En este contexto, el tratamiento de elección es iniciar inmediatamente segunda línea con trastuzumab deruxtecan (T-DXd) respaldado por DESTINY-Breast03.",
        "drugs_used": [
          "Trastuzumab deruxtecan"
        ]
      },
      {
        "letter": "B",
        "body": "Reiniciar el esquema completo de CLEOPATRA con docetaxel, trastuzumab y pertuzumab de primera línea.",
        "hint": "Reexposición inmediata a fármacos que acaban de fracasar",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor progresó en menos de 6 meses tras recibir este mismo triplete en neoadyuvancia; repetir el régimen expone a toxicidad sin eficacia antineoplásica.",
        "drugs_used": [
          "Docetaxel",
          "Trastuzumab",
          "Pertuzumab"
        ]
      },
      {
        "letter": "C",
        "body": "Administrar tamoxifeno en monoterapia.",
        "hint": "Hormonoterapia en tumor receptor negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es RE 0 % y carece de receptores hormonales.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "D",
        "body": "Suspender todo tratamiento sistémico y remitir a radioterapia hepática paliativa.",
        "hint": "Nihilismo en paciente joven ECOG 1",
        "is_correct": false,
        "explanation": "Incorrecta. La paciente es candidata prioritaria a tratamiento de rescate con T-DXd con alta probabilidad de respuesta objetiva.",
        "drugs_used": []
      },
      {
        "letter": "E",
        "body": "Tratar con monoterapia de paclitaxel semanal sin agente anti-HER2.",
        "hint": "Omisión de la terapia dirigida anti-HER2",
        "is_correct": false,
        "explanation": "Incorrecta. Omitir el tratamiento dirigido contra HER2 en un cáncer con IHC 3+ compromete gravemente el pronóstico.",
        "drugs_used": [
          "Paclitaxel"
        ]
      }
    ],
    "rationale": "Las guías de práctica clínica de ESMO (2026) y NCCN establecen que las pacientes que experimentan recaída tumoral durante el tratamiento adyuvante con trastuzumab o dentro de los 6 meses de haber completado un esquema con taxanos y anti-HER2 deben tratarse con las pautas de segunda línea metastásica, siendo trastuzumab deruxtecan el fármaco de elección respaldado por el ensayo fase III DESTINY-Breast03.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 4.1; NCCN Breast Cancer Guidelines v4.2026: BINV-16",
    "trial_dois": [
      "10.1056/NEJMoa2115022",
      "10.1016/S0140-6736(22)02420-5"
    ],
    "drug_names": [
      "Trastuzumab deruxtecan"
    ],
    "notes_for_reviewer": "Dato decisivo: Recaída metastásica <6 meses tras adyuvancia con taxano/trastuzumab en Tier 1; clasifica como refractaria e inicia directamente T-DXd según DESTINY-Breast03.",
    "molecular_subtypes": [
      "her2_enriquecido"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Segunda línea HER2+ metastásica: superioridad categórica de trastuzumab deruxtecan sobre T-DM1",
    "vignette": "Mujer de 54 años con cáncer de mama HER2 positivo metastásico (IHC 3+, RE 0 %) en progresión objetiva hepática tras 14 meses de tratamiento de primera línea con docetaxel, trastuzumab y pertuzumab. La paciente no presenta metástasis cerebrales en resonancia magnética de cribado (ECOG 0, FEVI 63 %). El comité evalúa las opciones de segunda línea disponibles en el centro. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Primera línea previa",
        "value": "THP (progresión hepática a los 14 meses)"
      },
      {
        "label": "SNC",
        "value": "Resonancia cerebral negativa para metástasis"
      },
      {
        "label": "Estado funcional",
        "value": "ECOG 0, FEVI 63%"
      }
    ],
    "stem": "¿Cuál es el tratamiento de segunda línea preferido según los resultados del ensayo fase III DESTINY-Breast03?",
    "options": [
      {
        "letter": "A",
        "body": "Trastuzumab deruxtecan (T-DXd) intravenoso a dosis de 5.4 mg/kg cada 3 semanas.",
        "hint": "Superioridad de T-DXd frente a T-DM1 con reducción del 72 % en riesgo de progresión",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo clínico aleatorizado de fase III DESTINY-Breast03, en pacientes con cáncer de mama HER2+ avanzado previamente tratadas con taxano y trastuzumab, trastuzumab deruxtecan demostró una superioridad abrumadora frente a trastuzumab emtansina (T-DM1), con una tasa de supervivencia libre de progresión a 12 meses del 75.8 % frente al 34.1 % (HR para progresión o muerte 0.28; p < 0.001) y una reducción estadísticamente significativa de la mortalidad (HR 0.64; p = 0.0037).",
        "drugs_used": [
          "Trastuzumab deruxtecan"
        ]
      },
      {
        "letter": "B",
        "body": "Trastuzumab emtansina (T-DM1) a dosis de 3.6 mg/kg cada 3 semanas.",
        "hint": "Comparador superado en DESTINY-Breast03",
        "is_correct": false,
        "explanation": "Incorrecta. Aunque T-DM1 fue el estándar previo según el ensayo EMILIA, DESTINY-Breast03 demostró que T-DXd es categóricamente superior en eficacia y supervivencia.",
        "drugs_used": [
          "Trastuzumab emtansina"
        ]
      },
      {
        "letter": "C",
        "body": "Lapatinib combinado con capecitabina oral.",
        "hint": "Régimen de menor eficacia reservado para líneas posteriores",
        "is_correct": false,
        "explanation": "Incorrecta. Lapatinib más capecitabina rinde medianas de supervivencia libre de progresión muy inferiores a T-DXd.",
        "drugs_used": [
          "Lapatinib",
          "Capecitabina"
        ]
      },
      {
        "letter": "D",
        "body": "Reintroducir docetaxel en monoterapia sin agente anti-HER2.",
        "hint": "Omisión de la terapia dirigida",
        "is_correct": false,
        "explanation": "Incorrecta. Progresó previamente con docetaxel; repetir el taxano solo carece de lógica biológica.",
        "drugs_used": [
          "Docetaxel"
        ]
      },
      {
        "letter": "E",
        "body": "Capecitabina en monoterapia.",
        "hint": "Monoterapia citotóxica sin bloqueo biológico",
        "is_correct": false,
        "explanation": "Incorrecta. La monoterapia citotóxica sin terapia anti-HER2 ofrece resultados muy inferiores.",
        "drugs_used": [
          "Capecitabina"
        ]
      }
    ],
    "rationale": "En el ensayo clínico de fase III DESTINY-Breast03, en pacientes con cáncer de mama metastásico HER2 positivo previamente tratadas con trastuzumab y un taxano, trastuzumab deruxtecan demostró una reducción del 72 % en el riesgo de progresión de la enfermedad o muerte frente a T-DM1 (tasa de PFS a 12 meses del 75.8 % vs 34.1 %; HR 0.28; IC 95 % 0.22 a 0.37; p < 0.001) y prolongó significativamente la supervivencia global (hazard ratio para muerte 0.64).",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 4.1; NCCN Breast Cancer Guidelines v4.2026: BINV-16",
    "trial_dois": [
      "10.1056/NEJMoa2115022",
      "10.1016/S0140-6736(22)02420-5"
    ],
    "drug_names": [
      "Trastuzumab deruxtecan"
    ],
    "notes_for_reviewer": "Dato decisivo: Progresión a primera línea THP en Tier 1; T-DXd es el estándar categórico de segunda línea según ensayo DESTINY-Breast03.",
    "molecular_subtypes": [
      "her2_enriquecido"
    ]
  },
  {
    "tier": 2,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Segunda línea HER2+ metastásica en Tier 2: triplete con tucatinib, trastuzumab y capecitabina (HER2CLIMB)",
    "vignette": "Mujer de 51 años con cáncer de mama metastásico HER2 positivo (IHC 3+, RE 0 %) en progresión radiológica pulmonar y ósea tras haber completado primera línea con paclitaxel y trastuzumab. En el hospital de recursos intermedios (Tier 2) no se dispone de anticuerpos conjugados (T-DXd ni T-DM1), pero la farmacia oncológica tiene cobertura del inhibidor selectivo de tirosina quinasa de HER2 tucatinib, junto con trastuzumab IV/SC y capecitabina. Contexto: recursos intermedios [Tier 2].",
    "vignette_data": [
      {
        "label": "Progresión",
        "value": "A paclitaxel + trastuzumab"
      },
      {
        "label": "Disponibilidad Tier 2",
        "value": "Tucatinib, trastuzumab y capecitabina disponibles; sin T-DXd"
      },
      {
        "label": "Estado funcional",
        "value": "ECOG 1, función hepática y renal normales"
      }
    ],
    "stem": "¿Cuál es el régimen de segunda línea preferido respaldado por el ensayo fase III HER2CLIMB?",
    "options": [
      {
        "letter": "A",
        "body": "Triplete consistente en tucatinib oral (300 mg dos veces al día) combinado con trastuzumab (intravenoso o subcutáneo) y capecitabina oral (1000 mg/m2 dos veces al día, días 1-14 cada 21 días).",
        "hint": "Esquema pivotal de HER2CLIMB con beneficio en supervivencia global",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo de fase III HER2CLIMB, la adición de tucatinib a trastuzumab y capecitabina en pacientes con cáncer de mama HER2+ avanzado previamente tratados prolongó significativamente la supervivencia libre de progresión (7.8 meses vs 5.6 meses; HR 0.54; p < 0.001) y la supervivencia global (21.9 meses vs 17.4 meses; HR 0.66; p = 0.005). En Tier 2, en ausencia de T-DXd, este triplete es la mejor opción activa.",
        "drugs_used": [
          "Tucatinib",
          "Trastuzumab",
          "Capecitabina"
        ]
      },
      {
        "letter": "B",
        "body": "Capecitabina en monoterapia oral suspendiendo el tratamiento anti-HER2.",
        "hint": "Abandono del bloqueo anti-HER2 tras progresión",
        "is_correct": false,
        "explanation": "Incorrecta. Abandonar el bloqueo anti-HER2 priva a la paciente del control de la vía promotora oncogénica principal.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "C",
        "body": "Reiniciar paclitaxel semanal a dosis doble.",
        "hint": "Reexposición a taxano en progresión",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor ya progresó bajo paclitaxel; aumentar la dosis incrementa la neurotoxicidad sin vencer la resistencia tumoral.",
        "drugs_used": [
          "Paclitaxel"
        ]
      },
      {
        "letter": "D",
        "body": "Iniciar hormonoterapia con anastrozol oral.",
        "hint": "Fármaco sin diana en RE 0%",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor carece de receptores de estrógeno y progesterona.",
        "drugs_used": [
          "Anastrozol"
        ]
      },
      {
        "letter": "E",
        "body": "Suspender todo tratamiento sistémico y mantener observación.",
        "hint": "Nihilismo terapéutico inapropiado",
        "is_correct": false,
        "explanation": "Incorrecta. La paciente mantiene un buen estado general y dispone de una terapia dirigida con ganancia comprobada en supervivencia.",
        "drugs_used": []
      }
    ],
    "rationale": "En el ensayo clínico de fase III HER2CLIMB, la adición del inhibidor tirosina quinasa de HER2 tucatinib a la combinación de trastuzumab y capecitabina redujo el riesgo de progresión o muerte en un 46 % (mediana de PFS 7.8 meses vs 5.6 meses; hazard ratio 0.54; IC 95 % 0.42 a 0.71; p < 0.001) y el riesgo de muerte en un 34 % (mediana de supervivencia global 21.9 meses vs 17.4 meses; hazard ratio 0.66; IC 95 % 0.50 a 0.88; p = 0.005).",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 4.1; NCCN Breast Cancer Guidelines v4.2026: BINV-16",
    "trial_dois": [
      "10.1056/NEJMoa1914609"
    ],
    "drug_names": [
      "Tucatinib",
      "Trastuzumab",
      "Capecitabina"
    ],
    "notes_for_reviewer": "Dato decisivo: Progresión a 1L en Tier 2 sin acceso a T-DXd; triplete tucatinib + trastuzumab + capecitabina con ganancia en OS según HER2CLIMB.",
    "molecular_subtypes": [
      "her2_enriquecido"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Segunda línea HER2+ en Tier 3: terapia oral con lapatinib más capecitabina (Geyer 2006)",
    "vignette": "Mujer de 59 años con cáncer de mama HER2 positivo metastásico (IHC 3+, RE 0 %) en progresión pulmonar tras primera línea con docetaxel y trastuzumab intravenoso. El hospital público de Tier 3 no cuenta con tucatinib ni con anticuerpos conjugados (T-DXd/T-DM1), pero dispone de lapatinib oral, capecitabina, vinorelbina y biosimilar de trastuzumab IV. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Progresión",
        "value": "A docetaxel + trastuzumab IV"
      },
      {
        "label": "Disponibilidad Tier 3",
        "value": "Lapatinib, capecitabina, vinorelbina y trastuzumab IV"
      },
      {
        "label": "Acceso a ADCs/Tucatinib",
        "value": "No disponible"
      }
    ],
    "stem": "¿Cuál es la combinación terapéutica de segunda línea indicada respaldada por ensayo fase III?",
    "options": [
      {
        "letter": "A",
        "body": "Lapatinib oral (1250 mg/día de forma continua) combinado con capecitabina oral (2000 mg/m2/día, días 1-14 cada 21 días); o continuar trastuzumab IV cambiando la quimioterapia a capecitabina.",
        "hint": "Evidencia del ensayo pivotal de Geyer et al. 2006 y ensayo GBG 26",
        "is_correct": true,
        "explanation": "Correcta. En centros de recursos limitados (Tier 3) donde no se dispone de T-DXd ni tucatinib, la combinación oral de lapatinib con capecitabina demostró en el ensayo fase III de Geyer et al. (NEJM 2006) duplicar el tiempo hasta la progresión frente a capecitabina sola (8.4 meses vs 4.4 meses; HR 0.49; p < 0.001). Otra opción equivalente respaldada por el ensayo GBG 26 es continuar trastuzumab más allá de la progresión cambiando la quimioterapia a capecitabina.",
        "drugs_used": [
          "Lapatinib",
          "Capecitabina"
        ]
      },
      {
        "letter": "B",
        "body": "Capecitabina en monoterapia sin ningún fármaco anti-HER2.",
        "hint": "Monoterapia inferior a la combinación con lapatinib",
        "is_correct": false,
        "explanation": "Incorrecta. El ensayo de Geyer demostró que la adición de lapatinib a capecitabina reduce el riesgo de progresión a la mitad frente a capecitabina sola.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "C",
        "body": "Reintroducir docetaxel a la misma dosis previa.",
        "hint": "Fármaco con resistencia demostrada",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor progresó bajo docetaxel; reexponer al mismo citotóxico no aporta beneficio.",
        "drugs_used": [
          "Docetaxel"
        ]
      },
      {
        "letter": "D",
        "body": "Monoterapia con tamoxifeno.",
        "hint": "Tumor sin receptores hormonales",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es RE 0 % y el tamoxifeno carece de actividad.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "E",
        "body": "Suspender todo tratamiento antineoplásico y remitir a sedación paliativa.",
        "hint": "Conducta desproporcionada en paciente candidata a tratamiento",
        "is_correct": false,
        "explanation": "Incorrecta. La paciente mantiene un buen estado general y dispone de opciones terapéuticas activas.",
        "drugs_used": []
      }
    ],
    "rationale": "En el ensayo clínico de fase III de Geyer et al. (NEJM 2006), en mujeres con cáncer de mama avanzado HER2 positivo en progresión a antraciclinas, taxanos y trastuzumab, la combinación de lapatinib y capecitabina prolongó significativamente el tiempo hasta la progresión en comparación con capecitabina sola (mediana de 8.4 meses vs 4.4 meses; hazard ratio 0.49; IC 95 % 0.34 a 0.71; p < 0.001), constituyendo un estándar de referencia en centros de recursos restringidos.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 4.1; NCCN Breast Cancer Guidelines v4.2026: BINV-16",
    "trial_dois": [
      "10.1056/NEJMoa064320"
    ],
    "drug_names": [
      "Lapatinib",
      "Capecitabina"
    ],
    "notes_for_reviewer": "Dato decisivo: Progresión a taxano y trastuzumab en Tier 3; lapatinib + capecitabina rinde TTP de 8.4 meses frente a 4.4 meses según ensayo de Geyer 2006.",
    "molecular_subtypes": [
      "her2_enriquecido"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "HER2+ metastásico con metástasis cerebrales asintomáticas: actividad intracraneal de T-DXd (DESTINY-Breast12)",
    "vignette": "Mujer de 49 años tratada en primera línea con docetaxel, trastuzumab y pertuzumab por cáncer de mama HER2+ metastásico presenta progresión hepática. La resonancia magnética cerebral de reestadificación revela tres lesiones metastásicas cerebrales asintomáticas milimétricas (la mayor de 8 mm) en lóbulo frontal derecho y cerebelo, sin edema perilesional ni déficit neurológico. La paciente no ha recibido radioterapia cerebral previa. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Metástasis cerebrales",
        "value": "3 lesiones milimétricas (≤8 mm), asintomáticas"
      },
      {
        "label": "Progresión sistémica",
        "value": "Hepática tras primera línea THP"
      },
      {
        "label": "Estado neurológico",
        "value": "Normal (sin edema ni focalidad)"
      }
    ],
    "stem": "¿Cuál es la terapia sistémica preferida con alta eficacia intracraneal y extracraneal según el ensayo fase 3b/4 DESTINY-Breast12?",
    "options": [
      {
        "letter": "A",
        "body": "Trastuzumab deruxtecan (T-DXd) intravenoso en monoterapia; o triplete con tucatinib, trastuzumab y capecitabina.",
        "hint": "Evidencia de actividad intracraneal en DESTINY-Breast12 y HER2CLIMB",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo fase 3b/4 DESTINY-Breast12 (Nature Medicine 2024), T-DXd demostró una excelente eficacia intracraneal y extracraneal en pacientes con cáncer de mama HER2+ y metástasis cerebrales (supervivencia libre de progresión a 12 meses del 61.6 % en la cohorte con metástasis cerebrales). Las guías ESMO 2026 recomiendan T-DXd como opción preferida de segunda línea tanto en presencia como en ausencia de metástasis cerebrales, siendo el triplete de tucatinib una excelente alternativa.",
        "drugs_used": [
          "Trastuzumab deruxtecan"
        ]
      },
      {
        "letter": "B",
        "body": "Radioterapia holocraneal inmediata de todo el encéfalo difiriendo el tratamiento sistémico por 8 semanas.",
        "hint": "Neurotoxicidad cognitiva de la radioterapia holocraneal",
        "is_correct": false,
        "explanation": "Incorrecta. La radioterapia holocraneal provoca deterioro neurocognitivo significativo y se evita en metástasis oligo/asintomáticas cuando existen fármacos sistémicos con penetración en SNC.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Trastuzumab emtansina (T-DM1) en monoterapia.",
        "hint": "Fármaco con penetración y eficacia intracraneal inferior",
        "is_correct": false,
        "explanation": "Incorrecta. T-DXd demostró superioridad frente a T-DM1 en todos los subgrupos incluyendo metástasis cerebrales estables en DESTINY-Breast03.",
        "drugs_used": [
          "Trastuzumab emtansina"
        ]
      },
      {
        "letter": "D",
        "body": "Tamoxifeno oral en monoterapia.",
        "hint": "Ineficacia biológica en tumor RE negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es RE 0 % y el tamoxifeno no tiene actividad.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "E",
        "body": "Derivar exclusivamente a cuidados paliativos terminales.",
        "hint": "Desestimación injustificada ante metástasis asintomáticas",
        "is_correct": false,
        "explanation": "Incorrecta. Las pacientes con metástasis cerebrales HER2+ tratadas con T-DXd o tucatinib alcanzan medianas prolongadas de supervivencia libre de progresión y global.",
        "drugs_used": []
      }
    ],
    "rationale": "En el ensayo clínico multicéntrico fase 3b/4 DESTINY-Breast12, el tratamiento con trastuzumab deruxtecan en pacientes con cáncer de mama metastásico HER2 positivo y metástasis cerebrales demostró una tasa de supervivencia libre de progresión a 12 meses del 61.6 % (IC 95 % 54.9 a 67.6) en la cohorte con afectación del SNC, confirmando una sustancial actividad antitumoral intracraneal que respalda su posición como terapia de elección en segunda línea.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 4.1; NCCN Breast Cancer Guidelines v4.2026: BINV-16",
    "trial_dois": [
      "10.1038/s41591-024-03261-7"
    ],
    "drug_names": [
      "Trastuzumab deruxtecan"
    ],
    "notes_for_reviewer": "Dato decisivo: HER2+ con metástasis cerebrales asintomáticas en Tier 1; T-DXd preferido con tasa de PFS a 12 meses del 61.6 % en SNC según DESTINY-Breast12.",
    "molecular_subtypes": [
      "her2_enriquecido"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Metástasis cerebrales activas por cáncer HER2+: beneficio del triplete con tucatinib (HER2CLIMB)",
    "vignette": "Mujer de 46 años con cáncer de mama HER2 positivo metastásico tratada previamente con docetaxel, trastuzumab y pertuzumab consulta por cefalea matutina progresiva. La resonancia magnética de encéfalo demuestra cuatro lesiones metastásicas cerebrales activas con edema vasogénico leve y progresión simultánea de nódulos pulmonares. Se inicia dexametasona a dosis bajas con control sintomático completo. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Metástasis cerebrales",
        "value": "4 lesiones activas con edema vasogénico leve"
      },
      {
        "label": "Síntomas",
        "value": "Cefalea controlada con dexametasona"
      },
      {
        "label": "Línea previa",
        "value": "Progresión a régimen de CLEOPATRA"
      }
    ],
    "stem": "¿Cuál es el régimen sistémico con evidencia pivotal de reducción de muerte y progresión en metástasis cerebrales activas según HER2CLIMB?",
    "options": [
      {
        "letter": "A",
        "body": "Triplete con tucatinib, trastuzumab y capecitabina.",
        "hint": "Único régimen con ensayo fase III aleatorizado diseñado con cohorte de metástasis cerebrales activas",
        "is_correct": true,
        "explanation": "Correcta. El ensayo pivotal fase III HER2CLIMB fue pionero en incluir una cohorte preespecificada de pacientes con metástasis cerebrales activas no tratadas o en progresión. En este subgrupo con afectación del SNC, la adición de tucatinib redujo el riesgo de progresión en SNC o muerte en un 68 % y redujo el riesgo de muerte global en un 42 %, siendo una opción de referencia indiscutible.",
        "drugs_used": [
          "Tucatinib",
          "Trastuzumab",
          "Capecitabina"
        ]
      },
      {
        "letter": "B",
        "body": "Radioterapia holocraneal en dosis de 30 Gy en 10 fracciones como única medida sin reiniciar terapia anti-HER2.",
        "hint": "Omisión del tratamiento sistémico dirigido",
        "is_correct": false,
        "explanation": "Incorrecta. La radioterapia holocraneal sin terapia sistémica anti-HER2 asocia rápido deterioro extracraneal y marcado declive neurocognitivo.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Reintroducir paclitaxel en monoterapia semanal.",
        "hint": "Pobre penetración en barrera hematoencefálica",
        "is_correct": false,
        "explanation": "Incorrecta. Los taxanos no cruzan eficazmente la barrera hematoencefálica y carecen de actividad relevante en metástasis cerebrales activas.",
        "drugs_used": [
          "Paclitaxel"
        ]
      },
      {
        "letter": "D",
        "body": "Anastrozol combinado con fulvestrant.",
        "hint": "Hormonoterapia en tumor RE negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es RE 0 % y la hormonoterapia no tiene diana.",
        "drugs_used": [
          "Anastrozol",
          "Fulvestrant"
        ]
      },
      {
        "letter": "E",
        "body": "Suspensión del tratamiento antitumoral activo.",
        "hint": "Nihilismo en metástasis cerebrales tratables",
        "is_correct": false,
        "explanation": "Incorrecta. El triplete con tucatinib ofrece una supervivencia prolongada y preservación funcional.",
        "drugs_used": []
      }
    ],
    "rationale": "En el ensayo clínico de fase III HER2CLIMB, entre las pacientes con metástasis cerebrales (incluyendo lesiones activas y no tratadas), la adición de tucatinib a trastuzumab y capecitabina redujo el riesgo de progresión o muerte en un 52 % (hazard ratio 0.48; IC 95 % 0.34 a 0.69; p < 0.001) y mejoró significativamente la supervivencia global mediana.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 4.1; NCCN Breast Cancer Guidelines v4.2026: BINV-16",
    "trial_dois": [
      "10.1056/NEJMoa1914609"
    ],
    "drug_names": [
      "Tucatinib",
      "Trastuzumab",
      "Capecitabina"
    ],
    "notes_for_reviewer": "Dato decisivo: HER2+ con metástasis cerebrales activas en Tier 1; triplete tucatinib + trastuzumab + capecitabina con reducción de muerte del 42 % en SNC según HER2CLIMB.",
    "molecular_subtypes": [
      "her2_enriquecido"
    ]
  },
  {
    "tier": 2,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Oligometástasis cerebral solitaria en cáncer HER2+: indicación de radiocirugía estereotáctica (SRS) para preservar función cognitiva",
    "vignette": "Mujer de 53 años con cáncer de mama HER2 positivo metastásico bien controlado sistémicamente con paclitaxel y trastuzumab presenta una crisis comicial aislada. La resonancia magnética cerebral con contraste evidencia una lesión metastásica única de 2.1 cm en corteza parietal derecha con edema circundante moderado, sin otras lesiones encefálicas. La tomografía toracoabdominal confirma respuesta completa extracraneal. Se dispone de radiocirugía estereotáctica (SRS) y de radioterapia holocraneal. Contexto: recursos intermedios [Tier 2].",
    "vignette_data": [
      {
        "label": "Metástasis cerebral",
        "value": "Lesión única de 2.1 cm parietal"
      },
      {
        "label": "Control sistémico",
        "value": "Respuesta completa extracraneal"
      },
      {
        "label": "Técnicas disponibles",
        "value": "SRS y Holocraneal (WBRT) disponibles"
      }
    ],
    "stem": "¿Cuál es la modalidad de radioterapia local preferida según las guías ESMO y NCCN para preservar la memoria y la función cognitiva?",
    "options": [
      {
        "letter": "A",
        "body": "Radiocirugía estereotáctica (SRS) focal sobre la lesión parietal única, evitando la radioterapia holocraneal para prevenir el deterioro neurocognitivo y la pérdida de memoria.",
        "hint": "Preferencia de SRS sobre radioterapia holocraneal en oligometástasis",
        "is_correct": true,
        "explanation": "Correcta. En pacientes con oligometástasis cerebrales (1 a 4 lesiones) de cáncer de mama, la radiocirugía estereotáctica (SRS) es el tratamiento ablativo local de elección sobre la radioterapia holocraneal (WBRT). La SRS logra un control local equivalente (>85-90 %) con un perfil de toxicidad marcadamente superior, preservando la función neurocognitiva, la memoria y la calidad de vida.",
        "drugs_used": []
      },
      {
        "letter": "B",
        "body": "Radioterapia holocraneal de todo el encéfalo (WBRT) obligada para prevenir micrometástasis microscópicas.",
        "hint": "Deterioro neurocognitivo demostrado de WBRT",
        "is_correct": false,
        "explanation": "Incorrecta. Los ensayos clínicos aleatorizados demostraron que la adición de WBRT a la SRS no mejora la supervivencia global y causa un deterioro acelerado de la memoria y la calidad de vida.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Omitir cualquier tratamiento de radioterapia y duplicar la dosis de trastuzumab.",
        "hint": "Ineficacia de doblar dosis de anticuerpo para masa de 2 cm",
        "is_correct": false,
        "explanation": "Incorrecta. Una lesión sintomática de 2.1 cm requiere tratamiento local inmediato ablativo.",
        "drugs_used": [
          "Trastuzumab"
        ]
      },
      {
        "letter": "D",
        "body": "Suspender todo tratamiento y derivar a cuidados paliativos terminales.",
        "hint": "Abandono inapropiado ante oligometástasis curable localmente",
        "is_correct": false,
        "explanation": "Incorrecta. La oligometástasis solitaria con enfermedad extracraneal controlada tiene un pronóstico muy favorable tras SRS.",
        "drugs_used": []
      },
      {
        "letter": "E",
        "body": "Tratar exclusivamente con metformina oral.",
        "hint": "Medida sin fundamento antitumoral",
        "is_correct": false,
        "explanation": "Incorrecta. La metformina no trata metástasis cerebrales.",
        "drugs_used": [
          "Metformina"
        ]
      }
    ],
    "rationale": "Las guías de práctica clínica de ESMO (2026), ASTRO y NCCN recomiendan categóricamente la radiocirugía estereotáctica (SRS) como la modalidad local de elección para pacientes con metástasis cerebrales limitadas (1 a 4 lesiones) con el fin de maximizar el control local y evitar el declive cognitivo irreversible inducido por la radiación de encéfalo total.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 4.3; NCCN Guidelines for Central Nervous System Cancers v1.2026",
    "trial_dois": [
      "10.1056/NEJMoa1914609"
    ],
    "drug_names": [],
    "notes_for_reviewer": "Dato decisivo: Oligometástasis cerebral solitaria (2.1 cm) en Tier 2; SRS focal preferida sobre holocraneal para preservar función cognitiva.",
    "molecular_subtypes": [
      "luminal_b_her2pos",
      "her2_enriquecido"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Progresión intracraneal aislada con enfermedad sistémica controlada: tratamiento local y continuación del mismo anti-HER2",
    "vignette": "Mujer de 57 años con cáncer de mama HER2 positivo metastásico tratada en Tier 3 con paclitaxel y trastuzumab intravenoso de primera línea. Tras 18 meses de tratamiento, la tomografía toracoabdominal confirma persistencia de respuesta completa en hígado y pulmón. Sin embargo, por cefalea se realiza resonancia cerebral que detecta una metástasis solitaria de 1.5 cm en hemisferio cerebeloso izquierdo. Se realiza radiocirugía estereotáctica (SRS) sobre la lesión con éxito. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Control extracraneal",
        "value": "Respuesta completa persistente"
      },
      {
        "label": "Progresión en SNC",
        "value": "Metástasis única tratada con SRS"
      },
      {
        "label": "Régimen sistémico previo",
        "value": "Paclitaxel + Trastuzumab IV"
      }
    ],
    "stem": "¿Cuál es la conducta sistémica recomendada tras el tratamiento local de una progresión aislada en el sistema nervioso central?",
    "options": [
      {
        "letter": "A",
        "body": "Continuar con el mismo régimen sistémico anti-HER2 (trastuzumab intravenoso con o sin el taxano) sin cambiar de línea, dado que el control extracraneal es óptimo y la progresión en SNC refleja un santuario farmacológico tratado localmente.",
        "hint": "Principio de no cambiar la terapia sistémica ante progresión aislada en SNC resecada/irradiada",
        "is_correct": true,
        "explanation": "Correcta. De acuerdo con las guías de ESMO y NCCN, cuando una paciente presenta progresión aislada en el sistema nervioso central con enfermedad extracraneal perfectamente controlada y la lesión cerebral es tratada con intención ablativa local (SRS o cirugía), no se debe cambiar la línea de tratamiento sistémico; se debe continuar con el mismo régimen anti-HER2 que ha demostrado mantener a raya la enfermedad sistémica.",
        "drugs_used": [
          "Trastuzumab"
        ]
      },
      {
        "letter": "B",
        "body": "Cambiar de inmediato a quimioterapia con doxorrubicina en dosis altas por considerarse fracaso sistémico.",
        "hint": "Cambio erróneo de línea sistémica que estaba funcionando",
        "is_correct": false,
        "explanation": "Incorrecta. Cambiar la línea sistémica cuando la enfermedad extracraneal está en respuesta completa priva a la paciente del beneficio del tratamiento que la controla y gasta prematuramente líneas terapéuticas.",
        "drugs_used": [
          "Doxorrubicina"
        ]
      },
      {
        "letter": "C",
        "body": "Suspender permanentemente el trastuzumab por considerarlo ineficaz.",
        "hint": "Retiro del agente que mantiene la respuesta extracraneal",
        "is_correct": false,
        "explanation": "Incorrecta. La recaída cerebral aislada se debe a la barrera hematoencefálica, no a resistencia sistémica de las células tumorales extracraneales.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Iniciar hormonoterapia con tamoxifeno en monoterapia.",
        "hint": "Tratamiento ineficaz en RE negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es RE negativo y la hormonoterapia no tiene papel.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "E",
        "body": "Suspender todo tratamiento y diferir controles a un año.",
        "hint": "Abandono del seguimiento oncológico",
        "is_correct": false,
        "explanation": "Incorrecta. La paciente requiere continuar su terapia de mantenimiento anti-HER2 y monitorización estrecha de SNC.",
        "drugs_used": []
      }
    ],
    "rationale": "Las recomendaciones de consenso de ESMO y NCCN para metástasis cerebrales en cáncer de mama establecen que, ante una progresión confinada exclusivamente al SNC en presencia de enfermedad sistémica extracraneal estable o en respuesta, tras el tratamiento local ablativo (cirugía o radiocirugía), se debe mantener el mismo tratamiento sistémico anti-HER2, ya que la barrera hematoencefálica explica el escape local sin implicar resistencia biológica sistémica.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 4.3; NCCN Breast Cancer Guidelines v4.2026: BINV-16",
    "trial_dois": [
      "10.1056/NEJMoa1914609"
    ],
    "drug_names": [
      "Trastuzumab"
    ],
    "notes_for_reviewer": "Dato decisivo: Progresión en SNC aislada tratada con SRS con respuesta extracraneal completa en Tier 3; continuar el mismo régimen anti-HER2 sin cambiar de línea.",
    "molecular_subtypes": [
      "luminal_b_her2pos",
      "her2_enriquecido"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Tercera línea metastásica tras progresión a T-DXd: triplete con tucatinib, trastuzumab y capecitabina",
    "vignette": "Mujer de 52 años con cáncer de mama HER2 positivo metastásico tratada sucesivamente con docetaxel + trastuzumab + pertuzumab en primera línea (PFS 16 meses) y trastuzumab deruxtecan (T-DXd) en segunda línea (PFS 14 meses). Presenta progresión radiológica hepática y ósea sin metástasis en SNC. Mantiene buen estado funcional (ECOG 1) y función hematológica y renal normales. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Líneas previas",
        "value": "1L THP -> 2L T-DXd (ambas agotadas)"
      },
      {
        "label": "Situación actual",
        "value": "Progresión a T-DXd"
      },
      {
        "label": "Estado funcional",
        "value": "ECOG 1"
      }
    ],
    "stem": "¿Cuál es la terapia de tercera línea preferida según las guías ESMO 2026?",
    "options": [
      {
        "letter": "A",
        "body": "Triplete consistente en tucatinib oral combinado con trastuzumab intravenoso/subcutáneo y capecitabina oral.",
        "hint": "Esquema validado en tercera línea con beneficio en supervivencia global en HER2CLIMB",
        "is_correct": true,
        "explanation": "Correcta. De acuerdo con las guías ESMO 2026 y NCCN, en pacientes con cáncer de mama HER2+ avanzado que han progresado a docetaxel/trastuzumab/pertuzumab y a trastuzumab deruxtecan, el triplete de tucatinib + trastuzumab + capecitabina es el tratamiento preferido de tercera línea, respaldado por el ensayo fase III HER2CLIMB donde demostró ganancia significativa en supervivencia global.",
        "drugs_used": [
          "Tucatinib",
          "Trastuzumab",
          "Capecitabina"
        ]
      },
      {
        "letter": "B",
        "body": "Reintroducir docetaxel y pertuzumab a dosis plenas.",
        "hint": "Reexposición a primera línea previamente agotada",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor ya progresó tras régimen de CLEOPATRA; repetir los mismos fármacos carece de respaldo.",
        "drugs_used": [
          "Docetaxel",
          "Pertuzumab"
        ]
      },
      {
        "letter": "C",
        "body": "Monoterapia con anastrozol oral.",
        "hint": "Tumor sin receptores de estrógeno",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es RE 0 % y la hormonoterapia carece de diana terapéutica.",
        "drugs_used": [
          "Anastrozol"
        ]
      },
      {
        "letter": "D",
        "body": "Omitir la terapia anti-HER2 y administrar quimioterapia paliativa con ciclofosfamida oral.",
        "hint": "Abandono innecesario del bloqueo anti-HER2 en ECOG 1",
        "is_correct": false,
        "explanation": "Incorrecta. El bloqueo continuo de HER2 es mandatorio mientras existan opciones dirigidas eficaces.",
        "drugs_used": [
          "Ciclofosfamida"
        ]
      },
      {
        "letter": "E",
        "body": "Suspender todo tratamiento antineoplásico.",
        "hint": "Nihilismo terapéutico prematuro",
        "is_correct": false,
        "explanation": "Incorrecta. La paciente mantiene un buen estado general y dispone de opciones de tercera línea de alta eficacia.",
        "drugs_used": []
      }
    ],
    "rationale": "Las guías de práctica clínica de ESMO (2026) y NCCN establecen una clara secuencia terapéutica para el cáncer de mama metastásico HER2+: primera línea con taxano + trastuzumab + pertuzumab; segunda línea con trastuzumab deruxtecan (T-DXd); y tercera línea preferida con el triplete tucatinib + trastuzumab + capecitabina (o T-DM1 si no se ha utilizado previamente).",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 4.1; NCCN Breast Cancer Guidelines v4.2026: BINV-16",
    "trial_dois": [
      "10.1056/NEJMoa1914609"
    ],
    "drug_names": [
      "Tucatinib",
      "Trastuzumab",
      "Capecitabina"
    ],
    "notes_for_reviewer": "Dato decisivo: Progresión sucesiva a THP y T-DXd en Tier 1; tucatinib + trastuzumab + capecitabina es el régimen de tercera línea preferido según guías.",
    "molecular_subtypes": [
      "her2_enriquecido"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 3,
    "title": "Cuarta línea HER2+ metastásica politratada: neratinib más capecitabina (NALA)",
    "vignette": "Paciente de 55 años con cáncer de mama metastásico HER2 positivo que ha recibido secuencialmente primera línea con docetaxel/trastuzumab/pertuzumab, segunda línea con trastuzumab deruxtecan y tercera línea con trastuzumab emtansina (T-DM1). Presenta nueva progresión hepática y ósea. Conserva ECOG 1 y desea recibir una opción activa. En el centro se cuenta con neratinib oral y capecitabina. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Líneas previas",
        "value": "≥3 líneas dirigidas anti-HER2 previas"
      },
      {
        "label": "Estado funcional",
        "value": "ECOG 1"
      },
      {
        "label": "Opciones en discusión",
        "value": "Neratinib + Capecitabina vs Lapatinib + Capecitabina"
      }
    ],
    "stem": "¿Cuál es la terapia oral combinada respaldada por el ensayo fase III NALA?",
    "options": [
      {
        "letter": "A",
        "body": "Neratinib oral (240 mg una vez al día con profilaxis mandatoria con loperamida) combinado con capecitabina oral (750 mg/m2 dos veces al día, días 1-14 cada 21 días).",
        "hint": "Inhibidor pan-HER irreversible evaluado en el ensayo NALA frente a lapatinib",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo clínico aleatorizado de fase III NALA, en pacientes con cáncer de mama HER2+ avanzado previamente tratadas con ≥2 líneas anti-HER2, neratinib más capecitabina demostró una mejoría estadísticamente significativa en la supervivencia libre de progresión (HR 0.76; p = 0.0059) y retrasó el tiempo hasta la intervención por metástasis en SNC frente a lapatinib más capecitabina.",
        "drugs_used": [
          "Neratinib",
          "Capecitabina",
          "Loperamida"
        ]
      },
      {
        "letter": "B",
        "body": "Neratinib en monoterapia sin profilaxis antidiarreica.",
        "hint": "Toxicidad gastrointestinal severa sin profilaxis",
        "is_correct": false,
        "explanation": "Incorrecta. Neratinib induce diarrea de grado 3 en más del 30-40 % sin profilaxis; requiere asociarse a capecitabina y profilaxis obligada con loperamida desde el día 1.",
        "drugs_used": [
          "Neratinib"
        ]
      },
      {
        "letter": "C",
        "body": "Monoterapia con paclitaxel a dosis altas.",
        "hint": "Omisión del bloqueo anti-HER2",
        "is_correct": false,
        "explanation": "Incorrecta. En pacientes que toleran tratamientos dirigidos, las combinaciones anti-HER2 con TKI son preferidas sobre quimioterapia en monoterapia.",
        "drugs_used": [
          "Paclitaxel"
        ]
      },
      {
        "letter": "D",
        "body": "Letrozol en monoterapia oral.",
        "hint": "Tumor sin receptores de estrógeno",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es RE 0 % y carece de sensibilidad endocrina.",
        "drugs_used": [
          "Letrozol"
        ]
      },
      {
        "letter": "E",
        "body": "Suspender todo tratamiento activo y remitir a sedación paliativa.",
        "hint": "Nihilismo terapéutico en paciente ECOG 1",
        "is_correct": false,
        "explanation": "Incorrecta. La paciente mantiene un buen estado general y el régimen de NALA ofrece control clínico activo.",
        "drugs_used": []
      }
    ],
    "rationale": "En el ensayo clínico de fase III NALA, en pacientes con cáncer de mama metastásico HER2 positivo que habían recibido ≥2 líneas anti-HER2 previas, neratinib más capecitabina mejoró significativamente la supervivencia libre de progresión en comparación con lapatinib más capecitabina (hazard ratio 0.76; IC 95 % 0.63 a 0.93) y redujo la necesidad de intervenciones en SNC (incidencia acumulada del 22.8 % vs 29.2 %).",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 4.1; NCCN Breast Cancer Guidelines v4.2026: BINV-16",
    "trial_dois": [
      "10.1200/JCO.20.00147"
    ],
    "drug_names": [
      "Neratinib",
      "Capecitabina",
      "Loperamida"
    ],
    "notes_for_reviewer": "Dato decisivo: HER2+ politratado tras ≥3 líneas en Tier 1; neratinib + capecitabina con profilaxis de loperamida según ensayo NALA.",
    "molecular_subtypes": [
      "her2_enriquecido"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Tercera línea en Tier 3 tras lapatinib: trastuzumab más allá de la progresión con cambio de quimioterapia (GBG 26)",
    "vignette": "Mujer de 60 años con cáncer de mama metastásico HER2 positivo en progresión tumoral tras haber recibido docetaxel + trastuzumab IV en primera línea y lapatinib + capecitabina en segunda línea. En el hospital comarcal de Tier 3 no se dispone de tucatinib, T-DXd ni neratinib, pero se cuenta con trastuzumab IV, vinorelbina y gemcitabina. La paciente conserva un ECOG 1. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Líneas previas",
        "value": "Docetaxel+Trastuzumab -> Lapatinib+Capecitabina"
      },
      {
        "label": "Disponibilidad Tier 3",
        "value": "Trastuzumab IV, vinorelbina y gemcitabina"
      },
      {
        "label": "Estado funcional",
        "value": "ECOG 1"
      }
    ],
    "stem": "¿Cuál es el principio terapéutico respaldado por el ensayo fase III GBG 26?",
    "options": [
      {
        "letter": "A",
        "body": "Continuar trastuzumab intravenoso más allá de la progresión combinándolo con un nuevo agente citotóxico no utilizado previamente (como vinorelbina).",
        "hint": "Estrategia de continuar trastuzumab más allá de la progresión demostrada en GBG 26",
        "is_correct": true,
        "explanation": "Correcta. El ensayo aleatorizado fase III GBG 26 / BIG 03-05 demostró que en pacientes con cáncer de mama HER2+ avanzado que progresaron durante el tratamiento con trastuzumab, mantener el bloqueo con trastuzumab y cambiar únicamente el compañero de quimioterapia (p. ej. a vinorelbina o capecitabina) prolonga significativamente el tiempo hasta la progresión (8.2 meses vs 5.6 meses; HR 0.69; p = 0.0001) y la tasa de respuesta global frente a la quimioterapia sola.",
        "drugs_used": [
          "Trastuzumab",
          "Vinorelbina"
        ]
      },
      {
        "letter": "B",
        "body": "Omitir definitivamente el trastuzumab y administrar vinorelbina en monoterapia.",
        "hint": "Eficacia inferior demostrada en GBG 26",
        "is_correct": false,
        "explanation": "Incorrecta. El ensayo GBG 26 demostró que la quimioterapia sola sin trastuzumab rinde una supervivencia libre de progresión significativamente menor (5.6 meses vs 8.2 meses).",
        "drugs_used": [
          "Vinorelbina"
        ]
      },
      {
        "letter": "C",
        "body": "Reintroducir docetaxel y capecitabina simultáneamente.",
        "hint": "Reexposición a dos fármacos ya fracasados",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor ya progresó bajo docetaxel y bajo capecitabina; combinarlos añade toxicidad sin eficacia.",
        "drugs_used": [
          "Docetaxel",
          "Capecitabina"
        ]
      },
      {
        "letter": "D",
        "body": "Iniciar tamoxifeno a dosis altas.",
        "hint": "Fármaco hormonal sin diana en tumor RE 0%",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es RE 0 % y el tamoxifeno carece de actividad biológica.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "E",
        "body": "Suspender todo tratamiento y derivar a cuidados terminales.",
        "hint": "Nihilismo terapéutico inapropiado",
        "is_correct": false,
        "explanation": "Incorrecta. La paciente mantiene un buen estado general y dispone de opciones activas con beneficio clínico.",
        "drugs_used": []
      }
    ],
    "rationale": "En el ensayo clínico de fase III GBG 26/BIG 03-05, continuar trastuzumab más allá de la progresión en combinación con una nueva quimioterapia (capecitabina) en mujeres con cáncer de mama HER2 positivo avanzado prolongó significativamente el tiempo hasta la progresión frente a la quimioterapia sola (mediana de 8.2 meses vs 5.6 meses; hazard ratio 0.69) y aumentó la tasa de respuesta objetiva (48.1 % vs 27.0 %).",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 4.1; NCCN Breast Cancer Guidelines v4.2026: BINV-16",
    "trial_dois": [
      "10.1200/JCO.2008.19.6618"
    ],
    "drug_names": [
      "Trastuzumab",
      "Vinorelbina"
    ],
    "notes_for_reviewer": "Dato decisivo: Progresión a 2L en Tier 3; continuar trastuzumab IV más allá de la progresión cambiando a vinorelbina según ensayo GBG 26.",
    "molecular_subtypes": [
      "her2_enriquecido"
    ]
  },
  {
    "tier": 1,
    "competency": "biomarker_interpretation",
    "difficulty": 2,
    "title": "Recaída metastásica tardía: conversión de HER2 negativo a HER2 positivo en la re-biopsia tisular",
    "vignette": "Mujer de 64 años intervenida hace 6 años por adenocarcinoma mamario clasificado entonces como luminal A (RE 90 %, RP 75 %, HER2 negativo con IHC 1+, Ki-67 10 %). Completó 5 años de anastrozol adyuvante. Acude ahora por astenia y dolor costal. La tomografía computarizada revela múltiples lesiones hepáticas y nódulos pulmonares. Se realiza biopsia con aguja gruesa guiada por ecografía de una lesión hepática. El nuevo informe anatomopatológico confirma adenocarcinoma metastásico con RE 10 %, RP 0 % y sobreexpresión de HER2 con IHC 3+ (confirmado por FISH amplificado con ratio HER2/CEP17 de 4.2). Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Primario previo (hace 6 años)",
        "value": "RE 90%, RP 75%, HER2 1+ (Luminal A)"
      },
      {
        "label": "Biopsia hepática actual",
        "value": "RE 10%, RP 0%, HER2 3+ (FISH amplificado 4.2)"
      },
      {
        "label": "Fenómeno",
        "value": "Conversión biológica de HER2 negativo a HER2 positivo"
      }
    ],
    "stem": "¿Cuál es la conducta terapéutica sistémica de primera línea recomendada?",
    "options": [
      {
        "letter": "A",
        "body": "Tratar según la biología tumoral de la lesión metastásica reciente: iniciar primera línea anti-HER2 con docetaxel, trastuzumab y pertuzumab según el ensayo CLEOPATRA.",
        "hint": "Regla de oro: guiar el tratamiento por los biomarcadores de la metástasis biopsiada",
        "is_correct": true,
        "explanation": "Correcta. Existe discordancia en la expresión de receptores hormonales y HER2 entre el tumor primario y las lesiones metastásicas en hasta un 15-20 % de los casos. Las guías internacionales (ESMO 2026 y NCCN) establecen categóricamente que ante una discordancia confirmada por biopsia de la metástasis, la selección del tratamiento sistémico debe guiarse por la biología del tejido metastásico más reciente, indicando en este caso el estándar anti-HER2 con THP.",
        "drugs_used": [
          "Docetaxel",
          "Trastuzumab",
          "Pertuzumab"
        ]
      },
      {
        "letter": "B",
        "body": "Tratar exclusivamente según el primario previo de hace 6 años con letrozol y palbociclib sin terapia anti-HER2.",
        "hint": "Ignorar la diana molecular actual confirmada",
        "is_correct": false,
        "explanation": "Incorrecta. Desestimar la amplificación de HER2 en la metástasis priva a la paciente del tratamiento biológico que determina su pronóstico y supervivencia.",
        "drugs_used": [
          "Letrozol",
          "Palbociclib"
        ]
      },
      {
        "letter": "C",
        "body": "Asumir que el resultado de patología hepática es un falso positivo y repetir biopsias hasta que sea HER2 negativo.",
        "hint": "Rechazo injustificado de confirmación por IHC 3+ y FISH",
        "is_correct": false,
        "explanation": "Incorrecta. El informe cuenta con confirmación dual por IHC 3+ y FISH amplificado (ratio 4.2), siendo incontrovertible.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Iniciar quimioterapia con capecitabina en monoterapia sin agentes biológicos.",
        "hint": "Omisión del estándar de primera línea",
        "is_correct": false,
        "explanation": "Incorrecta. Omitir el doble bloqueo anti-HER2 compromete la supervivencia global.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "E",
        "body": "Observación clínica sin tratamiento sistémico.",
        "hint": "Omisión terapéutica en metástasis hepática activa",
        "is_correct": false,
        "explanation": "Incorrecta. La paciente requiere tratamiento activo de primera línea.",
        "drugs_used": []
      }
    ],
    "rationale": "Las guías clínicas internacionales de la ESMO (2026) y la NCCN recomiendan la realización de biopsia de una lesión metastásica al primer diagnóstico de recurrencia para reevaluar RE, RP y HER2. Ante una discordancia demostrada (conversión a HER2 positivo), el tratamiento debe dirigirse a la nueva diana molecular sobreexpresada en la metástasis mediante el estándar de primera línea con docetaxel, trastuzumab y pertuzumab.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 2.1 / Sec 4.1; NCCN Breast Cancer Guidelines v4.2026: BINV-16",
    "trial_dois": [
      "10.1056/NEJMoa1413513"
    ],
    "drug_names": [
      "Docetaxel",
      "Trastuzumab",
      "Pertuzumab"
    ],
    "notes_for_reviewer": "Dato decisivo: Conversión de HER2 negativo a HER2 positivo (IHC 3+/FISH+) en biopsia metastásica en Tier 1; guiar tratamiento por la metástasis e iniciar THP según CLEOPATRA.",
    "molecular_subtypes": [
      "luminal_b_her2pos"
    ]
  },
  {
    "tier": 1,
    "competency": "adverse_event_management",
    "difficulty": 2,
    "title": "Manejo de toxicidad por trastuzumab deruxtecan: enfermedad pulmonar intersticial sintomática grado 2",
    "vignette": "Mujer de 53 años en su 4.º ciclo de trastuzumab deruxtecan (5.4 mg/kg) por cáncer de mama HER2+ metastásico acude a consulta urgente por tos seca persistente de 2 semanas de evolución y disnea de esfuerzo moderado al subir escaleras (grado 2 según CTCAE). La saturación de oxígeno en reposo es de 94 % en aire ambiente. La tomografía torácica de alta resolución muestra nuevas opacidades alveolo-intersticiales en vidrio deslustrado y engrosamiento septal bilateral. Se descarta infección respiratoria viral y bacteriana. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Tratamiento",
        "value": "Trastuzumab deruxtecan (ciclo 4)"
      },
      {
        "label": "Clínica",
        "value": "Tos seca, disnea de moderado esfuerzo (Grado 2 CTCAE)"
      },
      {
        "label": "TAC tórax",
        "value": "Opacidades en vidrio deslustrado bilaterales"
      }
    ],
    "stem": "¿Cuál es la conducta obligada con T-DXd y el tratamiento inmunosupresor requerido?",
    "options": [
      {
        "letter": "A",
        "body": "Discontinuar definitivamente y de forma permanente el tratamiento con trastuzumab deruxtecan (nunca reiniciar) e iniciar de inmediato corticosteroides sistémicos (prednisona o prednisolona oral a dosis de ≥1 mg/kg/día) con pauta descendente en al menos 4 semanas.",
        "hint": "Regla estricta: EPI sintomática (Grado ≥2) prohíbe permanentemente el retratamiento con T-DXd",
        "is_correct": true,
        "explanation": "Correcta. En las guías internacionales y en la ficha técnica de T-DXd, la aparición de cualquier grado de enfermedad pulmonar intersticial / neumonitis sintomática (grado ≥2) exige la discontinuación definitiva y permanente del fármaco (nunca reexponer) y el inicio inmediato de corticosteroides sistémicos (prednisona ≥1 mg/kg/día o equivalente) con reducción gradual prolongada para evitar recaídas y progresión fatal.",
        "drugs_used": [
          "Trastuzumab deruxtecan",
          "Prednisona"
        ]
      },
      {
        "letter": "B",
        "body": "Suspender temporalmente T-DXd y reanudar con una reducción de dosis en cuanto la disnea mejore.",
        "hint": "Peligro mortal de reactivación fulminante de la neumonitis",
        "is_correct": false,
        "explanation": "Incorrecta. La reexposición a T-DXd tras una neumonitis grado ≥2 está formalmente contraindicada por el alto riesgo de desenlace mortal.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Continuar T-DXd a la misma dosis prescribiendo broncodilatadores inhalados.",
        "hint": "Tratamiento ineficaz que expone a insuficiencia respiratoria fatal",
        "is_correct": false,
        "explanation": "Incorrecta. Continuar el conjugado durante una EPI sintomática activa conlleva una mortalidad crítica.",
        "drugs_used": [
          "Salbutamol"
        ]
      },
      {
        "letter": "D",
        "body": "Administrar antibióticos de amplio espectro por 10 días y mantener T-DXd.",
        "hint": "Manejo inadecuado de toxicidad no infecciosa",
        "is_correct": false,
        "explanation": "Incorrecta. La infección ha sido descartada; el cuadro es inflamatorio autoinmune por el fármaco.",
        "drugs_used": []
      },
      {
        "letter": "E",
        "body": "Iniciar quimioterapia citotóxica con docetaxel de inmediato.",
        "hint": "Agravamiento del daño parenquimatoso pulmonar",
        "is_correct": false,
        "explanation": "Incorrecta. La prioridad médica absoluta es tratar la neumonitis con glucocorticoides sistémicos.",
        "drugs_used": [
          "Docetaxel"
        ]
      }
    ],
    "rationale": "Las recomendaciones estrictas de seguridad de ESMO y la ficha técnica de FDA/EMA para trastuzumab deruxtecan establecen que ante cualquier episodio de enfermedad pulmonar intersticial o neumonitis de grado 2 o superior (sintomática), se debe suspender permanentemente T-DXd sin posibilidad de retratamiento, instaurando tratamiento con corticosteroides orales a dosis de al menos 1 mg/kg/día con pauta descendente lenta en un mínimo de un mes.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 4.1; Ficha técnica de Trastuzumab deruxtecan EMA/FDA",
    "trial_dois": [
      "10.1056/NEJMoa2115022"
    ],
    "drug_names": [
      "Trastuzumab deruxtecan",
      "Prednisona"
    ],
    "notes_for_reviewer": "Dato decisivo: Neumonitis sintomática grado 2 por T-DXd en Tier 1; suspensión permanente irreversible e inicio de prednisona >=1 mg/kg/día.",
    "molecular_subtypes": [
      "her2_enriquecido"
    ]
  },
  {
    "tier": 1,
    "competency": "adverse_event_management",
    "difficulty": 2,
    "title": "Manejo de cardiotoxicidad por trastuzumab: caída asintomática de la fracción de eyección ventricular",
    "vignette": "Mujer de 56 años con cáncer de mama HER2 positivo metastásico en tratamiento de mantenimiento con trastuzumab intravenoso (ciclo 8). Se realiza ecocardiograma transtorácico de control periódico según protocolo. La FEVI basal previa al inicio del tratamiento era del 62 %. El ecocardiograma actual informa una FEVI del 44 % (descenso de 18 puntos porcentuales respecto a la basal y valor absoluto <50 %). La paciente se encuentra totalmente asintomática desde el punto de vista cardiovascular (sin disnea, ortopnea, dolor precordial ni edemas en miembros inferiores). Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Tratamiento",
        "value": "Trastuzumab de mantenimiento"
      },
      {
        "label": "Ecocardiograma",
        "value": "FEVI 44% (basal 62%, caída absoluta de 18 puntos)"
      },
      {
        "label": "Clínica",
        "value": "Completamente asintomática"
      }
    ],
    "stem": "¿Cuál es la conducta recomendada respecto a la administración de trastuzumab y el seguimiento cardiológico?",
    "options": [
      {
        "letter": "A",
        "body": "Suspender temporalmente la infusión de trastuzumab durante al menos 4 semanas, iniciar tratamiento cardioprotector con IECA/ARA-II y betabloqueante en consulta con cardio-oncología, y repetir el ecocardiograma en 4 semanas para valorar recuperación de la FEVI.",
        "hint": "Regla de interrupción de trastuzumab ante caída de FEVI <50 % y >10 % de la basal",
        "is_correct": true,
        "explanation": "Correcta. De acuerdo con las guías de cardio-oncología de ESMO y la ficha técnica de trastuzumab, si la FEVI desciende por debajo del 50 % y experimenta una caída absoluta de ≥10 puntos porcentuales respecto a la basal (incluso en ausencia de síntomas), se debe suspender temporalmente trastuzumab por un mínimo de 4 semanas, iniciar tratamiento neurohormonal con IECA y betabloqueante y repetir la valoración ecocardiográfica; si la FEVI recupera valores ≥50 % (o regresa a menos de 10 puntos de la basal), puede reanudarse el fármaco con seguridad.",
        "drugs_used": [
          "Trastuzumab",
          "Enalapril",
          "Carvedilol"
        ]
      },
      {
        "letter": "B",
        "body": "Continuar la administración de trastuzumab a dosis plenas argumentando que la paciente no tiene insuficiencia cardíaca clínica.",
        "hint": "Riesgo de claudicación miocárdica congestiva clínica irreversible",
        "is_correct": false,
        "explanation": "Incorrecta. Ignorar una FEVI de 44 % y mantener el anticuerpo sin descanso puede desencadenar una miocardiopatía dilatada irreversible.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Suspender permanentemente y de por vida el trastuzumab y contraindicar cualquier terapia anti-HER2 futura.",
        "hint": "Suspensión definitiva desproporcionada",
        "is_correct": false,
        "explanation": "Incorrecta. La cardiotoxicidad por trastuzumab (tipo II) no asocia necrosis miocárdica acumulativa y es típicamente reversible tras la suspensión temporal y tratamiento médico.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Administrar doxorrubicina en sustitución de trastuzumab.",
        "hint": "Antraciclina cardiotóxica tipo I sobre corazón ya disfuncionante",
        "is_correct": false,
        "explanation": "Incorrecta. Administrar doxorrubicina ante una FEVI del 44 % está formalmente contraindicado por toxicidad letal.",
        "drugs_used": [
          "Doxorrubicina"
        ]
      },
      {
        "letter": "E",
        "body": "Indicar trasplante cardíaco de urgencia.",
        "hint": "Medida desproporcionada en disfunción asintomática reversible",
        "is_correct": false,
        "explanation": "Incorrecta. La paciente está asintomática y la disfunción se recupera en la gran mayoría de los casos con suspensión temporal del fármaco.",
        "drugs_used": []
      }
    ],
    "rationale": "Las directrices internacionales de cardio-oncología (ESMO/ESC 2022) y la ficha técnica de trastuzumab estipulan que ante una disminución asintomática de la FEVI a valores <50 % con un descenso absoluto ≥10 puntos desde la basal, se debe diferir la administración de trastuzumab durante al menos 4 semanas, instaurar soporte cardioprotector con IECA y betabloqueantes y repetir la prueba de imagen en 4 semanas; si la FEVI se normaliza a ≥50 %, el tratamiento con trastuzumab puede reanudarse.",
    "guideline_ref": "ESMO Consensus Guideline on Cardiotoxicity in Cancer Therapy 2022; Ficha técnica de Trastuzumab EMA/FDA",
    "trial_dois": [
      "10.1056/NEJM200103153441101"
    ],
    "drug_names": [
      "Trastuzumab",
      "Enalapril",
      "Carvedilol"
    ],
    "notes_for_reviewer": "Dato decisivo: FEVI 44 % con caída de 18 puntos por trastuzumab en Tier 1; suspender temporalmente por 4 semanas, iniciar IECA/betabloqueante y reevaluar ecocardiograma.",
    "molecular_subtypes": [
      "luminal_b_her2pos",
      "her2_enriquecido"
    ]
  },
  {
    "tier": 2,
    "competency": "adverse_event_management",
    "difficulty": 2,
    "title": "Manejo de toxicidad por tucatinib: elevación de transaminasas y diarrea grado 2",
    "vignette": "Mujer de 50 años en tratamiento con tucatinib (300 mg cada 12 horas), trastuzumab y capecitabina (ciclo 2, día 14) presenta diarrea con 5 deposiciones blandas al día (grado 2 CTCAE). En la analítica de control se aprecia: AST 145 UI/L (3.5x límite superior de la normalidad [LSN], grado 2) y ALT 160 UI/L (4x LSN, grado 2), con bilirrubina total 0.8 mg/dL y fosfatasa alcalina normal. No presenta fiebre, ictericia ni dolor abdominal. Contexto: recursos intermedios [Tier 2].",
    "vignette_data": [
      {
        "label": "Tratamiento",
        "value": "Tucatinib + Trastuzumab + Capecitabina"
      },
      {
        "label": "Analítica hepática",
        "value": "AST 3.5x LSN, ALT 4x LSN (Grado 2 CTCAE)"
      },
      {
        "label": "Síntomas",
        "value": "5 deposiciones/día (Grado 2 CTCAE)"
      }
    ],
    "stem": "¿Cuál es la conducta recomendada según la ficha técnica y el protocolo de HER2CLIMB?",
    "options": [
      {
        "letter": "A",
        "body": "Iniciar loperamida e hidratación oral para la diarrea; mantener la dosis de tucatinib monitorizando el perfil hepático semanalmente; si las transaminasas superan 5x LSN (grado 3), suspender temporalmente tucatinib hasta resolución a grado ≤1 y reiniciar con reducción de dosis.",
        "hint": "Manejo de toxicidad Grado 2 de tucatinib sin necesidad de interrupción inmediata obligada",
        "is_correct": true,
        "explanation": "Correcta. En la ficha técnica de tucatinib y en el ensayo HER2CLIMB, las elevaciones de transaminasas de grado 2 (AST/ALT >3x a 5x LSN) con bilirrubina normal no exigen la suspensión inmediata del fármaco, pero requieren estrecha monitorización analítica semanal; la interrupción temporal y reducción de dosis (de 300 mg a 250 mg cada 12 h) se activa si las transaminasas alcanzan grado 3 (>5x LSN) o si la bilirrubina se eleva a >2x LSN. La diarrea grado 2 se maneja activamente con loperamida.",
        "drugs_used": [
          "Tucatinib",
          "Loperamida"
        ]
      },
      {
        "letter": "B",
        "body": "Suspender permanentemente tucatinib y trastuzumab de por vida al primer episodio de transaminasas >3x LSN.",
        "hint": "Suspensión definitiva prematura",
        "is_correct": false,
        "explanation": "Incorrecta. Las alteraciones hepáticas por tucatinib son típicamente transitorias y reversibles con ajustes posológicos; la suspensión definitiva solo aplica a toxicidades grado 4 o recurrencia severa.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Duplicar la dosis de capecitabina para compensar la hepatotoxicidad.",
        "hint": "Conducta contraindicada",
        "is_correct": false,
        "explanation": "Incorrecta. Aumentar la capecitabina incrementaría la diarrea y el riesgo de insuficiencia hepática.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Iniciar terapia inmunosupresora con metilprednisolona en pulsos.",
        "hint": "Fármaco para toxicidad por checkpoint inhibitors, no para TKI",
        "is_correct": false,
        "explanation": "Incorrecta. El tucatinib es un inhibidor de tirosina quinasa, no una inmunoterapia; los corticoides no están indicados en elevaciones grado 2 de transaminasas por TKI.",
        "drugs_used": [
          "Metilprednisolona"
        ]
      },
      {
        "letter": "E",
        "body": "Indicar trasplante hepático urgente.",
        "hint": "Medida desproporcionada en alteración bioquímica asintomática",
        "is_correct": false,
        "explanation": "Incorrecta. La paciente tiene función hepática conservada (bilirrubina e INR normales).",
        "drugs_used": []
      }
    ],
    "rationale": "El protocolo del ensayo fase III HER2CLIMB y las guías de toxicidad de ESMO establecen que ante toxicidad hepática de grado 2 por tucatinib (AST/ALT entre 3 y 5 veces el límite superior de la normalidad) sin hiperbilirrubinemia, se puede continuar la dosis bajo monitorización semanal del hepatograma. Si la alteración progresa a grado 3 (>5x LSN), se interrumpe temporalmente tucatinib hasta remitir a grado ≤1 y se reinicia reduciendo un nivel de dosis (a 250 mg dos veces al día).",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 4.1; Ficha técnica de Tucatinib EMA/FDA",
    "trial_dois": [
      "10.1056/NEJMoa1914609"
    ],
    "drug_names": [
      "Tucatinib",
      "Loperamida"
    ],
    "notes_for_reviewer": "Dato decisivo: AST/ALT grado 2 (3.5x-4x LSN) y diarrea grado 2 por tucatinib en Tier 2; loperamida, mantener con control semanal y suspender solo si supera 5x LSN (grado 3).",
    "molecular_subtypes": [
      "her2_enriquecido"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Adulta mayor frágil con cáncer HER2+ metastásico: régimen desescalado con doble bloqueo y taxano semanal adaptado",
    "vignette": "Mujer de 81 años con hipertensión arterial, artrosis severa y fragilidad clínica moderada (ECOG 2) consulta por nódulo mamario ulcerado de 4 cm y metástasis hepáticas y ganglionares retroperitoneales. La biopsia confirma carcinoma ductal grado 3, RE 0 %, RP 0 %, HER2 positivo (IHC 3+). La paciente y su familia desean tratamiento que controle la enfermedad pero rechazan de plano esquemas de quimioterapia intensiva con alto riesgo de hospitalización por neutropenia febril. FEVI: 60 %. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Edad y fragilidad",
        "value": "81 años, ECOG 2, rechazo a quimioterapia agresiva"
      },
      {
        "label": "Biomarcadores",
        "value": "RE 0%, RP 0%, HER2 3+"
      },
      {
        "label": "Objetivo clínico",
        "value": "Control tumoral preservando calidad de vida"
      }
    ],
    "stem": "¿Cuál es la estrategia terapéutica de primera línea más equilibrada y recomendada por las guías geriátricas (SIOG/ESMO)?",
    "options": [
      {
        "letter": "A",
        "body": "Doble bloqueo anti-HER2 con trastuzumab y pertuzumab combinado con un esquema desescalado de quimioterapia mejor tolerado, como paclitaxel semanal a dosis reducida (o vinorelbina oral/intravenosa), evitando docetaxel cada 3 semanas.",
        "hint": "Adaptación geriátrica del estándar de CLEOPATRA manteniendo el doble bloqueo biológico",
        "is_correct": true,
        "explanation": "Correcta. En pacientes ancianas o frágiles con cáncer de mama HER2+ metastásico, las recomendaciones de la SIOG (Sociedad Internacional de Oncología Geriátrica) y ESMO aconsejan mantener el doble bloqueo anti-HER2 (trastuzumab + pertuzumab) por su alto beneficio en supervivencia y excelente tolerancia cardiovascular, pero sustituir el docetaxel estándar por esquemas quimioterápicos con significativamente menor toxicidad hematológica, tales como paclitaxel semanal a dosis adaptada (60-80 mg/m2) o vinorelbina.",
        "drugs_used": [
          "Trastuzumab",
          "Pertuzumab",
          "Paclitaxel"
        ]
      },
      {
        "letter": "B",
        "body": "Docetaxel a dosis plenas de 100 mg/m2 cada 3 semanas junto con pertuzumab y trastuzumab sin reducción de dosis.",
        "hint": "Alta tasa de sepsis neutropénica letal en anciana frágil",
        "is_correct": false,
        "explanation": "Incorrecta. El docetaxel a dosis de 100 mg/m2 cada 3 semanas en una paciente de 81 años frágil asocia una tasa inaceptable de neutropenia febril, diarrea severa y muerte tóxica.",
        "drugs_used": [
          "Docetaxel",
          "Trastuzumab",
          "Pertuzumab"
        ]
      },
      {
        "letter": "C",
        "body": "Anastrozol en monoterapia oral.",
        "hint": "Inutilidad biológica en RE 0%",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es RE 0 % y los inhibidores de aromatasa no tienen diana.",
        "drugs_used": [
          "Anastrozol"
        ]
      },
      {
        "letter": "D",
        "body": "Denegar cualquier tratamiento antineoplásico activo por la edad cronológica.",
        "hint": "Nihilismo terapéutico por edad",
        "is_correct": false,
        "explanation": "Incorrecta. La edad cronológica aislada no justifica privar a una paciente de terapias biológicas dirigidas de gran tolerancia y eficacia.",
        "drugs_used": []
      },
      {
        "letter": "E",
        "body": "Radioterapia holocraneal profiláctica.",
        "hint": "Procedimiento innecesario sin metástasis en SNC",
        "is_correct": false,
        "explanation": "Incorrecta. No existe indicación de irradiación encefálica profiláctica.",
        "drugs_used": []
      }
    ],
    "rationale": "Las directrices de la Sociedad Internacional de Oncología Geriátrica (SIOG) y las guías de ESMO (2026) establecen que en pacientes adultas mayores o con fragilidad con cáncer de mama metastásico HER2 positivo, se debe mantener el doble bloqueo con trastuzumab y pertuzumab adaptando la quimioterapia acompañante (preferencia por taxano semanal en dosis reducida o vinorelbina) para minimizar el riesgo de toxicidad limitante y hospitalizaciones.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 4.1; SIOG Recommendations for Older Adults with Breast Cancer",
    "trial_dois": [
      "10.1056/NEJMoa1413513"
    ],
    "drug_names": [
      "Trastuzumab",
      "Pertuzumab",
      "Paclitaxel"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente de 81 años ECOG 2 con HER2+ metastásico en Tier 1; doble bloqueo trastuzumab + pertuzumab con taxano semanal desescalado para evitar toxicidad.",
    "molecular_subtypes": [
      "her2_enriquecido"
    ]
  }
];
