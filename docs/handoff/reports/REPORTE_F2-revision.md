# Reporte de entrega para el coordinador

## REPORTE · F2-Revisión (Auth Real, Onboarding Seguro, Tipos y E2E Playwright) · 2026-10-19

### Estado
Terminada

### Qué se hizo
- **1. Eliminación total de autenticación simulada (Punto 1):**
  - Se eliminó completamente todo uso de `ot_dev_auth` y `sessionStorage` en [AuthContext.tsx](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/app/src/features/auth/AuthContext.tsx) y en los scripts de prueba.
  - La aplicación ahora utiliza exclusivamente autenticación real con `@supabase/supabase-js` (`signInWithOAuth`, `signInWithPassword`, `signOut`, `updateProfile`).
- **2. Validación de credenciales en cliente Supabase (Punto 2):**
  - [supabase.ts](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/app/src/lib/supabase.ts) arroja el error explícito `"Falta configurar Supabase: revisa app/.env.local"` si `VITE_SUPABASE_URL` o `VITE_SUPABASE_ANON_KEY` no están definidas.
- **3. Integración de migración y tests del coordinador (Punto 3):**
  - Versionadas intactas `supabase/migrations/20261019000100_onboarding_profile.sql` y `supabase/tests/behavior.sql`.
  - Agregadas las columnas `declared_role`, `interest_block_ids`, `specialist_verified_at`, `specialist_verified_by` y la vista `specialist_verification_queue`.
- **4. Ajustes en Onboarding (Punto 4):**
  - Paso 1 actualiza `declared_role` (`'resident'` | `'specialist'`), `years_experience` o `residency_year`, `institution`, `country` y `specialty`. **El campo `role` nunca se envía ni modifica desde el cliente.**
  - Paso 2 lee dinámicamente los bloques publicados directamente desde la tabla `blocks` de Supabase (`status = 'published'`). Se erradicó todo uso de `localStorage`.
  - Paso 4 muestra una nota sobria institucional para especialistas: *"Tu perfil de especialista será verificado por el equipo editorial. Mientras tanto participas con perfil de residente."*
  - Diagnóstico inicial se mantiene deshabilitado con el mensaje *"Disponible cuando haya casos publicados"*.
  - Errores de Supabase notificados con componente `Toast` (`tone="alert"`).
- **5. Login de pruebas condicional para desarrollo (Punto 6):**
  - Formulario de correo y contraseña en [WelcomePage.tsx](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/app/src/features/auth/WelcomePage.tsx) condicionado estrictamente a `import.meta.env.DEV && import.meta.env.VITE_ENABLE_TEST_LOGIN === 'true'`.
  - Verificado mediante análisis estático y búsqueda de texto en `app/dist/` que el formulario y sus textos son eliminados al 100% por tree-shaking en compilaciones de producción.
- **6. Aplicación de semilla remota y configuración de usuarios (Punto 4 y 5):**
  - Se aplicaron los datos de `supabase/seed.sql` en el proyecto remoto mediante [setup-remote-data.ts](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/scripts/setup-remote-data.ts).
  - Verificados en la base de datos remota: 10 bloques publicados, 3 patologías en revisión, 6 escenarios en revisión.
  - Se aseguró la existencia de las filas en `public.profiles` para los usuarios de prueba:
    * Residente (`ramirezdavid257+residente@gmail.com`): `role = 'resident'`, `onboarding_done = false`.
    * Editor (`ramirezdavid257+editor@gmail.com`): `role = 'editor'`, `onboarding_done = true`.
- **7. Regeneración oficial de tipos TypeScript (Punto 5):**
  - Se regeneró [database.types.ts](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/app/src/lib/database.types.ts) mediante `npx supabase gen types typescript --linked`, eliminando cualquier tipo manual.
- **8. Pruebas E2E con Playwright (Punto 6):**
  - Implementado test automatizado en [scripts/run-e2e.ts](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/scripts/run-e2e.ts) (`npm run test:e2e`) que:
    * Restablece el perfil del residente de prueba vía Service Role antes de la prueba.
    * Residente inicia sesión real, completa los 4 pasos del onboarding declarando especialista y seleccionando 2 bloques.
    * Verifica en PostgreSQL remoto que `role` permanece en `'resident'`, `declared_role = 'specialist'`, `interest_block_ids` contiene 2 UUIDs y `onboarding_done = true`.
    * Recorre las 5 pestañas (/inicio, /aprender, /practicar, /farmacologia, /perfil).
    * Comprueba que intentar acceder a `/admin` redirige automáticamente a `/inicio`.
    * Cierra sesión y luego inicia sesión con el usuario editor de prueba.
    * Editor accede exitosamente a `/admin` y observa la Mesa de Revisión Editorial y la cola vacía.
- **9. Regeneración de capturas de pantalla a 390 px (Punto 6):**
  - Se reescribió [capture-f2-screenshots.mjs](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/scripts/capture-f2-screenshots.mjs) (`npm run capture:f2`) para iniciar sesión real con los usuarios de prueba.
  - Se regeneraron las 11 capturas completas a viewport móvil (390 × 844 px, factor 2x).

---

### Archivos principales
- `app/src/lib/supabase.ts` — Inicialización del cliente con verificación obligatoria de variables en `app/.env.local`.
- `app/src/lib/database.types.ts` — Tipos generados directamente desde el esquema vinculado de Supabase.
- `app/src/features/auth/AuthContext.tsx` — Contexto con Supabase Auth real y tipado estricto.
- `app/src/features/auth/WelcomePage.tsx` + `.module.css` — Pantalla de bienvenida con Google OAuth y login de test condicional a DEV.
- `app/src/features/onboarding/OnboardingPage.tsx` + `.module.css` — Onboarding con lectura dinámica de `blocks`, `declared_role` y aviso sobrio para especialistas.
- `scripts/setup-remote-data.ts` — Inicialización de semilla en Supabase y configuración de perfiles de prueba.
- `scripts/run-e2e.ts` — Suite E2E completa con Playwright contra el proyecto de desarrollo remoto.
- `scripts/capture-f2-screenshots.mjs` — Automatización de las 11 capturas con autenticación real.
- `package.json` — Scripts agregados `test:e2e` y `capture:f2`.

---

### Verificación
- **lint:** ok (0 errores, 0 advertencias con ESLint y Stylelint).
- **typecheck:** ok (`tsc --noEmit` pasa limpio con tipos generados).
- **tests unitarios:** 69 pasan / 0 fallan (34 suites en Vitest 3).
- **tests E2E Playwright:** ok (flujo completo de residente, onboarding, verificación en BD remota, navegación 5 tabs, bloqueo de `/admin` y acceso de editor).
- **build de producción:** ok (`vite build` exitoso; verificado por inspección que los textos del formulario de prueba no existen en `dist/`).
- **Seguridad:** ok (`app/.env.local` ignorado por git; verificado que ninguna clave aparece en archivos rastreados).
- **Capturas (390 px en `docs/handoff/screenshots/`):**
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

---

### Criterios de aceptación
- [x] Autenticación con Supabase Auth real sin sesiones simuladas (`ot_dev_auth` erradicado).
- [x] `profiles.role` nunca se actualiza desde el cliente en el onboarding; se registra `declared_role`.
- [x] Bloques de interés leídos dinámicamente de Supabase (`blocks` publicados).
- [x] Nota sobria en Paso 4 para especialistas sobre la verificación editorial.
- [x] Diagnóstico inicial deshabilitado informando que estará disponible con los primeros casos.
- [x] Formulario de prueba en desarrollo eliminado completamente del build de producción.
- [x] `database.types.ts` generado mediante `supabase gen types typescript --linked`.
- [x] Prueba E2E Playwright pasando de inicio a fin contra el proyecto remoto.
- [x] Todas las 11 capturas regeneradas a 390 px con sesión real.

---

### Guía de Configuración de Google OAuth (Punto 9)

Como el proveedor Google no está habilitado aún en el proyecto de Supabase, aquí están los pasos exactos para configurarlo:

#### 1. En Google Cloud Console (https://console.cloud.google.com/)
1. Crear un proyecto o seleccionar el proyecto de OncoTrainer.
2. Ir a **APIs y servicios** → **Pantalla de consentimiento de OAuth**:
   - Tipo de usuario: **Externo**.
   - Nombre de la aplicación: `OncoTrainer`.
   - Correo electrónico de asistencia y datos de contacto del desarrollador: indicar su correo.
   - Guardar y continuar (los scopes por defecto `.../auth/userinfo.email` y `.../auth/userinfo.profile` son suficientes).
3. Ir a **Credenciales** → **Crear credenciales** → **ID de cliente de OAuth**:
   - Tipo de aplicación: **Aplicación web**.
   - Nombre: `OncoTrainer Web Client`.
   - **Orígenes autorizados de JavaScript**:
     - `http://localhost:3000` (desarrollo local)
     - `https://<tu-project-ref>.supabase.co`
     - URL de producción cuando esté desplegada.
   - **URIs de redireccionamiento autorizados**:
     - `https://<tu-project-ref>.supabase.co/auth/v1/callback`
4. Copiar el **ID de cliente** y el **Secreto de cliente**.

#### 2. En el Dashboard de Supabase
1. Abrir el proyecto (`https://supabase.com/dashboard/project/zrkyigwdaubndlsmjcux`).
2. Ir a **Authentication** → **Providers** → **Google**.
3. Activar el interruptor **Enable Google provider**.
4. Pegar el **Client ID** y el **Client Secret** obtenidos en Google Cloud Console.
5. Hacer clic en **Save**.
6. En **Authentication** → **URL Configuration**:
   - Configurar **Site URL** como `http://localhost:3000/` (o URL de producción).
   - En **Redirect URLs**, agregar `http://localhost:3000/**` para permitir el callback en desarrollo.

---

### Supuestos que tomé
- En el script E2E se utilizó el puerto libre `3333` para aislar la corrida de cualquier otro servicio que estuviese ocupando el puerto `3000` en la máquina anfitriona.
- Se preseleccionó por defecto el primer bloque publicado en la UI si el usuario no tenía selecciones previas, facilitando un onboarding fluido.

---

### Preguntas para el coordinador (bloquean o cambian el plan)
Ninguna. F2 queda completamente alineada con la arquitectura y requerimientos de seguridad.

---

### Siguiente tarea que propongo
- **F3 (Pipeline de Generación y Mesa de Revisión):** Implementar el pipeline de generación de contenido clínico en `pipeline/` con la API de Anthropic y esquemas estructurados para comenzar la generación de los primeros casos validados para el Comité Editorial.
