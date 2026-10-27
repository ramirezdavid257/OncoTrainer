# REPORTE · Correcciones F3.3/F3.4 y Generación por Lotes · 2026-10-27

### Estado
Terminada

---

### Qué se hizo

1. **Corrección de REPORTE_F3.3-F3.4-verificador.md:**
   - Se declaró explícitamente que la prueba de integración final se ejecutó con `MOCK_LLM=true` debido a que la cuota diaria del nivel gratuito de Gemini (20 RPD) se agotó durante los ciclos iterativos de desarrollo.
   - Se incluyó la tabla detallada de los controles de severidad `block` observados en las corridas en vivo previas con Gemini (`numbers_match_abstract` por discrepancia numérica con el abstract de PubMed, `tier_drugs_available` por sugerir pertuzumab en Tier 3, y `doi_title_match` por error de transcripción en el DOI).

2. **Límites de cuota documentados en docs/CONTENT_PIPELINE.md (§9):**
   - 15 RPM (solicitudes por minuto).
   - 1.000.000 TPM (tokens por minuto).
   - 1.500 RPD en cuentas con facturación; **20 RPD** por modelo en proyectos de AI Studio gratuitos sin tarjeta vinculada o modelos preview (`GenerateRequestsPerDayPerProjectPerModel-FreeTier`), con reinicio a las 00:00 PT.

3. **Modelos por tarea:**
   - Se incorporaron las variables `LLM_MODEL_GEN`, `LLM_MODEL_REGEN` y `LLM_MODEL_FLASHCARD` (con `LLM_MODEL` como valor por defecto) en `pipeline/src/config/env.ts` y se documentaron en `pipeline/.env.example`.
   - `generator.ts` utiliza `LLM_MODEL_FLASHCARD` para flashcards y `LLM_MODEL_GEN` para preguntas y ensayos. `regenerator.ts` utiliza `LLM_MODEL_REGEN`.

4. **Generación por lotes (`pipeline gen --batch [N]`):**
   - Se actualizó `pipeline/src/generator/generator.ts` y `pipeline/src/cli.ts` para permitir solicitar $N$ piezas (por defecto 5) en una única llamada LLM estructurada como `{ "items": [ ... ] }`.
   - Cada pieza del lote se valida y procesa individualmente. Si una pieza resulta inválida, **solo esa pieza individual** se reintenta/regenera con sus errores específicos, mientras que las piezas válidas del lote se guardan directamente en `draft_ai`.

5. **Soporte para generación de fichas de ensayo clínico (`type = ensayo`):**
   - El esquema `ensayo.schema.json` y la plantilla `ensayo.v1.md` ya estaban definidos en F3.1. Se agregó en `generator.ts` la lógica de inserción para la tabla `trials` y sus brazos en `trial_arms`, y en `purger.ts` la eliminación en cascada de ensayos fixture asociados al job.

6. **Comando `pipeline regen --pending`:**
   - Se añadió en `regenerator.ts` y en `cli.ts` la función `regeneratePending()` para procesar en lote todas las piezas en `changes_requested`.

---

### Archivos principales
- `docs/handoff/reports/REPORTE_F3.3-F3.4-verificador.md`: Reporte anterior actualizado con desglose de pruebas reales vs simuladas.
- `docs/CONTENT_PIPELINE.md`: Sección 9 con límites de cuota de AI Studio.
- `pipeline/.env.example` y `pipeline/src/config/env.ts`: Configuración de modelos por tarea.
- `pipeline/src/generator/generator.ts`: Implementación de generación por lotes (`--batch`), modelos por tarea y soporte para `trials`.
- `pipeline/src/generator/regenerator.ts`: Soporte para `llmModelRegen` y función `regeneratePending()`.
- `pipeline/src/purger/purger.ts`: Purga de ensayos fixture en la tabla `trials`.
- `pipeline/src/cli.ts`: Argumentos `--batch [N]` en `pipeline gen` y `--pending` en `pipeline regen`.
- `pipeline/tests/generator.test.ts`: Pruebas unitarias para generación por lotes (1 llamada para 5 válidas; lote de 5 con 1 inválida donde solo esa se regenera; y generación de `ensayo`).
- `scripts/run-live-batch-test.ts`: Script de prueba en vivo con Gemini real en lote.

---

### Verificación
- **lint:** ok (`npm run lint` pasa con 0 errores y 0 advertencias en `app` y `pipeline`).
- **typecheck:** ok (`npm run typecheck` pasa con 0 errores en `app` y `pipeline`).
- **tests:** **192 pruebas pasan** (0 fallan):
  - `scripts/build-tokens.test.ts`: 3 pasan
  - `app`: 74 pasan (34 archivos)
  - `pipeline`: 115 pasan (11 archivos)
- **check-secrets:** ok (`node scripts/check-secrets.mjs` confirma cero secretos en git).
- **Corrida real en vivo con Gemini (`scripts/run-live-batch-test.ts`):**
  - Generación por lote de 3 preguntas de control para `her2-temprano` en una sola llamada con `gemini-3.5-flash` (Job `4bc32774-5ccb-4ed5-93d8-d974e7f132df`, 8.775 tokens).
  - Las 3 piezas fueron creadas como válidas en `draft_ai`.
  - Verificación automática con `pipeline verify`:
    - Pregunta 1 (`dfc95e9b...`): falló 1 control de bloqueo numérico en la primera pasada; el verificador lanzó regeneración automática #1 y su versión de reemplazo (`a0515e92...`, v2) alcanzó `auto_verified`.
    - Preguntas 2 (`c8d608cb...`) y 3 (`5b06754a...`): pasaron todos los controles de bloqueo y alcanzaron `auto_verified` al primer intento.
    - Total verificado: 3/3 preguntas `auto_verified`.
  - Purga limpia ejecutada al finalizar: todas las preguntas y jobs de prueba eliminados de la base de datos remota sin dejar residuos.

---

### Criterios de aceptación
- [x] Reporte F3.3-F3.4 corregido indicando qué se probó con Gemini real y qué con simulador.
- [x] Detalle de controles y severidades falladas en las corridas reales documentado en tabla.
- [x] Límites de Google AI Studio documentados en `docs/CONTENT_PIPELINE.md`.
- [x] Generación por lotes (`--batch`, por defecto 5) implementada con validación individual y regeneración exclusiva para la pieza inválida.
- [x] Variables `LLM_MODEL_GEN`, `LLM_MODEL_REGEN` y `LLM_MODEL_FLASHCARD` implementadas y documentadas en `.env.example`.
- [x] Soporte para generación y guardado de fichas `ensayo` implementado y probado.
- [x] Pruebas unitarias de modo por lotes pasando (115 pruebas en pipeline).
- [x] Corrida real en lote de 3 preguntas con Gemini ejecutada con éxito y purgada.

---

### Supuestos que tomé
- En el modo por lotes, si el modelo devuelve un array con un número menor de piezas al solicitado, las piezas faltantes se tratan como elementos que requieren reintento individual para completar el lote solicitado.
- Para la generación de ensayos (`type = ensayo`), la tabla `trials` no exige `scenario_id` a nivel de columna; los ensayos se relacionan posteriormente mediante `node_trials`, `chapter_trials` o `question_trials`.

---

### Preguntas para el coordinador
- Respecto a la oferta del Dr. Ramírez de generar offline el primer lote de calibración de HER2+ temprano: **la aceptamos con gusto**. Al tener listo `pipeline import`, podemos importar el archivo JSON generado sin consumir solicitudes de la cuota diaria de la API.

---

### Siguiente tarea que propongo
- Fusionar esta rama `fix/F3.3-reporte-y-lotes` a `main`, y proceder con **Parte A (rama `feat/F4-mesa-minima`)** y **Parte B (rama `feat/F6.1-practicar`)**.
