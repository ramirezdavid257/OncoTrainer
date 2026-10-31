# ROADMAP — OncoTrainer hasta la versión de presentación

Meta: la app completa (incluida la gamificación) funcionando con el piloto de mama, lista para presentarla a los superiores. **No se publica en Google Play ni App Store** hasta que exista esa autorización; solo pruebas internas.

Trabaja una tarea a la vez, en el orden indicado salvo que el coordinador diga otra cosa. Cada tarea tiene ID, dependencias y criterios de aceptación. `[DR]` marca lo que requiere una acción o decisión del Dr. Ramírez.

Orden general: F0 → F1 → F2 → F3 → F4 → (F10 empieza aquí en paralelo) → F5 → F6 → F7 → F8 → F9 → F11.

---

## F0 · Fundaciones

**F0.1 Monorepo y app base**
- Estructura de `AGENTS.md §6`. App en `app/` con Vite + React 18 + TS estricto, React Router, TanStack Query, ESLint, Prettier, Vitest.
- Scripts raíz: `lint`, `typecheck`, `test`, `dev`, `build`.
- Aceptación: `npm run dev` abre una pantalla en blanco con el título OncoTrainer; los cuatro scripts pasan; CI de GitHub Actions corre lint, typecheck, test y build en cada push.

**F0.2 Tokens a CSS**
- Script `scripts/build-tokens.ts` que genera `app/src/design-system/tokens.css` desde `design/tokens.json` (variables `--<nombre>` para colores, espaciado, radios, sombra; `--font-sans`, `--font-data`, `--font-mono`; una clase por estilo de texto).
- Fuentes Inter, IBM Plex Sans y JetBrains Mono autoalojadas (`@fontsource`), no desde Google Fonts en producción.
- Aceptación: cambiar un color en `tokens.json` y regenerar cambia la app; prueba unitaria del generador.

**F0.3 Supabase local y remoto** `[DR]`
- Supabase CLI configurado; `supabase start` local aplica `supabase/migrations` y `seed.sql`.
- El Dr. crea el proyecto en supabase.com y te da la URL y la clave `anon`; tú documentas `supabase link` y `db push`.
- Cliente tipado: `supabase gen types typescript` → `app/src/lib/database.types.ts`.
- Aceptación: `supabase/tests/run.sh` pasa contra la base local; la app lee `blocks` con sesión iniciada.

**F0.4 Variables de entorno**
- `.env.example` con todas las variables (sin valores). `.gitignore` cubre `.env*` salvo el ejemplo.
- Aceptación: el repo no contiene ninguna clave.

---

## F1 · Sistema de diseño en React

**F1.1 Portar los 24 componentes**
- Desde `design/reference-components/bundle.js` + `bundle.css` a `app/src/design-system/components/`, un archivo `.tsx` + `.module.css` por componente, con los tipos de `index.d.ts`.
- Mismas clases visuales, estados y medidas. Íconos en `Icon.tsx` con los mismos trazos.
- Aceptación: pruebas de render de cada componente y de sus estados; ningún valor literal que exista como token.

**F1.2 Página `/dev/kit`**
- Muestra cada componente en todos sus estados, como `design/stitch-screens/00-sistema-de-diseno.png`.
- Aceptación: capturas a 390 px comparadas lado a lado con la referencia de Stitch en el reporte.

**F1.3 Componentes de composición**
- `AppShell` (contenido + `TabBar` fija + botón primario fijo opcional), `Sheet` (panel lateral/inferior para fichas), `ScreenHeader` (volver, título, kicker, acciones), `Skeleton` de carga, `ErrorState`.
- Aceptación: `/dev/kit` los incluye; el panel se cierra con Escape y devuelve el foco.

---

## F2 · Acceso, perfil y navegación

**F2.1 Inicio de sesión con Google** `[DR]` (el Dr. configura el OAuth de Google en Supabase)
- Pantalla de bienvenida sobria con un solo botón. Sesión persistente. Rutas protegidas.
- Aceptación: iniciar y cerrar sesión funciona; un usuario sin sesión solo ve la bienvenida.

**F2.2 Onboarding en 3 pasos** (ver `docs/PRODUCT.md`)
- Guarda rol declarado, año de residencia y bloques de interés en `profiles` (sin `default_tier`). El diagnóstico inicial queda como paso 3 opcional deshabilitado hasta que haya preguntas publicadas.
- Aceptación: no se puede saltar a la app sin completar los pasos 1–2; `onboarding_done = true` al terminar.

**F2.3 Navegación de 5 pestañas**
- Rutas: `/inicio`, `/aprender`, `/practicar`, `/farmacologia`, `/perfil`; `/admin` solo para editores y validadores (según `profiles.role`).
- Aceptación: cada pestaña muestra su estado vacío correcto (`EmptyState`) cuando no hay contenido publicado.

---

## F3 · Pipeline de contenido

Especificación completa en `docs/CONTENT_PIPELINE.md`.

**F3.1 Esquemas JSON y plantillas de prompt**
- Un JSON Schema y una plantilla versionada por tipo: escenario, ensayo, fármaco, familia, esquema, toxicidad, nodo/arista de algoritmo, capítulo de Ruta, caso clínico, pregunta de control, flashcard.
- Aceptación: cada esquema valida un ejemplo `FIXTURE` y rechaza uno inválido (pruebas).

**F3.2 Importador y Generador**
- **Importador (vía principal):** `pipeline import <archivo|carpeta> [--dry-run]` acepta JSON de cualquier origen (chat, Gemini web, etc.), valida con esquemas Ajv y validadores de `pipeline/src/validate/`, crea `generation_job` con origen `manual` y escribe en `draft_ai` con `service_role`. Idempotente por hash de contenido.
- **Generador:** `pipeline gen <tipo> --scenario <slug> --count N --tier T [--dry-run]` que crea un `generation_job`, llama al endpoint compatible con OpenAI (Gemini) con salida estructurada, valida con reintentos guiados por error y escribe en Supabase en `draft_ai` con `service_role`.
- Contexto obligatorio en cada llamada: fuentes autorizadas del escenario (`content_sources`), `docs/TIERS.md`, entidades ya publicadas del escenario (para no contradecirlas) y guía de estilo.
- Aceptación: pruebas unitarias con cliente simulado; import con fixtures; integración remota con escenario y fuente FIXTURE autorizada escribiendo en `draft_ai` y limpieza con `pipeline purge`.

**F3.3 Verificador automático** [Completado en feat/F3.3-F3.4-verificador]
- CLI `pipeline verify` que recorre `draft_ai` y escribe `verification_checks`: DOI existe en Crossref y el título coincide; PMID y abstract desde PubMed guardados en `trials.abstract_snapshot`; cifras (HR, IC, p) presentes en el abstract; 1 correcta + 4 distractores; escenario y Tier en el enunciado; fármacos en catálogo; casi duplicados por similitud.
- Lo que pasa todo → `auto_verified`. Lo que falla un control `block` → se regenera hasta 2 veces y si sigue fallando queda en `changes_requested` con la razón.
- Aceptación: pruebas con DOI real, DOI inexistente y cifra alterada.

**F3.4 Regeneración con comentario** [Completado en feat/F3.3-F3.4-verificador]
- `pipeline regen <entity_type> <id>` usa `review_note` del revisor como instrucción adicional y crea la nueva versión.
- Aceptación: el job queda enlazado con `regenerate_of`.

**F3.5 Revisión automática en bucle con revisores ciegos y publicación ai_verified**
- Detalle en una asignación posterior.

---

## F4 · Mesa de revisión (`/admin`)

**F4.1 Cola y vista de pieza**
- Lista de `review_queue` con filtros y conteo de `content_pipeline_summary`. Muestra solo contenido estructural y excepciones. Vista dividida: pieza renderizada como la verá el usuario a la izquierda; fuentes y verificaciones a la derecha.
- Aceptación: en escritorio la vista es de dos columnas; en móvil, pestañas.

**F4.2 Acciones**
- Aprobar y publicar, Editar en línea, Regenerar con comentario (la regeneración se lanza con el CLI local), Rechazar. Atajos: `A` aprobar, `E` editar, `R` regenerar, `X` rechazar, `J/K` siguiente/anterior.
- Aprobación en lote para flashcards.
- Aceptación: cada acción deja su evento en `review_events`; los errores de las reglas de publicación de la base se muestran en lenguaje claro.

**F4.3 Tabla de Tiers y fuentes** `[DR]`
- Editor de `drug_tier_availability` (fármaco × Tier 1/2/3) y de `content_sources` (autorizar o no).
- Aceptación: el Dr. puede llenar la tabla de Tiers de mama sin tocar SQL.

**F4.4 Historial**
- Por pieza: versiones publicadas (`content_versions`), eventos y diferencias entre versiones.

---

## F5 · Aprender

**F5.1 Catálogo y mapa**: bloques → patologías → escenarios con progreso (`scenario_progress`).

**F5.2 Renderizador de algoritmos**
- Componente `Algorithm` que dibuja `algorithm_nodes` + `algorithm_edges` con `AlgorithmNode`, `BranchLabel` y `AlgorithmConnector`; diseño automático de arriba abajo (ELK o dagre). Algoritmo completo por defecto sobre fondo blanco con ramas anotadas por Tier (`BranchLabel`); selector solo de exploración para destacar conductas según recursos sin ocultar el árbol; modo parcial (solo los nodos encendidos hasta el capítulo actual, el último resaltado).
- Aceptación: pruebas con un grafo FIXTURE de 8 nodos y ramas; legible a 360 px con desplazamiento horizontal si hace falta; exportable a PNG con fondo blanco.

**F5.3 Pantalla de capítulo** (orden de `docs/PRODUCT.md`), con `complete_chapter()` al terminar las preguntas de control.

**F5.4 Cierre de Ruta**: algoritmo completo con selector de Tier y desbloqueo de casos y flashcards.

**F5.5 Toxicidades**: lista por categoría y ficha con grados CTCAE → conducta → rescate.

---

## F6 · Practicar

**F6.1 Flujo de caso**: selección con filtros (sin filtro por Tier; el Tier es contexto económico del caso) → caso → `answer_question()` → feedback desde `get_question_feedback()`; modo estudio y modo examen cronometrado; desenlace real cuando aplica.

**F6.2 Flashcards**: mazos, sesión de repaso con `review_flashcard()`, contador de pendientes.

**F6.3 OncoStage** (requiere migración nueva: proponer el esquema al coordinador antes)
- Retos de estadificación TNM: viñeta con hallazgos → elegir T, N, M y estadio; esquema SVG del órgano con la extensión.
- Aceptación: tras aprobación del esquema, 1 reto FIXTURE jugable de punta a punta.

---

## F7 · Farmacología

**F7.1 Buscador y familias** (búsqueda por `search_vector` y trigramas).
**F7.2 Ficha del fármaco** (ver `04-ficha-farmaco.png`) con esquema de mecanismo por plantilla de diana (`moa_template`).
**F7.3 Quiz por fármaco o familia** con flashcards del mazo `pharmacology`.

---

## F8 · Comunidad

**F8.1 Comentarios por pregunta** (solo tras responder), con DOI opcional.
**F8.2 Apelar y apoyar** con `open_appeal()` y `support_appeal()`; peso visible.
**F8.3 Debates** en Inicio desde la vista `debates`; resolución con `resolve_appeal()` para validadores.
**F8.4 Enviar caso real** (formulario con declaración de anonimización) → entra como borrador a la mesa.

---

## F9 · Gamificación y perfil

**F9.1 Inicio completo**: racha, XP, nivel, repasos de hoy, debilidades (`my_weaknesses`), continuar.
**F9.2 Feedback de logros**: aviso al ganar XP, subir de nivel u obtener un logro (sobrio, sin confeti).
**F9.3 Perfil**: progreso por bloque, mapa de calor por competencia, logros, Impact Score, enlaces académicos, edición de ajustes.
**F9.4 Perfil público y tarjeta OpenGraph** (`public_profiles`).
**F9.5 Certificado PDF** (Edge Function): horas, capítulos, casos y nivel, con código de verificación.

---

## F10 · Contenido piloto: mama `[DR]`

Empieza cuando F3 y F4 estén listos y corre en paralelo a F5–F9.
1. El Dr. confirma la estructura de mama (5 subtipos moleculares deterministas, 9 rutas de decisión clínica sobre 6 escenarios: `her2-temprano`, `her2-metastasico`, `rh-adyuvante`, `rh-metastasico` compartido por Luminal A y B HER2−, `tn-temprano`, `tn-metastasico`), autoriza fuentes y llena la tabla de Tiers.
2. Taxonomía por subtipo: enum `molecular_subtype`, columna `questions.molecular_subtypes`, tabla `scenario_molecular_subtypes`, trigger de integridad y clasificador determinista en pipeline.
3. Generación por capas: ensayos → fármacos y familias → esquemas → nodos del algoritmo → capítulos → casos (meta: 60 pareados por Tier) → preguntas de control → flashcards → toxicidades relevantes.
4. El Dr. revisa y publica. Prioridad: escenario HER2+ temprano completo primero.
- Aceptación: HER2+ temprano completo publicado (25 casos con subtipos moleculares, 8 ensayos, 6 flashcards, 5 capítulos); los otros 5 escenarios con al menos su Ruta y 10 casos. Selector de práctica adaptado a 5 subtipos y 9 rutas.

---

## F11 · Calidad y empaquetado

**F11.1 Accesibilidad**: auditoría axe sin errores críticos; navegación por teclado completa.
**F11.2 Rendimiento**: Lighthouse móvil ≥ 90 en rendimiento y accesibilidad.
**F11.3 PWA**: instalable, funciona sin conexión para capítulos y flashcards ya descargados.
**F11.4 Capacitor**: builds Android e iOS para prueba interna (Google Internal Testing / TestFlight). **Sin envío a tiendas.**
**F11.5 Pruebas E2E** (Playwright): onboarding, capítulo, caso con feedback, flashcards, apelación, revisión y publicación.
**F11.6 Modo demostración**: cuenta de demostración con progreso realista para la presentación a los superiores.
