# REPORTE · Correcciones F4/F6.1 (Mesa de Revisión, Practicar y Regeneración) · 2026-10-27

### Estado
Terminada

### Qué se hizo
- **`pipeline regen --pending` solo para pedidos humanos:** Modificado el regenerador para procesar únicamente piezas cuyo último evento en `review_events` sea `to_status = 'changes_requested'` con un revisor humano (`actor IS NOT NULL`), previniendo bucles tras 2 fallos automáticos del verificador. Soporta las 4 entidades regenerables (`questions`, `trials`, `flashcards`, `route_chapters`). Flag `--dry-run` calcula piezas y costo estimado de cuota (1 llamada por pieza) sin tocar la base ni la API.
- **Editar invalida la verificación:** Al guardar una edición en la mesa (`updateQuestionContent`), la pieza regresa a `status = 'draft_ai'` con nota de auditoría. La UI muestra `"Pendiente de verificar tras edición"` y deshabilita el botón de aprobación directa. En `pipeline verify`, si una pieza editada por humano falla un control `block`, no se regenera automáticamente (`effectiveMaxRegens = 0`) y permanece en la cola visible para decisión editorial.
- **Modo examen sin responder al expirar el tiempo:** En `QuestionRunner.tsx`, al llegar a 0s sin seleccionar opción, se registra como caso no respondido (`selectedLetter: null`, `is_correct: false`, `xp_awarded: 0`) en lugar de distractor incorrecto. En `ExamSummary.tsx`, se muestra `"No respondida (tiempo agotado)"`, chip neutral `"No respondida"` y contador `"Sin responder: X"`.
- **E2E 1 - Mesa de Revisión (`scripts/run-e2e-review.ts`):** Flujo completo automatizado con editor de prueba sobre datos fixture: autorizar fuente, aprobar ensayo clínico, publicar caso clínico con publish gate (`doi_verified: true`), solicitar regeneración humana, rechazar caso y editar en línea. Verifica eventos de auditoría y estados en PostgreSQL remoto, finalizando con purga completa sin residuos.
- **E2E 2 - Práctica Clínica y Seguridad (`scripts/run-e2e-practicar.ts`):** Flujo completo de residente en viewport móvil (390 px) para modo estudio y modo examen cronometrado. Interceptación activa de red validando que `is_correct`, `rationale` y `explanation` jamás se expongan antes de llamar al RPC `answer_question()`. Purga completa al terminar.
- **Capturas móviles (390 px de ancho):** Guardadas en `docs/handoff/screenshots/`:
  - Mesa: `mesa-01-cola.png`, `mesa-02-vista-residente.png`, `mesa-03-evidencia-controles.png`, `mesa-04-fuentes.png`.
  - Practicar: `practicar-01-seleccion.png`, `practicar-02-enunciado.png`, `practicar-03-opcion-elegida.png`, `practicar-04-feedback-correcto.png`, `practicar-05-feedback-incorrecto.png`, `practicar-06-resumen-examen.png`.

### Archivos principales
- `pipeline/src/generator/regenerator.ts` — Lógica de `--pending` filtrada por actor humano y soporte de preguntas, ensayos, flashcards y capítulos; cálculo de cuota para `--dry-run`.
- `pipeline/src/cli.ts` — Registro del flag `--dry-run` en `pipeline regen --pending`.
- `pipeline/src/verify/verifier.ts` — Detección de edición humana (`isHumanEdited`) para anular regeneraciones automáticas cíclicas.
- `app/src/features/admin/services/adminService.ts` — `updateQuestionContent` resetea a `draft_ai`; corrección de mapeo de columnas `trials.title`.
- `app/src/features/admin/AdminReviewPage.tsx` — Deshabilita aprobación directa en `draft_ai`; navegación segura sin carreras al aprobar/rechazar/regenerar.
- `app/src/features/admin/components/PieceResidentPreview.tsx` y `ReviewQueueList.tsx` — Aviso `"Pendiente de verificar tras edición"`.
- `app/src/features/practice/components/QuestionRunner.tsx` — Manejo de timeout sin opción en examen cronometrado.
- `app/src/features/practice/components/ExamSummary.tsx` — Presentación del estado no respondida por tiempo en el resumen.
- `scripts/run-e2e-review.ts` — Suite E2E de la mesa de revisión con editor y purga garantizada.
- `scripts/run-e2e-practicar.ts` — Suite E2E de práctica clínica con interceptación y comprobación de fuga cero.

### Verificación
- lint: ok (`eslint` + `stylelint` en app y pipeline sin warnings ni errores)
- typecheck: ok (`tsc --noEmit` en app y pipeline sin errores)
- tests: 210 pasan / 0 fallan (3 tokens, 90 app, 117 pipeline)
- E2E Mesa: ok (código 0, datos fixture verificados en Supabase y purgados sin residuos)
- E2E Practicar: ok (código 0, 0 violaciones de fuga clínica de red, purga limpia)
- check-secrets: ok (0 credenciales secretas rastreadas en Git)
- Capturas (390 px):
  - `docs/handoff/screenshots/mesa-01-cola.png`
  - `docs/handoff/screenshots/mesa-02-vista-residente.png`
  - `docs/handoff/screenshots/mesa-03-evidencia-controles.png`
  - `docs/handoff/screenshots/mesa-04-fuentes.png`
  - `docs/handoff/screenshots/practicar-01-seleccion.png`
  - `docs/handoff/screenshots/practicar-02-enunciado.png`
  - `docs/handoff/screenshots/practicar-03-opcion-elegida.png`
  - `docs/handoff/screenshots/practicar-04-feedback-correcto.png`
  - `docs/handoff/screenshots/practicar-05-feedback-incorrecto.png`
  - `docs/handoff/screenshots/practicar-06-resumen-examen.png`

### Criterios de aceptación
- [x] `pipeline regen --pending` solo toma piezas con último evento de revisor humano en `review_events`.
- [x] Soporta preguntas, ensayos clínicos, flashcards y capítulos de ruta.
- [x] `--dry-run` muestra qué regeneraría y costo en cuota sin llamadas a LLM ni escrituras.
- [x] Sin migraciones de esquema en base de datos.
- [x] Guardar edición en la mesa regresa a `draft_ai` y muestra "Pendiente de verificar tras edición".
- [x] Verificador no regenera automáticamente tras edición humana (queda en cola con fallo visible).
- [x] Modo examen registra tiempo agotado sin opción como caso no respondido y se refleja en ExamSummary.
- [x] Pruebas unitarias para regen humana, invalidación de edición y timeout de examen.
- [x] E2E Mesa ejecuta todas las transacciones editoriales contra la base remota y purga sin residuos.
- [x] E2E Practicar intercepta red y garantiza cero fuga de respuestas antes de RPC.
- [x] 10 capturas móviles a 390 px guardadas en `docs/handoff/screenshots/`.
- [x] Suite completa de calidad (lint, typecheck, tests, check-secrets) pasando al 100%.

### Supuestos que tomé
- Para el cálculo de cuota en `pipeline regen --dry-run`, cada pieza a regenerar representa exactamente 1 solicitud a la API del LLM (`1 solicitud de cuota`).
- Al publicar ensayos fixture en los tests E2E, se incluye `doi_verified: true` para cumplir con el trigger de seguridad `trials_publish_gate`.
- La taxonomía base (`pathologies` y `scenarios`) se mantiene en `status = 'published'` para que los residentes con rol `resident` puedan consultar los escenarios temáticos según la política RLS establecida en `20261018000800_security.sql`.

### Preguntas para el coordinador
- Ninguna. Todos los puntos fueron implementados y verificados respetando las políticas de base de datos, el sistema de tokens y las reglas no negociables de AGENTS.md.

### Siguiente tarea que propongo
- Fusionar `fix/F4-F6.1-revision` a `main` y proceder con la siguiente fase del roadmap (F5 - Grafo de conocimiento / Algoritmos interactivos, o F6.2 - Modo flashcards y espaciado repetido).
