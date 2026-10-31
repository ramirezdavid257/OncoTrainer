/**
 * 20 Casos Ancla para casesTnTemprano
 */

export const casesTnTemprano = [
  {
    "tier": 2,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Triple negativo cT2 cN1: indicación de quimioterapia neoadyuvante con pembrolizumab",
    "vignette": "Mujer de 45 años premenopáusica, sin antecedentes personales de interés (ECOG 0), consulta tras palpar un nódulo mamario izquierdo. La mamografía y ecografía muestran lesión espiculada de 3.2 cm y una adenopatía axilar sospechosa de 1.8 cm. La biopsia con aguja gruesa de mama y la punción axilar confirman carcinoma ductal infiltrante grado 3 con metástasis axilar (cT2 cN1 M0). Inmunohistoquímica: receptores de estrógeno 0 %, receptores de progesterona 0 %, HER2 negativo (IHC 0) y Ki-67 70 %. FEVI basal del 65 %. Contexto: recursos intermedios con acceso a inmunoterapia y pruebas germinales [Tier 2].",
    "vignette_data": [
      {
        "label": "Estadio clínico",
        "value": "cT2 cN1 M0 (Estadio IIB)"
      },
      {
        "label": "Inmunohistoquímica",
        "value": "RE 0%, RP 0%, HER2 0, Ki-67 70%"
      },
      {
        "label": "Ganglio axilar",
        "value": "cN1 confirmado por biopsia"
      }
    ],
    "stem": "¿Cuál es el esquema de tratamiento neoadyuvante de elección según la evidencia actual?",
    "options": [
      {
        "letter": "A",
        "body": "Quimioterapia neoadyuvante con paclitaxel semanal más carboplatino junto con pembrolizumab cada 3 semanas (4 ciclos), seguido de doxorrubicina-ciclofosfamida más pembrolizumab (4 ciclos), previo a la cirugía.",
        "hint": "Esquema pivotal KEYNOTE-522",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo fase III KEYNOTE-522, en pacientes con cáncer de mama triple negativo en estadio II o III, la adición de pembrolizumab a la quimioterapia con platino/taxano seguida de antraciclina/ciclofosfamida aumentó significativamente la tasa de respuesta patológica completa (64.8 % vs 51.2 %; p < 0.001) y la supervivencia libre de eventos a 36 meses (84.5 % vs 76.8 %; HR 0.63; p < 0.001), prolongando también la supervivencia global.",
        "drugs_used": [
          "Paclitaxel",
          "Carboplatino",
          "Pembrolizumab",
          "Doxorrubicina",
          "Ciclofosfamida"
        ]
      },
      {
        "letter": "B",
        "body": "Solicitar de forma obligatoria la determinación de PD-L1 (CPS) antes de definir la indicación de pembrolizumab neoadyuvante.",
        "hint": "Requisito de PD-L1 en neoadyuvancia temprana",
        "is_correct": false,
        "explanation": "Incorrecta. En el contexto temprano de KEYNOTE-522, el beneficio de pembrolizumab en pCR y EFS se observó tanto en pacientes con tumores PD-L1 positivos como en PD-L1 negativos, por lo que la determinación de PD-L1 no es un requisito ni criterio de exclusión en la neoadyuvancia.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Cirugía inicial con mastectomía y vaciamiento ganglionar axilar de entrada, difiriendo todo tratamiento sistémico al posoperatorio.",
        "hint": "Cirugía de entrada en TNBC estadio II con ganglios positivos",
        "is_correct": false,
        "explanation": "Incorrecta. En tumores triple negativos cT2 o con ganglios positivos (cN1), la neoadyuvancia es el estándar categórico, ya que permite evaluar la respuesta patológica in vivo y dirigir la adyuvancia según la presencia o ausencia de enfermedad residual.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Esquema neoadyuvante con doxorrubicina y ciclofosfamida seguido de paclitaxel (AC-T) estándar cada 3 semanas sin carboplatino ni pembrolizumab.",
        "hint": "Régimen de quimioterapia sin platino ni inmunoterapia en Tier 2",
        "is_correct": false,
        "explanation": "Incorrecta. Disponiendo de pembrolizumab y carboplatino (Tier 2), el régimen KEYNOTE-522 es superior a la quimioterapia convencional AC-T en pCR, EFS y supervivencia global.",
        "drugs_used": [
          "Doxorrubicina",
          "Ciclofosfamida",
          "Paclitaxel"
        ]
      },
      {
        "letter": "E",
        "body": "Capecitabina oral en monoterapia neoadyuvante por 6 ciclos para minimizar la toxicidad sistémica.",
        "hint": "Capecitabina exclusiva como neoadyuvancia",
        "is_correct": false,
        "explanation": "Incorrecta. La capecitabina en monoterapia es un tratamiento paliativo o de adyuvancia en enfermedad residual (CREATE-X), careciendo de indicación curativa neoadyuvante en estadio II.",
        "drugs_used": [
          "Capecitabina"
        ]
      }
    ],
    "rationale": "En el ensayo KEYNOTE-522, la adición de pembrolizumab a la quimioterapia neoadyuvante basada en carboplatino, paclitaxel, doxorrubicina y ciclofosfamida demostró un incremento estadísticamente significativo en la respuesta patológica completa (64.8 % vs 51.2 %; diferencia estimada 13.6 puntos porcentuales; p < 0.001) y en la supervivencia libre de eventos (HR 0.63; p < 0.001) en comparación con placebo más quimioterapia.",
    "guideline_ref": "NCCN Breast Cancer Guidelines v4.2026: TNBC-2; ESMO Early Breast Cancer CPG 2024: Sec 4.2",
    "trial_dois": [
      "10.1056/NEJMoa1910549",
      "10.1056/NEJMoa2112651"
    ],
    "drug_names": [
      "Pembrolizumab",
      "Carboplatino",
      "Paclitaxel",
      "Doxorrubicina",
      "Ciclofosfamida"
    ],
    "notes_for_reviewer": "Dato decisivo: Estadio cT2 cN1 TNBC en Tier 2; indicación de régimen KEYNOTE-522 independientemente de PD-L1.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Triple negativo cT2 cN1 en centro con recursos limitados: neoadyuvancia con platino y taxano",
    "vignette": "Mujer de 45 años consulta en un hospital público regional con masa palpable de 3.5 cm en mama derecha y adenopatía axilar ipsilateral palpable (cT2 cN1 M0). La biopsia confirma carcinoma ductal infiltrante grado 3, RE 0 %, RP 0 %, HER2 0, Ki-67 75 %. El centro no cuenta con pembrolizumab ni pruebas genéticas germinales por limitaciones de cobertura, pero dispone de quimioterapia citotóxica completa (antraciclinas, taxanos y sales de platino) y soporte hematopoyético con G-CSF. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Estadio clínico",
        "value": "cT2 cN1 M0"
      },
      {
        "label": "Biomarcadores",
        "value": "RE 0%, RP 0%, HER2 0, Ki-67 75%"
      },
      {
        "label": "Disponibilidad",
        "value": "Sin inmunoterapia; quimioterapia y carboplatino disponibles"
      }
    ],
    "stem": "¿Cuál es la mejor estrategia de quimioterapia neoadyuvante alcanzable en este entorno?",
    "options": [
      {
        "letter": "A",
        "body": "Quimioterapia neoadyuvante incorporando carboplatino semanal o cada 3 semanas junto con paclitaxel, seguido de doxorrubicina y ciclofosfamida (AC).",
        "hint": "Incorporación de sales de platino en neoadyuvancia TNBC",
        "is_correct": true,
        "explanation": "Correcta. En ausencia de inmunoterapia (Tier 3), los ensayos aleatorizados BrighTNess y CALGB 40603 demostraron que la adición de carboplatino a la quimioterapia con taxanos y antraciclinas incrementa significativamente la tasa de respuesta patológica completa (58 % con carboplatino vs 31 % sin carboplatino en BrighTNess; p < 0.0001; y 54 % vs 41 % en CALGB 40603; p = 0.0029).",
        "drugs_used": [
          "Carboplatino",
          "Paclitaxel",
          "Doxorrubicina",
          "Ciclofosfamida"
        ]
      },
      {
        "letter": "B",
        "body": "Postergar el inicio del tratamiento oncológico y enviar a la paciente a trámites de compra internacional de pembrolizumab.",
        "hint": "Demora en tumor de alto grado de proliferación",
        "is_correct": false,
        "explanation": "Incorrecta. El cáncer triple negativo cT2 cN1 prolifera con rapidez. Retrasar el tratamiento para conseguir fármacos fuera de la cobertura institucional compromete la curabilidad.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Cirugía radical con mastectomía y vaciamiento axilar de inmediato, omitiendo la quimioterapia neoadyuvante.",
        "hint": "Omisión de neoadyuvancia en enfermedad localmente avanzada",
        "is_correct": false,
        "explanation": "Incorrecta. La quimioterapia neoadyuvante es obligada en enfermedad operable con afectación ganglionar o >2 cm para evaluar la respuesta patológica.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Tratar con tamoxifeno empírico durante 4 meses para evaluar si existe respuesta endocrina oculta.",
        "hint": "Terapia endocrina en tumores RE 0%",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es completamente negativo para receptores de estrógeno y progesterona (0 %); la hormonoterapia carece de diana biológica.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "E",
        "body": "Administrar capecitabina en monoterapia neoadyuvante por 4 ciclos.",
        "hint": "Monoterapia oral en neoadyuvancia",
        "is_correct": false,
        "explanation": "Incorrecta. La capecitabina no sustituye a los esquemas poliquimioterápicos basados en antraciclinas, taxanos y platino en la neoadyuvancia curativa.",
        "drugs_used": [
          "Capecitabina"
        ]
      }
    ],
    "rationale": "En pacientes con cáncer de mama triple negativo en estadio II-III donde no se dispone de pembrolizumab, la incorporación de carboplatino a la quimioterapia neoadyuvante basada en taxanos y antraciclinas incrementa notablemente la pCR. En el ensayo BrighTNess, la adición de carboplatino a paclitaxel logró una pCR del frente al con paclitaxel solo. En CALGB 40603, el agregado de carboplatino aumentó la pCR en mama y axila del al.",
    "guideline_ref": "ESMO Early Breast Cancer CPG 2024: Sec 4.2; NCCN Breast Cancer Guidelines v4.2026: TNBC-2",
    "trial_dois": [
      "10.1016/S1470-2045(18)30111-6",
      "10.1200/JCO.2014.57.0572"
    ],
    "drug_names": [
      "Carboplatino",
      "Paclitaxel",
      "Doxorrubicina",
      "Ciclofosfamida"
    ],
    "notes_for_reviewer": "Dato decisivo: Estadio cT2 cN1 TNBC en Tier 3 sin acceso a inmunoterapia; la adición de carboplatino maximiza la pCR según BrighTNess.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 2,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Residual patológico tras esquema KEYNOTE-522 en paciente gBRCA salvaje: completar pembrolizumab adyuvante",
    "vignette": "Mujer de 48 años con carcinoma mamario triple negativo cT2 cN1 M0 completó quimioterapia neoadyuvante con paclitaxel/carboplatino + pembrolizumab seguido de AC + pembrolizumab según ensayo KEYNOTE-522. La cirugía definitiva reporta un lecho tumoral con carcinoma infiltrante residual de 1.4 cm y 1 de 8 ganglios axilares positivos con micrometástasis (ypT1c ypN1mi, RCB-II). El estudio genético germinal no identifica variantes patogénicas en BRCA1 ni BRCA2 (salvaje). La paciente toleró la neoadyuvancia sin toxicidades inmunomediadas significativas. Contexto: recursos intermedios [Tier 2].",
    "vignette_data": [
      {
        "label": "Respuesta patológica",
        "value": "ypT1c ypN1mi (RCB-II, no pCR)"
      },
      {
        "label": "Esquema neoadyuvante",
        "value": "KEYNOTE-522 completado"
      },
      {
        "label": "Prueba germinal BRCA1/2",
        "value": "Negativa (wild-type)"
      }
    ],
    "stem": "¿Cuál es la conducta terapéutica adyuvante más recomendada según las guías y la evidencia?",
    "options": [
      {
        "letter": "A",
        "body": "Completar los 9 ciclos de pembrolizumab adyuvante cada 3 semanas según el protocolo KEYNOTE-522; la adición de capecitabina puede considerarse individualizadamente según guías.",
        "hint": "Continuación del esquema adyuvante de KEYNOTE-522",
        "is_correct": true,
        "explanation": "Correcta. En el diseño y resultados de KEYNOTE-522, los pacientes debían completar hasta 9 ciclos de pembrolizumab adyuvante con independencia de si alcanzaron pCR o tuvieron enfermedad residual, demostrando beneficio global en EFS (84.5 % vs 76.8 %; HR 0.63) y OS. En ausencia de mutación germinal de BRCA, completar pembrolizumab es el estándar.",
        "drugs_used": [
          "Pembrolizumab"
        ]
      },
      {
        "letter": "B",
        "body": "Suspender pembrolizumab por considerarse fracaso terapéutico al no haber obtenido pCR, y cambiar a observación exclusiva.",
        "hint": "Abandono de terapia adyuvante tras respuesta parcial",
        "is_correct": false,
        "explanation": "Incorrecta. Los pacientes con enfermedad residual (no pCR) son precisamente quienes presentan mayor riesgo de recurrencia y se benefician del componente adyuvante de pembrolizumab.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Iniciar olaparib adyuvante durante 1 año en monoterapia.",
        "hint": "PARP inhibidor en ausencia de mutación de BRCA",
        "is_correct": false,
        "explanation": "Incorrecta. En el ensayo OlympiA, el beneficio de olaparib está demostrado exclusivamente en pacientes portadoras de mutaciones patogénicas germinales en BRCA1 o BRCA2. En pacientes gBRCA negativas no tiene indicación.",
        "drugs_used": [
          "Olaparib"
        ]
      },
      {
        "letter": "D",
        "body": "Reintroducir doxorrubicina y ciclofosfamida por 4 ciclos adicionales en dosis densas.",
        "hint": "Reexposición a antraciclinas posneoadyuvancia",
        "is_correct": false,
        "explanation": "Incorrecta. La paciente ya recibió la dosis acumulada completa de antraciclinas en la fase neoadyuvante; repetir el esquema añade toxicidad cardíaca sin respaldo de eficacia.",
        "drugs_used": [
          "Doxorrubicina",
          "Ciclofosfamida"
        ]
      },
      {
        "letter": "E",
        "body": "Iniciar trastuzumab deruxtecan adyuvante por 14 ciclos.",
        "hint": "ADC en cáncer triple negativo temprano",
        "is_correct": false,
        "explanation": "Incorrecta. Trastuzumab deruxtecan no está aprobado como tratamiento adyuvante en cáncer triple negativo temprano.",
        "drugs_used": [
          "Trastuzumab deruxtecan"
        ]
      }
    ],
    "rationale": "En el ensayo KEYNOTE-522, el protocolo especificaba continuar pembrolizumab adyuvante (hasta 9 ciclos posoperatorios) tanto en quienes obtuvieron pCR como en aquellos con enfermedad invasiva residual. El tratamiento completo produjo una reducción significativa de eventos en la población global (EFS HR 0.63; IC 95 % 0.48–0.82; p < 0.001).",
    "guideline_ref": "NCCN Breast Cancer Guidelines v4.2026: TNBC-3; ESMO Early Breast Cancer CPG 2024: Sec 4.2",
    "trial_dois": [
      "10.1056/NEJMoa2112651",
      "10.1056/NEJMoa2409932"
    ],
    "drug_names": [
      "Pembrolizumab"
    ],
    "notes_for_reviewer": "Dato decisivo: Enfermedad residual tras KEYNOTE-522 en paciente gBRCA salvaje en Tier 2; indicación de completar pembrolizumab adyuvante.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Residual patológico tras neoadyuvancia sin inmunoterapia en Tier 3: adyuvancia con capecitabina",
    "vignette": "Mujer de 52 años completó quimioterapia neoadyuvante con 4 ciclos de doxorrubicina-ciclofosfamida seguidos de 4 ciclos de paclitaxel con carboplatino por un carcinoma ductal infiltrante triple negativo cT2 cN1 M0. Se realizó mastectomía y vaciamiento axilar, con informe anatomopatológico que evidencia persistencia de carcinoma infiltrante de 2.2 cm y 2 ganglios axilares comprometidos por metástasis macrometastásicas (ypT2 ypN1a, RCB-II). No recibió inmunoterapia por disponibilidad en el centro. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Respuesta patológica",
        "value": "ypT2 ypN1a (residual significativo)"
      },
      {
        "label": "Esquema previo",
        "value": "AC-T con carboplatino sin pembrolizumab"
      },
      {
        "label": "Contexto",
        "value": "Tier 3 (recursos limitados)"
      }
    ],
    "stem": "¿Cuál es la terapia adyuvante posquirúrgica indicada para prolongar la supervivencia libre de enfermedad y global?",
    "options": [
      {
        "letter": "A",
        "body": "Capecitabina oral adyuvante (1250 mg/m2 dos veces al día, días 1 a 14 cada 21 días) durante 6 a 8 ciclos tras finalizar la radioterapia.",
        "hint": "Ensayo CREATE-X en enfermedad residual HER2 negativa",
        "is_correct": true,
        "explanation": "Correcta. El ensayo pivotal fase III CREATE-X demostró que en pacientes con cáncer de mama HER2 negativo y enfermedad residual tras quimioterapia neoadyuvante, la adición de capecitabina adyuvante durante 6 a 8 ciclos prolongó significativamente la supervivencia libre de enfermedad (74.1 % vs 67.6 %; HR 0.70; p = 0.01) y la supervivencia global (HR 0.59; IC 95 % 0.39 a 0.90) en el subgrupo de cáncer triple negativo.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "B",
        "body": "Administrar quimioterapia adyuvante adicional con cisplatino intravenoso cada 3 semanas por 4 ciclos.",
        "hint": "Platino posneoadyuvancia en residual basal",
        "is_correct": false,
        "explanation": "Incorrecta. El ensayo EA1131 comparó platino adyuvante frente a capecitabina en pacientes con residual triple negativo no pCR y demostró que el platino fue más tóxico y no superó a la capecitabina en supervivencia libre de enfermedad.",
        "drugs_used": [
          "Cisplatino"
        ]
      },
      {
        "letter": "C",
        "body": "Observación exclusiva y radioterapia locorregional, sin tratamiento sistémico posoperatorio.",
        "hint": "Omisión de terapia adyuvante en alto riesgo",
        "is_correct": false,
        "explanation": "Incorrecta. Omitir la terapia sistémica adyuvante en pacientes con residual tumoral y ganglionar (ypT2 ypN1a) las expone a una tasa de recidiva a distancia inaceptablemente elevada.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Tratamiento con tamoxifeno adyuvante por 5 años.",
        "hint": "Hormonoterapia en tumor triple negativo",
        "is_correct": false,
        "explanation": "Incorrecta. En tumores con RE 0 % y RP 0 %, el bloqueo endocrino carece de diana biológica y carece de eficacia.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "E",
        "body": "Trastuzumab adyuvante en monoterapia por 1 año.",
        "hint": "Anti-HER2 en tumor HER2 negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es HER2 negativo (IHC 0); el uso de trastuzumab está contraindicado por ineficacia.",
        "drugs_used": [
          "Trastuzumab"
        ]
      }
    ],
    "rationale": "En el ensayo CREATE-X, las pacientes con cáncer de mama HER2 negativo y enfermedad invasiva residual tras quimioterapia neoadyuvante asignadas a capecitabina adyuvante presentaron una tasa de supervivencia libre de enfermedad a 5 años del 74.1 % frente al 67.6 % en el grupo control (HR para recurrencia o muerte 0.70; IC 95 % 0.53 a 0.92; p = 0.01). En el subgrupo con receptores negativos (triple negativo), la reducción del riesgo de muerte fue del 42 % (HR para muerte 0.58; IC 95 % 0.39 a 0.90).",
    "guideline_ref": "NCCN Breast Cancer Guidelines v4.2026: TNBC-3; ESMO Early Breast Cancer CPG 2024: Sec 4.2",
    "trial_dois": [
      "10.1056/NEJMoa1612645"
    ],
    "drug_names": [
      "Capecitabina"
    ],
    "notes_for_reviewer": "Dato decisivo: Enfermedad residual tras neoadyuvancia sin inmunoterapia en Tier 3; capecitabina es el estándar con beneficio en OS según CREATE-X.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 2,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Residual tras neoadyuvancia en paciente portadora de mutación gBRCA1: adyuvancia con olaparib",
    "vignette": "Mujer de 38 años portadora conocida de una variante patogénica germinal en BRCA1 (c.68_69delAG) completó quimioterapia neoadyuvante con taxano y antraciclina por un adenocarcinoma ductal infiltrante triple negativo cT2 cN0 M0. La cirugía definitiva reporta un foco infiltrante residual de 1.8 cm en la mama con márgenes quirúrgicos negativos y ganglios axilares libres (ypT1c ypN0, RCB-II). La paciente completó la radioterapia adyuvante y consulta para definir la terapia sistémica complementaria. Contexto: recursos intermedios con acceso a PARP inhibidores y pruebas germinales [Tier 2].",
    "vignette_data": [
      {
        "label": "Mutación germinal",
        "value": "BRCA1 patogénica confirmada"
      },
      {
        "label": "Respuesta patológica",
        "value": "ypT1c ypN0 (enfermedad residual, no pCR)"
      },
      {
        "label": "Subtipo",
        "value": "Triple negativo temprano"
      }
    ],
    "stem": "¿Cuál es la terapia adyuvante dirigida de elección respaldada por ensayo fase III?",
    "options": [
      {
        "letter": "A",
        "body": "Olaparib oral (300 mg dos veces al día) durante 1 año.",
        "hint": "Ensayo OlympiA en gBRCA mutado de alto riesgo",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo pivotal OlympiA, en pacientes con cáncer de mama temprano HER2 negativo y mutación patogénica germinal en BRCA1/BRCA2 con enfermedad residual tras neoadyuvancia, 1 año de olaparib adyuvante redujo significativamente las recurrencias invasivas (iDFS a 3 años 85.9 % vs 77.1 %; HR 0.58; p < 0.001) y la mortalidad global.",
        "drugs_used": [
          "Olaparib"
        ]
      },
      {
        "letter": "B",
        "body": "Capecitabina oral exclusiva en monoterapia por 6 ciclos sin considerar inhibidores de PARP.",
        "hint": "Omisión de terapia dirigida con diana genética conocida",
        "is_correct": false,
        "explanation": "Incorrecta. Aunque la capecitabina es una opción en residual general, en pacientes portadoras confirmadas de mutación germinal patogénica en BRCA1/2, olaparib demostró un beneficio específico y superior de acuerdo con el ensayo OlympiA.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "C",
        "body": "Observación periódica con resonancia magnética mamaria anual sin tratamiento sistémico adicional.",
        "hint": "Seguimiento sin adyuvancia en alto riesgo genético",
        "is_correct": false,
        "explanation": "Incorrecta. La persistencia de enfermedad residual posneoadyuvante confiere un riesgo elevado de recidiva a distancia que requiere intensificación sistémica adyuvante.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Trastuzumab más pertuzumab adyuvante por 1 año.",
        "hint": "Terapia anti-HER2 en tumor triple negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es HER2 negativo (IHC 0); los anticuerpos anti-HER2 no tienen diana biológica.",
        "drugs_used": [
          "Trastuzumab",
          "Pertuzumab"
        ]
      },
      {
        "letter": "E",
        "body": "Inhibidor de aromatasa con supresión ovárica por 5 años.",
        "hint": "Hormonoterapia en tumor triple negativo",
        "is_correct": false,
        "explanation": "Incorrecta. Los receptores hormonales son negativos (0 %); la supresión estrogénica no aporta beneficio oncológico.",
        "drugs_used": [
          "Letrozol",
          "Goserelina"
        ]
      }
    ],
    "rationale": "En el ensayo OlympiA, los pacientes con cáncer de mama HER2 negativo y mutación patogénica en BRCA1 o BRCA2 con enfermedad residual tras quimioterapia neoadyuvante que recibieron olaparib adyuvante durante 1 año alcanzaron una supervivencia libre de enfermedad invasiva a 3 años del 85.9 % frente al 77.1 % con placebo (HR 0.58; IC 99.5 % 0.41 a 0.82; p < 0.001).",
    "guideline_ref": "NCCN Breast Cancer Guidelines v4.2026: TNBC-3; ESMO Early Breast Cancer CPG 2024: Sec 4.2",
    "trial_dois": [
      "10.1056/NEJMoa2105215"
    ],
    "drug_names": [
      "Olaparib"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente con mutación patogénica en gBRCA1 y enfermedad residual tras neoadyuvancia en Tier 2; olaparib por 1 año según OlympiA.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Residual posneoadyuvante con sospecha de agregación familiar sin disponibilidad de estudio genético en Tier 3",
    "vignette": "Mujer de 34 años con antecedentes de madre y tía materna fallecidas por cáncer de mama a edades tempranas consulta tras cirugía por carcinoma triple negativo cT2 cN0 M0 tratado con quimioterapia neoadyuvante (AC-T). La anatomía patológica de la mastectomía revela carcinoma residual invasivo de 2.5 cm y ganglios negativos (ypT2 ypN0, RCB-II). En el hospital de provincia no se dispone de panel genético germinal por el sistema público ni de olaparib comercialmente accesible. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Antecedentes familiares",
        "value": "Madre y tía con cáncer de mama juvenil"
      },
      {
        "label": "Respuesta patológica",
        "value": "ypT2 ypN0 (enfermedad residual)"
      },
      {
        "label": "Disponibilidad",
        "value": "Sin secuenciación germinal ni PARPi en el centro"
      }
    ],
    "stem": "¿Cuál es la conducta terapéutica sistémica adecuada en este nivel de atención?",
    "options": [
      {
        "letter": "A",
        "body": "Iniciar capecitabina adyuvante (6 a 8 ciclos) según el ensayo CREATE-X, gestionando paralelamente la derivación a consejo genético cuando exista oportunidad.",
        "hint": "Adyuvancia estándar con capecitabina en Tier 3",
        "is_correct": true,
        "explanation": "Correcta. En Tier 3, ante la imposibilidad técnica o económica de realizar secuenciación de BRCA1/2 y acceder a olaparib, el estándar clínico respaldado por CREATE-X es administrar capecitabina adyuvante para reducir el riesgo de recidiva y muerte, tramitando la derivación a consejo genético.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "B",
        "body": "Prescribir olaparib empírico sin confirmación de mutación germinal patogénica.",
        "hint": "Uso empírico de fármaco de alto costo sin biomarcador",
        "is_correct": false,
        "explanation": "Incorrecta. El uso de inhibidores de PARP exige la demostración fehaciente de una mutación patogénica germinal en BRCA1 o BRCA2; su uso empírico no está autorizado ni respaldado.",
        "drugs_used": [
          "Olaparib"
        ]
      },
      {
        "letter": "C",
        "body": "Diferir todo tratamiento sistémico adyuvante hasta que la paciente logre financiar de forma privada un panel multigénico completo.",
        "hint": "Retraso de adyuvancia efectiva en espera de biomarcador",
        "is_correct": false,
        "explanation": "Incorrecta. Demorar el inicio de la terapia sistémica adyuvante en una paciente con residuo tumoral de 2.5 cm compromete gravemente el control de la enfermedad microstásica.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Indicar doxorrubicina liposomal adyuvante como sustituto de la terapia dirigida.",
        "hint": "Antraciclinas adicionales sin beneficio demostrado",
        "is_correct": false,
        "explanation": "Incorrecta. No existe evidencia que respalde la adición de doxorrubicina liposomal como adyuvancia empírica en enfermedad residual.",
        "drugs_used": [
          "Doxorrubicina liposomal"
        ]
      },
      {
        "letter": "E",
        "body": "Observación clínica posquirúrgica y controles semestrales.",
        "hint": "Omisión de tratamiento adyuvante en presencia de tumor residual",
        "is_correct": false,
        "explanation": "Incorrecta. El pronóstico de las pacientes con residual patológico posneoadyuvante sin tratamiento adyuvante es desfavorable.",
        "drugs_used": []
      }
    ],
    "rationale": "En centros de recursos limitados (Tier 3) donde no se dispone de secuenciación genética de BRCA ni acceso a inhibidores de PARP, la capecitabina adyuvante (CREATE-X) es la intervención disponible con beneficio comprobado en supervivencia libre de enfermedad (HR 0.70) y supervivencia global (HR 0.58 en subgrupo RE negativo).",
    "guideline_ref": "NCCN Breast Cancer Guidelines v4.2026: TNBC-3; ESMO Early Breast Cancer CPG 2024: Sec 4.2",
    "trial_dois": [
      "10.1056/NEJMoa1612645"
    ],
    "drug_names": [
      "Capecitabina"
    ],
    "notes_for_reviewer": "Dato decisivo: Sospecha genética sin disponibilidad de prueba ni PARPi en Tier 3; capecitabina adyuvante obligatoria según CREATE-X.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 2,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Respuesta patológica completa (pCR) tras esquema KEYNOTE-522: necesidad de completar pembrolizumab adyuvante",
    "vignette": "Mujer de 42 años con cáncer de mama triple negativo estadio IIB (cT2 cN1 M0) completó quimioterapia neoadyuvante con paclitaxel/carboplatino y pembrolizumab seguido de doxorrubicina/ciclofosfamida y pembrolizumab. Se realizó cirugía conservadora y biopsia de ganglio centinela. El informe anatomopatológico definitivo confirma respuesta patológica completa en mama y axila (ypT0 ypN0, RCB 0). La paciente pregunta si, al haberse erradicado todo el tumor, es estrictamente necesario continuar recibiendo pembrolizumab adyuvante. Contexto: recursos intermedios [Tier 2].",
    "vignette_data": [
      {
        "label": "Respuesta anatomopatológica",
        "value": "ypT0 ypN0 (pCR estricta, RCB 0)"
      },
      {
        "label": "Esquema recibido",
        "value": "KEYNOTE-522 neoadyuvante completo"
      },
      {
        "label": "Tolerancia",
        "value": "Excelente sin toxicidades inmunomediadas"
      }
    ],
    "stem": "¿Cuál es la recomendación sustentada en la evidencia del ensayo KEYNOTE-522?",
    "options": [
      {
        "letter": "A",
        "body": "Completar los 9 ciclos de pembrolizumab adyuvante posoperatorio cada 3 semanas según el diseño del ensayo.",
        "hint": "Esquema completo planificado en KEYNOTE-522",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo KEYNOTE-522, el beneficio estadísticamente significativo en supervivencia libre de eventos (EFS a 36 meses 84.5 % vs 76.8 %; HR 0.63) y en supervivencia global se obtuvo completando los 9 ciclos de pembrolizumab adyuvante. Las guías NCCN y ESMO recomiendan completar el esquema independientemente de haber alcanzado pCR.",
        "drugs_used": [
          "Pembrolizumab"
        ]
      },
      {
        "letter": "B",
        "body": "Suspender pembrolizumab inmediatamente, ya que al alcanzar pCR se considera curada y la inmunoterapia adyuvante no aporta ningún beneficio adicional.",
        "hint": "Desescalada no comprobada en KEYNOTE-522",
        "is_correct": false,
        "explanation": "Incorrecta. El ensayo no fue diseñado ni tuvo poder para aleatorizar a los pacientes con pCR a suspender o continuar pembrolizumab; todo el beneficio demostrado en supervivencia corresponde al régimen completo neoadyuvante y adyuvante.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Adicionar capecitabina oral durante 6 meses en combinación con pembrolizumab.",
        "hint": "Escalada innecesaria en respuesta patológica completa",
        "is_correct": false,
        "explanation": "Incorrecta. En pacientes que alcanzaron pCR no existe ninguna indicación de escalar con capecitabina; esto incrementaría la toxicidad sin beneficio oncológico.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "D",
        "body": "Cambiar pembrolizumab por olaparib adyuvante por 1 año.",
        "hint": "PARP inhibidor en pCR",
        "is_correct": false,
        "explanation": "Incorrecta. Olaparib no está indicado en pacientes que alcanzan pCR ni en ausencia de mutación germinal patogénica en BRCA.",
        "drugs_used": [
          "Olaparib"
        ]
      },
      {
        "letter": "E",
        "body": "Iniciar terapia endocrina con tamoxifeno para prevenir segundas neoplasias.",
        "hint": "Hormonoterapia en tumor triple negativo",
        "is_correct": false,
        "explanation": "Incorrecta. En tumores con receptores de estrógeno y progesterona 0 %, el tamoxifeno no tiene beneficio terapéutico.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      }
    ],
    "rationale": "En el ensayo KEYNOTE-522, la intervención evaluada consistió en la administración combinada neoadyuvante y la continuación con pembrolizumab adyuvante durante 9 ciclos. Este enfoque integral logró una reducción del 37 % en eventos de recurrencia o muerte (HR 0.63; IC 95 % 0.48–0.82; p < 0.001) y una reducción significativa de la mortalidad global.",
    "guideline_ref": "NCCN Breast Cancer Guidelines v4.2026: TNBC-2; ESMO Early Breast Cancer CPG 2024: Sec 4.2",
    "trial_dois": [
      "10.1056/NEJMoa2112651",
      "10.1056/NEJMoa2409932"
    ],
    "drug_names": [
      "Pembrolizumab"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente que alcanza pCR tras KEYNOTE-522 en Tier 2; la recomendación de guías es completar los 9 ciclos de pembrolizumab adyuvante.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Carcinoma triple negativo pT1a pN0 (0.4 cm): omisión de quimioterapia adyuvante",
    "vignette": "Mujer de 58 años asintomática acude tras mamografía de cribado que detectó una microcalcificación de 4 mm en mama derecha. Se realizó biopsia estereotáxica seguida de cuadrantectomía y biopsia de ganglio centinela. La patología final reporta carcinoma ductal infiltrante grado 2 de 0.4 cm (4 mm) con márgenes quirúrgicos negativos (>5 mm) y 2 ganglios centinelas negativos (pT1a pN0 M0). Receptores de estrógeno 0 %, receptores de progesterona 0 %, HER2 0, Ki-67 25 %. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Tamaño tumoral",
        "value": "0.4 cm (pT1a)"
      },
      {
        "label": "Estado ganglionar",
        "value": "pN0 (0/2 centinelas)"
      },
      {
        "label": "Inmunohistoquímica",
        "value": "RE 0%, RP 0%, HER2 0 (Triple negativo)"
      }
    ],
    "stem": "¿Cuál es la conducta adyuvante recomendada respecto al tratamiento sistémico según las guías vigentes?",
    "options": [
      {
        "letter": "A",
        "body": "Omitir la quimioterapia adyuvante de rutina; realizar radioterapia adyuvante sobre la mama y continuar con seguimiento clínico periódico.",
        "hint": "Excelente pronóstico en pT1a pN0",
        "is_correct": true,
        "explanation": "Correcta. En tumores triple negativos pT1a (≤0.5 cm) con ganglios negativos (pN0), el riesgo basal de recidiva a distancia es muy bajo (supervivencia libre de enfermedad >95 % a 10 años). Las guías NCCN y ESMO establecen por consenso no indicar quimioterapia adyuvante de rutina en este estadio micrométrico.",
        "drugs_used": []
      },
      {
        "letter": "B",
        "body": "Administrar quimioterapia con régimen completo KEYNOTE-522 con carboplatino y pembrolizumab.",
        "hint": "Inmunoterapia y platino en estadio pT1a",
        "is_correct": false,
        "explanation": "Incorrecta. El ensayo KEYNOTE-522 incluyó exclusivamente tumores estadio II o III (≥cT1c N1 o cT2 N0); aplicar este esquema a un tumor pT1a de 4 mm constituye un sobretratamiento masivo con riesgos tóxicos desproporcionados.",
        "drugs_used": [
          "Pembrolizumab",
          "Carboplatino"
        ]
      },
      {
        "letter": "C",
        "body": "Administrar 4 ciclos de doxorrubicina y ciclofosfamida (AC) adyuvante.",
        "hint": "Quimioterapia citotóxica en pT1a",
        "is_correct": false,
        "explanation": "Incorrecta. La quimioterapia adyuvante no se indica de forma rutinaria en tumores pT1a pN0 debido a la falta de beneficio demostrable sobre el pronóstico excelente de base.",
        "drugs_used": [
          "Doxorrubicina",
          "Ciclofosfamida"
        ]
      },
      {
        "letter": "D",
        "body": "Indicar capecitabina adyuvante por 1 año según el estudio SYSUCC-001.",
        "hint": "Capecitabina en tumor pT1a sin quimioterapia previa",
        "is_correct": false,
        "explanation": "Incorrecta. El estudio SYSUCC-001 evaluó capecitabina de mantenimiento en pacientes de alto riesgo que previamente habían recibido quimioterapia estándar completa.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "E",
        "body": "Tratamiento endocrino preventivo con raloxifeno por 5 años.",
        "hint": "Modulador de receptores en tumor RE negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El raloxifeno no tiene ningún papel como adyuvancia oncológica en cáncer invasor triple negativo.",
        "drugs_used": [
          "Raloxifeno"
        ]
      }
    ],
    "rationale": "Las guías internacionales de práctica clínica (NCCN v4.2026 y ESMO 2024) recomiendan de manera consensuada la omisión de quimioterapia adyuvante en tumores triple negativos pT1a pN0 (≤5 mm) debido a que el pronóstico a largo plazo es excelente con cirugía y radioterapia solas, superando los riesgos potenciales de toxicidad de la quimioterapia.",
    "guideline_ref": "NCCN Breast Cancer Guidelines v4.2026: TNBC-1; ESMO Early Breast Cancer CPG 2024: Sec 4.2",
    "trial_dois": [
      "10.1016/S0140-6736(18)33137-4"
    ],
    "drug_names": [],
    "notes_for_reviewer": "Dato decisivo: Tumor triple negativo pT1a pN0 (0.4 cm) en Tier 1; omisión consensuada de quimioterapia sistémica.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Triple negativo pT1c pN0 operado de entrada: indicación de quimioterapia adyuvante",
    "vignette": "Mujer de 54 años fue intervenida de urgencia quirúrgica por nódulo mamario palpable mediante tumorectomía y biopsia de ganglio centinela. El informe final revela carcinoma ductal infiltrante triple negativo (RE 0 %, RP 0 %, HER2 0, Ki-67 55 %) de 1.7 cm de diámetro mayor con márgenes quirúrgicos libres y 3 ganglios centinelas negativos para células neoplásicas (pT1c pN0 M0). La paciente no tiene acceso a plataformas multigénicas ni a inmunoterapia. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Estadio patológico",
        "value": "pT1c pN0 M0 (1.7 cm)"
      },
      {
        "label": "Biomarcadores",
        "value": "RE 0%, RP 0%, HER2 0, Ki-67 55%"
      },
      {
        "label": "Cirugía",
        "value": "Resección completa de entrada con bordes libres"
      }
    ],
    "stem": "¿Cuál es la recomendación sistémica adyuvante estándar para esta paciente?",
    "options": [
      {
        "letter": "A",
        "body": "Quimioterapia adyuvante con esquema de 4 ciclos de docetaxel y ciclofosfamida (TC) o esquema basado en antraciclina y taxano (AC seguido de paclitaxel).",
        "hint": "Quimioterapia adyuvante estándar en pT1c TNBC",
        "is_correct": true,
        "explanation": "Correcta. En tumores triple negativos pT1c (>1 cm a 2 cm) con ganglios negativos, el riesgo de recidiva es clínicamente relevante (15-20 % a 5 años sin tratamiento sistémico). Las guías recomiendan quimioterapia adyuvante estándar con regímenes como 4 ciclos de TC (docetaxel-ciclofosfamida) o secuencias de antraciclinas y taxanos.",
        "drugs_used": [
          "Docetaxel",
          "Ciclofosfamida"
        ]
      },
      {
        "letter": "B",
        "body": "Omitir la quimioterapia adyuvante debido a que los ganglios axilares son completamente negativos (pN0).",
        "hint": "Riesgo biológico de recidiva en TNBC pT1c",
        "is_correct": false,
        "explanation": "Incorrecta. En cáncer triple negativo, el estado pN0 no excluye el riesgo de micrometástasis a distancia en tumores >1 cm; la quimioterapia es obligada.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Capecitabina en monoterapia adyuvante oral por 6 meses en lugar de quimioterapia intravenosa.",
        "hint": "Capecitabina exclusiva posquirúrgica en pT1c",
        "is_correct": false,
        "explanation": "Incorrecta. La capecitabina en monoterapia no sustituye a la quimioterapia adyuvante intravenosa con taxanos/antraciclinas en la enfermedad operada de entrada.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "D",
        "body": "Administrar olaparib en monoterapia adyuvante sin haber realizado estudio germinal ni quimioterapia previa.",
        "hint": "PARPi sin indicación en pT1c pN0",
        "is_correct": false,
        "explanation": "Incorrecta. Olaparib requiere presencia comprobada de mutación gBRCA y alto riesgo posneoadyuvante o axila positiva poscirugía de entrada según OlympiA.",
        "drugs_used": [
          "Olaparib"
        ]
      },
      {
        "letter": "E",
        "body": "Observación y terapia con bisfosfonatos orales exclusivamente.",
        "hint": "Tratamiento óseo sin quimioterapia",
        "is_correct": false,
        "explanation": "Incorrecta. Los bisfosfonatos no reemplazan el beneficio citotóxico de la quimioterapia en cáncer triple negativo.",
        "drugs_used": [
          "Ácido alendrónico"
        ]
      }
    ],
    "rationale": "Para tumores de cáncer de mama triple negativo en estadio pT1c pN0 (>1 cm), el beneficio de la quimioterapia adyuvante en la reducción del riesgo de recurrencia a distancia y muerte está plenamente establecido por consensos de NCCN y ESMO, siendo regímenes recomendados 4 ciclos de docetaxel-ciclofosfamida (TC) o esquemas de antraciclinas y taxanos.",
    "guideline_ref": "NCCN Breast Cancer Guidelines v4.2026: TNBC-2; ESMO Early Breast Cancer CPG 2024: Sec 4.2",
    "trial_dois": [
      "10.1016/S0140-6736(18)33137-4"
    ],
    "drug_names": [
      "Docetaxel",
      "Ciclofosfamida"
    ],
    "notes_for_reviewer": "Dato decisivo: Estadio pT1c pN0 TNBC (1.7 cm) en Tier 3; quimioterapia adyuvante obligada con esquema TC o antraciclina-taxano.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Cirugía de entrada pT2 pN1 triple negativo: quimioterapia en dosis densas con soporte de G-CSF",
    "vignette": "Mujer de 46 años premenopáusica fue sometida a mastectomía radical modificada en un hospital general tras diagnóstico de masa mamaria de 3.2 cm. El examen histopatológico confirma carcinoma ductal infiltrante grado 3 triple negativo (RE 0 %, RP 0 %, HER2 0, Ki-67 80 %) con 2 de 12 ganglios axilares positivos con metástasis extracapsular (pT2 pN1a M0). La paciente no presenta comorbilidades y el hospital cuenta con quimioterápicos citotóxicos convencionales y filgrastim (G-CSF). Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Estadio patológico",
        "value": "pT2 pN1a M0 (ganglios positivos)"
      },
      {
        "label": "Biomarcadores",
        "value": "RE 0%, RP 0%, HER2 0, Ki-67 80%"
      },
      {
        "label": "Cirugía inicial",
        "value": "Mastectomía radical modificada de entrada"
      }
    ],
    "stem": "¿Cuál es el esquema de administración de quimioterapia adyuvante que ofrece mayor reducción del riesgo de recidiva según el metaanálisis de EBCTCG?",
    "options": [
      {
        "letter": "A",
        "body": "Quimioterapia en dosis densas: doxorrubicina y ciclofosfamida (AC) cada 2 semanas con soporte de G-CSF por 4 ciclos, seguido de paclitaxel cada 2 semanas con G-CSF por 4 ciclos.",
        "hint": "Metaanálisis EBCTCG de dosis intensiva / dosis densa",
        "is_correct": true,
        "explanation": "Correcta. El metaanálisis a nivel de paciente individual del grupo EBCTCG (Lancet 2019, 37.298 mujeres en 26 ensayos) demostró que la quimioterapia en dosis densas (cada 2 semanas frente a cada 3 semanas) reduce significativamente la recurrencia a 10 años (28.0 % vs 31.4 %; RR 0.86; p < 0.0001) y la mortalidad por cáncer de mama (18.9 % vs 21.3 %; RR 0.87; p < 0.0001), beneficio especialmente evidente en tumores con receptores hormonales negativos.",
        "drugs_used": [
          "Doxorrubicina",
          "Ciclofosfamida",
          "Paclitaxel",
          "Filgrastim"
        ]
      },
      {
        "letter": "B",
        "body": "Quimioterapia convencional AC-T administrada cada 3 semanas por considerarse más segura y de igual eficacia.",
        "hint": "Intervalo estándar frente a intervalo acortado",
        "is_correct": false,
        "explanation": "Incorrecta. El metaanálisis de EBCTCG confirmó la superioridad oncológica del intervalo de 2 semanas con soporte de factor estimulante sobre el intervalo convencional de 3 semanas.",
        "drugs_used": [
          "Doxorrubicina",
          "Ciclofosfamida",
          "Paclitaxel"
        ]
      },
      {
        "letter": "C",
        "body": "Monoterapia adyuvante con capecitabina oral por 6 meses para evitar toxicidades hematológicas.",
        "hint": "Sustitución de poliquimioterapia por monoterapia oral",
        "is_correct": false,
        "explanation": "Incorrecta. La capecitabina en monoterapia no es el tratamiento de primera elección tras cirugía de entrada en pacientes de alto riesgo con axila positiva.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "D",
        "body": "Iniciar hormonoterapia con tamoxifeno por 5 años.",
        "hint": "Tratamiento hormonal en receptor negativo",
        "is_correct": false,
        "explanation": "Incorrecta. En ausencia de expresión de receptores hormonales el tamoxifeno carece de eficacia biológica.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "E",
        "body": "Observación y radioterapia locorregional exclusiva.",
        "hint": "Omisión de quimioterapia en estadio II con ganglios positivos",
        "is_correct": false,
        "explanation": "Incorrecta. La afectación ganglionar en cáncer triple negativo impone un riesgo muy alto de metástasis a distancia que exige quimioterapia adyuvante intensiva.",
        "drugs_used": []
      }
    ],
    "rationale": "En el metaanálisis del Early Breast Cancer Trialists' Collaborative Group (EBCTCG 2019) que incluyó a 37.298 mujeres en 26 ensayos aleatorizados, la quimioterapia con aumento de densidad de dosis (cada 2 semanas con soporte de G-CSF) redujo el riesgo de recurrencia a 10 años en comparación con el esquema estándar cada 3 semanas (28.0 % vs 31.4 %; RR 0.86; IC 95 % 0.82 a 0.89; p < 0.0001) y la mortalidad por cáncer de mama a 10 años (18.9 % vs 21.3 %; RR 0.87; IC 95 % 0.83 a 0.92; p < 0.0001).",
    "guideline_ref": "NCCN Breast Cancer Guidelines v4.2026: TNBC-2; ESMO Early Breast Cancer CPG 2024: Sec 4.2",
    "trial_dois": [
      "10.1016/S0140-6736(18)33137-4"
    ],
    "drug_names": [
      "Doxorrubicina",
      "Ciclofosfamida",
      "Paclitaxel",
      "Filgrastim"
    ],
    "notes_for_reviewer": "Dato decisivo: Estadio pT2 pN1 TNBC operado de entrada en Tier 3; quimioterapia en dosis densas con G-CSF según metaanálisis EBCTCG 2019.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Triple negativo temprano tras quimioterapia adyuvante estándar completa: mantenimiento con capecitabina metronómica",
    "vignette": "Mujer de 47 años completó cirugía de entrada y quimioterapia adyuvante completa con antraciclinas y taxanos (4 ciclos de AC seguidos de paclitaxel semanal por 12 semanas) por carcinoma ductal infiltrante triple negativo pT2 pN1 M0. Finalizó la radioterapia locorregional. La paciente no presenta mutaciones germinales conocidas y en su hospital no existe disponibilidad de inmunoterapia ni olaparib. Consulta si existe alguna intervención adicional de mantenimiento disponible para consolidar el control oncológico. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Tratamiento completado",
        "value": "Cirugía + QT adyuvante estándar + RT"
      },
      {
        "label": "Riesgo clínico",
        "value": "Alto riesgo (pT2 pN1 M0, Ki-67 70%)"
      },
      {
        "label": "Disponibilidad",
        "value": "Sin inmunoterapia ni PARPi; capecitabina disponible"
      }
    ],
    "stem": "¿Cuál es la estrategia de mantenimiento respaldada por ensayo aleatorizado fase III aplicable en este escenario?",
    "options": [
      {
        "letter": "A",
        "body": "Considerar mantenimiento con capecitabina a dosis baja (650 mg/m2 dos veces al día de forma continua) durante 1 año.",
        "hint": "Ensayo SYSUCC-001 de mantenimiento continuo",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo clínico aleatorizado fase III SYSUCC-001 (JAMA 2021), las pacientes con cáncer de mama triple negativo en estadio temprano que completaron el tratamiento adyuvante estándar y recibieron mantenimiento con capecitabina en dosis bajas (650 mg/m2 dos veces al día) durante 1 año presentaron una mejoría significativa en la supervivencia libre de enfermedad a 5 años (82.8 % vs 73.0 %; HR 0.64; p = 0.03) frente a la observación.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "B",
        "body": "Iniciar olaparib adyuvante por 1 año de forma empírica.",
        "hint": "PARPi sin estudio germinal mutado",
        "is_correct": false,
        "explanation": "Incorrecta. El uso de olaparib sin determinación positiva de mutación patogénica en BRCA no está respaldado por evidencia y no está indicado.",
        "drugs_used": [
          "Olaparib"
        ]
      },
      {
        "letter": "C",
        "body": "Administrar pembrolizumab en monoterapia durante 1 año.",
        "hint": "Inmunoterapia adyuvante tras cirugía de entrada",
        "is_correct": false,
        "explanation": "Incorrecta. Pembrolizumab está aprobado exclusivamente como parte del esquema perioperatorio (neoadyuvante + adyuvante) según KEYNOTE-522, no como monoterapia tras cirugía y quimioterapia adyuvante previas.",
        "drugs_used": [
          "Pembrolizumab"
        ]
      },
      {
        "letter": "D",
        "body": "Prescribir tamoxifeno 20 mg/día por 5 años.",
        "hint": "Hormonoterapia en ausencia de receptores hormonales",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es triple negativo (RE 0 %, RP 0 %); el tamoxifeno no ofrece beneficio oncológico.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "E",
        "body": "Reiniciar paclitaxel semanal de mantenimiento por 6 meses adicionales.",
        "hint": "Mantenimiento con taxanos IV",
        "is_correct": false,
        "explanation": "Incorrecta. No existe respaldo para continuar taxanos intravenosos de forma indefinida; generaría toxicidad neurológica acumulativa severa.",
        "drugs_used": [
          "Paclitaxel"
        ]
      }
    ],
    "rationale": "En el ensayo clínico aleatorizado SYSUCC-001, las pacientes con cáncer de mama triple negativo en estadio temprano que habían completado el tratamiento adyuvante estándar y recibieron capecitabina de mantenimiento a dosis bajas continuas (650 mg/m2 dos veces al día) durante 1 año mostraron una tasa estimada de supervivencia libre de enfermedad a 5 años del 82.8 % frente al 73.0 % en el grupo de observación (HR 0.64; IC 95 % 0.42 a 0.95).",
    "guideline_ref": "ESMO Early Breast Cancer CPG 2024: Sec 4.2; NCCN Breast Cancer Guidelines v4.2026: TNBC-3",
    "trial_dois": [
      "10.1001/jama.2020.23370"
    ],
    "drug_names": [
      "Capecitabina"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente con TNBC de alto riesgo tratada con cirugía de entrada y QT estándar completa en Tier 3; capecitabina de mantenimiento por 1 año según SYSUCC-001.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Residual invasivo tras neoadyuvancia de subtipo basal: capecitabina preferida frente a platino",
    "vignette": "Mujer de 49 años con cáncer de mama triple negativo de fenotipo basal cT2 cN0 completó neoadyuvancia con esquema AC-paclitaxel. La cirugía revela carcinoma infiltrante residual de 2.0 cm en la mama y axila negativa (ypT1c ypN0, RCB-II). El oncólogo de guardia propone administrar quimioterapia adyuvante complementaria con carboplatino intravenoso en lugar de capecitabina oral, argumentando que las células basales son hipersensibles a los platinos. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Biología tumoral",
        "value": "Triple negativo tipo basal"
      },
      {
        "label": "Respuesta patológica",
        "value": "ypT1c ypN0 (enfermedad residual, no pCR)"
      },
      {
        "label": "Propuesta debatida",
        "value": "Platino adyuvante vs capecitabina"
      }
    ],
    "stem": "¿Cuál es la conducta adyuvante recomendada basada en los resultados del ensayo fase III ECOG-ACRIN EA1131?",
    "options": [
      {
        "letter": "A",
        "body": "Tratar con capecitabina oral adyuvante (6 a 8 ciclos); el platino adyuvante no demostró superioridad y causó mayor toxicidad de grado 3-4.",
        "hint": "Evidencia comparativa del ensayo EA1131",
        "is_correct": true,
        "explanation": "Correcta. El ensayo fase III EA1131 comparó prospectivamente quimioterapia adyuvante basada en platino frente a capecitabina en pacientes con cáncer triple negativo de tipo basal y enfermedad residual tras neoadyuvancia. El estudio se cerró precozmente por futilidad, ya que el platino no mejoró la supervivencia libre de enfermedad frente a capecitabina (DFS a 3 años 42 % vs 49 %) y provocó significativamente mayor toxicidad hematológica de grado 3-4.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "B",
        "body": "Aceptar la propuesta de carboplatino intravenoso adyuvante por 4 ciclos por demostrar mayor supervivencia en EA1131.",
        "hint": "Error en resultados del ensayo EA1131",
        "is_correct": false,
        "explanation": "Incorrecta. El ensayo EA1131 demostró claramente que el platino no es superior a la capecitabina en enfermedad residual, siendo además considerablemente más tóxico.",
        "drugs_used": [
          "Carboplatino"
        ]
      },
      {
        "letter": "C",
        "body": "Combinar cisplatino y capecitabina de forma simultánea por 6 ciclos.",
        "hint": "Doblete adyuvante no evaluado ni recomendado",
        "is_correct": false,
        "explanation": "Incorrecta. La combinación de platino y capecitabina en la adyuvancia no está aprobada y generaría una tasa inaceptable de mielosupresión y toxicidad gastrointestinal.",
        "drugs_used": [
          "Cisplatino",
          "Capecitabina"
        ]
      },
      {
        "letter": "D",
        "body": "Iniciar terapia de mantenimiento con tamoxifeno.",
        "hint": "Hormonoterapia en fenotipo basal",
        "is_correct": false,
        "explanation": "Incorrecta. Los tumores de fenotipo basal no expresan receptores de estrógeno; la hormonoterapia carece de utilidad.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "E",
        "body": "Omitir cualquier terapia sistémica posoperatoria.",
        "hint": "Omisión de tratamiento adyuvante en no pCR",
        "is_correct": false,
        "explanation": "Incorrecta. La persistencia de un residuo de 2 cm confiere alto riesgo de recaída; la capecitabina es el estándar con beneficio demostrado en CREATE-X.",
        "drugs_used": []
      }
    ],
    "rationale": "En el ensayo clínico aleatorizado fase III ECOG-ACRIN EA1131, en pacientes con cáncer de mama triple negativo residual de fenotipo basal tras quimioterapia neoadyuvante, la quimioterapia adyuvante basada en platino no demostró superioridad sobre la capecitabina (DFS a 3 años 42 % con platino vs 49 % con capecitabina), presentando una incidencia sustancialmente mayor de eventos adversos graves de grado 3 o 4 (mielosupresión), lo que respalda a capecitabina como el estándar adyuvante.",
    "guideline_ref": "NCCN Breast Cancer Guidelines v4.2026: TNBC-3; ESMO Early Breast Cancer CPG 2024: Sec 4.2",
    "trial_dois": [
      "10.1200/JCO.21.00976",
      "10.1056/NEJMoa1612645"
    ],
    "drug_names": [
      "Capecitabina"
    ],
    "notes_for_reviewer": "Dato decisivo: Enfermedad residual de subtipo basal tras neoadyuvancia; capecitabina es preferida sobre platino por resultados del ensayo EA1131.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 2,
    "competency": "adverse_event_management",
    "difficulty": 2,
    "title": "Pembrolizumab adyuvante: hipotiroidismo inmunomediado grado 2",
    "vignette": "Mujer de 44 años en su 4.º ciclo de pembrolizumab adyuvante tras cirugía por cáncer de mama triple negativo acude a revisión refiriendo astenia moderada persistente, somnolencia diurna, aumento de 3 kg de peso y piel seca (grado 2). Las pruebas de función tiroidea basales eran normales. La analítica actual reporta: TSH 45.2 mUI/L (rango normal 0.4 - 4.5) y Tiroxina libre (T4L) 0.42 ng/dL (rango normal 0.8 - 1.8). La química sanguínea, electrolitos, hemograma y función hepática son normales. Contexto: recursos intermedios [Tier 2].",
    "vignette_data": [
      {
        "label": "Tratamiento en curso",
        "value": "Pembrolizumab adyuvante (ciclo 4)"
      },
      {
        "label": "Pruebas tiroideas",
        "value": "TSH 45.2 mUI/L, T4L 0.42 ng/dL"
      },
      {
        "label": "Síntomas",
        "value": "Astenia, somnolencia, piel seca (Grado 2 CTCAE)"
      }
    ],
    "stem": "¿Cuál es la conducta diagnóstica y terapéutica correcta para el manejo de este evento adverso inmunomediado?",
    "options": [
      {
        "letter": "A",
        "body": "Iniciar terapia de reemplazo hormonal con levotiroxina oral y continuar el tratamiento con pembrolizumab según lo planificado.",
        "hint": "Manejo de disfunción tiroidea por inhibidores de punto de control",
        "is_correct": true,
        "explanation": "Correcta. El hipotiroidismo es una de las toxicidades endocrinas inmunomediadas más frecuentes de pembrolizumab. Según las guías de manejo de irAEs (ASCO y ESMO), no requiere suspensión de la inmunoterapia ni corticoterapia a dosis altas; se maneja iniciando reemplazo con levotiroxina (1.6 mcg/kg/día o ajuste individualizado) y continuando pembrolizumab.",
        "drugs_used": [
          "Levotiroxina",
          "Pembrolizumab"
        ]
      },
      {
        "letter": "B",
        "body": "Suspender permanentemente pembrolizumab e iniciar prednisona oral a dosis inmunosupresoras de 1 a 2 mg/kg/día.",
        "hint": "Corticoides en hipotiroidismo inmunomediado",
        "is_correct": false,
        "explanation": "Incorrecta. El hipotiroidismo primario no se trata con corticoides sistémicos, ya que el daño tiroidítico suele ser irreversible y se corrige simplemente con sustitución hormonal.",
        "drugs_used": [
          "Prednisona"
        ]
      },
      {
        "letter": "C",
        "body": "Suspender temporalmente pembrolizumab y esperar a la normalización espontánea de la TSH sin medicación.",
        "hint": "Evolución espontánea de hipotiroidismo franco",
        "is_correct": false,
        "explanation": "Incorrecta. Con TSH de 45 mUI/L y T4L baja sintomática, el hipotiroidismo no se resuelve sin reemplazo hormonal y mantener a la paciente sin tratamiento generaría empeoramiento clínico.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Iniciar antitiroideos de síntesis (metimazol) de forma urgente.",
        "hint": "Tratamiento de hipertiroidismo en paciente hipotiroidea",
        "is_correct": false,
        "explanation": "Incorrecta. La paciente presenta hipotiroidismo franco (TSH alta, T4L baja); administrar metimazol agravaría críticamente el cuadro.",
        "drugs_used": [
          "Metimazol"
        ]
      },
      {
        "letter": "E",
        "body": "Administrar infusión de infliximab para neutralizar la autoinmunidad tiroidiana.",
        "hint": "Biológico de segunda línea en toxicidad refractaria no tiroidea",
        "is_correct": false,
        "explanation": "Incorrecta. Los anticuerpos anti-TNF como infliximab se reservan para colitis o artritis graves refractarias a corticoides, no para toxicidades endocrinas.",
        "drugs_used": [
          "Infliximab"
        ]
      }
    ],
    "rationale": "Las guías clínicas sobre eventos adversos inmunomediados (ASCO/ESMO/NCCN) indican que el hipotiroidismo grado 2 inducido por pembrolizumab debe tratarse con terapia de reemplazo hormonal tiroideo (levotiroxina) manteniendo la administración del inhibidor de PD-1 sin interrupciones a menos que existan síntomas graves o descompensación.",
    "guideline_ref": "ESMO Clinical Practice Guideline for the Management of Toxicities from Immunotherapy 2022; NCCN Guidelines for Management of Immunotherapy-Related Toxicities v1.2026",
    "trial_dois": [
      "10.1056/NEJMoa1910549"
    ],
    "drug_names": [
      "Levotiroxina",
      "Pembrolizumab"
    ],
    "notes_for_reviewer": "Dato decisivo: Hipotiroidismo franco grado 2 por pembrolizumab; iniciar levotiroxina y continuar pembrolizumab sin corticoides.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 3,
    "competency": "adverse_event_management",
    "difficulty": 2,
    "title": "Capecitabina adyuvante: manejo de síndrome mano-pie (eritrodisestesia palmo-plantar) grado 3",
    "vignette": "Paciente de 51 años con cáncer de mama triple negativo en su tercer ciclo de capecitabina adyuvante posquirúrgica (1250 mg/m2 cada 12 horas, días 1-14 cada 21 días) acude a consulta urgente el día 10 del ciclo por intenso dolor en manos y pies. A la exploración física se observan eritema severo, edema, ampollas dolorosas y descamación en palmas y plantas, lo que le impide caminar, vestirse y cocinar por sí misma (grado 3 según CTCAE). Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Fármaco",
        "value": "Capecitabina adyuvante (ciclo 3, día 10)"
      },
      {
        "label": "Cuadro clínico",
        "value": "Ampollas, descamación, dolor severo que interfiere con AVD (Grado 3 CTCAE)"
      },
      {
        "label": "Dosis actual",
        "value": "1250 mg/m2 dos veces al día"
      }
    ],
    "stem": "¿Cuál es la conducta médica inmediata y el ajuste de dosis requerido según la ficha técnica y guías oncológicas?",
    "options": [
      {
        "letter": "A",
        "body": "Interrumpir inmediatamente la capecitabina, brindar tratamiento sintomático emoliente y analgésico, y tras resolver la toxicidad a grado 0-1, reiniciar con una reducción del 25 % en la dosis (al 75 % de la dosis inicial).",
        "hint": "Regla estándar de interrupción y reducción de capecitabina en Grado 3",
        "is_correct": true,
        "explanation": "Correcta. Ante un síndrome mano-pie de grado 3 (dolor intenso con ampollas o descamación que limita las actividades de la vida diaria), la regla universal estipulada en la ficha técnica y ensayos como CREATE-X es suspender inmediatamente el fármaco hasta la resolución a grado 0 o 1, y reiniciar el tratamiento con una reducción del 25 % de la dosis.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "B",
        "body": "Continuar la capecitabina a la misma dosis prescribiendo cremas con esteroides tópicos de alta potencia sin interrumpir el ciclo.",
        "hint": "Riesgo de ulceración y sobreinfección sin suspender el fármaco",
        "is_correct": false,
        "explanation": "Incorrecta. Continuar el tratamiento durante una toxicidad grado 3 puede desencadenar necrosis tisular, sobreinfección bacteriana grave y pérdida funcional severa.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Suspender permanentemente y de forma definitiva la capecitabina sin posibilidad de reintroducción.",
        "hint": "Retiro definitivo prematuro en primer episodio grado 3",
        "is_correct": false,
        "explanation": "Incorrecta. La suspensión definitiva se reserva para toxicidades de grado 4 o recurrencia de grado 3 a pesar de ajustes de dosis; el primer episodio de grado 3 se maneja con suspensión temporal y reducción de dosis.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Aumentar la dosis de capecitabina y añadir piridoxina (vitamina B6) en dosis masivas endovenosas.",
        "hint": "Conducta contraindicada",
        "is_correct": false,
        "explanation": "Incorrecta. Aumentar la dosis es una aberración clínica. La vitamina B6 no tiene eficacia comprobada como profilaxis ni tratamiento del síndrome mano-pie severo.",
        "drugs_used": [
          "Piridoxina"
        ]
      },
      {
        "letter": "E",
        "body": "Cambiar de inmediato a cisplatino intravenoso para completar la adyuvancia.",
        "hint": "Sustitución innecesaria por citotóxico no validado",
        "is_correct": false,
        "explanation": "Incorrecta. El síndrome mano-pie se maneja ajustando la propia capecitabina, cuya eficacia en enfermedad residual sigue siendo la de referencia.",
        "drugs_used": [
          "Cisplatino"
        ]
      }
    ],
    "rationale": "El manejo del síndrome mano-pie de grado 3 por capecitabina requiere la interrupción inmediata de la medicación hasta que los síntomas remitan a grado 0 o 1, seguido de un reinicio con un escalón de reducción de dosis del 25 % (al 75 % de la dosis original). La administración de cuidados locales con emolientes y analgésicos optimiza la recuperación dérmica.",
    "guideline_ref": "NCCN Breast Cancer Guidelines v4.2026: TNBC-3; Ficha técnica de Capecitabina EMA/FDA",
    "trial_dois": [
      "10.1056/NEJMoa1612645"
    ],
    "drug_names": [
      "Capecitabina"
    ],
    "notes_for_reviewer": "Dato decisivo: Síndrome mano-pie grado 3 por capecitabina en Tier 3; suspender hasta grado <=1 y reanudar con reducción del 25 % de dosis.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 2,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Carcinoma triple negativo cT1c cN0 (1.2 cm): no elegibilidad estricta para pembrolizumab neoadyuvante",
    "vignette": "Mujer de 41 años consulta por nódulo mamario palpable de 1.2 cm sin afectación ganglionar clínica ni ecográfica (cT1c cN0 M0). La biopsia revela carcinoma ductal infiltrante grado 3, RE 0 %, RP 0 %, HER2 0, Ki-67 65 %. La paciente solicita recibir quimioterapia neoadyuvante combinada con pembrolizumab tras haber leído sobre los avances del esquema KEYNOTE-522. Contexto: recursos intermedios con acceso a inmunoterapia [Tier 2].",
    "vignette_data": [
      {
        "label": "Tamaño clínico",
        "value": "1.2 cm (cT1c)"
      },
      {
        "label": "Ganglios axilares",
        "value": "cN0 clínico y ecográfico"
      },
      {
        "label": "Subtipo",
        "value": "Triple negativo"
      }
    ],
    "stem": "¿Cuál es la conducta más adecuada en relación con la indicación del esquema de inmunoterapia de KEYNOTE-522?",
    "options": [
      {
        "letter": "A",
        "body": "No cumple los criterios de inclusión del ensayo KEYNOTE-522 (cT1c con cN1-2 o cT2-4 con cN0-2); se debe indicar cirugía inicial de entrada o quimioterapia neoadyuvante estándar sin pembrolizumab.",
        "hint": "Criterios de estadio e inclusión de KEYNOTE-522",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo pivotal KEYNOTE-522, los criterios de elegibilidad exigían estadio II o III: cT1c con afectación ganglionar (cN1-cN2), o cT2-cT4 con cualquier N (cN0-cN2). Los tumores cT1c cN0 (<2 cm con ganglios negativos) no fueron incluidos, por lo que el esquema no está indicado por falta de respaldo clínico y riesgo de toxicidad inmunomediada desproporcionada.",
        "drugs_used": []
      },
      {
        "letter": "B",
        "body": "Iniciar el esquema completo de KEYNOTE-522 con pembrolizumab, taxano, carboplatino y antraciclinas por tratarse de un subtipo biológico agresivo.",
        "hint": "Extrapolación a estadio I sin respaldo",
        "is_correct": false,
        "explanation": "Incorrecta. Extrapolar pembrolizumab a tumores cT1c cN0 no está autorizado en ficha técnica ni guías clínicas.",
        "drugs_used": [
          "Pembrolizumab",
          "Carboplatino",
          "Paclitaxel"
        ]
      },
      {
        "letter": "C",
        "body": "Solicitar prueba de PD-L1; si CPS es ≥10, autorizar pembrolizumab de inmediato.",
        "hint": "Biomarcador en estadio I",
        "is_correct": false,
        "explanation": "Incorrecta. El valor de CPS no amplía la indicación de pembrolizumab temprano a estadios menores de los validados.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Tratar con monoterapia de paclitaxel adyuvante por 12 semanas exclusivamente.",
        "hint": "Régimen APT extrapolado a TNBC",
        "is_correct": false,
        "explanation": "Incorrecta. El régimen de paclitaxel semanal en monoterapia (APT) es exclusivo de tumores HER2 positivos pequeños; en triple negativo se requieren poliquimioterapias.",
        "drugs_used": [
          "Paclitaxel"
        ]
      },
      {
        "letter": "E",
        "body": "Observación y seguimiento sin tratamiento quirúrgico ni sistémico.",
        "hint": "Omisión terapéutica en cáncer invasor",
        "is_correct": false,
        "explanation": "Incorrecta. Un carcinoma ductal invasor de 1.2 cm grado 3 requiere tratamiento activo curativo (cirugía y quimioterapia).",
        "drugs_used": []
      }
    ],
    "rationale": "El ensayo de fase III KEYNOTE-522 restringió estrictamente su población diana a pacientes con cáncer de mama triple negativo en estadio II o III (tumor cT1c con ganglios cN1-2 o tumores ≥cT2 con cN0-2). Los tumores cT1c cN0 (<2.0 cm sin ganglios) no tienen indicación aprobada de inmunoterapia con pembrolizumab según las guías NCCN y ESMO.",
    "guideline_ref": "NCCN Breast Cancer Guidelines v4.2026: TNBC-2; ESMO Early Breast Cancer CPG 2024: Sec 4.2",
    "trial_dois": [
      "10.1056/NEJMoa1910549",
      "10.1056/NEJMoa2112651"
    ],
    "drug_names": [],
    "notes_for_reviewer": "Dato decisivo: Estadio cT1c cN0 (1.2 cm) TNBC en Tier 2; no cumple criterios de KEYNOTE-522, no indicar pembrolizumab.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 1,
    "competency": "biomarker_interpretation",
    "difficulty": 2,
    "title": "Cáncer triple negativo estadio III: independencia de la expresión de PD-L1 en el esquema neoadyuvante",
    "vignette": "Mujer de 43 años con tumor mamario de 5.5 cm y ganglios axilares fijos clínicamente positivos (cT3 cN2a M0). La biopsia con aguja gruesa confirma carcinoma infiltrante pobremente diferenciado, RE 0 %, RP 0 %, HER2 negativo (IHC 1+). Se remitió muestra a patología molecular para evaluación de PD-L1 con anticuerpo 22C3, pero el resultado tardará 3 semanas. El comité oncológico discute si se debe esperar el resultado de PD-L1 antes de iniciar pembrolizumab neoadyuvante con quimioterapia. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Estadio",
        "value": "cT3 cN2a M0 (Estadio IIIA)"
      },
      {
        "label": "Biomarcadores",
        "value": "RE 0%, RP 0%, HER2 1+, Ki-67 80%"
      },
      {
        "label": "PD-L1",
        "value": "Pendiente de resultado (demora 3 semanas)"
      }
    ],
    "stem": "¿Cuál es la conducta correcta fundamentada en el análisis por subgrupos de KEYNOTE-522?",
    "options": [
      {
        "letter": "A",
        "body": "Iniciar de inmediato el esquema neoadyuvante KEYNOTE-522 con pembrolizumab y quimioterapia sin esperar el resultado de PD-L1, ya que el beneficio en pCR y EFS es independiente del estado de PD-L1.",
        "hint": "Eficacia en PD-L1 positivo y PD-L1 negativo en KEYNOTE-522",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo KEYNOTE-522, la adición de pembrolizumab incrementó significativamente la respuesta patológica completa tanto en pacientes con tumores PD-L1 positivos (pCR 68.9 % vs 54.9 %) como en tumores PD-L1 negativos (pCR 45.3 % vs 30.3 %). Por tanto, la determinación de PD-L1 no es necesaria ni condiciona la indicación en enfermedad temprana.",
        "drugs_used": [
          "Pembrolizumab",
          "Paclitaxel",
          "Carboplatino"
        ]
      },
      {
        "letter": "B",
        "body": "Diferir el inicio del tratamiento durante 3 semanas hasta contar con el informe de PD-L1 CPS ≥10.",
        "hint": "Confusión con la indicación en enfermedad metastásica (KEYNOTE-355)",
        "is_correct": false,
        "explanation": "Incorrecta. El requisito de PD-L1 CPS ≥10 aplica exclusivamente a la enfermedad metastásica (ensayo KEYNOTE-355), no al tratamiento neoadyuvante del cáncer triple negativo temprano.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Descartar pembrolizumab y administrar solo quimioterapia si no se dispone de la prueba en 48 horas.",
        "hint": "Pérdida de oportunidad de beneficio en supervivencia",
        "is_correct": false,
        "explanation": "Incorrecta. La inmunoterapia aporta una reducción del 37 % en el riesgo de eventos en la población global con intención de tratar.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Iniciar hormonoterapia neoadyuvante con inhibidor de aromatasa mientras se espera el informe.",
        "hint": "Terapia sin diana en RE 0%",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es RE 0 % y un retraso con hormonoterapia ineficaz expone a progresión tumoral acelerada.",
        "drugs_used": [
          "Letrozol"
        ]
      },
      {
        "letter": "E",
        "body": "Realizar mastectomía urgente de rescate.",
        "hint": "Cirugía de entrada en tumor localmente avanzado cT3 cN2",
        "is_correct": false,
        "explanation": "Incorrecta. En enfermedad localmente avanzada (cT3 cN2) la cirugía de entrada está contraindicada por altas tasas de márgenes positivos y recurrencia.",
        "drugs_used": []
      }
    ],
    "rationale": "En el ensayo KEYNOTE-522, el beneficio de la combinación de pembrolizumab con quimioterapia neoadyuvante se demostró transversalmente en todos los subgrupos evaluados, con elevación de las tasas de pCR en pacientes PD-L1 positivos y PD-L1 negativos. A diferencia del cáncer triple negativo metastásico, en la enfermedad temprana la expresión de PD-L1 no se requiere para seleccionar el tratamiento.",
    "guideline_ref": "NCCN Breast Cancer Guidelines v4.2026: TNBC-2; ESMO Early Breast Cancer CPG 2024: Sec 4.2",
    "trial_dois": [
      "10.1056/NEJMoa1910549",
      "10.1056/NEJMoa2112651"
    ],
    "drug_names": [
      "Pembrolizumab",
      "Carboplatino",
      "Paclitaxel"
    ],
    "notes_for_reviewer": "Dato decisivo: Estadio cT3 cN2a TNBC en Tier 1; no esperar PD-L1 porque el beneficio de pembrolizumab es independiente de PD-L1 en neoadyuvancia.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 2,
    "competency": "adverse_event_management",
    "difficulty": 2,
    "title": "Pembrolizumab adyuvante: sospecha de hipofisitis / insuficiencia suprarrenal secundaria",
    "vignette": "Paciente de 46 años con cáncer de mama triple negativo en su 6.º ciclo de pembrolizumab adyuvante acude a urgencias por astenia severa e incapacitante (grado 3), mareo ortostático pronunciado, náuseas y cefalea holocraneal de 10 días de evolución. A la exploración presenta tensión arterial de 85/50 mmHg y frecuencia cardíaca de 98 lpm. La bioquímica revela hiponatremia (Na 127 mEq/L) con potasio en 4.2 mEq/L y glucemia de 68 mg/dL. Se sospecha una endocrinopatía autoinmune secundaria a la inmunoterapia. Contexto: recursos intermedios [Tier 2].",
    "vignette_data": [
      {
        "label": "Tratamiento",
        "value": "Pembrolizumab adyuvante (ciclo 6)"
      },
      {
        "label": "Clínica",
        "value": "Hipotensión, mareo ortostático, astenia severa"
      },
      {
        "label": "Analítica",
        "value": "Na 127 mEq/L, glucemia 68 mg/dL"
      }
    ],
    "stem": "¿Cuál es la conducta diagnóstica y terapéutica prioritaria?",
    "options": [
      {
        "letter": "A",
        "body": "Suspender temporalmente pembrolizumab, solicitar panel hormonal urgente (cortisol matutino, ACTH, TSH/T4L) e iniciar de inmediato reposición con corticosteroides sistémicos (hidrocortisona intravenosa/oral).",
        "hint": "Manejo de insuficiencia suprarrenal aguda inmunomediada",
        "is_correct": true,
        "explanation": "Correcta. El cuadro de astenia extrema, hipotensión, hiponatremia y mareo ortostático es característico de insuficiencia suprarrenal secundaria por hipofisitis inmunomediada. Representa una urgencia endocrinológica que exige suspensión de pembrolizumab, extracción de muestra hormonal e inicio precoz de reemplazo glucocorticoide con hidrocortisona.",
        "drugs_used": [
          "Hidrocortisona"
        ]
      },
      {
        "letter": "B",
        "body": "Administrar suero fisiológico exclusivo y continuar el ciclo de pembrolizumab en la fecha programada.",
        "hint": "Riesgo de crisis suprarrenal fulminante",
        "is_correct": false,
        "explanation": "Incorrecta. No administrar corticoides en una crisis suprarrenal incipiente puede desencadenar colapso cardiovascular y muerte.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Iniciar levotiroxina en megadosis antes de evaluar el eje corticotropo.",
        "hint": "Peligro de desencadenar crisis addisoniana con hormona tiroidea",
        "is_correct": false,
        "explanation": "Incorrecta. Administrar hormona tiroidea en presencia de insuficiencia suprarrenal no tratada acelera el metabolismo del cortisol residual y puede precipitar un choque suprarrenal fatal.",
        "drugs_used": [
          "Levotiroxina"
        ]
      },
      {
        "letter": "D",
        "body": "Indicar perfusión de manitol y dexametasona a dosis de 16 mg/día asumiendo metástasis cerebrales sin solicitar resonancia magnética.",
        "hint": "Asunción incorrecta de hipertensión intracraneal",
        "is_correct": false,
        "explanation": "Incorrecta. La clínica orienta a disfunción endocrina hipofisaria/suprarrenal con hiponatremia hipotónica, no a edema cerebral primario.",
        "drugs_used": [
          "Manitol",
          "Dexametasona"
        ]
      },
      {
        "letter": "E",
        "body": "Administrar fludrocortisona oral como monoterapia sin glucocorticoides.",
        "hint": "Mineralocorticoide puro en insuficiencia secundaria",
        "is_correct": false,
        "explanation": "Incorrecta. En la insuficiencia suprarrenal secundaria por hipofisitis, el eje renina-angiotensina-aldosterona está intacto y el déficit fundamental es de cortisol (glucocorticoide).",
        "drugs_used": [
          "Fludrocortisona"
        ]
      }
    ],
    "rationale": "La hipofisitis y la insuficiencia suprarrenal secundaria son eventos adversos potencialmente mortales asociados a pembrolizumab. Su presentación con hipotensión, hiponatremia y astenia exige suspender el fármaco, dosificar cortisol y ACTH, y comenzar reposición glucocorticoide fisiológica o de estrés con hidrocortisona.",
    "guideline_ref": "ESMO Clinical Practice Guideline for the Management of Toxicities from Immunotherapy 2022; NCCN Management of Immunotherapy-Related Toxicities v1.2026",
    "trial_dois": [
      "10.1056/NEJMoa2112651"
    ],
    "drug_names": [
      "Hidrocortisona",
      "Pembrolizumab"
    ],
    "notes_for_reviewer": "Dato decisivo: Insuficiencia suprarrenal secundaria/hipofisitis por pembrolizumab en Tier 2; suspender pembrolizumab, evaluar eje hormonal y tratar con hidrocortisona.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 1,
    "competency": "adverse_event_management",
    "difficulty": 2,
    "title": "Pembrolizumab neoadyuvante: diarrea y colitis inmunomediada grado 3",
    "vignette": "Paciente de 39 años con cáncer de mama triple negativo en la semana 8 de quimioterapia neoadyuvante con paclitaxel/carboplatino y pembrolizumab presenta cuadro de 4 días de evolución con 8 a 9 deposiciones diarreicas acuosas diarias (más de 6 sobre el hábito basal), dolor abdominal cólico difuso y febrícula (37.8 °C). La colonoscopia muestra eritema mucoso difuso con pérdida de patrón vascular y ulceraciones superficiales. Se descarta infección por Clostridioides difficile, parásitos y patógenos entéricos habituales. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Síntomas",
        "value": "8-9 deposiciones/día, dolor abdominal cólico (Grado 3 CTCAE)"
      },
      {
        "label": "Colonoscopia",
        "value": "Colitis difusa ulcerada"
      },
      {
        "label": "Coprocultivos / Toxina C. diff",
        "value": "Negativos"
      }
    ],
    "stem": "¿Cuál es el tratamiento inmunosupresor sistémico de primera línea y la conducta con la inmunoterapia?",
    "options": [
      {
        "letter": "A",
        "body": "Suspender pembrolizumab de inmediato e iniciar metilprednisolona intravenosa a dosis de 1 a 2 mg/kg/día (o prednisona oral equivalente), con descenso gradual en al menos 4 a 6 semanas tras mejoría.",
        "hint": "Corticoterapia sistémica en colitis Grado 3 inmunomediada",
        "is_correct": true,
        "explanation": "Correcta. La colitis inmunomediada de grado 3 (≥7 deposiciones sobre la basal o síntomas severos) requiere la suspensión inmediata de la inmunoterapia y el tratamiento urgente con corticosteroides sistémicos a dosis altas (1-2 mg/kg/día de metilprednisolona/prednisona), manteniendo una pauta descendente prolongada de al menos 4 a 6 semanas para evitar recidivas.",
        "drugs_used": [
          "Metilprednisolona",
          "Prednisona"
        ]
      },
      {
        "letter": "B",
        "body": "Mantener pembrolizumab y prescribir loperamida a dosis máximas como tratamiento sintomático exclusivo.",
        "hint": "Peligro de megacolon tóxico por antidiarreicos puros",
        "is_correct": false,
        "explanation": "Incorrecta. El uso de loperamida en colitis inflamatoria activa severa está contraindicado por el riesgo de inducir megacolon tóxico y perforación.",
        "drugs_used": [
          "Loperamida"
        ]
      },
      {
        "letter": "C",
        "body": "Administrar ciclosporina oral a dosis altas de entrada sin utilizar glucocorticoides.",
        "hint": "Inmunosupresor de rescate no indicado de entrada",
        "is_correct": false,
        "explanation": "Incorrecta. Los glucocorticoides son la terapia estándar de primera línea; otros inmunosupresores como infliximab o vedolizumab se reservan para casos refractarios a corticoides a las 48-72 horas.",
        "drugs_used": [
          "Ciclosporina"
        ]
      },
      {
        "letter": "D",
        "body": "Indicar vancomicina oral y metronidazol sin administrar terapia antiinflamatoria.",
        "hint": "Antibioticoterapia sin infección comprobada",
        "is_correct": false,
        "explanation": "Incorrecta. Se han descartado formalmente agentes infecciosos como C. difficile; el cuadro es autoinmune y requiere inmunosupresión.",
        "drugs_used": [
          "Vancomicina",
          "Metronidazol"
        ]
      },
      {
        "letter": "E",
        "body": "Colectomía total urgente laparoscópica de entrada.",
        "hint": "Cirugía radical en ausencia de perforación",
        "is_correct": false,
        "explanation": "Incorrecta. La cirugía se reserva exclusivamente para casos de megacolon tóxico o perforación intestinal.",
        "drugs_used": []
      }
    ],
    "rationale": "Según las guías de ASCO y ESMO para toxicidad por inmunoterapia, la colitis grado 3 debe manejarse suspendiendo la inmunoterapia e iniciando glucocorticoides sistémicos a dosis altas (1 a 2 mg/kg/día). Si no hay mejoría en 48-72 horas, se escala precozmente a infliximab o vedolizumab.",
    "guideline_ref": "ESMO Clinical Practice Guideline for the Management of Toxicities from Immunotherapy 2022; ASCO Management of Immune-Related Adverse Events Guideline 2021",
    "trial_dois": [
      "10.1056/NEJMoa1910549"
    ],
    "notes_for_reviewer": "Dato decisivo: Colitis inmunomediada grado 3 por pembrolizumab en Tier 1; suspender pembrolizumab e iniciar metilprednisolona 1-2 mg/kg/día con pauta descendente.",
    "molecular_subtypes": [
      "triple_negativo"
    ],
    "drug_names": [
      "Metilprednisolona",
      "Prednisona",
      "Pembrolizumab"
    ]
  },
  {
    "tier": 3,
    "competency": "adverse_event_management",
    "difficulty": 2,
    "title": "Quimioterapia neoadyuvante con carboplatino: trombocitopenia grado 3 y ajuste de dosis",
    "vignette": "Mujer de 53 años con cáncer de mama triple negativo cT2 cN0 en tratamiento neoadyuvante con paclitaxel y carboplatino AUC 5 cada 3 semanas acude para su ciclo 3. El hemograma de control muestra: plaquetas 42.000/mm3 (grado 3 CTCAE), neutrófilos totales 1.650/mm3 y hemoglobina 10.4 g/dL. No presenta sangrado espontáneo ni petequias. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Esquema",
        "value": "Paclitaxel + Carboplatino AUC 5"
      },
      {
        "label": "Plaquetas actuales",
        "value": "42.000/mm3 (Grado 3 CTCAE)"
      },
      {
        "label": "Clínica",
        "value": "Asintomática sin sangrado activo"
      }
    ],
    "stem": "¿Cuál es la conducta recomendada respecto a la administración del ciclo y el ajuste posológico subsecuente?",
    "options": [
      {
        "letter": "A",
        "body": "Retrasar la administración del ciclo hasta que las plaquetas alcancen un recuento ≥100.000/mm3, y reanudar reduciendo la dosis de carboplatino a AUC 4 (o reducción del 20-25 %).",
        "hint": "Criterio de recuperación hematológica y ajuste de AUC",
        "is_correct": true,
        "explanation": "Correcta. Para iniciar un ciclo de quimioterapia citotóxica con sales de platino se requiere un recuento mínimo de plaquetas ≥100.000/mm3 y neutrófilos ≥1.500/mm3. Ante un episodio de trombocitopenia de grado 3 (<50.000/mm3), la guía establece retrasar la quimioterapia hasta la recuperación y reducir el nivel de dosis de carboplatino (de AUC 5 a AUC 4).",
        "drugs_used": [
          "Carboplatino"
        ]
      },
      {
        "letter": "B",
        "body": "Administrar el ciclo completo a dosis plena en el día planificado transfundiendo una unidad de plaquetas de forma simultánea.",
        "hint": "Transfusión profiláctica para mantener dosis tóxica",
        "is_correct": false,
        "explanation": "Incorrecta. Transfundir plaquetas para forzar la quimioterapia sin ajuste posológico en una paciente asintomática expone a toxicidad medular acumulativa irreversible.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Suspender permanentemente el carboplatino y continuar exclusivamente con paclitaxel a dosis reducida.",
        "hint": "Suspensión definitiva innecesaria en primer episodio",
        "is_correct": false,
        "explanation": "Incorrecta. El platino es un componente clave de la pCR en cáncer triple negativo; el manejo estándar es el ajuste de AUC tras recuperación, no su retirada prematura.",
        "drugs_used": [
          "Paclitaxel"
        ]
      },
      {
        "letter": "D",
        "body": "Prescribir filgrastim (G-CSF) diario para elevar el recuento plaquetario.",
        "hint": "Fármaco ineficaz sobre el linaje megacariocítico",
        "is_correct": false,
        "explanation": "Incorrecta. El filgrastim estimula exclusivamente el linaje granulocítico (neutrófilos) y carece de efecto sobre la cifra de plaquetas.",
        "drugs_used": [
          "Filgrastim"
        ]
      },
      {
        "letter": "E",
        "body": "Cambiar carboplatino por capecitabina oral de inmediato.",
        "hint": "Cambio de esquema neoadyuvante sin indicación",
        "is_correct": false,
        "explanation": "Incorrecta. No procede sustituir el carboplatino neoadyuvante por capecitabina ante una toxicidad hematológica habitual que se maneja con ajuste de dosis.",
        "drugs_used": [
          "Capecitabina"
        ]
      }
    ],
    "rationale": "El carboplatino induce trombocitopenia dosis-dependiente que alcanza su nadir entre los días 14 y 21. El manejo clínico estándar de la trombocitopenia grado 3 (<50.000/mm3) consiste en demorar el ciclo hasta la restitución a valores ≥100.000/mm3 y aplicar una reducción de nivel de dosis (reducción de AUC en un punto o del 20-).",
    "guideline_ref": "NCCN Breast Cancer Guidelines v4.2026: TNBC-2; Ficha técnica de Carboplatino EMA/FDA",
    "trial_dois": [
      "10.1016/S1470-2045(18)30111-6"
    ],
    "drug_names": [
      "Carboplatino"
    ],
    "notes_for_reviewer": "Dato decisivo: Trombocitopenia grado 3 por carboplatino en Tier 3; retrasar hasta plaquetas >=100.000/mm3 y reanudar con reducción de AUC a 4.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 3,
    "title": "Adulta mayor con cardiopatía isquémica previa y fracción de eyección limítrofe: selección de quimioterapia sin antraciclinas",
    "vignette": "Mujer de 77 años con antecedentes de infarto de miocardio hace 4 años con fracción de eyección del ventrículo izquierdo (FEVI) en reposo del 46 % (limítrofe) y aclaramiento de creatinina de 52 mL/min consulta tras diagnosticarse carcinoma ductal infiltrante triple negativo cT2 cN0 M0 de 2.7 cm. La paciente mantiene un buen estado funcional basal (ECOG 1). Se planifica quimioterapia neoadyuvante/adyuvante curativa. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Edad y antecedentes",
        "value": "77 años, infarto previo"
      },
      {
        "label": "Función cardíaca",
        "value": "FEVI 46% (deterioro moderado/limítrofe)"
      },
      {
        "label": "Estadio tumoral",
        "value": "cT2 cN0 M0 triple negativo"
      }
    ],
    "stem": "¿Cuál es el régimen de quimioterapia más prudente y eficaz para minimizar el riesgo de insuficiencia cardíaca congestiva?",
    "options": [
      {
        "letter": "A",
        "body": "Régimen libre de antraciclinas, como 4 a 6 ciclos de docetaxel más ciclofosfamida (TC) o paclitaxel semanal con carboplatino ajustado a función renal.",
        "hint": "Omisión de antraciclinas en pacientes con cardiopatía de base",
        "is_correct": true,
        "explanation": "Correcta. En pacientes adultas mayores con disfunción ventricular previa (FEVI <50 %) o antecedentes coronarios graves, las antraciclinas (doxorrubicina/epirrubicina) conllevan un riesgo inaceptable de insuficiencia cardíaca congestiva irreversible. Los regímenes sin antraciclinas como docetaxel-ciclofosfamida (TC) o taxano-carboplatino ofrecen una alta eficacia antineoplásica con mínimo perfil cardiotóxico.",
        "drugs_used": [
          "Docetaxel",
          "Ciclofosfamida"
        ]
      },
      {
        "letter": "B",
        "body": "Esquema convencional AC-T en dosis densas (doxorrubicina 60 mg/m2 más ciclofosfamida cada 2 semanas).",
        "hint": "Alta cardiotoxicidad en paciente con FEVI deteriorada",
        "is_correct": false,
        "explanation": "Incorrecta. Administrar doxorrubicina a dosis plenas en una paciente con cardiopatía isquémica y FEVI 46 % expone a un riesgo crítico de claudicación ventricular.",
        "drugs_used": [
          "Doxorrubicina",
          "Ciclofosfamida"
        ]
      },
      {
        "letter": "C",
        "body": "Omitir cualquier tratamiento oncológico y derivar a cuidados paliativos exclusivos por la edad.",
        "hint": "Nihilismo terapéutico por edad cronológica",
        "is_correct": false,
        "explanation": "Incorrecta. Con un ECOG 1 y un tumor de 2.7 cm con intención curativa, la paciente debe recibir tratamiento adaptado a su perfil de seguridad.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Hormonoterapia con anastrozol oral en monoterapia.",
        "hint": "Inutilidad biológica en triple negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor carece de receptores de estrógeno y progesterona; los inhibidores de aromatasa son completamente ineficaces.",
        "drugs_used": [
          "Anastrozol"
        ]
      },
      {
        "letter": "E",
        "body": "Trastuzumab y pertuzumab asociados a docetaxel.",
        "hint": "Terapia biológica dirigida en tumor HER2 negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es HER2 negativo (IHC 0); el doble bloqueo carece de diana biológica.",
        "drugs_used": [
          "Trastuzumab",
          "Pertuzumab"
        ]
      }
    ],
    "rationale": "Las recomendaciones de la SIOG (Sociedad Internacional de Oncología Geriátrica) y las guías NCCN y ESMO enfatizan que en pacientes adultas mayores con comorbilidades cardíacas o FEVI limítrofe, se deben priorizar esquemas sin antraciclinas, tales como docetaxel más ciclofosfamida (TC) o regímenes basados en taxanos y carboplatino, evitando el riesgo de miocardiopatía tóxica.",
    "guideline_ref": "NCCN Breast Cancer Guidelines v4.2026: TNBC-2 / BINV-J; ESMO Early Breast Cancer CPG 2024: Sec 4.2",
    "trial_dois": [
      "10.1016/S1470-2045(18)30111-6"
    ],
    "drug_names": [
      "Docetaxel",
      "Ciclofosfamida"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente de 77 años con FEVI 46 % y cT2 TNBC en Tier 1; esquema libre de antraciclinas (TC o taxano-platino) para evitar cardiotoxicidad.",
    "molecular_subtypes": [
      "triple_negativo"
    ]
  }
];
