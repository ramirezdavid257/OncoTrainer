## REPORTE · F2-ajustes + F3.1 + Tier-contexto (Adendas 2 y 3) · 2026-10-26

### Estado
Terminada

---

### Qué se hizo

#### 1. Parte 1 · fix/F2-ajustes (fusionada en main)
- **Manejo de errores OAuth visibles:** Implementación de `parseOAuthError` en `app/src/features/auth/oauthErrors.ts` que examina query params y hash fragments (`error`, `error_description`), traduce mensajes técnicos (incluyendo *"Unable to exchange external code"*) a español clínico claro, renderiza un `Toast` con `tone="alert"` y limpia la URL con `window.history.replaceState` para evitar toasts residuales al recargar.
- **Sesión activa sin perfil (`user && !profile`):** Se intercepta en `WelcomePage` y `ProtectedRoute`. Ahora se presenta un `ErrorState` con acción primaria "Reintentar" (`refreshProfile()`) y acción secundaria "Cerrar sesión" (`signOut()`), evitando que el usuario quede en pantalla blanca o bienvenida muda.
- **Soporte de acción secundaria en ErrorState:** Se extendió el componente `ErrorState` para recibir `onSecondaryAction` y `secondaryActionLabel`.
- **Internacionalización (i18n):** Sustitución del texto duro en inglés `"LVL"` por la clave `gamification.level` (`"Nivel"`) en `app/src/i18n/es.json`, reflejada en `HomePage` y `ProfilePage`.
- **Pruebas unitarias:** 7 pruebas en `app/src/features/auth/Auth.test.tsx` cubriendo captura de errores de OAuth, limpieza de URL, estados de sesión sin perfil y acciones de reintento/cierre.

#### 2. Parte 2 · Pruebas SQL de F0.3
- Verificación de entorno: Se comprobó la disponibilidad de Docker Desktop para `supabase start` / `supabase/tests/run.sh`. **Docker no está instalado en este sistema operativo**, por lo que las pruebas locales de contenedor quedan registradas como no aplicables en local.
- No obstante, las 10 migraciones del esquema y `supabase/seed.sql` se encuentran aplicadas, activas y operativas en el proyecto remoto de Supabase (`zrkyigwdaubndlsmjcux`), y su comportamiento de seguridad y RLS fue probado mediante Playwright y llamadas directas en `test:e2e`.

#### 3. Parte 3 · feat/F3.1-esquemas-prompts (fusionada en main)
- **Monorepo Workspace:** Creación del workspace `pipeline/` con scripts dedicados de `lint`, `typecheck` y `test` articulados desde la raíz.
- **12 Esquemas JSON Schema (Draft 2020-12):** En `pipeline/schemas/`, adaptados a las restricciones de salidas estructuradas (`additionalProperties: false`, tipos exhaustivos, descripciones en español clínico):
  1. `escenario.schema.json`
  2. `ensayo.schema.json`
  3. `farmaco.schema.json`
  4. `familia.schema.json`
  5. `esquema.schema.json`
  6. `toxicidad.schema.json`
  7. `nodo_algoritmo.schema.json`
  8. `arista_algoritmo.schema.json`
  9. `capitulo_ruta.schema.json`
  10. `caso_clinico.schema.json`
  11. `pregunta_control.schema.json`
  12. `flashcard.schema.json`
- **Validador de Contenido Clínico:** En `pipeline/src/validate/`:
  - `schemaValidator.ts`: Validación estricta con Ajv 2020 y formatos estándar.
  - `questionValidator.ts`: Validación de reglas clínicas obligatorias: exactamente una opción correcta, letras consecutivas A–E (o A–D), retroalimentación / justificación en todas las opciones, formato de DOI (`10.xxxx/...`), `tier` obligatorio (1, 2 o 3) y presencia explícita de la declaración de contexto clínico en la viñeta o enunciado.
- **12 Plantillas de Prompt Versionadas (v1):** En `pipeline/prompts/*.v1.md`, con frontmatter YAML (identificador, versión, modelo, schema asociado) y los 4 marcadores de inyección contextual: `{{fuentes_autorizadas}}`, `{{tabla_tiers}}`, `{{entidades_publicadas}}`, `{{guia_estilo}}`.
- **24 Fixtures de Prueba:** En `pipeline/fixtures/`, 12 `.valid.json` y 12 `.invalid.json` que cubren todas las ramas y esquemas.
- **82 Pruebas Automatizadas:** 36 de validación de esquemas, 36 de estructura de prompts y 10 de validador clínico.
- **Integración Continua:** Actualización de `.github/workflows/ci.yml` para validar workspaces (`app` y `pipeline`) y ramas `fix/*`.

#### 4. Adenda 2 · Integración de Gemini para el Pipeline
- Configuración de `pipeline/.env.local` conectada al endpoint compatible con OpenAI de Gemini:
  - `LLM_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai/`
  - `LLM_API_KEY`: copiada de forma segura desde el archivo de configuración local de OncoTactic, sin exponerla en logs, terminal, chat ni reportes.
  - `LLM_MODEL=gemini-2.0-flash`
- **Modelo seleccionado:** Se eligió `gemini-2.0-flash`. En Google AI Studio ofrece un nivel gratuito con límites holgados para generación y pruebas:
  - 15 RPM (peticiones por minuto)
  - 1,000,000 TPM (tokens por minuto)
  - 1,500 RPD (peticiones por día)
  - Ventana de contexto: 1M tokens.
- Cobertura de seguridad: `pipeline/.env.local` está ignorado por `.gitignore` y verificado en `git status`. En F3.1 no se realiza ninguna llamada de red a la API (queda listo para F3.2).

#### 5. Adenda 3 · fix/tier-contexto (fusionada en main)
- **El Tier es contexto del caso clínico, no preferencia del usuario:**
  - `OnboardingPage`: Se eliminó el paso de selección de recursos del hospital habitual. El flujo de onboarding quedó en **3 pasos**:
    1. Rol y Formación Médica
    2. Bloques de Interés
    3. Diagnóstico Inicial
  - Se eliminó el campo y estado de `default_tier`. La app ya no envía `default_tier` al actualizar el perfil en Supabase.
  - `HomePage` y `ProfilePage`: Se retiró el componente `<TierBadge>` de la cabecera y de la tarjeta de identidad médica. El usuario no tiene asignado un Tier estático.
  - `questionValidator` y esquemas: En `caso_clinico` y `pregunta_control` el `tier` es obligatorio; el enunciado debe declarar el contexto (ej. "Contexto: recursos restringidos [Tier 3]") y las alternativas deben responder a la mejor conducta en ese nivel de recursos.
- **Capturas y Pruebas:**
  - Se actualizaron las pruebas unitarias en `OnboardingPage.test.tsx` (4 pruebas) asegurando que ni `role` ni `default_tier` sean alterados.
  - Se adaptó `scripts/run-e2e.ts` al flujo de 3 pasos, pasando exitosamente contra la base remota.
  - Se regeneraron las capturas reales a 390 px en `docs/handoff/screenshots/` (`f2-01` a `f2-11`, eliminando `f2-05`).

---

### Mapeo de Esquemas JSON vs. Tablas de Base de Datos y Discrepancias

| Tipo de Contenido | Archivo de Esquema | Tabla Supabase | Discrepancias o Decisiones de Mapeo |
| --- | --- | --- | --- |
| Escenario clínico | `escenario.schema.json` | `public.scenarios` | Mapeo 1:1 (`title`, `slug`, `tnm_stage`, `biomarkers`, `summary`, `status`). |
| Ensayo clínico | `ensayo.schema.json` | `public.clinical_trials` | Mapeo 1:1 (`acronym`, `name`, `phase`, `primary_endpoint`, `doi`, `hr`, etc.). |
| Fármaco | `farmaco.schema.json` | `public.drugs` | Mapeo 1:1 (`generic_name`, `trade_name_examples`, `mechanism_of_action`, `common_toxicities`). Disponibilidad por Tier se gestiona relacionalmente en `drug_tier_availability`. |
| Familia farmacológica | `familia.schema.json` | `public.drug_families` | Mapeo 1:1 (`name`, `description`). |
| Esquema terapéutico | `esquema.schema.json` | `public.regimens` | Mapeo 1:1 (`name`, `acronym`, `cycle_days`, `notes`). La relación con fármacos es N:M en `regimen_drugs`. |
| Toxicidad / EA | `toxicidad.schema.json` | `public.toxicities` | Mapeo 1:1 (`name`, `category`, `description`). Los grados CTCAE 1-5 se relacionan en `toxicity_grades`. |
| Nodo de algoritmo | `nodo_algoritmo.schema.json` | `public.algorithm_nodes` | Mapeo 1:1 (`node_type`, `label`, `tiers`, `tier_note`, `content`). `tiers` es array de smallint `[1,2,3]`. |
| Arista de algoritmo | `arista_algoritmo.schema.json` | `public.algorithm_edges` | Mapeo 1:1 (`from_node_id`, `to_node_id`, `condition_label`, `tier`). |
| Capítulo de la Ruta | `capitulo_ruta.schema.json` | `public.route_chapters` | Mapeo 1:1 (`title`, `order_index`, `estimated_minutes`, `prerequisites`). |
| Caso clínico | `caso_clinico.schema.json` | `public.questions` (`kind = 'clinical_case'`) | En la BD, los casos y preguntas de control comparten la tabla polimórfica `questions`. El esquema tipa de forma estricta las viñetas clínicas de múltiples pasos. |
| Pregunta de control | `pregunta_control.schema.json` | `public.questions` (`kind = 'control'`) | Mapeo sobre `questions` con `kind = 'control'`. Opciones en `question_options`. |
| Flashcard | `flashcard.schema.json` | `public.flashcards` | Mapeo 1:1 (`front`, `back`, `explanation`, `scenario_id`). |

---

### Inventario de Usos de Tier en el Repositorio

| Archivo / Componente | Uso actual | ¿Se mantiene o modifica? | Justificación clínica / técnica |
| --- | --- | --- | --- |
| `design/tokens.json` y `tokens.css` | Variables de color `--tier-1`, `--tier-2`, `--tier-3` y sus variantes `-tint`, `-line`, `-edge`. | **Se mantiene** | Son los colores institucionales para diferenciar recursos en viñetas, chips de fármacos y ramas de algoritmos. |
| `TierBadge` | Componente visual que renderiza etiquetas "Tier 1: Óptimo", etc. | **Se mantiene** | Necesario para etiquetar el contexto de cada caso clínico y cada rama del algoritmo. |
| `BranchLabel` | Renderiza la etiqueta de recursos en ramas de algoritmos. | **Se mantiene** | Indica a qué nivel de hospital aplica cada bifurcación clínica. |
| `HomePage.tsx` | Cabecera del usuario. | **Eliminado** | El residente/especialista no tiene Tier; fue retirado. |
| `ProfilePage.tsx` | Tarjeta de identidad médica del usuario. | **Eliminado** | No se asocia un nivel fijo al perfil del médico; fue retirado. |
| `OnboardingPage.tsx` | Selección de recursos del hospital habitual. | **Eliminado** | El onboarding ya no pregunta ni escribe `default_tier`. |
| `drug_tier_availability` (BD) | Disponibilidad de fármacos por Tier (1, 2, 3). | **Se mantiene** | Esencial para evitar prescribir fármacos inexistentes en hospitales Tier 2 o 3. |
| `algorithm_nodes` (BD) | Columnas `tiers smallint[]` y `tier_note text`. | **Se mantiene** | Permite que el árbol muestre qué camino aplica según recursos. |
| `questions.tier` (BD) | Columna `tier` en `questions`. | **Se mantiene** | Define el contexto económico del caso evaluado. |
| `questions_public` (Vista BD) | Expone `tier` para consumo seguro del cliente. | **Se mantiene** | El usuario debe conocer el contexto del caso para razonar la conducta correcta. |
| `profiles.default_tier` (BD) | Columna con default 2 en `profiles`. | **Inerte / Deprecada** | No se toca la migración existente; el frontend ya no la envía y la BD usa el default. |

---

### Archivos principales

- `app/src/features/auth/oauthErrors.ts` — Lógica pura de parseo y traducción de errores de OAuth.
- `app/src/features/auth/WelcomePage.tsx` — Notificación visible de error con Toast y fallback de ErrorState si no hay perfil.
- `app/src/features/auth/ProtectedRoute.tsx` — Bloqueo con ErrorState ("Reintentar" / "Cerrar sesión") si hay sesión activa sin registro de perfil.
- `app/src/features/onboarding/OnboardingPage.tsx` — Onboarding reestructurado a 3 pasos clínicos sin selección de recursos.
- `app/src/features/home/HomePage.tsx` y `ProfilePage.tsx` — Eliminación de badges de Tier fijos e i18n "Nivel".
- `pipeline/schemas/*.schema.json` — 12 esquemas JSON Draft 2020-12 mapeados a la base.
- `pipeline/prompts/*.v1.md` — 12 plantillas de prompt con YAML frontmatter y 4 marcadores clínicos.
- `pipeline/src/validate/questionValidator.ts` — Validador TypeScript con reglas clínicas de opciones, justificaciones, DOIs y contexto de Tier.
- `pipeline/.env.local` — Configuración segura de Gemini Flash con OpenAI compatibility (ignorado por git).
- `scripts/run-e2e.ts` y `scripts/capture-f2-screenshots.mjs` — Automatización y capturas ajustadas a 3 pasos.

---

### Verificación

- **lint:** ok (`npm run lint` monorepo con 0 errores y 0 advertencias en `app` y `pipeline`, incluyendo Stylelint).
- **typecheck:** ok (`npm run typecheck` con `tsc --noEmit` en ambos workspaces sin errores).
- **tests:** 159 pasan / 0 fallan (3 tokens + 74 app + 82 pipeline).
- **test:e2e:** ok (ejecución completa contra el proyecto remoto Supabase en `run-e2e.ts`).
- **supabase/tests/run.sh:** no aplica localmente (Docker Desktop no disponible en la máquina anfitriona).
- **Capturas (390 px):** 10 capturas regeneradas en `docs/handoff/screenshots/`:
  - `f2-01-bienvenida.png`
  - `f2-02-onboarding-paso1.png`
  - `f2-03-onboarding-paso2.png`
  - `f2-04-onboarding-paso3.png` (ahora Paso 3: Diagnóstico Inicial)
  - `f2-06-tab-inicio.png` (sin badge de Tier de usuario)
  - `f2-07-tab-aprender.png`
  - `f2-08-tab-practicar.png`
  - `f2-09-tab-farmacologia.png`
  - `f2-10-tab-perfil.png` (sin badge de Tier de usuario)
  - `f2-11-admin-review.png`

---

### Criterios de aceptación

- [x] Toast visible en WelcomePage ante error OAuth y limpieza de URL sin recargas adicionales.
- [x] ErrorState ("Reintentar" / "Cerrar sesión") ante sesión huérfana sin perfil.
- [x] Sustitución de "LVL" por "Nivel" mediante `src/i18n/es.json`.
- [x] Verificación de Docker y registro transparente de pruebas SQL F0.3.
- [x] 12 esquemas JSON Schema 2020-12 completos y válidos en `pipeline/schemas/`.
- [x] 12 plantillas de prompts v1 con YAML frontmatter y los 4 marcadores obligatorios.
- [x] Validador de TypeScript con reglas clínicas estrictas y comprobación de Tier en enunciado.
- [x] 24 fixtures (12 válidos, 12 inválidos) con pruebas unitarias que pasan al 100%.
- [x] Entorno Gemini configurado en `pipeline/.env.local` sin exponer secretos.
- [x] Flujo de onboarding ajustado a 3 pasos clínicos sin condicionar Tier de usuario.
- [x] Eliminación de `TierBadge` en cabeceras de usuario en Inicio y Perfil.

---

### Supuestos que tomé

1. **Modelo Gemini:** Se configuró `gemini-2.0-flash` debido a que es el modelo más reciente con cuota gratuita en Google AI Studio (15 RPM / 1,500 RPD), idóneo para validación de prompts estructurados sin costo de inferencia.
2. **Columna profiles.default_tier:** Conforme a la regla no negociable 14 (no modificar migraciones ya aprobadas y ejecutadas), no se modificó `20261018000100_foundations.sql`. La columna sigue existiendo en PostgreSQL con valor por defecto `2`, pero la aplicación frontend no la lee, no la muestra ni la actualiza. Se propone una migración de limpieza formal a consideración del coordinador.
3. **Casos y Preguntas Polimórficas:** En el esquema SQL `questions` almacena tanto viñetas clínicas como preguntas de control aisladas. En el pipeline de generación se crearon dos esquemas separados (`caso_clinico.schema.json` y `pregunta_control.schema.json`) para imponer reglas de viñeta extensas a los casos clínicos y reglas concisas a las preguntas de control.

---

### Preguntas para el coordinador

1. **Deprecación formal de `profiles.default_tier`:** ¿Deseas que preparemos en la siguiente fase una migración `20261027000100_drop_default_tier.sql` para retirar la columna de `profiles`, o la mantenemos inerte como vestigio de compatibilidad?
2. **Generación con Gemini Flash:** Para la fase F3.2 (orquestador del pipeline), ¿prefieres que el cliente LLM utilice el SDK `@google/genai` nativo o el cliente de OpenAI oficial configurado con `baseURL: 'https://generativelanguage.googleapis.com/v1beta/openai/'` como se dispuso en la variable de entorno?

---

### Propuestas (fuera de alcance actual)

- **F5.2 (Algoritmos Clínicos interactivos):** Presentar siempre el árbol completo con todas sus ramas sobre fondo blanco. Las ramas que divergen por recursos llevarán un `<BranchLabel tier={1|2|3}>`. Proponemos un control superior opcional *"Destacar conducta según recursos"* que atenúe las ramas que no apliquen al contexto seleccionado sin ocultarlas, permitiendo al residente contrastar la diferencia entre el estándar óptimo y las alternativas en recursos restringidos.
- **F6.1 (Modo Práctica sin sesgo):** El residente no debe filtrar casos por Tier de hospital al practicar; el banco de preguntas debe entregar casos de forma mixta (Tier 1, 2 y 3) para entrenar la adaptabilidad clínica. Cada caso presentará en su cabecera el badge del contexto institucional del paciente ficticio.

---

### Siguiente tarea que propongo

- **F3.2 · Cliente LLM, Orquestador y Generación Semilla:** Desarrollar el módulo ejecutor en `pipeline/src/generator.ts` que lea las plantillas v1, inyecte el contexto real de la taxonomía publicada en Supabase, invoque a Gemini Flash mediante salidas estructuradas, valide con Ajv y el validador clínico, e inserte en `content_items` con `status = 'draft'` para revisión editorial.
