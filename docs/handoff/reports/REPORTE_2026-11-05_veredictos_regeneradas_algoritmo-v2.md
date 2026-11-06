# Reporte de Entrega · Veredictos, Regeneradas, Algoritmo v2 y Auditoría de Tiers

**Fecha:** 2026-11-05 / 2026-11-06  
**Rama:** `feat/F1.4-pasada-ux`  
**Destinatarios:** Dr. David Ramírez (Dueño del Producto) y Coordinador IA  

---

## 1. Resumen Ejecutivo y Estado General

- **Estado de la entrega:** Terminada.
- **Preguntas publicadas en remoto (`ot`):**
  - **Antes del Paso 1:** 225 preguntas.
  - **Después del Paso 1:** **238 preguntas** (Incremento exacto: **+13**).
- **Veredictos aplicados (19 piezas evaluadas):**
  - **13 Aprobadas** -> Publicadas (`status = 'published'`).
  - **3 Regeneradas** -> En cola de cambios (`status = 'changes_requested'`).
  - **3 Rechazadas** -> Descartadas formalmente (`status = 'rejected'`) con nota de revisión.
- **Redacción de las 3 piezas regeneradas:** Redactadas por el agente sin API de Gemini, con plantilla `caso_clinico.v6`, validadas con `verifyDraftAi` (18/18 checks aprobados cada una) y exportadas en `docs/review/<escenario>/2026-11-05-regeneradas.md`. **Ninguna fue publicada** (`status = 'auto_verified'`).
- **Algoritmo Clínico `her2-temprano` (v2):** Corregidos los 8 puntos del veredicto del coordinador. Pasa de 8 a **13 nodos** y de 7 a **14 aristas**, bifurcando DESTINY-Breast05 (T-DXd en residual de alto riesgo) vs KATHERINE (T-DM1), cerrando el hueco en cT1 cN0, incorporando hormonoterapia y neratinib adyuvante para RH+, y vinculando los 5 capítulos con UUIDs reales (`a1000001-...`). Todo permanece en **`draft_ai`** (cero publicación).
- **Actualización de `docs/TIERS.md`:** 3 filas agregadas (gemcitabina, nab-paclitaxel, doxorrubicina liposomal pegilada), commit realizado y `build:tiers` ejecutado.
- **Auditoría de fármacos en preguntas publicadas (`tier_drugs_available`):** Evaluadas las 238 preguntas publicadas; se reportan 5 piezas previas con discrepancias para revisión clínica del Dr. Ramírez (ninguna modificada).

---

## 2. Resultado Detallado de `apply-verdict` por Escenario

| Escenario | Total Evaluadas | Aprobadas (Publicadas) | Regeneraciones (`changes_requested`) | Rechazos (`rejected`) | Archivo de Veredicto Aplicado |
|---|---|---|---|---|---|
| `rh-her2neg-temprano` | 9 | **6** (`0b150529`, `3a84b945`, `8776b407`, `9f8f2afa`, `dfed3d9e`, `fcf93892`) | **2** (`8a54306f`, `11205aea`) | **1** (`c7f3393c` duplica a `480ccfc7`) | `docs/review/rh-her2neg-temprano/2026-11-05-veredicto-regeneradas.json` |
| `tn-temprano` | 1 | **1** (`687ecd79`) | 0 | 0 | `docs/review/tn-temprano/2026-11-05-veredicto-regeneradas.json` |
| `her2-metastasico` | 4 | **1** (`e1ea6d87`) | **1** (`601de8f9`) | **2** (`4c385a74` cita errónea, `66cf5f16` duplica `ef128250`) | `docs/review/her2-metastasico/2026-11-05-veredicto-regeneradas.json` |
| `rh-her2neg-metastasico` | 2 | **2** (`bc9ee6f4`, `cf5b8b2c`) | 0 | 0 | `docs/review/rh-her2neg-metastasico/2026-11-05-veredicto-regeneradas.json` |
| `tn-metastasico` | 3 | **3** (`15953151`, `3d0ce28c`, `a6b80bd0`) | 0 | 0 | `docs/review/tn-metastasico/2026-11-05-veredicto-regeneradas.json` |
| **TOTAL GENERAL** | **19** | **13** | **3** | **3** | — |

---

## 3. Redacción y Verificación de las 3 Piezas Regeneradas

Las 3 piezas fueron redactadas siguiendo estrictamente las instrucciones del coordinador, la plantilla `caso_clinico.v6` y los abstracts oficiales de PubMed:

### 1. `cd9beb56-2b08-4207-a1ef-6ed689de1fbd` (Sustituye a `8a54306f`)
- **Escenario:** `rh-her2neg-temprano` | **Tier:** 2 (Recursos limitados con pago parcial) | **Versión:** v4 | **Estado:** `auto_verified`
- **Corrección clínica:** Se corrigió el estadio clínico inicial a **IIIA** (cT3 cN1 M0) y el puntaje CPS+EG posneoadyuvancia a **3** (derivado de IIIA, grado 3, RE+ y residuo ypT2 ypN1a). Se mantiene como indicación de olaparib adyuvante por 1 año según OlympiA (criterio CPS+EG ≥ 3).
- **Cifras de eficacia:** Copiadas literales del abstract de OlympiA (iDFS a 3 años 85.9% vs 77.1%; HR 0.58, IC 99.5%: 0.41 a 0.82, P < 0.001; DDFS a 3 años 87.5% vs 80.4%; HR 0.57, IC 99.5%: 0.39 a 0.83).
- **Verificación automática:** **18/18 checks aprobados** (0 bloqueos, 0 advertencias).

### 2. `c53b3af3-dcdc-4913-b190-e4f1dd80bf1f` (Sustituye a `11205aea`)
- **Escenario:** `rh-her2neg-temprano` | **Tier:** 3 (Recursos limitados) | **Versión:** v4 | **Estado:** `auto_verified`
- **Corrección clínica:** Se desvinculó el metaanálisis de dosis densas de EBCTCG y se vinculó el ensayo **SOFT** (`10.1056/nejmoa1803164`). En premenopáusicas con cáncer luminal A pT2 pN0 de bajo riesgo clínico que no requirieron quimioterapia, el pronóstico con tamoxifeno en monoterapia a 8 años es excelente (>95% DFS), no siendo mandatoria la supresión ovárica.
- **Verificación automática:** **18/18 checks aprobados** (0 bloqueos, 0 advertencias).

### 3. `60e3488a-d502-4016-9ed4-c1ad2d2a3112` (Sustituye a `601de8f9`)
- **Escenario:** `her2-metastasico` | **Tier:** 2 (Recursos limitados con pago parcial) | **Versión:** v4 | **Estado:** `auto_verified`
- **Corrección clínica:** Se reescribió la viñeta con **progresión tumoral simultánea intra y extracraneal** tras 10 meses de primera línea con trastuzumab + taxano. La respuesta correcta integra control ablativo local con radiocirugía estereotáctica (SRS) para oligometástasis encefálicas y rescate sistémico con **lapatinib + capecitabina**, único estándar oral con penetración cerebral disponible en recursos limitados con pago parcial. Distractor tucatinib fundamentado con cifras de HER2CLIMB (PFS cerebral a 1 año 24.9% vs 0%, HR 0.48) aclarando su restricción exclusiva a Acceso completo.
- **Verificación automática:** **18/18 checks aprobados** (0 bloqueos, 0 advertencias).

---

## 4. Algoritmo Clínico `her2-temprano` v2 (Corrección de los 8 Puntos)

El algoritmo fue reconstruido y guardado en estado **`draft_ai`** en la base remota:

| Punto del Veredicto | Corrección Implementada en v2 |
|---|---|
| **1. Residual alto riesgo (DESTINY-Breast05)** | Creado nuevo nodo de decisión `NODE_9_RESIDUAL_DECISION` ("¿Residual de alto riesgo: ypN+ o inoperable cT4/cN2-3 inicial?"). Rama SÍ -> `NODE_10_TDXD` (**T-DXd 5.4 mg/kg × 14 ciclos**, DESTINY-Breast05). Rama NO -> `NODE_8_KATHERINE` (**T-DM1 3.6 mg/kg × 14 ciclos**, KATHERINE). En Tier 2/3 se indica continuar trastuzumab como mejor alternativa disponible. |
| **2. Hueco en nodo 2** | Rama NO renombrada a **`NO (cT1 cN0)`**. En `tier_note` se explicita que en tumores cT1c cN0 (1.1–2.0 cm) la neoadyuvancia es una alternativa aceptada para facilitar cirugía conservadora o evaluar respuesta in vivo. |
| **3. Ramas posquirúrgicas primarias** | Desde `NODE_3_SURGERY` se agregaron dos ramas: `NODE_11_SURG_PT1A` (pT1a pN0 ≤ 0.5 cm -> considerar trastuzumab ± paclitaxel o seguimiento exclusivo) y `NODE_12_SURG_HIGH_RISK` (hallazgo de pN+ o pT2+ inesperado -> quimioterapia adyuvante AC-TH o TCH + trastuzumab por 1 año ± pertuzumab si pN+ en acceso completo). |
| **4. UUIDs reales en capítulos** | Mapeados los UUIDs reales (`a1000001-...`) en `scripts/import-her2-temprano-algorithm.ts`, `docs/review/her2-temprano/2026-11-05-algoritmo-draft.md`, `chapter_nodes` y `ChapterReader.tsx`. |
| **5. Cobertura de tumores RH+** | Creado `NODE_13_ENDOCRINE_NERATINIB` al que convergen las ramas adyuvantes: terapia endocrina por 5 a 10 años (tamoxifeno o IA) si RE/RP+. En acceso completo se detalla neratinib por 1 año tras trastuzumab en alto riesgo (ExteNET). |
| **6. IHC 2+ sin ISH en Tier 3** | En `tier_note` del `NODE_1_DIAG` se declara explícitamente: en recursos limitados sin acceso a ISH, un IHC 2+ no clasifica como HER2+ y debe referirse a un centro con ISH o manejarse como HER2−. |
| **7. Pertuzumab en pCR (APHINITY)** | En `NODE_7_COMPLETE` se especifica que pertuzumab se continúa adyuvante hasta 1 año exclusivamente si había compromiso ganglionar inicial (cN+ al diagnóstico) y solo en acceso completo. |
| **8. Tier 2/3 en residual** | En `NODE_8_KATHERINE` y `NODE_10_TDXD` se aclara que continuar trastuzumab hasta 1 año es la mejor alternativa alcanzable pero no equivale a T-DM1/T-DXd. |

**Exportes generados:**
- Archivo legible de nodos y aristas: `docs/review/her2-temprano/2026-11-05-algoritmo-draft.md`.
- Captura PNG del algoritmo completo: `docs/handoff/screenshots/f5-algoritmo-her2-temprano.png`.

---

## 5. Auditoría de Fármacos Publicados (`tier_drugs_available`)

Tras actualizar `docs/TIERS.md` con las 3 filas aprobadas (gemcitabina, nab-paclitaxel, doxorrubicina liposomal pegilada) y corregir `build-tiers.ts` para ignorar la tabla informativa inicial de códigos de tiers, se evaluaron las **238 preguntas publicadas**:

### Infracciones detectadas (5 piezas previas, no modificadas):
1. **`c0288ae6`** (`tn-metastasico`, Tier 3): La opción correcta prescribe carboplatino fundamentándose en "pacientes con mutación germinal en BRCA1/2"; la prueba germinal BRCA1/2 está restringida a Tier 1 y 2.
2. **`123ee13e`** (`her2-metastasico`, Tier 3): La opción correcta prescribe "Lapatinib oral", disponible desde Tier 2 (no en Tier 3).
3. **`6052605b`** (`her2-metastasico`, Tier 2): Plantea manejo de toxicidad de tucatinib en Tier 2, pero tucatinib está disponible exclusivamente en Tier 1 (Acceso completo).
4. **`f7d934ce`** (`her2-metastasico`, Tier 2): Prescribe el triplete con tucatinib en Tier 2, fármaco restringido a Tier 1.
5. **`e3183cc0`** (`her2-metastasico`, Tier 2): Manejo de elevación de transaminasas por tucatinib en Tier 2, fármaco restringido a Tier 1.

*Ninguna de estas 5 piezas fue modificada; quedan listadas para la revisión clínica y eventual decisión de regeneración del Dr. Ramírez.*

---

## 6. Verificación de Suites de Calidad

- **ESLint (`npm run lint`):** **OK** (0 warnings, 0 errores en `app` y `pipeline`).
- **TypeScript (`npm run typecheck`):** **OK** (0 errores en `app` y `pipeline`).
- **Vitest (`npm run test`):** **OK** (399 tests pasando en verde):
  - Tokens: 4/4 pasados.
  - App: 120/120 tests pasados (43 archivos).
  - Pipeline: 275/275 tests pasados (17 archivos).
- **Pruebas SQL (`supabase/tests/run.sh`):** No aplica en entorno local sin daemon de Docker (`/var/tmp/otpg`), como se documentó en `REPORTE_F3.5`. No se modificaron esquemas ni migraciones de Supabase en este lote.

---

## 7. Archivos Principales Afectados

- `docs/TIERS.md` — 3 filas añadidas para Mama.
- `scripts/build-tiers.ts` y `pipeline/data/tiers.json` — Clasificación depurada de 27 recursos sin códigos espurios.
- `scripts/apply-all-verdicts.ts` — Script ejecutor de veredictos que aplicó en vivo las 19 piezas.
- `scripts/regenerate-3-items.ts` — Redacción, inserción en draft y verificación automática de las 3 piezas regeneradas.
- `scripts/export-3-regen-md.ts` — Exportador de las 3 piezas a los archivos markdown de revisión.
- `scripts/import-her2-temprano-algorithm.ts` — Importador del algoritmo clínico v2 (13 nodos, 14 aristas) en `draft_ai`.
- `docs/review/her2-temprano/2026-11-05-algoritmo-draft.md` — Especificación de nodos y aristas v2.
- `app/src/features/learn/services/learnService.ts` — Integración de `nodes` y `edges` en `getScenarioRoute`.
- `app/src/features/learn/components/ChapterReader/ChapterReader.tsx` — Vinculación del lector de capítulos con UUIDs reales.
- `docs/handoff/screenshots/f5-algoritmo-her2-temprano.png` — Captura actualizada del algoritmo.
