# REPORTE · F6.1 Practicar (Casos Clínicos y Modos de Entrenamiento) · 2026-10-27

### Estado
Terminada

### Qué se hizo
- **Selector de casos clínicos (`/practicar`):**
  - Selección jerárquica por Bloque anatómico (Mama, etc.), Patología y Escenario clínico.
  - Indicador dinámico de casos clínicos disponibles por escenario (filtrado estrictamente para preguntas publicadas con `status = 'published'`).
  - **Sin filtro por Tier**: el Tier se maneja como contexto clínico del caso del paciente hipotético (Tier 1 óptimo, Tier 2 intermedio, Tier 3 restringido). Los casos se mezclan para entrenar al residente en adaptabilidad según recursos.
  - Aviso contextual explícito sobre la variabilidad de recursos hospitalarios.
- **Flujo interactivo de resolución:**
  - **Seguridad clínica garantizada:** Los casos y sus opciones se consultan desde las vistas públicas `questions_public` y `question_options_public`. La respuesta correcta (`is_correct`), la justificación global (`rationale`) y la justificación de cada opción (`explanation`) NUNCA viajan al cliente antes de responder.
  - Presentación de la viñeta clínica, enunciado con contexto de recursos visible y badge de Tier (`TierBadge`).
  - 5 opciones de respuesta renderizadas con el componente del sistema de diseño `AnswerOption` (con estados default, selected, correct, incorrect).
  - Envío de respuesta mediante la función RPC `answer_question(p_question_id, p_letter, p_mode, p_session_id, p_time_ms)`.
- **Modos de entrenamiento implementados:**
  - **Modo Estudio:** Retroalimentación inmediata tras cada respuesta. Consulta `get_question_feedback()` y despliega el componente `FeedbackPanel` con veredicto, XP otorgada, justificación clínica del caso, análisis de distractores ("por qué no las otras opciones") y fichas completas de ensayos clínicos citados (`TrialCard` con enlace DOI).
  - **Modo Examen con tiempo:** Flujo continuo cronometrado con límite de 90 segundos por caso. Barra de progreso (`ProgressBar`), cambio automático a la siguiente pregunta sin mostrar feedback intermedio y consolidación final en `ExamSummary`.
- **Pantalla de resumen de sesión (`ExamSummary`):**
  - Métricas globales: porcentaje de aciertos, total de XP ganada, desglose caso por caso con opción seleccionada y botón interactivo para desplegar el análisis clínico y los ensayos citados de cada caso.
- **Pruebas y verificación:**
  - 4 pruebas completas en `app/src/features/practice/PracticePage.test.tsx` cubriendo el selector sin filtro por Tier, el flujo completo de Modo Estudio, el flujo de tanda en Modo Examen con resumen, y prueba de seguridad que valida que `rationale`, `is_correct` y `explanation` no existan antes de llamar a `answer_question()`.
  - 100 % de las pruebas del monorepo pasan (206 pruebas: 3 de tokens, 88 de app, 115 de pipeline).

### Archivos principales
- `app/src/features/practice/PracticePage.tsx` — Pantalla contenedora de la pestaña Practicar que coordina los estados de selección, ejecución y resumen.
- `app/src/features/practice/PracticePage.module.css` — Estilos sobrios con tokens del sistema de diseño.
- `app/src/features/practice/services/practiceService.ts` — Servicio para consultar taxonomía con recuento de preguntas publicadas, carga de preguntas públicas, llamada a RPC `answer_question` y `get_question_feedback`.
- `app/src/features/practice/components/PracticeSelector.tsx` y `.module.css` — Selector de bloque, patología, escenario y modalidad (Estudio vs Examen).
- `app/src/features/practice/components/QuestionRunner.tsx` y `.module.css` — Ejecutor de casos clínicos con selección de opciones, temporizador de examen, barra de progreso y panel de retroalimentación.
- `app/src/features/practice/components/ExamSummary.tsx` y `.module.css` — Resumen consolidado de la sesión con métricas de acierto, XP y desglose clínico expandible.
- `app/src/features/practice/PracticePage.test.tsx` — Pruebas unitarias, de integración y de seguridad.

### Verificación
- lint: ok (`npm run lint` pasa con 0 errores y 0 advertencias en eslint y stylelint).
- typecheck: ok (`npm run typecheck` pasa sin errores en app y pipeline).
- tests: 206 pruebas pasan (0 fallan) en todo el monorepo.
- supabase/tests/run.sh: no aplica (no se agregaron migraciones; se utilizaron las vistas `questions_public`, `question_options_public` y funciones RPC `answer_question()` y `get_question_feedback()` ya existentes y probadas).
- Seguridad: `node scripts/check-secrets.mjs` verificado (0 credenciales expuestas).

### Criterios de aceptación
- [x] Selector por bloque, patología y escenario con recuento de preguntas publicadas.
- [x] Sin filtro por Tier; mezcla de casos clínicos en distintos entornos de recursos.
- [x] Lectura de `questions_public` y `question_options_public` (la respuesta correcta nunca llega antes de responder).
- [x] 5 opciones con `AnswerOption`.
- [x] Registro de respuesta con `answer_question()`.
- [x] Retroalimentación con `get_question_feedback()`, `FeedbackPanel` y `TrialCard`.
- [x] Modo Estudio (inmediato) y Modo Examen con tiempo (resumen al final).
- [x] Prueba de seguridad de red/datos.

### Supuestos que tomé
- En Modo Examen se asignaron 90 segundos por pregunta (tiempo estándar de exámenes de certificación médica para preguntas de opción múltiple con viñeta). Al agotarse el tiempo, se envía la selección actual o avanza al siguiente caso.
- Para el cálculo de progreso por bloques anatómicos se estructuró la jerarquía `blocks -> pathologies -> scenarios` en una sola llamada optimizada combinando las vistas públicas.

### Preguntas para el coordinador (bloquean o cambian el plan)
- Ninguna.

### Propuestas (fuera de alcance)
- En F6.2 o fase posterior de repetición espaciada, permitir marcar preguntas falladas para una "sesión de repaso de debilidades".

### Siguiente tarea que propongo
- F4.1 Importación de lote de calibración (cáncer de mama temprano HER2+ sin consumir cuota) o F5.1 Farmacología mínima (vademécum con fichas de fármacos y dosis).
