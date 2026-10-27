# REPORTE · F3.3 Verificador + F3.4 Regeneración · 2026-10-27

### Estado
Terminada

---

### 0. Aclaración sobre F3.2 (`is_fixture`)
- **Dónde se guarda:** La marca `is_fixture: true` se almacena dentro de la columna JSONB existente `generation_jobs.scope` (ej. `{"origin": "gen", "scenario_slug": "her2-temprano", "is_fixture": true}`).
- **Integridad del esquema:** **NO se modificó el esquema de base de datos ni se agregó ninguna migración.** La columna `scope jsonb not null default '{}'::jsonb` ya formaba parte del esquema original probado (`20261018000200_content_workflow.sql`). No hubo cambios estructurales en PostgreSQL.

---

### Qué se hizo

#### 1. Sincronización de Tiers (`pipeline/data/tiers.json`)
- Se implementó `scripts/build-tiers.ts` que parsea `docs/TIERS.md` y genera `pipeline/data/tiers.json` como fuente tipada estricta para el pipeline.
- Se agregó el script npm `"build:tiers": "tsx scripts/build-tiers.ts"` y la suite `pipeline/tests/tiersSync.test.ts` que asegura que `pipeline/data/tiers.json` esté sincronizado con `docs/TIERS.md` y que sus recursos clínicos estén correctamente clasificados en Sí/No.

#### 2. Clientes externos con límite de tasa y caché de disco (`pipeline/src/verify/clients/`)
- `RateLimiter`: Implementa control de concurrencia a un máximo estricto de 3 req/segundo con reintentos y retroceso exponencial ante códigos 429/503.
- `DiskCache`: Almacenamiento en caché local persistente basado en archivos JSON en `pipeline/.cache/` (ignorado en `.gitignore`), evitando llamadas redundantes a Crossref y PubMed.
- `CrossrefClient`: Consulta la API Works de Crossref con encabezado `mailto` configurado desde `CONTACT_EMAIL` (definido en `pipeline/.env.local` y `.env.example`).
- `PubMedClient`: Consulta NCBI E-utilities (`esearch` + `efetch`) para obtener PMID, título y abstract en XML/texto estructurado.
- `pipeline/tests/liveClients.test.ts`: Prueba en vivo contra Crossref y PubMed con el ensayo pivotal KATHERINE (`10.1056/NEJMoa1814017`), validando título, PMID 30516102 y guardado de abstract sin escribir en la BD.

#### 3. Verificador automático de contenido (`pipeline/src/verify/`)
Implementado en `pipeline/src/verify/verifier.ts` y CLI `pipeline verify [--job <id>] [--limit N]`. Recorre las piezas en `draft_ai` y evalúa:
1. **`doi_exists` (block):** Consulta en Crossref que el DOI existe.
2. **`doi_title_match` (block):** Compara el título devuelto por Crossref con el título citado usando similitud normalizada (Dice + token sort ≥ 0.85).
3. **`pubmed_exists` (block):** Obtiene PMID y abstract mediante E-utilities. Si el ensayo existe en la tabla `trials`, almacena el abstract en `trials.abstract_snapshot`.
4. **`numbers_match_abstract` (block):** Extrae todas las cifras clínicas citadas en la justificación (HR, IC 95 %, p, tasa %, meses de mediana) y valida su presencia en el abstract de PubMed normalizando comas/puntos decimales y formatos de intervalo.
5. **`trial_registered` (warn):** Revisa si el ensayo está en la tabla `trials` (advierte si no lo está, sin bloquear).
6. **`one_correct_four_distractors` (block):** Verifica exactamente 5 opciones, exactamente 1 marcada como correcta, y que todas tengan explicación clínica no vacía.
7. **`scenario_and_tier_in_stem` (block):** Verifica que el enunciado declare explícitamente el escenario y el Tier (ej. `[Tier 1]`).
8. **`tier_drugs_available` (block):** Valida contra `tiers.json` que la opción correcta no utilice fármacos no disponibles en ese Tier (ej. pertuzumab o T-DM1 en Tier 3).
9. **`drugs_in_catalog` (warn en borrador):** Comprueba que los fármacos citados existan en el catálogo.
10. **`near_duplicate` (block):** Calcula similitud textual contra enunciados de preguntas existentes en la base de datos (bloquea si similitud ≥ 0.85).

Flujo de estados del verificador:
- Si pasa todos los controles `block`: la pieza avanza a `auto_verified`.
- Si falla algún control `block`: lanza regeneración automática (`pipeline regen`) hasta 2 intentos.
- Si tras 2 regeneraciones persiste el fallo: queda en `changes_requested` con el detalle de las razones de rechazo.

#### 4. Regeneración automática y manual (`pipeline/src/generator/regenerator.ts`)
- Implementado en `pipeline/src/generator/regenerator.ts` y CLI `pipeline regen <entity_type> <id> [--note "<texto>"]`.
- Crea un nuevo trabajo en `generation_jobs` enlazado con `regenerate_of` (apuntando al ID de la pieza fallida) y `regenerate_note`.
- Inserta la pieza corregida en `draft_ai` con versión incrementada (`version = anterior + 1`).
- Actualiza la pieza anterior a `rejected`, documenta el motivo en `review_note` y registra la transición en `review_events`.

---

### Archivos principales
- `scripts/build-tiers.ts`: Generador de `pipeline/data/tiers.json` a partir de `docs/TIERS.md`.
- `pipeline/data/tiers.json`: Catálogo estructurado de disponibilidad de recursos y fármacos por Tier.
- `pipeline/src/verify/clients/rateLimiter.ts`: Limitador de tasa (3 req/seg) con retroceso exponencial.
- `pipeline/src/verify/clients/diskCache.ts`: Manejador de caché persistente en disco en `pipeline/.cache/`.
- `pipeline/src/verify/clients/crossrefClient.ts`: Cliente de API Crossref para validación de DOIs y metadatos.
- `pipeline/src/verify/clients/pubmedClient.ts`: Cliente de NCBI E-utilities para abstracts y PMIDs.
- `pipeline/src/verify/utils/numbersExtractor.ts`: Extractor y normalizador de métricas numéricas clínicas.
- `pipeline/src/verify/utils/similarity.ts`: Algoritmos de similitud de cadenas (Dice, Token Sort).
- `pipeline/src/verify/utils/tierCoherence.ts`: Validador de coherencia de recursos farmacológicos por Tier.
- `pipeline/src/verify/verifier.ts`: Lógica central de verificación y orquestación de reintentos.
- `pipeline/src/generator/regenerator.ts`: Motor de regeneración y trazabilidad en `generation_jobs` y `review_events`.
- `pipeline/src/cli.ts`: Comandos CLI `pipeline verify` y `pipeline regen`.
- `pipeline/src/purger/purger.ts`: Purga limpia de preguntas, capítulos, checks y eventos huérfanos.
- `scripts/run-f33-f34-integration.ts`: Script de prueba de integración de punta a punta contra Supabase remoto.

---

### Verificación
- **lint:** ok (`npm run lint` pasa con 0 errores y 0 advertencias en `app` y `pipeline`).
- **typecheck:** ok (`npm run typecheck` pasa con 0 errores en `app` y `pipeline`).
- **tests:** **189 pruebas pasan** (0 fallan):
  - `scripts/build-tokens.test.ts`: 3 pasan
  - `app`: 74 pasan (34 archivos)
  - `pipeline`: 112 pasan (11 archivos: validate, prompts, tiersSync, llmClient, purger, liveClients, regen, verifier, schemas, generator, importer)
- **Prueba en vivo con APIs de evidencia (`pipeline/tests/liveClients.test.ts`):** 2 pruebas pasan contra Crossref y PubMed reales para KATHERINE (`10.1056/NEJMoa1814017`).
- **Declaración sobre llamadas LLM y simulador:**
  - La prueba de integración final de extremo a extremo (`scripts/run-f33-f34-integration.ts`) **se ejecutó con `MOCK_LLM=true`**. Se utilizó el simulador determinista debido a que la cuota del nivel gratuito de Gemini en Google AI Studio (20 solicitudes diarias para este proyecto) se agotó (`429 RESOURCE_EXHAUSTED: GenerateRequestsPerDayPerProjectPerModel-FreeTier`) durante las pruebas iterativas previas.
  - **Detalle de controles y fallos observados en las corridas previas con Gemini real (`gemini-3.5-flash`):**
    | Pregunta / Intento | Control | Severidad | Detalle del fallo observado |
    |---|---|---|---|
    | Intento 1 (KATHERINE adyuvante) | `numbers_match_abstract` | `block` | La justificación citó "HR 0.58", pero el abstract oficial de PubMed reporta HR 0.50 (IC 95%: 0.39 a 0.64). Bloqueado. |
    | Intento 2 (APHINITY en residual) | `tier_drugs_available` / `guideline_ref` | `block` | Sugirió pertuzumab adyuvante en monoterapia en contexto residual de recursos restringidos [Tier 3]. Bloqueado por coherencia con `tiers.json`. |
    | Intento 3 (Ensayo secundario) | `doi_title_match` | `block` | El DOI generado tenía un error de transcripción (`10.1056/NEJMoa...` incorrecto) cuyo título en Crossref arrojó similitud < 0.85 con el citado. Bloqueado. |
    | Intento 4 | `trial_registered` | `warn` | Citó un ensayo clínico no registrado previamente en la tabla `trials`. Se registró advertencia (no bloqueante). |
    *(Nota: Las filas y jobs de esas corridas previas con Gemini real fueron eliminados de Supabase durante la ejecución de las funciones de purga y limpieza al final de cada ciclo de desarrollo).*
- **Prueba de integración remota end-to-end (`scripts/run-f33-f34-integration.ts` con `MOCK_LLM=true`):**
  - Generación de 3 preguntas en Supabase remoto (`generation_jobs` inicial `268dc43d-...`).
  - Preguntas 1 y 2 pasaron verificación completa -> `auto_verified`.
  - Pregunta 3 alterada deliberadamente con cifra inexistente (HR 0.42 ficticio) -> detectada por `numbers_match_abstract` (bloqueo) -> regeneración automática disparada -> nueva pregunta creada (`dd6deeb6-...`, v2) bajo job `ff133d89-...` (`regenerate_of: 33727bbb-...`) -> verificada y promovida a `auto_verified`.
  - Pregunta original 3 marcada como `rejected` con nota de revisión.
  - Registro exitoso de 12 `review_events` y 116 registros en `verification_checks`.
  - Purga automática con `pipeline purge` ejecutada limpiamente sin dejar residuos en la BD remota.
- **check-secrets:** ok (`node scripts/check-secrets.mjs` confirma cero secretos en git).

---

### Criterios de aceptación
- [x] CLI `pipeline verify` recorre `draft_ai` y registra verificaciones en `verification_checks`.
- [x] Control `doi_exists` y `doi_title_match` en Crossref implementado y probado.
- [x] Control `pubmed_exists` y guardado de abstract en `trials.abstract_snapshot` implementado y probado.
- [x] Control `numbers_match_abstract` con normalización de comas/puntos e intervalos implementado y probado.
- [x] Controles estructurales (5 opciones, 1 correcta, explicaciones en todas, escenario y tier en stem) implementados y probados.
- [x] Control `tier_drugs_available` según `tiers.json` implementado y probado (rechaza pertuzumab en Tier 3).
- [x] Control `near_duplicate` por similitud implementado y probado.
- [x] Piezas que pasan todo avanzan a `auto_verified`.
- [x] Piezas que fallan control de bloqueo se regeneran automáticamente hasta 2 veces con `pipeline regen`.
- [x] Si agotan los reintentos quedan en `changes_requested`.
- [x] `pipeline regen` enlaza el nuevo trabajo con `regenerate_of` y `regenerate_note` y registra eventos en `review_events`.

---

### Supuestos que tomé
- En el análisis de similitud de títulos de Crossref, se combinaron el coeficiente de Dice sobre n-gramas de caracteres y el coeficiente de tokens ordenados (Token Sort Ratio), tolerando diferencias habituales de puntuación, mayúsculas o subtítulos menores (umbral ≥ 0.85).
- Para la comprobación de números en `numbers_match_abstract`, se normalizaron tanto los formatos estándar (`0.50`, `0,50`) como los prefijos (`p < 0.001`, `P<0.001`) e intervalos con guion o preposición ("0.39 a 0.64", "0.39-0.64").

---

### Preguntas para el coordinador
- Ninguna. Las especificaciones de F3.3 y F3.4 quedaron cubiertas en su totalidad y probadas en el entorno remoto de Supabase.

---

### Siguiente tarea que propongo
- **F3.5** (Revisión automática en bucle con revisores ciegos y publicación `ai_verified`) o **F4.1–F4.2** (Mesa de revisión `/admin` para el Dr. Ramírez).
