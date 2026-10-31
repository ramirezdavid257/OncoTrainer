/**
 * 20 Casos Ancla para casesHer2Temprano
 */

export const casesHer2Temprano = [
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "HER2+ operable estadio IIA: indicación de neoadyuvancia con doble bloqueo",
    "vignette": "Mujer de 46 años premenopáusica, sin comorbilidades (ECOG 0, FEVI 64 %), consulta tras biopsia con aguja gruesa de nódulo en mama derecha de 2.6 cm y axila clínicamente negativa, confirmada ecográficamente (cT2 cN0 M0). El informe anatomopatológico e inmunohistoquímico demuestra carcinoma ductal infiltrante grado 3, receptores de estrógeno 0 %, receptores de progesterona 0 %, Ki-67 60 % y sobreexpresión de HER2 (IHC 3+). La paciente desea cirugía conservadora y consulta sobre la secuencia terapéutica recomendada. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Estadio clínico",
        "value": "cT2 cN0 M0 (IIA)"
      },
      {
        "label": "Inmunohistoquímica",
        "value": "RE 0%, RP 0%, HER2 3+, Ki-67 60%"
      },
      {
        "label": "FEVI basal",
        "value": "64%"
      }
    ],
    "stem": "¿Cuál es la conducta terapéutica inicial más recomendada según las guías vigentes?",
    "options": [
      {
        "letter": "A",
        "body": "Quimioterapia neoadyuvante con doble bloqueo anti-HER2 (régimen TCHP: docetaxel, carboplatino, trastuzumab y pertuzumab) por 6 ciclos antes de la cirugía.",
        "hint": "Estándar neoadyuvante en tumores ≥2 cm",
        "is_correct": true,
        "explanation": "Correcta. En tumores HER2+ ≥2 cm (cT2) o con ganglios positivos, las guías NCCN y ESMO recomiendan quimioterapia neoadyuvante con doble bloqueo (pertuzumab + trastuzumab). En NeoSphere y TRYPHAENA, el régimen neoadyuvante logró elevadas tasas de respuesta patológica completa (66.2 % en TCHP), permitiendo desescalar la cirugía y modular la adyuvancia según la respuesta.",
        "drugs_used": [
          "Docetaxel",
          "Carboplatino",
          "Trastuzumab",
          "Pertuzumab"
        ]
      },
      {
        "letter": "B",
        "body": "Mastectomía parcial oncológica y biopsia de ganglio centinela inmediata de entrada, reservando el tratamiento sistémico para el posoperatorio.",
        "hint": "Cirugía de entrada en tumor ≥2 cm",
        "is_correct": false,
        "explanation": "Incorrecta. En tumores HER2+ mayores a 2 cm, operar de entrada impide evaluar la respuesta in vivo a la terapia anti-HER2 y priva a la paciente de modular el tratamiento adyuvante con T-DM1 en caso de residuo o desescalar en caso de pCR.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Quimioterapia adyuvante exclusiva con paclitaxel semanal y trastuzumab tras cirugía conservadora.",
        "hint": "Esquema APT en estadio II",
        "is_correct": false,
        "explanation": "Incorrecta. El régimen APT (paclitaxel semanal + trastuzumab) está validado exclusivamente para tumores pequeños ≤3 cm con ganglios negativos (pT1b/c pN0) operados de entrada, no para tumores de 2.6 cm grado 3 candidatos a neoadyuvancia.",
        "drugs_used": [
          "Paclitaxel",
          "Trastuzumab"
        ]
      },
      {
        "letter": "D",
        "body": "Hormonoterapia neoadyuvante con inhibidor de aromatasa y supresión ovárica por 6 meses.",
        "hint": "Hormonoterapia en tumor RH negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es completamente negativo para receptores de estrógeno y progesterona (0 %), por lo que la hormonoterapia carece de diana biológica.",
        "drugs_used": [
          "Letrozol",
          "Goserelina"
        ]
      },
      {
        "letter": "E",
        "body": "Trastuzumab deruxtecan (T-DXd) neoadyuvante en monoterapia por 6 ciclos.",
        "hint": "ADC en neoadyuvancia temprana",
        "is_correct": false,
        "explanation": "Incorrecta. T-DXd no está aprobado como tratamiento neoadyuvante de entrada en cáncer de mama operable.",
        "drugs_used": [
          "Trastuzumab deruxtecan"
        ]
      }
    ],
    "rationale": "En cáncer de mama HER2 positivo en estadio II (≥cT2 o cN+), la quimioterapia neoadyuvante combinada con doble bloqueo anti-HER2 (trastuzumab y pertuzumab) es el estándar de referencia. En el ensayo NeoSphere, la adición de pertuzumab a docetaxel y trastuzumab aumentó significativamente la respuesta patológica completa (45.8 % vs 29.0 %; p = 0.0141). En TRYPHAENA, el régimen sin antraciclinas TCHP alcanzó una tasa de pCR del 66.2 % con excelente seguridad cardíaca.",
    "guideline_ref": "NCCN Breast Cancer Guidelines v4.2026: BINV-11; ESMO Early Breast Cancer CPG 2024: Sec 4.1",
    "trial_dois": [
      "10.1016/S1470-2045(11)70336-9",
      "10.1093/annonc/mdt182"
    ],
    "drug_names": [
      "Docetaxel",
      "Carboplatino",
      "Trastuzumab",
      "Pertuzumab"
    ],
    "notes_for_reviewer": "Dato decisivo: Estadio cT2 cN0 (tumor >2 cm) con indicación categórica de neoadyuvancia con doble bloqueo en Tier 1.",
    "molecular_subtypes": [
      "her2_enriquecido"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "HER2+ operable estadio IIA en centro con recursos limitados: neoadyuvancia con trastuzumab IV",
    "vignette": "Mujer de 50 años premenopáusica consulta en un hospital provincial con carcinoma ductal invasivo de mama izquierda de 2.8 cm y axila clínicamente negativa (cT2 cN0 M0). La biopsia confirma grado 2, receptores de estrógeno 70 %, receptores de progesterona 60 %, Ki-67 25 % y HER2 positivo (IHC 3+). El centro no dispone de pertuzumab ni formulación subcutánea de trastuzumab, pero cuenta con quimioterapia estándar y biosimilar de trastuzumab intravenoso de la lista de medicamentos esenciales de la OMS. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Estadio clínico",
        "value": "cT2 cN0 M0"
      },
      {
        "label": "Subtipo biológico",
        "value": "RE 70%, RP 60%, HER2 3+"
      },
      {
        "label": "Disponibilidad",
        "value": "Trastuzumab IV disponible; pertuzumab no disponible"
      }
    ],
    "stem": "¿Cuál es la mejor conducta terapéutica inicial alcanzable en este centro?",
    "options": [
      {
        "letter": "A",
        "body": "Quimioterapia neoadyuvante con esquema AC seguido de docetaxel más trastuzumab intravenoso (AC-TH) por 6 ciclos.",
        "hint": "Esquema estándar con monoterapia anti-HER2",
        "is_correct": true,
        "explanation": "Correcta. En Tier 3, donde no se dispone de pertuzumab, el estándar respaldado por ensayos pivotales como BCIRG-006 es la quimioterapia con antraciclinas y taxanos asociada a trastuzumab intravenoso (AC-TH) o TCH. Esto permite reducir el tamaño tumoral y evaluar la respuesta antes de la cirugía.",
        "drugs_used": [
          "Doxorrubicina",
          "Ciclofosfamida",
          "Docetaxel",
          "Trastuzumab"
        ]
      },
      {
        "letter": "B",
        "body": "Remitir a compra privada de pertuzumab y posponer el inicio del tratamiento oncológico hasta conseguir fondos.",
        "hint": "Retraso terapéutico en recursos limitados",
        "is_correct": false,
        "explanation": "Incorrecta. Posponer el inicio del tratamiento con intención curativa en un tumor de rápida proliferación para buscar fármacos fuera de cobertura hospitalaria compromete el pronóstico oncológico. La quimioterapia con trastuzumab es sumamente eficaz.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Trastuzumab subcutáneo de dosis fija en monoterapia sin quimioterapia.",
        "hint": "Formulación y monoterapia biológica",
        "is_correct": false,
        "explanation": "Incorrecta. El trastuzumab subcutáneo no está disponible en Tier 3 y los anticuerpos monoclonales anti-HER2 nunca deben administrarse sin quimioterapia concomitante en la neoadyuvancia.",
        "drugs_used": [
          "Trastuzumab"
        ]
      },
      {
        "letter": "D",
        "body": "Tamoxifeno neoadyuvante exclusivo por 6 meses para evaluar respuesta endocrina.",
        "hint": "Hormonoterapia en HER2+",
        "is_correct": false,
        "explanation": "Incorrecta. Los tumores HER2 positivos presentan menor tasa de respuesta a la hormonoterapia exclusiva neoadyuvante y requieren quimioterapia con terapia anti-HER2.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "E",
        "body": "Cirugía de entrada con vaciamiento axilar radical de niveles I a III sin tratamiento neoadyuvante.",
        "hint": "Linfadenectomía innecesaria de entrada",
        "is_correct": false,
        "explanation": "Incorrecta. El vaciamiento axilar radical no está indicado de entrada en axila clínicamente negativa y priva de la oportunidad de neoadyuvancia.",
        "drugs_used": []
      }
    ],
    "rationale": "En entornos con recursos limitados (Tier 3), la neoadyuvancia en tumores HER2+ ≥2 cm debe administrarse con quimioterapia basada en taxanos y trastuzumab intravenoso (biosimilar de la lista OMS). En el ensayo BCIRG-006, la adición de trastuzumab a la quimioterapia redujo significativamente el riesgo de recurrencia (DFS a 5 años del 84 % con AC-TH vs 75 % con AC-T; p < 0.001).",
    "guideline_ref": "ESMO Early Breast Cancer CPG 2024: Sec 4.1; NCCN v4.2026: BINV-11",
    "trial_dois": [
      "10.1056/NEJMoa0910383"
    ],
    "drug_names": [
      "Doxorrubicina",
      "Ciclofosfamida",
      "Docetaxel",
      "Trastuzumab"
    ],
    "notes_for_reviewer": "Dato decisivo: Contexto Tier 3 con disponibilidad de trastuzumab IV pero no pertuzumab; indicación de AC-TH o TCH neoadyuvante.",
    "molecular_subtypes": [
      "luminal_b_her2pos"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Selección de esquema neoadyuvante sin antraciclinas (TCHP) en paciente con FEVI limítrofe",
    "vignette": "Mujer de 58 años posmenopáusica con hipertensión arterial controlada y antecedente familiar de miocardiopatía presenta carcinoma ductal infiltrante de mama derecha de 3.2 cm con ganglio axilar palpable móvil confirmado por PAAF (cT2 cN1 M0). Los biomarcadores informan RE 0 %, RP 0 %, HER2 3+ e Ki-67 55 %. El ecocardiograma basal informa una FEVI limítrofe del 52 % sin alteraciones de la motilidad segmentaria. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Estadio clínico",
        "value": "cT2 cN1 M0"
      },
      {
        "label": "FEVI basal",
        "value": "52% (limítrofe)"
      },
      {
        "label": "Biomarcadores",
        "value": "RE 0%, RP 0%, HER2 3+"
      }
    ],
    "stem": "¿Cuál es el esquema neoadyuvante de elección para optimizar la eficacia y minimizar el riesgo cardiotóxico?",
    "options": [
      {
        "letter": "A",
        "body": "Régimen TCHP: docetaxel + carboplatino + trastuzumab + pertuzumab por 6 ciclos cada 3 semanas con soporte de G-CSF.",
        "hint": "Esquema libre de antraciclinas de alta eficacia",
        "is_correct": true,
        "explanation": "Correcta. En pacientes con FEVI limítrofe (50–54 %) o riesgo cardiovascular, el régimen libre de antraciclinas TCHP (docetaxel, carboplatino, trastuzumab y pertuzumab) es el esquema de elección. En TRYPHAENA demostró una tasa de pCR del 66.2 % con una incidencia mínima de disfunción cardíaca sintomática (<1 %).",
        "drugs_used": [
          "Docetaxel",
          "Carboplatino",
          "Trastuzumab",
          "Pertuzumab"
        ]
      },
      {
        "letter": "B",
        "body": "Doxorrubicina en dosis densas más ciclofosfamida seguido de paclitaxel semanal con pertuzumab y trastuzumab (ddAC-THP).",
        "hint": "Esquema con antraciclina en FEVI límite",
        "is_correct": false,
        "explanation": "Incorrecta. La doxorrubicina produce daño miocárdico acumulativo dosis-dependiente que potencia la cardiotoxicidad de los anticuerpos anti-HER2, estando contraindicada o desaconsejada con FEVI limítrofe.",
        "drugs_used": [
          "Doxorrubicina",
          "Ciclofosfamida",
          "Paclitaxel",
          "Trastuzumab",
          "Pertuzumab"
        ]
      },
      {
        "letter": "C",
        "body": "Paclitaxel semanal más trastuzumab por 12 semanas (esquema APT).",
        "hint": "Desescalamiento excesivo en ganglios positivos",
        "is_correct": false,
        "explanation": "Incorrecta. El esquema APT es para tumores pequeños pT1 pN0; en esta paciente con tumor de 3.2 cm y ganglio comprometido (cN1), este esquema es insuficiente y subóptimo.",
        "drugs_used": [
          "Paclitaxel",
          "Trastuzumab"
        ]
      },
      {
        "letter": "D",
        "body": "Trastuzumab emtansina (T-DM1) neoadyuvante por 6 ciclos.",
        "hint": "Indicación de T-DM1",
        "is_correct": false,
        "explanation": "Incorrecta. T-DM1 no está aprobado como tratamiento neoadyuvante de inicio en estadios operables.",
        "drugs_used": [
          "Trastuzumab emtansina"
        ]
      },
      {
        "letter": "E",
        "body": "Doble bloqueo anti-HER2 exclusivo con trastuzumab y pertuzumab sin quimioterapia citotóxica.",
        "hint": "Terapia biológica sin quimioterapia",
        "is_correct": false,
        "explanation": "Incorrecta. En NeoSphere, el doble bloqueo biológico sin quimioterapia alcanzó una tasa de pCR de apenas el 16.8 %, marcadamente inferior al 45.8 % logrado al asociar docetaxel.",
        "drugs_used": [
          "Trastuzumab",
          "Pertuzumab"
        ]
      }
    ],
    "rationale": "El ensayo TRYPHAENA evaluó esquemas neoadyuvantes con pertuzumab y trastuzumab, demostrando que el régimen sin antraciclinas TCHP (docetaxel, carboplatino, trastuzumab y pertuzumab) logra una respuesta patológica completa del 66.2 % con excelente tolerabilidad cardíaca y sin el riesgo de miocardiopatía irreversible asociado a doxorrubicina.",
    "guideline_ref": "NCCN Guidelines v4.2026: BINV-K; ESMO Early Breast Cancer 2024: Sec 4.1.2",
    "trial_dois": [
      "10.1093/annonc/mdt182"
    ],
    "drug_names": [
      "Docetaxel",
      "Carboplatino",
      "Trastuzumab",
      "Pertuzumab"
    ],
    "notes_for_reviewer": "Dato decisivo: FEVI limítrofe (52 %) en estadio cT2 cN1 que indica selección de TCHP sin antraciclinas.",
    "molecular_subtypes": [
      "her2_enriquecido"
    ]
  },
  {
    "tier": 2,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Esquema neoadyuvante sin antraciclinas TCH en centro de recursos intermedios",
    "vignette": "Mujer de 62 años posmenopáusica con diabetes mellitus tipo 2 y obesidad consulta por adenocarcinoma ductal infiltrante de mama izquierda de 3.5 cm con adenopatía axilar móvil (cT2 cN1 M0). Biopsia: RE 80 %, RP 70 %, HER2 3+, Ki-67 30 %. Ecocardiograma informa FEVI 53 %. El centro dispone de quimioterapia estándar, carboplatino y trastuzumab IV y subcutáneo, pero no cuenta con pertuzumab en su vademécum. Contexto: recursos intermedios [Tier 2].",
    "vignette_data": [
      {
        "label": "Estadio",
        "value": "cT2 cN1 M0"
      },
      {
        "label": "FEVI",
        "value": "53%"
      },
      {
        "label": "Recursos",
        "value": "Trastuzumab disponible; pertuzumab no disponible"
      }
    ],
    "stem": "¿Cuál es el régimen neoadyuvante más seguro y eficaz para esta paciente?",
    "options": [
      {
        "letter": "A",
        "body": "Docetaxel + carboplatino + trastuzumab (esquema TCH) por 6 ciclos cada 3 semanas.",
        "hint": "Esquema BCIRG-006 sin antraciclina",
        "is_correct": true,
        "explanation": "Correcta. En Tier 2, en ausencia de pertuzumab y con una FEVI limítrofe del 53 %, el esquema TCH (docetaxel + carboplatino + trastuzumab) validado en BCIRG-006 ofrece un control oncológico equiparable a los esquemas con antraciclinas con menor riesgo de insuficiencia cardíaca.",
        "drugs_used": [
          "Docetaxel",
          "Carboplatino",
          "Trastuzumab"
        ]
      },
      {
        "letter": "B",
        "body": "Doxorrubicina + ciclofosfamida seguido de paclitaxel semanal (AC-T) sin trastuzumab para no arriesgar la función cardíaca.",
        "hint": "Omisión injustificada de terapia anti-HER2",
        "is_correct": false,
        "explanation": "Incorrecta. Omitir trastuzumab en un tumor HER2+ compromete gravemente la supervivencia libre de enfermedad y supervivencia global (BCIRG-006).",
        "drugs_used": [
          "Doxorrubicina",
          "Ciclofosfamida",
          "Paclitaxel"
        ]
      },
      {
        "letter": "C",
        "body": "Iniciar hormonoterapia neoadyuvante con letrozol en monoterapia.",
        "hint": "Terapia endocrina exclusiva en HER2+",
        "is_correct": false,
        "explanation": "Incorrecta. La presencia de sobreexpresión de HER2 en tumores luminales B condiciona una respuesta subóptima a la hormonoterapia exclusiva neoadyuvante.",
        "drugs_used": [
          "Letrozol"
        ]
      },
      {
        "letter": "D",
        "body": "Trastuzumab emtansina (T-DM1) adyuvante de entrada antes de operar.",
        "hint": "ADC en neoadyuvancia",
        "is_correct": false,
        "explanation": "Incorrecta. T-DM1 no está aprobado en neoadyuvancia ni disponible en Tier 2.",
        "drugs_used": [
          "Trastuzumab emtansina"
        ]
      },
      {
        "letter": "E",
        "body": "Prescribir pertuzumab por vía subcutánea de forma compasiva.",
        "hint": "Fármaco fuera de cobertura Tier 2",
        "is_correct": false,
        "explanation": "Incorrecta. Pertuzumab no está disponible en Tier 2 según las especificaciones asistenciales aprobadas.",
        "drugs_used": [
          "Pertuzumab"
        ]
      }
    ],
    "rationale": "El ensayo BCIRG-006 demostró que el régimen sin antraciclinas TCH (docetaxel, carboplatino y trastuzumab) proporciona una SLE a 5 años 81 % con TCH, 84 % con AC seguido de docetaxel y trastuzumab, 75 % con AC seguido de docetaxel; más insuficiencia y disfunción cardíaca con el esquema con antraciclina.",
    "guideline_ref": "ESMO Early Breast Cancer CPG 2024: Sec 4.1.2; NCCN v4.2026: BINV-K",
    "trial_dois": [
      "10.1056/NEJMoa0910383"
    ],
    "drug_names": [
      "Docetaxel",
      "Carboplatino",
      "Trastuzumab"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente con FEVI 53 % en Tier 2 que recibe TCH neoadyuvante (sin antraciclina ni pertuzumab).",
    "molecular_subtypes": [
      "luminal_b_her2pos"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 1,
    "title": "Esquema secuencial con antraciclinas AC-TH en paciente joven sin comorbilidad cardíaca",
    "vignette": "Mujer de 38 años premenopáusica, previamente sana y deportista (ECOG 0, FEVI basal 68 %), presenta carcinoma ductal infiltrante de mama derecha de 3.0 cm con axila clínicamente negativa (cT2 cN0 M0). Biopsia: RE 0 %, RP 0 %, HER2 3+, Ki-67 65 %. En el hospital distrital se cuenta con doxorrubicina, ciclofosfamida, paclitaxel y biosimilar de trastuzumab intravenoso, sin disponibilidad de carboplatino ni pertuzumab. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Estadio",
        "value": "cT2 cN0 M0"
      },
      {
        "label": "FEVI",
        "value": "68%"
      },
      {
        "label": "Subtipo",
        "value": "RE 0%, RP 0%, HER2 3+"
      }
    ],
    "stem": "¿Cuál es el régimen neoadyuvante más apropiado con los recursos disponibles?",
    "options": [
      {
        "letter": "A",
        "body": "Doxorrubicina más ciclofosfamida cada 3 semanas por 4 ciclos seguido de paclitaxel semanal más trastuzumab intravenoso por 12 semanas (AC-TH).",
        "hint": "Esquema secuencial estándar probado",
        "is_correct": true,
        "explanation": "Correcta. El esquema secuencial AC seguido de taxano con trastuzumab (AC-TH) es un estándar universal de gran potencia antitumoral validado en los ensayos NSABP B-31 / NCCTG N9831 y BCIRG-006, completamente alcanzable en centros Tier 3 en pacientes con excelente función cardíaca.",
        "drugs_used": [
          "Doxorrubicina",
          "Ciclofosfamida",
          "Paclitaxel",
          "Trastuzumab"
        ]
      },
      {
        "letter": "B",
        "body": "Docetaxel más carboplatino y pertuzumab intravenoso.",
        "hint": "Fármacos no disponibles en Tier 3",
        "is_correct": false,
        "explanation": "Incorrecta. Ni pertuzumab ni carboplatino están autorizados en la dotación de este centro en Tier 3.",
        "drugs_used": [
          "Docetaxel",
          "Carboplatino",
          "Pertuzumab"
        ]
      },
      {
        "letter": "C",
        "body": "Trastuzumab intravenoso en monoterapia por 1 año sin quimioterapia para evitar toxicidad.",
        "hint": "Monoterapia biológica en estadio II",
        "is_correct": false,
        "explanation": "Incorrecta. El trastuzumab en monoterapia sin quimioterapia citotóxica concomitante carece de eficacia curativa en cáncer temprano.",
        "drugs_used": [
          "Trastuzumab"
        ]
      },
      {
        "letter": "D",
        "body": "Tamoxifeno diario con supresión ovárica mediante goserelina.",
        "hint": "Hormonoterapia en tumor RH 0%",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es completamente negativo para receptores hormonales (RE 0 %, RP 0 %).",
        "drugs_used": [
          "Tamoxifeno",
          "Goserelina"
        ]
      },
      {
        "letter": "E",
        "body": "Cirugía radical con mastectomía total bilateral preventiva inmediata.",
        "hint": "Conducta quirúrgica desproporcionada",
        "is_correct": false,
        "explanation": "Incorrecta. La mastectomía bilateral inmediata no está indicada en ausencia de confirmación de mutación patogénica germinal y no sustituye la terapia sistémica.",
        "drugs_used": []
      }
    ],
    "rationale": "El ensayo conjunto NSABP B-31 / NCCTG N9831 demostró que la adición de trastuzumab a la quimioterapia basada en doxorrubicina y ciclofosfamida seguida de paclitaxel redujo de forma contundente la tasa de recurrencia en un 52 % (HR 0.48), constituyendo un pilar terapéutico accesible en centros de recursos esenciales.",
    "guideline_ref": "NCCN Breast Cancer Guidelines v4.2026: BINV-K; ESMO Early Breast Cancer 2024: Sec 4.1",
    "trial_dois": [
      "10.1056/NEJMoa052122"
    ],
    "drug_names": [
      "Doxorrubicina",
      "Ciclofosfamida",
      "Paclitaxel",
      "Trastuzumab"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente fit con FEVI 68 % en Tier 3: selección del esquema AC-TH secuencial estándar.",
    "molecular_subtypes": [
      "her2_enriquecido"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Respuesta patológica completa (pCR) tras TCHP neoadyuvante en paciente con ganglios positivos al diagnóstico",
    "vignette": "Mujer de 49 años premenopáusica completó 6 ciclos de TCHP neoadyuvante por carcinoma de mama ductal infiltrante de 3.5 cm con ganglios positivos axilares (cT2 cN1 M0, RE 0 %, RP 0 %, HER2 3+). Se realiza cirugía conservadora y biopsia de ganglio centinela que confirman respuesta patológica completa en mama y axila: ypT0 ypN0 (0/3 ganglios). FEVI posquirúrgica es del 62 %. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Estadio inicial",
        "value": "cT2 cN1 M0"
      },
      {
        "label": "Cirugía",
        "value": "ypT0 ypN0 (pCR)"
      },
      {
        "label": "FEVI posquirúrgica",
        "value": "62%"
      }
    ],
    "stem": "¿Cuál es el tratamiento sistémico adyuvante más apropiado para completar el año de terapia anti-HER2?",
    "options": [
      {
        "letter": "A",
        "body": "Continuar doble bloqueo anti-HER2 con trastuzumab y pertuzumab intravenoso o subcutáneo hasta completar 1 año de tratamiento total.",
        "hint": "Completar doble bloqueo tras ganglios positivos iniciales",
        "is_correct": true,
        "explanation": "Correcta. En pacientes con ganglios axilares positivos al diagnóstico (cN1) que alcanzan respuesta patológica completa (ypT0 ypN0) tras neoadyuvancia con pertuzumab y trastuzumab, el estándar respaldado por APHINITY y las guías NCCN/ESMO consiste en completar 1 año de doble bloqueo anti-HER2.",
        "drugs_used": [
          "Trastuzumab",
          "Pertuzumab"
        ]
      },
      {
        "letter": "B",
        "body": "Cambiar a trastuzumab emtansina (T-DM1) por 14 ciclos para consolidar el pronóstico.",
        "hint": "T-DM1 en respuesta patológica completa",
        "is_correct": false,
        "explanation": "Incorrecta. En el ensayo KATHERINE, T-DM1 demostró beneficio exclusivamente en pacientes con enfermedad residual invasiva (no pCR); en pacientes con pCR no aporta beneficio y genera toxicidad innecesaria.",
        "drugs_used": [
          "Trastuzumab emtansina"
        ]
      },
      {
        "letter": "C",
        "body": "Suspender todo tratamiento anti-HER2 adicional al haber alcanzado respuesta patológica completa.",
        "hint": "Omisión de completar el año estándar",
        "is_correct": false,
        "explanation": "Incorrecta. El ensayo HERA y los consensos internacionales establecen que la duración estándar curativa del bloqueo anti-HER2 es de 12 meses; suspender precozmente incrementa las recaídas.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Iniciar capecitabina adyuvante por 8 ciclos.",
        "hint": "Capecitabina adyuvante en HER2+",
        "is_correct": false,
        "explanation": "Incorrecta. La capecitabina adyuvante es un estándar en enfermedad residual triple negativa (CREATE-X), no en HER2+ con respuesta completa.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "E",
        "body": "Iniciar hormonoterapia con tamoxifeno por 5 años.",
        "hint": "Hormonoterapia en tumor RH negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es triple negativo para receptores hormonales (RE 0 %, RP 0 %).",
        "drugs_used": [
          "Tamoxifeno"
        ]
      }
    ],
    "rationale": "Las pacientes con cáncer de mama HER2+ y afectación ganglionar inicial que alcanzan respuesta patológica completa (ypT0 ypN0) tras neoadyuvancia deben completar 1 año de bloqueo anti-HER2 con trastuzumab y pertuzumab. En APHINITY, la adición de pertuzumab a trastuzumab redujo significativamente la recurrencia invasiva en pacientes con ganglios positivos (HR 0.77; IC 95 % 0.62–0.96). En ausencia de tumor residual invasivo, T-DM1 no está indicado.",
    "guideline_ref": "NCCN Guidelines v4.2026: BINV-12; ESMO Early Breast Cancer 2024: Sec 4.2",
    "trial_dois": [
      "10.1056/NEJMoa1703643",
      "10.1056/NEJMoa1814017"
    ],
    "drug_names": [
      "Trastuzumab",
      "Pertuzumab"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente con cN1 inicial que logra pCR: completar 1 año de trastuzumab + pertuzumab (no T-DM1).",
    "molecular_subtypes": [
      "her2_enriquecido"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 1,
    "title": "Completar 1 año de trastuzumab en paciente con pCR en entorno con recursos limitados",
    "vignette": "Mujer de 53 años posmenopáusica recibió 6 ciclos de AC-TH neoadyuvante por tumor de 3.0 cm en mama izquierda (cT2 cN0 M0, RE 80 %, RP 70 %, HER2 3+). La mastectomía con biopsia de ganglio centinela demuestra respuesta patológica completa (ypT0 ypN0). La paciente se encuentra asintomática con FEVI del 60 %. El hospital dispone de trastuzumab IV y letrozol. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Respuesta patológica",
        "value": "ypT0 ypN0 (pCR)"
      },
      {
        "label": "Receptores hormonales",
        "value": "RE 80%, RP 70%"
      },
      {
        "label": "Recursos",
        "value": "Trastuzumab IV disponible"
      }
    ],
    "stem": "¿Cuál es el plan terapéutico adyuvante recomendado para completar su tratamiento curativo?",
    "options": [
      {
        "letter": "A",
        "body": "Completar 1 año total de trastuzumab intravenoso (monoterapia anti-HER2 cada 3 semanas) e iniciar inhibidor de aromatasa (letrozol) por al menos 5 años.",
        "hint": "Completar año estándar y hormonoterapia adyuvante",
        "is_correct": true,
        "explanation": "Correcta. En pacientes con pCR, el estándar curativo universal es completar 12 meses de trastuzumab. Al presentar receptores de estrógeno positivos (RE 80 %), debe asociarse hormonoterapia adyuvante con letrozol tras finalizar la quimioterapia.",
        "drugs_used": [
          "Trastuzumab",
          "Letrozol"
        ]
      },
      {
        "letter": "B",
        "body": "Suspender el trastuzumab y administrar letrozol exclusivo al haberse erradicado todo el tumor en la pieza operatoria.",
        "hint": "Abandono prematuro de trastuzumab",
        "is_correct": false,
        "explanation": "Incorrecta. El beneficio de trastuzumab en HERA se obtuvo con 1 año completo de tratamiento; suspenderlo tras la cirugía eleva el riesgo de recaída tardía.",
        "drugs_used": [
          "Letrozol"
        ]
      },
      {
        "letter": "C",
        "body": "Administrar 14 ciclos de trastuzumab emtansina (T-DM1).",
        "hint": "ADC en pCR",
        "is_correct": false,
        "explanation": "Incorrecta. T-DM1 solo está indicado ante enfermedad residual invasiva (KATHERINE) y no está disponible en Tier 3.",
        "drugs_used": [
          "Trastuzumab emtansina"
        ]
      },
      {
        "letter": "D",
        "body": "Iniciar doxorrubicina adyuvante de mantenimiento por 1 año.",
        "hint": "Toxicidad acumulativa de antraciclina",
        "is_correct": false,
        "explanation": "Incorrecta. Las antraciclinas no se usan en mantenimiento y sobrepasarían la dosis acumulativa cardiotóxica.",
        "drugs_used": [
          "Doxorrubicina"
        ]
      },
      {
        "letter": "E",
        "body": "Tratar exclusivamente con bifosfonatos orales sin terapia endocrina ni anti-HER2.",
        "hint": "Tratamiento antirresortivo aislado",
        "is_correct": false,
        "explanation": "Incorrecta. Los bifosfonatos son un adyuvante óseo secundario, no un sustituto de la terapia anti-HER2 ni de la hormonoterapia.",
        "drugs_used": []
      }
    ],
    "rationale": "El ensayo HERA consolidó que 1 año de trastuzumab adyuvante reduce significativamente la recurrencia y la mortalidad en cáncer de mama HER2+ (HR 0.54; IC 95 % 0.43–0.67; p < 0.0001). En pacientes que logran respuesta patológica completa (ypT0 ypN0) con tumores hormonales positivos, el estándar consiste en completar el año de trastuzumab e instaurar terapia endocrina adyuvante.",
    "guideline_ref": "ESMO Early Breast Cancer CPG 2024: Sec 4.2; NCCN v4.2026: BINV-12",
    "trial_dois": [
      "10.1056/NEJMoa052306"
    ],
    "drug_names": [
      "Trastuzumab",
      "Letrozol"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente con pCR y RH+ en Tier 3: completar 1 año de trastuzumab IV más letrozol.",
    "molecular_subtypes": [
      "luminal_b_her2pos"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Enfermedad residual invasiva posneoadyuvancia (ypT1b ypN0): estándar con T-DM1 en Tier 1",
    "vignette": "Mujer de 47 años premenopáusica con carcinoma ductal infiltrante de mama izquierda cT2 cN0 M0 (biopsia inicial: RE 0 %, RP 0 %, HER2 3+, Ki-67 50 %) completó 6 ciclos de TCHP neoadyuvante. Se realiza cuadrantectomía y biopsia de ganglio centinela. La anatomía patológica revela persistencia de carcinoma ductal infiltrante residual de 8 mm en la mama con márgenes libres y 0 de 3 ganglios centinelas con metástasis (ypT1b ypN0). La paciente presenta FEVI del 58 %. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Estadio posneoadyuvancia",
        "value": "ypT1b ypN0 M0"
      },
      {
        "label": "Residual tumoral",
        "value": "8 mm invasivo en mama"
      },
      {
        "label": "FEVI actual",
        "value": "58%"
      }
    ],
    "stem": "¿Cuál es el tratamiento adyuvante sistémico de elección?",
    "options": [
      {
        "letter": "A",
        "body": "Cambiar a trastuzumab emtansina (T-DM1) 3.6 mg/kg intravenoso cada 3 semanas por 14 ciclos.",
        "hint": "Estándar en residual invasivo",
        "is_correct": true,
        "explanation": "Correcta. Según el ensayo KATHERINE y las guías NCCN/ESMO, cualquier paciente con enfermedad residual invasiva en la mama o ganglios tras neoadyuvancia debe cambiar a 14 ciclos de T-DM1, logrando una reducción del 50 % en el riesgo de recurrencia invasiva frente a continuar trastuzumab.",
        "drugs_used": [
          "Trastuzumab emtansina"
        ]
      },
      {
        "letter": "B",
        "body": "Continuar trastuzumab más pertuzumab hasta completar 1 año de doble bloqueo.",
        "hint": "Continuar doble bloqueo sin cambio a T-DM1",
        "is_correct": false,
        "explanation": "Incorrecta. Continuar con trastuzumab ± pertuzumab en presencia de residuo invasivo es subóptimo, ya que KATHERINE demostró la superioridad indiscutible de T-DM1 sobre el mantenimiento con trastuzumab.",
        "drugs_used": [
          "Trastuzumab",
          "Pertuzumab"
        ]
      },
      {
        "letter": "C",
        "body": "Administrar trastuzumab deruxtecan (T-DXd) por 14 ciclos.",
        "hint": "T-DXd en residual sin criterios de alto riesgo",
        "is_correct": false,
        "explanation": "Incorrecta. En DESTINY-Breast05, T-DXd se evaluó en residual de alto riesgo (cT4 o cN2-3 al inicio, o persistencia ypN1-3). Esta paciente (cT2 cN0 inicial y ypN0) no cumple criterios de alto riesgo; el estándar probado sigue siendo T-DM1.",
        "drugs_used": [
          "Trastuzumab deruxtecan"
        ]
      },
      {
        "letter": "D",
        "body": "Añadir capecitabina oral al trastuzumab por 8 ciclos.",
        "hint": "Esquema CREATE-X en HER2+",
        "is_correct": false,
        "explanation": "Incorrecta. La capecitabina en residuo no ha demostrado superar a T-DM1 en tumores HER2+.",
        "drugs_used": [
          "Capecitabina",
          "Trastuzumab"
        ]
      },
      {
        "letter": "E",
        "body": "Observación clínica y mamográfica sin terapia sistémica adicional.",
        "hint": "Omisión de adyuvancia en residual",
        "is_correct": false,
        "explanation": "Incorrecta. Omitir el tratamiento adyuvante en una paciente con persistencia de enfermedad residual invasiva conlleva un elevadísimo riesgo de metástasis a distancia.",
        "drugs_used": []
      }
    ],
    "rationale": "El ensayo KATHERINE aleatorizó a 1486 pacientes con enfermedad residual invasiva tras neoadyuvancia a recibir T-DM1 o continuar trastuzumab, demostrando que T-DM1 reduce en un 50 % el riesgo de recurrencia invasiva o muerte (HR 0.50; IC 95 % 0.39–0.64; p < 0.001) con una tasa de iDFS a 3 años del 88.3 % vs 77.0 %. Al no presentar criterios de alto riesgo (cT4 o ypN+), no es candidata a regímenes experimentales de T-DXd.",
    "guideline_ref": "NCCN Breast Cancer Guidelines v4.2026: BINV-12; ESMO Early Breast Cancer 2024: Sec 4.2",
    "trial_dois": [
      "10.1056/NEJMoa1814017"
    ],
    "drug_names": [
      "Trastuzumab emtansina"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente ypN0 sin criterios de alto riesgo de DESTINY-Breast05; indicación de T-DM1 según KATHERINE.",
    "molecular_subtypes": [
      "her2_enriquecido"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Enfermedad residual invasiva en hospital de recursos restringidos sin disponibilidad de ADC",
    "vignette": "Mujer de 52 años posmenopáusica recibió 6 ciclos de AC-TH neoadyuvante por carcinoma de mama cT2 cN0 M0 (RE 75 %, RP 60 %, HER2 3+). Tras mastectomía, el reporte anatomopatológico informa persistencia de carcinoma invasivo residual de 1.2 cm en el lecho tumoral y 0 de 2 ganglios axilares comprometidos (ypT1c ypN0). El hospital no dispone de conjugados de anticuerpo y fármaco (T-DM1 ni T-DXd), pero cuenta con trastuzumab intravenoso y letrozol. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Cirugía",
        "value": "ypT1c ypN0 (residuo invasivo 1.2 cm)"
      },
      {
        "label": "Receptores hormonales",
        "value": "RE 75%, RP 60%"
      },
      {
        "label": "Disponibilidad",
        "value": "T-DM1 no disponible; trastuzumab IV disponible"
      }
    ],
    "stem": "¿Cuál es la conducta adyuvante más adecuada en este entorno asistencial?",
    "options": [
      {
        "letter": "A",
        "body": "Completar 1 año total de trastuzumab intravenoso en monoterapia y administrar letrozol por al menos 5 años.",
        "hint": "Mejor estándar alcanzable en Tier 3",
        "is_correct": true,
        "explanation": "Correcta. En centros Tier 3 sin disponibilidad de T-DM1, la mejor alternativa curativa disponible es completar 1 año de trastuzumab intravenoso más hormonoterapia adyuvante con inhibidor de aromatasa (letrozol), de acuerdo con las recomendaciones de recursos estratificados de ESMO y NCCN.",
        "drugs_used": [
          "Trastuzumab",
          "Letrozol"
        ]
      },
      {
        "letter": "B",
        "body": "Suspender todo tratamiento sistémico adyuvante por falta de T-DM1.",
        "hint": "Omisión terapéutica perjudicial",
        "is_correct": false,
        "explanation": "Incorrecta. Completar el año de trastuzumab ofrece un beneficio pronóstico demostrado y nunca debe suspenderse ante la falta de un ADC.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Reiniciar la quimioterapia con doxorrubicina en dosis acumulativa adicional.",
        "hint": "Cardiotoxicidad excesiva",
        "is_correct": false,
        "explanation": "Incorrecta. Reiniciar antraciclinas incrementaría gravemente el riesgo de insuficiencia cardíaca irreversible sin beneficio comprobado.",
        "drugs_used": [
          "Doxorrubicina"
        ]
      },
      {
        "letter": "D",
        "body": "Administrar olaparib por 1 año de forma empírica.",
        "hint": "PARPi sin indicación ni disponibilidad",
        "is_correct": false,
        "explanation": "Incorrecta. Olaparib no está disponible en Tier 3 y no está indicado en tumores HER2+ sin mutación germinal en BRCA.",
        "drugs_used": [
          "Olaparib"
        ]
      },
      {
        "letter": "E",
        "body": "Prescribir tamoxifeno solo omitiendo el inhibidor de aromatasa y el trastuzumab.",
        "hint": "Subtratamiento endocrino y biológico",
        "is_correct": false,
        "explanation": "Incorrecta. En una mujer posmenopáusica, los inhibidores de aromatasa son superiores a tamoxifeno y el trastuzumab debe completarse obligatoriamente.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      }
    ],
    "rationale": "En entornos de recursos limitados (Tier 3) donde los conjugados anticuerpo-fármaco no forman parte de la cobertura básica, la conducta estándar respaldada por las guías internacionales consiste en completar los 12 meses de bloqueo con trastuzumab intravenoso (según los datos de HERA y el brazo control de KATHERINE) y asociar terapia endocrina estándar en tumores RH positivos.",
    "guideline_ref": "ESMO Early Breast Cancer CPG 2024: Sec 4.2; NCCN Guidelines v4.2026: BINV-12",
    "trial_dois": [
      "10.1056/NEJMoa1814017",
      "10.1056/NEJMoa052306"
    ],
    "drug_names": [
      "Trastuzumab",
      "Letrozol"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente con residual invasivo en Tier 3 sin acceso a T-DM1: completar 1 año de trastuzumab IV más letrozol.",
    "molecular_subtypes": [
      "luminal_b_her2pos"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 3,
    "title": "Residual invasivo de alto riesgo (ypN2) tras neoadyuvancia: delimitación con KATHERINE",
    "vignette": "Mujer de 44 años premenopáusica diagnosticada inicialmente de carcinoma ductal infiltrante de mama izquierda localmente avanzado cT3 cN2 M0 (RE 0 %, RP 0 %, HER2 3+, Ki-67 60 %). Completó 6 ciclos de TCHP neoadyuvante con respuesta clínica parcial. Se realizó mastectomía radical modificada que informa persistencia de enfermedad residual invasiva con tumor de 2.2 cm y 5 ganglios axilares con metástasis macrometastásicas (ypT2 ypN2a). FEVI posquirúrgica del 60 %. Se evalúa la conducta adyuvante sistémica. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Estadio inicial",
        "value": "cT3 cN2 M0 (alto riesgo)"
      },
      {
        "label": "Estadio quirúrgico",
        "value": "ypT2 ypN2a (5 ganglios positivos)"
      },
      {
        "label": "FEVI",
        "value": "60%"
      }
    ],
    "stem": "¿Cuál es la conducta adyuvante estándar aprobada según la evidencia actualmente publicada con DOI verificado?",
    "options": [
      {
        "letter": "A",
        "body": "Trastuzumab emtansina (T-DM1) 3.6 mg/kg intravenoso cada 3 semanas por 14 ciclos.",
        "hint": "Estándar publicado de referencia en residual invasivo",
        "is_correct": true,
        "explanation": "Correcta. Aunque DESTINY-Breast05 evaluó T-DXd en residual de alto riesgo (cT4 o ypN+), en la práctica clínica con evidencia publicada y revisada por pares con DOI en catálogo, T-DM1 por 14 ciclos (KATHERINE) sigue siendo el estándar formal publicado de referencia para enfermedad residual invasiva tras neoadyuvancia.",
        "drugs_used": [
          "Trastuzumab emtansina"
        ]
      },
      {
        "letter": "B",
        "body": "Reanudar doble bloqueo con trastuzumab y pertuzumab por 6 meses.",
        "hint": "Subóptimo frente a T-DM1",
        "is_correct": false,
        "explanation": "Incorrecta. En KATHERINE, T-DM1 redujo a la mitad el riesgo de recurrencia invasiva frente a mantener anticuerpos monoclonales convencionales.",
        "drugs_used": [
          "Trastuzumab",
          "Pertuzumab"
        ]
      },
      {
        "letter": "C",
        "body": "Completar 1 año de trastuzumab en monoterapia sin otros agentes.",
        "hint": "Brazo control de KATHERINE",
        "is_correct": false,
        "explanation": "Incorrecta. En pacientes con alto riesgo de recaída y residuo ypN2, limitarse a trastuzumab solo es inferior a T-DM1.",
        "drugs_used": [
          "Trastuzumab"
        ]
      },
      {
        "letter": "D",
        "body": "Olaparib en monoterapia adyuvante por 1 año sin prueba de BRCA.",
        "hint": "Uso empírico de PARPi",
        "is_correct": false,
        "explanation": "Incorrecta. Olaparib no tiene indicación sin confirmación de variante patogénica germinal en BRCA1/2.",
        "drugs_used": [
          "Olaparib"
        ]
      },
      {
        "letter": "E",
        "body": "Radioterapia holocraneal profiláctica para prevenir metástasis en el SNC.",
        "hint": "Irradiación cerebral profiláctica en mama",
        "is_correct": false,
        "explanation": "Incorrecta. La radioterapia profiláctica del SNC no tiene indicación en cáncer de mama y produce toxicidad neurocognitiva severa.",
        "drugs_used": []
      }
    ],
    "rationale": "En el ensayo KATHERINE, la administración de T-DM1 adyuvante por 14 ciclos en pacientes con persistencia de enfermedad residual invasiva posneoadyuvante demostró una reducción del 50 % en el riesgo de recurrencia o muerte (HR 0.50; IC 95 % 0.39–0.64; p < 0.001) frente a continuar trastuzumab. Si bien el ensayo DESTINY-Breast05 evaluó T-DXd en la población específica de alto riesgo (inoperables de entrada o ypN1-3), T-DM1 continúa siendo el estándar aprobado con publicación con DOI en catálogo.",
    "guideline_ref": "NCCN Breast Cancer Guidelines v4.2026: BINV-12; ESMO Early Breast Cancer 2024: Sec 4.2",
    "trial_dois": [
      "10.1056/NEJMoa1814017"
    ],
    "drug_names": [
      "Trastuzumab emtansina"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente de alto riesgo residual (cT3 cN2 inicial, ypN2a) donde T-DM1 es el estándar publicado con DOI confirmado según la regla de catálogo.",
    "molecular_subtypes": [
      "her2_enriquecido"
    ]
  },
  {
    "tier": 2,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Residual invasivo de alto riesgo en Tier 2 sin disponibilidad de conjugados de anticuerpo",
    "vignette": "Mujer de 42 años premenopáusica diagnosticada de cáncer de mama cT3 cN1 M0 (RE 0 %, RP 0 %, HER2 3+) tratada con AC-TH neoadyuvante. La cirugía posneoadyuvante informa persistencia de enfermedad residual ypT2 ypN1a (2 de 4 ganglios positivos). En el hospital de nivel intermedio no se dispone de conjugados de anticuerpo y fármaco (ni T-DXd ni T-DM1), pero se cuenta con trastuzumab IV y subcutáneo. Contexto: recursos intermedios [Tier 2].",
    "vignette_data": [
      {
        "label": "Cirugía",
        "value": "ypT2 ypN1a"
      },
      {
        "label": "Disponibilidad",
        "value": "Trastuzumab SC e IV disponibles; ADCs no disponibles"
      },
      {
        "label": "FEVI",
        "value": "62%"
      }
    ],
    "stem": "¿Cuál es la conducta terapéutica adyuvante adecuada?",
    "options": [
      {
        "letter": "A",
        "body": "Completar 1 año total de tratamiento adyuvante con trastuzumab (intravenoso o subcutáneo de dosis fija 600 mg cada 3 semanas).",
        "hint": "Estándar alcanzable en Tier 2",
        "is_correct": true,
        "explanation": "Correcta. En Tier 2, donde no están disponibles los anticuerpos conjugados como T-DM1 o T-DXd, la conducta de elección consiste en completar 12 meses de bloqueo con trastuzumab (IV o formulación subcutánea demostrada no inferior en HannaH), asociando radioterapia locorregional.",
        "drugs_used": [
          "Trastuzumab"
        ]
      },
      {
        "letter": "B",
        "body": "Administrar quimioterapia con carboplatino y paclitaxel por 6 ciclos adicionales antes de continuar trastuzumab.",
        "hint": "Re-quimioterapia no validada",
        "is_correct": false,
        "explanation": "Incorrecta. Reiniciar quimioterapia convencional empírica tras cirugía sin evidencia de beneficio incrementa la toxicidad sin mejorar la supervivencia.",
        "drugs_used": [
          "Carboplatino",
          "Paclitaxel",
          "Trastuzumab"
        ]
      },
      {
        "letter": "C",
        "body": "Iniciar supresión ovárica exclusiva sin terapia anti-HER2.",
        "hint": "Hormonoterapia en tumor RH 0%",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es completamente negativo para receptores de estrógeno y progesterona.",
        "drugs_used": [
          "Goserelina"
        ]
      },
      {
        "letter": "D",
        "body": "Derivar a cuidados paliativos exclusivos por considerar la enfermedad residual como refractaria e incurable.",
        "hint": "Desestimación de intención curativa",
        "is_correct": false,
        "explanation": "Incorrecta. La enfermedad residual posneoadyuvante conserva clara intención curativa y requiere completar el tratamiento adyuvante.",
        "drugs_used": []
      },
      {
        "letter": "E",
        "body": "Administrar neratinib en monoterapia de entrada.",
        "hint": "Neratinib sin indicación en Tier 2",
        "is_correct": false,
        "explanation": "Incorrecta. Neratinib no está disponible en Tier 2 y se administra solo tras completar 1 año de trastuzumab en tumores RH+.",
        "drugs_used": [
          "Neratinib"
        ]
      }
    ],
    "rationale": "En entornos donde los anticuerpos conjugados no están disponibles (Tier 2), completar 1 año de trastuzumab (vía intravenosa o subcutánea, demostrada equivalente en el ensayo HannaH con pCR de 40.7 % en ambos brazos) es la conducta estándar curativa de referencia según los ensayos HERA y KATHERINE.",
    "guideline_ref": "ESMO Early Breast Cancer CPG 2024: Sec 4.2; NCCN v4.2026: BINV-12",
    "trial_dois": [
      "10.1016/S1470-2045(12)70329-7",
      "10.1056/NEJMoa1814017"
    ],
    "drug_names": [
      "Trastuzumab"
    ],
    "notes_for_reviewer": "Dato decisivo: Contexto Tier 2 sin ADCs en residual ypN1a: completar 1 año de trastuzumab IV o SC.",
    "molecular_subtypes": [
      "her2_enriquecido"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Cáncer HER2+ operado de entrada con ganglios positivos: adyuvancia con doble bloqueo en Tier 1",
    "vignette": "Mujer de 51 años posmenopáusica sometida a cuadrantectomía y biopsia de ganglio centinela que requirió vaciamiento axilar por hallazgo de macrometástasis. El informe anatomopatológico definitivo informa carcinoma ductal invasivo de 2.4 cm, grado 3, con 3 de 12 ganglios comprometidos (pT2 pN1a M0). Biopsia: RE 75 %, RP 65 %, Ki-67 35 %, HER2 positivo (IHC 3+). La paciente no recibió neoadyuvancia. FEVI basal del 65 %. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Estadio patológico",
        "value": "pT2 pN1a M0"
      },
      {
        "label": "Ganglios axilares",
        "value": "3/12 positivos"
      },
      {
        "label": "Inmunohistoquímica",
        "value": "RE 75%, RP 65%, HER2 3+"
      }
    ],
    "stem": "¿Cuál es el esquema de tratamiento sistémico adyuvante más apropiado?",
    "options": [
      {
        "letter": "A",
        "body": "Quimioterapia adyuvante con antraciclinas y taxanos asociada a doble bloqueo con trastuzumab y pertuzumab por 1 año, seguida de hormonoterapia con inhibidor de aromatasa.",
        "hint": "Doble bloqueo adyuvante en ganglios positivos",
        "is_correct": true,
        "explanation": "Correcta. En pacientes operadas de entrada con ganglios positivos (pN1), el ensayo APHINITY demostró un beneficio significativo de la adición de pertuzumab a trastuzumab más quimioterapia (HR 0.77 en ganglios positivos). Tras la quimioterapia, se completa 1 año de doble bloqueo anti-HER2 y se administra hormonoterapia adyuvante.",
        "drugs_used": [
          "Doxorrubicina",
          "Ciclofosfamida",
          "Docetaxel",
          "Trastuzumab",
          "Pertuzumab",
          "Letrozol"
        ]
      },
      {
        "letter": "B",
        "body": "Trastuzumab emtansina (T-DM1) adyuvante por 14 ciclos.",
        "hint": "T-DM1 tras cirugía inicial",
        "is_correct": false,
        "explanation": "Incorrecta. T-DM1 está indicado únicamente ante enfermedad residual tras neoadyuvancia (KATHERINE), no como tratamiento adyuvante tras cirugía de entrada.",
        "drugs_used": [
          "Trastuzumab emtansina"
        ]
      },
      {
        "letter": "C",
        "body": "Quimioterapia adyuvante con paclitaxel semanal y trastuzumab por 12 semanas (esquema APT).",
        "hint": "APT en ganglios positivos",
        "is_correct": false,
        "explanation": "Incorrecta. El esquema APT está validado únicamente para tumores pT1 con ganglios negativos (pN0); en presencia de ganglios comprometidos es marcadamente insuficiente.",
        "drugs_used": [
          "Paclitaxel",
          "Trastuzumab"
        ]
      },
      {
        "letter": "D",
        "body": "Inhibidor de aromatasa en monoterapia adyuvante por 5 años sin quimioterapia ni terapia anti-HER2.",
        "hint": "Omisión de terapia biológica en pN+",
        "is_correct": false,
        "explanation": "Incorrecta. En un tumor HER2+ con 3 ganglios positivos, omitir la quimioterapia y el bloqueo anti-HER2 eleva de forma inaceptable el riesgo de muerte por cáncer.",
        "drugs_used": [
          "Letrozol"
        ]
      },
      {
        "letter": "E",
        "body": "Doble bloqueo con trastuzumab y pertuzumab en monoterapia sin quimioterapia.",
        "hint": "Anticuerpos sin quimioterapia adyuvante",
        "is_correct": false,
        "explanation": "Incorrecta. La terapia anti-HER2 adyuvante requiere quimioterapia concomitante con taxanos para lograr la sinergia antineoplásica curativa.",
        "drugs_used": [
          "Trastuzumab",
          "Pertuzumab"
        ]
      }
    ],
    "rationale": "El ensayo APHINITY demostró que la adición de pertuzumab a la quimioterapia estándar más trastuzumab reduce significativamente el riesgo de recurrencia invasiva en pacientes con ganglios positivos (HR 0.77; IC 95 % 0.62–0.96; p = 0.02). Al ser operada de entrada con pN1a, la paciente se beneficia de la adición de pertuzumab por 1 año.",
    "guideline_ref": "NCCN Breast Cancer Guidelines v4.2026: BINV-12; ESMO Early Breast Cancer 2024: Sec 4.2",
    "trial_dois": [
      "10.1056/NEJMoa1703643"
    ],
    "drug_names": [
      "Docetaxel",
      "Trastuzumab",
      "Pertuzumab",
      "Letrozol"
    ],
    "notes_for_reviewer": "Dato decisivo: Cirugía inicial con 3 ganglios positivos (pN1a) en Tier 1: indicación de quimioterapia con doble bloqueo (APHINITY).",
    "molecular_subtypes": [
      "luminal_b_her2pos"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 2,
    "title": "Cáncer HER2+ operado de entrada con ganglios positivos en centro Tier 3",
    "vignette": "Mujer de 56 años posmenopáusica sometida a mastectomía radical modificada en un hospital distrital por tumor de mama derecha de 3.0 cm con 2 ganglios axilares comprometidos (pT2 pN1a M0). La inmunohistoquímica confirma RE 90 %, RP 80 %, Ki-67 20 % y HER2 positivo (IHC 3+). El centro dispone de quimioterapia estándar con antraciclinas y taxanos, biosimilar de trastuzumab IV y letrozol. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Estadio patológico",
        "value": "pT2 pN1a M0"
      },
      {
        "label": "Receptores hormonales",
        "value": "RE 90%, RP 80%"
      },
      {
        "label": "Recursos",
        "value": "Trastuzumab IV disponible; pertuzumab no disponible"
      }
    ],
    "stem": "¿Cuál es el esquema de tratamiento sistémico adyuvante recomendado con los recursos del centro?",
    "options": [
      {
        "letter": "A",
        "body": "Quimioterapia adyuvante con doxorrubicina y ciclofosfamida seguida de paclitaxel con trastuzumab intravenoso por 1 año (AC-TH) e inhibidor de aromatasa (letrozol) por al menos 5 años.",
        "hint": "Esquema secuencial con monoterapia anti-HER2 y hormonoterapia",
        "is_correct": true,
        "explanation": "Correcta. En Tier 3, la adyuvancia estándar tras cirugía con ganglios positivos se basa en quimioterapia con antraciclinas y taxanos más 1 año de trastuzumab intravenoso (AC-TH), seguida de hormonoterapia con letrozol en tumores con receptores hormonales positivos (B-31/N9831 y BIG 1-98).",
        "drugs_used": [
          "Doxorrubicina",
          "Ciclofosfamida",
          "Paclitaxel",
          "Trastuzumab",
          "Letrozol"
        ]
      },
      {
        "letter": "B",
        "body": "Trastuzumab intravenoso en monoterapia por 1 año sin quimioterapia.",
        "hint": "Omitir quimioterapia en ganglios positivos",
        "is_correct": false,
        "explanation": "Incorrecta. En pacientes con ganglios positivos, omitir la quimioterapia priva a la paciente del beneficio sinérgico obligatorio del tratamiento adyuvante.",
        "drugs_used": [
          "Trastuzumab"
        ]
      },
      {
        "letter": "C",
        "body": "Paclitaxel semanal más trastuzumab por 12 semanas sin antraciclinas (esquema APT).",
        "hint": "APT en pN1a",
        "is_correct": false,
        "explanation": "Incorrecta. El esquema APT está contraindicado en presencia de ganglios axilares positivos.",
        "drugs_used": [
          "Paclitaxel",
          "Trastuzumab"
        ]
      },
      {
        "letter": "D",
        "body": "Tamoxifeno en monoterapia por 5 años sin trastuzumab.",
        "hint": "Subtratamiento biológico en HER2+",
        "is_correct": false,
        "explanation": "Incorrecta. Omitir trastuzumab en un tumor HER2+ con afectación ganglionar incrementa drásticamente las recurrencias a distancia.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "E",
        "body": "Trastuzumab emtansina (T-DM1) por 14 ciclos.",
        "hint": "ADC tras cirugía inicial en Tier 3",
        "is_correct": false,
        "explanation": "Incorrecta. T-DM1 no está indicado tras cirugía de entrada ni está disponible en Tier 3.",
        "drugs_used": [
          "Trastuzumab emtansina"
        ]
      }
    ],
    "rationale": "El ensayo conjunto NSABP B-31 / NCCTG N9831 estableció que la adición de 1 año de trastuzumab a la quimioterapia con doxorrubicina, ciclofosfamida y taxanos (AC-TH) seguida de un inhibidor de aromatasa reduce significativamente la recurrencia en pacientes con ganglios comprometidos (HR 0.48).",
    "guideline_ref": "ESMO Early Breast Cancer CPG 2024: Sec 4.2; NCCN v4.2026: BINV-12",
    "trial_dois": [
      "10.1056/NEJMoa052122"
    ],
    "drug_names": [
      "Doxorrubicina",
      "Ciclofosfamida",
      "Paclitaxel",
      "Trastuzumab",
      "Letrozol"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente pT2 pN1a en Tier 3: indicación de AC-TH adyuvante más letrozol.",
    "molecular_subtypes": [
      "luminal_b_her2pos"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 1,
    "title": "Tumor HER2+ pequeño sin ganglios (pT1b pN0): desescalamiento con paclitaxel semanal y trastuzumab (APT)",
    "vignette": "Mujer de 64 años posmenopáusica sometida a tumorectomía guiada por arpón y biopsia de ganglio centinela por hallazgo mamográfico. El estudio anatomopatológico confirma carcinoma ductal infiltrante de 0.8 cm, grado 2, con márgenes libres y 0 de 3 ganglios centinelas comprometidos (pT1b pN0 M0). Receptores de estrógeno 0 %, receptores de progesterona 0 %, HER2 positivo (IHC 3+), Ki-67 30 %. FEVI preoperatoria del 66 %. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Estadio patológico",
        "value": "pT1b pN0 M0 (0.8 cm)"
      },
      {
        "label": "Inmunohistoquímica",
        "value": "RE 0%, RP 0%, HER2 3+"
      },
      {
        "label": "Ganglios",
        "value": "0/3 centinelas (pN0)"
      }
    ],
    "stem": "¿Cuál es el esquema de tratamiento adyuvante más recomendado para este tumor pequeño de bajo riesgo?",
    "options": [
      {
        "letter": "A",
        "body": "Paclitaxel semanal (80 mg/m2) más trastuzumab por 12 semanas, seguido de trastuzumab en monoterapia cada 3 semanas hasta completar 1 año total (esquema APT).",
        "hint": "Esquema de desescalamiento Tolaney",
        "is_correct": true,
        "explanation": "Correcta. En tumores pequeños con ganglios negativos (pT1a/b pN0, ≤1 cm) o hasta 3 cm pN0, el esquema APT de Tolaney et al. (paclitaxel semanal + trastuzumab por 12 semanas, completando 1 año de trastuzumab) proporciona un control oncológico sobresaliente (iDFS a 7 años del 93.3 %) sin la toxicidad de las antraciclinas ni de regímenes poliquimioterápicos pesados.",
        "drugs_used": [
          "Paclitaxel",
          "Trastuzumab"
        ]
      },
      {
        "letter": "B",
        "body": "Quimioterapia intensiva con TCHP (docetaxel, carboplatino, trastuzumab y pertuzumab) por 6 ciclos.",
        "hint": "Sobretatamiento en tumor subcentimétrico pN0",
        "is_correct": false,
        "explanation": "Incorrecta. El régimen TCHP con doble bloqueo representa un sobretratamiento desproporcionado en un tumor de 0.8 cm pN0, exponiendo a toxicidad innecesaria.",
        "drugs_used": [
          "Docetaxel",
          "Carboplatino",
          "Trastuzumab",
          "Pertuzumab"
        ]
      },
      {
        "letter": "C",
        "body": "Observación exclusiva sin tratamiento sistémico por ser un tumor menor a 1 cm.",
        "hint": "Omisión de terapia biológica en pT1b",
        "is_correct": false,
        "explanation": "Incorrecta. Los tumores HER2+ pT1b (0.5–1 cm) presentan un riesgo sustancial de recaída a distancia si no reciben tratamiento sistémico dirigido; la observación exclusiva solo se contempla en tumores ≤1 mm (pT1mic) o pT1a muy seleccionados.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Trastuzumab emtansina (T-DM1) adyuvante por 14 ciclos.",
        "hint": "ADC en cirugía de entrada pN0",
        "is_correct": false,
        "explanation": "Incorrecta. T-DM1 está aprobado exclusivamente para enfermedad residual posneoadyuvante (KATHERINE).",
        "drugs_used": [
          "Trastuzumab emtansina"
        ]
      },
      {
        "letter": "E",
        "body": "Tamoxifeno por 5 años sin quimioterapia ni terapia anti-HER2.",
        "hint": "Hormonoterapia en tumor RH negativo",
        "is_correct": false,
        "explanation": "Incorrecta. El tumor es completamente negativo para receptores hormonales (RE 0 %, RP 0 %).",
        "drugs_used": [
          "Tamoxifeno"
        ]
      }
    ],
    "rationale": "El ensayo APT de Tolaney et al. evaluó paclitaxel semanal asociado a trastuzumab por 12 semanas seguido de trastuzumab hasta completar 1 año en 406 pacientes con tumores HER2+ ≤3 cm con ganglios negativos (pN0), demostrando una supervivencia libre de enfermedad invasiva a 7 años del y a 3 años del 98.7 %, con un perfil de seguridad excelente.",
    "guideline_ref": "NCCN Guidelines v4.2026: BINV-11; ESMO Early Breast Cancer 2024: Sec 4.2.1",
    "trial_dois": [
      "10.1056/NEJMoa1406281"
    ],
    "drug_names": [
      "Paclitaxel",
      "Trastuzumab"
    ],
    "notes_for_reviewer": "Dato decisivo: Tumor pT1b pN0 (0.8 cm) candidato indiscutible a desescalamiento con régimen APT.",
    "molecular_subtypes": [
      "her2_enriquecido"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 1,
    "title": "Tumor HER2+ pT1c pN0 en paciente adulta mayor en Tier 3: desescalamiento con APT",
    "vignette": "Mujer de 72 años posmenopáusica con hipertensión arterial controlada y artrosis moderada consulta tras cuadrantectomía por nódulo mamario de 1.4 cm con ganglio centinela negativo (pT1c pN0 M0). Biopsia: carcinoma ductal invasivo grado 2, RE 85 %, RP 70 %, HER2 3+, Ki-67 18 %. FEVI basal del 62 %. El hospital distrital dispone de paclitaxel, trastuzumab intravenoso y anastrozol. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Estadio",
        "value": "pT1c pN0 M0 (1.4 cm)"
      },
      {
        "label": "Edad",
        "value": "72 años"
      },
      {
        "label": "Receptores hormonales",
        "value": "RE 85%, RP 70%"
      }
    ],
    "stem": "¿Cuál es la mejor opción de tratamiento sistémico adyuvante para esta paciente?",
    "options": [
      {
        "letter": "A",
        "body": "Paclitaxel semanal más trastuzumab intravenoso por 12 semanas, completando 1 año de trastuzumab e iniciando anastrozol adyuvante por 5 años.",
        "hint": "Esquema APT con hormonoterapia adyuvante",
        "is_correct": true,
        "explanation": "Correcta. En pacientes adultas mayores con tumores HER2+ pT1 pN0, el esquema APT (paclitaxel semanal + trastuzumab por 12 semanas seguido de trastuzumab hasta el año) evita la toxicidad de las antraciclinas y poliquimioterapias pesadas, garantizando una excelente protección oncológica con mínima toxicidad. Al ser RH+, se asocia anastrozol.",
        "drugs_used": [
          "Paclitaxel",
          "Trastuzumab",
          "Anastrozol"
        ]
      },
      {
        "letter": "B",
        "body": "Quimioterapia agresiva con esquema AC cada 3 semanas por 4 ciclos seguido de docetaxel más trastuzumab.",
        "hint": "Toxicidad innecesaria en adulta mayor pN0",
        "is_correct": false,
        "explanation": "Incorrecta. El esquema AC-TH sometería a una paciente de 72 años con tumor pT1c pN0 a un riesgo inaceptable de cardiotoxicidad y neutropenia febril.",
        "drugs_used": [
          "Doxorrubicina",
          "Ciclofosfamida",
          "Docetaxel",
          "Trastuzumab"
        ]
      },
      {
        "letter": "C",
        "body": "Anastrozol exclusivo omitiendo la quimioterapia y el trastuzumab.",
        "hint": "Omisión de terapia biológica en HER2+ pT1c",
        "is_correct": false,
        "explanation": "Incorrecta. Omitir el tratamiento anti-HER2 en un tumor de 1.4 cm sobreexpresor de HER2 priva a la paciente del marcado beneficio de supervivencia demostrado en los ensayos adyuvantes.",
        "drugs_used": [
          "Anastrozol"
        ]
      },
      {
        "letter": "D",
        "body": "Observación y seguimiento mamográfico sin ningún tratamiento sistémico.",
        "hint": "Omisión terapéutica total",
        "is_correct": false,
        "explanation": "Incorrecta. La omisión terapéutica en pT1c incrementa significativamente el riesgo de recidiva sistémica.",
        "drugs_used": []
      },
      {
        "letter": "E",
        "body": "Trastuzumab subcutáneo de dosis fija en monoterapia.",
        "hint": "Vía no disponible en Tier 3",
        "is_correct": false,
        "explanation": "Incorrecta. La vía subcutánea no está disponible en Tier 3 y la monoterapia biológica sin quimioterapia previa no es el esquema estándar.",
        "drugs_used": [
          "Trastuzumab"
        ]
      }
    ],
    "rationale": "El ensayo APT demostró que el régimen desescalado con paclitaxel semanal y trastuzumab es sumamente seguro y altamente efectivo en tumores HER2+ tempranos con ganglios negativos (iDFS a 7 años del 93.3 %), siendo el esquema de preferencia en adultas mayores y en pacientes donde se desea minimizar la cardiotoxicidad.",
    "guideline_ref": "ESMO Early Breast Cancer CPG 2024: Sec 4.2.1; NCCN v4.2026: BINV-11",
    "trial_dois": [
      "10.1056/NEJMoa1406281"
    ],
    "drug_names": [
      "Paclitaxel",
      "Trastuzumab",
      "Anastrozol"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente de 72 años pT1c pN0 RH+ en Tier 3: desescalamiento seguro con esquema APT más anastrozol.",
    "molecular_subtypes": [
      "luminal_b_her2pos"
    ]
  },
  {
    "tier": 1,
    "competency": "pharmacology",
    "difficulty": 2,
    "title": "Optimización de vía de administración: uso de trastuzumab subcutáneo de dosis fija",
    "vignette": "Mujer de 48 años premenopáusica completó cirugía conservadora y 4 ciclos de quimioterapia adyuvante con docetaxel y ciclofosfamida con ganglio centinela negativo (pT1c pN0 M0, RE 80 %, RP 70 %, HER2 3+). Debe iniciar la fase de mantenimiento con trastuzumab hasta completar 1 año de tratamiento. La paciente trabaja a tiempo completo, tiene un acceso venoso periférico difícil tras la quimioterapia y solicita opciones que reduzcan el tiempo de estancia hospitalaria. FEVI del 65 %. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Estadio",
        "value": "pT1c pN0 M0"
      },
      {
        "label": "Acceso venoso",
        "value": "Vía periférica difícil"
      },
      {
        "label": "FEVI",
        "value": "65%"
      }
    ],
    "stem": "¿Cuál es la alternativa terapéutica respaldada por evidencia para optimizar su administración?",
    "options": [
      {
        "letter": "A",
        "body": "Administrar trastuzumab subcutáneo en dosis fija de 600 mg cada 3 semanas durante 2 a 5 minutos.",
        "hint": "Formulación subcutánea validada en HannaH",
        "is_correct": true,
        "explanation": "Correcta. El ensayo HannaH demostró que la formulación subcutánea de trastuzumab (dosis fija de 600 mg cada 3 semanas sin necesidad de dosis de carga ni ajuste por peso) es no inferior en farmacocinética y eficacia frente a la formulación intravenosa, reduciendo el tiempo de administración a menos de 5 minutos y preservando el capital venoso.",
        "drugs_used": [
          "Trastuzumab"
        ]
      },
      {
        "letter": "B",
        "body": "Suspender el trastuzumab y administrar únicamente tamoxifeno para evitar pinchazos intravenosos.",
        "hint": "Omisión de terapia biológica",
        "is_correct": false,
        "explanation": "Incorrecta. Omitir el tratamiento anti-HER2 por dificultades en el acceso venoso es inaceptable disponiendo de formulación subcutánea de probada eficacia.",
        "drugs_used": [
          "Tamoxifeno"
        ]
      },
      {
        "letter": "C",
        "body": "Colocar un catéter venoso central tunelizado permanente exclusivo para recibir trastuzumab IV de forma obligatoria.",
        "hint": "Invasividad innecesaria",
        "is_correct": false,
        "explanation": "Incorrecta. Habiendo completado la quimioterapia irritante, colocar un catéter permanente conlleva riesgos de trombosis e infección cuando existe la vía subcutánea.",
        "drugs_used": [
          "Trastuzumab"
        ]
      },
      {
        "letter": "D",
        "body": "Administrar trastuzumab por vía oral en cápsulas de absorción rápida.",
        "hint": "Vía oral inexistente para anticuerpos monoclonales",
        "is_correct": false,
        "explanation": "Incorrecta. Los anticuerpos monoclonales son proteínas que se degradan en el tracto digestivo; no existe formulación oral de trastuzumab.",
        "drugs_used": []
      },
      {
        "letter": "E",
        "body": "Reducir la duración total del tratamiento a 3 meses para evitar más accesos venosos.",
        "hint": "Duración subóptima",
        "is_correct": false,
        "explanation": "Incorrecta. Una duración de 3 meses es marcadamente inferior al estándar de 1 año demostrado en los ensayos pivotales.",
        "drugs_used": [
          "Trastuzumab"
        ]
      }
    ],
    "rationale": "El ensayo de fase III HannaH demostró la no inferioridad farmacocinética y clínica de trastuzumab subcutáneo de dosis fija (600 mg cada 3 semanas) frente a la vía intravenosa ajustada por peso, con tasas de pCR equivalentes (40.7 % vs 40.7 %) y similar perfil de seguridad cardíaca, permitiendo una administración rápida y segura.",
    "guideline_ref": "ESMO Early Breast Cancer CPG 2024: Sec 4.2; NCCN v4.2026: BINV-12",
    "trial_dois": [
      "10.1016/S1470-2045(12)70329-7"
    ],
    "drug_names": [
      "Trastuzumab"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente con mal acceso venoso en Tier 1 candidata a trastuzumab subcutáneo de dosis fija (HannaH).",
    "molecular_subtypes": [
      "luminal_b_her2pos"
    ]
  },
  {
    "tier": 3,
    "competency": "treatment_selection",
    "difficulty": 3,
    "title": "Desabastecimiento grave de trastuzumab tras 6 meses en centro Tier 3: consolidación con datos de PERSEPHONE",
    "vignette": "Mujer de 59 años posmenopáusica con carcinoma ductal infiltrante pT1c pN0 M0 (RE 85 %, RP 80 %, HER2 3+) completó 4 ciclos de docetaxel-ciclofosfamida y 6 meses ininterrumpidos de trastuzumab intravenoso adyuvante con excelente tolerancia (FEVI 63 %). Debido a una crisis de desabastecimiento nacional imprevista en el hospital distrital, no habrá disponibilidad de trastuzumab durante los próximos 6 meses. La paciente está angustiada y consulta qué conducta médica debe seguirse. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "Tratamiento recibido",
        "value": "Quimioterapia + 6 meses de trastuzumab IV"
      },
      {
        "label": "Situación",
        "value": "Desabastecimiento imprevisto"
      },
      {
        "label": "Receptores hormonales",
        "value": "RE 85%, RP 80%"
      }
    ],
    "stem": "¿Cuál es la conducta médica más sustentada en la evidencia para esta paciente?",
    "options": [
      {
        "letter": "A",
        "body": "Tranquilizar a la paciente consolidando los 6 meses recibidos (respaldados por la no inferioridad del ensayo PERSEPHONE en bajo riesgo) y continuar rigurosamente la hormonoterapia con inhibidor de aromatasa.",
        "hint": "Evidencia de no inferioridad de 6 meses",
        "is_correct": true,
        "explanation": "Correcta. El ensayo PERSEPHONE demostró en más de 4000 pacientes que 6 meses de trastuzumab adyuvante no fue inferior a 12 meses en supervivencia libre de enfermedad (DFS a 4 años 89.4 % con 6 meses vs 89.8 % con 12 meses; HR 1.07), con un beneficio especialmente claro en pacientes de bajo riesgo (pN0). En una situación de fuerza mayor por desabastecimiento, esta evidencia permite consolidar el tratamiento con tranquilidad y asegurar la hormonoterapia.",
        "drugs_used": [
          "Letrozol"
        ]
      },
      {
        "letter": "B",
        "body": "Suspender también el inhibidor de aromatasa por considerar que el tratamiento adyuvante ha fracasado totalmente.",
        "hint": "Abandono injustificado de hormonoterapia",
        "is_correct": false,
        "explanation": "Incorrecta. El inhibidor de aromatasa es crucial en tumores RH positivos (RE 85 %) y debe mantenerse rigurosamente por 5 años.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Iniciar quimioterapia con capecitabina en dosis altas para compensar la falta de trastuzumab.",
        "hint": "Quimioterapia empírica no indicada",
        "is_correct": false,
        "explanation": "Incorrecta. La capecitabina no sustituye al bloqueo anti-HER2 y generaría toxicidad sin fundamento en un tumor pT1c pN0 que ya recibió quimioterapia completa.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "D",
        "body": "Prescribir lapatinib oral en dosis doble de forma empírica.",
        "hint": "Toxicidad y falta de indicación",
        "is_correct": false,
        "explanation": "Incorrecta. Lapatinib en monoterapia adyuvante no está indicado como sustituto de trastuzumab.",
        "drugs_used": [
          "Lapatinib"
        ]
      },
      {
        "letter": "E",
        "body": "Indicar radioterapia torácica preventiva a dosis altas en campos pulmonares.",
        "hint": "Irradiación no justificada",
        "is_correct": false,
        "explanation": "Incorrecta. La radioterapia tiene indicaciones locorregionales precisas y no previene metástasis sistémicas.",
        "drugs_used": []
      }
    ],
    "rationale": "El ensayo de fase III de no inferioridad PERSEPHONE (4088 pacientes) demostró que 6 meses de trastuzumab adyuvante no es inferior a 12 meses (supervivencia libre de enfermedad a 4 años 89. vs 89.8 %; HR 1.07; IC 90 % 0.93–1.24), con una reducción a la mitad de la cardiotoxicidad ( vs 8 %; p < 0.0001). Esta evidencia es decisiva para la toma de decisiones éticas y médicas en centros con limitaciones asistenciales o ante toxicidad intercurrente.",
    "guideline_ref": "ESMO Early Breast Cancer CPG 2024: Sec 4.2; NCCN v4.2026: BINV-12",
    "trial_dois": [
      "10.1016/S0140-6736(19)30650-6"
    ],
    "drug_names": [
      "Trastuzumab",
      "Letrozol"
    ],
    "notes_for_reviewer": "Dato decisivo: Consolidación de 6 meses de trastuzumab ante fuerza mayor por desabastecimiento basada en PERSEPHONE en Tier 3.",
    "molecular_subtypes": [
      "luminal_b_her2pos"
    ]
  },
  {
    "tier": 1,
    "competency": "adverse_event_management",
    "difficulty": 2,
    "title": "Manejo de caída asintomática de FEVI durante el tratamiento con trastuzumab adyuvante",
    "vignette": "Mujer de 54 años premenopáusica recibe trastuzumab adyuvante tras haber completado quimioterapia con AC-TH por carcinoma de mama pT2 pN1a M0 (RE 0 %, RP 0 %, HER2 3+). Su FEVI basal antes de iniciar quimioterapia era del 62 %. En el ecocardiograma de control a los 6 meses de trastuzumab, la FEVI ha descendido al 44 % (caída absoluta de 18 puntos porcentuales respecto al valor basal, por debajo del 50 %). La paciente se encuentra totalmente asintomática (ECOG 0, sin disnea ni edemas). Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "FEVI basal",
        "value": "62%"
      },
      {
        "label": "FEVI actual (6 meses)",
        "value": "44% (caída absoluta de 18%)"
      },
      {
        "label": "Síntomas",
        "value": "Completamente asintomática"
      }
    ],
    "stem": "¿Cuál es la conducta terapéutica y cardiológica inmediata más apropiada?",
    "options": [
      {
        "letter": "A",
        "body": "Suspender temporalmente el trastuzumab, iniciar tratamiento cardioprotector con IECA/ARA-II y betabloqueante, y repetir la ecocardiografía en 3 a 4 semanas para evaluar recuperación de la FEVI antes de considerar el reinicio.",
        "hint": "Algoritmo de seguridad cardíaca de ensayos pivotales",
        "is_correct": true,
        "explanation": "Correcta. Según los protocolos de seguridad cardíaca de los ensayos HERA y NSABP B-31, una caída de la FEVI por debajo del 50 % con un descenso absoluto ≥10 puntos exige suspender temporalmente el trastuzumab, evaluar con cardio-oncología, prescribir IECA/betabloqueantes y reevaluar la FEVI en 3–4 semanas. Si la FEVI se recupera a ≥50 %, el trastuzumab puede reanudarse de forma segura.",
        "drugs_used": []
      },
      {
        "letter": "B",
        "body": "Continuar trastuzumab a dosis completa sin cambios mientras la paciente no presente disnea.",
        "hint": "Ignorar caída objetiva de FEVI",
        "is_correct": false,
        "explanation": "Incorrecta. Continuar la infusión de trastuzumab con una FEVI del 44 % expone a la paciente al desarrollo de insuficiencia cardíaca congestiva clínica y daño miocárdico persistente.",
        "drugs_used": [
          "Trastuzumab"
        ]
      },
      {
        "letter": "C",
        "body": "Suspender definitivamente y de forma irreversible el trastuzumab sin realizar nuevas pruebas de imagen cardíaca.",
        "hint": "Suspensión definitiva prematura",
        "is_correct": false,
        "explanation": "Incorrecta. La disfunción ventricular por trastuzumab (a diferencia de las antraciclinas) es en su gran mayoría reversible; privar definitivamente a una paciente con ganglios positivos del año de tratamiento sin intentar la recuperación es perjudicial.",
        "drugs_used": []
      },
      {
        "letter": "D",
        "body": "Cambiar de inmediato a trastuzumab deruxtecan (T-DXd).",
        "hint": "ADC en cardiotoxicidad temprana",
        "is_correct": false,
        "explanation": "Incorrecta. T-DXd también contiene trastuzumab y no está indicado como rescate en toxicidad cardíaca en adyuvancia.",
        "drugs_used": [
          "Trastuzumab deruxtecan"
        ]
      },
      {
        "letter": "E",
        "body": "Reducir la dosis de trastuzumab a la mitad (3 mg/kg) y continuar el tratamiento.",
        "hint": "Ajuste de dosis no contemplado",
        "is_correct": false,
        "explanation": "Incorrecta. El manejo de la cardiotoxicidad por trastuzumab se basa en la suspensión temporal o definitiva, no en reducciones empíricas de dosis que no han demostrado seguridad.",
        "drugs_used": [
          "Trastuzumab"
        ]
      }
    ],
    "rationale": "Los algoritmos de seguridad cardíaca de los ensayos NSABP B-31 y HERA establecen que ante una caída de la FEVI por debajo del límite institucional normal (usualmente <) con una disminución ≥10 puntos desde la basal, el trastuzumab debe suspenderse temporalmente. La disfunción miocárdica por trastuzumab no se asocia a daño ultraestructural grave y revierte en la mayoría de los casos tras la suspensión y el soporte médico, permitiendo el reinicio seguro en más del de las pacientes.",
    "guideline_ref": "ESMO Consensus Recommendations on Cardiotoxicity 2024; NCCN v4.2026: BINV-K",
    "trial_dois": [
      "10.1056/NEJMoa052122",
      "10.1056/NEJMoa052306"
    ],
    "drug_names": [
      "Trastuzumab"
    ],
    "notes_for_reviewer": "Dato decisivo: Descenso asintomático de FEVI a 44 % (caída ≥10 % por debajo de 50 %): suspensión temporal, cardioprotección y reevaluación a las 3-4 semanas.",
    "molecular_subtypes": [
      "her2_enriquecido"
    ]
  },
  {
    "tier": 3,
    "competency": "adverse_event_management",
    "difficulty": 2,
    "title": "Recuperación de la función ventricular y reinicio seguro de trastuzumab en centro distrital",
    "vignette": "Mujer de 51 años posmenopáusica en tratamiento con trastuzumab intravenoso adyuvante por carcinoma de mama pT2 pN0 M0 presentó hace 4 semanas una caída asintomática de la FEVI del 58 % basal al 46 %, por lo cual se suspendió temporalmente el anticuerpo y se inició enalapril y carvedilol. El ecocardiograma de control a las 4 semanas informa una FEVI recuperada del 53 % con motilidad conservada y paciente totalmente asintomática. El centro dispone de trastuzumab IV biosimilar. Contexto: recursos restringidos [Tier 3].",
    "vignette_data": [
      {
        "label": "FEVI previa",
        "value": "46%"
      },
      {
        "label": "FEVI actual",
        "value": "53% (recuperada ≥50%)"
      },
      {
        "label": "Clínica",
        "value": "Asintomática"
      }
    ],
    "stem": "¿Cuál es la conducta médica recomendada respecto a la continuidad del tratamiento oncológico?",
    "options": [
      {
        "letter": "A",
        "body": "Reanudar el tratamiento con trastuzumab intravenoso a dosis estándar (6 mg/kg cada 3 semanas), manteniendo la terapia cardioprotectora y monitorizando la FEVI cada 2 a 3 meses.",
        "hint": "Reinicio tras recuperación objetiva de FEVI",
        "is_correct": true,
        "explanation": "Correcta. Al haberse recuperado la FEVI a un valor normal (≥50 %), los consensos de cardio-oncología y los ensayos clínicos pivotales autorizan el reinicio de trastuzumab, manteniendo el tratamiento médico protector y realizando seguimiento ecocardiográfico estrecho.",
        "drugs_used": [
          "Trastuzumab"
        ]
      },
      {
        "letter": "B",
        "body": "Mantener la suspensión definitiva del trastuzumab para siempre por antecedente de toxicidad.",
        "hint": "Pérdida de intención curativa",
        "is_correct": false,
        "explanation": "Incorrecta. Si la FEVI se ha normalizado, privar a la paciente del resto de su tratamiento adyuvante con intención curativa es innecesario y contraproducente.",
        "drugs_used": []
      },
      {
        "letter": "C",
        "body": "Reanudar trastuzumab sin repetir la ecocardiografía hasta terminar el año.",
        "hint": "Re-exposición a antraciclina cardiotóxica",
        "is_correct": false,
        "explanation": "Incorrecta. La doxorrubicina es un potente cardiotóxico y está absolutamente contraindicada tras disfunción ventricular reciente.",
        "drugs_used": [
          "Doxorrubicina"
        ]
      },
      {
        "letter": "D",
        "body": "Reanudar trastuzumab duplicando la dosis para compensar el tiempo perdido durante la pausa.",
        "hint": "Dosis doble tóxica",
        "is_correct": false,
        "explanation": "Incorrecta. Nunca deben doblarse las dosis de mantenimiento de anticuerpos monoclonales.",
        "drugs_used": [
          "Trastuzumab"
        ]
      },
      {
        "letter": "E",
        "body": "Suspender enalapril y carvedilol de inmediato para evitar hipotensión.",
        "hint": "Retirada prematura de cardioprotección",
        "is_correct": false,
        "explanation": "Incorrecta. La medicación cardioprotectora con betabloqueantes e IECA debe mantenerse durante el resto del tratamiento con trastuzumab.",
        "drugs_used": []
      }
    ],
    "rationale": "En los ensayos pivotales adyuvantes (HERA, NSABP B-31), la mayoría de las pacientes que experimentaron una suspensión temporal por caída asintomática de la FEVI lograron normalizar la función ventricular (FEVI ≥50 %) y completaron el año planificado de tratamiento sin complicaciones cardíacas a largo plazo.",
    "guideline_ref": "ESMO Consensus Recommendations on Cardiotoxicity 2024; NCCN Guidelines v4.2026: BINV-K",
    "trial_dois": [
      "10.1056/NEJMoa052306",
      "10.1056/NEJMoa052122"
    ],
    "drug_names": [
      "Trastuzumab"
    ],
    "notes_for_reviewer": "Dato decisivo: FEVI normalizada a 53 % tras suspensión temporal: reinicio seguro de trastuzumab con monitorización en Tier 3.",
    "molecular_subtypes": [
      "luminal_b_her2pos"
    ]
  },
  {
    "tier": 1,
    "competency": "treatment_selection",
    "difficulty": 3,
    "title": "Adyuvancia extendida con neratinib en paciente de alto riesgo con receptores hormonales fuertemente positivos",
    "vignette": "Mujer de 43 años premenopáusica tratada inicialmente con AC-TH adyuvante por carcinoma de mama pT3 pN2a M0 (5 ganglios positivos), con receptores de estrógeno 95 %, receptores de progesterona 85 %, Ki-67 40 % y HER2 3+. Finalizó recientemente 1 año completo de trastuzumab intravenoso y continúa en tratamiento con goserelina y letrozol. Debido a su alto riesgo biológico y ganglionar de recaída tardía, consulta si existe alguna intervención sistémica adicional para reducir aún más el riesgo de metástasis a distancia. Contexto: recursos óptimos [Tier 1].",
    "vignette_data": [
      {
        "label": "Estadio patológico",
        "value": "pT3 pN2a M0 (5 ganglios)"
      },
      {
        "label": "Inmunohistoquímica",
        "value": "RE 95%, RP 85%, HER2 3+"
      },
      {
        "label": "Terapia previa",
        "value": "1 año de trastuzumab completado <1 año antes"
      }
    ],
    "stem": "¿Cuál es la terapia adyuvante extendida aprobada que ha demostrado beneficio significativo en este subgrupo?",
    "options": [
      {
        "letter": "A",
        "body": "Iniciar neratinib oral (240 mg al día) por 1 año, asociado a profilaxis obligatoria de diarrea con loperamida, manteniendo la hormonoterapia con supresión ovárica.",
        "hint": "Adyuvancia extendida en ExteNET",
        "is_correct": true,
        "explanation": "Correcta. El ensayo de fase III ExteNET demostró que en pacientes con cáncer de mama HER2+ que completaron 1 año de trastuzumab, la adyuvancia extendida con neratinib por 1 año redujo significativamente las recurrencias invasivas (HR 0.67; p = 0.0091), con un beneficio máximo observado en el subgrupo de tumores con receptores hormonales positivos (HR 0.51). Se requiere profilaxis intensiva de diarrea.",
        "drugs_used": [
          "Neratinib",
          "Letrozol",
          "Goserelina"
        ]
      },
      {
        "letter": "B",
        "body": "Iniciar un segundo año consecutivo de trastuzumab intravenoso.",
        "hint": "HERA 2 años vs 1 año",
        "is_correct": false,
        "explanation": "Incorrecta. En el ensayo HERA, prolongar el trastuzumab a 2 años no aportó ningún beneficio de supervivencia frente a 1 año estándar y aumentó la cardiotoxicidad.",
        "drugs_used": [
          "Trastuzumab"
        ]
      },
      {
        "letter": "C",
        "body": "Administrar quimioterapia con capecitabina por 2 años adicionales.",
        "hint": "Quimioterapia extendida no indicada",
        "is_correct": false,
        "explanation": "Incorrecta. La quimioterapia de mantenimiento con capecitabina no tiene indicación tras cirugía inicial en tumores HER2+ tratados con quimioterapia estándar.",
        "drugs_used": [
          "Capecitabina"
        ]
      },
      {
        "letter": "D",
        "body": "Suspender de inmediato la hormonoterapia y administrar olaparib por 1 año.",
        "hint": "Sustitución injustificada de terapia endocrina",
        "is_correct": false,
        "explanation": "Incorrecta. La hormonoterapia es obligatoria en tumores RH positivos (RE 95 %) y olaparib no tiene indicación sin mutación en BRCA.",
        "drugs_used": [
          "Olaparib"
        ]
      },
      {
        "letter": "E",
        "body": "Trastuzumab deruxtecan (T-DXd) adyuvante por 14 ciclos.",
        "hint": "ADC en adyuvancia extendida",
        "is_correct": false,
        "explanation": "Incorrecta. T-DXd no está aprobado como tratamiento extendido tras finalizar 1 año de trastuzumab en pacientes que no recibieron neoadyuvancia.",
        "drugs_used": [
          "Trastuzumab deruxtecan"
        ]
      }
    ],
    "rationale": "En el ensayo ExteNET, la administración de neratinib durante 1 año tras completar la terapia adyuvante basada en trastuzumab produjo una reducción estadísticamente significativa en la recurrencia invasiva (iDFS a 2 años 93.9 % vs 91.6 %; HR 0.67; IC 95 % 0.50–0.91; p = 0.0091). En el análisis de subgrupos, las pacientes con receptores hormonales positivos y alto compromiso ganglionar (como pN2a) obtuvieron el mayor beneficio clínico.",
    "guideline_ref": "NCCN Breast Cancer Guidelines v4.2026: BINV-12; ESMO Early Breast Cancer 2024: Sec 4.2",
    "trial_dois": [
      "10.1016/S1470-2045(15)00551-3"
    ],
    "drug_names": [
      "Neratinib",
      "Letrozol",
      "Goserelina"
    ],
    "notes_for_reviewer": "Dato decisivo: Paciente de alto riesgo pT3 pN2a RH+ que finalizó 1 año de trastuzumab en Tier 1: neratinib extendido por 1 año con loperamida.",
    "molecular_subtypes": [
      "luminal_b_her2pos"
    ]
  }
];
