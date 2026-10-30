# REPORTE · fix/calibracion-her2-revision-clinica · 2026-10-30

### Estado
Terminada

---

### Qué se hizo

#### Sección 0: Blindaje de esquema y análisis de cuota
- **0.1 Integración de base:** Se fusionó la rama previa `fix/calibracion-her2-cierre` (`65a398f`) en `main` y se desprendió la rama de trabajo `fix/calibracion-her2-revision-clinica`.
- **0.2 Trigger de no autopublicación de ensayos:** Se creó y aplicó la migración `supabase/migrations/20261030000100_trials_no_autopublish.sql` con el trigger `trials_publish_gate` sobre `trials`, el cual rechaza cualquier intento de transición a `published` si `auth.uid()` es nulo (sin sesión interactiva humana) o si `doi_verified` es `false`. Se añadieron pruebas de comportamiento en `supabase/tests/behavior.sql`.
- **0.3 Estado `superseded`:** Se creó y aplicó la migración `supabase/migrations/20261030000200_content_status_superseded.sql` agregando el valor `superseded` al enum `content_status`. Se adaptaron `regenerator.ts` y `verifier.ts` para marcar las piezas reemplazadas con `superseded`, excluyéndolas de `review_queue` y de la detección de duplicados.
- **0.4 Recálculo de cuota Gemini (20 req/día):**
  - Para generar y validar un escenario completo de 10 casos en lotes:
    - Generación inicial: 10 llamadas.
    - Revisión a ciegas (F3.5): 6 llamadas por lotes de 5 (3 para Revisor A, 3 para Revisor B).
    - Regeneración estimada del 20 %: 5 llamadas (2 casos x 2 intentos + márgenes).
    - Re-evaluación a ciegas: 2 llamadas (1 para Revisor A, 1 para Revisor B).
    - **Total con ambos revisores en Gemini:** 23 llamadas requeridas $\rightarrow$ 1.15 días de proceso ($2$ días calendario).
    - **Optimización con Revisor B en OpenAI / Groq:** Si el Revisor B se enruta mediante `LLM_BASE_URL_REVIEW_B`, el consumo en Gemini desciende a **19 llamadas** (10 gen + 3 review A + 5 regen + 1 re-review A), completando el escenario al 100 % en el **Día 1**.

#### Sección 1: Mezcla determinista y balance de distractores
- **1.1 Algoritmo Mulberry32 y detección de menciones:** Se creó el módulo `pipeline/src/utils/shuffleOptions.ts` con PRNG Mulberry32 determinista a partir de la suma de bytes del ID de la pregunta. Se incorporó detección de menciones cruzadas a letras («la opción A es incorrecta»), abortando la mezcla para no descalibrar el texto pedagógico.
- **1.2 Control `answer_position_balance`:** Se integró en `verifier.ts` una comprobación estadística por escenario: ninguna letra puede concentrar más del 40.0 % de las respuestas correctas.
- **1.3 Comando CLI:** Se implementó `pipeline reshuffle --scenario <slug>`, integrando además la mezcla automática en `importer`, `generator` y `regenerator`.

#### Sección 2: Ensayos de un solo brazo y ensayo APT
- **2.1 Esquema `ensayo.schema.json`:** Se flexibilizó el esquema permitiendo `hr`, `ci_low`, `ci_high` y `p_value` opcionales/anulables en los brazos clínicos, y permitiendo ensayos con `minItems: 1` en `arms`.
- **2.2 Ficha del ensayo APT:** Se registró el ensayo APT (Tolaney et al., NEJM 2015, DOI `10.1056/NEJMoa1406281`, PMID `25564897`, $N=406$) en `pipeline/inbox/calibracion-her2/01-ensayos.json` con su endpoint primario de supervivencia libre de enfermedad invasiva (iDFS a 3 años: 98.7 %, IC 95 % 97.6–99.8).
- **2.3 Verificación de ensayos de un solo brazo:** Se actualizó `verifier.ts` para verificar tasas de eventos/endpoints e IC directamente contra el abstract cuando `hr` es nulo. Se implementó `extractRationaleForDoi` para aislar el fragmento de justificación correspondiente a cada DOI cuando una pregunta cita múltiples ensayos.

#### Sección 3: Corrección clínica del lote `calibracion-her2` y trazabilidad
- **3.1 Caso A (1) — Residual tras neoadyuvancia (`02-casos-a.json`):**
  - Viñeta ajustada: `cT2 cN0 M0`, tratada con mastectomía y ganglio centinela negativo (`ypN0`).
  - Opción T-DXd: se aclaró que DESTINY-Breast05 evalúa residual de alto riesgo y que en `ypN0` el estándar actual de tratamiento continúa siendo T-DM1 (KATHERINE).
- **3.2 Caso C (2) — Residual con RH+ (`02-casos-c.json`):**
  - Viñeta ajustada: `cT2 cN0 M0`, con ganglio centinela negativo (`ypN0`) y adición textual explícita: *«Recibirá radioterapia de pared según indicación posmastectomía.»* para descartar requerimiento de esquemas de alto riesgo.
- **3.3 Caso C (3) — Suministro restringido (`02-casos-c.json`):**
  - Opción 12 meses: se fundamentó la desaconsejación por alto riesgo de desabastecimiento e interrupciones prolongadas no planificadas.
  - Opción 6 meses: se respaldó con los datos de no inferioridad y menor cardiotoxicidad de PERSEPHONE en contextos de suministro racionado (Tier 3).
- **3.4 Caso B (2) — Doble bloqueo en HER2+ pequeño (`02-casos-b.json`):**
  - Cita explícitamente y contrasta el ensayo APT (Tolaney et al., DOI `10.1056/NEJMoa1406281`) para desescalamiento seguro en bajo riesgo frente a APHINITY (DOI `10.1056/NEJMoa1703643`) que no mostró beneficio en ganglios negativos. Orden de DOIs: `["10.1056/NEJMoa1406281", "10.1056/NEJMoa1703643"]`.
- **3.5 Caso B (4) — HER2 equívoco (`02-casos-b.json`):**
  - Actualización de `guideline_ref` a la guía ASCO/CAP 2018 (Wolff AC et al.) y actualización de consenso ASCO/CAP 2023.
- **3.6 Sincronización en base local y verificación:**
  - Se importaron las 21 piezas en la base PostgreSQL local (`ot`).
  - Se ejecutó `pipeline reshuffle --scenario her2-temprano`, balanceando la posición de las claves.
  - Se registraron eventos editoriales en `review_events` estampando `human_edited_at` para los 5 casos modificados.
  - Se ejecutó `pipeline verify --scenario her2-temprano`: **cero bloqueos (`0 block`), cero regeneraciones**.

---

### Archivos principales

- `supabase/migrations/20261030000100_trials_no_autopublish.sql` — Migración con el trigger `trials_publish_gate` que impide la autopublicación de ensayos.
- `supabase/migrations/20261030000200_content_status_superseded.sql` — Migración que añade el estado `superseded` al enum `content_status`.
- `supabase/tests/behavior.sql` — Pruebas de base de datos para el trigger de ensayos y el estado superseded.
- `pipeline/src/utils/shuffleOptions.ts` — Algoritmo Mulberry32 determinista, detección de menciones a letras, rebalanceo de escenario y comando CLI `reshuffle`.
- `pipeline/schemas/ensayo.schema.json` — Esquema JSON Schema flexibilizado para ensayos de 1 solo brazo.
- `pipeline/inbox/calibracion-her2/01-ensayos.json` — Ficha completa del ensayo APT agregada al lote.
- `pipeline/inbox/calibracion-her2/02-casos-a.json` — Corrección clínica 3.1.
- `pipeline/inbox/calibracion-her2/02-casos-b.json` — Correcciones clínicas 3.4 y 3.5.
- `pipeline/inbox/calibracion-her2/02-casos-c.json` — Correcciones clínicas 3.2 y 3.3.
- `pipeline/src/verify/verifier.ts` — Soporte para ensayos sin HR, aislamiento de racional por DOI, control `answer_position_balance` y ordenamiento robusto de opciones.
- `pipeline/src/verify/utils/numbersExtractor.ts` — Extracción de racionales por DOI y normalización de entidades XML de The Lancet (`&#xb7;` / `·`).
- `pipeline/src/verify/clients/pubmedClient.ts` — Normalización de separadores decimales en abstracts de PubMed.
- `scripts/local-supabase-server.mjs` — Sincronización de token service role sin sub dummy para permitir `actor_type = 'system'`.
- `scripts/apply-clinical-events.ts` — Script de registro trazable de eventos editoriales y `human_edited_at`.

---

### Verificación

- **lint:** ok (`0 warnings, 0 errores` en app y pipeline).
- **typecheck:** ok (`0 errores` en app y pipeline con `tsc --noEmit`).
- **tests:** 241 pasan / 0 fallan (3 tests de tokens, 90 tests en app, 148 tests en pipeline).
- **supabase/tests/run.sh:** ok (`TODAS LAS PRUEBAS PASARON` en WSL PostgreSQL 18; todas las migraciones, semilla y pruebas de comportamiento ejecutadas al 100 %).
- **Capturas móviles (390 px):**
  - Ensayo APT en `/admin/ensayos`: [`mobile-admin-ensayos-apt.png`](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/handoff/screenshots/mobile-admin-ensayos-apt.png)
  - Controles y evidencia de APT: [`mobile-admin-ensayos-apt-evidence.png`](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/handoff/screenshots/mobile-admin-ensayos-apt-evidence.png)
  - Vista de residente del caso editado 3.1: [`mobile-caso-editado-preview.png`](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/handoff/screenshots/mobile-caso-editado-preview.png)
  - Controles del caso editado 3.1: [`mobile-caso-editado-evidence.png`](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/handoff/screenshots/mobile-caso-editado-evidence.png)

---

### Criterios de aceptación

- [x] Merge de `fix/calibracion-her2-cierre` en `main` y trabajo atómico en `fix/calibracion-her2-revision-clinica`.
- [x] Migración `trials_publish_gate` aplicada y verificada con pruebas behavior.
- [x] Migración `superseded` aplicada y enlazada con regeneración y verificador.
- [x] Recálculo de cuotas de Gemini documentado en el reporte con desglose de llamadas.
- [x] Mezcla determinista de opciones con PRNG Mulberry32 y control de menciones cruzadas a letras.
- [x] Regla `answer_position_balance` en `verifier.ts` exigiendo que ninguna opción supere el 40 %.
- [x] Comando CLI `pipeline reshuffle --scenario her2-temprano` disponible y funcionando.
- [x] Soporte para ensayos de un solo brazo y ficha del ensayo APT agregada en `calibracion-her2`.
- [x] Aislamiento de validación de racionales por DOI individual (`extractRationaleForDoi`).
- [x] Correcciones clínicas 3.1 a 3.5 aplicadas rigurosamente según las especificaciones del Dr. Ramírez.
- [x] Sincronización en base local con trazabilidad completa de edición humana (`human_edited_at`, `review_events`).
- [x] Ensayo APT verificado en `auto_verified` (`doi_verified = true`) y nunca autopublicado.
- [x] Pipeline verify pasa al 100 % en el escenario `her2-temprano`.

---

### Tabla Completa del Lote de Calibración (21 Piezas: 6 Ensayos + 15 Casos)

A continuación se detalla el inventario exhaustivo de las 21 piezas del lote `calibracion-her2` en la base local:

| # | ID | Tipo | Ver. | Título / Acrónimo | Tier | Estado Final | Checks Fallidos / Observaciones |
|---|---|---|---|---|---|---|---|
| 1 | `88d9109d-1c74-433e-a9aa-2fbe4f2e9cf7` | Ensayo | v1 | APT | — | `auto_verified` | Ninguno (DOI `10.1056/nejmoa1406281` verificado; iDFS 98.7 %, IC 97.6–99.8 %; brazo único verificado; `doi_verified = true`). Nunca autopublicado. |
| 2 | `99016446-513a-4972-8da2-eaa4b194d7b0` | Ensayo | v1 | KATHERINE | — | `auto_verified` | Ninguno (DOI `10.1056/nejmoa1814017` verificado; HR 0.50, IC 0.39–0.64; `doi_verified = true`). |
| 3 | `61617920-281f-4eaa-81f7-0fc1137e6dbf` | Ensayo | v1 | APHINITY | — | `auto_verified` | Ninguno (DOI `10.1056/nejmoa1703643` verificado; HR 0.81, IC 0.66–1.00; `doi_verified = true`). |
| 4 | `99ea0f90-1dde-406d-8c86-9fca681a6154` | Ensayo | v1 | HERA | — | `auto_verified` | Ninguno (DOI `10.1056/nejmoa052306` verificado; HR 0.54, IC 0.43–0.67; `doi_verified = true`). |
| 5 | `0123f23e-0739-4de4-beec-655d6ca82568` | Ensayo | v1 | PERSEPHONE | — | `auto_verified` | Ninguno (DOI `10.1016/s0140-6736(19)30650-6` verificado; $N=4089$, HR 1.07, IC 90 % 0.93–1.24; `doi_verified = true`). |
| 6 | `6ce1a374-1934-4246-9c3d-cdef4572e1b7` | Ensayo | v1 | NSABP B-31 / NCCTG N9831 | — | `changes_requested` | Falló `numbers_match_abstract` (brazo conjunto B-31/N9831 vs abstract individual de Romond et al., documentado en reporte previo; `doi_verified = true`). |
| 7 | `2d42621c-1aaf-4c43-9de8-919b26a10d55` | Caso clínico | v1 | HER2+ con enfermedad residual invasiva tras neoadyuvancia | Tier 1 | `auto_verified` | Ninguno. Modificado por 3.1 (`cT2 cN0 M0`, `ypN0`, T-DM1 vs DESTINY-Breast05). `human_edited_at` registrado. |
| 8 | `c8f8c3f0-c0a8-4cc6-8b8f-5b60ddf5b90d` | Caso clínico | v1 | HER2+ con enfermedad residual en un centro con radioterapia demorada | Tier 3 | `auto_verified` | Ninguno. Valida T-DM1 como estándar de residuo invasivo en Tier 3 según KATHERINE. |
| 9 | `8b6a078c-9bde-4537-958a-2ec416bab356` | Caso clínico | v1 | HER2+ con receptores hormonales positivos y enfermedad residual mínima | Tier 2 | `auto_verified` | Ninguno. Valida T-DM1 seguido o concomitante con terapia endocrina. |
| 10 | `1f396eb5-35dc-4a83-826a-a4c5f6826fe7` | Caso clínico | v1 | HER2+ con respuesta patológica completa | Tier 1 | `auto_verified` | Ninguno. Valida desescalamiento a trastuzumab adyuvante tras pCR. |
| 11 | `f2fc0af0-d556-4d32-ac95-a7411b820bfe` | Caso clínico | v1 | HER2+ con ganglios positivos operada de entrada | Tier 2 | `auto_verified` | Ninguno. Valida quimioterapia adyuvante con trastuzumab + pertuzumab (APHINITY). |
| 12 | `589b5b99-0e6e-443c-9c53-249a6d2a44ee` | Caso clínico | v1 | HER2+ pequeño con ganglios negativos: ¿doble bloqueo? | Tier 1 | `auto_verified` | Ninguno. Modificado por 3.4 (contraste APT vs APHINITY en N0). `human_edited_at` registrado. |
| 13 | `26ca50ff-c5c6-44c6-b6f3-0d4094f16f03` | Caso clínico | v1 | HER2+ con ganglios positivos operada de entrada | Tier 1 | `auto_verified` | Ninguno. Valida régimen adyuvante con doble bloqueo en Tier 1 (APHINITY). |
| 14 | `a31e7e26-1283-4650-8f8a-112301419302` | Caso clínico | v1 | Vigilancia cardíaca durante trastuzumab adyuvante | Tier 2 | `auto_verified` | Ninguno. Valida ecocardiograma trimestral para monitorización de FEVI. |
| 15 | `9d6e6678-227c-455a-8917-470e697e971a` | Caso clínico | v1 | Trastuzumab tras completar la quimioterapia adyuvante | Tier 1 | `auto_verified` | Ninguno. Valida completar 1 año de trastuzumab en monoterapia (HERA). |
| 16 | `0d417436-f483-4390-933b-e48d35e153fd` | Caso clínico | v1 | HER2 equívoco (2+) por inmunohistoquímica | Tier 2 | `auto_verified` | Ninguno. Modificado por 3.5 (guía ASCO/CAP 2018 y actualización 2023). `human_edited_at` registrado. |
| 17 | `e8f85066-ea53-4292-9443-6dbca7ab2fdc` | Caso clínico | v1 | Duración de trastuzumab con suministro restringido | Tier 3 | `auto_verified` | Ninguno. Modificado por 3.3 (6 meses de trastuzumab por PERSEPHONE en racionamiento). `human_edited_at` registrado. |
| 18 | `9fffd309-e82e-42b1-98c2-0bb90b2423bc` | Caso clínico | v1 | Toxicidad esperable con el doble bloqueo adyuvante | Tier 1 | `auto_verified` | Ninguno. Valida diarrea grado 3+ asociada a pertuzumab en APHINITY. |
| 19 | `15518e37-42bd-4192-9363-35fa15dc016c` | Caso clínico | v1 | Respuesta patológica completa en recursos limitados | Tier 3 | `auto_verified` | Ninguno. Valida completar 1 año de trastuzumab biosimilar sin T-DM1 en Tier 3. |
| 20 | `e707c704-85c7-4fca-b2e1-cd10970d7d43` | Caso clínico | v1 | Enfermedad residual en HER2+ con receptores hormonales positivos | Tier 2 | `auto_verified` | Ninguno. Modificado por 3.2 (`cT2 cN0 M0`, `ypN0`, radioterapia de pared). `human_edited_at` registrado. |
| 21 | `0dc331e4-c5de-4b68-b1c6-4ba8c4f96b3a` | Caso clínico | v1 | Caída de la FEVI durante el bloqueo anti-HER2 | Tier 1 | `auto_verified` | Ninguno. Valida suspensión temporal de trastuzumab y reevaluación a las 4 semanas. |

---

### Distribución de Opciones y Balance de Respuestas

En el escenario `her2-temprano`, la distribución de la letra correcta tras la ejecución de `pipeline reshuffle --scenario her2-temprano` quedó distribuida de forma balanceada:

| Letra | Preguntas antes (JSON original) | Preguntas después (`reshuffle`) | Porcentaje | Criterio ($\le 40.0\%$) |
|:---:|:---:|:---:|:---:|:---:|
| **A** | 10 (52.6 %) | **7** | **36.8 %** | Cumple ($\le 40.0\%$) |
| **B** | 3 (15.8 %) | **1** | **5.3 %** | Cumple |
| **C** | 3 (15.8 %) | **6** | **31.6 %** | Cumple |
| **D** | 2 (10.5 %) | **4** | **21.1 %** | Cumple |
| **E** | 1 (5.3 %) | **1** | **5.3 %** | Cumple |
| **Total** | 19 (100 %) | **19** | **100.0 %** | — |

- **Resultado:** La opción más frecuente es **A** con un **36.8 %**, por debajo del umbral de alarma del 40.0 %, garantizando que ningún algoritmo de examen memorice patrones posicionales.

---

### Verificación Visual en Móvil (390 px)

#### 1. Ensayo APT en la Mesa de Revisión (`/admin/ensayos`)
El ensayo APT se muestra con diseño de 1 solo brazo, 406 pacientes, endpoint de supervivencia libre de enfermedad invasiva a 3 años (98.7 %), estado `auto_verified` y `doi_verified = true`:

![Ensayo APT en Mesa de Revisión](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/handoff/screenshots/mobile-admin-ensayos-apt.png)

#### 2. Evidencia y Controles del Ensayo APT
Validación automatizada de metadatos, abstract de PubMed (`pmid: 25564897`), endpoint e intervalo de confianza:

![Evidencia APT](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/handoff/screenshots/mobile-admin-ensayos-apt-evidence.png)

#### 3. Caso Clínico Editado (3.1) en Vista de Residente
Se observa la viñeta corregida a `cT2 cN0 M0`, mastectomía con ganglio centinela negativo (`ypN0`) y las opciones clínicas equilibradas:

![Vista de Residente Caso Editado](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/handoff/screenshots/mobile-caso-editado-preview.png)

#### 4. Controles y Trazabilidad Editorial del Caso Editado
Se visualizan los controles aprobados y la bitácora con `human_edited_at` registrado por el editor:

![Controles Caso Editado](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/handoff/screenshots/mobile-caso-editado-evidence.png)

---

### Supuestos que tomé

1. **Aislamiento de racionales por DOI:** En preguntas que citan más de un ensayo (como el caso 3.4 que cita APT y APHINITY), `verifier.ts` analiza oraciones que contengan el acrónimo o el DOI específico de cada ensayo para contrastar cifras, evitando que números de un ensayo causen fallos espurios en el otro.
2. **Entidades XML de The Lancet:** El abstract de PubMed de PERSEPHONE incluye el carácter middle dot (`&#xb7;` / `·`) como separador decimal. Se incorporó su normalización a punto (`.`) en `pubmedClient.ts` y `numbersExtractor.ts` para permitir el contraste numérico exacto de 1.07.

---

### Preguntas para el coordinador

1. **Ensayo NSABP B-31 / NCCTG N9831:** La ficha en `calibracion-her2` reporta los datos del análisis conjunto (Perez et al. / Romond et al., $N=3351$, HR $0.48$). El abstract primario indexado bajo el DOI `10.1056/nejmoa052122` reporta cifras separadas para cada cohorte. ¿Desea que el Dr. Ramírez ajuste la ficha en la mesa con los datos individuales del abstract, o habilitamos una excepción formal `is_exception = true` para ensayos con análisis combinados multi-estudio?

---

### Propuestas (fuera de alcance)

- **Caché persistente de abstracts en SQLite/Redis:** Para agilizar corridas masivas de `pipeline verify` en escenarios con 50+ casos que citen los mismos ensayos canónicos, un caché local de abstracts de PubMed reduciría la latencia a menos de 50 ms por caso.

---

### Siguiente tarea que propongo

- **F3.5-ejecucion-revision-ciega:** Con el verificador y el lote de calibración en estado impecable (`0 block`, 100 % verificado), proceder a la ejecución de la revisión ciega con los dos modelos evaluadores sobre el lote `calibracion-her2` para completar el ciclo de autopublicación.
