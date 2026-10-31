/**
 * 20 Casos Ancla para casesRhMetastasico
 */

export const casesRhMetastasico = [
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Metastásico RH+/HER2− de novo posmenopáusica: inhibidor de aromatasa más ribociclib con beneficio en OS",
    "vignette": "Mujer de 64 años posmenopáusica consulta por dolor lumbosacro progresivo de 2 meses. La gammagrafía ósea y tomografía computarizada revelan múltiples metástasis óseas blásticas y líticas en columna lumbar y pelvis, junto con nódulo mamario espiculado de 2.8 cm en mama derecha sin afectación visceral (cT2 cN0 M1 óseo exclusivo). La biopsia ósea confirma adenocarcinoma metastásico: receptores de estrógeno 90 %, receptores de progesterona 80 %, HER2 negativo (IHC 1+) e Ki-67 15 %. La paciente no tiene comorbilidades (ECOG 0, electrocardiograma con QTc 410 ms). Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Presentación",
        "value": "De novo, metástasis óseas múltiples"
      },
      {
        "label": "Inmunohistoquímica",
        "value": "RE 90%, RP 80%, HER2 1+, Ki-67 15%"
      },
      {
        "label": "Electrocardiograma",
        "value": "Ritmo sinusal, QTc 410 ms"
      }
    ],
    "stem": "¿Cuál es el tratamiento de primera línea de elección respaldado por una prolongación estadísticamente significativa de la supervivencia global?",
    "options": [
      {
        "letter": "A",
        "body": "Inhibidor de aromatasa no esteroideo (letrozol 2.5 mg/día) combinado con ribociclib (600 mg/día, 3 semanas sí / 1 semana descanso) junto con un agente antirresortivo óseo.",
        "hint": "Evidencia pivotal con ganancia de supervivencia global en MONALEESA-2",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo fase III MONALEESA-2, la adición de ribociclib a letrozole en primera línea en mujeres posmenopáusicas con cáncer de mama avanzado RH+/HER2− prolongó significativamente la supervivencia global mediana en más de 12 meses (63.9 meses con ribociclib + letrozol vs 51.4 meses con placebo + letrozol; HR para muerte 0.76; p = 0.008).",
        "drugs_used": [
          "Letrozol",
          "Ribociclib",
          "Ácido zoledrónico"
        ]
      },
      {
        "letter": "B",
        "body": "Quimioterapia de inducción con paclitaxel semanal y carboplatino por 6 ciclos antes de cualquier hormonoterapia.",
        "hint": "Quimioterapia en enfermedad ósea exclusiva sin crisis visceral",
        "is_correct": false,
        "explanation": "Incorrecta. En ausencia de crisis visceral, la combinación de terapia endocrina con un inhibidor de CDK4/6 es el estándar de primera línea indiscutible; la quimioterapia ofrece menor duración de respuesta y mayor toxicidad.",
        "drugs_used": [
          "Paclitaxel",
          "Carboplatino"
        ]
      },
      {
        "letter": "C",
        "body": "Letrozol en monoterapia oral sin inhibidor de ciclinas.",
        "hint": "Monoterapia endocrina en contexto de recursos óptimos",
        "is_correct": false,
        "explanation": "Incorrecta. En Tier 1, omitir el inhibidor de CDK4/6 priva a la paciente del beneficio probado de más de 12 meses de prolongación de la supervivencia global.",
        "drugs_used": [
          "Letrozol"
        ]
      },
      {
        "letter": "D",
        "body": "Trastuzumab deruxtecan en monoterapia de primera línea.",
        "hint": "ADC en primera línea endocrinosensible",
        "is_correct": false,
        "explanation": "Incorrecta. T-DXd está indicado en líneas posteriores (tras agotamiento de opciones endocrinas y quimioterapia previa en HER2-low), nunca como primera línea en enfermedad metastásica endocrinosensible.",
        "drugs_used": [
          "Trastuzumab deruxtecan"
        ]
      },
      {
        "letter": "E",
        "body": "Fulvestrant en monoterapia intramuscular como única opción activa.",
        "hint": "Monoterapia sin CDK4/6",
        "is_correct": false,
        "explanation": "Incorrecta. La combinación de IA con CDK4/6 supera holgadamente a cualquier monoterapia endocrina de primera línea.",
        "drugs_used": [
          "Fulvestrant"
        ]
      }
    ],
    "rationale": "En el ensayo clínico de fase III MONALEESA-2, la adición de ribociclib a letrozol como tratamiento de primera línea demostró una prolongación estadísticamente significativa de la supervivencia global en pacientes posmenopáusicas con cáncer de mama avanzado RH+/HER2− (mediana de 63.9 meses vs 51.4 meses; hazard ratio para muerte 0.76; IC 95 % 0.63 a 0.93; p = 0.008), con una ganancia neta superior a 12 meses.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 3.1; NCCN Breast Cancer Guidelines v4.2026: BINV-17",
    "trial_dois": [
      "10.1056/NEJMoa2114663"
    ],
    "drug_names": [
      "Letrozol",
      "Ribociclib",
      "Ácido zoledrónico"
    ],
    "notes_for_reviewer": "Dato decisivo: Cáncer metastásico RH+/HER2− de novo posmenopáusico en Tier 1; letrozol + ribociclib con beneficio categórico en supervivencia global según MONALEESA-2.",
    "molecular_subtypes": [
      "luminal_a",
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 2,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Metastásico RH+/HER2− en mujer premenopáusica: CDK4/6 más supresión ovárica (MONALEESA-7)",
    "vignette": "Mujer de 39 años premenopáusica acude a urgencias por dolor en hipocondrio derecho. La ecografía y tomografía confirman masa mamaria izquierda de 3.5 cm y múltiples metástasis hepáticas bilobulares (la mayor de 3.2 cm) sin compromiso de la función hepática ni ictericia (bilirrubina total 0.8 mg/dL, transaminasas normales). La biopsia hepática confirma carcinoma ductal infiltrante, RE 85 %, RP 70 %, HER2 0, Ki-67 35 %. No presenta crisis visceral. Contexto: recursos intermedios con acceso a inhibidores de CDK4/6 y análogos de GnRH [Tier 2].",
    "vignette_data": [
      {
        "label": "Estado menopáusico",
        "value": "Premenopáusica"
      },
      {
        "label": "Metástasis",
        "value": "Hepáticas bilobulares asintomáticas"
      },
      {
        "label": "Función hepática",
        "value": "Normal (sin crisis visceral)"
      }
    ],
    "stem": "¿Cuál es la combinación de primera línea de elección que prolonga la supervivencia global según el ensayo MONALEESA-7?",
    "options": [
      {
        "letter": "A",
        "body": "Supresión de la función ovárica con análogo de GnRH (goserelina 3.6 mg SC mensual) combinada con inhibidor de aromatasa (letrozol) más inhibidor de CDK4/6 (ribociclib).",
        "hint": "Esquema específico premenopáusico validado en MONALEESA-7",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo fase III MONALEESA-7, diseñado exclusivamente para pacientes pre/perimenopáusicas con cáncer de mama avanzado RH+/HER2−, la adición de ribociclib a la terapia endocrina (goserelina más inhibidor de aromatasa o tamoxifeno) prolongó significativamente la supervivencia global a 42 meses (70.2 % con ribociclib vs 46.0 % con placebo; HR para muerte 0.71; p = 0.00973).",
        "drugs_used": [
          "Goserelina",
          "Letrozol",
          "Ribociclib"
        ]
      },
      {
        "letter": "B",
        "body": "Poliquimioterapia intensiva con docetaxel, doxorrubicina y ciclofosfamida (TAC) por 6 ciclos.",
        "hint": "Quimioterapia agresiva sin criterios de falla multiorgánica",
        "is_correct": false,
        "explanation": "Incorrecta. En el ensayo RIGHT Choice, el triplete endocrino ribociclib + goserelina + letrozol duplicó la supervivencia libre de progresión frente a poliquimioterapia combinada (24.0 vs 12.3 meses; HR 0.54) con mucho mejor perfil de tolerabilidad.",
        "drugs_used": [
          "Docetaxel",
          "Doxorrubicina",
          "Ciclofosfamida"
        ]
      },
      {
        "letter": "C",
        "body": "Tamoxifeno en monoterapia oral sin análogo de GnRH ni inhibidor de CDK4/6.",
        "hint": "Tratamiento subóptimo en mujer joven con enfermedad visceral",
        "is_correct": false,
        "explanation": "Incorrecta. En mujeres jóvenes con metástasis viscerales, el tamoxifeno en monoterapia ofrece respuestas cortas y priva a la paciente del control de la función ovárica y del bloqueo de ciclinas.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "D",
        "body": "Ooforectomía bilateral laparoscópica exclusiva diferiendo cualquier terapia sistémica.",
        "hint": "Castración quirúrgica aislada sin tratamiento complementario",
        "is_correct": false,
        "explanation": "Incorrecta. La ablación ovárica es solo el pilar hormonal de base; requiere asociarse de inmediato a terapia endocrina y dirigida contra CDK4/6.",
        "drugs_used": []
      },
      {
        "letter": "E",
        "body": "Trastuzumab más pertuzumab en combinación con goserelina.",
        "hint": "Terapia anti-HER2 en tumor HER2 0",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es HER2 negativo (IHC 0); los anticuerpos monoclonales anti-HER2 carecen de actividad.",
        "drugs_used": [
          "Trastuzumab",
          "Pertuzumab"
        ]
      }
    ],
    "rationale": "En el ensayo clínico fase III MONALEESA-7, enfocado en mujeres premenopáusicas con cáncer de mama avanzado RH+/HER2−, la adición de ribociclib a la supresión ovárica con goserelina y terapia endocrina redujo el riesgo de muerte en un 29 % frente a terapia endocrina sola (supervivencia global a 42 meses del 70.2 % vs 46.0 %; hazard ratio para muerte 0.71; IC 95 % 0.54 a 0.95; p = 0.00973).",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 3.1; NCCN Breast Cancer Guidelines v4.2026: BINV-17",
    "trial_dois": [
      "10.1056/NEJMoa1903765"
    ],
    "drug_names": [
      "Goserelina",
      "Letrozol",
      "Ribociclib"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente premenopáusica con metástasis RH+/HER2− en Tier 2; indicación de supresión ovárica + IA + ribociclib con beneficio en OS según MONALEESA-7.",
    "molecular_subtypes": [
      "luminal_a",
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Metastásico RH+/HER2− en hospital de recursos limitados (Tier 3): terapia endocrina de primera línea",
    "vignette": "Mujer de 68 años posmenopáusica consulta en un hospital comarcal con dolor óseo y disnea de esfuerzo moderada. Se diagnostican metástasis óseas difusas y nódulos pulmonares milimétricos asintomáticos secundarios a carcinoma lobulillar infiltrante (RE 95 %, RP 80 %, HER2 0, Ki-67 10 %). El hospital no tiene cobertura ni disponibilidad de inhibidores de CDK4/6 ni anticuerpos conjugados, pero dispone de anastrozol, letrozol, tamoxifeno, fulvestrant y ácido zoledrónico. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Diagnóstico",
        "value": "Metastásico óseo y pulmonar asintomático"
      },
      {
        "label": "Biomarcadores",
        "value": "RE 95%, RP 80%, HER2 0, Ki-67 10%"
      },
      {
        "label": "Disponibilidad",
        "value": "Sin CDK4/6; hormonoterapia estándar disponible"
      }
    ],
    "stem": "¿Cuál es la terapia endocrina de primera línea de elección alcanzable en este centro de salud?",
    "options": [
      {
        "letter": "A",
        "body": "Fulvestrant intramuscular (500 mg los días 0, 14, 28 y luego cada 28 días) o un inhibidor de aromatasa no esteroideo (anastrozol/letrozol) junto con ácido zoledrónico.",
        "hint": "Evidencia del ensayo FALCON frente a IA en monoterapia",
        "is_correct": true,
        "explanation": "Correcta. En centros de Tier 3 donde no se dispone de inhibidores de CDK4/6, el tratamiento estándar de primera línea es la hormonoterapia en monoterapia. En el ensayo fase III FALCON, en pacientes vírgenes de hormonoterapia previa, fulvestrant demostró una supervivencia libre de progresión significativamente mayor que anastrozol (16.6 meses vs 13.8 meses; HR 0.797; p = 0.0486), siendo ambas excelentes alternativas.",
        "drugs_used": [
          "Fulvestrant",
          "Ácido zoledrónico"
        ]
      },
      {
        "letter": "B",
        "body": "Iniciar quimioterapia intravenosa con doxorrubicina en monoterapia por carecer de inhibidores de ciclinas.",
        "hint": "Uso inadecuado de quimioterapia en ausencia de crisis visceral",
        "is_correct": false,
        "explanation": "Incorrecta. La ausencia de inhibidores de CDK4/6 no justifica saltar a quimioterapia citotóxica; la terapia endocrina en monoterapia ofrece prolongado control tumoral sin toxicidades graves.",
        "drugs_used": [
          "Doxorrubicina"
        ]
      },
      {
        "letter": "C",
        "body": "Derivar a la paciente a trámites judiciales y suspender el tratamiento hasta conseguir palbociclib.",
        "hint": "Retraso terapéutico innecesario",
        "is_correct": false,
        "explanation": "Incorrecta. El inicio oportuno de la hormonoterapia disponible controla la enfermedad y evita complicaciones óseas o viscerales.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Tratar con tamoxifeno a dosis baja (5 mg/día) alternado con medroxiprogesterona.",
        "hint": "Pauta no validada",
        "is_correct": false,
        "explanation": "Incorrecta. Las dosis y pautas hormonales deben ajustarse a los ensayos clínicos validados.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "E",
        "body": "Radioterapia paliativa holocraneal profiláctica.",
        "hint": "Procedimiento innecesario sin metástasis en SNC",
        "is_correct": false,
        "explanation": "Incorrecta. No existe indicación de radiación craneal en ausencia de afectación en sistema nervioso central.",
        "drugs_used": []
      }
    ],
    "rationale": "En el ensayo clínico fase III FALCON, en pacientes con cáncer de mama avanzado con receptores hormonales positivos vírgenes de terapia endocrina previa, fulvestrant a dosis de 500 mg logró una prolongación significativa de la supervivencia libre de progresión en comparación con anastrozol (mediana de 16.6 meses vs 13.8 meses; hazard ratio 0.797; IC 95 % 0.637 a 0.999; p = 0.0486), constituyendo el estándar de referencia cuando no se dispone de CDK4/6.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 3.1; NCCN Breast Cancer Guidelines v4.2026: BINV-17",
    "trial_dois": [
      "10.1016/S0140-6736(16)32389-3"
    ],
    "drug_names": [
      "Fulvestrant",
      "Ácido zoledrónico"
    ],
    "notes_for_reviewer": "Dato decisivo: Metastásico RH+/HER2− en Tier 3 sin acceso a CDK4/6; hormonoterapia de primera línea con fulvestrant o inhibidor de aromatasa según FALCON.",
    "molecular_subtypes": [
      "luminal_a",
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 3,
    "title": "Recaída temprana durante inhibidor de aromatasa adyuvante con mutación en PIK3CA: triplete con inavolisib",
    "vignette": "Mujer de 56 años tratada hace 18 meses por carcinoma de mama luminal B operable (pT2 pN1 M0) que se encuentra en tratamiento adyuvante con letrozol acude por tos seca. La tomografía revela múltiples metástasis pulmonares y pleurales (recaída durante la hormonoterapia adyuvante). La biopsia pleural confirma adenocarcinoma RE 75 %, RP 15 %, HER2 0. El análisis molecular por secuenciación de nueva generación identifica una mutación patogénica en el exón 9 de PIK3CA (E545K); no se identifican variantes en ESR1 ni gBRCA. Paciente con glucemia basal de 94 mg/dL y HbA1c 5.4 %. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Intervalo libre",
        "value": "Recaída a los 18 meses (durante IA adyuvante)"
      },
      {
        "label": "Mutación identificada",
        "value": "PIK3CA mutado (E545K)"
      },
      {
        "label": "Metabolismo basal",
        "value": "Glucemia 94 mg/dL, HbA1c 5.4%"
      }
    ],
    "stem": "¿Cuál es el tratamiento preferido según las guías ESMO 2026 respaldado por el ensayo fase III INAVO120?",
    "options": [
      {
        "letter": "A",
        "body": "Triplete consistente en inavolisib oral combinado con palbociclib y fulvestrant.",
        "hint": "Esquema pivotal de INAVO120 en recaída temprana con PIK3CA mutado",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo fase III INAVO120, en pacientes con cáncer de mama avanzado RH+/HER2− con mutación en PIK3CA que habían progresado durante o dentro de los 12 meses posteriores a la terapia endocrina adyuvante, la adición del inhibidor selectivo de PI3Kα inavolisib a palbociclib y fulvestrant más que duplicó la supervivencia libre de progresión (15.0 meses vs 7.3 meses; HR 0.43; p < 0.001) con un beneficio estadísticamente significativo.",
        "drugs_used": [
          "Inavolisib",
          "Palbociclib",
          "Fulvestrant"
        ]
      },
      {
        "letter": "B",
        "body": "Continuar letrozol y añadir quimioterapia con docetaxel.",
        "hint": "Mantener hormonoterapia resistente con quimioterapia",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor progresó recibiendo letrozol (resistencia endocrina adquirida); continuar con el mismo inhibidor de aromatasa carece de eficacia.",
        "drugs_used": [
          "Letrozol",
          "Docetaxel"
        ]
      },
      {
        "letter": "C",
        "body": "Iniciar alpelisib con letrozol.",
        "hint": "Inhibidor de PI3K con compañero endocrino ineficaz",
        "is_correct": false,
        "explanation": "Incorrecta. La progresión ocurrió bajo letrozol; el fármaco endocrino de cambio debe ser fulvestrant, y el triplete con inavolisib demostró superioridad específica en este escenario en INAVO120.",
        "drugs_used": [
          "Alpelisib",
          "Letrozol"
        ]
      },
      {
        "letter": "D",
        "body": "Quimioterapia de combinación con capecitabina y vinorelbina.",
        "hint": "Salto a quimioterapia citotóxica sin agotar terapia dirigida",
        "is_correct": false,
        "explanation": "Incorrecta. Con una diana molecular accionable (PIK3CA mutado), la terapia biológica combinada es de primera elección sobre la quimioterapia citotóxica.",
        "drugs_used": [
          "Capecitabina",
          "Vinorelbina"
        ]
      },
      {
        "letter": "E",
        "body": "Trastuzumab deruxtecan adyuvante.",
        "hint": "Fármaco anti-HER2 en tumor HER2 0",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es HER2 0 y no cumple criterios de HER2-low ni de líneas previas de quimioterapia requeridas para ADCs.",
        "drugs_used": [
          "Trastuzumab deruxtecan"
        ]
      }
    ],
    "rationale": "En el ensayo clínico aleatorizado de fase III INAVO120, la adición del inhibidor de PI3Kα inavolisib al tratamiento con palbociclib y fulvestrant en pacientes con enfermedad con mutación en PIK3CA resistente a inhibidores de aromatasa prolongó de forma altamente significativa la supervivencia libre de progresión (mediana de 15.0 meses vs 7.3 meses; hazard ratio para progresión o muerte 0.43; IC 95 % 0.32 a 0.59; p < 0.001).",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 3.2; NCCN Breast Cancer Guidelines v4.2026: BINV-18",
    "trial_dois": [
      "10.1056/NEJMoa2404625"
    ],
    "drug_names": [
      "Inavolisib",
      "Palbociclib",
      "Fulvestrant"
    ],
    "notes_for_reviewer": "Dato decisivo: Recaída durante letrozol con mutación PIK3CA en Tier 1; triplete fulvestrant + palbociclib + inavolisib según INAVO120.",
    "molecular_subtypes": [
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 2,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Recaída durante hormonoterapia adyuvante en Tier 2 con mutación en PIK3CA detectada: fulvestrant con inhibidor de CDK4/6",
    "vignette": "Mujer de 58 años tratada 2 años antes por cáncer de mama luminal pT2 pN1 M0 en tratamiento adyuvante con anastrozol presenta recaída ósea y ganglionar mediastínica. Se realiza biopsia ganglionar que confirma persistencia de carcinoma ductal infiltrante RE 80 %, RP 10 %, HER2 1+. El laboratorio molecular del centro reporta la presencia de una mutación en PIK3CA (H1047R). El centro dispone de fulvestrant e inhibidores de CDK4/6 (abemaciclib, palbociclib), pero no tiene acceso a inhibidores selectivos de PI3K/AKT (alpelisib, inavolisib, capivasertib). Contexto: recursos intermedios [Tier 2].",
    "vignette_data": [
      {
        "label": "Momento de recaída",
        "value": "Durante anastrozol adyuvante"
      },
      {
        "label": "Mutación",
        "value": "PIK3CA mutado (H1047R)"
      },
      {
        "label": "Disponibilidad Tier 2",
        "value": "CDK4/6 y fulvestrant disponibles; sin inhibidores PI3K/AKT"
      }
    ],
    "stem": "¿Cuál es la mejor alternativa terapéutica disponible en este entorno para optimizar la supervivencia libre de progresión?",
    "options": [
      {
        "letter": "A",
        "body": "Fulvestrant intramuscular combinado con un inhibidor de CDK4/6 (abemaciclib o palbociclib).",
        "hint": "Evidencia de MONARCH 2 y PALOMA-3 tras fallo a IA",
        "is_correct": true,
        "explanation": "Correcta. En Tier 2, donde no se dispone de inhibidores específicos de PI3K (inavolisib/alpelisib), la combinación de fulvestrant con un inhibidor de CDK4/6 (abemaciclib según MONARCH 2 o palbociclib según PALOMA-3) es la mejor terapia con beneficio comprobado en supervivencia libre de progresión y global en pacientes que progresaron a un inhibidor de aromatasa, independientemente del estado mutacional de PIK3CA.",
        "drugs_used": [
          "Fulvestrant",
          "Abemaciclib"
        ]
      },
      {
        "letter": "B",
        "body": "Iniciar quimioterapia citotóxica con paclitaxel semanal en monoterapia.",
        "hint": "Uso prematuro de quimioterapia citotóxica",
        "is_correct": false,
        "explanation": "Incorrecta. En ausencia de crisis visceral, la combinación endocrina con CDK4/6 es marcadamente superior en eficacia y calidad de vida a la quimioterapia.",
        "drugs_used": [
          "Paclitaxel"
        ]
      },
      {
        "letter": "C",
        "body": "Reintroducir tamoxifeno en monoterapia.",
        "hint": "Monoterapia subóptima tras fallo de IA",
        "is_correct": false,
        "explanation": "Incorrecta. El tamoxifeno en monoterapia ofrece bajas tasas de respuesta comparado con el doblete de fulvestrant y CDK4/6.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "D",
        "body": "Remitir a la paciente a compra privada obligatoria de alpelisib antes de iniciar cualquier tratamiento.",
        "hint": "Demora lesiva en Tier 2",
        "is_correct": false,
        "explanation": "Incorrecta. Existen alternativas plenamente efectivas y accesibles en Tier 2 (fulvestrant + CDK4/6) que no deben posponerse.",
        "drugs_used": []
      },
      {
        "letter": "E",
        "body": "Trastuzumab deruxtecan inmediato.",
        "hint": "ADC fuera de indicación",
        "is_correct": false,
        "explanation": "Incorrecta. No cumple criterios de uso de T-DXd al no haber recibido quimioterapia previa en fase metastásica.",
        "drugs_used": [
          "Trastuzumab deruxtecan"
        ]
      }
    ],
    "rationale": "En pacientes que progresan durante la terapia adyuvante con un inhibidor de aromatasa en centros sin acceso a inhibidores de la vía PI3K/AKT (Tier 2), la combinación de fulvestrant con un inhibidor de CDK4/6 como abemaciclib (MONARCH 2) o palbociclib (PALOMA-3) proporciona una supervivencia libre de progresión sustancialmente superior a la terapia endocrina sola (16.4 meses vs 9.3 meses en MONARCH 2), constituyendo la mejor opción activa.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 3.2; NCCN Breast Cancer Guidelines v4.2026: BINV-18",
    "trial_dois": [
      "10.1200/JCO.2017.73.7585",
      "10.1056/NEJMoa1505270"
    ],
    "drug_names": [
      "Fulvestrant",
      "Abemaciclib"
    ],
    "notes_for_reviewer": "Dato decisivo: Recaída durante IA con PIK3CA mutado en Tier 2; sin inhibidores de PI3K, indicar fulvestrant + CDK4/6 según MONARCH 2 / PALOMA-3.",
    "molecular_subtypes": [
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Progresión a inhibidor de aromatasa no esteroideo en Tier 3: combinación de everolimus más exemestano",
    "vignette": "Paciente de 62 años posmenopáusica con cáncer de mama metastásico RH+/HER2− con metástasis óseas y ganglionares en tratamiento de primera línea con letrozol presenta progresión radiológica con tres nuevas lesiones óseas sintomáticas y aumento de adenopatías retroperitoneales. En el hospital provincial de Tier 3 no se dispone de inhibidores de CDK4/6 ni de secuenciación génica, pero la farmacia dispone de exemestano, fulvestrant y everolimus (inhibidor de mTOR). Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Progresión",
        "value": "A letrozol de primera línea"
      },
      {
        "label": "Disponibilidad",
        "value": "Everolimus, exemestano y fulvestrant disponibles; sin CDK4/6"
      },
      {
        "label": "Perfil de seguridad",
        "value": "Sin antecedentes pulmonares, glucemia normal"
      }
    ],
    "stem": "¿Cuál es la combinación terapéutica indicada para revertir la resistencia endocrina según el ensayo fase III BOLERO-2?",
    "options": [
      {
        "letter": "A",
        "body": "Everolimus oral (10 mg/día) combinado con exemestano oral (25 mg/día), asociando profilaxis de estomatitis con enjuagues bucales de dexametasona.",
        "hint": "Ensayo BOLERO-2 de inhibición de mTOR tras fallo de IA no esteroideo",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo fase III BOLERO-2, en pacientes posmenopáusicas con cáncer de mama avanzado RH+/HER2− que progresaron a un inhibidor de aromatasa no esteroideo, la adición de everolimus a exemestano más que duplicó la supervivencia libre de progresión evaluada localmente (6.9 meses vs 2.8 meses; HR 0.43; p < 0.001) y por comité central (10.6 meses vs 4.1 meses; HR 0.36; p < 0.001).",
        "drugs_used": [
          "Everolimus",
          "Exemestano",
          "Dexametasona"
        ]
      },
      {
        "letter": "B",
        "body": "Iniciar quimioterapia citotóxica en politerapia con doxorrubicina y ciclofosfamida.",
        "hint": "Uso prematuro de quimioterapia en progresión indolente",
        "is_correct": false,
        "explanation": "Incorrecta. En progresión ósea/ganglionar sin crisis visceral, la combinación endocrina con everolimus es de elección sobre la quimioterapia intravenosa.",
        "drugs_used": [
          "Doxorrubicina",
          "Ciclofosfamida"
        ]
      },
      {
        "letter": "C",
        "body": "Aumentar la dosis de letrozol al doble (5 mg/día) y mantener el mismo esquema.",
        "hint": "Incremento de dosis de fármaco en fracaso",
        "is_correct": false,
        "explanation": "Incorrecta. El incremento de dosis de un inhibidor de aromatasa tras la progresión carece de eficacia y no vence la resistencia adquirida.",
        "drugs_used": [
          "Letrozol"
        ]
      },
      {
        "letter": "D",
        "body": "Suspender todo tratamiento sistémico y remitir a radioterapia exclusiva.",
        "hint": "Omisión de terapia sistémica en progresión metastásica",
        "is_correct": false,
        "explanation": "Incorrecta. La radioterapia trata focos óseos dolorosos aislados, pero se requiere tratamiento sistémico activo para controlar la enfermedad global.",
        "drugs_used": []
      },
      {
        "letter": "E",
        "body": "Tratar con monoterapia de tamoxifeno a dosis baja.",
        "hint": "Monoterapia de eficacia inferior al doblete de BOLERO-2",
        "is_correct": false,
        "explanation": "Incorrecta. Everolimus más exemestano demostró una prolongación de PFS sustancialmente superior a cualquier monoterapia secuencial tras fracaso a IA.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      }
    ],
    "rationale": "En el ensayo clínico de fase III BOLERO-2, la combinación de everolimus y exemestano mejoró de forma estadísticamente significativa la supervivencia libre de progresión en pacientes con cáncer de mama avanzado con receptores hormonales positivos que habían recurrido o progresado bajo inhibidores de aromatasa no esteroideos (mediana de 6.9 meses con everolimus + exemestano vs 2.8 meses con exemestano solo; hazard ratio 0.43; IC 95 % 0.35 a 0.54; p < 0.001).",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 3.2; NCCN Breast Cancer Guidelines v4.2026: BINV-18",
    "trial_dois": [
      "10.1056/NEJMoa1109653"
    ],
    "drug_names": [
      "Everolimus",
      "Exemestano"
    ],
    "notes_for_reviewer": "Dato decisivo: Progresión a IA en Tier 3 sin acceso a CDK4/6; combinación de everolimus más exemestano según ensayo BOLERO-2.",
    "molecular_subtypes": [
      "luminal_a",
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 3,
    "title": "Premenopáusica con metástasis viscerales agresivas pero sin crisis visceral: CDK4/6 frente a poliquimioterapia (RIGHT Choice)",
    "vignette": "Mujer de 42 años premenopáusica consulta por dolor abdominal leve. La tomografía muestra una masa mamaria de 4 cm y múltiples metástasis hepáticas que ocupan el 30 % del parénquima con adenopatías retroperitoneales. Las pruebas de laboratorio revelan bilirrubina total 0.9 mg/dL, AST 45 UI/L, ALT 52 UI/L, INR 1.0 y albúmina 4.1 g/dL (función hepática conservada, sin colapso orgánico ni crisis visceral). La biopsia hepática confirma carcinoma ductal RE 90 %, RP 75 %, HER2 0, Ki-67 45 %. El comité oncológico debate entre quimioterapia combinada de rescate o terapia endocrina con CDK4/6. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Carga tumoral",
        "value": "30% afectación hepática, sintomática leve"
      },
      {
        "label": "Función hepática",
        "value": "Bilirrubina 0.9 mg/dL, transaminasas mínimamente elevadas (sin crisis visceral)"
      },
      {
        "label": "Biomarcadores",
        "value": "RE 90%, RP 75%, HER2 0, Ki-67 45%"
      }
    ],
    "stem": "¿Cuál es la conducta preferida respaldada por el ensayo aleatorizado fase II RIGHT Choice?",
    "options": [
      {
        "letter": "A",
        "body": "Ribociclib combinado con terapia endocrina (inhibidor de aromatasa y análogo de GnRH); el ensayo RIGHT Choice demostró prolongar significativamente la supervivencia libre de progresión frente a poliquimioterapia combinada en pacientes premenopáusicas con enfermedad clínicamente agresiva.",
        "hint": "Evidencia comparativa directa de RIGHT Choice",
        "is_correct": true,
        "explanation": "Correcta. El ensayo aleatorizado fase II RIGHT Choice comparó cara a cara ribociclib + terapia endocrina (letrozol/anastrozol + goserelina) frente a poliquimioterapia combinada (docetaxel + capecitabina, paclitaxel + gemcitabina o capecitabina + vinorelbina) en pacientes premenopáusicas con cáncer luminal agresivo sin crisis visceral. La combinación endocrina con ribociclib prolongó de forma estadísticamente significativa la mediana de PFS a casi el doble (24.0 meses vs 12.3 meses; HR 0.54; p = 0.0007) con mucho menor toxicidad.",
        "drugs_used": [
          "Ribociclib",
          "Letrozol",
          "Goserelina"
        ]
      },
      {
        "letter": "B",
        "body": "Iniciar poliquimioterapia combinada con docetaxel más capecitabina de forma obligada por tener afectación visceral hepática.",
        "hint": "Asunción errónea de que metástasis hepática equivale a crisis visceral",
        "is_correct": false,
        "explanation": "Incorrecta. La crisis visceral se define por disfunción orgánica grave inminente (p. ej. falla hepática, hiperbilirrubinemia franca), no por la mera presencia anatómica de metástasis viscerales. RIGHT Choice demostró que la hormonoterapia con CDK4/6 supera a la quimioterapia combinada.",
        "drugs_used": [
          "Docetaxel",
          "Capecitabina"
        ]
      },
      {
        "letter": "C",
        "body": "Ooforectomía quirúrgica urgente sin tratamiento farmacológico hasta la recuperación posoperatoria.",
        "hint": "Retraso de terapia sistémica en enfermedad de rápido crecimiento",
        "is_correct": false,
        "explanation": "Incorrecta. El análogo de GnRH logra supresión hormonal médica inmediata y permite iniciar la terapia sistémica sin demoras quirúrgicas.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Tamoxifeno oral exclusivo en monoterapia.",
        "hint": "Monoterapia insuficiente en alta carga tumoral",
        "is_correct": false,
        "explanation": "Incorrecta. El tamoxifeno solo ofrece un control subóptimo frente al triplete con CDK4/6 y análogo de GnRH.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "E",
        "body": "Trastuzumab deruxtecan de entrada.",
        "hint": "ADC en tumor HER2 0 sin líneas previas",
        "is_correct": false,
        "explanation": "Incorrecta. T-DXd carece de indicación en primera línea en tumores HER2 0.",
        "drugs_used": [
          "Trastuzumab deruxtecan"
        ]
      }
    ],
    "rationale": "En el ensayo clínico aleatorizado de fase II RIGHT Choice, en pacientes pre/perimenopáusicas con cáncer de mama avanzado RH+/HER2− con características de enfermedad agresiva (crisis visceral inminente, afectación visceral sintomática o rápida progresión), ribociclib más terapia endocrina mejoró de forma estadísticamente significativa la supervivencia libre de progresión frente a poliquimioterapia combinada (24.0 meses vs 12.3 meses; HR 0.54; IC 95 % 0.36 a 0.79; p = 0.0007).",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 3.1; NCCN Breast Cancer Guidelines v4.2026: BINV-17",
    "trial_dois": [
      "10.1200/JCO.24.00144"
    ],
    "drug_names": [
      "Ribociclib",
      "Letrozol",
      "Goserelina"
    ],
    "notes_for_reviewer": "Dato decisivo: Premenopáusica con metástasis hepáticas sin crisis visceral en Tier 1; ribociclib + ET supera a poliquimioterapia según RIGHT Choice.",
    "molecular_subtypes": [
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 1,
    "competency": "biomarker_interpretation",
    "difficulty": 2,
    "title": "Progresión a inhibidor de aromatasa y CDK4/6: indicación de biopsia líquida (ctDNA) para mutaciones de ESR1",
    "vignette": "Mujer de 61 años posmenopáusica tratada durante 26 meses con letrozol y palbociclib en primera línea metastásica presenta progresión tumoral confirmada por aparición de nuevas lesiones hepáticas y óseas. El equipo médico evalúa la estrategia diagnóstica molecular para definir la segunda línea de tratamiento. La paciente prefiere evitar una nueva punción biopsia de hígado si existen alternativas no invasivas. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Tratamiento previo",
        "value": "Letrozol + Palbociclib (26 meses)"
      },
      {
        "label": "Situación clínica",
        "value": "Progresión a primera línea"
      },
      {
        "label": "Preferencia",
        "value": "Evitar procedimientos invasivos dolorosos"
      }
    ],
    "stem": "¿Cuál es la recomendación diagnóstica molecular respaldada por las guías ESMO 2026?",
    "options": [
      {
        "letter": "A",
        "body": "Solicitar biopsia líquida para análisis de ADN tumoral circulante (ctDNA) mediante NGS o PCR digital para evaluar mutaciones en ESR1 y alteraciones en PIK3CA, AKT1 y PTEN.",
        "hint": "Indicación de ctDNA tras progresión a IA + CDK4/6",
        "is_correct": true,
        "explanation": "Correcta. Las guías ESMO 2026 y NCCN recomiendan activamente la evaluación molecular tras la progresión a un inhibidor de aromatasa con CDK4/6, siendo el ctDNA (biopsia líquida) el método de elección para detectar mutaciones adquiridas en el receptor de estrógeno (ESR1), presentes en hasta el 40 % de los casos, así como mutaciones en PIK3CA, AKT1 y alteraciones en PTEN.",
        "drugs_used": []
      },
      {
        "letter": "B",
        "body": "Exigir obligatoriamente una laparoscopia diagnóstica para biopsiar la totalidad de las lesiones hepáticas.",
        "hint": "Invasividad innecesaria para biomarcadores circulantes",
        "is_correct": false,
        "explanation": "Incorrecta. La biopsia líquida por ctDNA tiene una alta sensibilidad y concordancia para la detección de mutaciones de resistencia como ESR1 sin someter a la paciente a riesgos quirúrgicos.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "No realizar ningún estudio molecular e iniciar quimioterapia empírica con ciclofosfamida oral.",
        "hint": "Omisión de biomarcadores accionables en Tier 1",
        "is_correct": false,
        "explanation": "Incorrecta. Identificar si existe mutación en ESR1 o en la vía PI3K/AKT es fundamental para seleccionar terapias dirigidas orales (elacestrant, capivasertib).",
        "drugs_used": [
          "Ciclofosfamida"
        ]
      },
      {
        "letter": "D",
        "body": "Solicitar únicamente inmunohistoquímica de PD-L1 en sangre.",
        "hint": "Biomarcador no validado en sangre para cáncer luminal",
        "is_correct": false,
        "explanation": "Incorrecta. PD-L1 no se determina en sangre ni condiciona la terapia en cáncer luminal metastásico.",
        "drugs_used": []
      },
      {
        "letter": "E",
        "body": "Reiniciar letrozol cambiando únicamente palbociclib por ribociclib sin pruebas genómicas.",
        "hint": "Uso de mismo inhibidor de aromatasa ante progresión franca",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es resistente al letrozol; continuar el mismo IA sin conocer el estado de ESR1 conduce a fallo terapéutico precoz.",
        "drugs_used": [
          "Letrozol",
          "Ribociclib"
        ]
      }
    ],
    "rationale": "Las guías clínicas internacionales (ESMO 2026 y NCCN v4.2026) establecen que tras la progresión a un inhibidor de aromatasa combinado con inhibidores de CDK4/6, se debe evaluar la presencia de mutaciones en ESR1 preferentemente mediante biopsia líquida (ctDNA en plasma), lo que permite identificar dianas terapéuticas para nuevos SERD orales como elacestrant o imlunestrant.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 3.2; NCCN Breast Cancer Guidelines v4.2026: BINV-18",
    "trial_dois": [
      "10.1200/JCO.22.00338"
    ],
    "drug_names": [],
    "notes_for_reviewer": "Dato decisivo: Progresión a IA + CDK4/6 en Tier 1; biopsia líquida (ctDNA) para detectar mutaciones de ESR1 y vía PI3K/AKT.",
    "molecular_subtypes": [
      "luminal_a",
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Segunda línea metastásica tras CDK4/6 con mutación detectada en ESR1: tratamiento con elacestrant",
    "vignette": "Mujer de 59 años tratada durante 28 meses con letrozol más ribociclib por adenocarcinoma mamario metastásico óseo y ganglionar presenta progresión radiológica ósea. La biopsia líquida por ctDNA revela una mutación patogénica en el ligando del dominio de unión de ESR1 (Y537S); no se detectan alteraciones en PIK3CA, AKT1 ni PTEN. La paciente mantiene un ECOG 0 y desea continuar con medicación oral evitando inyecciones intramusculares mensuales. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Tratamiento previo",
        "value": "Letrozol + Ribociclib (duración prolongada 28 m)"
      },
      {
        "label": "Mutación en ctDNA",
        "value": "ESR1 mutado (Y537S)"
      },
      {
        "label": "Vía PI3K/AKT",
        "value": "Salvaje (no mutada)"
      }
    ],
    "stem": "¿Cuál es la terapia oral dirigida de elección según el ensayo fase III EMERALD?",
    "options": [
      {
        "letter": "A",
        "body": "Elacestrant oral (345 mg una vez al día con alimentos) en monoterapia.",
        "hint": "SERD oral aprobado en tumores con mutación de ESR1 según EMERALD",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo fase III EMERALD, elacestrant (primer degradador selectivo del receptor de estrógeno oral aprobado) demostró una prolongación estadísticamente significativa de la supervivencia libre de progresión frente a la terapia endocrina estándar en monoterapia en pacientes con cáncer de mama avanzado RH+/HER2− portadoras de mutaciones en ESR1 previamente tratadas con inhibidores de CDK4/6 (PFS a 12 meses 26.8 % vs 8.2 %; HR 0.55; p = 0.0005), con beneficio especialmente marcado en quienes recibieron CDK4/6 durante ≥12 meses.",
        "drugs_used": [
          "Elacestrant"
        ]
      },
      {
        "letter": "B",
        "body": "Cambiar letrozol por anastrozol y continuar el mismo inhibidor de CDK4/6.",
        "hint": "Inutilidad de otro inhibidor de aromatasa en ESR1 mutado",
        "is_correct": false,
        "explanation": "Incorrecta. Las mutaciones en ESR1 confieren activación constitutiva del receptor de estrógeno independiente de ligando, haciendo a las células tumorales intrínsecamente resistentes a todos los inhibidores de aromatasa.",
        "drugs_used": [
          "Anastrozol",
          "Ribociclib"
        ]
      },
      {
        "letter": "C",
        "body": "Quimioterapia intravenosa con doxorrubicina liposomal pegilada.",
        "hint": "Quimioterapia prematura ante diana molecular específica",
        "is_correct": false,
        "explanation": "Incorrecta. Con una diana biológica accionable de ESR1 mutado y tras una respuesta prolongada a primera línea, el degradador oral elacestrant es la opción preferida antes de pasar a quimioterapia citotóxica.",
        "drugs_used": [
          "Doxorrubicina liposomal pegilada"
        ]
      },
      {
        "letter": "D",
        "body": "Monoterapia con talazoparib.",
        "hint": "PARPi en ausencia de mutación germinal de BRCA",
        "is_correct": false,
        "explanation": "Incorrecta. Talazoparib requiere la presencia demostrada de mutaciones germinales en BRCA1 o BRCA2.",
        "drugs_used": [
          "Talazoparib"
        ]
      },
      {
        "letter": "E",
        "body": "Trastuzumab en monoterapia.",
        "hint": "Terapia anti-HER2 en tumor HER2 negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es HER2 negativo y carece de sobreexpresión de HER2.",
        "drugs_used": [
          "Trastuzumab"
        ]
      }
    ],
    "rationale": "En el ensayo clínico de fase III EMERALD, en pacientes con cáncer de mama avanzado RH+/HER2− con mutaciones detectadas en ESR1 que habían progresado a terapia previa con inhibidores de CDK4/6, elacestrant redujo el riesgo de progresión o muerte en un 45 % en comparación con la terapia endocrina estándar (hazard ratio 0.55; IC 95 % 0.39 a 0.77), respaldando su uso como monoterapia de segunda línea.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 3.2; NCCN Breast Cancer Guidelines v4.2026: BINV-18",
    "trial_dois": [
      "10.1200/JCO.22.00338"
    ],
    "drug_names": [
      "Elacestrant"
    ],
    "notes_for_reviewer": "Dato decisivo: Progresión a CDK4/6 con mutación en ESR1 en Tier 1; elacestrant oral en monoterapia según ensayo EMERALD.",
    "molecular_subtypes": [
      "luminal_a",
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Progresión a CDK4/6 con alteración en la vía AKT/PTEN: fulvestrant más capivasertib",
    "vignette": "Mujer de 53 años con carcinoma luminal B metastásico en progresión a primera línea con anastrozol y palbociclib. El panel molecular por NGS en tejido tumoral reciente identifica una mutación activadora en AKT1 (E17K); no se identifican mutaciones en ESR1 ni en PIK3CA. La paciente presenta glucemia en ayunas normal (88 mg/dL) y función hepática conservada. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Progresión",
        "value": "A anastrozol + palbociclib"
      },
      {
        "label": "Alteración molecular",
        "value": "AKT1 mutado (E17K)"
      },
      {
        "label": "ESR1 / PIK3CA",
        "value": "No mutados (salvajes)"
      }
    ],
    "stem": "¿Cuál es la terapia combinada de elección respaldada por el ensayo fase III CAPItello-291?",
    "options": [
      {
        "letter": "A",
        "body": "Capivasertib oral (400 mg dos veces al día, 4 días sí / 3 días no) combinado con fulvestrant intramuscular (500 mg cada 28 días tras dosis de carga).",
        "hint": "Inhibidor pan-AKT evaluado en CAPItello-291",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo fase III CAPItello-291, en pacientes con cáncer de mama avanzado RH+/HER2− con alteraciones en la vía AKT (mutaciones en PIK3CA, AKT1 o alteraciones en PTEN) que progresaron a terapia endocrina con o sin CDK4/6, la adición de capivasertib a fulvestrant duplicó la mediana de supervivencia libre de progresión (7.3 meses con capivasertib-fulvestrant vs 3.1 meses con placebo-fulvestrant; HR 0.50; p < 0.001).",
        "drugs_used": [
          "Capivasertib",
          "Fulvestrant"
        ]
      },
      {
        "letter": "B",
        "body": "Alpelisib combinado con fulvestrant.",
        "hint": "Inhibidor específico de PI3Kα en paciente sin mutación en PIK3CA",
        "is_correct": false,
        "explanation": "Incorrecta. Alpelisib es un inhibidor selectivo de la subunidad alfa de PI3K y su eficacia en SOLAR-1 está restringida a pacientes con mutaciones en PIK3CA, careciendo de aprobación para mutaciones aisladas de AKT1.",
        "drugs_used": [
          "Alpelisib",
          "Fulvestrant"
        ]
      },
      {
        "letter": "C",
        "body": "Quimioterapia en monoterapia con capecitabina oral.",
        "hint": "Salto a quimioterapia citotóxica sin agotar vía AKT",
        "is_correct": false,
        "explanation": "Incorrecta. Ante una alteración confirmada en la vía AKT1, el doblete biológico capivasertib-fulvestrant ofrece superior control oncológico antes de iniciar citotóxicos.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "D",
        "body": "Olaparib en monoterapia.",
        "hint": "PARPi sin déficit de recombinación homóloga",
        "is_correct": false,
        "explanation": "Incorrecta. Olaparib carece de indicación en ausencia de mutación germinal en BRCA1/2.",
        "drugs_used": [
          "Olaparib"
        ]
      },
      {
        "letter": "E",
        "body": "Anastrozol en monoterapia a dosis doble.",
        "hint": "Reexposición a fármaco en progresión",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor ya progresó bajo anastrozol y continuar el mismo agente carece de respaldo.",
        "drugs_used": [
          "Anastrozol"
        ]
      }
    ],
    "rationale": "En el ensayo clínico de fase III CAPItello-291, en el subgrupo de pacientes con cáncer de mama avanzado RH+/HER2− con tumores que presentaban alteraciones en la vía AKT (PIK3CA, AKT1 o PTEN), la adición del inhibidor pan-AKT capivasertib a fulvestrant redujo el riesgo de progresión o muerte en un 50 % en comparación con placebo más fulvestrant (mediana de 7.3 meses vs 3.1 meses; hazard ratio 0.50; IC 95 % 0.38 a 0.65; p < 0.001).",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 3.2; NCCN Breast Cancer Guidelines v4.2026: BINV-18",
    "trial_dois": [
      "10.1056/NEJMoa2214131"
    ],
    "drug_names": [
      "Capivasertib",
      "Fulvestrant"
    ],
    "notes_for_reviewer": "Dato decisivo: Progresión a CDK4/6 con mutación en AKT1 en Tier 1; fulvestrant + capivasertib según ensayo CAPItello-291.",
    "molecular_subtypes": [
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 2,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Progresión a CDK4/6 en Tier 2 con mutación en PIK3CA: empleo de everolimus más exemestano",
    "vignette": "Paciente de 65 años posmenopáusica con cáncer de mama metastásico RH+/HER2− con metástasis óseas y pleurales en progresión a letrozol y ribociclib. El estudio molecular por biopsia líquida confirma mutación patogénica en PIK3CA (E542K). En el hospital de Tier 2 se cuenta con everolimus, exemestano, fulvestrant y quimioterapia citotóxica, pero el sistema no financia inhibidores de PI3K (alpelisib, inavolisib) ni inhibidores de AKT (capivasertib). Contexto: recursos intermedios [Tier 2].",
    "vignette_data": [
      {
        "label": "Progresión",
        "value": "A Letrozol + Ribociclib"
      },
      {
        "label": "Mutación",
        "value": "PIK3CA mutado (E542K)"
      },
      {
        "label": "Disponibilidad Tier 2",
        "value": "Everolimus disponible; sin alpelisib ni capivasertib"
      }
    ],
    "stem": "¿Cuál es la terapia oral combinada de segunda línea más adecuada disponible en este centro?",
    "options": [
      {
        "letter": "A",
        "body": "Everolimus oral (10 mg/día) combinado con exemestano oral (25 mg/día) o fulvestrant intramuscular.",
        "hint": "Inhibición de la vía downstream mTOR con fármaco disponible en Tier 2",
        "is_correct": true,
        "explanation": "Correcta. Everolimus es un inhibidor de mTOR (complejo efector downstream de la vía PI3K/AKT). En centros de Tier 2 donde no se dispone de inhibidores específicos de PI3K/AKT, la combinación de everolimus con terapia endocrina (exemestano según BOLERO-2 o fulvestrant) es la opción con mayor nivel de evidencia para bloquear la hiperactivación de esta vía oncogénica tras progresión a CDK4/6.",
        "drugs_used": [
          "Everolimus",
          "Exemestano"
        ]
      },
      {
        "letter": "B",
        "body": "Suspender el tratamiento activo y derivar a cuidados paliativos exclusivos.",
        "hint": "Nihilismo terapéutico inapropiado",
        "is_correct": false,
        "explanation": "Incorrecta. La paciente mantiene un buen estado funcional y existen alternativas activas disponibles en Tier 2 que prolongan la supervivencia libre de progresión.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Iniciar quimioterapia citotóxica intravenosa con antraciclinas en dosis altas.",
        "hint": "Toxicidad innecesaria habiendo opciones endocrinas disponibles",
        "is_correct": false,
        "explanation": "Incorrecta. En ausencia de crisis visceral, la combinación de everolimus y terapia endocrina ofrece un prolongado control tumoral sin toxicidad medular limitante.",
        "drugs_used": [
          "Doxorrubicina"
        ]
      },
      {
        "letter": "D",
        "body": "Tratar con monoterapia de tamoxifeno.",
        "hint": "Eficacia marginal en enfermedad resistente a IA y CDK4/6",
        "is_correct": false,
        "explanation": "Incorrecta. El tamoxifeno en monoterapia tras CDK4/6 rinde medianas de supervivencia libre de progresión inferiores a 2-3 meses.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "E",
        "body": "Reiniciar el mismo esquema previo de letrozol y ribociclib.",
        "hint": "Retratamiento sin cambio biológico tras progresión",
        "is_correct": false,
        "explanation": "Incorrecta. La reintroducción del mismo tratamiento ante progresión evidente es ineficaz.",
        "drugs_used": [
          "Letrozol",
          "Ribociclib"
        ]
      }
    ],
    "rationale": "En entornos de recursos intermedios (Tier 2) sin disponibilidad de inhibidores específicos de PI3K (alpelisib) o AKT (capivasertib), la inhibición del efector distal de la vía mediante el inhibidor de mTOR everolimus asociado a un socio endocrino (exemestano o fulvestrant) representa la estrategia de elección avalada por las guías ESMO para pacientes con mutaciones en PIK3CA tras fracaso a CDK4/6.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 3.2; NCCN Breast Cancer Guidelines v4.2026: BINV-18",
    "trial_dois": [
      "10.1056/NEJMoa1109653"
    ],
    "drug_names": [
      "Everolimus",
      "Exemestano"
    ],
    "notes_for_reviewer": "Dato decisivo: Progresión a CDK4/6 con mutación en PIK3CA en Tier 2; sin alpelisib/capivasertib, indicar everolimus + exemestano según BOLERO-2.",
    "molecular_subtypes": [
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Metastásico RH+/HER2− con mutación germinal en BRCA2: terapia dirigida con olaparib (OlympiAD)",
    "vignette": "Paciente de 48 años premenopáusica con cáncer de mama metastásico RH+/HER2− portadora de una variante patogénica germinal en BRCA2 (c.5946delT) tratada previamente con supresión ovárica, letrozol y palbociclib en primera línea y fulvestrant en segunda línea. Presenta progresión con dolor óseo y nuevas lesiones hepáticas milimétricas. Conserva excelente estado general (ECOG 0) y función hematopoyética normal (Hb 12.1 g/dL, plaquetas 210.000/mm3). Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Mutación germinal",
        "value": "BRCA2 patogénica confirmada"
      },
      {
        "label": "Líneas previas",
        "value": "Progresión a 2 líneas endocrinas previas con CDK4/6"
      },
      {
        "label": "Subtipo",
        "value": "RH+/HER2− (RE 70%, RP 60%, HER2 0)"
      }
    ],
    "stem": "¿Cuál es la terapia oral de elección respaldada por el ensayo fase III OlympiAD frente a quimioterapia estándar?",
    "options": [
      {
        "letter": "A",
        "body": "Olaparib oral (300 mg dos veces al día en comprimidos) en monoterapia.",
        "hint": "Inhibidor de PARP con superioridad probada en OlympiAD",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo fase III OlympiAD, en pacientes con cáncer de mama metastásico HER2 negativo y mutación patogénica germinal en BRCA1 o BRCA2 previamente tratados con quimioterapia o terapia endocrina, la monoterapia con el inhibidor de PARP olaparib demostró una prolongación estadísticamente significativa de la supervivencia libre de progresión frente a la quimioterapia estándar a elección del investigador (7.0 meses vs 4.2 meses; HR para progresión o muerte 0.58; p < 0.001) con menor toxicidad.",
        "drugs_used": [
          "Olaparib"
        ]
      },
      {
        "letter": "B",
        "body": "Quimioterapia intravenosa con doxorrubicina y ciclofosfamida.",
        "hint": "Quimioterapia convencional frente a PARPi en mutación de BRCA",
        "is_correct": false,
        "explanation": "Incorrecta. El ensayo OlympiAD demostró la superioridad en eficacia, calidad de vida y supervivencia libre de progresión de olaparib sobre la quimioterapia estándar.",
        "drugs_used": [
          "Doxorrubicina",
          "Ciclofosfamida"
        ]
      },
      {
        "letter": "C",
        "body": "Monoterapia con tamoxifeno oral.",
        "hint": "Hormonoterapia en tumor resistente a dos líneas endocrinas",
        "is_correct": false,
        "explanation": "Incorrecta. La paciente ya agotó letrozol y fulvestrant con progresión; la hormonoterapia convencional tiene probabilidad mínima de respuesta.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "D",
        "body": "Trastuzumab en monoterapia.",
        "hint": "Terapia biológica dirigida sin receptor diana",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es HER2 0; los anticuerpos monoclonales anti-HER2 carecen de actividad.",
        "drugs_used": [
          "Trastuzumab"
        ]
      },
      {
        "letter": "E",
        "body": "Inmunoterapia con pembrolizumab en monoterapia.",
        "hint": "Inmunoterapia en tumor luminal sin inestabilidad de microsatélites",
        "is_correct": false,
        "explanation": "Incorrecta. Pembrolizumab en monoterapia carece de indicación en cáncer de mama luminal sin inestabilidad de microsatélites.",
        "drugs_used": [
          "Pembrolizumab"
        ]
      }
    ],
    "rationale": "En el ensayo clínico aleatorizado de fase III OlympiAD, los pacientes con cáncer de mama metastásico HER2 negativo y mutación germinal en BRCA que recibieron olaparib en monoterapia presentaron una mediana de supervivencia libre de progresión significativamente mayor que aquellos asignados a quimioterapia estándar (7.0 meses vs 4.2 meses; hazard ratio para progresión o muerte 0.58; IC 95 % 0.43 a 0.80; p < 0.001) y una tasa de respuesta del 59.9 % vs 28.8 %.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 3.2; NCCN Breast Cancer Guidelines v4.2026: BINV-18",
    "trial_dois": [
      "10.1056/NEJMoa1706450"
    ],
    "drug_names": [
      "Olaparib"
    ],
    "notes_for_reviewer": "Dato decisivo: Metastásico RH+/HER2− con mutación en gBRCA2 en Tier 1; olaparib en monoterapia según ensayo OlympiAD.",
    "molecular_subtypes": [
      "luminal_a",
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 2,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Metastásico con mutación germinal en BRCA1/2 en Tier 2: terapia dirigida con talazoparib (EMBRACA)",
    "vignette": "Mujer de 51 años con adenocarcinoma ductal infiltrante metastásico RH+/HER2− (RE 60 %, RP 40 %, HER2 0) portadora confirmada de mutación patogénica en BRCA1 presenta progresión tumoral tras recibir dos líneas endocrinas previas con inhibidores de ciclinas. El hospital cuenta con cobertura de inhibidores de PARP orales (talazoparib, olaparib) y quimioterapias estándar citotóxicas. Contexto: recursos intermedios [Tier 2].",
    "vignette_data": [
      {
        "label": "Mutación",
        "value": "BRCA1 patogénica germinal"
      },
      {
        "label": "Disponibilidad Tier 2",
        "value": "PARPi (talazoparib/olaparib) disponibles"
      },
      {
        "label": "Líneas previas",
        "value": "Resistente a terapia endocrina"
      }
    ],
    "stem": "¿Cuál es el inhibidor de PARP y su evidencia pivotal según el ensayo fase III EMBRACA?",
    "options": [
      {
        "letter": "A",
        "body": "Talazoparib oral (1 mg una vez al día en monoterapia); el ensayo EMBRACA demostró superioridad significativa en supervivencia libre de progresión frente a quimioterapia estándar.",
        "hint": "Evidencia del ensayo EMBRACA con talazoparib",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo fase III EMBRACA, en pacientes con cáncer de mama avanzado y mutación patogénica germinal en BRCA1/2, talazoparib en monoterapia prolongó significativamente la supervivencia libre de progresión frente a quimioterapia estándar (8.6 meses vs 5.6 meses; HR 0.54; p < 0.001) con una tasa de respuesta objetiva del 62.6 % vs 27.2 %.",
        "drugs_used": [
          "Talazoparib"
        ]
      },
      {
        "letter": "B",
        "body": "Quimioterapia combinada con cisplatino más gemcitabina de entrada.",
        "hint": "Uso de poliquimioterapia intravenosa cuando hay PARPi disponible",
        "is_correct": false,
        "explanation": "Incorrecta. Disponiendo de talazoparib en Tier 2, la terapia oral dirigida con PARPi es preferida sobre la quimioterapia intravenosa por mayor PFS y preservación de la calidad de vida.",
        "drugs_used": [
          "Cisplatino",
          "Gemcitabina"
        ]
      },
      {
        "letter": "C",
        "body": "Hormonoterapia con anastrozol en monoterapia.",
        "hint": "Fármaco hormonal sin actividad tras resistencia previa",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor ya progresó a terapias endocrinas múltiples previas.",
        "drugs_used": [
          "Anastrozol"
        ]
      },
      {
        "letter": "D",
        "body": "Trastuzumab deruxtecan de entrada.",
        "hint": "ADC en tumor HER2 0",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es HER2 0 (no HER2-low) y en Tier 2 los anticuerpos conjugados no están disponibles.",
        "drugs_used": [
          "Trastuzumab deruxtecan"
        ]
      },
      {
        "letter": "E",
        "body": "Observación y analgesia paliativa sin tratamiento activo.",
        "hint": "Omisión terapéutica en paciente con diana accionable",
        "is_correct": false,
        "explanation": "Incorrecta. La presencia de mutación en BRCA ofrece una diana terapéutica extraordinariamente sensible a inhibidores de PARP.",
        "drugs_used": []
      }
    ],
    "rationale": "En el ensayo clínico fase III EMBRACA, en pacientes con cáncer de mama avanzado portadoras de mutaciones germinales en BRCA1 o BRCA2, el inhibidor de PARP talazoparib demostró una prolongación estadísticamente significativa de la supervivencia libre de progresión en comparación con la quimioterapia estándar (mediana de 8.6 meses vs 5.6 meses; hazard ratio para progresión o muerte 0.54; IC 95 % 0.41 a 0.71; p < 0.001).",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 3.2; NCCN Breast Cancer Guidelines v4.2026: BINV-18",
    "trial_dois": [
      "10.1056/NEJMoa1802905"
    ],
    "drug_names": [
      "Talazoparib"
    ],
    "notes_for_reviewer": "Dato decisivo: Metastásico RH+/HER2− con mutación en gBRCA1 en Tier 2; talazoparib en monoterapia según ensayo EMBRACA.",
    "molecular_subtypes": [
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Cáncer metastásico RH+/HER2− con expresión HER2-low tras quimioterapia previa: trastuzumab deruxtecan",
    "vignette": "Mujer de 57 años con cáncer de mama luminal metastásico refractario a dos líneas endocrinas previas con CDK4/6 y tratada posteriormente con una línea de quimioterapia basada en paclitaxel presenta progresión de metástasis hepáticas. La reevaluación inmunohistoquímica confirma receptores de estrógeno 40 %, RP 0 % y expresión HER2 débil e incompleta (IHC 1+, HER2-low). La paciente mantiene ECOG 1 y función pulmonar normal. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Expresión de HER2",
        "value": "IHC 1+ (HER2-low)"
      },
      {
        "label": "Líneas previas",
        "value": "2 líneas endocrinas + 1 línea de quimioterapia (paclitaxel)"
      },
      {
        "label": "Subtipo biológico",
        "value": "RH+/HER2-low avanzado"
      }
    ],
    "stem": "¿Cuál es el anticuerpo conjugado de elección respaldado por ganancia en supervivencia global según el ensayo DESTINY-Breast04?",
    "options": [
      {
        "letter": "A",
        "body": "Trastuzumab deruxtecan intravenoso (5.4 mg/kg cada 3 semanas) en monoterapia.",
        "hint": "Evidencia de DESTINY-Breast04 en cohorte RH+ HER2-low",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo fase III DESTINY-Breast04, en pacientes con cáncer de mama metastásico HER2-low (IHC 1+ o IHC 2+/ISH negativo) tratadas previamente con quimioterapia, trastuzumab deruxtecan demostró una superioridad categórica frente a la quimioterapia a elección del médico en la cohorte con receptores hormonales positivos, tanto en supervivencia libre de progresión (10.1 meses vs 5.4 meses; HR 0.51; p < 0.001) como en supervivencia global (23.9 meses vs 17.5 meses; HR 0.64; p = 0.003).",
        "drugs_used": [
          "Trastuzumab deruxtecan"
        ]
      },
      {
        "letter": "B",
        "body": "Trastuzumab convencional combinado con paclitaxel semanal.",
        "hint": "Uso de anticuerpo desnudo en HER2-low",
        "is_correct": false,
        "explanation": "Incorrecta. El trastuzumab desnudo carece de eficacia en tumores HER2-low (no sobreexpresados); el beneficio de T-DXd deriva de la alta carga y efecto bystander de su derivado de exatecan.",
        "drugs_used": [
          "Trastuzumab",
          "Paclitaxel"
        ]
      },
      {
        "letter": "C",
        "body": "Reintroducir letrozol en monoterapia.",
        "hint": "Reexposición a terapia endocrina agotada",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor ya demostró resistencia endocrina y progresión a quimioterapia.",
        "drugs_used": [
          "Letrozol"
        ]
      },
      {
        "letter": "D",
        "body": "Monoterapia con bevacizumab.",
        "hint": "Antiangiogénico sin beneficio en supervivencia global",
        "is_correct": false,
        "explanation": "Incorrecta. Bevacizumab en monoterapia no tiene indicación ni beneficio en supervivencia en cáncer de mama metastásico.",
        "drugs_used": [
          "Bevacizumab"
        ]
      },
      {
        "letter": "E",
        "body": "Observación y suspensión de todo tratamiento antitumoral.",
        "hint": "Abandono terapéutico en ECOG 1",
        "is_correct": false,
        "explanation": "Incorrecta. T-DXd ofrece una opción terapéutica de alta eficacia que prolonga la supervivencia de forma sustancial.",
        "drugs_used": []
      }
    ],
    "rationale": "En el ensayo clínico de fase III DESTINY-Breast04, entre las pacientes con cáncer de mama metastásico con receptores hormonales positivos y expresión baja de HER2 (HER2-low) tratadas previamente, la mediana de supervivencia libre de progresión fue significativamente superior con trastuzumab deruxtecan que con la quimioterapia estándar (10.1 meses vs 5.4 meses; hazard ratio para progresión o muerte 0.51; p < 0.001), y la mediana de supervivencia global fue de 23.9 meses frente a 17.5 meses (hazard ratio para muerte 0.64; p = 0.003).",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 3.3; NCCN Breast Cancer Guidelines v4.2026: BINV-19",
    "trial_dois": [
      "10.1056/NEJMoa2203690"
    ],
    "drug_names": [
      "Trastuzumab deruxtecan"
    ],
    "notes_for_reviewer": "Dato decisivo: Metastásico RH+/HER2-low tras quimioterapia previa en Tier 1; T-DXd preferido con beneficio en PFS y OS según DESTINY-Breast04.",
    "molecular_subtypes": [
      "luminal_a",
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Metastásico RH+/HER2− politratado tras quimioterapia y endocrinoterapia: sacituzumab govitecan",
    "vignette": "Mujer de 55 años con cáncer de mama RH+/HER2 negativo estricto (HER2 0) politratado, que ha progresado sucesivamente a dos líneas endocrinas con CDK4/6, paclitaxel semanal y capecitabina oral. La paciente mantiene un buen estado general (ECOG 1) con función hematopoyética y renal conservadas, y consulta sobre opciones con anticuerpos dirigidos. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Estado HER2",
        "value": "HER2 0 (no amplificado, no low)"
      },
      {
        "label": "Líneas previas",
        "value": "2 endocrinas + 2 quimioterapias (taxano y capecitabina)"
      },
      {
        "label": "Estado funcional",
        "value": "ECOG 1"
      }
    ],
    "stem": "¿Cuál es el anticuerpo conjugado dirigido contra Trop-2 indicado según el ensayo fase III TROPiCS-02?",
    "options": [
      {
        "letter": "A",
        "body": "Sacituzumab govitecan intravenoso (10 mg/kg los días 1 y 8 de cada ciclo de 21 días) en monoterapia.",
        "hint": "Anti-Trop-2 evaluado en TROPiCS-02 en cáncer luminal resistente",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo fase III TROPiCS-02, en pacientes con cáncer de mama avanzado RH+/HER2− endocrino-resistente que habían recibido al menos dos líneas de quimioterapia previa, el anticuerpo conjugado anti-Trop-2 sacituzumab govitecan demostró una prolongación estadísticamente significativa de la supervivencia libre de progresión (5.5 meses vs 4.0 meses; HR 0.66; p = 0.0003) y de la supervivencia global (14.4 meses vs 11.2 meses; HR 0.79; p = 0.020) frente a quimioterapia estándar.",
        "drugs_used": [
          "Sacituzumab govitecan"
        ]
      },
      {
        "letter": "B",
        "body": "Trastuzumab deruxtecan en monoterapia.",
        "hint": "Fármaco dirigido contra HER2 en tumor con IHC 0 estricto",
        "is_correct": false,
        "explanation": "Incorrecta. El ensayo DESTINY-Breast04 exigía expresión de HER2 IHC 1+ o IHC 2+/ISH-; en tumores con expresión nula HER2 0, sacituzumab govitecan (anti-Trop-2) es el ADC indicado tras fallo a quimioterapias previas.",
        "drugs_used": [
          "Trastuzumab deruxtecan"
        ]
      },
      {
        "letter": "C",
        "body": "Reintroducir inhibidores de aromatasa combinados con tamoxifeno.",
        "hint": "Doble bloqueo estrogénico ineficaz",
        "is_correct": false,
        "explanation": "Incorrecta. La combinación de dos moduladores hormonales no revierte la resistencia endocrina demostrada.",
        "drugs_used": [
          "Letrozol",
          "Tamoxifeno"
        ]
      },
      {
        "letter": "D",
        "body": "Pembrolizumab en combinación con quimioterapia.",
        "hint": "Inmunoterapia sin beneficio en ensayo KEYNOTE-B49 para RH+",
        "is_correct": false,
        "explanation": "Incorrecta. En cáncer de mama RH+/HER2− metastásico, la adición de pembrolizumab a la quimioterapia (KEYNOTE-B49) no demostró mejoría en supervivencia global (HR 1.04) y no está aprobada.",
        "drugs_used": [
          "Pembrolizumab"
        ]
      },
      {
        "letter": "E",
        "body": "Tratamiento exclusivo con bisfosfonatos sin agente antineoplásico.",
        "hint": "Omisión de terapia activa en paciente candidata a tratamiento",
        "is_correct": false,
        "explanation": "Incorrecta. La paciente es candidata a tratamiento activo con ganancia demostrada en supervivencia.",
        "drugs_used": [
          "Ácido zoledrónico"
        ]
      }
    ],
    "rationale": "En el ensayo clínico de fase III TROPiCS-02, en pacientes con cáncer de mama avanzado RH+/HER2− previamente tratadas con terapia endocrina, inhibidores de CDK4/6 y al menos dos líneas de quimioterapia metastásica, sacituzumab govitecan mejoró significativamente la supervivencia libre de progresión (mediana de 5.5 meses vs 4.0 meses; HR 0.66; IC 95 % 0.53 a 0.83; p = 0.0003) y la supervivencia global frente a la quimioterapia a elección del médico (14.4 meses vs 11.2 meses; HR 0.79; IC 95 % 0.65 a 0.96; p = 0.02).",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 3.3; NCCN Breast Cancer Guidelines v4.2026: BINV-19",
    "trial_dois": [
      "10.1200/JCO.22.01002"
    ],
    "drug_names": [
      "Sacituzumab govitecan"
    ],
    "notes_for_reviewer": "Dato decisivo: Metastásico RH+/HER2 0 politratado tras quimioterapia en Tier 1; sacituzumab govitecan preferido según ensayo TROPiCS-02.",
    "molecular_subtypes": [
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Agotamiento de líneas hormonales en Tier 3: selección de quimioterapia secuencial en monoterapia",
    "vignette": "Mujer de 66 años con cáncer de mama metastásico RH+/HER2− (RE 80 %, HER2 0) en progresión objetiva tras haber recibido consecutivamente anastrozol, fulvestrant y everolimus con exemestano. Presenta progresión sintomática con dolor óseo y nuevas metástasis hepáticas sin colapso orgánico (ECOG 1, bilirrubina normal). En el hospital de recursos limitados no existen anticuerpos conjugados ni inhibidores de ciclinas, pero se dispone de capecitabina oral, paclitaxel, doxorrubicina, eribulina y vinorelbina. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Situación",
        "value": "Resistencia endocrina múltiple"
      },
      {
        "label": "Disponibilidad Tier 3",
        "value": "Quimioterapia clásica y oral disponible; sin ADCs"
      },
      {
        "label": "Estado general",
        "value": "ECOG 1, sin crisis visceral"
      }
    ],
    "stem": "¿Cuál es el principio terapéutico de elección respecto al uso de quimioterapia según las guías internacionales?",
    "options": [
      {
        "letter": "A",
        "body": "Quimioterapia secuencial en monoterapia con capecitabina oral (o un taxano semanal), reservando las poliquimioterapias combinadas para situaciones de crisis visceral.",
        "hint": "Principio universal de quimioterapia secuencial en monoterapia",
        "is_correct": true,
        "explanation": "Correcta. En cáncer de mama metastásico RH+/HER2− tras agotamiento de la hormonoterapia, las guías internacionales (ESMO y NCCN) establecen que la quimioterapia debe administrarse de forma secuencial en monoterapia (p. ej. capecitabina oral o paclitaxel semanal). Las combinaciones citotóxicas incrementan la toxicidad sin demostrar ganancia en supervivencia global, reservándose exclusivamente para crisis viscerales agudas.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "B",
        "body": "Poliquimioterapia triple intravenosa con doxorrubicina, paclitaxel y ciclofosfamida.",
        "hint": "Toxicidad masiva sin beneficio en supervivencia global",
        "is_correct": false,
        "explanation": "Incorrecta. Las combinaciones triples citotóxicas conllevan toxicidad inaceptable y no ofrecen ventajas en supervivencia frente a agentes secuenciales en monoterapia.",
        "drugs_used": [
          "Doxorrubicina",
          "Paclitaxel",
          "Ciclofosfamida"
        ]
      },
      {
        "letter": "C",
        "body": "Reiniciar letrozol en monoterapia.",
        "hint": "Uso de fármaco previamente fracasado",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor ya demostró resistencia a anastrozol y exemestano; repetir inhibidores de aromatasa es inútil.",
        "drugs_used": [
          "Letrozol"
        ]
      },
      {
        "letter": "D",
        "body": "Tratar con tamoxifeno 10 mg al día.",
        "hint": "Terapia ineficaz tras progresión múltiple",
        "is_correct": false,
        "explanation": "Incorrecta. Se requiere el paso a quimioterapia citotóxica activa para frenar la progresión visceral.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "E",
        "body": "Derivar exclusivamente a cuidados terminales sin ofrecer quimioterapia.",
        "hint": "Nihilismo terapéutico en paciente ECOG 1",
        "is_correct": false,
        "explanation": "Incorrecta. La paciente mantiene un buen estado funcional y la capecitabina oral ofrece tasas de respuesta y control clínico con baja toxicidad.",
        "drugs_used": []
      }
    ],
    "rationale": "El consenso clínico internacional (guías de la 6th ESO-ESMO International Consensus Guidelines for Advanced Breast Cancer [ABC6] y ESMO 2026) dictamina que la quimioterapia para el cáncer de mama metastásico luminal tras fracaso endocrino debe ser secuencial en monoterapia (iniciando preferentemente con capecitabina o taxanos semanales), dado que no existe beneficio demostrado de las poliquimioterapias sobre la supervivencia global y estas provocan significativamente mayor toxicidad.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 3.3; NCCN Breast Cancer Guidelines v4.2026: BINV-19",
    "trial_dois": [
      "10.1056/NEJMoa1109653"
    ],
    "drug_names": [
      "Capecitabina"
    ],
    "notes_for_reviewer": "Dato decisivo: Progresión endocrina múltiple en Tier 3; principio de quimioterapia secuencial en monoterapia (capecitabina o taxano) sin combinación citotóxica.",
    "molecular_subtypes": [
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 1,
    "competency": "adverse_event_management",
    "difficulty": 2,
    "title": "Manejo de toxicidad por ribociclib: prolongación del intervalo QTc en electrocardiograma de control",
    "vignette": "Mujer de 62 años en tratamiento de primera línea con letrozol y ribociclib (600 mg/día) acude al control del día 14 del ciclo 1. El electrocardiograma basal mostraba un QTc de 415 ms. El electrocardiograma actual revela un intervalo QTc corregido por Fridericia (QTcF) de 488 ms (prolongación de grado 2, >480 ms a <500 ms). La paciente se encuentra totalmente asintomática, sin síncope ni palpitaciones. El ionograma reporta potasio 3.5 mEq/L (límite bajo) y magnesio 1.7 mg/dL. Se constata que inició recientemente tratamiento con ciprofloxacino por infección urinaria. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Fármaco",
        "value": "Ribociclib (ciclo 1, día 14)"
      },
      {
        "label": "Electrocardiograma",
        "value": "QTcF 488 ms (basal 415 ms)"
      },
      {
        "label": "Factores concomitantes",
        "value": "Ciprofloxacino reciente, potasio 3.5 mEq/L"
      }
    ],
    "stem": "¿Cuál es la conducta terapéutica correcta para el manejo de esta prolongación del intervalo QTcF?",
    "options": [
      {
        "letter": "A",
        "body": "Interrumpir temporalmente ribociclib, suspender el ciprofloxacino sustituyéndolo por un antibiótico que no prolongue el QT, corregir electrolitos (potasio y magnesio), y reanudar ribociclib a 400 mg/día (o al mismo nivel si se atribuye enteramente al fármaco concomitante) una vez que el QTcF descienda a <481 ms.",
        "hint": "Regla de manejo de QTc grado 2 según ficha técnica de ribociclib",
        "is_correct": true,
        "explanation": "Correcta. De acuerdo con la ficha técnica y las guías clínicas de ribociclib, si el QTcF se prolonga a >480 ms (grado 2), se debe interrumpir la dosis de ribociclib, retirar medicaciones concomitantes que prolonguen el QT (como fluoroquinolonas), corregir alteraciones iónicas y repetir el ECG; si el QTcF se resuelve a <481 ms, se reanuda el tratamiento con reducción de dosis a 400 mg/día (o a la misma dosis si la causa extrínseca se corrigió totalmente).",
        "drugs_used": [
          "Ribociclib"
        ]
      },
      {
        "letter": "B",
        "body": "Continuar ribociclib a dosis plena de 600 mg/día sin modificaciones al no haber alcanzado los 500 ms.",
        "hint": "Riesgo de torsades de pointes por no intervenir",
        "is_correct": false,
        "explanation": "Incorrecta. Ignorar una prolongación a 488 ms en presencia de factores de riesgo adicionales expone a arritmias ventriculares graves.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Suspender permanentemente y de por vida el ribociclib y todos los inhibidores de CDK4/6 de forma irreversible.",
        "hint": "Suspensión definitiva prematura",
        "is_correct": false,
        "explanation": "Incorrecta. La discontinuación permanente se reserva para prolongación de QTcF ≥500 ms en más de una ocasión o arritmias tipo torsade de pointes; el grado 2 se maneja con ajuste de dosis.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Implantar un marcapasos cardíaco profiláctico urgente.",
        "hint": "Procedimiento invasivo desproporcionado",
        "is_correct": false,
        "explanation": "Incorrecta. El manejo es farmacológico y metabólico.",
        "drugs_used": []
      },
      {
        "letter": "E",
        "body": "Suspender el letrozol y mantener el ribociclib a 600 mg/día.",
        "hint": "Retiro del fármaco equivocado",
        "is_correct": false,
        "explanation": "Incorrecta. El fármaco responsable de la prolongación del QT es el ribociclib, no el inhibidor de aromatasa.",
        "drugs_used": [
          "Letrozol"
        ]
      }
    ],
    "rationale": "El ribociclib puede inducir prolongación dosis-dependiente del intervalo QTcF. La ficha técnica aprobada por FDA/EMA y las guías de ASCO/ESMO estipulan que ante un QTcF de 481 a 499 ms (grado 2), se debe interrumpir la dosis, subsanar factores predisponentes (fármacos concomitantes, hipopotasemia, hipomagnesemia) y, tras la normalización a <481 ms, reiniciar al siguiente nivel de dosis reducido (400 mg/día).",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 3.1; Ficha técnica de Ribociclib EMA/FDA",
    "trial_dois": [
      "10.1056/NEJMoa2114663"
    ],
    "drug_names": [
      "Ribociclib"
    ],
    "notes_for_reviewer": "Dato decisivo: QTcF 488 ms por ribociclib en Tier 1; suspender temporalmente, corregir electrolitos e interacciones, y reanudar tras QTcF <481 ms.",
    "molecular_subtypes": [
      "luminal_a",
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 2,
    "competency": "adverse_event_management",
    "difficulty": 1,
    "title": "Manejo de toxicidad por abemaciclib: diarrea aguda grado 2 e inicio precoz de loperamida",
    "vignette": "Paciente de 54 años con cáncer de mama metastásico RH+/HER2− inició tratamiento con fulvestrant y abemaciclib (150 mg cada 12 horas). Al 6.º día de tratamiento presenta diarrea con 5 deposiciones líquidas al día (aumento de 4 sobre su ritmo basal habitual, grado 2 según CTCAE), acompañada de retortijones cólicos leves. No presenta fiebre, mareo ni signos de deshidratación. Contexto: recursos intermedios [Tier 2].",
    "vignette_data": [
      {
        "label": "Fármaco",
        "value": "Abemaciclib (ciclo 1, día 6)"
      },
      {
        "label": "Síntomas",
        "value": "5 deposiciones/día líquidas (Grado 2 CTCAE)"
      },
      {
        "label": "Estado hidroelectrolítico",
        "value": "Normohidratada, sin fiebre"
      }
    ],
    "stem": "¿Cuál es la indicación inmediata para el control de la diarrea asociada a abemaciclib?",
    "options": [
      {
        "letter": "A",
        "body": "Iniciar loperamida al primer signo de heces blandas (4 mg de carga seguidos de 2 mg tras cada deposición diarreica), hidratación oral abundante y, si la diarrea grado 2 no se resuelve en 24 horas, suspender temporalmente abemaciclib hasta alcanzar grado ≤1.",
        "hint": "Algoritmo específico de manejo proactivo de diarrea por abemaciclib",
        "is_correct": true,
        "explanation": "Correcta. La diarrea es el evento adverso más frecuente de abemaciclib (más del 80 % de los pacientes, habitualmente en el primer ciclo). Las guías y la ficha técnica recomiendan educar a la paciente para iniciar loperamida al primer síntoma (4 mg iniciales luego 2 mg por deposición) y abundante ingesta de líquidos; si persiste en grado 2 a pesar de loperamida, se suspende abemaciclib hasta resolución a grado 0-1, reanudando con o sin reducción de dosis según la duración.",
        "drugs_used": [
          "Abemaciclib",
          "Loperamida"
        ]
      },
      {
        "letter": "B",
        "body": "Suspender permanentemente abemaciclib sin intentar tratamiento antidiarreico.",
        "hint": "Retiro prematuro de fármaco de alta eficacia",
        "is_correct": false,
        "explanation": "Incorrecta. La diarrea por abemaciclib suele ser transitoria y se maneja con éxito en la inmensa mayoría de los casos mediante loperamida y ajustes de dosis.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Administrar antibióticos de amplio espectro por vía intravenosa de forma empírica.",
        "hint": "Uso inadecuado de antimicrobianos en diarrea no infecciosa",
        "is_correct": false,
        "explanation": "Incorrecta. El mecanismo de la diarrea es farmacodinámico sobre el enterocito por inhibición de CDK4/6, no infeccioso.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Aumentar la dosis de abemaciclib a 200 mg cada 12 horas para sobrepasar la tolerancia intestinal.",
        "hint": "Contraindicación absoluta",
        "is_correct": false,
        "explanation": "Incorrecta. Aumentar la dosis empeoraría críticamente la deshidratación y la toxicidad gastrointestinal.",
        "drugs_used": []
      },
      {
        "letter": "E",
        "body": "Iniciar pulsos de metilprednisolona asumiendo colitis autoinmune.",
        "hint": "Confusión con diarrea inmunomediada por inmunoterapia",
        "is_correct": false,
        "explanation": "Incorrecta. Abemaciclib no es un inhibidor de punto de control inmunitario; los corticoides no están indicados.",
        "drugs_used": [
          "Metilprednisolona"
        ]
      }
    ],
    "rationale": "El manejo protocolizado de la diarrea inducida por abemaciclib exige la disponibilidad inmediata y toma precoz de loperamida (4 mg iniciales y 2 mg tras cada deposición líquida) junto con hidratación oral. Ante diarrea de grado 2 que no ceda en 24 horas, se interrumpe temporalmente abemaciclib hasta la resolución a grado 0-1, procediendo a reiniciar a dosis reducida si fue recurrente o prolongada.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 3.1; Ficha técnica de Abemaciclib EMA/FDA",
    "trial_dois": [
      "10.1200/JCO.2017.73.7585"
    ],
    "drug_names": [
      "Abemaciclib",
      "Loperamida"
    ],
    "notes_for_reviewer": "Dato decisivo: Diarrea grado 2 por abemaciclib en Tier 2; loperamida precoz e interrupción temporal si persiste más de 24 horas.",
    "molecular_subtypes": [
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 1,
    "competency": "adverse_event_management",
    "difficulty": 2,
    "title": "Manejo de toxicidad metabólica: hiperglucemia grado 3 inducida por inhibidores de PI3K",
    "vignette": "Paciente de 58 años con cáncer de mama metastásico RH+/HER2− en su segundo ciclo de fulvestrant más alpelisib (300 mg/día) acude a revisión rutinaria. Refiere polidipsia y poliuria moderadas en la última semana. La glucemia plasmática en ayunas de control reporta 285 mg/dL (grado 3 CTCAE, >250 mg/dL a 500 mg/dL). No presenta cetonuria ni acidosis metabólica (cetoacidosis descartada). Su glucemia basal antes de iniciar el tratamiento era de 98 mg/dL. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Fármaco",
        "value": "Alpelisib + Fulvestrant (ciclo 2)"
      },
      {
        "label": "Glucemia en ayunas",
        "value": "285 mg/dL (Grado 3 CTCAE)"
      },
      {
        "label": "Estado ácido-base",
        "value": "Sin cetoacidosis"
      }
    ],
    "stem": "¿Cuál es la conducta terapéutica y el ajuste del inhibidor de PI3K indicado en la ficha técnica?",
    "options": [
      {
        "letter": "A",
        "body": "Interrumpir temporalmente alpelisib, iniciar de inmediato metformina oral (y sensibilizadores de insulina como pioglitazona o insulina si es preciso), y tras controlar la glucemia en ayunas a <160 mg/dL (grado ≤1), reanudar alpelisib con una reducción de dosis (a 250 mg/día).",
        "hint": "Algoritmo metabólico de manejo de hiperglucemia por inhibidores de PI3K",
        "is_correct": true,
        "explanation": "Correcta. La hiperglucemia es un efecto diana directo de los inhibidores de PI3Kα por bloqueo de la señalización de la insulina. Ante hiperglucemia grado 3 (>250 mg/dL), la pauta establecida es suspender temporalmente el fármaco, iniciar tratamiento antidiabético con metformina (y otros hipoglucemiantes) y, cuando la glucemia descienda a grado ≤1 (<160 mg/dL), reiniciar el inhibidor con un escalón de reducción de dosis.",
        "drugs_used": [
          "Alpelisib",
          "Metformina"
        ]
      },
      {
        "letter": "B",
        "body": "Continuar alpelisib a 300 mg/día e indicar únicamente dieta estricta sin medicación antidiabética.",
        "hint": "Riesgo grave de cetoacidosis y coma hiperosmolar",
        "is_correct": false,
        "explanation": "Incorrecta. Con glucemias >250 mg/dL, el manejo con dieta sola es ineficaz y expone a descompensación metabólica severa.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Discontinuar definitivamente alpelisib de forma irreversible al primer episodio de glucemia >250 mg/dL.",
        "hint": "Retiro definitivo prematuro en grado 3 reversible",
        "is_correct": false,
        "explanation": "Incorrecta. La suspensión definitiva se aplica a toxicidades de grado 4 que no responden o hiperglucemias grado 3 refractarias a pesar de manejo médico óptimo.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Administrar corticoides sistémicos a dosis altas.",
        "hint": "Fármaco contraindicado que empeora críticamente la hiperglucemia",
        "is_correct": false,
        "explanation": "Incorrecta. Los glucocorticoides provocan mayor resistencia a la insulina y elevarían la glucemia a niveles de cetoacidosis.",
        "drugs_used": []
      },
      {
        "letter": "E",
        "body": "Suspender fulvestrant y mantener alpelisib a la misma dosis.",
        "hint": "Retiro del fármaco no responsable",
        "is_correct": false,
        "explanation": "Incorrecta. Fulvestrant no tiene ningún impacto sobre el metabolismo glucídico; el causante directo es el inhibidor de PI3K.",
        "drugs_used": [
          "Fulvestrant"
        ]
      }
    ],
    "rationale": "El ensayo SOLAR-1 y las guías de toxicidad de ESMO/NCCN establecen que la hiperglucemia grado 3 inducida por inhibidores de PI3Kα requiere la interrupción de la medicación, el inicio urgente de tratamiento hipoglucemiante (metformina de primera línea, añadiendo insulina o pioglitazona según requerimientos) y, tras la normalización de la glucosa en ayunas (<160 mg/dL), la reintroducción del agente con reducción de nivel de dosis.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 3.2; Ficha técnica de Alpelisib EMA/FDA",
    "trial_dois": [
      "10.1056/NEJMoa1813904"
    ],
    "drug_names": [
      "Alpelisib",
      "Metformina"
    ],
    "notes_for_reviewer": "Dato decisivo: Hiperglucemia grado 3 por alpelisib en Tier 1; suspender temporalmente, tratar con metformina y reanudar con reducción de dosis tras glucemia <160 mg/dL.",
    "molecular_subtypes": [
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 1,
    "competency": "adverse_event_management",
    "difficulty": 2,
    "title": "Manejo de toxicidad por trastuzumab deruxtecan: detección de enfermedad pulmonar intersticial (EPI) grado 1 asintomática",
    "vignette": "Mujer de 56 años con cáncer de mama metastásico HER2-low en tratamiento con trastuzumab deruxtecan (ciclo 5). Se realiza tomografía computarizada toracoabdominal de reevaluación oncológica que muestra respuesta parcial en metástasis hepáticas, pero evidencia nuevas opacidades pulmonares en vidrio deslustrado bilaterales peribroncovasculares. La paciente se encuentra totalmente asintomática, sin disnea, tos ni fiebre, con saturación de oxígeno basal del 98 % en aire ambiente (grado 1 según CTCAE). Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Tratamiento",
        "value": "Trastuzumab deruxtecan (ciclo 5)"
      },
      {
        "label": "Hallazgo tomográfico",
        "value": "Opacidades en vidrio deslustrado bilaterales"
      },
      {
        "label": "Clínica",
        "value": "Asintomática (Grado 1 CTCAE)"
      }
    ],
    "stem": "¿Cuál es la conducta obligada ante el hallazgo de neumonitis / EPI grado 1 inducida por T-DXd?",
    "options": [
      {
        "letter": "A",
        "body": "Interrumpir de inmediato el tratamiento con trastuzumab deruxtecan, monitorizar clínicamente con pruebas de función pulmonar y considerar corticoides sistémicos si hay progresión radiológica; solo reanudar tras la resolución completa a grado 0 (reduciendo un nivel de dosis).",
        "hint": "Regla estricta de interrupción inmediata incluso en Grado 1 asintomático",
        "is_correct": true,
        "explanation": "Correcta. La enfermedad pulmonar intersticial (EPI) / neumonitis es la toxicidad más temida de T-DXd y puede progresar rápidamente a formas fatales si se continúa el fármaco. Incluso en grado 1 (asintomática, puramente radiológica), la regla de oro de la ficha técnica y guías internacionales es interrumpir de inmediato T-DXd. Si los hallazgos radiológicos se resuelven completamente a grado 0, puede considerarse el reinicio reduciendo un nivel de dosis.",
        "drugs_used": [
          "Trastuzumab deruxtecan"
        ]
      },
      {
        "letter": "B",
        "body": "Continuar la administración de T-DXd a dosis plena argumentando que la paciente no tiene disnea ni síntomas respiratorios.",
        "hint": "Peligro mortal de progresión a EPI de alto grado",
        "is_correct": false,
        "explanation": "Incorrecta. Continuar T-DXd ante una EPI radiológica grado 1 conlleva un riesgo crítico de evolución a insuficiencia respiratoria severa y muerte.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Administrar broncodilatadores inhalados y mantener el ciclo programado sin cambios.",
        "hint": "Tratamiento ineficaz para toxicidad parenquimatosa intersticial",
        "is_correct": false,
        "explanation": "Incorrecta. Los broncodilatadores no tratan el daño inflamatorio alveolar e intersticial inducido por el conjugado.",
        "drugs_used": [
          "Salbutamol"
        ]
      },
      {
        "letter": "D",
        "body": "Iniciar antibióticos empíricos para neumonía bacteriana y mantener T-DXd.",
        "hint": "Tratamiento de causa errónea",
        "is_correct": false,
        "explanation": "Incorrecta. El cuadro radiológico bilateral característico en contexto de T-DXd es tóxico/inflamatorio y la prioridad es la suspensión de la quimioterapia dirigida.",
        "drugs_used": []
      },
      {
        "letter": "E",
        "body": "Intubar e iniciar ventilación mecánica de inmediato.",
        "hint": "Procedimiento innecesario en paciente asintomática con SatO2 98%",
        "is_correct": false,
        "explanation": "Incorrecta. La paciente está asintomática y no presenta insuficiencia respiratoria.",
        "drugs_used": []
      }
    ],
    "rationale": "En los ensayos pivotales de trastuzumab deruxtecan (DESTINY-Breast03 y DESTINY-Breast04), la enfermedad pulmonar intersticial causó muertes tóxicas tempranas hasta la implementación de guías estrictas. Toda alteración radiológica compatible con EPI (incluso grado 1 asintomática) obliga a la interrupción inmediata de T-DXd y seguimiento estrecho, no pudiendo reanudarse hasta la resolución tomográfica completa a grado 0 con reducción de dosis.",
    "guideline_ref": "ESMO Metastatic Breast Cancer CPG 2026: Sec 3.3; Ficha técnica de Trastuzumab deruxtecan EMA/FDA",
    "trial_dois": [
      "10.1056/NEJMoa2203690"
    ],
    "drug_names": [
      "Trastuzumab deruxtecan"
    ],
    "notes_for_reviewer": "Dato decisivo: Neumonitis grado 1 asintomática por T-DXd en Tier 1; interrupción inmediata obligatoria de T-DXd hasta resolución completa a grado 0.",
    "molecular_subtypes": [
      "luminal_a",
      "luminal_b_her2neg"
    ]
  }
];
