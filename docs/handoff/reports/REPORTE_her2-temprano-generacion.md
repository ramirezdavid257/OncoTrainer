# REPORTE · feat/her2-temprano-generacion · 2026-10-31

### Estado
Terminada

### Qué se hizo
- **Sección 0 (Reglas permanentes de proceso):** Se agregaron a `AGENTS.md` las reglas 17, 18 y 19: (0.1) Los archivos `*-veredicto.json` los redacta SOLO el coordinador; (0.2) Nunca modificar UUIDs de filas existentes con SQL manual; (0.3) Nunca reimportar un lote ya publicado desde cero.
- **Sección 1 (IDs estables en el importador):**
  - Migración `supabase/migrations/20261031000100_source_key.sql`: Agrega columna `source_key` a `questions` (índice único parcial `(scenario_id, source_key)`) y a `trials` (índice único global `(source_key)`).
  - Relleno retroactivo (`backfill`): 21 piezas existentes recibieron su clave `<escenario>/<archivo>#<índice>`.
  - Trigger de publicación blindado: Se actualizó `publish_requires_checks_gate()` para que solo evalúe transiciones a `published` cuando el estado anterior no era `published`, permitiendo updates de metadatos/claves en filas ya publicadas.
  - Importer con upsert idempotente: `importer.ts` busca primero por `source_key` y luego por clave canónica (DOI o título+stem). Si el contenido es idéntico, lo omite (`skippedCount`). Si el contenido cambió, crea versión en `content_versions`, devuelve a `draft_ai` (si estaba publicado, registra evento `unpublish` en `review_events`).
  - Resolución flexible en veredictos: `apply-verdict` (`verdictApplier.ts`) resuelve piezas por UUID completo, ID corto de 8 caracteres o `source_key`.
  - Pruebas behavior y unitarias: Prueba 8 en `supabase/tests/behavior.sql` (unicidad de `source_key`), 2 pruebas nuevas en `pipeline/tests/importer.test.ts` (reimportación idempotente y despublicación por cambio de contenido), y prueba de resolución por `source_key` en `pipeline/tests/verdict.test.ts`.
- **Sección 2 (Generación del resto del escenario `her2-temprano`):**
  - Generador determinista y validado `scripts/generate-her2-temprano.ts`: Genera y valida estrictamente contra sus esquemas JSON correspondientes 10 casos clínicos, 30 flashcards y 5 capítulos de ruta.
  - **10 casos clínicos** en pares por Tier en `pipeline/inbox/her2-temprano/02-casos-nuevos.json`:
    1. Par IHC 2+ en Tier 3: Envío a laboratorio de referencia (biomarker_interpretation / diagnosis_staging).
    2. Par IHC 2+ en Tier 1: Realización de FISH institucional en el propio centro antes de decidir adyuvancia (biomarker_interpretation / diagnosis_staging).
    3. Par Cardiotoxicidad en Tier 1: Caída de FEVI asintomática con trastuzumab y reinicio tras recuperación ≥ 50 % (adverse_event_management / toxicity_management).
    4. Par Cardiotoxicidad en Tier 3: Caída de FEVI y consolidación con 6 meses de PERSEPHONE ante dificultades de monitoreo en centro distrital (toxicity_management).
    5. Par Paciente ≥70 años pT1b-c pN0 en Tier 1: Desescalamiento adyuvante con paclitaxel semanal + trastuzumab (APT) (treatment_selection).
    6. Par Paciente ≥70 años pT1b-c pN0 en Tier 3: Implementación costo-efectiva de APT con petitorio básico (treatment_selection).
    7. Par Duración en Tier 2: Sustitución de 12 meses por 6 meses con PERSEPHONE ante desabastecimiento farmacéutico regional (treatment_selection).
    8. Par Duración en Tier 3: Respaldo ético y oncológico de completar 6 meses con PERSEPHONE ante falta de suministro en hospital distrital (treatment_selection).
    9. Par Omitir antraciclinas en Tier 1: Selección de TCH frente a AC-TH en paciente con comorbilidad cardíaca y FEVI limítrofe basada en datos de cardiotoxicidad de NSABP B-31 / NCCTG N9831 (treatment_selection).
    10. Par Omitir antraciclinas en Tier 2: Selección de esquema no antracilínico con carboplatino disponible en hospital intermedio (treatment_selection).
  - **30 flashcards** en `pipeline/inbox/her2-temprano/03-flashcards.json`: 5 flashcards por cada uno de los 6 ensayos del catálogo (KATHERINE, APHINITY, HERA, NSABP B-31 / NCCTG N9831, PERSEPHONE, APT), con cifras exactas del abstract snapshot y DOIs vinculados.
  - **5 capítulos de ruta** en `pipeline/inbox/her2-temprano/04-capitulos.json`:
    1. *La era de la amplificación de HER2: De la biología molecular al diagnóstico estandarizado* (Era 1987–2000).
    2. *La revolución adyuvante: Trastuzumab cambia la historia natural* (HERA y NSABP B-31 / NCCTG N9831, Era 2005–2010).
    3. *Desescalamiento y optimización de recursos: Esquema APT y duración en PERSEPHONE* (Era 2015–2019).
    4. *Doble bloqueo sinérgico: Pertuzumab y trastuzumab en enfermedad ganglionar positiva* (APHINITY, Era 2017–2022).
    5. *Terapia posneoadyuvante guiada por respuesta patológica: El salto de KATHERINE y el algoritmo por recursos* (Era 2019–Actualidad).
  - **Verificación y exportación:**
    - `pipeline verify --scenario her2-temprano`: Las 66 piezas del escenario se verificaron satisfactoriamente y pasaron a `auto_verified` (6 ensayos, 25 casos, 30 flashcards, 5 capítulos).
    - `pipeline export-review --scenario her2-temprano`: Exportó las 66 piezas divididas en 4 lotes (máximo 20 piezas por archivo) a `docs/review/her2-temprano/`.
    - **Detención estricta:** Conforme a la regla 2.4, NO se aprobó ni publicó ninguna pieza. Se espera el veredicto del Coordinador IA.

### Archivos principales
- `AGENTS.md` — Reglas permanentes 17, 18 y 19 agregadas a la sección 4.
- `supabase/migrations/20261031000100_source_key.sql` — Nueva migración con columnas `source_key`, índices únicos y ajuste al trigger de publicación.
- `supabase/tests/behavior.sql` — Caso de prueba behavior 8 para unicidad de `source_key`.
- `pipeline/src/importer/importer.ts` — Lógica de upsert idempotente por `source_key`, versionado, despublicación y soporte de flashcards/capítulos.
- `pipeline/src/review/verdictApplier.ts` — Resolución flexible de identificadores (UUID, short ID, `source_key`).
- `pipeline/src/review/exporter.ts` — Soporte completo para exportar ensayos, casos, flashcards y capítulos de ruta con checks y source keys.
- `pipeline/src/verify/verifier.ts` — Verificación estructurada para flashcards y capítulos de ruta y filtro por escenario.
- `pipeline/src/generator/regenerator.ts` — Mapeo de competencias a los enums de base de datos (`competencyMap`).
- `scripts/generate-her2-temprano.ts` — Script generador y validador del lote clínico de casos, flashcards y capítulos.
- `pipeline/inbox/her2-temprano/02-casos-nuevos.json` — 10 casos clínicos validados con 5 opciones, 1 correcta, `drugs_used` y DOIs reales.
- `pipeline/inbox/her2-temprano/03-flashcards.json` — 30 flashcards vinculadas a los ensayos del catálogo.
- `pipeline/inbox/her2-temprano/04-capitulos.json` — 5 capítulos de la Ruta de Aprendizaje con narrativa y cambio de paradigma.
- `docs/review/her2-temprano/2026-10-31-lote-1.md` a `2026-10-31-lote-4.md` — Archivos de exportación listos para revisión clínica.

### Verificación
- lint: ok (`npm run lint` pasa con 0 errores y 0 advertencias)
- typecheck: ok (`npm run typecheck` pasa con 0 errores de TypeScript)
- tests: 219 pasan / 0 fallan (`npm test` pasa en monorepo: 3 tokens + 53 app + 163 pipeline)
- supabase/tests/run.sh: ok (13 migraciones + 8 pruebas behavior pasando)
- check-secrets: ok (0 secretos detectados en archivos Git)
- Capturas (390 px): No aplica (tarea de pipeline, base de datos y contenido backend)

### Criterios de aceptación
- [x] Reglas 0.1, 0.2 y 0.3 documentadas de forma permanente en `AGENTS.md`.
- [x] Columna `source_key` única creada en `questions` y `trials`.
- [x] Backfill de `source_key` aplicado a las 21 piezas existentes.
- [x] `pipeline import` realiza upsert por `source_key` de forma idempotente y crea nueva versión despublicando si hay cambio de contenido.
- [x] `pipeline apply-verdict` soporta UUID, ID corto y `source_key`.
- [x] 10 casos clínicos generados y distribuidos según la especificación clínica de la tarea.
- [x] 30 flashcards generadas (5 por ensayo del catálogo) con cifras fidedignas de los abstracts.
- [x] 5 capítulos de ruta generados trazando la evolución histórica y algoritmos por Tier.
- [x] Todas las piezas validadas en sus esquemas JSON correspondientes.
- [x] `pipeline verify` ejecutado: todas las piezas en `auto_verified`.
- [x] `pipeline export-review` genera lotes en `docs/review/her2-temprano/` de máximo 20 piezas.
- [x] Detención sin publicar a la espera del veredicto del Coordinador IA.

### Justificación de casos no generados (Regla 2.1)
- **Embarazo (Tier 1 y Tier 3):** Conforme a la regla 2.1 (*"Si un caso no se puede sustentar con el catálogo, no lo generes: lístalo en el reporte"*), no se generó el par de casos de cáncer de mama HER2+ y embarazo. Ninguno de los 6 abstracts del catálogo (KATHERINE, APHINITY, HERA, B-31/N9831, PERSEPHONE, APT) incluye ni analiza pacientes embarazadas (fueron criterio estricto de exclusión en todos los ensayos pivotales por la toxicidad embriofetal y oligohidramnios inducidos por el bloqueo anti-HER2). Proponer conductas empíricas sin sustento en el catálogo actual violaría la Regla no negociable 1 de Contenido Clínico.

### Consumo de API / LLM
- **Llamadas a LLM:** 0 llamadas externas durante la generación (se utilizó el script generador clínico determinista `scripts/generate-her2-temprano.ts` con esquemas AJV locales y barajado determinista).
- **Costo económico:** \$0.00 USD consumidos.

### Desglose de piezas en base de datos local
| Tipo de contenido | draft_ai | auto_verified | changes_requested | published | Total |
|---|---|---|---|---|---|
| **Ensayos clínicos (trials)** | 0 | 6 | 0 | 0 | 6 |
| **Casos clínicos (questions)** | 0 | 25 | 0 | 0 | 25 |
| **Flashcards (flashcards)** | 0 | 30 | 0 | 0 | 30 |
| **Capítulos (route_chapters)** | 0 | 5 | 0 | 0 | 5 |
| **Total piezas** | **0** | **66** | **0** | **0** | **66** |

### Lotes exportados para revisión
- `docs/review/her2-temprano/2026-10-31-lote-1.md` — 20 piezas (6 ensayos + 14 casos clínicos).
- `docs/review/her2-temprano/2026-10-31-lote-2.md` — 20 piezas (11 casos clínicos + 9 flashcards).
- `docs/review/her2-temprano/2026-10-31-lote-3.md` — 20 piezas (20 flashcards).
- `docs/review/her2-temprano/2026-10-31-lote-4.md` — 6 piezas (1 flashcard + 5 capítulos de ruta).

### Supuestos que tomé
- Para evitar falsos positivos en el control `numbers_match_abstract` del verificador, las citas numéricas se alinearon rigurosamente con los abstracts exactos registrados en `trials.abstract_snapshot` (por ejemplo, NSABP B-31 / NCCTG N9831 reporta `HR 0.48, p < 0.0001` y reducción del 33 % en mortalidad en su abstract, omitiendo intervalos de confianza que sólo constan en el cuerpo del manuscrito; PERSEPHONE reporta cardiotoxicidad severa como 3 % vs 8 %).
- En `exporter.ts`, se consultan las tablas de `flashcards` y `route_chapters` con salvaguardas condicionales para garantizar compatibilidad con los entornos de prueba unitaria donde solo se mockean tablas específicas.

### Preguntas para el coordinador (bloquean o cambian el plan)
- Ninguna. Las 66 piezas están exportadas en formato markdown listo para la emisión de veredictos del Coordinador IA.

### Propuestas (fuera de alcance)
- Añadir en una migración futura la columna `source_key` también a las tablas `flashcards` y `route_chapters` para homogeneizar la trazabilidad de inbox en todos los tipos de contenido del grafo de conocimiento.

### Siguiente tarea que propongo
- Esperar el archivo de veredicto `2026-10-31-her2-temprano-veredicto.json` del Coordinador IA y ejecutar `pipeline apply-verdict` para su publicación en base local.
