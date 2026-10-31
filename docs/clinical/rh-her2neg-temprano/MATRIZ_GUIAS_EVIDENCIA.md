# RH+/HER2− temprano (Luminal A y Luminal B HER2−) · Matriz guía → evidencia → Tier

Autor: coordinador clínico IA · 2026-10-31 · Estado: APROBADO por el coordinador; Tiers confirmados por el Dr. Ramírez (pendiente de verificación de abstracts por el pipeline)

## Método (aplica a todos los escenarios)
1. Se identifica la versión vigente de las guías internacionales (ASCO, ESMO, NCCN).
2. Cada caso se ancla a UNA recomendación concreta de guía (campo `guideline_ref` con versión y número de recomendación).
3. La respuesta correcta se demuestra con el ensayo que sustenta esa recomendación (campo `trial_dois`).
4. Todas las cifras del caso salen solo del `abstract_snapshot` de ese ensayo (verificado por el pipeline).
5. Si la recomendación cambió después del ensayo (actualización de guía o datos de congreso), el caso refleja la guía vigente y lo indica en `notes_for_reviewer`.

## Guías vigentes (verificadas el 2026-10-31)
| Guía | Versión / fecha | Uso |
|---|---|---|
| ASCO Living Guideline: Medical Therapy for HR+/HER2− Stage I–III Breast Cancer | v2026.1.0, J Clin Oncol, e-pub 26-ago-2026, doi:10.1200/JCO-26-02034 | Guía principal (la más reciente) |
| ESMO Early Breast Cancer CPG | Loibl S et al. Ann Oncol 2024;35(2):159-182, doi:10.1016/j.annonc.2023.11.016 (POR VERIFICAR: eUpdates posteriores) | Contraste europeo |
| NCCN Breast Cancer | versión vigente 2026 (POR VERIFICAR el número exacto; las actualizaciones de v4–v5 2025/2026 fueron sobre todo de enfermedad metastásica) | Contraste; ribociclib adyuvante categoría 1 |
| Datos nuevos aún no incorporados en guías (ESMO 2026, Madrid) | NATALEE OS a 6 años (HR 0.81; IC 95 % 0.66–0.99; LBA25); NSABP B-42 a 15.9 años (LBA24: mejora DFS y recaída a distancia, sin OS); lidERA (giredestrant adyuvante vs hormonoterapia estándar: iDFS a 3 años 92.4 % vs 89.6 %; decisión de la FDA pendiente) | Solo como nota; no como respuesta correcta hasta que una guía lo incorpore. lidERA: revisar en cuanto se publique y se apruebe |

## Recomendaciones ASCO v2026.1.0 → evidencia → caso
| # ASCO | Recomendación (resumen) | Ensayo que la sustenta | Caso(s) |
|---|---|---|---|
| 3 | Premenopáusica: tamoxifeno, OFS+tamoxifeno u OFS+IA; OFS+IA si riesgo alto (riesgo de muerte a 10 años >10 %) | SOFT/TEXT (Pagani 2014), SOFT (Francis 2018) | C4, C5 |
| 4 | Posmenopáusica: IA preferido; tamoxifeno si IA no adecuado | BIG 1-98 (2005) | C9 |
| 5 | Duración: 5 años mínimo; extender hacia 10 años según riesgo de recaída tardía | ATLAS (2013); NSABP B-42 (nota) | C10 |
| 6 | Quimioterapia según riesgo clínico + genómico + edad/menopausia; sin antraciclinas en riesgo bajo o cardiopatía | TAILORx, RxPONDER, MINDACT; USOR 9735 (TC vs AC) | C1, C2, C3, C12 |
| 2 / 9 | RE muy bajo (<10 %): estadio II–III → esquema neoadyuvante tipo triple negativo | (ASCO por consenso; KEYNOTE-522 en TN) | C13 |
| 10 | Abemaciclib 2 años: ≥4 ganglios, o 1–3 ganglios con factores de alto riesgo | monarchE | C6 |
| 11 | Ribociclib 3 años según criterios de NATALEE (incluye T2 N0 de alto riesgo) | NATALEE | C7 |
| 13 | Si cumple ambos: abemaciclib preferido (duración más corta y OS significativa al momento de la guía) | monarchE / NATALEE | C6 (nota: NATALEE OS presentada en ESMO 2026) |
| 14 | CDK4/6 no reemplaza la quimioterapia indicada | monarchE / NATALEE | C6 (distractor) |
| 15–16 | Olaparib 1 año en gBRCA1/2 (o PALB2) de alto riesgo; se prioriza sobre CDK4/6 | OlympiA | C8 |
| — | Bifosfonato adyuvante en posmenopáusica (ESMO) | EBCTCG 2015 (metaanálisis) | C11 |

## Catálogo de ensayos (el pipeline resuelve PMID y abstract por DOI; las cifras las toma SOLO del abstract)
| Acrónimo | Cita (Vancouver) | DOI |
|---|---|---|
| TAILORx | Sparano JA, et al. Adjuvant chemotherapy guided by a 21-gene expression assay in breast cancer. N Engl J Med. 2018;379(2):111-121. | 10.1056/NEJMoa1804710 |
| RxPONDER | Kalinsky K, et al. 21-Gene assay to inform chemotherapy benefit in node-positive breast cancer. N Engl J Med. 2021;385(25):2336-2347. | 10.1056/NEJMoa2108873 |
| MINDACT | Cardoso F, et al. 70-Gene signature as an aid to treatment decisions in early-stage breast cancer. N Engl J Med. 2016;375(8):717-729. | 10.1056/NEJMoa1602253 |
| monarchE | Johnston SRD, et al. Abemaciclib combined with endocrine therapy for the adjuvant treatment of HR+, HER2−, node-positive, high-risk, early breast cancer (monarchE). J Clin Oncol. 2020;38(34):3987-3998. | 10.1200/JCO.20.02514 |
| NATALEE | Slamon D, et al. Ribociclib plus endocrine therapy in early breast cancer. N Engl J Med. 2024;390(12):1080-1091. | 10.1056/NEJMoa2305488 |
| OlympiA | Tutt ANJ, et al. Adjuvant olaparib for patients with BRCA1- or BRCA2-mutated breast cancer. N Engl J Med. 2021;384(25):2394-2405. | 10.1056/NEJMoa2105215 |
| SOFT/TEXT | Pagani O, et al. Adjuvant exemestane with ovarian suppression in premenopausal breast cancer. N Engl J Med. 2014;371(2):107-118. | 10.1056/NEJMoa1404037 |
| SOFT | Francis PA, et al. Tailoring adjuvant endocrine therapy for premenopausal breast cancer. N Engl J Med. 2018;379(2):122-137. | 10.1056/NEJMoa1803164 |
| BIG 1-98 | Breast International Group (BIG) 1-98 Collaborative Group. A comparison of letrozole and tamoxifen in postmenopausal women with early breast cancer. N Engl J Med. 2005;353(26):2747-2757. | 10.1056/NEJMoa052258 |
| ATLAS | Davies C, et al. Long-term effects of continuing adjuvant tamoxifen to 10 years versus stopping at 5 years after diagnosis of oestrogen receptor-positive breast cancer: ATLAS. Lancet. 2013;381(9869):805-816. | 10.1016/S0140-6736(12)61963-1 |
| USOR 9735 | Jones SE, et al. Docetaxel with cyclophosphamide is associated with an overall survival benefit compared with doxorubicin and cyclophosphamide. J Clin Oncol. 2009;27(8):1177-1183. | 10.1200/JCO.2008.18.4028 |
| EBCTCG bifosfonatos | Early Breast Cancer Trialists' Collaborative Group. Adjuvant bisphosphonate treatment in early breast cancer: meta-analyses of individual patient data from randomised trials. Lancet. 2015;386(10001):1353-1361. | 10.1016/S0140-6736(15)60908-4 |
Regla: si Crossref o PubMed no confirman un DOI o el título, el ensayo NO se importa; se reporta al coordinador.

## Especificación de casos (pares por Tier; subtipo según molecularSubtype.ts)
Tiers: T3 = IHC, quimioterapia convencional, tamoxifeno/IA, agonistas GnRH, ácido zoledrónico. T2 = + genómicas, CDK4/6, pembrolizumab, prueba germinal BRCA, olaparib. T1 = todo (incluye anticuerpos conjugados y pertuzumab).
| Caso | Escenario clínico | Tier | Respuesta correcta (anclada a guía) | Distractores plausibles |
|---|---|---|---|---|
| C1a | Posmenopáusica 62 a, pT1c pN0, G2, RE 90 %, RP 60 %, Ki-67 12 %; Oncotype RS 18 | T1 | Hormonoterapia sola con IA (TAILORx) | QT + IA; tamoxifeno 2 años; abemaciclib; ribociclib |
| C1b | Mismo perfil, sin plataforma genómica | T3 | Decidir por riesgo clínico: riesgo clínico bajo → IA sin QT (MINDACT: riesgo clínico) | AC-T de rutina; "esperar a Oncotype"; tamoxifeno 2 años |
| C2 | Premenopáusica 44 a, pT1c pN0, RS 23 | T1 | Discutir QT (beneficio en ≤50 años con RS 16–25 en TAILORx) u OFS + hormonoterapia | hormonoterapia sola sin discusión; ribociclib |
| C3a | Posmenopáusica, pT2 pN1 (2 ganglios), RS 14 | T2 | Hormonoterapia sola (RxPONDER posmenopáusica) | QT obligatoria; abemaciclib (no cumple criterios) |
| C3b | Premenopáusica, pT2 pN1, RS 14 | T2 | QT + hormonoterapia (beneficio en premenopáusicas en RxPONDER) | hormonoterapia sola |
| C4a | Premenopáusica 34 a, pT2 pN1, recibió QT, sigue premenopáusica | T1 | OFS + exemestano (SOFT/TEXT) | tamoxifeno solo; IA sin OFS (contraindicado) |
| C4b | Mismo perfil | T3 | Agonista GnRH + IA (o + tamoxifeno) | IA sin OFS; tamoxifeno solo; observación |
| C5 | Premenopáusica 47 a, pT1b pN0, G1, bajo riesgo | T3 | Tamoxifeno 5 años sin OFS (SOFT: sin beneficio en bajo riesgo) | OFS+IA; QT |
| C6a | 55 a, pT2 pN2 (5 ganglios), tras AC-T | T1 | IA + abemaciclib 2 años (monarchE; ASCO #10 y #13) | ribociclib 3 años (válido pero no preferido si cumple ambos); abemaciclib en lugar de QT (#14) |
| C6b | Mismo perfil | T3 | IA (± OFS si premenopáusica) sin CDK4/6; considerar extender hormonoterapia | "comprar" CDK4/6 fuera de Tier; capecitabina |
| C7 | 58 a, pT2 pN0, G3, Ki-67 30 % | T2 | IANE + ribociclib 3 años (NATALEE; ASCO #11) | abemaciclib (no cumple: N0); IA sola |
| C8a | 39 a, gBRCA1, residual tras neoadyuvancia (CPS+EG alto) | T2 | Olaparib 1 año + hormonoterapia (OlympiA; ASCO #15–16) | CDK4/6 primero; capecitabina |
| C8b | Mismo perfil clínico, sin prueba germinal ni olaparib | T3 | Agonista GnRH + IA ± ácido zoledrónico | capecitabina; observación |
| C9a | Posmenopáusica con osteoporosis grave | T1 | Tamoxifeno (ASCO #4) o IA + protección ósea, según contexto | IA sin evaluar hueso |
| C9b | Posmenopáusica estándar | T3 | IA 5 años (BIG 1-98) | tamoxifeno 2 años; observación |
| C10 | Tras 5 años de tamoxifeno, pN1 inicial, premenopáusica | T3 | Extender tamoxifeno a 10 años (ATLAS) | suspender; cambiar a IA estando premenopáusica |
| C11 | Posmenopáusica pT2 pN1 | T3 | Ácido zoledrónico adyuvante (EBCTCG; ESMO) | denosumab de rutina; sin bifosfonato |
| C12 | 68 a, cardiopatía, pT2 pN1, alto riesgo genómico | T1 | TC ×4–6 (sin antraciclinas; USOR 9735; ASCO #6) | AC-T; hormonoterapia sola |
| C13 | RE 5 %, cT2 cN1 | T1 | Neoadyuvancia tipo triple negativo (ASCO #9) | hormonoterapia neoadyuvante; Oncotype |
| C14 | Toxicidad: diarrea G3 con abemaciclib | T1 | Suspender hasta G≤1 y reanudar con reducción de dosis | suspender definitivamente; continuar igual |
| C15 | Toxicidad: QTc 490 ms con ribociclib | T1 | Interrumpir, corregir electrolitos y reanudar a dosis reducida según ficha técnica | continuar; cambiar a abemaciclib sin evaluación |


## Plan de 100 casos (cuotas por familia de decisión)
Los casos C1a … C15 de la tabla anterior son los casos ancla (uno o dos por familia). El resto se genera como
variaciones de cada familia.
| Familia | Recomendación / ensayo | Casos |
|---|---|---|
| F1 Decisión de quimioterapia: riesgo clínico y genómico (incluye Tier 3 sin plataformas) | ASCO #6, #17 · TAILORx, MINDACT, RxPONDER | 18 |
| F2 Premenopáusica: supresión ovárica sí o no, con tamoxifeno o IA | ASCO #3 · SOFT/TEXT, SOFT | 12 |
| F3 Posmenopáusica: IA frente a tamoxifeno, intolerancia y cambio de fármaco | ASCO #4 · BIG 1-98 | 8 |
| F4 Duración y extensión de la hormonoterapia | ASCO #5 · ATLAS (B-42 como nota) | 8 |
| F5 Abemaciclib adyuvante (criterios, elección frente a ribociclib) | ASCO #10, #13, #14 · monarchE | 10 |
| F6 Ribociclib adyuvante (incluye N0 de alto riesgo) | ASCO #11 · NATALEE | 8 |
| F7 Variante germinal BRCA/PALB2: olaparib y secuencia con CDK4/6 | ASCO #15–16 · OlympiA | 6 |
| F8 Bifosfonato adyuvante | ESMO · EBCTCG 2015 | 5 |
| F9 Elección del esquema de quimioterapia (TC, AC-T, adulta mayor, cardiopatía) | ASCO #6 · USOR 9735 | 8 |
| F10 RE bajo (1–10 %) | ASCO #2, #9 | 3 |
| F11 Toxicidades: CDK4/6 (diarrea, neutropenia, QTc, hepatotoxicidad), IA (artralgias, hueso), tamoxifeno (TVP, endometrio), supresión ovárica | Ficha técnica + ensayo de cada fármaco | 14 |
| **Total** | | **100** |

### Reglas comunes de variación (aplican a todas las familias)
- Dimensiones que deben variar entre casos de una misma familia: edad y estado menopáusico; ECOG y comorbilidades
  (cardiopatía, diabetes, insuficiencia renal o hepática, osteoporosis, adulta mayor frágil); estadio TNM; grado,
  Ki-67, RE/RP; momento terapéutico; preferencias o barreras de la paciente; contexto de recursos (Tier).
- Distribución por Tier en el escenario: al menos 30 % Tier 3, 30 % Tier 2 y 30 % Tier 1. Siempre que la familia
  lo permita, generar el caso en pares o tríos de Tier con el mismo perfil clínico y respuestas distintas.
- Dificultad: 30 % nivel 1 (conducta estándar), 50 % nivel 2 (requiere integrar 2–3 datos), 20 % nivel 3 (matiz de
  guía, excepción o conflicto entre factores).
- Competencias: ≈60 % treatment_selection; ≈20 % adverse_event_management / dose_adjustment; ≈10 %
  biomarker_interpretation; ≈10 % staging / prognostication.
- Anti-duplicación: dentro de una familia no puede haber dos casos con el mismo Tier, la misma dificultad y el mismo
  dato clínico decisivo. El dato decisivo de cada caso se declara en notes_for_reviewer ("Dato decisivo: …").
- Cada caso conserva la regla de la matriz: guideline_ref con versión y recomendación, ensayo del catálogo,
  cifras solo del abstract, distractores plausibles.
- Generación en olas de 20 casos (4 llamadas de --batch 5), con export-review al cerrar cada ola. El coordinador
  revisa cada ola antes de generar la siguiente; las correcciones de una ola se convierten en instrucciones para
  la siguiente.

## Decisiones del Dr. Ramírez sobre Tiers (2026-10-31)
| Recurso | Tier 1 | Tier 2 | Tier 3 |
|---|---|---|---|
| Agonistas GnRH (goserelina, leuprorelina) | Sí | Sí | Sí |
| Prueba germinal BRCA1/2 (y PALB2) | Sí | Sí | No |
| Olaparib | Sí | Sí | No |
| Ácido zoledrónico | Sí | Sí | Sí |
| Inhibidores de CDK4/6 | Sí | Sí | No (se mantiene) |
| Pembrolizumab | Sí | Sí | No (se mantiene) |
Consecuencias en los casos:
- C4b: OFS con agonista GnRH en Tier 3 (la ooforectomía queda como distractor razonable, no como única opción).
- C8 pasa a par: C8a Tier 2 = olaparib 1 año + hormonoterapia (OlympiA); C8b Tier 3 (sin prueba germinal ni olaparib) = hormonoterapia óptima (OFS + IA si premenopáusica) ± bifosfonato; distractor: capecitabina (beneficio demostrado en triple negativo, no en RH+).
- C11 se agrega en Tier 3 (ácido zoledrónico disponible).
