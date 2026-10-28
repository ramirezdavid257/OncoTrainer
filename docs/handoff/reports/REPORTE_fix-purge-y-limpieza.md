# Reporte de entrega para el coordinador

## REPORTE · fix/purge-y-limpieza · 2026-10-28

### Estado
Terminada

### Qué se hizo
- **Estandarización de finales de línea (EOL):** Se creó `.gitattributes` en la raíz del repositorio con `* text=auto eol=lf` y exclusión para tipos de archivo binarios (`.png`, `.jpg`, `.pdf`, `.woff`, etc.). Se ejecutó la renormalización del repositorio (`git add --renormalize .`).
- **Regla estricta en AGENTS.md:** Se incorporó en la sección de contenido clínico de `AGENTS.md` la regla: *"Ningún script de prueba puede cambiar el estado de contenido real (no FIXTURE). Si una prueba necesita taxonomía publicada, crea la suya marcada como fixture y púrgala al terminar."*
- **Detección y corte de trabajos atascados (`failStaleRunningJobs`):** Implementada función que detecta trabajos con `status = 'running'` y más de 1 hora de antigüedad (`created_at < now() - 1 hora`) y los actualiza a `status = 'failed'` con motivo explícito. Se invoca automáticamente al inicio de cualquier purga y al finalizar los comandos del CLI.
- **Grafo transitivo completo en Purger:** Se rediseñó `purger.ts` para resolver el cierre completo de dependencias:
  - Jobs iniciales con `is_fixture: true` o `scope.origin = 'fixture'`.
  - Capítulos o ensayos con marca `FIXTURE` en su título.
  - Preguntas y piezas vinculadas a jobs o capítulos fixture.
  - Cierre recursivo aguas abajo: jobs cuyo `scope.regenerated_from` o `regenerate_of` apunte a preguntas/piezas fixture, o `scope.parent_job_id`.
  - Tablas relacionales hijas: `question_options`, `question_trials`, `question_drugs`, `question_comments`, `question_attempts`, `appeals`, `trial_arms`, `chapter_trials`, `chapter_drugs`, `chapter_nodes`, `chapter_progress`.
  - `verification_checks` y `review_events`: se purgan los de las piezas fixture y los registros huérfanos dejados por pruebas anteriores en esas tablas. **NUNCA** se tocan eventos ni filas de `blocks`, `pathologies` ni `scenarios`.
- **Soporte CLI `--all-fixtures` y `--dry-run`:** Se actualizó `pipeline/src/cli.ts` para aceptar `pipeline purge --all-fixtures [--dry-run]` y `pipeline purge --job <uuid> [--dry-run]`.
- **Compatibilidad ESM en `promptLoader.ts`:** Corrección de `getRepoRoot()` usando `fileURLToPath(import.meta.url)` para garantizar ejecución limpia de `tsx` en el monorepo sin dependencias de `__dirname` en ESM.
- **Pruebas unitarias de purga (`tests/purger.test.ts`):** 4 pruebas con mock relacional completo verificando:
  1. Rechazo de jobs no fixture.
  2. Detección y transición a `failed` de jobs en `running` > 1 hora (`failStaleRunningJobs`).
  3. Cierre completo `fixture -> regen -> purge` con 0 filas restantes en tablas hijas/piezas/jobs y protección estricta de taxonomía.
  4. Modo simulación (`--dry-run`) que no modifica la base de datos.
- **Auditoría de taxonomía aprobada:** Se insertaron los dos `review_events` auditables para la patología `her2-positivo` y el escenario `her2-temprano` con la nota exacta acordada: `"Publicado durante E2E; aprobado por el Dr. Ramírez el 2026-10-27"`.
- **Limpieza de la base remota:** Se ejecutó primero `--dry-run` y luego la purga en vivo, dejando la base remota con exactamente 0 residuos de pruebas.

---

### Salida de `pipeline purge --all-fixtures --dry-run`

```
=== PIPELINE PURGE: Purgando TODOS los datos FIXTURE (--dry-run SIMULACIÓN) ===

--- SIMULACIÓN DE PURGA (--dry-run) ---
Trabajos en 'running' (>1h) detectados:  1
Trabajos FIXTURE a eliminar:            2 (2232f627-a3a5-45e1-9826-9726bf56b740, ba7872b3-7ddf-4fb6-9a8b-c76f07249412)
Preguntas a eliminar:                   1
  - [a0515e92] Paciente femenina de 52 años con carcinoma ductal infiltrante de mama HER2 posit...
Opciones de preguntas a eliminar:       5
Capítulos de ruta a eliminar:           1
  - [b691ac31] Capítulo Inicial del Escenario (FIXTURE)
Flashcards a eliminar:                  0
Ensayos a eliminar:                     0
Brazos de ensayo a eliminar:            0
Checks de verificación a borrar:        83
Eventos de revisión a borrar:           212

[DRY-RUN] No se realizó ninguna modificación en la base de datos.
```

---

### Salida de `pipeline purge --all-fixtures` (Ejecución real)

```
=== PIPELINE PURGE: Purgando TODOS los datos FIXTURE  ===

--- RESULTADO DE LA PURGA ---
Trabajos en 'running' (>1h) a 'failed': 0
Trabajos FIXTURE eliminados:            2
Preguntas eliminadas:                   1
Opciones eliminadas:                    5
Capítulos eliminados:                   1
Flashcards eliminadas:                  0
Ensayos eliminados:                     0
Brazos eliminados:                      0
Checks de verificación borrados:        83
Eventos de revisión borrados:           212
Job(s) eliminado(s):                    SÍ

Base de datos limpia.
```

---

### Estado final de la base remota (`node pipeline/.cache/revisar-base.cjs`)

```
blocks               10 {"published":10}
pathologies          3 {"in_review":2,"published":1}
scenarios            6 {"in_review":5,"published":1}
trials               0 {}
questions            0 {}
question_options     0 {}
flashcards           0 {}
route_chapters       0 {}
generation_jobs      0 {}
verification_checks  0 {}
review_events        23 {"-":23}
content_sources      3 {"authorized=false":3}
pathologies [{"slug":"rh-positivo","status":"in_review"},{"slug":"triple-negativo","status":"in_review"},{"slug":"her2-positivo","status":"published"}]
scenarios [{"slug":"her2-metastasico","status":"in_review"},{"slug":"rh-adyuvante","status":"in_review"},{"slug":"rh-metastasico","status":"in_review"},{"slug":"tn-temprano","status":"in_review"},{"slug":"tn-metastasico","status":"in_review"},{"slug":"her2-temprano","status":"published"}]
trials []
S false NCCN Guidelines: Breast Cancer undefined
S false ESMO Clinical Practice Guidelines: Early Breast Cancer undefined
S false ESMO Clinical Practice Guidelines: Metastatic Breast Cancer undefined
```

*Detalle de `review_events` (23 registros restantes en total):*
- `blocks`: 10 eventos (semilla inicial)
- `pathologies`: 5 eventos (semilla inicial + publicación E2E + aprobación Dr. Ramírez)
- `scenarios`: 8 eventos (semilla inicial + publicación E2E + aprobación Dr. Ramírez)

---

### Archivos principales
- `.gitattributes` — Configuración de EOL (`eol=lf`) y tipificación de binarios.
- `AGENTS.md` — Regla estricta contra la modificación de taxonomía o contenido real en scripts de prueba.
- `pipeline/src/purger/purger.ts` — Implementación del purger transitivo, timeout de jobs `running` y soporte `--all-fixtures` / `--dry-run`.
- `pipeline/src/cli.ts` — CLI integrado con flags `--all-fixtures` y `--dry-run` para purga.
- `pipeline/src/prompts/promptLoader.ts` — Soporte ESM con `fileURLToPath(import.meta.url)`.
- `pipeline/tests/purger.test.ts` — 4 pruebas unitarias de purga, dry-run, seguridad y stale timeout.

---

### Verificación
- **lint:** ok (`npm run lint` pasa con 0 advertencias en `app` y `pipeline`)
- **typecheck:** ok (`npm run typecheck` pasa con 0 errores en `app` y `pipeline`)
- **tests:** ok (`npm test` pasa 212/212 pruebas: 3 tokens, 90 app, 119 pipeline)
- **check-secrets:** ok (`node scripts/check-secrets.mjs` confirma 0 secretos en el repositorio Git)
- **supabase/tests/run.sh:** no aplica (no se realizaron migraciones SQL)
- **Capturas (390 px):** no aplica (tarea de pipeline, purga y limpieza de backend)

---

### Criterios de aceptación
- [x] `pipeline purge` sigue la cadena completa (jobs fixture, jobs regenerados aguas abajo, preguntas, opciones, capítulos, ensayos, checks y review events).
- [x] Agregado `pipeline purge --all-fixtures --dry-run` que lista lo que borraría y sin `--dry-run` lo borra.
- [x] Jobs que queden en `running` por más de 1 hora pasan a `failed` con motivo claro.
- [x] Prueba unitaria `fixture -> regen -> purge` deja 0 filas en todas las tablas involucradas.
- [x] Base remota limpia: 0 questions, 0 route_chapters, 0 generation_jobs con `is_fixture`.
- [x] `her2-positivo` y `her2-temprano` publicadas con `review_event` registrado con nota `"Publicado durante E2E; aprobado por el Dr. Ramírez el 2026-10-27"`.
- [x] Regla estricta agregada en `AGENTS.md`.
- [x] `.gitattributes` configurado con `* text=auto eol=lf` y repo renormalizado.
- [x] `lint`, `typecheck`, `test` y `check-secrets` pasan sin errores.
- [x] `git status` limpio.

---

### Supuestos que tomé
- Para limpiar de forma exhaustiva los 83 `verification_checks` y los 212 `review_events` huérfanos dejados por pruebas de desarrollo anteriores en la base remota, `purgeAllFixtures` elimina aquellos registros cuyos `entity_type` correspondan a contenido de aprendizaje/evidencia (`questions`, `route_chapters`, `trials`, `flashcards`) y cuyo `entity_id` no exista en ninguna entidad real de la base de datos, preservando intactos todos los registros de taxonomía (`blocks`, `pathologies`, `scenarios`).

---

### Preguntas para el coordinador (bloquean o cambian el plan)
- Ninguna. La base remota y el código quedaron en estado óptimo.

---

### Propuestas (fuera de alcance)
- Sería conveniente añadir una comprobación en pre-commit para ejecutar `node scripts/check-secrets.mjs` de manera automática y prevenir incidentes con variables locales.

---

### Siguiente tarea que propongo
- Continuar con el roadmap previsto: **F4 completa** (mesa de revisión editorial avanzada con filtros y comparación de versiones) o **F5** (taxonomía y árbol de decisiones navegable).
