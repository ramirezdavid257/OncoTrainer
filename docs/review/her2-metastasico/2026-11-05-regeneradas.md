# Lote de Revisión · Regeneradas y Auto-Verificadas
**Fecha:** 2026-11-05 | **Escenario:** `her2-metastasico` | **Total piezas:** 4
**Estado:** `auto_verified` (pendientes de aprobación editorial del Dr. David Ramírez)

---

## 1. [CASO CLÍNICO] Manejo de progresión sistémica en carcinoma mamario HER2+ avanzado en recursos limitados con pago parcial — ID corto: `4c385a74`
- **UUID:** `4c385a74-e040-40ba-a9fe-f8311dadc8b7` | **Tipo:** `clinical_case` | **Tier:** 2 | **Competencia:** `treatment_selection`
- **Dificultad:** 2/3 | **Versión:** v3 | **Estado:** `auto_verified`
- **Guía clínica:** ESMO Clinical Practice Guideline Metastatic Breast Cancer 2024: Sec 3.3 / NCCN Breast Cancer v4.2026: BINV-18
- **Ensayos respaldados:** **DESTINY-Breast03** (10.1056/nejmoa2115022)

**Viñeta clínica:**
> Mujer de 51 años, premenopáusica, con carcinoma mamario metastásico HER2+ (IHC 3+, RE 0%, RP 0%), ECOG 1. Recibió tratamiento sistémico de primera línea con docetaxel más trastuzumab durante 9 meses, logrando estabilización tumoral. En estudios tomográficos de reevaluación se confirma progresión tumoral con nuevas lesiones pulmonares bilaterales asintomáticas. Es atendida en un hospital con recursos limitados con pago parcial.

**Pregunta:** ¿Cuál es la terapia sistémica subsecuente de elección disponible en este entorno asistencial?

**Opciones:**
- **[A]** Lapatinib oral (1250 mg/día) combinado con capecitabina oral (2000 mg/m²/día, días 1 a 14 cada 21 días). **(CORRECTA)**
  - *Justificación:* Es el régimen anti-HER2 estándar de segunda línea aprobado y financiable en recursos limitados con pago parcial.
- **[B]** Tucatinib oral combinado con trastuzumab y capecitabina.
  - *Justificación:* Tucatinib es un inhibidor de tirosina quinasa de alto costo disponible exclusivamente en acceso completo.
- **[C]** Trastuzumab deruxtecan (T-DXd) intravenoso a dosis de 5.4 mg/kg cada 21 días.
  - *Justificación:* T-DXd es el estándar preferido en guías internacionales según DESTINY-Breast03 pero no está financiado en recursos limitados con pago parcial.
- **[D]** Pertuzumab más trastuzumab y paclitaxel.
  - *Justificación:* Pertuzumab no está disponible en este nivel de recursos y su indicación primaria es en primera línea.
- **[E]** Suspender la terapia anti-HER2 e iniciar monoterapia con doxorrubicina liposomal.
  - *Justificación:* La interrupción del bloqueo HER2 en pacientes con progresión tumoral empeora sensiblemente los desenlaces clínicos.

**Justificación general:** En un entorno de recursos limitados con pago parcial, ante la progresión sistémica a primera línea con docetaxel y trastuzumab, la combinación de lapatinib oral (1250 mg/día) más capecitabina oral (2000 mg/m²/día, días 1 a 14 cada 21 días) es la mejor opción anti-HER2 disponible. En acceso completo, la terapia de elección con mayor nivel de evidencia es trastuzumab deruxtecan según el ensayo DESTINY-Breast03 (o combinaciones basadas en tucatinib como en HER2CLIMB), pero estos fármacos no están disponibles en este nivel de recursos.

**Checks de verificación:**
- ✅ `schema_valid`: OK
- ✅ `one_correct_four_distractors`: OK
- ✅ `explanation_polarity`: OK
- ✅ `scenario_and_tier_in_stem`: OK
- ✅ `no_legacy_tier_mentions`: OK
- ✅ `vignette_rationale_coherence`: OK
- ✅ `tier_drugs_available`: OK
- ✅ `molecular_subtypes_match`: OK
- ✅ `doi_exists`: OK
- ✅ `doi_title_match`: OK
- ✅ `pubmed_exists`: OK
- ✅ `trial_registered`: OK
- ✅ `numbers_match_abstract`: OK
- ✅ `rationale_contains_doi`: OK
- ✅ `drugs_in_catalog`: OK
- ✅ `near_duplicate`: OK
- ✅ `answer_position_balance`: OK
- ✅ `text_integrity`: OK

---

## 2. [CASO CLÍNICO] Manejo de metástasis cerebrales en cáncer de mama HER2+ en recursos limitados con pago parcial — ID corto: `601de8f9`
- **UUID:** `601de8f9-5f07-4ea9-84a9-8b319554e99d` | **Tipo:** `clinical_case` | **Tier:** 2 | **Competencia:** `treatment_selection`
- **Dificultad:** 3/3 | **Versión:** v3 | **Estado:** `auto_verified`
- **Guía clínica:** ESMO Metastatic Breast Cancer 2024: Sec 3.4 / NCCN Breast Cancer v4.2026: BINV-18
- **Ensayos respaldados:** **HER2CLIMB** (10.1056/nejmoa1914609)

**Viñeta clínica:**
> Mujer de 53 años con carcinoma mamario metastásico HER2+ (IHC 3+, RE 0%, RP 0%), en segunda línea de tratamiento, quien consulta por cefalea leve. La resonancia magnética cerebral revela tres metástasis encefálicas intraparenquimatosas (la mayor de 1.4 cm) con mínimo edema perilesional y enfermedad extracraneal estable. Es atendida en un centro con recursos limitados con pago parcial. Mantiene ECOG 1.

**Pregunta:** ¿Cuál es la estrategia terapéutica integral más apropiada y disponible en este entorno asistencial?

**Opciones:**
- **[A]** Tratamiento ablativo local con radiocirugía estereotáctica (SRS) de las lesiones cerebrales, combinado con terapia sistémica anti-HER2 con lapatinib más capecitabina. **(CORRECTA)**
  - *Justificación:* SRS proporciona excelente control local con menor toxicidad neurocognitiva que la radioterapia holocraneal, y lapatinib más capecitabina ofrece actividad intracraneal disponible en este entorno.
- **[B]** Tucatinib oral más trastuzumab y capecitabina difiriendo cualquier tratamiento de radioterapia local.
  - *Justificación:* Tucatinib demostró beneficio intracraneal en HER2CLIMB pero está disponible únicamente en acceso completo, no en este centro asistencial.
- **[C]** Radioterapia holocraneal de cerebro total exclusiva suspendiendo de forma definitiva el tratamiento anti-HER2.
  - *Justificación:* La radioterapia holocraneal asocia deterioro cognitivo innecesario en oligometástasis y la terapia anti-HER2 no debe suspenderse.
- **[D]** Trastuzumab deruxtecan (T-DXd) en monoterapia sin radioterapia local.
  - *Justificación:* T-DXd es un anticuerpo conjugado de alto costo restringido exclusivamente al entorno de acceso completo.
- **[E]** Quimioterapia sistémica con cisplatino más etopósido sin terapia anti-HER2.
  - *Justificación:* Carece de bloqueo biológico anti-HER2 dirigido y es francamente inferior en supervivencia y control intracraneal.

**Justificación general:** En metástasis cerebrales oligometastásicas (1 a 4 lesiones pequeñas) de cáncer de mama HER2+, el tratamiento local ablativo con radiocirugía estereotáctica (SRS) es la modalidad preferida para maximizar el control local preservando la función neurocognitiva, en combinación con terapia sistémica anti-HER2 disponible como lapatinib más capecitabina, régimen con penetración y actividad documentada en el sistema nervioso central. En un entorno de acceso completo, la terapia sistémica con mayor categoría de evidencia cerebral sería tucatinib más trastuzumab y capecitabina según el ensayo HER2CLIMB, pero tucatinib no está disponible en recursos limitados con pago parcial.

**Checks de verificación:**
- ✅ `schema_valid`: OK
- ✅ `one_correct_four_distractors`: OK
- ✅ `explanation_polarity`: OK
- ✅ `scenario_and_tier_in_stem`: OK
- ✅ `no_legacy_tier_mentions`: OK
- ✅ `vignette_rationale_coherence`: OK
- ✅ `tier_drugs_available`: OK
- ✅ `molecular_subtypes_match`: OK
- ✅ `doi_exists`: OK
- ✅ `doi_title_match`: OK
- ✅ `pubmed_exists`: OK
- ✅ `trial_registered`: OK
- ✅ `numbers_match_abstract`: OK
- ✅ `rationale_contains_doi`: OK
- ✅ `drugs_in_catalog`: OK
- ✅ `near_duplicate`: OK
- ✅ `answer_position_balance`: OK
- ✅ `text_integrity`: OK

---

## 3. [CASO CLÍNICO] Selección de segunda línea en carcinoma mamario HER2+ avanzado en recursos limitados con pago parcial — ID corto: `66cf5f16`
- **UUID:** `66cf5f16-78ae-4bf8-8f63-b0573a4f267f` | **Tipo:** `clinical_case` | **Tier:** 2 | **Competencia:** `treatment_selection`
- **Dificultad:** 2/3 | **Versión:** v4 | **Estado:** `auto_verified`
- **Guía clínica:** ESMO Clinical Practice Guideline Metastatic Breast Cancer 2024: Sec 3.3 / NCCN Breast Cancer v4.2026: BINV-18
- **Ensayos respaldados:** **Lapatinib + capecitabina** (10.1056/nejmoa064320)

**Viñeta clínica:**
> Mujer de 55 años, posmenopáusica, con carcinoma mamario metastásico HER2+ (IHC 3+, RE 0%, RP 0%), con metástasis pulmonares y óseas. Recibió primera línea de tratamiento sistémico con docetaxel más trastuzumab, obteniendo respuesta parcial durante 11 meses. Actualmente presenta progresión de las lesiones pulmonares. Es atendida en un hospital con recursos limitados con pago parcial (sin cobertura para anticuerpos conjugados de alto costo). Mantiene ECOG 1 y FEVI del 56%.

**Pregunta:** ¿Cuál es el tratamiento sistémico de segunda línea de elección disponible en este entorno asistencial?

**Opciones:**
- **[A]** Lapatinib oral (1250 mg/día continuo) combinado con capecitabina oral (2000 mg/m²/día, días 1 a 14 cada 21 días). **(CORRECTA)**
  - *Justificación:* Es el esquema anti-HER2 de segunda línea disponible en recursos limitados con pago parcial tras progresión a quimioterapia con trastuzumab.
- **[B]** Trastuzumab emtansina (T-DM1) intravenoso a dosis de 3.6 mg/kg cada 3 semanas.
  - *Justificación:* T-DM1 es un anticuerpo conjugado de alto costo restringido al entorno de acceso completo, no disponible en este nivel asistencial.
- **[C]** Trastuzumab deruxtecan (T-DXd) intravenoso a dosis de 5.4 mg/kg cada 3 semanas.
  - *Justificación:* Es el estándar preferente de segunda línea en acceso completo según DESTINY-Breast03, pero no está disponible en recursos limitados con pago parcial.
- **[D]** Tucatinib oral combinado con trastuzumab y capecitabina.
  - *Justificación:* Tucatinib está clasificado exclusivamente para entornos de acceso completo según la tabla de recursos de OncoTrainer.
- **[E]** Continuar docetaxel más trastuzumab y adicionar pertuzumab.
  - *Justificación:* Docetaxel ya progresó y pertuzumab no está financiado en recursos limitados con pago parcial.

**Justificación general:** En cáncer de mama metastásico HER2+ en un entorno de recursos limitados con pago parcial, donde los anticuerpos conjugados de alto costo (T-DXd y T-DM1) y tucatinib no están disponibles, la combinación oral de lapatinib (1250 mg/día) con capecitabina (2000 mg/m²/día, días 1 a 14 cada 21 días) representa la mejor alternativa terapéutica anti-HER2 aprobada y disponible. En el ensayo clínico de referencia de Geyer et al., la adición de lapatinib a capecitabina demostró una prolongación estadísticamente significativa en el tiempo hasta la progresión (hazard ratio, 0.49; 95% confidence interval, 0.34 to 0.71; P < 0.001) en comparación con capecitabina sola. En un entorno de acceso completo, la terapia estándar de segunda línea recomendada en guías internacionales sería trastuzumab deruxtecan.

**Checks de verificación:**
- ✅ `schema_valid`: OK
- ✅ `one_correct_four_distractors`: OK
- ✅ `explanation_polarity`: OK
- ✅ `scenario_and_tier_in_stem`: OK
- ✅ `no_legacy_tier_mentions`: OK
- ✅ `vignette_rationale_coherence`: OK
- ✅ `tier_drugs_available`: OK
- ✅ `molecular_subtypes_match`: OK
- ✅ `doi_exists`: OK
- ✅ `doi_title_match`: OK
- ✅ `pubmed_exists`: OK
- ✅ `trial_registered`: OK
- ❌ [BLOCK] `numbers_match_abstract`: OK
- ✅ `rationale_contains_doi`: OK
- ✅ `drugs_in_catalog`: OK
- ✅ `near_duplicate`: OK
- ✅ `answer_position_balance`: OK
- ✅ `text_integrity`: OK
- ✅ `schema_valid`: OK
- ✅ `one_correct_four_distractors`: OK
- ✅ `explanation_polarity`: OK
- ✅ `scenario_and_tier_in_stem`: OK
- ✅ `no_legacy_tier_mentions`: OK
- ✅ `vignette_rationale_coherence`: OK
- ✅ `tier_drugs_available`: OK
- ✅ `molecular_subtypes_match`: OK
- ✅ `doi_exists`: OK
- ✅ `doi_title_match`: OK
- ✅ `pubmed_exists`: OK
- ✅ `trial_registered`: OK
- ✅ `numbers_match_abstract`: OK
- ✅ `rationale_contains_doi`: OK
- ✅ `drugs_in_catalog`: OK
- ✅ `near_duplicate`: OK
- ✅ `answer_position_balance`: OK
- ✅ `text_integrity`: OK

---

## 4. [CASO CLÍNICO] Manejo de segunda línea tras progresión a primera línea anti-HER2 en recursos limitados — ID corto: `e1ea6d87`
- **UUID:** `e1ea6d87-74af-47dc-a393-e8da7643fd7e` | **Tipo:** `clinical_case` | **Tier:** 3 | **Competencia:** `treatment_selection`
- **Dificultad:** 2/3 | **Versión:** v3 | **Estado:** `auto_verified`
- **Guía clínica:** ESMO Metastatic Breast Cancer 2024: Sec 3.3 / NCCN Breast Cancer v4.2026: BINV-18
- **Ensayos respaldados:** **GBG 26** (10.1200/jco.2008.19.6618)

**Viñeta clínica:**
> Mujer de 57 años con carcinoma mamario metastásico HER2+ (IHC 3+, RE 0%, RP 0%), con metástasis óseas y hepáticas. Recibió primera línea de tratamiento con paclitaxel semanal más trastuzumab durante 10 meses con buena respuesta inicial. Presenta progresión radiológica hepática asintomática. Es atendida en un hospital público con recursos limitados (donde no se dispone de lapatinib, pertuzumab ni anticuerpos conjugados). Su FEVI es del 55% y su estado funcional es ECOG 1.

**Pregunta:** ¿Cuál es la estrategia de tratamiento sistémico de segunda línea más apropiada y disponible en este entorno asistencial?

**Opciones:**
- **[A]** Continuar bloqueo anti-HER2 con trastuzumab intravenoso asociado a cambio de quimioterapia a capecitabina oral (o vinorelbina). **(CORRECTA)**
  - *Justificación:* Mantener trastuzumab más allá de la progresión cambiando el citotóxico a capecitabina es la mejor opción demostrada y disponible en recursos limitados.
- **[B]** Lapatinib oral continuo combinado con capecitabina oral.
  - *Justificación:* Lapatinib no está disponible en la canasta básica de recursos limitados; requiere al menos recursos limitados con pago parcial.
- **[C]** Trastuzumab emtansina (T-DM1) intravenoso en monoterapia cada 3 semanas.
  - *Justificación:* T-DM1 es un anticuerpo conjugado de alto costo restringido exclusivamente a entornos con acceso completo.
- **[D]** Tucatinib oral más trastuzumab y capecitabina.
  - *Justificación:* Tucatinib es una terapia dirigida reservada para acceso completo y no se encuentra disponible en recursos limitados.
- **[E]** Suspender definitivamente el tratamiento anti-HER2 y administrar doxorrubicina en monoterapia.
  - *Justificación:* Retirar el bloqueo anti-HER2 acelera la progresión tumoral y empeora el pronóstico frente a mantener trastuzumab.

**Justificación general:** En un hospital con recursos limitados, donde no se dispone de lapatinib, tucatinib ni anticuerpos conjugados (T-DM1 o T-DXd), el principio oncológico fundamental en cáncer HER2+ avanzado consiste en mantener el bloqueo anti-HER2 con trastuzumab más allá de la progresión, cambiando el agente citotóxico acompañante a capecitabina oral (o vinorelbina intravenosa). En el ensayo pivotal de von Minckwitz et al. (TBP / GBG 26), la continuación de trastuzumab tras progresión previa combinada con capecitabina prolongó significativamente el tiempo hasta la progresión (hazard ratio, 0.69; 95% CI, 0.48 to 0.97) en comparación con capecitabina sola.

**Checks de verificación:**
- ✅ `schema_valid`: OK
- ✅ `one_correct_four_distractors`: OK
- ✅ `explanation_polarity`: OK
- ✅ `scenario_and_tier_in_stem`: OK
- ✅ `no_legacy_tier_mentions`: OK
- ✅ `vignette_rationale_coherence`: OK
- ✅ `tier_drugs_available`: OK
- ✅ `molecular_subtypes_match`: OK
- ✅ `doi_exists`: OK
- ✅ `doi_title_match`: OK
- ✅ `pubmed_exists`: OK
- ✅ `trial_registered`: OK
- ❌ [BLOCK] `numbers_match_abstract`: OK
- ✅ `rationale_contains_doi`: OK
- ✅ `drugs_in_catalog`: OK
- ✅ `near_duplicate`: OK
- ✅ `answer_position_balance`: OK
- ✅ `text_integrity`: OK
- ✅ `schema_valid`: OK
- ✅ `one_correct_four_distractors`: OK
- ✅ `explanation_polarity`: OK
- ✅ `scenario_and_tier_in_stem`: OK
- ✅ `no_legacy_tier_mentions`: OK
- ✅ `vignette_rationale_coherence`: OK
- ✅ `tier_drugs_available`: OK
- ✅ `molecular_subtypes_match`: OK
- ✅ `doi_exists`: OK
- ✅ `doi_title_match`: OK
- ✅ `pubmed_exists`: OK
- ✅ `trial_registered`: OK
- ✅ `numbers_match_abstract`: OK
- ✅ `rationale_contains_doi`: OK
- ✅ `drugs_in_catalog`: OK
- ✅ `near_duplicate`: OK
- ✅ `answer_position_balance`: OK
- ✅ `text_integrity`: OK

---

### Caso Clínico Regenerado: `60e3488a` (sustituye a `601de8f9`)

- **ID corto:** `60e3488a` | **ID previo sustituido:** `601de8f9`
- **UUID:** `60e3488a-d502-4016-9ed4-c1ad2d2a3112` | **Tipo:** `clinical_case` | **Tier:** 2 (Recursos limitados con pago parcial) | **Competencia:** `treatment_selection`
- **Dificultad:** 3/3 | **Versión:** v4 | **Estado:** `auto_verified`
- **Guía clínica:** ESMO Metastatic Breast Cancer 2024: Sec 3.4 / NCCN Breast Cancer v4.2026: BINV-18
- **Ensayos respaldados:** **HER2CLIMB** (10.1056/nejmoa1914609)

**Viñeta clínica:**
> Mujer de 53 años con carcinoma mamario metastásico HER2+ (IHC 3+, RE 0%, RP 0%), que presenta progresión tumoral simultánea documentada a nivel intracraneal (la resonancia magnética cerebral revela tres metástasis encefálicas intraparenquimatosas, la mayor de 1.4 cm) y a nivel extracraneal (nuevas lesiones hepáticas y pulmonares en tomografía de estadificación) tras 10 meses de tratamiento de primera línea con trastuzumab más taxano. Mantiene ECOG 1. Contexto: Recursos limitados con pago parcial.

**Pregunta:** ¿Cuál es la estrategia terapéutica integral más apropiada y disponible en este entorno asistencial?

**Opciones:**
- **[A]** Tratamiento ablativo local con radiocirugía estereotáctica (SRS) de las metástasis cerebrales, combinado con terapia sistémica anti-HER2 con lapatinib más capecitabina. **(CORRECTA)**
  - *Justificación:* SRS proporciona excelente control local con menor toxicidad neurocognitiva que la radioterapia holocraneal en metástasis cerebrales oligometastásicas, y lapatinib más capecitabina ofrece actividad sistémica e intracraneal disponible en recursos limitados con pago parcial.
- **[B]** Tucatinib oral más trastuzumab y capecitabina difiriendo cualquier tratamiento de radioterapia local.
  - *Justificación:* En el ensayo HER2CLIMB, tucatinib demostró beneficio intracraneal (supervivencia libre de progresión al año de 24.9% vs 0%; HR 0.48; IC 95%: 0.34 a 0.69; P < 0.001), pero está restringido exclusivamente a acceso completo y no está disponible en este centro asistencial.
- **[C]** Radioterapia holocraneal de cerebro total exclusiva suspendiendo de forma definitiva el tratamiento anti-HER2.
  - *Justificación:* La radioterapia holocraneal asocia deterioro cognitivo innecesario en oligometástasis y suspender la terapia anti-HER2 ante progresión extracraneal activa empeora el pronóstico.
- **[D]** Trastuzumab deruxtecan (T-DXd) en monoterapia sin radioterapia local.
  - *Justificación:* Trastuzumab deruxtecan es un anticuerpo conjugado de alto costo restringido exclusivamente al entorno de acceso completo según la matriz de recursos de OncoTrainer.
- **[E]** Quimioterapia sistémica con cisplatino más etopósido sin terapia anti-HER2 ni radioterapia dirigida.
  - *Justificación:* Carece de bloqueo biológico anti-HER2 dirigido frente a la diana tumoral y resulta francamente inferior en control intracraneal y supervivencia.

**Justificación general:** En pacientes con carcinoma mamario metastásico HER2+ (IHC 3+, RE 0%, RP 0%) que presentan progresión simultánea intracraneal y extracraneal tras primera línea con trastuzumab y taxano, la estrategia óptima requiere control local y sistémico. El tratamiento local ablativo de elección para metástasis cerebrales oligometastásicas (la mayor de 1.4 cm) es la radiocirugía estereotáctica (SRS), que maximiza el control local preservando la función neurocognitiva frente a la radioterapia holocraneal. Paralelamente, la progresión extracraneal exige una nueva línea sistémica: en recursos limitados con pago parcial, el régimen disponible con penetración en el sistema nervioso central y eficacia antitumoral documentada es lapatinib oral más capecitabina. Aunque en acceso completo el régimen con tucatinib evaluado en HER2CLIMB demostró una supervivencia libre de progresión al año de 24.9% vs 0% (HR 0.48; IC 95%: 0.34 a 0.69; P < 0.001) en pacientes con metástasis cerebrales, tucatinib no se encuentra disponible en recursos limitados con pago parcial.

**Verificación automática (18 checks en BD):**
- Total: 18 | Aprobados: 18 | Fallidos: 0
- ✅ `schema_valid`: passed
- ✅ `one_correct_four_distractors`: passed
- ✅ `explanation_polarity`: passed
- ✅ `scenario_and_tier_in_stem`: passed
- ✅ `no_legacy_tier_mentions`: passed
- ✅ `vignette_rationale_coherence`: passed
- ✅ `tier_drugs_available`: passed
- ✅ `molecular_subtypes_match`: passed
- ✅ `doi_exists`: passed
- ✅ `doi_title_match`: passed
- ✅ `pubmed_exists`: passed
- ✅ `trial_registered`: passed
- ✅ `numbers_match_abstract`: passed
- ✅ `rationale_contains_doi`: passed
- ✅ `drugs_in_catalog`: passed
- ✅ `near_duplicate`: passed
- ✅ `answer_position_balance`: passed
- ✅ `text_integrity`: passed

---

