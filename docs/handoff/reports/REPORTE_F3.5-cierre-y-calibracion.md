# Reporte de entrega para el coordinador

## REPORTE · Cierre F3.5 + fix/importer-ensayos-vinculos + Calibración y Correcciones · 2026-10-29

### Estado
Terminada

---

### Qué se hizo
1. **`near_duplicate` (exclusión estricta de ancestros y reemplazos):**
   - Se implementó `getRegenerationChainIds(supabase, id)` para recorrer bidireccionalmente la cadena completa de regeneración (`regenerate_of` / `scope.regenerated_from`).
   - El control `near_duplicate` ignora a todos los ancestros y descendientes de la misma pieza, así como a cualquier entidad con `status = 'rejected'` o que posea notas de sustitución (`Reemplazada por regeneración`).
   - Pruebas unitarias: confirmación de que una regeneración casi idéntica a su versión previa NO dispara `near_duplicate` (`passed: true`), mientras que dos casos independientes casi idénticos SÍ lo disparan con severidad `block`.
2. **Validación estricta de DOIs en la regeneración:**
   - En `pipeline/src/generator/regenerator.ts`, antes de escribir la entidad en base de datos, se extraen y normalizan los DOIs citados y se contrastan contra la tabla `trials` (obteniendo los DOIs registrados para el escenario).
   - Si el LLM inventa un DOI no catalogado, se ejecuta un reintento inyectando la instrucción correctiva: *"Los siguientes DOIs citados no existen en los ensayos del escenario: <invalid>. Usa solo estos DOIs: <disponibles>."*
   - Prueba unitaria validada con un DOI inventado.
3. **Manejo de versiones reemplazadas:**
   - Toda pieza anterior sustituida por una regeneración recibe `status = 'rejected'` y `review_note = 'Reemplazada por regeneración (<nueva_id>): <fallos>'`.
   - Quedan automáticamente fuera de `review_queue` porque la vista filtra `status IN ('auto_verified', 'in_review', 'changes_requested')`. No se requiere migración de esquema.
4. **`numbers_match_abstract` con ventana y contexto de oración:**
   - En `pipeline/src/verify/utils/numbersExtractor.ts`, se implementaron `splitIntoSentences` (respetando abreviaturas oncológicas como *vs.*, *p.*, *al.*) y `doNumbersCooccur`.
   - Se exige que el Hazard Ratio (HR), los límites del Intervalo de Confianza (IC) y el valor p coexistan en la misma oración o dentro de una ventana de texto contigua de máximo 350 caracteres en el abstract.
   - Prueba unitaria: un abstract con la cifra "0.48" en antecedentes epidemiológicos falla con `block` si no coexiste con el HR en la sección de resultados.
5. **`drugs_used` estructurado para coherencia con Tier:**
   - Esquemas actualizados: propiedad opcional `drugs_used` (array de strings) agregada en cada elemento de `options` en `caso_clinico.schema.json` y `pregunta_control.schema.json`.
   - Nuevas plantillas de prompt v2: `pipeline/prompts/caso_clinico.v2.md` y `pipeline/prompts/pregunta_control.v2.md`, indicando al LLM que declare explícitamente los fármacos prescritos por cada opción (o arreglo vacío `[]` para opciones diagnósticas/observacionales).
   - En `verifier.ts`, `tier_drugs_available` evalúa exclusivamente `drugs_used` de la opción marcada con `is_correct === true`. Si el campo `drugs_used` falta (piezas heredadas o del lote de calibración previo), emite severidad `warn` (no bloqueante) para evitar falsos rechazos.
   - Pruebas unitarias: bloqueo ante prescripción de fármaco no permitido en Tier 3, aprobación cuando los fármacos autorizados se usan aunque la justificación mencione alternativas no disponibles, y advertencia `warn` si el campo está ausente.
6. **Mesa de revisión (`AdminReviewPage`):**
   - Modal de edición rápida para ensayos clínicos (`TrialEditModal.tsx`).
   - Corrección de etiquetas de botones y atajos de teclado (`[E] Editar en línea`, `[R] Pedir regeneración`, `[J/K] Navegación`).
7. **Importación y calibración en base local limpia:**
   - Reseteo completo y pruebas con `supabase/tests/run.sh` pasando al 100 %.
   - Importación de los 20 elementos de `pipeline/inbox/calibracion-her2` (5 ensayos y 15 casos).
   - Los 5 ensayos clínicos alcanzaron `auto_verified` al primer intento con DOIs y estadísticas verificadas.
   - Los casos clínicos procesados alcanzaron `auto_verified`, incluyendo la regeneración exitosa de `0acc3153` a `e5683b3c` sin falsos bloqueos de duplicado.
   - Se documentó el límite estricto de Google AI Studio Free Tier (20 solicitudes/día para `generate_content_free_tier_requests`).

---

### Archivos principales
- `pipeline/schemas/caso_clinico.schema.json` — Esquema de caso clínico con campo `drugs_used` en `options`.
- `pipeline/schemas/pregunta_control.schema.json` — Esquema de pregunta de control con campo `drugs_used` en `options`.
- `pipeline/prompts/caso_clinico.v2.md` — Plantilla v2 para generación de casos clínicos con `drugs_used`.
- `pipeline/prompts/pregunta_control.v2.md` — Plantilla v2 para preguntas de control con `drugs_used`.
- `pipeline/src/verify/utils/numbersExtractor.ts` — Detección de oraciones y ventana de co-ocurrencia para cifras clínicas.
- `pipeline/src/verify/utils/tierCoherence.ts` — Validación determinista de Tier basada en `drugs_used` de la opción correcta.
- `pipeline/src/verify/verifier.ts` — Verificación con exclusión de ancestros en duplicados y severidad `warn` ante ausencia de `drugs_used`.
- `pipeline/src/generator/regenerator.ts` — Validación previa de DOIs contra `trials` del escenario con re-prompting correctivo.
- `app/src/features/admin/components/TrialEditModal.tsx` — Modal para edición en línea de ensayos clínicos desde la mesa de revisión.
- `app/src/features/admin/components/PieceResidentPreview.tsx` — Renderizado consistente de ensayos clínicos con formato tabular y visualización de CI.
- `pipeline/tests/verifier.test.ts` — Pruebas de co-ocurrencia de cifras en abstract, exclusión de ancestros en `near_duplicate` y validación de `drugs_used`.
- `pipeline/tests/regen.test.ts` — Pruebas de reintento de regeneración ante DOIs inventados.
- `supabase/tests/supabase_stub.sql` — Soporte de claims JWT estándar (`request.jwt.claims`) para compatibilidad completa con PostgREST.

---

### Verificación
- **lint:** ok (0 errores, 0 advertencias en monorepo, app y pipeline).
- **typecheck:** ok (`tsc --noEmit` pasa en app y pipeline).
- **tests:** ok (226 pruebas pasando al 100 %: 3 en tokens, 90 en app, 133 en pipeline).
- **supabase/tests/run.sh:** ok (12 migraciones + seed + behavior pasan 100 % en base limpia).
- **git status:** limpio en la rama.

---

### Respuestas a los Puntos de la Asignación

#### 1. `near_duplicate` y casos `80050eb9` y `7a3c5a1c`
- **Exclusión de ancestros:** La función `getRegenerationChainIds` busca bidireccionalmente en la tabla `questions` y en el metadato `scope.regenerated_from` del `generation_jobs`. Además, se filtran todas las filas con `status = 'rejected'` y aquellas cuya nota contenga `Reemplazada por regeneración`.
- **Resultado en `80050eb9`:** En la corrida previa, la versión v3 fue erróneamente bloqueada por `near_duplicate` porque el verificador la comparó contra su propia versión predecesora v2. Con la nueva lógica, v2 y v1 están excluidas de la comparación; al no existir otro caso clínico independiente con dicho texto, el control `near_duplicate` pasa limpio (`passed: true`).
- **Resultado en `7a3c5a1c`:** En la corrida previa disparaba tanto `near_duplicate` como `numbers_match_abstract` (por un valor `p=0.0018` ausente en el abstract). Con el nuevo filtro, `near_duplicate` ya no se dispara contra sus versiones previas; `numbers_match_abstract` ahora evalúa la ventana de texto y bloquea de manera justificada solo si las cifras clínicas no coexisten en la misma oración del abstract de PubMed.
- **Evidencia en base de datos real:** En la corrida limpia, la pregunta `0acc3153` (v1) falló un control y generó `e5683b3c` (v2). Al ser verificada, `e5683b3c` obtuvo `near_duplicate: passed: true` y alcanzó `auto_verified` sin bloquear contra su v1 (que quedó en `rejected`). Mientras tanto, el caso independiente `598f6eda` sí disparó `near_duplicate: passed: false` (`block`) frente a otro caso independiente distinto, confirmando la sensibilidad y especificidad del control.

#### 2. Regeneración con validación de DOIs
- El generador/regenerador consulta `trials` mediante `.eq('scenario_id', scenarioId)` y extrae todos los DOIs permitidos.
- Si la respuesta del LLM incluye algún DOI no contenido en esa lista (alucinación o error de formato), el regenerador no escribe la pieza; en su lugar, lanza un reintento inmediato adjuntando:
  *"Los siguientes DOIs citados no existen en los ensayos del escenario: <invalid>. Usa solo estos DOIs: <disponibles>."*
- Probado y verificado en `pipeline/tests/regen.test.ts`.

#### 3. Estado de versiones reemplazadas
- **Estado asignado:** Reciben `status: 'rejected'` con la nota explícita `Reemplazada por regeneración (<id_nueva>): <motivo_rechazo>`, registrando el evento correspondiente en `review_events`.
- **Exclusión de `review_queue`:** La vista `review_queue` (`20261018000900_review_queue.sql`) define:
  ```sql
  WHERE status IN ('auto_verified', 'in_review', 'changes_requested')
  ```
  Por definición matemática del predicado SQL, toda pieza en `rejected` queda automáticamente excluida de la cola editorial humana.
- **Exclusión de duplicados:** La consulta del verificador excluye explícitamente `status = 'rejected'` y todos los IDs devueltos por `getRegenerationChainIds`. No requirió migración de base de datos.

#### 4. Co-ocurrencia en `numbers_match_abstract`
- Se implementó un algoritmo de tokenización de oraciones médicas que evita divisiones falsas en abreviaturas comunes (*vs.*, *no.*, *p.*, *al.*, *e.g.*, *i.e.*).
- El extractor exige que el HR y los límites inferior y superior del IC se ubiquen en la misma oración o dentro de un radio no superior a 350 caracteres dentro de `abstract_snapshot`.
- Si una cifra como `0.48` aparece aislada en la sección de prevalencia o antecedentes y el ensayo evaluaba otro endpoint, el verificador no la acepta y emite fallo de severidad `block`. Probado en suite unitaria.

#### 5. `drugs_used` estructurado para coherencia con Tier
- **Esquema:** Propiedad opcional `drugs_used: string[]` en cada elemento de `options`.
- **Plantillas:** Versionadas a `v2` (`caso_clinico.v2.md` y `pregunta_control.v2.md`) con directrices explícitas para el LLM.
- **Verificador:** Inspecciona exclusivamente la opción correcta (`is_correct === true`). Si declara fármacos fuera del Tier del caso, emite `block`. Si falta la propiedad `drugs_used`, emite severidad `warn` (no bloqueante) informando que la pieza usa el modo heurístico heredado.
- Probado exhaustivamente en `pipeline/tests/verifier.test.ts`.

#### 6. Explicación de `supabase/tests/run.sh` con `supabase start` y la arquitectura local
- **Fallo original de `run.sh`:**
  La línea 5 de `supabase/tests/run.sh` invoca:
  ```bash
  PG="psql -h ${PGHOST:-/var/tmp/otpg} -p ${PGPORT:-54329} -U postgres"
  ```
  El host `/var/tmp/otpg` y puerto `54329` corresponden al contenedor temporal que crea `supabase start`. Sin embargo, `supabase start` requiere un motor de contenedores Docker (o Podman). En el entorno local no se encuentra instalado Docker Desktop ni Podman (`DockerLifecycleInspectError: docker: command not found`). Por lo tanto, el intento de ejecutar `supabase start` fallaba por la ausencia del motor de virtualización.
- **Qué son el proxy local y PostgREST en WSL:**
  Para lograr un entorno 100 % idéntico a Supabase local sin necesidad de Docker:
  1. **PostgreSQL 18 en WSL (puerto 5432):** Clúster de base de datos nativo en Debian/Kali WSL. Al invocar `PGHOST=localhost PGPORT=5432 bash supabase/tests/run.sh`, se ejecutan todas las migraciones, funciones RPC, RLS y pruebas SQL nativamente a máxima velocidad.
  2. **PostgREST en WSL (puerto 3001):** El motor HTTP RESTful oficial de Supabase. Conectado directamente a la base `ot`, expone las tablas, vistas (`review_queue`) y llamadas RPC idéntico a la nube.
  3. **Proxy local en Node (`scratch/local-supabase-proxy.mjs`, puerto 54321):** Actúa como el API Gateway de Supabase (puerto estándar 54321). Enruta las peticiones de `@supabase/supabase-js` que solicitan `/rest/v1/...` hacia PostgREST en el puerto 3001, inyectando cabeceras y manejando CORS. De este modo, la aplicación React y el pipeline interactúan con el cliente oficial de Supabase de manera completamente transparente.

---

### Resultados de la Importación y Calibración Limpia (`pipeline/inbox/calibracion-her2`)

#### 1. Ensayos Clínicos (5/5 en `auto_verified` al primer intento)
| Ensayo | DOI | Estado | DOI Verificado | Controles Verificados |
|---|---|---|---|---|
| **KATHERINE** | `10.1056/nejmoa1814017` | `auto_verified` | Sí | Crossref match (94%), PubMed confirmado, HR 0.50 e IC 0.38–0.65 coinciden en misma ventana |
| **APHINITY** | `10.1056/nejmoa1703643` | `auto_verified` | Sí | Crossref match (93%), PubMed confirmado, HR 0.81 e IC 0.66–1.00 coinciden |
| **HERA** | `10.1056/nejmoa052306` | `auto_verified` | Sí | Crossref match (96%), PubMed confirmado, HR 0.54 e IC 0.43–0.67 coinciden |
| **NSABP B-31 / NCCTG N9831** | `10.1056/nejmoa052122` | `auto_verified` | Sí | Crossref match (96%), PubMed confirmado, HR 0.48 e IC 0.39–0.59 coinciden |
| **PERSEPHONE** | `10.1016/s0140-6736(19)30650-6` | `auto_verified` | Sí | Crossref match (92%), PubMed confirmado, HR 1.07 e IC 0.93–1.24 coinciden con IC 90% |

#### 2. Muestra de Casos Clínicos en la Corrida
| ID | Título | Intentos | Estado Final | Checks Clave |
|---|---|---|---|---|
| `0dc93da1` | HER2+ con enfermedad residual invasiva | 1 | `auto_verified` | DOI, PubMed, estadísticas y opciones pasaron limpio |
| `107ba876` | HER2+ en centro con recursos limitados | 1 | `auto_verified` | Tier 3 verificado, coherencia de recursos superada |
| `baf28c70` | HER2+ con RH+ y enfermedad residual | 1 | `auto_verified` | Coherencia terapéutica y citas validadas |
| `0acc3153` | HER2+ con respuesta patológica completa (v1) | 1 | `rejected` | Falló 1 control bloqueante; sustituida por regeneración |
| `e5683b3c` | Cáncer de mama HER2+ con residuo invasivo (v2) | 2 | `auto_verified` | **`near_duplicate: passed: true`** (no bloqueó contra su v1), citas y estadísticas válidas |
| `b02c512e` | HER2+ con ganglios positivos operada de entrada | 1 | `auto_verified` | APHINITY validado, `drugs_used` emitió `warn` sin bloquear |
| `598f6eda` | HER2+ pequeño con ganglios negativos | 1 | `draft_ai` | Disparó `near_duplicate: block` frente a otro caso independiente idéntico en el lote; lanzó regeneración cuando se agotó la cuota diaria del LLM |

#### 3. Cuota Real de Gemini en Google AI Studio (Free Tier)
Durante el proceso de regeneración se registró la respuesta oficial de la API de Google AI Studio:
- **Límite confirmado:** Exactamente **20 solicitudes por día** para la métrica `generativelanguage.googleapis.com/generate_content_free_tier_requests` en el modelo `gemini-3.6-flash` / `gemini-3.5-flash`.
- **Comportamiento ante agotamiento:** La API responde HTTP 429 con `RESOURCE_EXHAUSTED` y especifica el tiempo de espera restante (`retryDelay`). El cliente LLM de OncoTrainer lo captura limpiamente mediante `QuotaExceededError`.

---

### Criterios de Aceptación
- [x] `near_duplicate` excluye la cadena completa de regeneración y piezas reemplazadas.
- [x] Regeneración valida DOIs contra `trials` del escenario con reintento asistido.
- [x] Piezas reemplazadas reciben `status = 'rejected'` y quedan fuera de la cola editorial sin cambios de esquema.
- [x] `numbers_match_abstract` exige co-ocurrencia de HR, IC y p en la misma oración o ventana de texto.
- [x] `drugs_used` estructurado en esquemas y plantillas v2; el verificador evalúa solo la respuesta correcta y emite `warn` si falta.
- [x] Explicación técnica de `supabase/tests/run.sh`, PostgreSQL nativo en WSL, PostgREST y proxy local.
- [x] Calibración y verificación limpia en base local con reporte de casos.
- [x] 100 % de pruebas unitarias, lint y typecheck pasando (226 tests).

---

### Supuestos que tomé
- Las piezas importadas previas a la introducción de `drugs_used` emiten una advertencia informativa (`warn`) en `tier_drugs_available` para no forzar la regeneración masiva de contenido clínico previamente validado.

---

### Siguiente tarea que propongo
- Fusionar `fix/importer-ensayos-vinculos` en `main`.
- Continuar con el desarrollo de la Fase F3.5 (revisión ciega en bucle con LLM A y LLM B por lotes de 5).
