# 8 Casos Clínicos de Práctica · Salud Ósea, Bifosfonatos y Denosumab

- **Escenario:** Cáncer de Mama RH+/HER2− Temprano (`rh-adyuvante`)
- **Estado:** `auto_verified` (Todos pasaron los checks automáticos del pipeline, pendientes de aprobación por el Dr. Ramírez)
- **Total de Casos:** 8
- **Esquema:** `caso_clinico.v7.json` (1 correcta, 4 distractores plausibles, entorno explícito en viñeta/stem, cifras literales de abstracts)
- **Fecha de Exportación:** 2026-11-10

---

## Caso 1: Terapia adyuvante con inhibidor de aromatasa y ácido zoledrónico en posmenopáusica de alto riesgo

- **ID:** `7e9aa094-70c5-4b25-820f-24464afea269`
- **Entorno (`tier`):** Tier 3 (Recursos limitados)
- **Competencia:** `treatment_selection` | **Dificultad:** 2/3
- **Estado en BD:** `auto_verified` (Versión: v1)
- **Subtipos Moleculares:** `["luminal_a"]`
- **Guía de Referencia:** ESMO Early Breast Cancer Clinical Practice Guidelines 2024: Sec 4.4

### Viñeta Clínica

Mujer de 61 años, posmenopáusica, con diagnóstico de carcinoma ductal invasivo de mama izquierda de 2.8 cm, grado histológico 2, intervenida mediante tumorectomía y biopsia de ganglio centinela (pT2 pN1a con 1 ganglio positivo entre 3 aislados). Los estudios de patología informan receptores de estrógeno positivos (RE 95%), receptores de progesterona positivos (RP 80%), HER2 negativo (inmunohistoquímica 1+) y Ki-67 del 18%. La paciente presenta antecedentes de hipertensión arterial controlada y densitometría ósea con T-score en columna lumbar de -1.6 (osteopenia). Ha completado 4 ciclos de quimioterapia adyuvante con docetaxel y ciclofosfamida (TC) sin complicaciones relevantes y acude a consulta de oncología médica para planificar la terapia adyuvante sistémica definitiva. Se atiende en un hospital del sistema de salud público que cuenta con la canasta básica de medicamentos oncológicos esenciales. Contexto: Recursos limitados.

**Datos estructurados de la viñeta:**
- **Edad:** 61 años (posmenopáusica)
- **Estadio patológico:** pT2 pN1a (2.8 cm, 1/3 ganglios positivos)
- **Biomarcadores:** RE 95%, RP 80%, HER2 1+, Ki-67 18%
- **Densitometría ósea (DXA):** T-score -1.6 (osteopenia)
- **Tratamiento previo:** Cirugía conservadora + TC × 4 ciclos completados

### Pregunta (Stem)

**¿Cuál es la conducta terapéutica adyuvante más apropiada para esta paciente en este contexto asistencial?**

### Opciones de Respuesta

#### Opción A ❌ [DISTRACTOR]

Indicar tamoxifeno 20 mg/día vía oral por 5 años en monoterapia para preservar la densidad mineral ósea.

- **Explicación clínica:** En mujeres posmenopáusicas, los inhibidores de aromatasa son superiores al tamoxifeno en supervivencia libre de enfermedad (BIG 1-98). Elegir tamoxifeno únicamente para evitar pérdida ósea es subóptimo frente a usar un inhibidor de aromatasa combinado con ácido zoledrónico.
- **Pista:** *En mujeres posmenopáusicas, los inhibidores de aromatasa demostraron superioridad frente a tamoxifeno en el ensayo BIG 1-98.*

#### Opción B ❌ [DISTRACTOR]

Indicar letrozol 2.5 mg/día vía oral asociado a abemaciclib 150 mg cada 12 horas por 2 años.

- **Explicación clínica:** Aunque abemaciclib reduce la recurrencia en alto riesgo según monarchE, los inhibidores de CDK4/6 no están disponibles en la canasta básica pública en recursos limitados.
- **Pista:** *Los inhibidores de CDK4/6 no forman parte de la cobertura básica pública en recursos limitados.*

#### Opción C ❌ [DISTRACTOR]

Indicar letrozol 2.5 mg/día vía oral asociado a denosumab 60 mg subcutáneo cada 6 meses por 3 años.

- **Explicación clínica:** Denosumab no está disponible en la canasta básica de recursos limitados sin pago de bolsillo; además, denosumab no cuenta con beneficio antitumoral ni de supervivencia demostrado en adyuvancia, a diferencia del ácido zoledrónico.
- **Pista:** *Verifica la disponibilidad de denosumab en la canasta básica de recursos limitados.*

#### Opción D ✅ **[CORRECTA]**

Indicar letrozol 2.5 mg/día vía oral por 5 a 10 años asociado a ácido zoledrónico 4 mg IV en infusión de 15 minutos cada 6 meses por 3 años, tras revisión odontológica y bioquímica previa.

- **Explicación clínica:** Es la conducta óptima y disponible en recursos limitados. El metaanálisis de EBCTCG demostró en 11,767 mujeres posmenopáusicas que los bifosfonatos adyuvantes producen reducciones altamente significativas en la recurrencia ósea (RR 0.72; 2p=0.0002) y en la mortalidad por cáncer de mama (RR 0.82; 2p=0.002), además de reducir fracturas (RR 0.85; 2p=0.02). Ambos fármacos están en la canasta básica.
- **Pista:** *El metaanálisis de EBCTCG demostró que los bifosfonatos adyuvantes en posmenopáusicas reducen la recurrencia ósea y la mortalidad por cáncer de mama.*

#### Opción E ❌ [DISTRACTOR]

Indicar letrozol 2.5 mg/día vía oral por 5 a 10 años en monoterapia endocrina exclusiva, omitiendo bifosfonatos adyuvantes.

- **Explicación clínica:** La monoterapia con inhibidor de aromatasa sin bifosfonato desaprovecha una intervención de bajo costo disponible en la canasta básica que reduce significativamente la recurrencia ósea y la mortalidad en posmenopáusicas.
- **Pista:** *Considera el beneficio antitumoral demostrado de los bifosfonatos adyuvantes en posmenopáusicas con compromiso ganglionar.*

### Justificación Clínica Global (Rationale)

En mujeres posmenopáusicas con cáncer de mama temprano RH+/HER2− con factores de riesgo intermedio o alto (estadio pT2 pN1a), el estándar endocrino consiste en un inhibidor de aromatasa (letrozol o anastrozol) por 5 a 10 años (BIG 1-98, ATLAS). En este subgrupo posmenopáusico, el metaanálisis colaborativo del Early Breast Cancer Trialists' Collaborative Group (EBCTCG) en 11,767 mujeres posmenopáusicas demostró que la adición de bifosfonatos adyuvantes (ácido zoledrónico 4 mg IV cada 6 meses por 3 años) reduce significativamente la recurrencia (RR 0.86, 95% CI 0.78-0.94; 2p=0.002), la recurrencia a distancia (RR 0.82, 95% CI 0.74-0.92; 2p=0.0003), la recurrencia en hueso (RR 0.72, 95% CI 0.60-0.86; 2p=0.0002) y la mortalidad por cáncer de mama (RR 0.82, 95% CI 0.73-0.93; 2p=0.002), reduciendo también las fracturas óseas (RR 0.85, 95% CI 0.75-0.97; 2p=0.02). En recursos limitados, el ácido zoledrónico está plenamente disponible en la canasta básica pública, siendo mandatorio el examen odontológico y el control de función renal y calcemia antes de su inicio.

### Controles de Verificación del Pipeline (`verification_checks`)

| Control (`check_name`) | Severidad | Resultado | Detalle |
|---|---|---|---|
| `text_integrity` | `block` | ✅ PASÓ | `{}` |
| `answer_position_balance` | `block` | ✅ PASÓ | `{"total":139,"letterCounts":{"A":45,"B":25,"C":20,"D":35,"E":14},"dominantLetter":"A","zeroCountLetters":[],"dominantPer...` |
| `same_conduct_sibling` | `warn` | ✅ PASÓ | `{"tier":3,"drugs":[],"siblingId":null,"hasSameConduct":false}` |
| `near_duplicate` | `block` | ✅ PASÓ | `{"threshold":0.85,"duplicateOfId":null,"maxSimilarity":0,"duplicateReason":""}` |
| `drugs_in_catalog` | `warn` | ✅ PASÓ | `{"publishedDrugsCount":0}` |
| `rationale_contains_doi` | `warn` | ✅ PASÓ | `{"rationaleHasDoi":false,"explanationsWithDoi":[]}` |
| `numbers_match_abstract` | `block` | ✅ PASÓ | `{"citedDois":["10.1016/s0140-6736(15)60908-4","10.1056/nejmoa052258"],"failuresCount":0,"missingNumbers":[]}` |
| `trial_registered` | `warn` | ✅ PASÓ | `{"doi":"10.1056/nejmoa052258","registered":true}` |
| `pubmed_exists` | `block` | ✅ PASÓ | `{"doi":"10.1056/nejmoa052258","pmid":"16382061","hasAbstract":true}` |
| `doi_title_match` | `block` | ✅ PASÓ | `{"doi":"10.1056/nejmoa052258","citedTitle":"A Comparison of Letrozole and Tamoxifen in Postmenopausal Women with Early B...` |
| `doi_exists` | `block` | ✅ PASÓ | `{"doi":"10.1056/nejmoa052258","crossrefWork":{"doi":"10.1056/NEJMoa052258","year":2005,"title":"A Comparison of Letrozol...` |
| `molecular_subtypes_match` | `block` | ✅ PASÓ | `{"profile":{"re_pct":95,"rp_pct":80,"ki67_pct":18,"her2_status":"negative"},"declared":["luminal_a"],"warnings":[],"clas...` |
| `tier_drugs_available` | `warn` | ✅ PASÓ | `{"tier":3,"warning":"La opción correcta no especifica el campo 'drugs_used' (pieza heredada sin drugs_used)."}` |
| `vignette_rationale_coherence` | `block` | ✅ PASÓ | `{}` |
| `no_legacy_tier_mentions` | `block` | ✅ PASÓ | `{"matches":[]}` |
| `scenario_and_tier_in_stem` | `block` | ✅ PASÓ | `{"tier":3,"tierMismatch":false,"mentionsTier1":false,"mentionsTier3":true,"mentionsScenario":true,"validTierMention":tru...` |
| `explanation_polarity` | `block` | ✅ PASÓ | `{"totalErrors":0,"polarityErrors":[]}` |
| `one_correct_four_distractors` | `block` | ✅ PASÓ | `{"correctCount":1,"totalOptions":5,"hasValidLetters":true,"allHaveExplanation":true}` |
| `schema_valid` | `block` | ✅ PASÓ | `{"tier":3,"hasStem":true,"hasRationale":true}` |

---

## Caso 2: Diferenciación de objetivos esqueléticos en posmenopáusica: Ácido zoledrónico frente a denosumab

- **ID:** `8a95ee34-e84c-4e63-ba7c-cae5b197d4b2`
- **Entorno (`tier`):** Tier 1 (Recursos óptimos)
- **Competencia:** `treatment_selection` | **Dificultad:** 2/3
- **Estado en BD:** `auto_verified` (Versión: v1)
- **Subtipos Moleculares:** `["luminal_a"]`
- **Guía de Referencia:** ASCO / Ontario Health Adjuvant Bisphosphonates and Other Bone-Modifying Agents Guideline: Rec #1

### Viñeta Clínica

Mujer de 58 años, posmenopáusica, intervenida por adenocarcinoma ductal infiltrante de mama derecha pT2 pN1a (2.6 cm, 2 ganglios axilares macrometastásicos de 4 resecados). En el análisis inmunohistoquímico se confirma RE 90%, RP 75%, HER2 negativo (IHC 0) y Ki-67 del 16%. Tras finalizar quimioterapia adyuvante estándar, se planifica el inicio de letrozol 2.5 mg diarios. La densitometría ósea basal (DXA) revela un T-score en cuello femoral de -1.8, compatible con osteopenia. La paciente consulta en un centro de tercer nivel con cobertura asistencial completa donde se evalúa la adición de agentes modificadores del metabolismo óseo, debatiéndose en el comité oncológico el objetivo primario de la intervención terapéutica entre el efecto antitumoral sistémico y la salud esquelética aislada. La paciente se encuentra asintomática, con función renal y calcio normales. Contexto: Recursos óptimos.

**Datos estructurados de la viñeta:**
- **Edad:** 58 años (posmenopáusica)
- **Estadio patológico:** pT2 pN1a (2.6 cm, 2/4 ganglios positivos)
- **Biomarcadores:** RE 90%, RP 75%, HER2 0, Ki-67 16%
- **Densitometría ósea:** T-score cuello femoral -1.8 (osteopenia)
- **Bioquímica:** Creatinina 0.7 mg/dL, Calcio sérico 9.3 mg/dL

### Pregunta (Stem)

**¿Cuál es la recomendación correcta respecto a la elección del fármaco óseo adyuvante y el objetivo clínico fundamentado por la evidencia en esta paciente?**

### Opciones de Respuesta

#### Opción A ❌ [DISTRACTOR]

Administrar denosumab 120 mg subcutáneo cada 4 semanas durante 5 años para asegurar efecto antitumoral sobre el microambiente premetastásico.

- **Explicación clínica:** El ensayo D-CARE evaluó denosumab 120 mg en adyuvancia y fue completamente negativo para supervivencia libre de metástasis óseas (HR 0.97; p=0.70), con un 5% de osteonecrosis mandibular.
- **Pista:** *Considera los resultados del ensayo fase 3 D-CARE con denosumab 120 mg en cáncer de mama temprano.*

#### Opción B ❌ [DISTRACTOR]

Omitir cualquier agente modificador óseo porque la osteopenia leve no justifica el riesgo de osteonecrosis en ausencia de metástasis demostradas.

- **Explicación clínica:** En mujeres posmenopáusicas con ganglios positivos, el ácido zoledrónico se indica por su efecto antitumoral sobre la recurrencia ósea y supervivencia (EBCTCG), independientemente del valor del T-score basal.
- **Pista:** *El beneficio antitumoral del ácido zoledrónico en EBCTCG fue independiente de la densidad mineral ósea basal.*

#### Opción C ❌ [DISTRACTOR]

Combinar ácido zoledrónico 4 mg IV cada 6 meses simultáneamente con denosumab 60 mg subcutáneo cada 6 meses para potenciar sinérgicamente la remineralización cortical.

- **Explicación clínica:** La combinación simultánea de dos antiresortivos potentes carece de justificación clínica y aumenta dramáticamente el riesgo de hipocalcemia severa y osteonecrosis de mandíbula.
- **Pista:** *La coadministración de dos agentes antiresortivos potentes está contraindicada por toxicidad ósea severa.*

#### Opción D ✅ **[CORRECTA]**

Indicar ácido zoledrónico 4 mg IV cada 6 meses por 3 años buscando beneficio antitumoral (reducción de recurrencia ósea y mortalidad); si se eligiera denosumab 60 mg, su beneficio demostrado es exclusivamente la prevención de pérdida ósea y fracturas.

- **Explicación clínica:** Es la formulación clínicamente exacta. El metaanálisis de EBCTCG comprobó que los bifosfonatos (ácido zoledrónico) confieren beneficio antitumoral significativo en posmenopáusicas (reducción de metástasis óseas y mortalidad por cáncer de mama). Por el contrario, denosumab 60 mg semestral en ABCSG-18 demostró reducir fracturas clínicas sin estar validado como antineoplásico adyuvante.
- **Pista:** *Compara las conclusiones del metaanálisis EBCTCG para bifosfonatos frente al ensayo ABCSG-18 para denosumab.*

#### Opción E ❌ [DISTRACTOR]

Indicar denosumab 60 mg subcutáneo cada 6 meses con la finalidad primaria de prolongar la supervivencia global y prevenir metástasis viscerales.

- **Explicación clínica:** Denosumab 60 mg demostró reducir fracturas clínicas en ABCSG-18, pero no cuenta con indicación aprobada ni evidencia firme como tratamiento antitumoral adyuvante para mejorar supervivencia global o metástasis viscerales.
- **Pista:** *Revisa los desenlaces evaluados y aprobados para denosumab en adyuvancia en el ensayo ABCSG-18.*

### Justificación Clínica Global (Rationale)

Existe una distinción conceptual fundamental entre el uso antitumoral de los bifosfonatos y la protección esquelética con denosumab en adyuvancia. En mujeres posmenopáusicas candidatas a adyuvancia (EBCTCG), los bifosfonatos adyuvantes como el ácido zoledrónico (4 mg IV cada 6 meses por 3 años) demostraron un efecto antineoplásico directo sobre el nicho metastásico, reduciendo la recurrencia a distancia (RR 0.82; 2p=0.0003), la recurrencia ósea (RR 0.72; 2p=0.0002) y la mortalidad por cáncer de mama (RR 0.82; 2p=0.002). Por el contrario, denosumab 60 mg SC cada 6 meses se evaluó en ABCSG-18 para mitigar la osteopenia inducida por inhibidores de aromatasa, logrando retrasar significativamente la primera fractura clínica frente a placebo (HR 0.50; IC 95% 0.39-0.65; p<0.0001; 92 fracturas vs 176); sin embargo, denosumab no se aprobó como terapia antitumoral adyuvante, habiendo resultado negativo el ensayo D-CARE con denosumab 120 mg (HR 0.97; p=0.70). Por tanto, la elección de ácido zoledrónico persigue supervivencia y prevención metastásica, mientras que denosumab 60 mg se circunscribe a la salud ósea.

### Controles de Verificación del Pipeline (`verification_checks`)

| Control (`check_name`) | Severidad | Resultado | Detalle |
|---|---|---|---|
| `scenario_and_tier_in_stem` | `block` | ✅ PASÓ | `{"tier":1,"tierMismatch":false,"mentionsTier1":true,"mentionsTier3":false,"mentionsScenario":true,"validTierMention":tru...` |
| `same_conduct_sibling` | `warn` | ✅ PASÓ | `{"tier":1,"drugs":[],"siblingId":null,"hasSameConduct":false}` |
| `answer_position_balance` | `block` | ✅ PASÓ | `{"total":139,"letterCounts":{"A":45,"B":25,"C":20,"D":35,"E":14},"dominantLetter":"A","zeroCountLetters":[],"dominantPer...` |
| `text_integrity` | `block` | ✅ PASÓ | `{}` |
| `drugs_in_catalog` | `warn` | ✅ PASÓ | `{"publishedDrugsCount":0}` |
| `rationale_contains_doi` | `warn` | ✅ PASÓ | `{"rationaleHasDoi":false,"explanationsWithDoi":[]}` |
| `numbers_match_abstract` | `block` | ✅ PASÓ | `{"citedDois":["10.1016/s0140-6736(15)60908-4","10.1016/s0140-6736(15)60995-3"],"failuresCount":0,"missingNumbers":[]}` |
| `trial_registered` | `warn` | ✅ PASÓ | `{"doi":"10.1016/s0140-6736(15)60995-3","registered":true}` |
| `pubmed_exists` | `block` | ✅ PASÓ | `{"doi":"10.1016/s0140-6736(15)60995-3","pmid":"26040499","hasAbstract":true}` |
| `doi_title_match` | `block` | ✅ PASÓ | `{"doi":"10.1016/s0140-6736(15)60995-3","citedTitle":"Adjuvant denosumab in breast cancer (ABCSG-18): a multicentre, rand...` |
| `doi_exists` | `block` | ✅ PASÓ | `{"doi":"10.1016/s0140-6736(15)60995-3","crossrefWork":{"doi":"10.1016/s0140-6736(15)60995-3","year":2015,"title":"Adjuva...` |
| `molecular_subtypes_match` | `block` | ✅ PASÓ | `{"profile":{"re_pct":90,"rp_pct":75,"ki67_pct":16,"her2_status":"negative"},"declared":["luminal_a"],"warnings":[],"clas...` |
| `tier_drugs_available` | `warn` | ✅ PASÓ | `{"tier":1,"warning":"La opción correcta no especifica el campo 'drugs_used' (pieza heredada sin drugs_used)."}` |
| `vignette_rationale_coherence` | `block` | ✅ PASÓ | `{}` |
| `no_legacy_tier_mentions` | `block` | ✅ PASÓ | `{"matches":[]}` |
| `near_duplicate` | `block` | ✅ PASÓ | `{"threshold":0.85,"duplicateOfId":null,"maxSimilarity":0,"duplicateReason":""}` |
| `explanation_polarity` | `block` | ✅ PASÓ | `{"totalErrors":0,"polarityErrors":[]}` |
| `one_correct_four_distractors` | `block` | ✅ PASÓ | `{"correctCount":1,"totalOptions":5,"hasValidLetters":true,"allHaveExplanation":true}` |
| `schema_valid` | `block` | ✅ PASÓ | `{"tier":1,"hasStem":true,"hasRationale":true}` |

---

## Caso 3: Adición de ácido zoledrónico adyuvante en premenopáusica bajo supresión ovárica combinada

- **ID:** `8c50ec75-aed2-452c-b87e-603303720e57`
- **Entorno (`tier`):** Tier 1 (Recursos óptimos)
- **Competencia:** `treatment_selection` | **Dificultad:** 2/3
- **Estado en BD:** `auto_verified` (Versión: v1)
- **Subtipos Moleculares:** `["luminal_b_her2neg"]`
- **Guía de Referencia:** ESMO Early Breast Cancer Clinical Practice Guidelines 2024: Sec 4.4

### Viñeta Clínica

Mujer de 37 años, premenopáusica, nulípara, intervenida quirúrgicamente de un carcinoma ductal invasivo de mama derecha estadio pT2 pN1a (3.2 cm, 2 ganglios axilares positivos de 5 examinados), grado 3. El reporte histopatológico muestra RE 85%, RP 70%, HER2 negativo (IHC 1+) y Ki-67 del 28%. Completó tratamiento adyuvante con 4 ciclos de doxorrubicina y ciclofosfamida seguidos de paclitaxel semanal, persistiendo con amenorrea inducida. Se inicia supresión ovárica médica con goserelina subcutánea cada 28 días en combinación con el inhibidor de aromatasa exemestano 25 mg diarios. En el seguimiento a las 8 semanas, los niveles séricos de estradiol confirman niveles de castración posmenopáusica. Acude a oncología para valorar la optimización de su tratamiento adyuvante sistémico. La paciente cuenta con cobertura completa en un centro especializado. Contexto: Recursos óptimos.

**Datos estructurados de la viñeta:**
- **Edad:** 37 años (premenopáusica)
- **Estadio patológico:** pT2 pN1a (3.2 cm, 2/5 ganglios positivos)
- **Biomarcadores:** RE 85%, RP 70%, HER2 1+, Ki-67 28% (G3)
- **Tratamiento endocrino basal:** Goserelina 3.6 mg SC c/28d + Exemestano 25 mg/d
- **Estradiol sérico en seguimiento:** < 10 pg/mL (rango de castración)

### Pregunta (Stem)

**¿Cuál es la conducta más adecuada respecto a la indicación de terapia modificadora ósea en esta paciente?**

### Opciones de Respuesta

#### Opción A ✅ **[CORRECTA]**

Añadir ácido zoledrónico 4 mg IV cada 6 meses durante 3 años tras evaluación odontológica previa, aprovechando el microambiente posmenopáusico inducido por la supresión ovárica para mejorar la supervivencia libre de enfermedad.

- **Explicación clínica:** En mujeres premenopáusicas con supresión ovárica completa (goserelina), la adición de ácido zoledrónico 4 mg IV cada 6 meses por 3 años demostró en el ensayo ABCSG-12 una reducción relativa del 36% en el riesgo de progresión de la enfermedad (HR 0.64; IC 95% 0.46 a 0.91; p=0.01) y una reducción absoluta de 3.2 puntos porcentuales en la supervivencia libre de enfermedad tras una mediana de seguimiento de 47.8 meses. El metaanálisis de EBCTCG confirmó el beneficio en menopausia artificial.
- **Pista:** *En ABCSG-12 y en el metaanálisis EBCTCG, la adición de ácido zoledrónico a la terapia endocrina con supresión ovárica redujo significativamente el riesgo de progresión.*

#### Opción B ❌ [DISTRACTOR]

Diferir cualquier evaluación y tratamiento óseo hasta completar los 5 años de hormonoterapia para no sobrecargar de toxicidad el tratamiento adyuvante.

- **Explicación clínica:** Diferir el bifosfonato a la finalización de los 5 años anula la ventana de oportunidad biológica de interferir con las micrometástasis tempranas durante la fase de máximo riesgo de recidiva.
- **Pista:** *El beneficio antitumoral del ácido zoledrónico se obtiene cuando se administra concurrentemente en los primeros años de adyuvancia.*

#### Opción C ❌ [DISTRACTOR]

Sustituir el exemestano por tamoxifeno en monoterapia exclusiva para evitar la resorción ósea sin requerir bifosfonatos.

- **Explicación clínica:** En pacientes premenopáusicas jóvenes de alto riesgo tras quimioterapia, SOFT/TEXT demostró clara superioridad de la supresión ovárica con exemestano frente a tamoxifeno solo o combinado (HR 0.72; p<0.001); desescalar a tamoxifeno solo aumentaría marcadamente el riesgo de recaída.
- **Pista:** *Revisa los resultados de SOFT/TEXT en pacientes jóvenes que requirieron quimioterapia previa.*

#### Opción D ❌ [DISTRACTOR]

Suspender la goserelina y el exemestano e iniciar denosumab 120 mg subcutáneo mensual en monoterapia adyuvante.

- **Explicación clínica:** Suspender el bloqueo hormonal es un error crítico; además, denosumab 120 mg carece de beneficio antitumoral adyuvante en cáncer de mama temprano.
- **Pista:** *La terapia endocrina es el pilar curativo insustituible en tumores RH+.*

#### Opción E ❌ [DISTRACTOR]

Contraindicar el uso de bifosfonatos adyuvantes porque la paciente es cronológicamente menor de 40 años y los bifosfonatos solo son eficaces en la posmenopausia natural.

- **Explicación clínica:** El metaanálisis de EBCTCG definió expresamente la población posmenopáusica combinando la menopausia natural con la menopausia artificial/inducida por análogos de GnRH; en esta población médica castrada, los bifosfonatos preservan su beneficio antitumoral completo.
- **Pista:** *Considera el diseño y los hallazgos del ensayo ABCSG-12 y la definición de menopausia artificial en EBCTCG.*

### Justificación Clínica Global (Rationale)

El ensayo aleatorizado de fase 3 ABCSG-12 evaluó específicamente la adición de ácido zoledrónico (4 mg IV cada 6 meses durante 3 años) a la supresión de la función ovárica con goserelina asociada a tamoxifeno o anastrozol en 1803 pacientes premenopáusicas con cáncer de mama temprano con receptores de estrógeno positivos. Tras una mediana de seguimiento de 47.8 meses, la adición de ácido zoledrónico resultó en una reducción absoluta de 3.2 puntos porcentuales y una reducción relativa del 36% en el riesgo de progresión de la enfermedad (hazard ratio, 0.64; 95% CI, 0.46 to 0.91; P=0.01; supervivencia libre de enfermedad de 94.0% con ácido zoledrónico vs 90.8% sin él). Concordantemente, el metaanálisis del EBCTCG confirmó que la menopausia artificial inducida mediante análogos de GnRH u ooforectomía recrea el estado hormonal de privación estrogénica en el que los bifosfonatos ejercen su acción antitumoral sobre el microambiente óseo, validando su adición a la pauta de goserelina más exemestano recomendada por SOFT/TEXT.

### Controles de Verificación del Pipeline (`verification_checks`)

| Control (`check_name`) | Severidad | Resultado | Detalle |
|---|---|---|---|
| `pubmed_exists` | `block` | ✅ PASÓ | `{"doi":"10.1016/s0140-6736(15)60908-4","pmid":"26211824","hasAbstract":true}` |
| `one_correct_four_distractors` | `block` | ✅ PASÓ | `{"correctCount":1,"totalOptions":5,"hasValidLetters":true,"allHaveExplanation":true}` |
| `explanation_polarity` | `block` | ✅ PASÓ | `{"totalErrors":0,"polarityErrors":[]}` |
| `scenario_and_tier_in_stem` | `block` | ✅ PASÓ | `{"tier":1,"tierMismatch":false,"mentionsTier1":true,"mentionsTier3":false,"mentionsScenario":true,"validTierMention":tru...` |
| `no_legacy_tier_mentions` | `block` | ✅ PASÓ | `{"matches":[]}` |
| `vignette_rationale_coherence` | `block` | ✅ PASÓ | `{}` |
| `tier_drugs_available` | `warn` | ✅ PASÓ | `{"tier":1,"warning":"La opción correcta no especifica el campo 'drugs_used' (pieza heredada sin drugs_used)."}` |
| `molecular_subtypes_match` | `block` | ✅ PASÓ | `{"profile":{"re_pct":85,"rp_pct":70,"ki67_pct":28,"her2_status":"negative"},"declared":["luminal_b_her2neg"],"warnings":...` |
| `doi_exists` | `block` | ✅ PASÓ | `{"doi":"10.1016/s0140-6736(15)60908-4","crossrefWork":{"doi":"10.1016/S0140-6736(15)60908-4","year":2015,"title":"Adjuva...` |
| `doi_title_match` | `block` | ✅ PASÓ | `{"doi":"10.1016/s0140-6736(15)60908-4","citedTitle":"Adjuvant bisphosphonate treatment in early breast cancer: meta-anal...` |
| `trial_registered` | `warn` | ✅ PASÓ | `{"doi":"10.1016/s0140-6736(15)60908-4","registered":true}` |
| `numbers_match_abstract` | `block` | ✅ PASÓ | `{"citedDois":["10.1016/s0140-6736(15)60908-4","10.1056/nejmoa1404037","10.1056/nejmoa0806285"],"failuresCount":0,"missin...` |
| `rationale_contains_doi` | `warn` | ✅ PASÓ | `{"rationaleHasDoi":false,"explanationsWithDoi":[]}` |
| `drugs_in_catalog` | `warn` | ✅ PASÓ | `{"publishedDrugsCount":0}` |
| `near_duplicate` | `block` | ✅ PASÓ | `{"threshold":0.85,"duplicateOfId":null,"maxSimilarity":0,"duplicateReason":""}` |
| `same_conduct_sibling` | `warn` | ✅ PASÓ | `{"tier":1,"drugs":[],"siblingId":null,"hasSameConduct":false}` |
| `answer_position_balance` | `block` | ✅ PASÓ | `{"total":139,"letterCounts":{"A":45,"B":25,"C":20,"D":35,"E":14},"dominantLetter":"A","zeroCountLetters":[],"dominantPer...` |
| `text_integrity` | `block` | ✅ PASÓ | `{}` |
| `schema_valid` | `block` | ✅ PASÓ | `{"tier":1,"hasStem":true,"hasRationale":true}` |

---

## Caso 4: Ausencia de indicación de bifosfonatos adyuvantes en premenopáusicas sin supresión ovárica

- **ID:** `144f2aee-1592-48ea-abd6-dd0dcb66538c`
- **Entorno (`tier`):** Tier 3 (Recursos limitados)
- **Competencia:** `treatment_selection` | **Dificultad:** 1/3
- **Estado en BD:** `auto_verified` (Versión: v1)
- **Subtipos Moleculares:** `["luminal_a"]`
- **Guía de Referencia:** ESMO Early Breast Cancer Clinical Practice Guidelines 2024: Sec 4.4

### Viñeta Clínica

Mujer de 47 años, premenopáusica, con ciclos menstruales regulares, sometida a cuadrantectomía y biopsia de ganglio centinela por adenocarcinoma ductal infiltrante de mama izquierda pT1c pN0 (1.4 cm, 0 ganglios de 3 aislados), grado histológico 1. La inmunohistoquímica reporta receptores de estrógeno en 95%, receptores de progesterona en 90%, HER2 negativo (IHC 0) y Ki-67 del 8%. Por su bajo riesgo clínico-patológico de recidiva no se indicó quimioterapia adyuvante ni supresión de la función ovárica, indicándose tamoxifeno 20 mg vía oral al día durante 5 años. La paciente consulta sobre la conveniencia de añadir infusiones periódicas de ácido zoledrónico para prevenir metástasis óseas, tras haber leído información sobre bifosfonatos adyuvantes. Se atiende en el sistema público con recursos estándar. Contexto: Recursos limitados.

**Datos estructurados de la viñeta:**
- **Edad:** 47 años (premenopáusica con menstruaciones regulares)
- **Estadio patológico:** pT1c pN0 (1.4 cm, 0/3 ganglios centinela)
- **Biomarcadores:** RE 95%, RP 90%, HER2 0, Ki-67 8% (Luminal A)
- **Terapia adyuvante prescrita:** Tamoxifeno 20 mg/día vía oral por 5 años
- **Función ovárica:** Conservada (sin supresión ovárica)

### Pregunta (Stem)

**¿Cuál es la recomendación correcta sustentada en la evidencia sobre el uso de bifosfonatos con finalidad antitumoral en esta paciente?**

### Opciones de Respuesta

#### Opción A ❌ [DISTRACTOR]

Sustituir el tamoxifeno por ácido zoledrónico intravenoso semestral en monoterapia exclusiva para evitar los efectos adversos ginecológicos del tamoxifeno.

- **Explicación clínica:** Los bifosfonatos no sustituyen al tratamiento endocrino con tamoxifeno, el cual es el fármaco con demostrada reducción de mortalidad en premenopáusicas con receptores de estrógeno positivos.
- **Pista:** *El tamoxifeno es el tratamiento endocrino estándar que reduce la mortalidad en premenopáusicas.*

#### Opción B ❌ [DISTRACTOR]

Indicar denosumab 60 mg subcutáneo cada 6 meses como alternativa biológica para erradicar células tumorales latentes en médula ósea.

- **Explicación clínica:** Denosumab no está disponible en la canasta básica pública en recursos limitados y no demostró beneficio antitumoral adyuvante en premenopáusicas de bajo riesgo.
- **Pista:** *Denosumab no está indicado con propósito antitumoral en adyuvancia ni disponible en recursos limitados.*

#### Opción C ❌ [DISTRACTOR]

Prescribir ácido zoledrónico 4 mg IV cada 6 meses durante 3 años de forma rutinaria porque el beneficio de supervivencia es universal e independiente del estado hormonal ovárico.

- **Explicación clínica:** Es incorrecto afirmar que el beneficio es universal; en mujeres premenopáusicas con función ovárica activa, EBCTCG confirmó ausencia de beneficio antitumoral de los bifosfonatos.
- **Pista:** *El metaanálisis de EBCTCG evidenció una interacción crítica con el estado menopáusico.*

#### Opción D ✅ **[CORRECTA]**

No indicar ácido zoledrónico ni otros bifosfonatos con finalidad antitumoral, dado que en mujeres premenopáusicas con función ovárica conservada los bifosfonatos no demostraron reducción de recurrencia ni beneficio en supervivencia.

- **Explicación clínica:** El metaanálisis de EBCTCG analizó exhaustivamente a mujeres premenopáusicas sin supresión ovárica y concluyó formalmente que el tratamiento con bifosfonatos no tuvo ningún efecto aparente sobre ningún desenlace oncológico (recurrencia, recurrencia a distancia o mortalidad). Además, en premenopáusicas el tamoxifeno protege la densidad mineral ósea.
- **Pista:** *Revisa los hallazgos del metaanálisis EBCTCG específicamente en el subgrupo de mujeres premenopáusicas.*

#### Opción E ❌ [DISTRACTOR]

Administrar ácido zoledrónico 4 mg IV mensual durante los primeros 6 meses de tamoxifeno para acelerar el efecto antiproliferativo mamario.

- **Explicación clínica:** La pauta mensual es propia del tratamiento de metástasis óseas establecidas con alto riesgo de eventos esqueléticos, no teniendo cabida en adyuvancia y exponiendo innecesariamente a osteonecrosis mandibular.
- **Pista:** *Los bifosfonatos carecen de indicación de dosis mensuales intensivas en adyuvancia y conllevan toxicidad grave.*

### Justificación Clínica Global (Rationale)

El metaanálisis colaborativo del EBCTCG de datos individuales de 18,766 mujeres en ensayos de bifosfonatos adyuvantes estableció de manera inequívoca que el beneficio antitumoral de estos fármacos depende críticamente del estado menopáusico de la paciente. Mientras que en mujeres posmenopáusicas el tratamiento redujo de forma altamente significativa la recurrencia ósea (RR 0.72; 2p=0.0002) y la mortalidad por cáncer de mama (RR 0.82; 2p=0.002), en mujeres premenopáusicas con función ovárica conservada el tratamiento no tuvo ningún efecto aparente sobre la recurrencia ni la supervivencia. En una paciente premenopáusica con tumor luminal A de bajo riesgo tratada con tamoxifeno en monoterapia (sin supresión ovárica), el ácido zoledrónico está desaconsejado con propósito oncológico, pues expone a riesgos de toxicidad (osteonecrosis de mandíbula, deterioro renal, síndrome pseudogripal) sin aportar beneficio clínico demostrado.

### Controles de Verificación del Pipeline (`verification_checks`)

| Control (`check_name`) | Severidad | Resultado | Detalle |
|---|---|---|---|
| `no_legacy_tier_mentions` | `block` | ✅ PASÓ | `{"matches":[]}` |
| `vignette_rationale_coherence` | `block` | ✅ PASÓ | `{}` |
| `tier_drugs_available` | `warn` | ✅ PASÓ | `{"tier":3,"warning":"La opción correcta no especifica el campo 'drugs_used' (pieza heredada sin drugs_used)."}` |
| `molecular_subtypes_match` | `block` | ✅ PASÓ | `{"profile":{"re_pct":95,"rp_pct":90,"ki67_pct":8,"her2_status":"negative"},"declared":["luminal_a"],"warnings":[],"class...` |
| `doi_exists` | `block` | ✅ PASÓ | `{"doi":"10.1016/s0140-6736(15)60908-4","crossrefWork":{"doi":"10.1016/S0140-6736(15)60908-4","year":2015,"title":"Adjuva...` |
| `doi_title_match` | `block` | ✅ PASÓ | `{"doi":"10.1016/s0140-6736(15)60908-4","citedTitle":"Adjuvant bisphosphonate treatment in early breast cancer: meta-anal...` |
| `pubmed_exists` | `block` | ✅ PASÓ | `{"doi":"10.1016/s0140-6736(15)60908-4","pmid":"26211824","hasAbstract":true}` |
| `trial_registered` | `warn` | ✅ PASÓ | `{"doi":"10.1016/s0140-6736(15)60908-4","registered":true}` |
| `numbers_match_abstract` | `block` | ✅ PASÓ | `{"citedDois":["10.1016/s0140-6736(15)60908-4","10.1056/nejmoa1803164"],"failuresCount":0,"missingNumbers":[]}` |
| `rationale_contains_doi` | `warn` | ✅ PASÓ | `{"rationaleHasDoi":false,"explanationsWithDoi":[]}` |
| `drugs_in_catalog` | `warn` | ✅ PASÓ | `{"publishedDrugsCount":0}` |
| `scenario_and_tier_in_stem` | `block` | ✅ PASÓ | `{"tier":3,"tierMismatch":false,"mentionsTier1":false,"mentionsTier3":true,"mentionsScenario":true,"validTierMention":tru...` |
| `explanation_polarity` | `block` | ✅ PASÓ | `{"totalErrors":0,"polarityErrors":[]}` |
| `one_correct_four_distractors` | `block` | ✅ PASÓ | `{"correctCount":1,"totalOptions":5,"hasValidLetters":true,"allHaveExplanation":true}` |
| `near_duplicate` | `block` | ✅ PASÓ | `{"threshold":0.85,"duplicateOfId":null,"maxSimilarity":0,"duplicateReason":""}` |
| `same_conduct_sibling` | `warn` | ✅ PASÓ | `{"tier":3,"drugs":[],"siblingId":null,"hasSameConduct":false}` |
| `answer_position_balance` | `block` | ✅ PASÓ | `{"total":139,"letterCounts":{"A":45,"B":25,"C":20,"D":35,"E":14},"dominantLetter":"A","zeroCountLetters":[],"dominantPer...` |
| `text_integrity` | `block` | ✅ PASÓ | `{}` |
| `schema_valid` | `block` | ✅ PASÓ | `{"tier":3,"hasStem":true,"hasRationale":true}` |

---

## Caso 5: Evaluación odontológica previa al inicio de ácido zoledrónico adyuvante: Manejo de cirugía dental programada

- **ID:** `3235f4a6-724b-4521-ba47-1269c895c07f`
- **Entorno (`tier`):** Tier 1 (Recursos óptimos)
- **Competencia:** `treatment_selection` | **Dificultad:** 2/3
- **Estado en BD:** `auto_verified` (Versión: v1)
- **Subtipos Moleculares:** `["luminal_a"]`
- **Guía de Referencia:** ASCO / MASCC / EORTC Medication-Related Osteonecrosis of the Jaw Guideline: Sec 3.1

### Viñeta Clínica

Mujer de 62 años, posmenopáusica, intervenida por carcinoma ductal invasivo de mama izquierda estadio pT2 pN1a (2.7 cm, 2 ganglios axilares positivos), RE 90%, RP 80%, HER2 negativo (IHC 1+), Ki-67 del 19%. Tras finalizar quimioterapia adyuvante, es evaluada para iniciar anastrozol y ácido zoledrónico adyuvante 4 mg semestral para reducción de recidiva esquelética. Durante el interrogatorio dirigido previo al inicio, la paciente refiere dolor dental severo en segundo molar inferior derecho; la ortopantomografía revela un absceso periapical con indicación odontológica urgente de extracción dental quirúrgica e implante óseo alveolar programada para la próxima semana. Los análisis de laboratorio muestran creatinina de 0.8 mg/dL y calcio sérico de 9.4 mg/dL. La paciente dispone de cobertura integral en clínica oncológica privada. Contexto: Recursos óptimos.

**Datos estructurados de la viñeta:**
- **Edad:** 62 años (posmenopáusica)
- **Estadio patológico:** pT2 pN1a (2.7 cm, 2/4 ganglios axilares positivos)
- **Biomarcadores:** RE 90%, RP 80%, HER2 1+, Ki-67 19%
- **Condición dental activa:** Absceso periapical con extracción quirúrgica de molar programada
- **Laboratorio basal:** Creatinina 0.8 mg/dL, Calcio sérico 9.4 mg/dL

### Pregunta (Stem)

**¿Cuál es la conducta correcta respecto al inicio del tratamiento hormonal y del ácido zoledrónico adyuvante?**

### Opciones de Respuesta

#### Opción A ❌ [DISTRACTOR]

Administrar la primera infusión de ácido zoledrónico 4 mg de inmediato antes de la cirugía dental para fortalecer el lecho óseo mandibular alveolar.

- **Explicación clínica:** Administrar ácido zoledrónico antes o durante una extracción dental quirúrgica eleva exponencialmente el riesgo de osteonecrosis de mandíbula por alteración de la remodelación y vascularización local.
- **Pista:** *La presencia de bifosfonatos sistémicos durante un traumatismo óseo alveolar mayor es el principal factor desencadenante de osteonecrosis mandibular.*

#### Opción B ❌ [DISTRACTOR]

Administrar ácido zoledrónico a mitad de dosis (2 mg) en infusión rápida junto con profilaxis antibiótica con amoxicilina el mismo día de la intervención bucal.

- **Explicación clínica:** Reducir empíricamente la dosis no previene la osteonecrosis mandibular y subdosifica el fármaco; la conducta avalada es posponer el fármaco hasta la cicatrización tisular completa.
- **Pista:** *Reducir la dosis a la mitad no previene la osteonecrosis ante procedimientos orales invasivos no cicatrizados.*

#### Opción C ❌ [DISTRACTOR]

Sustituir el ácido zoledrónico por denosumab 120 mg subcutáneo el día de la extracción dental asumiendo que los anticuerpos monoclonales no afectan el tejido mandibular.

- **Explicación clínica:** Denosumab produce tasas de osteonecrosis mandibular similares o superiores a los bifosfonatos ante extracciones invasivas (5% en D-CARE); además, la dosis de 120 mg no está indicada en adyuvancia.
- **Pista:** *Denosumab comparte el mecanismo de inhibición osteoclástica y presenta riesgo equiparable o superior de osteonecrosis mandibular en procedimientos invasivos.*

#### Opción D ✅ **[CORRECTA]**

Iniciar anastrozol 1 mg/día vía oral de inmediato, pero diferir el inicio del ácido zoledrónico hasta que se complete la cirugía dental y se verifique la cicatrización mucosa completa de la herida alveolar (típicamente 4 a 6 semanas).

- **Explicación clínica:** Es la conducta médica preventiva estándar según guías internacionales. El tratamiento endocrino con anastrozol no interfiere con la cicatrización ósea ni dental y debe iniciarse puntualmente. Por el contrario, el ácido zoledrónico debe posponerse hasta que la extracción se haya completado y la mucosa gingival haya cicatrizado por completo, confirmando además función renal y calcemia basales normales.
- **Pista:** *La evaluación odontológica preventiva y el retraso del bifosfonato hasta el cierre mucoso previene la osteonecrosis de mandíbula sin comprometer la eficacia endocrina.*

#### Opción E ❌ [DISTRACTOR]

Suspender indefinidamente tanto el anastrozol como el ácido zoledrónico por contraindicación absoluta odontológica para toda terapia oncológica.

- **Explicación clínica:** El inhibidor de aromatasa anastrozol no presenta toxicidad ósea alveolar ni riesgo de osteonecrosis mandibular, por lo que su suspensión privaría injustificadamente a la paciente de su pilar curativo.
- **Pista:** *La patología dental no contraindica el tratamiento endocrino adyuvante curativo.*

### Justificación Clínica Global (Rationale)

La osteonecrosis de los maxilares relacionada con medicamentos (MRONJ) es una complicación infrecuente pero grave asociada a bifosfonatos y denosumab. En el contexto de adyuvancia oncológica, las guías clínicas internacionales (ESMO, ASCO, MASCC) enfatizan un paquete obligatorio de medidas de seguridad antes de iniciar ácido zoledrónico: 1) Examen odontológico completo con tratamiento profiláctico de piezas dentales comprometidas, recomendando posponer el inicio del bifosfonato hasta la reepitelización y cicatrización completa de la mucosa alveolar (habitualmente 4 a 6 semanas tras la cirugía extractiva); 2) Determinación de función renal basal (aclaramiento de creatinina) y ajuste posológico si procede; 3) Determinación de calcio sérico y corrección previa de eventuales hipocalcemias, asociando suplementación diaria con calcio y vitamina D. El inicio del inhibidor de aromatasa (anastrozol 1 mg/día) no debe retrasarse, ya que su mecanismo hormonal no entorpece la reparación tisular periodontal.

### Controles de Verificación del Pipeline (`verification_checks`)

| Control (`check_name`) | Severidad | Resultado | Detalle |
|---|---|---|---|
| `near_duplicate` | `block` | ✅ PASÓ | `{"threshold":0.85,"duplicateOfId":null,"maxSimilarity":0,"duplicateReason":""}` |
| `drugs_in_catalog` | `warn` | ✅ PASÓ | `{"publishedDrugsCount":0}` |
| `rationale_contains_doi` | `warn` | ✅ PASÓ | `{"rationaleHasDoi":false,"explanationsWithDoi":[]}` |
| `numbers_match_abstract` | `block` | ✅ PASÓ | `{"citedDois":["10.1016/s0140-6736(15)60908-4"],"failuresCount":0,"missingNumbers":[]}` |
| `trial_registered` | `warn` | ✅ PASÓ | `{"doi":"10.1016/s0140-6736(15)60908-4","registered":true}` |
| `pubmed_exists` | `block` | ✅ PASÓ | `{"doi":"10.1016/s0140-6736(15)60908-4","pmid":"26211824","hasAbstract":true}` |
| `doi_title_match` | `block` | ✅ PASÓ | `{"doi":"10.1016/s0140-6736(15)60908-4","citedTitle":"Adjuvant bisphosphonate treatment in early breast cancer: meta-anal...` |
| `doi_exists` | `block` | ✅ PASÓ | `{"doi":"10.1016/s0140-6736(15)60908-4","crossrefWork":{"doi":"10.1016/S0140-6736(15)60908-4","year":2015,"title":"Adjuva...` |
| `molecular_subtypes_match` | `block` | ✅ PASÓ | `{"profile":{"re_pct":90,"rp_pct":80,"ki67_pct":19,"her2_status":"negative"},"declared":["luminal_a"],"warnings":[],"clas...` |
| `tier_drugs_available` | `warn` | ✅ PASÓ | `{"tier":1,"warning":"La opción correcta no especifica el campo 'drugs_used' (pieza heredada sin drugs_used)."}` |
| `vignette_rationale_coherence` | `block` | ✅ PASÓ | `{}` |
| `no_legacy_tier_mentions` | `block` | ✅ PASÓ | `{"matches":[]}` |
| `scenario_and_tier_in_stem` | `block` | ✅ PASÓ | `{"tier":1,"tierMismatch":false,"mentionsTier1":true,"mentionsTier3":false,"mentionsScenario":true,"validTierMention":tru...` |
| `explanation_polarity` | `block` | ✅ PASÓ | `{"totalErrors":0,"polarityErrors":[]}` |
| `one_correct_four_distractors` | `block` | ✅ PASÓ | `{"correctCount":1,"totalOptions":5,"hasValidLetters":true,"allHaveExplanation":true}` |
| `schema_valid` | `block` | ✅ PASÓ | `{"tier":1,"hasStem":true,"hasRationale":true}` |
| `text_integrity` | `block` | ✅ PASÓ | `{}` |
| `answer_position_balance` | `block` | ✅ PASÓ | `{"total":139,"letterCounts":{"A":45,"B":25,"C":20,"D":35,"E":14},"dominantLetter":"A","zeroCountLetters":[],"dominantPer...` |
| `same_conduct_sibling` | `warn` | ✅ PASÓ | `{"tier":1,"drugs":[],"siblingId":null,"hasSameConduct":false}` |

---

## Caso 6: Manejo diagnóstico y terapéutico de osteonecrosis de mandíbula secundaria a ácido zoledrónico

- **ID:** `f845c10b-580c-476f-bc4d-436fb4929803`
- **Entorno (`tier`):** Tier 3 (Recursos limitados)
- **Competencia:** `toxicity_management` | **Dificultad:** 2/3
- **Estado en BD:** `auto_verified` (Versión: v1)
- **Subtipos Moleculares:** `["luminal_b_her2neg"]`
- **Guía de Referencia:** MASCC / ISOO / ESMO Clinical Practice Guideline on Medication-Related Osteonecrosis of the Jaw: Sec 4.2

### Viñeta Clínica

Mujer de 59 años, posmenopáusica, en tratamiento adyuvante por cáncer de mama RH+/HER2− de alto riesgo (pT2 pN1a) con letrozol 2.5 mg diarios y ácido zoledrónico 4 mg intravenoso cada 6 meses (ha completado 3 infusiones semestrales durante 18 meses). Consulta por dolor persistente, inflamación y molestia a la masticación en hemimandíbula derecha de 6 semanas de evolución. Al examen físico orofaríngeo se visualiza un área circunscrita de 7 mm de hueso mandibular expuesto, blanquecino y no vascularizado, con leve eritema perilesional en la cresta alveolar molar inferior derecha, sin antecedentes de radioterapia en cabeza y cuello. Los estudios analíticos muestran función renal y electrolitos normales. Se atiende en un centro oncológico de la red pública. Contexto: Recursos limitados.

**Datos estructurados de la viñeta:**
- **Edad:** 59 años (posmenopáusica)
- **Tratamiento activo:** Letrozol 2.5 mg/d + Ácido zoledrónico 4 mg IV c/6m (3 dosis recibidas)
- **Tiempo de exposición a bifosfonato:** 18 meses
- **Hallazgo clínico:** Hueso expuesto necrótico de 7 mm en mandíbula por > 6 semanas
- **Antecedente de radioterapia de cabeza/cuello:** Negativo

### Pregunta (Stem)

**¿Cuál es la conducta terapéutica inmediata más adecuada ante este cuadro clínico?**

### Opciones de Respuesta

#### Opción A ❌ [DISTRACTOR]

Sustituir el ácido zoledrónico por denosumab 60 mg subcutáneo para revertir la toxicidad maxilar del bifosfonato.

- **Explicación clínica:** Denosumab también causa osteonecrosis mandibular; sustituir un antiresortivo por otro mantendría la inhibición osteoclástica y perpetuaría el defecto necrótico.
- **Pista:** *Denosumab comparte el mismo perfil de toxicidad osteonecrótica sobre el hueso maxilar.*

#### Opción B ✅ **[CORRECTA]**

Suspender el ácido zoledrónico de inmediato, mantener el tratamiento endocrino con letrozol, remitir a cirugía maxilofacial/odontología y pautar manejo conservador con enjuagues de clorhexidina al 0.12% y analgesia o antibióticos si hay signos infecciosos.

- **Explicación clínica:** El cuadro cumple los tres criterios diagnósticos de MRONJ (hueso expuesto en región maxilofacial por > 8 semanas, exposición previa a antiresortivos y ausencia de radioterapia previa). La conducta estándar consiste en suspender el ácido zoledrónico, mantener el letrozol oral (que no tiene toxicidad maxilar), interconsultar a cirugía maxilofacial e iniciar tratamiento médico conservador con clorhexidina tópica y antibioterapia dirigida si sobreviene infección secundaria.
- **Pista:** *El diagnóstico cumple criterios de osteonecrosis de mandíbula por medicación; la suspensión del antiresortivo y el manejo conservador no invasivo son el estándar.*

#### Opción C ❌ [DISTRACTOR]

Continuar las infusiones semestrales de ácido zoledrónico a dosis habitual para evitar la reactivación tumoral, añadiendo analgésicos antiinflamatorios de rescate.

- **Explicación clínica:** Continuar administrando el bifosfonato cuando existe hueso expuesto necrótico empeora la lesión alveolar y puede conducir a fracturas mandibulares patológicas o fístulas cutáneas.
- **Pista:** *La persistencia del agente antiresortivo perpetúa la inhibición de la remodelación ósea e impide la cicatrización del defecto.*

#### Opción D ❌ [DISTRACTOR]

Suspender inmediatamente el letrozol y el ácido zoledrónico, asumiendo que ambos fármacos causaron conjuntamente la necrosis ósea.

- **Explicación clínica:** El letrozol no causa osteonecrosis mandibular y suspenderlo compromete gravemente el control oncológico adyuvante de la paciente.
- **Pista:** *Los inhibidores de aromatasa no son agentes etiológicos de necrosis avascular de mandíbula.*

#### Opción E ❌ [DISTRACTOR]

Practicar de urgencia en consulta una resección mandibular segmentaria amplia con legrado óseo profundo antes de remitir a especialista.

- **Explicación clínica:** El desbridamiento agresivo temprano no especializado está desaconsejado, recomendándose medidas conservadoras atraumáticas en estadios tempranos (estadio 1 o 2).
- **Pista:** *Las intervenciones quirúrgicas óseas agresivas y desbridamientos no planificados en fase aguda suelen agravar la extensión de la necrosis.*

### Justificación Clínica Global (Rationale)

La paciente presenta los criterios diagnósticos consensuados de osteonecrosis de los maxilares relacionada con medicamentos (MRONJ): 1) Presencia de hueso expuesto o que puede sondarse a través de una fístula intraoral o extraoral en la región maxilofacial que persiste por más de 6 a 8 semanas; 2) Tratamiento actual o previo con agentes antiresortivos (ácido zoledrónico); y 3) Ausencia de antecedentes de radioterapia en los maxilares o enfermedad metastásica ósea mandibular. Ante el diagnóstico de MRONJ estadio 1-2, la conducta protocolizada según los consensos de ESMO/MASCC/AAOMS comprende: suspensión inmediata del fármaco causante (ácido zoledrónico), interconsulta formal a cirugía maxilofacial, inicio de colutorios antibacterianos con clorhexidina al 0.12% dos a tres veces al día, antibioterapia oral (amoxicilina/clavulánico o clindamicina) en caso de sobreinfección o dolor, y control sintomático, preservando intacto el tratamiento hormonal adyuvante con letrozol.

### Controles de Verificación del Pipeline (`verification_checks`)

| Control (`check_name`) | Severidad | Resultado | Detalle |
|---|---|---|---|
| `explanation_polarity` | `block` | ✅ PASÓ | `{"totalErrors":0,"polarityErrors":[]}` |
| `scenario_and_tier_in_stem` | `block` | ✅ PASÓ | `{"tier":3,"tierMismatch":false,"mentionsTier1":false,"mentionsTier3":true,"mentionsScenario":true,"validTierMention":tru...` |
| `no_legacy_tier_mentions` | `block` | ✅ PASÓ | `{"matches":[]}` |
| `vignette_rationale_coherence` | `block` | ✅ PASÓ | `{}` |
| `tier_drugs_available` | `warn` | ✅ PASÓ | `{"tier":3,"warning":"La opción correcta no especifica el campo 'drugs_used' (pieza heredada sin drugs_used)."}` |
| `molecular_subtypes_match` | `block` | ✅ PASÓ | `{"profile":{"re_pct":100,"rp_pct":null,"ki67_pct":null,"her2_status":null},"declared":["luminal_b_her2neg"],"warnings":[...` |
| `doi_exists` | `block` | ✅ PASÓ | `{"doi":"10.1016/s0140-6736(15)60908-4","crossrefWork":{"doi":"10.1016/S0140-6736(15)60908-4","year":2015,"title":"Adjuva...` |
| `doi_title_match` | `block` | ✅ PASÓ | `{"doi":"10.1016/s0140-6736(15)60908-4","citedTitle":"Adjuvant bisphosphonate treatment in early breast cancer: meta-anal...` |
| `pubmed_exists` | `block` | ✅ PASÓ | `{"doi":"10.1016/s0140-6736(15)60908-4","pmid":"26211824","hasAbstract":true}` |
| `trial_registered` | `warn` | ✅ PASÓ | `{"doi":"10.1016/s0140-6736(15)60908-4","registered":true}` |
| `numbers_match_abstract` | `block` | ✅ PASÓ | `{"citedDois":["10.1016/s0140-6736(15)60908-4"],"failuresCount":0,"missingNumbers":[]}` |
| `rationale_contains_doi` | `warn` | ✅ PASÓ | `{"rationaleHasDoi":false,"explanationsWithDoi":[]}` |
| `text_integrity` | `block` | ✅ PASÓ | `{}` |
| `answer_position_balance` | `block` | ✅ PASÓ | `{"total":139,"letterCounts":{"A":45,"B":25,"C":20,"D":35,"E":14},"dominantLetter":"A","zeroCountLetters":[],"dominantPer...` |
| `same_conduct_sibling` | `warn` | ✅ PASÓ | `{"tier":3,"drugs":[],"siblingId":null,"hasSameConduct":false}` |
| `near_duplicate` | `block` | ✅ PASÓ | `{"threshold":0.85,"duplicateOfId":null,"maxSimilarity":0,"duplicateReason":""}` |
| `drugs_in_catalog` | `warn` | ✅ PASÓ | `{"publishedDrugsCount":0}` |
| `schema_valid` | `block` | ✅ PASÓ | `{"tier":3,"hasStem":true,"hasRationale":true}` |
| `one_correct_four_distractors` | `block` | ✅ PASÓ | `{"correctCount":1,"totalOptions":5,"hasValidLetters":true,"allHaveExplanation":true}` |

---

## Caso 7: Evidencia diferencial de denosumab en adyuvancia: Dosificación de 60 mg (ABCSG-18) frente a 120 mg (D-CARE)

- **ID:** `8f70431a-e0fe-44c3-bb46-501a2dce210e`
- **Entorno (`tier`):** Tier 1 (Recursos óptimos)
- **Competencia:** `treatment_selection` | **Dificultad:** 2/3
- **Estado en BD:** `auto_verified` (Versión: v1)
- **Subtipos Moleculares:** `["luminal_a","luminal_b_her2neg"]`
- **Guía de Referencia:** ESMO Clinical Practice Guideline on Bone Health in Cancer 2020: Sec 3.2

### Viñeta Clínica

En una sesión de actualización clínica del departamento de oncología médica, se discute el empleo de denosumab como agente modificador óseo en pacientes con cáncer de mama temprano con receptores hormonales positivos en tratamiento adyuvante. El comité analiza las diferencias en el diseño metodológico, regímenes de dosificación y desenlaces de eficacia y seguridad entre el ensayo ABCSG-18 (denosumab 60 mg subcutáneo semestral frente a placebo en pacientes tratadas con inhibidores de aromatasa) y el ensayo fase 3 D-CARE (denosumab 120 mg subcutáneo intensivo frente a placebo en estadios II-III tempranos). Se solicita al residente de oncología definir la pauta aprobada y el objetivo clínico respaldado por la evidencia en adyuvancia para la práctica en centros con disponibilidad tecnológica plena. Contexto: Recursos óptimos.

**Datos estructurados de la viñeta:**
- **Población en debate:** Cáncer de mama temprano RH+/HER2− en tratamiento adyuvante con IA
- **Ensayo ABCSG-18 (N=3420):** Denosumab 60 mg SC semestral vs Placebo (objetivo: primera fractura clínica)
- **Ensayo D-CARE (N=4509):** Denosumab 120 mg SC cada 3-4 sem / c/12 sem vs Placebo (objetivo: BMFS)
- **Incidencia ONJ en D-CARE:** 5% (122 pacientes) en brazo denosumab vs < 1% en placebo

### Pregunta (Stem)

**¿Cuál es la conclusión correcta y respaldada por los datos de los ensayos clínicos sobre el uso de denosumab en adyuvancia?**

### Opciones de Respuesta

#### Opción A ✅ **[CORRECTA]**

Denosumab 60 mg SC cada 6 meses está indicado para reducir fracturas clínicas y preservar la masa ósea en posmenopáusicas tratadas con inhibidores de aromatasa (ABCSG-18); por el contrario, la dosis de 120 mg no demostró beneficio antitumoral ni en metástasis óseas (D-CARE) y aumentó marcadamente la osteonecrosis mandibular.

- **Explicación clínica:** Es la conclusión científicamente rigurosa. En ABCSG-18, denosumab 60 mg semestral redujo a la mitad el tiempo hasta la primera fractura clínica frente a placebo (HR 0.50; IC 95% 0.39-0.65; p<0.0001; 92 vs 176 fracturas) sin casos de ONJ. En contraste, D-CARE evaluó denosumab 120 mg buscando efecto antitumoral sobre metástasis óseas y fue negativo (HR 0.97; p=0.70), generando además un 5% de ONJ confirmada.
- **Pista:** *ABCSG-18 demostró reducción de fracturas clínicas a la mitad (HR 0.50), mientras que D-CARE con 120 mg fue negativo para supervivencia ósea.*

#### Opción B ❌ [DISTRACTOR]

Denosumab 60 mg SC carece de eficacia esquelética en pacientes con T-score basal superior a -1.0, restringiéndose su uso a osteoporosis densitométrica severa.

- **Explicación clínica:** En el análisis de subgrupos preplanificado de ABCSG-18, la reducción de fracturas fue plenamente consistente tanto en pacientes con T-score ≥ -1.0 (HR 0.44; p<0.0001) como en < -1.0 (HR 0.57; p=0.002).
- **Pista:** *En ABCSG-18, el beneficio en fracturas fue similar en pacientes con T-score ≥ -1.0 y en aquellas con T-score < -1.0.*

#### Opción C ❌ [DISTRACTOR]

Ambos esquemas (60 mg semestral y 120 mg intensivo) demostraron beneficios idénticos en la reducción de metástasis a distancia y mortalidad global en cáncer de mama precoz.

- **Explicación clínica:** Ni ABCSG-18 ni D-CARE demostraron reducción estadísticamente concluyente de la mortalidad global que permita catalogar a denosumab como antitumoral adyuvante.
- **Pista:** *Ningún ensayo de denosumab ha demostrado reducción consistente en la mortalidad por cáncer de mama comparable a los bifosfonatos en EBCTCG.*

#### Opción D ❌ [DISTRACTOR]

Denosumab debe prescribirse a 120 mg semestral durante 10 años continuos sin requerir suplementación de calcio ni vitamina D.

- **Explicación clínica:** Esa pauta no existe en la práctica clínica y omitir calcio y vitamina D expone a hipocalcemia severa bajo inhibición de RANKL.
- **Pista:** *La dosis de 120 mg semestral no existe en las guías y la suplementación de calcio y vitamina D es obligatoria para prevenir hipocalcemia.*

#### Opción E ❌ [DISTRACTOR]

Denosumab 120 mg SC cada 3 a 4 semanas es el régimen de elección para prevenir metástasis óseas y mejorar la supervivencia libre de enfermedad invasiva en estadios tempranos de alto riesgo.

- **Explicación clínica:** En el ensayo D-CARE (N=4509), denosumab 120 mg no mejoró la supervivencia libre de metástasis óseas (HR 0.97; IC 95% 0.82-1.14; p=0.70) y causó un 5% de osteonecrosis mandibular.
- **Pista:** *Revisa los resultados del objetivo primario en el ensayo D-CARE publicado en Lancet Oncology.*

### Justificación Clínica Global (Rationale)

La evidencia de denosumab en cáncer de mama adyuvante se bifurca en dos ensayos cardinales con objetivos y dosis divergentes: 1) Ensayo ABCSG-18 (Lancet 2015, N=3420): aleatorizó a mujeres posmenopáusicas tratadas con inhibidores de aromatasa a denosumab 60 mg SC cada 6 meses frente a placebo. El desenlace primario demostró un retraso significativo en el tiempo hasta la primera fractura clínica con denosumab (HR 0.50; 95% CI 0.39-0.65; p<0.0001; 92 fracturas en denosumab vs 176 en placebo), observándose eficacia tanto en pacientes con T-score ≥ -1.0 (HR 0.44) como < -1.0 (HR 0.57), sin registrarse casos de osteonecrosis de mandíbula. Por su parte, el 2) Ensayo D-CARE (Lancet Oncology 2020, N=4509): evaluó denosumab a dosis oncológica intensiva de 120 mg SC cada 3 a 4 semanas durante la quimioterapia y luego cada 12 semanas hasta completar 5 años frente a placebo en estadios II-III para evaluar la supervivencia libre de metástasis óseas. El objetivo primario no mostró diferencias significativas (HR 0.97; 95% CI 0.82-1.14; p=0.70) y causó osteonecrosis de mandíbula adjudicada en 122 (5%) pacientes vs 4 (<1%) en placebo. Así, denosumab solo está respaldado a 60 mg semestral para salud ósea, y no a 120 mg como terapia antineoplásica.

### Controles de Verificación del Pipeline (`verification_checks`)

| Control (`check_name`) | Severidad | Resultado | Detalle |
|---|---|---|---|
| `text_integrity` | `block` | ✅ PASÓ | `{}` |
| `answer_position_balance` | `block` | ✅ PASÓ | `{"total":139,"letterCounts":{"A":45,"B":25,"C":20,"D":35,"E":14},"dominantLetter":"A","zeroCountLetters":[],"dominantPer...` |
| `same_conduct_sibling` | `warn` | ✅ PASÓ | `{"tier":1,"drugs":[],"siblingId":null,"hasSameConduct":false}` |
| `near_duplicate` | `block` | ✅ PASÓ | `{"threshold":0.85,"duplicateOfId":null,"maxSimilarity":0,"duplicateReason":""}` |
| `drugs_in_catalog` | `warn` | ✅ PASÓ | `{"publishedDrugsCount":0}` |
| `rationale_contains_doi` | `warn` | ✅ PASÓ | `{"rationaleHasDoi":false,"explanationsWithDoi":[]}` |
| `numbers_match_abstract` | `block` | ✅ PASÓ | `{"citedDois":["10.1016/s0140-6736(15)60995-3","10.1016/s1470-2045(19)30687-4"],"failuresCount":0,"missingNumbers":[]}` |
| `trial_registered` | `warn` | ✅ PASÓ | `{"doi":"10.1016/s1470-2045(19)30687-4","registered":true}` |
| `pubmed_exists` | `block` | ✅ PASÓ | `{"doi":"10.1016/s1470-2045(19)30687-4","pmid":"31806543","hasAbstract":true}` |
| `doi_title_match` | `block` | ✅ PASÓ | `{"doi":"10.1016/s1470-2045(19)30687-4","citedTitle":"Adjuvant denosumab in early breast cancer (D-CARE): an internationa...` |
| `doi_exists` | `block` | ✅ PASÓ | `{"doi":"10.1016/s1470-2045(19)30687-4","crossrefWork":{"doi":"10.1016/s1470-2045(19)30687-4","year":2020,"title":"Adjuva...` |
| `molecular_subtypes_match` | `block` | ✅ PASÓ | `{"profile":{"re_pct":100,"rp_pct":null,"ki67_pct":null,"her2_status":null},"declared":["luminal_a","luminal_b_her2neg"],...` |
| `tier_drugs_available` | `warn` | ✅ PASÓ | `{"tier":1,"warning":"La opción correcta no especifica el campo 'drugs_used' (pieza heredada sin drugs_used)."}` |
| `vignette_rationale_coherence` | `block` | ✅ PASÓ | `{}` |
| `no_legacy_tier_mentions` | `block` | ✅ PASÓ | `{"matches":[]}` |
| `scenario_and_tier_in_stem` | `block` | ✅ PASÓ | `{"tier":1,"tierMismatch":false,"mentionsTier1":true,"mentionsTier3":false,"mentionsScenario":true,"validTierMention":tru...` |
| `explanation_polarity` | `block` | ✅ PASÓ | `{"totalErrors":0,"polarityErrors":[]}` |
| `one_correct_four_distractors` | `block` | ✅ PASÓ | `{"correctCount":1,"totalOptions":5,"hasValidLetters":true,"allHaveExplanation":true}` |
| `schema_valid` | `block` | ✅ PASÓ | `{"tier":1,"hasStem":true,"hasRationale":true}` |

---

## Caso 8: Transición a bifosfonato tras la interrupción de denosumab para prevención del efecto rebote de fracturas vertebrales

- **ID:** `9b8191ae-9218-4a8b-b703-5ca2298d30c7`
- **Entorno (`tier`):** Tier 1 (Recursos óptimos)
- **Competencia:** `treatment_selection` | **Dificultad:** 2/3
- **Estado en BD:** `auto_verified` (Versión: v1)
- **Subtipos Moleculares:** `["luminal_a"]`
- **Guía de Referencia:** ESMO Clinical Practice Guideline on Bone Health in Cancer 2020: Sec 3.4 / ASCO Guideline 2022

### Viñeta Clínica

Mujer de 64 años, posmenopáusica, diagnosticada hace 3 años de cáncer de mama luminal A temprano pT1c pN0. Ha completado 3 años de terapia adyuvante con anastrozol 1 mg/día y denosumab 60 mg subcutáneo cada 6 meses indicado por osteoporosis inducida por inhibidores de aromatasa, conforme a la evidencia del ensayo ABCSG-18. La densitometría ósea de control muestra una mejoría significativa de la masa ósea (T-score en columna lumbar de -1.4, normalizado desde -2.7 basal), sin incidentes de fractura ni toxicidad relevante. Debido a la estabilización de los parámetros esqueléticos, se acuerda suspender el denosumab mientras la paciente continúa anastrozol hasta completar 5 años. Se atiende en un centro hospitalario con cobertura integral de salud. Contexto: Recursos óptimos.

**Datos estructurados de la viñeta:**
- **Edad:** 64 años (posmenopáusica)
- **Tratamiento recibido:** Anastrozol 1 mg/d + Denosumab 60 mg SC c/6m por 3 años
- **Evolución densitométrica:** T-score lumbar mejoró de -2.7 a -1.4
- **Plan terapéutico:** Suspensión de denosumab y continuación de anastrozol por 2 años más
- **Comorbilidades:** Sin fracturas previas, función renal normal

### Pregunta (Stem)

**¿Cuál es la recomendación médica indispensable al suspender el tratamiento con denosumab en esta paciente?**

### Opciones de Respuesta

#### Opción A ❌ [DISTRACTOR]

Suspender el denosumab sin prescribir ningún antiresortivo adicional, dado que el beneficio sobre la microarquitectura ósea persiste intacto durante varios años tras la interrupción.

- **Explicación clínica:** La suspensión de denosumab sin un bifosfonato de consolidación produce un efecto rebote con aumento masivo de los marcadores de resorción ósea y rápida pérdida de DMO, con riesgo elevado de fracturas vertebrales múltiples espontáneas.
- **Pista:** *A diferencia de los bifosfonatos, denosumab no se fija a la matriz hidroxiapatita y su cese desencadena un rápido aumento del recambio óseo.*

#### Opción B ❌ [DISTRACTOR]

Sustituir de inmediato el anastrozol por tamoxifeno en monoterapia como medida suficiente para sellar el hueso cortical.

- **Explicación clínica:** El tamoxifeno tiene un efecto antiresortivo modesto en posmenopáusicas que resulta totalmente insuficiente para contrarrestar el rebote severo del recambio óseo post-denosumab.
- **Pista:** *El tamoxifeno no neutraliza el fenómeno de hiperresorción osteoclástica masiva inducido por la retirada de denosumab.*

#### Opción C ❌ [DISTRACTOR]

Indicar reposo en cama estricto durante 3 meses y suspender cualquier suplementación de calcio y vitamina D.

- **Explicación clínica:** El reposo absoluto empeora la pérdida ósea por desuso y la suspensión de calcio/vitamina D desestabiliza la homeostasis cálcica.
- **Pista:** *El reposo en cama acelera la desmineralización ósea y suspender calcio empeora el balance mineral.*

#### Opción D ❌ [DISTRACTOR]

Aumentar la dosis de denosumab a 120 mg mensuales durante 6 meses como pauta de desescalamiento escalonado.

- **Explicación clínica:** Aumentar la dosis de denosumab a 120 mg mensuales es inapropiado y no previene el rebote al cesar definitivamente la molécula.
- **Pista:** *Incrementar la dosis de denosumab agravaría el fenómeno de rebote subsiguiente y aumentaría la toxicidad.*

#### Opción E ✅ **[CORRECTA]**

Programar una transición a un bifosfonato (como una infusión única de ácido zoledrónico 4 mg o un régimen de alendronato oral) a los 6 meses de la última dosis de denosumab para evitar el rebote del recambio óseo y las fracturas vertebrales.

- **Explicación clínica:** Debido a que denosumab es un inhibidor reversible de RANKL que no se almacena en el hueso, su suspensión provoca una activación osteoclástica rebote caracterizada por pérdida acelerada de la densidad mineral ósea y un riesgo aumentado de fracturas vertebrales clínicas múltiples. Las guías recomiendan pautar un bifosfonato (ej. infusión de ácido zoledrónico 4 mg) coincidiendo a los 6 meses de la última inyección de denosumab.
- **Pista:** *Las guías endocrinológicas y oncológicas exigen una consolidación obligatoria con bifosfonato para bloquear el pico osteoclástico post-denosumab.*

### Justificación Clínica Global (Rationale)

Denosumab es un anticuerpo monoclonal completamente humanizado dirigido contra RANKL que no se incorpora a la matriz ósea inorgánica (a diferencia de los bifosfonatos que se ligan a los cristales de hidroxiapatita). En consecuencia, cuando cesa su administración semestral (evaluada en ABCSG-18 para la protección esquelética frente a inhibidores de aromatasa), se produce una rápida pérdida del bloqueo sobre la osteoclastogénesis, desencadenando un marcado efecto rebote del recambio óseo a partir de los 6 a 9 meses de la última inyección. Este fenómeno cursa con elevación masiva de marcadores de resorción (CTX sérico), caída abrupta de la densidad mineral ósea ganada y un incremento alarmante del riesgo de fracturas vertebrales clínicas múltiples. Para prevenir este colapso esquelético, las guías clínicas de osteoporosis y oncología médica establecen de manera mandatoria la transición ('switch') a un bifosfonato antiresortivo (típicamente una infusión intravenosa de ácido zoledrónico 4 mg administrada a los 6 meses de la última dosis de denosumab, monitorizando CTX a los 6 y 12 meses) para fijar la ganancia de masa ósea y proteger la columna vertebral.

### Controles de Verificación del Pipeline (`verification_checks`)

| Control (`check_name`) | Severidad | Resultado | Detalle |
|---|---|---|---|
| `schema_valid` | `block` | ✅ PASÓ | `{"tier":1,"hasStem":true,"hasRationale":true}` |
| `one_correct_four_distractors` | `block` | ✅ PASÓ | `{"correctCount":1,"totalOptions":5,"hasValidLetters":true,"allHaveExplanation":true}` |
| `text_integrity` | `block` | ✅ PASÓ | `{}` |
| `explanation_polarity` | `block` | ✅ PASÓ | `{"totalErrors":0,"polarityErrors":[]}` |
| `scenario_and_tier_in_stem` | `block` | ✅ PASÓ | `{"tier":1,"tierMismatch":false,"mentionsTier1":true,"mentionsTier3":false,"mentionsScenario":true,"validTierMention":tru...` |
| `no_legacy_tier_mentions` | `block` | ✅ PASÓ | `{"matches":[]}` |
| `vignette_rationale_coherence` | `block` | ✅ PASÓ | `{}` |
| `tier_drugs_available` | `warn` | ✅ PASÓ | `{"tier":1,"warning":"La opción correcta no especifica el campo 'drugs_used' (pieza heredada sin drugs_used)."}` |
| `molecular_subtypes_match` | `block` | ✅ PASÓ | `{"profile":{"re_pct":null,"rp_pct":null,"ki67_pct":null,"her2_status":null},"declared":["luminal_a"],"warnings":["Estado...` |
| `doi_exists` | `block` | ✅ PASÓ | `{"doi":"10.1016/s0140-6736(15)60995-3","crossrefWork":{"doi":"10.1016/s0140-6736(15)60995-3","year":2015,"title":"Adjuva...` |
| `doi_title_match` | `block` | ✅ PASÓ | `{"doi":"10.1016/s0140-6736(15)60995-3","citedTitle":"Adjuvant denosumab in breast cancer (ABCSG-18): a multicentre, rand...` |
| `pubmed_exists` | `block` | ✅ PASÓ | `{"doi":"10.1016/s0140-6736(15)60995-3","pmid":"26040499","hasAbstract":true}` |
| `trial_registered` | `warn` | ✅ PASÓ | `{"doi":"10.1016/s0140-6736(15)60995-3","registered":true}` |
| `numbers_match_abstract` | `block` | ✅ PASÓ | `{"citedDois":["10.1016/s0140-6736(15)60995-3"],"failuresCount":0,"missingNumbers":[]}` |
| `rationale_contains_doi` | `warn` | ✅ PASÓ | `{"rationaleHasDoi":false,"explanationsWithDoi":[]}` |
| `drugs_in_catalog` | `warn` | ✅ PASÓ | `{"publishedDrugsCount":0}` |
| `near_duplicate` | `block` | ✅ PASÓ | `{"threshold":0.85,"duplicateOfId":null,"maxSimilarity":0,"duplicateReason":""}` |
| `answer_position_balance` | `block` | ✅ PASÓ | `{"total":139,"letterCounts":{"A":45,"B":25,"C":20,"D":35,"E":14},"dominantLetter":"A","zeroCountLetters":[],"dominantPer...` |
| `same_conduct_sibling` | `warn` | ✅ PASÓ | `{"tier":1,"drugs":[],"siblingId":null,"hasSameConduct":false}` |

---

