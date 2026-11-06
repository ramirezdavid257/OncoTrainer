# Lote de Revisión · Regeneradas y Auto-Verificadas
**Fecha:** 2026-11-05 | **Escenario:** `rh-her2neg-temprano` | **Total piezas:** 9
**Estado:** `auto_verified` (pendientes de aprobación editorial del Dr. David Ramírez)

---

## 1. [CASO CLÍNICO] Intensificación de terapia adyuvante con abemaciclib en cáncer de mama RH+/HER2− de alto riesgo — ID corto: `0b150529`
- **UUID:** `0b150529-5333-4eb5-83da-ea6314301a54` | **Tipo:** `clinical_case` | **Tier:** 2 | **Competencia:** `treatment_selection`
- **Dificultad:** 2/3 | **Versión:** v6 | **Estado:** `auto_verified`
- **Guía clínica:** NCCN Breast Cancer v4.2026: BINV-11 / ESMO Early Breast Cancer 2024: Sec 4.2
- **Ensayos respaldados:** **monarchE** (10.1200/jco.20.02514)

**Viñeta clínica:**
> Mujer de 56 años, posmenopáusica, con carcinoma mamario infiltrante RH+/HER2− (RE 95%, RP 80%, HER2 0, Ki-67 28%). Se realiza cirugía definitiva con reporte anatomopatológico de pT3 pN1a (tumor de 5.2 cm, 2 de 10 ganglios con metástasis, grado histológico 2). Completa quimioterapia adyuvante basada en antraciclinas y taxanos, seguida de radioterapia locorregional. Es atendida en un centro con recursos limitados con pago parcial.

**Pregunta:** ¿Cuál es la estrategia de hormonoterapia adyuvante intensificada recomendada y disponible en este entorno asistencial?

**Opciones:**
- **[A]** Inhibidor de aromatasa oral (letrozol 2.5 mg/día o anastrozol 1 mg/día) combinado con abemaciclib oral (150 mg cada 12 horas de forma continua durante 2 años). **(CORRECTA)**
  - *Justificación:* Es el esquema estándar de intensificación adyuvante respaldado por monarchE para pacientes con 1 a 3 ganglios y tumor ≥ 5 cm o Ki-67 ≥ 20%, disponible en recursos limitados con pago parcial.
- **[B]** Inhibidor de aromatasa oral en monoterapia durante 5 años sin adición de inhibidores de ciclo celular.
  - *Justificación:* La monoterapia endocrina resulta subóptima al prescindir de la intensificación con abemaciclib en una paciente con criterios de alto riesgo clínico-patológico de monarchE.
- **[C]** Inhibidor de aromatasa combinado con ribociclib a 600 mg al día por 3 años.
  - *Justificación:* La dosis de 600 mg al día es la dosis utilizada en enfermedad metastásica; la dosis adyuvante evaluada en NATALEE fue de 400 mg al día.
- **[D]** Inhibidor de aromatasa oral combinado con olaparib durante 1 año.
  - *Justificación:* Olaparib adyuvante requiere la presencia documentada de una mutación germinal patogénica en BRCA1/2 según el ensayo OlympiA, que no se reporta en este caso.
- **[E]** Inhibidor de aromatasa combinado con trastuzumab deruxtecan adyuvante por 14 ciclos.
  - *Justificación:* Trastuzumab deruxtecan no tiene indicación en adyuvancia en cáncer de mama luminal y además es exclusivo del entorno de acceso completo.

**Justificación general:** En el ensayo clínico fase 3 monarchE, pacientes con cáncer de mama temprano RH+/HER2− y alto riesgo clínico-patológico (definido como ≥ 4 ganglios positivos, o 1 a 3 ganglios positivos con tumor ≥ 5 cm, grado 3 o Ki-67 central ≥ 20%) fueron aleatorizadas a terapia endocrina con o sin abemaciclib (150 mg dos veces al día por 2 años). En el análisis interino preplanificado de eficacia, entre 5,637 pacientes aleatorizadas se observaron 323 eventos de IDFS. Abemaciclib más terapia endocrina demostró una supervivencia libre de enfermedad invasiva superior frente a terapia endocrina sola (P = .01; hazard ratio, 0.75; 95% CI, 0.60 to 0.93), con tasas de IDFS a 2 años de 92.2% frente a 88.7%. La paciente cumple los criterios de la cohorte 1 (pT3 ≥ 5 cm y pN1a con Ki-67 28%), por lo que abemaciclib por 2 años más un inhibidor de aromatasa es la terapia de elección.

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

## 2. [CASO CLÍNICO] Hormonoterapia adyuvante en premenopáusica con cáncer de mama luminal de riesgo intermedio en recursos limitados — ID corto: `11205aea`
- **UUID:** `11205aea-c410-4852-93bd-09d2bfbbe20d` | **Tipo:** `clinical_case` | **Tier:** 3 | **Competencia:** `treatment_selection`
- **Dificultad:** 1/3 | **Versión:** v3 | **Estado:** `auto_verified`
- **Guía clínica:** NCCN Breast Cancer v4.2026: BINV-12 / ESMO Early Breast Cancer 2024: Sec 4.1
- **Ensayos respaldados:** **EBCTCG dosis densas** (10.1016/s0140-6736(18)33137-4)

**Viñeta clínica:**
> Mujer de 46 años, premenopáusica, diagnosticada con carcinoma mamario infiltrante RH+/HER2− (RE 95%, RP 90%, HER2 1+ por IHC, Ki-67 10%, grado histológico 1). Se le realiza cirugía conservadora de mama con biopsia de ganglio centinela, confirmando estadio patológico pT2 pN0 (tumor de 2.4 cm, 0 de 3 ganglios centinela afectados). Es evaluada en un hospital público con recursos limitados.

**Pregunta:** ¿Cuál es el tratamiento adyuvante sistémico estándar y disponible de elección para esta paciente?

**Opciones:**
- **[A]** Tamoxifeno oral 20 mg/día durante 5 a 10 años. **(CORRECTA)**
  - *Justificación:* Es el estándar de adyuvancia endocrina en premenopáusicas con tumores Luminal A pT2 pN0, altamente eficaz y disponible en recursos limitados.
- **[B]** Anastrozol oral 1 mg/día en monoterapia durante 5 años.
  - *Justificación:* Los inhibidores de aromatasa en monoterapia están contraindicados en mujeres premenopáusicas debido a que inducen hiperestimulación ovárica.
- **[C]** Quimioterapia adyuvante con esquema de antraciclinas y taxanos seguida de tamoxifeno.
  - *Justificación:* En tumores pN0 con perfil biológico Luminal A (grado 1, Ki-67 10%), la quimioterapia citotóxica no aporta beneficio significativo frente al tratamiento endocrino solo.
- **[D]** Inhibidor de aromatasa combinado con abemaciclib oral durante 2 años.
  - *Justificación:* Abemaciclib está indicado en pacientes de alto riesgo con compromiso ganglionar según monarchE, y no está disponible en recursos limitados.
- **[E]** Terapia endocrina combinada con tamoxifeno más anastrozol de forma simultánea.
  - *Justificación:* La combinación simultánea de tamoxifeno e inhibidores de aromatasa no aporta beneficio adicional y demostró mayor toxicidad en el ensayo ATAC.

**Justificación general:** En mujeres premenopáusicas con cáncer de mama temprano RH+/HER2− de características tumorales de bajo riesgo biológico (Luminal A, Ki-67 10%, grado histológico 1) y ganglios axilares negativos (pN0), el tratamiento hormonal con tamoxifeno 20 mg/día por 5 a 10 años constituye el estándar de oro adyuvante. El metaanálisis de EBCTCG confirmó el beneficio sostenido de tamoxifeno en reducir la recurrencia y la mortalidad por cáncer de mama. En un hospital con recursos limitados, tamoxifeno es el agente esencial plenamente disponible.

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

## 3. [CASO CLÍNICO] Omisión de quimioterapia adyuvante en posmenopáusica con afectación ganglionar y bajo índice de recurrencia en recursos limitados con pago parcial — ID corto: `3a84b945`
- **UUID:** `3a84b945-5187-48db-a7b9-d001a7ef5e3d` | **Tipo:** `clinical_case` | **Tier:** 2 | **Competencia:** `treatment_selection`
- **Dificultad:** 2/3 | **Versión:** v3 | **Estado:** `auto_verified`
- **Guía clínica:** NCCN Breast Cancer v4.2026: BINV-10 / ESMO Early Breast Cancer 2024: Sec 4.1
- **Ensayos respaldados:** **RxPONDER** (10.1056/nejmoa2108873)

**Viñeta clínica:**
> Mujer de 61 años, posmenopáusica, operada de carcinoma ductal infiltrante de mama RH+/HER2− (RE 90%, RP 85%, HER2 1+, grado histológico 2). La estadificación patológica reporta pT1c pN1a (tumor de 1.8 cm, 1 ganglio centinela con macrometástasis de 3 ganglios resecados). La plataforma genómica Oncotype DX de 21 genes reporta un Recurrence Score (RS) de 16. Es evaluada en un centro con recursos limitados con pago parcial.

**Pregunta:** Con base en la evidencia definitiva del ensayo clínico fase 3 RxPONDER, ¿cuál es la conducta adyuvante sistémica recomendada?

**Opciones:**
- **[A]** Terapia endocrina adyuvante en monoterapia con un inhibidor de aromatasa (letrozol 2.5 mg/día o anastrozol 1 mg/día) durante 5 a 10 años, omitiendo quimioterapia. **(CORRECTA)**
  - *Justificación:* En posmenopáusicas con 1 a 3 ganglios y Recurrence Score de 25 o menor, RxPONDER confirmó que la quimioterapia no aporta beneficio (HR 1.02; P = 0.89), siendo adecuada la terapia endocrina sola.
- **[B]** Quimioterapia adyuvante con 4 ciclos de docetaxel y ciclofosfamida (TC) seguida de terapia endocrina.
  - *Justificación:* La quimioterapia citotóxica añade morbilidad sin mejorar la supervivencia libre de enfermedad invasiva en posmenopáusicas con Recurrence Score menor o igual a 25.
- **[C]** Quimioterapia basada en antraciclinas y taxanos (AC-T) seguida de terapia endocrina.
  - *Justificación:* Esquema desproporcionado que expone a toxicidad hematológica y cardíaca sin sustento clínico frente a terapia endocrina sola.
- **[D]** Supresión ovárica con goserelina combinada con tamoxifeno durante 5 años.
  - *Justificación:* La paciente es posmenopáusica confirmada, por lo que la supresión ovárica no tiene indicación y los inhibidores de aromatasa son superiores a tamoxifeno.
- **[E]** Omitir tanto la quimioterapia como la terapia endocrina adyuvante y realizar solo seguimiento clínico.
  - *Justificación:* La terapia endocrina es indispensable para prevenir recurrencias a distancia en tumores luminales con compromiso ganglionar.

**Justificación general:** En el ensayo clínico fase 3 RxPONDER (SWOG S1007), entre mujeres posmenopáusicas con cáncer de mama temprano RH+/HER2−, 1 a 3 ganglios axilares positivos y un Recurrence Score de 25 o menor, la supervivencia libre de enfermedad invasiva a 5 años fue del 91.3% en el grupo que recibió quimioendocrinoterapia y del 91.9% en el grupo que recibió terapia endocrina sola, sin diferencia estadísticamente significativa (hazard ratio para enfermedad invasiva o muerte, 1.02; 95% confidence interval [CI], 0.82 to 1.26; P = 0.89). En cambio, en mujeres premenopáusicas sí se observó beneficio con quimioterapia. Por consiguiente, en esta paciente posmenopáusica de 61 años con bajo riesgo genómico según el Recurrence Score, la quimioterapia citotóxica puede omitirse con seguridad, recomendándose terapia endocrina exclusiva con un inhibidor de aromatasa.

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

## 4. [CASO CLÍNICO] Selección de quimioterapia adyuvante sin antraciclinas en cáncer de mama RH+/HER2− con comorbilidad cardíaca — ID corto: `8776b407`
- **UUID:** `8776b407-5be5-4f72-9ac1-8284776d32be` | **Tipo:** `clinical_case` | **Tier:** 1 | **Competencia:** `treatment_selection`
- **Dificultad:** 2/3 | **Versión:** v5 | **Estado:** `auto_verified`
- **Guía clínica:** NCCN Breast Cancer v4.2026: BINV-10 / ESMO Early Breast Cancer 2024: Sec 4.1
- **Ensayos respaldados:** **USOR 9735** (10.1200/jco.2008.18.4028)

**Viñeta clínica:**
> Mujer de 64 años, posmenopáusica, con carcinoma mamario temprano RH+/HER2− (RE 85%, RP 60%, HER2 0, Ki-67 26%). Se le realiza mastectomía y vaciamiento axilar, con reporte patológico pT2 pN1a (tumor de 3.2 cm, 2 de 12 ganglios comprometidos). Cuenta con antecedente de infarto agudo de miocardio hace 3 años y ecocardiograma basal con fracción de eyección del ventrículo izquierdo (FEVI) del 48%. Es evaluada en un centro con acceso completo.

**Pregunta:** ¿Cuál es el esquema de quimioterapia adyuvante de elección para minimizar la cardiotoxicidad garantizando eficacia comprobada según el ensayo clínico USOR 9735?

**Opciones:**
- **[A]** Cuatro ciclos de docetaxel 75 mg/m² más ciclofosfamida 600 mg/m² (TC) cada 21 días. **(CORRECTA)**
  - *Justificación:* En USOR 9735, TC demostró superioridad sobre AC en DFS (HR 0.74) y OS (HR 0.69 a 7 años), ofreciendo un perfil no cardiotóxico ideal para disfunción ventricular.
- **[B]** Cuatro ciclos de doxorrubicina 60 mg/m² más ciclofosfamida 600 mg/m² (AC) cada 21 días.
  - *Justificación:* Las antraciclinas conllevan riesgo acumulativo irreversible de miocardiopatía e insuficiencia cardíaca, estando contraindicadas con FEVI del 48%.
- **[C]** Seis ciclos de fluorouracilo, epirrubicina y ciclofosfamida (FEC) seguidos de docetaxel.
  - *Justificación:* Esquema con dosis acumulada elevada de antraciclina que incrementa significativamente el riesgo de descompensación cardíaca.
- **[D]** Paclitaxel semanal en monoterapia durante 12 semanas.
  - *Justificación:* La monoterapia con taxano sin agente alquilante resulta inferior al esquema de combinación TC en adyuvancia con compromiso ganglionar.
- **[E]** Omitir la quimioterapia adyuvante e iniciar exclusivamente letrozol en monoterapia.
  - *Justificación:* Con afectación ganglionar macrometastásica y Ki-67 del 26%, la paciente se beneficia de quimioterapia adyuvante previa a la terapia endocrina.

**Justificación general:** En el ensayo clínico USOR 9735, pacientes con cáncer de mama operable fueron aleatorizadas a recibir 4 ciclos de docetaxel 75 mg/m² más ciclofosfamida 600 mg/m² (TC) frente a 4 ciclos de doxorrubicina 60 mg/m² más ciclofosfamida 600 mg/m² (AC) cada 3 semanas. A una mediana de seguimiento de 7 años, la supervivencia libre de enfermedad (DFS) favoreció significativamente a TC frente a AC (81% vs 75%; P = .033; hazard ratio [HR], 0.74; 95% CI, 0.56 to 0.98), y la supervivencia global (OS) también mejoró significativamente (87% vs 82%; P = .032; HR, 0.69; 95% CI, 0.50 to 0.97). En una paciente con cardiopatía previa y FEVI limítrofe del 48%, el esquema TC por 4 ciclos evita por completo la toxicidad miocárdica de las antraciclinas con superioridad clínica demostrada.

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

## 5. [CASO CLÍNICO] Terapia adyuvante con olaparib en cáncer de mama RH+/HER2− con mutación germinal BRCA1 y enfermedad residual post-neoadyuvancia — ID corto: `8a54306f`
- **UUID:** `8a54306f-2e21-4e42-b1c3-468363f803ac` | **Tipo:** `clinical_case` | **Tier:** 2 | **Competencia:** `treatment_selection`
- **Dificultad:** 2/3 | **Versión:** v3 | **Estado:** `auto_verified`
- **Guía clínica:** NCCN Breast Cancer v4.2026: BINV-12 / ESMO Early Breast Cancer 2024: Sec 4.4
- **Ensayos respaldados:** **OlympiA** (10.1056/nejmoa2105215)

**Viñeta clínica:**
> Mujer de 39 años, premenopáusica, con mutación patogénica germinal confirmada en BRCA1, diagnosticada con carcinoma mamario estadio IIIB (cT3 cN1 M0) RH+/HER2− (RE 80%, RP 40%, HER2 1+, grado 3). Recibe quimioterapia neoadyuvante con 4 ciclos de AC dosis densa seguidos de 4 ciclos de paclitaxel. En la cirugía definitiva (mastectomía con vaciamiento axilar), el estudio patológico demuestra enfermedad residual invasiva significativa: ypT2 ypN1a (tumor residual de 2.8 cm, 2 de 14 ganglios con metástasis), con puntaje CPS+EG de 4. Es evaluada en un centro con recursos limitados con pago parcial.

**Pregunta:** ¿Cuál es el tratamiento adyuvante sistémico de elección recomendado para reducir el riesgo de recurrencia invasiva según el ensayo clínico OlympiA?

**Opciones:**
- **[A]** Olaparib oral (300 mg cada 12 horas durante 1 año) en combinación con supresión de la función ovárica y terapia endocrina adyuvante. **(CORRECTA)**
  - *Justificación:* En pacientes RH+ con gBRCA1 y residual post-neoadyuvancia con puntaje CPS+EG ≥ 3, OlympiA demostró reducción significativa de recurrencia (HR 0.58; P < 0.001) con olaparib por 1 año.
- **[B]** Capecitabina oral en monoterapia durante 6 a 8 ciclos (días 1 a 14 cada 21 días) seguida de terapia endocrina.
  - *Justificación:* El beneficio de capecitabina post-neoadyuvante en CREATE-X se evidenció en triple negativo residual, mientras que en portadoras de gBRCA con residuo el inhibidor de PARP olaparib es prioritario.
- **[C]** Supresión ovárica con goserelina combinada con tamoxifeno en monoterapia omitiendo inhibidores de PARP.
  - *Justificación:* Omitir olaparib priva a la paciente de una reducción sustancial de recurrencia en una población de alto riesgo molecular validada por OlympiA.
- **[D]** Trastuzumab emtansina (T-DM1) intravenoso durante 14 ciclos.
  - *Justificación:* T-DM1 está indicado exclusivamente en tumores HER2-positivos con enfermedad residual tras neoadyuvancia según el ensayo KATHERINE, no en HER2-negativos.
- **[E]** Pembrolizumab adyuvante durante 9 ciclos combinado con tamoxifeno.
  - *Justificación:* La inmunoterapia adyuvante post-neoadyuvancia está indicada en cáncer triple negativo según KEYNOTE-522, no en tumores luminales RH-positivos.

**Justificación general:** En el ensayo clínico fase 3 OlympiA, pacientes con cáncer de mama temprano HER2− de alto riesgo y mutación patogénica germinal en BRCA1 o BRCA2 fueron asignadas tras completar quimioterapia y cirugía a recibir olaparib adyuvante (300 mg dos veces al día durante 1 año) o placebo. Para pacientes con receptores hormonales positivos que recibieron quimioterapia neoadyuvante, la elegibilidad requería enfermedad residual invasiva y un puntaje CPS+EG ≥ 3. La tasa de supervivencia libre de enfermedad invasiva a 3 años fue del 85.9% en el grupo de olaparib frente al 77.1% en el grupo placebo (diferencia, 8.8 puntos porcentuales; 95% CI, 4.5 to 13.0; hazard ratio para enfermedad invasiva o muerte, 0.58; 99.5% CI, 0.41 to 0.82; P < 0.001). En esta paciente premenopáusica con residual ypT2 ypN1a y CPS+EG de 4, olaparib combinado con terapia endocrina adyuvante (supresión ovárica más inhibidor de aromatasa o tamoxifeno) es la conducta de elección.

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

## 6. [CASO CLÍNICO] Ribociclib adyuvante en cáncer de mama RH+/HER2− estadio II de alto riesgo en posmenopáusica — ID corto: `9f8f2afa`
- **UUID:** `9f8f2afa-0eed-4503-b813-f4b53d9b755b` | **Tipo:** `clinical_case` | **Tier:** 1 | **Competencia:** `treatment_selection`
- **Dificultad:** 2/3 | **Versión:** v3 | **Estado:** `auto_verified`
- **Guía clínica:** ESMO Early Breast Cancer 2024: Sec 4.2 / NCCN Breast Cancer v4.2026: BINV-11
- **Ensayos respaldados:** **NATALEE** (10.1056/nejmoa2305488)

**Viñeta clínica:**
> Mujer de 58 años, posmenopáusica, diagnosticada con carcinoma ductal invasivo de mama RH+/HER2− estadio IIB (RE 90%, RP 75%, HER2 0, Ki-67 24%). Se le realiza cirugía conservadora y vaciamiento axilar: pT2 pN1a (tumor de 3.0 cm, 2 de 10 ganglios con metástasis), completando quimioterapia adyuvante con taxanos y radioterapia. Es evaluada en un centro con acceso completo.

**Pregunta:** Según los resultados del ensayo clínico fase 3 NATALEE, ¿cuál es la dosis y duración recomendada de ribociclib adyuvante combinado con un inhibidor de aromatasa no esteroideo?

**Opciones:**
- **[A]** Ribociclib oral a dosis de 400 mg al día (3 semanas de tratamiento y 1 semana de descanso) durante 3 años, combinado con letrozol o anastrozol. **(CORRECTA)**
  - *Justificación:* Es el esquema evaluado en NATALEE que demostró reducción significativa de recidiva (HR 0.75; P = 0.003) optimizando la seguridad con 400 mg/día por 3 años.
- **[B]** Ribociclib oral a dosis de 600 mg al día (3 semanas de tratamiento y 1 semana de descanso) durante 2 años.
  - *Justificación:* La dosis de 600 mg al día es la aprobada en cáncer metastásico; en adyuvancia se determinó una dosis menor de 400 mg durante 3 años para evitar toxicidad excesiva.
- **[C]** Abemaciclib oral 150 mg cada 12 horas en administración continua durante 3 años.
  - *Justificación:* En el ensayo monarchE, la duración aprobada de abemaciclib adyuvante es de 2 años continuos, no de 3 años.
- **[D]** Palbociclib oral 125 mg al día (3 semanas de tratamiento y 1 semana de descanso) durante 2 años.
  - *Justificación:* Los ensayos clínicos adyuvantes con palbociclib (PALLAS y PENELOPE-B) no demostraron beneficio en IDFS y no sustentan su uso en adyuvancia.
- **[E]** Inhibidor de aromatasa en monoterapia oral durante 5 años sin adición de inhibidores de ciclo celular.
  - *Justificación:* Omitir ribociclib adyuvante en este estadio IIB con afectación ganglionar desaprovecha una reducción relativa del 25% en el riesgo de recurrencia invasiva.

**Justificación general:** En el ensayo clínico internacional fase 3 NATALEE, se evaluó ribociclib a una dosis de 400 mg por día durante 3 años (esquema de 3 semanas activo y 1 de descanso) más un inhibidor de aromatasa no esteroideo (letrozol 2.5 mg/día o anastrozol 1 mg/día por ≥ 5 años) en comparación con un inhibidor de aromatasa solo en pacientes con cáncer de mama temprano RH+/HER2− estadio II o III. En el análisis interino preplanificado, se demostró un beneficio estadísticamente significativo en supervivencia libre de enfermedad invasiva (IDFS), con una tasa de IDFS a 3 años del 90.4% con ribociclib más inhibidor de aromatasa frente al 87.1% con inhibidor de aromatasa solo (hazard ratio para enfermedad invasiva, recurrencia o muerte, 0.75; 95% confidence interval, 0.62 to 0.91; P = 0.003). La dosis de ribociclib adyuvante evaluada y establecida es de 400 mg/día (a diferencia de la dosis de 600 mg/día utilizada en cáncer metastásico), con una duración de 3 años.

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

## 7. [CASO CLÍNICO] Hormonoterapia adyuvante en carcinoma de mama RH+/HER2− premenopáusica de alto riesgo en recursos limitados — ID corto: `c7f3393c`
- **UUID:** `c7f3393c-f256-4336-9b1d-73e622f06f7f` | **Tipo:** `clinical_case` | **Tier:** 3 | **Competencia:** `treatment_selection`
- **Dificultad:** 2/3 | **Versión:** v4 | **Estado:** `auto_verified`
- **Guía clínica:** ESMO Early Breast Cancer 2024: Sec 4.3 / NCCN Breast Cancer v4.2026: BINV-12
- **Ensayos respaldados:** **SOFT/TEXT** (10.1056/nejmoa1404037), **SOFT** (10.1056/nejmoa1803164)

**Viñeta clínica:**
> Mujer de 38 años, premenopáusica, con carcinoma ductal infiltrante de mama RH+/HER2− (RE 90%, RP 80%, HER2 0, Ki-67 30%, grado 3). Se somete a mastectomía y vaciamiento axilar, con estadificación patológica pT2 pN1a (tumor de 3.2 cm, 2 de 12 ganglios comprometidos por macrometástasis). Completa quimioterapia adyuvante con esquema de antraciclinas y taxanos. Es evaluada en un hospital con recursos limitados.

**Pregunta:** ¿Cuál es la estrategia de hormonoterapia adyuvante de elección disponible en este entorno asistencial para optimizar la supervivencia libre de enfermedad?

**Opciones:**
- **[A]** Supresión de la función ovárica (goserelina 3.6 mg cada 28 días) combinada con tamoxifeno oral (20 mg/día) durante 5 años. **(CORRECTA)**
  - *Justificación:* En premenopáusicas de alto riesgo tratadas con quimioterapia, la combinación de supresión ovárica más tamoxifeno es la conducta estándar y disponible en recursos limitados.
- **[B]** Tamoxifeno oral 20 mg/día en monoterapia durante 5 años sin supresión ovárica.
  - *Justificación:* En pacientes menores de 40 años con compromiso ganglionar que requirieron quimioterapia, tamoxifeno solo es subóptimo frente a la adición de supresión ovárica.
- **[C]** Inhibidor de aromatasa (letrozol o anastrozol) en monoterapia oral sin supresión ovárica.
  - *Justificación:* Los inhibidores de aromatasa están estrictamente contraindicados en monoterapia en mujeres premenopáusicas con ovarios funcionantes.
- **[D]** Agonista de GnRH (goserelina) en monoterapia exclusiva sin modulador ni inhibidor endocrino.
  - *Justificación:* La monoterapia con agonistas de GnRH es insuficiente como adyuvancia endocrina y siempre debe asociarse a tamoxifeno o a un inhibidor de aromatasa.
- **[E]** Tamoxifeno oral combinado con abemaciclib durante 2 años sin supresión ovárica.
  - *Justificación:* Los inhibidores de CDK4/6 como abemaciclib no están disponibles en recursos limitados y en premenopáusicas requieren obligatoriamente supresión ovárica.

**Justificación general:** En mujeres premenopáusicas con cáncer de mama RH+/HER2− de alto riesgo (jóvenes, ganglios positivos, tratadas con quimioterapia previa), el ensayo clínico SOFT demostró que la adición de supresión de la función ovárica (OFS) a tamoxifeno reduce significativamente el riesgo de recurrencia en comparación con tamoxifeno solo. En recursos limitados, la supresión de la función ovárica mediante agonistas de GnRH (goserelina) o cirugía combinada con tamoxifeno 20 mg/día constituye la conducta estándar recomendada.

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

## 8. [CASO CLÍNICO] Manejo endocrino adyuvante ante contraindicación tromboembólica mayor en recursos limitados — ID corto: `dfed3d9e`
- **UUID:** `dfed3d9e-2618-49f2-b3bc-3daf1c21f88b` | **Tipo:** `clinical_case` | **Tier:** 3 | **Competencia:** `treatment_selection`
- **Dificultad:** 2/3 | **Versión:** v3 | **Estado:** `auto_verified`
- **Guía clínica:** NCCN Breast Cancer v4.2026: BINV-12 / ESMO Early Breast Cancer 2024: Sec 4.3
- **Ensayos respaldados:** **SOFT/TEXT** (10.1056/nejmoa1404037)

**Viñeta clínica:**
> Mujer de 42 años, premenopáusica, operada de carcinoma ductal infiltrante de mama RH+/HER2− (RE 90%, RP 80%, HER2 0, Ki-67 20%, pT2 pN1a). Cuenta con antecedente de trombosis venosa profunda iliofemoral y tromboembolismo pulmonar masivo durante su último embarazo. Finaliza quimioterapia adyuvante. Es atendida en un hospital público con recursos limitados.

**Pregunta:** Ante la contraindicación absoluta para tamoxifeno por enfermedad tromboembólica venosa previa grave, ¿cuál es la estrategia de hormonoterapia adyuvante de elección disponible en este entorno asistencial?

**Opciones:**
- **[A]** Supresión ovárica (ooforectomía bilateral o goserelina 3.6 mg cada 28 días) combinada con un inhibidor de aromatasa oral (anastrozol 1 mg/día o letrozol 2.5 mg/día). **(CORRECTA)**
  - *Justificación:* Permite evitar de forma segura el riesgo tromboembólico del tamoxifeno, logrando un control endocrino óptimo con recursos disponibles en este entorno.
- **[B]** Tamoxifeno oral 20 mg/día asociado a anticoagulación profiláctica prolongada con rivaroxabán.
  - *Justificación:* Tamoxifeno está contraindicado en pacientes con tromboembolismo pulmonar previo; la anticoagulación profiláctica no elimina el riesgo y añade toxicidad hemorrágica.
- **[C]** Inhibidor de aromatasa oral (anastrozol o letrozol) en monoterapia sin supresión ovárica.
  - *Justificación:* En premenopáusicas sin supresión ovárica, los inhibidores de aromatasa no son eficaces para bloquear la producción estrogénica periférica y provocan hiperestimulación ovárica.
- **[D]** Raloxifeno oral 60 mg/día en sustitución de tamoxifeno.
  - *Justificación:* Raloxifeno no está indicado para el tratamiento adyuvante del cáncer de mama y comparte el mismo riesgo tromboembólico de los moduladores selectivos de receptores estrogénicos.
- **[E]** Omitir la terapia endocrina adyuvante y mantener observación clínica exclusiva.
  - *Justificación:* La paciente tiene un tumor altamente endocrinosensible con afectación ganglionar (pN1a), por lo que omitir la hormonoterapia eleva inaceptablemente el riesgo de recaída.

**Justificación general:** El tamoxifeno incrementa el riesgo de eventos tromboembólicos venosos y está formalmente contraindicado en pacientes con antecedentes de trombosis venosa profunda o tromboembolismo pulmonar mayor. En mujeres premenopáusicas con esta contraindicación que requieren hormonoterapia adyuvante, la alternativa estándar consiste en la supresión de la función ovárica (quirúrgica mediante salpingo-ooforectomía bilateral o médica mediante agonistas de GnRH como goserelina) combinada con un inhibidor de aromatasa oral (anastrozol o letrozol). En recursos limitados, tanto los análogos de GnRH como la cirugía ovárica y los inhibidores de aromatasa forman parte de la canasta disponible.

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

## 9. [CASO CLÍNICO] Hormonoterapia adyuvante intensificada con abemaciclib en cáncer de mama RH+/HER2− posmenopáusica de alto riesgo — ID corto: `fcf93892`
- **UUID:** `fcf93892-687d-44d9-99d4-507ee6b8b14e` | **Tipo:** `clinical_case` | **Tier:** 2 | **Competencia:** `treatment_selection`
- **Dificultad:** 2/3 | **Versión:** v5 | **Estado:** `auto_verified`
- **Guía clínica:** NCCN Breast Cancer v4.2026: BINV-11 / ESMO Early Breast Cancer 2024: Sec 4.2
- **Ensayos respaldados:** **monarchE** (10.1200/jco.20.02514)

**Viñeta clínica:**
> Mujer de 60 años, posmenopáusica, diagnosticada con carcinoma mamario infiltrante RH+/HER2− de alto riesgo (RE 90%, RP 75%, HER2 0, Ki-67 25%, grado histológico 3). Se somete a mastectomía y vaciamiento axilar de entrada: pT2 pN2a (tumor de 3.5 cm, 5 de 14 ganglios comprometidos con macrometástasis). Completa quimioterapia adyuvante estándar con esquema de antraciclinas y taxanos (AC-paclitaxel) y radioterapia locorregional. Es evaluada en un centro con recursos limitados con pago parcial.

**Pregunta:** Con base en los criterios de alto riesgo clínico-patológico del ensayo monarchE, ¿cuál es el esquema de hormonoterapia adyuvante de elección disponible en este entorno asistencial?

**Opciones:**
- **[A]** Inhibidor de aromatasa oral (anastrozol 1 mg/día o letrozol 2.5 mg/día) combinado con abemaciclib oral (150 mg cada 12 horas de forma continua durante 2 años). **(CORRECTA)**
  - *Justificación:* En pacientes posmenopáusicas con ≥ 4 ganglios positivos, la adición de abemaciclib por 2 años reduce significativamente el riesgo de recidiva invasiva (HR 0.75; P = .01).
- **[B]** Inhibidor de aromatasa oral en monoterapia durante 5 años sin adición de inhibidor de CDK4/6.
  - *Justificación:* La monoterapia endocrina resulta subóptima al prescindir de abemaciclib en una paciente de muy alto riesgo con 5 ganglios afectados.
- **[C]** Supresión ovárica con análogo de GnRH (goserelina) más tamoxifeno y abemaciclib.
  - *Justificación:* La supresión ovárica carece por completo de indicación clínica en una mujer posmenopáusica confirmada de 60 años.
- **[D]** Inhibidor de aromatasa combinado con ribociclib oral a 600 mg al día durante 2 años.
  - *Justificación:* La dosis de 600 mg al día corresponde a enfermedad metastásica y la duración evaluada en NATALEE fue de 3 años a 400 mg/día.
- **[E]** Inhibidor de aromatasa combinado con trastuzumab deruxtecan adyuvante.
  - *Justificación:* Trastuzumab deruxtecan no tiene indicación adyuvante en carcinoma luminal y está reservado exclusivamente para acceso completo.

**Justificación general:** En el ensayo clínico fase 3 monarchE, pacientes con cáncer de mama temprano RH+/HER2− y alto riesgo clínico-patológico (definido como ≥ 4 ganglios positivos, o 1 a 3 ganglios con tumor ≥ 5 cm, grado 3 o Ki-67 ≥ 20%) fueron aleatorizadas a terapia endocrina estándar con o sin abemaciclib (150 mg dos veces al día por 2 años). En el análisis interino preplanificado, entre 5,637 pacientes aleatorizadas se registraron 323 eventos de IDFS. Abemaciclib más terapia endocrina demostró una superioridad significativa en supervivencia libre de enfermedad invasiva (P = .01; hazard ratio, 0.75; 95% CI, 0.60 to 0.93), con tasas a 2 años de 92.2% frente a 88.7%. En esta paciente posmenopáusica de 60 años con 5 ganglios positivos (pN2a), la asociación de abemaciclib por 2 años a un inhibidor de aromatasa (anastrozol o letrozol) constituye la pauta de intensificación indicada.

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

### Caso Clínico Regenerado: `cd9beb56` (sustituye a `8a54306f`)

- **ID corto:** `cd9beb56` | **ID previo sustituido:** `8a54306f`
- **UUID:** `cd9beb56-2b08-4207-a1ef-6ed689de1fbd` | **Tipo:** `clinical_case` | **Tier:** 2 (Recursos limitados con pago parcial) | **Competencia:** `treatment_selection`
- **Dificultad:** 2/3 | **Versión:** v4 | **Estado:** `auto_verified`
- **Guía clínica:** NCCN Breast Cancer v4.2026: BINV-12 / ESMO Early Breast Cancer 2024: Sec 4.4
- **Ensayos respaldados:** **OlympiA** (10.1056/nejmoa2105215)

**Viñeta clínica:**
> Mujer de 39 años, premenopáusica, con mutación patogénica germinal confirmada en BRCA1, diagnosticada con carcinoma mamario estadio IIIA (cT3 cN1 M0) RH+/HER2− (RE 80%, RP 40%, HER2 1+, grado 3). Recibe quimioterapia neoadyuvante con 4 ciclos de AC dosis densa seguidos de 4 ciclos de paclitaxel. En la cirugía definitiva (mastectomía con vaciamiento axilar), el estudio patológico demuestra enfermedad residual invasiva: ypT2 ypN1a (tumor residual de 2.8 cm, 2 de 14 ganglios con metástasis), con puntaje CPS+EG de 3. Contexto: Recursos limitados con pago parcial.

**Pregunta:** ¿Cuál es el tratamiento adyuvante sistémico de elección recomendado para reducir el riesgo de recurrencia invasiva según el ensayo clínico OlympiA?

**Opciones:**
- **[A]** Olaparib oral (300 mg cada 12 horas durante 1 año) en combinación con supresión de la función ovárica y terapia endocrina adyuvante. **(CORRECTA)**
  - *Justificación:* En pacientes con cáncer de mama temprano RH+/HER2− portadoras de mutación germinal en BRCA1/2 y enfermedad residual post-neoadyuvancia con puntaje CPS+EG ≥ 3, el ensayo OlympiA demostró que 1 año de olaparib adyuvante mejora significativamente la supervivencia libre de enfermedad invasiva a 3 años (85.9% vs 77.1%; HR 0.58; IC 99.5%: 0.41 a 0.82; P < 0.001) y la supervivencia libre de enfermedad a distancia (87.5% vs 80.4%; HR 0.57; IC 99.5%: 0.39 a 0.83; P < 0.001). En recursos limitados con pago parcial, olaparib está disponible bajo esquemas de copago.
- **[B]** Capecitabina oral en monoterapia durante 6 a 8 ciclos (días 1 a 14 cada 21 días) seguida de terapia endocrina.
  - *Justificación:* En portadoras de mutación germinal patogénica en BRCA1/2 con enfermedad residual post-neoadyuvancia de alto riesgo (CPS+EG ≥ 3), el inhibidor de PARP olaparib es el tratamiento prioritario con beneficio específico demostrado en OlympiA frente a capecitabina, cuyo beneficio en CREATE-X se evidenció en triple negativo residual.
- **[C]** Supresión ovárica con agonista de GnRH combinada con tamoxifeno en monoterapia omitiendo inhibidores de PARP.
  - *Justificación:* Omitir olaparib priva a una paciente de 39 años con residuo de alto riesgo (CPS+EG de 3) y mutación gBRCA1 de una reducción sustancial de recurrencia invasiva demostrada en OlympiA.
- **[D]** Trastuzumab emtansina (T-DM1) intravenoso durante 14 ciclos.
  - *Justificación:* Trastuzumab emtansina está indicado exclusivamente en tumores HER2-positivos con enfermedad residual invasiva post-neoadyuvancia según el ensayo KATHERINE, no en tumores HER2-negativos.
- **[E]** Pembrolizumab adyuvante durante 9 ciclos combinado con tamoxifeno.
  - *Justificación:* La inmunoterapia adyuvante post-neoadyuvancia está indicada en cáncer triple negativo según KEYNOTE-522, no en tumores luminales RH-positivos.

**Justificación general:** En mujeres premenopáusicas con carcinoma mamario temprano RH+/HER2− (RE 80%, RP 40%, grado 3) con mutación patogénica germinal en BRCA1 que presentan enfermedad residual invasiva post-neoadyuvancia ypT2 ypN1a y puntaje CPS+EG de 3 (derivado de estadio clínico inicial IIIA [cT3 cN1 M0], grado 3 y estado de receptores hormonales), el ensayo fase 3 OlympiA validó el uso de olaparib oral (300 mg cada 12 horas) durante 1 año en adición al tratamiento endocrino estándar. En el análisis intermedio preespecificado con mediana de seguimiento de 2.5 años, olaparib logró una supervivencia libre de enfermedad invasiva a 3 años de 85.9% frente a 77.1% con placebo (diferencia, 8.8 puntos porcentuales; IC 95%: 4.5 a 13.0; HR 0.58; IC 99.5%: 0.41 a 0.82; P < 0.001) y supervivencia libre de enfermedad a distancia a 3 años de 87.5% frente a 80.4% (diferencia, 7.1 puntos porcentuales; IC 95%: 3.0 a 11.1; HR 0.57; IC 99.5%: 0.39 a 0.83; P < 0.001). En recursos limitados con pago parcial, los inhibidores de PARP están disponibles bajo cobertura compartida.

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


### Caso Clínico Regenerado: `c53b3af3` (sustituye a `11205aea`)

- **ID corto:** `c53b3af3` | **ID previo sustituido:** `11205aea`
- **UUID:** `c53b3af3-dcdc-4913-b190-e4f1dd80bf1f` | **Tipo:** `clinical_case` | **Tier:** 3 (Recursos limitados) | **Competencia:** `treatment_selection`
- **Dificultad:** 1/3 | **Versión:** v4 | **Estado:** `auto_verified`
- **Guía clínica:** NCCN Breast Cancer v4.2026: BINV-12 / ESMO Early Breast Cancer 2024: Sec 4.1
- **Ensayos respaldados:** **SOFT** (10.1056/nejmoa1803164)

**Viñeta clínica:**
> Mujer de 46 años, premenopáusica, diagnosticada con carcinoma mamario infiltrante RH+/HER2− (RE 95%, RP 90%, HER2 1+ por IHC, Ki-67 10%, grado histológico 1). Se le realiza cirugía conservadora de mama con biopsia de ganglio centinela, confirmando estadio patológico pT2 pN0 (tumor de 2.4 cm, 0 de 3 ganglios centinela afectados). No recibió quimioterapia debido al perfil Luminal A de bajo riesgo clínico-patológico. Contexto: Recursos limitados.

**Pregunta:** ¿Cuál es el tratamiento adyuvante sistémico estándar y disponible de elección para esta paciente?

**Opciones:**
- **[A]** Tamoxifeno oral 20 mg/día durante 5 a 10 años. **(CORRECTA)**
  - *Justificación:* Es el estándar de adyuvancia endocrina en premenopáusicas con tumores Luminal A pT2 pN0, altamente eficaz y plenamente disponible en recursos limitados.
- **[B]** Anastrozol oral 1 mg/día en monoterapia durante 5 años.
  - *Justificación:* Los inhibidores de aromatasa en monoterapia están contraindicados en mujeres premenopáusicas con función ovárica conservada debido a que inducen hiperestimulación ovárica.
- **[C]** Quimioterapia adyuvante con esquema de antraciclinas y taxanos seguida de tamoxifeno.
  - *Justificación:* En tumores pN0 con perfil biológico clásico Luminal A (grado 1, Ki-67 10%), la quimioterapia citotóxica no aporta beneficio significativo frente al tratamiento endocrino solo.
- **[D]** Inhibidor de aromatasa combinado con abemaciclib oral durante 2 años.
  - *Justificación:* Abemaciclib está indicado en pacientes de alto riesgo con compromiso ganglionar según monarchE, y no está disponible en recursos limitados.
- **[E]** Terapia endocrina combinada con tamoxifeno más anastrozol de forma simultánea.
  - *Justificación:* La combinación simultánea de tamoxifeno e inhibidores de aromatasa no aporta beneficio adicional y demostró mayor toxicidad en el ensayo ATAC.

**Justificación general:** En mujeres premenopáusicas con cáncer de mama temprano RH+/HER2− (RE 95%, RP 90%, Ki-67 10%, grado histológico 1) de bajo riesgo clínico-patológico con ganglios axilares negativos (pN0), el tratamiento hormonal de elección es tamoxifeno 20 mg/día por 5 a 10 años. En el ensayo clínico SOFT, las pacientes premenopáusicas que no requirieron quimioterapia presentaron un pronóstico favorable a 8 años con tamoxifeno en monoterapia, por lo que la adición de supresión de la función ovárica no aporta un beneficio clínico relevante que justifique su toxicidad en este subgrupo de bajo riesgo. En el entorno de recursos limitados, tamoxifeno es el agente oncológico esencial plenamente disponible.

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

