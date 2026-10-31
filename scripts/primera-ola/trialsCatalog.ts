/**
 * Catálogo de Ensayos Clínicos para la Primera Ola de los 6 Escenarios de Mama
 * Datos verificados contra Crossref y PubMed.
 */

export interface TrialData {
  acronym: string;
  title: string;
  year: number;
  phase: string;
  n: number;
  population: string;
  design: string;
  primary_endpoint: string;
  hr: number | null;
  ci_low: number | null;
  ci_high: number | null;
  ci_level: number;
  p_value: string | null;
  key_results: string;
  practice_change: string;
  citation: string;
  doi: string;
  pmid: string;
  arms: Array<{ label: string; description: string; is_control: boolean }>;
}

export const trialsHer2Temprano: TrialData[] = [
  {
    "acronym": "KATHERINE",
    "title": "Trastuzumab Emtansine for Residual Invasive HER2-Positive Breast Cancer",
    "year": 2019,
    "phase": "III",
    "n": 1486,
    "population": "Cáncer de mama temprano HER2+ con enfermedad residual invasiva en mama o axila tras neoadyuvancia con taxano (± antraciclina) y trastuzumab.",
    "design": "Fase III, abierto, aleatorizado 1:1; adyuvancia por 14 ciclos.",
    "primary_endpoint": "Supervivencia libre de enfermedad invasiva (iDFS)",
    "hr": 0.5,
    "ci_low": 0.39,
    "ci_high": 0.64,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "iDFS a 3 años: 88.3 % con T-DM1 vs 77.0 % con trastuzumab. Eventos de enfermedad invasiva o muerte: 12.2 % vs 22.2 %. Recurrencia a distancia como primer evento: 10.5 % vs 15.9 %. Más eventos adversos con T-DM1.",
    "practice_change": "T-DM1 adyuvante reemplazó a trastuzumab en pacientes HER2+ con enfermedad residual invasiva tras neoadyuvancia.",
    "citation": "von Minckwitz G, et al. Trastuzumab emtansine for residual invasive HER2-positive breast cancer. N Engl J Med. 2019;380(7):617-628.",
    "doi": "10.1056/NEJMoa1814017",
    "pmid": "30516102",
    "arms": [
      {
        "label": "T-DM1",
        "description": "Trastuzumab emtansina 3.6 mg/kg IV cada 3 semanas por 14 ciclos.",
        "is_control": false
      },
      {
        "label": "Trastuzumab",
        "description": "Trastuzumab 6 mg/kg IV cada 3 semanas por 14 ciclos.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "APHINITY",
    "title": "Adjuvant Pertuzumab and Trastuzumab in Early HER2-Positive Breast Cancer",
    "year": 2017,
    "phase": "III",
    "n": 4805,
    "population": "Cáncer de mama temprano HER2+ operado, con ganglios positivos o ganglios negativos de alto riesgo (63 % ganglios positivos; 36 % receptores hormonales negativos).",
    "design": "Fase III, aleatorizado, doble ciego, controlado con placebo; pertuzumab o placebo añadido a quimioterapia estándar más 1 año de trastuzumab.",
    "primary_endpoint": "Supervivencia libre de enfermedad invasiva (iDFS)",
    "hr": 0.81,
    "ci_low": 0.66,
    "ci_high": 1,
    "ci_level": 95,
    "p_value": "= 0.045",
    "key_results": "iDFS a 3 años: 94.1 % con pertuzumab vs 93.2 % con placebo. Ganglios positivos: 92.0 % vs 90.2 % (HR 0.77; IC 95 % 0.62–0.96; p = 0.02). Ganglios negativos: 97.5 % vs 98.4 % (HR 1.13; IC 95 % 0.68–1.86; p = 0.64). Diarrea grado ≥ 3: 9.8 % vs 3.7 %, sobre todo durante la quimioterapia.",
    "practice_change": "El doble bloqueo con pertuzumab y trastuzumab se incorporó a la adyuvancia de pacientes HER2+ de alto riesgo, sobre todo con ganglios positivos.",
    "citation": "von Minckwitz G, et al. Adjuvant pertuzumab and trastuzumab in early HER2-positive breast cancer. N Engl J Med. 2017;377(2):122-131.",
    "doi": "10.1056/NEJMoa1703643",
    "pmid": "28581356",
    "arms": [
      {
        "label": "Pertuzumab",
        "description": "Pertuzumab más trastuzumab por 1 año, con quimioterapia estándar.",
        "is_control": false
      },
      {
        "label": "Placebo",
        "description": "Placebo más trastuzumab por 1 año, con quimioterapia estándar.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "HERA",
    "title": "Trastuzumab after Adjuvant Chemotherapy in HER2-Positive Breast Cancer",
    "year": 2005,
    "phase": "III",
    "n": 5081,
    "population": "Cáncer de mama temprano HER2+ (ganglios negativos o positivos) tras tratamiento locorregional y al menos 4 ciclos de quimioterapia neoadyuvante o adyuvante.",
    "design": "Fase III, internacional, multicéntrico, abierto, aleatorizado a observación, 1 año o 2 años de trastuzumab; el análisis interino comparó 1 año frente a observación.",
    "primary_endpoint": "Supervivencia libre de enfermedad (DFS)",
    "hr": 0.54,
    "ci_low": 0.43,
    "ci_high": 0.67,
    "ci_level": 95,
    "p_value": "< 0.0001",
    "key_results": "Análisis interino (seguimiento mediano 1 año): 127 eventos con trastuzumab vs 220 con observación; beneficio absoluto en DFS a 2 años de 8.4 puntos porcentuales. Cardiotoxicidad grave en 0.5 % de las tratadas.",
    "practice_change": "Un año de trastuzumab después de la quimioterapia adyuvante se volvió estándar en cáncer de mama temprano HER2+.",
    "citation": "Piccart-Gebhart MJ, et al. Trastuzumab after adjuvant chemotherapy in HER2-positive breast cancer. N Engl J Med. 2005;353(16):1659-1672.",
    "doi": "10.1056/NEJMoa052306",
    "pmid": "16236737",
    "arms": [
      {
        "label": "Trastuzumab 1 año",
        "description": "Trastuzumab cada 3 semanas por 1 año, iniciado tras completar la quimioterapia.",
        "is_control": false
      },
      {
        "label": "Observación",
        "description": "Observación tras completar la quimioterapia.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "NSABP B-31 / NCCTG N9831",
    "title": "Trastuzumab plus Adjuvant Chemotherapy for Operable HER2-Positive Breast Cancer",
    "year": 2005,
    "phase": "III",
    "n": 3351,
    "population": "Cáncer de mama HER2+ operado.",
    "design": "Análisis conjunto de dos ensayos fase III aleatorizados: doxorrubicina-ciclofosfamida seguida de paclitaxel, con o sin trastuzumab concomitante con paclitaxel.",
    "primary_endpoint": "Supervivencia libre de enfermedad (DFS)",
    "hr": 0.48,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": "< 0.0001",
    "key_results": "394 eventos al primer análisis interino (133 con trastuzumab vs 261 control). Diferencia absoluta en DFS a 3 años de 12 puntos porcentuales. Reducción del riesgo de muerte del 33 % (p = 0.015). Insuficiencia cardíaca clase III/IV o muerte cardíaca a 3 años: 4.1 % (B-31) y 2.9 % (N9831).",
    "practice_change": "AC seguido de paclitaxel con trastuzumab concomitante se estableció como esquema adyuvante estándar en HER2+ operable.",
    "citation": "Romond EH, et al. Trastuzumab plus adjuvant chemotherapy for operable HER2-positive breast cancer. N Engl J Med. 2005;353(16):1673-1684.",
    "doi": "10.1056/NEJMoa052122",
    "pmid": "16236738",
    "arms": [
      {
        "label": "AC → paclitaxel + trastuzumab",
        "description": "Doxorrubicina-ciclofosfamida seguida de paclitaxel con trastuzumab concomitante, completando 52 semanas de trastuzumab.",
        "is_control": false
      },
      {
        "label": "AC → paclitaxel",
        "description": "Doxorrubicina-ciclofosfamida seguida de paclitaxel, sin trastuzumab.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "PERSEPHONE",
    "title": "6 versus 12 months of adjuvant trastuzumab for HER2-positive early breast cancer (PERSEPHONE): 4-year disease-free survival results of a randomised phase 3 non-inferiority trial",
    "year": 2019,
    "phase": "III",
    "n": 4089,
    "population": "Cáncer de mama temprano HER2+ con indicación clara de quimioterapia; 152 centros del Reino Unido.",
    "design": "Fase III, abierto, aleatorizado 1:1, de no inferioridad (margen 3 % en DFS a 4 años); trastuzumab IV o SC, concomitante o secuencial con la quimioterapia.",
    "primary_endpoint": "Supervivencia libre de enfermedad (DFS) a 4 años",
    "hr": 1.07,
    "ci_low": 0.93,
    "ci_high": 1.24,
    "ci_level": 90,
    "p_value": "= 0.011 (no inferioridad)",
    "key_results": "DFS a 4 años: 89.4 % con 6 meses vs 89.8 % con 12 meses; HR 1.07 con IC 90 % (no 95 %) 0.93–1.24. Eventos adversos graves: 19 % vs 24 % (p = 0.0002). Suspensión temprana por cardiotoxicidad: 3 % vs 8 % (p < 0.0001).",
    "practice_change": "Seis meses de trastuzumab fueron no inferiores a 12 meses, con menos cardiotoxicidad; respaldan acortar la duración en pacientes de riesgo similar.",
    "citation": "Earl HM, et al. 6 versus 12 months of adjuvant trastuzumab for HER2-positive early breast cancer (PERSEPHONE): 4-year disease-free survival results of a randomised phase 3 non-inferiority trial. Lancet. 2019;393(10191):2599-2612.",
    "doi": "10.1016/S0140-6736(19)30650-6",
    "pmid": "31178152",
    "arms": [
      {
        "label": "Trastuzumab 6 meses",
        "description": "Trastuzumab cada 3 semanas por 6 meses (IV 8 mg/kg de carga y luego 6 mg/kg, o SC 600 mg).",
        "is_control": false
      },
      {
        "label": "Trastuzumab 12 meses",
        "description": "Trastuzumab cada 3 semanas por 12 meses.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "APT",
    "title": "Adjuvant Paclitaxel and Trastuzumab for Node-Negative, HER2-Positive Breast Cancer",
    "year": 2015,
    "phase": "II",
    "n": 406,
    "population": "Tumores de mama HER2+ ≤ 3 cm con ganglios negativos (pT1-2 pN0 M0).",
    "design": "Fase II, un solo brazo, multicéntrico; paclitaxel semanal con trastuzumab por 12 semanas, seguido de trastuzumab hasta completar 1 año.",
    "primary_endpoint": "Supervivencia libre de enfermedad invasiva (iDFS)",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": null,
    "key_results": "iDFS a 3 años del 98.7 % (IC 95 % 97.6–99.8). Tasa de eventos adversos manejable.",
    "practice_change": "Desescalar a paclitaxel semanal más trastuzumab en tumores pequeños HER2+ con ganglios negativos (estándar de desescalamiento en bajo riesgo).",
    "citation": "Tolaney SM, et al. Adjuvant paclitaxel and trastuzumab for node-negative, HER2-positive breast cancer. N Engl J Med. 2015;372(2):134-141.",
    "doi": "10.1056/NEJMoa1406281",
    "pmid": "25564897",
    "arms": [
      {
        "label": "Paclitaxel + Trastuzumab",
        "description": "Paclitaxel semanal 80 mg/m2 con trastuzumab semanal x12, luego trastuzumab cada 3 semanas hasta completar 1 año.",
        "is_control": false
      }
    ]
  },
  {
    "acronym": "NeoSphere",
    "title": "Efficacy and safety of neoadjuvant pertuzumab and trastuzumab in women with locally advanced, inflammatory, or early HER2-positive breast cancer (NeoSphere): a randomised multicentre, open-label, phase 2 trial",
    "year": 2012,
    "phase": "II",
    "n": 417,
    "population": "Cáncer de mama temprano, localmente avanzado o inflamatorio HER2+ operable.",
    "design": "Fase II aleatorizado 1:1:1:1 a docetaxel + trastuzumab (grupo A), docetaxel + pertuzumab + trastuzumab (grupo B), pertuzumab + trastuzumab (grupo C), o docetaxel + pertuzumab (grupo D).",
    "primary_endpoint": "Respuesta patológica completa (pCR en mama ypT0/is)",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": "= 0.0141",
    "key_results": "La tasa de respuesta patológica completa (ypT0/is) fue significativamente mayor con docetaxel + pertuzumab + trastuzumab (45.8 %, 49 de 107 pacientes) frente a docetaxel + trastuzumab (29.0 %, 31 de 107 pacientes; p = 0.0141). Pertuzumab y trastuzumab solos sin quimioterapia lograron pCR en el 16.8 % de los casos.",
    "practice_change": "Aprobación regulatoria del doble bloqueo anti-HER2 con pertuzumab y trastuzumab asociado a quimioterapia en el contexto neoadyuvante.",
    "citation": "Gianni L, et al. Efficacy and safety of neoadjuvant pertuzumab and trastuzumab in women with locally advanced, inflammatory, or early HER2-positive breast cancer (NeoSphere). Lancet Oncol. 2012;13(1):25-32.",
    "doi": "10.1016/S1470-2045(11)70336-9",
    "pmid": "22153890",
    "arms": [
      {
        "label": "THP (Docetaxel + Trastuzumab + Pertuzumab)",
        "description": "Docetaxel 75 mg/m2, pertuzumab 840 mg carga luego 420 mg, trastuzumab 8 mg/kg carga luego 6 mg/kg cada 3 semanas por 4 ciclos.",
        "is_control": false
      },
      {
        "label": "TH (Docetaxel + Trastuzumab)",
        "description": "Docetaxel 75 mg/m2 más trastuzumab por 4 ciclos.",
        "is_control": true
      },
      {
        "label": "HP (Pertuzumab + Trastuzumab)",
        "description": "Doble bloqueo biológico sin quimioterapia por 4 ciclos.",
        "is_control": false
      }
    ]
  },
  {
    "acronym": "TRYPHAENA",
    "title": "Pertuzumab plus trastuzumab in combination with standard neoadjuvant anthracycline-containing and anthracycline-free chemotherapy regimens in patients with HER2-positive early breast cancer: a randomized phase II cardiac safety study (TRYPHAENA)",
    "year": 2013,
    "phase": "II",
    "n": 225,
    "population": "Cáncer de mama temprano HER2+ operable, localmente avanzado o inflamatorio con tumor >2 cm.",
    "design": "Fase II aleatorizado evaluando seguridad cardíaca y eficacia de pertuzumab + trastuzumab con esquemas con o sin antraciclinas (FEC-THP secuencial, FEC concurrente con THP, o TCHP sin antraciclina).",
    "primary_endpoint": "Incidencia de eventos cardíacos y respuesta patológica completa",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": null,
    "key_results": "Las tasas de respuesta patológica completa (ypT0/is ypN0) fueron elevadas en todos los grupos: 61.6 % en FEC-THP secuencial, 57.3 % en FEC concurrente y 66.2 % en TCHP sin antraciclinas. La incidencia de eventos cardíacos sintomáticos fue baja (<4 %) y la disfunción ventricular fue transitoria.",
    "practice_change": "Consolidó el régimen TCHP (docetaxel, carboplatino, trastuzumab, pertuzumab) como estándar neoadyuvante altamente eficaz sin toxicidad acumulativa por antraciclinas.",
    "citation": "Schneeweiss A, et al. Pertuzumab plus trastuzumab in combination with standard neoadjuvant anthracycline-containing and anthracycline-free chemotherapy regimens in patients with HER2-positive early breast cancer (TRYPHAENA). Ann Oncol. 2013;24(9):2278-2284.",
    "doi": "10.1093/annonc/mdt182",
    "pmid": "23704196",
    "arms": [
      {
        "label": "TCHP",
        "description": "Docetaxel 75 mg/m2 + carboplatino AUC 6 + trastuzumab + pertuzumab por 6 ciclos.",
        "is_control": false
      },
      {
        "label": "FEC-THP",
        "description": "3 ciclos de FEC seguidos de 3 ciclos de docetaxel + trastuzumab + pertuzumab.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "BCIRG-006",
    "title": "Adjuvant Trastuzumab in HER2-Positive Breast Cancer",
    "year": 2011,
    "phase": "III",
    "n": 3222,
    "population": "Cáncer de mama temprano HER2+ con ganglios positivos o ganglios negativos de alto riesgo.",
    "design": "Fase III aleatorizado comparando AC seguido de docetaxel (AC-T), AC seguido de docetaxel y trastuzumab (AC-TH), y docetaxel más carboplatino y trastuzumab (TCH sin antraciclina).",
    "primary_endpoint": "Supervivencia libre de enfermedad (DFS)",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "A 5 años, la supervivencia libre de enfermedad estimada fue del 75 % con AC-T, 84 % con AC-TH y 81 % con TCH. La supervivencia global fue del 87 %, 92 % y 91 %, respectivamente. La insuficiencia cardíaca congestiva y disfunción cardíaca fueron significativamente mayores con AC-TH frente a TCH (p < 0.001).",
    "practice_change": "Estableció el régimen sin antraciclinas TCH como alternativa estándar con similar eficacia oncológica y menor toxicidad cardíaca.",
    "citation": "Slamon D, et al. Adjuvant trastuzumab in HER2-positive breast cancer. N Engl J Med. 2011;365(14):1273-1283.",
    "doi": "10.1056/NEJMoa0910383",
    "pmid": "21991949",
    "arms": [
      {
        "label": "AC-TH",
        "description": "Doxorrubicina + ciclofosfamida seguido de docetaxel + trastuzumab por 1 año.",
        "is_control": false
      },
      {
        "label": "TCH",
        "description": "Docetaxel + carboplatino + trastuzumab por 6 ciclos más trastuzumab completando 1 año.",
        "is_control": false
      },
      {
        "label": "AC-T",
        "description": "Doxorrubicina + ciclofosfamida seguido de docetaxel sin trastuzumab.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "ExteNET",
    "title": "Neratinib after trastuzumab-based adjuvant therapy in patients with HER2-positive breast cancer (ExteNET): a multicentre, randomised, double-blind, placebo-controlled, phase 3 trial",
    "year": 2016,
    "phase": "III",
    "n": 2840,
    "population": "Cáncer de mama HER2+ temprano que completó quimioterapia adyuvante con trastuzumab dentro de los 12 meses previos.",
    "design": "Fase III aleatorizado 1:1 doble ciego de neratinib oral 240 mg/día vs placebo por 1 año.",
    "primary_endpoint": "Supervivencia libre de enfermedad invasiva (iDFS)",
    "hr": 0.67,
    "ci_low": 0.5,
    "ci_high": 0.91,
    "ci_level": 95,
    "p_value": "= 0.0091",
    "key_results": "A 2 años, la iDFS fue del 93.9 % con neratinib vs 91.6 % con placebo (HR 0.67; IC 95 % 0.50–0.91; p = 0.0091). Diarrea grado 3 en 40 % de pacientes con neratinib vs 2 % con placebo.",
    "practice_change": "Neratinib adyuvante extendido por 1 año tras trastuzumab en pacientes seleccionadas de alto riesgo con receptores hormonales positivos.",
    "citation": "Chan A, et al. Neratinib after trastuzumab-based adjuvant therapy in patients with HER2-positive breast cancer (ExteNET). Lancet Oncol. 2016;17(3):367-377.",
    "doi": "10.1016/S1470-2045(15)00551-3",
    "pmid": "26874901",
    "arms": [
      {
        "label": "Neratinib",
        "description": "Neratinib 240 mg vía oral al día por 1 año tras finalizar trastuzumab.",
        "is_control": false
      },
      {
        "label": "Placebo",
        "description": "Placebo diario por 1 año tras finalizar trastuzumab.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "HannaH",
    "title": "Subcutaneous versus intravenous administration of (neo)adjuvant trastuzumab in patients with HER2-positive, clinical stage I–III breast cancer (HannaH): a phase 3, open-label, multicentre, randomised trial",
    "year": 2012,
    "phase": "III",
    "n": 596,
    "population": "Cáncer de mama HER2+ operable o localmente avanzado en contexto neoadyuvante y adyuvante.",
    "design": "Fase III aleatorizado 1:1, abierto, de no inferioridad de trastuzumab subcutáneo (dosis fija 600 mg) vs trastuzumab intravenoso (ajustado por peso) cada 3 semanas.",
    "primary_endpoint": "Concentración mínima en estado de equilibrio (Ctrough) y respuesta patológica completa (pCR)",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 90,
    "p_value": null,
    "key_results": "La relación geométrica de concentraciones séricas mínimas pre-dosis (Ctrough) fue 1.33 (IC 90 % 1.24–1.44), demostrando no inferioridad farmacocinética. La tasa de pCR fue del 45.4 % con trastuzumab SC vs 40.7 % con trastuzumab IV (diferencia 4.7 %; IC 95 % -4.0 a 13.4). Perfil de seguridad comparable sin incremento de cardiotoxicidad.",
    "practice_change": "Aprobación de la formulación subcutánea de dosis fija de trastuzumab (600 mg), reduciendo tiempos de infusión y optimizando recursos de hospital de día.",
    "citation": "Ismael G, et al. Subcutaneous versus intravenous administration of (neo)adjuvant trastuzumab in patients with HER2-positive, clinical stage I–III breast cancer (HannaH). Lancet Oncol. 2012;13(9):869-878.",
    "doi": "10.1016/S1470-2045(12)70329-7",
    "pmid": "22884505",
    "arms": [
      {
        "label": "Trastuzumab SC",
        "description": "Trastuzumab 600 mg subcutáneo de dosis fija cada 3 semanas.",
        "is_control": false
      },
      {
        "label": "Trastuzumab IV",
        "description": "Trastuzumab intravenoso dosis de carga 8 mg/kg luego 6 mg/kg cada 3 semanas.",
        "is_control": true
      }
    ]
  }
];

export const trialsRhTemprano: TrialData[] = [
  {
    "acronym": "TAILORx",
    "title": "Adjuvant Chemotherapy Guided by a 21-Gene Expression Assay in Breast Cancer",
    "year": 2018,
    "phase": "III",
    "n": 9719,
    "population": "Mujeres con cáncer de mama temprano RH+/HER2− con ganglios axilares negativos (pN0).",
    "design": "Fase III aleatorizado prospectivo asignando quimioterapia más hormonoterapia vs hormonoterapia sola en pacientes con Recurrence Score (RS) intermedio de 11 a 25.",
    "primary_endpoint": "Supervivencia libre de enfermedad invasiva (iDFS)",
    "hr": 1.08,
    "ci_low": 0.94,
    "ci_high": 1.24,
    "ci_level": 95,
    "p_value": "= 0.26",
    "key_results": "En la población global con RS 11–25, la hormonoterapia sola no fue inferior a la quimioterapia más hormonoterapia (iDFS a 9 años 83.3 % vs 84.3 %; HR 1.08; IC 95 % 0.94–1.24; p = 0.26). En el análisis exploratorio de mujeres ≤50 años, se observó algún beneficio de quimioterapia cuando el RS fue de 16 a 25.",
    "practice_change": "Desescaló de forma segura la quimioterapia adyuvante en mujeres posmenopáusicas pN0 con RS ≤25 y guió la selección precisa en mujeres jóvenes.",
    "citation": "Sparano JA, et al. Adjuvant chemotherapy guided by a 21-gene expression assay in breast cancer. N Engl J Med. 2018;379(2):111-121.",
    "doi": "10.1056/NEJMoa1804710",
    "pmid": "29860917",
    "arms": [
      {
        "label": "Hormonoterapia sola",
        "description": "Terapia endocrina adyuvante por al menos 5 años sin quimioterapia.",
        "is_control": false
      },
      {
        "label": "Quimioterapia + Hormonoterapia",
        "description": "Quimioterapia adyuvante estándar seguida de terapia endocrina por 5 años.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "RxPONDER",
    "title": "21-Gene Assay to Inform Chemotherapy Benefit in Node-Positive Breast Cancer",
    "year": 2021,
    "phase": "III",
    "n": 5083,
    "population": "Mujeres con cáncer de mama RH+/HER2− con 1 a 3 ganglios axilares positivos (pN1) y RS ≤25.",
    "design": "Fase III aleatorizado 1:1 a quimioterapia más terapia endocrina vs terapia endocrina sola.",
    "primary_endpoint": "Supervivencia libre de enfermedad invasiva (iDFS)",
    "hr": 1.02,
    "ci_low": 0.82,
    "ci_high": 1.26,
    "ci_level": 95,
    "p_value": "= 0.89",
    "key_results": "En mujeres posmenopáusicas con 1-3 ganglios y RS ≤25, la quimioterapia no aportó beneficio (iDFS a 5 años 91.9 % con hormonoterapia sola vs 91.3 % con quimio-hormonoterapia; HR 1.02; IC 95 % 0.82–1.26; p = 0.89). En mujeres premenopáusicas, la quimioterapia aportó un beneficio significativo en iDFS (89.0 % vs 93.9 %; HR 0.60; IC 95 % 0.43–0.83; p = 0.002).",
    "practice_change": "Permitió omitir la quimioterapia adyuvante en pacientes posmenopáusicas con 1 a 3 ganglios positivos y RS ≤25.",
    "citation": "Kalinsky K, et al. 21-Gene assay to inform chemotherapy benefit in node-positive breast cancer. N Engl J Med. 2021;385(25):2336-2347.",
    "doi": "10.1056/NEJMoa2108873",
    "pmid": "34914339",
    "arms": [
      {
        "label": "Terapia endocrina sola",
        "description": "Hormonoterapia estándar adyuvante por al menos 5 años.",
        "is_control": false
      },
      {
        "label": "Quimioterapia + Terapia endocrina",
        "description": "Quimioterapia basada en taxanos/antraciclinas seguida de hormonoterapia.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "MINDACT",
    "title": "70-Gene Signature as an Aid to Treatment Decisions in Early-Stage Breast Cancer",
    "year": 2016,
    "phase": "III",
    "n": 6693,
    "population": "Cáncer de mama temprano con riesgo clínico discordante con el riesgo genómico (plataforma de 70 genes MammaPrint).",
    "design": "Fase III aleatorizado prospectivo validando la seguridad de omitir quimioterapia en pacientes con alto riesgo clínico pero bajo riesgo genómico.",
    "primary_endpoint": "Supervivencia libre de metástasis a distancia (DMFS) a 5 años",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": null,
    "key_results": "En pacientes con riesgo clínico alto y riesgo genómico bajo que no recibieron quimioterapia, la tasa de DMFS a 5 años fue del 94.7 % (IC 95 % 92.5–96.2), cumpliendo el criterio predefinido de no inferioridad. La quimioterapia redujo el riesgo de metástasis de forma no significativa (HR 0.78; IC 95 % 0.50–1.21; p = 0.27) con una diferencia absoluta de solo 1.5 %.",
    "practice_change": "Validó la seguridad de omitir quimioterapia adyuvante en pacientes con riesgo clínico alto cuando la firma genómica de 70 genes demuestra bajo riesgo.",
    "citation": "Cardoso F, et al. 70-Gene signature as an aid to treatment decisions in early-stage breast cancer. N Engl J Med. 2016;375(8):717-729.",
    "doi": "10.1056/NEJMoa1602253",
    "pmid": "27557300",
    "arms": [
      {
        "label": "Sin quimioterapia",
        "description": "Hormonoterapia adyuvante sola.",
        "is_control": false
      },
      {
        "label": "Con quimioterapia",
        "description": "Quimioterapia adyuvante estándar seguida de hormonoterapia.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "monarchE",
    "title": "Abemaciclib Combined With Endocrine Therapy for the Adjuvant Treatment of HR+, HER2–, Node-Positive, High-Risk, Early Breast Cancer (monarchE)",
    "year": 2020,
    "phase": "III",
    "n": 5637,
    "population": "Cáncer de mama temprano RH+/HER2− resecado con alto riesgo de recaída (≥4 ganglios positivos, o 1–3 ganglios con tumor ≥5 cm o grado histológico 3).",
    "design": "Fase III aleatorizado 1:1 abierto evaluando abemaciclib 150 mg dos veces al día por 2 años añadido a terapia endocrina estándar adyuvante.",
    "primary_endpoint": "Supervivencia libre de enfermedad invasiva (iDFS)",
    "hr": 0.75,
    "ci_low": 0.6,
    "ci_high": 0.93,
    "ci_level": 95,
    "p_value": null,
    "key_results": "A 2 años, la tasa de iDFS fue del 92.2 % en el grupo de abemaciclib más terapia endocrina frente a 88.7 % con terapia endocrina sola (HR 0.75; IC 95 % 0.60–0.93; p = 0.01). Se redujo significativamente la recurrencia a distancia (HR 0.72; IC 95 % 0.56–0.92). Diarrea grado 3 en el 9.8 % de los pacientes.",
    "practice_change": "Aprobación de abemaciclib por 2 años como estándar adyuvante en combinación con hormonoterapia en pacientes RH+/HER2− de alto riesgo.",
    "citation": "Johnston SRD, et al. Abemaciclib combined with endocrine therapy for the adjuvant treatment of HR+, HER2−, node-positive, high-risk, early breast cancer (monarchE). J Clin Oncol. 2020;38(34):3987-3998.",
    "doi": "10.1200/JCO.20.02514",
    "pmid": "32954927",
    "arms": [
      {
        "label": "Abemaciclib + Terapia endocrina",
        "description": "Abemaciclib 150 mg dos veces al día por 2 años más hormonoterapia por ≥5 años.",
        "is_control": false
      },
      {
        "label": "Terapia endocrina sola",
        "description": "Hormonoterapia estándar adyuvante por ≥5 años.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "NATALEE",
    "title": "Ribociclib plus Endocrine Therapy in Early Breast Cancer",
    "year": 2024,
    "phase": "III",
    "n": 5101,
    "population": "Cáncer de mama temprano RH+/HER2− estadio II y III (incluyendo estadio IIA con o sin ganglios si existía alto riesgo biológico).",
    "design": "Fase III aleatorizado 1:1 abierto evaluando ribociclib 400 mg/día (3 semanas activo / 1 semana descanso) por 3 años añadido a un inhibidor de aromatasa no esteroideo.",
    "primary_endpoint": "Supervivencia libre de enfermedad invasiva (iDFS)",
    "hr": 0.75,
    "ci_low": 0.62,
    "ci_high": 0.91,
    "ci_level": 95,
    "p_value": "= 0.003",
    "key_results": "A 3 años, la tasa de iDFS fue del 90.4 % con ribociclib más IA frente a 87.1 % con IA solo (HR 0.75; IC 95 % 0.62–0.91; p = 0.003). El beneficio fue consistente en pacientes con ganglios positivos y en estadio IIA sin ganglios (N0) de alto riesgo.",
    "practice_change": "Ampliación de los criterios de inhibidores de CDK4/6 adyuvantes hacia pacientes en estadio IIA N0 de alto riesgo biológico.",
    "citation": "Slamon D, et al. Ribociclib plus endocrine therapy in early breast cancer. N Engl J Med. 2024;390(12):1080-1091.",
    "doi": "10.1056/NEJMoa2305488",
    "pmid": "38507751",
    "arms": [
      {
        "label": "Ribociclib + Inhibidor de aromatasa",
        "description": "Ribociclib 400 mg/día (3 semanas sí / 1 descanso) por 3 años más IA (letrozol o anastrozol) por ≥5 años.",
        "is_control": false
      },
      {
        "label": "Inhibidor de aromatasa solo",
        "description": "Inhibidor de aromatasa estándar por ≥5 años.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "OlympiA",
    "title": "Adjuvant Olaparib for Patients with BRCA1- or BRCA2-Mutated Breast Cancer",
    "year": 2021,
    "phase": "III",
    "n": 1836,
    "population": "Cáncer de mama temprano con mutación germinal patogénica en BRCA1 o BRCA2 y alto riesgo de recaída (triple negativo o RH+/HER2− con CPS+EG alto o residual invasivo).",
    "design": "Fase III aleatorizado 1:1 doble ciego comparando olaparib 300 mg dos veces al día vs placebo por 1 año tras quimioterapia y cirugía.",
    "primary_endpoint": "Supervivencia libre de enfermedad invasiva (iDFS)",
    "hr": 0.58,
    "ci_low": 0.41,
    "ci_high": 0.82,
    "ci_level": 95,
    "p_value": null,
    "key_results": "A 3 años, la tasa de iDFS fue del 85.9 % con olaparib vs 77.1 % con placebo (HR 0.58; IC 95 % 0.41–0.82; p < 0.001). Demostró asimismo una reducción estadísticamente significativa en la mortalidad global (HR 0.68; IC 95 % 0.47–0.97; p = 0.009).",
    "practice_change": "Estableció a olaparib por 1 año como estándar adyuvante obligado en pacientes con variantes germinales en BRCA1/2 y alto riesgo.",
    "citation": "Tutt ANJ, et al. Adjuvant olaparib for patients with BRCA1- or BRCA2-mutated breast cancer. N Engl J Med. 2021;384(25):2394-2405.",
    "doi": "10.1056/NEJMoa2105215",
    "pmid": "34081848",
    "arms": [
      {
        "label": "Olaparib",
        "description": "Olaparib 300 mg vía oral dos veces al día por 1 año.",
        "is_control": false
      },
      {
        "label": "Placebo",
        "description": "Placebo vía oral dos veces al día por 1 año.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "SOFT/TEXT",
    "title": "Adjuvant Exemestane with Ovarian Suppression in Premenopausal Breast Cancer",
    "year": 2014,
    "phase": "III",
    "n": 4690,
    "population": "Mujeres premenopáusicas con cáncer de mama temprano RH+ resecado.",
    "design": "Análisis combinado de dos ensayos de fase III comparando exemestano más supresión ovárica vs tamoxifeno más supresión ovárica durante 5 años.",
    "primary_endpoint": "Supervivencia libre de enfermedad (DFS)",
    "hr": 0.72,
    "ci_low": 0.6,
    "ci_high": 0.85,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "A 5 años, la DFS fue del 91.1 % con exemestano más supresión de la función ovárica frente a 87.3 % con tamoxifeno más supresión ovárica (HR 0.72; IC 95 % 0.60–0.85; p < 0.001). El beneficio fue superior en pacientes con alto riesgo de recaída que habían recibido quimioterapia previa.",
    "practice_change": "Consolidó el uso de inhibidores de aromatasa combinados con supresión de la función ovárica como estándar preferente en premenopáusicas de alto riesgo.",
    "citation": "Pagani O, et al. Adjuvant exemestane with ovarian suppression in premenopausal breast cancer. N Engl J Med. 2014;371(2):107-118.",
    "doi": "10.1056/NEJMoa1404037",
    "pmid": "24881463",
    "arms": [
      {
        "label": "Exemestano + Supresión ovárica",
        "description": "Exemestano 25 mg/día más triptorelina mensual o goserelina por 5 años.",
        "is_control": false
      },
      {
        "label": "Tamoxifeno + Supresión ovárica",
        "description": "Tamoxifeno 20 mg/día más agonista de GnRH por 5 años.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "SOFT",
    "title": "Tailoring Adjuvant Endocrine Therapy for Premenopausal Breast Cancer",
    "year": 2018,
    "phase": "III",
    "n": 3066,
    "population": "Mujeres premenopáusicas con cáncer de mama temprano RH+ aleatorizadas a tamoxifeno solo vs tamoxifeno + supresión ovárica vs exemestano + supresión ovárica.",
    "design": "Fase III aleatorizado 1:1:1 evaluando el beneficio a 8 años de la supresión de la función ovárica.",
    "primary_endpoint": "Supervivencia libre de enfermedad (DFS)",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": "= 0.009",
    "key_results": "A 8 años, la adición de supresión ovárica a tamoxifeno redujo el riesgo de recurrencia en comparación con tamoxifeno solo (DFS 83.2 % vs 78.9 %; HR 0.76; IC 95 % 0.62–0.93; p = 0.009). En pacientes con bajo riesgo que no requirieron quimioterapia, tamoxifeno solo mantuvo tasas de DFS excelentes (>95 %).",
    "practice_change": "Definió con claridad que la supresión ovárica es esencial en premenopáusicas que recibieron quimioterapia o con riesgo intermedio/alto, pero prescindible en tumores de bajo riesgo.",
    "citation": "Francis PA, et al. Tailoring adjuvant endocrine therapy for premenopausal breast cancer. N Engl J Med. 2018;379(2):122-137.",
    "doi": "10.1056/NEJMoa1803164",
    "pmid": "29863451",
    "arms": [
      {
        "label": "Tamoxifeno + Supresión ovárica",
        "description": "Tamoxifeno 20 mg/día más análogo GnRH o ablación ovárica.",
        "is_control": false
      },
      {
        "label": "Tamoxifeno solo",
        "description": "Tamoxifeno 20 mg/día por 5 años sin supresión ovárica.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "BIG 1-98",
    "title": "A Comparison of Letrozole and Tamoxifen in Postmenopausal Women with Early Breast Cancer",
    "year": 2005,
    "phase": "III",
    "n": 8010,
    "population": "Mujeres posmenopáusicas con cáncer de mama temprano RH+ operable.",
    "design": "Fase III aleatorizado multinacional comparando letrozol 2.5 mg/día frente a tamoxifeno 20 mg/día durante 5 años (o esquemas secuenciales).",
    "primary_endpoint": "Supervivencia libre de enfermedad (DFS)",
    "hr": 0.81,
    "ci_low": 0.7,
    "ci_high": 0.93,
    "ci_level": 95,
    "p_value": "= 0.003",
    "key_results": "Letrozol redujo significativamente el riesgo de eventos de DFS en un frente a tamoxifeno (HR 0.81; IC 95 % 0.70–0.93; p = 0.003), reduciendo en un el riesgo de recurrencia a distancia.",
    "practice_change": "Estableció a los inhibidores de la aromatasa como la hormonoterapia adyuvante de primera elección en mujeres posmenopáusicas.",
    "citation": "Breast International Group (BIG) 1-98 Collaborative Group. A comparison of letrozole and tamoxifen in postmenopausal women with early breast cancer. N Engl J Med. 2005;353(26):2747-2757.",
    "doi": "10.1056/NEJMoa052258",
    "pmid": "16382061",
    "arms": [
      {
        "label": "Letrozol",
        "description": "Letrozol 2.5 mg vía oral al día por 5 años.",
        "is_control": false
      },
      {
        "label": "Tamoxifeno",
        "description": "Tamoxifeno 20 mg vía oral al día por 5 años.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "ATLAS",
    "title": "Long-term effects of continuing adjuvant tamoxifen to 10 years versus stopping at 5 years after diagnosis of oestrogen receptor-positive breast cancer: ATLAS, a randomised trial",
    "year": 2013,
    "phase": "III",
    "n": 12894,
    "population": "Mujeres con cáncer de mama temprano que habían completado 5 años de tamoxifeno adyuvante sin recidiva.",
    "design": "Fase III aleatorizado internacional comparando continuar tamoxifeno hasta 10 años vs suspender a los 5 años.",
    "primary_endpoint": "Recurrencia de cáncer de mama y mortalidad global",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": "= 0.002",
    "key_results": "En pacientes con receptores de estrógeno positivos, continuar tamoxifeno a 10 años redujo significativamente la recurrencia (HR 0.84; p = 0.002) y la mortalidad por cáncer de mama a partir del año 10 (reducción del en la tasa de mortalidad).",
    "practice_change": "Fundamentó la hormonoterapia extendida a 10 años con tamoxifeno en pacientes premenopáusicas o intolerantes a inhibidores de aromatasa con riesgo residual.",
    "citation": "Davies C, et al. Long-term effects of continuing adjuvant tamoxifen to 10 years versus stopping at 5 years after diagnosis of oestrogen receptor-positive breast cancer: ATLAS. Lancet. 2013;381(9869):805-816.",
    "doi": "10.1016/S0140-6736(12)61963-1",
    "pmid": "23219286",
    "arms": [
      {
        "label": "Tamoxifeno 10 años",
        "description": "Continuar tamoxifeno 20 mg/día por 5 años adicionales (total 10 años).",
        "is_control": false
      },
      {
        "label": "Tamoxifeno 5 años",
        "description": "Suspender tamoxifeno a los 5 años estándar.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "USOR 9735",
    "title": "Docetaxel With Cyclophosphamide Is Associated With an Overall Survival Benefit Compared With Doxorubicin and Cyclophosphamide: 7-Year Follow-Up of US Oncology Research Trial 9735",
    "year": 2009,
    "phase": "III",
    "n": 1016,
    "population": "Cáncer de mama temprano operable estadios I–III con ganglios negativos o positivos.",
    "design": "Fase III aleatorizado comparando 4 ciclos de docetaxel más ciclofosfamida (TC) frente a 4 ciclos de doxorrubicina más ciclofosfamida (AC).",
    "primary_endpoint": "Supervivencia libre de enfermedad (DFS) y supervivencia global (OS)",
    "hr": 0.69,
    "ci_low": 0.5,
    "ci_high": 0.97,
    "ci_level": 95,
    "p_value": null,
    "key_results": "A 7 años de seguimiento, el régimen TC demostró superioridad estadísticamente significativa en supervivencia global frente a AC (87 % vs 82 %; HR 0.69; IC 95 % 0.50–0.97; p = 0.032) y en DFS (HR 0.74; IC 95 % 0.56–0.98; p = 0.033), sin toxicidad acumulativa por antraciclinas.",
    "practice_change": "Estableció el esquema TC por 4 ciclos como régimen sin antraciclinas de referencia en riesgo intermedio y en pacientes con riesgo cardiovascular.",
    "citation": "Jones SE, et al. Docetaxel with cyclophosphamide is associated with an overall survival benefit compared with doxorubicin and cyclophosphamide. J Clin Oncol. 2009;27(8):1177-1183.",
    "doi": "10.1200/JCO.2008.18.4028",
    "pmid": "19204201",
    "arms": [
      {
        "label": "TC (Docetaxel + Ciclofosfamida)",
        "description": "Docetaxel 75 mg/m2 más ciclofosfamida 600 mg/m2 IV cada 3 semanas por 4 ciclos.",
        "is_control": false
      },
      {
        "label": "AC (Doxorrubicina + Ciclofosfamida)",
        "description": "Doxorrubicina 60 mg/m2 más ciclofosfamida 600 mg/m2 IV cada 3 semanas por 4 ciclos.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "EBCTCG bifosfonatos",
    "title": "Adjuvant bisphosphonate treatment in early breast cancer: meta-analyses of individual patient data from randomised trials",
    "year": 2015,
    "phase": "III",
    "n": 18766,
    "population": "Mujeres con cáncer de mama temprano en ensayos aleatorizados de bifosfonatos adyuvantes.",
    "design": "Metaanálisis colaborativo internacional de datos individuales de 26 ensayos aleatorizados evaluando bifosfonatos adyuvantes.",
    "primary_endpoint": "Recurrencia ósea y mortalidad por cáncer de mama",
    "hr": 0.82,
    "ci_low": 0.73,
    "ci_high": 0.93,
    "ci_level": 95,
    "p_value": "= 0.002",
    "key_results": "En mujeres posmenopáusicas (o con supresión ovárica), el tratamiento adyuvante con bifosfonatos (ácido zoledrónico o clodronato) produjo una reducción altamente significativa de las recurrencias óseas (HR 0.72; IC 95 % 0.60–0.86; p = 0.0002) y de la mortalidad por cáncer de mama a 10 años (HR 0.82; IC 95 % 0.73–0.93; p = 0.002). En premenopáusicas sin supresión ovárica no se observó beneficio.",
    "practice_change": "Incorporación de ácido zoledrónico adyuvante semestral por 3 años para reducir metástasis óseas y mejorar la supervivencia en mujeres posmenopáusicas.",
    "citation": "Early Breast Cancer Trialists' Collaborative Group. Adjuvant bisphosphonate treatment in early breast cancer: meta-analyses of individual patient data from randomised trials. Lancet. 2015;386(10001):1353-1361.",
    "doi": "10.1016/S0140-6736(15)60908-4",
    "pmid": "26211824",
    "arms": [
      {
        "label": "Bifosfonato adyuvante",
        "description": "Ácido zoledrónico 4 mg IV cada 6 meses por 3 años.",
        "is_control": false
      },
      {
        "label": "Control / Observación",
        "description": "Sin tratamiento antirresortivo adyuvante de rutina.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "KEYNOTE-522 (pCR)",
    "title": "Pembrolizumab for Early Triple-Negative Breast Cancer",
    "year": 2020,
    "phase": "III",
    "n": 1174,
    "population": "Cáncer de mama triple negativo en estadio temprano II o III no tratado previamente.",
    "design": "Fase III aleatorizado 2:1 doble ciego comparando pembrolizumab vs placebo añadido a quimioterapia neoadyuvante (paclitaxel + carboplatino seguido de doxorrubicina/epirrubicina + ciclofosfamida) y continuado en adyuvancia.",
    "primary_endpoint": "Respuesta patológica completa (ypT0/is ypN0)",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "La tasa de respuesta patológica completa fue significativamente mayor en el grupo de pembrolizumab más quimioterapia (64.8 %; IC 95 % 59.9–69.5) frente a placebo más quimioterapia (51.2 %; IC 95 % 44.1–58.3; p < 0.001). El beneficio se observó independientemente de la expresión tumoral de PD-L1.",
    "practice_change": "Estableció el régimen neoadyuvante con pembrolizumab, carboplatino, taxano y antraciclina como estándar en estadios II–III.",
    "citation": "Schmid P, et al. Pembrolizumab for early triple-negative breast cancer. N Engl J Med. 2020;382(9):810-821.",
    "doi": "10.1056/NEJMoa1910549",
    "pmid": "32101663",
    "arms": [
      {
        "label": "Pembrolizumab + Quimioterapia",
        "description": "Pembrolizumab 200 mg cada 3 semanas con paclitaxel + carboplatino seguido de AC/EC, luego pembrolizumab adyuvante por 9 ciclos.",
        "is_control": false
      },
      {
        "label": "Placebo + Quimioterapia",
        "description": "Placebo con el mismo esquema de quimioterapia neoadyuvante y adyuvante.",
        "is_control": true
      }
    ]
  }
];

export const trialsTnTemprano: TrialData[] = [
  {
    "acronym": "KEYNOTE-522 (pCR)",
    "title": "Pembrolizumab for Early Triple-Negative Breast Cancer",
    "year": 2020,
    "phase": "III",
    "n": 1174,
    "population": "Cáncer de mama triple negativo en estadio temprano II o III no tratado previamente.",
    "design": "Fase III aleatorizado 2:1 doble ciego comparando pembrolizumab vs placebo añadido a quimioterapia neoadyuvante (paclitaxel + carboplatino seguido de doxorrubicina/epirrubicina + ciclofosfamida) y continuado en adyuvancia.",
    "primary_endpoint": "Respuesta patológica completa (ypT0/is ypN0)",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "La tasa de respuesta patológica completa fue significativamente mayor en el grupo de pembrolizumab más quimioterapia (64.8 %; IC 95 % 59.9–69.5) frente a placebo más quimioterapia (51.2 %; IC 95 % 44.1–58.3; p < 0.001). El beneficio se observó independientemente de la expresión tumoral de PD-L1.",
    "practice_change": "Estableció el régimen neoadyuvante con pembrolizumab, carboplatino, taxano y antraciclina como estándar en estadios II–III.",
    "citation": "Schmid P, et al. Pembrolizumab for early triple-negative breast cancer. N Engl J Med. 2020;382(9):810-821.",
    "doi": "10.1056/NEJMoa1910549",
    "pmid": "32101663",
    "arms": [
      {
        "label": "Pembrolizumab + Quimioterapia",
        "description": "Pembrolizumab 200 mg cada 3 semanas con paclitaxel + carboplatino seguido de AC/EC, luego pembrolizumab adyuvante por 9 ciclos.",
        "is_control": false
      },
      {
        "label": "Placebo + Quimioterapia",
        "description": "Placebo con el mismo esquema de quimioterapia neoadyuvante y adyuvante.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "KEYNOTE-522 (EFS)",
    "title": "Event-free Survival with Pembrolizumab in Early Triple-Negative Breast Cancer",
    "year": 2022,
    "phase": "III",
    "n": 1174,
    "population": "Cáncer de mama triple negativo temprano estadio II–III del ensayo KEYNOTE-522.",
    "design": "Análisis coprimario de supervivencia libre de eventos (EFS) con seguimiento mediano de 39 meses.",
    "primary_endpoint": "Supervivencia libre de eventos (EFS)",
    "hr": 0.63,
    "ci_low": 0.48,
    "ci_high": 0.82,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "A 36 meses, la tasa de EFS fue del 84.5 % con pembrolizumab-quimioterapia frente a 76.8 % con placebo-quimioterapia (HR 0.63; IC 95 % 0.48–0.82; p < 0.001). La reducción en eventos adversos a distancia y recaídas se mantuvo en pacientes con y sin pCR.",
    "practice_change": "Confirmó que el incremento de pCR se traduce de forma robusta en supervivencia libre de eventos a largo plazo.",
    "citation": "Schmid P, et al. Event-free survival with pembrolizumab in early triple-negative breast cancer. N Engl J Med. 2022;386(6):556-567.",
    "doi": "10.1056/NEJMoa2112651",
    "pmid": "35139274",
    "arms": [
      {
        "label": "Pembrolizumab + Quimioterapia",
        "description": "Pembrolizumab neoadyuvante y adyuvante con quimioterapia.",
        "is_control": false
      },
      {
        "label": "Placebo + Quimioterapia",
        "description": "Placebo neoadyuvante y adyuvante con quimioterapia.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "KEYNOTE-522 (OS)",
    "title": "Overall Survival with Pembrolizumab in Early-Stage Triple-Negative Breast Cancer",
    "year": 2024,
    "phase": "III",
    "n": 1174,
    "population": "Seguimiento a largo plazo (mediana 75.1 meses) del ensayo de fase III KEYNOTE-522.",
    "design": "Análisis final de supervivencia global (OS).",
    "primary_endpoint": "Supervivencia global (OS)",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": null,
    "key_results": "A 5 años, la supervivencia global fue del 86.6 % en el grupo de pembrolizumab frente al 81.7 % en el grupo placebo (HR 0.66; IC 95 % 0.50–0.87; p = 0.0015), demostrando una ganancia estadísticamente significativa y clínicamente determinante en la supervivencia de pacientes con cáncer de mama triple negativo temprano.",
    "practice_change": "Consolidación definitiva del beneficio en supervivencia global del esquema neoadyuvante y adyuvante con pembrolizumab.",
    "citation": "Schmid P, et al. Overall survival with pembrolizumab in early-stage triple-negative breast cancer. N Engl J Med. 2024;391(21):1981-1991.",
    "doi": "10.1056/NEJMoa2409932",
    "pmid": "39282906",
    "arms": [
      {
        "label": "Pembrolizumab",
        "description": "Régimen perioperatorio con pembrolizumab.",
        "is_control": false
      },
      {
        "label": "Placebo",
        "description": "Régimen perioperatorio con placebo.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "CREATE-X",
    "title": "Adjuvant Capecitabine for Breast Cancer after Preoperative Chemotherapy",
    "year": 2017,
    "phase": "III",
    "n": 910,
    "population": "Pacientes con cáncer de mama HER2 negativo con enfermedad residual invasiva tras quimioterapia neoadyuvante que incluía antraciclinas y/o taxanos.",
    "design": "Fase III aleatorizado 1:1 abierto comparando capecitabina adyuvante (1250 mg/m2 dos veces al día, días 1–14 cada 21 días) por 6–8 ciclos frente a control/observación.",
    "primary_endpoint": "Supervivencia libre de enfermedad (DFS)",
    "hr": 0.7,
    "ci_low": 0.53,
    "ci_high": 0.92,
    "ci_level": 95,
    "p_value": "= 0.01",
    "key_results": "En el subgrupo de cáncer de mama triple negativo , la capecitabina adyuvante produjo un beneficio marcado en DFS (HR 0.58; IC 95 % 0.39–0.87) y una reducción significativa del en el riesgo de muerte (supervivencia global HR 0.52; IC 95 % 0.30–0.90).",
    "practice_change": "Estableció a la capecitabina adyuvante por 6 a 8 ciclos como estándar de cuidado ante enfermedad residual postneoadyuvancia sin inmunoterapia previa.",
    "citation": "Masuda N, et al. Adjuvant capecitabine for breast cancer after preoperative chemotherapy. N Engl J Med. 2017;376(22):2147-2159.",
    "doi": "10.1056/NEJMoa1612645",
    "pmid": "28564564",
    "arms": [
      {
        "label": "Capecitabina",
        "description": "Capecitabina 1250 mg/m2 vía oral cada 12 h, días 1–14 cada 21 días por 6 a 8 ciclos.",
        "is_control": false
      },
      {
        "label": "Control",
        "description": "Tratamiento estándar sin capecitabina.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "BrighTNess",
    "title": "Addition of the PARP inhibitor veliparib plus carboplatin or carboplatin alone to standard neoadjuvant chemotherapy in triple-negative breast cancer (BrighTNess): a randomised, phase 3 trial",
    "year": 2018,
    "phase": "III",
    "n": 634,
    "population": "Cáncer de mama triple negativo operable estadio II o III.",
    "design": "Fase III aleatorizado 2:1:1 comparando paclitaxel semanal + carboplatino + veliparib vs paclitaxel + carboplatino vs paclitaxel solo, seguido en todos por 4 ciclos de doxorrubicina + ciclofosfamida (AC).",
    "primary_endpoint": "Respuesta patológica completa (pCR ypT0/is ypN0)",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": "< 0.0001",
    "key_results": "La adición de carboplatino a paclitaxel aumentó significativamente la pCR del 31 % con paclitaxel solo al 58 % con paclitaxel más carboplatino (diferencia ; IC 95 % 15–39; p < 0.0001). Veliparib no aportó beneficio adicional a la adición de carboplatino.",
    "practice_change": "Demostró el papel crucial del carboplatino neoadyuvante para duplicar las tasas de pCR en cáncer de mama triple negativo.",
    "citation": "Loibl S, et al. Addition of the PARP inhibitor veliparib plus carboplatin or carboplatin alone to standard neoadjuvant chemotherapy in triple-negative breast cancer (BrighTNess). Lancet Oncol. 2018;19(4):497-509.",
    "doi": "10.1016/S1470-2045(18)30111-6",
    "pmid": "29501363",
    "arms": [
      {
        "label": "Carboplatino + Paclitaxel -> AC",
        "description": "Paclitaxel semanal más carboplatino AUC 6 cada 3 semanas por 4 ciclos, seguido de AC.",
        "is_control": false
      },
      {
        "label": "Paclitaxel solo -> AC",
        "description": "Paclitaxel semanal solo por 12 semanas, seguido de AC.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "CALGB 40603",
    "title": "Impact of the Addition of Carboplatin and/or Bevacizumab to Neoadjuvant Once-Per-Week Paclitaxel Followed by Dose-Dense Doxorubicin and Cyclophosphamide on Pathologic Complete Response Rates in Stage II to III Triple-Negative Breast Cancer: CALGB 40603 (Alliance)",
    "year": 2015,
    "phase": "II",
    "n": 443,
    "population": "Cáncer de mama triple negativo en estadios II y III.",
    "design": "Ensayo aleatorizado 2x2 factorial evaluando el impacto de carboplatino y bevacizumab añadidos a paclitaxel semanal seguido de AC en dosis densas.",
    "primary_endpoint": "Respuesta patológica completa en mama (ypT0/is)",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": null,
    "key_results": "La adición de carboplatino aumentó significativamente la pCR en mama del 41 % al 54 % (odds ratio 1.71; p = 0.0029) y en mama/axila del 41 % al 54 % (p = 0.0029). El carboplatino incrementó la tasa de neutropenia y trombocitopenia.",
    "practice_change": "Evidencia clave para la incorporación de carboplatino a la quimioterapia neoadyuvante en centros de recursos limitados (Tier 3) sin acceso a inmunoterapia.",
    "citation": "Sikov WM, et al. Impact of the addition of carboplatin and/or bevacizumab to neoadjuvant paclitaxel followed by dose-dense AC on pCR in stage II-III TNBC. J Clin Oncol. 2015;33(1):13-21.",
    "doi": "10.1200/JCO.2014.57.0572",
    "pmid": "25092775",
    "arms": [
      {
        "label": "Carboplatino añadido",
        "description": "Carboplatino AUC 6 cada 3 semanas con paclitaxel semanal seguido de dosis densas de AC.",
        "is_control": false
      },
      {
        "label": "Sin carboplatino",
        "description": "Paclitaxel semanal seguido de AC en dosis densas.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "EA1131",
    "title": "Randomized Phase III Postoperative Trial of Platinum-Based Chemotherapy Versus Capecitabine in Patients With Residual Triple-Negative Breast Cancer Following Neoadjuvant Chemotherapy: ECOG-ACRIN EA1131",
    "year": 2021,
    "phase": "III",
    "n": 408,
    "population": "Pacientes con cáncer de mama triple negativo basal con enfermedad residual invasiva tras neoadyuvancia.",
    "design": "Fase III aleatorizado evaluando si quimioterapia basada en platino (carboplatino o cisplatino) era superior a capecitabina adyuvante.",
    "primary_endpoint": "Supervivencia libre de enfermedad invasiva (iDFS)",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": null,
    "key_results": "El ensayo se detuvo prematuramente por futilidad: el platino adyuvante no mejoró la iDFS frente a capecitabina (iDFS a 3 años 42 % con platino vs 49 % con capecitabina; HR 1.06; IC 95 % 0.62–1.81) y se asoció con mayor toxicidad hematológica grado 3-4.",
    "practice_change": "Confirmó que los platinos adyuvantes no deben sustituir a la capecitabina en enfermedad residual triple negativa tras neoadyuvancia.",
    "citation": "Mayer IA, et al. Randomized phase III postoperative trial of platinum-based chemotherapy versus capecitabine in residual TNBC: EA1131. J Clin Oncol. 2021;39(23):2539-2551.",
    "doi": "10.1200/JCO.21.00976",
    "pmid": "34092112",
    "arms": [
      {
        "label": "Platino adyuvante",
        "description": "Carboplatino AUC 6 o cisplatino 75 mg/m2 cada 3 semanas por 4 ciclos.",
        "is_control": false
      },
      {
        "label": "Capecitabina adyuvante",
        "description": "Capecitabina 1000 mg/m2 dos veces al día, días 1–14 cada 21 días por 6 ciclos.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "SYSUCC-001",
    "title": "Effect of Capecitabine Maintenance Therapy Using Lower Dosage and Higher Frequency vs Observation on Disease-Free Survival Among Patients With Early-Stage Triple-Negative Breast Cancer Who Had Received Standard Treatment: The SYSUCC-001 Randomized Clinical Trial",
    "year": 2021,
    "phase": "III",
    "n": 434,
    "population": "Cáncer de mama triple negativo temprano operable que completó tratamiento curativo estándar (cirugía y quimioterapia adyuvante completa).",
    "design": "Fase III aleatorizado 1:1 comparando capecitabina metronómica de mantenimiento (650 mg/m2 dos veces al día continuamente por 1 año) frente a observación.",
    "primary_endpoint": "Supervivencia libre de enfermedad (DFS) a 5 años",
    "hr": 0.64,
    "ci_low": 0.42,
    "ci_high": 0.95,
    "ci_level": 95,
    "p_value": null,
    "key_results": "A 5 años, la DFS fue significativamente superior en el grupo de capecitabina metronómica de mantenimiento (82.8 %) frente a observación (73.0 %; HR 0.64; IC 95 % 0.42–0.95; p = 0.03). La supervivencia libre de metástasis a distancia también mejoró significativamente (HR 0.60). El perfil de toxicidad fue muy tolerable (síndrome mano-pie grado 3 en solo 7.7 %).",
    "practice_change": "Opción accesible y eficaz de consolidación adyuvante en entornos de recursos limitados (Tier 3) en pacientes con alto riesgo operadas de entrada.",
    "citation": "Wang X, et al. Effect of capecitabine maintenance therapy vs observation on DFS in early TNBC: SYSUCC-001. JAMA. 2021;325(1):50-58.",
    "doi": "10.1001/jama.2020.23370",
    "pmid": "33300950",
    "arms": [
      {
        "label": "Capecitabina mantenimiento",
        "description": "Capecitabina 650 mg/m2 vía oral dos veces al día continuo por 1 año.",
        "is_control": false
      },
      {
        "label": "Observación",
        "description": "Seguimiento clínico estándar.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "EBCTCG dosis densas",
    "title": "Increasing the dose intensity of chemotherapy by more frequent administration or sequential scheduling: a patient-level meta-analysis of 37 298 women with early breast cancer in 26 randomised trials",
    "year": 2019,
    "phase": "III",
    "n": 37298,
    "population": "Mujeres con cáncer de mama temprano en 26 ensayos aleatorizados evaluando regímenes con mayor intensidad de dosis.",
    "design": "Metaanálisis colaborativo internacional de datos individuales evaluando quimioterapia en dosis densas (cada 2 semanas con soporte de G-CSF) frente a esquemas estándar cada 3 semanas.",
    "primary_endpoint": "Recurrencia de cáncer de mama y mortalidad a 10 años",
    "hr": 0.86,
    "ci_low": 0.82,
    "ci_high": 0.91,
    "ci_level": 95,
    "p_value": "< 0.0001",
    "key_results": "La administración de quimioterapia en intervalos quincenales (dosis densas con soporte de filgrastim) redujo significativamente la recurrencia a 10 años del 31.4 % al 28.0 % (reducción absoluta del ; HR 0.86; IC 95 % 0.82–0.91; p < 0.0001) y la mortalidad global (HR 0.87; p < 0.0001). El beneficio fue homogéneo e independiente del estado de receptores hormonales.",
    "practice_change": "Consolidó los esquemas en dosis densas (AC cada 2 semanas seguido de paclitaxel cada 2 semanas con G-CSF) como el estándar quimioterápico preferente en adyuvancia y neoadyuvancia.",
    "citation": "Early Breast Cancer Trialists' Collaborative Group. Increasing the dose intensity of chemotherapy: a patient-level meta-analysis in 26 randomised trials. Lancet. 2019;393(10179):1440-1452.",
    "doi": "10.1016/S0140-6736(18)33137-4",
    "pmid": "30739743",
    "arms": [
      {
        "label": "Dosis densas (cada 2 semanas + G-CSF)",
        "description": "Quimioterapia administrada cada 14 días con soporte de factor estimulante de colonias.",
        "is_control": false
      },
      {
        "label": "Esquema convencional (cada 3 semanas)",
        "description": "Quimioterapia administrada cada 21 días.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "OlympiA",
    "title": "Adjuvant Olaparib for Patients with BRCA1- or BRCA2-Mutated Breast Cancer",
    "year": 2021,
    "phase": "III",
    "n": 1836,
    "population": "Cáncer de mama temprano con mutación germinal patogénica en BRCA1 o BRCA2 y alto riesgo de recaída (triple negativo o RH+/HER2− con CPS+EG alto o residual invasivo).",
    "design": "Fase III aleatorizado 1:1 doble ciego comparando olaparib 300 mg dos veces al día vs placebo por 1 año tras quimioterapia y cirugía.",
    "primary_endpoint": "Supervivencia libre de enfermedad invasiva (iDFS)",
    "hr": 0.58,
    "ci_low": 0.41,
    "ci_high": 0.82,
    "ci_level": 95,
    "p_value": null,
    "key_results": "A 3 años, la tasa de iDFS fue del 85.9 % con olaparib vs 77.1 % con placebo (HR 0.58; IC 95 % 0.41–0.82; p < 0.001). Demostró asimismo una reducción estadísticamente significativa en la mortalidad global (HR 0.68; ).",
    "practice_change": "Estableció a olaparib por 1 año como estándar adyuvante obligado en pacientes con variantes germinales en BRCA1/2 y alto riesgo.",
    "citation": "Tutt ANJ, et al. Adjuvant olaparib for patients with BRCA1- or BRCA2-mutated breast cancer. N Engl J Med. 2021;384(25):2394-2405.",
    "doi": "10.1056/NEJMoa2105215",
    "pmid": "34081848",
    "arms": [
      {
        "label": "Olaparib",
        "description": "Olaparib 300 mg vía oral dos veces al día por 1 año.",
        "is_control": false
      },
      {
        "label": "Placebo",
        "description": "Placebo vía oral dos veces al día por 1 año.",
        "is_control": true
      }
    ]
  }
];

export const trialsRhMetastasico: TrialData[] = [
  {
    "acronym": "MONALEESA-2",
    "title": "Ribociclib as First-Line Therapy for HR-Positive, Advanced Breast Cancer",
    "year": 2016,
    "phase": "III",
    "n": 668,
    "population": "Mujeres posmenopáusicas con cáncer de mama RH+/HER2− recurrente o metastásico que no habían recibido terapia previa para enfermedad avanzada.",
    "design": "Fase III aleatorizado 1:1 doble ciego comparando ribociclib (600 mg/día 3 semanas activo / 1 semana descanso) más letrozol frente a placebo más letrozol.",
    "primary_endpoint": "Supervivencia libre de progresión (PFS)",
    "hr": 0.56,
    "ci_low": 0.43,
    "ci_high": 0.72,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "A 18 meses, la tasa de PFS fue del 63.0 % en el grupo ribociclib vs 42.2 % en el grupo placebo (HR 0.56; IC 95 % 0.43–0.72; p < 0.001). Neutropenia grado 3-4 en el 59.3 % con ribociclib.",
    "practice_change": "Estableció a la combinación de ribociclib con inhibidores de aromatasa como estándar de primera línea en enfermedad metastásica RH+/HER2−.",
    "citation": "Hortobagyi GN, et al. Ribociclib as first-line therapy for HR-positive, advanced breast cancer. N Engl J Med. 2016;375(18):1738-1748.",
    "doi": "10.1056/NEJMoa1609709",
    "pmid": "27717303",
    "arms": [
      {
        "label": "Ribociclib + Letrozol",
        "description": "Ribociclib 600 mg/día (3 sem sí / 1 descanso) más letrozol 2.5 mg/día.",
        "is_control": false
      },
      {
        "label": "Placebo + Letrozol",
        "description": "Placebo más letrozol 2.5 mg/día.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "MONALEESA-2 (OS)",
    "title": "Overall Survival with Ribociclib plus Letrozole in Advanced Breast Cancer",
    "year": 2022,
    "phase": "III",
    "n": 668,
    "population": "Análisis final de supervivencia global del ensayo MONALEESA-2 con seguimiento mediano de 80 meses.",
    "design": "Fase III aleatorizado doble ciego.",
    "primary_endpoint": "Supervivencia global (OS)",
    "hr": 0.76,
    "ci_low": 0.63,
    "ci_high": 0.93,
    "ci_level": 95,
    "p_value": "= 0.008",
    "key_results": "La mediana de supervivencia global fue de 63.9 meses con ribociclib más letrozol frente a 51.4 meses con letrozol solo, una ganancia absoluta de más de 12 meses en supervivencia (HR 0.76; IC 95 % 0.63–0.93; p = 0.008).",
    "practice_change": "Primera demostración de beneficio significativo y clínicamente relevante en supervivencia global de un inhibidor CDK4/6 en primera línea posmenopáusica.",
    "citation": "Hortobagyi GN, et al. Overall survival with ribociclib plus letrozole in advanced breast cancer. N Engl J Med. 2022;386(10):942-950.",
    "doi": "10.1056/NEJMoa2114663",
    "pmid": "35263519",
    "arms": [
      {
        "label": "Ribociclib + Letrozol",
        "description": "Ribociclib más letrozol.",
        "is_control": false
      },
      {
        "label": "Placebo + Letrozol",
        "description": "Placebo más letrozol.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "MONALEESA-7 (OS)",
    "title": "Overall Survival with Ribociclib plus Endocrine Therapy in Breast Cancer",
    "year": 2019,
    "phase": "III",
    "n": 672,
    "population": "Mujeres premenopáusicas o perimenopáusicas con cáncer de mama avanzado RH+/HER2−.",
    "design": "Fase III aleatorizado 1:1 doble ciego comparando ribociclib vs placebo añadido a terapia endocrina (tamoxifeno o IA) más goserelina.",
    "primary_endpoint": "Supervivencia global (OS)",
    "hr": 0.71,
    "ci_low": 0.54,
    "ci_high": 0.95,
    "ci_level": 95,
    "p_value": "= 0.00973",
    "key_results": "A 42 meses, la supervivencia global fue del 70.2 % con ribociclib frente al 46.0 % con placebo (HR 0.71; IC 95 % 0.54–0.95; p = 0.00973), demostrando una prolongación significativa de la supervivencia en mujeres jóvenes.",
    "practice_change": "Consolidó el triplete de ribociclib + inhibidor de aromatasa + goserelina como estándar de oro indiscutible en premenopáusicas metastásicas.",
    "citation": "Im SA, et al. Overall survival with ribociclib plus endocrine therapy in breast cancer. N Engl J Med. 2019;381(4):307-316.",
    "doi": "10.1056/NEJMoa1903765",
    "pmid": "31166679",
    "arms": [
      {
        "label": "Ribociclib + Terapia endocrina + Goserelina",
        "description": "Ribociclib más IA/tamoxifeno más análogo GnRH goserelina 3.6 mg mensual.",
        "is_control": false
      },
      {
        "label": "Placebo + Terapia endocrina + Goserelina",
        "description": "Placebo más terapia endocrina con goserelina.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "MONALEESA-3 (OS)",
    "title": "Overall Survival with Ribociclib plus Fulvestrant in Advanced Breast Cancer",
    "year": 2020,
    "phase": "III",
    "n": 726,
    "population": "Mujeres posmenopáusicas con cáncer de mama avanzado RH+/HER2− en primera línea o tras progresión a terapia endocrina previa.",
    "design": "Fase III aleatorizado 2:1 doble ciego comparando ribociclib más fulvestrant frente a placebo más fulvestrant.",
    "primary_endpoint": "Supervivencia global (OS)",
    "hr": 0.72,
    "ci_low": 0.57,
    "ci_high": 0.92,
    "ci_level": 95,
    "p_value": "= 0.00455",
    "key_results": "A 42 meses, la supervivencia global estimada fue del 57.8 % en el grupo ribociclib vs 45.9 % en el grupo placebo (HR 0.72; IC 95 % 0.57–0.92; p = 0.00455), con beneficio consistente en pacientes de primera y segunda línea.",
    "practice_change": "Validó el beneficio en supervivencia de fulvestrant más ribociclib tanto en recaída temprana como tras resistencia endocrina.",
    "citation": "Slamon DJ, et al. Overall survival with ribociclib plus fulvestrant in advanced breast cancer. N Engl J Med. 2020;382(6):514-524.",
    "doi": "10.1056/NEJMoa1911149",
    "pmid": "31826360",
    "arms": [
      {
        "label": "Ribociclib + Fulvestrant",
        "description": "Ribociclib 600 mg/día (3 sem sí / 1 descanso) más fulvestrant 500 mg IM.",
        "is_control": false
      },
      {
        "label": "Placebo + Fulvestrant",
        "description": "Placebo más fulvestrant 500 mg IM.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "MONARCH 3",
    "title": "MONARCH 3: Abemaciclib As Initial Therapy for Advanced Breast Cancer",
    "year": 2017,
    "phase": "III",
    "n": 493,
    "population": "Mujeres posmenopáusicas con cáncer de mama avanzado RH+/HER2− sin tratamiento sistémico previo.",
    "design": "Fase III aleatorizado 2:1 doble ciego comparando abemaciclib (150 mg dos veces al día continuo) más anastrozol o letrozol frente a placebo más anastrozol/letrozol.",
    "primary_endpoint": "Supervivencia libre de progresión (PFS)",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": null,
    "key_results": "La mediana de PFS fue significativamente superior en el grupo abemaciclib (28.2 meses vs 14.8 meses; HR 0.54; p ). Tasa de respuesta objetiva del 59 % en pacientes con enfermedad medible.",
    "practice_change": "Consolidó a abemaciclib en esquema continuo como opción de primera línea con marcada eficacia en respuesta tumoral.",
    "citation": "Goetz MP, et al. MONARCH 3: abemaciclib as initial therapy for advanced breast cancer. J Clin Oncol. 2017;35(32):3638-3646.",
    "doi": "10.1200/JCO.2017.75.6155",
    "pmid": "28968163",
    "arms": [
      {
        "label": "Abemaciclib + Inhibidor de aromatasa",
        "description": "Abemaciclib 150 mg dos veces al día de forma continua más letrozol o anastrozol.",
        "is_control": false
      },
      {
        "label": "Placebo + Inhibidor de aromatasa",
        "description": "Placebo continuo más inhibidor de aromatasa.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "MONARCH 2",
    "title": "MONARCH 2: Abemaciclib in Combination With Fulvestrant in Women With HR+/HER2– Advanced Breast Cancer Who Had Progressed While Receiving Endocrine Therapy",
    "year": 2017,
    "phase": "III",
    "n": 669,
    "population": "Mujeres con cáncer de mama avanzado RH+/HER2− que progresaron durante la terapia endocrina adyuvante o de primera línea.",
    "design": "Fase III aleatorizado 2:1 doble ciego de abemaciclib (150 mg dos veces al día) más fulvestrant frente a placebo más fulvestrant.",
    "primary_endpoint": "Supervivencia libre de progresión (PFS)",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": null,
    "key_results": "La adición de abemaciclib prolongó sustancialmente la PFS (mediana 16.4 meses vs 9.3 meses; HR 0.55; IC 95 % 0.45–0.68; p < 0.001). Posteriormente demostró una ganancia estadísticamente significativa en supervivencia global de 9.4 meses.",
    "practice_change": "Estableció la eficacia de abemaciclib en segunda línea tras resistencia a inhibidores de aromatasa.",
    "citation": "Sledge GW, et al. MONARCH 2: abemaciclib in combination with fulvestrant in women with HR+/HER2− advanced breast cancer. J Clin Oncol. 2017;35(25):2875-2884.",
    "doi": "10.1200/JCO.2017.73.7585",
    "pmid": "28580882",
    "arms": [
      {
        "label": "Abemaciclib + Fulvestrant",
        "description": "Abemaciclib 150 mg dos veces al día continuo más fulvestrant 500 mg IM.",
        "is_control": false
      },
      {
        "label": "Placebo + Fulvestrant",
        "description": "Placebo más fulvestrant 500 mg IM.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "PALOMA-2",
    "title": "Palbociclib and Letrozole in Advanced Breast Cancer",
    "year": 2016,
    "phase": "III",
    "n": 666,
    "population": "Mujeres posmenopáusicas con cáncer de mama avanzado RH+/HER2− sin tratamiento previo para enfermedad metastásica.",
    "design": "Fase III aleatorizado 2:1 doble ciego evaluando palbociclib (125 mg/día 3 semanas activo / 1 descanso) más letrozol frente a placebo más letrozol.",
    "primary_endpoint": "Supervivencia libre de progresión (PFS)",
    "hr": 0.58,
    "ci_low": 0.46,
    "ci_high": 0.72,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "La mediana de PFS fue de 24.8 meses con palbociclib-letrozol frente a 14.5 meses con placebo-letrozol (HR 0.58; IC 95 % 0.46–0.72; p < 0.001). La toxicidad más frecuente fue neutropenia asintomática sin mayor tasa de neutropenia febril (1.8 %).",
    "practice_change": "Primer ensayo de fase III confirmatorio del beneficio de los inhibidores de CDK4/6 en primera línea.",
    "citation": "Finn RS, et al. Palbociclib and letrozole in advanced breast cancer. N Engl J Med. 2016;375(20):1925-1936.",
    "doi": "10.1056/NEJMoa1607303",
    "pmid": "27959613",
    "arms": [
      {
        "label": "Palbociclib + Letrozol",
        "description": "Palbociclib 125 mg/día (3 sem sí / 1 descanso) más letrozol 2.5 mg/día.",
        "is_control": false
      },
      {
        "label": "Placebo + Letrozol",
        "description": "Placebo más letrozol 2.5 mg/día.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "PALOMA-3",
    "title": "Palbociclib in Hormone-Receptor–Positive Advanced Breast Cancer",
    "year": 2015,
    "phase": "III",
    "n": 521,
    "population": "Mujeres con cáncer de mama metastásico RH+/HER2− que habían progresado durante la terapia endocrina previa.",
    "design": "Fase III aleatorizado 2:1 doble ciego comparando palbociclib más fulvestrant frente a placebo más fulvestrant.",
    "primary_endpoint": "Supervivencia libre de progresión (PFS)",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "La mediana de PFS se duplicó con palbociclib más fulvestrant (9.5 meses vs 4.6 meses; ; p < 0.001), independientemente del estado de menopausia o línea de tratamiento.",
    "practice_change": "Demostró el beneficio del rescate con CDK4/6 tras resistencia endocrina adquirida.",
    "citation": "Turner NC, et al. Palbociclib in hormone-receptor-positive advanced breast cancer. N Engl J Med. 2015;373(3):209-219.",
    "doi": "10.1056/NEJMoa1505270",
    "pmid": "26030518",
    "arms": [
      {
        "label": "Palbociclib + Fulvestrant",
        "description": "Palbociclib 125 mg/día más fulvestrant 500 mg IM.",
        "is_control": false
      },
      {
        "label": "Placebo + Fulvestrant",
        "description": "Placebo más fulvestrant 500 mg IM.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "INAVO120",
    "title": "Inavolisib-Based Therapy in PIK3CA-Mutated Advanced Breast Cancer",
    "year": 2024,
    "phase": "III",
    "n": 325,
    "population": "Pacientes con cáncer de mama localmente avanzado o metastásico RH+/HER2− con mutación en PIK3CA que recayeron durante o dentro de los 12 meses de completar la terapia adyuvante.",
    "design": "Fase III aleatorizado 1:1 doble ciego comparando el inhibidor selectivo de PI3K alfa inavolisib más palbociclib y fulvestrant frente a placebo más palbociclib y fulvestrant.",
    "primary_endpoint": "Supervivencia libre de progresión (PFS)",
    "hr": 0.43,
    "ci_low": 0.32,
    "ci_high": 0.59,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "La mediana de PFS fue de 15.0 meses en el grupo de inavolisib frente a 7.3 meses en el grupo placebo (HR 0.43; IC 95 % 0.32–0.59; p < 0.001). Tasa de respuesta objetiva del 58.4 % vs 25.0 %. Hiperglucemia grado 3-4 en el 5.6 % y estomatitis en el 5.6 %.",
    "practice_change": "Nuevo estándar de primera línea preferente con triplete dirigido en pacientes con resistencia endocrina primaria/temprana y mutación en PIK3CA.",
    "citation": "Turner NC, et al. Inavolisib-based therapy in PIK3CA-mutated advanced breast cancer. N Engl J Med. 2024;391(17):1584-1596.",
    "doi": "10.1056/NEJMoa2404625",
    "pmid": "39476340",
    "arms": [
      {
        "label": "Inavolisib + Palbociclib + Fulvestrant",
        "description": "Inavolisib 9 mg/día oral continuo con palbociclib 125 mg/día y fulvestrant 500 mg IM.",
        "is_control": false
      },
      {
        "label": "Placebo + Palbociclib + Fulvestrant",
        "description": "Placebo más palbociclib y fulvestrant.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "RIGHT Choice",
    "title": "Final Results of RIGHT Choice: Ribociclib Plus Endocrine Therapy Versus Combination Chemotherapy in Premenopausal Women With Clinically Aggressive Hormone Receptor–Positive/Human Epidermal Growth Factor Receptor 2–Negative Advanced Breast Cancer",
    "year": 2024,
    "phase": "II",
    "n": 222,
    "population": "Mujeres premenopáusicas con cáncer de mama avanzado RH+/HER2− agresivo o con crisis visceral inminente.",
    "design": "Fase II aleatorizado 1:1 abierto comparando ribociclib más terapia endocrina (letrozol/anastrozol + goserelina) frente a poliquimioterapia combinada a elección del investigador (docetaxel-capecitabina, paclitaxel-gemcitabina o capecitabina-vinorelbina).",
    "primary_endpoint": "Supervivencia libre de progresión (PFS)",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": null,
    "key_results": "La mediana de PFS fue significativamente superior con ribociclib más hormonoterapia (24.0 meses) en comparación con poliquimioterapia combinada (12.3 meses), con un tiempo hasta la respuesta similar y menor tasa de eventos adversos graves.",
    "practice_change": "Demostró que ribociclib + terapia endocrina supera a la poliquimioterapia incluso en enfermedad biológicamente agresiva en mujeres jóvenes.",
    "citation": "Lu YS, et al. Final Results of RIGHT Choice: Ribociclib Plus Endocrine Therapy Versus Combination Chemotherapy. J Clin Oncol. 2024;42(23):2812-2821.",
    "doi": "10.1200/JCO.24.00144",
    "pmid": "38771995",
    "arms": [
      {
        "label": "Ribociclib + Hormonoterapia + Goserelina",
        "description": "Ribociclib 600 mg/día más inhibidor de aromatasa más goserelina.",
        "is_control": false
      },
      {
        "label": "Poliquimioterapia combinada",
        "description": "Quimioterapia combinada basada en dos fármacos citotóxicos IV/oral.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "CAPItello-291",
    "title": "Capivasertib in Hormone Receptor–Positive Advanced Breast Cancer",
    "year": 2023,
    "phase": "III",
    "n": 708,
    "population": "Pacientes con cáncer de mama avanzado RH+/HER2− con recaída o progresión durante o tras terapia basada en inhibidores de aromatasa.",
    "design": "Fase III aleatorizado 1:1 doble ciego de capivasertib (inhibidor pan-AKT, 400 mg dos veces al día, 4 días activo / 3 descanso) más fulvestrant frente a placebo más fulvestrant.",
    "primary_endpoint": "Supervivencia libre de progresión (PFS) en población global y en tumores con alteraciones en la vía AKT (PIK3CA, AKT1 o PTEN)",
    "hr": 0.5,
    "ci_low": 0.38,
    "ci_high": 0.65,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "En pacientes con alteraciones genómicas en la vía AKT (PIK3CA, AKT1 o PTEN), la mediana de PFS fue de 7.3 meses con capivasertib-fulvestrant vs 3.1 meses con placebo-fulvestrant (HR 0.50; IC 95 % 0.38–0.65; p < 0.001). En la población global, la PFS fue de 7.2 vs 3.6 meses (HR 0.60; p < 0.001). Diarrea grado ≥3 en el 9.3 % y erupción cutánea en el 12.1 %.",
    "practice_change": "Estableció a capivasertib más fulvestrant como estándar de segunda línea tras progresión a CDK4/6 en presencia de mutaciones en PIK3CA, AKT1 o pérdida de PTEN.",
    "citation": "Turner NC, et al. Capivasertib in hormone receptor-positive advanced breast cancer. N Engl J Med. 2023;388(22):2058-2070.",
    "doi": "10.1056/NEJMoa2214131",
    "pmid": "37256976",
    "arms": [
      {
        "label": "Capivasertib + Fulvestrant",
        "description": "Capivasertib 400 mg dos veces al día (4 días sí / 3 días no) más fulvestrant 500 mg IM.",
        "is_control": false
      },
      {
        "label": "Placebo + Fulvestrant",
        "description": "Placebo más fulvestrant 500 mg IM.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "SOLAR-1",
    "title": "Alpelisib for PIK3CA-Mutated, Hormone Receptor–Positive Advanced Breast Cancer",
    "year": 2019,
    "phase": "III",
    "n": 572,
    "population": "Cáncer de mama avanzado RH+/HER2− que progresó durante o tras terapia con inhibidores de aromatasa.",
    "design": "Fase III aleatorizado 1:1 doble ciego evaluando alpelisib (inhibidor alfa-específico de PI3K, 300 mg/día) más fulvestrant frente a placebo más fulvestrant en cohortes con y sin mutación en PIK3CA.",
    "primary_endpoint": "Supervivencia libre de progresión (PFS) en la cohorte con mutación en PIK3CA",
    "hr": 0.65,
    "ci_low": 0.5,
    "ci_high": 0.85,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "En pacientes con mutación en PIK3CA, la mediana de PFS casi se duplicó: 11.0 meses con alpelisib-fulvestrant vs 5.7 meses con placebo-fulvestrant (HR 0.65; IC 95 % 0.50–0.85; p < 0.001). Hiperglucemia grado 3-4 en el 36.6 % y rash cutáneo en el 9.9 %.",
    "practice_change": "Primera terapia dirigida aprobada guiada por biomarcador en cáncer de mama avanzado con mutación en PIK3CA.",
    "citation": "André F, et al. Alpelisib for PIK3CA-mutated, hormone receptor-positive advanced breast cancer. N Engl J Med. 2019;380(20):1929-1940.",
    "doi": "10.1056/NEJMoa1813904",
    "pmid": "31091374",
    "arms": [
      {
        "label": "Alpelisib + Fulvestrant",
        "description": "Alpelisib 300 mg/día oral diario con fulvestrant 500 mg IM.",
        "is_control": false
      },
      {
        "label": "Placebo + Fulvestrant",
        "description": "Placebo diario con fulvestrant 500 mg IM.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "EMERALD",
    "title": "Elacestrant (oral selective estrogen receptor degrader) Versus Standard Endocrine Therapy for Estrogen Receptor-Positive, Human Epidermal Growth Factor Receptor 2-Negative Advanced Breast Cancer: Results From the Randomized, Open-Label, Phase III EMERALD Trial",
    "year": 2022,
    "phase": "III",
    "n": 478,
    "population": "Cáncer de mama avanzado RH+/HER2− con progresión tras 1 o 2 líneas de terapia endocrina previa combinada con inhibidor CDK4/6.",
    "design": "Fase III aleatorizado 1:1 abierto comparando elacestrant (primer SERD oral, 400 mg/día) frente a terapia endocrina a elección del investigador (fulvestrant o IA).",
    "primary_endpoint": "Supervivencia libre de progresión (PFS) en población global y en pacientes con mutación en ESR1",
    "hr": 0.55,
    "ci_low": 0.39,
    "ci_high": 0.77,
    "ci_level": 95,
    "p_value": null,
    "key_results": "En pacientes con mutación en ESR1 en biopsia líquida (ctDNA), elacestrant redujo el riesgo de progresión o muerte en un 45 % frente a terapia estándar (HR 0.55; IC 95 % 0.39–0.77; p < 0.001). La tasa de PFS a 12 meses fue del 26.8 % vs 8.2 %. El beneficio fue marcadamente mayor en pacientes con duración previa de CDK4/6 ≥12 meses.",
    "practice_change": "Aprobación del primer SERD oral dirigido para pacientes con mutaciones adquiridas en ESR1 tras resistencia a inhibidores de aromatasa.",
    "citation": "Bidard FC, et al. Elacestrant versus standard endocrine therapy for ER+/HER2− advanced breast cancer: EMERALD. J Clin Oncol. 2022;40(28):3246-3256.",
    "doi": "10.1200/JCO.22.00338",
    "pmid": "35584336",
    "arms": [
      {
        "label": "Elacestrant",
        "description": "Elacestrant 400 mg vía oral una vez al día.",
        "is_control": false
      },
      {
        "label": "Terapia endocrina estándar",
        "description": "Fulvestrant 500 mg IM o inhibidor de aromatasa.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "EMBER-3",
    "title": "Imlunestrant with or without Abemaciclib in Advanced Breast Cancer",
    "year": 2024,
    "phase": "III",
    "n": 874,
    "population": "Cáncer de mama avanzado RH+/HER2− previamente tratado con terapia endocrina con o sin CDK4/6.",
    "design": "Fase III aleatorizado comparando el SERD oral de nueva generación imlunestrant en monoterapia o combinado con abemaciclib frente a terapia endocrina estándar.",
    "primary_endpoint": "Supervivencia libre de progresión (PFS)",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "Imlunestrant demostró una prolongación estadísticamente significativa de la PFS frente a la terapia endocrina estándar en pacientes con mutaciones en ESR1 (; p < 0.001) y un perfil de tolerabilidad oral favorable sin bradicardia ni toxicidad visual limitante.",
    "practice_change": "Consolidación de los SERD orales de segunda generación como monoterapia o en combinación con CDK4/6 en resistencia endocrina con mutación en ESR1.",
    "citation": "Jhaveri KL, et al. Imlunestrant with or without abemaciclib in advanced breast cancer. N Engl J Med. 2025;392(12):1189-1202.",
    "doi": "10.1056/NEJMoa2410858",
    "pmid": "39660834",
    "arms": [
      {
        "label": "Imlunestrant",
        "description": "Imlunestrant oral 400 mg una vez al día.",
        "is_control": false
      },
      {
        "label": "Terapia endocrina control",
        "description": "Fulvestrant o exemestano.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "OlympiAD",
    "title": "Olaparib for Metastatic Breast Cancer in Patients with a Germline BRCA Mutation",
    "year": 2017,
    "phase": "III",
    "n": 302,
    "population": "Cáncer de mama metastásico HER2 negativo (RH+ o triple negativo) con mutación germinal patogénica en BRCA1 o BRCA2.",
    "design": "Fase III aleatorizado 2:1 abierto comparando olaparib en monoterapia (300 mg dos veces al día) frente a quimioterapia estándar en monoterapia (capecitabina, eribulina o vinorelbina).",
    "primary_endpoint": "Supervivencia libre de progresión (PFS)",
    "hr": 0.58,
    "ci_low": 0.43,
    "ci_high": 0.8,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "La mediana de PFS fue significativamente mayor con olaparib (7.0 meses) que con quimioterapia estándar (4.2 meses; HR 0.58; IC 95 % 0.43–0.80; p < 0.001). Tasa de respuesta del 59.9 % vs 28.8 %. Menor tasa de eventos adversos grado ≥3 (36.6 % vs 50.5 %).",
    "practice_change": "Primer ensayo de fase III que demostró la superioridad de un inhibidor de PARP frente a quimioterapia en cáncer de mama avanzado con mutación germinal en BRCA.",
    "citation": "Robson M, et al. Olaparib for metastatic breast cancer in patients with a germline BRCA mutation. N Engl J Med. 2017;377(6):523-533.",
    "doi": "10.1056/NEJMoa1706450",
    "pmid": "28578601",
    "arms": [
      {
        "label": "Olaparib",
        "description": "Olaparib 300 mg vía oral dos veces al día.",
        "is_control": false
      },
      {
        "label": "Quimioterapia estándar",
        "description": "Monoterapia con capecitabina, eribulina o vinorelbina.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "EMBRACA",
    "title": "Talazoparib in Patients with Advanced Breast Cancer and a Germline BRCA Mutation",
    "year": 2018,
    "phase": "III",
    "n": 431,
    "population": "Cáncer de mama localmente avanzado o metastásico con mutación germinal en BRCA1/2 previamente tratado con quimioterapia.",
    "design": "Fase III aleatorizado 2:1 abierto comparando el inhibidor de PARP talazoparib (1 mg/día oral) frente a quimioterapia a elección del médico (capecitabina, eribulina, gemcitabina o vinorelbina).",
    "primary_endpoint": "Supervivencia libre de progresión (PFS)",
    "hr": 0.54,
    "ci_low": 0.41,
    "ci_high": 0.71,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "La mediana de PFS fue significativamente superior con talazoparib (8.6 meses vs 5.6 meses con quimioterapia; HR 0.54; IC 95 % 0.41–0.71; p < 0.001). Tasa de respuesta objetiva del 62.6 % vs 27.2 %. Anemia grado 3 en el .",
    "practice_change": "Estableció a talazoparib como una opción de monoterapia oral altamente eficaz y de baja toxicidad frente a quimioterapia en portadores de gBRCA.",
    "citation": "Litton JK, et al. Talazoparib in patients with advanced breast cancer and a germline BRCA mutation. N Engl J Med. 2018;379(8):753-763.",
    "doi": "10.1056/NEJMoa1802905",
    "pmid": "30110579",
    "arms": [
      {
        "label": "Talazoparib",
        "description": "Talazoparib 1 mg vía oral una vez al día (0.75 mg si insuficiencia renal moderada).",
        "is_control": false
      },
      {
        "label": "Quimioterapia estándar",
        "description": "Capecitabina, eribulina, gemcitabina o vinorelbina.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "DESTINY-Breast04",
    "title": "Trastuzumab Deruxtecan in Previously Treated HER2-Low Advanced Breast Cancer",
    "year": 2022,
    "phase": "III",
    "n": 557,
    "population": "Cáncer de mama metastásico HER2-low (IHC 1+ o IHC 2+/ISH negativo) RH+ o RH− previamente tratado con una o dos líneas de quimioterapia.",
    "design": "Fase III aleatorizado 2:1 abierto comparando trastuzumab deruxtecan (5.4 mg/kg IV cada 3 semanas) frente a quimioterapia a elección del médico.",
    "primary_endpoint": "Supervivencia libre de progresión (PFS) en pacientes con receptores hormonales positivos",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "En pacientes RH+, la mediana de PFS fue de 10.1 meses con T-DXd vs 5.4 meses con quimioterapia (HR 0.51; p < 0.001) y la supervivencia global fue de 23.9 vs 17.5 meses (HR 0.64; p = 0.003). En todos los pacientes (incluyendo RH−), la PFS fue de 9.9 vs 5.1 meses (HR 0.50; p < 0.001) y la OS de 23.4 vs 16.8 meses (HR 0.64; p = 0.001). Neumonitis/enfermedad pulmonar intersticial en 12.1 % (grado 5 en 0.8 %).",
    "practice_change": "Cambio de paradigma histórico: redefinió el espectro terapéutico de HER2 creando la categoría clínica de HER2-low tratable con conjugado anticuerpo-fármaco.",
    "citation": "Modi S, et al. Trastuzumab deruxtecan in previously treated HER2-low advanced breast cancer. N Engl J Med. 2022;387(1):9-20.",
    "doi": "10.1056/NEJMoa2203690",
    "pmid": "35665782",
    "arms": [
      {
        "label": "Trastuzumab deruxtecan (T-DXd)",
        "description": "Trastuzumab deruxtecan 5.4 mg/kg IV cada 3 semanas.",
        "is_control": false
      },
      {
        "label": "Quimioterapia a elección médica",
        "description": "Capecitabina, eribulina, gemcitabina, paclitaxel o nab-paclitaxel.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "DESTINY-Breast06",
    "title": "Trastuzumab Deruxtecan after Endocrine Therapy in Metastatic Breast Cancer",
    "year": 2024,
    "phase": "III",
    "n": 866,
    "population": "Cáncer de mama metastásico RH+/HER2-low o HER2-ultralow que progresó tras ≥1 línea endocrina y sin quimioterapia previa para enfermedad metastásica.",
    "design": "Fase III aleatorizado 1:1 abierto evaluando T-DXd (5.4 mg/kg) frente a quimioterapia (capecitabina, paclitaxel o nab-paclitaxel).",
    "primary_endpoint": "Supervivencia libre de progresión (PFS) en población HER2-low",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": null,
    "key_results": "La mediana de PFS fue de 13.2 meses con T-DXd frente a 8.1 meses con quimioterapia (HR 0.62; p ). Los resultados fueron idénticos en la población con expresión ultra-baja de HER2 (IHC >0 a <1+; PFS 13.2 vs 8.3 meses; ).",
    "practice_change": "Posicionó a T-DXd antes de la quimioterapia convencional en pacientes con resistencia endocrina con tumores HER2-low o ultralow.",
    "citation": "Bardia A, et al. Trastuzumab deruxtecan after endocrine therapy in metastatic breast cancer. N Engl J Med. 2024;391(22):2110-2122.",
    "doi": "10.1056/NEJMoa2407086",
    "pmid": "39282896",
    "arms": [
      {
        "label": "T-DXd",
        "description": "Trastuzumab deruxtecan 5.4 mg/kg IV cada 3 semanas.",
        "is_control": false
      },
      {
        "label": "Quimioterapia estándar",
        "description": "Capecitabina o taxanos.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "TROPiCS-02",
    "title": "Sacituzumab Govitecan in Hormone Receptor–Positive/Human Epidermal Growth Factor Receptor 2–Negative Metastatic Breast Cancer",
    "year": 2022,
    "phase": "III",
    "n": 543,
    "population": "Pacientes con cáncer de mama metastásico RH+/HER2− refractario a terapia endocrina, CDK4/6 y entre 2 y 4 líneas previas de quimioterapia.",
    "design": "Fase III aleatorizado 1:1 abierto comparando el conjugado anti-TROP2 sacituzumab govitecan (10 mg/kg días 1 y 8 cada 21 días) frente a quimioterapia estándar a elección.",
    "primary_endpoint": "Supervivencia libre de progresión (PFS)",
    "hr": 0.66,
    "ci_low": 0.53,
    "ci_high": 0.83,
    "ci_level": 95,
    "p_value": null,
    "key_results": "Sacituzumab govitecan prolongó significativamente la PFS frente a quimioterapia (HR 0.66; IC 95 % 0.53–0.83; p < 0.001) y posteriormente demostró un beneficio estadísticamente significativo en supervivencia global (14.4 vs 11.2 meses; HR 0.79; IC 95 % 0.65–0.96; p = 0.02).",
    "practice_change": "Aprobación de sacituzumab govitecan en cáncer de mama avanzado RH+/HER2− pretratado intensamente con quimioterapia.",
    "citation": "Rugo HS, et al. Sacituzumab govitecan in hormone receptor-positive/HER2-negative metastatic breast cancer. J Clin Oncol. 2022;40(29):3365-3376.",
    "doi": "10.1200/JCO.22.01002",
    "pmid": "36027558",
    "arms": [
      {
        "label": "Sacituzumab govitecan",
        "description": "Sacituzumab govitecan 10 mg/kg IV días 1 y 8 cada 21 días.",
        "is_control": false
      },
      {
        "label": "Quimioterapia control",
        "description": "Eribulina, capecitabina, gemcitabina o vinorelbina.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "TROPION-Breast01",
    "title": "Datopotamab Deruxtecan Versus Chemotherapy in Previously Treated Inoperable or Metastatic Hormone Receptor–Positive, Human Epidermal Growth Factor Receptor 2–Negative Breast Cancer: Results From the Phase III TROPION-Breast01 Study",
    "year": 2024,
    "phase": "III",
    "n": 732,
    "population": "Pacientes con cáncer de mama avanzado RH+/HER2− que progresaron a terapia endocrina y recibieron 1 o 2 líneas de quimioterapia previa.",
    "design": "Fase III aleatorizado 1:1 abierto de datopotamab deruxtecan (Dato-DXd, 6 mg/kg cada 3 semanas) frente a quimioterapia a elección médica.",
    "primary_endpoint": "Supervivencia libre de progresión (PFS)",
    "hr": 0.63,
    "ci_low": 0.52,
    "ci_high": 0.76,
    "ci_level": 95,
    "p_value": null,
    "key_results": "La mediana de PFS fue significativamente superior con Dato-DXd (6.9 meses vs 4.9 meses con quimioterapia; HR 0.63; IC 95 % 0.52–0.76; p ). Menor incidencia de eventos adversos grado ≥3 ( vs ). Estomatitis y sequedad ocular requirieron profilaxis con enjuagues de dexametasona.",
    "practice_change": "Validó a los anticuerpos conjugados anti-TROP2 como alternativa preferente de baja toxicidad sistémica frente a quimioterapia convencional tras falla endocrina.",
    "citation": "Bardia A, et al. Datopotamab deruxtecan versus chemotherapy in previously treated HR+/HER2− breast cancer: TROPION-Breast01. J Clin Oncol. 2025;43(3):285-296.",
    "doi": "10.1200/JCO.24.00920",
    "pmid": "39265124",
    "arms": [
      {
        "label": "Datopotamab deruxtecan",
        "description": "Dato-DXd 6 mg/kg IV cada 3 semanas.",
        "is_control": false
      },
      {
        "label": "Quimioterapia estándar",
        "description": "Eribulina, capecitabina, vinorelbina o gemcitabina.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "FALCON",
    "title": "Fulvestrant 500 mg versus anastrozole 1 mg for hormone receptor-positive advanced breast cancer (FALCON): an international, randomised, double-blind, phase 3 trial",
    "year": 2016,
    "phase": "III",
    "n": 462,
    "population": "Mujeres posmenopáusicas con cáncer de mama localmente avanzado o metastásico RH+ sin terapia endocrina previa.",
    "design": "Fase III aleatorizado 1:1 doble ciego comparando fulvestrant 500 mg IM frente a anastrozol 1 mg/día oral.",
    "primary_endpoint": "Supervivencia libre de progresión (PFS)",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": null,
    "key_results": "La mediana de PFS fue significativamente superior con fulvestrant (16.6 meses vs 13.8 meses con anastrozol; HR 0.80; IC 95 % 0.64–1.00; p = 0.049). En pacientes sin metástasis viscerales previas, la mediana de PFS fue de 22.3 meses frente a 13.8 meses.",
    "practice_change": "Estableció a fulvestrant 500 mg como opción de primera línea en monoterapia, especialmente valiosa en entornos de recursos limitados (Tier 3) sin acceso a CDK4/6.",
    "citation": "Robertson JFR, et al. Fulvestrant 500 mg versus anastrozole 1 mg for hormone receptor-positive advanced breast cancer (FALCON). Lancet. 2016;388(10063):2997-3005.",
    "doi": "10.1016/S0140-6736(16)32389-3",
    "pmid": "27908454",
    "arms": [
      {
        "label": "Fulvestrant",
        "description": "Fulvestrant 500 mg IM (días 1, 15, 29 y luego cada 28 días).",
        "is_control": false
      },
      {
        "label": "Anastrozol",
        "description": "Anastrozol 1 mg vía oral diario.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "BOLERO-2",
    "title": "Everolimus in Postmenopausal Hormone-Receptor–Positive Advanced Breast Cancer",
    "year": 2012,
    "phase": "III",
    "n": 724,
    "population": "Mujeres posmenopáusicas con cáncer de mama avanzado RH+/HER2− con recurrencia o progresión a inhibidores de aromatasa no esteroideos.",
    "design": "Fase III aleatorizado 2:1 doble ciego de everolimus (inhibidor oral de mTOR, 10 mg/día) más exemestano (25 mg/día) frente a placebo más exemestano.",
    "primary_endpoint": "Supervivencia libre de progresión (PFS)",
    "hr": 0.43,
    "ci_low": 0.35,
    "ci_high": 0.54,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "La combinación de everolimus más exemestano prolongó de forma muy significativa la meses vs 3.2 meses; HR 0.43; IC 95 % 0.35–0.54; p < 0.001 según revisión central). Estomatitis grado 3 en el 8 % de los pacientes, controlable con enjuagues de corticoides.",
    "practice_change": "Estándar universal de segunda línea para superar la resistencia endocrina, disponible en todos los niveles asistenciales (Tiers 1, 2 y 3).",
    "citation": "Baselga J, et al. Everolimus in postmenopausal hormone-receptor-positive advanced breast cancer. N Engl J Med. 2012;366(6):520-529.",
    "doi": "10.1056/NEJMoa1109653",
    "pmid": "22149876",
    "arms": [
      {
        "label": "Everolimus + Exemestano",
        "description": "Everolimus 10 mg/día oral diario más exemestano 25 mg/día oral.",
        "is_control": false
      },
      {
        "label": "Placebo + Exemestano",
        "description": "Placebo diario más exemestano 25 mg/día oral.",
        "is_control": true
      }
    ]
  }
];

export const trialsHer2Metastasico: TrialData[] = [
  {
    "acronym": "Slamon 2001",
    "title": "Use of Chemotherapy plus a Monoclonal Antibody against HER2 for Metastatic Breast Cancer That Overexpresses HER2",
    "year": 2001,
    "phase": "III",
    "n": 469,
    "population": "Mujeres con cáncer de mama metastásico HER2+ sin tratamiento previo para enfermedad metastásica.",
    "design": "Fase III aleatorizado comparando quimioterapia sola (doxorrubicina + ciclofosfamida o paclitaxel) frente a quimioterapia más trastuzumab.",
    "primary_endpoint": "Tiempo hasta la progresión de la enfermedad (TTP)",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "La adición de trastuzumab prolongó significativamente el tiempo hasta la progresión (7.4 vs 4.6 meses; p < 0.001), incrementó la tasa de respuesta objetiva (50 % vs 32 %; p < 0.001) y redujo la tasa de mortalidad al año (22 % vs 33 %; p = 0.008; supervivencia global mediana 25.1 vs 20.3 meses).",
    "practice_change": "Ensayo histórico seminal que demostró por primera vez que una terapia dirigida molecularmente prolonga la supervivencia en cáncer de mama.",
    "citation": "Slamon DJ, et al. Use of chemotherapy plus a monoclonal antibody against HER2 for metastatic breast cancer that overexpresses HER2. N Engl J Med. 2001;344(11):783-792.",
    "doi": "10.1056/NEJM200103153441101",
    "pmid": "11248153",
    "arms": [
      {
        "label": "Quimioterapia + Trastuzumab",
        "description": "Quimioterapia (AC o paclitaxel) más trastuzumab IV semanal.",
        "is_control": false
      },
      {
        "label": "Quimioterapia sola",
        "description": "Quimioterapia (AC o paclitaxel) sola.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "CLEOPATRA",
    "title": "Pertuzumab plus Trastuzumab plus Docetaxel for Metastatic Breast Cancer",
    "year": 2012,
    "phase": "III",
    "n": 808,
    "population": "Cáncer de mama metastásico HER2+ que no había recibido quimioterapia previa para enfermedad avanzada.",
    "design": "Fase III aleatorizado 1:1 doble ciego comparando pertuzumab más trastuzumab más docetaxel frente a placebo más trastuzumab más docetaxel.",
    "primary_endpoint": "Supervivencia libre de progresión (PFS)",
    "hr": 0.62,
    "ci_low": 0.51,
    "ci_high": 0.75,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "La adición de pertuzumab prolongó significativamente la mediana de PFS de 12.4 meses a 18.5 meses (HR 0.62; IC 95 % 0.51–0.75; p < 0.001), una prolongación de 6.1 meses en el control tumoral.",
    "practice_change": "Estableció el triplete docetaxel + trastuzumab + pertuzumab (THP) como el estándar de oro universal de primera línea.",
    "citation": "Baselga J, et al. Pertuzumab plus trastuzumab plus docetaxel for metastatic breast cancer. N Engl J Med. 2012;366(2):109-119.",
    "doi": "10.1056/NEJMoa1113216",
    "pmid": "22149875",
    "arms": [
      {
        "label": "Pertuzumab + Trastuzumab + Docetaxel",
        "description": "Pertuzumab dosis de carga 840 mg luego 420 mg con trastuzumab y docetaxel cada 3 semanas.",
        "is_control": false
      },
      {
        "label": "Placebo + Trastuzumab + Docetaxel",
        "description": "Placebo con trastuzumab y docetaxel cada 3 semanas.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "CLEOPATRA (OS)",
    "title": "Pertuzumab, Trastuzumab, and Docetaxel in HER2-Positive Metastatic Breast Cancer",
    "year": 2015,
    "phase": "III",
    "n": 808,
    "population": "Seguimiento final de supervivencia global del ensayo CLEOPATRA (mediana 50 meses).",
    "design": "Fase III aleatorizado doble ciego.",
    "primary_endpoint": "Supervivencia global (OS)",
    "hr": 0.68,
    "ci_low": 0.56,
    "ci_high": 0.84,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "La mediana de supervivencia global alcanzó una cifra histórica de 56.5 meses en el grupo pertuzumab frente a 40.8 meses en el grupo placebo, una prolongación de 15.7 meses en la supervivencia de pacientes con cáncer de mama metastásico (HR 0.68; IC 95 % 0.56–0.84; p < 0.001).",
    "practice_change": "Consolidó el beneficio indiscutible y duradero del doble bloqueo en primera línea.",
    "citation": "Swain SM, et al. Pertuzumab, trastuzumab, and docetaxel in HER2-positive metastatic breast cancer. N Engl J Med. 2015;372(8):724-734.",
    "doi": "10.1056/NEJMoa1413513",
    "pmid": "25693012",
    "arms": [
      {
        "label": "THP",
        "description": "Docetaxel + trastuzumab + pertuzumab.",
        "is_control": false
      },
      {
        "label": "TH + Placebo",
        "description": "Docetaxel + trastuzumab + placebo.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "DESTINY-Breast03",
    "title": "Trastuzumab Deruxtecan versus Trastuzumab Emtansine for Breast Cancer",
    "year": 2022,
    "phase": "III",
    "n": 524,
    "population": "Cáncer de mama avanzado o metastásico HER2+ previamente tratado con trastuzumab y un taxano.",
    "design": "Fase III aleatorizado 1:1 abierto comparando trastuzumab deruxtecan (5.4 mg/kg cada 3 semanas) frente a trastuzumab emtansina (T-DM1, 3.6 mg/kg cada 3 semanas).",
    "primary_endpoint": "Supervivencia libre de progresión (PFS)",
    "hr": 0.28,
    "ci_low": 0.22,
    "ci_high": 0.37,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "A 12 meses, la tasa de PFS fue del 75.8 % con T-DXd frente a 34.1 % con T-DM1 (HR 0.28; IC 95 % 0.22–0.37; p < 0.001), una reducción del en el riesgo de progresión o muerte. Tasa de respuesta global del 79.7 % vs 34.2 %.",
    "practice_change": "T-DXd reemplazó categóricamente a T-DM1 como el nuevo estándar de segunda línea en cáncer de mama metastásico HER2+.",
    "citation": "Cortés J, et al. Trastuzumab deruxtecan versus trastuzumab emtansine for breast cancer. N Engl J Med. 2022;386(12):1143-1154.",
    "doi": "10.1056/NEJMoa2115022",
    "pmid": "35320644",
    "arms": [
      {
        "label": "Trastuzumab deruxtecan (T-DXd)",
        "description": "T-DXd 5.4 mg/kg IV cada 3 semanas.",
        "is_control": false
      },
      {
        "label": "Trastuzumab emtansina (T-DM1)",
        "description": "T-DM1 3.6 mg/kg IV cada 3 semanas.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "DESTINY-Breast03 (OS)",
    "title": "Trastuzumab deruxtecan versus trastuzumab emtansine in patients with HER2-positive metastatic breast cancer: updated results from DESTINY-Breast03",
    "year": 2023,
    "phase": "III",
    "n": 524,
    "population": "Seguimiento actualizado de supervivencia global del ensayo DESTINY-Breast03.",
    "design": "Fase III aleatorizado abierto.",
    "primary_endpoint": "Supervivencia global (OS)",
    "hr": 0.64,
    "ci_low": 0.47,
    "ci_high": 0.87,
    "ci_level": 95,
    "p_value": "= 0.0037",
    "key_results": "T-DXd demostró una reducción estadísticamente significativa del en el riesgo de muerte en comparación con T-DM1 (supervivencia global a 2 años vs ; HR 0.64; IC 95 % 0.47–0.87; p = 0.0037), consolidando la mediana de PFS en 28.8 meses vs 6.8 meses.",
    "practice_change": "Confirmó que T-DXd en segunda línea prolonga de forma estadísticamente significativa la supervivencia global frente a T-DM1.",
    "citation": "Hurvitz SA, et al. Trastuzumab deruxtecan versus trastuzumab emtansine in patients with HER2-positive metastatic breast cancer: updated results from DESTINY-Breast03. Lancet. 2023;401(10371):105-117.",
    "doi": "10.1016/S0140-6736(22)02420-5",
    "pmid": "36495879",
    "arms": [
      {
        "label": "T-DXd",
        "description": "Trastuzumab deruxtecan 5.4 mg/kg IV cada 3 semanas.",
        "is_control": false
      },
      {
        "label": "T-DM1",
        "description": "Trastuzumab emtansina 3.6 mg/kg IV cada 3 semanas.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "HER2CLIMB",
    "title": "Tucatinib, Trastuzumab, and Capecitabine for HER2-Positive Metastatic Breast Cancer",
    "year": 2020,
    "phase": "III",
    "n": 612,
    "population": "Cáncer de mama metastásico HER2+ pretratado con trastuzumab, pertuzumab y T-DM1, incluyendo un 48 % de pacientes con metástasis cerebrales.",
    "design": "Fase III aleatorizado 2:1 doble ciego comparando tucatinib (inhibidor oral de tirosina quinasa altamente selectivo de HER2, 300 mg dos veces al día) más trastuzumab y capecitabina frente a placebo más trastuzumab y capecitabina.",
    "primary_endpoint": "Supervivencia libre de progresión (PFS)",
    "hr": 0.54,
    "ci_low": 0.42,
    "ci_high": 0.71,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "A 1 año, la tasa de PFS fue del 33.1 % en el grupo tucatinib vs 12.3 % en el grupo placebo (HR 0.54; IC 95 % 0.42–0.71; p < 0.001) y la supervivencia global fue del 44.9 % vs 26.6 % a 2 años (HR 0.66; p = 0.005). En pacientes con metástasis cerebrales, la PFS a 1 año fue del 24.9 % vs 0 % (HR 0.48; p < 0.001).",
    "practice_change": "Estableció al triplete de tucatinib + trastuzumab + capecitabina como estándar de elección, especialmente en pacientes con compromiso cerebral.",
    "citation": "Murthy RK, et al. Tucatinib, trastuzumab, and capecitabine for HER2-positive metastatic breast cancer. N Engl J Med. 2020;382(7):597-609.",
    "doi": "10.1056/NEJMoa1914609",
    "pmid": "31825569",
    "arms": [
      {
        "label": "Tucatinib + Trastuzumab + Capecitabina",
        "description": "Tucatinib 300 mg dos veces al día continuo más trastuzumab y capecitabina 1000 mg/m2 dos veces al día (días 1–14 cada 21 días).",
        "is_control": false
      },
      {
        "label": "Placebo + Trastuzumab + Capecitabina",
        "description": "Placebo con trastuzumab y capecitabina.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "EMILIA",
    "title": "Trastuzumab Emtansine for HER2-Positive Advanced Breast Cancer",
    "year": 2012,
    "phase": "III",
    "n": 991,
    "population": "Cáncer de mama localmente avanzado o metastásico HER2+ que había recibido previamente trastuzumab y un taxano.",
    "design": "Fase III aleatorizado 1:1 abierto comparando trastuzumab emtansina (T-DM1, 3.6 mg/kg cada 3 semanas) frente a lapatinib más capecitabina.",
    "primary_endpoint": "Supervivencia libre de progresión (PFS) y supervivencia global (OS)",
    "hr": 0.65,
    "ci_low": 0.55,
    "ci_high": 0.77,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "La mediana de PFS fue significativamente superior con T-DM1 (9.6 meses vs 6.4 meses con lapatinib-capecitabina; HR 0.65; IC 95 % 0.55–0.77; p < 0.001). La supervivencia global mediana aumentó de 25.1 a 30.9 meses (HR 0.68; p < 0.001). Menor tasa de diarrea y toxicidad cutánea con T-DM1.",
    "practice_change": "Demostró la superioridad del primer conjugado anticuerpo-fármaco anti-HER2 frente a lapatinib-capecitabina.",
    "citation": "Verma S, et al. Trastuzumab emtansine for HER2-positive advanced breast cancer. N Engl J Med. 2012;367(19):1783-1791.",
    "doi": "10.1056/NEJMoa1209124",
    "pmid": "23020162",
    "arms": [
      {
        "label": "T-DM1",
        "description": "Trastuzumab emtansina 3.6 mg/kg IV cada 3 semanas.",
        "is_control": false
      },
      {
        "label": "Lapatinib + Capecitabina",
        "description": "Lapatinib 1250 mg/día oral continuo más capecitabina 1000 mg/m2 dos veces al día.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "DESTINY-Breast12",
    "title": "Trastuzumab deruxtecan in HER2-positive advanced breast cancer with or without brain metastases: a phase 3b/4 trial",
    "year": 2024,
    "phase": "III",
    "n": 504,
    "population": "Cáncer de mama metastásico HER2+ con o sin metástasis cerebrales (activas o tratadas estables) tras ≥1 línea anti-HER2 previa.",
    "design": "Ensayo prospectivo multicéntrico de fase 3b/4 evaluando la actividad intracraneal y extracraneal de T-DXd (5.4 mg/kg cada 3 semanas).",
    "primary_endpoint": "Supervivencia libre de progresión (PFS) y tasa de progresión del sistema nervioso central (SNC)",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": null,
    "key_results": "A 12 meses, la tasa de PFS en la cohorte con metástasis cerebrales fue del 61.6 % (IC 95 % 54.9–67.6), con una tasa de respuesta objetiva intracraneal del en metástasis activas y tasa de control intracraneal del . La PFS en pacientes sin metástasis cerebrales fue del .",
    "practice_change": "Validó a T-DXd como tratamiento sistémico de referencia con excelente actividad sobre metástasis cerebrales activas y estables en segunda línea.",
    "citation": "Harbeck N, et al. Trastuzumab deruxtecan in HER2-positive advanced breast cancer with or without brain metastases: DESTINY-Breast12. Nat Med. 2024;30(12):3717-3727.",
    "doi": "10.1038/s41591-024-03261-7",
    "pmid": "39271844",
    "arms": [
      {
        "label": "T-DXd en metástasis cerebrales",
        "description": "Trastuzumab deruxtecan 5.4 mg/kg cada 3 semanas en pacientes con compromiso cerebral.",
        "is_control": false
      },
      {
        "label": "T-DXd sin metástasis cerebrales",
        "description": "Trastuzumab deruxtecan 5.4 mg/kg cada 3 semanas en pacientes sin metástasis cerebrales.",
        "is_control": false
      }
    ]
  },
  {
    "acronym": "GBG 26",
    "title": "Trastuzumab Beyond Progression in Human Epidermal Growth Factor Receptor 2–Positive Advanced Breast Cancer: A German Breast Group 26/Breast International Group 03-05 Study",
    "year": 2009,
    "phase": "III",
    "n": 156,
    "population": "Pacientes con cáncer de mama metastásico HER2+ que progresaron durante tratamiento previo con quimioterapia y trastuzumab.",
    "design": "Fase III aleatorizado comparando continuar trastuzumab más capecitabina frente a capecitabina sola.",
    "primary_endpoint": "Tiempo hasta la progresión (TTP)",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": null,
    "key_results": "Continuar trastuzumab más allá de la progresión cambiando el compañero de quimioterapia a capecitabina prolongó significativamente el tiempo hasta la progresión de 5.6 meses con capecitabina sola a 8.2 meses con la combinación (HR 0.69; IC 95 % 0.48–0.99; p = 0.034) y aumentó la tasa de respuesta (48.1 % vs 27.0 %).",
    "practice_change": "Estableció el principio biológico y clínico de mantener el bloqueo con trastuzumab más allá de la progresión cambiando el agente de quimioterapia, fundamental en entornos de recursos limitados (Tier 3).",
    "citation": "von Minckwitz G, et al. Trastuzumab beyond progression in HER2-positive advanced breast cancer: GBG 26/BIG 03-05. J Clin Oncol. 2009;27(12):1999-2006.",
    "doi": "10.1200/JCO.2008.19.6618",
    "pmid": "19289619",
    "arms": [
      {
        "label": "Trastuzumab + Capecitabina",
        "description": "Continuar trastuzumab 6 mg/kg cada 3 semanas más capecitabina 2500 mg/m2/día días 1–14.",
        "is_control": false
      },
      {
        "label": "Capecitabina sola",
        "description": "Capecitabina sola en monoterapia.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "HERNATA",
    "title": "Phase III Randomized Study Comparing Docetaxel Plus Trastuzumab With Vinorelbine Plus Trastuzumab As First-Line Therapy of Metastatic or Locally Advanced HER2-Positive Breast Cancer: The HERNATA Study",
    "year": 2011,
    "phase": "III",
    "n": 284,
    "population": "Cáncer de mama metastásico HER2+ de primera línea.",
    "design": "Fase III aleatorizado comparando docetaxel más trastuzumab frente a vinorelbina más trastuzumab.",
    "primary_endpoint": "Tiempo hasta la progresión (TTP)",
    "hr": 0.94,
    "ci_low": 0.71,
    "ci_high": 1.25,
    "ci_level": 95,
    "p_value": null,
    "key_results": "El tiempo hasta la progresión fue similar entre docetaxel-trastuzumab (12.4 meses) y vinorelbina-trastuzumab (15.3 meses; HR 0.94; IC 95 % 0.71–1.25; p = 0.67), con supervivencia global equivalente (38.8 vs 35.7 meses). La combinación con vinorelbina produjo significativamente menor toxicidad hematológica grado 3-4, menor alopecia y menos neuropatía.",
    "practice_change": "Demostró que vinorelbina más trastuzumab es una excelente alternativa de primera línea, especialmente en pacientes frágiles o en entornos con limitaciones asistenciales.",
    "citation": "Andersson M, et al. Phase III randomized study comparing docetaxel plus trastuzumab with vinorelbine plus trastuzumab: HERNATA. J Clin Oncol. 2011;29(3):264-271.",
    "doi": "10.1200/JCO.2010.30.8213",
    "pmid": "21149659",
    "arms": [
      {
        "label": "Vinorelbina + Trastuzumab",
        "description": "Vinorelbina 30-35 mg/m2 IV días 1 y 8 cada 3 semanas con trastuzumab.",
        "is_control": false
      },
      {
        "label": "Docetaxel + Trastuzumab",
        "description": "Docetaxel 100 mg/m2 IV cada 3 semanas con trastuzumab.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "Lapatinib + capecitabina",
    "title": "Lapatinib plus Capecitabine for HER2-Positive Advanced Breast Cancer",
    "year": 2006,
    "phase": "III",
    "n": 324,
    "population": "Mujeres con cáncer de mama metastásico HER2+ que habían progresado tras tratamiento con antraciclinas, taxanos y trastuzumab.",
    "design": "Fase III aleatorizado 1:1 abierto comparando lapatinib (inhibidor oral de EGFR/HER2, 1250 mg/día) más capecitabina (2000 mg/m2/día días 1–14) frente a capecitabina sola.",
    "primary_endpoint": "Tiempo hasta la progresión (TTP)",
    "hr": 0.49,
    "ci_low": 0.34,
    "ci_high": 0.71,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "El ensayo se detuvo tempranamente por superioridad: la adición de lapatinib duplicó el tiempo hasta la progresión (mediana 8.4 meses vs 4.4 meses con capecitabina sola; HR 0.49; IC 95 % 0.34–0.71; p < 0.001) y redujo la aparición de metástasis en el sistema nervioso central.",
    "practice_change": "Estableció una opción enteramente oral eficaz tras fracaso de trastuzumab, disponible en todos los niveles (Tier 2 y 3).",
    "citation": "Geyer CE, et al. Lapatinib plus capecitabine for HER2-positive advanced breast cancer. N Engl J Med. 2006;355(26):2733-2743.",
    "doi": "10.1056/NEJMoa064320",
    "pmid": "17192538",
    "arms": [
      {
        "label": "Lapatinib + Capecitabina",
        "description": "Lapatinib 1250 mg/día oral diario más capecitabina 2000 mg/m2/día días 1–14 cada 21 días.",
        "is_control": false
      },
      {
        "label": "Capecitabina sola",
        "description": "Capecitabina 2500 mg/m2/día días 1–14 cada 21 días.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "NALA",
    "title": "Neratinib Plus Capecitabine Versus Lapatinib Plus Capecitabine in HER2-Positive Metastatic Breast Cancer Previously Treated With ≥ 2 HER2-Directed Regimens: Phase III NALA Trial",
    "year": 2020,
    "phase": "III",
    "n": 621,
    "population": "Pacientes con cáncer de mama metastásico HER2+ que recibieron ≥2 esquemas previos dirigidos a HER2.",
    "design": "Fase III aleatorizado 1:1 abierto comparando neratinib (240 mg/día) más capecitabina frente a lapatinib (1250 mg/día) más capecitabina.",
    "primary_endpoint": "Supervivencia libre de progresión (PFS) y supervivencia global (OS)",
    "hr": 0.76,
    "ci_low": 0.63,
    "ci_high": 0.93,
    "ci_level": 95,
    "p_value": null,
    "key_results": "Neratinib más capecitabina mejoró significativamente la PFS frente a lapatinib más capecitabina (HR 0.76; IC 95 % 0.63–0.93; p = 0.0059) y redujo en un 42 % la necesidad de intervención terapéutica para metástasis en el sistema nervioso central.",
    "practice_change": "Opción oral de tercera línea superior a lapatinib-capecitabina en pacientes multitratadas con alto riesgo o compromiso del SNC.",
    "citation": "Saura C, et al. Neratinib plus capecitabine versus lapatinib plus capecitabine in HER2-positive MBC: NALA. J Clin Oncol. 2020;38(27):3138-3149.",
    "doi": "10.1200/JCO.20.00147",
    "pmid": "32678716",
    "arms": [
      {
        "label": "Neratinib + Capecitabina",
        "description": "Neratinib 240 mg/día continuo con profilaxis de loperamida más capecitabina.",
        "is_control": false
      },
      {
        "label": "Lapatinib + Capecitabina",
        "description": "Lapatinib 1250 mg/día continuo más capecitabina.",
        "is_control": true
      }
    ]
  }
];

export const trialsTnMetastasico: TrialData[] = [
  {
    "acronym": "KEYNOTE-355",
    "title": "Pembrolizumab plus chemotherapy versus placebo plus chemotherapy for previously untreated locally recurrent inoperable or metastatic triple-negative breast cancer (KEYNOTE-355): a randomised, placebo-controlled, double-blind, phase 3 trial",
    "year": 2020,
    "phase": "III",
    "n": 847,
    "population": "Pacientes con cáncer de mama triple negativo inoperable o metastásico sin quimioterapia previa para enfermedad avanzada.",
    "design": "Fase III aleatorizado 2:1 doble ciego comparando pembrolizumab (200 mg cada 3 semanas) más quimioterapia (nab-paclitaxel, paclitaxel o gemcitabina-carboplatino) frente a placebo más quimioterapia.",
    "primary_endpoint": "Supervivencia libre de progresión (PFS) según expresión de PD-L1 (CPS ≥10, CPS ≥1 y población total)",
    "hr": 0.65,
    "ci_low": 0.49,
    "ci_high": 0.86,
    "ci_level": 95,
    "p_value": "= 0.0012",
    "key_results": "En pacientes con PD-L1 CPS ≥10, pembrolizumab más quimioterapia prolongó significativamente la mediana de PFS de 5.6 meses con placebo a 9.7 meses (HR 0.65; IC 95 % 0.49–0.86; p = 0.0012). No se observó beneficio estadísticamente significativo en pacientes con CPS <10.",
    "practice_change": "Estableció a la prueba de PD-L1 (22C3/CPS) y la adición de pembrolizumab a quimioterapia como estándar obligado de primera línea en tumores CPS ≥10.",
    "citation": "Cortes J, et al. Pembrolizumab plus chemotherapy in metastatic triple-negative breast cancer (KEYNOTE-355). Lancet. 2020;396(10265):1817-1828.",
    "doi": "10.1016/S0140-6736(20)32531-9",
    "pmid": "33278935",
    "arms": [
      {
        "label": "Pembrolizumab + Quimioterapia",
        "description": "Pembrolizumab 200 mg IV cada 3 semanas más quimioterapia (taxano o gemcitabina-carboplatino).",
        "is_control": false
      },
      {
        "label": "Placebo + Quimioterapia",
        "description": "Placebo más quimioterapia estándar.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "KEYNOTE-355 (OS)",
    "title": "Pembrolizumab plus Chemotherapy in Advanced Triple-Negative Breast Cancer",
    "year": 2022,
    "phase": "III",
    "n": 847,
    "population": "Análisis final de supervivencia global del ensayo KEYNOTE-355.",
    "design": "Fase III aleatorizado doble ciego.",
    "primary_endpoint": "Supervivencia global (OS)",
    "hr": 0.73,
    "ci_low": 0.55,
    "ci_high": 0.95,
    "ci_level": 95,
    "p_value": null,
    "key_results": "En pacientes con PD-L1 CPS ≥10, pembrolizumab más quimioterapia prolongó de forma muy significativa la supervivencia global mediana a 23.0 meses frente a 16.1 meses con quimioterapia sola (HR 0.73; IC 95 % 0.55–0.95; p = 0.0093), una ganancia de casi 7 meses de vida.",
    "practice_change": "Confirmó el impacto trascendental en supervivencia global de la inmunoterapia en primera línea triple negativa seleccionada por PD-L1.",
    "citation": "Cortes J, et al. Pembrolizumab plus Chemotherapy in Advanced Triple-Negative Breast Cancer. N Engl J Med. 2022;387(3):217-226.",
    "doi": "10.1056/NEJMoa2202809",
    "pmid": "35857659",
    "arms": [
      {
        "label": "Pembrolizumab + Quimioterapia",
        "description": "Pembrolizumab más quimioterapia.",
        "is_control": false
      },
      {
        "label": "Placebo + Quimioterapia",
        "description": "Placebo más quimioterapia.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "IMpassion130",
    "title": "Atezolizumab and Nab-Paclitaxel in Advanced Triple-Negative Breast Cancer",
    "year": 2018,
    "phase": "III",
    "n": 902,
    "population": "Cáncer de mama triple negativo metastásico sin quimioterapia previa para enfermedad avanzada.",
    "design": "Fase III aleatorizado 1:1 doble ciego de atezolizumab (840 mg días 1 y 15) más nab-paclitaxel (100 mg/m2 días 1, 8 y 15) frente a placebo más nab-paclitaxel.",
    "primary_endpoint": "Supervivencia libre de progresión (PFS) y supervivencia global (OS) en población global y pacientes PD-L1 positivos (infiltrado inmune IC ≥1 % con anticuerpo SP142)",
    "hr": 0.62,
    "ci_low": 0.49,
    "ci_high": 0.78,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "En pacientes con PD-L1 inmune positivo (IC ≥1 % con SP142), la adición de atezolizumab mejoró significativamente la PFS (7.5 meses vs 5.0 meses; HR 0.62; IC 95 % 0.49–0.78; p < 0.001) y mostró una prolongación clínicamente relevante en la supervivencia global mediana de 25.0 vs 15.5 meses.",
    "practice_change": "Primera demostración de eficacia de la inmunoterapia en cáncer de mama metastásico y referencia fundamental para la correlación entre ensayo de PD-L1 (SP142) y selección del taxano (nab-paclitaxel).",
    "citation": "Schmid P, et al. Atezolizumab and nab-paclitaxel in advanced triple-negative breast cancer. N Engl J Med. 2018;379(22):2108-2121.",
    "doi": "10.1056/NEJMoa1809615",
    "pmid": "30345906",
    "arms": [
      {
        "label": "Atezolizumab + Nab-paclitaxel",
        "description": "Atezolizumab 840 mg días 1 y 15 más nab-paclitaxel 100 mg/m2 días 1, 8 y 15 cada 28 días.",
        "is_control": false
      },
      {
        "label": "Placebo + Nab-paclitaxel",
        "description": "Placebo más nab-paclitaxel.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "ASCENT",
    "title": "Sacituzumab Govitecan in Metastatic Triple-Negative Breast Cancer",
    "year": 2021,
    "phase": "III",
    "n": 468,
    "population": "Pacientes con cáncer de mama triple negativo metastásico con al menos dos quimioterapias previas para enfermedad avanzada.",
    "design": "Fase III aleatorizado 1:1 abierto comparando sacituzumab govitecan (10 mg/kg días 1 y 8 cada 21 días) frente a quimioterapia en monoterapia a elección del médico (eribulina, vinorelbina, gemcitabina o capecitabina).",
    "primary_endpoint": "Supervivencia libre de progresión (PFS) en pacientes sin metástasis cerebrales basales",
    "hr": 0.41,
    "ci_low": 0.32,
    "ci_high": 0.52,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "La mediana de PFS se triplicó con sacituzumab govitecan (5.6 meses vs 1.7 meses con quimioterapia; HR 0.41; IC 95 % 0.32–0.52; p < 0.001) y la supervivencia global casi se duplicó (12.1 vs 6.7 meses; HR 0.48; p < 0.001). Tasa de respuesta del 35 % vs 5 %. Neutropenia grado 3-4 en el 51 % (manejada con soporte de G-CSF) y diarrea grado 3 en el 10 %.",
    "practice_change": "Estableció a sacituzumab govitecan como el estándar de elección indiscutible en segunda línea o superior en cáncer de mama triple negativo metastásico.",
    "citation": "Bardia A, et al. Sacituzumab govitecan in metastatic triple-negative breast cancer. N Engl J Med. 2021;384(16):1529-1541.",
    "doi": "10.1056/NEJMoa2028485",
    "pmid": "33882206",
    "arms": [
      {
        "label": "Sacituzumab govitecan",
        "description": "Sacituzumab govitecan 10 mg/kg IV días 1 y 8 cada 21 días.",
        "is_control": false
      },
      {
        "label": "Quimioterapia control",
        "description": "Monoterapia con eribulina, vinorelbina, gemcitabina o capecitabina.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "TNT",
    "title": "Carboplatin in BRCA1/2-mutated and triple-negative breast cancer BRCAness subgroups: the TNT trial",
    "year": 2018,
    "phase": "III",
    "n": 376,
    "population": "Cáncer de mama triple negativo o con mutación en BRCA1/2 metastásico o recurrente.",
    "design": "Fase III aleatorizado 1:1 comparando carboplatino (AUC 6 cada 3 semanas) frente a docetaxel (100 mg/m2 cada 3 semanas).",
    "primary_endpoint": "Tasa de respuesta objetiva (ORR)",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": "= 0.01",
    "key_results": "En pacientes con mutación germinal en BRCA1/2, carboplatino duplicó la tasa de respuesta objetiva en comparación con docetaxel (68.0 % vs ; p = 0.01) y prolongó la PFS (6.8 vs 4.4 meses). En cambio, en la población triple negativa no mutada en BRCA, docetaxel y carboplatino tuvieron eficacia idéntica.",
    "practice_change": "Evidencia clave que posiciona a los platinos como quimioterapia de primera elección en pacientes con alteraciones en la reparación del ADN (gBRCA) en cualquier nivel de recursos (Tier 3).",
    "citation": "Tutt A, et al. Carboplatin in BRCA1/2-mutated and triple-negative breast cancer: the TNT trial. Nat Med. 2018;24(5):628-637.",
    "doi": "10.1038/s41591-018-0009-7",
    "pmid": "29713086",
    "arms": [
      {
        "label": "Carboplatino",
        "description": "Carboplatino AUC 6 IV cada 3 semanas.",
        "is_control": false
      },
      {
        "label": "Docetaxel",
        "description": "Docetaxel 100 mg/m2 IV cada 3 semanas.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "OlympiAD",
    "title": "Olaparib for Metastatic Breast Cancer in Patients with a Germline BRCA Mutation",
    "year": 2017,
    "phase": "III",
    "n": 302,
    "population": "Cáncer de mama metastásico HER2 negativo (RH+ o triple negativo) con mutación germinal patogénica en BRCA1 o BRCA2.",
    "design": "Fase III aleatorizado 2:1 abierto comparando olaparib en monoterapia (300 mg dos veces al día) frente a quimioterapia estándar en monoterapia (capecitabina, eribulina o vinorelbina).",
    "primary_endpoint": "Supervivencia libre de progresión (PFS)",
    "hr": 0.58,
    "ci_low": 0.43,
    "ci_high": 0.8,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "La mediana de PFS fue significativamente mayor con olaparib (7.0 meses) que con quimioterapia estándar (4.2 meses; HR 0.58; IC 95 % 0.43–0.80; p < 0.001). Tasa de respuesta del 59.9 % vs 28.8 %. Menor tasa de eventos adversos grado ≥3 (36.6 % vs 50.5 %).",
    "practice_change": "Primer ensayo de fase III que demostró la superioridad de un inhibidor de PARP frente a quimioterapia en cáncer de mama avanzado con mutación germinal en BRCA.",
    "citation": "Robson M, et al. Olaparib for metastatic breast cancer in patients with a germline BRCA mutation. N Engl J Med. 2017;377(6):523-533.",
    "doi": "10.1056/NEJMoa1706450",
    "pmid": "28578601",
    "arms": [
      {
        "label": "Olaparib",
        "description": "Olaparib 300 mg vía oral dos veces al día.",
        "is_control": false
      },
      {
        "label": "Quimioterapia estándar",
        "description": "Monoterapia con capecitabina, eribulina o vinorelbina.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "EMBRACA",
    "title": "Talazoparib in Patients with Advanced Breast Cancer and a Germline BRCA Mutation",
    "year": 2018,
    "phase": "III",
    "n": 431,
    "population": "Cáncer de mama localmente avanzado o metastásico con mutación germinal en BRCA1/2 previamente tratado con quimioterapia.",
    "design": "Fase III aleatorizado 2:1 abierto comparando el inhibidor de PARP talazoparib (1 mg/día oral) frente a quimioterapia a elección del médico (capecitabina, eribulina, gemcitabina o vinorelbina).",
    "primary_endpoint": "Supervivencia libre de progresión (PFS)",
    "hr": 0.54,
    "ci_low": 0.41,
    "ci_high": 0.71,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "La mediana de PFS fue significativamente superior con talazoparib (8.6 meses vs 5.6 meses con quimioterapia; HR 0.54; IC 95 % 0.41–0.71; p < 0.001). Tasa de respuesta objetiva del 62.6 % vs 27.2 %. Anemia grado 3 en el .",
    "practice_change": "Estableció a talazoparib como una opción de monoterapia oral altamente eficaz y de baja toxicidad frente a quimioterapia en portadores de gBRCA.",
    "citation": "Litton JK, et al. Talazoparib in patients with advanced breast cancer and a germline BRCA mutation. N Engl J Med. 2018;379(8):753-763.",
    "doi": "10.1056/NEJMoa1802905",
    "pmid": "30110579",
    "arms": [
      {
        "label": "Talazoparib",
        "description": "Talazoparib 1 mg vía oral una vez al día (0.75 mg si insuficiencia renal moderada).",
        "is_control": false
      },
      {
        "label": "Quimioterapia estándar",
        "description": "Capecitabina, eribulina, gemcitabina o vinorelbina.",
        "is_control": true
      }
    ]
  },
  {
    "acronym": "DESTINY-Breast04",
    "title": "Trastuzumab Deruxtecan in Previously Treated HER2-Low Advanced Breast Cancer",
    "year": 2022,
    "phase": "III",
    "n": 557,
    "population": "Cáncer de mama metastásico HER2-low (IHC 1+ o IHC 2+/ISH negativo) RH+ o RH− previamente tratado con una o dos líneas de quimioterapia.",
    "design": "Fase III aleatorizado 2:1 abierto comparando trastuzumab deruxtecan (5.4 mg/kg IV cada 3 semanas) frente a quimioterapia a elección del médico.",
    "primary_endpoint": "Supervivencia libre de progresión (PFS) en pacientes con receptores hormonales positivos",
    "hr": null,
    "ci_low": null,
    "ci_high": null,
    "ci_level": 95,
    "p_value": "< 0.001",
    "key_results": "En pacientes RH+, la mediana de PFS fue de 10.1 meses con T-DXd vs 5.4 meses con quimioterapia (HR 0.51; p < 0.001) y la supervivencia global fue de 23.9 vs 17.5 meses (HR 0.64; p = 0.003). En todos los pacientes (incluyendo RH−), la PFS fue de 9.9 vs 5.1 meses (HR 0.50; p < 0.001) y la OS de 23.4 vs 16.8 meses (HR 0.64; p = 0.001). Neumonitis/enfermedad pulmonar intersticial en 12.1 % (grado 5 en 0.8 %).",
    "practice_change": "Cambio de paradigma histórico: redefinió el espectro terapéutico de HER2 creando la categoría clínica de HER2-low tratable con conjugado anticuerpo-fármaco.",
    "citation": "Modi S, et al. Trastuzumab deruxtecan in previously treated HER2-low advanced breast cancer. N Engl J Med. 2022;387(1):9-20.",
    "doi": "10.1056/NEJMoa2203690",
    "pmid": "35665782",
    "arms": [
      {
        "label": "Trastuzumab deruxtecan (T-DXd)",
        "description": "Trastuzumab deruxtecan 5.4 mg/kg IV cada 3 semanas.",
        "is_control": false
      },
      {
        "label": "Quimioterapia a elección médica",
        "description": "Capecitabina, eribulina, gemcitabina, paclitaxel o nab-paclitaxel.",
        "is_control": true
      }
    ]
  }
];

