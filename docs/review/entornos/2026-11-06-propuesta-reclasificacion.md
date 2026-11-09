# Propuesta Exhaustiva de Reclasificación de Entornos (Modelo de Dos Entornos)

**Documento de Trabajo para Revisión del Dr. David Ramírez y Coordinador**  
**Fecha:** 2026-11-06  
**Estado:** PROPUESTA DETERMINISTA (SOLO LECTURA · CERO MODIFICACIONES EN BD)  
**Referencia de Entornos:** [docs/TIERS.md](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/TIERS.md)  

> [!IMPORTANT]
> **Regla de oro de gobernanza clínica:** Este documento presenta la auditoría exhaustiva y propuesta determinista del agente para todas las piezas afectadas por la transición de 3 a 2 entornos de recursos. **El agente no ha aplicado ningún veredicto ni modificado ninguna fila en la base de datos.** La reclasificación de cada pieza se ejecutará única y exclusivamente tras la firma formal del veredicto correspondiente por parte del coordinador y aprobación del Dr. Ramírez.

## 1. Resumen Ejecutivo y Tabla Global

Conforme a la decisión del Dr. Ramírez del 2026-11-06, OncoTrainer migra de un esquema de 3 niveles a un esquema de dos entornos en los extremos:
- **Recursos limitados (Tier 3):** Hospital público, sin copago ni pago de bolsillo. Conserva íntegra su canasta básica de fármacos esenciales.
- **Recursos óptimos (Tier 1):** Sistema de salud con acceso completo a guías internacionales vigentes. Absorbe todo lo que previamente correspondía a "pago parcial".
- **Tier 2 (Retirado):** Queda retirado formalmente. Ningún contenido nuevo puede tener `tier = 2`.
- **Nomenclatura prohibida:** En ningún texto visible al usuario puede figurar "Tier", "Tier 1/2/3", "Nivel 1/2/3", "pago parcial" ni "acceso completo".

### 1.1 Tabla Resumen por Escenario y Categoría (187 Preguntas Auditadas)

| Escenario Clínico | Cat. A (Limitados) | Cat. B (Óptimos) | Cat. C (Regenerar) | Cat. D (Solo texto) | Total Piezas |
|---|:---:|:---:|:---:|:---:|:---:|
| `tn-temprano` | 4 | 10 | 0 | 12 | **26** |
| `her2-temprano` | 2 | 1 | 9 | 31 | **43** |
| `rh-adyuvante` | 2 | 9 | 0 | 17 | **28** |
| `her2-metastasico` | 1 | 2 | 3 | 23 | **29** |
| `rh-metastasico` | 0 | 9 | 2 | 24 | **35** |
| `tn-metastasico` | 2 | 8 | 0 | 16 | **26** |
| **TOTAL GENERAL** | **11** | **39** | **14** | **123** | **187** |

**Definición de Categorías:**
- **Categoría A (11 piezas):** Casos originarios de Tier 2 cuya conducta médica y prescripción emplean únicamente la canasta básica autorizada de Recursos limitados (Tier 3), siendo el estándar de oro en hospital público. Se reclasifican a `tier: 3`.
- **Categoría B (39 piezas):** Casos originarios de Tier 2 que prescriben la terapia estándar de Recursos óptimos (Tier 1) según guías internacionales (pembrolizumab, inhibidores de CDK4/6, talazoparib/olaparib, Oncotype DX, etc.) que estaban en Tier 2 por copago. Se reclasifican a `tier: 1` con sustitución de nomenclatura.
- **Categoría C (14 piezas):** Casos originarios de Tier 2 formulados como **compromiso clínico subóptimo por falta de recursos de óptimos** (omisión de pertuzumab, omisión de T-DM1 en residuo invasivo, esquema PERSEPHONE de 6 meses, omisión de neratinib o terapias dirigidas pos-CDK4/6). No pueden pasar a Tier 1 (la respuesta correcta sería errónea en guías) ni a Tier 3. **Requieren regeneración completa** con las plantillas v7.
- **Categoría D (123 piezas):** Preguntas ya publicadas en `tier: 1` o `tier: 3` que conservan términos prohibidos o menciones heredadas ("acceso completo", "pago parcial", "Tier 1", "Tier 3"). No cambian de tier; solo requieren edición textual mecánica.

### 1.2 Otras Piezas Afectadas del Grafo de Contenido

| Tipo de Entidad | Cantidad Afectada | Naturaleza del Cambio Propuesto |
|---|:---:|---|
| **Nodos de Algoritmo** | 13 | Pasan de `tiers: [1, 2, 3]` a `tiers: [1, 3]` y se limpian las menciones en `tier_note`. |
| **Aristas de Algoritmo** | 0 de 17 | Todas las 17 aristas de `her2-temprano` fueron auditadas: ninguna posee columna `tiers` ni texto condicionado. No requieren modificación. |
| **Flashcards** | 2 | Sustitución de términos "Tier 2/3" y "Tier 1" en el campo `detail` (APHINITY y PERSEPHONE). |
| **Capítulos de Ruta** | 2 | Reemplazo de "acceso completo" y reestructuración de la lista de 3 tiers a 2 entornos (APHINITY y KATHERINE). |

---

## 2. Categoría A · Reclasificación a Recursos Limitados (Tier 3)

Total: **11 preguntas**. Todas las conductas emplean fármacos disponibles en la canasta básica de hospital público (antraciclinas, taxanos, capecitabina, ciclofosfamida, hormonoterapia estándar, trastuzumab IV, filgrastim, SRS) y corresponden al mejor estándar de cuidado vigente sin necesidad de copago.

### 2.1 [`ff1c3673`] Carcinoma triple negativo cT1c cN0 (1.2 cm): no elegibilidad estricta para pembrolizumab neoadyuvante

- **ID:** `ff1c3673-b706-40fb-85b8-927e07312898` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría A** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción B):** No cumple los criterios de inclusión del ensayo KEYNOTE-522 (cT1c con cN1-2 o cT2-4 con cN0-2); se debe indicar cirugía inicial de entrada o quimioterapia neoadyuvante estándar sin pembrolizumab.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Pembrolizumab
- **Guía clínica anclada:** NCCN Breast Cancer Guidelines v4.2026: TNBC-2; ESMO Early Breast Cancer CPG 2024: Sec 4.2
- **Justificación clínica:** La conducta médica es el estándar clínico vigente y aplicable en un hospital público con Recursos limitados (Tier 3), empleando exclusivamente la canasta básica autorizada (quimioterapia citotóxica estándar, hormonoterapia, trastuzumab IV, soporte con filgrastim o radiocirugía). No depende de pruebas genómicas de alto costo ni terapias biológicas avanzadas.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 41 años consulta por nódulo mamario palpable de 1.2 cm sin afectación ganglionar clínica ni ecográfica (cT1c cN0 M0). La biopsia revela carcinoma ductal infiltrante grado 3, RE 0 %, RP 0 %, HER2 0, Ki-67 65 %. La paciente solicita recibir quimioterapia neoadyuvante combinada con pembrolizumab tras haber leído sobre los avances del esquema KEYNOTE-522. Contexto: Recursos limitados con pago parcial con acceso a inmunoterapia en recursos limitados con pago parcial.
  * *Después:* Mujer de 41 años consulta por nódulo mamario palpable de 1.2 cm sin afectación ganglionar clínica ni ecográfica (cT1c cN0 M0). La biopsia revela carcinoma ductal infiltrante grado 3, RE 0 %, RP 0 %, HER2 0, Ki-67 65 %. La paciente solicita recibir quimioterapia neoadyuvante combinada con pembrolizumab tras haber leído sobre los avances del esquema KEYNOTE-522. Contexto: Recursos limitados.

### 2.2 [`5f81d002`] Manejo adyuvante tras neoadyuvancia sin inmunoterapia en carcinoma mamario triple negativo con enfermedad residual

- **ID:** `5f81d002-6fe7-44f5-b822-e604b51f718f` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría A** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción A):** Capecitabina oral 1250 mg/m² dos veces al día los días 1 a 14 cada 21 días por 6 a 8 ciclos.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Pembrolizumab, Prueba germinal BRCA1/2
- **Guía clínica anclada:** NCCN Guidelines Breast Cancer v2.2024: BINV-J
- **Justificación clínica:** La conducta médica es el estándar clínico vigente y aplicable en un hospital público con Recursos limitados (Tier 3), empleando exclusivamente la canasta básica autorizada (quimioterapia citotóxica estándar, hormonoterapia, trastuzumab IV, soporte con filgrastim o radiocirugía). No depende de pruebas genómicas de alto costo ni terapias biológicas avanzadas.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 55 años, posmenopáusica, con antecedente de artritis reumatoide activa en tratamiento inmunosupresor. Fue diagnosticada de carcinoma ductal infiltrante triple negativo en mama derecha cT2 cN0 M0. Debido a su enfermedad autoinmune activa, no recibió inmunoterapia neoadyuvante y completó 4 ciclos de paclitaxel + carboplatino seguidos de 4 ciclos de doxorrubicina + ciclofosfamida. Posterior a la cirugía conservadora de mama y biopsia de ganglio centinela, el informe anatomopatológico muestra una respuesta patológica incompleta con un foco residual invasivo de 1.2 cm (ypT1c) y 0/3 ganglios (ypN0). El estudio genético germinal para mutaciones en BRCA1/2 resultó negativo. Contexto: Recursos limitados con pago parcial.
  * *Después:* Paciente de 55 años, posmenopáusica, con antecedente de artritis reumatoide activa en tratamiento inmunosupresor. Fue diagnosticada de carcinoma ductal infiltrante triple negativo en mama derecha cT2 cN0 M0. Debido a su enfermedad autoinmune activa, no recibió inmunoterapia neoadyuvante y completó 4 ciclos de paclitaxel + carboplatino seguidos de 4 ciclos de doxorrubicina + ciclofosfamida. Posterior a la cirugía conservadora de mama y biopsia de ganglio centinela, el informe anatomopatológico muestra una respuesta patológica incompleta con un foco residual invasivo de 1.2 cm (ypT1c) y 0/3 ganglios (ypN0). El estudio genético germinal para mutaciones en BRCA1/2 resultó negativo. Contexto: Recursos limitados.
* **Justificación (`rationale`):**
  * *Antes:* Para pacientes con carcinoma mamario triple negativo temprano que no logran una respuesta patológica completa (ypT1c/ypN0) tras quimioterapia neoadyuvante estándar y no tienen mutación germinal en BRC...
  * *Después:* Para pacientes con carcinoma mamario triple negativo temprano que no logran una respuesta patológica completa (ypT1c/ypN0) tras quimioterapia neoadyuvante estándar y no tienen mutación germinal en BRC...
* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* En pacientes con cáncer de mama triple negativo que presentan enfermedad residual invasiva (no pCR) tras quimioterapia neoadyuvante con antraciclínas y taxanos, la administración de capecitabina adyuvante ha demostrado una mejora estadísticamente significativa en la supervivencia libre de enfermedad y en la supervivencia global (estudio CREATE-X). Dado que la paciente no recibió pembrolizumab neoadyuvante por contraindicación autoinmune y su prueba germinal BRCA es negativa, capecitabina es el estándar indicado disponible en recursos limitados con pago parcial.
  * *Opción A (explicación) Después:* En pacientes con cáncer de mama triple negativo que presentan enfermedad residual invasiva (no pCR) tras quimioterapia neoadyuvante con antraciclínas y taxanos, la administración de capecitabina adyuvante ha demostrado una mejora estadísticamente significativa en la supervivencia libre de enfermedad y en la supervivencia global (estudio CREATE-X). Dado que la paciente no recibió pembrolizumab neoadyuvante por contraindicación autoinmune y su prueba germinal BRCA es negativa, capecitabina es el estándar indicado disponible en Recursos limitados.
  * *Opción B (explicación) Antes:* Sacituzumab govitecan es un conjugado anticuerpo-fármaco indicado en enfermedad metastásica previamente tratada y no está disponible en recursos limitados con pago parcial (recursos limitados con pago parcial), además de no constituir un estándar aprobado en adyuvancia temprana post-neoadyuvancia.
  * *Opción B (explicación) Después:* Sacituzumab govitecan es un conjugado anticuerpo-fármaco indicado en enfermedad metastásica previamente tratada y no está disponible en Recursos limitados (Recursos limitados), además de no constituir un estándar aprobado en adyuvancia temprana post-neoadyuvancia.

### 2.3 [`6d401975`] Quimioterapia adyuvante en cáncer de mama RH+/HER2- con cardiopatía y afectación ganglionar (recursos limitados con pago parcial)

- **ID:** `6d401975-84fe-437a-bb8e-b8da35de2055` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría A** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción B):** Docetaxel y ciclofosfamida (TC).
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna)
- **Guía clínica anclada:** NCCN Breast Cancer v4.2024: BINV-12
- **Justificación clínica:** La conducta médica es el estándar clínico vigente y aplicable en un hospital público con Recursos limitados (Tier 3), empleando exclusivamente la canasta básica autorizada (quimioterapia citotóxica estándar, hormonoterapia, trastuzumab IV, soporte con filgrastim o radiocirugía). No depende de pruebas genómicas de alto costo ni terapias biológicas avanzadas.

**Reemplazos de texto propuestos (Antes → Después):**

* **Título:**
  * *Antes:* `Quimioterapia adyuvante en cáncer de mama RH+/HER2- con cardiopatía y afectación ganglionar (recursos limitados con pago parcial)`
  * *Después:* `Quimioterapia adyuvante en cáncer de mama RH+/HER2- con cardiopatía y afectación ganglionar (Recursos limitados)`
* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Recursos limitados con pago parcial. Una paciente de 70 años, posmenopáusica, con antecedentes de insuficiencia cardíaca congestiva (ICC) con una fracción de eyección del ventrículo izquierdo (FEVI) del 45% hace 2 años, se presenta para discutir la quimioterapia adyuvante. Fue diagnosticada con carcinoma ductal invasivo de mama izquierda, pT1c pN1 (2 de 10 ganglios positivos). Los receptores hormonales fueron positivos (RE 80%, RP 75%), HER2 negativo, y Ki-67 del 22%. Se realizó tumorectomía y linfadenectomía axilar. La función cardíaca actual es estable, pero se mantiene la FEVI reducida.
  * *Después:* Contexto: Recursos limitados. Una paciente de 70 años, posmenopáusica, con antecedentes de insuficiencia cardíaca congestiva (ICC) con una fracción de eyección del ventrículo izquierdo (FEVI) del 45% hace 2 años, se presenta para discutir la quimioterapia adyuvante. Fue diagnosticada con carcinoma ductal invasivo de mama izquierda, pT1c pN1 (2 de 10 ganglios positivos). Los receptores hormonales fueron positivos (RE 80%, RP 75%), HER2 negativo, y Ki-67 del 22%. Se realizó tumorectomía y linfadenectomía axilar. La función cardíaca actual es estable, pero se mantiene la FEVI reducida.
* **Justificación (`rationale`):**
  * *Antes:* La paciente es posmenopáusica con cáncer de mama RH+/HER2- y afectación ganglionar (2 ganglios positivos), lo que indica la necesidad de quimioterapia adyuvante. Sin embargo, presenta antecedentes de ...
  * *Después:* La paciente es posmenopáusica con cáncer de mama RH+/HER2- y afectación ganglionar (2 ganglios positivos), lo que indica la necesidad de quimioterapia adyuvante. Sin embargo, presenta antecedentes de ...

### 2.4 [`5869def3`] Manejo de segunda línea en triple negativo metastásico con neurotoxicidad previa por paclitaxel

- **ID:** `5869def3-616b-4c3f-80b8-1161ad106db4` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría A** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción A):** Capecitabina en monoterapia oral
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna)
- **Guía clínica anclada:** NCCN Guidelines Breast Cancer v2.2024: BINV-16
- **Justificación clínica:** La conducta médica es el estándar clínico vigente y aplicable en un hospital público con Recursos limitados (Tier 3), empleando exclusivamente la canasta básica autorizada (quimioterapia citotóxica estándar, hormonoterapia, trastuzumab IV, soporte con filgrastim o radiocirugía). No depende de pruebas genómicas de alto costo ni terapias biológicas avanzadas.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Recursos limitados con pago parcial. Paciente femenina de 64 años con cáncer de mama triple negativo metastásico (RE 0 %, RP 0 %, HER2 0, Ki-67 65 %, PD-L1 CPS < 1, gBRCA1/2 no mutado). Completó primera línea de tratamiento con paclitaxel semanal y carboplatino, logrando respuesta parcial con una supervivencia libre de progresión de 9 meses. Actualmente presenta progresión ganglionar retroperitoneal sintomática. Como toxicidad residual de la primera línea, presenta neuropatía periférica sensitiva grado 2. Mantiene ECOG 1 y analítica sanguínea con recuentos hemáticos y función hepática y renal normales.
  * *Después:* Contexto: Recursos limitados. Paciente femenina de 64 años con cáncer de mama triple negativo metastásico (RE 0 %, RP 0 %, HER2 0, Ki-67 65 %, PD-L1 CPS < 1, gBRCA1/2 no mutado). Completó primera línea de tratamiento con paclitaxel semanal y carboplatino, logrando respuesta parcial con una supervivencia libre de progresión de 9 meses. Actualmente presenta progresión ganglionar retroperitoneal sintomática. Como toxicidad residual de la primera línea, presenta neuropatía periférica sensitiva grado 2. Mantiene ECOG 1 y analítica sanguínea con recuentos hemáticos y función hepática y renal normales.
* **Justificación (`rationale`):**
  * *Antes:* En el contexto de recursos limitados con pago parcial, donde no se dispone de anticuerpos conjugados (sacituzumab govitecan), el tratamiento de segunda línea en tumores BRCA no mutados se basa en la s...
  * *Después:* En el contexto de Recursos limitados, donde no se dispone de anticuerpos conjugados (sacituzumab govitecan), el tratamiento de segunda línea en tumores BRCA no mutados se basa en la selección de agent...
* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* Capecitabina es un citotóxico oral activo en el tratamiento del cáncer de mama metastásico pretratado. Dado que la paciente presenta una neuropatía periférica grado 2 secundaria al taxano de primera línea, capecitabina representa la elección más adecuada por carecer de neurotoxicidad y estar plenamente disponible en el entorno de recursos limitados con pago parcial.
  * *Opción A (explicación) Después:* Capecitabina es un citotóxico oral activo en el tratamiento del cáncer de mama metastásico pretratado. Dado que la paciente presenta una neuropatía periférica grado 2 secundaria al taxano de primera línea, capecitabina representa la elección más adecuada por carecer de neurotoxicidad y estar plenamente disponible en el entorno de Recursos limitados.
  * *Opción E (explicación) Antes:* Aunque sacituzumab govitecan es el estándar de segunda línea tras el ensayo ASCENT en recursos óptimos, los anticuerpos conjugados no están disponibles en los hospitales de recursos limitados con pago parcial.
  * *Opción E (explicación) Después:* Aunque sacituzumab govitecan es el estándar de segunda línea tras el ensayo ASCENT en recursos óptimos, los anticuerpos conjugados no están disponibles en los hospitales de Recursos limitados.

### 2.5 [`0fe83131`] Triple negativo metastásico sin dianas moleculares en recursos limitados con pago parcial (PD-L1 negativo, gBRCA salvaje): quimioterapia estándar

- **ID:** `0fe83131-62af-4846-b2ac-6d64decf7b47` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría A** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción B):** Quimioterapia estándar citotóxica (como paclitaxel semanal o gemcitabina más carboplatino) sin pembrolizumab; en KEYNOTE-355 no se demostró beneficio en supervivencia con CPS <10.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Gemcitabina, Pembrolizumab, Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** ESMO Metastatic Breast Cancer CPG 2026: Sec 5.1; NCCN Breast Cancer Guidelines v4.2026: BINV-20
- **Justificación clínica:** La conducta médica es el estándar clínico vigente y aplicable en un hospital público con Recursos limitados (Tier 3), empleando exclusivamente la canasta básica autorizada (quimioterapia citotóxica estándar, hormonoterapia, trastuzumab IV, soporte con filgrastim o radiocirugía). No depende de pruebas genómicas de alto costo ni terapias biológicas avanzadas.

**Reemplazos de texto propuestos (Antes → Después):**

* **Título:**
  * *Antes:* `Triple negativo metastásico sin dianas moleculares en recursos limitados con pago parcial (PD-L1 negativo, gBRCA salvaje): quimioterapia estándar`
  * *Después:* `Triple negativo metastásico sin dianas moleculares en Recursos limitados (PD-L1 negativo, gBRCA salvaje): quimioterapia estándar`
* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 56 años con adenocarcinoma mamario ductal infiltrante triple negativo metastásico hepático y ganglionar de novo (RE 0 %, RP 0 %, HER2 0). El estudio molecular reporta PD-L1 CPS de 2 (negativo, umbral <10) y panel germinal sin mutaciones en BRCA1 ni BRCA2 (salvaje). En el hospital provincial de nivel intermedio no se dispone de anticuerpos conjugados (sacituzumab govitecan ni datopotamab deruxtecan), pero se cuenta con quimioterapia estándar citotóxica intravenosa. La paciente presenta buen estado general (ECOG 0) y función orgánica normal. Contexto: Recursos limitados con pago parcial.
  * *Después:* Mujer de 56 años con adenocarcinoma mamario ductal infiltrante triple negativo metastásico hepático y ganglionar de novo (RE 0 %, RP 0 %, HER2 0). El estudio molecular reporta PD-L1 CPS de 2 (negativo, umbral <10) y panel germinal sin mutaciones en BRCA1 ni BRCA2 (salvaje). En el hospital provincial de nivel intermedio no se dispone de anticuerpos conjugados (sacituzumab govitecan ni datopotamab deruxtecan), pero se cuenta con quimioterapia estándar citotóxica intravenosa. La paciente presenta buen estado general (ECOG 0) y función orgánica normal. Contexto: Recursos limitados.
* **Justificación (`rationale`):**
  * *Antes:* En el ensayo clínico de fase III KEYNOTE-355, la adición de pembrolizumab a la quimioterapia de primera línea en cáncer de mama triple negativo avanzado prolongó de forma estadísticamente significativ...
  * *Después:* En el ensayo clínico de fase III KEYNOTE-355, la adición de pembrolizumab a la quimioterapia de primera línea en cáncer de mama triple negativo avanzado prolongó de forma estadísticamente significativ...
* **Opciones y explicaciones:**
  * *Opción B (explicación) Antes:* Correcta. En pacientes con cáncer de mama triple negativo metastásico con PD-L1 CPS <10 y sin mutación germinal en BRCA, el ensayo KEYNOTE-355 demostró que la adición de pembrolizumab no aporta beneficio estadísticamente significativo en supervivencia, siendo la quimioterapia sola el tratamiento estándar de elección en entornos recursos limitados con pago parcial. Como contraste, en acceso completo las guías ESMO 2026 recomiendan considerar anticuerpos conjugados si están disponibles.
  * *Opción B (explicación) Después:* Correcta. En pacientes con cáncer de mama triple negativo metastásico con PD-L1 CPS <10 y sin mutación germinal en BRCA, el ensayo KEYNOTE-355 demostró que la adición de pembrolizumab no aporta beneficio estadísticamente significativo en supervivencia, siendo la quimioterapia sola el tratamiento estándar de elección en entornos Recursos limitados. Como contraste, en Recursos óptimos las guías ESMO 2026 recomiendan considerar anticuerpos conjugados si están disponibles.

### 2.6 [`e3c38e87`] Selección de esquema de quimioterapia adyuvante en cáncer de mama triple negativo operado de entrada

- **ID:** `e3c38e87-5e75-41c6-84c9-dd0994d8795e` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría A** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción D):** Doxorrubicina 60 mg/m² + ciclofosfamida 600 mg/m² IV cada 2 semanas por 4 ciclos, seguido de paclitaxel 175 mg/m² IV cada 2 semanas por 4 ciclos con soporte de filgrastim (dosis densas).
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), G-CSF (filgrastim)
- **Guía clínica anclada:** ESMO Early Breast Cancer 2024: Sec 4.2
- **Justificación clínica:** La conducta médica es el estándar clínico vigente y aplicable en un hospital público con Recursos limitados (Tier 3), empleando exclusivamente la canasta básica autorizada (quimioterapia citotóxica estándar, hormonoterapia, trastuzumab IV, soporte con filgrastim o radiocirugía). No depende de pruebas genómicas de alto costo ni terapias biológicas avanzadas.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 44 años, premenopáusica, sin comorbilidades conocidas. Fue sometida a mastectomía total izquierda con vaciamiento axilar de entrada tras el hallazgo de un nódulo mamario sintomático. El reporte de patología quirúrgica revela un carcinoma ductal infiltrante de 2.8 cm, grado histológico 3, con bordes libres y 2 de 14 ganglios axilares comprometidos por metástasis (pT2 pN1a M0). Los estudios inmunohistoquímicos confirman fenotipo triple negativo (RE 0%, RP 0%, HER2 0, Ki-67 65%). La paciente presenta ECOG 0, fracción de eyección del ventrículo izquierdo del 62% y función renal y hepática normales. Contexto: Recursos limitados con pago parcial.
  * *Después:* Paciente de 44 años, premenopáusica, sin comorbilidades conocidas. Fue sometida a mastectomía total izquierda con vaciamiento axilar de entrada tras el hallazgo de un nódulo mamario sintomático. El reporte de patología quirúrgica revela un carcinoma ductal infiltrante de 2.8 cm, grado histológico 3, con bordes libres y 2 de 14 ganglios axilares comprometidos por metástasis (pT2 pN1a M0). Los estudios inmunohistoquímicos confirman fenotipo triple negativo (RE 0%, RP 0%, HER2 0, Ki-67 65%). La paciente presenta ECOG 0, fracción de eyección del ventrículo izquierdo del 62% y función renal y hepática normales. Contexto: Recursos limitados.
* **Justificación (`rationale`):**
  * *Antes:* Para pacientes premenopáusicas con cáncer de mama triple negativo operado de entrada con ganglios positivos (pT2 pN1a M0), la quimioterapia adyuvante basada en antraciclinas y taxanos es obligatoria. ...
  * *Después:* Para pacientes premenopáusicas con cáncer de mama triple negativo operado de entrada con ganglios positivos (pT2 pN1a M0), la quimioterapia adyuvante basada en antraciclinas y taxanos es obligatoria. ...
* **Opciones y explicaciones:**
  * *Opción D (explicación) Antes:* En cáncer de mama temprano operado de entrada con afectación ganglionar o características de alto riesgo, los esquemas de quimioterapia secuencial con antraciclinas y taxanos administrados en dosis densas (cada 2 semanas con soporte de G-CSF) han demostrado una reducción superior de las recurrencias y una mejor supervivencia global en comparación con los esquemas trisemanales convencionales, según el metaanálisis del EBCTCG. Todos los fármacos y el factor estimulante de colonias están disponibles en recursos limitados con pago parcial.
  * *Opción D (explicación) Después:* En cáncer de mama temprano operado de entrada con afectación ganglionar o características de alto riesgo, los esquemas de quimioterapia secuencial con antraciclinas y taxanos administrados en dosis densas (cada 2 semanas con soporte de G-CSF) han demostrado una reducción superior de las recurrencias y una mejor supervivencia global en comparación con los esquemas trisemanales convencionales, según el metaanálisis del EBCTCG. Todos los fármacos y el factor estimulante de colonias están disponibles en Recursos limitados.

### 2.7 [`63df2683`] Vigilancia cardíaca durante trastuzumab adyuvante

- **ID:** `63df2683-3975-4925-8556-22eb17a3e1cc` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría A** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción C):** Medir la FEVI antes de iniciar trastuzumab y repetirla aproximadamente cada 3 meses durante el tratamiento.
- **Fármacos / pruebas que usa la opción correcta:** Trastuzumab
- **Guía clínica anclada:** ESMO Clinical Practice Guidelines on cardio-oncology; ficha técnica de trastuzumab.
- **Justificación clínica:** La conducta médica es el estándar clínico vigente y aplicable en un hospital público con Recursos limitados (Tier 3), empleando exclusivamente la canasta básica autorizada (quimioterapia citotóxica estándar, hormonoterapia, trastuzumab IV, soporte con filgrastim o radiocirugía). No depende de pruebas genómicas de alto costo ni terapias biológicas avanzadas.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 55 años con carcinoma de mama HER2+ pT2 pN1a, RE 70 %. Completó 4 ciclos de doxorrubicina y ciclofosfamida y va a iniciar paclitaxel semanal con trastuzumab. Hipertensa controlada, sin antecedente de cardiopatía. FEVI basal previa a la antraciclina: 64 %. Contexto: Recursos limitados con pago parcial; hay ecocardiografía disponible.
  * *Después:* Mujer de 55 años con carcinoma de mama HER2+ pT2 pN1a, RE 70 %. Completó 4 ciclos de doxorrubicina y ciclofosfamida y va a iniciar paclitaxel semanal con trastuzumab. Hipertensa controlada, sin antecedente de cardiopatía. FEVI basal previa a la antraciclina: 64 %. Contexto: Recursos limitados.

### 2.8 [`47557d6a`] Hormonoterapia adyuvante en cáncer de mama RH+/HER2- premenopáusico con afectación ganglionar (recursos limitados con pago parcial)

- **ID:** `47557d6a-140e-42d0-a84b-8113c0a7d969` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 6
- **Preclasificación determinista:** **Categoría A** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción B):** Supresión ovárica con agonista de GnRH más exemestano por 5 años.
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Agonistas de GnRH (goserelina, leuprolida)
- **Guía clínica anclada:** ESMO Early Breast Cancer 2024: Sec 4.2
- **Justificación clínica:** La conducta médica es el estándar clínico vigente y aplicable en un hospital público con Recursos limitados (Tier 3), empleando exclusivamente la canasta básica autorizada (quimioterapia citotóxica estándar, hormonoterapia, trastuzumab IV, soporte con filgrastim o radiocirugía). No depende de pruebas genómicas de alto costo ni terapias biológicas avanzadas.

**Reemplazos de texto propuestos (Antes → Después):**

* **Título:**
  * *Antes:* `Hormonoterapia adyuvante en cáncer de mama RH+/HER2- premenopáusico con afectación ganglionar (recursos limitados con pago parcial)`
  * *Después:* `Hormonoterapia adyuvante en cáncer de mama RH+/HER2- premenopáusico con afectación ganglionar (Recursos limitados)`
* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Recursos limitados con pago parcial. Una paciente de 38 años, premenopáusica, fue diagnosticada con carcinoma ductal invasivo de mama izquierda de 2.6 cm y 2 ganglios axilares macrometastásicos (pT2 pN1a). La inmunohistoquímica mostró receptores de estrógeno positivos (90%), receptores de progesterona positivos (85%), HER2 negativo (IHC 0) y Ki-67 del 26%. Recibió quimioterapia adyuvante con esquema AC seguido de paclitaxel completada con éxito. En la consulta multidisciplinaria se evalúa la mejor estrategia de hormonoterapia adyuvante disponible en su nivel hospitalario.
  * *Después:* Contexto: Recursos limitados. Una paciente de 38 años, premenopáusica, fue diagnosticada con carcinoma ductal invasivo de mama izquierda de 2.6 cm y 2 ganglios axilares macrometastásicos (pT2 pN1a). La inmunohistoquímica mostró receptores de estrógeno positivos (90%), receptores de progesterona positivos (85%), HER2 negativo (IHC 0) y Ki-67 del 26%. Recibió quimioterapia adyuvante con esquema AC seguido de paclitaxel completada con éxito. En la consulta multidisciplinaria se evalúa la mejor estrategia de hormonoterapia adyuvante disponible en su nivel hospitalario.
* **Justificación (`rationale`):**
  * *Antes:* Para pacientes premenopáusicas con cáncer de mama temprano RH+/HER2- de alto riesgo que requirieron quimioterapia adyuvante, el análisis conjunto de los ensayos de fase III SOFT y TEXT demostró que la...
  * *Después:* Para pacientes premenopáusicas con cáncer de mama temprano RH+/HER2- de alto riesgo que requirieron quimioterapia adyuvante, el análisis conjunto de los ensayos de fase III SOFT y TEXT demostró que la...
* **Opciones y explicaciones:**
  * *Opción B (explicación) Antes:* Para pacientes premenopáusicas con cáncer de mama RH+ y afectación ganglionar (considerado de alto riesgo), la combinación de supresión ovárica (OS) con un inhibidor de aromatasa (como exemestano) ha demostrado ser superior a tamoxifeno solo o tamoxifeno con OS en términos de supervivencia libre de enfermedad, según los resultados de los ensayos SOFT y TEXT. Esta es la opción más efectiva disponible en recursos limitados con pago parcial para este perfil de paciente.
  * *Opción B (explicación) Después:* Para pacientes premenopáusicas con cáncer de mama RH+ y afectación ganglionar (considerado de alto riesgo), la combinación de supresión ovárica (OS) con un inhibidor de aromatasa (como exemestano) ha demostrado ser superior a tamoxifeno solo o tamoxifeno con OS en términos de supervivencia libre de enfermedad, según los resultados de los ensayos SOFT y TEXT. Esta es la opción más efectiva disponible en Recursos limitados para este perfil de paciente.

### 2.9 [`1d9b9f00`] Oligometástasis cerebral solitaria en cáncer HER2+: indicación de radiocirugía estereotáctica (SRS) para preservar función cognitiva

- **ID:** `1d9b9f00-465b-4253-9357-e0f43ae699c0` | **Escenario:** `her2-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría A** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción D):** Radiocirugía estereotáctica (SRS) focal sobre la lesión parietal única, evitando la radioterapia holocraneal para prevenir el deterioro neurocognitivo y la pérdida de memoria.
- **Fármacos / pruebas que usa la opción correcta:** Radiocirugía estereotáctica (SRS)
- **Guía clínica anclada:** ESMO Metastatic Breast Cancer CPG 2026: Sec 4.3; NCCN Guidelines for Central Nervous System Cancers v1.2026
- **Justificación clínica:** La conducta médica es el estándar clínico vigente y aplicable en un hospital público con Recursos limitados (Tier 3), empleando exclusivamente la canasta básica autorizada (quimioterapia citotóxica estándar, hormonoterapia, trastuzumab IV, soporte con filgrastim o radiocirugía). No depende de pruebas genómicas de alto costo ni terapias biológicas avanzadas.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 53 años con cáncer de mama HER2 positivo metastásico bien controlado sistémicamente con paclitaxel y trastuzumab presenta una crisis comicial aislada. La resonancia magnética cerebral con contraste evidencia una lesión metastásica única de 2.1 cm en corteza parietal derecha con edema circundante moderado, sin otras lesiones encefálicas. La tomografía toracoabdominal confirma respuesta completa extracraneal. Se dispone de radiocirugía estereotáctica (SRS) y de radioterapia holocraneal. Contexto: Recursos limitados con pago parcial.
  * *Después:* Mujer de 53 años con cáncer de mama HER2 positivo metastásico bien controlado sistémicamente con paclitaxel y trastuzumab presenta una crisis comicial aislada. La resonancia magnética cerebral con contraste evidencia una lesión metastásica única de 2.1 cm en corteza parietal derecha con edema circundante moderado, sin otras lesiones encefálicas. La tomografía toracoabdominal confirma respuesta completa extracraneal. Se dispone de radiocirugía estereotáctica (SRS) y de radioterapia holocraneal. Contexto: Recursos limitados.

### 2.10 [`687ecd79`] Carcinoma de mama triple negativo temprano pT1c pN0 resecado quirúrgicamente

- **ID:** `687ecd79-af06-4f8e-ab09-8e1fe3a718b0` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría A** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción B):** Quimioterapia adyuvante sistémica con esquema de docetaxel y ciclofosfamida (TC) por 4 ciclos.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna)
- **Guía clínica anclada:** NCCN Guidelines Breast Cancer v1.2024: BINV-10 / ESMO Early Breast Cancer Guidelines 2024: Sec 4.1
- **Justificación clínica:** La conducta médica es el estándar clínico vigente y aplicable en un hospital público con Recursos limitados (Tier 3), empleando exclusivamente la canasta básica autorizada (quimioterapia citotóxica estándar, hormonoterapia, trastuzumab IV, soporte con filgrastim o radiocirugía). No depende de pruebas genómicas de alto costo ni terapias biológicas avanzadas.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 52 años, posmenopáusica, sin comorbilidades. Consultó tras el hallazgo mamográfico de una lesión nodular en la mama derecha. Se le realizó tumorectomía mamaria con biopsia de ganglio centinela. La anatomía patológica reportó un carcinoma ductal infiltrante de 1.4 cm de diámetro mayor (pT1c), con márgenes quirúrgicos ampliamente libres. El ganglio centinela fue negativo para metástasis (0/2, pN0). El estudio de inmunohistoquímica confirmó receptores de estrógeno 0%, receptores de progesterona 0%, HER2 0 y Ki-67 del 45%. La paciente presenta un excelente estado funcional (ECOG 0). Contexto: Recursos limitados con pago parcial.
  * *Después:* Paciente de 52 años, posmenopáusica, sin comorbilidades. Consultó tras el hallazgo mamográfico de una lesión nodular en la mama derecha. Se le realizó tumorectomía mamaria con biopsia de ganglio centinela. La anatomía patológica reportó un carcinoma ductal infiltrante de 1.4 cm de diámetro mayor (pT1c), con márgenes quirúrgicos ampliamente libres. El ganglio centinela fue negativo para metástasis (0/2, pN0). El estudio de inmunohistoquímica confirmó receptores de estrógeno 0%, receptores de progesterona 0%, HER2 0 y Ki-67 del 45%. La paciente presenta un excelente estado funcional (ECOG 0). Contexto: Recursos limitados.
* **Justificación (`rationale`):**
  * *Antes:* El cáncer de mama triple negativo presenta un comportamiento biológico agresivo. Para pacientes posmenopáusicas de 52 años operadas de entrada con estadios pT1c pN0 (> 1.0 cm, RE 0%, RP 0%, HER2 0, Ki...
  * *Después:* El cáncer de mama triple negativo presenta un comportamiento biológico agresivo. Para pacientes posmenopáusicas de 52 años operadas de entrada con estadios pT1c pN0 (> 1.0 cm, RE 0%, RP 0%, HER2 0, Ki...
* **Opciones y explicaciones:**
  * *Opción B (explicación) Antes:* Para pacientes de 52 años posmenopáusicas con cáncer de mama triple negativo en estadio pT1c pN0 (1.4 cm) operadas de entrada, las guías internacionales (NCCN y ESMO) recomiendan quimioterapia adyuvante sistémica. El esquema de docetaxel más ciclofosfamida (TC) durante 4 ciclos representa una alternativa estándar eficaz y bien tolerada en recursos limitados con pago parcial para tumores de riesgo intermedio.
  * *Opción B (explicación) Después:* Para pacientes de 52 años posmenopáusicas con cáncer de mama triple negativo en estadio pT1c pN0 (1.4 cm) operadas de entrada, las guías internacionales (NCCN y ESMO) recomiendan quimioterapia adyuvante sistémica. El esquema de docetaxel más ciclofosfamida (TC) durante 4 ciclos representa una alternativa estándar eficaz y bien tolerada en Recursos limitados para tumores de riesgo intermedio.

### 2.11 [`cf6244bb`] Manejo adyuvante de cáncer de mama HER2+ temprano cT1c cN0 en recursos limitados con pago parcial

- **ID:** `cf6244bb-7cbc-4be3-8310-c01a25d0e31f` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 5
- **Preclasificación determinista:** **Categoría A** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción C):** Cirugía de conservación mamaria con biopsia de ganglio centinela seguida de quimioterapia adyuvante con paclitaxel semanal por 12 semanas y trastuzumab IV por 1 año.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab
- **Guía clínica anclada:** NCCN Breast Cancer v4.2026: BINV-12
- **Justificación clínica:** La conducta médica es el estándar clínico vigente y aplicable en un hospital público con Recursos limitados (Tier 3), empleando exclusivamente la canasta básica autorizada (quimioterapia citotóxica estándar, hormonoterapia, trastuzumab IV, soporte con filgrastim o radiocirugía). No depende de pruebas genómicas de alto costo ni terapias biológicas avanzadas.

**Reemplazos de texto propuestos (Antes → Después):**

* **Título:**
  * *Antes:* `Manejo adyuvante de cáncer de mama HER2+ temprano cT1c cN0 en recursos limitados con pago parcial`
  * *Después:* `Manejo adyuvante de cáncer de mama HER2+ temprano cT1c cN0 en Recursos limitados`
* **Viñeta (`vignette`):**
  * *Antes:* Paciente femenina de 42 años, premenopáusica, sin comorbilidades. Acude por nódulo palpable en mama derecha. La mamografía y ecografía muestran una masa tumoral unicentrica de 14 mm. La biopsia con aguja gruesa confirma carcinoma ductal infiltrante de grado 2, RE 0%, RP 0%, HER2 3+ por inmunohistoquímica (HER2-enriquecido). La ecografía axilar y el rastreo de extensión descartan afectación ganglionar o metastásica (cT1c cN0 M0). FEVI basal de 64%. Contexto: Recursos limitados con pago parcial.
  * *Después:* Paciente femenina de 42 años, premenopáusica, sin comorbilidades. Acude por nódulo palpable en mama derecha. La mamografía y ecografía muestran una masa tumoral unicentrica de 14 mm. La biopsia con aguja gruesa confirma carcinoma ductal infiltrante de grado 2, RE 0%, RP 0%, HER2 3+ por inmunohistoquímica (HER2-enriquecido). La ecografía axilar y el rastreo de extensión descartan afectación ganglionar o metastásica (cT1c cN0 M0). FEVI basal de 64%. Contexto: Recursos limitados.
* **Justificación (`rationale`):**
  * *Antes:* Para pacientes con cáncer de mama HER2+ temprano en estadio cT1c cN0 (≤2 cm, ganglios negativos), el ensayo de fase II APT (Tolaney et al.) demostró que la cirugía primaria seguida de paclitaxel seman...
  * *Después:* Para pacientes con cáncer de mama HER2+ temprano en estadio cT1c cN0 (≤2 cm, ganglios negativos), el ensayo de fase II APT (Tolaney et al.) demostró que la cirugía primaria seguida de paclitaxel seman...
* **Opciones y explicaciones:**
  * *Opción B (explicación) Antes:* Aunque la neoadyuvancia es el estándar en tumores ≥T2 o N+, en estadios cT1c N0 la cirugía inicial con adyuvancia desescalada es preferible. Además, pertuzumab no está disponible en recursos limitados con pago parcial, lo que hace que esta opción sea inviable en este contexto.
  * *Opción B (explicación) Después:* Aunque la neoadyuvancia es el estándar en tumores ≥T2 o N+, en estadios cT1c N0 la cirugía inicial con adyuvancia desescalada es preferible. Además, pertuzumab no está disponible en Recursos limitados, lo que hace que esta opción sea inviable en este contexto.
  * *Opción C (explicación) Antes:* En tumores pequeños HER2+ cT1c cN0 (≤2 cm sin afectación ganglionar), la cirugía inicial seguida del esquema adyuvante desescalado del estudio APT (paclitaxel semanal + trastuzumab por 12 semanas, seguido de trastuzumab monoterapia hasta completar 1 año) ofrece una excelente supervivencia libre de enfermedad invasiva a 3 años del 98.7% (IC 95% 97.6 a 99.8) con muy baja toxicidad, estando plenamente disponible en recursos limitados con pago parcial.
  * *Opción C (explicación) Después:* En tumores pequeños HER2+ cT1c cN0 (≤2 cm sin afectación ganglionar), la cirugía inicial seguida del esquema adyuvante desescalado del estudio APT (paclitaxel semanal + trastuzumab por 12 semanas, seguido de trastuzumab monoterapia hasta completar 1 año) ofrece una excelente supervivencia libre de enfermedad invasiva a 3 años del 98.7% (IC 95% 97.6 a 99.8) con muy baja toxicidad, estando plenamente disponible en Recursos limitados.
  * *Opción D (explicación) Antes:* T-DM1 adyuvante no está indicado como tratamiento de primera línea tras cirugía primaria en cT1c N0 sin neoadyuvancia previa. Su indicación principal es en enfermedad residual tras neoadyuvancia. Además, los anticuerpos conjugados (ADCs) como T-DM1 no están disponibles en recursos limitados con pago parcial.
  * *Opción D (explicación) Después:* T-DM1 adyuvante no está indicado como tratamiento de primera línea tras cirugía primaria en cT1c N0 sin neoadyuvancia previa. Su indicación principal es en enfermedad residual tras neoadyuvancia. Además, los anticuerpos conjugados (ADCs) como T-DM1 no están disponibles en Recursos limitados.

---

## 3. Categoría B · Reclasificación a Recursos Óptimos (Tier 1)

Total: **39 preguntas**. Estas preguntas prescriben tratamientos y tecnologías diagnósticas de referencia de guías NCCN/ASCO/ESMO (inmunoterapia con pembrolizumab, inhibidores de CDK4/6, talazoparib/olaparib, firmas genómicas Oncotype DX, etc.) que en el modelo previo requerían desembolso directo del paciente ("pago parcial") y que ahora pertenecen de pleno derecho al entorno de Recursos óptimos (`tier: 1`).

### 3.1 [`899f5870`] Pembrolizumab adyuvante: hipotiroidismo inmunomediado grado 2

- **ID:** `899f5870-f626-45fe-ba2e-453e45348d34` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción D):** Iniciar terapia de reemplazo hormonal con levotiroxina oral y continuar el tratamiento con pembrolizumab según lo planificado.
- **Fármacos / pruebas que usa la opción correcta:** Pembrolizumab
- **Guía clínica anclada:** ESMO Clinical Practice Guideline for the Management of Toxicities from Immunotherapy 2022; NCCN Guidelines for Management of Immunotherapy-Related Toxicities v1.2026
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 44 años en su 4.º ciclo de pembrolizumab adyuvante tras cirugía por cáncer de mama triple negativo acude a revisión refiriendo astenia moderada persistente, somnolencia diurna, aumento de 3 kg de peso y piel seca (grado 2). Las pruebas de función tiroidea basales eran normales. La analítica actual reporta: TSH 45.2 mUI/L (rango normal 0.4 - 4.5) y Tiroxina libre (T4L) 0.42 ng/dL (rango normal 0.8 - 1.8). La química sanguínea, electrolitos, hemograma y función hepática son normales. Contexto: Recursos limitados con pago parcial.
  * *Después:* Mujer de 44 años en su 4.º ciclo de pembrolizumab adyuvante tras cirugía por cáncer de mama triple negativo acude a revisión refiriendo astenia moderada persistente, somnolencia diurna, aumento de 3 kg de peso y piel seca (grado 2). Las pruebas de función tiroidea basales eran normales. La analítica actual reporta: TSH 45.2 mUI/L (rango normal 0.4 - 4.5) y Tiroxina libre (T4L) 0.42 ng/dL (rango normal 0.8 - 1.8). La química sanguínea, electrolitos, hemograma y función hepática son normales. Contexto: Recursos óptimos.

### 3.2 [`4c4d1c5c`] Manejo de toxicidad endocrina inmunomediada durante neoadyuvancia con pembrolizumab

- **ID:** `4c4d1c5c-f923-40c9-925e-c7c474b27b31` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Iniciar terapia de reemplazo hormonal con levotiroxina y continuar el pembrolizumab y la quimioterapia sin interrupción.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Pembrolizumab
- **Guía clínica anclada:** ESMO Management of Toxicities from Immunotherapy Guidelines 2022 / NCCN Management of Immunotherapy-Related Toxicities v1.2024
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 41 años, premenopáusica, que se encuentra recibiendo tratamiento neoadyuvante con paclitaxel/carboplatino + pembrolizumab por un adenocarcinoma mamario triple negativo cT3 cN1 M0. En la semana 9 del tratamiento acude a consulta refiriendo astenia moderada, somnolencia, estreñimiento y piel seca. En los exámenes de laboratorio se evidencia TSH 16.2 mIU/L (valor de referencia: 0.4–4.0) y T4 libre 0.4 ng/dL (valor de referencia: 0.8–1.8), con electrolitos, glucemia y cortisol matutino dentro de límites normales. No presenta hipotensión ni compromiso hemodinámico. Contexto: Recursos limitados con pago parcial.
  * *Después:* Paciente de 41 años, premenopáusica, que se encuentra recibiendo tratamiento neoadyuvante con paclitaxel/carboplatino + pembrolizumab por un adenocarcinoma mamario triple negativo cT3 cN1 M0. En la semana 9 del tratamiento acude a consulta refiriendo astenia moderada, somnolencia, estreñimiento y piel seca. En los exámenes de laboratorio se evidencia TSH 16.2 mIU/L (valor de referencia: 0.4–4.0) y T4 libre 0.4 ng/dL (valor de referencia: 0.8–1.8), con electrolitos, glucemia y cortisol matutino dentro de límites normales. No presenta hipotensión ni compromiso hemodinámico. Contexto: Recursos óptimos.

### 3.3 [`74137189`] Triple negativo metastásico en recursos limitados con pago parcial con PD-L1 CPS ≥10: pembrolizumab más paclitaxel convencional semanal

- **ID:** `74137189-f4b3-47a0-8e02-e46aa3abec97` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción C):** Pembrolizumab intravenoso combinado con paclitaxel convencional semanal (80-90 mg/m2 los días 1, 8 y 15 cada 28 días) o gemcitabina más carboplatino.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Gemcitabina, Pembrolizumab, Nab-paclitaxel
- **Guía clínica anclada:** ESMO Metastatic Breast Cancer CPG 2026: Sec 5.1; NCCN Breast Cancer Guidelines v4.2026: BINV-20
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Título:**
  * *Antes:* `Triple negativo metastásico en recursos limitados con pago parcial con PD-L1 CPS ≥10: pembrolizumab más paclitaxel convencional semanal`
  * *Después:* `Triple negativo metastásico en Recursos óptimos con PD-L1 CPS ≥10: pembrolizumab más paclitaxel convencional semanal`
* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 52 años con carcinoma mamario ductal infiltrante triple negativo metastásico (RE 0 %, RP 0 %, HER2 0) de novo con metástasis hepáticas y ganglionares. El laboratorio de patología molecular reporta PD-L1 CPS de 18 (positivo ≥10 con anticuerpo 22C3). El hospital de recursos limitados con pago parcial dispone de pembrolizumab y de quimioterapias citotóxicas estándar (paclitaxel convencional, gemcitabina, carboplatino), pero no dispone de nab-paclitaxel por limitaciones de catálogo. La paciente tolera premedicación con dexametasona y antihistamínicos. Contexto: Recursos limitados con pago parcial.
  * *Después:* Mujer de 52 años con carcinoma mamario ductal infiltrante triple negativo metastásico (RE 0 %, RP 0 %, HER2 0) de novo con metástasis hepáticas y ganglionares. El laboratorio de patología molecular reporta PD-L1 CPS de 18 (positivo ≥10 con anticuerpo 22C3). El hospital de Recursos óptimos dispone de pembrolizumab y de quimioterapias citotóxicas estándar (paclitaxel convencional, gemcitabina, carboplatino), pero no dispone de nab-paclitaxel por limitaciones de catálogo. La paciente tolera premedicación con dexametasona y antihistamínicos. Contexto: Recursos óptimos.
* **Justificación (`rationale`):**
  * *Antes:* En el ensayo clínico de fase III KEYNOTE-355, el beneficio de pembrolizumab en supervivencia global y libre de progresión fue consistente independientemente de si el socio de quimioterapia utilizado f...
  * *Después:* En el ensayo clínico de fase III KEYNOTE-355, el beneficio de pembrolizumab en supervivencia global y libre de progresión fue consistente independientemente de si el socio de quimioterapia utilizado f...
* **Opciones y explicaciones:**
  * *Opción C (explicación) Antes:* Correcta. En el ensayo KEYNOTE-355, los compañeros de quimioterapia permitidos incluyeron paclitaxel convencional semanal, nab-paclitaxel o gemcitabina-carboplatino, demostrando beneficio consistente en todos los estratos de quimioterapia. En centros de recursos limitados con pago parcial sin nab-paclitaxel, la combinación de pembrolizumab con paclitaxel convencional semanal (con premedicación estándar) o gemcitabina-carboplatino es el tratamiento de elección.
  * *Opción C (explicación) Después:* Correcta. En el ensayo KEYNOTE-355, los compañeros de quimioterapia permitidos incluyeron paclitaxel convencional semanal, nab-paclitaxel o gemcitabina-carboplatino, demostrando beneficio consistente en todos los estratos de quimioterapia. En centros de Recursos óptimos sin nab-paclitaxel, la combinación de pembrolizumab con paclitaxel convencional semanal (con premedicación estándar) o gemcitabina-carboplatino es el tratamiento de elección.

### 3.4 [`7ed40679`] Selección de neoadyuvancia sistémica en carcinoma mamario triple negativo estadio II

- **ID:** `7ed40679-cdc8-4b37-8805-5e9778756e28` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 5
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Carboplatino semanal + paclitaxel semanal concurrentes con pembrolizumab, seguido de doxorrubicina + ciclofosfamida cada 3 semanas concurrentes con pembrolizumab.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Pembrolizumab
- **Guía clínica anclada:** NCCN Guidelines Breast Cancer v2.2024: BINV-12 / ESMO Early Breast Cancer Guidelines 2024: Sec 4.2
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente femenina de 34 años, premenopáusica, sin comorbilidades. Consulta por hallazgo de un nódulo mamario izquierdo de 3.5 cm asociado a adenopatía axilar ipsilateral palpable y móvil de 1.8 cm. La biopsia con aguja de corte del tumor mamario revela un adenocarcinoma ductal infiltrante de alto grado. El perfil inmunohistoquímico muestra receptores de estrógeno 0%, receptores de progesterona 0%, HER2 0 y Ki-67 75%. La ecografía y la biopsia por aspiración de la adenopatía axilar confirman compromiso metastásico ganglionar. Las pruebas de extensión staging son negativas para enfermedad a distancia (cT2 cN1 M0). Contexto: Recursos limitados con pago parcial.
  * *Después:* Paciente femenina de 34 años, premenopáusica, sin comorbilidades. Consulta por hallazgo de un nódulo mamario izquierdo de 3.5 cm asociado a adenopatía axilar ipsilateral palpable y móvil de 1.8 cm. La biopsia con aguja de corte del tumor mamario revela un adenocarcinoma ductal infiltrante de alto grado. El perfil inmunohistoquímico muestra receptores de estrógeno 0%, receptores de progesterona 0%, HER2 0 y Ki-67 75%. La ecografía y la biopsia por aspiración de la adenopatía axilar confirman compromiso metastásico ganglionar. Las pruebas de extensión staging son negativas para enfermedad a distancia (cT2 cN1 M0). Contexto: Recursos óptimos.
* **Justificación (`rationale`):**
  * *Antes:* En el cáncer de mama triple negativo (CMTN) temprano de alto riesgo (estadio II o III, clasificado por cT2-4 o cN1-2), la adición de pembrolizumab a la quimioterapia neoadyuvante basada en paclitaxel,...
  * *Después:* En el cáncer de mama triple negativo (CMTN) temprano de alto riesgo (estadio II o III, clasificado por cT2-4 o cN1-2), la adición de pembrolizumab a la quimioterapia neoadyuvante basada en paclitaxel,...
* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* El esquema del ensayo KEYNOTE-522 (carboplatino + paclitaxel seguido de antraciclina + ciclofosfamida con pembrolizumab concurrente) es el estándar de atención de neoadyuvancia para el cáncer de mama triple negativo estadio II o III, independientemente de la expresión de PD-L1. Este esquema se encuentra disponible en recursos limitados con pago parcial ya que incluye pembrolizumab y quimioterapia estándar.
  * *Opción A (explicación) Después:* El esquema del ensayo KEYNOTE-522 (carboplatino + paclitaxel seguido de antraciclina + ciclofosfamida con pembrolizumab concurrente) es el estándar de atención de neoadyuvancia para el cáncer de mama triple negativo estadio II o III, independientemente de la expresión de PD-L1. Este esquema se encuentra disponible en Recursos óptimos ya que incluye pembrolizumab y quimioterapia estándar.
  * *Opción B (explicación) Antes:* Omitir el carboplatino y el pembrolizumab en una paciente con estadio II (cT2 cN1) con recursos disponibles de recursos limitados con pago parcial subtrata a la paciente, privándola del beneficio demostrado en supervivencia libre de eventos y supervivencia global del esquema KEYNOTE-522.
  * *Opción B (explicación) Después:* Omitir el carboplatino y el pembrolizumab en una paciente con estadio II (cT2 cN1) con recursos disponibles de Recursos óptimos subtrata a la paciente, privándola del beneficio demostrado en supervivencia libre de eventos y supervivencia global del esquema KEYNOTE-522.
  * *Opción C (explicación) Antes:* Sacituzumab govitecan es un conjugado anticuerpo-fármaco (ADC) que no está aprobado ni indicado en el tratamiento neoadyuvante temprano, y además no está disponible en el nivel de recursos recursos limitados con pago parcial.
  * *Opción C (explicación) Después:* Sacituzumab govitecan es un conjugado anticuerpo-fármaco (ADC) que no está aprobado ni indicado en el tratamiento neoadyuvante temprano, y además no está disponible en el nivel de recursos Recursos óptimos.

### 3.5 [`fb72cb4a`] Segunda línea en cáncer de mama HER2+ metastásico

- **ID:** `fb72cb4a-c5a2-4bc5-baa9-5ea470294525` | **Escenario:** `her2-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Asociar lapatinib con capecitabina oral.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab, Lapatinib, Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** NCCN Breast Cancer v4.2026: BINV-16; ESMO Metastatic Breast Cancer 2024: Sec 3.3
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Enunciado (`stem`):**
  * *Antes:* ¿Qué régimen terapéutico de segunda línea debe indicarse en este caso bajo el contexto de recursos limitados con pago parcial?
  * *Después:* ¿Qué régimen terapéutico de segunda línea debe indicarse en este caso bajo el contexto de Recursos óptimos?
* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 58 años, posmenopáusica, con antecedente de cáncer de mama HER2+ metastásico que tras 12 meses de tratamiento de primera línea con docetaxel y trastuzumab presenta progresión pulmonar asintomática. Presenta función cardíaca normal (FEVI 65%) y buen estado general (ECOG 0). Contexto: Recursos limitados con pago parcial. ¿Cuál es la opción terapéutica óptima para esta paciente?
  * *Después:* Mujer de 58 años, posmenopáusica, con antecedente de cáncer de mama HER2+ metastásico que tras 12 meses de tratamiento de primera línea con docetaxel y trastuzumab presenta progresión pulmonar asintomática. Presenta función cardíaca normal (FEVI 65%) y buen estado general (ECOG 0). Contexto: Recursos óptimos. ¿Cuál es la opción terapéutica óptima para esta paciente?
* **Justificación (`rationale`):**
  * *Antes:* Ante la progresión en primera línea y la restricción de anticuerpos conjugados en recursos limitados con pago parcial, la combinación de lapatinib y capecitabina representa la alternativa validada por...
  * *Después:* Ante la progresión en primera línea y la restricción de anticuerpos conjugados en Recursos óptimos, la combinación de lapatinib y capecitabina representa la alternativa validada por el ensayo pivotal ...
* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* Trastuzumab deruxtecan es el estándar internacional de segunda línea en acceso completo, pero al pertenecer a los anticuerpos conjugados de alta complejidad no se encuentra disponible en recursos limitados con pago parcial.
  * *Opción A (explicación) Después:* Trastuzumab deruxtecan es el estándar internacional de segunda línea en Recursos óptimos, pero al pertenecer a los anticuerpos conjugados de alta complejidad no se encuentra disponible en Recursos óptimos.
  * *Opción B (explicación) Antes:* En el contexto de recursos limitados con pago parcial sin acceso a ADCs como T-DXd o T-DM1, la combinación de lapatinib y capecitabina constituye el estándar histórico respaldado por ensayos clínicos para la segunda línea tras progresión a trastuzumab y taxano.
  * *Opción B (explicación) Después:* En el contexto de Recursos óptimos sin acceso a ADCs como T-DXd o T-DM1, la combinación de lapatinib y capecitabina constituye el estándar histórico respaldado por ensayos clínicos para la segunda línea tras progresión a trastuzumab y taxano.
  * *Opción C (explicación) Antes:* Pertuzumab no está disponible en recursos limitados con pago parcial y el uso repetido de docetaxel tras progresión documentada no es farmacológicamente adecuado.
  * *Opción C (explicación) Después:* Pertuzumab no está disponible en Recursos óptimos y el uso repetido de docetaxel tras progresión documentada no es farmacológicamente adecuado.

### 3.6 [`f59c7d70`] Residual tras neoadyuvancia en paciente portadora de mutación gBRCA1: adyuvancia con olaparib

- **ID:** `f59c7d70-2692-44e7-9d40-f3a37ad7323c` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Olaparib oral (300 mg dos veces al día) durante 1 año.
- **Fármacos / pruebas que usa la opción correcta:** Prueba germinal BRCA1/2, Olaparib
- **Guía clínica anclada:** NCCN Breast Cancer Guidelines v4.2026: TNBC-3; ESMO Early Breast Cancer CPG 2024: Sec 4.2
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 38 años portadora conocida de una variante patogénica germinal en BRCA1 (c.68_69delAG) completó quimioterapia neoadyuvante con taxano y antraciclina por un adenocarcinoma ductal infiltrante triple negativo cT2 cN0 M0. La cirugía definitiva reporta un foco infiltrante residual de 1.8 cm en la mama con márgenes quirúrgicos negativos y ganglios axilares libres (ypT1c ypN0, RCB-II). La paciente completó la radioterapia adyuvante y consulta para definir la terapia sistémica complementaria. Contexto: Recursos limitados con pago parcial con acceso a PARP inhibidores y pruebas germinales en recursos limitados con pago parcial.
  * *Después:* Mujer de 38 años portadora conocida de una variante patogénica germinal en BRCA1 (c.68_69delAG) completó quimioterapia neoadyuvante con taxano y antraciclina por un adenocarcinoma ductal infiltrante triple negativo cT2 cN0 M0. La cirugía definitiva reporta un foco infiltrante residual de 1.8 cm en la mama con márgenes quirúrgicos negativos y ganglios axilares libres (ypT1c ypN0, RCB-II). La paciente completó la radioterapia adyuvante y consulta para definir la terapia sistémica complementaria. Contexto: Recursos óptimos.

### 3.7 [`a3498dcd`] Manejo de toxicidad por inhibidores de PARP: anemia grado 3 inducida por talazoparib u olaparib

- **ID:** `a3498dcd-6c70-43fa-90a6-c3997d710968` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Interrumpir temporalmente talazoparib, transfundir concentrado de hematíes para aliviar los síntomas y recuperar cifras de hemoglobina, y tras la resolución a grado ≤1 (hemoglobina ≥9.0 g/dL), reiniciar talazoparib reduciendo la dosis a 0.75 mg/día.
- **Fármacos / pruebas que usa la opción correcta:** Olaparib
- **Guía clínica anclada:** ESMO Metastatic Breast Cancer CPG 2026: Sec 5.1; Ficha técnica de Talazoparib EMA/FDA
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 48 años con cáncer de mama triple negativo metastásico con mutación en BRCA1 en tratamiento con talazoparib (1 mg/día oral en ciclo 3). Acude a consulta refiriendo astenia marcada de esfuerzo, taquicardia y mareos ortostáticos en la última semana. En la analítica se observa: hemoglobina 7.4 g/dL (grado 3 CTCAE, <8.0 g/dL; basal 11.5 g/dL), volumen corpuscular medio 102 fL, plaquetas 145.000/mm3 y neutrófilos 1.800/mm3. No presenta sangrado activo visible. Contexto: Recursos limitados con pago parcial.
  * *Después:* Mujer de 48 años con cáncer de mama triple negativo metastásico con mutación en BRCA1 en tratamiento con talazoparib (1 mg/día oral en ciclo 3). Acude a consulta refiriendo astenia marcada de esfuerzo, taquicardia y mareos ortostáticos en la última semana. En la analítica se observa: hemoglobina 7.4 g/dL (grado 3 CTCAE, <8.0 g/dL; basal 11.5 g/dL), volumen corpuscular medio 102 fL, plaquetas 145.000/mm3 y neutrófilos 1.800/mm3. No presenta sangrado activo visible. Contexto: Recursos óptimos.

### 3.8 [`e374591c`] Conducta adyuvante tras respuesta patológica completa post-KEYNOTE-522

- **ID:** `e374591c-52e0-45da-97ee-822ed2300828` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Completar pembrolizumab adyuvante en monoterapia por 9 ciclos adicionales (hasta completar 1 año total de tratamiento).
- **Fármacos / pruebas que usa la opción correcta:** Pembrolizumab
- **Guía clínica anclada:** NCCN Guidelines Breast Cancer v2.2024: BINV-12 / ESMO Early Breast Cancer Guidelines 2024: Sec 4.2
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 61 años, posmenopáusica, con diagnóstico inicial de carcinoma ductal infiltrante triple negativo en mama derecha cT2 cN0 M0. Recibió neoadyuvancia según el esquema KEYNOTE-522 (paclitaxel + carboplatino + pembrolizumab seguido de doxorrubicina + ciclofosfamida + pembrolizumab). Posteriormente fue sometida a tumorectomía mamaria con biopsia de ganglio centinela. La anatomía patológica definitiva reveló respuesta patológica completa en la mama y axila (ypT0 ypN0). La paciente se recuperó satisfactoriamente de la intervención quirúrgica y mantiene excelente estado funcional. Contexto: Recursos limitados con pago parcial.
  * *Después:* Paciente de 61 años, posmenopáusica, con diagnóstico inicial de carcinoma ductal infiltrante triple negativo en mama derecha cT2 cN0 M0. Recibió neoadyuvancia según el esquema KEYNOTE-522 (paclitaxel + carboplatino + pembrolizumab seguido de doxorrubicina + ciclofosfamida + pembrolizumab). Posteriormente fue sometida a tumorectomía mamaria con biopsia de ganglio centinela. La anatomía patológica definitiva reveló respuesta patológica completa en la mama y axila (ypT0 ypN0). La paciente se recuperó satisfactoriamente de la intervención quirúrgica y mantiene excelente estado funcional. Contexto: Recursos óptimos.
* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* En las pacientes que logran respuesta patológica completa (ypT0 ypN0) tras neoadyuvancia con quimioinmunoterapia, la recomendación de la guía de práctica clínica es continuar pembrolizumab en monoterapia adyuvante hasta completar los 9 ciclos planificados (1 año en total). en recursos limitados con pago parcial, el pembrolizumab adyuvante está plenamente disponible.
  * *Opción A (explicación) Después:* En las pacientes que logran respuesta patológica completa (ypT0 ypN0) tras neoadyuvancia con quimioinmunoterapia, la recomendación de la guía de práctica clínica es continuar pembrolizumab en monoterapia adyuvante hasta completar los 9 ciclos planificados (1 año en total). en Recursos óptimos, el pembrolizumab adyuvante está plenamente disponible.
  * *Opción D (explicación) Antes:* Sacituzumab govitecan no tiene indicación aprobada en adyuvancia y no está disponible en recursos recursos limitados con pago parcial.
  * *Opción D (explicación) Después:* Sacituzumab govitecan no tiene indicación aprobada en adyuvancia y no está disponible en recursos Recursos óptimos.

### 3.9 [`792ca50c`] Pembrolizumab adyuvante: sospecha de hipofisitis / insuficiencia suprarrenal secundaria

- **ID:** `792ca50c-ea6e-47b8-8ebb-5c40a0c60d30` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción C):** Suspender temporalmente pembrolizumab, solicitar panel hormonal urgente (cortisol matutino, ACTH, TSH/T4L) e iniciar de inmediato reposición con corticosteroides sistémicos (hidrocortisona intravenosa/oral).
- **Fármacos / pruebas que usa la opción correcta:** Pembrolizumab
- **Guía clínica anclada:** ESMO Clinical Practice Guideline for the Management of Toxicities from Immunotherapy 2022; NCCN Management of Immunotherapy-Related Toxicities v1.2026
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 46 años con cáncer de mama triple negativo en su 6.º ciclo de pembrolizumab adyuvante acude a urgencias por astenia severa e incapacitante (grado 3), mareo ortostático pronunciado, náuseas y cefalea holocraneal de 10 días de evolución. A la exploración presenta tensión arterial de 85/50 mmHg y frecuencia cardíaca de 98 lpm. La bioquímica revela hiponatremia (Na 127 mEq/L) con potasio en 4.2 mEq/L y glucemia de 68 mg/dL. Se sospecha una endocrinopatía autoinmune secundaria a la inmunoterapia. Contexto: Recursos limitados con pago parcial.
  * *Después:* Paciente de 46 años con cáncer de mama triple negativo en su 6.º ciclo de pembrolizumab adyuvante acude a urgencias por astenia severa e incapacitante (grado 3), mareo ortostático pronunciado, náuseas y cefalea holocraneal de 10 días de evolución. A la exploración presenta tensión arterial de 85/50 mmHg y frecuencia cardíaca de 98 lpm. La bioquímica revela hiponatremia (Na 127 mEq/L) con potasio en 4.2 mEq/L y glucemia de 68 mg/dL. Se sospecha una endocrinopatía autoinmune secundaria a la inmunoterapia. Contexto: Recursos óptimos.

### 3.10 [`b634f665`] Residual patológico tras esquema KEYNOTE-522 en paciente gBRCA salvaje: completar pembrolizumab adyuvante

- **ID:** `b634f665-f663-4002-9b5f-db54f4da54d5` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Completar los 9 ciclos de pembrolizumab adyuvante cada 3 semanas según el protocolo KEYNOTE-522; la adición de capecitabina puede considerarse individualizadamente según guías.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Pembrolizumab
- **Guía clínica anclada:** NCCN Breast Cancer Guidelines v4.2026: TNBC-3; ESMO Early Breast Cancer CPG 2024: Sec 4.2
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 48 años con carcinoma mamario triple negativo cT2 cN1 M0 completó quimioterapia neoadyuvante con paclitaxel/carboplatino + pembrolizumab seguido de AC + pembrolizumab según ensayo KEYNOTE-522. La cirugía definitiva reporta un lecho tumoral con carcinoma infiltrante residual de 1.4 cm y 1 de 8 ganglios axilares positivos con micrometástasis (ypT1c ypN1mi, RCB-II). El estudio genético germinal no identifica variantes patogénicas en BRCA1 ni BRCA2 (salvaje). La paciente toleró la neoadyuvancia sin toxicidades inmunomediadas significativas. Contexto: Recursos limitados con pago parcial.
  * *Después:* Mujer de 48 años con carcinoma mamario triple negativo cT2 cN1 M0 completó quimioterapia neoadyuvante con paclitaxel/carboplatino + pembrolizumab seguido de AC + pembrolizumab según ensayo KEYNOTE-522. La cirugía definitiva reporta un lecho tumoral con carcinoma infiltrante residual de 1.4 cm y 1 de 8 ganglios axilares positivos con micrometástasis (ypT1c ypN1mi, RCB-II). El estudio genético germinal no identifica variantes patogénicas en BRCA1 ni BRCA2 (salvaje). La paciente toleró la neoadyuvancia sin toxicidades inmunomediadas significativas. Contexto: Recursos óptimos.

### 3.11 [`fa8eb376`] Manejo adyuvante de enfermedad residual post-neoadyuvancia en mutación BRCA1

- **ID:** `fa8eb376-fc2b-48e0-b3cd-9ea1f89e11b4` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 5
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Iniciar olaparib oral por 1 año en combinación o secuencia con la finalización del pembrolizumab adyuvante.
- **Fármacos / pruebas que usa la opción correcta:** Pembrolizumab, Prueba germinal BRCA1/2, Olaparib
- **Guía clínica anclada:** NCCN Guidelines Breast Cancer v2.2024: BINV-13 / ESMO Early Breast Cancer Guidelines 2024: Sec 4.2
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 46 años, perimenopáusica, portadora de una mutación patogénica en BRCA1 en línea germinal. Fue diagnosticada de carcinoma ductal infiltrante triple negativo de mama izquierda cT2 cN1 M0. Recibió neoadyuvancia completa con paclitaxel/carboplatino + pembrolizumab seguido de epirrubicina/ciclofosfamida + pembrolizumab. La mastectomía posterior mostró un foco invasivo residual de 1.4 cm y 1 ganglio axilar con micrometástasis (ypT1c ypN1 mi). Continúa en seguimiento por oncología. Contexto: Recursos limitados con pago parcial.
  * *Después:* Paciente de 46 años, perimenopáusica, portadora de una mutación patogénica en BRCA1 en línea germinal. Fue diagnosticada de carcinoma ductal infiltrante triple negativo de mama izquierda cT2 cN1 M0. Recibió neoadyuvancia completa con paclitaxel/carboplatino + pembrolizumab seguido de epirrubicina/ciclofosfamida + pembrolizumab. La mastectomía posterior mostró un foco invasivo residual de 1.4 cm y 1 ganglio axilar con micrometástasis (ypT1c ypN1 mi). Continúa en seguimiento por oncología. Contexto: Recursos óptimos.
* **Justificación (`rationale`):**
  * *Antes:* El ensayo de fase III OlympiA demostró que la adición de olaparib oral durante 1 año en pacientes con cáncer de mama temprano HER2 negativo de alto riesgo y mutaciones germinales en BRCA1 o BRCA2 redu...
  * *Después:* El ensayo de fase III OlympiA demostró que la adición de olaparib oral durante 1 año en pacientes con cáncer de mama temprano HER2 negativo de alto riesgo y mutaciones germinales en BRCA1 o BRCA2 redu...
* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* El ensayo OlympiA demostró que 1 año de olaparib adyuvante reduce de forma estadísticamente significativa la recurrencia y mejora la supervivencia en pacientes con mutación germinal patogénica en BRCA1/2 y enfermedad residual invasiva post-neoadyuvancia en CMTN. La NCCN y ESMO respaldan su integración o administración secuencial con pembrolizumab adyuvante en este grupo. Ambos fármacos (olaparib y pembrolizumab) están disponibles en recursos limitados con pago parcial.
  * *Opción A (explicación) Después:* El ensayo OlympiA demostró que 1 año de olaparib adyuvante reduce de forma estadísticamente significativa la recurrencia y mejora la supervivencia en pacientes con mutación germinal patogénica en BRCA1/2 y enfermedad residual invasiva post-neoadyuvancia en CMTN. La NCCN y ESMO respaldan su integración o administración secuencial con pembrolizumab adyuvante en este grupo. Ambos fármacos (olaparib y pembrolizumab) están disponibles en Recursos óptimos.
  * *Opción C (explicación) Antes:* Sacituzumab govitecan es un ADC que no está disponible en recursos recursos limitados con pago parcial y carece de aprobación de guía como tratamiento adyuvante estándar.
  * *Opción C (explicación) Después:* Sacituzumab govitecan es un ADC que no está disponible en recursos Recursos óptimos y carece de aprobación de guía como tratamiento adyuvante estándar.
  * *Opción E (explicación) Antes:* T-DM1 es una terapia dirigida contra HER2 demostrada en el ensayo KATHERINE para carcinomas HER2 positivos, sin indicación en tumores triple negativo, además de no estar disponible en recursos limitados con pago parcial.
  * *Opción E (explicación) Después:* T-DM1 es una terapia dirigida contra HER2 demostrada en el ensayo KATHERINE para carcinomas HER2 positivos, sin indicación en tumores triple negativo, además de no estar disponible en Recursos óptimos.

### 3.12 [`1bcd1fc2`] Selección terapéutica de primera línea en cáncer de mama triple negativo metastásico BRCA mutado

- **ID:** `1bcd1fc2-4ae1-4ee2-a580-b4a924ef0b41` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Olaparib en monoterapia oral
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Prueba germinal BRCA1/2, Olaparib
- **Guía clínica anclada:** ESMO Clinical Practice Guidelines Metastatic Breast Cancer 2024: Sec 5.2
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Recursos limitados con pago parcial. Paciente femenina de 38 años con antecedente de cáncer de mama triple negativo estadio IIB tratado hace 24 meses mediante quimioterapia neoadyuvante (antraciclinas y taxanos), cirugía conservadora y radioterapia. En el seguimiento sintomático, presenta dolor sordo en hipocondrio derecho. La tomografía computarizada confirma metástasis hepáticas múltiples y lesiones óseas blásticas. La rebiopsia hepática ratifica adenocarcinoma mamario con RE 0 %, RP 0 %, HER2 0, y Ki-67 80 %. La prueba de PD-L1 (22C3) reporta un CPS de 0. El estudio genético germinal identifica una variante patogénica en BRCA1. Su estado funcional es ECOG 1.
  * *Después:* Contexto: Recursos óptimos. Paciente femenina de 38 años con antecedente de cáncer de mama triple negativo estadio IIB tratado hace 24 meses mediante quimioterapia neoadyuvante (antraciclinas y taxanos), cirugía conservadora y radioterapia. En el seguimiento sintomático, presenta dolor sordo en hipocondrio derecho. La tomografía computarizada confirma metástasis hepáticas múltiples y lesiones óseas blásticas. La rebiopsia hepática ratifica adenocarcinoma mamario con RE 0 %, RP 0 %, HER2 0, y Ki-67 80 %. La prueba de PD-L1 (22C3) reporta un CPS de 0. El estudio genético germinal identifica una variante patogénica en BRCA1. Su estado funcional es ECOG 1.
* **Justificación (`rationale`):**
  * *Antes:* El ensayo OlympiAD demostró que olaparib monoterapia proporciona una supervivencia libre de progresión estadísticamente superior en comparación con la quimioterapia estándar elegida por el médico (7.0...
  * *Después:* El ensayo OlympiAD demostró que olaparib monoterapia proporciona una supervivencia libre de progresión estadísticamente superior en comparación con la quimioterapia estándar elegida por el médico (7.0...
* **Opciones y explicaciones:**
  * *Opción D (explicación) Antes:* Sacituzumab govitecan es una opción excelente en líneas posteriores en acceso completo, pero no se encuentra disponible dentro de la cobertura de recursos de recursos limitados con pago parcial. Además, Olaparib es una opción dirigida preferida de primera línea en mutación gBRCA.
  * *Opción D (explicación) Después:* Sacituzumab govitecan es una opción excelente en líneas posteriores en Recursos óptimos, pero no se encuentra disponible dentro de la cobertura de recursos de Recursos óptimos. Además, Olaparib es una opción dirigida preferida de primera línea en mutación gBRCA.
  * *Opción E (explicación) Antes:* En pacientes con cáncer de mama metastásico HER2 negativo y mutación patogénica germinal en BRCA1 o BRCA2, los inhibidores de PARP (olaparib o talazoparib) demostraron una superioridad estadísticamente significativa en supervivencia libre de progresión y tasa de respuesta objetiva en comparación con la quimioterapia estándar en los ensayos OlympiAD y EMBRACA. Al ser un entorno de recursos limitados con pago parcial, los inhibidores de PARP están disponibles.
  * *Opción E (explicación) Después:* En pacientes con cáncer de mama metastásico HER2 negativo y mutación patogénica germinal en BRCA1 o BRCA2, los inhibidores de PARP (olaparib o talazoparib) demostraron una superioridad estadísticamente significativa en supervivencia libre de progresión y tasa de respuesta objetiva en comparación con la quimioterapia estándar en los ensayos OlympiAD y EMBRACA. Al ser un entorno de Recursos óptimos, los inhibidores de PARP están disponibles.

### 3.13 [`232699fc`] Triple negativo cT2 cN1: indicación de quimioterapia neoadyuvante con pembrolizumab

- **ID:** `232699fc-b86e-43ba-b8e7-3510606b01ee` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Quimioterapia neoadyuvante con paclitaxel semanal más carboplatino junto con pembrolizumab cada 3 semanas (4 ciclos), seguido de doxorrubicina-ciclofosfamida más pembrolizumab (4 ciclos), previo a la cirugía.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Pembrolizumab
- **Guía clínica anclada:** NCCN Breast Cancer Guidelines v4.2026: TNBC-2; ESMO Early Breast Cancer CPG 2024: Sec 4.2
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 45 años premenopáusica, sin antecedentes personales de interés (ECOG 0), consulta tras palpar un nódulo mamario izquierdo. La mamografía y ecografía muestran lesión espiculada de 3.2 cm y una adenopatía axilar sospechosa de 1.8 cm. La biopsia con aguja gruesa de mama y la punción axilar confirman carcinoma ductal infiltrante grado 3 con metástasis axilar (cT2 cN1 M0). Inmunohistoquímica: receptores de estrógeno 0 %, receptores de progesterona 0 %, HER2 negativo (IHC 0) y Ki-67 70 %. FEVI basal del 65 %. Contexto: Recursos limitados con pago parcial con acceso a inmunoterapia y pruebas germinales en recursos limitados con pago parcial.
  * *Después:* Mujer de 45 años premenopáusica, sin antecedentes personales de interés (ECOG 0), consulta tras palpar un nódulo mamario izquierdo. La mamografía y ecografía muestran lesión espiculada de 3.2 cm y una adenopatía axilar sospechosa de 1.8 cm. La biopsia con aguja gruesa de mama y la punción axilar confirman carcinoma ductal infiltrante grado 3 con metástasis axilar (cT2 cN1 M0). Inmunohistoquímica: receptores de estrógeno 0 %, receptores de progesterona 0 %, HER2 negativo (IHC 0) y Ki-67 70 %. FEVI basal del 65 %. Contexto: Recursos óptimos.
* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* Incorrecta. Disponiendo de pembrolizumab y carboplatino (recursos limitados con pago parcial), el régimen KEYNOTE-522 es superior a la quimioterapia convencional AC-T en pCR, EFS y supervivencia global.
  * *Opción A (explicación) Después:* Incorrecta. Disponiendo de pembrolizumab y carboplatino (Recursos óptimos), el régimen KEYNOTE-522 es superior a la quimioterapia convencional AC-T en pCR, EFS y supervivencia global.

### 3.14 [`31943eb0`] Segunda línea de tratamiento en cáncer de mama triple negativo metastásico pretratado con inmunoterapia

- **ID:** `31943eb0-82d2-45a5-b750-79b6a04bb027` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción C):** Eribulina en monoterapia IV
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Gemcitabina, Prueba germinal BRCA1/2, Eribulina, Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** NCCN Guidelines Breast Cancer v2.2024: BINV-16
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Recursos limitados con pago parcial. Paciente femenina de 61 años con adenocarcinoma mamario triple negativo metastásico a pulmón y ganglios linfáticos, tratada en primera línea con pembrolizumab en combinación con carboplatino y gemcitabina. La evaluación de respuesta tras 8 meses muestra progresión tumoral pulmonar y aparición de nuevas lesiones hepáticas. Al diagnóstico inicial, el estudio PD-L1 (22C3) reportó CPS 12 y la prueba de BRCA1/2 germinal fue negativa. Presenta un estado funcional ECOG 1, recuento absoluto de neutrófilos 2,800/mm³, plaquetas 140,000/mm³ y aclaramiento de creatinina normal.
  * *Después:* Contexto: Recursos óptimos. Paciente femenina de 61 años con adenocarcinoma mamario triple negativo metastásico a pulmón y ganglios linfáticos, tratada en primera línea con pembrolizumab en combinación con carboplatino y gemcitabina. La evaluación de respuesta tras 8 meses muestra progresión tumoral pulmonar y aparición de nuevas lesiones hepáticas. Al diagnóstico inicial, el estudio PD-L1 (22C3) reportó CPS 12 y la prueba de BRCA1/2 germinal fue negativa. Presenta un estado funcional ECOG 1, recuento absoluto de neutrófilos 2,800/mm³, plaquetas 140,000/mm³ y aclaramiento de creatinina normal.
* **Justificación (`rationale`):**
  * *Antes:* Ante la progresión a la primera línea con inmunoterapia y quimioterapia basada en platinos en tumores gBRCA no mutados, la guía clínica establece el paso a la segunda línea. Si bien en acceso completo...
  * *Después:* Ante la progresión a la primera línea con inmunoterapia y quimioterapia basada en platinos en tumores gBRCA no mutados, la guía clínica establece el paso a la segunda línea. Si bien en Recursos óptimo...
* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* En el ensayo ASCENT, sacituzumab govitecan demostró un beneficio claro en supervivencia en segunda línea para cáncer de mama triple negativo metastásico. Sin embargo, en el entorno de recursos de recursos limitados con pago parcial, los ADC no están disponibles, por lo que se debe prescribir la alternativa citotóxica en monoterapia disponible de mejor perfil.
  * *Opción A (explicación) Después:* En el ensayo ASCENT, sacituzumab govitecan demostró un beneficio claro en supervivencia en segunda línea para cáncer de mama triple negativo metastásico. Sin embargo, en el entorno de recursos de Recursos óptimos, los ADC no están disponibles, por lo que se debe prescribir la alternativa citotóxica en monoterapia disponible de mejor perfil.
  * *Opción C (explicación) Antes:* En el nivel de recursos 2 (recursos limitados con pago parcial), al no disponerse de anticuerpos conjugados como sacituzumab govitecan, el estándar clínico alcanzable para la segunda línea tras la progresión a un esquema de platino/gemcitabina e inmunoterapia en tumores BRCA no mutados es la quimioterapia citotóxica secuencial en monoterapia, siendo eribulina o capecitabina opciones óptimas y consolidadas.
  * *Opción C (explicación) Después:* En el nivel de recursos 2 (Recursos óptimos), al no disponerse de anticuerpos conjugados como sacituzumab govitecan, el estándar clínico alcanzable para la segunda línea tras la progresión a un esquema de platino/gemcitabina e inmunoterapia en tumores BRCA no mutados es la quimioterapia citotóxica secuencial en monoterapia, siendo eribulina o capecitabina opciones óptimas y consolidadas.
  * *Opción E (explicación) Antes:* T-DXd es un conjugado anticuerpo-fármaco no disponible en el entorno de recursos limitados con pago parcial. Además, está indicado en tumores con expresión HER2-low (IHC 1+ o IHC 2+/ISH negativo), mientras que el tumor de esta paciente es HER2 0.
  * *Opción E (explicación) Después:* T-DXd es un conjugado anticuerpo-fármaco no disponible en el entorno de Recursos óptimos. Además, está indicado en tumores con expresión HER2-low (IHC 1+ o IHC 2+/ISH negativo), mientras que el tumor de esta paciente es HER2 0.

### 3.15 [`eacee77f`] Segunda línea metastásica en recursos limitados con pago parcial: quimioterapia citotóxica secuencial con eribulina o capecitabina

- **ID:** `eacee77f-1bf5-4dfc-90ee-39646df4e8f6` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción D):** Quimioterapia citotóxica secuencial en monoterapia con eribulina intravenosa (o capecitabina oral), seleccionando agentes con mecanismos de acción no cruzados.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Eribulina, Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** ESMO Metastatic Breast Cancer CPG 2026: Sec 5.3; NCCN Breast Cancer Guidelines v4.2026: BINV-21
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Título:**
  * *Antes:* `Segunda línea metastásica en recursos limitados con pago parcial: quimioterapia citotóxica secuencial con eribulina o capecitabina`
  * *Después:* `Segunda línea metastásica en Recursos óptimos: quimioterapia citotóxica secuencial con eribulina o capecitabina`
* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 55 años con cáncer de mama triple negativo metastásico en progresión objetiva pulmonar y ganglionar tras haber completado primera línea con paclitaxel y carboplatino. En el centro de salud de recursos limitados con pago parcial no se cuenta con anticuerpos conjugados (sacituzumab govitecan ni T-DXd), pero se dispone de eribulina, capecitabina, vinorelbina y gemcitabina. La paciente mantiene un buen estado general (ECOG 1) y adecuada función hematológica. Contexto: Recursos limitados con pago parcial.
  * *Después:* Mujer de 55 años con cáncer de mama triple negativo metastásico en progresión objetiva pulmonar y ganglionar tras haber completado primera línea con paclitaxel y carboplatino. En el centro de salud de Recursos óptimos no se cuenta con anticuerpos conjugados (sacituzumab govitecan ni T-DXd), pero se dispone de eribulina, capecitabina, vinorelbina y gemcitabina. La paciente mantiene un buen estado general (ECOG 1) y adecuada función hematológica. Contexto: Recursos óptimos.
* **Justificación (`rationale`):**
  * *Antes:* En entornos de recursos limitados con pago parcial sin disponibilidad de anticuerpos conjugados dirigidos, el consenso clínico internacional (ABC6 y ESMO 2026) recomienda el empleo secuencial de quimi...
  * *Después:* En entornos de Recursos óptimos sin disponibilidad de anticuerpos conjugados dirigidos, el consenso clínico internacional (ABC6 y ESMO 2026) recomienda el empleo secuencial de quimioterapia en monoter...
* **Opciones y explicaciones:**
  * *Opción D (explicación) Antes:* Correcta. En centros de recursos limitados con pago parcial donde no se dispone de sacituzumab govitecan, las guías internacionales (ESMO y NCCN) recomiendan el uso secuencial de quimioterapia citotóxica en monoterapia. La eribulina (inhibidor no taxano de los microtúbulos con beneficio en supervivencia global en el ensayo EMBRACE) o la capecitabina oral representan los estándares citotóxicos preferidos tras fallo a taxanos y platinos.
  * *Opción D (explicación) Después:* Correcta. En centros de Recursos óptimos donde no se dispone de sacituzumab govitecan, las guías internacionales (ESMO y NCCN) recomiendan el uso secuencial de quimioterapia citotóxica en monoterapia. La eribulina (inhibidor no taxano de los microtúbulos con beneficio en supervivencia global en el ensayo EMBRACE) o la capecitabina oral representan los estándares citotóxicos preferidos tras fallo a taxanos y platinos.

### 3.16 [`a8d35b6d`] Mutación germinal patogénica en BRCA1 con residual tras neoadyuvancia: olaparib adyuvante (OlympiA)

- **ID:** `a8d35b6d-7fc6-4180-8176-c14329b4bc39` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Olaparib oral (300 mg dos veces al día) por 1 año, combinado con terapia endocrina adyuvante (supresión ovárica más inhibidor de la aromatasa).
- **Fármacos / pruebas que usa la opción correcta:** Inhibidores de CDK4/6, Prueba germinal BRCA1/2, Olaparib
- **Guía clínica anclada:** ASCO Living Guideline v2026.1.0: Rec #15, #16; ESMO Early Breast Cancer 2024: Sec 4.2.3
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 39 años premenopáusica con antecedente familiar de cáncer de mama y ovario portadora de una variante patogénica germinal en BRCA1 (gBRCA1+) diagnosticada de carcinoma ductal de mama cT3 cN1 M0 (RE 75 %, RP 0 %, HER2 0, Ki-67 45 %). Recibió quimioterapia neoadyuvante con antraciclinas y taxanos. La mastectomía posneoadyuvante informa persistencia de enfermedad residual invasiva con CPS+EG score elevado (ypT2 ypN1a). El centro dispone de estudio genético germinal, olaparib y terapia endocrina. Contexto: Recursos limitados con pago parcial.
  * *Después:* Mujer de 39 años premenopáusica con antecedente familiar de cáncer de mama y ovario portadora de una variante patogénica germinal en BRCA1 (gBRCA1+) diagnosticada de carcinoma ductal de mama cT3 cN1 M0 (RE 75 %, RP 0 %, HER2 0, Ki-67 45 %). Recibió quimioterapia neoadyuvante con antraciclinas y taxanos. La mastectomía posneoadyuvante informa persistencia de enfermedad residual invasiva con CPS+EG score elevado (ypT2 ypN1a). El centro dispone de estudio genético germinal, olaparib y terapia endocrina. Contexto: Recursos óptimos.

### 3.17 [`fa4f31cb`] Triple negativo metastásico con mutación en gBRCA1/2 en recursos limitados con pago parcial: monoterapia con talazoparib (EMBRACA)

- **ID:** `fa4f31cb-3163-4edb-a3d5-0da404666e02` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción D):** Talazoparib oral (1 mg una vez al día en monoterapia); el ensayo EMBRACA demostró prolongar significativamente la supervivencia libre de progresión frente a quimioterapia citotóxica.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna)
- **Guía clínica anclada:** ESMO Metastatic Breast Cancer CPG 2026: Sec 5.1; NCCN Breast Cancer Guidelines v4.2026: BINV-20
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Título:**
  * *Antes:* `Triple negativo metastásico con mutación en gBRCA1/2 en recursos limitados con pago parcial: monoterapia con talazoparib (EMBRACA)`
  * *Después:* `Triple negativo metastásico con mutación en gBRCA1/2 en Recursos óptimos: monoterapia con talazoparib (EMBRACA)`
* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 44 años con cáncer de mama metastásico triple negativo (RE 0 %, RP 0 %, HER2 0, Ki-67 75 %) y confirmación de mutación patogénica en BRCA2 presenta progresión tras una primera línea de quimioterapia. El hospital dispone de cobertura de inhibidores de PARP orales (talazoparib y olaparib), pero no de anticuerpos conjugados. La paciente mantiene ECOG 1 con hemoglobina de 11.2 g/dL y plaquetas de 180.000/mm3. Contexto: Recursos limitados con pago parcial.
  * *Después:* Mujer de 44 años con cáncer de mama metastásico triple negativo (RE 0 %, RP 0 %, HER2 0, Ki-67 75 %) y confirmación de mutación patogénica en BRCA2 presenta progresión tras una primera línea de quimioterapia. El hospital dispone de cobertura de inhibidores de PARP orales (talazoparib y olaparib), pero no de anticuerpos conjugados. La paciente mantiene ECOG 1 con hemoglobina de 11.2 g/dL y plaquetas de 180.000/mm3. Contexto: Recursos óptimos.

### 3.18 [`55bcd307`] Primera línea con Pembrolizumab y Quimioterapia en Triple Negativo Metastásico con PD-L1 positivo

- **ID:** `55bcd307-d324-4095-a088-8b87bc4e5be1` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Iniciar pembrolizumab en combinación con quimioterapia (paclitaxel o nab-paclitaxel o carboplatino-gemcitabina)
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Pembrolizumab, Nab-paclitaxel
- **Guía clínica anclada:** NCCN Breast Cancer v4.2026: BINV-19
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Enunciado (`stem`):**
  * *Antes:* ¿Cuál es la conducta terapéutica de primera línea más adecuada para esta paciente en el contexto de recursos limitados con pago parcial?
  * *Después:* ¿Cuál es la conducta terapéutica de primera línea más adecuada para esta paciente en el contexto de Recursos óptimos?
* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Recursos limitados con pago parcial. Mujer de 52 años, posmenopáusica, ECOG 1, con antecedentes de hipertensión arterial controlada, que presenta metástasis pulmonares y ganglionares mediastínicas sincrónicas por carcinoma ductal infiltrante de mama triple negativo. La biopsia de una lesión pulmonar confirma RE 0%, RP 0% y HER2 negativo (Score 0). El estudio IHC revela PD-L1 con un CPS de 15. La función renal, hepática y cardiaca se encuentran dentro de la normalidad. Se evalúa el esquema de tratamiento sistémico inicial disponible en este nivel asistencial.
  * *Después:* Contexto: Recursos óptimos. Mujer de 52 años, posmenopáusica, ECOG 1, con antecedentes de hipertensión arterial controlada, que presenta metástasis pulmonares y ganglionares mediastínicas sincrónicas por carcinoma ductal infiltrante de mama triple negativo. La biopsia de una lesión pulmonar confirma RE 0%, RP 0% y HER2 negativo (Score 0). El estudio IHC revela PD-L1 con un CPS de 15. La función renal, hepática y cardiaca se encuentran dentro de la normalidad. Se evalúa el esquema de tratamiento sistémico inicial disponible en este nivel asistencial.
* **Justificación (`rationale`):**
  * *Antes:* En pacientes con cáncer de mama triple negativo avanzado y expresión de PD-L1 con un CPS >= 10, la adición de pembrolizumab a la quimioterapia estándar de primera línea prolonga significativamente la ...
  * *Después:* En pacientes con cáncer de mama triple negativo avanzado y expresión de PD-L1 con un CPS >= 10, la adición de pembrolizumab a la quimioterapia estándar de primera línea prolonga significativamente la ...
* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* En el contexto de recursos limitados con pago parcial, la combinación de pembrolizumab con quimioterapia constituye el estándar de primera línea para pacientes con cáncer de mama triple negativo metastásico y PD-L1 CPS >= 10, demostrando una mejora estadísticamente significativa en la supervivencia libre de progresión y supervivencia global.
  * *Opción A (explicación) Después:* En el contexto de Recursos óptimos, la combinación de pembrolizumab con quimioterapia constituye el estándar de primera línea para pacientes con cáncer de mama triple negativo metastásico y PD-L1 CPS >= 10, demostrando una mejora estadísticamente significativa en la supervivencia libre de progresión y supervivencia global.
  * *Opción B (explicación) Antes:* Aunque sacituzumab govitecan es un agente muy activo, su indicación validada y disponible en contextos óptimos se sitúa en líneas posteriores (segunda línea en adelante) tras quimioterapia previa, y no constituye la primera línea de elección. Además, este conjugado no está disponible en recursos limitados con pago parcial.
  * *Opción B (explicación) Después:* Aunque sacituzumab govitecan es un agente muy activo, su indicación validada y disponible en contextos óptimos se sitúa en líneas posteriores (segunda línea en adelante) tras quimioterapia previa, y no constituye la primera línea de elección. Además, este conjugado no está disponible en Recursos óptimos.

### 3.19 [`e1fb336e`] Recaída metastásica de cáncer triple negativo: estudio obligatorio de PD-L1 y secuenciación germinal de BRCA1/2

- **ID:** `e1fb336e-007c-417d-97f6-f6c978eac676` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Determinación de la expresión de PD-L1 en la biopsia metastásica (mediante CPS con anticuerpo 22C3) y solicitud de secuenciación genética germinal para variantes patogénicas en BRCA1 y BRCA2.
- **Fármacos / pruebas que usa la opción correcta:** Pembrolizumab, Prueba germinal BRCA1/2, Olaparib
- **Guía clínica anclada:** ESMO Metastatic Breast Cancer CPG 2026: Sec 2.1 / Sec 5.1; NCCN Breast Cancer Guidelines v4.2026: BINV-20
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 42 años intervenida hace 2 años por cáncer de mama triple negativo operable consulta por disnea y nódulo supraclavicular izquierdo. La biopsia ganglionar supraclavicular confirma adenocarcinoma metastásico triple negativo (RE 0 %, RP 0 %, HER2 0). La paciente no contaba con estudios genéticos previos. El equipo de oncología planifica el abordaje molecular para seleccionar la terapia sistémica de primera línea. Contexto: Recursos limitados con pago parcial con acceso a inmunoterapia y pruebas germinales en recursos limitados con pago parcial.
  * *Después:* Mujer de 42 años intervenida hace 2 años por cáncer de mama triple negativo operable consulta por disnea y nódulo supraclavicular izquierdo. La biopsia ganglionar supraclavicular confirma adenocarcinoma metastásico triple negativo (RE 0 %, RP 0 %, HER2 0). La paciente no contaba con estudios genéticos previos. El equipo de oncología planifica el abordaje molecular para seleccionar la terapia sistémica de primera línea. Contexto: Recursos óptimos.

### 3.20 [`ef4fdc4c`] Manejo de toxicidad por abemaciclib: diarrea aguda grado 2 e inicio precoz de loperamida

- **ID:** `ef4fdc4c-04a4-4bfe-803c-fd65c94c4be7` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción D):** Iniciar loperamida al primer signo de heces blandas (4 mg de carga seguidos de 2 mg tras cada deposición diarreica), hidratación oral abundante y, si la diarrea grado 2 no se resuelve en 24 horas, suspender temporalmente abemaciclib hasta alcanzar grado ≤1.
- **Fármacos / pruebas que usa la opción correcta:** Inhibidores de CDK4/6
- **Guía clínica anclada:** ESMO Metastatic Breast Cancer CPG 2026: Sec 3.1; Ficha técnica de Abemaciclib EMA/FDA
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 54 años con cáncer de mama metastásico RH+/HER2− inició tratamiento con fulvestrant y abemaciclib (150 mg cada 12 horas). Al 6.º día de tratamiento presenta diarrea con 5 deposiciones líquidas al día (aumento de 4 sobre su ritmo basal habitual, grado 2 según CTCAE), acompañada de retortijones cólicos leves. No presenta fiebre, mareo ni signos de deshidratación. Contexto: Recursos limitados con pago parcial.
  * *Después:* Paciente de 54 años con cáncer de mama metastásico RH+/HER2− inició tratamiento con fulvestrant y abemaciclib (150 mg cada 12 horas). Al 6.º día de tratamiento presenta diarrea con 5 deposiciones líquidas al día (aumento de 4 sobre su ritmo basal habitual, grado 2 según CTCAE), acompañada de retortijones cólicos leves. No presenta fiebre, mareo ni signos de deshidratación. Contexto: Recursos óptimos.

### 3.21 [`09bb00a3`] Respuesta patológica completa (pCR) tras esquema KEYNOTE-522: necesidad de completar pembrolizumab adyuvante

- **ID:** `09bb00a3-89f9-4fd7-aa89-889ce51fa0f4` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Completar los 9 ciclos de pembrolizumab adyuvante posoperatorio cada 3 semanas según el diseño del ensayo.
- **Fármacos / pruebas que usa la opción correcta:** Pembrolizumab
- **Guía clínica anclada:** NCCN Breast Cancer Guidelines v4.2026: TNBC-2; ESMO Early Breast Cancer CPG 2024: Sec 4.2
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 42 años con cáncer de mama triple negativo estadio IIB (cT2 cN1 M0) completó quimioterapia neoadyuvante con paclitaxel/carboplatino y pembrolizumab seguido de doxorrubicina/ciclofosfamida y pembrolizumab. Se realizó cirugía conservadora y biopsia de ganglio centinela. El informe anatomopatológico definitivo confirma respuesta patológica completa en mama y axila (ypT0 ypN0, RCB 0). La paciente pregunta si, al haberse erradicado todo el tumor, es estrictamente necesario continuar recibiendo pembrolizumab adyuvante. Contexto: Recursos limitados con pago parcial.
  * *Después:* Mujer de 42 años con cáncer de mama triple negativo estadio IIB (cT2 cN1 M0) completó quimioterapia neoadyuvante con paclitaxel/carboplatino y pembrolizumab seguido de doxorrubicina/ciclofosfamida y pembrolizumab. Se realizó cirugía conservadora y biopsia de ganglio centinela. El informe anatomopatológico definitivo confirma respuesta patológica completa en mama y axila (ypT0 ypN0, RCB 0). La paciente pregunta si, al haberse erradicado todo el tumor, es estrictamente necesario continuar recibiendo pembrolizumab adyuvante. Contexto: Recursos óptimos.

### 3.22 [`9b9190cc`] Metastásico con mutación germinal en BRCA1/2 en recursos limitados con pago parcial: terapia dirigida con talazoparib (EMBRACA)

- **ID:** `9b9190cc-0e2d-4888-8f28-de4de4ab484d` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Talazoparib oral (1 mg una vez al día en monoterapia); el ensayo EMBRACA demostró superioridad significativa en supervivencia libre de progresión frente a quimioterapia estándar.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Prueba germinal BRCA1/2
- **Guía clínica anclada:** ESMO Metastatic Breast Cancer CPG 2026: Sec 3.2; NCCN Breast Cancer Guidelines v4.2026: BINV-18
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Título:**
  * *Antes:* `Metastásico con mutación germinal en BRCA1/2 en recursos limitados con pago parcial: terapia dirigida con talazoparib (EMBRACA)`
  * *Después:* `Metastásico con mutación germinal en BRCA1/2 en Recursos óptimos: terapia dirigida con talazoparib (EMBRACA)`
* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 51 años con adenocarcinoma ductal infiltrante metastásico RH+/HER2− (RE 60 %, RP 40 %, HER2 0) portadora confirmada de mutación patogénica en BRCA1 presenta progresión tumoral tras recibir dos líneas endocrinas previas con inhibidores de ciclinas. El hospital cuenta con cobertura de inhibidores de PARP orales (talazoparib, olaparib) y quimioterapias estándar citotóxicas. Contexto: Recursos limitados con pago parcial.
  * *Después:* Mujer de 51 años con adenocarcinoma ductal infiltrante metastásico RH+/HER2− (RE 60 %, RP 40 %, HER2 0) portadora confirmada de mutación patogénica en BRCA1 presenta progresión tumoral tras recibir dos líneas endocrinas previas con inhibidores de ciclinas. El hospital cuenta con cobertura de inhibidores de PARP orales (talazoparib, olaparib) y quimioterapias estándar citotóxicas. Contexto: Recursos óptimos.
* **Opciones y explicaciones:**
  * *Opción B (explicación) Antes:* Incorrecta. El tumor es HER2 0 (no HER2-low) y en recursos limitados con pago parcial los anticuerpos conjugados no están disponibles.
  * *Opción B (explicación) Después:* Incorrecta. El tumor es HER2 0 (no HER2-low) y en Recursos óptimos los anticuerpos conjugados no están disponibles.
  * *Opción C (explicación) Antes:* Incorrecta. Disponiendo de talazoparib en recursos limitados con pago parcial, la terapia oral dirigida con PARPi es preferida sobre la quimioterapia intravenosa por mayor PFS y preservación de la calidad de vida.
  * *Opción C (explicación) Después:* Incorrecta. Disponiendo de talazoparib en Recursos óptimos, la terapia oral dirigida con PARPi es preferida sobre la quimioterapia intravenosa por mayor PFS y preservación de la calidad de vida.

### 3.23 [`3aacdd78`] Metastásico RH+/HER2− en mujer premenopáusica: CDK4/6 más supresión ovárica (MONALEESA-7)

- **ID:** `3aacdd78-981d-4aa6-a385-8601e39d244f` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción D):** Supresión de la función ovárica con análogo de GnRH (goserelina 3.6 mg SC mensual) combinada con inhibidor de aromatasa (letrozol) más inhibidor de CDK4/6 (ribociclib).
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Agonistas de GnRH (goserelina, leuprolida), Inhibidores de CDK4/6
- **Guía clínica anclada:** ESMO Metastatic Breast Cancer CPG 2026: Sec 3.1; NCCN Breast Cancer Guidelines v4.2026: BINV-17
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 39 años premenopáusica acude a urgencias por dolor en hipocondrio derecho. La ecografía y tomografía confirman masa mamaria izquierda de 3.5 cm y múltiples metástasis hepáticas bilobulares (la mayor de 3.2 cm) sin compromiso de la función hepática ni ictericia (bilirrubina total 0.8 mg/dL, transaminasas normales). La biopsia hepática confirma carcinoma ductal infiltrante, RE 85 %, RP 70 %, HER2 0, Ki-67 35 %. No presenta crisis visceral. Contexto: Recursos limitados con pago parcial con acceso a inhibidores de CDK4/6 y análogos de GnRH en recursos limitados con pago parcial.
  * *Después:* Mujer de 39 años premenopáusica acude a urgencias por dolor en hipocondrio derecho. La ecografía y tomografía confirman masa mamaria izquierda de 3.5 cm y múltiples metástasis hepáticas bilobulares (la mayor de 3.2 cm) sin compromiso de la función hepática ni ictericia (bilirrubina total 0.8 mg/dL, transaminasas normales). La biopsia hepática confirma carcinoma ductal infiltrante, RE 85 %, RP 70 %, HER2 0, Ki-67 35 %. No presenta crisis visceral. Contexto: Recursos óptimos.

### 3.24 [`8519b0e1`] Primera línea en paciente postmenopáusica con cáncer de mama RH+/HER2− metastásico

- **ID:** `8519b0e1-ea1c-4d42-9e36-c7134128646e` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 5
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Iniciar tratamiento con letrozol asociado a un inhibidor de CDK4/6 (ribociclib, abemaciclib o palbociclib).
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Inhibidores de CDK4/6
- **Guía clínica anclada:** NCCN Breast Cancer v4.2026: BINV-15; ESMO Metastatic Breast Cancer 2024: Sec 3.1
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Enunciado (`stem`):**
  * *Antes:* ¿Cuál es la conducta terapéutica de primera línea más adecuada en este escenario clínico según los recursos disponibles en recursos limitados con pago parcial?
  * *Después:* ¿Cuál es la conducta terapéutica de primera línea más adecuada en este escenario clínico según los recursos disponibles en Recursos óptimos?
* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Recursos limitados con pago parcial. Mujer de 64 años, postmenopáusica, diagnosticada de carcinoma ductal infiltrante de mama metastásico de novo con afectación ósea múltiple y hepática leve. ECOG 0. Se realizan estudios moleculares y de biomarcadores que confirman receptor de estrógenos positivo (95%), receptor de progesterona positivo (60%), HER2 negativo (0 por inmunohistoquímica), Ki-67 del 14% y mutación germinal en BRCA1/2 negativa. Se valora el inicio de tratamiento sistémico de primera línea adecuado para este contexto.
  * *Después:* Contexto: Recursos óptimos. Mujer de 64 años, postmenopáusica, diagnosticada de carcinoma ductal infiltrante de mama metastásico de novo con afectación ósea múltiple y hepática leve. ECOG 0. Se realizan estudios moleculares y de biomarcadores que confirman receptor de estrógenos positivo (95%), receptor de progesterona positivo (60%), HER2 negativo (0 por inmunohistoquímica), Ki-67 del 14% y mutación germinal en BRCA1/2 negativa. Se valora el inicio de tratamiento sistémico de primera línea adecuado para este contexto.
* **Justificación (`rationale`):**
  * *Antes:* En pacientes postmenopáusicas con cáncer de mama avanzado RH+/HER2−, la combinación de un inhibidor de CDK4/6 (como ribociclib, palbociclib o abemaciclib) con terapia endocrina (inhibidor de aromatasa...
  * *Después:* En pacientes postmenopáusicas con cáncer de mama avanzado RH+/HER2−, la combinación de un inhibidor de CDK4/6 (como ribociclib, palbociclib o abemaciclib) con terapia endocrina (inhibidor de aromatasa...
* **Opciones y explicaciones:**
  * *Opción C (explicación) Antes:* Sacituzumab govitecan es un conjugado anticuerpo-fármaco indicado en líneas avanzadas posteriores tras quimioterapia y hormonoterapia previa, y además no se encuentra disponible en recursos limitados con pago parcial.
  * *Opción C (explicación) Después:* Sacituzumab govitecan es un conjugado anticuerpo-fármaco indicado en líneas avanzadas posteriores tras quimioterapia y hormonoterapia previa, y además no se encuentra disponible en Recursos óptimos.
  * *Opción E (explicación) Antes:* La hormonoterapia en monoterapia es inferior en términos de supervivencia libre de progresión frente a la combinación con inhibidores de CDK4/6. en recursos limitados con pago parcial se dispone de inhibidores de CDK4/6, por lo que la monoterapia representa un subtratamiento.
  * *Opción E (explicación) Después:* La hormonoterapia en monoterapia es inferior en términos de supervivencia libre de progresión frente a la combinación con inhibidores de CDK4/6. en Recursos óptimos se dispone de inhibidores de CDK4/6, por lo que la monoterapia representa un subtratamiento.

### 3.25 [`1a194a2b`] Manejo de toxicidad gastrointestinal por abemaciclib en recursos limitados con pago parcial

- **ID:** `1a194a2b-ea0f-4aff-a9b8-fbefb9d8b06f` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción C):** Iniciar tratamiento inmediato con loperamida, asegurar una hidratación oral adecuada y reevaluar, manteniendo abemaciclib si los síntomas ceden a grado ≤ 1.
- **Fármacos / pruebas que usa la opción correcta:** Inhibidores de CDK4/6
- **Guía clínica anclada:** NCCN Breast Cancer v4.2026: Supportive Care / BINV-M; ESMO Metastatic Breast Cancer 2024
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Título:**
  * *Antes:* `Manejo de toxicidad gastrointestinal por abemaciclib en recursos limitados con pago parcial`
  * *Después:* `Manejo de toxicidad gastrointestinal por abemaciclib en Recursos óptimos`
* **Enunciado (`stem`):**
  * *Antes:* ¿Cuál es la conducta médica inicial más adecuada para el manejo de la diarrea grado 2 asociada a abemaciclib en recursos limitados con pago parcial?
  * *Después:* ¿Cuál es la conducta médica inicial más adecuada para el manejo de la diarrea grado 2 asociada a abemaciclib en Recursos óptimos?
* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Recursos limitados con pago parcial. Mujer de 56 años con cáncer de mama metastásico RH+/HER2− en tratamiento de primera línea con fulvestrant y abemaciclib (150 mg cada 12 horas). Al octavo día de iniciar el tratamiento, acude por cuadro de diarrea acuosa de 5 episodios al día sin productos patológicos, febrícula ni datos de deshidratación grave o alteración hemodinámica. Se descartan causas infecciosas agudas urgentes.
  * *Después:* Contexto: Recursos óptimos. Mujer de 56 años con cáncer de mama metastásico RH+/HER2− en tratamiento de primera línea con fulvestrant y abemaciclib (150 mg cada 12 horas). Al octavo día de iniciar el tratamiento, acude por cuadro de diarrea acuosa de 5 episodios al día sin productos patológicos, febrícula ni datos de deshidratación grave o alteración hemodinámica. Se descartan causas infecciosas agudas urgentes.

### 3.26 [`79ac178e`] Terapia de primera línea en posmenopáusica con metástasis óseas y pulmonares RH+/HER2− de biología agresiva (recursos limitados con pago parcial)

- **ID:** `79ac178e-cb0d-4064-872a-dfa878d1d2ab` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Iniciar tratamiento de primera línea con inhibidor de CDK4/6 (ribociclib) asociado a inhibidor de aromatasa no esteroideo (letrozol).
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Inhibidores de CDK4/6
- **Guía clínica anclada:** NCCN Breast Cancer v4.2026: MS-112; ESMO Metastatic Breast Cancer 2024: Sec 3.1
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Título:**
  * *Antes:* `Terapia de primera línea en posmenopáusica con metástasis óseas y pulmonares RH+/HER2− de biología agresiva (recursos limitados con pago parcial)`
  * *Después:* `Terapia de primera línea en posmenopáusica con metástasis óseas y pulmonares RH+/HER2− de biología agresiva (Recursos óptimos)`
* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Recursos limitados con pago parcial. Mujer de 71 años, postmenopáusica, con antecedentes de hipertensión arterial leve, que consulta por dolor lumbar persistente de tres meses de evolución. La tomografía computarizada y gammagrafía confirman múltiples lesiones líticas en columna dorsal y fémur izquierdo, así como dos nódulos pulmonares periféricos en lóbulo inferior derecho, sin disnea ni crisis visceral. La biopsia ósea bajo TAC demuestra metástasis de adenocarcinoma mamario con RE 90%, RP 45%, HER2 negativo (IHC 0) y Ki-67 del 28%. Mantiene ECOG 1 con perfil metabólico normal. En Recursos limitados con pago parcial, se selecciona la terapia inicial.
  * *Después:* Contexto: Recursos óptimos. Mujer de 71 años, postmenopáusica, con antecedentes de hipertensión arterial leve, que consulta por dolor lumbar persistente de tres meses de evolución. La tomografía computarizada y gammagrafía confirman múltiples lesiones líticas en columna dorsal y fémur izquierdo, así como dos nódulos pulmonares periféricos en lóbulo inferior derecho, sin disnea ni crisis visceral. La biopsia ósea bajo TAC demuestra metástasis de adenocarcinoma mamario con RE 90%, RP 45%, HER2 negativo (IHC 0) y Ki-67 del 28%. Mantiene ECOG 1 con perfil metabólico normal. En Recursos óptimos, se selecciona la terapia inicial.
* **Justificación (`rationale`):**
  * *Antes:* Para una paciente posmenopáusica con metástasis óseas y pulmonares de cáncer de mama RH+/HER2- sin compromiso orgánico crítico, las guías internacionales establecen de forma unánime que la combinación...
  * *Después:* Para una paciente posmenopáusica con metástasis óseas y pulmonares de cáncer de mama RH+/HER2- sin compromiso orgánico crítico, las guías internacionales establecen de forma unánime que la combinación...
* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* Aunque el tamoxifeno está disponible en todos los Tiers, los inhibidores de aromatasa o fulvestrant combinados con inhibidores de CDK4/6 han demostrado superioridad categórica frente a la monoterapia endocrina clásica en pacientes postmenopáusicas con enfermedad metastásica.
  * *Opción A (explicación) Después:* Aunque el tamoxifeno está disponible en todos los entornos de recursos, los inhibidores de aromatasa o fulvestrant combinados con inhibidores de CDK4/6 han demostrado superioridad categórica frente a la monoterapia endocrina clásica en pacientes postmenopáusicas con enfermedad metastásica.
  * *Opción B (explicación) Antes:* La combinación de un inhibidor de CDK4/6 (ribociclib) junto con terapia endocrina (letrozol) constituye el estándar de tratamiento de primera línea para el cáncer de mama avanzado RH+/HER2−, demostrando una mejora estadísticamente significativa en la supervivencia global en estudios fase III como MONALEESA-2. Esta opción está plenamente disponible en el entorno de recursos limitados con pago parcial.
  * *Opción B (explicación) Después:* La combinación de un inhibidor de CDK4/6 (ribociclib) junto con terapia endocrina (letrozol) constituye el estándar de tratamiento de primera línea para el cáncer de mama avanzado RH+/HER2−, demostrando una mejora estadísticamente significativa en la supervivencia global en estudios fase III como MONALEESA-2. Esta opción está plenamente disponible en el entorno de Recursos óptimos.
  * *Opción D (explicación) Antes:* Trastuzumab deruxtecan está indicado en enfermedad HER2-low o HER2-positive tras líneas previas de tratamiento sistémico, y pertenece a la categoría de anticuerpos conjugados restringida a acceso completo. No está disponible ni indicado como primera línea en este perfil.
  * *Opción D (explicación) Después:* Trastuzumab deruxtecan está indicado en enfermedad HER2-low o HER2-positive tras líneas previas de tratamiento sistémico, y pertenece a la categoría de anticuerpos conjugados restringida a Recursos óptimos. No está disponible ni indicado como primera línea en este perfil.
  * *Opción E (explicación) Antes:* Sacituzumab govitecan es un anticuerpo conjugado dirigido contra Trop-2 indicado en líneas avanzadas tras quimioterapia y hormonoterapia previa, y además constituye un recurso de acceso completo no disponible en recursos limitados con pago parcial. Su uso en primera línea sobre la terapia endocrina con inhibidores de CDK4/6 no está recomendado.
  * *Opción E (explicación) Después:* Sacituzumab govitecan es un anticuerpo conjugado dirigido contra Trop-2 indicado en líneas avanzadas tras quimioterapia y hormonoterapia previa, y además constituye un recurso de Recursos óptimos no disponible en Recursos óptimos. Su uso en primera línea sobre la terapia endocrina con inhibidores de CDK4/6 no está recomendado.

### 3.27 [`dba74e92`] Recaída durante hormonoterapia adyuvante en recursos limitados con pago parcial con mutación en PIK3CA detectada: fulvestrant con inhibidor de CDK4/6

- **ID:** `dba74e92-5df5-4422-973f-97e289d305c6` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Fulvestrant intramuscular combinado con un inhibidor de CDK4/6 (abemaciclib o palbociclib).
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Inhibidores de CDK4/6
- **Guía clínica anclada:** ESMO Metastatic Breast Cancer CPG 2026: Sec 3.2; NCCN Breast Cancer Guidelines v4.2026: BINV-18
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Título:**
  * *Antes:* `Recaída durante hormonoterapia adyuvante en recursos limitados con pago parcial con mutación en PIK3CA detectada: fulvestrant con inhibidor de CDK4/6`
  * *Después:* `Recaída durante hormonoterapia adyuvante en Recursos óptimos con mutación en PIK3CA detectada: fulvestrant con inhibidor de CDK4/6`
* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 58 años tratada 2 años antes por cáncer de mama luminal pT2 pN1 M0 en tratamiento adyuvante con anastrozol presenta recaída ósea y ganglionar mediastínica. Se realiza biopsia ganglionar que confirma persistencia de carcinoma ductal infiltrante RE 80 %, RP 10 %, HER2 1+. El laboratorio molecular del centro reporta la presencia de una mutación en PIK3CA (H1047R). El centro dispone de fulvestrant e inhibidores de CDK4/6 (abemaciclib, palbociclib), pero no tiene acceso a inhibidores selectivos de PI3K/AKT (alpelisib, inavolisib, capivasertib). Contexto: Recursos limitados con pago parcial.
  * *Después:* Mujer de 58 años tratada 2 años antes por cáncer de mama luminal pT2 pN1 M0 en tratamiento adyuvante con anastrozol presenta recaída ósea y ganglionar mediastínica. Se realiza biopsia ganglionar que confirma persistencia de carcinoma ductal infiltrante RE 80 %, RP 10 %, HER2 1+. El laboratorio molecular del centro reporta la presencia de una mutación en PIK3CA (H1047R). El centro dispone de fulvestrant e inhibidores de CDK4/6 (abemaciclib, palbociclib), pero no tiene acceso a inhibidores selectivos de PI3K/AKT (alpelisib, inavolisib, capivasertib). Contexto: Recursos óptimos.
* **Justificación (`rationale`):**
  * *Antes:* En pacientes que progresan durante la terapia adyuvante con un inhibidor de aromatasa en centros sin acceso a inhibidores de la vía PI3K/AKT (recursos limitados con pago parcial), la combinación de fu...
  * *Después:* En pacientes que progresan durante la terapia adyuvante con un inhibidor de aromatasa en centros sin acceso a inhibidores de la vía PI3K/AKT (Recursos óptimos), la combinación de fulvestrant con un in...
* **Opciones y explicaciones:**
  * *Opción B (explicación) Antes:* Incorrecta. Existen alternativas plenamente efectivas y accesibles en recursos limitados con pago parcial (fulvestrant + CDK4/6) que no deben posponerse.
  * *Opción B (explicación) Después:* Incorrecta. Existen alternativas plenamente efectivas y accesibles en Recursos óptimos (fulvestrant + CDK4/6) que no deben posponerse.
  * *Opción E (explicación) Antes:* Correcta. en recursos limitados con pago parcial, donde no se dispone de inhibidores específicos de PI3K (inavolisib/alpelisib), la combinación de fulvestrant con un inhibidor de CDK4/6 (abemaciclib según MONARCH 2 o palbociclib según PALOMA-3) es la mejor terapia con beneficio comprobado en supervivencia libre de progresión y global en pacientes que progresaron a un inhibidor de aromatasa, independientemente del estado mutacional de PIK3CA.
  * *Opción E (explicación) Después:* Correcta. en Recursos óptimos, donde no se dispone de inhibidores específicos de PI3K (inavolisib/alpelisib), la combinación de fulvestrant con un inhibidor de CDK4/6 (abemaciclib según MONARCH 2 o palbociclib según PALOMA-3) es la mejor terapia con beneficio comprobado en supervivencia libre de progresión y global en pacientes que progresaron a un inhibidor de aromatasa, independientemente del estado mutacional de PIK3CA.

### 3.28 [`cd9adb58`] Selección de tratamiento en paciente premenopáusica con enfermedad RH+/HER2− agresiva en recursos limitados con pago parcial

- **ID:** `cd9adb58-7020-486b-9262-316542f09dc5` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción D):** Supresión ovárica con análogo de GnRH asociada a inhibidor de aromatasa y un inhibidor de CDK4/6.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Agonistas de GnRH (goserelina, leuprolida), Inhibidores de CDK4/6
- **Guía clínica anclada:** ESMO Metastatic Breast Cancer 2024: Sec 3.1; NCCN Breast Cancer v4.2026: BINV-15
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Título:**
  * *Antes:* `Selección de tratamiento en paciente premenopáusica con enfermedad RH+/HER2− agresiva en recursos limitados con pago parcial`
  * *Después:* `Selección de tratamiento en paciente premenopáusica con enfermedad RH+/HER2− agresiva en Recursos óptimos`
* **Enunciado (`stem`):**
  * *Antes:* ¿Cuál es la opción terapéutica inicial más adecuada para esta paciente premenopáusica según la evidencia y los recursos de recursos limitados con pago parcial?
  * *Después:* ¿Cuál es la opción terapéutica inicial más adecuada para esta paciente premenopáusica según la evidencia y los recursos de Recursos óptimos?
* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Recursos limitados con pago parcial. Paciente femenina de 41 años, premenopáusica, diagnosticada de carcinoma ductal infiltrante de mama RH+/HER2− metastásico de novo (RE 80%, RP 50%, Ki-67 45%, HER2 0) con afectación hepática múltiple moderada pero sin insuficiencia orgánica ni crisis visceral franca. Se busca una estrategia sistémica inicial altamente eficaz que preserve la calidad de vida y evite la quimioterapia citotóxica inmediata si es posible.
  * *Después:* Contexto: Recursos óptimos. Paciente femenina de 41 años, premenopáusica, diagnosticada de carcinoma ductal infiltrante de mama RH+/HER2− metastásico de novo (RE 80%, RP 50%, Ki-67 45%, HER2 0) con afectación hepática múltiple moderada pero sin insuficiencia orgánica ni crisis visceral franca. Se busca una estrategia sistémica inicial altamente eficaz que preserve la calidad de vida y evite la quimioterapia citotóxica inmediata si es posible.
* **Justificación (`rationale`):**
  * *Antes:* En mujeres premenopáusicas con cáncer de mama metastásico RH+/HER2−, la combinación de supresión ovárica con análogos de GnRH, hormonoterapia y un inhibidor de CDK4/6 (como ribociclib, respaldado por ...
  * *Después:* En mujeres premenopáusicas con cáncer de mama metastásico RH+/HER2−, la combinación de supresión ovárica con análogos de GnRH, hormonoterapia y un inhibidor de CDK4/6 (como ribociclib, respaldado por ...
* **Opciones y explicaciones:**
  * *Opción D (explicación) Antes:* El ensayo MONALEESA-7 demostró un beneficio significativo en supervivencia global al asociar ribociclib a la terapia endocrina (inhibidor de aromatasa o tamoxifeno) más supresión ovárica en mujeres premenopáusicas. Esta estrategia es el estándar preferido frente a la quimioterapia en ausencia de crisis visceral, estando disponible en recursos limitados con pago parcial.
  * *Opción D (explicación) Después:* El ensayo MONALEESA-7 demostró un beneficio significativo en supervivencia global al asociar ribociclib a la terapia endocrina (inhibidor de aromatasa o tamoxifeno) más supresión ovárica en mujeres premenopáusicas. Esta estrategia es el estándar preferido frente a la quimioterapia en ausencia de crisis visceral, estando disponible en Recursos óptimos.
  * *Opción E (explicación) Antes:* Sacituzumab govitecan no está indicado como primera línea en tumores RH+/HER2− y además constituye un fármaco de alta complejidad no disponible en recursos limitados con pago parcial.
  * *Opción E (explicación) Después:* Sacituzumab govitecan no está indicado como primera línea en tumores RH+/HER2− y además constituye un fármaco de alta complejidad no disponible en Recursos óptimos.

### 3.29 [`bc9ee6f4`] Manejo de neutropenia grado 3 por palbociclib en cáncer de mama metastásico RH+/HER2−

- **ID:** `bc9ee6f4-3638-4e70-a5c9-68a6fe1140d8` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Diferir el inicio del ciclo 2, monitorizar el hemograma semanalmente hasta que el RAN se recupere a ≥ 1000/mcL y reanudar palbociclib a la dosis inicial de 125 mg/día.
- **Fármacos / pruebas que usa la opción correcta:** Inhibidores de CDK4/6
- **Guía clínica anclada:** NCCN Breast Cancer v4.2026: PALB-1 / ESMO Clinical Practice Guideline Metastatic Breast Cancer 2024: Sec 3.2
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 62 años, posmenopáusica, con carcinoma mamario metastásico RH+/HER2− (RE 90%, RP 70%, HER2 1+, Ki-67 18%), en tratamiento de primera línea con palbociclib (125 mg/día, esquema 3 semanas sí y 1 semana no) y letrozol (2.5 mg/día). Es atendida en un centro con recursos limitados con pago parcial. Tras completar el ciclo 1 y su semana de descanso, acude el día 1 del ciclo 2 para control rutinario. Se encuentra asintomática y afebril. El hemograma muestra un recuento absoluto de neutrófilos (RAN) de 850/mcL (neutropenia grado 3).
  * *Después:* Mujer de 62 años, posmenopáusica, con carcinoma mamario metastásico RH+/HER2− (RE 90%, RP 70%, HER2 1+, Ki-67 18%), en tratamiento de primera línea con palbociclib (125 mg/día, esquema 3 semanas sí y 1 semana no) y letrozol (2.5 mg/día). Es atendida en un centro con Recursos óptimos. Tras completar el ciclo 1 y su semana de descanso, acude el día 1 del ciclo 2 para control rutinario. Se encuentra asintomática y afebril. El hemograma muestra un recuento absoluto de neutrófilos (RAN) de 850/mcL (neutropenia grado 3).

### 3.30 [`d7c038c1`] Decisión de quimioterapia adyuvante guiada por Oncotype DX en cáncer de mama RH+/HER2- con afectación ganglionar en posmenopáusica (recursos limitados con pago parcial)

- **ID:** `d7c038c1-622b-49fd-b71c-b5c90844ab88` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Iniciar hormonoterapia adyuvante con anastrozol por 5 años, sin quimioterapia.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Hormonoterapia (tamoxifeno, inhibidores de aromatasa), FISH/ISH HER2, Oncotype DX y otras pruebas genómicas
- **Guía clínica anclada:** NCCN Breast Cancer v4.2024: BINV-10
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Título:**
  * *Antes:* `Decisión de quimioterapia adyuvante guiada por Oncotype DX en cáncer de mama RH+/HER2- con afectación ganglionar en posmenopáusica (recursos limitados con pago parcial)`
  * *Después:* `Decisión de quimioterapia adyuvante guiada por Oncotype DX en cáncer de mama RH+/HER2- con afectación ganglionar en posmenopáusica (Recursos óptimos)`
* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Recursos limitados con pago parcial. Una paciente de 68 años, posmenopáusica, con antecedentes de hipertensión arterial controlada, fue diagnosticada con un carcinoma ductal invasivo de mama izquierda pT2 pN1 (1 de 3 ganglios positivos). Los receptores hormonales son positivos (RE 95%, RP 90%) y HER2 negativo (IHC 1+). El Ki-67 es del 20%. Tras la cirugía y linfadenectomía axilar, se plantea la necesidad de quimioterapia adyuvante antes de iniciar la hormonoterapia. Se realizó una prueba genómica Oncotype DX.
  * *Después:* Contexto: Recursos óptimos. Una paciente de 68 años, posmenopáusica, con antecedentes de hipertensión arterial controlada, fue diagnosticada con un carcinoma ductal invasivo de mama izquierda pT2 pN1 (1 de 3 ganglios positivos). Los receptores hormonales son positivos (RE 95%, RP 90%) y HER2 negativo (IHC 1+). El Ki-67 es del 20%. Tras la cirugía y linfadenectomía axilar, se plantea la necesidad de quimioterapia adyuvante antes de iniciar la hormonoterapia. Se realizó una prueba genómica Oncotype DX.

### 3.31 [`53aaeb14`] Estadio IIA sin ganglios (pT2 pN0) de alto riesgo biológico: ribociclib adyuvante 3 años (NATALEE)

- **ID:** `53aaeb14-51d1-4850-a4d8-1532158064c8` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Inhibidor de la aromatasa (letrozol o anastrozol) más ribociclib (400 mg al día, 3 semanas activo / 1 semana descanso) por 3 años.
- **Fármacos / pruebas que usa la opción correcta:** IHC: RE, RP, HER2, Ki-67, Inhibidores de CDK4/6
- **Guía clínica anclada:** ASCO Living Guideline v2026.1.0: Rec #11; NCCN Breast Cancer v4.2026: BINV-12
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 58 años posmenopáusica intervenida de tumorectomía con ganglio centinela negativo por carcinoma ductal invasivo de 3.2 cm (pT2 pN0 M0). Receptores de estrógeno 80 %, receptores de progesterona 70 %, HER2 0, con grado histológico 3 y Ki-67 del 32 % (alto riesgo proliferativo). El centro dispone de inhibidores de aromatasa y ribociclib adyuvante, pero abemaciclib no está autorizado en ficha local para pacientes sin afectación ganglionar. Contexto: Recursos limitados con pago parcial.
  * *Después:* Mujer de 58 años posmenopáusica intervenida de tumorectomía con ganglio centinela negativo por carcinoma ductal invasivo de 3.2 cm (pT2 pN0 M0). Receptores de estrógeno 80 %, receptores de progesterona 70 %, HER2 0, con grado histológico 3 y Ki-67 del 32 % (alto riesgo proliferativo). El centro dispone de inhibidores de aromatasa y ribociclib adyuvante, pero abemaciclib no está autorizado en ficha local para pacientes sin afectación ganglionar. Contexto: Recursos óptimos.

### 3.32 [`1cf02b6a`] Posmenopáusica pT2 pN1 (2 ganglios) con RS 14: omisión de quimioterapia (RxPONDER)

- **ID:** `1cf02b6a-5b34-4b33-b06d-f68552706f04` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción D):** Terapia endocrina adyuvante con inhibidor de aromatasa (letrozol o anastrozol) por 5 a 10 años, omitiendo la quimioterapia.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Oncotype DX / Firma genómica
- **Guía clínica anclada:** ASCO Living Guideline v2026.1.0: Rec #6; ESMO Early Breast Cancer 2024: Sec 4.2.1
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 63 años posmenopáusica consulta tras mastectomía por carcinoma ductal infiltrante de 2.5 cm con 2 de 9 ganglios axilares con macrometástasis (pT2 pN1a M0). Receptores de estrógeno 85 %, receptores de progesterona 75 %, HER2 negativo (IHC 0), Ki-67 15 %. La prueba Oncotype DX informa un Recurrence Score de 14. El centro dispone de quimioterapia, terapia endocrina y CDK4/6. Contexto: Recursos limitados con pago parcial.
  * *Después:* Mujer de 63 años posmenopáusica consulta tras mastectomía por carcinoma ductal infiltrante de 2.5 cm con 2 de 9 ganglios axilares con macrometástasis (pT2 pN1a M0). Receptores de estrógeno 85 %, receptores de progesterona 75 %, HER2 negativo (IHC 0), Ki-67 15 %. La prueba Oncotype DX informa un Recurrence Score de 14. El centro dispone de quimioterapia, terapia endocrina y CDK4/6. Contexto: Recursos óptimos.

### 3.33 [`3a84b945`] Omisión de quimioterapia adyuvante en posmenopáusica con afectación ganglionar y bajo índice de recurrencia en recursos limitados con pago parcial

- **ID:** `3a84b945-5187-48db-a7b9-d001a7ef5e3d` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Terapia endocrina adyuvante en monoterapia con un inhibidor de aromatasa (letrozol 2.5 mg/día o anastrozol 1 mg/día) durante 5 a 10 años, omitiendo quimioterapia.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Oncotype DX / Firma genómica
- **Guía clínica anclada:** NCCN Breast Cancer v4.2026: BINV-10 / ESMO Early Breast Cancer 2024: Sec 4.1
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Título:**
  * *Antes:* `Omisión de quimioterapia adyuvante en posmenopáusica con afectación ganglionar y bajo índice de recurrencia en recursos limitados con pago parcial`
  * *Después:* `Omisión de quimioterapia adyuvante en posmenopáusica con afectación ganglionar y bajo índice de recurrencia en Recursos óptimos`
* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 61 años, posmenopáusica, operada de carcinoma ductal infiltrante de mama RH+/HER2− (RE 90%, RP 85%, HER2 1+, grado histológico 2). La estadificación patológica reporta pT1c pN1a (tumor de 1.8 cm, 1 ganglio centinela con macrometástasis de 3 ganglios resecados). La plataforma genómica Oncotype DX de 21 genes reporta un Recurrence Score (RS) de 16. Es evaluada en un centro con recursos limitados con pago parcial.
  * *Después:* Mujer de 61 años, posmenopáusica, operada de carcinoma ductal infiltrante de mama RH+/HER2− (RE 90%, RP 85%, HER2 1+, grado histológico 2). La estadificación patológica reporta pT1c pN1a (tumor de 1.8 cm, 1 ganglio centinela con macrometástasis de 3 ganglios resecados). La plataforma genómica Oncotype DX de 21 genes reporta un Recurrence Score (RS) de 16. Es evaluada en un centro con Recursos óptimos.

### 3.34 [`16feb3d9`] Premenopáusica pT2 pN1 (2 ganglios) con RS 14: beneficio categórico de quimioterapia (RxPONDER)

- **ID:** `16feb3d9-6292-49d0-9885-23dfc1b73072` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción D):** Administrar quimioterapia adyuvante con taxanos (ej. esquema TC por 4 a 6 ciclos) seguida de terapia endocrina con supresión ovárica e inhibidor de aromatasa.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Agonistas de GnRH (goserelina, leuprolida), Oncotype DX / Firma genómica
- **Guía clínica anclada:** ASCO Living Guideline v2026.1.0: Rec #6; ESMO Early Breast Cancer 2024: Sec 4.2.1
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 46 años premenopáusica sometida a cuadrantectomía y vaciamiento axilar por carcinoma ductal invasivo de 2.3 cm con 2 ganglios metastásicos (pT2 pN1a M0). Receptores de estrógeno 90 %, receptores de progesterona 80 %, HER2 0, Ki-67 18 %. La plataforma Oncotype DX informa un Recurrence Score de 14. La paciente pregunta si, al tener un RS bajo de 14, puede evitar la quimioterapia al igual que las pacientes de mayor edad. Contexto: Recursos limitados con pago parcial.
  * *Después:* Mujer de 46 años premenopáusica sometida a cuadrantectomía y vaciamiento axilar por carcinoma ductal invasivo de 2.3 cm con 2 ganglios metastásicos (pT2 pN1a M0). Receptores de estrógeno 90 %, receptores de progesterona 80 %, HER2 0, Ki-67 18 %. La plataforma Oncotype DX informa un Recurrence Score de 14. La paciente pregunta si, al tener un RS bajo de 14, puede evitar la quimioterapia al igual que las pacientes de mayor edad. Contexto: Recursos óptimos.

### 3.35 [`0b150529`] Intensificación de terapia adyuvante con abemaciclib en cáncer de mama RH+/HER2− de alto riesgo

- **ID:** `0b150529-5333-4eb5-83da-ea6314301a54` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 6
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Inhibidor de aromatasa oral (letrozol 2.5 mg/día o anastrozol 1 mg/día) combinado con abemaciclib oral (150 mg cada 12 horas de forma continua durante 2 años).
- **Fármacos / pruebas que usa la opción correcta:** IHC: RE, RP, HER2, Ki-67, Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Inhibidores de CDK4/6
- **Guía clínica anclada:** NCCN Breast Cancer v4.2026: BINV-11 / ESMO Early Breast Cancer 2024: Sec 4.2
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 56 años, posmenopáusica, con carcinoma mamario infiltrante RH+/HER2− (RE 95%, RP 80%, HER2 0, Ki-67 28%). Se realiza cirugía definitiva con reporte anatomopatológico de pT3 pN1a (tumor de 5.2 cm, 2 de 10 ganglios con metástasis, grado histológico 2). Completa quimioterapia adyuvante basada en antraciclinas y taxanos, seguida de radioterapia locorregional. Es atendida en un centro con recursos limitados con pago parcial.
  * *Después:* Mujer de 56 años, posmenopáusica, con carcinoma mamario infiltrante RH+/HER2− (RE 95%, RP 80%, HER2 0, Ki-67 28%). Se realiza cirugía definitiva con reporte anatomopatológico de pT3 pN1a (tumor de 5.2 cm, 2 de 10 ganglios con metástasis, grado histológico 2). Completa quimioterapia adyuvante basada en antraciclinas y taxanos, seguida de radioterapia locorregional. Es atendida en un centro con Recursos óptimos.
* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* Es el esquema estándar de intensificación adyuvante respaldado por monarchE para pacientes con 1 a 3 ganglios y tumor ≥ 5 cm o Ki-67 ≥ 20%, disponible en recursos limitados con pago parcial.
  * *Opción A (explicación) Después:* Es el esquema estándar de intensificación adyuvante respaldado por monarchE para pacientes con 1 a 3 ganglios y tumor ≥ 5 cm o Ki-67 ≥ 20%, disponible en Recursos óptimos.
  * *Opción E (explicación) Antes:* Trastuzumab deruxtecan no tiene indicación en adyuvancia en cáncer de mama luminal y además es exclusivo del entorno de acceso completo.
  * *Opción E (explicación) Después:* Trastuzumab deruxtecan no tiene indicación en adyuvancia en cáncer de mama luminal y además es exclusivo del entorno de Recursos óptimos.

### 3.36 [`fcf93892`] Hormonoterapia adyuvante intensificada con abemaciclib en cáncer de mama RH+/HER2− posmenopáusica de alto riesgo

- **ID:** `fcf93892-687d-44d9-99d4-507ee6b8b14e` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 5
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Inhibidor de aromatasa oral (anastrozol 1 mg/día o letrozol 2.5 mg/día) combinado con abemaciclib oral (150 mg cada 12 horas de forma continua durante 2 años).
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Inhibidores de CDK4/6
- **Guía clínica anclada:** NCCN Breast Cancer v4.2026: BINV-11 / ESMO Early Breast Cancer 2024: Sec 4.2
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 60 años, posmenopáusica, diagnosticada con carcinoma mamario infiltrante RH+/HER2− de alto riesgo (RE 90%, RP 75%, HER2 0, Ki-67 25%, grado histológico 3). Se somete a mastectomía y vaciamiento axilar de entrada: pT2 pN2a (tumor de 3.5 cm, 5 de 14 ganglios comprometidos con macrometástasis). Completa quimioterapia adyuvante estándar con esquema de antraciclinas y taxanos (AC-paclitaxel) y radioterapia locorregional. Es evaluada en un centro con recursos limitados con pago parcial.
  * *Después:* Mujer de 60 años, posmenopáusica, diagnosticada con carcinoma mamario infiltrante RH+/HER2− de alto riesgo (RE 90%, RP 75%, HER2 0, Ki-67 25%, grado histológico 3). Se somete a mastectomía y vaciamiento axilar de entrada: pT2 pN2a (tumor de 3.5 cm, 5 de 14 ganglios comprometidos con macrometástasis). Completa quimioterapia adyuvante estándar con esquema de antraciclinas y taxanos (AC-paclitaxel) y radioterapia locorregional. Es evaluada en un centro con Recursos óptimos.
* **Opciones y explicaciones:**
  * *Opción E (explicación) Antes:* Trastuzumab deruxtecan no tiene indicación adyuvante en carcinoma luminal y está reservado exclusivamente para acceso completo.
  * *Opción E (explicación) Después:* Trastuzumab deruxtecan no tiene indicación adyuvante en carcinoma luminal y está reservado exclusivamente para Recursos óptimos.

### 3.37 [`cd9beb56`] Adyuvancia con olaparib en carcinoma mamario RH+/HER2- con gBRCA y residual de alto riesgo tras neoadyuvancia

- **ID:** `cd9beb56-2b08-4207-a1ef-6ed689de1fbd` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Olaparib oral (300 mg cada 12 horas durante 1 año) en combinación con supresión de la función ovárica y terapia endocrina adyuvante.
- **Fármacos / pruebas que usa la opción correcta:** Prueba germinal BRCA1/2, Olaparib
- **Guía clínica anclada:** NCCN Breast Cancer v4.2026: BINV-12 / ESMO Early Breast Cancer 2024: Sec 4.4
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 39 años, premenopáusica, con mutación patogénica germinal confirmada en BRCA1, diagnosticada con carcinoma mamario estadio IIIA (cT3 cN1 M0) RH+/HER2− (RE 80%, RP 40%, HER2 1+, grado 3). Recibe quimioterapia neoadyuvante con 4 ciclos de AC dosis densa seguidos de 4 ciclos de paclitaxel. En la cirugía definitiva (mastectomía con vaciamiento axilar), el estudio patológico demuestra enfermedad residual invasiva: ypT2 ypN1a (tumor residual de 2.8 cm, 2 de 14 ganglios con metástasis), con puntaje CPS+EG de 3. Contexto: Recursos limitados con pago parcial.
  * *Después:* Mujer de 39 años, premenopáusica, con mutación patogénica germinal confirmada en BRCA1, diagnosticada con carcinoma mamario estadio IIIA (cT3 cN1 M0) RH+/HER2− (RE 80%, RP 40%, HER2 1+, grado 3). Recibe quimioterapia neoadyuvante con 4 ciclos de AC dosis densa seguidos de 4 ciclos de paclitaxel. En la cirugía definitiva (mastectomía con vaciamiento axilar), el estudio patológico demuestra enfermedad residual invasiva: ypT2 ypN1a (tumor residual de 2.8 cm, 2 de 14 ganglios con metástasis), con puntaje CPS+EG de 3. Contexto: Recursos óptimos.
* **Justificación (`rationale`):**
  * *Antes:* En mujeres premenopáusicas con carcinoma mamario temprano RH+/HER2− (RE 80%, RP 40%, grado 3) con mutación patogénica germinal en BRCA1 que presentan enfermedad residual invasiva post-neoadyuvancia yp...
  * *Después:* En mujeres premenopáusicas con carcinoma mamario temprano RH+/HER2− (RE 80%, RP 40%, grado 3) con mutación patogénica germinal en BRCA1 que presentan enfermedad residual invasiva post-neoadyuvancia yp...
* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* En pacientes con cáncer de mama temprano RH+/HER2− portadoras de mutación germinal en BRCA1/2 y enfermedad residual post-neoadyuvancia con puntaje CPS+EG ≥ 3, el ensayo OlympiA demostró que 1 año de olaparib adyuvante mejora significativamente la supervivencia libre de enfermedad invasiva a 3 años (85.9% vs 77.1%; HR 0.58; IC 99.5%: 0.41 a 0.82; P < 0.001) y la supervivencia libre de enfermedad a distancia (87.5% vs 80.4%; HR 0.57; IC 99.5%: 0.39 a 0.83; P < 0.001). En recursos limitados con pago parcial, olaparib está disponible bajo esquemas de copago.
  * *Opción A (explicación) Después:* En pacientes con cáncer de mama temprano RH+/HER2− portadoras de mutación germinal en BRCA1/2 y enfermedad residual post-neoadyuvancia con puntaje CPS+EG ≥ 3, el ensayo OlympiA demostró que 1 año de olaparib adyuvante mejora significativamente la supervivencia libre de enfermedad invasiva a 3 años (85.9% vs 77.1%; HR 0.58; IC 99.5%: 0.41 a 0.82; P < 0.001) y la supervivencia libre de enfermedad a distancia (87.5% vs 80.4%; HR 0.57; IC 99.5%: 0.39 a 0.83; P < 0.001). En Recursos óptimos, olaparib está disponible bajo esquemas de copago.

### 3.38 [`60e3488a`] Manejo de progresión intra y extracraneal en cáncer de mama HER2+ en recursos limitados con pago parcial

- **ID:** `60e3488a-d502-4016-9ed4-c1ad2d2a3112` | **Escenario:** `her2-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Tratamiento ablativo local con radiocirugía estereotáctica (SRS) de las metástasis cerebrales, combinado con terapia sistémica anti-HER2 con lapatinib más capecitabina.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Lapatinib, Radiocirugía estereotáctica (SRS)
- **Guía clínica anclada:** ESMO Metastatic Breast Cancer 2024: Sec 3.4 / NCCN Breast Cancer v4.2026: BINV-18
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Título:**
  * *Antes:* `Manejo de progresión intra y extracraneal en cáncer de mama HER2+ en recursos limitados con pago parcial`
  * *Después:* `Manejo de progresión intra y extracraneal en cáncer de mama HER2+ en Recursos óptimos`
* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 53 años con carcinoma mamario metastásico HER2+ (IHC 3+, RE 0%, RP 0%), que presenta progresión tumoral simultánea documentada a nivel intracraneal (la resonancia magnética cerebral revela tres metástasis encefálicas intraparenquimatosas, la mayor de 1.4 cm) y a nivel extracraneal (nuevas lesiones hepáticas y pulmonares en tomografía de estadificación) tras 10 meses de tratamiento de primera línea con trastuzumab más taxano. Mantiene ECOG 1. Contexto: Recursos limitados con pago parcial.
  * *Después:* Mujer de 53 años con carcinoma mamario metastásico HER2+ (IHC 3+, RE 0%, RP 0%), que presenta progresión tumoral simultánea documentada a nivel intracraneal (la resonancia magnética cerebral revela tres metástasis encefálicas intraparenquimatosas, la mayor de 1.4 cm) y a nivel extracraneal (nuevas lesiones hepáticas y pulmonares en tomografía de estadificación) tras 10 meses de tratamiento de primera línea con trastuzumab más taxano. Mantiene ECOG 1. Contexto: Recursos óptimos.
* **Justificación (`rationale`):**
  * *Antes:* En pacientes con carcinoma mamario metastásico HER2+ (IHC 3+, RE 0%, RP 0%) que presentan progresión simultánea intracraneal y extracraneal tras primera línea con trastuzumab y taxano, la estrategia ó...
  * *Después:* En pacientes con carcinoma mamario metastásico HER2+ (IHC 3+, RE 0%, RP 0%) que presentan progresión simultánea intracraneal y extracraneal tras primera línea con trastuzumab y taxano, la estrategia ó...
* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* SRS proporciona excelente control local con menor toxicidad neurocognitiva que la radioterapia holocraneal en metástasis cerebrales oligometastásicas, y lapatinib más capecitabina ofrece actividad sistémica e intracraneal disponible en recursos limitados con pago parcial.
  * *Opción A (explicación) Después:* SRS proporciona excelente control local con menor toxicidad neurocognitiva que la radioterapia holocraneal en metástasis cerebrales oligometastásicas, y lapatinib más capecitabina ofrece actividad sistémica e intracraneal disponible en Recursos óptimos.
  * *Opción B (explicación) Antes:* En el ensayo HER2CLIMB, tucatinib demostró beneficio intracraneal (supervivencia libre de progresión al año de 24.9% vs 0%; HR 0.48; IC 95%: 0.34 a 0.69; P < 0.001), pero está restringido exclusivamente a acceso completo y no está disponible en este centro asistencial.
  * *Opción B (explicación) Después:* En el ensayo HER2CLIMB, tucatinib demostró beneficio intracraneal (supervivencia libre de progresión al año de 24.9% vs 0%; HR 0.48; IC 95%: 0.34 a 0.69; P < 0.001), pero está restringido exclusivamente a Recursos óptimos y no está disponible en este centro asistencial.
  * *Opción D (explicación) Antes:* Trastuzumab deruxtecan es un anticuerpo conjugado de alto costo restringido exclusivamente al entorno de acceso completo según la matriz de recursos de OncoTrainer.
  * *Opción D (explicación) Después:* Trastuzumab deruxtecan es un anticuerpo conjugado de alto costo restringido exclusivamente al entorno de Recursos óptimos según la matriz de recursos de OncoTrainer.

### 3.39 [`8174be6f`] HER2 equívoco (2+) por inmunohistoquímica

- **ID:** `8174be6f-6c00-40dc-b8e9-d3c41c075b00` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría B** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Solicitar FISH para HER2 en la misma muestra.
- **Fármacos / pruebas que usa la opción correcta:** IHC: RE, RP, HER2, Ki-67, FISH/ISH HER2, Oncotype DX y otras pruebas genómicas
- **Guía clínica anclada:** ASCO/CAP 2018 (Wolff AC et al. Human Epidermal Growth Factor Receptor 2 Testing in Breast Cancer: American Society of Clinical Oncology/College of American Pathologists Clinical Practice Guideline Focused Update. J Clin Oncol 2018; 36(20):2105-2122) y actualización ASCO/CAP 2023.
- **Justificación clínica:** Corresponde a la indicación de referencia internacional de Recursos óptimos (Tier 1) según guías ASCO/NCCN/ESMO. Emplea recursos diagnósticos o terapéuticos avanzados (pruebas de expresión multigénica como Oncotype DX, inmunoterapia con pembrolizumab, inhibidores de CDK4/6, inhibidores de PARP o conjugados de anticuerpo) que bajo el modelo anterior requerían desembolso de bolsillo ("pago parcial") y que ahora pertenecen de forma indiscutible a Recursos óptimos.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 48 años con biopsia por aguja gruesa de una lesión de 2,8 cm en mama derecha: carcinoma ductal infiltrante grado 3, RE 0 %, RP 0 %, Ki-67 50 %. HER2 por inmunohistoquímica: 2+ (equívoco). Ganglios clínicamente negativos. Contexto: Recursos limitados con pago parcial; hay hibridación in situ (FISH) disponible.
  * *Después:* Mujer de 48 años con biopsia por aguja gruesa de una lesión de 2,8 cm en mama derecha: carcinoma ductal infiltrante grado 3, RE 0 %, RP 0 %, Ki-67 50 %. HER2 por inmunohistoquímica: 2+ (equívoco). Ganglios clínicamente negativos. Contexto: Recursos óptimos.

---

## 4. Categoría C · Casos que Requieren Regeneración Completa

Total: **14 preguntas**. Estas preguntas fueron construidas específicamente bajo la premisa de que el paciente o el hospital carecían de fármacos de alto costo (particularmente **pertuzumab**, **T-DM1** o **terapias dirigidas pos-CDK4/6**), forzando una opción correcta alternativa (subóptima en guías de Recursos óptimos, ej: monoterapia con trastuzumab o TCH sin pertuzumab).  

> [!WARNING]
> **Motivo por el cual NO pueden reclasificarse mecánicamente:** Si se cambian a Recursos óptimos (`tier: 1`), la respuesta correcta viola las guías internacionales vigentes (esquemas incompletos sin doble bloqueo o sin conjugados). Y si se pasan a Recursos limitados (`tier: 3`), la formulación clínica pierde sentido o desinforma sobre el algoritmo de referencia. Por tanto, deben **mantenerse en su estado actual** hasta que el Dr. Ramírez y el coordinador aprueben su regeneración con `caso_clinico.v7.md`.

### 4.1 [`97646cb0`] Manejo adyuvante de enfermedad residual invasiva en recursos limitados con pago parcial

- **ID:** `97646cb0-40f7-4c41-84c5-79525b0233a1` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría C (Regeneración requerida)**
- **Opción correcta actual (Opción A):** Completar 1 año total de trastuzumab IV adyuvante (administrando los 10 a 14 ciclos restantes hasta completar 18 ciclos).
- **Fármacos / pruebas que usa la opción correcta:** Trastuzumab
- **Guía clínica anclada:** ASCO Living Guideline 2024: Rec #2.3 (Tier-adapted)
- **Problema clínico identificado:** La paciente presenta enfermedad residual invasiva tras neoadyuvancia HER2+. En Recursos óptimos, el estándar de cuidado categoría 1 es trastuzumab emtansina (T-DM1, ensayo KATHERINE). La opción correcta indica continuar trastuzumab simple exclusivamente porque el caso asumía indisponibilidad de anticuerpos conjugados en Tier 2. En Recursos óptimos, prescribir trastuzumab simple en vez de T-DM1 es una conducta subóptima. Requiere regeneración.
- **Propuesta de regeneración:** Regenerar el caso bajo la plantilla `caso_clinico.v7.md` en Recursos óptimos (`tier: 1`) evaluando la indicación formal de la guía (ej. incorporación de pertuzumab en doble bloqueo CLEOPATRA/TRAIN-2, T-DM1 en residuo invasivo KATHERINE, o terapia según biomarcadores pos-CDK4/6), o bien reenfocarlo en Recursos limitados si se desea instruir sobre alternativas en centros con desabastecimiento.

### 4.2 [`8c9c0541`] Manejo de segunda línea con inhibidor de CDK4/6 y hormonoterapia tras progresión en recursos limitados con pago parcial

- **ID:** `8c9c0541-1cbc-4da1-9d04-bd3f03949e74` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría C (Regeneración requerida)**
- **Opción correcta actual (Opción C):** Cambiar a tratamiento con fulvestrant en monoterapia.
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Inhibidores de CDK4/6
- **Guía clínica anclada:** NCCN Breast Cancer v4.2026: BINV-K; ESMO Metastatic Breast Cancer 2024: Sec 3.2
- **Problema clínico identificado:** Tras progresión a inhibidor de CDK4/6, en Recursos óptimos se requiere secuenciación genómica y terapia dirigida según biomarcadores (Alpelisib, Capivasertib, etc.). La elección de fulvestrant en monoterapia o everolimus fue un compromiso terapéutico propio del antiguo Tier 2. Requiere regeneración.
- **Propuesta de regeneración:** Regenerar el caso bajo la plantilla `caso_clinico.v7.md` en Recursos óptimos (`tier: 1`) evaluando la indicación formal de la guía (ej. incorporación de pertuzumab en doble bloqueo CLEOPATRA/TRAIN-2, T-DM1 en residuo invasivo KATHERINE, o terapia según biomarcadores pos-CDK4/6), o bien reenfocarlo en Recursos limitados si se desea instruir sobre alternativas en centros con desabastecimiento.

### 4.3 [`12ac70c7`] Cáncer de Mama HER2+ Temprano con FEVI Limítrofe en Neoadyuvancia (recursos limitados con pago parcial)

- **ID:** `12ac70c7-e17f-4c76-b29a-937b274d6293` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 5
- **Preclasificación determinista:** **Categoría C (Regeneración requerida)**
- **Opción correcta actual (Opción B):** Esquema no antracíclico TCH: docetaxel + carboplatino + trastuzumab IV cada 3 semanas por 6 ciclos.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab
- **Guía clínica anclada:** ESMO Early Breast Cancer 2024: Sec 4.2
- **Problema clínico identificado:** La opción correcta omite pertuzumab (utiliza trastuzumab solo o TCH/AC-TH sin doble bloqueo) debido a la restricción presupuestaria del antiguo Tier 2. En Recursos óptimos, el estándar obligatorio de guías vigentes exige doble bloqueo anti-HER2 con trastuzumab + pertuzumab (CLEOPATRA en metastásico, TRAIN-2/TRYPHAENA en neoadyuvancia). Trasladarla a Recursos óptimos sin pertuzumab generaría una respuesta incorrecta y subestándar. Requiere regeneración.
- **Propuesta de regeneración:** Regenerar el caso bajo la plantilla `caso_clinico.v7.md` en Recursos óptimos (`tier: 1`) evaluando la indicación formal de la guía (ej. incorporación de pertuzumab en doble bloqueo CLEOPATRA/TRAIN-2, T-DM1 en residuo invasivo KATHERINE, o terapia según biomarcadores pos-CDK4/6), o bien reenfocarlo en Recursos limitados si se desea instruir sobre alternativas en centros con desabastecimiento.

### 4.4 [`fcacbd59`] Progresión a CDK4/6 en recursos limitados con pago parcial con mutación en PIK3CA: empleo de everolimus más exemestano

- **ID:** `fcacbd59-d8de-4b78-9dbe-77165fdb2457` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría C (Regeneración requerida)**
- **Opción correcta actual (Opción A):** Everolimus oral (10 mg/día) combinado con exemestano oral (25 mg/día) o fulvestrant intramuscular.
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Everolimus, Inhibidores de CDK4/6
- **Guía clínica anclada:** ESMO Metastatic Breast Cancer CPG 2026: Sec 3.2; NCCN Breast Cancer Guidelines v4.2026: BINV-18
- **Problema clínico identificado:** Tras progresión a inhibidor de CDK4/6, en Recursos óptimos se requiere secuenciación genómica y terapia dirigida según biomarcadores (Alpelisib, Capivasertib, etc.). La elección de fulvestrant en monoterapia o everolimus fue un compromiso terapéutico propio del antiguo Tier 2. Requiere regeneración.
- **Propuesta de regeneración:** Regenerar el caso bajo la plantilla `caso_clinico.v7.md` en Recursos óptimos (`tier: 1`) evaluando la indicación formal de la guía (ej. incorporación de pertuzumab en doble bloqueo CLEOPATRA/TRAIN-2, T-DM1 en residuo invasivo KATHERINE, o terapia según biomarcadores pos-CDK4/6), o bien reenfocarlo en Recursos limitados si se desea instruir sobre alternativas en centros con desabastecimiento.

### 4.5 [`18428265`] Duración del trastuzumab adyuvante en hospital provincial con restricciones de suministro (recursos limitados con pago parcial)

- **ID:** `18428265-aac1-4ed5-8534-1b80b2932753` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría C (Regeneración requerida)**
- **Opción correcta actual (Opción A):** Explicar que 6 meses de trastuzumab demostró no inferioridad en supervivencia libre de enfermedad frente a 12 meses en el ensayo PERSEPHONE, consolidando el beneficio obtenido sin comprometer el pronóstico.
- **Fármacos / pruebas que usa la opción correcta:** Trastuzumab
- **Guía clínica anclada:** Lancet 2020 (PERSEPHONE) / ESMO Clinical Practice Guidelines 2024
- **Problema clínico identificado:** El ensayo PERSEPHONE (6 meses de trastuzumab) se formuló como estrategia de desescalamiento por restricciones severas de suministro. En Recursos óptimos, el estándar inamovible es 12 meses (1 año) de tratamiento. No es aceptable promover 6 meses como opción de Recursos óptimos. Requiere regeneración.
- **Propuesta de regeneración:** Regenerar el caso bajo la plantilla `caso_clinico.v7.md` en Recursos óptimos (`tier: 1`) evaluando la indicación formal de la guía (ej. incorporación de pertuzumab en doble bloqueo CLEOPATRA/TRAIN-2, T-DM1 en residuo invasivo KATHERINE, o terapia según biomarcadores pos-CDK4/6), o bien reenfocarlo en Recursos limitados si se desea instruir sobre alternativas en centros con desabastecimiento.

### 4.6 [`3fb6cbb9`] Residual invasivo de alto riesgo en recursos limitados con pago parcial sin disponibilidad de conjugados de anticuerpo

- **ID:** `3fb6cbb9-b557-4440-b8ec-a5c9f4a8d11d` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría C (Regeneración requerida)**
- **Opción correcta actual (Opción B):** Completar 1 año total de tratamiento adyuvante con trastuzumab (intravenoso o subcutáneo de dosis fija 600 mg cada 3 semanas).
- **Fármacos / pruebas que usa la opción correcta:** Trastuzumab, Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** ESMO Early Breast Cancer CPG 2024: Sec 4.2; NCCN v4.2026: BINV-12
- **Problema clínico identificado:** La paciente presenta enfermedad residual invasiva tras neoadyuvancia HER2+. En Recursos óptimos, el estándar de cuidado categoría 1 es trastuzumab emtansina (T-DM1, ensayo KATHERINE). La opción correcta indica continuar trastuzumab simple exclusivamente porque el caso asumía indisponibilidad de anticuerpos conjugados en Tier 2. En Recursos óptimos, prescribir trastuzumab simple en vez de T-DM1 es una conducta subóptima. Requiere regeneración.
- **Propuesta de regeneración:** Regenerar el caso bajo la plantilla `caso_clinico.v7.md` en Recursos óptimos (`tier: 1`) evaluando la indicación formal de la guía (ej. incorporación de pertuzumab en doble bloqueo CLEOPATRA/TRAIN-2, T-DM1 en residuo invasivo KATHERINE, o terapia según biomarcadores pos-CDK4/6), o bien reenfocarlo en Recursos limitados si se desea instruir sobre alternativas en centros con desabastecimiento.

### 4.7 [`9f47db89`] Manejo pos-trastuzumab en cáncer de mama HR+/HER2+ de alto riesgo en recursos limitados con pago parcial

- **ID:** `9f47db89-ac2f-476a-a4e7-7818e7dc97f5` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría C (Regeneración requerida)**
- **Opción correcta actual (Opción B):** Continuar terapia endocrina adyuvante con supresión ovárica (goserelina) más inhibidor de aromatasa (letrozol) hasta completar 5 a 10 años, sin añadir terapia dirigida adicional.
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Trastuzumab, Agonistas de GnRH (goserelina, leuprolida), Neratinib
- **Guía clínica anclada:** NCCN Breast Cancer v4.2026: BINV-K
- **Problema clínico identificado:** En cáncer de mama HER2+/HR+ de muy alto riesgo pos-trastuzumab, la opción correcta continuó terapia endocrina sin neratinib justificado por el contexto de recursos intermedios. En Recursos óptimos debe evaluarse la intensificación con neratinib (ExteNET). Requiere regeneración.
- **Propuesta de regeneración:** Regenerar el caso bajo la plantilla `caso_clinico.v7.md` en Recursos óptimos (`tier: 1`) evaluando la indicación formal de la guía (ej. incorporación de pertuzumab en doble bloqueo CLEOPATRA/TRAIN-2, T-DM1 en residuo invasivo KATHERINE, o terapia según biomarcadores pos-CDK4/6), o bien reenfocarlo en Recursos limitados si se desea instruir sobre alternativas en centros con desabastecimiento.

### 4.8 [`2f71faa2`] Primera línea en adenocarcinoma mamario HER2+ avanzado

- **ID:** `2f71faa2-d624-4897-8b13-9cb1dae3fcf4` | **Escenario:** `her2-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría C (Regeneración requerida)**
- **Opción correcta actual (Opción E):** Administrar docetaxel combinado con trastuzumab intravenoso cada 3 semanas, omitiendo pertuzumab.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab
- **Guía clínica anclada:** NCCN Breast Cancer v4.2026: BINV-15; ESMO Metastatic Breast Cancer 2024: Sec 3.2
- **Problema clínico identificado:** La opción correcta omite pertuzumab (utiliza trastuzumab solo o TCH/AC-TH sin doble bloqueo) debido a la restricción presupuestaria del antiguo Tier 2. En Recursos óptimos, el estándar obligatorio de guías vigentes exige doble bloqueo anti-HER2 con trastuzumab + pertuzumab (CLEOPATRA en metastásico, TRAIN-2/TRYPHAENA en neoadyuvancia). Trasladarla a Recursos óptimos sin pertuzumab generaría una respuesta incorrecta y subestándar. Requiere regeneración.
- **Propuesta de regeneración:** Regenerar el caso bajo la plantilla `caso_clinico.v7.md` en Recursos óptimos (`tier: 1`) evaluando la indicación formal de la guía (ej. incorporación de pertuzumab en doble bloqueo CLEOPATRA/TRAIN-2, T-DM1 en residuo invasivo KATHERINE, o terapia según biomarcadores pos-CDK4/6), o bien reenfocarlo en Recursos limitados si se desea instruir sobre alternativas en centros con desabastecimiento.

### 4.9 [`6d6d3ab7`] Esquema neoadyuvante sin antraciclinas TCH en centro de recursos intermedios

- **ID:** `6d6d3ab7-9de1-4ef7-b9b2-8d2b162799ad` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría C (Regeneración requerida)**
- **Opción correcta actual (Opción C):** Docetaxel + carboplatino + trastuzumab (esquema TCH) por 6 ciclos cada 3 semanas.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab, Pertuzumab
- **Guía clínica anclada:** ESMO Early Breast Cancer CPG 2024: Sec 4.1.2; NCCN v4.2026: BINV-K
- **Problema clínico identificado:** La opción correcta omite pertuzumab (utiliza trastuzumab solo o TCH/AC-TH sin doble bloqueo) debido a la restricción presupuestaria del antiguo Tier 2. En Recursos óptimos, el estándar obligatorio de guías vigentes exige doble bloqueo anti-HER2 con trastuzumab + pertuzumab (CLEOPATRA en metastásico, TRAIN-2/TRYPHAENA en neoadyuvancia). Trasladarla a Recursos óptimos sin pertuzumab generaría una respuesta incorrecta y subestándar. Requiere regeneración.
- **Propuesta de regeneración:** Regenerar el caso bajo la plantilla `caso_clinico.v7.md` en Recursos óptimos (`tier: 1`) evaluando la indicación formal de la guía (ej. incorporación de pertuzumab en doble bloqueo CLEOPATRA/TRAIN-2, T-DM1 en residuo invasivo KATHERINE, o terapia según biomarcadores pos-CDK4/6), o bien reenfocarlo en Recursos limitados si se desea instruir sobre alternativas en centros con desabastecimiento.

### 4.10 [`c48b333f`] Elección de mantenimiento tras primera línea HER2+

- **ID:** `c48b333f-7ba3-4484-919c-e9da10d5ec16` | **Escenario:** `her2-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría C (Regeneración requerida)**
- **Opción correcta actual (Opción B):** Continuar con trastuzumab intravenoso en monoterapia cada 3 semanas hasta la progresión de la enfermedad.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab, Pertuzumab
- **Guía clínica anclada:** NCCN Breast Cancer v4.2026: BINV-15; ESMO Metastatic Breast Cancer 2024: Sec 3.2
- **Problema clínico identificado:** La opción correcta omite pertuzumab (utiliza trastuzumab solo o TCH/AC-TH sin doble bloqueo) debido a la restricción presupuestaria del antiguo Tier 2. En Recursos óptimos, el estándar obligatorio de guías vigentes exige doble bloqueo anti-HER2 con trastuzumab + pertuzumab (CLEOPATRA en metastásico, TRAIN-2/TRYPHAENA en neoadyuvancia). Trasladarla a Recursos óptimos sin pertuzumab generaría una respuesta incorrecta y subestándar. Requiere regeneración.
- **Propuesta de regeneración:** Regenerar el caso bajo la plantilla `caso_clinico.v7.md` en Recursos óptimos (`tier: 1`) evaluando la indicación formal de la guía (ej. incorporación de pertuzumab en doble bloqueo CLEOPATRA/TRAIN-2, T-DM1 en residuo invasivo KATHERINE, o terapia según biomarcadores pos-CDK4/6), o bien reenfocarlo en Recursos limitados si se desea instruir sobre alternativas en centros con desabastecimiento.

### 4.11 [`a23fab3d`] HER2+ metastásico en centro con recursos limitados con pago parcial: quimioterapia con taxano más trastuzumab

- **ID:** `a23fab3d-a8ae-467e-9455-a4dbf18a2c7c` | **Escenario:** `her2-metastasico` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría C (Regeneración requerida)**
- **Opción correcta actual (Opción E):** Taxano (paclitaxel semanal o docetaxel cada 3 semanas) combinado con trastuzumab (intravenoso o subcutáneo) hasta progresión o toxicidad limitante.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab
- **Guía clínica anclada:** ESMO Metastatic Breast Cancer CPG 2026: Sec 4.1; NCCN Breast Cancer Guidelines v4.2026: BINV-16
- **Problema clínico identificado:** La opción correcta omite pertuzumab (utiliza trastuzumab solo o TCH/AC-TH sin doble bloqueo) debido a la restricción presupuestaria del antiguo Tier 2. En Recursos óptimos, el estándar obligatorio de guías vigentes exige doble bloqueo anti-HER2 con trastuzumab + pertuzumab (CLEOPATRA en metastásico, TRAIN-2/TRYPHAENA en neoadyuvancia). Trasladarla a Recursos óptimos sin pertuzumab generaría una respuesta incorrecta y subestándar. Requiere regeneración.
- **Propuesta de regeneración:** Regenerar el caso bajo la plantilla `caso_clinico.v7.md` en Recursos óptimos (`tier: 1`) evaluando la indicación formal de la guía (ej. incorporación de pertuzumab en doble bloqueo CLEOPATRA/TRAIN-2, T-DM1 en residuo invasivo KATHERINE, o terapia según biomarcadores pos-CDK4/6), o bien reenfocarlo en Recursos limitados si se desea instruir sobre alternativas en centros con desabastecimiento.

### 4.12 [`0dc4d720`] Selección del esquema de quimioterapia neoadyuvante en cáncer de mama HR+/HER2+ en contexto de recursos intermedios

- **ID:** `0dc4d720-ac2e-4e93-85b9-7cc203e10bf7` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría C (Regeneración requerida)**
- **Opción correcta actual (Opción E):** AC dosis densa (Doxorrubicina + Ciclofosfamida) seguido de Paclitaxel semanal + Trastuzumab IV.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab, Pertuzumab
- **Guía clínica anclada:** ESMO Early Breast Cancer 2024: Sec 4.2 / NCCN Breast Cancer v2.2024: BINV-11
- **Problema clínico identificado:** La opción correcta omite pertuzumab (utiliza trastuzumab solo o TCH/AC-TH sin doble bloqueo) debido a la restricción presupuestaria del antiguo Tier 2. En Recursos óptimos, el estándar obligatorio de guías vigentes exige doble bloqueo anti-HER2 con trastuzumab + pertuzumab (CLEOPATRA en metastásico, TRAIN-2/TRYPHAENA en neoadyuvancia). Trasladarla a Recursos óptimos sin pertuzumab generaría una respuesta incorrecta y subestándar. Requiere regeneración.
- **Propuesta de regeneración:** Regenerar el caso bajo la plantilla `caso_clinico.v7.md` en Recursos óptimos (`tier: 1`) evaluando la indicación formal de la guía (ej. incorporación de pertuzumab en doble bloqueo CLEOPATRA/TRAIN-2, T-DM1 en residuo invasivo KATHERINE, o terapia según biomarcadores pos-CDK4/6), o bien reenfocarlo en Recursos limitados si se desea instruir sobre alternativas en centros con desabastecimiento.

### 4.13 [`a81cb9d0`] Selección de esquema no antracilínico con carboplatino vs AC-TH en hospital general de recursos intermedios

- **ID:** `a81cb9d0-0f4d-4a06-8ca2-9f7ef9930163` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 4
- **Preclasificación determinista:** **Categoría C (Regeneración requerida)**
- **Opción correcta actual (Opción C):** Docetaxel, carboplatino y trastuzumab (esquema TCH) por 6 ciclos, seguido de trastuzumab en monoterapia hasta completar 1 año.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab
- **Guía clínica anclada:** ESMO Clinical Practice Guidelines 2024 / NCCN 2024
- **Problema clínico identificado:** La opción correcta omite pertuzumab (utiliza trastuzumab solo o TCH/AC-TH sin doble bloqueo) debido a la restricción presupuestaria del antiguo Tier 2. En Recursos óptimos, el estándar obligatorio de guías vigentes exige doble bloqueo anti-HER2 con trastuzumab + pertuzumab (CLEOPATRA en metastásico, TRAIN-2/TRYPHAENA en neoadyuvancia). Trasladarla a Recursos óptimos sin pertuzumab generaría una respuesta incorrecta y subestándar. Requiere regeneración.
- **Propuesta de regeneración:** Regenerar el caso bajo la plantilla `caso_clinico.v7.md` en Recursos óptimos (`tier: 1`) evaluando la indicación formal de la guía (ej. incorporación de pertuzumab en doble bloqueo CLEOPATRA/TRAIN-2, T-DM1 en residuo invasivo KATHERINE, o terapia según biomarcadores pos-CDK4/6), o bien reenfocarlo en Recursos limitados si se desea instruir sobre alternativas en centros con desabastecimiento.

### 4.14 [`95e86994`] HER2+ con receptores hormonales positivos y enfermedad residual

- **ID:** `95e86994-2e89-4112-ba25-763f63e791b9` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `undefined` | **Versión:** 3
- **Preclasificación determinista:** **Categoría C (Regeneración requerida)**
- **Opción correcta actual (Opción D):** Completar trastuzumab hasta 14 ciclos y asociar un inhibidor de aromatasa.
- **Fármacos / pruebas que usa la opción correcta:** Trastuzumab
- **Guía clínica anclada:** ESMO Early Breast Cancer: anti-HER2 por 1 año y hormonoterapia adyuvante en RH+.
- **Problema clínico identificado:** La paciente presenta enfermedad residual invasiva tras neoadyuvancia HER2+. En Recursos óptimos, el estándar de cuidado categoría 1 es trastuzumab emtansina (T-DM1, ensayo KATHERINE). La opción correcta indica continuar trastuzumab simple exclusivamente porque el caso asumía indisponibilidad de anticuerpos conjugados en Tier 2. En Recursos óptimos, prescribir trastuzumab simple en vez de T-DM1 es una conducta subóptima. Requiere regeneración.
- **Propuesta de regeneración:** Regenerar el caso bajo la plantilla `caso_clinico.v7.md` en Recursos óptimos (`tier: 1`) evaluando la indicación formal de la guía (ej. incorporación de pertuzumab en doble bloqueo CLEOPATRA/TRAIN-2, T-DM1 en residuo invasivo KATHERINE, o terapia según biomarcadores pos-CDK4/6), o bien reenfocarlo en Recursos limitados si se desea instruir sobre alternativas en centros con desabastecimiento.

---

## 5. Categoría D · Preguntas de Tier 1 y 3 con Términos Heredados (123 Piezas)

Total: **123 preguntas**. Estas preguntas **ya están publicadas en el tier correcto** (`tier: 1` o `tier: 3`), pero contienen en su enunciado, viñeta, justificación u opciones términos heredados que violan la directriz de nomenclatura (ej. "acceso completo", "pago parcial", "Tier 1", "Tier 3", "Nivel"). No requieren cambio de nivel de recursos, únicamente la aplicación mecánica de sustitución de texto.

### 5.1 [`4b7ccae7`] Tratamiento endocrino de primera línea en cáncer de mama metastásico RH+/HER2− en entorno de recursos limitados

- **ID:** `4b7ccae7-5624-424e-80c9-d9afe66686a4` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `3` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción A):** Fulvestrant 500 mg intramuscular (días 1, 15, 29 y luego cada 28 días) en monoterapia, asociado a ácido zoledrónico 4 mg IV cada 4 semanas.
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Ácido zoledrónico, Inhibidores de CDK4/6
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos limitados). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente femenina de 64 años, posmenopáusica, sin antecedentes de cáncer ni terapia endocrina previa, acude por lumbalgia persistente de 3 meses. La tomografía computarizada y el gammagrama óseo revelan múltiples lesiones osteolíticas en columna lumbar y pelvis, sin metástasis viscerales. La biopsia de una lesión ósea confirma carcinoma ductal infiltrante: receptor de estrógeno 90 %, receptor de progesterona 70 %, HER2 0 (inmunohistoquímica) y Ki-67 12 %. Mantiene un estado funcional ECOG 0. Contexto: Recursos limitados, donde no se dispone de inhibidores de CDK4/6 ni pruebas genómicas avanzadas.
  * *Después:* Paciente femenina de 64 años, posmenopáusica, sin antecedentes de cáncer ni terapia endocrina previa, acude por lumbalgia persistente de 3 meses. La tomografía computarizada y el gammagrama óseo revelan múltiples lesiones osteolíticas en columna lumbar y pelvis, sin metástasis viscerales. La biopsia de una lesión ósea confirma carcinoma ductal infiltrante: receptor de estrógeno 90 %, receptor de progesterona 70 %, HER2 0 (inmunohistoquímica) y Ki-67 12 %. Mantiene un estado funcional ECOG 0. Contexto: Recursos limitados.
* **Opciones y explicaciones:**
  * *Opción B (explicación) Antes:* La combinación de un inhibidor de CDK4/6 (como ribociclib, abemaciclib o palbociclib) con hormonoterapia es el estándar de primera línea en Acceso completo (óptimo) y recursos limitados con pago parcial (intermedio). Sin embargo, los inhibidores de CDK4/6 no están disponibles en recursos limitados, por lo que esta conducta no es factible en este entorno.
  * *Opción B (explicación) Después:* La combinación de un inhibidor de CDK4/6 (como ribociclib, abemaciclib o palbociclib) con hormonoterapia es el estándar de primera línea en Recursos óptimos (óptimo) y Recursos limitados (intermedio). Sin embargo, los inhibidores de CDK4/6 no están disponibles en recursos limitados, por lo que esta conducta no es factible en este entorno.

### 5.2 [`2932fa9c`] Carcinoma triple negativo pT1a pN0 (0.4 cm): omisión de quimioterapia adyuvante

- **ID:** `2932fa9c-9dee-4f34-bc5e-6807840c8b18` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Omitir la quimioterapia adyuvante de rutina; realizar radioterapia adyuvante sobre la mama y continuar con seguimiento clínico periódico.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 58 años asintomática acude tras mamografía de cribado que detectó una microcalcificación de 4 mm en mama derecha. Se realizó biopsia estereotáxica seguida de cuadrantectomía y biopsia de ganglio centinela. La patología final reporta carcinoma ductal infiltrante grado 2 de 0.4 cm (4 mm) con márgenes quirúrgicos negativos (>5 mm) y 2 ganglios centinelas negativos (pT1a pN0 M0). Receptores de estrógeno 0 %, receptores de progesterona 0 %, HER2 0, Ki-67 25 %. Contexto: Acceso completo.
  * *Después:* Mujer de 58 años asintomática acude tras mamografía de cribado que detectó una microcalcificación de 4 mm en mama derecha. Se realizó biopsia estereotáxica seguida de cuadrantectomía y biopsia de ganglio centinela. La patología final reporta carcinoma ductal infiltrante grado 2 de 0.4 cm (4 mm) con márgenes quirúrgicos negativos (>5 mm) y 2 ganglios centinelas negativos (pT1a pN0 M0). Receptores de estrógeno 0 %, receptores de progesterona 0 %, HER2 0, Ki-67 25 %. Contexto: Recursos óptimos.

### 5.3 [`a14f1a05`] Manejo de toxicidad por trastuzumab deruxtecan: enfermedad pulmonar intersticial sintomática grado 2

- **ID:** `a14f1a05-7713-405c-a17c-b3beceb46ce1` | **Escenario:** `her2-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Discontinuar definitivamente y de forma permanente el tratamiento con trastuzumab deruxtecan (nunca reiniciar) e iniciar de inmediato corticosteroides sistémicos (prednisona o prednisolona oral a dosis de ≥1 mg/kg/día) con pauta descendente en al menos 4 semanas.
- **Fármacos / pruebas que usa la opción correcta:** Trastuzumab, Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 53 años en su 4.º ciclo de trastuzumab deruxtecan (5.4 mg/kg) por cáncer de mama HER2+ metastásico acude a consulta urgente por tos seca persistente de 2 semanas de evolución y disnea de esfuerzo moderado al subir escaleras (grado 2 según CTCAE). La saturación de oxígeno en reposo es de 94 % en aire ambiente. La tomografía torácica de alta resolución muestra nuevas opacidades alveolo-intersticiales en vidrio deslustrado y engrosamiento septal bilateral. Se descarta infección respiratoria viral y bacteriana. Contexto: Acceso completo.
  * *Después:* Mujer de 53 años en su 4.º ciclo de trastuzumab deruxtecan (5.4 mg/kg) por cáncer de mama HER2+ metastásico acude a consulta urgente por tos seca persistente de 2 semanas de evolución y disnea de esfuerzo moderado al subir escaleras (grado 2 según CTCAE). La saturación de oxígeno en reposo es de 94 % en aire ambiente. La tomografía torácica de alta resolución muestra nuevas opacidades alveolo-intersticiales en vidrio deslustrado y engrosamiento septal bilateral. Se descarta infección respiratoria viral y bacteriana. Contexto: Recursos óptimos.

### 5.4 [`e16bb07c`] Recaída metastásica precoz durante trastuzumab adyuvante: indicación de trastuzumab deruxtecan

- **ID:** `e16bb07c-385c-4c44-a7ac-744a7ca04556` | **Escenario:** `her2-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción D):** Iniciar directamente segunda línea con trastuzumab deruxtecan (T-DXd); al haber recaído durante o dentro de los 6 meses de la terapia anti-HER2 adyuvante con taxanos, la paciente se clasifica funcionalmente como refractaria a primera línea.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab, Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 47 años tratada con quimioterapia neoadyuvante (TCHP) por carcinoma ductal HER2 positivo (IHC 3+, RE 0 %) pT2 cN1. Tras cirugía con respuesta patológica completa inició trastuzumab de mantenimiento adyuvante. A los 5 meses de completar la quimioterapia y mientras recibe trastuzumab adyuvante, presenta dolor óseo e ictericia leve. La tomografía y biopsia confirman múltiples metástasis hepáticas y óseas HER2 positivas (recaída precoz durante la terapia anti-HER2 adyuvante). Contexto: Acceso completo.
  * *Después:* Mujer de 47 años tratada con quimioterapia neoadyuvante (TCHP) por carcinoma ductal HER2 positivo (IHC 3+, RE 0 %) pT2 cN1. Tras cirugía con respuesta patológica completa inició trastuzumab de mantenimiento adyuvante. A los 5 meses de completar la quimioterapia y mientras recibe trastuzumab adyuvante, presenta dolor óseo e ictericia leve. La tomografía y biopsia confirman múltiples metástasis hepáticas y óseas HER2 positivas (recaída precoz durante la terapia anti-HER2 adyuvante). Contexto: Recursos óptimos.

### 5.5 [`053ba350`] Manejo adyuvante tras respuesta patológica no completa post-KEYNOTE-522 en paciente gBRCA silvestre

- **ID:** `053ba350-42b2-4343-817c-4d065a6119b6` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 6
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Completar pembrolizumab adyuvante 200 mg cada 3 semanas hasta completar 9 ciclos postquirúrgicos, y considerar la adición de capecitabina adyuvante.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Pembrolizumab, Prueba germinal BRCA1/2
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 56 años, posmenopáusica, con diagnóstico inicial de carcinoma mamario triple negativo cT2 cN1 M0. Completó esquema neoadyuvante según KEYNOTE-522 (paclitaxel + carboplatino + pembrolizumab seguido de doxorrubicina + ciclofosfamida + pembrolizumab). Fue sometida a tumorectomía mamaria y linfadenectomía axilar. El informe anatomopatológico posquirúrgico revela un tumor residual invasivo de 1.8 cm en mama y 2 ganglios axilares con metástasis macrometastásicas (ypT1c ypN1a). El estudio genético germinal de BRCA1/2 resultó negativo (silvestre). Mantiene ECOG 1 y función orgánica preservada. Contexto: Acceso completo.
  * *Después:* Paciente de 56 años, posmenopáusica, con diagnóstico inicial de carcinoma mamario triple negativo cT2 cN1 M0. Completó esquema neoadyuvante según KEYNOTE-522 (paclitaxel + carboplatino + pembrolizumab seguido de doxorrubicina + ciclofosfamida + pembrolizumab). Fue sometida a tumorectomía mamaria y linfadenectomía axilar. El informe anatomopatológico posquirúrgico revela un tumor residual invasivo de 1.8 cm en mama y 2 ganglios axilares con metástasis macrometastásicas (ypT1c ypN1a). El estudio genético germinal de BRCA1/2 resultó negativo (silvestre). Mantiene ECOG 1 y función orgánica preservada. Contexto: Recursos óptimos.
* **Justificación (`rationale`):**
  * *Antes:* En pacientes con cáncer de mama triple negativo que presentan enfermedad residual invasiva (no pCR) tras completar la fase neoadyuvante del esquema KEYNOTE-522, la recomendación estándar en acceso com...
  * *Después:* En pacientes con cáncer de mama triple negativo que presentan enfermedad residual invasiva (no pCR) tras completar la fase neoadyuvante del esquema KEYNOTE-522, la recomendación estándar en Recursos ó...
* **Opciones y explicaciones:**
  * *Opción B (explicación) Antes:* Según las guías NCCN y ESMO en acceso completo, las pacientes que iniciaron el esquema KEYNOTE-522 deben completar los 9 ciclos de pembrolizumab adyuvante (hasta alcanzar 1 año total de tratamiento) independientemente del estado de respuesta patológica. Adicionalmente, ante la presencia de enfermedad residual invasiva (no pCR) en una paciente con germinal BRCA1/2 negativo, las guías respaldan considerar la adición de capecitabina adyuvante (basado en el beneficio de supervivencia demostrado en el ensayo CREATE-X).
  * *Opción B (explicación) Después:* Según las guías NCCN y ESMO en Recursos óptimos, las pacientes que iniciaron el esquema KEYNOTE-522 deben completar los 9 ciclos de pembrolizumab adyuvante (hasta alcanzar 1 año total de tratamiento) independientemente del estado de respuesta patológica. Adicionalmente, ante la presencia de enfermedad residual invasiva (no pCR) en una paciente con germinal BRCA1/2 negativo, las guías respaldan considerar la adición de capecitabina adyuvante (basado en el beneficio de supervivencia demostrado en el ensayo CREATE-X).

### 5.6 [`d4a88e34`] Pembrolizumab neoadyuvante: diarrea y colitis inmunomediada grado 3

- **ID:** `d4a88e34-86a7-47e9-b85f-a04703fa11cd` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Suspender pembrolizumab de inmediato e iniciar metilprednisolona intravenosa a dosis de 1 a 2 mg/kg/día (o prednisona oral equivalente), con descenso gradual en al menos 4 a 6 semanas tras mejoría.
- **Fármacos / pruebas que usa la opción correcta:** Pembrolizumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 39 años con cáncer de mama triple negativo en la semana 8 de quimioterapia neoadyuvante con paclitaxel/carboplatino y pembrolizumab presenta cuadro de 4 días de evolución con 8 a 9 deposiciones diarreicas acuosas diarias (más de 6 sobre el hábito basal), dolor abdominal cólico difuso y febrícula (37.8 °C). La colonoscopia muestra eritema mucoso difuso con pérdida de patrón vascular y ulceraciones superficiales. Se descarta infección por Clostridioides difficile, parásitos y patógenos entéricos habituales. Contexto: Acceso completo.
  * *Después:* Paciente de 39 años con cáncer de mama triple negativo en la semana 8 de quimioterapia neoadyuvante con paclitaxel/carboplatino y pembrolizumab presenta cuadro de 4 días de evolución con 8 a 9 deposiciones diarreicas acuosas diarias (más de 6 sobre el hábito basal), dolor abdominal cólico difuso y febrícula (37.8 °C). La colonoscopia muestra eritema mucoso difuso con pérdida de patrón vascular y ulceraciones superficiales. Se descarta infección por Clostridioides difficile, parásitos y patógenos entéricos habituales. Contexto: Recursos óptimos.

### 5.7 [`48597765`] Selección de quimioterapia adyuvante en cáncer de mama triple negativo operado de entrada (pT1c pN0)

- **ID:** `48597765-7b5d-4ca2-896b-b38973a1001b` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Esquema de quimioterapia adyuvante en dosis densas con AC (doxorrubicina + ciclofosfamida) cada 2 semanas seguido de paclitaxel semanal o cada 2 semanas, con soporte de G-CSF.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 48 años, perimenopáusica, sin comorbilidades. Consultó por un nódulo mamario palpable de 1.4 cm. Fue sometida a tumorectomía mamaria con biopsia de ganglio centinela. El informe histopatológico reportó carcinoma ductal infiltrante de 1.4 cm, grado de Bloom-Richardson 3, márgenes libres de tumor y 0 de 3 ganglios centinelas comprometidos (pT1c pN0 M0). La inmunohistoquímica mostró: RE 0%, RP 0%, HER2 0, Ki-67 55%. La paciente no fue candidata a neoadyuvancia por la cirugía inicial directa. Contexto: Acceso completo.
  * *Después:* Paciente de 48 años, perimenopáusica, sin comorbilidades. Consultó por un nódulo mamario palpable de 1.4 cm. Fue sometida a tumorectomía mamaria con biopsia de ganglio centinela. El informe histopatológico reportó carcinoma ductal infiltrante de 1.4 cm, grado de Bloom-Richardson 3, márgenes libres de tumor y 0 de 3 ganglios centinelas comprometidos (pT1c pN0 M0). La inmunohistoquímica mostró: RE 0%, RP 0%, HER2 0, Ki-67 55%. La paciente no fue candidata a neoadyuvancia por la cirugía inicial directa. Contexto: Recursos óptimos.

### 5.8 [`608c8323`] Manejo de diarrea severa (Grado 3) asociada a abemaciclib adyuvante

- **ID:** `608c8323-866b-4db8-9066-7147a7e29334` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Suspender temporalmente abemaciclib, administrar hidratación oral o intravenosa, optimizar loperamida pautada y, cuando la diarrea se resuelva a Grado ≤1, reanudar abemaciclib con una reducción de dosis a 100 mg dos veces al día.
- **Fármacos / pruebas que usa la opción correcta:** Inhibidores de CDK4/6
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 54 años posmenopáusica que inició hace 3 semanas abemaciclib adyuvante (150 mg dos veces al día) más letrozol por carcinoma de mama pT2 pN2a M0. Acude al hospital de día por diarrea intensa con 8 deposiciones acuosas diarias sobre su hábito basal, cólicos abdominales intensos y signos de deshidratación leve a moderada (Grado 3 según CTCAE), a pesar de haber tomado loperamida ocasional. El examen físico descarta peritonismo y la analítica descarta insuficiencia renal grave. Contexto: Acceso completo.
  * *Después:* Mujer de 54 años posmenopáusica que inició hace 3 semanas abemaciclib adyuvante (150 mg dos veces al día) más letrozol por carcinoma de mama pT2 pN2a M0. Acude al hospital de día por diarrea intensa con 8 deposiciones acuosas diarias sobre su hábito basal, cólicos abdominales intensos y signos de deshidratación leve a moderada (Grado 3 según CTCAE), a pesar de haber tomado loperamida ocasional. El examen físico descarta peritonismo y la analítica descarta insuficiencia renal grave. Contexto: Recursos óptimos.

### 5.9 [`081802fc`] Segunda línea en cáncer de mama HER2+ metastásico tras progresión a taxano y doble bloqueo

- **ID:** `081802fc-01c2-4828-8f02-319e312771a1` | **Escenario:** `her2-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Trastuzumab deruxtecan por vía intravenosa cada 3 semanas
- **Fármacos / pruebas que usa la opción correcta:** Trastuzumab, Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Acceso completo. Mujer de 55 años, con antecedentes de carcinoma mamario metastásico HER2 positivo (luminal b HER2+), tratada inicialmente con docetaxel, trastuzumab y pertuzumab, logrando una respuesta parcial mantenida durante 14 meses. En la tomografía de control semestral se evidencia progresión sistémica a nivel hepático y óseo, manteniendo buen estado general (ECOG 1) y función ventricular normal (FEVI 62%). Se evalúa la conducta sistémica óptima de segunda línea.
  * *Después:* Contexto: Recursos óptimos. Mujer de 55 años, con antecedentes de carcinoma mamario metastásico HER2 positivo (luminal b HER2+), tratada inicialmente con docetaxel, trastuzumab y pertuzumab, logrando una respuesta parcial mantenida durante 14 meses. En la tomografía de control semestral se evidencia progresión sistémica a nivel hepático y óseo, manteniendo buen estado general (ECOG 1) y función ventricular normal (FEVI 62%). Se evalúa la conducta sistémica óptima de segunda línea.

### 5.10 [`83fcd365`] Manejo de toxicidad por sacituzumab govitecan: neutropenia grado 4 y diarrea grado 3

- **ID:** `83fcd365-ea84-4198-b6b8-bda93904ee33` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Ingresar para hidratación intravenosa, antibióticos empíricos de amplio espectro, soporte con factor estimulante de colonias granulocíticas (G-CSF) y loperamida; retrasar el siguiente ciclo hasta que los neutrófilos alcancen ≥1500/mm3 y la diarrea resuelva a grado ≤1, y reiniciar sacituzumab con una reducción de dosis del 25 % (a 7.5 mg/kg) asociando profilaxis secundaria con G-CSF.
- **Fármacos / pruebas que usa la opción correcta:** G-CSF (filgrastim), Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 52 años con cáncer de mama metastásico triple negativo en su 2.º ciclo de sacituzumab govitecan (10 mg/kg días 1 y 8 cada 21 días) acude a urgencias el día 12 del ciclo por diarrea severa con 7 deposiciones líquidas al día (grado 3 CTCAE) acompañada de febrícula (38.1 °C). El hemograma urgente informa: neutrófilos totales 420/mm3 (grado 4 CTCAE, <500/mm3), hemoglobina 9.8 g/dL y plaquetas 110.000/mm3 (neutropenia febril grado 4). Se sospecha susceptibilidad farmacogenética por polimorfismo de UGT1A1. Contexto: Acceso completo.
  * *Después:* Paciente de 52 años con cáncer de mama metastásico triple negativo en su 2.º ciclo de sacituzumab govitecan (10 mg/kg días 1 y 8 cada 21 días) acude a urgencias el día 12 del ciclo por diarrea severa con 7 deposiciones líquidas al día (grado 3 CTCAE) acompañada de febrícula (38.1 °C). El hemograma urgente informa: neutrófilos totales 420/mm3 (grado 4 CTCAE, <500/mm3), hemoglobina 9.8 g/dL y plaquetas 110.000/mm3 (neutropenia febril grado 4). Se sospecha susceptibilidad farmacogenética por polimorfismo de UGT1A1. Contexto: Recursos óptimos.

### 5.11 [`41707233`] Triple negativo metastásico de novo con PD-L1 CPS ≥10: pembrolizumab combinado con quimioterapia

- **ID:** `41707233-8388-4095-8d46-3a45cff5c8c5` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Inmunoterapia con pembrolizumab intravenoso (200 mg cada 3 semanas o 400 mg cada 6 semanas) combinada con quimioterapia (nab-paclitaxel, paclitaxel semanal o gemcitabina-carboplatino).
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Gemcitabina, Pembrolizumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 48 años sin comorbilidades (ECOG 0) acude por tos seca y astenia. La tomografía computarizada demuestra una masa en mama derecha de 3.8 cm con múltiples metástasis pulmonares bilaterales y adenopatías mediastínicas. La biopsia con aguja gruesa pulmonar confirma adenocarcinoma metastásico triple negativo: receptores de estrógeno 0 %, receptores de progesterona 0 %, HER2 0 e Ki-67 80 %. El estudio anatomopatológico con el anticuerpo 22C3 reporta una expresión de PD-L1 con Combined Positive Score (CPS) de 25 (positivo con CPS ≥10). El estudio genético germinal descarta mutaciones en BRCA1 y BRCA2. Contexto: Acceso completo.
  * *Después:* Mujer de 48 años sin comorbilidades (ECOG 0) acude por tos seca y astenia. La tomografía computarizada demuestra una masa en mama derecha de 3.8 cm con múltiples metástasis pulmonares bilaterales y adenopatías mediastínicas. La biopsia con aguja gruesa pulmonar confirma adenocarcinoma metastásico triple negativo: receptores de estrógeno 0 %, receptores de progesterona 0 %, HER2 0 e Ki-67 80 %. El estudio anatomopatológico con el anticuerpo 22C3 reporta una expresión de PD-L1 con Combined Positive Score (CPS) de 25 (positivo con CPS ≥10). El estudio genético germinal descarta mutaciones en BRCA1 y BRCA2. Contexto: Recursos óptimos.

### 5.12 [`d156e345`] Selección del régimen neoadyuvante sistémico en cáncer de mama triple negativo estadio II

- **ID:** `d156e345-a5c2-470f-87ac-308f2e485198` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 5
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Paclitaxel semanal + carboplatino AUC 1.5-2 semanal por 12 semanas seguido de doxorrubicina + ciclofosfamida cada 3 semanas, en combinación concurrente con pembrolizumab 200 mg cada 3 semanas.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Pembrolizumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 42 años, premenopáusica, sin comorbilidades y con ECOG 0. Consulta por un nódulo mamario palpable en la mama izquierda de 3.2 cm. La ecografía axilar y la biopsia con aguja gruesa de un ganglio sospechoso confirman metástasis axilar. La biopsia del tumor primario demuestra un carcinoma ductal infiltrante con receptores de estrógeno 0%, receptores de progesterona 0%, HER2 0 por inmunohistoquímica y Ki-67 del 70%. Los estudios de extensión sistémica resultan negativos para metástasis a distancia (estadio cT2 cN1 M0). La paciente se encuentra programada para iniciar tratamiento neoadyuvante. Contexto: Acceso completo.
  * *Después:* Paciente de 42 años, premenopáusica, sin comorbilidades y con ECOG 0. Consulta por un nódulo mamario palpable en la mama izquierda de 3.2 cm. La ecografía axilar y la biopsia con aguja gruesa de un ganglio sospechoso confirman metástasis axilar. La biopsia del tumor primario demuestra un carcinoma ductal infiltrante con receptores de estrógeno 0%, receptores de progesterona 0%, HER2 0 por inmunohistoquímica y Ki-67 del 70%. Los estudios de extensión sistémica resultan negativos para metástasis a distancia (estadio cT2 cN1 M0). La paciente se encuentra programada para iniciar tratamiento neoadyuvante. Contexto: Recursos óptimos.
* **Justificación (`rationale`):**
  * *Antes:* El estándar de atención en acceso completo para pacientes con cáncer de mama triple negativo estadio II o III (cT1c cN1-2 o cT2-4 cN0-2) se fundamenta en el régimen neoadyuvante del ensayo KEYNOTE-522...
  * *Después:* El estándar de atención en Recursos óptimos para pacientes con cáncer de mama triple negativo estadio II o III (cT1c cN1-2 o cT2-4 cN0-2) se fundamenta en el régimen neoadyuvante del ensayo KEYNOTE-52...
* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* En pacientes con cáncer de mama triple negativo estadio II o III (cT1c N1-2 o cT2-4 N0-2), el estándar internacional de cuidado en acceso completo es el esquema KEYNOTE-522. Este consiste en quimioterapia neoadyuvante con paclitaxel + carboplatino seguido de antraciclina + ciclofosfamida en combinación con pembrolizumab. Este beneficio es independiente del estado de expresión de PD-L1.
  * *Opción A (explicación) Después:* En pacientes con cáncer de mama triple negativo estadio II o III (cT1c N1-2 o cT2-4 N0-2), el estándar internacional de cuidado en Recursos óptimos es el esquema KEYNOTE-522. Este consiste en quimioterapia neoadyuvante con paclitaxel + carboplatino seguido de antraciclina + ciclofosfamida en combinación con pembrolizumab. Este beneficio es independiente del estado de expresión de PD-L1.
  * *Opción B (explicación) Antes:* Aunque este esquema de quimioterapia convencional fue el estándar en eras previas y puede utilizarse en entornos con recursos limitados, omite la adición de platino y pembrolizumab, los cuales demostraron una mejora estadísticamente significativa en la tasa de respuesta patológica completa y la supervivencia libre de eventos en el ensayo KEYNOTE-522 en contextos de acceso completo.
  * *Opción B (explicación) Después:* Aunque este esquema de quimioterapia convencional fue el estándar en eras previas y puede utilizarse en entornos con recursos limitados, omite la adición de platino y pembrolizumab, los cuales demostraron una mejora estadísticamente significativa en la tasa de respuesta patológica completa y la supervivencia libre de eventos en el ensayo KEYNOTE-522 en contextos de Recursos óptimos.

### 5.13 [`4afbdacf`] HER2+ metastásico con metástasis cerebrales asintomáticas: actividad intracraneal de T-DXd (DESTINY-Breast12)

- **ID:** `4afbdacf-1e88-421c-bf5c-89ae03898f53` | **Escenario:** `her2-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción C):** Trastuzumab deruxtecan (T-DXd) intravenoso en monoterapia; o triplete con tucatinib, trastuzumab y capecitabina.
- **Fármacos / pruebas que usa la opción correcta:** Trastuzumab, Tucatinib, Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 49 años tratada en primera línea con docetaxel, trastuzumab y pertuzumab por cáncer de mama HER2+ metastásico presenta progresión hepática. La resonancia magnética cerebral de reestadificación revela tres lesiones metastásicas cerebrales asintomáticas milimétricas (la mayor de 8 mm) en lóbulo frontal derecho y cerebelo, sin edema perilesional ni déficit neurológico. La paciente no ha recibido radioterapia cerebral previa. Contexto: Acceso completo.
  * *Después:* Mujer de 49 años tratada en primera línea con docetaxel, trastuzumab y pertuzumab por cáncer de mama HER2+ metastásico presenta progresión hepática. La resonancia magnética cerebral de reestadificación revela tres lesiones metastásicas cerebrales asintomáticas milimétricas (la mayor de 8 mm) en lóbulo frontal derecho y cerebelo, sin edema perilesional ni déficit neurológico. La paciente no ha recibido radioterapia cerebral previa. Contexto: Recursos óptimos.

### 5.14 [`0af8ec53`] Adulta mayor frágil con cáncer triple negativo metastásico: quimioterapia oral adaptada con capecitabina a dosis reducida

- **ID:** `0af8ec53-001a-4150-8d2d-efab46e18ca4` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Capecitabina oral en monoterapia con reducción de dosis basal por aclaramiento renal (a 750-1000 mg/m2 dos veces al día, días 1 a 14 cada 21 días), con seguimiento telefónico estrecho.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 76 años con hipertensión arterial, cardiopatía hipertensiva con FEVI 55 % y aclaramiento de creatinina de 48 mL/min (insuficiencia renal moderada) consulta por nódulo mamario ulcerado y metástasis pulmonares bilaterales por carcinoma triple negativo (RE 0 %, RP 0 %, HER2 0). Presenta fragilidad clínica moderada (ECOG 2) y vive sola, mostrando rechazo a acudir semanalmente al hospital de día para infusiones intravenosas. Contexto: Acceso completo.
  * *Después:* Mujer de 76 años con hipertensión arterial, cardiopatía hipertensiva con FEVI 55 % y aclaramiento de creatinina de 48 mL/min (insuficiencia renal moderada) consulta por nódulo mamario ulcerado y metástasis pulmonares bilaterales por carcinoma triple negativo (RE 0 %, RP 0 %, HER2 0). Presenta fragilidad clínica moderada (ECOG 2) y vive sola, mostrando rechazo a acudir semanalmente al hospital de día para infusiones intravenosas. Contexto: Recursos óptimos.

### 5.15 [`a0682446`] Cáncer triple negativo estadio III: independencia de la expresión de PD-L1 en el esquema neoadyuvante

- **ID:** `a0682446-8780-4ee0-b13d-2cbbd6972056` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción D):** Iniciar de inmediato el esquema neoadyuvante KEYNOTE-522 con pembrolizumab y quimioterapia sin esperar el resultado de PD-L1, ya que el beneficio en pCR y EFS es independiente del estado de PD-L1.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Pembrolizumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 43 años con tumor mamario de 5.5 cm y ganglios axilares fijos clínicamente positivos (cT3 cN2a M0). La biopsia con aguja gruesa confirma carcinoma infiltrante pobremente diferenciado, RE 0 %, RP 0 %, HER2 negativo (IHC 1+). Se remitió muestra a patología molecular para evaluación de PD-L1 con anticuerpo 22C3, pero el resultado tardará 3 semanas. El comité oncológico discute si se debe esperar el resultado de PD-L1 antes de iniciar pembrolizumab neoadyuvante con quimioterapia. Contexto: Acceso completo.
  * *Después:* Mujer de 43 años con tumor mamario de 5.5 cm y ganglios axilares fijos clínicamente positivos (cT3 cN2a M0). La biopsia con aguja gruesa confirma carcinoma infiltrante pobremente diferenciado, RE 0 %, RP 0 %, HER2 negativo (IHC 1+). Se remitió muestra a patología molecular para evaluación de PD-L1 con anticuerpo 22C3, pero el resultado tardará 3 semanas. El comité oncológico discute si se debe esperar el resultado de PD-L1 antes de iniciar pembrolizumab neoadyuvante con quimioterapia. Contexto: Recursos óptimos.

### 5.16 [`a326f1c0`] Manejo de cardiotoxicidad por trastuzumab: caída asintomática de la fracción de eyección ventricular

- **ID:** `a326f1c0-fc24-46d9-99d1-5dfdd7cb5bdf` | **Escenario:** `her2-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción D):** Suspender temporalmente la infusión de trastuzumab durante al menos 4 semanas, iniciar tratamiento cardioprotector con IECA/ARA-II y betabloqueante en consulta con cardio-oncología, y repetir el ecocardiograma en 4 semanas para valorar recuperación de la FEVI.
- **Fármacos / pruebas que usa la opción correcta:** Trastuzumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 56 años con cáncer de mama HER2 positivo metastásico en tratamiento de mantenimiento con trastuzumab intravenoso (ciclo 8). Se realiza ecocardiograma transtorácico de control periódico según protocolo. La FEVI basal previa al inicio del tratamiento era del 62 %. El ecocardiograma actual informa una FEVI del 44 % (descenso de 18 puntos porcentuales respecto a la basal y valor absoluto <50 %). La paciente se encuentra totalmente asintomática desde el punto de vista cardiovascular (sin disnea, ortopnea, dolor precordial ni edemas en miembros inferiores). Contexto: Acceso completo.
  * *Después:* Mujer de 56 años con cáncer de mama HER2 positivo metastásico en tratamiento de mantenimiento con trastuzumab intravenoso (ciclo 8). Se realiza ecocardiograma transtorácico de control periódico según protocolo. La FEVI basal previa al inicio del tratamiento era del 62 %. El ecocardiograma actual informa una FEVI del 44 % (descenso de 18 puntos porcentuales respecto a la basal y valor absoluto <50 %). La paciente se encuentra totalmente asintomática desde el punto de vista cardiovascular (sin disnea, ortopnea, dolor precordial ni edemas en miembros inferiores). Contexto: Recursos óptimos.

### 5.17 [`d38eb2e1`] Ajuste del esquema neoadyuvante KEYNOTE-522 en paciente con insuficiencia renal crónica leve-moderada

- **ID:** `d38eb2e1-e026-4ae0-b07b-3206631e7858` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Administrar pembrolizumab, paclitaxel y carboplatino ajustando la dosis de carboplatino mediante la fórmula de Calvert según su eTFG individual, sin requerir ajuste de dosis de pembrolizumab.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Pembrolizumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 68 años con antecedente de nefropatía diabética (tasa de filtrado glomerular estimada [eTFG] basal de 52 mL/min/1.73m2, CKD Stage 3a) diagnosticada de cáncer de mama triple negativo estadio cT2 cN1 M0. Se planifica inicio de tratamiento neoadyuvante sistémico según el esquema KEYNOTE-522. Al revisar la dosificación del esquema neoadyuvante con paclitaxel, carboplatino y pembrolizumab, el equipo de oncología evalúa la conducta farmacológica adecuada con respecto a los ajustes renales. Contexto: Acceso completo.
  * *Después:* Paciente de 68 años con antecedente de nefropatía diabética (tasa de filtrado glomerular estimada [eTFG] basal de 52 mL/min/1.73m2, CKD Stage 3a) diagnosticada de cáncer de mama triple negativo estadio cT2 cN1 M0. Se planifica inicio de tratamiento neoadyuvante sistémico según el esquema KEYNOTE-522. Al revisar la dosificación del esquema neoadyuvante con paclitaxel, carboplatino y pembrolizumab, el equipo de oncología evalúa la conducta farmacológica adecuada con respecto a los ajustes renales. Contexto: Recursos óptimos.
* **Justificación (`rationale`):**
  * *Antes:* El régimen neoadyuvante KEYNOTE-522 (carboplatino + paclitaxel + pembrolizumab seguido de doxorrubicina/epirrubicina + ciclofosfamida + pembrolizumab) es el estándar de atención en acceso completo par...
  * *Después:* El régimen neoadyuvante KEYNOTE-522 (carboplatino + paclitaxel + pembrolizumab seguido de doxorrubicina/epirrubicina + ciclofosfamida + pembrolizumab) es el estándar de atención en Recursos óptimos pa...

### 5.18 [`12ee9e13`] Evaluación diagnóstica de PD-L1 en cáncer triple negativo metastásico: diferencias entre CPS (22C3) y células inmunes (SP142)

- **ID:** `12ee9e13-0109-4741-8602-2b7ba869a900` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción C):** Se debe emplear el Combined Positive Score (CPS) evaluado con el anticuerpo 22C3, calculando el número de células PD-L1 positivas (células tumorales, linfocitos y macrófagos) dividido entre el número total de células tumorales viables multiplicado por 100, siendo el punto de corte positivo para pembrolizumab un CPS ≥10.
- **Fármacos / pruebas que usa la opción correcta:** Pembrolizumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 54 años con diagnóstico reciente de recurrencia metastásica pleural de carcinoma triple negativo. El patólogo del hospital remite informe inmunohistoquímico que evalúa la expresión de PD-L1. El oncólogo médico debe decidir la indicación de inmunoterapia de primera línea y revisa la metodología analítica empleada. Contexto: Acceso completo.
  * *Después:* Mujer de 54 años con diagnóstico reciente de recurrencia metastásica pleural de carcinoma triple negativo. El patólogo del hospital remite informe inmunohistoquímico que evalúa la expresión de PD-L1. El oncólogo médico debe decidir la indicación de inmunoterapia de primera línea y revisa la metodología analítica empleada. Contexto: Recursos óptimos.

### 5.19 [`468ec426`] Pembrolizumab más quimioterapia: manejo de neumonitis inmunomediada sintomática grado 2

- **ID:** `468ec426-d7d4-4e04-a45c-81217b5578c5` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción D):** Suspender temporalmente pembrolizumab e iniciar prednisona oral a dosis de 1 a 2 mg/kg/día (o metilprednisolona equivalente), realizando una pauta descendente lenta en un mínimo de 4 a 6 semanas tras mejoría clínica y radiológica.
- **Fármacos / pruebas que usa la opción correcta:** Pembrolizumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 49 años con cáncer de mama metastásico triple negativo en tratamiento de primera línea con paclitaxel y pembrolizumab (ciclo 4) acude por tos seca irritativa de 10 días de evolución, febrícula (37.7 °C) y disnea de esfuerzo moderado (grado 2 según CTCAE). La saturación de oxígeno basal es de 95 % en aire ambiente. La tomografía torácica revela nuevas áreas de consolidación y opacidades multifocales en vidrio deslustrado bilaterales. Se descarta infección por panel microbiológico y PCR respiratoria viral. Contexto: Acceso completo.
  * *Después:* Paciente de 49 años con cáncer de mama metastásico triple negativo en tratamiento de primera línea con paclitaxel y pembrolizumab (ciclo 4) acude por tos seca irritativa de 10 días de evolución, febrícula (37.7 °C) y disnea de esfuerzo moderado (grado 2 según CTCAE). La saturación de oxígeno basal es de 95 % en aire ambiente. La tomografía torácica revela nuevas áreas de consolidación y opacidades multifocales en vidrio deslustrado bilaterales. Se descarta infección por panel microbiológico y PCR respiratoria viral. Contexto: Recursos óptimos.

### 5.20 [`6a9e747e`] Manejo adyuvante de cáncer de mama triple negativo residual post-neoadyuvancia en portadora de mutación germinal BRCA1

- **ID:** `6a9e747e-73cd-47f5-bde5-0a1d3a2433d4` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 5
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción C):** Completar pembrolizumab adyuvante postquirúrgico y adicionar olaparib oral durante 12 meses.
- **Fármacos / pruebas que usa la opción correcta:** Pembrolizumab, Prueba germinal BRCA1/2, Olaparib
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 35 años, premenopáusica, portadora conocida de una mutación patogénica en BRCA1, consulta tras completar cirugía mamaria y axilar post-neoadyuvancia. Se le diagnosticó inicialmente un carcinoma ductal infiltrante triple negativo cT2 cN1 M0. Recibió esquema neoadyuvante según KEYNOTE-522 (paclitaxel + carboplatino concurrente con pembrolizumab, seguido de doxorrubicina + ciclofosfamida concurrente con pembrolizumab). La anatomía patológica tras mastectomía con linfadenectomía axilar revela enfermedad residual invasiva mamaria de 1.2 cm y 1 de 12 ganglios axilares positivos (ypT1c ypN1a). Presenta un ECOG 0 y adecuada función de médula ósea y hepática. Contexto: Acceso completo.
  * *Después:* Paciente de 35 años, premenopáusica, portadora conocida de una mutación patogénica en BRCA1, consulta tras completar cirugía mamaria y axilar post-neoadyuvancia. Se le diagnosticó inicialmente un carcinoma ductal infiltrante triple negativo cT2 cN1 M0. Recibió esquema neoadyuvante según KEYNOTE-522 (paclitaxel + carboplatino concurrente con pembrolizumab, seguido de doxorrubicina + ciclofosfamida concurrente con pembrolizumab). La anatomía patológica tras mastectomía con linfadenectomía axilar revela enfermedad residual invasiva mamaria de 1.2 cm y 1 de 12 ganglios axilares positivos (ypT1c ypN1a). Presenta un ECOG 0 y adecuada función de médula ósea y hepática. Contexto: Recursos óptimos.
* **Justificación (`rationale`):**
  * *Antes:* Para pacientes con cáncer de mama triple negativo en estadio II-III tratadas con neoadyuvancia basada en KEYNOTE-522 que persisten con enfermedad invasiva residual y son portadoras de mutaciones germi...
  * *Después:* Para pacientes con cáncer de mama triple negativo en estadio II-III tratadas con neoadyuvancia basada en KEYNOTE-522 que persisten con enfermedad invasiva residual y son portadoras de mutaciones germi...
* **Opciones y explicaciones:**
  * *Opción C (explicación) Antes:* En pacientes con cáncer de mama triple negativo e invasivo residual post-neoadyuvancia que presentan mutación germinal en BRCA1/2, el ensayo OlympiA demostró que olaparib adyuvante por 1 año logra un beneficio clínicamente significativo en supervivencia libre de enfermedad invasiva y supervivencia global. A su vez, el estándar KEYNOTE-522 indica completar pembrolizumab adyuvante. Las guías NCCN y ESMO recomiendan combinar o secuenciar olaparib con pembrolizumab adyuvante en acceso completo.
  * *Opción C (explicación) Después:* En pacientes con cáncer de mama triple negativo e invasivo residual post-neoadyuvancia que presentan mutación germinal en BRCA1/2, el ensayo OlympiA demostró que olaparib adyuvante por 1 año logra un beneficio clínicamente significativo en supervivencia libre de enfermedad invasiva y supervivencia global. A su vez, el estándar KEYNOTE-522 indica completar pembrolizumab adyuvante. Las guías NCCN y ESMO recomiendan combinar o secuenciar olaparib con pembrolizumab adyuvante en Recursos óptimos.

### 5.21 [`0b29034b`] Metástasis cerebrales sintomáticas en cáncer triple negativo: prioridad de radioterapia ablativa local (SRS) o neurocirugía

- **ID:** `0b29034b-ee86-48fb-bb70-7b4392fa879c` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción C):** Resección neuroquirúrgica de la metástasis cerebelosa sintomática con efecto de masa (o radiocirugía estereotáctica ablativa [SRS] de rescate si no es quirúrgica), seguido de reevaluación sistémica.
- **Fármacos / pruebas que usa la opción correcta:** Radiocirugía estereotáctica (SRS)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 45 años con cáncer de mama triple negativo metastásico pulmonar y hepático en tratamiento con quimioterapia presenta cefalea hemicraneal progresiva de inicio reciente, náuseas matutinas y dismetría en extremidad superior derecha. La resonancia magnética cerebral urgente demuestra una metástasis solitaria de 2.6 cm en hemisferio cerebeloso derecho con edema vasogénico compresivo sobre el cuarto ventrículo sin hidrocefalia. Se administra dexametasona con alivio parcial de síntomas. Contexto: Acceso completo.
  * *Después:* Mujer de 45 años con cáncer de mama triple negativo metastásico pulmonar y hepático en tratamiento con quimioterapia presenta cefalea hemicraneal progresiva de inicio reciente, náuseas matutinas y dismetría en extremidad superior derecha. La resonancia magnética cerebral urgente demuestra una metástasis solitaria de 2.6 cm en hemisferio cerebeloso derecho con edema vasogénico compresivo sobre el cuarto ventrículo sin hidrocefalia. Se administra dexametasona con alivio parcial de síntomas. Contexto: Recursos óptimos.

### 5.22 [`43d1e75a`] Triple negativo metastásico con mutación en gBRCA1 y PD-L1 negativo: terapia dirigida con olaparib (OlympiAD)

- **ID:** `43d1e75a-5d19-451b-bdd4-d37b012fc173` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Olaparib oral (300 mg dos veces al día en comprimidos) en monoterapia.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Prueba germinal BRCA1/2, Olaparib
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 38 años portadora confirmada de mutación patogénica germinal en BRCA1 (185delAG) presenta recaída metastásica ósea y pulmonar de adenocarcinoma mamario triple negativo (RE 0 %, RP 0 %, HER2 0). El análisis de PD-L1 con anticuerpo 22C3 resulta negativo con CPS de 2 (inferior al umbral de 10). Mantiene ECOG 0 con analítica hematológica y renal normales. Contexto: Acceso completo.
  * *Después:* Mujer de 38 años portadora confirmada de mutación patogénica germinal en BRCA1 (185delAG) presenta recaída metastásica ósea y pulmonar de adenocarcinoma mamario triple negativo (RE 0 %, RP 0 %, HER2 0). El análisis de PD-L1 con anticuerpo 22C3 resulta negativo con CPS de 2 (inferior al umbral de 10). Mantiene ECOG 0 con analítica hematológica y renal normales. Contexto: Recursos óptimos.

### 5.23 [`963f2cf5`] Segunda línea metastásica en cáncer triple negativo: prolongación masiva de supervivencia con sacituzumab govitecan (ASCENT)

- **ID:** `963f2cf5-2055-40fe-b01d-1b916032ed26` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción C):** Sacituzumab govitecan intravenoso (10 mg/kg los días 1 y 8 de cada ciclo de 21 días) en monoterapia.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 53 años con cáncer de mama triple negativo metastásico que ha progresado tras primera línea con carboplatino y paclitaxel. Presenta progresión de nódulos pulmonares y adenopatías mediastínicas. La paciente mantiene un buen estado general (ECOG 0) con función hematopoyética, renal y hepática normales. La resonancia cerebral descarta metástasis en sistema nervioso central. Contexto: Acceso completo.
  * *Después:* Mujer de 53 años con cáncer de mama triple negativo metastásico que ha progresado tras primera línea con carboplatino y paclitaxel. Presenta progresión de nódulos pulmonares y adenopatías mediastínicas. La paciente mantiene un buen estado general (ECOG 0) con función hematopoyética, renal y hepática normales. La resonancia cerebral descarta metástasis en sistema nervioso central. Contexto: Recursos óptimos.

### 5.24 [`e044ac65`] Recaída metastásica precoz durante pembrolizumab adyuvante: manejo de refractariedad inmune

- **ID:** `e044ac65-5f67-424a-85d9-e0f1949ce91b` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** No reexponer a pembrolizumab en primera línea metastásica; la paciente se clasifica como refractaria a la inmunoterapia al progresar mientras recibía el agente, debiendo seleccionarse una nueva línea con quimioterapia citotóxica no cruzada o un anticuerpo conjugado como sacituzumab govitecan.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Pembrolizumab, Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 46 años completó quimioterapia neoadyuvante con el régimen KEYNOTE-522 (carboplatino/paclitaxel + pembrolizumab seguido de AC + pembrolizumab) por cáncer triple negativo cT2 cN1. La cirugía reveló respuesta patológica parcial (ypT1c ypN1a). Durante el 4.º ciclo de pembrolizumab adyuvante presenta astenia y disnea. La tomografía computarizada y biopsia confirman múltiples metástasis hepáticas y pulmonares (recaída precoz en curso de inmunoterapia adyuvante). El nuevo análisis de PD-L1 en la metástasis hepática reporta CPS de 15. Contexto: Acceso completo.
  * *Después:* Mujer de 46 años completó quimioterapia neoadyuvante con el régimen KEYNOTE-522 (carboplatino/paclitaxel + pembrolizumab seguido de AC + pembrolizumab) por cáncer triple negativo cT2 cN1. La cirugía reveló respuesta patológica parcial (ypT1c ypN1a). Durante el 4.º ciclo de pembrolizumab adyuvante presenta astenia y disnea. La tomografía computarizada y biopsia confirman múltiples metástasis hepáticas y pulmonares (recaída precoz en curso de inmunoterapia adyuvante). El nuevo análisis de PD-L1 en la metástasis hepática reporta CPS de 15. Contexto: Recursos óptimos.

### 5.25 [`b71805f3`] Conducta adyuvante tras respuesta patológica completa (ypT0 ypN0) post-esquema KEYNOTE-522

- **ID:** `b71805f3-aa05-40f6-ac96-44851d14c9b8` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Completar pembrolizumab adyuvante intravenoso cada 3 semanas hasta cumplir los 9 ciclos postquirúrgicos planificados.
- **Fármacos / pruebas que usa la opción correcta:** Pembrolizumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 62 años, posmenopáusica, con diagnóstico inicial de carcinoma ductal infiltrante triple negativo cT2 cN0 M0. Recibió neoadyuvancia completa con 4 ciclos de paclitaxel + carboplatino + pembrolizumab seguidos de 4 ciclos de epirrubicina + ciclofosfamida + pembrolizumab, presentando excelente tolerancia. Fue llevada a cirugía conservadora de mama con biopsia de ganglio centinela. La anatomía patológica confirma respuesta patológica completa (ypT0 ypN0). La paciente se encuentra asintomática y con laboratorios normales. Contexto: Acceso completo.
  * *Después:* Paciente de 62 años, posmenopáusica, con diagnóstico inicial de carcinoma ductal infiltrante triple negativo cT2 cN0 M0. Recibió neoadyuvancia completa con 4 ciclos de paclitaxel + carboplatino + pembrolizumab seguidos de 4 ciclos de epirrubicina + ciclofosfamida + pembrolizumab, presentando excelente tolerancia. Fue llevada a cirugía conservadora de mama con biopsia de ganglio centinela. La anatomía patológica confirma respuesta patológica completa (ypT0 ypN0). La paciente se encuentra asintomática y con laboratorios normales. Contexto: Recursos óptimos.

### 5.26 [`de536ea7`] Cáncer triple negativo metastásico con expresión HER2-low tras progresión a quimioterapia: opción de trastuzumab deruxtecan

- **ID:** `de536ea7-50b8-49ec-93f3-509dca94380a` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Trastuzumab deruxtecan (T-DXd) intravenoso a dosis de 5.4 mg/kg cada 3 semanas en monoterapia.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab, Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 51 años con cáncer de mama triple negativo metastásico tratada sucesivamente con paclitaxel/carboplatino en primera línea y sacituzumab govitecan en segunda línea. Presenta nueva progresión hepática. La biopsia hepática de reevaluación confirma carcinoma RE 0 %, RP 0 % y una expresión débil de HER2 con IHC 1+ (HER2-low). La paciente mantiene ECOG 1 con función pulmonar normal. Contexto: Acceso completo.
  * *Después:* Mujer de 51 años con cáncer de mama triple negativo metastásico tratada sucesivamente con paclitaxel/carboplatino en primera línea y sacituzumab govitecan en segunda línea. Presenta nueva progresión hepática. La biopsia hepática de reevaluación confirma carcinoma RE 0 %, RP 0 % y una expresión débil de HER2 con IHC 1+ (HER2-low). La paciente mantiene ECOG 1 con función pulmonar normal. Contexto: Recursos óptimos.

### 5.27 [`faeb7fdf`] Primera línea en cáncer de mama triple negativo metastásico con PD-L1 positivo

- **ID:** `faeb7fdf-f0b6-4248-8e85-92472ed1b4a8` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Pembrolizumab asociado a quimioterapia (paclitaxel o carboplatino/gemcitabina)
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Pembrolizumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Acceso completo. Mujer de 52 años con antecedentes de tabaquismo leve, consulta por disnea progresiva y dolor abdominal. Se realizan estudios de extensión que demuestran lesiones metastásicas hepáticas múltiples y adenopatías mediastínicas. Biopsia hepática confirma carcinoma ductal infiltrante: RE 0%, RP 0%, HER2 negativo (Score 0), Ki-67 65%. La determinación de PD-L1 por ensayo 22C3 muestra un Combined Positive Score (CPS) de 22. La paciente se encuentra asintomática en reposo, ECOG 0, con función renal y hepática conservadas. Se plantea iniciar tratamiento sistémico de primera línea.
  * *Después:* Contexto: Recursos óptimos. Mujer de 52 años con antecedentes de tabaquismo leve, consulta por disnea progresiva y dolor abdominal. Se realizan estudios de extensión que demuestran lesiones metastásicas hepáticas múltiples y adenopatías mediastínicas. Biopsia hepática confirma carcinoma ductal infiltrante: RE 0%, RP 0%, HER2 negativo (Score 0), Ki-67 65%. La determinación de PD-L1 por ensayo 22C3 muestra un Combined Positive Score (CPS) de 22. La paciente se encuentra asintomática en reposo, ECOG 0, con función renal y hepática conservadas. Se plantea iniciar tratamiento sistémico de primera línea.
* **Justificación (`rationale`):**
  * *Antes:* En pacientes con cáncer de mama triple negativo metastásico y expresión de PD-L1 con un CPS >= 10, la combinación de pembrolizumab con quimioterapia estándar demuestra una mejora clínicamente meaningf...
  * *Después:* En pacientes con cáncer de mama triple negativo metastásico y expresión de PD-L1 con un CPS >= 10, la combinación de pembrolizumab con quimioterapia estándar demuestra una mejora clínicamente meaningf...
* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* El estudio KEYNOTE-355 demostró un beneficio estadísticamente significativo en supervivencia global y supervivencia libre de progresión al añadir pembrolizumab a la quimioterapia en pacientes con cáncer de mama triple negativo metastásico con CPS >= 10 (HR para supervivencia global 0.73; IC 95%: 0.55-0.95; p = 0.0185). Por lo tanto, esta es la conducta estándar en acceso completo.
  * *Opción A (explicación) Después:* El estudio KEYNOTE-355 demostró un beneficio estadísticamente significativo en supervivencia global y supervivencia libre de progresión al añadir pembrolizumab a la quimioterapia en pacientes con cáncer de mama triple negativo metastásico con CPS >= 10 (HR para supervivencia global 0.73; IC 95%: 0.55-0.95; p = 0.0185). Por lo tanto, esta es la conducta estándar en Recursos óptimos.

### 5.28 [`19314906`] Terapia dirigida de segunda línea en cáncer de mama metastásico RH+/HER2− con mutación germinal en BRCA2

- **ID:** `19314906-c8c5-4275-a64c-29f9ea047f27` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Olaparib en monoterapia oral.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Inhibidores de CDK4/6, Prueba germinal BRCA1/2, Olaparib
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Acceso completo. Paciente femenina de 46 años, premenopáusica al diagnóstico, con antecedente de carcinoma ductal infiltrante de mama metastásico RH+/HER2− (RE 90 %, RP 50 %, HER2 1+ por IHC). Recibió tratamiento de primera línea con goserelina, letrozol y palbociclib durante 22 meses, presentando progresión ganglionar mediastínica y ósea asintomática. No presenta crisis visceral y su estado funcional es ECOG 1. El estudio genético germinal mediante secuenciación de nueva generación (NGS) identifica una mutación patogénica en el gen BRCA2 (c.5946delT). Las pruebas somáticas no muestran mutaciones en ESR1 ni en PIK3CA. ¿Cuál es la mejor conducta terapéutica de segunda línea?
  * *Después:* Contexto: Recursos óptimos. Paciente femenina de 46 años, premenopáusica al diagnóstico, con antecedente de carcinoma ductal infiltrante de mama metastásico RH+/HER2− (RE 90 %, RP 50 %, HER2 1+ por IHC). Recibió tratamiento de primera línea con goserelina, letrozol y palbociclib durante 22 meses, presentando progresión ganglionar mediastínica y ósea asintomática. No presenta crisis visceral y su estado funcional es ECOG 1. El estudio genético germinal mediante secuenciación de nueva generación (NGS) identifica una mutación patogénica en el gen BRCA2 (c.5946delT). Las pruebas somáticas no muestran mutaciones en ESR1 ni en PIK3CA. ¿Cuál es la mejor conducta terapéutica de segunda línea?

### 5.29 [`9780368d`] Desescalamiento adyuvante con paclitaxel semanal y trastuzumab en mujer de 72 años en recursos óptimos

- **ID:** `9780368d-b4e5-47a7-905d-2daf3f258b88` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Paclitaxel semanal más trastuzumab durante 12 semanas, seguido de trastuzumab en monoterapia hasta completar 1 año, asociado a terapia endocrina con un inhibidor de aromatasa.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 72 años con antecedentes de hipertensión arterial controlada acude a oncología médica tras mastectomía parcial y ganglio centinela por carcinoma ductal infiltrante HER2 positivo (IHC 3+), receptor de estrógeno 85 %, receptor de progesterona 75 %, grado 2. La patología final confirma tumor de 1.4 cm con márgenes libres y 0 de 2 ganglios centinela afectados (pT1c pN0 M0). Su FEVI basal es del 65 % y su estado funcional es ECOG 0. Contexto: Acceso completo.
  * *Después:* Mujer de 72 años con antecedentes de hipertensión arterial controlada acude a oncología médica tras mastectomía parcial y ganglio centinela por carcinoma ductal infiltrante HER2 positivo (IHC 3+), receptor de estrógeno 85 %, receptor de progesterona 75 %, grado 2. La patología final confirma tumor de 1.4 cm con márgenes libres y 0 de 2 ganglios centinela afectados (pT1c pN0 M0). Su FEVI basal es del 65 % y su estado funcional es ECOG 0. Contexto: Recursos óptimos.

### 5.30 [`b15ace1b`] Manejo de primera línea en cáncer de mama triple negativo metastásico con mutación germinal de BRCA1

- **ID:** `b15ace1b-9258-4fd6-80db-abe6e529b090` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Inhibidor de PARP oral (olaparib o talazoparib)
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Prueba germinal BRCA1/2, Olaparib
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Acceso completo. Mujer de 45 años con antecedentes familiares relevantes de cáncer de mama y ovario, diagnosticada de carcinoma triple negativo metastásico pulmonar y óseo de novo (RE 0%, RP 0%, HER2 0, Ki-67 80%). Las pruebas moleculares revelan una mutación germinal patogénica en BRCA1. PD-L1 CPS es menor de 1. La paciente se encuentra asintomática, ECOG 0, con función hematológica y hepática normales. Se discuten las opciones terapéuticas dirigidas.
  * *Después:* Contexto: Recursos óptimos. Mujer de 45 años con antecedentes familiares relevantes de cáncer de mama y ovario, diagnosticada de carcinoma triple negativo metastásico pulmonar y óseo de novo (RE 0%, RP 0%, HER2 0, Ki-67 80%). Las pruebas moleculares revelan una mutación germinal patogénica en BRCA1. PD-L1 CPS es menor de 1. La paciente se encuentra asintomática, ECOG 0, con función hematológica y hepática normales. Se discuten las opciones terapéuticas dirigidas.

### 5.31 [`239b817f`] Premenopáusica joven de alto riesgo tras quimioterapia: supresión ovárica más exemestano (SOFT/TEXT)

- **ID:** `239b817f-c4d5-43a3-8881-5dd11c1324e0` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción C):** Supresión de la función ovárica con agonista de GnRH (goserelina o triptorelina mensual) combinada con un inhibidor de la aromatasa (exemestano o letrozol) por 5 años.
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Agonistas de GnRH (goserelina, leuprolida)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 34 años premenopáusica tratada con mastectomía y quimioterapia adyuvante con doxorrubicina-ciclofosfamida seguida de paclitaxel por carcinoma ductal de 2.8 cm con 3 ganglios positivos (pT2 pN1a M0). Receptores de estrógeno 90 %, receptores de progesterona 80 %, HER2 0, Ki-67 35 %. Tres meses tras finalizar la quimioterapia, recupera ciclos menstruales y los niveles de estradiol y FSH confirman función ovárica premenopáusica intacta. Contexto: Acceso completo.
  * *Después:* Mujer de 34 años premenopáusica tratada con mastectomía y quimioterapia adyuvante con doxorrubicina-ciclofosfamida seguida de paclitaxel por carcinoma ductal de 2.8 cm con 3 ganglios positivos (pT2 pN1a M0). Receptores de estrógeno 90 %, receptores de progesterona 80 %, HER2 0, Ki-67 35 %. Tres meses tras finalizar la quimioterapia, recupera ciclos menstruales y los niveles de estradiol y FSH confirman función ovárica premenopáusica intacta. Contexto: Recursos óptimos.

### 5.32 [`d170fbca`] Manejo de primera línea en cáncer de mama triple negativo metastásico con mutación germinal BRCA1

- **ID:** `d170fbca-f739-4bb3-8361-47f0404a0b8f` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `3` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción B):** Administrar quimioterapia basada en sales de platino (carboplatino).
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Prueba germinal BRCA1/2
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos limitados). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Opciones y explicaciones:**
  * *Opción D (explicación) Antes:* Sacituzumab govitecan es un anticuerpo conjugado reservado para líneas avanzadas en acceso completo y no se encuentra disponible en recursos limitados.
  * *Opción D (explicación) Después:* Sacituzumab govitecan es un anticuerpo conjugado reservado para líneas avanzadas en Recursos óptimos y no se encuentra disponible en recursos limitados.

### 5.33 [`db051fc1`] Premenopáusica con metástasis viscerales agresivas pero sin crisis visceral: CDK4/6 frente a poliquimioterapia (RIGHT Choice)

- **ID:** `db051fc1-54ff-4325-bc77-092bb612247d` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Ribociclib combinado con terapia endocrina (inhibidor de aromatasa y análogo de GnRH); el ensayo RIGHT Choice demostró prolongar significativamente la supervivencia libre de progresión frente a poliquimioterapia combinada en pacientes premenopáusicas con enfermedad clínicamente agresiva.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Gemcitabina, Inhibidores de CDK4/6
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 42 años premenopáusica consulta por dolor abdominal leve. La tomografía muestra una masa mamaria de 4 cm y múltiples metástasis hepáticas que ocupan el 30 % del parénquima con adenopatías retroperitoneales. Las pruebas de laboratorio revelan bilirrubina total 0.9 mg/dL, AST 45 UI/L, ALT 52 UI/L, INR 1.0 y albúmina 4.1 g/dL (función hepática conservada, sin colapso orgánico ni crisis visceral). La biopsia hepática confirma carcinoma ductal RE 90 %, RP 75 %, HER2 0, Ki-67 45 %. El comité oncológico debate entre quimioterapia combinada de rescate o terapia endocrina con CDK4/6. Contexto: Acceso completo.
  * *Después:* Mujer de 42 años premenopáusica consulta por dolor abdominal leve. La tomografía muestra una masa mamaria de 4 cm y múltiples metástasis hepáticas que ocupan el 30 % del parénquima con adenopatías retroperitoneales. Las pruebas de laboratorio revelan bilirrubina total 0.9 mg/dL, AST 45 UI/L, ALT 52 UI/L, INR 1.0 y albúmina 4.1 g/dL (función hepática conservada, sin colapso orgánico ni crisis visceral). La biopsia hepática confirma carcinoma ductal RE 90 %, RP 75 %, HER2 0, Ki-67 45 %. El comité oncológico debate entre quimioterapia combinada de rescate o terapia endocrina con CDK4/6. Contexto: Recursos óptimos.

### 5.34 [`ca2b9cdd`] Tumor HER2+ pequeño sin ganglios (pT1b pN0): desescalamiento con paclitaxel semanal y trastuzumab (APT)

- **ID:** `ca2b9cdd-c06e-4266-858f-9de38793e2d4` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 7
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Paclitaxel semanal (80 mg/m2) más trastuzumab por 12 semanas, seguido de trastuzumab en monoterapia cada 3 semanas hasta completar 1 año total (esquema APT).
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 64 años posmenopáusica sometida a tumorectomía guiada por arpón y biopsia de ganglio centinela por hallazgo mamográfico. El estudio anatomopatológico confirma carcinoma ductal infiltrante de 0.8 cm, grado 2, con márgenes libres y 0 de 3 ganglios centinelas comprometidos (pT1b pN0 M0). Receptores de estrógeno 0 %, receptores de progesterona 0 %, HER2 positivo (IHC 3+), Ki-67 30 %. FEVI preoperatoria del 66 %. Contexto: Acceso completo.
  * *Después:* Mujer de 64 años posmenopáusica sometida a tumorectomía guiada por arpón y biopsia de ganglio centinela por hallazgo mamográfico. El estudio anatomopatológico confirma carcinoma ductal infiltrante de 0.8 cm, grado 2, con márgenes libres y 0 de 3 ganglios centinelas comprometidos (pT1b pN0 M0). Receptores de estrógeno 0 %, receptores de progesterona 0 %, HER2 positivo (IHC 3+), Ki-67 30 %. FEVI preoperatoria del 66 %. Contexto: Recursos óptimos.

### 5.35 [`0f93a0b7`] Metastásico RH+/HER2− con mutación germinal en BRCA2: terapia dirigida con olaparib (OlympiAD)

- **ID:** `0f93a0b7-4875-449e-ab29-3d7e49f275cc` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción C):** Olaparib oral (300 mg dos veces al día en comprimidos) en monoterapia.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Prueba germinal BRCA1/2, Olaparib
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 48 años premenopáusica con cáncer de mama metastásico RH+/HER2− portadora de una variante patogénica germinal en BRCA2 (c.5946delT) tratada previamente con supresión ovárica, letrozol y palbociclib en primera línea y fulvestrant en segunda línea. Presenta progresión con dolor óseo y nuevas lesiones hepáticas milimétricas. Conserva excelente estado general (ECOG 0) y función hematopoyética normal (Hb 12.1 g/dL, plaquetas 210.000/mm3). Contexto: Acceso completo.
  * *Después:* Paciente de 48 años premenopáusica con cáncer de mama metastásico RH+/HER2− portadora de una variante patogénica germinal en BRCA2 (c.5946delT) tratada previamente con supresión ovárica, letrozol y palbociclib en primera línea y fulvestrant en segunda línea. Presenta progresión con dolor óseo y nuevas lesiones hepáticas milimétricas. Conserva excelente estado general (ECOG 0) y función hematopoyética normal (Hb 12.1 g/dL, plaquetas 210.000/mm3). Contexto: Recursos óptimos.

### 5.36 [`78780f08`] Tratamiento de primera línea en cáncer de mama metastásico RH+/HER2− de novo

- **ID:** `78780f08-8e6d-4cb8-8b33-5b8cbde353e3` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción C):** Letrozol (2.5 mg/día VO) combinado con ribociclib (600 mg/día VO, 21 días de tratamiento y 7 de descanso)
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Inhibidores de CDK4/6
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Acceso completo. Una paciente de 62 años, posmenopáusica, consulta por dolor óseo lumbar persistente. Los estudios de imagen de estadificación revelan múltiples metástasis óseas en columna y pelvis, y un nódulo hepático de 1.8 cm en segmento VI, sin evidencia de crisis visceral. La biopsia hepática guiada por ecografía confirma adenocarcinoma con receptores de estrógeno positivos (90%), receptores de progesterona positivos (75%), HER2 negativo (IHC 0) y Ki-67 del 12%. Presenta ECOG 1, con función renal y hepática conservadas. Se planifica el tratamiento sistémico de primera línea en un hospital con disponibilidad completa de fármacos.
  * *Después:* Contexto: Recursos óptimos. Una paciente de 62 años, posmenopáusica, consulta por dolor óseo lumbar persistente. Los estudios de imagen de estadificación revelan múltiples metástasis óseas en columna y pelvis, y un nódulo hepático de 1.8 cm en segmento VI, sin evidencia de crisis visceral. La biopsia hepática guiada por ecografía confirma adenocarcinoma con receptores de estrógeno positivos (90%), receptores de progesterona positivos (75%), HER2 negativo (IHC 0) y Ki-67 del 12%. Presenta ECOG 1, con función renal y hepática conservadas. Se planifica el tratamiento sistémico de primera línea en un hospital con disponibilidad completa de fármacos.
* **Justificación (`rationale`):**
  * *Antes:* El estándar de primera línea para el cáncer de mama metastásico receptor hormonal positivo y HER2 negativo (RH+/HER2−) en pacientes sin crisis visceral es la combinación de terapia endocrina (inhibido...
  * *Después:* El estándar de primera línea para el cáncer de mama metastásico receptor hormonal positivo y HER2 negativo (RH+/HER2−) en pacientes sin crisis visceral es la combinación de terapia endocrina (inhibido...
* **Opciones y explicaciones:**
  * *Opción C (explicación) Antes:* En primera línea de cáncer de mama avanzado RH+/HER2−, la combinación de un inhibidor de aromatasa no esteroideo (como letrozol) con un inhibidor de CDK4/6 (ribociclib) constituye el estándar de atención preferente en acceso completo. El estudio MONALEESA-2 demostró una prolongación estadísticamente significativa de la supervivencia libre de progresión y la supervivencia global frente a la monoterapia endocrina en mujeres posmenopáusicas.
  * *Opción C (explicación) Después:* En primera línea de cáncer de mama avanzado RH+/HER2−, la combinación de un inhibidor de aromatasa no esteroideo (como letrozol) con un inhibidor de CDK4/6 (ribociclib) constituye el estándar de atención preferente en Recursos óptimos. El estudio MONALEESA-2 demostró una prolongación estadísticamente significativa de la supervivencia libre de progresión y la supervivencia global frente a la monoterapia endocrina en mujeres posmenopáusicas.
  * *Opción E (explicación) Antes:* Aunque fulvestrant es un degradador selectivo del receptor de estrógeno activo en primera línea según el ensayo FALCON, la adición de un inhibidor de CDK4/6 en acceso completo ofrece un beneficio superior en supervivencia libre de progresión y supervivencia global, por lo que la monoterapia endocrina es subóptima como primera elección.
  * *Opción E (explicación) Después:* Aunque fulvestrant es un degradador selectivo del receptor de estrógeno activo en primera línea según el ensayo FALCON, la adición de un inhibidor de CDK4/6 en Recursos óptimos ofrece un beneficio superior en supervivencia libre de progresión y supervivencia global, por lo que la monoterapia endocrina es subóptima como primera elección.

### 5.37 [`f3589da2`] Cáncer metastásico RH+/HER2− con expresión HER2-low tras quimioterapia previa: trastuzumab deruxtecan

- **ID:** `f3589da2-a7a3-4ec6-ba1c-fc47a6d867aa` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción D):** Trastuzumab deruxtecan intravenoso (5.4 mg/kg cada 3 semanas) en monoterapia.
- **Fármacos / pruebas que usa la opción correcta:** IHC: RE, RP, HER2, Ki-67, Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab, FISH/ISH HER2, Oncotype DX y otras pruebas genómicas, Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 57 años con cáncer de mama luminal metastásico refractario a dos líneas endocrinas previas con CDK4/6 y tratada posteriormente con una línea de quimioterapia basada en paclitaxel presenta progresión de metástasis hepáticas. La reevaluación inmunohistoquímica confirma receptores de estrógeno 40 %, RP 0 % y expresión HER2 débil e incompleta (IHC 1+, HER2-low). La paciente mantiene ECOG 1 y función pulmonar normal. Contexto: Acceso completo.
  * *Después:* Mujer de 57 años con cáncer de mama luminal metastásico refractario a dos líneas endocrinas previas con CDK4/6 y tratada posteriormente con una línea de quimioterapia basada en paclitaxel presenta progresión de metástasis hepáticas. La reevaluación inmunohistoquímica confirma receptores de estrógeno 40 %, RP 0 % y expresión HER2 débil e incompleta (IHC 1+, HER2-low). La paciente mantiene ECOG 1 y función pulmonar normal. Contexto: Recursos óptimos.

### 5.38 [`15953151`] Tratamiento de segunda línea en cáncer de mama triple negativo metastásico

- **ID:** `15953151-d97a-4052-8ce1-4e162d4cd932` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Sacituzumab govitecan en monoterapia
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Acceso completo. Mujer de 58 años, posmenopáusica, con antecedente de carcinoma mamario triple negativo que recibió quimioterapia neoadyuvante con doxorrubicina, ciclofosfamida y paclitaxel, presentando recaída sistémica pulmonar a los 8 meses de finalizar la terapia. Posterior a la recaída, recibió primera línea de enfermedad metastásica con paclitaxel más carboplatino al confirmarse estado PD-L1 negativo (CPS < 1) y ausencias de mutaciones germinales en BRCA1/2. Tras 9 meses de respuesta parcial, presenta progresión pulmonar y ganglionar mediastínica. Presenta ECOG 1 y adecuada función renal, hepática y medular.
  * *Después:* Contexto: Recursos óptimos. Mujer de 58 años, posmenopáusica, con antecedente de carcinoma mamario triple negativo que recibió quimioterapia neoadyuvante con doxorrubicina, ciclofosfamida y paclitaxel, presentando recaída sistémica pulmonar a los 8 meses de finalizar la terapia. Posterior a la recaída, recibió primera línea de enfermedad metastásica con paclitaxel más carboplatino al confirmarse estado PD-L1 negativo (CPS < 1) y ausencias de mutaciones germinales en BRCA1/2. Tras 9 meses de respuesta parcial, presenta progresión pulmonar y ganglionar mediastínica. Presenta ECOG 1 y adecuada función renal, hepática y medular.
* **Justificación (`rationale`):**
  * *Antes:* En pacientes con cáncer de mama triple negativo avanzado que han recibido dos o más líneas sistémicas previas de tratamiento (o una recaída precoz dentro de los 12 meses tras completar el esquema neoa...
  * *Después:* En pacientes con cáncer de mama triple negativo avanzado que han recibido dos o más líneas sistémicas previas de tratamiento (o una recaída precoz dentro de los 12 meses tras completar el esquema neoa...
* **Opciones y explicaciones:**
  * *Opción C (explicación) Antes:* La capecitabina es una opción válida de quimioterapia convencional (utilizada como brazo comparador en el ensayo ASCENT); sin embargo, en un entorno de acceso completo, ha sido superada significativamente en supervivencia global y tasa de respuesta objetiva por el anticuerpo conjugado sacituzumab govitecan.
  * *Opción C (explicación) Después:* La capecitabina es una opción válida de quimioterapia convencional (utilizada como brazo comparador en el ensayo ASCENT); sin embargo, en un entorno de Recursos óptimos, ha sido superada significativamente en supervivencia global y tasa de respuesta objetiva por el anticuerpo conjugado sacituzumab govitecan.
  * *Opción E (explicación) Antes:* Sacituzumab govitecan es el estándar preferido en acceso completo para pacientes con cáncer de mama triple negativo metastásico que han recibido al menos dos líneas de quimioterapia previa (o recaída en los primeros 12 meses tras la neoadyuvancia más una línea metastásica). En el estudio de fase III ASCENT, sacituzumab govitecan demostró una prolongación estadísticamente significativa de la supervivencia libre de progresión y de la supervivencia global en comparación con la quimioterapia monoadministrada a elección del investigador.
  * *Opción E (explicación) Después:* Sacituzumab govitecan es el estándar preferido en Recursos óptimos para pacientes con cáncer de mama triple negativo metastásico que han recibido al menos dos líneas de quimioterapia previa (o recaída en los primeros 12 meses tras la neoadyuvancia más una línea metastásica). En el estudio de fase III ASCENT, sacituzumab govitecan demostró una prolongación estadísticamente significativa de la supervivencia libre de progresión y de la supervivencia global en comparación con la quimioterapia monoadministrada a elección del investigador.

### 5.39 [`696593e2`] Manejo adyuvante tras respuesta patológica completa en cáncer de mama triple negativo

- **ID:** `696593e2-7d97-4033-9c42-9e580af42e0e` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `3` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción C):** Vigilancia clínica activa y seguimiento periódico sin quimioterapia adyuvante adicional.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos limitados). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* El esquema con pembrolizumab adyuvante (KEYNOTE-522) forma parte del estándar en entornos de recursos óptimos e intermedios (acceso completo y recursos limitados con pago parcial) cuando se administró pembrolizumab neoadyuvante. Sin embargo, en el contexto de recursos limitados, la inmunoterapia no está disponible en la lista de recursos esenciales. Además, la paciente no recibió pembrolizumab en la fase neoadyuvante.
  * *Opción A (explicación) Después:* El esquema con pembrolizumab adyuvante (KEYNOTE-522) forma parte del estándar en entornos de recursos óptimos e intermedios (Recursos óptimos y Recursos limitados) cuando se administró pembrolizumab neoadyuvante. Sin embargo, en el contexto de recursos limitados, la inmunoterapia no está disponible en la lista de recursos esenciales. Además, la paciente no recibió pembrolizumab en la fase neoadyuvante.

### 5.40 [`8119280f`] Terapia dirigida de segunda línea en carcinoma metastásico RH+/HER2− con mutación en PIK3CA

- **ID:** `8119280f-a410-4229-a3b2-85f038f20171` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Alpelisib (300 mg/día VO) en combinación con fulvestrant (500 mg IM los días 1, 15, 29 y luego cada 28 días)
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Inhibidores de CDK4/6
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Acceso completo. Paciente femenina de 61 años posmenopáusica con carcinoma ductal infiltrante metastásico RH+/HER2− (RE 85 %, RP 40 %, HER2 0). Completó 18 meses de primera línea con letrozol y ribociclib antes de presentar progresión progresiva de metástasis hepáticas y óseas. La secuenciación genómica en tejido tumoral fresco revela una mutación activadora en PIK3CA (H1047R); no se detectan mutaciones en ESR1 ni alteraciones en BRCA. La hemoglobina glicosilada basal y la glucemia en ayunas se encuentran dentro de límites normales, sin antecedentes de diabetes ni intolerancia a la glucosa. Contexto: Acceso completo.
  * *Después:* Contexto: Recursos óptimos. Paciente femenina de 61 años posmenopáusica con carcinoma ductal infiltrante metastásico RH+/HER2− (RE 85 %, RP 40 %, HER2 0). Completó 18 meses de primera línea con letrozol y ribociclib antes de presentar progresión progresiva de metástasis hepáticas y óseas. La secuenciación genómica en tejido tumoral fresco revela una mutación activadora en PIK3CA (H1047R); no se detectan mutaciones en ESR1 ni alteraciones en BRCA. La hemoglobina glicosilada basal y la glucemia en ayunas se encuentran dentro de límites normales, sin antecedentes de diabetes ni intolerancia a la glucosa. Contexto: Recursos óptimos.
* **Justificación (`rationale`):**
  * *Antes:* La vía de PI3K/AKT/mTOR se encuentra alterada con frecuencia en el cáncer de mama RH+. En el estudio de fase 3 SOLAR-1, la adición del inhibidor α-específico de PI3K alpelisib a fulvestrant mejoró sig...
  * *Después:* La vía de PI3K/AKT/mTOR se encuentra alterada con frecuencia en el cáncer de mama RH+. En el estudio de fase 3 SOLAR-1, la adición del inhibidor α-específico de PI3K alpelisib a fulvestrant mejoró sig...
* **Opciones y explicaciones:**
  * *Opción B (explicación) Antes:* En pacientes posmenopáusicas con cáncer de mama avanzado RH+/HER2− con mutación en PIK3CA y progresión a inhibidores de aromatasa con o sin CDK4/6, la combinación de alpelisib y fulvestrant es una terapia dirigida estándar en acceso completo. El estudio SOLAR-1 demostró una prolongación estadísticamente significativa de la supervivencia libre de progresión frente a fulvestrant más placebo en el subgrupo con PIK3CA mutado.
  * *Opción B (explicación) Después:* En pacientes posmenopáusicas con cáncer de mama avanzado RH+/HER2− con mutación en PIK3CA y progresión a inhibidores de aromatasa con o sin CDK4/6, la combinación de alpelisib y fulvestrant es una terapia dirigida estándar en Recursos óptimos. El estudio SOLAR-1 demostró una prolongación estadísticamente significativa de la supervivencia libre de progresión frente a fulvestrant más placebo en el subgrupo con PIK3CA mutado.

### 5.41 [`7fe9202f`] Manejo de tiroiditis inmunomediada de inicio temprano durante pembrolizumab neoadyuvante

- **ID:** `7fe9202f-e51a-465f-9610-6e510475873a` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Continuar pembrolizumab y la quimioterapia neoadyuvante, iniciar manejo sintomático con betabloqueantes si es necesario y reevaluar la función tiroidea en 3 a 4 semanas.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Pembrolizumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 50 años en su 3.er ciclo de quimioterapia neoadyuvante con paclitaxel + carboplatino + pembrolizumab por un adenocarcinoma mamario triple negativo cT3 cN1 M0. Acude a control refiriendo astenia leve y palpitaciones ocasionales (ECOG 1). En el perfil tiroideo de rutina destaca: TSH < 0.01 mIU/L (VR: 0.4–4.0) y T4 libre 2.8 ng/dL (VR: 0.8–1.8). En el electrocardiograma se confirma ritmo sinusal de 92 lpm sin arritmias. No presenta fiebre, dolor cervical ni compromiso hemodinámico. Contexto: Acceso completo.
  * *Después:* Paciente de 50 años en su 3.er ciclo de quimioterapia neoadyuvante con paclitaxel + carboplatino + pembrolizumab por un adenocarcinoma mamario triple negativo cT3 cN1 M0. Acude a control refiriendo astenia leve y palpitaciones ocasionales (ECOG 1). En el perfil tiroideo de rutina destaca: TSH < 0.01 mIU/L (VR: 0.4–4.0) y T4 libre 2.8 ng/dL (VR: 0.8–1.8). En el electrocardiograma se confirma ritmo sinusal de 92 lpm sin arritmias. No presenta fiebre, dolor cervical ni compromiso hemodinámico. Contexto: Recursos óptimos.

### 5.42 [`d83890a2`] Manejo de diarrea y transaminitis grado 2 asociadas al régimen con tucatinib en acceso completo

- **ID:** `d83890a2-7c7b-4aa2-883b-d97291a2dedb` | **Escenario:** `her2-metastasico` | **Estado:** `auto_verified` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Iniciar tratamiento sintomático con loperamida, evaluar hidratación oral, interrumpir temporalmente tucatinib y capecitabina hasta resolución a grado 0 o 1, y reanudar bajo monitorización clínica y analítica estrecha.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Tucatinib
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Título:**
  * *Antes:* `Manejo de diarrea y transaminitis grado 2 asociadas al régimen con tucatinib en acceso completo`
  * *Después:* `Manejo de diarrea y transaminitis grado 2 asociadas al régimen con tucatinib en Recursos óptimos`
* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 50 años con cáncer de mama HER2 positivo metastásico (inmunohistoquímica 3+, RE 0 %) en tratamiento de tercera línea con tucatinib (300 mg cada 12 horas), trastuzumab y capecitabina. En el día 14 del ciclo 2 presenta diarrea con 5 deposiciones líquidas al día sobre su hábito basal (grado 2 CTCAE) asociadas a dolor cólico leve, afebril y sin signos de deshidratación grave ni compromiso hemodinámico. El perfil hepático de control evidencia ALT 2.5 veces el límite superior de la normalidad (grado 1 CTCAE), con bilirrubina total normal (0.8 mg/dL). Contexto: Acceso completo.
  * *Después:* Mujer de 50 años con cáncer de mama HER2 positivo metastásico (inmunohistoquímica 3+, RE 0 %) en tratamiento de tercera línea con tucatinib (300 mg cada 12 horas), trastuzumab y capecitabina. En el día 14 del ciclo 2 presenta diarrea con 5 deposiciones líquidas al día sobre su hábito basal (grado 2 CTCAE) asociadas a dolor cólico leve, afebril y sin signos de deshidratación grave ni compromiso hemodinámico. El perfil hepático de control evidencia ALT 2.5 veces el límite superior de la normalidad (grado 1 CTCAE), con bilirrubina total normal (0.8 mg/dL). Contexto: Recursos óptimos.
* **Justificación (`rationale`):**
  * *Antes:* En el ensayo fase III HER2CLIMB (Murthy et al., N Engl J Med 2020), la diarrea y la elevación de aminotransferasas fueron los eventos adversos más frecuentes del régimen con tucatinib. Ante diarrea no...
  * *Después:* En el ensayo fase III HER2CLIMB (Murthy et al., N Engl J Med 2020), la diarrea y la elevación de aminotransferasas fueron los eventos adversos más frecuentes del régimen con tucatinib. Ante diarrea no...

### 5.43 [`62b88d2a`] Posmenopáusica con osteoporosis grave establecida: elección entre IA con protección ósea o tamoxifeno

- **ID:** `62b88d2a-adcb-4ec6-8770-5413ee6f2129` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Iniciar tamoxifeno (20 mg/día) por 5 años (que preserva la densidad mineral ósea en posmenopáusicas) o un inhibidor de la aromatasa asociado de forma estricta y simultánea a terapia antirresortiva potente con denosumab o ácido zoledrónico.
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 67 años posmenopáusica con antecedente de fractura de cadera previa y densitometría ósea basal que informa osteoporosis grave (T-score en columna lumbar de -3.4 y en cuello femoral de -3.2) consulta tras resección de carcinoma ductal infiltrante pT1c pN0 M0 (RE 90 %, RP 80 %, HER2 0, Ki-67 12 %). Se evalúa el inicio de la terapia endocrina adyuvante. El centro cuenta con inhibidores de aromatasa, tamoxifeno, ácido zoledrónico y denosumab. Contexto: Acceso completo.
  * *Después:* Mujer de 67 años posmenopáusica con antecedente de fractura de cadera previa y densitometría ósea basal que informa osteoporosis grave (T-score en columna lumbar de -3.4 y en cuello femoral de -3.2) consulta tras resección de carcinoma ductal infiltrante pT1c pN0 M0 (RE 90 %, RP 80 %, HER2 0, Ki-67 12 %). Se evalúa el inicio de la terapia endocrina adyuvante. El centro cuenta con inhibidores de aromatasa, tamoxifeno, ácido zoledrónico y denosumab. Contexto: Recursos óptimos.

### 5.44 [`727019ec`] Elección de neoadyuvancia en paciente HER2+ con disfunción ventricular izquierda limítrofe en recursos limitados

- **ID:** `727019ec-665e-4265-baca-3b34bac18b69` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `3` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción D):** Esquema libre de antraciclinas con docetaxel, carboplatino y trastuzumab IV (TCH)
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos limitados). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Opciones y explicaciones:**
  * *Opción E (explicación) Antes:* Aunque TCHP es el esquema preferido en acceso completo según TRYPHAENA, pertuzumab no está disponible en el entorno de recursos limitados.
  * *Opción E (explicación) Después:* Aunque TCHP es el esquema preferido en Recursos óptimos según TRYPHAENA, pertuzumab no está disponible en el entorno de recursos limitados.

### 5.45 [`43518fbf`] HER2 equívoco (2+) en centro de recursos óptimos con laboratorio de citogenética molecular

- **ID:** `43518fbf-0d38-4650-b5d0-394d4b849b9b` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Solicitar hibridación in situ fluorescente (FISH) de doble sonda en el bloque tisular para determinar la amplificación génica de HER2 antes de definir quimioterapia y terapia anti-HER2.
- **Fármacos / pruebas que usa la opción correcta:** IHC: RE, RP, HER2, Ki-67, Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), FISH/ISH HER2, Oncotype DX y otras pruebas genómicas
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 51 años premenopáusica acude a control posoperatorio tras cuadrantectomía y biopsia de ganglio centinela por adenocarcinoma de mama ductal invasivo de 1.8 cm, grado 3, pT1c pN0. La inmunohistoquímica informa receptores de estrógeno 90 %, receptores de progesterona 60 %, Ki-67 25 % y HER2 con tinción de membrana moderada y completa en el 40 % de células neoplásicas (puntuación 2+, equívoco). El hospital cuenta con laboratorio institucional de patología molecular de alta complejidad. Contexto: Acceso completo.
  * *Después:* Mujer de 51 años premenopáusica acude a control posoperatorio tras cuadrantectomía y biopsia de ganglio centinela por adenocarcinoma de mama ductal invasivo de 1.8 cm, grado 3, pT1c pN0. La inmunohistoquímica informa receptores de estrógeno 90 %, receptores de progesterona 60 %, Ki-67 25 % y HER2 con tinción de membrana moderada y completa en el 40 % de células neoplásicas (puntuación 2+, equívoco). El hospital cuenta con laboratorio institucional de patología molecular de alta complejidad. Contexto: Recursos óptimos.
* **Justificación (`rationale`):**
  * *Antes:* El diagnóstico de amplificación de HER2 en casos equívocos (IHC 2+) requiere confirmación mediante hibridación in situ (FISH) según las recomendaciones ASCO/CAP. en acceso completo se dispone de la pr...
  * *Después:* El diagnóstico de amplificación de HER2 en casos equívocos (IHC 2+) requiere confirmación mediante hibridación in situ (FISH) según las recomendaciones ASCO/CAP. en Recursos óptimos se dispone de la p...
* **Opciones y explicaciones:**
  * *Opción B (explicación) Antes:* Correcta. En un centro con acceso completo, el resultado de HER2 2+ por inmunohistoquímica desencadena de inmediato la prueba refleja de FISH (o CISH) de doble sonda (HER2/CEP17) en el laboratorio local. Se requiere una relación HER2/CEP17 ≥ 2.0 o un número medio de copias de HER2 ≥ 6.0 señales por célula para clasificarlo como HER2 positivo y prescribir terapia anti-HER2.
  * *Opción B (explicación) Después:* Correcta. En un centro con Recursos óptimos, el resultado de HER2 2+ por inmunohistoquímica desencadena de inmediato la prueba refleja de FISH (o CISH) de doble sonda (HER2/CEP17) en el laboratorio local. Se requiere una relación HER2/CEP17 ≥ 2.0 o un número medio de copias de HER2 ≥ 6.0 señales por célula para clasificarlo como HER2 positivo y prescribir terapia anti-HER2.

### 5.46 [`58b64a99`] Adulta mayor con cardiopatía isquémica previa y fracción de eyección limítrofe: selección de quimioterapia sin antraciclinas

- **ID:** `58b64a99-b2d2-48f4-aa4e-4a772c25a330` | **Escenario:** `tn-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Régimen libre de antraciclinas, como 4 a 6 ciclos de docetaxel más ciclofosfamida (TC) o paclitaxel semanal con carboplatino ajustado a función renal.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 77 años con antecedentes de infarto de miocardio hace 4 años con fracción de eyección del ventrículo izquierdo (FEVI) en reposo del 46 % (limítrofe) y aclaramiento de creatinina de 52 mL/min consulta tras diagnosticarse carcinoma ductal infiltrante triple negativo cT2 cN0 M0 de 2.7 cm. La paciente mantiene un buen estado funcional basal (ECOG 1). Se planifica quimioterapia neoadyuvante/adyuvante curativa. Contexto: Acceso completo.
  * *Después:* Mujer de 77 años con antecedentes de infarto de miocardio hace 4 años con fracción de eyección del ventrículo izquierdo (FEVI) en reposo del 46 % (limítrofe) y aclaramiento de creatinina de 52 mL/min consulta tras diagnosticarse carcinoma ductal infiltrante triple negativo cT2 cN0 M0 de 2.7 cm. La paciente mantiene un buen estado funcional basal (ECOG 1). Se planifica quimioterapia neoadyuvante/adyuvante curativa. Contexto: Recursos óptimos.

### 5.47 [`c687b56e`] Manejo de toxicidad por ribociclib: prolongación del intervalo QTc en electrocardiograma de control

- **ID:** `c687b56e-866d-4d3a-ae71-d997a6256e3c` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Interrumpir temporalmente ribociclib, cambiar el ciprofloxacino por un antibiótico que no prolongue el QT, corregir potasio y magnesio, y reanudar ribociclib a la misma dosis cuando el QTcF sea menor de 481 ms (reducir la dosis si recurre).
- **Fármacos / pruebas que usa la opción correcta:** Inhibidores de CDK4/6
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 62 años en tratamiento de primera línea con letrozol y ribociclib (600 mg/día) acude al control del día 14 del ciclo 1. El electrocardiograma basal mostraba un QTc de 415 ms. El electrocardiograma actual revela un intervalo QTc corregido por Fridericia (QTcF) de 488 ms (prolongación de grado 2, >480 ms a <500 ms). La paciente se encuentra totalmente asintomática, sin síncope ni palpitaciones. El ionograma reporta potasio 3.5 mEq/L (límite bajo) y magnesio 1.7 mg/dL. Se constata que inició recientemente tratamiento con ciprofloxacino por infección urinaria. Contexto: Acceso completo.
  * *Después:* Mujer de 62 años en tratamiento de primera línea con letrozol y ribociclib (600 mg/día) acude al control del día 14 del ciclo 1. El electrocardiograma basal mostraba un QTc de 415 ms. El electrocardiograma actual revela un intervalo QTc corregido por Fridericia (QTcF) de 488 ms (prolongación de grado 2, >480 ms a <500 ms). La paciente se encuentra totalmente asintomática, sin síncope ni palpitaciones. El ionograma reporta potasio 3.5 mEq/L (límite bajo) y magnesio 1.7 mg/dL. Se constata que inició recientemente tratamiento con ciprofloxacino por infección urinaria. Contexto: Recursos óptimos.

### 5.48 [`1a03ab96`] Tratamiento de primera línea en paciente premenopáusica con cáncer de mama metastásico RH+/HER2−

- **ID:** `1a03ab96-91a8-40dc-b79b-8acb2bc687d9` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Goserelina más letrozol más ribociclib.
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Agonistas de GnRH (goserelina, leuprolida), Inhibidores de CDK4/6
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Acceso completo. Paciente femenina de 38 años, premenopáusica, sin comorbilidades, acude por dolor lumbar progresivo de dos meses de evolución. La tomografía por emisión de positrones (PET-CT) evidencia múltiples metástasis óseas en columna lumbosacra y dos lesiones hepáticas de 15 mm y 18 mm, sin criterios de crisis visceral. La biopsia hepática confirma carcinoma ductal infiltrante, receptores de estrógeno 95 %, receptores de progesterona 80 %, HER2 0 por inmunohistoquímica y Ki-67 22 %. El estado funcional es ECOG 0. ¿Cuál es la conducta de primera línea más adecuada según las guías clínicas internacionales?
  * *Después:* Contexto: Recursos óptimos. Paciente femenina de 38 años, premenopáusica, sin comorbilidades, acude por dolor lumbar progresivo de dos meses de evolución. La tomografía por emisión de positrones (PET-CT) evidencia múltiples metástasis óseas en columna lumbosacra y dos lesiones hepáticas de 15 mm y 18 mm, sin criterios de crisis visceral. La biopsia hepática confirma carcinoma ductal infiltrante, receptores de estrógeno 95 %, receptores de progesterona 80 %, HER2 0 por inmunohistoquímica y Ki-67 22 %. El estado funcional es ECOG 0. ¿Cuál es la conducta de primera línea más adecuada según las guías clínicas internacionales?
* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* En pacientes premenopáusicas con cáncer de mama avanzado RH+/HER2− sin crisis visceral, el estándar de primera línea en acceso completo consiste en la combinación de un inhibidor de CDK4/6 (ribociclib) asociado a hormonoterapia (letrozol o anastrozol) más supresión de la función ovárica con un agonista de GnRH (goserelina). El ensayo de fase III MONALEESA-7 demostró un beneficio estadísticamente significativo en supervivencia libre de progresión y supervivencia global para esta combinación frente a la hormonoterapia sola más supresión ovárica.
  * *Opción A (explicación) Después:* En pacientes premenopáusicas con cáncer de mama avanzado RH+/HER2− sin crisis visceral, el estándar de primera línea en Recursos óptimos consiste en la combinación de un inhibidor de CDK4/6 (ribociclib) asociado a hormonoterapia (letrozol o anastrozol) más supresión de la función ovárica con un agonista de GnRH (goserelina). El ensayo de fase III MONALEESA-7 demostró un beneficio estadísticamente significativo en supervivencia libre de progresión y supervivencia global para esta combinación frente a la hormonoterapia sola más supresión ovárica.
  * *Opción E (explicación) Antes:* La terapia endocrina aislada (tamoxifeno con supresión ovárica) es inferior a la combinación con un inhibidor de CDK4/6 en términos de supervivencia libre de progresión y supervivencia global en primera línea, por lo que no constituye el estándar óptimo cuando se dispone de recursos de acceso completo.
  * *Opción E (explicación) Después:* La terapia endocrina aislada (tamoxifeno con supresión ovárica) es inferior a la combinación con un inhibidor de CDK4/6 en términos de supervivencia libre de progresión y supervivencia global en primera línea, por lo que no constituye el estándar óptimo cuando se dispone de recursos de Recursos óptimos.

### 5.49 [`449d24ea`] Esquema de quimioterapia sin antraciclinas (TC) en paciente con cardiopatía isquémica previa (USOR 9735)

- **ID:** `449d24ea-7ed2-4745-a21a-ca7e317da639` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Docetaxel más ciclofosfamida (esquema TC: docetaxel 75 mg/m2 y ciclofosfamida 600 mg/m2) cada 3 semanas por 4 ciclos con soporte de G-CSF.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 68 años posmenopáusica con antecedentes de cardiopatía isquémica (infarto agudo de miocardio tratado con angioplastia hace 3 años, FEVI conservada del 55 %) presenta carcinoma ductal infiltrante de 2.4 cm con 2 ganglios axilares positivos (pT2 pN1a M0). Receptores de estrógeno 85 %, receptores de progesterona 60 %, HER2 0, Ki-67 35 % y Recurrence Score alto de 28. Se requiere quimioterapia adyuvante pero se debe minimizar el riesgo cardiotóxico. Contexto: Acceso completo.
  * *Después:* Mujer de 68 años posmenopáusica con antecedentes de cardiopatía isquémica (infarto agudo de miocardio tratado con angioplastia hace 3 años, FEVI conservada del 55 %) presenta carcinoma ductal infiltrante de 2.4 cm con 2 ganglios axilares positivos (pT2 pN1a M0). Receptores de estrógeno 85 %, receptores de progesterona 60 %, HER2 0, Ki-67 35 % y Recurrence Score alto de 28. Se requiere quimioterapia adyuvante pero se debe minimizar el riesgo cardiotóxico. Contexto: Recursos óptimos.

### 5.50 [`b9c95871`] Segunda línea metastásica tras CDK4/6 con mutación detectada en ESR1: tratamiento con elacestrant

- **ID:** `b9c95871-4642-4be9-b886-c10879aee605` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Elacestrant oral (345 mg una vez al día con alimentos) en monoterapia.
- **Fármacos / pruebas que usa la opción correcta:** Inhibidores de CDK4/6
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 59 años tratada durante 28 meses con letrozol más ribociclib por adenocarcinoma mamario metastásico óseo y ganglionar presenta progresión radiológica ósea. La biopsia líquida por ctDNA revela una mutación patogénica en el ligando del dominio de unión de ESR1 (Y537S); no se detectan alteraciones en PIK3CA, AKT1 ni PTEN. La paciente mantiene un ECOG 0 y desea continuar con medicación oral evitando inyecciones intramusculares mensuales. Contexto: Acceso completo.
  * *Después:* Mujer de 59 años tratada durante 28 meses con letrozol más ribociclib por adenocarcinoma mamario metastásico óseo y ganglionar presenta progresión radiológica ósea. La biopsia líquida por ctDNA revela una mutación patogénica en el ligando del dominio de unión de ESR1 (Y537S); no se detectan alteraciones en PIK3CA, AKT1 ni PTEN. La paciente mantiene un ECOG 0 y desea continuar con medicación oral evitando inyecciones intramusculares mensuales. Contexto: Recursos óptimos.

### 5.51 [`77924162`] Progresión a CDK4/6 con alteración en la vía AKT/PTEN: fulvestrant más capivasertib

- **ID:** `77924162-f46e-495c-a9e6-aaca56f3dbb7` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Capivasertib oral (400 mg dos veces al día, 4 días sí / 3 días no) combinado con fulvestrant intramuscular (500 mg cada 28 días tras dosis de carga).
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Inhibidores de CDK4/6
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 53 años con carcinoma luminal B metastásico en progresión a primera línea con anastrozol y palbociclib. El panel molecular por NGS en tejido tumoral reciente identifica una mutación activadora en AKT1 (E17K); no se identifican mutaciones en ESR1 ni en PIK3CA. La paciente presenta glucemia en ayunas normal (88 mg/dL) y función hepática conservada. Contexto: Acceso completo.
  * *Después:* Mujer de 53 años con carcinoma luminal B metastásico en progresión a primera línea con anastrozol y palbociclib. El panel molecular por NGS en tejido tumoral reciente identifica una mutación activadora en AKT1 (E17K); no se identifican mutaciones en ESR1 ni en PIK3CA. La paciente presenta glucemia en ayunas normal (88 mg/dL) y función hepática conservada. Contexto: Recursos óptimos.

### 5.52 [`1f3aefe6`] Primera línea sistémica en paciente posmenopáusica con cáncer de mama metastásico RH+/HER2− en recursos limitados

- **ID:** `1f3aefe6-e610-4f8b-b93d-19d01b599c09` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `3` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción D):** Iniciar monoterapia endocrina con letrozol 2.5 mg/día por vía oral.
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Inhibidores de CDK4/6
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos limitados). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Justificación (`rationale`):**
  * *Antes:* El tratamiento de primera línea para pacientes posmenopáusicas con cáncer de mama metastásico RH+/HER2− sin crisis visceral se basa primordialmente en la hormonoterapia. En contextos de recursos óptim...
  * *Después:* El tratamiento de primera línea para pacientes posmenopáusicas con cáncer de mama metastásico RH+/HER2− sin crisis visceral se basa primordialmente en la hormonoterapia. En contextos de recursos óptim...
* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* Palbociclib es un inhibidor de CDK4/6 no disponible en el nivel de recursos 3. Aunque la combinación de terapia endocrina con CDK4/6i es la conducta preferida en acceso completo y recursos limitados con pago parcial, en recursos limitados se debe recurrir a la monoterapia endocrina estándar.
  * *Opción A (explicación) Después:* Palbociclib es un inhibidor de CDK4/6 no disponible en el nivel de recursos 3. Aunque la combinación de terapia endocrina con CDK4/6i es la conducta preferida en Recursos óptimos y Recursos limitados, en recursos limitados se debe recurrir a la monoterapia endocrina estándar.
  * *Opción E (explicación) Antes:* Aunque la combinación de un inhibidor de CDK4/6 como ribociclib con hormonoterapia representa el estándar de primera línea en entornos de recursos óptimos e intermedios (acceso completo y recursos limitados con pago parcial) según los resultados del estudio MONALEESA-2, los inhibidores de CDK4/6 no están disponibles en la lista de recursos esenciales de recursos limitados.
  * *Opción E (explicación) Después:* Aunque la combinación de un inhibidor de CDK4/6 como ribociclib con hormonoterapia representa el estándar de primera línea en entornos de recursos óptimos e intermedios (Recursos óptimos y Recursos limitados) según los resultados del estudio MONALEESA-2, los inhibidores de CDK4/6 no están disponibles en la lista de recursos esenciales de recursos limitados.

### 5.53 [`dd3df61e`] Recaída temprana durante inhibidor de aromatasa adyuvante con mutación en PIK3CA: triplete con inavolisib

- **ID:** `dd3df61e-75be-4e77-b439-6b45dcc15495` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción C):** Triplete consistente en inavolisib oral combinado con palbociclib y fulvestrant.
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Inhibidores de CDK4/6
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 56 años tratada hace 18 meses por carcinoma de mama luminal B operable (pT2 pN1 M0) que se encuentra en tratamiento adyuvante con letrozol acude por tos seca. La tomografía revela múltiples metástasis pulmonares y pleurales (recaída durante la hormonoterapia adyuvante). La biopsia pleural confirma adenocarcinoma RE 75 %, RP 15 %, HER2 0. El análisis molecular por secuenciación de nueva generación identifica una mutación patogénica en el exón 9 de PIK3CA (E545K); no se identifican variantes en ESR1 ni gBRCA. Paciente con glucemia basal de 94 mg/dL y HbA1c 5.4 %. Contexto: Acceso completo.
  * *Después:* Mujer de 56 años tratada hace 18 meses por carcinoma de mama luminal B operable (pT2 pN1 M0) que se encuentra en tratamiento adyuvante con letrozol acude por tos seca. La tomografía revela múltiples metástasis pulmonares y pleurales (recaída durante la hormonoterapia adyuvante). La biopsia pleural confirma adenocarcinoma RE 75 %, RP 15 %, HER2 0. El análisis molecular por secuenciación de nueva generación identifica una mutación patogénica en el exón 9 de PIK3CA (E545K); no se identifican variantes en ESR1 ni gBRCA. Paciente con glucemia basal de 94 mg/dL y HbA1c 5.4 %. Contexto: Recursos óptimos.

### 5.54 [`687206f0`] Segunda línea en cáncer de mama metastásico RH+/HER2− con mutación en ESR1

- **ID:** `687206f0-aa27-4731-9507-082829dac6f6` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Elacestrant (345 mg/día VO en monoterapia)
- **Fármacos / pruebas que usa la opción correcta:** Inhibidores de CDK4/6
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente femenina de 59 años con antecedente de carcinoma ductal infiltrante de mama metastásico RH+/HER2− en tratamiento de primera línea con anastrozol y palbociclib durante 22 meses. Presenta progresión tumoral caracterizada por aparición de dos nuevas metástasis hepáticas. Se realiza biopsia líquida mediante ADN tumoral circulante (ctDNA), identificando la variante patogénica ESR1 Y537S; las pruebas de PIK3CA, AKT1 y gBRCA1/2 son de tipo silvestre. Su estado funcional es ECOG 0 y conserva una función hepática y hematológica adecuada. Contexto: Acceso completo.
  * *Después:* Paciente femenina de 59 años con antecedente de carcinoma ductal infiltrante de mama metastásico RH+/HER2− en tratamiento de primera línea con anastrozol y palbociclib durante 22 meses. Presenta progresión tumoral caracterizada por aparición de dos nuevas metástasis hepáticas. Se realiza biopsia líquida mediante ADN tumoral circulante (ctDNA), identificando la variante patogénica ESR1 Y537S; las pruebas de PIK3CA, AKT1 y gBRCA1/2 son de tipo silvestre. Su estado funcional es ECOG 0 y conserva una función hepática y hematológica adecuada. Contexto: Recursos óptimos.
* **Justificación (`rationale`):**
  * *Antes:* Las mutaciones en el gen ESR1 son un mecanismo prevalente de resistencia adquirida a los inhibidores de aromatasa no esteroideos. Elacestrant es el primer SERD oral aprobado para pacientes con cáncer ...
  * *Después:* Las mutaciones en el gen ESR1 son un mecanismo prevalente de resistencia adquirida a los inhibidores de aromatasa no esteroideos. Elacestrant es el primer SERD oral aprobado para pacientes con cáncer ...

### 5.55 [`8b63b2bf`] Hormonoterapia adyuvante con supresión ovárica y exemestano en premenopáusica con afectación ganglionar

- **ID:** `8b63b2bf-9423-4b2e-9c53-bfbeaa798d14` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción D):** Iniciar supresión ovárica con goserelina y exemestano por 5 años.
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Agonistas de GnRH (goserelina, leuprolida)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Una paciente de 48 años, premenopáusica, ha completado quimioterapia adyuvante con doxorrubicina/ciclofosfamida y paclitaxel tras una mastectomía radical modificada por un carcinoma ductal invasivo de mama izquierda. La patología final reveló un tumor de 2.5 cm con 2 ganglios axilares positivos. La paciente no tiene comorbilidades significativas y su función ovárica es normal. Contexto: Acceso completo.
  * *Después:* Una paciente de 48 años, premenopáusica, ha completado quimioterapia adyuvante con doxorrubicina/ciclofosfamida y paclitaxel tras una mastectomía radical modificada por un carcinoma ductal invasivo de mama izquierda. La patología final reveló un tumor de 2.5 cm con 2 ganglios axilares positivos. La paciente no tiene comorbilidades significativas y su función ovárica es normal. Contexto: Recursos óptimos.

### 5.56 [`aae727ce`] Manejo de toxicidad metabólica: hiperglucemia grado 3 inducida por inhibidores de PI3K

- **ID:** `aae727ce-131d-4b5e-b3ca-7e3d936f8348` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Interrumpir temporalmente alpelisib, iniciar de inmediato metformina oral (y sensibilizadores de insulina como pioglitazona o insulina si es preciso), y tras controlar la glucemia en ayunas a <160 mg/dL (grado ≤1), reanudar alpelisib con una reducción de dosis (a 250 mg/día).
- **Fármacos / pruebas que usa la opción correcta:** Manejo clínico estándar / soporte sintomático
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 58 años con cáncer de mama metastásico RH+/HER2− en su segundo ciclo de fulvestrant más alpelisib (300 mg/día) acude a revisión rutinaria. Refiere polidipsia y poliuria moderadas en la última semana. La glucemia plasmática en ayunas de control reporta 285 mg/dL (grado 3 CTCAE, >250 mg/dL a 500 mg/dL). No presenta cetonuria ni acidosis metabólica (cetoacidosis descartada). Su glucemia basal antes de iniciar el tratamiento era de 98 mg/dL. Contexto: Acceso completo.
  * *Después:* Paciente de 58 años con cáncer de mama metastásico RH+/HER2− en su segundo ciclo de fulvestrant más alpelisib (300 mg/día) acude a revisión rutinaria. Refiere polidipsia y poliuria moderadas en la última semana. La glucemia plasmática en ayunas de control reporta 285 mg/dL (grado 3 CTCAE, >250 mg/dL a 500 mg/dL). No presenta cetonuria ni acidosis metabólica (cetoacidosis descartada). Su glucemia basal antes de iniciar el tratamiento era de 98 mg/dL. Contexto: Recursos óptimos.

### 5.57 [`34c02a31`] Progresión a inhibidor de aromatasa y CDK4/6: indicación de biopsia líquida (ctDNA) para mutaciones de ESR1

- **ID:** `34c02a31-86b1-45eb-90cf-eca37698d0f8` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción D):** Solicitar biopsia líquida para análisis de ADN tumoral circulante (ctDNA) mediante NGS o PCR digital para evaluar mutaciones en ESR1 y alteraciones en PIK3CA, AKT1 y PTEN.
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Inhibidores de CDK4/6
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 61 años posmenopáusica tratada durante 26 meses con letrozol y palbociclib en primera línea metastásica presenta progresión tumoral confirmada por aparición de nuevas lesiones hepáticas y óseas. El equipo médico evalúa la estrategia diagnóstica molecular para definir la segunda línea de tratamiento. La paciente prefiere evitar una nueva punción biopsia de hígado si existen alternativas no invasivas. Contexto: Acceso completo.
  * *Después:* Mujer de 61 años posmenopáusica tratada durante 26 meses con letrozol y palbociclib en primera línea metastásica presenta progresión tumoral confirmada por aparición de nuevas lesiones hepáticas y óseas. El equipo médico evalúa la estrategia diagnóstica molecular para definir la segunda línea de tratamiento. La paciente prefiere evitar una nueva punción biopsia de hígado si existen alternativas no invasivas. Contexto: Recursos óptimos.

### 5.58 [`8d7a97b5`] Metastásico RH+/HER2− politratado tras quimioterapia y endocrinoterapia: sacituzumab govitecan

- **ID:** `8d7a97b5-169a-4dea-b27f-70db36b45a89` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción D):** Sacituzumab govitecan intravenoso (10 mg/kg los días 1 y 8 de cada ciclo de 21 días) en monoterapia.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 55 años con cáncer de mama RH+/HER2 negativo estricto (HER2 0) politratado, que ha progresado sucesivamente a dos líneas endocrinas con CDK4/6, paclitaxel semanal y capecitabina oral. La paciente mantiene un buen estado general (ECOG 1) con función hematopoyética y renal conservadas, y consulta sobre opciones con anticuerpos dirigidos. Contexto: Acceso completo.
  * *Después:* Mujer de 55 años con cáncer de mama RH+/HER2 negativo estricto (HER2 0) politratado, que ha progresado sucesivamente a dos líneas endocrinas con CDK4/6, paclitaxel semanal y capecitabina oral. La paciente mantiene un buen estado general (ECOG 1) con función hematopoyética y renal conservadas, y consulta sobre opciones con anticuerpos dirigidos. Contexto: Recursos óptimos.

### 5.59 [`7919ee64`] Manejo de toxicidad por trastuzumab deruxtecan: detección de enfermedad pulmonar intersticial (EPI) grado 1 asintomática

- **ID:** `7919ee64-9f0a-432b-908a-8f04909d48fc` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Interrumpir de inmediato el tratamiento con trastuzumab deruxtecan, monitorizar clínicamente con pruebas de función pulmonar y considerar corticoides sistémicos si hay progresión radiológica; solo reanudar tras la resolución completa a grado 0 (reduciendo un nivel de dosis).
- **Fármacos / pruebas que usa la opción correcta:** Trastuzumab, Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 56 años con cáncer de mama metastásico HER2-low en tratamiento con trastuzumab deruxtecan (ciclo 5). Se realiza tomografía computarizada toracoabdominal de reevaluación oncológica que muestra respuesta parcial en metástasis hepáticas, pero evidencia nuevas opacidades pulmonares en vidrio deslustrado bilaterales peribroncovasculares. La paciente se encuentra totalmente asintomática, sin disnea, tos ni fiebre, con saturación de oxígeno basal del 98 % en aire ambiente (grado 1 según CTCAE). Contexto: Acceso completo.
  * *Después:* Mujer de 56 años con cáncer de mama metastásico HER2-low en tratamiento con trastuzumab deruxtecan (ciclo 5). Se realiza tomografía computarizada toracoabdominal de reevaluación oncológica que muestra respuesta parcial en metástasis hepáticas, pero evidencia nuevas opacidades pulmonares en vidrio deslustrado bilaterales peribroncovasculares. La paciente se encuentra totalmente asintomática, sin disnea, tos ni fiebre, con saturación de oxígeno basal del 98 % en aire ambiente (grado 1 según CTCAE). Contexto: Recursos óptimos.

### 5.60 [`3ff207ea`] Selección de conjugado anticuerpo-fármaco en cáncer de mama metastásico RH+/HER2-low

- **ID:** `3ff207ea-e5ea-4c02-9c7a-6de2306696ed` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción D):** Trastuzumab deruxtecan (5.4 mg/kg IV cada 3 semanas)
- **Fármacos / pruebas que usa la opción correcta:** IHC: RE, RP, HER2, Ki-67, Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab, FISH/ISH HER2, Oncotype DX y otras pruebas genómicas, Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente femenina de 53 años con carcinoma ductal infiltrante metastásico RH+/HER2-low (RE 70 %, RP 10 %, HER2 2+ por inmunohistoquímica con FISH no amplificado, relación 1.4). Ha recibido previamente dos líneas de terapia endocrina (letrozol + abemaciclib, seguido de fulvestrant) y una línea de quimioterapia sistémica con capecitabina. Una TC de reevaluación muestra progresión hepática y pulmonar con nuevas lesiones nodulares. Su ecocardiograma revela FEVI del 58 %. Contexto: Acceso completo.
  * *Después:* Paciente femenina de 53 años con carcinoma ductal infiltrante metastásico RH+/HER2-low (RE 70 %, RP 10 %, HER2 2+ por inmunohistoquímica con FISH no amplificado, relación 1.4). Ha recibido previamente dos líneas de terapia endocrina (letrozol + abemaciclib, seguido de fulvestrant) y una línea de quimioterapia sistémica con capecitabina. Una TC de reevaluación muestra progresión hepática y pulmonar con nuevas lesiones nodulares. Su ecocardiograma revela FEVI del 58 %. Contexto: Recursos óptimos.
* **Justificación (`rationale`):**
  * *Antes:* El ensayo de fase 3 DESTINY-Breast04 redefinió el paradigma de tratamiento para el cáncer de mama metastásico con baja expresión de HER2 (HER2-low: IHC 1+ o IHC 2+/ISH negativo). En la cohorte con rec...
  * *Después:* El ensayo de fase 3 DESTINY-Breast04 redefinió el paradigma de tratamiento para el cáncer de mama metastásico con baja expresión de HER2 (HER2-low: IHC 1+ o IHC 2+/ISH negativo). En la cohorte con rec...
* **Opciones y explicaciones:**
  * *Opción D (explicación) Antes:* Trastuzumab deruxtecan (T-DXd) es el tratamiento estándar de elección en acceso completo para pacientes con cáncer de mama avanzado RH+/HER2-low (IHC 1+ o IHC 2+/FISH-) que han recibido al menos una línea de quimioterapia previa en el escenario metastásico. En el estudio DESTINY-Breast04, T-DXd demostró una mejoría estadísticamente significativa en la supervivencia libre de progresión y en la supervivencia global frente a la quimioterapia a elección del médico.
  * *Opción D (explicación) Después:* Trastuzumab deruxtecan (T-DXd) es el tratamiento estándar de elección en Recursos óptimos para pacientes con cáncer de mama avanzado RH+/HER2-low (IHC 1+ o IHC 2+/FISH-) que han recibido al menos una línea de quimioterapia previa en el escenario metastásico. En el estudio DESTINY-Breast04, T-DXd demostró una mejoría estadísticamente significativa en la supervivencia libre de progresión y en la supervivencia global frente a la quimioterapia a elección del médico.

### 5.61 [`faedbd03`] Metastásico RH+/HER2− de novo posmenopáusica: inhibidor de aromatasa más ribociclib con beneficio en OS

- **ID:** `faedbd03-4ffa-467d-9d66-50eca1fe9b86` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Inhibidor de aromatasa no esteroideo (letrozol 2.5 mg/día) combinado con ribociclib (600 mg/día, 3 semanas sí / 1 semana descanso) junto con un agente antirresortivo óseo.
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Inhibidores de CDK4/6
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 64 años posmenopáusica consulta por dolor lumbosacro progresivo de 2 meses. La gammagrafía ósea y tomografía computarizada revelan múltiples metástasis óseas blásticas y líticas en columna lumbar y pelvis, junto con nódulo mamario espiculado de 2.8 cm en mama derecha sin afectación visceral (cT2 cN0 M1 óseo exclusivo). La biopsia ósea confirma adenocarcinoma metastásico: receptores de estrógeno 90 %, receptores de progesterona 80 %, HER2 negativo (IHC 1+) e Ki-67 15 %. La paciente no tiene comorbilidades (ECOG 0, electrocardiograma con QTc 410 ms). Contexto: Acceso completo.
  * *Después:* Mujer de 64 años posmenopáusica consulta por dolor lumbosacro progresivo de 2 meses. La gammagrafía ósea y tomografía computarizada revelan múltiples metástasis óseas blásticas y líticas en columna lumbar y pelvis, junto con nódulo mamario espiculado de 2.8 cm en mama derecha sin afectación visceral (cT2 cN0 M1 óseo exclusivo). La biopsia ósea confirma adenocarcinoma metastásico: receptores de estrógeno 90 %, receptores de progesterona 80 %, HER2 negativo (IHC 1+) e Ki-67 15 %. La paciente no tiene comorbilidades (ECOG 0, electrocardiograma con QTc 410 ms). Contexto: Recursos óptimos.
* **Opciones y explicaciones:**
  * *Opción C (explicación) Antes:* Incorrecta. en acceso completo, omitir el inhibidor de CDK4/6 priva a la paciente del beneficio probado de más de 12 meses de prolongación de la supervivencia global.
  * *Opción C (explicación) Después:* Incorrecta. en Recursos óptimos, omitir el inhibidor de CDK4/6 priva a la paciente del beneficio probado de más de 12 meses de prolongación de la supervivencia global.

### 5.62 [`94f31137`] Segunda línea endocrina en cáncer de mama metastásico RH+/HER2− progresivo en recursos limitados

- **ID:** `94f31137-1d97-47a4-9a33-09f32318220e` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `3` | **Versión:** 5
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción D):** Iniciar tratamiento dirigido con everolimus 10 mg/día VO combinado con exemestano 25 mg/día VO.
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Everolimus
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos limitados). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* Elacestrant es un degradador selectivo del receptor de estrógeno (SERD) oral indicado en pacientes con mutación en ESR1 tras progresión a hormonoterapia previa en acceso completo (estudio EMERALD). Ni la prueba genómica de ctDNA ni elacestrant están disponibles en el nivel de recursos 3.
  * *Opción A (explicación) Después:* Elacestrant es un degradador selectivo del receptor de estrógeno (SERD) oral indicado en pacientes con mutación en ESR1 tras progresión a hormonoterapia previa en Recursos óptimos (estudio EMERALD). Ni la prueba genómica de ctDNA ni elacestrant están disponibles en el nivel de recursos 3.
  * *Opción C (explicación) Antes:* Capivasertib es un inhibidor de AKT utilizado en combinación con fulvestrant tras progresión hormonal en acceso completo (estudio CAPItello-291). Este fármaco no está disponible en la lista de medicamentos esenciales de recursos limitados.
  * *Opción C (explicación) Después:* Capivasertib es un inhibidor de AKT utilizado en combinación con fulvestrant tras progresión hormonal en Recursos óptimos (estudio CAPItello-291). Este fármaco no está disponible en la lista de medicamentos esenciales de recursos limitados.

### 5.63 [`75cc7dba`] Hormonoterapia adyuvante en premenopáusica de alto riesgo RH+/HER2- post-quimioterapia (recursos limitados)

- **ID:** `75cc7dba-cb90-4d0f-8948-789b366d7fb2` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `3` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción E):** Goserelina mensual por 5 años más exemestano oral por 5 años.
- **Fármacos / pruebas que usa la opción correcta:** IHC: RE, RP, HER2, Ki-67, Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Agonistas de GnRH (goserelina, leuprolida)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos limitados). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* Aunque esta combinación es una mejora respecto al tamoxifeno solo, los ensayos SOFT y TEXT demostraron que la combinación de supresión ovárica con un inhibidor de aromatasa (como exemestano) es superior a la combinación con tamoxifeno en pacientes premenopáusicas de alto riesgo. Por lo tanto, existe una opción más eficaz disponible en este Tier.
  * *Opción A (explicación) Después:* Aunque esta combinación es una mejora respecto al tamoxifeno solo, los ensayos SOFT y TEXT demostraron que la combinación de supresión ovárica con un inhibidor de aromatasa (como exemestano) es superior a la combinación con tamoxifeno en pacientes premenopáusicas de alto riesgo. Por lo tanto, existe una opción más eficaz disponible en este entorno.
  * *Opción D (explicación) Antes:* Esta opción no es apropiada en un contexto de Recursos limitados, ya que los inhibidores de CDK4/6 como ribociclib no están disponibles en este Tier. Aunque ribociclib ha demostrado beneficio en el escenario adyuvante para pacientes de alto riesgo, su uso está restringido a entornos con mayores recursos.
  * *Opción D (explicación) Después:* Esta opción no es apropiada en un contexto de Recursos limitados, ya que los inhibidores de CDK4/6 como ribociclib no están disponibles en este entorno. Aunque ribociclib ha demostrado beneficio en el escenario adyuvante para pacientes de alto riesgo, su uso está restringido a entornos con mayores recursos.

### 5.64 [`e3451595`] Primera línea sistémica en paciente premenopáusica con cáncer de mama metastásico RH+/HER2− en recursos limitados

- **ID:** `e3451595-ced0-463b-82a8-18bf8c60d539` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `3` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción C):** Iniciar supresión de la función ovárica con goserelina 3.6 mg SC cada 28 días combinada con letrozol 2.5 mg/día VO.
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Agonistas de GnRH (goserelina, leuprolida), Inhibidores de CDK4/6
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos limitados). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Justificación (`rationale`):**
  * *Antes:* En pacientes premenopáusicas con cáncer de mama metastásico RH+/HER2−, la estrategia endocrina requiere inducir primero la menopausia mediante supresión de la función ovárica (SFO) con un agonista de ...
  * *Después:* En pacientes premenopáusicas con cáncer de mama metastásico RH+/HER2−, la estrategia endocrina requiere inducir primero la menopausia mediante supresión de la función ovárica (SFO) con un agonista de ...
* **Opciones y explicaciones:**
  * *Opción E (explicación) Antes:* Trastuzumab deruxtecan es un conjugado anticuerpo-fármaco (ADC) indicado en enfermedad HER2-low tratada previamente en entornos de acceso completo. No está disponible en recursos limitados y no es una terapia de primera línea en enfermedad RH+ sensible a hormonoterapia.
  * *Opción E (explicación) Después:* Trastuzumab deruxtecan es un conjugado anticuerpo-fármaco (ADC) indicado en enfermedad HER2-low tratada previamente en entornos de Recursos óptimos. No está disponible en recursos limitados y no es una terapia de primera línea en enfermedad RH+ sensible a hormonoterapia.

### 5.65 [`cfd063ef`] Cáncer de Mama RH+/HER2- Temprano de Alto Riesgo en Paciente Premenopáusica: Adyuvancia con CDK4/6

- **ID:** `cfd063ef-e2cb-43fe-81f1-93daa649ea85` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 6
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción D):** Anastrozol por 5 años, supresión ovárica con goserelina por 5 años, más ribociclib por 3 años.
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Agonistas de GnRH (goserelina, leuprolida), Inhibidores de CDK4/6
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Acceso completo. Una paciente de 52 años, premenopáusica con ciclos regulares, ha completado quimioterapia adyuvante con doxorrubicina/ciclofosfamida seguida de paclitaxel semanal tras una mastectomía radical modificada por un carcinoma ductal invasivo. La evaluación patológica final reveló un tumor de 4.0 cm con 3 de 10 ganglios axilares positivos. La paciente se encuentra en buen estado general (ECOG 0), con hipertensión controlada, y sin evidencia de enfermedad a distancia. Se presenta para discutir el plan de hormonoterapia adyuvante.
  * *Después:* Contexto: Recursos óptimos. Una paciente de 52 años, premenopáusica con ciclos regulares, ha completado quimioterapia adyuvante con doxorrubicina/ciclofosfamida seguida de paclitaxel semanal tras una mastectomía radical modificada por un carcinoma ductal invasivo. La evaluación patológica final reveló un tumor de 4.0 cm con 3 de 10 ganglios axilares positivos. La paciente se encuentra en buen estado general (ECOG 0), con hipertensión controlada, y sin evidencia de enfermedad a distancia. Se presenta para discutir el plan de hormonoterapia adyuvante.
* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* Esta opción es incompleta e inadecuada para una paciente premenopáusica con cáncer de mama RH+/HER2- de alto riesgo (estadio IIB con 3 ganglios positivos y Ki-67 del 35%). Primero, el anastrozol en monoterapia no es apropiado para una paciente premenopáusica; requeriría supresión ovárica. Segundo, la evidencia del ensayo NATALEE demuestra un beneficio significativo en la supervivencia libre de enfermedad invasiva (iDFS) con la adición de ribociclib a la hormonoterapia (inhibidor de aromatasa + supresión ovárica) en este perfil de riesgo, lo que convierte a la hormonoterapia sola en una opción subóptima en un contexto de acceso completo.
  * *Opción A (explicación) Después:* Esta opción es incompleta e inadecuada para una paciente premenopáusica con cáncer de mama RH+/HER2- de alto riesgo (estadio IIB con 3 ganglios positivos y Ki-67 del 35%). Primero, el anastrozol en monoterapia no es apropiado para una paciente premenopáusica; requeriría supresión ovárica. Segundo, la evidencia del ensayo NATALEE demuestra un beneficio significativo en la supervivencia libre de enfermedad invasiva (iDFS) con la adición de ribociclib a la hormonoterapia (inhibidor de aromatasa + supresión ovárica) en este perfil de riesgo, lo que convierte a la hormonoterapia sola en una opción subóptima en un contexto de Recursos óptimos.
  * *Opción B (explicación) Antes:* Esta es una opción plausible y un estándar de cuidado en acceso completo para pacientes de alto riesgo. El ensayo monarchE demostró que abemaciclib por 2 años más hormonoterapia (incluyendo supresión ovárica e inhibidor de aromatasa para premenopáusicas) mejora la iDFS en pacientes con cáncer de mama RH+/HER2- con afectación ganglionar y alto riesgo de recurrencia. Sin embargo, la pregunta busca la estrategia *más* adecuada, y ribociclib (NATALEE) tiene una indicación más amplia que incluye pacientes N+ o N0 de alto riesgo, mientras que monarchE se enfoca en N+ de alto riesgo. Ambas son opciones válidas en acceso completo, pero se ha seleccionado ribociclib como la respuesta correcta para este caso específico, dado que NATALEE incluyó pacientes con 1-3 ganglios positivos. La elección entre abemaciclib y ribociclib puede depender de factores adicionales como el perfil de toxicidad o preferencias del paciente, pero ambas son terapias de primera línea en este contexto.
  * *Opción B (explicación) Después:* Esta es una opción plausible y un estándar de cuidado en Recursos óptimos para pacientes de alto riesgo. El ensayo monarchE demostró que abemaciclib por 2 años más hormonoterapia (incluyendo supresión ovárica e inhibidor de aromatasa para premenopáusicas) mejora la iDFS en pacientes con cáncer de mama RH+/HER2- con afectación ganglionar y alto riesgo de recurrencia. Sin embargo, la pregunta busca la estrategia *más* adecuada, y ribociclib (NATALEE) tiene una indicación más amplia que incluye pacientes N+ o N0 de alto riesgo, mientras que monarchE se enfoca en N+ de alto riesgo. Ambas son opciones válidas en Recursos óptimos, pero se ha seleccionado ribociclib como la respuesta correcta para este caso específico, dado que NATALEE incluyó pacientes con 1-3 ganglios positivos. La elección entre abemaciclib y ribociclib puede depender de factores adicionales como el perfil de toxicidad o preferencias del paciente, pero ambas son terapias de primera línea en este contexto.
  * *Opción C (explicación) Antes:* Aunque el tamoxifeno es una opción de hormonoterapia para pacientes premenopáusicas, no es la estrategia más adecuada para una paciente de alto riesgo con cáncer de mama RH+/HER2-. Para pacientes premenopáusicas de alto riesgo, la combinación de supresión ovárica con un inhibidor de aromatasa es superior al tamoxifeno solo, y la adición de un inhibidor de CDK4/6 (como ribociclib) ha demostrado un beneficio significativo en la reducción del riesgo de recurrencia. Por lo tanto, el tamoxifeno en monoterapia es una opción subóptima en este contexto de acceso completo.
  * *Opción C (explicación) Después:* Aunque el tamoxifeno es una opción de hormonoterapia para pacientes premenopáusicas, no es la estrategia más adecuada para una paciente de alto riesgo con cáncer de mama RH+/HER2-. Para pacientes premenopáusicas de alto riesgo, la combinación de supresión ovárica con un inhibidor de aromatasa es superior al tamoxifeno solo, y la adición de un inhibidor de CDK4/6 (como ribociclib) ha demostrado un beneficio significativo en la reducción del riesgo de recurrencia. Por lo tanto, el tamoxifeno en monoterapia es una opción subóptima en este contexto de Recursos óptimos.
  * *Opción D (explicación) Antes:* Correcto. El estudio NATALEE demostró que la adición de ribociclib a la terapia endocrina por 3 años reduce significativamente el riesgo de recurrencia invasiva (HR 0.75; IC 95% 0.62 a 0.91; P=0.003), siendo una opción recomendada en acceso completo.
  * *Opción D (explicación) Después:* Correcto. El estudio NATALEE demostró que la adición de ribociclib a la terapia endocrina por 3 años reduce significativamente el riesgo de recurrencia invasiva (HR 0.75; IC 95% 0.62 a 0.91; P=0.003), siendo una opción recomendada en Recursos óptimos.

### 5.66 [`3deb1e1d`] Terapia dirigida de segunda línea en enfermedad RH+/HER2− con alteración en la vía AKT

- **ID:** `3deb1e1d-e1bd-4ea8-a581-1a80efd4ffb3` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Capivasertib (400 mg cada 12 horas VO, 4 días de tratamiento y 3 días de descanso) en combinación con fulvestrant (500 mg IM)
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Acceso completo. Una paciente de 56 años, posmenopáusica, con cáncer de mama metastásico RH+/HER2- (RE 90%, RP 60%, HER2 negativo IHC 1+, Ki-67 10%), presenta progresión de enfermedad ósea y hepática tras 18 meses de respuesta a letrozol más palbociclib en primera línea. La biopsia líquida mediante secuenciación de nueva generación (NGS) en ctDNA detecta una mutación patogénica activadora en AKT1 (E17K), sin alteraciones en ESR1 ni PIK3CA. La paciente mantiene ECOG 1 y analítica general adecuada. Se evalúa la terapia dirigida de segunda línea en un entorno con acceso completo.
  * *Después:* Contexto: Recursos óptimos. Una paciente de 56 años, posmenopáusica, con cáncer de mama metastásico RH+/HER2- (RE 90%, RP 60%, HER2 negativo IHC 1+, Ki-67 10%), presenta progresión de enfermedad ósea y hepática tras 18 meses de respuesta a letrozol más palbociclib en primera línea. La biopsia líquida mediante secuenciación de nueva generación (NGS) en ctDNA detecta una mutación patogénica activadora en AKT1 (E17K), sin alteraciones en ESR1 ni PIK3CA. La paciente mantiene ECOG 1 y analítica general adecuada. Se evalúa la terapia dirigida de segunda línea en un entorno con Recursos óptimos.
* **Justificación (`rationale`):**
  * *Antes:* En el estudio de fase 3 CAPItello-291, la adición del inhibidor selectivo de AKT capivasertib a fulvestrant mejoró significativamente la supervivencia libre de progresión frente a placebo más fulvestr...
  * *Después:* En el estudio de fase 3 CAPItello-291, la adición del inhibidor selectivo de AKT capivasertib a fulvestrant mejoró significativamente la supervivencia libre de progresión frente a placebo más fulvestr...

### 5.67 [`d116f196`] Disfunción ventricular asintomática por trastuzumab y reinicio tras normalización en recursos óptimos

- **ID:** `d116f196-e675-40c9-995a-0f1cee159fd2` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Reiniciar trastuzumab adyuvante con monitoreo ecocardiográfico estrecho cada 6 a 8 semanas, manteniendo la medicación cardioprotectora.
- **Fármacos / pruebas que usa la opción correcta:** Trastuzumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 56 años con carcinoma de mama HER2+ pT2 pN1a M0 recibe trastuzumab adyuvante tras completar 4 ciclos de doxorrubicina más ciclofosfamida (AC) seguidos de paclitaxel. La fracción de eyección del ventrículo izquierdo (FEVI) basal era del 64 %. En el ecocardiograma de control a los 6 meses de trastuzumab, la paciente se encuentra completamente asintomática (clase funcional NYHA I), pero la FEVI desciende al 46 % (caída absoluta de 18 puntos porcentuales respecto al valor basal y por debajo del límite institucional del 50 %). Se suspende temporalmente el trastuzumab y se inicia enalapril y carvedilol por cardio-oncología. Cuatro semanas después, un ecocardiograma de control muestra recuperación de la FEVI al 54 %. Contexto: Acceso completo.
  * *Después:* Mujer de 56 años con carcinoma de mama HER2+ pT2 pN1a M0 recibe trastuzumab adyuvante tras completar 4 ciclos de doxorrubicina más ciclofosfamida (AC) seguidos de paclitaxel. La fracción de eyección del ventrículo izquierdo (FEVI) basal era del 64 %. En el ecocardiograma de control a los 6 meses de trastuzumab, la paciente se encuentra completamente asintomática (clase funcional NYHA I), pero la FEVI desciende al 46 % (caída absoluta de 18 puntos porcentuales respecto al valor basal y por debajo del límite institucional del 50 %). Se suspende temporalmente el trastuzumab y se inicia enalapril y carvedilol por cardio-oncología. Cuatro semanas después, un ecocardiograma de control muestra recuperación de la FEVI al 54 %. Contexto: Recursos óptimos.

### 5.68 [`1533e90d`] HER2+ con ganglios positivos operada de entrada

- **ID:** `1533e90d-f7f3-405e-a562-161500b72776` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción C):** Quimioterapia con antraciclina y taxano, con trastuzumab y pertuzumab por 1 año.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab, Pertuzumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 51 años operada de entrada (mastectomía y disección axilar) por carcinoma ductal infiltrante de 3,0 cm con 5 ganglios positivos de 14 (pT2 pN2a M0). HER2 3+ por inmunohistoquímica, RE 0 %, RP 0 %, Ki-67 35 %. FEVI 63 %, sin comorbilidades. Contexto: Acceso completo; todas las terapias recomendadas por guías están disponibles.
  * *Después:* Mujer de 51 años operada de entrada (mastectomía y disección axilar) por carcinoma ductal infiltrante de 3,0 cm con 5 ganglios positivos de 14 (pT2 pN2a M0). HER2 3+ por inmunohistoquímica, RE 0 %, RP 0 %, Ki-67 35 %. FEVI 63 %, sin comorbilidades. Contexto: Recursos óptimos.

### 5.69 [`20c68dbe`] Posmenopáusica pT1c pN0 con Recurrence Score intermedio (RS 18): omisión de quimioterapia

- **ID:** `20c68dbe-7c07-4a48-ab66-1f903ad192ce` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Hormonoterapia adyuvante exclusiva con un inhibidor de aromatasa (letrozol o anastrozol) por 5 años, omitiendo la quimioterapia.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Oncotype DX / Firma genómica
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 62 años posmenopáusica consulta tras cuadrantectomía y biopsia de ganglio centinela por carcinoma ductal infiltrante de 1.6 cm, grado 2, con márgenes negativos y ganglio centinela libre de metástasis (pT1c pN0 M0). Receptores de estrógeno 90 %, receptores de progesterona 70 %, HER2 negativo (IHC 1+) e Ki-67 12 %. Se solicitó plataforma multigénica Oncotype DX que reporta un Recurrence Score (RS) de 18. FEVI basal del 64 %. Contexto: Acceso completo.
  * *Después:* Mujer de 62 años posmenopáusica consulta tras cuadrantectomía y biopsia de ganglio centinela por carcinoma ductal infiltrante de 1.6 cm, grado 2, con márgenes negativos y ganglio centinela libre de metástasis (pT1c pN0 M0). Receptores de estrógeno 90 %, receptores de progesterona 70 %, HER2 negativo (IHC 1+) e Ki-67 12 %. Se solicitó plataforma multigénica Oncotype DX que reporta un Recurrence Score (RS) de 18. FEVI basal del 64 %. Contexto: Recursos óptimos.

### 5.70 [`fa254f53`] Manejo adyuvante de enfermedad residual de alto riesgo tras neoadyuvancia

- **ID:** `fa254f53-9ab8-4284-936f-7beb74c9b3f4` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción C):** Trastuzumab deruxtecan (T-DXd) 5.4 mg/kg IV cada 3 semanas por 14 ciclos en combinación con un inhibidor de aromatasa.
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Trastuzumab, Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente femenina de 55 años, posmenopáusica, con diagnóstico inicial de carcinoma ductal infiltrante en mama derecha cT2 cN1 M0 (tumores de 3.2 cm, 1 adenopatía axilar). Biopsia inicial: RE 85%, RP 45%, HER2 3+, Ki-67 35%. Recibió tratamiento neoadyuvante completo con 6 ciclos de TCHP (docetaxel, carboplatino, trastuzumab, pertuzumab) logrando respuesta parcial clínica. Posteriormente fue sometida a mastectomía radical modificada derecha. El estudio anatomopatológico mostró enfermedad residual invasiva de 1.4 cm en mama con 2 ganglios axilares con macrometástasis de un total de 14 aislados (ypT1c ypN1a). La FEVI postoperatoria es del 61%. Contexto: Acceso completo.
  * *Después:* Paciente femenina de 55 años, posmenopáusica, con diagnóstico inicial de carcinoma ductal infiltrante en mama derecha cT2 cN1 M0 (tumores de 3.2 cm, 1 adenopatía axilar). Biopsia inicial: RE 85%, RP 45%, HER2 3+, Ki-67 35%. Recibió tratamiento neoadyuvante completo con 6 ciclos de TCHP (docetaxel, carboplatino, trastuzumab, pertuzumab) logrando respuesta parcial clínica. Posteriormente fue sometida a mastectomía radical modificada derecha. El estudio anatomopatológico mostró enfermedad residual invasiva de 1.4 cm en mama con 2 ganglios axilares con macrometástasis de un total de 14 aislados (ypT1c ypN1a). La FEVI postoperatoria es del 61%. Contexto: Recursos óptimos.
* **Justificación (`rationale`):**
  * *Antes:* En el manejo de la enfermedad residual invasiva HER2+ tras neoadyuvancia, el ensayo KATHERINE (DOI: 10.1056/nejmoa1814017) demostró que T-DM1 reduce significativamente el riesgo de recurrencia invasiv...
  * *Después:* En el manejo de la enfermedad residual invasiva HER2+ tras neoadyuvancia, el ensayo KATHERINE (DOI: 10.1056/nejmoa1814017) demostró que T-DM1 reduce significativamente el riesgo de recurrencia invasiv...
* **Opciones y explicaciones:**
  * *Opción B (explicación) Antes:* Si bien T-DM1 demostró una reducción del 50% en el riesgo de recurrencia invasiva o muerte frente a trastuzumab en KATHERINE (HR 0.50; IC 95%: 0.39–0.64; p < 0.001), en el subgrupo de alto riesgo (ypN+) de acceso completo, el estudio DESTINY-Breast05 ha establecido la preferencia por T-DXd sobre T-DM1.
  * *Opción B (explicación) Después:* Si bien T-DM1 demostró una reducción del 50% en el riesgo de recurrencia invasiva o muerte frente a trastuzumab en KATHERINE (HR 0.50; IC 95%: 0.39–0.64; p < 0.001), en el subgrupo de alto riesgo (ypN+) de Recursos óptimos, el estudio DESTINY-Breast05 ha establecido la preferencia por T-DXd sobre T-DM1.
  * *Opción C (explicación) Antes:* En acceso completo, para pacientes con cáncer de mama HER2+ que presentan enfermedad residual invasiva de alto riesgo tras neoadyuvancia (definido por afectación ganglionar persitente ypN1-3 o cT4/N2-3 inicial), el ensayo DESTINY-Breast05 posiciona a T-DXd como el estándar preferido frente a T-DM1, acompañado de hormonoterapia adyuvante con un inhibidor de aromatasa en tumores RE+.
  * *Opción C (explicación) Después:* En Recursos óptimos, para pacientes con cáncer de mama HER2+ que presentan enfermedad residual invasiva de alto riesgo tras neoadyuvancia (definido por afectación ganglionar persitente ypN1-3 o cT4/N2-3 inicial), el ensayo DESTINY-Breast05 posiciona a T-DXd como el estándar preferido frente a T-DM1, acompañado de hormonoterapia adyuvante con un inhibidor de aromatasa en tumores RE+.

### 5.71 [`eb9bc1ce`] Selección de hormonoterapia y protección ósea en posmenopáusica con osteopenia en hospital esencial (recursos limitados)

- **ID:** `eb9bc1ce-b229-4c29-a7f8-6408189c6422` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `3` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción D):** Anastrozol por 5 años más ácido zoledrónico adyuvante por 3 años.
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Ácido zoledrónico
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos limitados). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Opciones y explicaciones:**
  * *Opción E (explicación) Antes:* Aunque denosumab es un agente eficaz para la salud ósea, no está explícitamente listado como disponible en un contexto de recursos limitados en la tabla de Tiers proporcionada, mientras que el ácido zoledrónico sí lo está. Por lo tanto, esta opción no sería la más apropiada en este escenario de recursos limitados.
  * *Opción E (explicación) Después:* Aunque denosumab es un agente eficaz para la salud ósea, no está explícitamente listado como disponible en un contexto de recursos limitados en la tabla de entornos de recursos proporcionada, mientras que el ácido zoledrónico sí lo está. Por lo tanto, esta opción no sería la más apropiada en este escenario de recursos limitados.

### 5.72 [`8898a18c`] Carcinoma de mama HER2+ HR+ con alto riesgo de recaída post-adyuvancia

- **ID:** `8898a18c-0c42-4447-8aa2-991ed3c65993` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 5
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Iniciar Neratinib oral 240 mg al día durante 1 año, asegurando profilaxis loperamida para la diarrea
- **Fármacos / pruebas que usa la opción correcta:** Trastuzumab, Neratinib
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 41 años, premenopáusica. Fue diagnosticada hace 14 meses de carcinoma ductal infiltrante de mama izquierda cT3 cN2 M0, RE 70%, RP 30%, HER2 3+. Recibió quimioterapia adyuvante con Doxorrubicina/Ciclofosfamida seguidos de Paclitaxel + Trastuzumab, y posteriormente completó 1 año de Trastuzumab adyuvante (18 ciclos en total). Se encuentra libre de enfermedad, en amenorrea iatrogénica recibiendo Goserelina más Letrozol. Dada la alta carga tumoral inicial (estadio III, ganglios N2+), se plantea la extensión de la terapia anti-HER2 en Acceso completo. Su FEVI actual es 62%. Contexto: Acceso completo.
  * *Después:* Paciente de 41 años, premenopáusica. Fue diagnosticada hace 14 meses de carcinoma ductal infiltrante de mama izquierda cT3 cN2 M0, RE 70%, RP 30%, HER2 3+. Recibió quimioterapia adyuvante con Doxorrubicina/Ciclofosfamida seguidos de Paclitaxel + Trastuzumab, y posteriormente completó 1 año de Trastuzumab adyuvante (18 ciclos en total). Se encuentra libre de enfermedad, en amenorrea iatrogénica recibiendo Goserelina más Letrozol. Dada la alta carga tumoral inicial (estadio III, ganglios N2+), se plantea la extensión de la terapia anti-HER2 en Recursos óptimos. Su FEVI actual es 62%. Contexto: Recursos óptimos.

### 5.73 [`359e7d12`] Enfermedad residual en HER2+ con receptores hormonales positivos

- **ID:** `359e7d12-c60b-4374-beff-1f1190c410ed` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción C):** T-DM1 por 14 ciclos junto con un inhibidor de aromatasa.
- **Fármacos / pruebas que usa la opción correcta:** Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer posmenopáusica de 61 años con carcinoma ductal infiltrante cT2 cN0 M0, HER2 3+ por inmunohistoquímica, RE 90 %, RP 50 %. Recibió neoadyuvancia con taxano y trastuzumab y luego mastectomía: carcinoma residual de 1,8 cm (ypT1c) con ganglio centinela negativo (ypN0). FEVI 61 %. Contexto: Acceso completo.
  * *Después:* Mujer posmenopáusica de 61 años con carcinoma ductal infiltrante cT2 cN0 M0, HER2 3+ por inmunohistoquímica, RE 90 %, RP 50 %. Recibió neoadyuvancia con taxano y trastuzumab y luego mastectomía: carcinoma residual de 1,8 cm (ypT1c) con ganglio centinela negativo (ypN0). FEVI 61 %. Contexto: Recursos óptimos.

### 5.74 [`a886547f`] Adyuvancia en paciente de muy alto riesgo (5 ganglios positivos): abemaciclib 2 años (monarchE)

- **ID:** `a886547f-a106-4ba4-a340-bfc7cd4686f1` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Inhibidor de la aromatasa (letrozol o anastrozol) más abemaciclib (150 mg vía oral dos veces al día) por 2 años, continuando la hormonoterapia por al menos 5 años.
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Inhibidores de CDK4/6
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 55 años posmenopáusica tratada con mastectomía y vaciamiento axilar por carcinoma ductal de 3.2 cm con 5 de 14 ganglios axilares comprometidos (pT2 pN2a M0). Receptores de estrógeno 85 %, receptores de progesterona 70 %, HER2 negativo (IHC 1+), Ki-67 30 %. Completó quimioterapia adyuvante estándar con doxorrubicina-ciclofosfamida seguida de paclitaxel (AC-T) y radioterapia de pared torácica y ganglios. FEVI del 65 %. Contexto: Acceso completo.
  * *Después:* Mujer de 55 años posmenopáusica tratada con mastectomía y vaciamiento axilar por carcinoma ductal de 3.2 cm con 5 de 14 ganglios axilares comprometidos (pT2 pN2a M0). Receptores de estrógeno 85 %, receptores de progesterona 70 %, HER2 negativo (IHC 1+), Ki-67 30 %. Completó quimioterapia adyuvante estándar con doxorrubicina-ciclofosfamida seguida de paclitaxel (AC-T) y radioterapia de pared torácica y ganglios. FEVI del 65 %. Contexto: Recursos óptimos.

### 5.75 [`9c7773ec`] Tumor con receptores de estrógeno muy bajos (RE 5%): manejo neoadyuvante tipo triple negativo (ASCO #2/#9)

- **ID:** `9c7773ec-0b98-4940-b6a6-27fd6a8d4e8b` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Tratar el tumor con quimioterapia neoadyuvante intensiva tipo triple negativo (esquema basado en taxanos, carboplatino y antraciclinas ± inmunoterapia según KEYNOTE-522).
- **Fármacos / pruebas que usa la opción correcta:** IHC: RE, RP, HER2, Ki-67, Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Pembrolizumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 42 años premenopáusica consulta por nódulo palpable en mama derecha de 3.5 cm con adenopatía axilar móvil confirmada histológicamente (cT2 cN1 M0). La biopsia tumoral demuestra carcinoma invasivo pobremente diferenciado (grado 3), receptores de estrógeno débilmente positivos en el 5 % de las células tumorales (RE bajo), receptores de progesterona 0 %, HER2 negativo (IHC 0) e Ki-67 75 %. Contexto: Acceso completo.
  * *Después:* Mujer de 42 años premenopáusica consulta por nódulo palpable en mama derecha de 3.5 cm con adenopatía axilar móvil confirmada histológicamente (cT2 cN1 M0). La biopsia tumoral demuestra carcinoma invasivo pobremente diferenciado (grado 3), receptores de estrógeno débilmente positivos en el 5 % de las células tumorales (RE bajo), receptores de progesterona 0 %, HER2 negativo (IHC 0) e Ki-67 75 %. Contexto: Recursos óptimos.

### 5.76 [`e7f4d1c1`] HER2+ operable estadio IIA: indicación de neoadyuvancia con doble bloqueo

- **ID:** `e7f4d1c1-5952-40bb-b17d-ddd1941d7e9e` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción D):** Quimioterapia neoadyuvante con doble bloqueo anti-HER2 (régimen TCHP: docetaxel, carboplatino, trastuzumab y pertuzumab) por 6 ciclos antes de la cirugía.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 46 años premenopáusica, sin comorbilidades (ECOG 0, FEVI 64 %), consulta tras biopsia con aguja gruesa de nódulo en mama derecha de 2.6 cm y axila clínicamente negativa, confirmada ecográficamente (cT2 cN0 M0). El informe anatomopatológico e inmunohistoquímico demuestra carcinoma ductal infiltrante grado 3, receptores de estrógeno 0 %, receptores de progesterona 0 %, Ki-67 60 % y sobreexpresión de HER2 (IHC 3+). La paciente desea cirugía conservadora y consulta sobre la secuencia terapéutica recomendada. Contexto: Acceso completo.
  * *Después:* Mujer de 46 años premenopáusica, sin comorbilidades (ECOG 0, FEVI 64 %), consulta tras biopsia con aguja gruesa de nódulo en mama derecha de 2.6 cm y axila clínicamente negativa, confirmada ecográficamente (cT2 cN0 M0). El informe anatomopatológico e inmunohistoquímico demuestra carcinoma ductal infiltrante grado 3, receptores de estrógeno 0 %, receptores de progesterona 0 %, Ki-67 60 % y sobreexpresión de HER2 (IHC 3+). La paciente desea cirugía conservadora y consulta sobre la secuencia terapéutica recomendada. Contexto: Recursos óptimos.

### 5.77 [`b3af8e27`] HER2+ con respuesta patológica completa

- **ID:** `b3af8e27-e485-4d51-b1e7-bd041c923ded` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Completar hasta 1 año de bloqueo anti-HER2 con trastuzumab y pertuzumab.
- **Fármacos / pruebas que usa la opción correcta:** Trastuzumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer premenopáusica de 39 años con carcinoma ductal infiltrante cT2 cN1 M0, HER2 3+ por inmunohistoquímica, RE 0 %, RP 0 %. Recibió 6 ciclos de docetaxel, carboplatino, trastuzumab y pertuzumab, seguidos de cuadrantectomía con disección axilar. La pieza no muestra carcinoma invasivo residual en mama ni en ganglios (ypT0 ypN0). FEVI 64 %. Contexto: Acceso completo.
  * *Después:* Mujer premenopáusica de 39 años con carcinoma ductal infiltrante cT2 cN1 M0, HER2 3+ por inmunohistoquímica, RE 0 %, RP 0 %. Recibió 6 ciclos de docetaxel, carboplatino, trastuzumab y pertuzumab, seguidos de cuadrantectomía con disección axilar. La pieza no muestra carcinoma invasivo residual en mama ni en ganglios (ypT0 ypN0). FEVI 64 %. Contexto: Recursos óptimos.

### 5.78 [`717ab4a0`] Manejo adyuvante con abemaciclib en cáncer de mama RH+/HER2- de alto riesgo en premenopáusica

- **ID:** `717ab4a0-d9ca-4672-bdcf-80fab31a08fd` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción C):** Iniciar abemaciclib 150 mg dos veces al día por 2 años, en combinación con tamoxifeno y supresión ovárica con goserelina.
- **Fármacos / pruebas que usa la opción correcta:** IHC: RE, RP, HER2, Ki-67, Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Agonistas de GnRH (goserelina, leuprolida), Inhibidores de CDK4/6
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Una paciente de 45 años, premenopáusica, consulta tras completar quimioterapia adyuvante con doxorrubicina/ciclofosfamida seguida de paclitaxel semanal, y cirugía radical modificada por carcinoma ductal invasivo de mama derecha. La evaluación patológica final confirma enfermedad residual con afectación ganglionar significativa. La paciente se encuentra en buen estado general (ECOG 0). Contexto: Acceso completo.
  * *Después:* Una paciente de 45 años, premenopáusica, consulta tras completar quimioterapia adyuvante con doxorrubicina/ciclofosfamida seguida de paclitaxel semanal, y cirugía radical modificada por carcinoma ductal invasivo de mama derecha. La evaluación patológica final confirma enfermedad residual con afectación ganglionar significativa. La paciente se encuentra en buen estado general (ECOG 0). Contexto: Recursos óptimos.

### 5.79 [`4a11f78a`] Adición de ácido zoledrónico adyuvante en posmenopáusica con cáncer de mama RH+/HER2- y osteopenia

- **ID:** `4a11f78a-68b5-4889-a971-799edd26de27` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Iniciar ácido zoledrónico 4 mg IV cada 6 meses por 3-5 años, en combinación con letrozol.
- **Fármacos / pruebas que usa la opción correcta:** Ácido zoledrónico
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Una paciente de 65 años, posmenopáusica, ha completado quimioterapia adyuvante con doxorrubicina/ciclofosfamida y paclitaxel, y se encuentra en tratamiento con letrozol por un carcinoma ductal invasivo de mama derecha. La patología final mostró un tumor de 2.8 cm con 3 ganglios axilares positivos. Una densitometría ósea reciente revela osteopenia (T-score -1.8 en columna lumbar). Contexto: Acceso completo.
  * *Después:* Una paciente de 65 años, posmenopáusica, ha completado quimioterapia adyuvante con doxorrubicina/ciclofosfamida y paclitaxel, y se encuentra en tratamiento con letrozol por un carcinoma ductal invasivo de mama derecha. La patología final mostró un tumor de 2.8 cm con 3 ganglios axilares positivos. Una densitometría ósea reciente revela osteopenia (T-score -1.8 en columna lumbar). Contexto: Recursos óptimos.

### 5.80 [`79fabe9f`] Manejo adyuvante con abemaciclib y supresión ovárica en cáncer de mama RH+/HER2- estadio IIIA premenopáusica

- **ID:** `79fabe9f-16e0-4f65-8d28-f85d9926908a` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción D):** Goserelina por 5 años más exemestano por 5 años, y abemaciclib por 2 años.
- **Fármacos / pruebas que usa la opción correcta:** IHC: RE, RP, HER2, Ki-67, Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Agonistas de GnRH (goserelina, leuprolida), Inhibidores de CDK4/6
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Acceso completo. Una paciente de 48 años, premenopáusica, ha completado quimioterapia adyuvante con doxorrubicina/ciclofosfamida seguida de paclitaxel tras una tumorectomía y linfadenectomía axilar. La patología final mostró un carcinoma ductal invasivo de 3.5 cm con 5 de 15 ganglios axilares positivos. La paciente no tiene comorbilidades significativas (ECOG 0) y se encuentra libre de enfermedad a distancia. Se presenta para definir la estrategia de hormonoterapia adyuvante.
  * *Después:* Contexto: Recursos óptimos. Una paciente de 48 años, premenopáusica, ha completado quimioterapia adyuvante con doxorrubicina/ciclofosfamida seguida de paclitaxel tras una tumorectomía y linfadenectomía axilar. La patología final mostró un carcinoma ductal invasivo de 3.5 cm con 5 de 15 ganglios axilares positivos. La paciente no tiene comorbilidades significativas (ECOG 0) y se encuentra libre de enfermedad a distancia. Se presenta para definir la estrategia de hormonoterapia adyuvante.
* **Justificación (`rationale`):**
  * *Antes:* La paciente presenta un cáncer de mama RH+/HER2- de muy alto riesgo, con 5 ganglios positivos y un Ki-67 del 35%, en una mujer premenopáusica. En este escenario, la supresión ovárica es fundamental, y...
  * *Después:* La paciente presenta un cáncer de mama RH+/HER2- de muy alto riesgo, con 5 ganglios positivos y un Ki-67 del 35%, en una mujer premenopáusica. En este escenario, la supresión ovárica es fundamental, y...
* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* Esta es una opción plausible y también un estándar de cuidado en acceso completo para pacientes de alto riesgo. El ensayo NATALEE (DOI: 10.1056/nejmoa2305488) demostró que ribociclib por 3 años más hormonoterapia mejora la iDFS en pacientes con cáncer de mama temprano RH+/HER2- en estadios II o III, incluyendo premenopáusicas con supresión ovárica. Sin embargo, el ensayo monarchE (abemaciclib) se centró específicamente en pacientes con afectación ganglionar y alto riesgo, lo que se alinea muy bien con el perfil de esta paciente (pN2a). Ambas son opciones válidas en acceso completo, pero se ha seleccionado abemaciclib como la respuesta correcta para este caso específico debido a la alta carga ganglionar (pN2a) que se ajusta a los criterios de alto riesgo de monarchE. La elección entre abemaciclib y ribociclib puede depender de factores adicionales como el perfil de toxicidad o preferencias del paciente.
  * *Opción A (explicación) Después:* Esta es una opción plausible y también un estándar de cuidado en Recursos óptimos para pacientes de alto riesgo. El ensayo NATALEE (DOI: 10.1056/nejmoa2305488) demostró que ribociclib por 3 años más hormonoterapia mejora la iDFS en pacientes con cáncer de mama temprano RH+/HER2- en estadios II o III, incluyendo premenopáusicas con supresión ovárica. Sin embargo, el ensayo monarchE (abemaciclib) se centró específicamente en pacientes con afectación ganglionar y alto riesgo, lo que se alinea muy bien con el perfil de esta paciente (pN2a). Ambas son opciones válidas en Recursos óptimos, pero se ha seleccionado abemaciclib como la respuesta correcta para este caso específico debido a la alta carga ganglionar (pN2a) que se ajusta a los criterios de alto riesgo de monarchE. La elección entre abemaciclib y ribociclib puede depender de factores adicionales como el perfil de toxicidad o preferencias del paciente.
  * *Opción C (explicación) Antes:* Aunque la combinación de supresión ovárica (goserelina) con un inhibidor de aromatasa (exemestano) es una estrategia adecuada para pacientes premenopáusicas de alto riesgo, esta opción es incompleta. La paciente tiene un riesgo muy elevado de recurrencia (5 ganglios positivos, Ki-67 35%), lo que justifica la adición de un inhibidor de CDK4/6 como abemaciclib, según la evidencia del ensayo monarchE, para maximizar el beneficio adyuvante en un contexto de acceso completo.
  * *Opción C (explicación) Después:* Aunque la combinación de supresión ovárica (goserelina) con un inhibidor de aromatasa (exemestano) es una estrategia adecuada para pacientes premenopáusicas de alto riesgo, esta opción es incompleta. La paciente tiene un riesgo muy elevado de recurrencia (5 ganglios positivos, Ki-67 35%), lo que justifica la adición de un inhibidor de CDK4/6 como abemaciclib, según la evidencia del ensayo monarchE, para maximizar el beneficio adyuvante en un contexto de Recursos óptimos.
  * *Opción D (explicación) Antes:* Esta es la estrategia más adecuada. La paciente es premenopáusica con cáncer de mama RH+/HER2- de muy alto riesgo (estadio IIIA, pN2a, Ki-67 35%). Las guías recomiendan la supresión ovárica (goserelina) junto con un inhibidor de aromatasa (exemestano) en este perfil de riesgo, basándose en ensayos como SOFT/TEXT (DOI: 10.1056/nejmoa1404037). Además, el ensayo monarchE (DOI: 10.1200/jco.20.02514) demostró que la adición de abemaciclib por 2 años a la hormonoterapia (incluyendo la combinación con supresión ovárica e inhibidor de aromatasa) mejora significativamente la supervivencia libre de enfermedad invasiva (iDFS) en pacientes con cáncer de mama RH+/HER2- con afectación ganglionar y alto riesgo de recurrencia. Esta combinación representa el estándar de cuidado en un contexto de acceso completo.
  * *Opción D (explicación) Después:* Esta es la estrategia más adecuada. La paciente es premenopáusica con cáncer de mama RH+/HER2- de muy alto riesgo (estadio IIIA, pN2a, Ki-67 35%). Las guías recomiendan la supresión ovárica (goserelina) junto con un inhibidor de aromatasa (exemestano) en este perfil de riesgo, basándose en ensayos como SOFT/TEXT (DOI: 10.1056/nejmoa1404037). Además, el ensayo monarchE (DOI: 10.1200/jco.20.02514) demostró que la adición de abemaciclib por 2 años a la hormonoterapia (incluyendo la combinación con supresión ovárica e inhibidor de aromatasa) mejora significativamente la supervivencia libre de enfermedad invasiva (iDFS) en pacientes con cáncer de mama RH+/HER2- con afectación ganglionar y alto riesgo de recurrencia. Esta combinación representa el estándar de cuidado en un contexto de Recursos óptimos.
  * *Opción E (explicación) Antes:* El tamoxifeno en monoterapia es insuficiente para una paciente premenopáusica con cáncer de mama RH+/HER2- de alto riesgo (estadio IIIA con 5 ganglios positivos y Ki-67 del 35%). En este escenario, la supresión ovárica combinada con un inhibidor de aromatasa o tamoxifeno, y la adición de un inhibidor de CDK4/6, han demostrado ser superiores para reducir el riesgo de recurrencia. La hormonoterapia sola es subóptima en un contexto de acceso completo.
  * *Opción E (explicación) Después:* El tamoxifeno en monoterapia es insuficiente para una paciente premenopáusica con cáncer de mama RH+/HER2- de alto riesgo (estadio IIIA con 5 ganglios positivos y Ki-67 del 35%). En este escenario, la supresión ovárica combinada con un inhibidor de aromatasa o tamoxifeno, y la adición de un inhibidor de CDK4/6, han demostrado ser superiores para reducir el riesgo de recurrencia. La hormonoterapia sola es subóptima en un contexto de Recursos óptimos.

### 5.81 [`057d77e9`] Caída de la FEVI durante el bloqueo anti-HER2 adyuvante

- **ID:** `057d77e9-f234-42b0-89eb-3ef2773df34e` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Suspender temporalmente el bloqueo anti-HER2, iniciar cardioprotección con la valoración de cardiología y repetir la FEVI en 3 a 4 semanas.
- **Fármacos / pruebas que usa la opción correcta:** Manejo clínico estándar / soporte sintomático
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 57 años con carcinoma de mama HER2+ pT2 pN1a, en el cuarto mes de trastuzumab con pertuzumab adyuvantes tras completar la quimioterapia. Asintomática. La FEVI bajó de 62 % (basal) a 47 % en el ecocardiograma de control. Presión arterial 128/80 mmHg. Contexto: Acceso completo.
  * *Después:* Mujer de 57 años con carcinoma de mama HER2+ pT2 pN1a, en el cuarto mes de trastuzumab con pertuzumab adyuvantes tras completar la quimioterapia. Asintomática. La FEVI bajó de 62 % (basal) a 47 % en el ecocardiograma de control. Presión arterial 128/80 mmHg. Contexto: Recursos óptimos.

### 5.82 [`134bf3dd`] Selección de esquema neoadyuvante sin antraciclinas (TCHP) en paciente con FEVI limítrofe

- **ID:** `134bf3dd-5adf-48e2-ae0b-d0d04e0fe8e1` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Régimen TCHP: docetaxel + carboplatino + trastuzumab + pertuzumab por 6 ciclos cada 3 semanas con soporte de G-CSF.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab, Pertuzumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 58 años posmenopáusica con hipertensión arterial controlada y antecedente familiar de miocardiopatía presenta carcinoma ductal infiltrante de mama derecha de 3.2 cm con ganglio axilar palpable móvil confirmado por PAAF (cT2 cN1 M0). Los biomarcadores informan RE 0 %, RP 0 %, HER2 3+ e Ki-67 55 %. El ecocardiograma basal informa una FEVI limítrofe del 52 % sin alteraciones de la motilidad segmentaria. Contexto: Acceso completo.
  * *Después:* Mujer de 58 años posmenopáusica con hipertensión arterial controlada y antecedente familiar de miocardiopatía presenta carcinoma ductal infiltrante de mama derecha de 3.2 cm con ganglio axilar palpable móvil confirmado por PAAF (cT2 cN1 M0). Los biomarcadores informan RE 0 %, RP 0 %, HER2 3+ e Ki-67 55 %. El ecocardiograma basal informa una FEVI limítrofe del 52 % sin alteraciones de la motilidad segmentaria. Contexto: Recursos óptimos.

### 5.83 [`67689024`] Premenopáusica de 44 años pT1c pN0 con RS 23: beneficio de quimioterapia y supresión ovárica

- **ID:** `67689024-ece7-485c-b28c-256e950befeb` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción D):** Discutir la adición de quimioterapia adyuvante (esquema TC por 4 ciclos) o una terapia endocrina intensificada con supresión de la función ovárica más inhibidor de aromatasa.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Agonistas de GnRH (goserelina, leuprolida), Oncotype DX / Firma genómica
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 44 años premenopáusica consulta tras cuadrantectomía y biopsia de ganglio centinela por carcinoma ductal infiltrante de 1.8 cm, grado 2, con ganglios negativos (pT1c pN0 M0). Inmunohistoquímica: RE 90 %, RP 80 %, HER2 negativo (IHC 1+), Ki-67 22 %. La plataforma Oncotype DX informa un Recurrence Score de 23. La paciente desea evaluar si la quimioterapia le aportará un beneficio real antes de iniciar la terapia endocrina. Contexto: Acceso completo.
  * *Después:* Mujer de 44 años premenopáusica consulta tras cuadrantectomía y biopsia de ganglio centinela por carcinoma ductal infiltrante de 1.8 cm, grado 2, con ganglios negativos (pT1c pN0 M0). Inmunohistoquímica: RE 90 %, RP 80 %, HER2 negativo (IHC 1+), Ki-67 22 %. La plataforma Oncotype DX informa un Recurrence Score de 23. La paciente desea evaluar si la quimioterapia le aportará un beneficio real antes de iniciar la terapia endocrina. Contexto: Recursos óptimos.

### 5.84 [`03a1b2c1`] Tercera línea metastásica tras progresión a T-DXd: triplete con tucatinib, trastuzumab y capecitabina

- **ID:** `03a1b2c1-5925-43c7-a81c-21d9623c057c` | **Escenario:** `her2-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Triplete consistente en tucatinib oral combinado con trastuzumab intravenoso/subcutáneo y capecitabina oral.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab, Tucatinib, Pertuzumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 52 años con cáncer de mama HER2 positivo metastásico tratada sucesivamente con docetaxel + trastuzumab + pertuzumab en primera línea (PFS 16 meses) y trastuzumab deruxtecan (T-DXd) en segunda línea (PFS 14 meses). Presenta progresión radiológica hepática y ósea sin metástasis en SNC. Mantiene buen estado funcional (ECOG 1) y función hematológica y renal normales. Contexto: Acceso completo.
  * *Después:* Mujer de 52 años con cáncer de mama HER2 positivo metastásico tratada sucesivamente con docetaxel + trastuzumab + pertuzumab en primera línea (PFS 16 meses) y trastuzumab deruxtecan (T-DXd) en segunda línea (PFS 14 meses). Presenta progresión radiológica hepática y ósea sin metástasis en SNC. Mantiene buen estado funcional (ECOG 1) y función hematológica y renal normales. Contexto: Recursos óptimos.

### 5.85 [`c9925ff2`] Adyuvancia extendida con neratinib en paciente de alto riesgo con receptores hormonales fuertemente positivos

- **ID:** `c9925ff2-e24f-4a16-9b21-486b0b0292ab` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Iniciar neratinib oral (240 mg al día) por 1 año, asociado a profilaxis obligatoria de diarrea con loperamida, manteniendo la hormonoterapia con supresión ovárica.
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Trastuzumab, Neratinib
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 43 años premenopáusica tratada inicialmente con AC-TH adyuvante por carcinoma de mama pT3 pN2a M0 (5 ganglios positivos), con receptores de estrógeno 95 %, receptores de progesterona 85 %, Ki-67 40 % y HER2 3+. Finalizó recientemente 1 año completo de trastuzumab intravenoso y continúa en tratamiento con goserelina y letrozol. Debido a su alto riesgo biológico y ganglionar de recaída tardía, consulta si existe alguna intervención sistémica adicional para reducir aún más el riesgo de metástasis a distancia. Contexto: Acceso completo.
  * *Después:* Mujer de 43 años premenopáusica tratada inicialmente con AC-TH adyuvante por carcinoma de mama pT3 pN2a M0 (5 ganglios positivos), con receptores de estrógeno 95 %, receptores de progesterona 85 %, Ki-67 40 % y HER2 3+. Finalizó recientemente 1 año completo de trastuzumab intravenoso y continúa en tratamiento con goserelina y letrozol. Debido a su alto riesgo biológico y ganglionar de recaída tardía, consulta si existe alguna intervención sistémica adicional para reducir aún más el riesgo de metástasis a distancia. Contexto: Recursos óptimos.

### 5.86 [`b4764ce9`] Selección de régimen adyuvante sin antraciclinas con doble bloqueo (TCHP) en paciente con riesgo cardíaco y ganglios positivos en recursos óptimos

- **ID:** `b4764ce9-c3e3-4f4a-9c31-bd55a80d3db5` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 5
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Indicar docetaxel, carboplatino, trastuzumab y pertuzumab (TCHP) por 6 ciclos, completando 1 año de trastuzumab y pertuzumab.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab, Pertuzumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 63 años con carcinoma ductal infiltrante HER2+ de 2.5 cm con 2 ganglios axilares macrometastásicos (pT2 pN1a M0). Tiene antecedentes de hipertensión arterial de larga data y dislipidemia; el ecocardiograma basal informa FEVI del 52 % (en el límite inferior normal). La paciente desea minimizar el riesgo de insuficiencia cardíaca. Se discuten las opciones de poliquimioterapia adyuvante combinada con bloqueo anti-HER2. Contexto: Acceso completo.
  * *Después:* Mujer de 63 años con carcinoma ductal infiltrante HER2+ de 2.5 cm con 2 ganglios axilares macrometastásicos (pT2 pN1a M0). Tiene antecedentes de hipertensión arterial de larga data y dislipidemia; el ecocardiograma basal informa FEVI del 52 % (en el límite inferior normal). La paciente desea minimizar el riesgo de insuficiencia cardíaca. Se discuten las opciones de poliquimioterapia adyuvante combinada con bloqueo anti-HER2. Contexto: Recursos óptimos.
* **Justificación (`rationale`):**
  * *Antes:* En pacientes con cáncer de mama HER2 positivo con ganglios axilares positivos (pN1a) en acceso completo, la adición de pertuzumab al tratamiento adyuvante demostró beneficio significativo en el ensayo...
  * *Después:* En pacientes con cáncer de mama HER2 positivo con ganglios axilares positivos (pN1a) en Recursos óptimos, la adición de pertuzumab al tratamiento adyuvante demostró beneficio significativo en el ensay...
* **Opciones y explicaciones:**
  * *Opción B (explicación) Antes:* Correcta. En pacientes con ganglios positivos en acceso completo, el ensayo de fase III APHINITY demostró beneficio significativo con doble bloqueo adyuvante (HR 0.77; IC 95 % 0.62–0.96; P=0.02). APHINITY permitió esquemas sin antraciclinas como TCHP, que en pacientes con FEVI limítrofe (52 %) previenen la cardiotoxicidad miocárdica de las antraciclinas sin sacrificar el control de recurrencias.
  * *Opción B (explicación) Después:* Correcta. En pacientes con ganglios positivos en Recursos óptimos, el ensayo de fase III APHINITY demostró beneficio significativo con doble bloqueo adyuvante (HR 0.77; IC 95 % 0.62–0.96; P=0.02). APHINITY permitió esquemas sin antraciclinas como TCHP, que en pacientes con FEVI limítrofe (52 %) previenen la cardiotoxicidad miocárdica de las antraciclinas sin sacrificar el control de recurrencias.
  * *Opción C (explicación) Antes:* Incorrecta. TCH sin pertuzumab es la opción de elección en entornos de recursos limitados con pago parcial, pero en un sistema de acceso completo la presencia de ganglios positivos (pN1a) exige intensificar con pertuzumab según los datos de APHINITY.
  * *Opción C (explicación) Después:* Incorrecta. TCH sin pertuzumab es la opción de elección en entornos de Recursos óptimos, pero en un sistema de Recursos óptimos la presencia de ganglios positivos (pN1a) exige intensificar con pertuzumab según los datos de APHINITY.

### 5.87 [`fca0b05c`] Cáncer HER2+ operado de entrada con ganglios positivos: adyuvancia con doble bloqueo en acceso completo

- **ID:** `fca0b05c-1e01-4eb5-8eb5-87b19df172bb` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción C):** Quimioterapia adyuvante con antraciclinas y taxanos asociada a doble bloqueo con trastuzumab y pertuzumab por 1 año, seguida de hormonoterapia con inhibidor de aromatasa.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Trastuzumab, Pertuzumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Título:**
  * *Antes:* `Cáncer HER2+ operado de entrada con ganglios positivos: adyuvancia con doble bloqueo en acceso completo`
  * *Después:* `Cáncer HER2+ operado de entrada con ganglios positivos: adyuvancia con doble bloqueo en Recursos óptimos`
* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 51 años posmenopáusica sometida a cuadrantectomía y biopsia de ganglio centinela que requirió vaciamiento axilar por hallazgo de macrometástasis. El informe anatomopatológico definitivo informa carcinoma ductal invasivo de 2.4 cm, grado 3, con 3 de 12 ganglios comprometidos (pT2 pN1a M0). Biopsia: RE 75 %, RP 65 %, Ki-67 35 %, HER2 positivo (IHC 3+). La paciente no recibió neoadyuvancia. FEVI basal del 65 %. Contexto: Acceso completo.
  * *Después:* Mujer de 51 años posmenopáusica sometida a cuadrantectomía y biopsia de ganglio centinela que requirió vaciamiento axilar por hallazgo de macrometástasis. El informe anatomopatológico definitivo informa carcinoma ductal invasivo de 2.4 cm, grado 3, con 3 de 12 ganglios comprometidos (pT2 pN1a M0). Biopsia: RE 75 %, RP 65 %, Ki-67 35 %, HER2 positivo (IHC 3+). La paciente no recibió neoadyuvancia. FEVI basal del 65 %. Contexto: Recursos óptimos.

### 5.88 [`9f16271b`] Respuesta patológica completa (pCR) tras TCHP neoadyuvante en paciente con ganglios positivos al diagnóstico

- **ID:** `9f16271b-3ec5-4928-9610-2d1536a0df06` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Continuar doble bloqueo anti-HER2 con trastuzumab y pertuzumab intravenoso o subcutáneo hasta completar 1 año de tratamiento total.
- **Fármacos / pruebas que usa la opción correcta:** Trastuzumab, Pertuzumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 49 años premenopáusica completó 6 ciclos de TCHP neoadyuvante por carcinoma de mama ductal infiltrante de 3.5 cm con ganglios positivos axilares (cT2 cN1 M0, RE 0 %, RP 0 %, HER2 3+). Se realiza cirugía conservadora y biopsia de ganglio centinela que confirman respuesta patológica completa en mama y axila: ypT0 ypN0 (0/3 ganglios). FEVI posquirúrgica es del 62 %. Contexto: Acceso completo.
  * *Después:* Mujer de 49 años premenopáusica completó 6 ciclos de TCHP neoadyuvante por carcinoma de mama ductal infiltrante de 3.5 cm con ganglios positivos axilares (cT2 cN1 M0, RE 0 %, RP 0 %, HER2 3+). Se realiza cirugía conservadora y biopsia de ganglio centinela que confirman respuesta patológica completa en mama y axila: ypT0 ypN0 (0/3 ganglios). FEVI posquirúrgica es del 62 %. Contexto: Recursos óptimos.

### 5.89 [`aaa8e584`] Cuarta línea HER2+ metastásica politratada: neratinib más capecitabina (NALA)

- **ID:** `aaa8e584-0c5d-4e25-86a6-97ccf98c2799` | **Escenario:** `her2-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Neratinib oral (240 mg una vez al día con profilaxis mandatoria con loperamida) combinado con capecitabina oral (750 mg/m2 dos veces al día, días 1-14 cada 21 días).
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Lapatinib, Neratinib
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 55 años con cáncer de mama metastásico HER2 positivo que ha recibido secuencialmente primera línea con docetaxel/trastuzumab/pertuzumab, segunda línea con trastuzumab deruxtecan y tercera línea con trastuzumab emtansina (T-DM1). Presenta nueva progresión hepática y ósea. Conserva ECOG 1 y desea recibir una opción activa. En el centro se cuenta con neratinib oral y capecitabina. Contexto: Acceso completo.
  * *Después:* Paciente de 55 años con cáncer de mama metastásico HER2 positivo que ha recibido secuencialmente primera línea con docetaxel/trastuzumab/pertuzumab, segunda línea con trastuzumab deruxtecan y tercera línea con trastuzumab emtansina (T-DM1). Presenta nueva progresión hepática y ósea. Conserva ECOG 1 y desea recibir una opción activa. En el centro se cuenta con neratinib oral y capecitabina. Contexto: Recursos óptimos.

### 5.90 [`58259834`] Optimización de vía de administración: uso de trastuzumab subcutáneo de dosis fija

- **ID:** `58259834-8da0-445b-a7f1-015f976ce7ce` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción D):** Administrar trastuzumab subcutáneo en dosis fija de 600 mg cada 3 semanas durante 2 a 5 minutos.
- **Fármacos / pruebas que usa la opción correcta:** Trastuzumab, Trastuzumab subcutáneo
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 48 años premenopáusica completó cirugía conservadora y 4 ciclos de quimioterapia adyuvante con docetaxel y ciclofosfamida con ganglio centinela negativo (pT1c pN0 M0, RE 80 %, RP 70 %, HER2 3+). Debe iniciar la fase de mantenimiento con trastuzumab hasta completar 1 año de tratamiento. La paciente trabaja a tiempo completo, tiene un acceso venoso periférico difícil tras la quimioterapia y solicita opciones que reduzcan el tiempo de estancia hospitalaria. FEVI del 65 %. Contexto: Acceso completo.
  * *Después:* Mujer de 48 años premenopáusica completó cirugía conservadora y 4 ciclos de quimioterapia adyuvante con docetaxel y ciclofosfamida con ganglio centinela negativo (pT1c pN0 M0, RE 80 %, RP 70 %, HER2 3+). Debe iniciar la fase de mantenimiento con trastuzumab hasta completar 1 año de tratamiento. La paciente trabaja a tiempo completo, tiene un acceso venoso periférico difícil tras la quimioterapia y solicita opciones que reduzcan el tiempo de estancia hospitalaria. FEVI del 65 %. Contexto: Recursos óptimos.

### 5.91 [`aa7b666b`] Manejo adyuvante de enfermedad residual invasiva post-neoadyuvancia en cáncer de mama HER2+ en recursos limitados

- **ID:** `aa7b666b-41d5-4c47-a9dc-d92fbc3f0443` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `3` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción A):** Completar trastuzumab IV biosimilar hasta cumplir 1 año total de tratamiento (18 ciclos en total)
- **Fármacos / pruebas que usa la opción correcta:** Trastuzumab, Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos limitados). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Justificación (`rationale`):**
  * *Antes:* En ausencia de anticuerpos conjugados como T-DM1 o T-DXd (no disponibles en recursos limitados), la recomendación internacional para pacientes con enfermedad residual invasiva tras neoadyuvancia es co...
  * *Después:* En ausencia de anticuerpos conjugados como T-DM1 o T-DXd (no disponibles en recursos limitados), la recomendación internacional para pacientes con enfermedad residual invasiva tras neoadyuvancia es co...
* **Opciones y explicaciones:**
  * *Opción B (explicación) Antes:* T-DXd es una terapia de alto costo no disponible en recursos limitados. Además, su rol en enfermedad residual de alto riesgo requiere contexto de acceso completo.
  * *Opción B (explicación) Después:* T-DXd es una terapia de alto costo no disponible en recursos limitados. Además, su rol en enfermedad residual de alto riesgo requiere contexto de Recursos óptimos.
  * *Opción D (explicación) Antes:* Aunque T-DM1 es el estándar de acceso completo basado en el ensayo KATHERINE (HR 0.50 para iDFS), T-DM1 no está disponible en la lista de medicamentos de recursos limitados.
  * *Opción D (explicación) Después:* Aunque T-DM1 es el estándar de Recursos óptimos basado en el ensayo KATHERINE (HR 0.50 para iDFS), T-DM1 no está disponible en la lista de medicamentos de recursos limitados.

### 5.92 [`f0279879`] Recaída metastásica tardía: conversión de HER2 negativo a HER2 positivo en la re-biopsia tisular

- **ID:** `f0279879-aed0-418c-a99c-02e95e2b20cf` | **Escenario:** `her2-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción C):** Tratar según la biología tumoral de la lesión metastásica reciente: iniciar primera línea anti-HER2 con docetaxel, trastuzumab y pertuzumab según el ensayo CLEOPATRA.
- **Fármacos / pruebas que usa la opción correcta:** IHC: RE, RP, HER2, Ki-67, Trastuzumab, Pertuzumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 64 años intervenida hace 6 años por adenocarcinoma mamario clasificado entonces como luminal A (RE 90 %, RP 75 %, HER2 negativo con IHC 1+, Ki-67 10 %). Completó 5 años de anastrozol adyuvante. Acude ahora por astenia y dolor costal. La tomografía computarizada revela múltiples lesiones hepáticas y nódulos pulmonares. Se realiza biopsia con aguja gruesa guiada por ecografía de una lesión hepática. El nuevo informe anatomopatológico confirma adenocarcinoma metastásico con RE 10 %, RP 0 % y sobreexpresión de HER2 con IHC 3+ (confirmado por FISH amplificado con ratio HER2/CEP17 de 4.2). Contexto: Acceso completo.
  * *Después:* Mujer de 64 años intervenida hace 6 años por adenocarcinoma mamario clasificado entonces como luminal A (RE 90 %, RP 75 %, HER2 negativo con IHC 1+, Ki-67 10 %). Completó 5 años de anastrozol adyuvante. Acude ahora por astenia y dolor costal. La tomografía computarizada revela múltiples lesiones hepáticas y nódulos pulmonares. Se realiza biopsia con aguja gruesa guiada por ecografía de una lesión hepática. El nuevo informe anatomopatológico confirma adenocarcinoma metastásico con RE 10 %, RP 0 % y sobreexpresión de HER2 con IHC 3+ (confirmado por FISH amplificado con ratio HER2/CEP17 de 4.2). Contexto: Recursos óptimos.

### 5.93 [`045ab04d`] Tratamiento neoadyuvante en cáncer de mama HER2+ estadio IIB

- **ID:** `045ab04d-3916-4bd1-9c2d-c0b71a88d897` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Terapia neoadyuvante sistémica con Docetaxel, Carboplatino, Trastuzumab y Pertuzumab (esquema TCHP) por 6 ciclos
- **Fármacos / pruebas que usa la opción correcta:** IHC: RE, RP, HER2, Ki-67, Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab, Pertuzumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 34 años, premenopáusica, sin comorbilidades, consulta por un nódulo palpable en mama derecha de 3 semanas de evolución. La mamografía y la ecografía muestran una masa de 3.2 cm sin microcalcificaciones ni adenopatías axilares sospechosas (cT2 cN0 M0). La biopsia con aguja gruesa confirma un carcinoma ductal infiltrante de alto grado, RE 0%, RP 0%, HER2 3+ por inmunohistoquímica y Ki-67 del 55%. La ecocardiografía pretratamiento reporta una fracción de eyección del ventrículo izquierdo (FEVI) del 65%. Contexto: Acceso completo.
  * *Después:* Paciente de 34 años, premenopáusica, sin comorbilidades, consulta por un nódulo palpable en mama derecha de 3 semanas de evolución. La mamografía y la ecografía muestran una masa de 3.2 cm sin microcalcificaciones ni adenopatías axilares sospechosas (cT2 cN0 M0). La biopsia con aguja gruesa confirma un carcinoma ductal infiltrante de alto grado, RE 0%, RP 0%, HER2 3+ por inmunohistoquímica y Ki-67 del 55%. La ecocardiografía pretratamiento reporta una fracción de eyección del ventrículo izquierdo (FEVI) del 65%. Contexto: Recursos óptimos.
* **Justificación (`rationale`):**
  * *Antes:* En el cáncer de mama HER2+ temprano estadio IIB (cT2 cN0), el estándar de atención sistémica en acceso completo es la terapia neoadyuvante combinada con quimioterapia y doble bloqueo anti-HER2 (Trastu...
  * *Después:* En el cáncer de mama HER2+ temprano estadio IIB (cT2 cN0), el estándar de atención sistémica en Recursos óptimos es la terapia neoadyuvante combinada con quimioterapia y doble bloqueo anti-HER2 (Trast...
* **Opciones y explicaciones:**
  * *Opción B (explicación) Antes:* Correcto. Para tumores cT2 cN0 HER2+ (biología HER2-enriquecida RE-/RP-), la terapia neoadyuvante combinada con quimioterapia y doble bloqueo anti-HER2 (trastuzumab + pertuzumab) es el estándar de atención recomendado por las guías NCCN y ESMO en el contexto de acceso completo. En el ensayo de fase II NeoSphere, la adición de pertuzumab a trastuzumab y docetaxel incrementó de forma estadísticamente significativa la tasa de pCR (45.8% vs 29.0%; p = 0.0141).
  * *Opción B (explicación) Después:* Correcto. Para tumores cT2 cN0 HER2+ (biología HER2-enriquecida RE-/RP-), la terapia neoadyuvante combinada con quimioterapia y doble bloqueo anti-HER2 (trastuzumab + pertuzumab) es el estándar de atención recomendado por las guías NCCN y ESMO en el contexto de Recursos óptimos. En el ensayo de fase II NeoSphere, la adición de pertuzumab a trastuzumab y docetaxel incrementó de forma estadísticamente significativa la tasa de pCR (45.8% vs 29.0%; p = 0.0141).

### 5.94 [`e60271bb`] Manejo de metástasis cerebrales activas en cáncer de mama HER2+ avanzado

- **ID:** `e60271bb-4a88-4ed5-b98d-44a47e0e5ea7` | **Escenario:** `her2-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Tucatinib combinado con trastuzumab y capecitabina por vía oral e intravenosa
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab, Tucatinib
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Acceso completo. Mujer de 52 años con antecedentes de carcinoma mamario metastásico HER2 positivo, con enfermedad sistémica extracraneal estable tras recibir regímenes previos. Consulta por cefalea persistente y episodios de mareo leve. La resonancia magnética cerebral de alta resolución evidencia tres lesiones metastásicas asintomáticas de pequeño tamaño en parénquima supratentorial, sin efecto de masa severo. Se reúne el comité multidisciplinario para definir el manejo sistémico preferente.
  * *Después:* Contexto: Recursos óptimos. Mujer de 52 años con antecedentes de carcinoma mamario metastásico HER2 positivo, con enfermedad sistémica extracraneal estable tras recibir regímenes previos. Consulta por cefalea persistente y episodios de mareo leve. La resonancia magnética cerebral de alta resolución evidencia tres lesiones metastásicas asintomáticas de pequeño tamaño en parénquima supratentorial, sin efecto de masa severo. Se reúne el comité multidisciplinario para definir el manejo sistémico preferente.
* **Justificación (`rationale`):**
  * *Antes:* Para pacientes con cáncer de mama HER2 positivo metastásico y presencia de metástasis cerebrales activas o progresivas tras tratamiento anti-HER2 previo, el régimen preferente en Acceso completo es tu...
  * *Después:* Para pacientes con cáncer de mama HER2 positivo metastásico y presencia de metástasis cerebrales activas o progresivas tras tratamiento anti-HER2 previo, el régimen preferente en Recursos óptimos es t...

### 5.95 [`e19c95a7`] Triplete con tucatinib, trastuzumab y capecitabina tras progresión a terapia anti-HER2 en acceso completo

- **ID:** `e19c95a7-5523-4a27-8ef0-97cbf446a609` | **Escenario:** `her2-metastasico` | **Estado:** `auto_verified` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Triplete consistente en tucatinib oral (300 mg cada 12 horas) en combinación con trastuzumab y capecitabina oral (1000 mg/m2 dos veces al día, días 1 a 14 cada 21 días).
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab, Tucatinib
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Título:**
  * *Antes:* `Triplete con tucatinib, trastuzumab y capecitabina tras progresión a terapia anti-HER2 en acceso completo`
  * *Después:* `Triplete con tucatinib, trastuzumab y capecitabina tras progresión a terapia anti-HER2 en Recursos óptimos`
* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 51 años con cáncer de mama metastásico HER2 positivo (IHC 3+, RE 0 %, RP 0 %) con metástasis pulmonares y óseas en progresión radiológica tras haber recibido tratamiento previo con taxano y doble bloqueo con trastuzumab y pertuzumab, seguido de progresión posterior. Es atendida en un centro oncológico de tercer nivel con cobertura farmacológica integral de inhibidores de tirosina quinasa y anticuerpos conjugados. Contexto: Acceso completo.
  * *Después:* Mujer de 51 años con cáncer de mama metastásico HER2 positivo (IHC 3+, RE 0 %, RP 0 %) con metástasis pulmonares y óseas en progresión radiológica tras haber recibido tratamiento previo con taxano y doble bloqueo con trastuzumab y pertuzumab, seguido de progresión posterior. Es atendida en un centro oncológico de tercer nivel con cobertura farmacológica integral de inhibidores de tirosina quinasa y anticuerpos conjugados. Contexto: Recursos óptimos.
* **Justificación (`rationale`):**
  * *Antes:* En el ensayo clínico de fase III HER2CLIMB (Murthy et al., N Engl J Med 2020), la adición del inhibidor tirosina quinasa altamente selectivo de HER2 tucatinib a la combinación de trastuzumab y capecit...
  * *Después:* En el ensayo clínico de fase III HER2CLIMB (Murthy et al., N Engl J Med 2020), la adición del inhibidor tirosina quinasa altamente selectivo de HER2 tucatinib a la combinación de trastuzumab y capecit...
* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* En el ensayo fase III HER2CLIMB, la adición de tucatinib a trastuzumab y capecitabina prolongó significativamente la supervivencia libre de progresión (mediana de 7.8 meses vs 5.6 meses; HR 0.54; IC 95 % 0.42 a 0.71; p < 0.001) y la supervivencia global (mediana de 21.9 meses vs 17.4 meses; HR 0.66; IC 95 % 0.50 a 0.88; p = 0.005). En acceso completo, este triplete es un estándar aprobado con beneficio demostrado.
  * *Opción A (explicación) Después:* En el ensayo fase III HER2CLIMB, la adición de tucatinib a trastuzumab y capecitabina prolongó significativamente la supervivencia libre de progresión (mediana de 7.8 meses vs 5.6 meses; HR 0.54; IC 95 % 0.42 a 0.71; p < 0.001) y la supervivencia global (mediana de 21.9 meses vs 17.4 meses; HR 0.66; IC 95 % 0.50 a 0.88; p = 0.005). En Recursos óptimos, este triplete es un estándar aprobado con beneficio demostrado.
  * *Opción E (explicación) Antes:* La paciente conserva buen estado funcional y dispone en acceso completo de regímenes dirigidos con beneficio demostrado en supervivencia global.
  * *Opción E (explicación) Después:* La paciente conserva buen estado funcional y dispone en Recursos óptimos de regímenes dirigidos con beneficio demostrado en supervivencia global.

### 5.96 [`7cfa4fe6`] Adulta mayor frágil con cáncer HER2+ metastásico: régimen desescalado con doble bloqueo y taxano semanal adaptado

- **ID:** `7cfa4fe6-28e8-4286-aa18-f959e9aecec0` | **Escenario:** `her2-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción D):** Doble bloqueo anti-HER2 con trastuzumab y pertuzumab combinado con un esquema desescalado de quimioterapia mejor tolerado, como paclitaxel semanal a dosis reducida (o vinorelbina oral/intravenosa), evitando docetaxel cada 3 semanas.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab, Vinorelbina, Pertuzumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 81 años con hipertensión arterial, artrosis severa y fragilidad clínica moderada (ECOG 2) consulta por nódulo mamario ulcerado de 4 cm y metástasis hepáticas y ganglionares retroperitoneales. La biopsia confirma carcinoma ductal grado 3, RE 0 %, RP 0 %, HER2 positivo (IHC 3+). La paciente y su familia desean tratamiento que controle la enfermedad pero rechazan de plano esquemas de quimioterapia intensiva con alto riesgo de hospitalización por neutropenia febril. FEVI: 60 %. Contexto: Acceso completo.
  * *Después:* Mujer de 81 años con hipertensión arterial, artrosis severa y fragilidad clínica moderada (ECOG 2) consulta por nódulo mamario ulcerado de 4 cm y metástasis hepáticas y ganglionares retroperitoneales. La biopsia confirma carcinoma ductal grado 3, RE 0 %, RP 0 %, HER2 positivo (IHC 3+). La paciente y su familia desean tratamiento que controle la enfermedad pero rechazan de plano esquemas de quimioterapia intensiva con alto riesgo de hospitalización por neutropenia febril. FEVI: 60 %. Contexto: Recursos óptimos.

### 5.97 [`8776b407`] Selección de quimioterapia adyuvante sin antraciclinas en cáncer de mama RH+/HER2− con comorbilidad cardíaca

- **ID:** `8776b407-5be5-4f72-9ac1-8284776d32be` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 5
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Cuatro ciclos de docetaxel 75 mg/m² más ciclofosfamida 600 mg/m² (TC) cada 21 días.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 64 años, posmenopáusica, con carcinoma mamario temprano RH+/HER2− (RE 85%, RP 60%, HER2 0, Ki-67 26%). Se le realiza mastectomía y vaciamiento axilar, con reporte patológico pT2 pN1a (tumor de 3.2 cm, 2 de 12 ganglios comprometidos). Cuenta con antecedente de infarto agudo de miocardio hace 3 años y ecocardiograma basal con fracción de eyección del ventrículo izquierdo (FEVI) del 48%. Es evaluada en un centro con acceso completo.
  * *Después:* Mujer de 64 años, posmenopáusica, con carcinoma mamario temprano RH+/HER2− (RE 85%, RP 60%, HER2 0, Ki-67 26%). Se le realiza mastectomía y vaciamiento axilar, con reporte patológico pT2 pN1a (tumor de 3.2 cm, 2 de 12 ganglios comprometidos). Cuenta con antecedente de infarto agudo de miocardio hace 3 años y ecocardiograma basal con fracción de eyección del ventrículo izquierdo (FEVI) del 48%. Es evaluada en un centro con Recursos óptimos.

### 5.98 [`9f8f2afa`] Ribociclib adyuvante en cáncer de mama RH+/HER2− estadio II de alto riesgo en posmenopáusica

- **ID:** `9f8f2afa-0eed-4503-b813-f4b53d9b755b` | **Escenario:** `rh-adyuvante` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Ribociclib oral a dosis de 400 mg al día (3 semanas de tratamiento y 1 semana de descanso) durante 3 años, combinado con letrozol o anastrozol.
- **Fármacos / pruebas que usa la opción correcta:** Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Inhibidores de CDK4/6
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 58 años, posmenopáusica, diagnosticada con carcinoma ductal invasivo de mama RH+/HER2− estadio IIB (RE 90%, RP 75%, HER2 0, Ki-67 24%). Se le realiza cirugía conservadora y vaciamiento axilar: pT2 pN1a (tumor de 3.0 cm, 2 de 10 ganglios con metástasis), completando quimioterapia adyuvante con taxanos y radioterapia. Es evaluada en un centro con acceso completo.
  * *Después:* Mujer de 58 años, posmenopáusica, diagnosticada con carcinoma ductal invasivo de mama RH+/HER2− estadio IIB (RE 90%, RP 75%, HER2 0, Ki-67 24%). Se le realiza cirugía conservadora y vaciamiento axilar: pT2 pN1a (tumor de 3.0 cm, 2 de 10 ganglios con metástasis), completando quimioterapia adyuvante con taxanos y radioterapia. Es evaluada en un centro con Recursos óptimos.

### 5.99 [`e2b37c1e`] Segunda línea HER2+ metastásica: superioridad categórica de trastuzumab deruxtecan sobre T-DM1

- **ID:** `e2b37c1e-664e-41ac-b458-2170564eb427` | **Escenario:** `her2-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Trastuzumab deruxtecan (T-DXd) intravenoso a dosis de 5.4 mg/kg cada 3 semanas.
- **Fármacos / pruebas que usa la opción correcta:** Trastuzumab, Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 54 años con cáncer de mama HER2 positivo metastásico (IHC 3+, RE 0 %) en progresión objetiva hepática tras 14 meses de tratamiento de primera línea con docetaxel, trastuzumab y pertuzumab. La paciente no presenta metástasis cerebrales en resonancia magnética de cribado (ECOG 0, FEVI 63 %). El comité evalúa las opciones de segunda línea disponibles en el centro. Contexto: Acceso completo.
  * *Después:* Mujer de 54 años con cáncer de mama HER2 positivo metastásico (IHC 3+, RE 0 %) en progresión objetiva hepática tras 14 meses de tratamiento de primera línea con docetaxel, trastuzumab y pertuzumab. La paciente no presenta metástasis cerebrales en resonancia magnética de cribado (ECOG 0, FEVI 63 %). El comité evalúa las opciones de segunda línea disponibles en el centro. Contexto: Recursos óptimos.

### 5.100 [`8f5721bf`] Primera línea en adenocarcinoma mamario HER2+ metastásico de novo

- **ID:** `8f5721bf-f5c7-480e-8a8a-005778adce13` | **Escenario:** `her2-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Docetaxel, trastuzumab y pertuzumab por vía intravenosa cada 3 semanas
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab, Pertuzumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Acceso completo. Mujer de 48 años, premenopáusica, sin comorbilidades significativas (ECOG 0), consulta por masa mamaria palpable izquierda de 5 cm asociada a adenopatías axilares fijas. La biopsia confirma carcinoma ductal infiltrante, grado histológico 3, receptor hormonal negativo, HER2 positivo (3+ por inmunohistoquímica). La tomografía computarizada y la gammagrafía ósea evidencian múltiples metástasis hepáticas y óseas asintomáticas. Se discute la estrategia terapéutica sistémica inicial óptima en este escenario de alta carga tumoral visceral.
  * *Después:* Contexto: Recursos óptimos. Mujer de 48 años, premenopáusica, sin comorbilidades significativas (ECOG 0), consulta por masa mamaria palpable izquierda de 5 cm asociada a adenopatías axilares fijas. La biopsia confirma carcinoma ductal infiltrante, grado histológico 3, receptor hormonal negativo, HER2 positivo (3+ por inmunohistoquímica). La tomografía computarizada y la gammagrafía ósea evidencian múltiples metástasis hepáticas y óseas asintomáticas. Se discute la estrategia terapéutica sistémica inicial óptima en este escenario de alta carga tumoral visceral.
* **Justificación (`rationale`):**
  * *Antes:* En pacientes con cáncer de mama metastásico HER2 positivo sin tratamiento sistémico previo para enfermedad avanzada, el régimen de primera línea de elección en acceso completo es la combinación de dob...
  * *Después:* En pacientes con cáncer de mama metastásico HER2 positivo sin tratamiento sistémico previo para enfermedad avanzada, el régimen de primera línea de elección en Recursos óptimos es la combinación de do...
* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* El ensayo pivotal CLEOPATRA demostró una mediana de supervivencia global de 56.5 meses con el triple esquema frente a 40.8 meses con el grupo control (HR 0.68; IC 95% 0.56 a 0.84; P<0.001), consolidando a pertuzumab, trastuzumab y docetaxel como el estándar de primera línea en acceso completo.
  * *Opción A (explicación) Después:* El ensayo pivotal CLEOPATRA demostró una mediana de supervivencia global de 56.5 meses con el triple esquema frente a 40.8 meses con el grupo control (HR 0.68; IC 95% 0.56 a 0.84; P<0.001), consolidando a pertuzumab, trastuzumab y docetaxel como el estándar de primera línea en Recursos óptimos.

### 5.101 [`1550506f`] Metástasis cerebrales activas por cáncer HER2+: beneficio del triplete con tucatinib (HER2CLIMB)

- **ID:** `1550506f-a5e2-44ea-8b7e-3c8989acb88f` | **Escenario:** `her2-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción C):** Triplete con tucatinib, trastuzumab y capecitabina.
- **Fármacos / pruebas que usa la opción correcta:** Trastuzumab, Tucatinib
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 46 años con cáncer de mama HER2 positivo metastásico tratada previamente con docetaxel, trastuzumab y pertuzumab consulta por cefalea matutina progresiva. La resonancia magnética de encéfalo demuestra cuatro lesiones metastásicas cerebrales activas con edema vasogénico leve y progresión simultánea de nódulos pulmonares. Se inicia dexametasona a dosis bajas con control sintomático completo. Contexto: Acceso completo.
  * *Después:* Mujer de 46 años con cáncer de mama HER2 positivo metastásico tratada previamente con docetaxel, trastuzumab y pertuzumab consulta por cefalea matutina progresiva. La resonancia magnética de encéfalo demuestra cuatro lesiones metastásicas cerebrales activas con edema vasogénico leve y progresión simultánea de nódulos pulmonares. Se inicia dexametasona a dosis bajas con control sintomático completo. Contexto: Recursos óptimos.

### 5.102 [`e1ea6d87`] Manejo de segunda línea tras progresión a primera línea anti-HER2 en recursos limitados

- **ID:** `e1ea6d87-74af-47dc-a393-e8da7643fd7e` | **Escenario:** `her2-metastasico` | **Estado:** `published` | **Tier actual:** `3` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción A):** Continuar bloqueo anti-HER2 con trastuzumab intravenoso asociado a cambio de quimioterapia a capecitabina oral (o vinorelbina).
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos limitados). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Opciones y explicaciones:**
  * *Opción B (explicación) Antes:* Lapatinib no está disponible en la canasta básica de recursos limitados; requiere al menos recursos limitados con pago parcial.
  * *Opción B (explicación) Después:* Lapatinib no está disponible en la canasta básica de recursos limitados; requiere al menos Recursos limitados.
  * *Opción C (explicación) Antes:* T-DM1 es un anticuerpo conjugado de alto costo restringido exclusivamente a entornos con acceso completo.
  * *Opción C (explicación) Después:* T-DM1 es un anticuerpo conjugado de alto costo restringido exclusivamente a entornos con Recursos óptimos.
  * *Opción D (explicación) Antes:* Tucatinib es una terapia dirigida reservada para acceso completo y no se encuentra disponible en recursos limitados.
  * *Opción D (explicación) Después:* Tucatinib es una terapia dirigida reservada para Recursos óptimos y no se encuentra disponible en recursos limitados.

### 5.103 [`46a7bfe7`] HER2+ metastásico de novo: primera línea con docetaxel, trastuzumab y pertuzumab

- **ID:** `46a7bfe7-d35b-414a-9bbc-dbced49cadd1` | **Escenario:** `her2-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Docetaxel combinado con doble bloqueo anti-HER2 mediante trastuzumab y pertuzumab intravenosos por 6 a 8 ciclos, continuando posteriormente con mantenimiento de trastuzumab y pertuzumab hasta la progresión.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab, Pertuzumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 52 años sin comorbilidades (ECOG 0, FEVI basal 65 %) consulta por disnea progresiva de esfuerzo y dolor en hipocondrio derecho. La tomografía computarizada revela una masa mamaria izquierda de 4.2 cm con adenopatías axilares y múltiples metástasis hepáticas y pulmonares bilaterales (cT2 cN1 M1). La biopsia hepática confirma carcinoma ductal infiltrante grado 3, receptores de estrógeno 0 %, receptores de progesterona 0 %, Ki-67 60 % y sobreexpresión de HER2 (IHC 3+). Contexto: Acceso completo.
  * *Después:* Mujer de 52 años sin comorbilidades (ECOG 0, FEVI basal 65 %) consulta por disnea progresiva de esfuerzo y dolor en hipocondrio derecho. La tomografía computarizada revela una masa mamaria izquierda de 4.2 cm con adenopatías axilares y múltiples metástasis hepáticas y pulmonares bilaterales (cT2 cN1 M1). La biopsia hepática confirma carcinoma ductal infiltrante grado 3, receptores de estrógeno 0 %, receptores de progesterona 0 %, Ki-67 60 % y sobreexpresión de HER2 (IHC 3+). Contexto: Recursos óptimos.

### 5.104 [`eb483bc1`] Enfermedad residual invasiva posneoadyuvancia (ypT1b ypN0): estándar con T-DM1 en acceso completo

- **ID:** `eb483bc1-2968-4ce4-9c3d-de1b10481ec4` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Cambiar a trastuzumab emtansina (T-DM1) 3.6 mg/kg intravenoso cada 3 semanas por 14 ciclos.
- **Fármacos / pruebas que usa la opción correcta:** Trastuzumab, Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Título:**
  * *Antes:* `Enfermedad residual invasiva posneoadyuvancia (ypT1b ypN0): estándar con T-DM1 en acceso completo`
  * *Después:* `Enfermedad residual invasiva posneoadyuvancia (ypT1b ypN0): estándar con T-DM1 en Recursos óptimos`
* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 47 años premenopáusica con carcinoma ductal infiltrante de mama izquierda cT2 cN0 M0 (biopsia inicial: RE 0 %, RP 0 %, HER2 3+, Ki-67 50 %) completó 6 ciclos de TCHP neoadyuvante. Se realiza cuadrantectomía y biopsia de ganglio centinela. La anatomía patológica revela persistencia de carcinoma ductal infiltrante residual de 8 mm en la mama con márgenes libres y 0 de 3 ganglios centinelas con metástasis (ypT1b ypN0). La paciente presenta FEVI del 58 %. Contexto: Acceso completo.
  * *Después:* Mujer de 47 años premenopáusica con carcinoma ductal infiltrante de mama izquierda cT2 cN0 M0 (biopsia inicial: RE 0 %, RP 0 %, HER2 3+, Ki-67 50 %) completó 6 ciclos de TCHP neoadyuvante. Se realiza cuadrantectomía y biopsia de ganglio centinela. La anatomía patológica revela persistencia de carcinoma ductal infiltrante residual de 8 mm en la mama con márgenes libres y 0 de 3 ganglios centinelas con metástasis (ypT1b ypN0). La paciente presenta FEVI del 58 %. Contexto: Recursos óptimos.

### 5.105 [`f352b080`] Tercera línea en cáncer de mama HER2+ avanzado tras exposición a taxano, doble bloqueo y T-DXd

- **ID:** `f352b080-cd19-4489-ad45-fd7c3e5fc4d0` | **Escenario:** `her2-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Trastuzumab emtansina intravenoso cada 3 semanas
- **Fármacos / pruebas que usa la opción correcta:** Trastuzumab, Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Acceso completo. Mujer de 60 años, con diagnóstico de carcinoma mamario HER2 positivo metastásico, que ha progresado de manera sucesiva a docetaxel + pertuzumab + trastuzumab en primera línea y a trastuzumab deruxtecan en segunda línea. Presenta buen estado general (ECOG 1) y función cardíaca conservada. Se evalúa la estrategia terapéutica de tercera línea disponible en el entorno de recursos óptimos.
  * *Después:* Contexto: Recursos óptimos. Mujer de 60 años, con diagnóstico de carcinoma mamario HER2 positivo metastásico, que ha progresado de manera sucesiva a docetaxel + pertuzumab + trastuzumab en primera línea y a trastuzumab deruxtecan en segunda línea. Presenta buen estado general (ECOG 1) y función cardíaca conservada. Se evalúa la estrategia terapéutica de tercera línea disponible en el entorno de recursos óptimos.

### 5.106 [`cf5b8b2c`] Cáncer de mama metastásico RH+/HER2− refractario a terapia endocrina en recursos restringidos

- **ID:** `cf5b8b2c-c562-4b05-9173-54f565034a8e` | **Escenario:** `rh-metastasico` | **Estado:** `published` | **Tier actual:** `3` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción D):** Iniciar quimioterapia citotóxica secuencial en monoterapia con capecitabina 1250 mg/m² VO cada 12 horas por 14 días cada 21 días.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Hormonoterapia (tamoxifeno, inhibidores de aromatasa)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos limitados). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Justificación (`rationale`):**
  * *Antes:* En una paciente posmenopáusica de 54 años con cáncer de mama metastásico RH+/HER2− (RE 80 %, RP 30 %, HER2 1+, Ki-67 20 %) que ha desarrollado resistencia endocrina tras haber progresado a una primera...
  * *Después:* En una paciente posmenopáusica de 54 años con cáncer de mama metastásico RH+/HER2− (RE 80 %, RP 30 %, HER2 1+, Ki-67 20 %) que ha desarrollado resistencia endocrina tras haber progresado a una primera...
* **Opciones y explicaciones:**
  * *Opción C (explicación) Antes:* Sacituzumab govitecan demostró beneficio en supervivencia libre de progresión y supervivencia global en pacientes con cáncer de mama metastásico RH+/HER2− pretratados en el ensayo TROPiCS-02. No obstante, al ser un conjugado anticuerpo-fármaco de alto costo, su uso está restringido a acceso completo y no se encuentra disponible en recursos limitados.
  * *Opción C (explicación) Después:* Sacituzumab govitecan demostró beneficio en supervivencia libre de progresión y supervivencia global en pacientes con cáncer de mama metastásico RH+/HER2− pretratados en el ensayo TROPiCS-02. No obstante, al ser un conjugado anticuerpo-fármaco de alto costo, su uso está restringido a Recursos óptimos y no se encuentra disponible en recursos limitados.

### 5.107 [`3d0ce28c`] Segunda línea de quimioterapia en cáncer de mama triple negativo metastásico en recursos limitados

- **ID:** `3d0ce28c-dd98-485e-9da6-008436012a9f` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `3` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción A):** Capecitabina oral en monoterapia (1000 a 1250 mg/m² cada 12 horas, días 1 a 14 cada 21 días).
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos limitados). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Justificación (`rationale`):**
  * *Antes:* En cáncer de mama triple negativo metastásico en un entorno de recursos limitados, donde no se dispone de eribulina ni de anticuerpos conjugados como sacituzumab govitecan, la monoterapia con capecita...
  * *Después:* En cáncer de mama triple negativo metastásico en un entorno de recursos limitados, donde no se dispone de eribulina ni de anticuerpos conjugados como sacituzumab govitecan, la monoterapia con capecita...
* **Opciones y explicaciones:**
  * *Opción B (explicación) Antes:* Eribulina no está disponible en el entorno de recursos limitados; requiere al menos recursos limitados con pago parcial o acceso completo.
  * *Opción B (explicación) Después:* Eribulina no está disponible en el entorno de recursos limitados; requiere al menos Recursos limitados o Recursos óptimos.
  * *Opción C (explicación) Antes:* Es el estándar preferente en guías internacionales según el ensayo ASCENT, pero al ser un anticuerpo conjugado de alto costo solo está disponible en acceso completo.
  * *Opción C (explicación) Después:* Es el estándar preferente en guías internacionales según el ensayo ASCENT, pero al ser un anticuerpo conjugado de alto costo solo está disponible en Recursos óptimos.

### 5.108 [`779d491a`] Toxicidad esperable con el doble bloqueo adyuvante

- **ID:** `779d491a-30e9-4046-9a18-8452d7aeb63b` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Diarrea, sobre todo durante la fase de quimioterapia.
- **Fármacos / pruebas que usa la opción correcta:** Pertuzumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 49 años con carcinoma de mama HER2+ pT2 pN1a, RE 0 %, operada de entrada. Va a iniciar adyuvancia con quimioterapia, trastuzumab y pertuzumab por 1 año. Pregunta qué efecto adverso debe vigilar con más atención por añadir pertuzumab. Contexto: Acceso completo.
  * *Después:* Mujer de 49 años con carcinoma de mama HER2+ pT2 pN1a, RE 0 %, operada de entrada. Va a iniciar adyuvancia con quimioterapia, trastuzumab y pertuzumab por 1 año. Pregunta qué efecto adverso debe vigilar con más atención por añadir pertuzumab. Contexto: Recursos óptimos.

### 5.109 [`bf8c0603`] Mantenimiento en cáncer metastásico doble positivo (RH+/HER2+): adición de hormonoterapia tras suspender el taxano

- **ID:** `bf8c0603-5791-4e00-8f51-ea0ecfee647f` | **Escenario:** `her2-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción D):** Continuar el doble bloqueo anti-HER2 con trastuzumab y pertuzumab cada 3 semanas y adicionar terapia endocrina con un inhibidor de aromatasa (letrozol) junto con un agente óseo.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Hormonoterapia (tamoxifeno, inhibidores de aromatasa), Trastuzumab, Pertuzumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 58 años posmenopáusica con cáncer de mama luminal B HER2 positivo metastásico (RE 80 %, RP 60 %, HER2 3+, Ki-67 30 %) con metástasis óseas y hepáticas completó 6 ciclos de primera línea con docetaxel, trastuzumab y pertuzumab alcanzando respuesta parcial profunda. Desarrolló neuropatía periférica sensitiva grado 2 y astenia por lo que se decide descontinuar el docetaxel. FEVI de control: 60 %. Contexto: Acceso completo.
  * *Después:* Mujer de 58 años posmenopáusica con cáncer de mama luminal B HER2 positivo metastásico (RE 80 %, RP 60 %, HER2 3+, Ki-67 30 %) con metástasis óseas y hepáticas completó 6 ciclos de primera línea con docetaxel, trastuzumab y pertuzumab alcanzando respuesta parcial profunda. Desarrolló neuropatía periférica sensitiva grado 2 y astenia por lo que se decide descontinuar el docetaxel. FEVI de control: 60 %. Contexto: Recursos óptimos.

### 5.110 [`a6b80bd0`] Manejo de tercera línea en cáncer de mama triple negativo metastásico pretratado en recursos limitados

- **ID:** `a6b80bd0-1912-4810-8cd4-403d6317be3b` | **Escenario:** `tn-metastasico` | **Estado:** `published` | **Tier actual:** `3` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción A):** Vinorelbina intravenosa en monoterapia (25 a 30 mg/m² semanal).
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Vinorelbina
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos limitados). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Justificación (`rationale`):**
  * *Antes:* En pacientes con cáncer de mama triple negativo metastásico pretratadas con taxanos, platinos y capecitabina, atendidas en un hospital con recursos limitados donde eribulina y los anticuerpos conjugad...
  * *Después:* En pacientes con cáncer de mama triple negativo metastásico pretratadas con taxanos, platinos y capecitabina, atendidas en un hospital con recursos limitados donde eribulina y los anticuerpos conjugad...
* **Opciones y explicaciones:**
  * *Opción C (explicación) Antes:* Anticuerpo conjugado de alto costo disponible exclusivamente en el entorno de acceso completo.
  * *Opción C (explicación) Después:* Anticuerpo conjugado de alto costo disponible exclusivamente en el entorno de Recursos óptimos.
  * *Opción D (explicación) Antes:* Está indicado únicamente en tumores con expresión HER2-low (IHC 1+ o 2+/ISH negativo) en acceso completo, y la paciente es HER2-cero.
  * *Opción D (explicación) Después:* Está indicado únicamente en tumores con expresión HER2-low (IHC 1+ o 2+/ISH negativo) en Recursos óptimos, y la paciente es HER2-cero.

### 5.111 [`9db81ad7`] Manejo adyuvante sistémico de enfermedad residual invasiva de alto riesgo tras neoadyuvancia

- **ID:** `9db81ad7-cfa9-4290-b45b-e466bcca315e` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Iniciar Trastuzumab Deruxtecan (T-DXd) 5.4 mg/kg IV cada 3 semanas por 14 ciclos
- **Fármacos / pruebas que usa la opción correcta:** Trastuzumab, Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Enunciado (`stem`):**
  * *Antes:* ¿Cuál es la conducta sistémica adyuvante más adecuada en acceso completo?
  * *Después:* ¿Cuál es la conducta sistémica adyuvante más adecuada en Recursos óptimos?
* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 45 años, premenopáusica. Diagnóstico inicial: carcinoma ductal infiltrante de mama izquierda cT3 cN1 M0, RE 0%, RP 0%, HER2 3+. Completó 6 ciclos de TCHP neoadyuvante. Fue sometida a mastectomía radical modificada con vaciamiento axilar. El informe de anatomía patológica revela un foco tumoral residual en mama de 0.8 cm y 2 ganglios linfáticos positivos de 14 aislados (ypT1b ypN1a), confirmando persistencia de enfermedad residual invasiva axilar (ypN+). FEVI postoperatoria 61%. Contexto: Acceso completo.
  * *Después:* Paciente de 45 años, premenopáusica. Diagnóstico inicial: carcinoma ductal infiltrante de mama izquierda cT3 cN1 M0, RE 0%, RP 0%, HER2 3+. Completó 6 ciclos de TCHP neoadyuvante. Fue sometida a mastectomía radical modificada con vaciamiento axilar. El informe de anatomía patológica revela un foco tumoral residual en mama de 0.8 cm y 2 ganglios linfáticos positivos de 14 aislados (ypT1b ypN1a), confirmando persistencia de enfermedad residual invasiva axilar (ypN+). FEVI postoperatoria 61%. Contexto: Recursos óptimos.
* **Justificación (`rationale`):**
  * *Antes:* En el ensayo DESTINY-Breast05 (DOI: 10.1056/nejmoa2514661), la intensificación del tratamiento adyuvante con Trastuzumab Deruxtecan (T-DXd) demostró ser la estrategia óptima para pacientes con cáncer ...
  * *Después:* En el ensayo DESTINY-Breast05 (DOI: 10.1056/nejmoa2514661), la intensificación del tratamiento adyuvante con Trastuzumab Deruxtecan (T-DXd) demostró ser la estrategia óptima para pacientes con cáncer ...

### 5.112 [`479c64e5`] Manejo de metástasis cerebrales en HER2+ avanzado (recursos limitados)

- **ID:** `479c64e5-7bed-495b-ace5-ee02d0a8b6be` | **Escenario:** `her2-metastasico` | **Estado:** `published` | **Tier actual:** `3` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción B):** Realizar terapia local dirigida (como radioterapia estereotáxica) sobre las lesiones cerebrales y mantener el tratamiento sistémico con trastuzumab.
- **Fármacos / pruebas que usa la opción correcta:** Tucatinib, Radiocirugía estereotáctica (SRS)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos limitados). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Opciones y explicaciones:**
  * *Opción C (explicación) Antes:* Incorrecto. Trastuzumab deruxtecan es un fármaco reservado para entornos de acceso completo.
  * *Opción C (explicación) Después:* Incorrecto. Trastuzumab deruxtecan es un fármaco reservado para entornos de Recursos óptimos.

### 5.113 [`3404ad0a`] Manejo de toxicidad pulmonar severa por Trastuzumab Deruxtecan en cáncer HER2+

- **ID:** `3404ad0a-7c7b-4c97-8e42-5f94d1eda035` | **Escenario:** `her2-metastasico` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Suspender definitivamente el tratamiento con trastuzumab deruxtecan e iniciar corticoterapia sistémica inmediata
- **Fármacos / pruebas que usa la opción correcta:** Trastuzumab, Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Contexto: Acceso completo. Mujer de 53 años, en tratamiento con trastuzumab deruxtecan (5.4 mg/kg) en segunda línea por cáncer de mama HER2 positivo metastásico, acude al servicio de urgencias en su cuarto ciclo referida por disnea de esfuerzos progresiva de dos semanas de evolución y tos seca irritativa. La tomografía de tórax de alta resolución muestra infiltrados parcheados bilaterales en vidrio despuluzado compatibles con enfermedad pulmonar intersticial (EPI) grado 2. Se descarta infección activa mediante panel microbiológico.
  * *Después:* Contexto: Recursos óptimos. Mujer de 53 años, en tratamiento con trastuzumab deruxtecan (5.4 mg/kg) en segunda línea por cáncer de mama HER2 positivo metastásico, acude al servicio de urgencias en su cuarto ciclo referida por disnea de esfuerzos progresiva de dos semanas de evolución y tos seca irritativa. La tomografía de tórax de alta resolución muestra infiltrados parcheados bilaterales en vidrio despuluzado compatibles con enfermedad pulmonar intersticial (EPI) grado 2. Se descarta infección activa mediante panel microbiológico.

### 5.114 [`9af3d793`] Decisión terapéutica inicial en cáncer de mama HER2+ temprano cT1b N0 en recursos limitados

- **ID:** `9af3d793-b3f5-4fc9-ac5a-4c2f4f76f146` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `3` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción D):** Cirugía conservadora de mama con biopsia de ganglio centinela inicial de entrada
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos limitados). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Opciones y explicaciones:**
  * *Opción D (explicación) Antes:* Para tumores pequeños clínicamente ganglio-negativos ≤ 1 cm (cT1a-b cN0), el estándar de tratamiento universal (independiente del Tier) es la cirugía primaria de entrada (preservadora o mastectomía según preferencia/anatomía con biopsia de ganglio centinela), seguida del análisis patológico definitivo para guiar la adyuvancia (ej. esquema APT con paclitaxel + trastuzumab).
  * *Opción D (explicación) Después:* Para tumores pequeños clínicamente ganglio-negativos ≤ 1 cm (cT1a-b cN0), el estándar de tratamiento universal (independiente del entorno) es la cirugía primaria de entrada (preservadora o mastectomía según preferencia/anatomía con biopsia de ganglio centinela), seguida del análisis patológico definitivo para guiar la adyuvancia (ej. esquema APT con paclitaxel + trastuzumab).

### 5.115 [`8e262793`] HER2+ pequeño con ganglios negativos: ¿doble bloqueo?

- **ID:** `8e262793-0713-41ef-8f9b-a0fb5b469e8b` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Paclitaxel semanal por 12 semanas con trastuzumab por 1 año, seguido de un inhibidor de aromatasa.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab, Pertuzumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer posmenopáusica de 63 años operada de entrada (cuadrantectomía y ganglio centinela) por carcinoma ductal infiltrante de 1,5 cm, ganglio centinela negativo (pT1c pN0 M0). HER2 3+ por inmunohistoquímica, RE 90 %, RP 60 %, Ki-67 20 %. FEVI 61 %. Recibirá radioterapia. Contexto: Acceso completo; pertuzumab y todas las terapias de guía están disponibles.
  * *Después:* Mujer posmenopáusica de 63 años operada de entrada (cuadrantectomía y ganglio centinela) por carcinoma ductal infiltrante de 1,5 cm, ganglio centinela negativo (pT1c pN0 M0). HER2 3+ por inmunohistoquímica, RE 90 %, RP 60 %, Ki-67 20 %. FEVI 61 %. Recibirá radioterapia. Contexto: Recursos óptimos.

### 5.116 [`81753955`] Manejo endocrino adyuvante de consolidación en cáncer de mama HR+/HER2+ de alto riesgo en recursos limitados

- **ID:** `81753955-6e56-498e-8156-9f7250793720` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `3` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción A):** Inhibidor de aromatasa (anastrozol oral 1 mg/día) combinado con supresión de la función ovárica (goserelina 3.6 mg SC cada 28 días) por 5 años
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Hormonoterapia (tamoxifeno, inhibidores de aromatasa)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos limitados). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Justificación (`rationale`):**
  * *Antes:* Para una paciente premenopáusica con tumor HR+/HER2+ de alto riesgo recurrencial (ypN1a post-neoadyuvancia) en recursos limitados, la combinación de supresión de la función ovárica (goserelina) más un...
  * *Después:* Para una paciente premenopáusica con tumor HR+/HER2+ de alto riesgo recurrencial (ypN1a post-neoadyuvancia) en recursos limitados, la combinación de supresión de la función ovárica (goserelina) más un...
* **Opciones y explicaciones:**
  * *Opción B (explicación) Antes:* Neratinib tras trastuzumab demostró beneficio en el ensayo ExteNET en subgrupos HR+, pero es una terapia no disponible en recursos limitados (exclusiva de acceso completo).
  * *Opción B (explicación) Después:* Neratinib tras trastuzumab demostró beneficio en el ensayo ExteNET en subgrupos HR+, pero es una terapia no disponible en recursos limitados (exclusiva de Recursos óptimos).

### 5.117 [`8a746a67`] Hepatotoxicidad y diarrea grado 2 por tucatinib: conducta y algoritmo de ajuste posológico en acceso completo

- **ID:** `8a746a67-0f6a-4191-822c-cf14ba3303f1` | **Escenario:** `her2-metastasico` | **Estado:** `auto_verified` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción E):** Iniciar loperamida e hidratación oral para la diarrea; mantener la dosis de tucatinib con monitorización semanal del hepatograma; si las transaminasas progresan a más de 5 veces el límite superior de la normalidad (grado 3), suspender temporalmente tucatinib hasta resolver a grado 1 o menor y reiniciar reduciendo la dosis a 250 mg cada 12 horas.
- **Fármacos / pruebas que usa la opción correcta:** Tucatinib
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Título:**
  * *Antes:* `Hepatotoxicidad y diarrea grado 2 por tucatinib: conducta y algoritmo de ajuste posológico en acceso completo`
  * *Después:* `Hepatotoxicidad y diarrea grado 2 por tucatinib: conducta y algoritmo de ajuste posológico en Recursos óptimos`
* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 50 años con cáncer de mama HER2 positivo metastásico en tratamiento de tercera línea con tucatinib (300 mg cada 12 horas), trastuzumab y capecitabina. En el día 14 del ciclo 2 presenta diarrea con 5 deposiciones blandas al día (grado 2 CTCAE). En la analítica de control se aprecia: AST 145 UI/L (3.5 veces el límite superior de la normalidad [LSN], grado 2) y ALT 160 UI/L (4 veces el LSN, grado 2), con bilirrubina total 0.8 mg/dL y fosfatasa alcalina normal. No presenta fiebre, ictericia ni dolor abdominal. Contexto: Acceso completo.
  * *Después:* Mujer de 50 años con cáncer de mama HER2 positivo metastásico en tratamiento de tercera línea con tucatinib (300 mg cada 12 horas), trastuzumab y capecitabina. En el día 14 del ciclo 2 presenta diarrea con 5 deposiciones blandas al día (grado 2 CTCAE). En la analítica de control se aprecia: AST 145 UI/L (3.5 veces el límite superior de la normalidad [LSN], grado 2) y ALT 160 UI/L (4 veces el LSN, grado 2), con bilirrubina total 0.8 mg/dL y fosfatasa alcalina normal. No presenta fiebre, ictericia ni dolor abdominal. Contexto: Recursos óptimos.
* **Justificación (`rationale`):**
  * *Antes:* En el ensayo clínico de fase III HER2CLIMB (Murthy et al., N Engl J Med 2020) y en la ficha técnica de tucatinib, las elevaciones de aminotransferasas de grado 2 (AST o ALT entre 3 y 5 veces el límite...
  * *Después:* En el ensayo clínico de fase III HER2CLIMB (Murthy et al., N Engl J Med 2020) y en la ficha técnica de tucatinib, las elevaciones de aminotransferasas de grado 2 (AST o ALT entre 3 y 5 veces el límite...

### 5.118 [`0f1e5469`] Selección de terapia adyuvante en enfermedad residual invasiva de NO alto riesgo tras neoadyuvancia

- **ID:** `0f1e5469-ec28-4e28-9a94-6e95a9350a5d` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Iniciar Trastuzumab Emtansine (T-DM1) 3.6 mg/kg IV cada 3 semanas por 14 ciclos, más terapia endocrina adyuvante
- **Fármacos / pruebas que usa la opción correcta:** Trastuzumab, Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Enunciado (`stem`):**
  * *Antes:* ¿Cuál es la conducta terapéutica adyuvante indicada según los estándares vigentes en Acceso completo?
  * *Después:* ¿Cuál es la conducta terapéutica adyuvante indicada según los estándares vigentes en Recursos óptimos?
* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 50 años, perimenopáusica. Diagnóstico inicial de carcinoma ductal infiltrante cT2 cN0 M0 de mama derecha, RE 90%, RP 65%, HER2 3+. Recibió 6 ciclos de TCHP neoadyuvante. Se realizó tumorectomía más biopsia de ganglio centinela. La patología definitiva muestra un foco residual invasivo en mama de 3 mm (ypT1a) y 0/3 ganglios centinelas comprometidos (ypN0). La paciente no presenta criterios de alto riesgo (era cN0 inicial y logró ypN0). Contexto: Acceso completo.
  * *Después:* Paciente de 50 años, perimenopáusica. Diagnóstico inicial de carcinoma ductal infiltrante cT2 cN0 M0 de mama derecha, RE 90%, RP 65%, HER2 3+. Recibió 6 ciclos de TCHP neoadyuvante. Se realizó tumorectomía más biopsia de ganglio centinela. La patología definitiva muestra un foco residual invasivo en mama de 3 mm (ypT1a) y 0/3 ganglios centinelas comprometidos (ypN0). La paciente no presenta criterios de alto riesgo (era cN0 inicial y logró ypN0). Contexto: Recursos óptimos.

### 5.119 [`58a15899`] Selección de tratamiento neoadyuvante en carcinoma HER2+ estadio IIB en entorno de recursos limitados

- **ID:** `58a15899-5112-4785-bcb0-8ef5441237f7` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `3` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción C):** Esquema secuencial con doxorrubicina y ciclofosfamida seguido de paclitaxel más trastuzumab IV (AC-TH)
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab, Pertuzumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos limitados). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente femenina de 47 años, premenopáusica, sin comorbilidades. Consulta por nódulo en mama derecha de 3.2 cm asociado a adenopatía axilar ipsilateral móvil de 1.8 cm. La biopsia con aguja gruesa confirma carcinoma ductal infiltrante, RE 0%, RP 0%, HER2 3+ por inmunohistoquímica y Ki-67 del 45%. La ecografía y mamografía establecen un estadio clínico cT2 cN1 M0. La ecocardiografía muestra una fracción de eyección del ventrículo izquierdo (FEVI) del 63%. Contexto: Recursos limitados, sin disponibilidad de pertuzumab ni anticuerpos conjugados. Se requiere definir el esquema neoadyuvante de primera línea.
  * *Después:* Paciente femenina de 47 años, premenopáusica, sin comorbilidades. Consulta por nódulo en mama derecha de 3.2 cm asociado a adenopatía axilar ipsilateral móvil de 1.8 cm. La biopsia con aguja gruesa confirma carcinoma ductal infiltrante, RE 0%, RP 0%, HER2 3+ por inmunohistoquímica y Ki-67 del 45%. La ecografía y mamografía establecen un estadio clínico cT2 cN1 M0. La ecocardiografía muestra una fracción de eyección del ventrículo izquierdo (FEVI) del 63%. Contexto: Recursos limitados. Se requiere definir el esquema neoadyuvante de primera línea.
* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* El doble bloqueo anti-HER2 con pertuzumab + trastuzumab (esquema NeoSphere/TRYPHAENA) es el estándar de acceso completo, pero pertuzumab no forma parte del listado de medicamentos esenciales OMS ni está disponible en recursos limitados.
  * *Opción A (explicación) Después:* El doble bloqueo anti-HER2 con pertuzumab + trastuzumab (esquema NeoSphere/TRYPHAENA) es el estándar de Recursos óptimos, pero pertuzumab no forma parte del listado de medicamentos esenciales OMS ni está disponible en recursos limitados.

### 5.120 [`b7dc2c75`] HER2+ con enfermedad residual invasiva tras neoadyuvancia

- **ID:** `b7dc2c75-a4e7-479c-bed3-e34f47054e54` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 3
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción B):** Trastuzumab emtansina (T-DM1) por 14 ciclos.
- **Fármacos / pruebas que usa la opción correcta:** Trastuzumab, Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Mujer de 46 años con carcinoma ductal infiltrante de mama izquierda cT2 cN0 M0, HER2 3+ por inmunohistoquímica, RE 0 %, RP 0 %, Ki-67 40 %. Recibió neoadyuvancia con taxano y trastuzumab según protocolo y luego mastectomía con biopsia de ganglio centinela. La pieza muestra carcinoma residual invasivo de 1,4 cm (ypT1c) con ganglio centinela negativo (ypN0). FEVI 60 %. Contexto: Acceso completo; todas las terapias recomendadas por guías están disponibles.
  * *Después:* Mujer de 46 años con carcinoma ductal infiltrante de mama izquierda cT2 cN0 M0, HER2 3+ por inmunohistoquímica, RE 0 %, RP 0 %, Ki-67 40 %. Recibió neoadyuvancia con taxano y trastuzumab según protocolo y luego mastectomía con biopsia de ganglio centinela. La pieza muestra carcinoma residual invasivo de 1,4 cm (ypT1c) con ganglio centinela negativo (ypN0). FEVI 60 %. Contexto: Recursos óptimos.

### 5.121 [`e596db2e`] Selección de neoadyuvancia libre de antraciclinas en carcinoma de mama HER2+ con FEVI limítrofe

- **ID:** `e596db2e-c42c-480e-bba4-230d07798161` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 5
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción C):** Esquema neoadyuvante con Docetaxel + Carboplatino + Trastuzumab + Pertuzumab (TCHP) por 6 ciclos
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab, Pertuzumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Enunciado (`stem`):**
  * *Antes:* ¿Cuál es el esquema de tratamiento neoadyuvante más adecuado para este paciente en acceso completo, optimizando la tasa de respuesta patológica completa y minimizando el riesgo de cardiotoxicidad?
  * *Después:* ¿Cuál es el esquema de tratamiento neoadyuvante más adecuado para este paciente en Recursos óptimos, optimizando la tasa de respuesta patológica completa y minimizando el riesgo de cardiotoxicidad?
* **Viñeta (`vignette`):**
  * *Antes:* Paciente de 58 años, posmenopáusica, con antecedente de hipertensión arterial controlada. Presenta un carcinoma ductal infiltrante de mama izquierda estadio cT2 cN1 M0. La biopsia muestra RE 85%, RP 40%, HER2 3+ por inmunohistoquímica y Ki-67 35%. La evaluación cardiaca pretratamiento por ecocardiograma muestra una fracción de eyección del ventrículo izquierdo (FEVI) del 52% (limítrofe) sin síntomas de insuficiencia cardiaca. Se planifica el inicio de tratamiento sistémico neoadyuvante en un centro con disponibilidad completa de terapias dirigidas y biológicas. Contexto: Acceso completo.
  * *Después:* Paciente de 58 años, posmenopáusica, con antecedente de hipertensión arterial controlada. Presenta un carcinoma ductal infiltrante de mama izquierda estadio cT2 cN1 M0. La biopsia muestra RE 85%, RP 40%, HER2 3+ por inmunohistoquímica y Ki-67 35%. La evaluación cardiaca pretratamiento por ecocardiograma muestra una fracción de eyección del ventrículo izquierdo (FEVI) del 52% (limítrofe) sin síntomas de insuficiencia cardiaca. Se planifica el inicio de tratamiento sistémico neoadyuvante en un centro con disponibilidad completa de terapias dirigidas y biológicas. Contexto: Recursos óptimos.
* **Justificación (`rationale`):**
  * *Antes:* El tratamiento neoadyuvante del cáncer de mama HER2+ estadio II-III en acceso completo se beneficia del doble bloqueo con trastuzumab y pertuzumab asociado a quimioterapia. En pacientes con FEVI basal...
  * *Después:* El tratamiento neoadyuvante del cáncer de mama HER2+ estadio II-III en Recursos óptimos se beneficia del doble bloqueo con trastuzumab y pertuzumab asociado a quimioterapia. En pacientes con FEVI basa...
* **Opciones y explicaciones:**
  * *Opción C (explicación) Antes:* Correcto. El esquema TCHP (Docetaxel + Carboplatino + Trastuzumab + Pertuzumab) es el estándar preferido en acceso completo para pacientes con tumores HER2+ tempranos/localmente avanzados y riesgo cardiovascular elevado o FEVI limítrofe. Ofrece una elevada eficacia neoadyuvante (pCR ypT0/is del 66.2% en el brazo TCHP de TRYPHAENA) con una tasa de disfunción sistólica sintomática del 0% en dicho estudio.
  * *Opción C (explicación) Después:* Correcto. El esquema TCHP (Docetaxel + Carboplatino + Trastuzumab + Pertuzumab) es el estándar preferido en Recursos óptimos para pacientes con tumores HER2+ tempranos/localmente avanzados y riesgo cardiovascular elevado o FEVI limítrofe. Ofrece una elevada eficacia neoadyuvante (pCR ypT0/is del 66.2% en el brazo TCHP de TRYPHAENA) con una tasa de disfunción sistólica sintomática del 0% en dicho estudio.

### 5.122 [`ed5acff6`] Continuación de trastuzumab más allá de la progresión con capecitabina en cáncer de mama HER2+ metastásico en recursos limitados

- **ID:** `ed5acff6-74de-4034-995a-19e6fbdeb765` | **Escenario:** `her2-metastasico` | **Estado:** `auto_verified` | **Tier actual:** `3` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `3`)
- **Opción correcta (Opción A):** Continuar el bloqueo con trastuzumab intravenoso y cambiar el agente citotóxico a capecitabina oral (o vinorelbina intravenosa).
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab, Vinorelbina
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos limitados). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Opciones y explicaciones:**
  * *Opción B (explicación) Antes:* En la canasta básica de recursos limitados, el inhibidor de tirosina quinasa lapatinib no se encuentra disponible; su indicación requiere al menos un entorno de recursos limitados con pago parcial.
  * *Opción B (explicación) Después:* En la canasta básica de recursos limitados, el inhibidor de tirosina quinasa lapatinib no se encuentra disponible; su indicación requiere al menos un entorno de Recursos limitados.
  * *Opción D (explicación) Antes:* Trastuzumab emtansina es un anticuerpo conjugado de alto costo restringido a entornos de acceso completo y no está disponible en la cobertura de recursos limitados.
  * *Opción D (explicación) Después:* Trastuzumab emtansina es un anticuerpo conjugado de alto costo restringido a entornos de Recursos óptimos y no está disponible en la cobertura de recursos limitados.

### 5.123 [`698c8c8c`] Selección de neoadyuvancia de doble bloqueo anti-HER2 en estadio IIB

- **ID:** `698c8c8c-97ef-4bd4-8afa-6e3aed5849c9` | **Escenario:** `her2-temprano` | **Estado:** `published` | **Tier actual:** `1` | **Versión:** 4
- **Preclasificación determinista:** **Categoría D** (Nuevo Tier propuesto: `1`)
- **Opción correcta (Opción A):** Docetaxel + carboplatino + trastuzumab + pertuzumab (régimen TCHP) IV cada 3 semanas por 6 ciclos antes de la cirugía.
- **Fármacos / pruebas que usa la opción correcta:** Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna), Trastuzumab, Pertuzumab
- **Guía clínica anclada:** Sin referencia
- **Justificación clínica:** La pregunta ya se encuentra en el entorno correcto (Recursos óptimos). No cambia de tier; únicamente requiere reemplazos textuales mecánicos para suprimir términos heredados de la nomenclatura previa.

**Reemplazos de texto propuestos (Antes → Después):**

* **Viñeta (`vignette`):**
  * *Antes:* Paciente femenina de 39 años, premenopáusica, sin comorbilidades previas, acude por tumoración en mama izquierda. La exploración física muestra un nódulo de 4.2 cm en cuadrante superoexterno y una adenopatía axilar ipsilateral palpable de 1.8 cm, móvil. La biopsia con aguja gruesa confirma un carcinoma ductal infiltrante de grado histológico 3. El perfil de inmunohistoquímica reporta receptor de estrógeno 0%, receptor de progesterona 0%, HER2 3+ (por IHC) y Ki-67 del 65%. La ecografía y la tomografía por emisión de positrones (PET-CT) no evidencian metástasis a distancia, clasificándose como estadio clínico cT2 cN1 M0 (estadio IIB). La función cardíaca basal es normal con una fracción de eyección del ventrículo izquierdo (FEVI) del 64%. Contexto: Acceso completo.
  * *Después:* Paciente femenina de 39 años, premenopáusica, sin comorbilidades previas, acude por tumoración en mama izquierda. La exploración física muestra un nódulo de 4.2 cm en cuadrante superoexterno y una adenopatía axilar ipsilateral palpable de 1.8 cm, móvil. La biopsia con aguja gruesa confirma un carcinoma ductal infiltrante de grado histológico 3. El perfil de inmunohistoquímica reporta receptor de estrógeno 0%, receptor de progesterona 0%, HER2 3+ (por IHC) y Ki-67 del 65%. La ecografía y la tomografía por emisión de positrones (PET-CT) no evidencian metástasis a distancia, clasificándose como estadio clínico cT2 cN1 M0 (estadio IIB). La función cardíaca basal es normal con una fracción de eyección del ventrículo izquierdo (FEVI) del 64%. Contexto: Recursos óptimos.
* **Opciones y explicaciones:**
  * *Opción A (explicación) Antes:* En acceso completo, la combinación de docetaxel, carboplatino, trastuzumab y pertuzumab (TCHP) es el tratamiento neoadyuvante de elección para estadios IIB-III HER2+. El ensayo TRYPHAENA demostró una alta tasa de respuesta patológica completa (pCR del 66.2%) manteniendo un excelente perfil de seguridad cardíaca.
  * *Opción A (explicación) Después:* En Recursos óptimos, la combinación de docetaxel, carboplatino, trastuzumab y pertuzumab (TCHP) es el tratamiento neoadyuvante de elección para estadios IIB-III HER2+. El ensayo TRYPHAENA demostró una alta tasa de respuesta patológica completa (pCR del 66.2%) manteniendo un excelente perfil de seguridad cardíaca.

---

## 6. Nodos y Aristas de Algoritmo (her2-temprano)

### 6.1 Nodos Afectados (13 Nodos)

Todos los 13 nodos del árbol de decisión de `her2-temprano` tienen actualmente asignado `tiers: [1, 2, 3]` y varios de ellos contienen menciones a "Acceso completo" o "Recursos limitados con pago parcial o limitados" en su campo `tier_note`.  

**Ajuste requerido:**
1. Modificar el array `tiers` de `[1, 2, 3]` a `[1, 3]`.
2. Sustituir en `tier_note` las menciones a "Acceso completo" por "Recursos óptimos" y eliminar "con pago parcial", unificando las notas en los dos entornos.

| ID Nodo | Título del Nodo | Tiers Actuales → Propuestos | Propuesta para `tier_note` |
|---|---|:---:|---|


### 6.2 Aristas de Algoritmo (17 Aristas Auditadas)

Se realizó la auditoría completa de las 17 aristas del grafo de `her2-temprano` (`algorithm_edges`).
- **Resultado:** Ninguna arista contiene columna de tiers ni texto dependiente de recursos. Las 17 aristas operan exclusivamente con relaciones topológicas (`from_node`, `to_node`, `tone`, `sort`) y etiquetas lógicas neutrales (ej. "Sí", "No", "pCR", "Residuo"). **Ninguna arista requiere modificación.**

---

## 7. Flashcards y Capítulos de Ruta Afectados

### 7.1 Flashcards (2)

#### Flashcard `4d3edeb3` (¿Cuál es el cambio de práctica clínica derivado del ensayo APHINITY?)
- **ID:** `4d3edeb3-bf2b-4a5d-a57f-f334fea58432` | **Deck:** `trials` | **Estado:** `published` | **Versión:** 1
- **Texto actual (`detail`):** No se recomienda adicionar pertuzumab en adyuvancia en enfermedad con ganglios negativos ni en Tier 2 o Tier 3 donde no está disponible.
- **Texto propuesto (`detail`):** No se recomienda adicionar pertuzumab en adyuvancia en enfermedad con ganglios negativos ni en Recursos limitados o Recursos limitados donde no está disponible.

#### Flashcard `ee4a9be0` (¿Cuál es el valor y cambio de práctica derivado del ensayo PERSEPHONE en sistemas de salud?)
- **ID:** `ee4a9be0-b24e-4361-a0c6-70b37cc2dcb5` | **Deck:** `trials` | **Estado:** `published` | **Versión:** 2
- **Texto actual (`detail`):** Aunque 12 meses sigue siendo el estándar en Tier 1, PERSEPHONE legitima éticamente esquemas de 6 meses cuando el acceso a 12 meses no es viable.
- **Texto propuesto (`detail`):** Aunque 12 meses sigue siendo el estándar en Recursos óptimos, PERSEPHONE legitima éticamente esquemas de 6 meses cuando el acceso a 12 meses no es viable.

### 7.2 Capítulos de Ruta (2)

#### Capítulo `4c91ac67`: Doble bloqueo sinérgico: Pertuzumab y trastuzumab en enfermedad ganglionar positiva (APHINITY)
- **ID:** `4c91ac67-4b78-41ee-963c-f5bb973a593d` | **Posición:** 4 | **Estado:** `published` | **Versión:** 2
- **Ajuste propuesto:** En el último párrafo de la narrativa, sustituir *"en sistemas de salud de acceso completo"* por *"en sistemas de salud con Recursos óptimos"*.

#### Capítulo `b6797d9e`: Terapia posneoadyuvante guiada por respuesta patológica: El salto de KATHERINE y el algoritmo por recursos
- **ID:** `b6797d9e-1ed8-4811-ad6f-2ce4e98a19ce` | **Posición:** 5 | **Estado:** `published` | **Versión:** 2
- **Ajuste propuesto:** En la sección final de estratificación por recursos, reestructurar la lista de 3 niveles a 2 entornos:
  * **Recursos óptimos:** En residual invasivo de alto riesgo (tumores cT4 o cN2-3 al diagnóstico, o persistencia ypN1-3 posneoadyuvancia), el ensayo DESTINY-Breast05 demostró la superioridad de trastuzumab deruxtecan sobre T-DM1. Para el resto del residual invasivo, T-DM1 por 14 ciclos sigue siendo el estándar respaldado por KATHERINE. En pacientes con pCR, se completa 1 año de trastuzumab ± pertuzumab.
  * **Recursos limitados:** Los anticuerpos conjugados no están disponibles en la canasta básica; se completa el año de tratamiento con trastuzumab en monoterapia con monitorización clínica accesible; ante desabastecimiento o toxicidad tras 6 meses, consolidar la duración según los datos de PERSEPHONE.

---

## 8. Detección y Análisis de Duplicados Potenciales

Al reclasificar 11 piezas a Recursos limitados (`tier: 3`) y 39 piezas a Recursos óptimos (`tier: 1`), se realizó un escaneo automatizado contra las 172 preguntas ya publicadas en esos mismos escenarios y entornos para evitar redundancias pedagógicas innecesarias.

### 8.1 Casos con Mayor Solapamiento Temático Identificado

| Nuevo Escenario/Tier | Pieza Propuesta | Pieza Publicada Preexistente | Evaluación Clínica del Solapamiento |
|---|---|---|---|
| `rh-adyuvante` / Tier 1 | `0b150529` (Abemaciclib alto riesgo) y `fcf93892` (Abemaciclib posmenopáusica) | `717ab4a0` (Abemaciclib adyuvante) y `79fabe9f` (Abemaciclib y Ki-67) | **No son duplicados exactos:** `0b150529` aborda los criterios de inclusión de monarchE (cohorte 1: ≥4 ganglios o 1-3 con G3/≥5cm); `79fabe9f` evalúa Ki-67 como biomarcador pronóstico; `fcf93892` se enfoca en la combinación con inhibidores de aromatasa en posmenopausia. Se recomienda mantenerlas por su valor educativo complementario. |
| `tn-temprano` / Tier 1 | `4c4d1c5c` (Toxicidad endocrina pembro) y `792ca50c` (Hipofisitis pembro) | `7fe9202f` (Tiroiditis pembro) | **Complementarias:** `7fe9202f` evalúa tiroiditis primaria común (hipotiroidismo subclínico/franco con TSH elevada), mientras que `792ca50c` aborda la emergencia endocrina de insuficiencia suprarrenal secundaria a hipofisitis (ACTH y cortisol bajos, requiere corticoides inmediatos). Ambas son críticas para la seguridad del paciente. |
| `tn-temprano` / Tier 3 | `ff1c3673` (cT1c cN0: exclusión de pembro) | `209b9bf6` (pT1c pN0 operado) | **Complementarias:** `ff1c3673` evalúa el escenario prequirúrgico/neoadyuvante (por qué no administrar pembrolizumab en cT1c cN0 según criterios de KEYNOTE-522), mientras `209b9bf6` aborda la decisión adyuvante tras cirugía primaria. |
| `her2-temprano` / Tier 3 | `cf6244bb` (Manejo adyuvante cT1c cN0 APT) | `2cb44a35` (Cáncer HER2+ operado de entrada) | **Complementarias:** `cf6244bb` valida el esquema APT (paclitaxel semanal + trastuzumab x 12 sem seguido de trastuzumab x 1 año en tumores ≤2 cm ganglios negativos), fundamental para evitar sobretratamiento con antraciclinas en Recursos limitados. |

---

## 9. Plan de Acción y Próximos Pasos para la Mesa de Revisión

1. **Revisión del Coordinador y Emisión de Veredictos:**
   - El coordinador redactará los archivos formales de veredicto (`docs/review/entornos/2026-11-06-veredicto-reclasificacion.json`) autorizando la acción `reclassify_tier` para las piezas de las Categorías A, B y D, y para los nodos de algoritmo, flashcards y capítulos.
2. **Ejecución con `verdictApplier`:**
   - El agente ejecutará el aplicador de veredictos, que de forma automatizada:
     * Creará una nueva versión (`version + 1`) para cada pieza aprobada con el nuevo `tier` y los textos limpios.
     * Marcará las versiones anteriores como `superseded`.
     * Registrará los `review_events` correspondientes con la firma del coordinador.
     * Verificará que las nuevas versiones cumplan 100% de los controles de calidad (`18/18` checks).
3. **Regeneración de las 14 Piezas de Categoría C:**
   - Tras la aprobación del presente informe, el agente procederá a redactar las nuevas versiones de las 14 piezas de Categoría C utilizando la plantilla `caso_clinico.v7.md`, garantizando que en Recursos óptimos se prescriban los esquemas completos de referencia internacional (pertuzumab, T-DM1, etc.) con sus correspondientes citas directas de abstracts.
4. **Aplicación de la Migración SQL `20261106000100_two_tier_model.sql`:**
   - Una vez que todas las piezas de Tier 2 hayan sido superadas por sus nuevas versiones (quedando 0 preguntas activas en tier 2), se procederá a aplicar la migración que restringe el onboarding y actualiza los perfiles de usuario.

