# Reporte de entrega para el coordinador

## REPORTE · feat/coordinador-ia · 2026-10-30

### Estado
Terminada

### Qué se hizo
- **Base de datos (migración `20261030000300_ai_coordinator.sql`):**
  - Añadido valor `'ai_coordinator'` al enum `publication_mode`.
  - Ampliado check `review_events.actor_type` a `('user', 'system', 'ai_coordinator')`.
  - Añadida columna `is_ai boolean not null default false` a `profiles`.
  - Creada cuenta semilla `coordinador-ia@oncotrainer.local` (`00000000-0000-0000-0000-0000000000ea`) con rol `editor`, `is_ai = true`, `onboarding_done = true`. Credenciales solo en `.env.local` (nunca en el repo; `check-secrets` validado).
  - Triggers actualizados (`content_before_update`, `content_after_write`, `questions_publish_gate`): si el editor tiene `is_ai = true`, fuerza `publication_mode = 'ai_coordinator'` y `actor_type = 'ai_coordinator'`.
  - Se mantiene la compuerta estricta `trials_publish_gate`: requiere sesión activa (`auth.uid() is not null`) y `doi_verified = true`.
  - Creada tabla `appeals_intent` (`id`, `question_id`, `user_id`, `note`, `created_at`) con políticas RLS para registro directo de apelaciones por residentes.
  - Pruebas añadidas a `supabase/tests/behavior.sql` (6a: coordinador IA; 6b: service role sin sesión falla; 6c: editor humano especialista) y bloque de purga de fixtures al finalizar la suite (Regla 2 de `AGENTS.md`).
- **CLI Exportación por lotes (`pipeline export-review`):**
  - Comando `pipeline export-review --scenario <slug> [--status <status>] [--out <dir>]` en `pipeline/src/review/exporter.ts`.
  - Formato Markdown compacto (máximo 20 piezas por archivo, viñeta, opciones, justificaciones, checks, abstract snapshot de ensayos). Excluye automáticamente piezas en `published`.
  - Pruebas unitarias en `pipeline/tests/exporter.test.ts`.
- **CLI Aplicación de veredictos (`pipeline apply-verdict`):**
  - Comando `pipeline apply-verdict <archivo-veredicto.json>` en `pipeline/src/review/verdictApplier.ts`.
  - Autenticación automática con credenciales del Coordinador IA.
  - Esquema estricto `pipeline/schemas/veredicto.schema.json` (JSON Schema Draft 2020-12).
  - Validación atómica todo-o-nada antes de modificar la base.
  - Soporte de acciones: `approve`, `edit_and_approve` (localiza opciones por `match_body`, actualiza campos y verifica pregunta mediante `verifySingleQuestion`), `regen` (`changes_requested`), `reject` (`rejected`).
  - Emisión de reporte de ejecución en `<archivo>-resultado.md`.
  - Pruebas unitarias en `pipeline/tests/verdict.test.ts`.
- **Distintivo en UI y Apelaciones:**
  - Componente sobrio `ReviewBadge` (`app/src/features/practice/components/ReviewBadge.tsx` y `.module.css`) con borde 1px, esquinas 2px, sin morado ni emojis, con popover explicativo del modelo de revisión ciego.
  - Etiquetas según modo: `"Verificada por coordinador IA"`, `"Revisada por especialista"`, `"Verificación algorítmica"`.
  - Botón `"Apelar"` en vista de práctica del residente (`QuestionRunner`) y resumen de examen (`ExamSummary`), registrando la apelación en `appeals_intent` y mostrando toast `"Apelación registrada para revisión"`.
  - En `/admin`: columna `"Revisado por"` en tabla y tarjetas, y filtro desplegable `publication_mode` (`Todos`, `Coordinador IA`, `Especialista`, `Automático`).
- **Aprobación del lote calibracion-her2:**
  - Ensayo APT en `pipeline/inbox/calibracion-her2/01-ensayos.json`: eliminada de `key_results` la frase no reportada en el abstract (`"Se observaron 2 recurrencias invasivas tempranas."`).
  - Generado y aplicado veredicto `docs/review/her2-temprano/2026-10-30-calibracion-veredicto.json` aprobando los 6 ensayos clínicos y los 15 casos clínicos con la nota `"Revisión clínica completa del coordinador (lote de calibración)"`.
  - Resultado documentado en `docs/review/her2-temprano/2026-10-30-calibracion-veredicto-resultado.md`.
  - Las 21 piezas quedaron publicadas con `publication_mode = 'ai_coordinator'` y `actor_type = 'ai_coordinator'`.
  - Estado final del escenario `her2-temprano`: 21 piezas publicadas (6 ensayos, 15 casos clínicos), 0 pendientes, 0 rechazadas.

### Archivos principales
- `supabase/migrations/20261030000300_ai_coordinator.sql` — Migración con enum `ai_coordinator`, columna `is_ai`, tabla `appeals_intent`, cuenta semilla y triggers.
- `supabase/tests/behavior.sql` — Pruebas 6a, 6b, 6c de publicación por coordinador IA, editor humano y rechazo de service role sin sesión, con bloque final de purga de fixtures.
- `pipeline/schemas/veredicto.schema.json` — Esquema JSON Draft 2020-12 para validación estricta de veredictos del coordinador.
- `pipeline/src/review/exporter.ts` — Implementación de `pipeline export-review`.
- `pipeline/src/review/verdictApplier.ts` — Implementación de `pipeline apply-verdict`.
- `pipeline/src/cli.ts` — Registro de comandos `export-review` y `apply-verdict`.
- `pipeline/tests/exporter.test.ts` — Pruebas unitarias de exportación de lotes.
- `pipeline/tests/verdict.test.ts` — Pruebas unitarias de validación y aplicación de veredictos.
- `app/src/features/practice/components/ReviewBadge.tsx` y `.module.css` — Distintivo visual de revisión sobrio y botón de apelar.
- `app/src/features/practice/components/QuestionRunner.tsx` — Integración de `ReviewBadge` y registro de apelaciones en sesión activa.
- `app/src/features/practice/components/ExamSummary.tsx` — Integración de `ReviewBadge` y apelaciones en resumen de sesión.
- `app/src/features/admin/components/ReviewQueueList.tsx` y `.module.css` — Filtro por `publication_mode` y columna/badge `"Revisado por"`.
- `docs/review/her2-temprano/2026-10-30-calibracion-veredicto.json` — Archivo de veredicto aprobado para calibracion-her2.
- `docs/review/her2-temprano/2026-10-30-calibracion-veredicto-resultado.md` — Reporte de aplicación con las 21 piezas aprobadas con éxito.
- `scripts/capture-coordinador-ia.mjs` — Script automatizado de capturas Playwright a 390 px y desktop.

### Verificación
- lint: ok (0 errores, 0 advertencias en monorepo `app` y `pipeline`)
- typecheck: ok (0 errores con `tsc --noEmit` en `app` y `pipeline`)
- tests: 51 archivos pasan / 249 pruebas pasan (100% éxito)
- supabase/tests/run.sh: ok (15 migraciones + semilla + behavior tests pasan en PostgreSQL 18 limpio)
- node scripts/check-secrets.mjs: ok (0 secretos expuestos en Git)
- Capturas (390 px y desktop):
  - `docs/handoff/screenshots/mobile-caso-coordinador-ia-badge.png` (390 px: caso clínico con distintivo `"• VERIFICADA POR COORDINADOR IA [?]"` y botón `"APELAR"`).
  - `docs/handoff/screenshots/mobile-caso-apelacion-toast.png` (390 px: toast confirmando `"Apelación registrada para revisión"`).
  - `docs/handoff/screenshots/mobile-admin-cards-coordinador-ia.png` (390 px: tarjeta con badge `"REVISADO POR: COORDINADOR IA"`).
  - `docs/handoff/screenshots/mobile-admin-publication-mode-filter.png` (390 px: selector de modo de revisión y lista publicada).
  - `docs/handoff/screenshots/desktop-admin-publication-mode-table.png` (1280 px: tabla completa de administración con columna `"REVISADO POR"` y badges `"COORDINADOR IA"`).

### Criterios de aceptación
- [x] Migración `20261030000300_ai_coordinator.sql` aprobada y aplicada con valores para publication_mode, actor_type, cuenta semilla y triggers.
- [x] Pruebas behavior 6a, 6b, 6c implementadas y pasando en `supabase/tests/run.sh`.
- [x] CLI `pipeline export-review` genera lotes markdown compactos de hasta 20 piezas sin publicadas.
- [x] CLI `pipeline apply-verdict` valida esquema, aplica transaccionalmente con credenciales del coordinador IA y genera `.md`.
- [x] Distintivo `ReviewBadge` sobrio y botón `Apelar` funcionales en vista de práctica y resumen de examen.
- [x] Filtro `publication_mode` y columna `Revisado por` en `/admin`.
- [x] Ensayo APT corregido en `01-ensayos.json` sin frases ausentes del abstract.
- [x] Lote `calibracion-her2` (6 ensayos y 15 casos) aprobado y publicado con `publication_mode = 'ai_coordinator'` y `actor_type = 'ai_coordinator'`.
- [x] Reporte de estado del escenario `her2-temprano`: 21 piezas publicadas, 0 pendientes, 0 rechazadas.

### Supuestos que tomé
- Para el distintivo en la tarjeta del caso clínico en mobile (390 px), se colocó una barra de metadatos clínicos (`Tier`, `Competencia`, `Dificultad`, `Versión`) y una subbarra dedicada para el distintivo de revisión y el botón "Apelar", evitando el desbordamiento horizontal y garantizando legibilidad en pantallas compactas.
- En la tabla de la cola de `/admin`, en pantallas móviles estrechas la vista de tarjetas (`Tarjetas`) muestra el badge `"REVISADO POR: COORDINADOR IA"` con prioridad, mientras que en la vista de tabla (`Tabla`) la columna `"Revisado por"` se ubica junto al estado, visible en tableta y desktop (1280 px).

### Preguntas para el coordinador (bloquean o cambian el plan)
- Ninguna. Todas las instrucciones se aplicaron según las especificaciones recibidas.

### Propuestas (fuera de alcance)
- En el futuro, se podría permitir que al pulsar el botón "Apelar", el residente no solo registre la intención básica sino que tenga la opción de abrir un modal opcional para redactar un comentario o citar un DOI específico si lo desea (actualmente se registra la intención limpia y automática en `appeals_intent`).

### Siguiente tarea que propongo
- La rama `feat/coordinador-ia` fue integrada exitosamente en `main` mediante el merge commit `78d9277` (con el commit de endurecimiento de seguridad `232b4d6`). Se propone continuar con la siguiente patología o módulo del roadmap según las prioridades del coordinador y el Dr. Ramírez.
