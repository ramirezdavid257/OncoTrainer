# Reporte de entrega para el coordinador

## REPORTE · feat/mama-subtipos · 2026-10-31

### Estado
Terminada

### Qué se hizo
- **Modelo de Datos y Migración SQL (`20261031000200_breast_molecular_subtypes.sql`)**:
  - Creado enum `molecular_subtype` con los 5 subtipos biológicos deterministas: `'luminal_a'`, `'luminal_b_her2neg'`, `'luminal_b_her2pos'`, `'her2_enriquecido'`, `'triple_negativo'`.
  - Agregada columna `questions.molecular_subtypes molecular_subtype[]` e índice GIN `idx_questions_molecular_subtypes`.
  - Actualizada la función `content_payload(questions)` para excluir `molecular_subtypes` del cálculo de hash de versión (permite clasificación de metadatos clínicos sin saltar versiones).
  - Renombrados los escenarios clínicos según especificación clínica:
    - `rh-adyuvante` → "RH+/HER2− temprano" (slug sin cambios).
    - `rh-metastasico` → "RH+/HER2− metastásico" (slug sin cambios; compartido por Luminal A y Luminal B HER2−).
    - `her2-temprano`, `her2-metastasico`, `tn-temprano`, `tn-metastasico` vinculados a sus subtipos permitidos.
  - Creada tabla relacional `scenario_molecular_subtypes` con RLS y sincronización bidireccional automática mediante triggers.
  - Implementado trigger de integridad `check_question_molecular_subtypes_trigger` sobre `questions`: valida que los subtipos declarados en la pregunta pertenezcan a los subtipos permitidos del escenario (`NEW.molecular_subtypes && allowed_subtypes`).
  - Actualizada la vista pública `questions_public` exponiendo la columna `molecular_subtypes`.
- **Clasificador Determinista (`pipeline/src/utils/molecularSubtype.ts`)**:
  - Implementada la extracción y clasificación determinista según las reglas del Dr. Ramírez basadas en `re_pct`, `rp_pct`, `ki67_pct` y `her2_status` (extraídos de `vignette_data` y texto de viñeta).
  - Manejo de casos equívocos (IHC 2+ sin ISH) asignando los subtipos compatibles según RE:
    - Con RE ≥ 1 %: `luminal_b_her2pos` + el luminal HER2− correspondiente (`luminal_a` si Ki-67 < 20 % y RP ≥ 20 %, o `luminal_b_her2neg` en otro caso).
    - Con RE < 1 %: `her2_enriquecido` + `triple_negativo`.
  - Preguntas de principios generales HER2+ (cardiotoxicidad, duración, esquemas sin antraciclinas) asignadas a `[luminal_b_her2pos, her2_enriquecido]`.
  - 14 pruebas unitarias dedicadas en `pipeline/tests/molecularSubtype.test.ts`.
- **Clasificación y Actualización de Contenido Existente**:
  - Clasificadas las 25 preguntas del escenario `her2-temprano`.
  - Actualizadas en base de datos local `ot` con registro en `review_events` (actor `system`, nota `'Clasificación por subtipo molecular'`).
- **Pipeline y Verificador**:
  - Actualizados esquemas `pipeline/schemas/caso_clinico.schema.json` y `pregunta_control.schema.json`.
  - Actualizado prompt `pipeline/prompts/caso_clinico.v3.md` con instrucciones explícitas de clasificación biológica.
  - Agregado control de verificación `molecular_subtypes_match` (severidad `block`) en `pipeline/src/verify/verifier.ts`.
  - Adaptado `importer.ts` para inferir/validar `molecular_subtypes`.
- **Frontend y UX de Práctica**:
  - Actualizados tipos en `app/src/lib/database.types.ts`.
  - Creado módulo de constantes `app/src/features/practice/constants/molecularSubtypes.ts` con definición de los 5 subtipos y sus 9 rutas de navegación clínica.
  - Actualizado selector de práctica `PracticeSelector.tsx`: botones/pestañas sobrias para los 5 subtipos, selección de estadio Temprano / Metastásico con mapeo determinista a los 6 escenarios (incluyendo `rh-metastasico` compartido).
  - Integrado distintivo sobrio `subtypeBadge` en `QuestionRunner.tsx` y en `PieceResidentPreview.tsx` de la mesa de revisión.
  - Actualizado servicio `practiceService.ts` para soportar filtrado opcional por subtipo en `fetchQuestionsForScenario`.
- **Documentación y Pruebas**:
  - Actualizados `docs/PRODUCT.md` y `docs/ROADMAP.md` (F10).
  - Sincronizado `supabase/seed.sql` con los nombres y subtipos de los escenarios.
  - Agregadas pruebas de comportamiento en `supabase/tests/behavior.sql` (Sección 9).
  - Agregadas pruebas unitarias en `app/src/features/practice/PracticePage.test.tsx` (navegación por 5 subtipos, escenario metastásico compartido y renderizado de badge en caso clínico).

---

### Tabla de Clasificación Molecular — Escenario her2-temprano (25 casos)

| ID corto | Título | RE | RP | Ki-67 | HER2 | Subtipos asignados | Estado |
|---|---|---|---|---|---|---|---|
| `efbb779a` | Caída asintomática de la FEVI y reevaluación de duración en hospital distrital | — | — | — | 3+ / Pos | **Luminal B HER2+, HER2 enriquecido** | rejected |
| `d4eca6e8` | Caída de la FEVI durante el bloqueo anti-HER2 adyuvante | — | — | — | 3+ / Pos | **Luminal B HER2+, HER2 enriquecido** | published |
| `051c3daa` | Desescalamiento adyuvante con paclitaxel semanal y trastuzumab en mujer de 72 años en recursos óptimos | 85 % | 75 % | — | 3+ / Pos | **Luminal B HER2+** | published |
| `8b533c24` | Desescalamiento terapéutico en mujer de 74 años en hospital de recursos limitados | 90 % | 80 % | 15 % | 3+ / Pos | **Luminal B HER2+** | published |
| `27fbc284` | Disfunción ventricular asintomática por trastuzumab y reinicio tras normalización en recursos óptimos | — | — | — | 3+ / Pos | **Luminal B HER2+, HER2 enriquecido** | published |
| `e7585a57` | Duración de trastuzumab con suministro restringido | 85 % | — | — | 3+ / Pos | **Luminal B HER2+** | published |
| `beaf2823` | Duración del trastuzumab adyuvante en hospital provincial con restricciones de suministro (Tier 2) | — | — | — | 3+ / Pos | **Luminal B HER2+, HER2 enriquecido** | published |
| `5a7571bd` | Enfermedad residual en HER2+ con receptores hormonales positivos | 90 % | 50 % | — | 3+ / Pos | **Luminal B HER2+** | published |
| `b2453e6c` | HER2 equívoco (2+) en centro de recursos limitados sin hibridación in situ | 80 % | 70 % | 18 % | 2+ (equívoco) | **Luminal B HER2+, Luminal A** | published |
| `1ddd00e6` | HER2 equívoco (2+) en centro de recursos óptimos con laboratorio de citogenética molecular | 90 % | 60 % | 25 % | 2+ (equívoco) | **Luminal B HER2+, Luminal B HER2−** | published |
| `ddf6d573` | HER2 equívoco (2+) por inmunohistoquímica | 0 % | 0 % | 50 % | 2+ (equívoco) | **HER2 enriquecido, Triple negativo** | published |
| `d96a17ee` | HER2+ con enfermedad residual en un centro con recursos limitados | 0 % | 0 % | — | 3+ / Pos | **HER2 enriquecido** | published |
| `d958170e` | HER2+ con enfermedad residual invasiva tras neoadyuvancia | 0 % | 0 % | 40 % | 3+ / Pos | **HER2 enriquecido** | published |
| `44f4eb45` | HER2+ con ganglios positivos operada de entrada | 0 % | 0 % | 35 % | 3+ / Pos | **HER2 enriquecido** | published |
| `89d94d8a` | HER2+ con ganglios positivos operada de entrada en recursos limitados | 0 % | 0 % | — | 3+ / Pos | **HER2 enriquecido** | published |
| `f2c6ae48` | HER2+ con receptores hormonales positivos y enfermedad residual | 80 % | 30 % | — | 3+ / Pos | **Luminal B HER2+** | published |
| `5c04e125` | HER2+ con respuesta patológica completa | 0 % | 0 % | — | 3+ / Pos | **HER2 enriquecido** | published |
| `b5447cfc` | HER2+ pequeño con ganglios negativos: ¿doble bloqueo? | 90 % | 60 % | 20 % | 3+ / Pos | **Luminal B HER2+** | published |
| `37d04e66` | Optimización de la duración de trastuzumab en hospital distrital ante desabastecimiento (Tier 3) | — | — | — | 3+ / Pos | **Luminal B HER2+, HER2 enriquecido** | rejected |
| `a1b11916` | Respuesta patológica completa en recursos limitados | 0 % | 0 % | — | 3+ / Pos | **HER2 enriquecido** | published |
| `cc2e2287` | Selección de esquema no antracilínico con carboplatino vs AC-TH en hospital general de recursos intermedios | — | — | — | 3+ / Pos | **Luminal B HER2+, HER2 enriquecido** | published |
| `a08501d2` | Selección de régimen adyuvante sin antraciclinas con doble bloqueo (TCHP) en paciente con riesgo cardíaco y ganglios positivos en recursos óptimos | — | — | — | 3+ / Pos | **Luminal B HER2+, HER2 enriquecido** | auto_verified |
| `92456bfe` | Toxicidad esperable con el doble bloqueo adyuvante | 0 % | — | — | 3+ / Pos | **HER2 enriquecido** | published |
| `920f72e1` | Trastuzumab tras completar la quimioterapia adyuvante | 0 % | 0 % | — | 3+ / Pos | **HER2 enriquecido** | published |
| `fc67da34` | Vigilancia cardíaca durante trastuzumab adyuvante | 70 % | — | — | 3+ / Pos | **Luminal B HER2+** | published |

---

### Archivos principales
- `supabase/migrations/20261031000200_breast_molecular_subtypes.sql` — Migración DDL con enum, columnas, junction, triggers y sincronización.
- `pipeline/src/utils/molecularSubtype.ts` — Regla determinista de clasificación y extracción de biomarcadores clínicos.
- `pipeline/tests/molecularSubtype.test.ts` — 14 pruebas unitarias para todas las ramas biológicas de clasificación.
- `pipeline/src/verify/verifier.ts` — Verificador de concordancia de subtipos moleculares (control `molecular_subtypes_match`, severidad `block`).
- `pipeline/schemas/caso_clinico.schema.json` — Esquema JSON exigiendo `molecular_subtypes`.
- `pipeline/prompts/caso_clinico.v3.md` — Prompt del caso clínico con instrucción obligatoria de subtipos.
- `app/src/features/practice/constants/molecularSubtypes.ts` — Definición de los 5 subtipos y sus 9 rutas de navegación clínica.
- `app/src/features/practice/components/PracticeSelector.tsx` — Selector de práctica adaptado a la taxonomía por subtipos y estadios.
- `app/src/features/practice/components/QuestionRunner.tsx` — Visualizador de casos con distintivo sobrio de subtipo biológico.
- `app/src/features/practice/PracticePage.test.tsx` — Pruebas unitarias de navegación y renderizado de subtipos.
- `docs/handoff/screenshots/mobile-practice-subtype-selector-390px.png` — Captura móvil a 390 px del selector de subtipos moleculares.
- `docs/handoff/screenshots/mobile-case-subtype-badge-390px.png` — Captura móvil a 390 px de caso clínico con badge de subtipo molecular.

---

### Verificación
- lint: ok (`eslint` + `stylelint` sin errores ni warnings en monorepo)
- typecheck: ok (`tsc --noEmit` sin errores en monorepo)
- tests: ok (276 pruebas pasando: 92 en app, 181 en pipeline, 3 en tokens)
- supabase/tests/run.sh: ok (100 % pasando en `ot_test`, incluyendo Sección 9 de subtipos)
- check-secrets: ok (0 credenciales secretas en git)
- Capturas (390 px):
  - `docs/handoff/screenshots/mobile-practice-subtype-selector-390px.png`
  - `docs/handoff/screenshots/mobile-case-subtype-badge-390px.png`

---

### Criterios de aceptación
- [x] Modelo de datos con enum `molecular_subtype` y columna `questions.molecular_subtypes`.
- [x] Escenarios renombrados (`rh-adyuvante` → "RH+/HER2− temprano", `rh-metastasico` → "RH+/HER2− metastásico").
- [x] Junction `scenario_molecular_subtypes` y trigger de integridad en `questions`.
- [x] Regla determinista en `pipeline/src/utils/molecularSubtype.ts` probada con pruebas unitarias.
- [x] Reclasificación de las 25 preguntas de `her2-temprano` con evento en `review_events`.
- [x] Tabla Markdown de clasificación incluida en el reporte de entrega.
- [x] Verificador de concordancia de subtipos moleculares en pipeline (severidad `block`).
- [x] Frontend de práctica adaptado a 5 subtipos moleculares y 9 rutas sobre 6 escenarios.
- [x] Distintivo de subtipo sobrio en resolución de caso.
- [x] Documentación actualizada en `docs/PRODUCT.md`, `docs/ROADMAP.md` y `supabase/seed.sql`.
- [x] Capturas móviles a 390 px de selector y caso clínico.

---

### Supuestos que tomé
- Para el caso equívoco `ddf6d573` (IHC 2+ con RE 0 %, RP 0 %), se asignaron `['her2_enriquecido', 'triple_negativo']` como subtipos biológicos plausibles según la regla de diagnóstico diferencial del Dr. Ramírez.
- El trigger `check_question_molecular_subtypes_trigger` verifica solapamiento (`NEW.molecular_subtypes && allowed_subtypes`), permitiendo que estos casos diagnósticos residan en `her2-temprano` para su estudio sin violar la restricción del escenario.

---

### Preguntas para el coordinador (bloquean o cambian el plan)
- Ninguna. La taxonomía, clasificador, migración y frontend están completamente alineados con la decisión clínica del Dr. Ramírez.

---

### Propuestas (fuera de alcance)
- En futuras fases de generación para `rh-adyuvante`, `rh-metastasico`, `tn-temprano` y `tn-metastasico`, el clasificador determinista `pipeline/src/utils/molecularSubtype.ts` puede ejecutarse directamente como paso de validación previo a la inserción en base de datos para garantizar consistencia biológica total.

---

### Siguiente tarea que propongo
- Generación de contenido para los escenarios restantes de mama (`rh-adyuvante`, `rh-metastasico`, `tn-temprano`, `tn-metastasico`) aprovechando el nuevo selector de 5 subtipos y 9 rutas.
