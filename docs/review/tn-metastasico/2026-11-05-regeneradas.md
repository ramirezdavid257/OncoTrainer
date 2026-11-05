# Lote de Revisión · Regeneradas y Auto-Verificadas
**Fecha:** 2026-11-05 | **Escenario:** `tn-metastasico` | **Total piezas:** 3
**Estado:** `auto_verified` (pendientes de aprobación editorial del Dr. David Ramírez)

---

## 1. [CASO CLÍNICO] Tratamiento de segunda línea en cáncer de mama triple negativo metastásico — ID corto: `15953151`
- **UUID:** `15953151-d97a-4052-8ce1-4e162d4cd932` | **Tipo:** `clinical_case` | **Tier:** 1 | **Competencia:** `treatment_selection`
- **Dificultad:** 2/3 | **Versión:** v3 | **Estado:** `auto_verified`
- **Guía clínica:** NCCN Breast Cancer v4.2026: BINV-19 / ESMO Metastatic Breast Cancer 2024: Sec 5.2
- **Ensayos respaldados:** **ASCENT** (10.1056/nejmoa2028485)

**Viñeta clínica:**
> Contexto: Acceso completo. Mujer de 58 años, posmenopáusica, con antecedente de carcinoma mamario triple negativo que recibió quimioterapia neoadyuvante con doxorrubicina, ciclofosfamida y paclitaxel, presentando recaída sistémica pulmonar a los 8 meses de finalizar la terapia. Posterior a la recaída, recibió primera línea de enfermedad metastásica con paclitaxel más carboplatino al confirmarse estado PD-L1 negativo (CPS < 1) y ausencias de mutaciones germinales en BRCA1/2. Tras 9 meses de respuesta parcial, presenta progresión pulmonar y ganglionar mediastínica. Presenta ECOG 1 y adecuada función renal, hepática y medular.

**Pregunta:** ¿Cuál es la terapia sistémica preferida con mayor beneficio demostrado en supervivencia global para esta paciente?

**Opciones:**
- **[A]** Pembrolizumab en monoterapia
  - *Justificación:* El uso de pembrolizumab en enfermedad metastásica requiere la expresión de PD-L1 (CPS ≥ 10 en primera línea según el ensayo KEYNOTE-355). La paciente presenta un tumor con CPS < 1 y ya progresó a la primera línea metastásica, por lo que la monoterapia con inmunoterapia carece de indicación y eficacia en este escenario.
- **[B]** Docetaxel en monoterapia
  - *Justificación:* La paciente reexpuso y progresó a regímenes con taxanos tanto en la neoadyuvancia previa (paclitaxel) como en la primera línea metastásica (paclitaxel con carboplatino). La reintroducción de docetaxel en monoterapia ofrece tasas de respuesta bajas y menor supervivencia global comparada con un anticuerpo conjugado dirigido contra Trop-2.
- **[C]** Capecitabina en monoterapia oral
  - *Justificación:* La capecitabina es una opción válida de quimioterapia convencional (utilizada como brazo comparador en el ensayo ASCENT); sin embargo, en un entorno de acceso completo, ha sido superada significativamente en supervivencia global y tasa de respuesta objetiva por el anticuerpo conjugado sacituzumab govitecan.
- **[D]** Abemaciclib asociado a fulvestrant
  - *Justificación:* Abemaciclib en combinación con fulvestrant está indicado exclusivamente en tumores con receptores de estrógeno positivos y HER2 negativos. En esta paciente con carcinoma mamario triple negativo (RE 0%, RP 0%), esta combinación carece de diana terapéutica y no ofrece beneficio clínico.
- **[E]** Sacituzumab govitecan en monoterapia **(CORRECTA)**
  - *Justificación:* Sacituzumab govitecan es el estándar preferido en acceso completo para pacientes con cáncer de mama triple negativo metastásico que han recibido al menos dos líneas de quimioterapia previa (o recaída en los primeros 12 meses tras la neoadyuvancia más una línea metastásica). En el estudio de fase III ASCENT, sacituzumab govitecan demostró una prolongación estadísticamente significativa de la supervivencia libre de progresión y de la supervivencia global en comparación con la quimioterapia monoadministrada a elección del investigador.

**Justificación general:** En pacientes con cáncer de mama triple negativo avanzado que han recibido dos o más líneas sistémicas previas de tratamiento (o una recaída precoz dentro de los 12 meses tras completar el esquema neoadyuvante/adyuvante más una línea por enfermedad metastásica), el anticuerpo conjugado contra Trop-2 sacituzumab govitecan constituye la opción preferida de tratamiento en entornos con disponibilidad de acceso completo. En el ensayo pivotal de fase III ASCENT, sacituzumab govitecan demostró una reducción estadísticamente significativa en el riesgo de progresión de la enfermedad y de muerte en comparación con la quimioterapia estándar a elección del médico.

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

## 2. [CASO CLÍNICO] Segunda línea de quimioterapia en cáncer de mama triple negativo metastásico en recursos limitados — ID corto: `3d0ce28c`
- **UUID:** `3d0ce28c-dd98-485e-9da6-008436012a9f` | **Tipo:** `clinical_case` | **Tier:** 3 | **Competencia:** `treatment_selection`
- **Dificultad:** 2/3 | **Versión:** v4 | **Estado:** `auto_verified`
- **Guía clínica:** ESMO Metastatic Breast Cancer 2024: Sec 6.2 / NCCN Breast Cancer v4.2026: BINV-Q
- **Ensayos respaldados:** **ASCENT** (10.1056/nejmoa2028485)

**Viñeta clínica:**
> Mujer de 52 años, premenopáusica, con carcinoma mamario triple negativo metastásico (RE 0%, RP 0%, HER2 0 por IHC, Ki-67 70%), con metástasis pulmonares en progresión tras haber completado primera línea con carboplatino y paclitaxel. Es atendida en un hospital público con recursos limitados (sin disponibilidad de anticuerpos conjugados ni eribulina). Presenta un estado funcional ECOG 1, con pruebas de función renal y hepática dentro de límites normales.

**Pregunta:** ¿Cuál es el tratamiento sistémico de segunda línea de elección disponible en este entorno asistencial?

**Opciones:**
- **[A]** Capecitabina oral en monoterapia (1000 a 1250 mg/m² cada 12 horas, días 1 a 14 cada 21 días). **(CORRECTA)**
  - *Justificación:* Es la monoterapia citotóxica estándar recomendada y plenamente disponible en entornos de recursos limitados tras progresión a platinos y taxanos.
- **[B]** Eribulina intravenosa en monoterapia (1.4 mg/m² los días 1 y 8 cada 21 días).
  - *Justificación:* Eribulina no está disponible en el entorno de recursos limitados; requiere al menos recursos limitados con pago parcial o acceso completo.
- **[C]** Sacituzumab govitecan intravenoso (10 mg/kg los días 1 y 8 cada 21 días).
  - *Justificación:* Es el estándar preferente en guías internacionales según el ensayo ASCENT, pero al ser un anticuerpo conjugado de alto costo solo está disponible en acceso completo.
- **[D]** Pembrolizumab intravenoso combinado con paclitaxel semanal.
  - *Justificación:* La inmunoterapia con inhibidores de punto de control no está disponible en recursos limitados y su beneficio se restringe a primera línea con PD-L1 positivo.
- **[E]** Suspensión de tratamiento citotóxico y mejor tratamiento de soporte paliativo exclusivo.
  - *Justificación:* La paciente mantiene buen estado funcional ECOG 1 y tiene indicación de recibir quimioterapia paliativa activa para control sintomático y de enfermedad.

**Justificación general:** En cáncer de mama triple negativo metastásico en un entorno de recursos limitados, donde no se dispone de eribulina ni de anticuerpos conjugados como sacituzumab govitecan, la monoterapia con capecitabina oral (o vinorelbina) constituye la alternativa estándar recomendada con adecuada tolerabilidad y eficacia paliativa. El ensayo ASCENT evaluó sacituzumab govitecan frente a quimioterapia elegida por el médico (eribulina, vinorelbina, capecitabina o gemcitabina); en el brazo de quimioterapia de elección, la mediana de supervivencia libre de progresión fue de 1.7 meses (95% CI, 1.5 to 2.6) y la tasa de respuesta objetiva fue de 5%. En acceso completo, la opción preferente de guía en segunda línea sería sacituzumab govitecan.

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

## 3. [CASO CLÍNICO] Manejo de tercera línea en cáncer de mama triple negativo metastásico pretratado en recursos limitados — ID corto: `a6b80bd0`
- **UUID:** `a6b80bd0-1912-4810-8cd4-403d6317be3b` | **Tipo:** `clinical_case` | **Tier:** 3 | **Competencia:** `treatment_selection`
- **Dificultad:** 2/3 | **Versión:** v4 | **Estado:** `auto_verified`
- **Guía clínica:** ESMO Metastatic Breast Cancer 2024: Sec 6.3 / NCCN Breast Cancer v4.2026: BINV-12
- **Ensayos respaldados:** **ASCENT** (10.1056/nejmoa2028485)

**Viñeta clínica:**
> Mujer de 54 años con carcinoma mamario triple negativo metastásico (RE 0%, RP 0%, HER2 0 por IHC, Ki-67 65%), con ECOG 1, quien previamente recibió primera línea con paclitaxel y carboplatino, y segunda línea con capecitabina oral. Presenta progresión asintomática con nuevas lesiones hepáticas y nodulares. Es atendida en un hospital público con recursos limitados. Su hemograma y perfil bioquímico son adecuados.

**Pregunta:** ¿Cuál es la opción de quimioterapia paliativa subsecuente más apropiada y disponible en este entorno asistencial?

**Opciones:**
- **[A]** Vinorelbina intravenosa en monoterapia (25 a 30 mg/m² semanal). **(CORRECTA)**
  - *Justificación:* Es una opción citotóxica activa, con perfil de toxicidad manejable y plenamente disponible en recursos limitados tras progresión a taxanos y capecitabina.
- **[B]** Eribulina intravenosa (1.4 mg/m² los días 1 y 8 cada 21 días).
  - *Justificación:* Eribulina no está disponible en la canasta de recursos limitados de este centro asistencial.
- **[C]** Sacituzumab govitecan intravenoso en monoterapia.
  - *Justificación:* Anticuerpo conjugado de alto costo disponible exclusivamente en el entorno de acceso completo.
- **[D]** Trastuzumab deruxtecan intravenoso (5.4 mg/kg cada 3 semanas).
  - *Justificación:* Está indicado únicamente en tumores con expresión HER2-low (IHC 1+ o 2+/ISH negativo) en acceso completo, y la paciente es HER2-cero.
- **[E]** Mejor tratamiento de soporte exclusivo sin quimioterapia.
  - *Justificación:* Con estado funcional ECOG 1 y función orgánica preservada, la paciente es candidata a quimioterapia paliativa activa para control tumoral.

**Justificación general:** En pacientes con cáncer de mama triple negativo metastásico pretratadas con taxanos, platinos y capecitabina, atendidas en un hospital con recursos limitados donde eribulina y los anticuerpos conjugados no están disponibles, la vinorelbina intravenosa en monoterapia (o gemcitabina) representa la mejor alternativa citotóxica aprobada y disponible. En el ensayo ASCENT, los agentes de quimioterapia elegidos por el médico incluyeron eribulina, vinorelbina, capecitabina y gemcitabina, mostrando una mediana de supervivencia global de 6.7 meses (95% CI, 5.8 to 7.7) en el grupo de quimioterapia. En acceso completo, la terapia de elección sería sacituzumab govitecan.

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
