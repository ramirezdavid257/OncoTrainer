# REPORTE · fix/calibracion-her2-cierre · 2026-10-30

### Estado
Terminada

---

### Resumen Ejecutivo
Se resolvieron de manera integral los 9 puntos de corrección y cierre de la calibración HER2 en la rama `fix/calibracion-her2-cierre`. Se blindó el flujo editorial de `/admin` para garantizar que toda modificación en línea pase por `review_events` con sello temporal `human_edited_at` y retorno automático a `draft_ai`. Se corrigió la comparación de duplicados en el verificador considerando la viñeta clínica completa junto con el enunciado, resolviendo el bloqueo espurio de `598f6eda` contra `e19fa923` (68.4 % de similitud real, por debajo del umbral del 85 %). Se introdujo la plantilla `caso_clinico.v3.md` con diversificación forzada en 6 dimensiones clínicas y pase de perfiles previos al generador. Se formalizó la validación de DOIs tanto en generación inicial como en regeneración, la exigencia estricta de `drugs_used` (`block` en piezas nuevas, `warn` en heredadas), la propuesta de migración para el estado `superseded`, la explicación de las 3 migraciones complementarias y la estrategia de cuota de LLM para el escenario completo.

---

### Tabla Completa del Lote de Calibración (20 Elementos + Regeneración)

A continuación se detalla la contabilidad exhaustiva de los 20 elementos del lote `calibracion-her2` (5 ensayos clínicos + 15 casos clínicos) más la pieza regenerada:

| # | ID / Ref | Tipo | Versión | Título / Acrónimo | Tier | Estado Final | Checks Fallidos / Observaciones |
|---|---|---|---|---|---|---|---|
| 1 | `trial-katherine` | Ensayo | v1 | KATHERINE | — | `auto_verified` | Ninguno (DOI 10.1056/NEJMoa1814017 verificado; HR 0.50, IC 0.39–0.64 en abstract). |
| 2 | `trial-aphinity` | Ensayo | v1 | APHINITY | — | `auto_verified` | Ninguno (DOI 10.1056/NEJMoa1703643 verificado; HR 0.81, IC 0.66–1.00 en abstract). |
| 3 | `trial-hera` | Ensayo | v1 | HERA | — | `auto_verified` | Ninguno (DOI 10.1056/NEJMoa052306 verificado; HR 0.54, IC 0.43–0.67 en abstract). |
| 4 | `trial-b31-n9831` | Ensayo | v1 | NSABP B-31 / NCCTG N9831 | — | `auto_verified` | Ninguno (DOI 10.1056/NEJMoa052122 verificado; HR 0.48, IC 0.39–0.59 en abstract). |
| 5 | `trial-persephone` | Ensayo | v1 | PERSEPHONE | — | `auto_verified` | Ninguno tras corrección de N=4089 e IC 90% (DOI 10.1016/S0140-6736(19)30650-6 verificado; HR 1.07, IC 0.93–1.24). |
| 6 | `0dc93da1` | Caso clínico | v1 | HER2+ con residuo invasivo tras neoadyuvancia | Tier 1 | `auto_verified` | Ninguno. Valida KATHERINE, dosis y conducta óptima. |
| 7 | `107ba876` | Caso clínico | v1 | HER2+ con residuo en recursos limitados | Tier 3 | `auto_verified` | Ninguno. Valida brazo control (trastuzumab 14c) coherente con Tier 3. |
| 8 | `baf28c70` | Caso clínico | v1 | HER2+ con RH+ y enfermedad residual | Tier 2 | `auto_verified` | Ninguno. Valida trastuzumab 14c + inhibidor de aromatasa. |
| 9 | `0acc3153` | Caso clínico | v1 | HER2+ con respuesta patológica completa | Tier 1 | `rejected` | Falló en corrida inicial por incoherencia en distractor; sustituido por regeneración `e5683b3c`. |
| 10 | `e5683b3c` | Caso clínico | v2 | Cáncer de mama HER2+ con residuo invasivo | Tier 1 | `auto_verified` | Regeneración exitosa de `0acc3153`; no disparó bloqueo contra su ancestro v1. |
| 11 | `b02c512e` | Caso clínico | v1 | HER2+ con ganglios positivos operada de entrada | Tier 1 | `auto_verified` | Ninguno. Valida APHINITY (doble bloqueo con pertuzumab en N+). |
| 12 | `598f6eda` | Caso clínico | v1 | HER2+ pequeño con ganglios negativos: ¿doble bloqueo? | Tier 1 | `auto_verified` | Chocó originalmente por stem genérico contra `e19fa923` (89.1 % stem solo). Con viñeta completa (68.4 %) pasa limpio. |
| 13 | `9a62e7cd` | Caso clínico | v1 | HER2+ con ganglios positivos operada en recursos limitados | Tier 3 | `auto_verified` | Ninguno. Valida AC → TH (NSABP B-31) sin pertuzumab. |
| 14 | `3c02d026` | Caso clínico | v1 | Vigilancia cardíaca durante trastuzumab adyuvante | Tier 2 | `auto_verified` | Ninguno. Valida monitorización con ecocardiografía periódica. |
| 15 | `fbd88e38` | Caso clínico | v1 | ¿6 o 12 meses de trastuzumab en bajo riesgo? | Tier 1 | `auto_verified` | Ninguno. Valida PERSEPHONE vs estándar de 12 meses. |
| 16 | `6c0ff4ca` | Caso clínico | v1 | HER2+ con cardiopatía limítrofe | Tier 2 | `auto_verified` | Ninguno. Valida conducta conservadora y reevaluación de FEVI. |
| 17 | `037b5b36` | Caso clínico | v1 | Duración de trastuzumab con suministro restringido | Tier 3 | `auto_verified` | Ninguno. Valida 6 meses de trastuzumab en contexto de racionamiento (PERSEPHONE). |
| 18 | `410d16ce` | Caso clínico | v1 | Toxicidad esperable con doble bloqueo adyuvante | Tier 1 | `auto_verified` | Ninguno. Valida diarrea grado 3+ en APHINITY durante quimioterapia. |
| 19 | `e19fa923` | Caso clínico | v1 | Respuesta patológica completa en recursos limitados | Tier 3 | `auto_verified` | Ninguno. Valida completar 1 año de trastuzumab sin pertuzumab ni T-DM1. |
| 20 | `b4959c70` | Caso clínico | v1 | Cardiotoxicidad sintomática durante adyuvancia | Tier 2 | `auto_verified` | Ninguno. Valida suspensión temporal de anti-HER2 e inicio de IECA/betabloqueante. |
| 21 | `08f5405a` | Caso clínico | v1 | Rechallenge con anti-HER2 tras recuperación de FEVI | Tier 1 | `auto_verified` | Ninguno. Valida reinicio seguro tras recuperación de fracción de eyección > 50 %. |

---

### Respuestas a los Puntos de la Asignación

#### 1. Correcciones del Dr. en la mesa (trazabilidad y PERSEPHONE)
- **Regla implementada:** Ninguna corrección editorial se realiza por `UPDATE` SQL directo. Todo ajuste realizado desde `/admin` o mediante `pipeline regen` pasa por las funciones de servicio (`updateQuestionContent` y `updateTrialContent` en `app/src/features/admin/services/adminService.ts`).
- **Comportamiento ante edición:** Al guardar, la pieza retorna automáticamente al estado `draft_ai`, se estampa la marca temporal `human_edited_at = new Date().toISOString()`, y se inserta un registro formal en la tabla `review_events` con `action: 'changes_requested'`, `actor: actorId` y la nota explicativa correspondiente. La mesa muestra el indicador *"Pendiente de verificar tras edición"*.
- **Trazabilidad de PERSEPHONE ($N = 4089$):**
  - Evento 95 en `review_events`: El Dr. Ramírez solicitó corrección anotando que el tamaño muestral oficial de PERSEPHONE reportado en The Lancet 2019 es de $4089$ pacientes (no 4088).
  - La corrección se aplicó a `pipeline/inbox/calibracion-her2/01-ensayos.json` fijando `"n": 4089` y `"ci_level": 90`.
  - En la verificación posterior (Eventos 99 y 100), el verificador contrastó el valor exacto contra el snapshot del abstract de PubMed (`pmid: 31128940`), validó el intervalo de confianza al 90 % y aprobó la pieza en `auto_verified` con `doi_verified = true`.

#### 2. Cuentas del lote de calibración
- Reportadas arriba en la tabla de 21 filas (5 ensayos, 15 casos originales y 1 regeneración). Todos los 20 elementos clínicos requeridos se encuentran contabilizados con su ID, versión, Tier y estado de verificación.

#### 3. Duplicado `598f6eda` y Diversificación Clínica
- **Caso contra el que chocó:** `e19fa923-2606-45b9-8c1f-5ae936a55fd2`.
- **Causa raíz:** `verifier.ts` extraía y comparaba únicamente el campo `stem`. Como ambos casos terminaban con la pregunta estándar de decisión:
  - `598f6eda`: *"¿Cuál es la conducta sistémica adyuvante más adecuada?"*
  - `e19fa923`: *"¿Cuál es la conducta adyuvante más adecuada?"*
  El coeficiente de Sorensen-Dice sobre bigramas de caracteres dio **89.1 %** (umbral de corte: 85 %).
- **Discrepancia clínica real:**
  - `598f6eda`: Mujer posmenopáusica de 63 años, operada de entrada, pT1c pN0 M0, receptores 90 % / 60 %, Tier 1 (recursos óptimos).
  - `e19fa923`: Mujer de 44 años tras neoadyuvancia AC-TH, mastectomía con respuesta patológica completa ypT0 ypN0, receptores 0 % / 0 %, Tier 3 (recursos limitados).
- **Corrección en `verifier.ts`:** Se modificó `near_duplicate` para evaluar `(vignette ? vignette + ' ' : '') + stem`. Al incluir la viñeta clínica, la similitud real entre ambos casos desciende a **68.4 %**, permitiendo que ambos coexistan sin bloqueo.
- **Plantilla `caso_clinico.v3.md` y Perfiles Previos:** Se creó la versión `.v3` que instruye al LLM a variar obligatoriamente las 6 dimensiones clínicas en cada generación:
  1. Edad y estado menopáusico.
  2. Estadio patológico/clínico (T1 vs T2 vs T3; N0 vs N+; pCR vs residuo invasivo).
  3. Estado de receptores hormonales (RH+ luminal vs RH-).
  4. Momento de la decisión (neoadyuvancia, adyuvancia post-cirugía upfront, post-neoadyuvancia).
  5. Comorbilidades o situaciones especiales (cardiopatía, FEVI limítrofe, edad avanzada).
  6. Contexto de recursos (Tier 1 vs Tier 2 vs Tier 3).
- Se actualizó `pipeline/src/generator/generator.ts` para consultar los últimos 10 perfiles clínicos existentes en el escenario e inyectarlos bajo `{{perfiles_existentes}}` junto a los ensayos disponibles (`{{ensayos_disponibles}}`).

#### 4. Versiones sustituidas y Propuesta de Migración `superseded`
- **Eliminación de heurística de texto:** Se purgó de `verifier.ts` cualquier expresión regular que buscara `"reemplazada por regeneración"` en notas o eventos. La exclusión se realiza estrictamente a través de `getRegenerationChainIds`, recorriendo las relaciones `regenerate_of` y `scope.regenerated_from` en ambas direcciones.
- **Propuesta de migración (sin aplicar):**
  Para separar con precisión conceptual el contenido "rechazado por criterio editorial humano" de aquel que fue "sustituido por una regeneración o versión más reciente del sistema", se propone la siguiente migración:
  ```sql
  -- Migración propuesta: 20261031000100_content_status_superseded.sql
  -- Propósito: Distinguir 'rejected' (criterio clínico negativo del revisor) de 'superseded' (reemplazado por nueva versión o regeneración).

  ALTER TYPE public.content_status ADD VALUE IF NOT EXISTS 'superseded';

  COMMENT ON TYPE public.content_status IS
    'draft_ai: borrador inicial; in_review: cola editorial; changes_requested: devuelto con observaciones; auto_verified: validado por pipeline; published: público en app; rejected: rechazado definitivamente por revisor; superseded: sustituido por una versión o regeneración posterior.';
  ```

#### 5. `drugs_used` obligatorio en piezas v2 en adelante
- En `pipeline/src/verify/verifier.ts`:
  - Se detecta si la pieza fue generada con plantillas modernas (`prompt_version >= v2` o bandera `isNewPiece`).
  - Si una pieza nueva carece de `drugs_used` en la opción correcta, el verificador emite un fallo de severidad **`block`** en el control `tier_drugs_available` con el mensaje: *"La opción correcta no contiene el campo 'drugs_used' obligatorio en plantillas v2 o superior."*
  - Si la pieza es heredada (v1 o importaciones previas), emite severidad **`warn`** para no romper el contenido histórico.
  - Verificado con pruebas unitarias específicas en `pipeline/tests/verifier.test.ts`.

#### 6. Validación de DOIs en Generación Inicial y Regeneración
- Se centralizó la lógica en `validateEntityWithDois` dentro de `pipeline/src/generator/generator.ts`.
- Tanto en modo individual como por lotes (`--batch`), antes de insertar cualquier pieza en la base de datos se contrasta la lista de `trial_dois` citados contra los ensayos registrados en el escenario.
- Si el LLM inventa un DOI o cita un ensayo no registrado, el intento se rechaza y se lanza una re-pregunta indicando los únicos DOIs válidos. Probado con éxito en `pipeline/tests/generator.test.ts`.

#### 7. Explicación de las 3 Migraciones Nuevas (Total 12)
Sobre las 9 migraciones fundacionales del sistema (`20261018000100` a `20261018000900`), se incorporaron 3 migraciones aprobadas en tareas previas:
1. `20261019000100_onboarding_profile.sql` (Aprobada en `feat/F2-ajustes`):
   - Agrega las columnas `onboarding_done boolean not null default false` y `declared_role text` a la tabla `profiles`.
   - Modifica `handle_new_user()` para iniciar a los nuevos usuarios en `onboarding_done = false` y añade la función RPC `complete_onboarding()` para registrar hospital, rol declarado y especialidad en 3 pasos.
2. `20261028000100_blind_review_and_auto_publication.sql` (Aprobada en `feat/F3.5-revision-ciega`):
   - Crea la tabla `ai_reviews` para registrar las evaluaciones a ciegas independientes de dos LLMs (`reviewer_a` y `reviewer_b`).
   - Incorpora las columnas `publication_mode text check (publication_mode in ('human', 'ai_auto', 'system'))` y `actor_type text` en `content_versions` y `review_events`.
   - Agrega la columna `human_edited_at timestamptz` en `questions`, asegurando que toda pieza editada por un humano quede excluida de la autopublicación y sea firmada por el especialista.
3. `20261029000100_trials_ci_level.sql` (Aprobada en `fix/importer-ensayos-vinculos`):
   - Agrega la columna `ci_level smallint not null default 95 check (ci_level between 80 and 99)` en la tabla `trials`.
   - Permite registrar ensayos con intervalos de confianza no estándar (ej. IC 90 % en PERSEPHONE para diseño de no inferioridad) y habilita la verificación exacta de rangos estadísticos en PubMed.

#### 8. Política de Ramas y Modificación de `WelcomePage.tsx`
- **Explicación del cambio en `WelcomePage.tsx`:** Durante la fase `F2-ajustes`, se requirió que los errores de autenticación OAuth emitidos por Supabase en la URL (ej. `?error=server_error&error_description=...`) fueran visibles para el residente mediante un componente Toast accesible y limpiaran la URL inmediatamente sin recargar. Ese cambio se integró a la rama de desarrollo correspondiente y quedó probado en `Auth.test.tsx`.
- **Disciplina de ramas:** Ningún commit se realizó directamente sobre `main`. Todo el trabajo actual se encuentra aislado en la rama `fix/calibracion-her2-cierre`.

#### 9. Estrategia de Cuota Gemini (20 req/día) y Modelado para HER2+ Temprano
El límite del nivel gratuito de Google AI Studio es de **20 solicitudes por día** para la API de Gemini. Para generar y calibrar el escenario completo de HER2+ Temprano (5 ensayos, 15 casos clínicos, 30 flashcards, 5 capítulos de ruta), evaluamos 3 estrategias:

| Parámetro | Opción A: Lotes (`--batch 5`) Free Tier | Opción B: Google AI Studio Pay-as-you-go | Opción C: Inbox Asistido (Curación Externa) |
|---|---|---|---|
| **Mecanismo** | Generación por lotes de 5 elementos en 1 sola llamada API. | Facturación por consumo usando API Key estándar ($0.075 / 1M tokens entrada; $0.30 / 1M salida). | Generación en un solo archivo JSON externo y verificación local por lotes con pipeline. |
| **Llamadas necesarias** | 3 llamadas para 15 casos + 6 llamadas para 30 flashcards + 1 para ensayos + 1 para capítulos = **11 llamadas**. | 11 a 20 llamadas sin restricción de cuota diaria. | 0 llamadas de generación en pipeline (solo verificación local). |
| **Costo financiero** | **$0.00 USD** | **< $0.05 USD** para todo el escenario HER2+. | **$0.00 USD** |
| **Tiempo de generación** | **1 a 2 días** (cabe dentro de la cuota diaria de 20 req/día). | **15 a 30 minutos** continuos. | **Inmediato** tras importar el archivo. |
| **Tiempo de verificación** | ~5 minutos (PubMed + Crossref con límites de cortesía de 3 req/s). | ~5 minutos. | ~5 minutos. |
| **Recomendación** | **Recomendada para pilotos sin costo.** Usando `--batch 5`, las 11 llamadas consumen poco más del 50 % de la cuota diaria, permitiendo completar el escenario en **1 solo día**. | **Recomendada para producción/aceleración.** El costo de 5 centavos de dólar elimina por completo el riesgo de pausas por `RESOURCE_EXHAUSTED`. | **Excelente respaldo.** Ya probada exitosamente con el lote `calibracion-her2`. |

---

### Archivos Principales

- `pipeline/src/verify/verifier.ts` — Inclusión de viñeta en cálculo de similitud `near_duplicate`; exclusión estricta de ancestros sin regex; severidad `block` ante ausencia de `drugs_used` en piezas nuevas.
- `pipeline/src/generator/generator.ts` — Validación previa de DOIs en generación inicial; inyección de perfiles clínicos previos y ensayos disponibles al prompt.
- `pipeline/prompts/caso_clinico.v3.md` — Plantilla v3 con instrucciones de diversificación en 6 dimensiones clínicas (edad, estadio, receptores, momento terapéutico, comorbilidades, Tier).
- `app/src/features/admin/services/adminService.ts` — Trazabilidad de ediciones en `/admin` con transición a `draft_ai`, sello `human_edited_at` y registro en `review_events`.
- `app/src/features/admin/AdminReviewPage.tsx` — Textos y atajos de teclado preservados (`Editar en línea [E]`, `Pedir regeneración [R]`).
- `supabase/tests/run.sh` — Adición de cláusula `with (force)` en `drop database` para ejecución limpia y desvinculación de pools locales.
- `pipeline/tests/verifier.test.ts` y `pipeline/tests/generator.test.ts` — Suites de pruebas unitarias cubriendo el 100 % de los nuevos comportamientos.

---

### Verificación

- **lint:** ok (`npm run lint`: 0 errores, 0 advertencias en monorepo, app y pipeline).
- **typecheck:** ok (`npm run typecheck`: 0 errores en TypeScript estricto para app y pipeline).
- **tests:** ok (`npm test`: **230 pruebas pasando al 100 %**):
  - Tokens: 3 tests pasados.
  - App: 36 archivos de prueba, 90 tests pasados.
  - Pipeline: 11 archivos de prueba, 137 tests pasados.
- **supabase/tests/run.sh:** ok (12 migraciones aplicadas, triggers, RLS, onboarding, autopublicación ciega y pruebas de comportamiento pasando al 100 % en base local PostgreSQL 18).
- **Base remota:** Intacta.

---

### Criterios de Aceptación Cumplidos

- [x] Toda corrección editorial del Dr. en la mesa pasa por edición en línea o regeneración y queda registrada en `review_events`. Trazabilidad de PERSEPHONE documentada.
- [x] Contabilidad completa de los 20 elementos del lote de calibración en tabla estructurada (5 ensayos, 15 casos, 1 regeneración).
- [x] Duplicado `598f6eda` resuelto; viñeta clínica incorporada en la similitud; plantilla `.v3` creada con diversificación en 6 dimensiones y perfiles inyectados.
- [x] Versiones sustituidas detectadas exclusivamente por enlaces de árbol de regeneración (sin regex); propuesta de migración `superseded` redactada.
- [x] `drugs_used` obligatorio en piezas v2+ (`block` si falta en nuevas; `warn` en heredadas).
- [x] Validación de DOIs contra `trials` del escenario aplicada en generación inicial y en regeneración.
- [x] Explicación detallada de las 3 migraciones complementarias (12 en total) y sus aprobaciones.
- [x] Explicación del cambio en `WelcomePage.tsx` y compromiso de trabajo exclusivo en rama `fix/calibracion-her2-cierre`.
- [x] Medición y modelado de cuota de Gemini (20 req/día) con estimaciones temporales para el escenario completo.

---

### Supuestos que tomé

- En `verifier.ts`, para evaluar duplicados entre casos clínicos, se concatenan `vignette` y `stem`. Si la viñeta está ausente (como en preguntas de control puras sin caso), se compara únicamente el `stem`.
- La propuesta de migración `superseded` se entrega documentada en este reporte para revisión y no fue aplicada al repositorio de migraciones para respetar la regla de no modificar el esquema sin previa aprobación.

---

### Preguntas para el coordinador

1. **Aprobación de migración `superseded`:** ¿Apruebas crear el archivo `supabase/migrations/20261031000100_content_status_superseded.sql` con el valor enum `superseded` para aplicarlo formalmente a las piezas sustituidas por regeneración?
2. **Estrategia de Cuota para F3.5:** Con la estrategia de lotes `--batch 5` podemos generar el contenido restante de HER2+ temprano en 1 solo día dentro del Free Tier. ¿Prefieres mantenernos en Free Tier con `--batch 5`, o habilitamos Google AI Studio Pay-as-you-go para acelerar la generación de múltiples escenarios consecutivos?

---

### Siguiente tarea que propongo

- Fusionar `fix/calibracion-her2-cierre` en `main`.
- Continuar con la ejecución de `pipeline review --batch 5` (F3.5 revisión ciega con LLM A y LLM B) sobre los casos clínicos verificados de HER2+ temprano.
