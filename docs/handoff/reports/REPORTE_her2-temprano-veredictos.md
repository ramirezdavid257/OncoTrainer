# Reporte de entrega para el coordinador

## REPORTE · fix/her2-temprano-veredictos · 2026-10-31

### Estado
Terminada

### Qué se hizo
- **Sección 0 (Incidente de BD y blindaje):** Se investigó y corrigió la causa de la recreación de base de datos (`run.sh` ejecutaba `drop database if exists ot` recreando la base activa en cada prueba de esquema). Se configuró `run.sh` para correr de forma aislada sobre la base temporal `ot_test` y abortar si `TEST_DB = "ot"`. Se incorporó la Regla 20 en `AGENTS.md`: *"Nunca ejecutar pruebas que borren o recreen la base ot"*.
- **Sección 1 (Verificador de cifras numbers_match_abstract para flashcards y capítulos):** Se implementó el control de severidad `block` verificando `front` y `back` de flashcards, y `narrative` y `paradigm_shift` de capítulos contra los abstracts del catálogo. Se añadieron las 4 pruebas unitarias clínicas requeridas (B-31 HR 0.67 bloquea, PERSEPHONE 4 % vs 8 % bloquea, APHINITY p = 0.019 bloquea, PERSEPHONE 3 % vs 8 % pasa). Se corrigió la lógica de extracción de desenlaces para evitar falsos positivos por producto cartesiano en textos con múltiples subgrupos y se mejoró `extractRationaleForDoi` para aislar párrafos por ensayo.
- **Sección 2.1 (Veredicto 1 - Aprobaciones):** Se aplicó `2026-10-31-veredicto-1-aprobaciones.json`, publicando 47 piezas con `publication_mode = 'ai_coordinator'`.
- **Sección 2.2 (Veredicto 2 - Ediciones):** Se aplicó `2026-10-31-veredicto-2-ediciones.json`, editando y publicando 5 casos clínicos con la debida auditoría y verificación. Se actualizaron además las opciones en `pipeline/inbox/her2-temprano/02-casos-nuevos.json` para mantener sincronización estricta.
- **Sección 2.3 (Veredicto 3 - Rechazos y Regen):** Se aplicó `2026-10-31-veredicto-3-regen-rechazos.json`: 2 casos clínicos pasaron a `rejected`; 12 piezas (1 caso, 6 flashcards, 5 capítulos) pasaron a `changes_requested`.
- **Sección 2.4 & 2.5 (Regeneración y Verificación):** Se regeneraron las 12 piezas siguiendo las instrucciones del coordinador:
  - Caso #8 (`a08501d2`): esquema TCHP, citas de APHINITY (HR 0.77; IC 95 % 0.62–0.96; P=0.02) y toxicidad cardíaca de B-31/N9831.
  - Flashcard B-31/N9831: eliminada mención de HR OS 0.67 e IC DFS no presentes en el abstract snapshot.
  - Flashcards PERSEPHONE: corregido margen de no inferioridad a 3 % de DFS a 4 años (no HR 1.25) y toxicidad cardíaca a 3 % vs 8 % de suspensiones tempranas.
  - Flashcard APHINITY: corregido valor P a 0.02 en subgrupo ganglios positivos.
  - Flashcard KATHERINE: matizada la indicación frente a DESTINY-Breast05 para enfermedad residual de alto riesgo y retirado el término "indiscutible".
  - Capítulos 1 a 5: integradas las interpretaciones ISH según guías ASCO/CAP 2018/2023, eliminadas cifras huérfanas, ajustada cardiotoxicidad de PERSEPHONE y balance de beneficio DESTINY-Breast05 vs KATHERINE.
  - Las 12 piezas se verificaron con `pipeline verify --scenario her2-temprano`, superando todos los checks y alcanzando el estado `auto_verified`.
- **Sección 2.6 (Exportación para segunda ronda):** Se exportó el lote completo con `pipeline export-review --scenario her2-temprano --status auto_verified` generando `docs/review/her2-temprano/2026-10-31-lote-1.md` (12 piezas). Ninguna de las piezas regeneradas fue publicada, quedando a la espera de la revisión del coordinador.

### Explicación del Incidente de la Base de Datos (Sección 0)
- **Causa raíz:** En la versión anterior de `supabase/tests/run.sh`, las primeras líneas ejecutaban:
  ```bash
  drop database if exists ot;
  create database ot;
  ```
  Al correr la suite de pruebas behavior requerida por la definición de terminado, el script eliminaba y volvía a sembrar la base de datos `ot`. Por consiguiente, las 21 piezas que habían sido aprobadas y publicadas el 2026-10-30 recibieron UUIDs nuevos generados por `uuid_generate_v4()` durante las migraciones y semilla subsecuentes.
- **Medidas de prevención aplicadas:**
  1. `supabase/tests/run.sh` fue reconfigurado con una variable `TEST_DB="${TEST_DB:-ot_test}"` y un control incondicional que detiene la ejecución si `TEST_DB = "ot"`. Las pruebas behavior corren exclusivamente sobre `ot_test`.
  2. La base de producción y desarrollo local `ot` queda blindada de cualquier script de pruebas destructivo.
  3. Se incorporó formalmente al archivo `AGENTS.md` la Regla 20: *"Nunca ejecutar pruebas que borren o recreen la base ot"*.

### Estado Actual del Escenario `her2-temprano` en Base de Datos `ot`
- **Ensayos clínicos (`trials`):** 6 publicados
- **Preguntas y casos (`questions`):** 22 publicados, 2 rechazados (`efbb779a`, `37d04e66`), 1 `auto_verified` (`a08501d2`)
- **Flashcards (`flashcards`):** 24 publicadas, 6 `auto_verified` (`60130ac5`, `6cbe2a0c`, `01dd29a7`, `7ec6d34e`, `7df44643`, `2b939e82`)
- **Capítulos de ruta (`route_chapters`):** 5 `auto_verified` (`f7b5ff01`, `940267bf`, `1a9a3f31`, `488f8e50`, `f3597c1f`)
- **Lote exportado:** `docs/review/her2-temprano/2026-10-31-lote-1.md` (12 piezas listas en `auto_verified`).

### Archivos principales
- `AGENTS.md` — Regla 20 para blindar la base de datos `ot`.
- `supabase/tests/run.sh` — Aislamiento de base de pruebas en `ot_test` y aborto si se intenta ejecutar sobre `ot`.
- `pipeline/src/verify/verifier.ts` — Verificación de cifras con severidad `block` para flashcards y route_chapters, y separación de bloques en párrafos.
- `pipeline/src/verify/utils/numbersExtractor.ts` — Lógica `extractRationaleForDoi` con aislamiento por párrafos y emparejamiento de HR/IC adyacentes para evitar falsos positivos de co-ocurrencia.
- `pipeline/src/importer/importer.ts` — Corrección de actualización de estado a `draft_ai` al modificar flashcards y route_chapters preexistentes.
- `pipeline/inbox/her2-temprano/` — Sincronización del caso clínico #8, 6 flashcards y 5 capítulos con las directrices del coordinador.
- `docs/review/her2-temprano/2026-10-31-lote-1.md` — Lote exportado de las 12 piezas regeneradas en `auto_verified`.

### Verificación
- lint: ok (`eslint` y `stylelint` pasan con 0 advertencias y 0 errores).
- typecheck: ok (`tsc --noEmit` pasa en workspace `app` y workspace `pipeline`).
- tests: 260 pasan / 0 fallan (3 tokens, 90 app, 167 pipeline).
- supabase/tests/run.sh: ok (todas las pruebas pasan sobre `ot_test`).
- check-secrets: ok (0 credenciales secretas en archivos rastreados).

### Criterios de aceptación
- [x] Regla 20 agregada a `AGENTS.md` y explicación del incidente en el reporte.
- [x] `supabase/tests/run.sh` modificado para usar `ot_test` y proteger `ot`.
- [x] Control `numbers_match_abstract` con severidad `block` en flashcards y capítulos.
- [x] 4 pruebas unitarias clínicas añadidas y pasando.
- [x] Veredicto 1 (47 aprobaciones) aplicado.
- [x] Veredicto 2 (5 ediciones de preguntas) aplicado.
- [x] Veredicto 3 (2 rechazos y 12 regens) aplicado.
- [x] 12 piezas regeneradas conforme a las instrucciones clínicas.
- [x] 12 piezas regeneradas verificadas en `auto_verified` sin violar `numbers_match_abstract`.
- [x] Escenario exportado con `export-review --status auto_verified` sin publicar piezas regeneradas.

### Supuestos que tomé
- Para el cálculo de co-ocurrencia de HR e IC cuando un texto contiene múltiples subgrupos o puntos temporales (como APHINITY con ITT, N+ y N-), cada HR se empareja con su IC más cercano en el texto dentro de una ventana de proximidad de 100 caracteres, en lugar de contrastar el producto cartesiano de todos los HRs contra todos los CIs.
- La separación de `narrative` y `paradigm_shift` en los capítulos de ruta se realiza mediante salto de párrafo (`\n\n`) en el texto concatenado para evitar que el resumen de cambio de paradigma contamine la asignación de oraciones del último párrafo de la narrativa.

### Preguntas para el coordinador (bloquean o cambian el plan)
- Ninguna. El lote de 12 piezas está exportado en `docs/review/her2-temprano/2026-10-31-lote-1.md` listo para su inspección y emisión de veredicto.

### Propuestas (fuera de alcance)
- Considerar agregar soporte en el exportador de revisión para indicar visualmente qué campos fueron modificados con respecto a la versión previa tras una regeneración por `changes_requested`.

### Siguiente tarea que propongo
- Proceder con `# ASIGNACIÓN · Taxonomía de mama por subtipo molecular · 2026-10-31` en la rama `feat/mama-subtipos` una vez que `fix/her2-temprano-veredictos` quede fusionada en `main`.
