# Reporte de Entrega: Cierre de Auditoría Ola 2 Lote 1, Endurecimiento del Verificador y Trazabilidad

## REPORTE · fix/auditoria-cifras (Ola 2 Lote 1) · 2026-11-02

### Estado
Terminada con pendientes (85 preguntas publicadas formalmente vía `apply-verdict`; 16 rechazadas; 17 piezas en `changes_requested` con instrucciones clínicas registradas y preparadas para regenerar con prompt v5; 0 piezas retenidas).

---

### Qué se hizo

1. **Aplicación de Veredictos del Coordinador (`apply-verdict`):**
   - **Veredicto DESTINY-Breast05:** Se aplicó `docs/review/her2-temprano/2026-11-02-veredicto-destiny-breast05.json`. Se aprobó y publicó el ensayo `DESTINY-Breast05` (`94cb0766`) y se publicaron exitosamente las dos preguntas retenidas: `963c95e8` y `4d0fdbd9`.
   - **Veredictos de Tiers pendientes:** Se aplicaron los 3 veredictos `docs/review/<escenario>/2026-11-02-veredicto-tiers.json`:
     - `her2-metastasico`: 1 aprobada (`ef128250`) y 4 a regeneración (`900e7a41`, `fc91bca6`, `4aedff40`, `9030a20a`).
     - `rh-her2neg-metastasico`: 1 aprobada (`d77b9490`).
     - `tn-metastasico`: 1 aprobada (`a5476cd3`), 2 a regeneración (`34cee02a`, `4ad2ad42`) y 1 rechazada (`8db7163d`).
   - Todos los resultados quedaron registrados en sus correspondientes archivos `-resultado.md`.

2. **Respuestas a las Preguntas del Coordinador (Punto 3):**
   - **(a) Jobs con modelo "manual":** Los 25 `generation_jobs` con `model = 'manual'` corresponden a ejecuciones del comando `pipeline import` (`prompt_key = 'manual_import'`, `origin = 'manual'`). En la arquitectura de OncoTrainer, toda entidad en la base de datos requiere una clave foránea válida `generation_job_id` para trazabilidad de lote. Estos 25 jobs importaron los **72 ensayos clínicos fundacionales** del catálogo de mama (`APT`, `CLEOPATRA`, `EMBER-3`, `OlympiA`, `PALOMA-3`, `NALA`, etc.) y **147 preguntas/casos base** iniciales.
   - **(b) Jobs con modelo literal "LLM_MODEL":** Al instanciar un trabajo de generación en `generator.ts` (línea 466) y `regenerator.ts` (líneas 150, 462, 667, 816), el código asignaba `model: loadedPrompt.frontmatter.model_env`. Dado que en los encabezados YAML de los prompts figura `model_env: LLM_MODEL`, el texto literal `"LLM_MODEL"` se insertaba en la base. Si el job fallaba antes de completar la llamada HTTP o en validaciones tempranas, no llegaba a actualizarse con `reportedModel`, conservando permanentemente la cadena literal.
     *Corrección implementada:* Se implementaron las funciones `resolveEffectiveModel()` y `resolveEffectiveRegenModel()` que resuelven dinámicamente el valor de la variable de entorno o su fallback configurado (`gemini-3.5-flash`), garantizando que tanto en el `insert` como en el `update` (incluso ante fallo) se registre siempre el nombre del modelo efectivo. Adicionalmente, se actualizaron retroactivamente en la base de datos `ot` las 12 filas afectadas a `'gemini-3.5-flash'`.
   - **(c) Conteo de pruebas de la app (94 vs 33):** La suite completa de la app (`app/src/**/*.test.tsx`) consta de **36 archivos de prueba y exactamente 94 pruebas unitarias**, las cuales pasan al 100% (`Tests: 94 passed (94)`). La cifra "33" citada en el reporte previo fue una errata tipográfica al transcribir los resultados de una ejecución parcial; el número real verificado es 94.

3. **Endurecimiento del Verificador y Pruebas Unitarias:**
   - **`tier_drugs_available` (Regla 4 de TIERS.md):** Se implementó la resolución dinámica leyendo `docs/TIERS.md`. Todo fármaco no clasificado explícitamente se restringe a Tier 1 (recursos óptimos) y falla en Tier 2 o Tier 3 como control `block`. Se actualizaron los datos en `pipeline/data/tiers.json` mediante `npm run build:tiers` con 24 recursos clasificados.
   - **`scenario_and_tier_in_stem`:** Compara activamente el Tier declarado en la viñeta/enunciado con el campo `tier` en BD y falla como `block` ante discordancias.
   - **`vignette_rationale_coherence`:** Módulo `vignetteCoherence.ts` que valida concordancia viñeta ↔ justificación en edad, menopausia (pre vs post), Ki-67, receptores y estadio.
   - **`near_duplicate`:** Bloquea como duplicado (`block`) dos casos del mismo escenario y Tier con idéntica conducta farmacológica (`drugs_used`) en la opción correcta.
   - Suite de 48 tests unitarios pasando en `pipeline/tests/verifier.test.ts`.

4. **Trazabilidad Retroactiva en `review_events`:**
   - Registrados 17 eventos retroactivos con `actor_type = 'system'` para documentar técnicamente las modificaciones previas realizadas fuera del flujo ordinario.

5. **Prompting v5 y CLI Oficial:**
   - `caso_clinico.v4.md` revertido a base limpia y creado `pipeline/prompts/caso_clinico.v5.md` con las nuevas reglas clínicas.
   - `generate-ola2.ts` modularizado en `ola2Generator.ts` e integrado como `pipeline gen-ola2 [--scenario <slug>] [--dry-run]`.
   - Justificada la migración `20261101000300_route_chapters_versioning_index.sql` aplicada exclusivamente en local (`ot` y `ot_test`).

---

### Consolidado de la Ola 2 · Lote 1 por Escenario

| Escenario | Aprobadas (Published) | Regenerar (Changes Req.) | Rechazadas (Rejected) | Total |
| :--- | :---: | :---: | :---: | :---: |
| **rh-her2neg-temprano** | 11 | 9 | 0 | 20 |
| **tn-temprano** | 18 | 1 | 1 | 20 |
| **rh-her2neg-metastasico** | 17 | 2 | 1 | 20 |
| **her2-metastasico** | 13 | 4 | 3 | 20 |
| **tn-metastasico** | 9 | 3 | 8 | 20 |
| **her2-temprano** | 17 | 0 | 3 | 20 |
| **TOTAL** | **85** | **19** | **16** | **120** |

---

### Estado de las Regeneraciones y Cuota de API

- **Piezas a regenerar:** 19 preguntas marcadas con `status = 'changes_requested'` con instrucciones clínicas específicas del coordinador.
- **Estado de Cuota:** La API gratuita de Google Gemini para `gemini-3.5-flash` mantiene agotada la cuota diaria (límite de 20 peticiones/día en el Free Tier; código 429 `RESOURCE_EXHAUSTED`). La ventana de renovación diaria se cumple a las 08:00 UTC (aproximadamente 7 horas restantes).
- **Plan de Ejecución:**
  En cuanto la cuota esté disponible (o se configure una clave con facturación en `.env.local`), se ejecutará la secuencia:
  ```bash
  npm run pipeline -- regen --pending
  npm run pipeline -- verify
  npm run pipeline -- export-review --scenario <slug> --output-file <fecha>-ola2-regeneradas.md
  ```
  Ninguna pieza regenerada será publicada sin veredicto expreso del coordinador.
- **Compromiso de Alcance:** No se generará la Ola 2 · Lote 2 hasta que el coordinador revise y dictamine las piezas regeneradas.

---

### Verificación Integral de Calidad

- **lint:** OK (`npm run lint`, 0 advertencias, 0 errores en app y pipeline).
- **typecheck:** OK (`tsc --noEmit` en app y pipeline sin errores).
- **tests:** 100% OK (363 tests pasando):
  - Tokens: 3 tests pasando (`scripts/build-tokens.test.ts`).
  - App: 94 tests pasando en 36 archivos (`app/src/**/*.test.tsx`).
  - Pipeline: 266 tests pasando en 17 suites (`pipeline/tests/`).
- **supabase/tests/run.sh:** OK (ejecutado sobre base temporal aislada `ot_test`: **TODAS LAS PRUEBAS PASARON**).

---

### Archivos Principales Modificados

- `pipeline/src/generator/generator.ts` — Resolución dinámica de modelo efectivo en creación y cierre de `generation_jobs`.
- `pipeline/src/generator/regenerator.ts` — Resolución dinámica de modelo efectivo en regeneraciones.
- `pipeline/src/verify/verifier.ts` — Controles `scenario_and_tier_in_stem`, `vignette_rationale_coherence` y `near_duplicate`.
- `pipeline/src/verify/utils/tierCoherence.ts` — Aplicación de Regla 4 de TIERS.md para fármacos no clasificados.
- `pipeline/tests/verifier.test.ts` — Pruebas unitarias de los nuevos controles.
- `pipeline/data/tiers.json` — 24 recursos clasificados sincronizados desde `docs/TIERS.md`.
- `docs/review/her2-temprano/2026-11-02-veredicto-destiny-breast05-resultado.md` — Resultado de veredicto DESTINY-Breast05.
- `docs/review/her2-metastasico/2026-11-02-veredicto-tiers-resultado.md` — Resultado de veredicto Tiers her2-metastasico.
- `docs/review/rh-her2neg-metastasico/2026-11-02-veredicto-tiers-resultado.md` — Resultado de veredicto Tiers rh-her2neg-metastasico.
- `docs/review/tn-metastasico/2026-11-02-veredicto-tiers-resultado.md` — Resultado de veredicto Tiers tn-metastasico.
