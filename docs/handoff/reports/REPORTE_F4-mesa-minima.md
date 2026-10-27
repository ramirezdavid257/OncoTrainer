# REPORTE · F4 mínima (Mesa de Revisión Editorial) · 2026-10-27

### Estado
Terminada

### Qué se hizo
- **Cola de revisión editorial (`/admin`):**
  - Vista dividida (split view):
    * Columna izquierda: renderizado fiel de la pieza clínica tal como la ve el residente (enunciado, viñeta clínica, opciones con justificaciones, badge de Tier de contexto del paciente, fichas completas de ensayos clínicos citados con diseño idéntico al sistema de diseño).
    * Columna derecha: evidencias citadas, controles automáticos de verificación agrupados (`block` y `warn`, con detalle claro de fallas), metadatos del trabajo de generación (modelo LLM, versión del prompt, fecha) e historial de revisiones (`review_events`).
  - Responsivo a móviles (390 px): pestañas alternables "Vista residente" y "Evidencia y controles".
  - Filtros en cola: por tipo de entidad (preguntas/casos, ensayos clínicos, flashcards, capítulos de ruta), por escenario clínico y por estado (`auto_verified`, `in_review`, `changes_requested`).
  - Atajos de teclado con insignias visibles en los botones:
    * `A`: Aprobar y publicar (llama a la base; si las compuertas rechazan la publicación, mapea el error SQL a español clínico legible).
    * `E`: Editar en línea (abre modal para corregir enunciado, opciones, justificaciones o cita sin salir de la mesa).
    * `R`: Pedir regeneración (solicita comentario clínico obligatorio y actualiza el estado a `changes_requested`, listo para `pipeline regen --pending`).
    * `X`: Rechazar (solicita motivo y pasa la pieza a `rejected`).
    * `J` / `K`: Navegación rápida entre piezas de la cola (siguiente / anterior).
  - Mapeo de compuertas de publicación: errores como "necesita al menos un ensayo publicado como evidencia" o "sin DOI verificado" se muestran en español amigable mediante un componente `Toast` flotante con tono de alerta.
- **Pantalla de fuentes autorizadas (`/admin` pestaña "Fuentes autorizadas"):**
  - Lista de guías y documentos de `content_sources`.
  - Filtro por texto y por escenario clínico.
  - Indicador numérico de cuántas piezas generadas dependen de cada fuente (calculado reactivamente desde `generation_jobs`).
  - Conmutador con un clic para autorizar o desautorizar (`authorized = true/false`) sin tocar SQL.
- **Cumplimiento estricto de estilos:**
  - Estilos CSS Modules basados 100 % en `tokens.css`. Cero colores hexadecimales directos, cero `rgba`, esquinas rectas (`var(--radius-micro)` de 2px), tipografía tabular para números.
- **Pruebas y verificación:**
  - 10 pruebas unitarias e integración en `app/src/features/admin/AdminReviewPage.test.tsx` cubriendo el renderizado de preguntas y ensayos, navegación con J/K, atajos A/E/R/X, apertura y guardado de modales, mapeo de compuertas y conmutación de fuentes autorizadas.
  - 100 % de las pruebas del monorepo pasan (202 pruebas: 3 de tokens, 84 de app, 115 de pipeline).

### Archivos principales
- `app/src/features/admin/AdminReviewPage.tsx` — Pantalla principal de la mesa de revisión con pestañas, split view, barra de acciones y atajos.
- `app/src/features/admin/AdminReviewPage.module.css` — Estilos sobrios con tokens del sistema de diseño y layout responsivo.
- `app/src/features/admin/services/adminService.ts` — Servicio para cargar la cola, detalles de preguntas, ensayos y flashcards, comprobaciones de verificación, eventos de auditoría y ejecución de transiciones de estado y compuertas.
- `app/src/features/admin/components/ReviewQueueList.tsx` y `.module.css` — Lista y resumen de cola con métricas globales y filtros.
- `app/src/features/admin/components/PieceResidentPreview.tsx` y `.module.css` — Vista previa de la pieza desde la perspectiva del residente.
- `app/src/features/admin/components/PieceMetadataAndChecks.tsx` y `.module.css` — Panel de controles de verificación, fuentes y metadatos del job.
- `app/src/features/admin/components/PieceEditModal.tsx` — Modal para edición en línea de la pregunta.
- `app/src/features/admin/components/RegenRequestModal.tsx` — Modal para solicitar regeneración con comentario editorial obligatorio.
- `app/src/features/admin/components/RejectModal.tsx` — Modal para rechazo fundamentado de piezas.
- `app/src/features/admin/components/ContentSourcesView.tsx` y `.module.css` — Gestión y autorización de guías clínicas y fuentes.
- `app/src/features/admin/AdminReviewPage.test.tsx` — Suite de 10 pruebas unitarias e integración de la mesa de revisión.

### Verificación
- lint: ok (`npm run lint` pasa con 0 errores y 0 advertencias en eslint y stylelint).
- typecheck: ok (`npm run typecheck` pasa sin errores en app y pipeline).
- tests: 202 pruebas pasan (0 fallan) en todo el monorepo.
- supabase/tests/run.sh: no aplica (no se crearon ni modificaron tablas ni migraciones).
- Seguridad: `node scripts/check-secrets.mjs` verificado (0 credenciales expuestas).

### Criterios de aceptación
- [x] Cola de revisión con vista dividida (split view) en desktop y pestañas en móvil (390 px).
- [x] Componentes de diseño reales para renderizado de la pieza.
- [x] Filtros por tipo de entidad, escenario y estado.
- [x] Acciones con atajos de teclado A (aprobar), E (editar), R (regenerar), X (rechazar), J/K (navegar).
- [x] Compuertas de publicación de la base de datos reportadas en español claro.
- [x] Pantalla de fuentes autorizadas con filtro de escenario, conteo de piezas dependientes y alternancia de autorización en un clic.

### Supuestos que tomé
- Para el conteo de piezas dependientes de una fuente, se consultan los `generation_jobs` que contienen dicho `source_id` en su arreglo `source_ids`, sumando sus `items_created`. Esto evita crear columnas redundantes y funciona reactivamente con la base actual.
- Al aprobar, regenerar o rechazar una pieza con éxito, la interfaz avanza automáticamente a la siguiente pieza de la cola para optimizar el flujo de revisión editorial.

### Preguntas para el coordinador (bloquean o cambian el plan)
- Ninguna. Todo se ajustó a los esquemas y componentes existentes sin requerir cambios en la base de datos.

### Propuestas (fuera de alcance)
- En una fase futura, permitir la previsualización directa del PDF de la guía almacenada en Supabase Storage dentro de un visor lateral de la mesa de revisión.

### Siguiente tarea que propongo
- F6.1 Practicar (en rama `feat/F6.1-practicar`): selector de casos clínicos por bloque, patología y escenario; visualización del contexto de recursos (Tier); flujo interactivo de 5 opciones y llamada a RPC `answer_question()` con retroalimentación inmediata vía `get_question_feedback()`.
