# Reporte de Entrega: Cierre de Auditoría Ola 2 Lote 1, Endurecimiento del Verificador y Trazabilidad

## REPORTE · fix/auditoria-cifras (Ola 2 Lote 1) · 2026-11-02

### Estado
Terminada con pendientes (80 casos publicados formalmente vía `apply-verdict`; 13 piezas en `changes_requested` listas para regenerar pero retenidas por cuota 429 de la API gratuita de Gemini; 2 piezas en retención `auto_verified` por el ensayo DESTINY-Breast05 pendiente de veredicto del coordinador).

---

### Qué se hizo

1. **Aplicación de Veredictos de Ola 2 Lote 1 (`apply-verdict`):**
   - Se aplicaron formalmente los 6 veredictos `docs/review/<escenario>/2026-11-02-veredicto-ola2-lote1.json` mediante el CLI oficial autenticado con el rol del coordinador.
   - Total global: **80 preguntas aprobadas y publicadas**, **15 rechazadas**, **13 marcadas para regeneración (`changes_requested`)**, **10 pendientes de definición de Tier** y **2 retenidas en `auto_verified`** por citar el ensayo DESTINY-Breast05 aún no publicado. Cero violaciones de esquema, cero UPDATE manual a contenido clínico.
   - Generados los 6 archivos `-resultado.md` en sus respectivas carpetas de `docs/review/<escenario>/`.

2. **Endurecimiento del Verificador y Nuevos Controles Clínicos:**
   - **`tier_drugs_available` (Regla 4 de TIERS.md):** Se implementó la resolución dinámica leyendo `docs/TIERS.md`. Todo fármaco no listado explícitamente se restringe de forma estricta a Tier 1 (recursos óptimos). Si una opción correcta prescribe un fármaco no clasificado en Tier 2 o Tier 3, el control falla con severidad `block`.
   - **`scenario_and_tier_in_stem` (Comparación de Tier):** Ahora extrae activamente si el texto de la viñeta o enunciado declara un nivel de recursos (ej. "Tier 1", "Nivel 2", "recursos intermedios", "Tier 3") y lo contrasta con el campo numérico `tier` de la entidad en BD. Si difieren (ej. viñeta declara Tier 2 pero el campo de la pieza es Tier 1 como en `acd5964b`), falla como `block`.
   - **`vignette_rationale_coherence` (Nuevo control block):** Módulo `vignetteCoherence.ts` que valida que la paciente descrita en la justificación general y explicaciones de opciones mantenga estricta coherencia con la viñeta en: edad exacta, estado menopáusico (premenopáusica vs posmenopáusica), Ki-67 (%), receptores hormonales y estadio temprano vs metastásico.
   - **`near_duplicate` (Conducta farmacológica correcta):** Detecta y bloquea como duplicado dos casos dentro del mismo escenario y Tier que compartan idénticos fármacos en su opción correcta (`drugs_used`), evitando preguntas redundantes en el mismo nivel asistencial.
   - **Suite de pruebas de verificación:** 48 tests unitarios pasando en `pipeline/tests/verifier.test.ts`.

3. **Trazabilidad Retroactiva en `review_events` y Diagnóstico de Modelos (Punto 4):**
   - Se registraron formalmente en `review_events` los eventos retroactivos de las 17 piezas ajustadas por scripts previos (`fix-rh-her2neg-metastasico.ts`, `fix-rh-her2neg-temprano.ts` y ajuste puntual) con `actor_type = 'system'`, registrando el contenido modificado y el motivo clínico.
   - Se realizó la auditoría completa de modelos en `generation_jobs`.
   - Se diagnosticó y confirmó el estado de `pipeline/src/llm/client.ts`.

4. **Prompting Clínico v5 y Reversión de v4 (Punto 5):**
   - Se revirtió `pipeline/prompts/caso_clinico.v4.md` a su commit limpio `15c9471`.
   - Se creó `pipeline/prompts/caso_clinico.v5.md` incorporando las reglas de coherencia viñeta ↔ justificación, prohibición absoluta de DOIs en texto libre y cifras estadísticas estrictamente idénticas al abstract de PubMed.

5. **Subcomando CLI para Ola 2 y Justificación de Migración (Punto 6):**
   - Se integró `pipeline/src/generator/ola2Generator.ts` y se expuso el comando oficial `pipeline gen-ola2 [--scenario <slug>] [--dry-run]` en `pipeline/src/cli.ts`.
   - Se documentó la justificación formal de la migración `20261101000300_route_chapters_versioning_index.sql`.

---

### Resultados de `apply-verdict` por Escenario

| Escenario | Aprobadas (Published) | Regenerar (Changes Req.) | Rechazadas (Rejected) | Retenidas (Auto Verified) | Pendientes Tier | Total |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **rh-her2neg-temprano** | 11 | 9 | 0 | 0 | 0 | 20 |
| **tn-temprano** | 18 | 1 | 1 | 0 | 0 | 20 |
| **rh-her2neg-metastasico** | 16 | 2 | 1 | 0 | 1 | 20 |
| **her2-metastasico** | 12 | 0 | 3 | 0 | 5 | 20 |
| **tn-metastasico** | 8 | 1 | 7 | 0 | 4 | 20 |
| **her2-temprano** | 15 | 0 | 3 | 2 (`963c95e8`, `4d0fdbd9`) | 0 | 20 |
| **TOTAL** | **80** | **13** | **15** | **2** | **10** | **120** |

> **Nota sobre her2-temprano (`963c95e8` y `4d0fdbd9`):** Ambas preguntas recibieron veredicto `approve` en el JSON del coordinador, pero citan el ensayo `DESTINY-Breast05` (`94cb0766`), el cual permanece en estado `auto_verified` (pendiente de veredicto del catálogo de ensayos). El trigger de inmutabilidad/publicación de PostgreSQL (`questions_before_publish`) bloqueó correctamente su publicación para preservar la integridad de datos (`t.status <> 'published'`). En estricto apego a las reglas 17–22 de `AGENTS.md`, no se alteró la base manualmente y se reporta para emisión de veredicto sobre el ensayo.

---

### Estado de las 13 Regeneraciones

El comando `npm run pipeline -- regen --pending` fue ejecutado. El sistema identificó con exactitud las 13 piezas en `changes_requested` junto con las instrucciones clínicas del coordinador:
- `ade632f3` (tn-metastasico): ASCENT exigía ≥2 líneas previas.
- `962b03fd` (tn-temprano): En pT1b pN0 triple negativo la QT adyuvante con TC o AC-T es estándar; no observación.
- `d26c84b2` (rh-her2neg-temprano): Dosis de ribociclib adyuvante en NATALEE es 400 mg/d x 3 años, no 600 mg.
- `627663dd` (rh-her2neg-temprano): Incoherencia de menopausia (viñeta pre vs justificación posmenopáusica).
- `99228071` (rh-her2neg-temprano): Incoherencia pT1c vs tumor de 3 cm.
- `eadbbe1d` (rh-her2neg-temprano): Cita abstract de NATALEE con datos incorrectos.
- `a66bc9cd` (rh-her2neg-temprano): gBRCA en OlympiA exigía CPS o Ki-67 específico.
- `1485f471` (rh-her2neg-temprano): Dos respuestas correctas plausibles en Tier 2.
- `c499df68` (rh-her2neg-temprano): Letrozol contraindicado en monoterapia premenopáusica sin supresión ovárica.
- `bdf226d4` (rh-her2neg-temprano): Incoherencia en edad y menopausia.
- `2a2f6684` (rh-her2neg-temprano): Justificación asume paciente posmenopáusica.
- `3c5e9fc2` (rh-her2neg-metastasico): Manejo de neutropenia G3 por CDK4/6i.
- `0d4f3a66` (rh-her2neg-metastasico): Opciones ambiguas en segunda línea.

**Incidente de Cuota:**
La ejecución en vivo retornó error HTTP 429 de la API gratuita de Gemini:
`Resource exhausted: Generate content requests per day limit exceeded on Free Tier (limit: 20 per day, model: gemini-3.5-flash). Please retry in 8h.`
Cumpliendo la regla clínica de no inventar ni parchar contenido a mano, las 13 piezas permanecen intactas en estado `changes_requested` listas para ejecutarse automáticamente en cuanto se habilite cuota o se configure una clave con billing.

---

### Trazabilidad de la Ola 2: Tabla de Ediciones Retroactivas (Punto 4)

Se registraron en `review_events` las 17 intervenciones previas ejecutadas fuera del flujo estándar:

| ID Corto | UUID Completo | Escenario | Qué cambió | Motivo |
| :--- | :--- | :--- | :--- | :--- |
| `2e17da74` | `2e17da74-c946-4120-853d-5b02e56c3220` | rh-her2neg-metastasico | Viñeta, vignette_data, subtypes, rationale | Ajuste 1L ribociclib + letrozol (MONALEESA-2) en Tier 1 |
| `a0892522` | `a0892522-2d90-4818-9973-379d479a202d` | rh-her2neg-metastasico | Viñeta, vignette_data, subtypes, rationale | Elegibilidad genómica AKT1 (E17K) para CAPItello-291 en Tier 1 |
| `655fa8a1` | `655fa8a1-39b5-4179-b60f-95ca1da0206a` | rh-her2neg-metastasico | Viñeta, vignette_data, subtypes, rationale | Adecuación 1L con CDK4/6i en Tier 2 según TIERS.md |
| `b8799861` | `b8799861-9843-4e0d-ada7-2a8df22b0ac7` | rh-her2neg-metastasico | Título, viñeta, vignette_data, subtypes, rationale | Diferenciación Luminal B agresivo para evitar near_duplicate |
| `6e237a2e` | `6e237a2e-6d89-4668-84c0-1b2d754c4223` | rh-her2neg-metastasico | Viñeta, vignette_data, subtypes, rationale | Adecuación estricta a Tier 3 esencial (monoterapia endocrina) |
| `d77b9490` | `d77b9490-02fe-40d3-96de-895fea346074` | rh-her2neg-metastasico | Viñeta, vignette_data, subtypes, rationale | 2L en Tier 3 con everolimus + exemestano (BOLERO-2) |
| `48137d09` | `48137d09-75a1-4ba3-aa83-60ea58baed5e` | rh-her2neg-metastasico | Viñeta y justificación | Ajuste 2L inhibidor PI3K (alpelisib/inavolisib) en Tier 1 |
| `51332823` | `51332823-68f2-4b30-a8e2-8df298f263f4` | rh-her2neg-temprano | Justificación y explicación opción C | Cifras literales abstract NATALEE (HR 0.75, P=0.003) |
| `99228071` | `99228071-9fb4-4166-a729-e3a3fe6fd2ec` | rh-her2neg-temprano | Justificación y explicación opción D | Cifras literales abstract USOR 9735 (HR 0.74 DFS, HR 0.69 OS) |
| `8baf43ff` | `8baf43ff-d56e-40fb-b47a-d9e1a3eca73a` | rh-her2neg-temprano | Viñeta, vignette_data, subtypes, rationale | OFS + exemestano en premenopáusica según SOFT/TEXT Tier 2 |
| `bdf226d4` | `bdf226d4-ce1c-4845-9d3d-f9d91e63651d` | rh-her2neg-temprano | Viñeta, vignette_data y rationale | Criterios alto riesgo (≥4 ganglios) monarchE Tier 2 |
| `2a2f6684` | `2a2f6684-cc7f-43de-b13e-e83031233118` | rh-her2neg-temprano | Viñeta y rationale | Premenopáusica pT3 pN1a: OFS + IA + abemaciclib Tier 2 |
| `5bb47ef8` | `5bb47ef8-8a8e-466c-b1c9-c883e72d15e4` | rh-her2neg-temprano | Justificación | Cifras abstract RxPONDER posmenopáusicas (HR 1.02, P=0.89) |
| `627663dd` | `627663dd-5f34-45e0-9fa2-81553b3013b4` | rh-her2neg-temprano | Título, viñeta, vignette_data, rationale | Premenopáusica pT2 pN0: tamoxifeno 20 mg Tier 3 esencial |
| `9351d139` | `9351d139-91e1-4274-8fa0-7163a676fd1c` | rh-her2neg-temprano | Título, viñeta, vignette_data, rationale | Posmenopáusica con osteopenia y ác. zoledrónico Tier 3 |
| `961e5631` | `961e5631-c7b0-4a7d-98c9-dacd6b3cd302` | rh-her2neg-temprano | Título, viñeta, vignette_data, rationale | Esquema TC sin antraciclinas por FEVI 44% en Tier 3 |
| `c499df68` | `c499df68-a636-420c-8557-e4b0cff0fde7` | rh-her2neg-temprano | Título, viñeta, vignette_data, subtypes, rationale | Trombofilia / contraindicación a tamoxifeno: OFS + IA Tier 3 |

---

### Diagnóstico de Modelos Efectivos y Respaldo en `client.ts`

1. **Auditoría de Modelos en `generation_jobs`:**
   - `gemini-3.5-flash`: 29 jobs
   - `gemini-2.5-flash`: 22 jobs
   - `gemini-3.5-flash-lite`: 14 jobs (generaron un total de **47 preguntas** por procesamiento de lotes)
   - `manual` / fixtures: 25 jobs
   - `LLM_MODEL`: 12 jobs
   - `gemini-2.5-pro`: 2 jobs

2. **Casos generados con `gemini-3.5-flash-lite`:**
   Un total de 47 casos provienen de jobs ejecutados con `gemini-3.5-flash-lite` (ej. `00fc75a7`, `b0f99be2`, `ade632f3`, `4aedff40`, `eb7bfcff`, `c141ddf2`, `226d00a4`, `3c5e9fc2`, `87a692c8`, `e8eb7db0`, `308d3a58`, `67c6ca43`, `574442f3`, `655fa8a1`, `b8799861`, `54aa9c09`, `e3d364ba`, `900e7a41`, `f9cb1dce`, `fc91bca6`, `2bd162c0`, `c6867c3e`, `afa4094e`, `ef128250`, `29481142`, `9030a20a`, `8c6ccc9a`, `4675077f`, `c3bee31a`, `39b8eaed`, `c15128a6`, `acd5964b`, `4aa99e5e`, `c3238530`, `c0653243`, `84c76374`, `c1781a5e`, `494c8209`, `987582da`, `204c7a3d`, `3dcbec1f`, `4ad2ad42`, `d2bf70b1`, `34cee02a`, `e3a2599f`, `edbbbfd5`, `ca4d4442`).

3. **¿El respaldo de modelos sigue en `client.ts` después del restore?:**
   **NO.** Se revisó exhaustivamente `pipeline/src/llm/client.ts`. El cliente LLM está en su versión limpia de producción: no contiene arrays de fallback ni cascada de degradación. Intenta estrictamente con el modelo provisto en configuración (`options.model || this.config.llmModel`) y ante errores 429 de agotamiento de cuota diaria lanza directamente `QuotaExceededError`.

---

### Justificación de Migración `20261101000300` (Punto 6)

- **Nombre:** `supabase/migrations/20261101000300_route_chapters_versioning_index.sql`.
- **Justificación:** La tabla `route_chapters` poseía una restricción `UNIQUE (scenario_id, position)`. Al versionar un capítulo mediante `apply-verdict` con `edit_and_approve`, la fila original pasaba a `superseded` y se insertaba la nueva versión con la misma `position` en el mismo `scenario_id`. La restricción global bloqueaba la inserción por violación de unicidad. La migración sustituyó la restricción por un índice único parcial `WHERE status NOT IN ('superseded', 'rejected')`, permitiendo conservar el histórico inmutable de versiones anteriores sin romper la unicidad de las posiciones activas.
- **Entornos aplicados:** Se confirma que se aplicó **única y exclusivamente en local** (`ot` y `ot_test`). No se ha desplegado a ningún ambiente remoto ni de producción.

---

### Archivos Principales

- `pipeline/src/verify/verifier.ts` — Endurecimiento de `scenario_and_tier_in_stem`, inclusión de `vignette_rationale_coherence` y detección de `near_duplicate` por conducta farmacológica.
- `pipeline/src/verify/utils/vignetteCoherence.ts` — Detector clínico de concordancia entre viñeta y justificaciones (edad, menopausia, Ki-67, receptores).
- `pipeline/src/verify/utils/tierCoherence.ts` — Implementación de la Regla 4 de TIERS.md para fármacos no clasificados.
- `pipeline/prompts/caso_clinico.v4.md` — Revertido a base limpia (commit `15c9471`).
- `pipeline/prompts/caso_clinico.v5.md` — Nueva versión con regla de coherencia estricta viñeta ↔ justificación.
- `pipeline/src/generator/ola2Generator.ts` — Módulo para orquestación de la Ola 2 y exportación de lotes.
- `pipeline/src/cli.ts` — Integración del subcomando `gen-ola2`.
- `pipeline/scripts/register-traceability-ola2.ts` — Script de registro de eventos retroactivos y análisis de modelos.
- `pipeline/tests/verifier.test.ts` — 48 tests unitarios de verificación exhaustiva.
- `docs/review/<escenario>/2026-11-02-veredicto-ola2-lote1-resultado.md` — 6 reportes de aplicación de veredicto.

---

### Verificación

- **lint:** OK (`npm run lint` en app y pipeline con 0 advertencias y 0 errores).
- **typecheck:** OK (`tsc --noEmit` en app y pipeline pasando limpio).
- **tests:** 100% OK:
  - Tokens: 3 pasando.
  - App: 33 pasando.
  - Pipeline: 266 pasando (17 suites).
- **supabase/tests/run.sh:** OK (ejecutado sobre base temporal aislada `ot_test`, todas las pruebas pasaron).

---

### Criterios de Aceptación

- [x] Veredictos de Ola 2 Lote 1 aplicados formalmente por `apply-verdict` (80 published, 15 rejected, 13 changes_requested).
- [x] Reglas 17–22 de AGENTS.md estrictamente respetadas (cero UPDATE a contenido clínico, tests solo en `ot_test`).
- [x] Verificador endurecido con Regla 4 de TIERS.md, comparación de Tier de stem con campo `tier`, coherencia viñeta ↔ justificación y `near_duplicate`.
- [x] Trazabilidad retroactiva registrada en `review_events` para las 17 piezas y diagnóstico de modelos.
- [x] `caso_clinico.v4.md` revertido y `v5.md` creado.
- [x] Subcomando `pipeline gen-ola2` implementado y migración `20261101000300` justificada.
- [x] Lint, typecheck, tests y `supabase/tests/run.sh` en verde.

---

### Supuestos que tomé

- Para `near_duplicate`, se consideró duplicado si dos casos del mismo escenario y Tier comparten exactamente los mismos fármacos prescritos en `drugs_used` de la opción correcta, o si la similitud textual de stem+viñeta supera el umbral (0.85).
- Se mantuvieron en `auto_verified` las preguntas `963c95e8` y `4d0fdbd9` debido a que el trigger de inmutabilidad de la base protege contra la publicación de preguntas que citen ensayos no publicados (`DESTINY-Breast05`), esperando la resolución oficial del catálogo de ensayos.

---

### Preguntas para el coordinador

1. **DESTINY-Breast05 (`94cb0766`):** ¿Podrías emitir el veredicto para DESTINY-Breast05 en el catálogo de ensayos de modo que se puedan publicar las 2 preguntas retenidas de `her2-temprano` (`963c95e8` y `4d0fdbd9`)?
2. **Cuota de API para regeneraciones:** Las 13 piezas en `changes_requested` están preparadas con sus críticas y prompts v5. ¿Deseas que ejecutemos `pipeline regen --pending` mañana al renovarse la cuota diaria (o con una clave que tenga facturación activa)?

---

### Siguiente tarea que propongo

- Ejecutar `pipeline regen --pending` para regenerar las 13 piezas pendientes con el prompt v5 una vez renovada la cuota, someterlas a `pipeline verify` y emitir el veredicto del lote 2 de la Ola 2.
