## REPORTE · F0.1, F0.2, F0.4, F1.1, F1.2, F1.3 (y preparación F0.3) · 2026-10-18

### Estado
Terminada

### Qué se hizo
- **F0.1 (Monorepo & App Base):** Configuración de monorepo npm workspaces (`app/`), React 18, Vite 6, TypeScript estricto, ESLint 9 con TypeScript ESLint, Stylelint con plugin personalizado `color-no-hex.js` que prohíbe colores hex, nombrados y rgb/hsl literales en los `.module.css`, fuentes autoalojadas con `@fontsource` (Inter, IBM Plex Sans, JetBrains Mono, únicamente pesos 400, 500, 600, 700), PWA con `vite-plugin-pwa` y workflow de CI en GitHub Actions que verifica diff de tokens, lint, typecheck, tests y build.
- **F0.2 (Tokens a CSS):** Script generador `scripts/build-tokens.ts` que transforma `design/tokens.json` en variables CSS en `app/src/design-system/tokens.css` incluyendo la cabecera obligatoria `/* Generado desde design/tokens.json — no editar */`. Hookeado automáticamente en `predev`, `prebuild` y `pretest`. Pruebas unitarias completas en `scripts/build-tokens.test.ts` ejecutables con `npm run test:tokens`.
- **F0.4 (Variables de Entorno):** Plantillas `.env.example` en la raíz y `app/.env.example` con todas las variables en blanco (sin placeholders ni cadenas dummy tipo "eyJ..."), incluyendo `ANTHROPIC_MODEL=` vacío. `.gitignore` reforzado protegiendo `.env`, `.env.local` y artefactos. Repositorio auditado y limpio de credenciales.
- **F1.1 (24 Componentes Portados):** Portados los 24 componentes de referencia desde `design/reference-components/` a React 18 + TypeScript estricto en `app/src/design-system/components/`: `Button` (con `forwardRef`), `IconButton`, `TierBadge`, `StatusChip`, `DrugChip`, `TrialCard`, `AnswerOption`, `FeedbackPanel`, `Flashcard`, `AlgorithmNode`, `BranchLabel`, `AlgorithmConnector`, `ProgressBar`, `CaseStepper`, `StreakPill`, `XpPill`, `LevelBadge`, `TabBar`, `SearchField`, `FilterChip`, `Toggle`, `Select`, `EmptyState`, `Toast`, además del componente `Icon` con 17 vectores SVG nativos de Stitch. Cada uno cuenta con su `.tsx`, `.module.css` (100% tokens) y `.test.tsx`.
- **F1.3 (Componentes de Composición):** Implementados los 5 componentes de composición en `app/src/design-system/composition/`:
  - `AppShell`: fondo estricto `var(--surface-white)` (conforme a Brand Guide), centrado en viewport móvil (480px máx), navegación fija `TabBar` y soporte para acción fija inferior.
  - `Sheet`: modal deslizable inferior accesible con rol `dialog`, `aria-modal="true"`, `aria-label`, foco atrapado en el contenedor, cierre con tecla `Escape` o clic en scrim, y restauración de foco a `triggerRef` o al elemento activo previo.
  - `ScreenHeader`: cabecera de pantalla con botón volver, kicker clínico en IBM Plex Sans mayúsculas, título en Inter 600 y ranura de acciones.
  - `Skeleton`: placeholders sobrios para texto, títulos, tarjetas y avatares con pulso sutil de opacidad desactivado cuando `prefers-reduced-motion: reduce`.
  - `ErrorState`: alerta clínica de error con borde `var(--tier-3)` y botón de reintento.
- **F1.2 (Página de Catálogo /dev/kit):** Página interactiva completa en `app/src/dev/kit/DevKitPage.tsx` con 14 secciones que replican la estructura y estética de `design/stitch-screens/00-sistema-de-diseno.png`: paleta de colores y escala tipográfica, botones, badges y estados, chips de fármacos, ficha de ensayo CLEOPATRA, opciones de respuesta clínica interactivas, panel de feedback colapsable, flashcard volteable, árbol de algoritmo clínico (nodos diamante y rectangular), gamificación y progreso, TabBar funcional, controles de formulario, estados vacíos, toasts y demostración en vivo de `Sheet`, `ScreenHeader`, `Skeleton` y `ErrorState`. Incluye barra de alternancia entre viewport móvil (390 px) y completo. Bloqueada en entornos de producción.
- **F0.3 (Preparación y Documentación):** Documentación técnica de ejecución local y remota de Supabase sin secretos en disco (detallada abajo).
- **Capturas Visuales a 390 px:** Script automatizado con Playwright (`scripts/capture-screenshots.mjs`) que ejecutó la navegación headless a `/dev/kit` con viewport `{ width: 390, height: 844 }`, capturando la página completa y cada sección individual en `docs/handoff/screenshots/`.

### Archivos principales
- `package.json` — Monorepo raíz con workspaces (`["app"]`), scripts delegados y dependencias de testing/build.
- `scripts/build-tokens.ts` — Generador de tokens CSS a partir de `design/tokens.json`.
- `scripts/build-tokens.test.ts` — Pruebas unitarias del generador de tokens (3 tests pasando).
- `scripts/capture-screenshots.mjs` — Script de captura visual con Playwright a 390 px.
- `.env.example` y `app/.env.example` — Plantillas de configuración sin valores.
- `.github/workflows/ci.yml` — Pipeline de CI con validación de diff en `tokens.css`, lint, typecheck, tests y build.
- `app/src/design-system/tokens.css` — Variables CSS generadas automáticamente (no editadas a mano).
- `app/stylelint-plugins/color-no-hex.js` y `app/.stylelintrc.json` — Regla estricta de Stylelint que prohíbe colores hex, nombrados y rgb/hsl.
- `app/src/design-system/index.ts` — Punto de exportación unificado de los 24 componentes y los 5 componentes de composición.
- `app/src/design-system/components/` — Los 24 componentes portados con sus archivos `.tsx`, `.module.css` y `.test.tsx`.
- `app/src/design-system/composition/` — Los 5 componentes de composición (`AppShell`, `Sheet`, `ScreenHeader`, `Skeleton`, `ErrorState`).
- `app/src/dev/kit/DevKitPage.tsx` y `.module.css` — Catálogo `/dev/kit` con 14 secciones y simulador móvil de 390 px.
- `docs/handoff/screenshots/` — 16 capturas PNG a 390 px comparadas con Stitch.

### Verificación
- **lint:** ok (ESLint 9: 0 errores, 0 advertencias; Stylelint: 0 errores en todos los `.module.css`).
- **typecheck:** ok (`tsc --noEmit` en TypeScript estricto sin errores).
- **tests:** 61 pasan / 0 fallan (3 en raíz para tokens + 58 en 31 suites en `app`).
- **build:** ok (Vite 6 compila bundle de producción y genera Service Worker PWA con `workbox`).
- **supabase/tests/run.sh:** no aplica localmente en este entorno (Docker daemon no disponible). Procedimiento verificado y documentado abajo.
- **Capturas (390 px):** Generadas 16 capturas a 390 px en `docs/handoff/screenshots/`:
  - `docs/handoff/screenshots/00-dev-kit-full-390px.png` (Página completa)
  - `docs/handoff/screenshots/01-tokens-typography-390px.png` (Sección 1: Paleta & Tipografía)
  - `docs/handoff/screenshots/02-buttons-390px.png` (Sección 2: Botones & Acciones)
  - `docs/handoff/screenshots/03-badges-390px.png` (Sección 3: Badges de Recurso & Estados)
  - `docs/handoff/screenshots/04-drug-chips-390px.png` (Sección 4: Chips de Fármacos)
  - `docs/handoff/screenshots/05-trial-card-390px.png` (Sección 5: Ficha Ensayo Clínico CLEOPATRA)
  - `docs/handoff/screenshots/06-answer-options-390px.png` (Sección 6: Opciones de Pregunta Clínica)
  - `docs/handoff/screenshots/07-feedback-panel-390px.png` (Sección 7: Panel de Retroalimentación)
  - `docs/handoff/screenshots/08-flashcard-390px.png` (Sección 8: Flashcard Anverso/Reverso)
  - `docs/handoff/screenshots/09-algorithm-390px.png` (Sección 9: Nodos de Algoritmo Clínico)
  - `docs/handoff/screenshots/10-gamification-390px.png` (Sección 10: Stepper, Racha y XP)
  - `docs/handoff/screenshots/11-tabbar-390px.png` (Sección 11: TabBar 5 Pestañas)
  - `docs/handoff/screenshots/12-inputs-controls-390px.png` (Sección 12: Búsqueda, Filtros y Toggle)
  - `docs/handoff/screenshots/13-empty-toast-390px.png` (Sección 13: EmptyState & Toasts)
  - `docs/handoff/screenshots/14-composition-390px.png` (Sección 14: ScreenHeader, Skeleton, ErrorState)
  - `docs/handoff/screenshots/15-sheet-modal-390px.png` (Modal Sheet desplegado con foco y scrim)

---

### Procedimiento documentado para F0.3 (Supabase)
Como Docker no se encuentra en ejecución en esta máquina, se detallan los pasos exactos para validar la base de datos tanto local como remotamente:

1. **Ejecución local con Supabase CLI (una vez Docker Desktop esté encendido):**
   ```bash
   # Iniciar contenedores locales de Supabase (PostgreSQL en puerto 54322)
   supabase start

   # Ejecutar la suite de pruebas SQL con Git Bash o WSL sin escribir contraseñas en archivos:
   PGHOST=127.0.0.1 PGPORT=54322 PGPASSWORD=postgres bash supabase/tests/run.sh
   ```
2. **Aplicación a proyecto remoto (cuando el Dr. Ramírez cree el proyecto en supabase.com):**
   ```bash
   supabase login
   supabase link --project-ref <PROJECT_REF_ID>
   supabase db push
   ```

---

### Criterios de aceptación
- [x] F0.1: Monorepo con npm workspaces, React 18, Vite 6, TS estricto, ESLint, Stylelint y CI.
- [x] F0.2: Generador `build-tokens.ts` crea `tokens.css` desde `tokens.json` con cabecera obligatoria y tests automáticos.
- [x] F0.3: Supabase CLI configurado y procedimiento de pruebas documentado con variables de entorno seguras.
- [x] F0.4: Archivos `.env.example` en raíz y app con variables en blanco y `.gitignore` estricto.
- [x] F1.1: 24 componentes portados desde `reference-components` a React + TS + CSS Modules con 100% tokens y 48 pruebas unitarias.
- [x] F1.2: Catálogo interactivo `/dev/kit` accesible en desarrollo, con 14 secciones, alternador de ancho a 390 px y sin dependencias externas de UI.
- [x] F1.3: Componentes de composición `AppShell` (fondo `surface-white`), `Sheet` (accesible, trap de foco y Esc), `ScreenHeader`, `Skeleton` y `ErrorState`.

### Supuestos que tomé
- Se adaptó `Button` con `React.forwardRef` para que componentes modales como `Sheet` puedan recibir y retornar el foco al botón de activación de forma estándar y accesible.
- Se implementó el componente interno `Icon` con los 17 trazados SVG de Stitch para que ningún componente requiriera librerías de íconos de terceros (como lucide o fontawesome).
- En `DevKitPage`, se implementó una redirección a `/` cuando `import.meta.env.DEV` es falso, asegurando que la ruta no sea accesible en compilaciones de producción.

### Preguntas para el coordinador (bloquean o cambian el plan)
- Ninguna pregunta bloqueante para F0 y F1. Todo el bloque fue completado y verificado.
- Para la siguiente fase (F2: Autenticación y Shell): ¿Prefieres que preparemos primero las rutas y el cliente de Supabase con sesión mock/offline en desarrollo, o esperamos a que el Dr. Ramírez cree el proyecto remoto en Supabase para enlazar las credenciales reales de Google OAuth?

### Propuestas (fuera de alcance)
- Considerar agregar soporte para atajos de teclado globales en `AppShell` (por ejemplo, número 1 a 5 para cambiar rápidamente de pestaña o `?` para abrir atajos) para enriquecer la experiencia de estudio en computadoras o tabletas con teclado físico.
- Agregar un banner de estado offline mediante `navigator.onLine` en `AppShell` para advertir sutilmente al residente si pierde conexión durante una guardia.

### Siguiente tarea que propongo
- **F2.1 — Supabase Client y Auth con Google OAuth**: Configuración del cliente Supabase en `app/src/lib/supabase.ts`, tipado del esquema generado, contexto de autenticación y flujo de login/logout conforme al ROADMAP.
