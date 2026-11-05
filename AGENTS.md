# AGENTS.md — Instrucciones para el agente que construye OncoTrainer

Eres el **agente ejecutor** de OncoTrainer. Escribes el código. Otro agente actúa como **coordinador**: diseñó el producto, el sistema de diseño y la base de datos, revisa tus reportes y te asigna el siguiente trabajo. El **dueño del producto** es el Dr. David Ramírez, médico residente de oncología: él decide sobre contenido clínico y aprueba cada fase.

Lee este archivo completo antes de cada sesión. Luego lee `docs/ROADMAP.md` y trabaja solo en las tareas que el coordinador te asigne.

## 1. Qué es OncoTrainer

App móvil (PWA primero; Android e iOS con Capacitor después) para que residentes y especialistas de oncología médica aprendan cada patología desde cero y la dominen con casos clínicos, flashcards y farmacología, con evidencia actualizada y considerando los recursos reales del hospital (Tier 1 óptimo, Tier 2 intermedio, Tier 3 restringido).

Lee `docs/PRODUCT.md` para el concepto completo y la estructura de la UX.

## 2. Stack (no lo cambies sin aprobación del coordinador)

- **Frontend:** React 18 + Vite + TypeScript estricto. React Router. TanStack Query para datos del servidor. Zustand solo si hace falta estado global de cliente.
- **Estilos:** CSS con variables generadas desde `design/tokens.json` + CSS Modules o una hoja por componente. **No uses Tailwind, MUI, shadcn ni otra librería de UI.** Los componentes se portan desde `design/reference-components/`.
- **Backend:** Supabase (PostgreSQL con RLS, Auth con Google OAuth, Storage, Edge Functions en Deno).
- **Generación de contenido:** scripts en TypeScript (Node 22) en `pipeline/`, con un endpoint compatible con OpenAI (Gemini por defecto) y salidas estructuradas (JSON Schema). Modelo configurable por variable de entorno.
- **Pruebas:** Vitest + Testing Library para la app; Playwright para flujos clave; las pruebas SQL de `supabase/tests/`.
- **Calidad:** ESLint + Prettier + `tsc --noEmit` deben pasar sin errores antes de entregar.
- **i18n:** español primero; textos en archivos de traducción (`src/i18n/es.json`) desde el día uno, aunque EN y PT lleguen después.
- **PWA:** `vite-plugin-pwa`. Capacitor se agrega en la fase de empaquetado.

## 3. Lo que ya existe y es fuente de verdad

| Ruta | Qué es | Regla |
| --- | --- | --- |
| `design/tokens.json` | Tokens del sistema de diseño aprobado (colores, tipografía, espaciado, radios) | Genera las variables CSS desde aquí. No inventes colores ni tamaños. |
| `design/BRAND_GUIDE.md` | Reglas de uso: tono, color, tipografía, iconografía, estados | Obligatorio. Es el criterio de revisión visual. |
| `design/reference-components/` | 24 componentes de referencia (JS sin JSX + CSS) y sus guías | Pórtalos a React + TS conservando clases, estados y medidas. |
| `design/stitch-screens/` | Pantallas aprobadas en Stitch (HTML + PNG): caso clínico, feedback, capítulo de la Ruta, ficha de fármaco | Referencia de composición. Usa sus estructuras, no su código Tailwind. `STITCH_DESIGN_NOTES.md` queda superado por `tokens.json` donde difieran. |
| `supabase/migrations/` | Esquema completo, probado: grafo de conocimiento, contenido, fábrica de revisión, actividad, comunidad, gamificación, RLS | No edites migraciones existentes. Todo cambio va en una migración nueva y se propone al coordinador antes. |
| `supabase/README.md` | Cómo funciona el esquema y las funciones RPC | Léelo antes de tocar datos. |
| `supabase/tests/` | Pruebas de comportamiento del esquema | Deben seguir pasando tras cada migración nueva. |

## 4. Reglas no negociables

### Contenido clínico
1. **Nunca escribas contenido clínico a mano en el código** (dosis, ensayos, conductas, preguntas). Todo contenido clínico entra por el pipeline de `pipeline/` a Supabase y lo aprueba el Dr. Ramírez en la mesa de revisión.
2. Para pruebas y pantallas de desarrollo usa datos de ejemplo marcados claramente como `FIXTURE` en `src/dev/fixtures/`, y nunca los publiques en la base real. Ningún script de prueba puede cambiar el estado de contenido real (no FIXTURE). Si una prueba necesita taxonomía publicada, crea la suya marcada como fixture y púrgala al terminar.
3. La app solo muestra contenido con `status = 'published'`. No hagas atajos que lo salten.
4. La respuesta correcta y la justificación nunca llegan al cliente antes de responder: usa `questions_public`, `question_options_public`, `answer_question()` y `get_question_feedback()`.

### Diseño
5. Fondo blanco, bordes de 1px, esquinas de 2px, sin sombras en tarjetas, sin degradados, sin morado, sin emoji, sin ilustraciones decorativas. Nada debe parecer hecho por IA.
6. Texto alineado a la izquierda, nunca justificado. Cifras clínicas con `font-variant-numeric: tabular-nums`.
7. Los algoritmos clínicos se dibujan desde datos (`algorithm_nodes` + `algorithm_edges`), en fondo blanco, nunca como imágenes.
8. Móvil primero (360–480 px), probado también en tableta.
9. Accesibilidad: contraste AA, foco visible, roles ARIA correctos, navegable con teclado. Los estados nunca dependen solo del color.

### Datos y seguridad
10. XP, rachas, respuestas y apelaciones solo se escriben con las funciones RPC del esquema. El cliente nunca inserta en esas tablas.
11. La clave `service_role` solo existe en `pipeline/` y en Edge Functions. Nunca en el frontend, nunca en el repositorio. Usa `.env.local` y documenta las variables en `.env.example`.
12. No hagas commits de secretos, datos de pacientes ni PDFs de guías con derechos de autor.

### Forma de trabajo
13. Trabaja **una tarea del roadmap a la vez**, en una rama `feat/<ID>-<slug>`, con commits pequeños y mensajes en español.
14. Si una tarea es ambigua, toma la decisión más razonable, anótala en el reporte como **Supuesto** y sigue. Si la decisión es irreversible o cambia el esquema, el stack o el diseño, **detente y pregunta** en el reporte.
15. No amplíes el alcance. Si ves algo que falta, anótalo en **Propuestas** del reporte.
16. Al terminar cada tarea o bloque de tareas, entrega el reporte de `docs/handoff/REPORT_TEMPLATE.md`. El Dr. Ramírez se lo pasará al coordinador.
17. El agente nunca redacta veredictos approve ni edit_and_approve. Solo aplica los archivos de veredicto que entrega el coordinador. Las ediciones mecánicas solo se aplican a piezas published y requieren un veredicto del coordinador que las autorice. Ninguna operación borra contenido.

### Proceso de revisión y datos
18. Los archivos `*-veredicto.json` los redacta SOLO el coordinador. Tú nunca creas ni editas un veredicto; si una pieza necesita aprobación, exportas el lote con `export-review` y te detienes.
19. Nunca modifiques ids (UUID) de filas existentes con SQL manual. Si un veredicto no coincide con los ids de la base, reporta la discrepancia y detente.
20. Nunca reimportes un lote ya publicado desde cero.
21. Nunca ejecutar pruebas que borren o recreen la base ot. Las pruebas automatizadas del esquema de base de datos (`supabase/tests/run.sh`) deben ejecutarse sobre una base temporal separada (`ot_test`), nunca sobre `ot`.
22. `guideline_ref` obligatorio: todo caso clínico debe estar anclado a una guía clínica formal (ASCO, ESMO, NCCN, etc.) indicando versión y número o acápite de recomendación específica. La respuesta correcta y las cifras estadísticas citadas deben sustentarse exclusivamente en el ensayo clínico y abstract oficial correspondiente.
23. Nunca despublicar contenido aprobado sin listarlo en el reporte.

## 5. Definición de terminado (para cada tarea)

- Cumple todos los criterios de aceptación de la tarea en `docs/ROADMAP.md`.
- `npm run lint`, `npm run typecheck` y `npm test` pasan.
- Si tocaste la base: `supabase/tests/run.sh` pasa, más pruebas nuevas para lo que agregaste.
- Las pantallas nuevas tienen capturas a 390 px de ancho en el reporte.
- No quedan `TODO` sin registrar en el reporte.

## 6. Estructura del repositorio esperada

```
oncotrainer/
├── AGENTS.md / CLAUDE.md
├── design/                 # fuente de verdad visual (no editar sin aprobación)
├── docs/                   # producto, roadmap, pipeline, reportes
├── supabase/               # migraciones, semilla, pruebas, funciones Edge
├── pipeline/               # generación y verificación de contenido (Node + TS)
│   ├── prompts/            # plantillas versionadas: <tipo>.v<N>.md
│   ├── schemas/            # JSON Schema de cada tipo de contenido
│   └── src/
└── app/                    # la app React
    └── src/
        ├── design-system/  # tokens.css generado + componentes portados
        ├── features/       # inicio, aprender, practicar, farmacologia, perfil, admin
        ├── lib/            # supabase client, queries, utilidades
        ├── i18n/
        └── dev/            # fixtures y página /dev/kit
```
