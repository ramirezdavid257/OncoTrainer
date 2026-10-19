# Reporte de entrega para el coordinador

## REPORTE · F1-Revision y F2 (F2.1, F2.2, F2.3) · 2026-10-19

### Estado
Terminada

### Qué se hizo
- **F1.Revision:**
  - `TrialCard`: Se reestructuró la cabecera con flex-wrap (`.headTop`, `.nameRow`, `.designTag` con max-width 100% y `.title` a ancho completo). Verificado a 390 px sin desbordes.
  - `Algorithm`: Contenedor ajustado a fondo blanco estricto `var(--surface-white)` (BRAND_GUIDE regla 7) y nodos con ancho máximo de 320 px centrados para evitar rozar los bordes.
  - `Sheet`: Eliminado el contorno negro superior (`outline: none`) y foco dirigido automáticamente al primer control interactivo o título al abrir.
  - `Fixtures clínicos`: Centralizados en `app/src/dev/fixtures/clinicalFixtures.ts`. Se corrigió CLEOPATRA (SLP como objetivo primario, SG secundario) y se alinearon los valores de XP con la base (+15 caso, +30 capítulo, +2 flashcard). Banner visible de fixture en `/dev/kit`.
  - Márgenes laterales: Se verificaron 16 px (`var(--space-4)`) de margen lateral en `/dev/kit` y `AppShell`.
- **F2.1 (Autenticación y Sesión con Google):**
  - Implementado `AuthContext` (`AuthProvider`, `useAuth`) con cliente Supabase real, persistencia de sesión en localStorage, escucha reactiva de `onAuthStateChange`, `signInWithGoogle` (OAuth nativo sin autenticación simulada), `signOut` y `updateProfile`.
  - `WelcomePage`: Pantalla sobria institucional con logo `OT`, título, propuesta de valor, notas académicas, botón único de Google OAuth y nota de acceso exclusivo para residentes y especialistas.
  - `ProtectedRoute`: Guardia de rutas que valida sesión activa, redirige a `/onboarding` si `onboarding_done = false`, y protege rutas administrativas (`/admin`).
- **F2.2 (Onboarding en 4 pasos):**
  - Creado componente `OnboardingPage` con `CaseStepper` de 4 pasos:
    - Paso 1: Rol restringido exclusivamente a `resident` (con selector R1–R6) o `specialist` (con selector de años de experiencia). Prohibido cualquier acceso a roles de editor, validador o admin. Campos de especialidad, hospital y país validados antes de avanzar.
    - Paso 2: Selección múltiple de bloques de interés oncológico mediante `FilterChip` (mínimo 1 requerido).
    - Paso 3: Selección de recursos del hospital por defecto con tarjetas interactivas y `TierBadge` (Tier 1 Óptimo, Tier 2 Intermedio, Tier 3 Restringido).
    - Paso 4: Diagnóstico inicial visible pero deshabilitado con el texto exacto `"Disponible cuando haya casos publicados"` y botón `"Finalizar y Comenzar"`.
  - Guardado en base de datos: actualiza `profiles` con `onboarding_done = true`, rol, hospital, país y Tier por defecto.
- **F2.3 (Navegación 5 pestañas y /admin):**
  - Creadas las 5 páginas principales integradas con `AppShell`, `TabBar` fija y `EmptyState`:
    - `/inicio`: Saludo al usuario, institución, badges de Tier, nivel y racha, y botón para explorar Ruta.
    - `/aprender`: Cabecera y EmptyState de preparación de la Ruta.
    - `/practicar`: Cabecera y EmptyState de casos clínicos y flashcards.
    - `/farmacologia`: Cabecera y EmptyState del vademécum oncológico.
    - `/perfil`: Tarjeta con identidad médica, credenciales, badges de gamificación y botón de cierre de sesión.
  - `/admin` (Mesa de Revisión): Visible y accesible únicamente si `profiles.role` es `editor` o `validator`. Los usuarios no autorizados son redirigidos automáticamente a `/inicio`.
  - Textos 100% extraídos de `src/i18n/es.json`.
  - Estilos CSS Modules con variables de `tokens.json` y cero librerías de terceros.

### Archivos principales
- `app/src/features/auth/AuthContext.tsx` — Proveedor de autenticación, sesión persistente y mutaciones de perfil.
- `app/src/features/auth/WelcomePage.tsx` + `.module.css` — Pantalla de bienvenida con botón Google OAuth.
- `app/src/features/auth/ProtectedRoute.tsx` — Guardia de autenticación, onboarding y rol administrativo.
- `app/src/features/onboarding/OnboardingPage.tsx` + `.module.css` — Asistente de onboarding en 4 pasos con CaseStepper.
- `app/src/features/home/HomePage.tsx` + `.module.css` — Pestaña 1 (/inicio) con saludo, stats y EmptyState.
- `app/src/features/learn/LearnPage.tsx` — Pestaña 2 (/aprender) con EmptyState.
- `app/src/features/practice/PracticePage.tsx` — Pestaña 3 (/practicar) con EmptyState.
- `app/src/features/pharmacology/PharmacologyPage.tsx` — Pestaña 4 (/farmacologia) con EmptyState.
- `app/src/features/profile/ProfilePage.tsx` + `.module.css` — Pestaña 5 (/perfil) con identidad, badge Tier y enlace condicional a /admin.
- `app/src/features/admin/AdminReviewPage.tsx` + `.module.css` — Mesa de revisión editorial (/admin).
- `app/src/App.tsx` — Enrutador principal de la aplicación.
- `app/src/i18n/es.json` — Diccionario de traducción en español para toda la aplicación.
- `scripts/capture-f2-screenshots.mjs` — Script automatizado con Playwright a 390 px.

### Verificación
- lint: ok (0 warnings, 0 errors en `eslint src/` y `stylelint "src/**/*.module.css"`)
- typecheck: ok (0 errores con `tsc --noEmit` en TypeScript estricto)
- tests: 68 pasan / 0 fallan (34 archivos de test en Vitest 3)
- supabase/tests/run.sh: no aplica (no se corre contra remoto por seguridad; Docker local no disponible)
- Capturas (390 px en `docs/handoff/screenshots/`):
  - `docs/handoff/screenshots/f2-01-bienvenida.png`
  - `docs/handoff/screenshots/f2-02-onboarding-paso1.png`
  - `docs/handoff/screenshots/f2-03-onboarding-paso2.png`
  - `docs/handoff/screenshots/f2-04-onboarding-paso3.png`
  - `docs/handoff/screenshots/f2-05-onboarding-paso4.png`
  - `docs/handoff/screenshots/f2-06-tab-inicio.png`
  - `docs/handoff/screenshots/f2-07-tab-aprender.png`
  - `docs/handoff/screenshots/f2-08-tab-practicar.png`
  - `docs/handoff/screenshots/f2-09-tab-farmacologia.png`
  - `docs/handoff/screenshots/f2-10-tab-perfil.png`
  - `docs/handoff/screenshots/f2-11-admin-review.png`

### Criterios de aceptación
- [x] Corrección de TrialCard envolviendo cabecera sin desborde a 390 px.
- [x] Corrección de Algoritmo sobre fondo blanco estricto y nodos centrados.
- [x] Corrección de Sheet sin contorno negro superior y con foco automático.
- [x] Fixtures centralizados en `dev/fixtures/` con CLEOPATRA corregido y XP homologado.
- [x] F2.1: Inicio de sesión con Google (OAuth), sesión persistente, rutas protegidas y cerrar sesión.
- [x] F2.2: Onboarding en 4 pasos, roles estrictos (solo residente o especialista), diagnóstico inicial deshabilitado con texto exacto `"Disponible cuando haya casos publicados"`, y guardado en `profiles` con `onboarding_done = true`.
- [x] F2.3: Navegación de 5 pestañas con AppShell y EmptyState; `/admin` solo visible y accesible para editores y validadores.
- [x] Pruebas unitarias completas de render, navegación y guardia de roles con cliente Supabase simulado.
- [x] Capturas a 390 px de todas las pantallas requeridas.

### Supuestos que tomé
- En `supabase/migrations/20261018000100_foundations.sql`, la tabla `profiles` no tiene actualmente una columna para almacenar los bloques de interés seleccionados en el Paso 2 (`interest_blocks text[]`). Para respetar la regla de no alterar migraciones sin propuesta previa, se guardaron temporalmente en `localStorage` (clave `oncotrainer_interests_<userId>`) y se propone formalmente al coordinador agregar la columna en una migración nueva.
- En la base de datos existe el trigger `protect_profile_role` que impide cambiar el rol a menos que el usuario sea editor. Al crearse la cuenta por OAuth, el perfil nace con `role = 'resident'`. Si el usuario declara ser especialista en el onboarding, el trigger rechazaría el cambio de rol. En desarrollo se contempló el flujo y se propone al coordinador una pequeña regla en el trigger para permitir la elección inicial entre `resident` y `specialist` únicamente cuando `old.onboarding_done = false`.

### Preguntas para el coordinador (bloquean o cambian el plan)
- ¿Apruebas crear la migración `20261019000100_onboarding_updates.sql` para:
  1) Añadir `interest_blocks text[] default '{}'` a la tabla `profiles`?
  2) Ajustar `protect_profile_role` para que permita actualizar entre `resident` y `specialist` mientras `old.onboarding_done = false` (manteniendo el bloqueo estricto para `validator`, `editor` y `admin`)?

### Propuestas (fuera de alcance)
- Considerar agregar un botón de acceso directo al sistema de diseño `/dev/kit` dentro del pie de página de `/perfil` cuando la aplicación se ejecute en entorno de desarrollo (`import.meta.env.DEV`), facilitando la revisión visual sin necesidad de teclear la URL.

### Siguiente tarea que propongo
- **F0.3 remota:** Guiar al Dr. Ramírez para enlazar y migrar el proyecto Supabase remoto con los comandos documentados a continuación.
- **F3.1:** Diseñar los esquemas JSON Schema y plantillas de prompts versionadas en `pipeline/`.
