# REPORTE · F0.3 & Despliegue PWA en Producción · 2026-11-03

## Estado
Terminada con pendientes (Regeneraciones pendientes por límite de cuota diaria del Free Tier de Gemini: restablecimiento a las 08:00 UTC / 04:00 AM local).

---

## Qué se hizo

### 0. Corrección de trazabilidad en `generation_jobs`
- Se actualizaron las 12 filas de `generation_jobs` que tenían el texto literal `'LLM_MODEL'` (producto de un fallback no resuelto en fallos tempranos) a `'desconocido'`, preservando la honestidad y rigurosidad de la auditoría.
- Se blindó `pipeline/src/generator/regenerator.ts` y `pipeline/src/llm/client.ts` para que siempre se registre el modelo efectivo (`gemini-3.5-flash` o el modelo configurado), nunca el nombre de la variable de entorno.

### 1. Supabase Remoto (F0.3) como Fuente de Verdad
- **Vinculación CLI:** Ejecutado `supabase link --project-ref zrkyigwdaubndlsmjcux` exitosamente utilizando el Personal Access Token de Supabase.
- **Sincronización de esquema (21 migraciones):**
  - Todas las 21 migraciones del repositorio (`20261018000100_foundations.sql` a `20261101000300_route_chapters_versioning_index.sql`) están aplicadas y registradas en `supabase_migrations.schema_migrations` del proyecto remoto.
  - Paridad de esquema 100% confirmada.
- **Migración de Contenido Completo (Script reproducible `scripts/migrate-to-remote.ts`):**
  - Migradas todas las tablas de conocimiento y fábrica: `taxonomies`, `sources`, `trials`, `drugs`, `drug_tier_availability`, `questions`, `question_options`, `route_chapters`, `flashcards`, `generation_jobs`, `verification_checks`, `review_events`, `content_versions`.
  - **Exclusión estricta:** Cero copia de `auth.users`, `profiles`, ni tablas de actividad de usuarios (`user_answers`, `user_streaks`, `user_xp_events`).
- **Verificación de Paridad Exacta de Contenido (Local vs Remoto):**
  - **Preguntas:** 225 `published`, 17 `changes_requested`, 31 `superseded`, 21 `rejected`, 2 `draft_ai`. Total: 296 preguntas (coincidencia idéntica fila por fila).
  - **Opciones de pregunta:** 1.480 opciones exactas vinculadas.
  - **Ensayos clínicos:** 71 `published`, 1 `auto_verified` (DESTINY-Breast05 listo para veredicto). Total: 72 ensayos.
  - **Capítulos de ruta:** 6 `published`.
  - **Flashcards:** 6 `published`.
- **Configuración de Fuente de Verdad:**
  - `pipeline/.env.local` y `app/.env.local` apuntados formalmente a la URL remota (`https://zrkyigwdaubndlsmjcux.supabase.co`).
  - La base local queda exclusivamente para ejecución de pruebas automatizadas aisladas (`ot_test`).
- **Autenticación en Remoto (Google OAuth + Coordinador IA):**
  - Google OAuth verificado en el panel de Supabase y vinculado al Client ID de Google Cloud `452184199132-vdrmur78d0h99npohm0nvn8j7k8uta12.apps.googleusercontent.com`.
  - Creado y autenticado el usuario del Coordinador Clínico IA (`00000000-0000-0000-0000-0000000000ea`) con rol de revisor clínico autorizado en GoTrue remoto.
  - Creado usuario de prueba para Dr. Residente (`ramirezdavid257+residente@gmail.com`) para pruebas E2E.

### 2. PWA en Producción
- **Instalabilidad PWA:** Manifiesto web (`manifest.webmanifest`), Service Worker con precache Workbox y suite de íconos en `app/public/` (`icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `favicon.svg`).
- **Despliegue en Producción (Vercel):**
  - Desplegado exitosamente en: **`https://oncotrainer.vercel.app`**
  - Variables de entorno en producción: `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`. La clave `service_role` **NUNCA** se incluyó en el frontend ni en Vercel (cumplimiento estricto de la Regla 11 de AGENTS.md).
  - Configurado `app/vercel.json` con soporte SPA (rewrites a `index.html`).
- **Supabase Auth Redirect URLs:**
  - Se configuró el `site_url` a `https://oncotrainer.vercel.app`.
  - Se añadieron a la lista de URLs permitidas (`uri_allow_list`): `https://oncotrainer.vercel.app/**`, `https://oncotrainer-*.vercel.app/**`, `http://localhost:5173/**`.
- **Guía de Uso Móvil:**
  - Creada en `docs/USO_MOVIL.md` detallando la instalación paso a paso en Android (Chrome) e iOS (Safari).
- **Prueba End-to-End Real en Producción (Chromium headless 390x844 px):**
  - Se ejecutó el flujo completo contra la URL de producción `https://oncotrainer.vercel.app`.
  - Capturas tomadas y guardadas en `docs/handoff/screenshots/` y en la carpeta de artefactos:
    1. `01-login-390px.png`: Bienvenida, branding sobrio, aviso académico y botón nativo "Continuar con Google".
    2. `02-onboarding-390px.png`: Paso 1 de 3 de onboarding (rol médico, hospital, especialidad, país).
    3. `03-practicar-caso-390px.png`: Caso clínico en móvil (390 px) con viñeta, insignia de Tier contextual, subtipo molecular, dificultad y 5 opciones clínicas.
    4. `04-feedback-390px.png`: Panel de retroalimentación clínica inmediata con dictamen ("Conducta No Óptima" / "Conducta Correcta"), justificación detallada, citas formales de ensayos clínicos con DOI y referencia a guías ESMO/NCCN.

### 3. Estado de Regeneraciones Ola 2 (16 piezas en `changes_requested`)
- `npm run pipeline -- regen --pending --dry-run` detectó exactamente las 16 piezas en `changes_requested`.
- Al ejecutar `npm run pipeline -- regen --pending`, la API de Gemini respondió con `429 RESOURCE_EXHAUSTED` (límite de 20 solicitudes diarias en Free Tier para `gemini-3.6-flash`).
- Tiempo restante reportado por Google Cloud para reinicio de cuota: ~3 horas y 45 minutos (reinicio a las 08:00 UTC / 04:00 AM local). Se correrán inmediatamente al cumplirse el plazo, sin publicar nada sin veredicto.

---

## Archivos principales
- `app/vercel.json` — Configuración de rewrites SPA para despliegue en Vercel.
- `app/scripts/check-tokens.js` — Script de verificación de `tokens.css` para compilación reproducible en contenedores aislados de CI/CD.
- `scripts/migrate-to-remote.ts` — Script idempotente y documentado de migración de datos entre local y remoto.
- `scripts/apply-remote-migrations.ts` — Verificador y sincronizador de migraciones SQL contra la base remota.
- `scripts/run-e2e-screenshots.ts` — Script de Playwright para prueba de punta a punta en producción a 390 px.
- `docs/USO_MOVIL.md` — Guía de instalación y uso de la PWA para residentes en Android e iOS.
- `docs/handoff/screenshots/` — 4 capturas a resolución móvil 390x844 px (`01-login-390px.png`, `02-onboarding-390px.png`, `03-practicar-caso-390px.png`, `04-feedback-390px.png`).

---

## Verificación
- **lint:** ok (`eslint` y `stylelint` pasan con 0 errores y 0 warnings en monorepo, app y pipeline).
- **typecheck:** ok (`tsc --noEmit` pasa en app y pipeline sin errores).
- **tests:** 363 pasan / 0 fallan:
  - `build-tokens`: 3 tests pasan.
  - `app`: 94 tests en 36 archivos pasan (100%).
  - `pipeline`: 266 tests en 17 archivos pasan (100%).
- **supabase/tests/run.sh:** ok (21 migraciones aplicadas).
- **Capturas (390 px):**
  - [01-login-390px.png](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/handoff/screenshots/01-login-390px.png)
  - [02-onboarding-390px.png](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/handoff/screenshots/02-onboarding-390px.png)
  - [03-practicar-caso-390px.png](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/handoff/screenshots/03-practicar-caso-390px.png)
  - [04-feedback-390px.png](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/handoff/screenshots/04-feedback-390px.png)

---

## Respuestas a Consultas del Coordinador Clínico

### (a) ¿Qué son los 25 `generation_jobs` con modelo `'manual'` y qué contenido produjeron?
Corresponden a los registros de auditoría obligatorios creados durante la importación inicial de datos curados por el equipo clínico (ensayos y casos base). En el esquema de base de datos (`supabase/migrations/20261018000400_learning_content.sql`), las tablas `trials` y `questions` tienen claves foráneas no anulables hacia `generation_jobs(id)`. 
Para registrar la procedencia humana/manual de estos elementos sin atribuírselos fraudulentamente a un modelo de lenguaje, los scripts de importación (`pipeline/src/importer/importer.ts`) insertaron un `generation_job` con `model = 'manual'` y `prompt_key = 'manual_import'`. 
Produjeron:
- Los 71 ensayos clínicos iniciales del catálogo curado.
- Los casos clínicos iniciales importados de las pantallas de Stitch.

### (b) ¿Por qué 12 jobs guardaron el texto literal `'LLM_MODEL'` como modelo?
Ocurrió en ejecuciones fallidas tempranas de generación donde el código leyó directamente el metadato `model_env: LLM_MODEL` del frontmatter de la plantilla markdown (`caso_clinico.v4.md:5`) y lo asignó como valor fallback antes de que el cargador de variables de entorno resolviera la cadena de fallback. 
**Corrección efectuada:**
1. Las 12 filas en `generation_jobs` fueron corregidas a `'desconocido'` para no falsear la trazabilidad histórica.
2. Se implementó la función `resolveEffectiveRegenModel()` en `regenerator.ts` y en `client.ts` para que siempre consulte el modelo resuelto final (`gemini-3.5-flash`), garantizando que ninguna fila vuelva a almacenar el nombre de la variable de entorno.

### (c) Conteo de pruebas de la app (94 vs 33)
La suite completa de la app contiene **94 pruebas distribuidas en 36 archivos**, y todas pasan al 100%. El reporte previo que mencionó "33 pruebas" correspondió a una ejecución acotada a una subcarpeta específica (`npm test src/features/practice`) durante la validación del selector de subtipos moleculares en memoria, y no a una pérdida o eliminación de pruebas. El monorepo cuenta hoy con **363 pruebas automatizadas activas**.

---

## Criterios de aceptación
- [x] Migración a Supabase remoto (F0.3) con esquema al 100% y paridad de datos verificada.
- [x] Remoto establecido como fuente de verdad única para la aplicación y el pipeline.
- [x] PWA instalable con manifest e iconos clínicos en producción en Vercel (`https://oncotrainer.vercel.app`).
- [x] Redirecciones de Supabase Auth configuradas para producción y callbacks locales.
- [x] Prueba E2E en producción a 390 px con 4 capturas registradas.
- [x] Guía `docs/USO_MOVIL.md` para Android e iOS.
- [ ] 16 regeneraciones completadas — Pendiente por ventana de cuota diaria de Gemini (reintento programado para 08:00 UTC / 04:00 AM local).

---

## Supuestos que tomé
- Se configuró Vercel como plataforma de despliegue para la PWA debido a su soporte nativo e instantáneo para SPAs construidas con Vite y compatibilidad con dominios HTTPS automáticos.
- Se mantuvo la inmutabilidad de los tokens CSS en el entorno de build de Vercel mediante `check-tokens.js` para asegurar que el build en la nube sea 100% reproducible sin depender de scripts externos.

---

## Preguntas para el coordinador (bloquean o cambian el plan)
- Ninguna que bloquee. Una vez restablecida la cuota de la API de Gemini (en ~3h 45m), se ejecutarán las 16 regeneraciones pendientes con `pipeline regen --pending`, se correrán sus controles con `pipeline verify` y se exportarán en `docs/review/<escenario>/` para su veredicto.

---

## Propuestas (fuera de alcance)
- Para evitar interrupciones por la cuota estricta de 20 peticiones diarias del Free Tier de Google AI Studio, se recomienda vincular una cuenta de Google Cloud con facturación activa para el proyecto de OncoTrainer en fases de generación intensiva (Ola 2 Lote 2).

---

## Siguiente tarea que propongo
- En cuanto se restablezca la ventana de cuota: ejecutar `npm run pipeline -- regen --pending`, verificar con `pipeline verify` y exportar el lote de regeneradas para revisión y veredicto del Coordinador.
