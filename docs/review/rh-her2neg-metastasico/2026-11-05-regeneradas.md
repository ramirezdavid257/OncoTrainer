# Lote de Revisión · Regeneradas y Auto-Verificadas
**Fecha:** 2026-11-05 | **Escenario:** `rh-her2neg-metastasico` | **Total piezas:** 2
**Estado:** `auto_verified` (pendientes de aprobación editorial del Dr. David Ramírez)

---

## 1. [CASO CLÍNICO] Manejo de neutropenia grado 3 por palbociclib en cáncer de mama metastásico RH+/HER2− — ID corto: `bc9ee6f4`
- **UUID:** `bc9ee6f4-3638-4e70-a5c9-68a6fe1140d8` | **Tipo:** `clinical_case` | **Tier:** 2 | **Competencia:** `toxicity_management`
- **Dificultad:** 2/3 | **Versión:** v4 | **Estado:** `auto_verified`
- **Guía clínica:** NCCN Breast Cancer v4.2026: PALB-1 / ESMO Clinical Practice Guideline Metastatic Breast Cancer 2024: Sec 3.2
- **Ensayos respaldados:** **PALOMA-2** (10.1056/nejmoa1607303)

**Viñeta clínica:**
> Mujer de 62 años, posmenopáusica, con carcinoma mamario metastásico RH+/HER2− (RE 90%, RP 70%, HER2 1+, Ki-67 18%), en tratamiento de primera línea con palbociclib (125 mg/día, esquema 3 semanas sí y 1 semana no) y letrozol (2.5 mg/día). Es atendida en un centro con recursos limitados con pago parcial. Tras completar el ciclo 1 y su semana de descanso, acude el día 1 del ciclo 2 para control rutinario. Se encuentra asintomática y afebril. El hemograma muestra un recuento absoluto de neutrófilos (RAN) de 850/mcL (neutropenia grado 3).

**Pregunta:** De acuerdo con la ficha técnica y guías de práctica clínica, ¿cuál es la conducta inmediata adecuada respecto a la administración de palbociclib?

**Opciones:**
- **[A]** Diferir el inicio del ciclo 2, monitorizar el hemograma semanalmente hasta que el RAN se recupere a ≥ 1000/mcL y reanudar palbociclib a la dosis inicial de 125 mg/día. **(CORRECTA)**
  - *Justificación:* Es la pauta recomendada en ficha técnica: diferir el ciclo hasta recuperación del RAN a grado ≤ 2 y reanudar a 125 mg/día por tratarse del primer episodio de neutropenia grado 3.
- **[B]** Iniciar el ciclo 2 sin demora a dosis reducida de palbociclib de 100 mg/día junto con letrozol.
  - *Justificación:* No se debe iniciar el ciclo con un RAN menor de 1000/mcL el día 1; primero debe diferirse hasta su recuperación hematológica.
- **[C]** Iniciar el ciclo 2 a 125 mg/día administrando factor estimulante de colonias de granulocitos (filgrastim) profiláctico.
  - *Justificación:* El uso de G-CSF no se recomienda de rutina en neutropenia grado 3 no complicada inducida por CDK4/6i en pacientes afebriles.
- **[D]** Suspender permanentemente palbociclib y continuar tratamiento exclusivamente con letrozol.
  - *Justificación:* La neutropenia por CDK4/6 es rápidamente reversible al pausar el tratamiento y no justifica el retiro definitivo en un primer episodio.
- **[E]** Suspender palbociclib y letrozol e ingresar para antibióticoterapia empírica intravenosa de amplio espectro.
  - *Justificación:* La paciente se encuentra afebril y asintomática, por lo que no cumple criterios de neutropenia febril ni requiere hospitalización ni antibióticos.

**Justificación general:** En el ensayo clínico PALOMA-2, los eventos adversos de grado 3 o 4 más frecuentes con palbociclib más letrozol fueron neutropenia (en 66.4% frente a 1.4% con placebo), pero la neutropenia febril se reportó en solo 1.8% de los pacientes. La neutropenia inducida por inhibidores de CDK4/6 es mediada por senescencia de progenitores en médula ósea y no es apoptótica. Cuando se presenta neutropenia grado 3 (RAN entre 500 y 999/mcL) el día 1 de un ciclo, la conducta estandarizada consiste en diferir el inicio del ciclo hasta que el RAN se recupere a grado ≤ 2 (≥ 1000/mcL). Si es el primer episodio, se reanuda a la misma dosis de 125 mg/día; no se reduce dosis en el primer episodio ni se suspende definitivamente el fármaco.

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

## 2. [CASO CLÍNICO] Cáncer de mama metastásico RH+/HER2− refractario a terapia endocrina en recursos restringidos — ID corto: `cf5b8b2c`
- **UUID:** `cf5b8b2c-c562-4b05-9173-54f565034a8e` | **Tipo:** `clinical_case` | **Tier:** 3 | **Competencia:** `treatment_selection`
- **Dificultad:** 2/3 | **Versión:** v3 | **Estado:** `auto_verified`
- **Guía clínica:** ESMO Clinical Practice Guidelines: Advanced Breast Cancer 2024: Sec 3.4
- **Ensayos respaldados:** **TROPiCS-02** (10.1200/jco.22.01002), **DESTINY-Breast04** (10.1056/nejmoa2203690)

**Viñeta clínica:**
> Paciente femenina de 54 años, posmenopáusica, con cáncer de mama ductal invasivo metastásico RH+/HER2− (RE 80 %, RP 30 %, HER2 1+, Ki-67 20 %). Ha presentado progresión tumoral documentada a letrozol en primera línea y posteriormente a fulvestrant en monoterapia en segunda línea. Acude por progresión sintomática con nuevas lesiones hepáticas multifocales y metástasis óseas. Mantiene ECOG 1 con función hepática y renal conservadas. Contexto: Recursos limitados.

**Pregunta:** ¿Cuál es la conducta sistémica de siguiente línea indicada para esta paciente en este nivel de recursos?

**Opciones:**
- **[A]** Iniciar trastuzumab deruxtecan 5.4 mg/kg IV cada 21 días.
  - *Justificación:* Trastuzumab deruxtecan demostró una reducción estadísticamente significativa en el riesgo de progresión y muerte frente a quimioterapia en el ensayo DESTINY-Breast04 para pacientes con expresión HER2-low. Sin embargo, en el contexto de recursos limitados, los conjugados anticuerpo-fármaco no están disponibles.
- **[B]** Iniciar poliquimioterapia combinada con docetaxel 75 mg/m² IV más carboplatino AUC 5 IV cada 21 días.
  - *Justificación:* En una paciente posmenopáusica de 54 años con ECOG 1 y metástasis hepáticas sin crisis visceral inminente, la poliquimioterapia combinada incrementa sustancialmente la toxicidad hematológica y gastrointestinal sin demostrar una ventaja clara en supervivencia global en comparación con la quimioterapia secuencial en monoterapia.
- **[C]** Iniciar sacituzumab govitecan 10 mg/kg IV los días 1 y 8 de cada ciclo de 21 días.
  - *Justificación:* Sacituzumab govitecan demostró beneficio en supervivencia libre de progresión y supervivencia global en pacientes con cáncer de mama metastásico RH+/HER2− pretratados en el ensayo TROPiCS-02. No obstante, al ser un conjugado anticuerpo-fármaco de alto costo, su uso está restringido a acceso completo y no se encuentra disponible en recursos limitados.
- **[D]** Iniciar quimioterapia citotóxica secuencial en monoterapia con capecitabina 1250 mg/m² VO cada 12 horas por 14 días cada 21 días. **(CORRECTA)**
  - *Justificación:* Al confirmarse la resistencia endocrina secundaria tras progresión a letrozol y fulvestrant en monoterapia en una paciente posmenopáusica de 54 años con metástasis hepáticas, la conducta estándar es la quimioterapia paliativa secuencial en agente único. en recursos limitados, la capecitabina oral representa la opción óptima por su eficacia citotóxica, conveniencia posológica y perfil favorable de tolerabilidad.
- **[E]** Iniciar una tercera línea de hormonoterapia con tamoxifeno 20 mg/día VO.
  - *Justificación:* La paciente de 54 años ha progresado secuencialmente a letrozol y fulvestrant en monoterapia, lo que confirma una resistencia endocrina secundaria. En presencia de progresión visceral hepática activa, insistir con tamoxifeno ofrece una probabilidad de beneficio clínico muy baja y retrasa el inicio del tratamiento citotóxico necesario.

**Justificación general:** En una paciente posmenopáusica de 54 años con cáncer de mama metastásico RH+/HER2− (RE 80 %, RP 30 %, HER2 1+, Ki-67 20 %) que ha desarrollado resistencia endocrina tras haber progresado a una primera línea con inhibidor de aromatasa (letrozol) y a una segunda línea con SERD en monoterapia (fulvestrant), el manejo estándar requiere la transición a quimioterapia paliativa. Ante la progresión visceral hepática multifocal en ausencia de crisis visceral fulminante, la recomendación de las guías internacionales es preferir la quimioterapia secuencial en monoterapia sobre la poliquimioterapia combinada, reduciendo la toxicidad sin comprometer la supervivencia. En acceso completo, las opciones preferentes en enfermedad HER2-low pretratada incluyen anticuerpos conjugados como trastuzumab deruxtecan (DESTINY-Breast04) o sacituzumab govitecan (TROPiCS-02). Sin embargo, en un entorno de recursos limitados, la capecitabina en monoterapia por vía oral es el estándar más efectivo y tolerable disponible en la lista de medicamentos esenciales de la OMS.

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
