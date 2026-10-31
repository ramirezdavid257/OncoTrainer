/**
 * 20 Casos Ancla para casesRhTemprano
 */

export const casesRhTemprano = [
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Posmenopáusica pT1c pN0 con Recurrence Score intermedio (RS 18): omisión de quimioterapia",
    "vignette": "Mujer de 62 años posmenopáusica consulta tras cuadrantectomía y biopsia de ganglio centinela por carcinoma ductal infiltrante de 1.6 cm, grado 2, con márgenes negativos y ganglio centinela libre de metástasis (pT1c pN0 M0). Receptores de estrógeno 90 %, receptores de progesterona 70 %, HER2 negativo (IHC 1+) e Ki-67 12 %. Se solicitó plataforma multigénica Oncotype DX que reporta un Recurrence Score (RS) de 18. FEVI basal del 64 %. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Estadio patológico",
        "value": "pT1c pN0 M0"
      },
      {
        "label": "Biomarcadores",
        "value": "RE 90%, RP 70%, HER2 1+, Ki-67 12%"
      },
      {
        "label": "Oncotype DX RS",
        "value": "18 (intermedio)"
      }
    ],
    "stem": "¿Cuál es la conducta adyuvante sistémica más apropiada según las guías clínicas vigentes?",
    "options": [
      {
        "letter": "A",
        "body": "Hormonoterapia adyuvante exclusiva con un inhibidor de aromatasa (letrozol o anastrozol) por 5 años, omitiendo la quimioterapia.",
        "hint": "Evidencia pivotal de TAILORx en posmenopáusicas",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo TAILORx, las pacientes posmenopáusicas con ganglios negativos (pN0) y Recurrence Score de 11 a 25 no obtuvieron ningún beneficio de la adición de quimioterapia a la terapia endocrina (iDFS a 9 años 83.3 % vs 84.3 %; HR 1.08; p = 0.26). La hormonoterapia con inhibidor de aromatasa sola es el estándar indiscutible.",
        "drugs_used": [
          "Letrozol"
        ]
      },
      {
        "letter": "B",
        "body": "Quimioterapia adyuvante con 4 ciclos de docetaxel y ciclofosfamida (TC) seguida de inhibidor de aromatasa.",
        "hint": "Sobretatamiento quimioterápico con RS bajo/intermedio",
        "is_correct": false,
        "explanation": "Incorrecta. En mujeres posmenopáusicas con RS 18, la quimioterapia añade toxicidad sin mejorar la supervivencia libre de metástasis ni la supervivencia global.",
        "drugs_used": [
          "Docetaxel",
          "Ciclofosfamida",
          "Letrozol"
        ]
      },
      {
        "letter": "C",
        "body": "Añadir abemaciclib adyuvante por 2 años a la terapia endocrina.",
        "hint": "CDK4/6 en paciente sin criterios de alto riesgo",
        "is_correct": false,
        "explanation": "Incorrecta. Abemaciclib está reservado para pacientes con ganglios positivos y alto riesgo clínico (monarchE); no está indicado en tumores pT1c pN0.",
        "drugs_used": [
          "Abemaciclib",
          "Letrozol"
        ]
      },
      {
        "letter": "D",
        "body": "Tamoxifeno por solo 2 años y luego suspender todo tratamiento.",
        "hint": "Duración subóptima y fármaco no preferente",
        "is_correct": false,
        "explanation": "Incorrecta. Los inhibidores de aromatasa son superiores a tamoxifeno en posmenopáusicas (BIG 1-98) y la duración mínima estándar es de 5 años.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "E",
        "body": "Administrar quimioterapia con antraciclinas y taxanos seguida de tamoxifeno.",
        "hint": "Quimioterapia intensiva innecesaria",
        "is_correct": false,
        "explanation": "Incorrecta. El esquema AC-T está completamente desaconsejado en tumores de bajo riesgo genómico.",
        "drugs_used": [
          "Doxorrubicina",
          "Ciclofosfamida",
          "Paclitaxel",
          "Tamoxifeno"
        ]
      }
    ],
    "rationale": "El ensayo prospectivo de fase III TAILORx demostró que en mujeres con cáncer de mama temprano RH+/HER2− con ganglios negativos y un Recurrence Score de 11 a 25, la terapia endocrina sola no es inferior a la quimioterapia seguida de terapia endocrina (iDFS a 9 años 83.3 % vs 84.3 %; HR 1.08; IC 95 % 0.94–1.24; p = 0.26), permitiendo evitar la quimioterapia en mujeres posmenopáusicas.",
    "guideline_ref": "ASCO Living Guideline v2026.1.0: Rec #6; ESMO Early Breast Cancer CPG 2024: Sec 4.2.1",
    "trial_dois": [
      "10.1056/NEJMoa1804710"
    ],
    "drug_names": [
      "Letrozol"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente posmenopáusica pT1c pN0 con RS 18 en Tier 1: omisión segura de quimioterapia según TAILORx.",
    "molecular_subtypes": [
      "luminal_a"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Posmenopáusica pT1c pN0 sin plataforma genómica: decisión por riesgo clínico (MINDACT)",
    "vignette": "Mujer de 65 años posmenopáusica consulta en un hospital distrital tras cuadrantectomía por carcinoma ductal infiltrante de 1.5 cm, grado 1, con receptores de estrógeno 95 %, receptores de progesterona 80 %, Ki-67 10 % y HER2 negativo (IHC 0). El ganglio centinela fue negativo (pT1c pN0 M0). El centro no dispone de plataformas multigénicas (Oncotype DX ni MammaPrint). La paciente pregunta si requiere quimioterapia. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Estadio",
        "value": "pT1c pN0 M0"
      },
      {
        "label": "Grado y Ki-67",
        "value": "Grado 1, Ki-67 10% (Luminal A)"
      },
      {
        "label": "Disponibilidad genómica",
        "value": "No disponible"
      }
    ],
    "stem": "¿Cuál es la conducta adyuvante recomendada basada en la estratificación por riesgo clínico clásico?",
    "options": [
      {
        "letter": "A",
        "body": "Iniciar hormonoterapia adyuvante con inhibidor de aromatasa (letrozol o anastrozol) por 5 años, omitiendo la quimioterapia por bajo riesgo clínico.",
        "hint": "Estratificación clínica en ausencia de genómica",
        "is_correct": true,
        "explanation": "Correcta. En Tier 3, ante la indisponibilidad de firmas genómicas, la decisión se basa en las características clinicopatológicas clásicas (estadio pT1c, pN0, grado 1, Ki-67 10 %, fuerte positividad de RE). Este perfil define un riesgo clínico marcadamente bajo (Luminal A) donde ensayos como MINDACT demuestran que la quimioterapia no aporta beneficio significativo.",
        "drugs_used": [
          "Letrozol"
        ]
      },
      {
        "letter": "B",
        "body": "Administrar 4 ciclos de doxorrubicina más ciclofosfamida (AC) de forma empírica por precaución.",
        "hint": "Quimioterapia innecesaria en Luminal A bajo riesgo",
        "is_correct": false,
        "explanation": "Incorrecta. Someter a quimioterapia con antraciclinas a una paciente de 65 años con tumor pT1c G1 pN0 carece de beneficio oncológico y genera cardiotoxicidad y toxicidad hematológica evitable.",
        "drugs_used": [
          "Doxorrubicina",
          "Ciclofosfamida"
        ]
      },
      {
        "letter": "C",
        "body": "Demorar el tratamiento sistémico adyuvante de forma indefinida hasta reunir fondos privados para costear Oncotype DX.",
        "hint": "Retraso de adyuvancia",
        "is_correct": false,
        "explanation": "Incorrecta. El retraso en el inicio del tratamiento sistémico empeora el control oncológico; las guías autorizan la toma de decisiones por riesgo clínico clásico en centros sin plataformas genómicas.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Administrar tamoxifeno solo por 1 año y suspender.",
        "hint": "Duración insuficiente",
        "is_correct": false,
        "explanation": "Incorrecta. El tratamiento endocrino adyuvante debe administrarse por un mínimo de 5 años.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "E",
        "body": "Indicar quimioterapia oral con capecitabina por 1 año.",
        "hint": "Capecitabina adyuvante sin indicación",
        "is_correct": false,
        "explanation": "Incorrecta. La capecitabina no tiene indicación adyuvante de entrada en cáncer de mama RH+/HER2− de bajo riesgo.",
        "drugs_used": [
          "Capecitabina"
        ]
      }
    ],
    "rationale": "En centros sin acceso a plataformas multigénicas (Tier 3), la decisión se guía por el riesgo clínico según los criterios de St. Gallen y el ensayo MINDACT (Cardoso et al.). En tumores con bajo riesgo clínico (pT1c, grado 1, Ki-67 bajo y ganglios negativos), la supervivencia libre de metástasis a distancia con hormonoterapia sola supera el 95 %, por lo que la quimioterapia debe omitirse con total seguridad.",
    "guideline_ref": "ASCO Living Guideline v2026.1.0: Rec #6; ESMO Early Breast Cancer 2024: Sec 4.2.1",
    "trial_dois": [
      "10.1056/NEJMoa1602253",
      "10.1056/NEJMoa052258"
    ],
    "drug_names": [
      "Letrozol"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente posmenopáusica Luminal A pT1c pN0 en Tier 3: omisión de quimioterapia guiada por bajo riesgo clínico clásico.",
    "molecular_subtypes": [
      "luminal_a"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 3,
    "title": "Premenopáusica de 44 años pT1c pN0 con RS 23: beneficio de quimioterapia y supresión ovárica",
    "vignette": "Mujer de 44 años premenopáusica consulta tras cuadrantectomía y biopsia de ganglio centinela por carcinoma ductal infiltrante de 1.8 cm, grado 2, con ganglios negativos (pT1c pN0 M0). Inmunohistoquímica: RE 90 %, RP 80 %, HER2 negativo (IHC 1+), Ki-67 22 %. La plataforma Oncotype DX informa un Recurrence Score de 23. La paciente desea evaluar si la quimioterapia le aportará un beneficio real antes de iniciar la terapia endocrina. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Edad y estado",
        "value": "44 años, premenopáusica"
      },
      {
        "label": "Estadio",
        "value": "pT1c pN0 M0"
      },
      {
        "label": "Oncotype DX RS",
        "value": "23"
      }
    ],
    "stem": "¿Cuál es la recomendación más respaldada para el manejo de esta paciente según el análisis de edad de TAILORx?",
    "options": [
      {
        "letter": "A",
        "body": "Discutir la adición de quimioterapia adyuvante (esquema TC por 4 ciclos) o una terapia endocrina intensificada con supresión de la función ovárica más inhibidor de aromatasa.",
        "hint": "Beneficio demostrado en ≤50 años con RS 16-25 en TAILORx",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo TAILORx, las mujeres ≤50 años con RS de 16 a 25 obtuvieron una reducción significativa de recurrencias a distancia con quimioterapia (beneficio de hasta 6.5 % en RS 21–25). Parte sustancial de este beneficio deriva de la castración química inducida por la quimioterapia, por lo que las guías ASCO y ESMO recomiendan discutir quimioterapia o intensificación endocrina con supresión ovárica más inhibidor de aromatasa.",
        "drugs_used": [
          "Docetaxel",
          "Ciclofosfamida",
          "Goserelina",
          "Exemestano"
        ]
      },
      {
        "letter": "B",
        "body": "Administrar tamoxifeno solo por 5 años asegurando que la quimioterapia no tiene ningún beneficio al ser el RS ≤25.",
        "hint": "Ignorar análisis de subgrupo de edad de TAILORx",
        "is_correct": false,
        "explanation": "Incorrecta. El beneficio de omitir quimioterapia con RS ≤25 aplica a posmenopáusicas; en menores de 50 años con RS 16–25 existe beneficio documentado.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "C",
        "body": "Indicar abemaciclib adyuvante por 2 años en lugar de quimioterapia.",
        "hint": "CDK4/6 en ganglios negativos",
        "is_correct": false,
        "explanation": "Incorrecta. Abemaciclib no está indicado en ganglios negativos (pN0) y no sustituye la quimioterapia indicada.",
        "drugs_used": [
          "Abemaciclib"
        ]
      },
      {
        "letter": "D",
        "body": "Administrar trastuzumab por 1 año en prevención de reactivación HER2.",
        "hint": "Terapia dirigida en tumor HER2 negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es HER2 negativo (IHC 1+); trastuzumab no tiene indicación y genera cardiotoxicidad innecesaria.",
        "drugs_used": [
          "Trastuzumab"
        ]
      },
      {
        "letter": "E",
        "body": "Realizar ooforectomía bilateral inmediata sin ningún tratamiento farmacológico adicional.",
        "hint": "Castración quirúrgica aislada",
        "is_correct": false,
        "explanation": "Incorrecta. La supresión ovárica requiere combinarse con hormonoterapia oral activa (inhibidor de aromatasa o tamoxifeno).",
        "drugs_used": []
      }
    ],
    "rationale": "En el ensayo TAILORx (Sparano et al.), el análisis de subgrupo predefinido demostró que las mujeres de 50 años o menos con ganglios negativos y un Recurrence Score de 16 a 25 obtuvieron un beneficio clínicamente relevante con quimioterapia (reducción de metástasis a distancia de aproximadamente para RS 21–25 y para RS 16–20), atribuible tanto al efecto citotóxico como a la menopausia prematura inducida.",
    "guideline_ref": "ASCO Living Guideline v2026.1.0: Rec #6; ESMO Early Breast Cancer 2024: Sec 4.2.1",
    "trial_dois": [
      "10.1056/NEJMoa1804710",
      "10.1056/NEJMoa1404037"
    ],
    "drug_names": [
      "Docetaxel",
      "Ciclofosfamida",
      "Goserelina",
      "Exemestano"
    ],
    "notes_for_reviewer": "Dato decisivo: Premenopáusica ≤50 años con RS 23 (16-25) en Tier 1: indicación de quimioterapia o supresión ovárica intensificada según TAILORx.",
    "molecular_subtypes": [
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 2,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Posmenopáusica pT2 pN1 (2 ganglios) con RS 14: omisión de quimioterapia (RxPONDER)",
    "vignette": "Mujer de 63 años posmenopáusica consulta tras mastectomía por carcinoma ductal infiltrante de 2.5 cm con 2 de 9 ganglios axilares con macrometástasis (pT2 pN1a M0). Receptores de estrógeno 85 %, receptores de progesterona 75 %, HER2 negativo (IHC 0), Ki-67 15 %. La prueba Oncotype DX informa un Recurrence Score de 14. El centro dispone de quimioterapia, terapia endocrina y CDK4/6. Contexto: recursos intermedios [Tier 2].",
    "vignette_data": [
      {
        "label": "Estado",
        "value": "Posmenopáusica"
      },
      {
        "label": "Estadio patológico",
        "value": "pT2 pN1a M0 (2 ganglios positivos)"
      },
      {
        "label": "Oncotype DX RS",
        "value": "14"
      }
    ],
    "stem": "¿Cuál es la conducta adyuvante recomendada según el ensayo RxPONDER?",
    "options": [
      {
        "letter": "A",
        "body": "Terapia endocrina adyuvante con inhibidor de aromatasa (letrozol o anastrozol) por 5 a 10 años, omitiendo la quimioterapia.",
        "hint": "Beneficio de omisión en posmenopáusicas con 1-3 ganglios y RS ≤25",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo de fase III RxPONDER (Kalinsky et al.), las mujeres posmenopáusicas con 1 a 3 ganglios axilares positivos y un Recurrence Score ≤25 no obtuvieron ningún beneficio con la adición de quimioterapia a la terapia endocrina (iDFS a 5 años 91.9 % con hormonoterapia sola vs 91.3 % con quimio-hormonoterapia; HR 1.02; p = 0.89). La quimioterapia puede omitirse con seguridad.",
        "drugs_used": [
          "Letrozol"
        ]
      },
      {
        "letter": "B",
        "body": "Quimioterapia obligatoria con antraciclinas y taxanos (AC-T) por tener ganglios positivos.",
        "hint": "Concepto obsoleto de quimioterapia obligatoria en pN1",
        "is_correct": false,
        "explanation": "Incorrecta. RxPONDER demostró que los ganglios positivos ya no imponen quimioterapia automática si el RS es ≤25 en posmenopáusicas.",
        "drugs_used": [
          "Doxorrubicina",
          "Ciclofosfamida",
          "Paclitaxel",
          "Letrozol"
        ]
      },
      {
        "letter": "C",
        "body": "Añadir abemaciclib adyuvante por 2 años.",
        "hint": "Criterios de monarchE no cumplidos",
        "is_correct": false,
        "explanation": "Incorrecta. monarchE exige ≥4 ganglios positivos, o 1–3 ganglios si el tumor es ≥5 cm (T3) o grado histológico 3. Esta paciente tiene 2 ganglios, tumor de 2.5 cm y grado 2, por lo que no cumple criterios para abemaciclib.",
        "drugs_used": [
          "Abemaciclib",
          "Letrozol"
        ]
      },
      {
        "letter": "D",
        "body": "Iniciar quimioterapia con capecitabina en monoterapia.",
        "hint": "Capecitabina en adyuvancia RH+",
        "is_correct": false,
        "explanation": "Incorrecta. La capecitabina no tiene indicación adyuvante de entrada en cáncer luminal temprano resecado.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "E",
        "body": "Tamoxifeno por 2 años y suspender.",
        "hint": "Duración subóptima",
        "is_correct": false,
        "explanation": "Incorrecta. En posmenopáusicas los inhibidores de aromatasa son preferidos y la duración mínima es de 5 años.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      }
    ],
    "rationale": "El ensayo de fase III RxPONDER (SWOG S1007) aleatorizó a 5083 mujeres con cáncer de mama RH+/HER2− y 1 a 3 ganglios positivos con RS ≤25. En mujeres posmenopáusicas, la quimioterapia no aportó ningún beneficio en supervivencia libre de enfermedad invasiva (iDFS a 5 años 91.9 % vs 91.3 %; HR 1.02; IC 95 % 0.82–1.26; p = 0.89) ni en metástasis a distancia, transformando el estándar hacia la hormonoterapia exclusiva.",
    "guideline_ref": "ASCO Living Guideline v2026.1.0: Rec #6; ESMO Early Breast Cancer 2024: Sec 4.2.1",
    "trial_dois": [
      "10.1056/NEJMoa2108873"
    ],
    "drug_names": [
      "Letrozol"
    ],
    "notes_for_reviewer": "Dato decisivo: Posmenopáusica con 2 ganglios positivos y RS 14 en Tier 2: omisión segura de quimioterapia según RxPONDER.",
    "molecular_subtypes": [
      "luminal_a"
    ]
  },
  {
    "tier": 2,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Premenopáusica pT2 pN1 (2 ganglios) con RS 14: beneficio categórico de quimioterapia (RxPONDER)",
    "vignette": "Mujer de 46 años premenopáusica sometida a cuadrantectomía y vaciamiento axilar por carcinoma ductal invasivo de 2.3 cm con 2 ganglios metastásicos (pT2 pN1a M0). Receptores de estrógeno 90 %, receptores de progesterona 80 %, HER2 0, Ki-67 18 %. La plataforma Oncotype DX informa un Recurrence Score de 14. La paciente pregunta si, al tener un RS bajo de 14, puede evitar la quimioterapia al igual que las pacientes de mayor edad. Contexto: recursos intermedios [Tier 2].",
    "vignette_data": [
      {
        "label": "Estado",
        "value": "Premenopáusica (46 años)"
      },
      {
        "label": "Estadio patológico",
        "value": "pT2 pN1a M0 (2 ganglios positivos)"
      },
      {
        "label": "Oncotype DX RS",
        "value": "14"
      }
    ],
    "stem": "¿Cuál es la conducta adyuvante correcta basada en los resultados de RxPONDER en mujeres premenopáusicas?",
    "options": [
      {
        "letter": "A",
        "body": "Administrar quimioterapia adyuvante con taxanos (ej. esquema TC por 4 a 6 ciclos) seguida de terapia endocrina con supresión ovárica e inhibidor de aromatasa.",
        "hint": "Beneficio significativo en premenopáusicas en RxPONDER",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo RxPONDER, a diferencia de las posmenopáusicas, las mujeres premenopáusicas con 1 a 3 ganglios positivos obtuvieron un beneficio estadísticamente significativo y clínicamente determinante con la adición de quimioterapia, incluso con RS bajo ≤25 (iDFS a 5 años 93.9 % con quimio-hormonoterapia vs 89.0 % con hormonoterapia sola; HR 0.60; IC 95 % 0.43–0.83; p = 0.002). La quimioterapia está formalmente recomendada.",
        "drugs_used": [
          "Docetaxel",
          "Ciclofosfamida",
          "Goserelina",
          "Exemestano"
        ]
      },
      {
        "letter": "B",
        "body": "Omitir la quimioterapia y administrar tamoxifeno solo, asegurando que un RS de 14 descarta cualquier beneficio citotóxico.",
        "hint": "Extrapolación errónea de datos posmenopáusicos",
        "is_correct": false,
        "explanation": "Incorrecta. En mujeres premenopáusicas con ganglios positivos, un RS bajo no permite omitir la quimioterapia según RxPONDER.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "C",
        "body": "Administrar olaparib en monoterapia por 1 año.",
        "hint": "PARPi sin mutación germinal demostrada",
        "is_correct": false,
        "explanation": "Incorrecta. Olaparib no está indicado sin prueba de mutación patogénica en BRCA1/2.",
        "drugs_used": [
          "Olaparib"
        ]
      },
      {
        "letter": "D",
        "body": "Tratar exclusivamente con ácido zoledrónico adyuvante semestral sin quimioterapia ni hormonoterapia.",
        "hint": "Omisión de terapias curativas principales",
        "is_correct": false,
        "explanation": "Incorrecta. El ácido zoledrónico es un tratamiento complementario que no reemplaza el tratamiento sistémico.",
        "drugs_used": [
          "Ácido zoledrónico"
        ]
      },
      {
        "letter": "E",
        "body": "Iniciar abemaciclib adyuvante en lugar de la quimioterapia.",
        "hint": "CDK4/6 no sustituye quimioterapia indicada",
        "is_correct": false,
        "explanation": "Incorrecta. La recomendación #14 de ASCO establece categóricamente que los inhibidores de CDK4/6 no reemplazan a la quimioterapia indicada.",
        "drugs_used": [
          "Abemaciclib"
        ]
      }
    ],
    "rationale": "En el ensayo RxPONDER (Kalinsky et al.), las mujeres premenopáusicas con 1 a 3 ganglios positivos y Recurrence Score de 0 a 25 que recibieron quimioterapia adyuvante más terapia endocrina presentaron una reducción del 40 % en el riesgo de recurrencia invasiva (HR 0.60; IC 95 % 0.43–0.83; p = 0.002) y una reducción del en metástasis a distancia frente a terapia endocrina sola, demostrando una clara divergencia biológica respecto a las pacientes posmenopáusicas.",
    "guideline_ref": "ASCO Living Guideline v2026.1.0: Rec #6; ESMO Early Breast Cancer 2024: Sec 4.2.1",
    "trial_dois": [
      "10.1056/NEJMoa2108873"
    ],
    "drug_names": [
      "Docetaxel",
      "Ciclofosfamida",
      "Goserelina",
      "Exemestano"
    ],
    "notes_for_reviewer": "Dato decisivo: Premenopáusica con 2 ganglios positivos y RS 14 en Tier 2: quimioterapia obligatoria según RxPONDER.",
    "molecular_subtypes": [
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Premenopáusica joven de alto riesgo tras quimioterapia: supresión ovárica más exemestano (SOFT/TEXT)",
    "vignette": "Mujer de 34 años premenopáusica tratada con mastectomía y quimioterapia adyuvante con doxorrubicina-ciclofosfamida seguida de paclitaxel por carcinoma ductal de 2.8 cm con 3 ganglios positivos (pT2 pN1a M0). Receptores de estrógeno 90 %, receptores de progesterona 80 %, HER2 0, Ki-67 35 %. Tres meses tras finalizar la quimioterapia, recupera ciclos menstruales y los niveles de estradiol y FSH confirman función ovárica premenopáusica intacta. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Edad",
        "value": "34 años"
      },
      {
        "label": "Estadio y ganglios",
        "value": "pT2 pN1a M0 (3 ganglios)"
      },
      {
        "label": "Estado gonadal",
        "value": "Premenopáusica confirmada post-quimioterapia"
      }
    ],
    "stem": "¿Cuál es la terapia endocrina adyuvante con mayor beneficio comprobado en supervivencia libre de enfermedad?",
    "options": [
      {
        "letter": "A",
        "body": "Supresión de la función ovárica con agonista de GnRH (goserelina o triptorelina mensual) combinada con un inhibidor de la aromatasa (exemestano o letrozol) por 5 años.",
        "hint": "Superioridad de OFS + IA en SOFT/TEXT",
        "is_correct": true,
        "explanation": "Correcta. En los ensayos combinados SOFT y TEXT (Pagani et al. y Francis et al.), la combinación de supresión de la función ovárica con exemestano fue significativamente superior a tamoxifeno solo y a tamoxifeno más supresión ovárica (DFS a 5 años 91.1 % vs 87.3 %; HR 0.72; p < 0.001), con el mayor beneficio absoluto en mujeres <35 años tratadas previamente con quimioterapia.",
        "drugs_used": [
          "Goserelina",
          "Exemestano"
        ]
      },
      {
        "letter": "B",
        "body": "Tamoxifeno 20 mg/día en monoterapia por 5 años sin supresión ovárica.",
        "hint": "Subtratamiento en paciente joven de alto riesgo",
        "is_correct": false,
        "explanation": "Incorrecta. En mujeres jóvenes de alto riesgo que requirieron quimioterapia, tamoxifeno solo se asocia a tasas de recaída significativamente más elevadas (SOFT).",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "C",
        "body": "Inhibidor de la aromatasa (letrozol) en monoterapia sin supresión ovárica.",
        "hint": "Contraindicación formal en premenopáusicas",
        "is_correct": false,
        "explanation": "Incorrecta. Los inhibidores de aromatasa están formalmente contraindicados en mujeres premenopáusicas sin supresión ovárica, ya que estimulan la liberación de gonadotropinas por retroalimentación hipofisaria.",
        "drugs_used": [
          "Letrozol"
        ]
      },
      {
        "letter": "D",
        "body": "Trastuzumab adyuvante por 1 año.",
        "hint": "Anticuerpo en tumor HER2 negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es HER2 negativo (IHC 0).",
        "drugs_used": [
          "Trastuzumab"
        ]
      },
      {
        "letter": "E",
        "body": "Observación sin terapia endocrina para preservar la fertilidad futura de inmediato.",
        "hint": "Omisión de tratamiento en tumor RE 90%",
        "is_correct": false,
        "explanation": "Incorrecta. Omitir la terapia endocrina en un tumor con 3 ganglios positivos y RE 90 % expone a una recaída temprana potencialmente letal.",
        "drugs_used": []
      }
    ],
    "rationale": "El análisis conjunto de los ensayos SOFT y TEXT demostró que en mujeres premenopáusicas con cáncer de mama RH+ que permanecen con función ovárica tras quimioterapia, la supresión de la función ovárica combinada con exemestano reduce en un 23 % el riesgo de recurrencia en comparación con tamoxifeno más supresión ovárica (DFS a 8 años 86.8 % vs 82.8 %; HR 0.77; IC 95 % 0.67–0.90), consolidando la recomendación #3 de ASCO.",
    "guideline_ref": "ASCO Living Guideline v2026.1.0: Rec #3; ESMO Early Breast Cancer 2024: Sec 4.2.2",
    "trial_dois": [
      "10.1056/NEJMoa1404037",
      "10.1056/NEJMoa1803164"
    ],
    "drug_names": [
      "Goserelina",
      "Exemestano"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente de 34 años con ganglios positivos y función ovárica recuperada en Tier 1: indicación de OFS + exemestano (SOFT/TEXT).",
    "molecular_subtypes": [
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Premenopáusica de alto riesgo en hospital distrital: supresión ovárica con agonista GnRH más tamoxifeno/IA",
    "vignette": "Mujer de 36 años premenopáusica consulta en un hospital provincial tras mastectomía y quimioterapia con esquema AC seguido de paclitaxel por carcinoma ductal invasivo pT2 pN1a M0 (2 ganglios positivos, RE 95 %, RP 85 %, HER2 0, Ki-67 30 %). Presenta menstruaciones regulares. El hospital distrital cuenta con goserelina mensual, tamoxifeno y letrozol. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Edad",
        "value": "36 años"
      },
      {
        "label": "Ganglios",
        "value": "2 ganglios positivos"
      },
      {
        "label": "Recursos",
        "value": "Goserelina, tamoxifeno y letrozol disponibles"
      }
    ],
    "stem": "¿Cuál es el esquema endocrino adyuvante alcanzable en este centro recomendado por las guías?",
    "options": [
      {
        "letter": "A",
        "body": "Supresión ovárica con agonista de GnRH (goserelina 3.6 mg subcutáneo cada 28 días) asociada a terapia endocrina con letrozol (o tamoxifeno) por 5 años.",
        "hint": "OFS combinada disponible en Tier 3",
        "is_correct": true,
        "explanation": "Correcta. En Tier 3, los análogos de GnRH forman parte de los recursos esenciales. En una paciente menor de 40 años que recibió quimioterapia y tiene ganglios positivos, asociar goserelina a un inhibidor de aromatasa (letrozol) o tamoxifeno reduce de forma sustancial el riesgo de recidiva según SOFT/TEXT.",
        "drugs_used": [
          "Goserelina",
          "Letrozol"
        ]
      },
      {
        "letter": "B",
        "body": "Letrozol diario en monoterapia sin análogo de GnRH para reducir costos asistenciales.",
        "hint": "Peligro de inducción ovárica sin OFS",
        "is_correct": false,
        "explanation": "Incorrecta. El uso de inhibidores de aromatasa en monoterapia en mujeres con función ovárica está estrictamente contraindicado porque eleva las gonadotropinas y los estrógenos ováricos.",
        "drugs_used": [
          "Letrozol"
        ]
      },
      {
        "letter": "C",
        "body": "Observación y esperar a que ocurra la menopausia natural dentro de 10 años sin medicación.",
        "hint": "Omisión de tratamiento curativo",
        "is_correct": false,
        "explanation": "Incorrecta. Omitir el bloqueo hormonal en una paciente joven con 2 ganglios positivos conduce a altas tasas de recidiva tumoral.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Comprar privadamente ribociclib adyuvante omitiendo la goserelina.",
        "hint": "Inhibidor de CDK4/6 sin OFS",
        "is_correct": false,
        "explanation": "Incorrecta. Los CDK4/6 requieren obligatoriamente supresión ovárica en premenopáusicas y ribociclib no está en Tier 3.",
        "drugs_used": [
          "Ribociclib"
        ]
      },
      {
        "letter": "E",
        "body": "Administrar capecitabina adyuvante por 1 año.",
        "hint": "Quimioterapia oral en RH+",
        "is_correct": false,
        "explanation": "Incorrecta. La capecitabina no sustituye la terapia endocrina.",
        "drugs_used": [
          "Capecitabina"
        ]
      }
    ],
    "rationale": "El ensayo SOFT demostró que en mujeres premenopáusicas con riesgo clínico elevado que recibieron quimioterapia previa, la adición de supresión de la función ovárica a tamoxifeno o inhibidor de aromatasa redujo significativamente la recurrencia tumoral (DFS a 8 años 83.2 % vs 78.9 %; HR 0.76; p = 0.009). La disponibilidad de agonistas de GnRH en Tier 3 permite aplicar esta recomendación de forma prioritaria.",
    "guideline_ref": "ASCO Living Guideline v2026.1.0: Rec #3; ESMO Early Breast Cancer 2024: Sec 4.2.2",
    "trial_dois": [
      "10.1056/NEJMoa1803164"
    ],
    "drug_names": [
      "Goserelina",
      "Letrozol"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente premenopáusica de alto riesgo en Tier 3: indicación de OFS con goserelina más letrozol (o tamoxifeno).",
    "molecular_subtypes": [
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 1,
    "title": "Premenopáusica de bajo riesgo pT1b pN0: tamoxifeno solo sin supresión ovárica (SOFT)",
    "vignette": "Mujer de 47 años premenopáusica consulta tras tumorectomía por carcinoma ductal infiltrante de 0.9 cm, grado 1, con ganglio centinela negativo (pT1b pN0 M0). Receptores de estrógeno 95 %, receptores de progesterona 90 %, HER2 0, Ki-67 8 %. No recibió quimioterapia previa por su riesgo extremadamente bajo. La paciente se encuentra muy preocupada por los sofocos y la pérdida de masa ósea y pregunta si es indispensable inducir la menopausia médica. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Estadio",
        "value": "pT1b pN0 M0 (0.9 cm)"
      },
      {
        "label": "Biológico",
        "value": "Grado 1, Ki-67 8%, Luminal A"
      },
      {
        "label": "Quimioterapia previa",
        "value": "No recibió (bajo riesgo)"
      }
    ],
    "stem": "¿Cuál es la terapia endocrina de elección para esta paciente según los datos de bajo riesgo de SOFT?",
    "options": [
      {
        "letter": "A",
        "body": "Tamoxifeno 20 mg al día por 5 años sin supresión de la función ovárica.",
        "hint": "Excelente pronóstico sin necesidad de OFS en bajo riesgo",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo SOFT (Francis et al.), la cohorte de pacientes premenopáusicas con tumores de bajo riesgo que no requirieron quimioterapia obtuvo una tasa de supervivencia libre de enfermedad superior al 95 % a 8 años con tamoxifeno en monoterapia. La adición de supresión ovárica no aportó beneficio significativo en este subgrupo y sumó toxicidad ósea y climatérica.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "B",
        "body": "Supresión ovárica obligatoria con goserelina mensual más exemestano por 5 años.",
        "hint": "Sobretratamiento y toxicidad innecesaria en bajo riesgo",
        "is_correct": false,
        "explanation": "Incorrecta. En pacientes con tumores subcentimétricos pN0 grado 1 que no recibieron quimioterapia, la supresión ovárica añade morbilidad sin mejorar la supervivencia.",
        "drugs_used": [
          "Goserelina",
          "Exemestano"
        ]
      },
      {
        "letter": "C",
        "body": "Inhibidor de la aromatasa en monoterapia con letrozol sin supresión ovárica.",
        "hint": "Contraindicado en premenopáusicas",
        "is_correct": false,
        "explanation": "Incorrecta. Los inhibidores de aromatasa nunca deben administrarse sin supresión ovárica en mujeres premenopáusicas.",
        "drugs_used": [
          "Letrozol"
        ]
      },
      {
        "letter": "D",
        "body": "Quimioterapia adyuvante con 4 ciclos de ciclofosfamida y doxorrubicina.",
        "hint": "Toxicidad desproporcionada en pT1b Luminal A",
        "is_correct": false,
        "explanation": "Incorrecta. En un tumor pT1b G1 pN0 la quimioterapia carece de indicación.",
        "drugs_used": [
          "Doxorrubicina",
          "Ciclofosfamida"
        ]
      },
      {
        "letter": "E",
        "body": "Observación sin ninguna medicación endocrina.",
        "hint": "Omisión de terapia en tumor RE 95%",
        "is_correct": false,
        "explanation": "Incorrecta. Tamoxifeno reduce a la mitad el riesgo de recidiva en tumores hormonodependientes.",
        "drugs_used": []
      }
    ],
    "rationale": "En el ensayo SOFT, las mujeres premenopáusicas con tumores de bajo riesgo que no requirieron quimioterapia presentaron una supervivencia libre de enfermedad a 8 años del 95.8 % con tamoxifeno solo (frente a 98.0 % con exemestano + OFS; diferencia no estadísticamente significativa), demostrando que el tamoxifeno en monoterapia es el estándar adecuado y bien tolerado en bajo riesgo.",
    "guideline_ref": "ASCO Living Guideline v2026.1.0: Rec #3; ESMO Early Breast Cancer 2024: Sec 4.2.2",
    "trial_dois": [
      "10.1056/NEJMoa1803164"
    ],
    "drug_names": [
      "Tamoxifeno"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente premenopáusica pT1b pN0 Luminal A: tamoxifeno solo 5 años sin supresión ovárica según SOFT.",
    "molecular_subtypes": [
      "luminal_a"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Adyuvancia en paciente de muy alto riesgo (5 ganglios positivos): abemaciclib 2 años (monarchE)",
    "vignette": "Mujer de 55 años posmenopáusica tratada con mastectomía y vaciamiento axilar por carcinoma ductal de 3.2 cm con 5 de 14 ganglios axilares comprometidos (pT2 pN2a M0). Receptores de estrógeno 85 %, receptores de progesterona 70 %, HER2 negativo (IHC 1+), Ki-67 30 %. Completó quimioterapia adyuvante estándar con doxorrubicina-ciclofosfamida seguida de paclitaxel (AC-T) y radioterapia de pared torácica y ganglios. FEVI del 65 %. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Estadio patológico",
        "value": "pT2 pN2a M0 (5 ganglios positivos)"
      },
      {
        "label": "Inmunohistoquímica",
        "value": "RE 85%, RP 70%, HER2 1-, Ki-67 30%"
      },
      {
        "label": "Terapia previa",
        "value": "AC-T completada"
      }
    ],
    "stem": "¿Cuál es la terapia sistémica adyuvante de elección según las guías clínicas vigentes?",
    "options": [
      {
        "letter": "A",
        "body": "Inhibidor de la aromatasa (letrozol o anastrozol) más abemaciclib (150 mg vía oral dos veces al día) por 2 años, continuando la hormonoterapia por al menos 5 años.",
        "hint": "Indicación preferente en monarchE (≥4 ganglios positivos)",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo monarchE (Johnston et al.), la adición de abemaciclib por 2 años a la terapia endocrina redujo significativamente el riesgo de recurrencia invasiva (HR 0.75; IC 95 % 0.60–0.93; p = 0.01) y metástasis a distancia en pacientes con ≥4 ganglios positivos. Las guías ASCO (#10 y #13) lo priorizan como esquema preferido por su duración de 2 años y beneficio consolidado.",
        "drugs_used": [
          "Letrozol",
          "Abemaciclib"
        ]
      },
      {
        "letter": "B",
        "body": "Inhibidor de aromatasa en monoterapia sin añadir ningún inhibidor de CDK4/6.",
        "hint": "Subtratamiento en paciente de muy alto riesgo con 5 ganglios",
        "is_correct": false,
        "explanation": "Incorrecta. En pacientes con 5 ganglios positivos, omitir el inhibidor de CDK4/6 priva a la paciente del beneficio demostrado en monarchE.",
        "drugs_used": [
          "Letrozol"
        ]
      },
      {
        "letter": "C",
        "body": "Abemaciclib en monoterapia exclusiva suspendiendo el inhibidor de aromatasa.",
        "hint": "Uso de CDK4/6 sin terapia endocrina",
        "is_correct": false,
        "explanation": "Incorrecta. Los inhibidores de CDK4/6 en adyuvancia no tienen actividad antineoplásica sin la combinación sinérgica con terapia endocrina.",
        "drugs_used": [
          "Abemaciclib"
        ]
      },
      {
        "letter": "D",
        "body": "Quimioterapia de mantenimiento con capecitabina por 2 años.",
        "hint": "Capecitabina en RH+ de alto riesgo",
        "is_correct": false,
        "explanation": "Incorrecta. La capecitabina adyuvante no ha demostrado superar a los inhibidores de CDK4/6 en cáncer de mama RH+/HER2−.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "E",
        "body": "Trastuzumab emtansina (T-DM1) adyuvante por 14 ciclos.",
        "hint": "Fármaco para HER2 positivo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es HER2 negativo (IHC 1+); los fármacos anti-HER2 carecen de eficacia.",
        "drugs_used": [
          "Trastuzumab emtansina"
        ]
      }
    ],
    "rationale": "El ensayo de fase III monarchE aleatorizó a 5637 pacientes con cáncer de mama temprano RH+/HER2− de alto riesgo (≥4 ganglios positivos, o 1–3 ganglios con tumor ≥5 cm o grado 3) a terapia endocrina con o sin abemaciclib 150 mg dos veces al día por 2 años. Abemaciclib produjo una reducción del en el riesgo de recurrencia invasiva (iDFS a 2 años vs ; IC 95 % 0.60–0.93).",
    "guideline_ref": "ASCO Living Guideline v2026.1.0: Rec #10, #13; ESMO Early Breast Cancer 2024: Sec 4.2.1",
    "trial_dois": [
      "10.1200/JCO.20.02514",
      "10.1056/NEJMoa052258"
    ],
    "drug_names": [
      "Letrozol",
      "Abemaciclib"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente posmenopáusica con 5 ganglios positivos (pN2a) en Tier 1: indicación preferida de letrozol + abemaciclib 2 años.",
    "molecular_subtypes": [
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Adyuvancia en paciente de alto riesgo (5 ganglios positivos) en centro Tier 3 sin CDK4/6",
    "vignette": "Mujer de 56 años posmenopáusica tratada con mastectomía y quimioterapia adyuvante AC-T por adenocarcinoma ductal invasivo pT2 pN2a M0 (5 de 12 ganglios comprometidos, RE 90 %, RP 75 %, HER2 0, Ki-67 28 %). El hospital distrital dispone de letrozol, tamoxifeno y ácido zoledrónico, pero no cuenta con inhibidores de CDK4/6 (abemaciclib ni ribociclib) en su vademécum público. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Estadio patológico",
        "value": "pT2 pN2a M0 (5 ganglios)"
      },
      {
        "label": "Recursos",
        "value": "Inhibidores de CDK4/6 no disponibles"
      },
      {
        "label": "Disponibles",
        "value": "Letrozol, tamoxifeno, ácido zoledrónico"
      }
    ],
    "stem": "¿Cuál es la mejor estrategia terapéutica adyuvante alcanzable en este centro?",
    "options": [
      {
        "letter": "A",
        "body": "Iniciar inhibidor de aromatasa (letrozol) por al menos 5 años, asociar ácido zoledrónico adyuvante semestral por 3 años y planificar extender la hormonoterapia hacia 10 años.",
        "hint": "Optimización adyuvante sin CDK4/6 en Tier 3",
        "is_correct": true,
        "explanation": "Correcta. En Tier 3, ante la indisponibilidad de inhibidores de CDK4/6, el estándar consiste en administrar un inhibidor de aromatasa potente (letrozol) por 5 a 10 años, asociando ácido zoledrónico semestral (que demostró en el metaanálisis EBCTCG reducir las recidivas óseas y la mortalidad) y planificar la extensión de la hormonoterapia.",
        "drugs_used": [
          "Letrozol",
          "Ácido zoledrónico"
        ]
      },
      {
        "letter": "B",
        "body": "Indicar a la paciente que compre privadamente abemaciclib aunque deba suspender el letrozol.",
        "hint": "Priorización errónea y gasto catastrófico",
        "is_correct": false,
        "explanation": "Incorrecta. El pilar fundamental es la terapia endocrina; desatender el letrozol o forzar gastos catastróficos compromete la adherencia y la supervivencia.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Reiniciar la quimioterapia con antraciclinas por 4 ciclos adicionales.",
        "hint": "Cardiotoxicidad acumulativa",
        "is_correct": false,
        "explanation": "Incorrecta. Superar la dosis acumulativa de doxorrubicina expone a miocardiopatía sin beneficio clínico.",
        "drugs_used": [
          "Doxorrubicina"
        ]
      },
      {
        "letter": "D",
        "body": "Tratar únicamente con tamoxifeno durante 2 años.",
        "hint": "Duración insuficiente y fármaco inferior",
        "is_correct": false,
        "explanation": "Incorrecta. Letrozol es superior a tamoxifeno en posmenopáusicas (BIG 1-98) y 2 años es insuficiente.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "E",
        "body": "Observación exclusiva sin tratamiento hormonal al no disponer de terapias diana.",
        "hint": "Omisión fatal de hormonoterapia",
        "is_correct": false,
        "explanation": "Incorrecta. La hormonoterapia reduce más del 40 % la mortalidad y nunca debe omitirse.",
        "drugs_used": []
      }
    ],
    "rationale": "En entornos de recursos limitados (Tier 3), las pacientes con ganglios positivos sin acceso a inhibidores de CDK4/6 deben recibir un tratamiento endocrino óptimo con inhibidores de aromatasa (letrozol) según BIG 1-98, complementado con ácido zoledrónico adyuvante (metaanálisis EBCTCG: reducción del riesgo de recurrencia ósea y de mortalidad) y valoración de extensión endocrina.",
    "guideline_ref": "ASCO Living Guideline v2026.1.0: Rec #4, #5; ESMO Early Breast Cancer 2024: Sec 4.2.1",
    "trial_dois": [
      "10.1056/NEJMoa052258",
      "10.1016/S0140-6736(15)60908-4"
    ],
    "drug_names": [
      "Letrozol",
      "Ácido zoledrónico"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente de alto riesgo (pN2a) en Tier 3 sin acceso a CDK4/6: optimizar letrozol + ácido zoledrónico y extensión.",
    "molecular_subtypes": [
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 2,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Estadio IIA sin ganglios (pT2 pN0) de alto riesgo biológico: ribociclib adyuvante 3 años (NATALEE)",
    "vignette": "Mujer de 58 años posmenopáusica intervenida de tumorectomía con ganglio centinela negativo por carcinoma ductal invasivo de 3.2 cm (pT2 pN0 M0). Receptores de estrógeno 80 %, receptores de progesterona 70 %, HER2 0, con grado histológico 3 y Ki-67 del 32 % (alto riesgo proliferativo). El centro dispone de inhibidores de aromatasa y ribociclib adyuvante, pero abemaciclib no está autorizado en ficha local para pacientes sin afectación ganglionar. Contexto: recursos intermedios [Tier 2].",
    "vignette_data": [
      {
        "label": "Estadio patológico",
        "value": "pT2 pN0 M0 (estadio IIA)"
      },
      {
        "label": "Factores de alto riesgo",
        "value": "Grado 3, Ki-67 32%, tumor 3.2 cm"
      },
      {
        "label": "Disponibilidad",
        "value": "Ribociclib disponible en N0 alto riesgo"
      }
    ],
    "stem": "¿Cuál es el inhibidor de CDK4/6 adyuvante indicado según la evidencia de los ensayos clínicos?",
    "options": [
      {
        "letter": "A",
        "body": "Inhibidor de la aromatasa (letrozol o anastrozol) más ribociclib (400 mg al día, 3 semanas activo / 1 semana descanso) por 3 años.",
        "hint": "Criterios de inclusión de NATALEE cumplidos en N0",
        "is_correct": true,
        "explanation": "Correcta. El ensayo NATALEE (Slamon et al.) incluyó específicamente a pacientes con cáncer de mama temprano RH+/HER2− en estadio IIA con ganglios negativos (T2 N0) si presentaban factores de alto riesgo biológico (grado 3 o grado 2 con Ki-67 ≥20 %). Ribociclib demostró una reducción significativa de la recurrencia invasiva (HR 0.75; p = 0.003). A diferencia de abemaciclib (monarchE, que exige N+), ribociclib está indicado en este subgrupo.",
        "drugs_used": [
          "Letrozol",
          "Ribociclib"
        ]
      },
      {
        "letter": "B",
        "body": "Abemaciclib 150 mg dos veces al día por 2 años más letrozol.",
        "hint": "monarchE no incluyó pacientes con ganglios negativos",
        "is_correct": false,
        "explanation": "Incorrecta. El ensayo monarchE requirió ganglios axilares positivos de forma obligatoria; abemaciclib no está aprobado ni validado en pacientes pN0.",
        "drugs_used": [
          "Letrozol",
          "Abemaciclib"
        ]
      },
      {
        "letter": "C",
        "body": "Palbociclib por 2 años más terapia endocrina.",
        "hint": "Ensayos negativos de palbociclib en adyuvancia",
        "is_correct": false,
        "explanation": "Incorrecta. Los ensayos adyuvantes con palbociclib (PALLAS y PENELOPE-B) fueron negativos y no lograron mejorar la supervivencia libre de enfermedad.",
        "drugs_used": [
          "Palbociclib",
          "Letrozol"
        ]
      },
      {
        "letter": "D",
        "body": "Olaparib por 1 año en monoterapia.",
        "hint": "PARPi sin mutación germinal demostrada",
        "is_correct": false,
        "explanation": "Incorrecta. Olaparib no está indicado en ausencia de mutación germinal en BRCA.",
        "drugs_used": [
          "Olaparib"
        ]
      },
      {
        "letter": "E",
        "body": "Tamoxifeno solo por 2 años.",
        "hint": "Tratamiento endocrino subóptimo",
        "is_correct": false,
        "explanation": "Incorrecta. En posmenopáusicas los inhibidores de aromatasa son superiores y la duración estándar es de al menos 5 años.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      }
    ],
    "rationale": "El ensayo de fase III NATALEE evaluó ribociclib (400 mg/día por 3 años) más un inhibidor de aromatasa en pacientes con cáncer de mama temprano estadio II y III, incluyendo a pacientes con estadio IIA con ganglios negativos (T2 N0) con grado 3 o grado 2 con Ki-67 elevado, demostrando una reducción significativa del 25 % en el riesgo de recurrencia invasiva (iDFS a 3 años 90.4 % vs 87.1 %; HR 0.75; IC 95 % 0.62–0.91; p = 0.003).",
    "guideline_ref": "ASCO Living Guideline v2026.1.0: Rec #11; NCCN Breast Cancer v4.2026: BINV-12",
    "trial_dois": [
      "10.1056/NEJMoa2305488"
    ],
    "drug_names": [
      "Letrozol",
      "Ribociclib"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente pT2 pN0 G3 Ki-67 32 % en Tier 2: ribociclib 3 años según NATALEE (no abemaciclib).",
    "molecular_subtypes": [
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 2,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Mutación germinal patogénica en BRCA1 con residual tras neoadyuvancia: olaparib adyuvante (OlympiA)",
    "vignette": "Mujer de 39 años premenopáusica con antecedente familiar de cáncer de mama y ovario portadora de una variante patogénica germinal en BRCA1 (gBRCA1+) diagnosticada de carcinoma ductal de mama cT3 cN1 M0 (RE 75 %, RP 0 %, HER2 0, Ki-67 45 %). Recibió quimioterapia neoadyuvante con antraciclinas y taxanos. La mastectomía posneoadyuvante informa persistencia de enfermedad residual invasiva con CPS+EG score elevado (ypT2 ypN1a). El centro dispone de estudio genético germinal, olaparib y terapia endocrina. Contexto: recursos intermedios [Tier 2].",
    "vignette_data": [
      {
        "label": "Mutación germinal",
        "value": "gBRCA1 patogénica"
      },
      {
        "label": "Cirugía posneoadyuvancia",
        "value": "ypT2 ypN1a (enfermedad residual, CPS+EG alto)"
      },
      {
        "label": "Biomarcadores",
        "value": "RE 75%, RP 0%, HER2 0"
      }
    ],
    "stem": "¿Cuál es la terapia dirigida adyuvante prioritaria según el ensayo OlympiA y las recomendaciones ASCO?",
    "options": [
      {
        "letter": "A",
        "body": "Olaparib oral (300 mg dos veces al día) por 1 año, combinado con terapia endocrina adyuvante (supresión ovárica más inhibidor de la aromatasa).",
        "hint": "Prioridad de olaparib en gBRCA alto riesgo (ASCO #15-16)",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo OlympiA (Tutt et al.), olaparib por 1 año redujo significativamente la recurrencia invasiva (HR 0.58; p < 0.001) y la mortalidad global (HR 0.68) en pacientes con mutación germinal en BRCA1/2 de alto riesgo. En pacientes RH+, las recomendaciones #15 y #16 de ASCO priorizan formalmente a olaparib sobre los inhibidores de CDK4/6, combinándolo con la terapia endocrina con supresión ovárica.",
        "drugs_used": [
          "Olaparib",
          "Goserelina",
          "Letrozol"
        ]
      },
      {
        "letter": "B",
        "body": "Abemaciclib por 2 años en monoterapia excluyendo olaparib y la terapia endocrina.",
        "hint": "Omitir olaparib y terapia endocrina",
        "is_correct": false,
        "explanation": "Incorrecta. En portadoras de gBRCA de alto riesgo, olaparib demostró beneficio en supervivencia global y debe priorizarse; además, abemaciclib requiere terapia endocrina.",
        "drugs_used": [
          "Abemaciclib"
        ]
      },
      {
        "letter": "C",
        "body": "Capecitabina adyuvante por 8 ciclos en monoterapia.",
        "hint": "Capecitabina en lugar de PARPi en gBRCA",
        "is_correct": false,
        "explanation": "Incorrecta. En presencia de mutación patogénica en BRCA1 y enfermedad residual de alto riesgo, olaparib es categóricamente superior a la quimioterapia con capecitabina.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "D",
        "body": "Trastuzumab emtansina (T-DM1) adyuvante por 14 ciclos.",
        "hint": "ADC para HER2 positivo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es HER2 negativo (IHC 0).",
        "drugs_used": [
          "Trastuzumab emtansina"
        ]
      },
      {
        "letter": "E",
        "body": "Observación clínica sin ningún fármaco oral.",
        "hint": "Omisión de tratamiento en residual de alto riesgo",
        "is_correct": false,
        "explanation": "Incorrecta. Omitir el tratamiento adyuvante en una paciente gBRCA1+ con residuo ypN1a conlleva un pronóstico desfavorable evitable.",
        "drugs_used": []
      }
    ],
    "rationale": "El ensayo de fase III OlympiA demostró que olaparib adyuvante por 1 año en pacientes con cáncer de mama temprano y mutación germinal en BRCA1 o BRCA2 con alto riesgo de recaída mejora significativamente la supervivencia libre de enfermedad invasiva a 3 años (85.9 % vs 77.1 %; p < 0.001). Las guías ASCO (#15–16) priorizan olaparib sobre los CDK4/6 en esta población.",
    "guideline_ref": "ASCO Living Guideline v2026.1.0: Rec #15, #16; ESMO Early Breast Cancer 2024: Sec 4.2.3",
    "trial_dois": [
      "10.1056/NEJMoa2105215"
    ],
    "drug_names": [
      "Olaparib",
      "Goserelina",
      "Letrozol"
    ],
    "notes_for_reviewer": "Dato decisivo: Portadora de gBRCA1 con residual posneoadyuvancia en Tier 2: olaparib 1 año priorizado sobre CDK4/6 más OFS + letrozol.",
    "molecular_subtypes": [
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Paciente joven con sospecha de variante germinal en centro Tier 3 sin prueba genética ni olaparib",
    "vignette": "Mujer de 38 años premenopáusica tratada con mastectomía y quimioterapia neoadyuvante con doxorrubicina-ciclofosfamida y paclitaxel por adenocarcinoma ductal de mama derecha de 3.5 cm (RE 80 %, RP 60 %, HER2 0, Ki-67 35 %). Presenta persistencia de enfermedad residual invasiva (ypT1c ypN1a). Su madre falleció por cáncer de ovario a los 45 años. En el hospital distrital no se dispone de secuenciación germinal de BRCA ni acceso a olaparib, pero se cuenta con goserelina, letrozol y ácido zoledrónico. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Edad y antecedentes",
        "value": "38 años, antecedente familiar de primer grado cáncer de ovario"
      },
      {
        "label": "Estadio quirúrgico",
        "value": "ypT1c ypN1a (residual)"
      },
      {
        "label": "Disponibilidad genética",
        "value": "Prueba BRCA y olaparib no disponibles"
      }
    ],
    "stem": "¿Cuál es la conducta médica adyuvante adecuada que debe implementarse en este centro?",
    "options": [
      {
        "letter": "A",
        "body": "Iniciar supresión ovárica con agonista de GnRH (goserelina) más inhibidor de la aromatasa (letrozol) por al menos 5 años, asociar ácido zoledrónico adyuvante y tramitar la derivación a consejo genético cuando sea factible.",
        "hint": "Manejo óptimo alcanzable en Tier 3 con derivación",
        "is_correct": true,
        "explanation": "Correcta. En Tier 3, ante la falta de prueba germinal y olaparib, no debe demorarse el inicio de la terapia endocrina intensificada con supresión ovárica más inhibidor de la aromatasa y bifosfonatos adyuvantes, gestionando paralelamente la derivación a un centro de referencia para estudio genético y eventual salpingooforectomía reductora de riesgo.",
        "drugs_used": [
          "Goserelina",
          "Letrozol",
          "Ácido zoledrónico"
        ]
      },
      {
        "letter": "B",
        "body": "Administrar capecitabina en monoterapia omitiendo la terapia endocrina.",
        "hint": "Omitir supresión ovárica en tumor RE 80%",
        "is_correct": false,
        "explanation": "Incorrecta. En tumores luminales, la hormonoterapia con supresión ovárica es el eje curativo indispensable.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "C",
        "body": "Prescribir olaparib sin dosis definida de forma empírica.",
        "hint": "Fármaco fuera de vademécum Tier 3",
        "is_correct": false,
        "explanation": "Incorrecta. Olaparib no está disponible en Tier 3 y no debe prescribirse sin confirmación genética.",
        "drugs_used": [
          "Olaparib"
        ]
      },
      {
        "letter": "D",
        "body": "Suspender todo tratamiento y esperar a que la paciente cumpla 50 años.",
        "hint": "Omisión terapéutica",
        "is_correct": false,
        "explanation": "Incorrecta. La omisión terapéutica en una paciente joven con residuo ypN1a conlleva un altísimo riesgo de metástasis.",
        "drugs_used": []
      },
      {
        "letter": "E",
        "body": "Administrar tamoxifeno solo por 2 años sin análogo de GnRH.",
        "hint": "Subtratamiento en paciente joven de alto riesgo",
        "is_correct": false,
        "explanation": "Incorrecta. SOFT demostró la necesidad de supresión ovárica en mujeres jóvenes con afectación ganglionar.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      }
    ],
    "rationale": "En centros con recursos limitados (Tier 3) sin acceso a pruebas germinales de BRCA ni inhibidores de PARP, la conducta curativa estándar se fundamenta en la intensificación de la terapia endocrina con análogos de GnRH e inhibidores de la aromatasa según los ensayos SOFT/TEXT y la protección con bifosfonatos adyuvantes (EBCTCG), coordinando el consejo genético diferido.",
    "guideline_ref": "ASCO Living Guideline v2026.1.0: Rec #3; ESMO Early Breast Cancer 2024: Sec 4.2.2",
    "trial_dois": [
      "10.1056/NEJMoa1404037",
      "10.1016/S0140-6736(15)60908-4"
    ],
    "drug_names": [
      "Goserelina",
      "Letrozol",
      "Ácido zoledrónico"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente joven con sospecha germinal en Tier 3 sin acceso a PARPi: maximizar terapia endocrina con goserelina + letrozol + ácido zoledrónico.",
    "molecular_subtypes": [
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Posmenopáusica con osteoporosis grave establecida: elección entre IA con protección ósea o tamoxifeno",
    "vignette": "Mujer de 67 años posmenopáusica con antecedente de fractura de cadera previa y densitometría ósea basal que informa osteoporosis grave (T-score en columna lumbar de -3.4 y en cuello femoral de -3.2) consulta tras resección de carcinoma ductal infiltrante pT1c pN0 M0 (RE 90 %, RP 80 %, HER2 0, Ki-67 12 %). Se evalúa el inicio de la terapia endocrina adyuvante. El centro cuenta con inhibidores de aromatasa, tamoxifeno, ácido zoledrónico y denosumab. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Estadio patológico",
        "value": "pT1c pN0 M0"
      },
      {
        "label": "Densitometría ósea",
        "value": "T-score -3.4 (osteoporosis grave con fractura previa)"
      },
      {
        "label": "Biomarcadores",
        "value": "RE 90%, RP 80%, HER2 0"
      }
    ],
    "stem": "¿Cuál es la estrategia endocrina y ósea más equilibrada según las guías ASCO y ESMO?",
    "options": [
      {
        "letter": "A",
        "body": "Iniciar tamoxifeno (20 mg/día) por 5 años (que preserva la densidad mineral ósea en posmenopáusicas) o un inhibidor de la aromatasa asociado de forma estricta y simultánea a terapia antirresortiva potente con denosumab o ácido zoledrónico.",
        "hint": "Recomendación #4 de ASCO en riesgo osteoporótico severo",
        "is_correct": true,
        "explanation": "Correcta. Aunque los inhibidores de aromatasa son la clase preferente en posmenopáusicas (BIG 1-98), la recomendación #4 de ASCO especifica que tamoxifeno es una alternativa válida si los inhibidores de aromatasa no son adecuados o presentan contraindicaciones de tolerancia (como osteoporosis grave con fracturas). Si se opta por un inhibidor de aromatasa, debe prescribirse conjuntamente terapia antirresortiva intensiva.",
        "drugs_used": [
          "Tamoxifeno",
          "Letrozol",
          "Denosumab"
        ]
      },
      {
        "letter": "B",
        "body": "Iniciar letrozol en monoterapia sin evaluar ni tratar la masa ósea.",
        "hint": "Riesgo inaceptable de nuevas fracturas por fragilidad",
        "is_correct": false,
        "explanation": "Incorrecta. Los inhibidores de aromatasa reducen drásticamente los estrógenos acelerando la resorción ósea; prescribirlos sin soporte en osteoporosis severa provocaría nuevas fracturas.",
        "drugs_used": [
          "Letrozol"
        ]
      },
      {
        "letter": "C",
        "body": "Suspender todo tratamiento endocrino para evitar cualquier efecto óseo.",
        "hint": "Omisión injustificada de terapia adyuvante",
        "is_correct": false,
        "explanation": "Incorrecta. Omitir la terapia endocrina priva a la paciente del beneficio antitumoral; tamoxifeno ejerce un efecto agonista estrogénico protector en el hueso en mujeres posmenopáusicas.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Administrar quimioterapia con docetaxel para evitar fármacos orales.",
        "hint": "Quimioterapia desproporcionada",
        "is_correct": false,
        "explanation": "Incorrecta. En un tumor pT1c pN0 Luminal A la quimioterapia no tiene indicación y también deteriora la masa ósea.",
        "drugs_used": [
          "Docetaxel"
        ]
      },
      {
        "letter": "E",
        "body": "Administrar abemaciclib adyuvante por 2 años.",
        "hint": "CDK4/6 sin indicación",
        "is_correct": false,
        "explanation": "Incorrecta. Abemaciclib no está indicado en tumores pT1c pN0.",
        "drugs_used": [
          "Abemaciclib"
        ]
      }
    ],
    "rationale": "La recomendación #4 de la guía ASCO establece que los inhibidores de aromatasa son el tratamiento preferente en posmenopáusicas (ensayo BIG 1-98: HR 0.81; p = 0.003 frente a tamoxifeno), pero reconoce explícitamente a tamoxifeno como alternativa idónea si existen comorbilidades óseas graves o intolerancia, o bien la asociación mandataria de inhibidores de aromatasa con agentes modificadores óseos.",
    "guideline_ref": "ASCO Living Guideline v2026.1.0: Rec #4; ESMO Early Breast Cancer 2024: Sec 4.2.1",
    "trial_dois": [
      "10.1056/NEJMoa052258"
    ],
    "drug_names": [
      "Tamoxifeno",
      "Letrozol",
      "Denosumab"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente con osteoporosis severa (T-score -3.4): individualización con tamoxifeno o IA + denosumab/zoledrónico según ASCO #4.",
    "molecular_subtypes": [
      "luminal_a"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 1,
    "title": "Posmenopáusica estándar sin comorbilidad ósea en Tier 3: inhibidor de aromatasa (BIG 1-98)",
    "vignette": "Mujer de 61 años posmenopáusica sin comorbilidades relevantes (densitometría ósea con osteopenia leve T-score -1.2) consulta tras cirugía conservadora por carcinoma ductal invasivo pT1c pN0 M0 (1.6 cm, RE 90 %, RP 85 %, HER2 0, Ki-67 14 %). El centro distrital dispone de letrozol, anastrozol y tamoxifeno. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Estado",
        "value": "Posmenopáusica 61 años"
      },
      {
        "label": "Estadio patológico",
        "value": "pT1c pN0 M0"
      },
      {
        "label": "Hueso",
        "value": "Osteopenia leve (T-score -1.2)"
      }
    ],
    "stem": "¿Cuál es el tratamiento endocrino adyuvante de primera elección según el ensayo BIG 1-98?",
    "options": [
      {
        "letter": "A",
        "body": "Inhibidor de la aromatasa no esteroideo (letrozol 2.5 mg/día o anastrozol 1 mg/día) por 5 años, complementado con suplementos de calcio y vitamina D.",
        "hint": "Estándar superior a tamoxifeno en posmenopáusicas",
        "is_correct": true,
        "explanation": "Correcta. El ensayo de fase III BIG 1-98 demostró que letrozol reduce significativamente la recurrencia en un 19 % frente a tamoxifeno en mujeres posmenopáusicas (HR 0.81; p = 0.003). En ausencia de osteoporosis severa, los inhibidores de aromatasa son la primera elección universal en Tier 3.",
        "drugs_used": [
          "Letrozol"
        ]
      },
      {
        "letter": "B",
        "body": "Tamoxifeno por solo 2 años y suspender.",
        "hint": "Duración subóptima",
        "is_correct": false,
        "explanation": "Incorrecta. 2 años de tamoxifeno es una duración subóptima; la duración mínima demostrada es de 5 años.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "C",
        "body": "Quimioterapia adyuvante con 4 ciclos de ciclofosfamida y doxorrubicina.",
        "hint": "Quimioterapia innecesaria en Luminal A bajo riesgo",
        "is_correct": false,
        "explanation": "Incorrecta. En un tumor pT1c pN0 Luminal A la quimioterapia no aporta beneficio.",
        "drugs_used": [
          "Doxorrubicina",
          "Ciclofosfamida"
        ]
      },
      {
        "letter": "D",
        "body": "Observación sin medicación al tener márgenes quirúrgicos negativos.",
        "hint": "Omisión de terapia adyuvante",
        "is_correct": false,
        "explanation": "Incorrecta. La hormonoterapia reduce más del 40 % el riesgo de recurrencia a distancia y muerte.",
        "drugs_used": []
      },
      {
        "letter": "E",
        "body": "Administrar goserelina mensual sin ningún fármaco oral.",
        "hint": "Supresión ovárica en posmenopáusica",
        "is_correct": false,
        "explanation": "Incorrecta. Los análogos de GnRH no tienen indicación en mujeres posmenopáusicas que ya no tienen función ovárica activa.",
        "drugs_used": [
          "Goserelina"
        ]
      }
    ],
    "rationale": "El ensayo colaborativo BIG 1-98 (8010 pacientes) demostró que el tratamiento adyuvante con letrozol durante 5 años en mujeres posmenopáusicas con receptores hormonales positivos produce una reducción estadísticamente significativa del 19 % en eventos de supervivencia libre de enfermedad en comparación con tamoxifeno (HR 0.81; IC 95 % 0.70–0.93; p = 0.003).",
    "guideline_ref": "ASCO Living Guideline v2026.1.0: Rec #4; ESMO Early Breast Cancer 2024: Sec 4.2.1",
    "trial_dois": [
      "10.1056/NEJMoa052258"
    ],
    "drug_names": [
      "Letrozol"
    ],
    "notes_for_reviewer": "Dato decisivo: Posmenopáusica estándar en Tier 3: letrozol 5 años como fármaco preferente según BIG 1-98.",
    "molecular_subtypes": [
      "luminal_a"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Extensión de hormonoterapia adyuvante tras 5 años de tamoxifeno en paciente con afectación ganglionar inicial (ATLAS)",
    "vignette": "Mujer de 52 años que inició tamoxifeno a los 47 años tras cirugía conservadora y quimioterapia por carcinoma de mama pT2 pN1a M0 (2 ganglios positivos, RE 95 %, RP 85 %, HER2 0). Acaba de cumplir 5 años ininterrumpidos de tamoxifeno con buena tolerancia. Los análisis hormonales confirman que continúa en estado premenopáusico con menstruaciones periódicas. Consulta si debe suspender el tamoxifeno o continuar el tratamiento. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Tratamiento recibido",
        "value": "5 años de tamoxifeno completados"
      },
      {
        "label": "Estado menopáusico",
        "value": "Continúa premenopáusica"
      },
      {
        "label": "Estadio inicial",
        "value": "pT2 pN1a M0 (ganglios positivos)"
      }
    ],
    "stem": "¿Cuál es la conducta adyuvante más apropiada según los ensayos de hormonoterapia extendida?",
    "options": [
      {
        "letter": "A",
        "body": "Continuar el tratamiento con tamoxifeno por 5 años adicionales hasta completar un total de 10 años.",
        "hint": "Beneficio demostrado en ATLAS a 10 años",
        "is_correct": true,
        "explanation": "Correcta. En el ensayo internacional ATLAS (Davies et al.), extender el tratamiento con tamoxifeno a 10 años en comparación con suspender a los 5 años redujo significativamente la recurrencia tardía (HR 0.84; p = 0.002) y la mortalidad por cáncer de mama a partir del año 10 (reducción del 29 %), siendo especialmente beneficioso en pacientes con afectación ganglionar inicial que permanecen premenopáusicas.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "B",
        "body": "Suspender definitivamente el tamoxifeno asegurando que más de 5 años no aporta beneficio adicional.",
        "hint": "Ignorar datos de ATLAS",
        "is_correct": false,
        "explanation": "Incorrecta. Suspender a los 5 años expone a la paciente a recurrencias tardías, que representan más de la mitad de las recidivas en tumores luminales.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Cambiar de inmediato a un inhibidor de la aromatasa (letrozol) en monoterapia sin supresión ovárica.",
        "hint": "Contraindicación de IA en premenopáusicas",
        "is_correct": false,
        "explanation": "Incorrecta. Al permanecer premenopáusica, un inhibidor de aromatasa en monoterapia está formalmente contraindicado.",
        "drugs_used": [
          "Letrozol"
        ]
      },
      {
        "letter": "D",
        "body": "Iniciar quimioterapia con capecitabina por 1 año.",
        "hint": "Quimioterapia no indicada en extensión",
        "is_correct": false,
        "explanation": "Incorrecta. La quimioterapia no tiene papel en la terapia adyuvante extendida en pacientes libres de progresión.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "E",
        "body": "Administrar abemaciclib adyuvante en monoterapia por 2 años.",
        "hint": "CDK4/6 tardío sin indicación",
        "is_correct": false,
        "explanation": "Incorrecta. Abemaciclib se inicia junto con la hormonoterapia inicial, no como monoterapia tras 5 años de tamoxifeno.",
        "drugs_used": [
          "Abemaciclib"
        ]
      }
    ],
    "rationale": "El ensayo de fase III ATLAS demostró que continuar tamoxifeno hasta 10 años en mujeres con tumores RE positivos reduce en un 16 % el riesgo de recurrencia (HR 0.84; p = 0.002) y disminuye la mortalidad por cáncer de mama a partir del décimo año tras el diagnóstico, consolidando la recomendación #5 de ASCO para pacientes con riesgo intermedio o alto.",
    "guideline_ref": "ASCO Living Guideline v2026.1.0: Rec #5; ESMO Early Breast Cancer 2024: Sec 4.2.1",
    "trial_dois": [
      "10.1016/S0140-6736(12)61963-1"
    ],
    "drug_names": [
      "Tamoxifeno"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente premenopáusica con ganglios positivos que completó 5 años de tamoxifeno en Tier 3: extender tamoxifeno a 10 años (ATLAS).",
    "molecular_subtypes": [
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 1,
    "title": "Prevención de metástasis óseas y ganancia de supervivencia con ácido zoledrónico adyuvante en posmenopáusica",
    "vignette": "Mujer de 63 años posmenopáusica tratada con mastectomía y quimioterapia por carcinoma ductal pT2 pN1a M0 (2 de 8 ganglios positivos, RE 90 %, RP 80 %, HER2 0, Ki-67 18 %). Se encuentra en tratamiento adyuvante con letrozol. El oncólogo evalúa medidas para reducir el riesgo de recidiva esquelética y mejorar la supervivencia global. El hospital distrital dispone de ácido zoledrónico intravenoso. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Estado",
        "value": "Posmenopáusica 63 años"
      },
      {
        "label": "Estadio patológico",
        "value": "pT2 pN1a M0"
      },
      {
        "label": "Tratamiento actual",
        "value": "Letrozol adyuvante"
      }
    ],
    "stem": "¿Cuál es la terapia adyuvante modificadora ósea respaldada por metaanálisis para mejorar la supervivencia?",
    "options": [
      {
        "letter": "A",
        "body": "Administrar ácido zoledrónico intravenoso (4 mg cada 6 meses) por un total de 3 años, asociado a suplementos de calcio y vitamina D.",
        "hint": "Evidencia del metaanálisis EBCTCG en posmenopáusicas",
        "is_correct": true,
        "explanation": "Correcta. El metaanálisis de datos individuales del EBCTCG (Lancet 2015) demostró que en mujeres posmenopáusicas, el uso de bifosfonatos adyuvantes (ácido zoledrónico semestral) produce una reducción estadísticamente significativa de las metástasis óseas (HR 0.72) y una reducción del 18 % en la mortalidad por cáncer de mama a 10 años (HR 0.82; p = 0.002). Las guías ESMO y ASCO lo recomiendan formalmente.",
        "drugs_used": [
          "Ácido zoledrónico"
        ]
      },
      {
        "letter": "B",
        "body": "Prescribir denosumab 120 mg mensual de forma obligatoria.",
        "hint": "Dosis y fármaco no accesible en Tier 3",
        "is_correct": false,
        "explanation": "Incorrecta. Denosumab no demostró beneficio consistente en supervivencia en el metaanálisis del EBCTCG y no está disponible en Tier 3.",
        "drugs_used": [
          "Denosumab"
        ]
      },
      {
        "letter": "C",
        "body": "No administrar ningún bifosfonato asegurando que solo sirven para la osteoporosis pero no impactan en el cáncer.",
        "hint": "Desconocimiento del impacto en supervivencia",
        "is_correct": false,
        "explanation": "Incorrecta. El beneficio de los bifosfonatos en supervivencia global en posmenopáusicas está ampliamente demostrado.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Administrar ácido zoledrónico diario por vía oral en dosis altas.",
        "hint": "Vía y posología errónea",
        "is_correct": false,
        "explanation": "Incorrecta. El ácido zoledrónico se administra exclusivamente por vía intravenosa semestral.",
        "drugs_used": [
          "Ácido zoledrónico"
        ]
      },
      {
        "letter": "E",
        "body": "Sustituir el letrozol por ácido zoledrónico exclusivo.",
        "hint": "Sustitución indebida de hormonoterapia",
        "is_correct": false,
        "explanation": "Incorrecta. El ácido zoledrónico es un adyuvante sinérgico, no un reemplazo de la terapia endocrina.",
        "drugs_used": [
          "Ácido zoledrónico"
        ]
      }
    ],
    "rationale": "El metaanálisis colaborativo del EBCTCG sobre 18 766 mujeres demostró que en pacientes posmenopáusicas el tratamiento adyuvante con bifosfonatos reduce significativamente las recurrencias óseas (HR 0.72; IC 95 % 0.60–0.86; p = 0.0002) y la mortalidad por cáncer de mama a 10 años (HR 0.82; IC 95 % 0.73–0.93; p = 0.002), constituyendo una intervención de alto valor y bajo costo disponible en Tier 3.",
    "guideline_ref": "ESMO Early Breast Cancer CPG 2024: Sec 4.2.4; ASCO CPG on Bone-Modifying Agents",
    "trial_dois": [
      "10.1016/S0140-6736(15)60908-4"
    ],
    "drug_names": [
      "Ácido zoledrónico"
    ],
    "notes_for_reviewer": "Dato decisivo: Posmenopáusica con ganglios positivos en Tier 3: indicación de ácido zoledrónico semestral por 3 años según EBCTCG.",
    "molecular_subtypes": [
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Esquema de quimioterapia sin antraciclinas (TC) en paciente con cardiopatía isquémica previa (USOR 9735)",
    "vignette": "Mujer de 68 años posmenopáusica con antecedentes de cardiopatía isquémica (infarto agudo de miocardio tratado con angioplastia hace 3 años, FEVI conservada del 55 %) presenta carcinoma ductal infiltrante de 2.4 cm con 2 ganglios axilares positivos (pT2 pN1a M0). Receptores de estrógeno 85 %, receptores de progesterona 60 %, HER2 0, Ki-67 35 % y Recurrence Score alto de 28. Se requiere quimioterapia adyuvante pero se debe minimizar el riesgo cardiotóxico. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Antecedente",
        "value": "Cardiopatía isquémica previa"
      },
      {
        "label": "Estadio patológico",
        "value": "pT2 pN1a M0"
      },
      {
        "label": "Oncotype DX RS",
        "value": "28 (alto riesgo genómico)"
      }
    ],
    "stem": "¿Cuál es el esquema de quimioterapia adyuvante de elección para esta paciente según la recomendación #6 de ASCO?",
    "options": [
      {
        "letter": "A",
        "body": "Docetaxel más ciclofosfamida (esquema TC: docetaxel 75 mg/m2 y ciclofosfamida 600 mg/m2) cada 3 semanas por 4 ciclos con soporte de G-CSF.",
        "hint": "Esquema libre de antraciclinas validado en USOR 9735",
        "is_correct": true,
        "explanation": "Correcta. El ensayo USOR 9735 (Jones et al.) demostró que 4 ciclos de docetaxel más ciclofosfamida (TC) fueron superiores a 4 ciclos de doxorrubicina más ciclofosfamida (AC) en DFS y supervivencia global a 7 años (87 % vs 82 %; HR 0.69; p = 0.032). La recomendación #6 de ASCO avala el esquema TC como opción preferente en pacientes con cardiopatía o riesgo cardiovascular elevado.",
        "drugs_used": [
          "Docetaxel",
          "Ciclofosfamida"
        ]
      },
      {
        "letter": "B",
        "body": "Doxorrubicina en dosis densas más ciclofosfamida seguido de paclitaxel semanal (AC-T).",
        "hint": "Cardiotoxicidad inadmisible de antraciclina en cardiopatía",
        "is_correct": false,
        "explanation": "Incorrecta. El uso de doxorrubicina está desaconsejado en pacientes con cardiopatía isquémica previa por el riesgo de insuficiencia cardíaca congestiva.",
        "drugs_used": [
          "Doxorrubicina",
          "Ciclofosfamida",
          "Paclitaxel"
        ]
      },
      {
        "letter": "C",
        "body": "Omitir la quimioterapia e iniciar hormonoterapia sola con letrozol a pesar del RS 28.",
        "hint": "Subtratamiento en alto riesgo genómico con ganglios positivos",
        "is_correct": false,
        "explanation": "Incorrecta. En pacientes con ganglios positivos y RS de 28, la quimioterapia reduce significativamente el riesgo de recurrencia.",
        "drugs_used": [
          "Letrozol"
        ]
      },
      {
        "letter": "D",
        "body": "Trastuzumab en monoterapia adyuvante por 1 año.",
        "hint": "Terapia dirigida en tumor HER2 negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es HER2 negativo (IHC 0).",
        "drugs_used": [
          "Trastuzumab"
        ]
      },
      {
        "letter": "E",
        "body": "Capecitabina en monoterapia oral por 6 meses.",
        "hint": "Esquema no estándar en adyuvancia de entrada",
        "is_correct": false,
        "explanation": "Incorrecta. La capecitabina en monoterapia es inferior al esquema TC en adyuvancia.",
        "drugs_used": [
          "Capecitabina"
        ]
      }
    ],
    "rationale": "El ensayo USOR 9735 demostró la superioridad en supervivencia global de 4 ciclos de docetaxel más ciclofosfamida (TC) frente a doxorrubicina y ciclofosfamida (AC) (OS a 7 años 87 % vs 82 %; HR 0.69; IC 95 % 0.50–0.97). La guía ASCO (recomendación #6) aconseja el esquema TC libre de antraciclinas en pacientes con riesgo cardíaco o edad avanzada que requieren quimioterapia.",
    "guideline_ref": "ASCO Living Guideline v2026.1.0: Rec #6; ESMO Early Breast Cancer 2024: Sec 4.2.1",
    "trial_dois": [
      "10.1200/JCO.2008.18.4028"
    ],
    "drug_names": [
      "Docetaxel",
      "Ciclofosfamida"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente con cardiopatía isquémica y RS 28 en Tier 1: quimioterapia con esquema TC sin antraciclina (USOR 9735).",
    "molecular_subtypes": [
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 3,
    "title": "Tumor con receptores de estrógeno muy bajos (RE 5%): manejo neoadyuvante tipo triple negativo (ASCO #2/#9)",
    "vignette": "Mujer de 42 años premenopáusica consulta por nódulo palpable en mama derecha de 3.5 cm con adenopatía axilar móvil confirmada histológicamente (cT2 cN1 M0). La biopsia tumoral demuestra carcinoma invasivo pobremente diferenciado (grado 3), receptores de estrógeno débilmente positivos en el 5 % de las células tumorales (RE bajo), receptores de progesterona 0 %, HER2 negativo (IHC 0) e Ki-67 75 %. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Estadio clínico",
        "value": "cT2 cN1 M0"
      },
      {
        "label": "Inmunohistoquímica",
        "value": "RE 5% (ER-low), RP 0%, HER2 0, Ki-67 75%"
      },
      {
        "label": "Grado",
        "value": "Grado 3"
      }
    ],
    "stem": "¿Cuál es la estrategia terapéutica neoadyuvante recomendada para tumores con RE bajo (1–9 %) según las recomendaciones ASCO?",
    "options": [
      {
        "letter": "A",
        "body": "Tratar el tumor con quimioterapia neoadyuvante intensiva tipo triple negativo (esquema basado en taxanos, carboplatino y antraciclinas ± inmunoterapia según KEYNOTE-522).",
        "hint": "Biología y respuesta clínica tipo basal de los tumores ER-low",
        "is_correct": true,
        "explanation": "Correcta. Las guías ASCO (#2 y #9) y ESMO establecen que los tumores con receptores de estrógeno bajos (1–9 %) tienen un comportamiento biológico, molecular y clínico idéntico al cáncer de mama triple negativo, con mínima respuesta endocrina y alta sensibilidad a la quimioterapia con platinos e inmunoterapia. Deben tratarse con regímenes neoadyuvantes tipo triple negativo.",
        "drugs_used": [
          "Paclitaxel",
          "Carboplatino",
          "Doxorrubicina",
          "Ciclofosfamida",
          "Pembrolizumab"
        ]
      },
      {
        "letter": "B",
        "body": "Iniciar hormonoterapia neoadyuvante exclusiva con letrozol y goserelina por 6 meses.",
        "hint": "Hormonoterapia ineficaz en RE <10%",
        "is_correct": false,
        "explanation": "Incorrecta. Los tumores con RE 5 % presentan tasas de respuesta endocrina casi nulas y riesgo de progresión rápida bajo hormonoterapia.",
        "drugs_used": [
          "Letrozol",
          "Goserelina"
        ]
      },
      {
        "letter": "C",
        "body": "Solicitar una plataforma de 21 genes (Oncotype DX) en la biopsia antes de decidir el tratamiento sistémico.",
        "hint": "Genómica no validada en ER-low",
        "is_correct": false,
        "explanation": "Incorrecta. Oncotype DX no está validado ni indicado en tumores con RE <10 %, los cuales son sistemáticamente de alto riesgo genómico.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Administrar doble bloqueo anti-HER2 con pertuzumab y trastuzumab.",
        "hint": "Fármacos en tumor HER2 negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es HER2 negativo (IHC 0).",
        "drugs_used": [
          "Trastuzumab",
          "Pertuzumab"
        ]
      },
      {
        "letter": "E",
        "body": "Cirugía radical con mastectomía inmediata sin tratamiento sistémico previo.",
        "hint": "Omisión de neoadyuvancia en estadio II localmente avanzado",
        "is_correct": false,
        "explanation": "Incorrecta. En un tumor cT2 cN1 de alta agresividad biológica, la neoadyuvancia es obligada para mejorar las tasas de erradicación ganglionar.",
        "drugs_used": []
      }
    ],
    "rationale": "Las recomendaciones #2 y #9 de la guía ASCO especifican que los carcinomas de mama con expresión de receptores de estrógeno baja (1–10 %) presentan características genómicas del subtipo basal y tasas de pCR similares al cáncer triple negativo, aconsejando regímenes neoadyuvantes tipo triple negativo (antraciclinas, taxanos, carboplatino y pembrolizumab según KEYNOTE-522).",
    "guideline_ref": "ASCO Living Guideline v2026.1.0: Rec #2, #9; ESMO Early Breast Cancer 2024: Sec 4.1",
    "trial_dois": [
      "10.1056/NEJMoa1910549"
    ],
    "drug_names": [
      "Paclitaxel",
      "Carboplatino",
      "Doxorrubicina",
      "Ciclofosfamida",
      "Pembrolizumab"
    ],
    "notes_for_reviewer": "Dato decisivo: Tumor RE bajo (5 %) en estadio cT2 cN1 en Tier 1: enfoque terapéutico neoadyuvante tipo triple negativo según ASCO #2 y #9.",
    "molecular_subtypes": [
      "luminal_b_her2neg"
    ]
  },
  {
    "tier": 1,
    "competency": "adverse_event_management",
    "difficulty": 2,
    "title": "Manejo de diarrea severa (Grado 3) asociada a abemaciclib adyuvante",
    "vignette": "Mujer de 54 años posmenopáusica que inició hace 3 semanas abemaciclib adyuvante (150 mg dos veces al día) más letrozol por carcinoma de mama pT2 pN2a M0. Acude al hospital de día por diarrea intensa con 8 deposiciones acuosas diarias sobre su hábito basal, cólicos abdominales intensos y signos de deshidratación leve a moderada (Grado 3 según CTCAE), a pesar de haber tomado loperamida ocasional. El examen físico descarta peritonismo y la analítica descarta insuficiencia renal grave. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Tratamiento",
        "value": "Abemaciclib 150 mg c/12h + Letrozol"
      },
      {
        "label": "Toxicidad",
        "value": "Diarrea Grado 3 (≥7 deposiciones/día)"
      },
      {
        "label": "Evolución",
        "value": "Semana 3 de tratamiento"
      }
    ],
    "stem": "¿Cuál es la conducta terapéutica reglada según la ficha técnica y el protocolo del ensayo monarchE?",
    "options": [
      {
        "letter": "A",
        "body": "Suspender temporalmente abemaciclib, administrar hidratación oral o intravenosa, optimizar loperamida pautada y, cuando la diarrea se resuelva a Grado ≤1, reanudar abemaciclib con una reducción de dosis a 100 mg dos veces al día.",
        "hint": "Algoritmo de suspensión y reducción de dosis en Grado 3",
        "is_correct": true,
        "explanation": "Correcta. Ante diarrea de Grado 3 por abemaciclib, las guías clínicas y la ficha técnica exigen suspender inmediatamente el fármaco hasta la resolución a Grado ≤1, hidratar, pautar loperamida reglada (4 mg al primer síntoma y 2 mg tras cada deposición) y reanudar con reducción obligatoria del nivel de dosis (de 150 mg a 100 mg cada 12 horas).",
        "drugs_used": [
          "Loperamida"
        ]
      },
      {
        "letter": "B",
        "body": "Continuar abemaciclib a la dosis completa de 150 mg c/12h añadiendo antibióticos orales profilácticos.",
        "hint": "Ignorar toxicidad Grado 3",
        "is_correct": false,
        "explanation": "Incorrecta. No suspender abemaciclib en diarrea Grado 3 expone a choque hipovolémico, desequilibrio electrolítico y colitis grave.",
        "drugs_used": [
          "Abemaciclib"
        ]
      },
      {
        "letter": "C",
        "body": "Suspender de forma definitiva e irreversible abemaciclib y el letrozol sin dar oportunidad a reducción de dosis.",
        "hint": "Suspensión definitiva prematura",
        "is_correct": false,
        "explanation": "Incorrecta. Más del 70 % de los pacientes toleran adecuadamente abemaciclib tras la primera reducción de dosis a 100 mg; suspender definitivamente priva a la paciente del beneficio en supervivencia.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Reemplazar abemaciclib por quimioterapia con capecitabina en dosis altas.",
        "hint": "Cambio de clase no indicado",
        "is_correct": false,
        "explanation": "Incorrecta. La diarrea es un efecto adverso manejable que no justifica cambiar a quimioterapia citotóxica.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "E",
        "body": "Reducir la dosis de letrozol a la mitad manteniendo abemaciclib a 150 mg c/12h.",
        "hint": "Fármaco causante incorrecto",
        "is_correct": false,
        "explanation": "Incorrecta. La diarrea es producida por la inhibición de CDK9/CDK4 en el epitelio intestinal por abemaciclib, no por letrozol.",
        "drugs_used": [
          "Abemaciclib",
          "Letrozol"
        ]
      }
    ],
    "rationale": "En el ensayo monarchE, la diarrea fue el evento adverso más frecuente (82.2 %, grado 3 en el 9.8 %), presentándose típicamente durante el primer mes. El protocolo demostró que la suspensión temporal hasta grado ≤1 junto con la reducción escalonada de dosis a 100 mg dos veces al día permite mantener la adherencia y el beneficio oncológico sin comprometer la eficacia de iDFS.",
    "guideline_ref": "ASCO Living Guideline v2026.1.0; monarchE Protocol Dose Modification Guidelines",
    "trial_dois": [
      "10.1200/JCO.20.02514"
    ],
    "drug_names": [
      "Abemaciclib",
      "Letrozol"
    ],
    "notes_for_reviewer": "Dato decisivo: Diarrea grado 3 por abemaciclib en Tier 1: suspensión temporal, hidratación, loperamida y reinicio a 100 mg c/12h.",
    "molecular_subtypes": [
      "luminal_b_her2neg"
    ]
  }
];
