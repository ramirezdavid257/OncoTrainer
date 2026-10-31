# Reporte de entrega para el coordinador

## REPORTE · MINI-ASIGNACIÓN · Ajustes de subtipos + Veredicto 4 · 2026-10-31

### Estado
Terminada y fusionada en `main`. Detenido según Regla 17 tras `verify` y `export-review`.

---

### Parte A: Ajustes de `feat/mama-subtipos` (fusionada en `main`)

1. **A1 — Corrección de desborde horizontal a 390 px en `/practicar`**:
   - Se ajustaron las reglas CSS en `app/src/features/practice/components/PracticeSelector.module.css`:
     - Contenedores `.container`, `.selectorCard`, `.formGrid`, `.stagesGrid`, `.stageCard`, `.modeGrid`: agregados `box-sizing: border-box; max-width: 100%; min-width: 0; overflow-x: hidden;`.
     - Control `<select>` (`.select`): `width: 100%; max-width: 100%; min-width: 0; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;`.
   - Se implementó prueba E2E Playwright dedicada (`scripts/test-no-overflow.e2e.ts`) y se integró en `scripts/run-e2e-practicar.ts`, evaluando que a 390 px de ancho de viewport (`window.innerWidth = 390`):
     - `document.documentElement.scrollWidth <= window.innerWidth` (evaluado con resultado: `scrollWidth: 390px, innerWidth: 390px`).
     - Evaluado tanto en la vista por subtipos de Mama como al alternar a bloques no-Mama con dropdowns `<select>`.

2. **A2 — Eliminación del selector antiguo para el bloque Mama**:
   - En `PracticeSelector.tsx`:
     - Cuando el bloque activo es Mama (`isBreastActive = true`), los tres dropdowns antiguos (Bloque anatómico, Patología, Escenario clínico) son sustituidos por completo por el selector interactivo de Subtipo Molecular (5 chips) + Fase (2 tarjetas).
     - Para bloques anatómicos distintos de Mama, se mantiene el selector tradicional con los tres dropdowns.
     - Se añadió un selector compacto `Bloque:` en la parte superior cuando la taxonomía contiene más de un bloque.

3. **A3 — Contador de casos por fase filtrado por subtipo molecular**:
   - En `practiceService.ts` (`fetchTaxonomyWithQuestionCounts`), se consulta `molecular_subtypes` desde `questions_public` y se computa `publishedCountBySubtype: Record<string, number>` para cada escenario.
   - En `PracticeSelector.tsx`, `getSubtypeCount(scenario, activeSubtypeKey)` retorna el número exacto de casos publicados que contienen el subtipo molecular seleccionado.
   - Prueba unitaria añadida en `PracticePage.test.tsx` verificando el filtrado reactivo de casos por fase al alternar entre subtipos.

4. **A4 — Textos ajustados**:
   - Título: `"Elige subtipo y fase"`.
   - Subtítulo: `"Casos de cáncer de mama por subtipo molecular y estadio"`.
   - Se retiraron las frases `"deterministas"` y `"9 rutas de decisión clínica"`.

5. **A5 — Capturas a 390 px**:
   - Generadas y guardadas mediante `scripts/capture-mama-subtipos.mjs` en:
     - `docs/handoff/screenshots/mobile-practice-subtype-selector-390px.png` (Selector a 390 px sin desborde horizontal).
     - `docs/handoff/screenshots/mobile-case-subtype-badge-390px.png` (Caso clínico a 390 px con el badge de subtipo molecular visible).

6. **A6 — Fusión en `main`**:
   - Rama `feat/mama-subtipos` integrada limpiamente en `main` (commit `5b22c6d`).

---

### Parte B: Veredicto 4 de `her2-temprano`

1. **B3 — Ampliación de `veredicto.schema.json` y `apply-verdict`**:
   - Esquema estricto `pipeline/schemas/veredicto.schema.json`:
     - Se ampliaron las propiedades de `verdictChanges` permitiendo `front`, `back`, `narrative`, `paradigm_shift` y `title`.
   - En `pipeline/src/review/verdictApplier.ts`:
     - Pre-validación: soporta `edit_and_approve` para `questions`, `flashcards` y `route_chapters`.
     - Ejecución:
       - Para `flashcards`: actualiza `front`/`back`, re-ejecuta verificación automática (`verifySingleFlashcard`), persiste checks en `verification_checks` y publica solo si no hay controles bloqueantes fallidos.
       - Para `route_chapters`: actualiza `narrative`/`paradigm_shift`/`title`, re-ejecuta verificación automática (`verifySingleRouteChapter`), persiste checks en `verification_checks` y publica solo si no hay controles bloqueantes fallidos.
   - Pruebas unitarias añadidas en `pipeline/tests/verdict.test.ts`:
     - `edit_and_approve para flashcards`: actualiza front/back, re-verifica contra abstract del catálogo y publica con éxito.
     - `edit_and_approve para flashcards con fallo bloqueante`: rechaza publicación si introduce cifras inventadas no sustentadas en el abstract.
     - `edit_and_approve para route_chapters`: actualiza narrativa/paradigma/título, re-verifica y publica.
     - Total: 10 pruebas unitarias en `verdict.test.ts` pasando al 100 %.

2. **B1 — Aplicación del Veredicto 4**:
   - Ejecutado: `npm run pipeline -- apply-verdict docs/review/her2-temprano/2026-10-31-veredicto-4-regeneradas.json`.
   - Resultado: 12 piezas procesadas con 100 % de éxito sin modificar el archivo de veredicto.
     - Aprobadas (`approve`): 7 piezas (`60130ac5`, `01dd29a7`, `7df44643`, `7ec6d34e`, `2b939e82`, `940267bf`, `488f8e50`).
     - Editada y aprobada (`edit_and_approve`): 1 pieza (`a08501d2`).
     - Piden cambios (`regen`): 4 piezas (`6cbe2a0c`, `f7b5ff01`, `1a9a3f31`, `f3597c1f`).
   - Bitácora guardada en `docs/review/her2-temprano/2026-10-31-veredicto-4-regeneradas-resultado.md`.

3. **B2 — Regeneración de las 4 piezas al pie de la letra**:
   - **Flashcard `6cbe2a0c`**:
     - Instrucción: Sustituir etiqueta 'menos eventos grado 3-4' por 'menos eventos adversos graves (19 % vs 24 %; p = 0.0002)'.
     - Aplicado en `back`: `"DFS a 4 años del 89.4 % con 6 meses frente a 89.8 % con 12 meses (HR 1.07, IC 90 % 0.93–1.24; p = 0.011 para no inferioridad). Menor suspensión por cardiotoxicidad con 6 meses (3 % vs 8 %; p < 0.0001) y menos eventos adversos graves (19 % vs 24 %; p = 0.0002)."`
   - **Capítulo de ruta `f7b5ff01` (Posición #1)**:
     - Instrucción: Corregir primera oración histórica de Slamon sin cifras.
     - Aplicado en `narrative`: `"En 1987, Slamon y colaboradores demostraron que la amplificación del gen HER2 (ERBB2) en el cáncer de mama se asociaba a menor supervivencia y mayor recurrencia, lo que lo convirtió en un marcador pronóstico y, después, en una diana terapéutica."` (resto del texto idéntico).
   - **Capítulo de ruta `1a9a3f31` (Posición #3)**:
     - Instrucción: Reescribir `paradigm_shift` sin la palabra 'superior'.
     - Aplicado: `"La desescalada demostró que un régimen sin antraciclinas en tumores pequeños sin ganglios (APT) y una duración más corta de trastuzumab en contextos seleccionados (PERSEPHONE, no inferior a 12 meses) mantienen un control oncológico excelente con menos toxicidad."`
   - **Capítulo de ruta `f3597c1f` (Posición #5)**:
     - Instrucción: Reescribir `paradigm_shift` incorporando DESTINY-Breast05.
     - Aplicado: `"La respuesta patológica tras la neoadyuvancia define la conducta adyuvante: completar el bloqueo anti-HER2 en la respuesta completa, T-DM1 en la enfermedad residual (KATHERINE) y trastuzumab deruxtecan en la residual de alto riesgo cuando está disponible (DESTINY-Breast05)."`
   - Sincronizados también los archivos fuente de inbox `pipeline/inbox/her2-temprano/03-flashcards.json` y `04-capitulos.json`.
   - Ejecutado `npm run pipeline -- verify --scenario her2-temprano`:
     - 4 piezas procesadas, 4 pasaron a `auto_verified` (0 requirieron cambios).
   - Ejecutado `npm run pipeline -- export-review --scenario her2-temprano`:
     - Lote exportado en `docs/review/her2-temprano/2026-10-31-lote-1.md` (con las 4 piezas regeneradas en `auto_verified` y 2 casos de Tier 3 rechazados previamente).
   - Detenido según la Regla 17 de AGENTS.md a la espera del veredicto del coordinador.

---

### Verificaciones de Calidad

| Control | Comando | Resultado |
|---|---|---|
| Linting Monorepo | `npm run lint` | ✅ 0 errores, 0 warnings (app + pipeline + CSS) |
| Chequeo de Tipos | `npm run typecheck` | ✅ `tsc --noEmit` limpio en app y pipeline |
| Pruebas Unitarias Monorepo | `npm test` | ✅ 281 pruebas pasando (3 tokens + 94 app + 184 pipeline) |
| Integridad Base de Datos | `supabase/tests/run.sh` en `ot_test` | ✅ TODAS LAS PRUEBAS PASARON |
| No Desborde E2E (390 px) | `npx tsx scripts/test-no-overflow.e2e.ts` | ✅ `scrollWidth: 390px, innerWidth: 390px` (sin desborde) |
| Seguridad y Secretos | `node scripts/check-secrets.mjs` | ✅ Cero credenciales rastreadas en git |
