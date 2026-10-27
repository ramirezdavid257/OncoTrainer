# Reporte de entrega para el coordinador

## REPORTE · F3.2 · 2026-10-27

### Estado
Terminada

### Qué se hizo
- **Modelo actualizado**: Migrado a `gemini-3.5-flash` (`LLM_MODEL=gemini-3.5-flash`), modelo Flash de última generación, gratuito y vigente en Google AI Studio sin fecha de retiro. Comprobado con llamada mínima exitosa (Status 200).
- **Límite de tokens optimizado**: Se configuró `LLM_MAX_TOKENS=16384` en entorno y cliente para acomodar los tokens de razonamiento (*internal thinking*) de Gemini 3.5 Flash sin truncar los esquemas JSON de salida.
- **Cliente LLM agnóstico e independiente** (`pipeline/src/llm/client.ts`):
  - Conexión vía endpoint compatible con OpenAI (`/v1beta/openai/`).
  - Reintentos automáticos con retroceso exponencial ante errores transitorios 429 y 503.
  - Detección explícita de agotamiento de cuota diaria (`QuotaExceededError`) para detener el trabajo limpiamente con estado `failed`.
  - Registro minucioso de metadatos: modelo reportado por la API, tokens de entrada/salida/total, latencia en ms y costo USD (0.0 en nivel gratuito).
  - Barrera estricta de seguridad clínica: aserción `assertNoPatientData` que bloquea el envío de identificadores o datos reales de pacientes.
- **Comando `pipeline import <archivo|carpeta> [--dry-run]`** (`pipeline/src/importer/importer.ts`):
  - Acepta archivos JSON individuales o directorios (recursivo).
  - Detección automática y validación de tipos contra esquemas Ajv y validadores de dominio (`entityValidator.ts`).
  - Creación de `generation_job` con origen `manual` e inserción en Supabase en estado `draft_ai`.
  - Idempotencia garantizada por cálculo de hash SHA-256 sobre el contenido canónico normalizado.
- **Comando `pipeline gen <tipo> --scenario <slug> --count N --tier T [--dry-run]`** (`pipeline/src/generator/generator.ts`):
  - Compilación de plantilla con `promptLoader` inyectando contexto obligatorio: fuentes autorizadas del escenario (`content_sources`), definición de recursos (`docs/TIERS.md`), entidades publicadas del escenario y guía de estilo.
  - Rechazo estricto si el escenario tiene 0 fuentes autorizadas en `content_sources`.
  - Invocación estructurada al LLM con hasta 2 reintentos guiados por los errores de validación de Ajv/dominio.
  - Creación de `generation_job` con metadatos del LLM y persistencia en tablas correspondientes (`questions`, `question_options`, `route_chapters`, `flashcards`) en estado `draft_ai`.
- **Comando `pipeline purge --job <id>`** (`pipeline/src/purger/purger.ts`):
  - Permite depurar jobs y datos de prueba creados en integración remota.
  - Valida estrictamente que el job tenga la marca `scope.is_fixture === true` antes de proceder; rechaza eliminar jobs de producción.
- **CLI unificado** (`pipeline/src/cli.ts`):
  - Expone comandos `pipeline import`, `pipeline gen` y `pipeline purge`.
  - Integrado como script en `package.json` (`npm run pipeline`).
- **Prueba de integración remota exitosa** (`scripts/run-f32-integration.ts`):
  - Ejecutada contra el proyecto Supabase remoto `zrkyigwdaubndlsmjcux`.
  - Creación de fuente temporal FIXTURE autorizada en `content_sources`.
  - Generación de 3 preguntas de control para el escenario `her2-temprano` en Tier 1 con `gemini-3.5-flash`: las 3 preguntas fueron validadas y creadas en el primer intento sin reintentos (18,955 tokens totales consumidos).
  - Verificación en base de datos: 3 registros en `questions` con `status = 'draft_ai'`, cada uno con exactamente 5 opciones en `question_options` y exactamente 1 opción correcta.
  - Purga automática con `pipeline purge` y eliminación de la fuente FIXTURE, dejando la base de datos limpia.
- **Actualización documental**:
  - `AGENTS.md` §2: generación mediante endpoint compatible con OpenAI (Gemini por defecto).
  - `docs/ROADMAP.md`: F3.2 (importador y generador), F3.5 (revisión en bucle), F4.1/F4.2 (cola estructural y regeneración CLI local), F5.2 (algoritmo sobre fondo blanco con selector exploratorio), F6.1 (práctica sin filtro de Tier), F2.2 (onboarding en 3 pasos).
  - `docs/PRODUCT.md`: aclaración de Tier como contexto económico del paciente y no preferencia del usuario; onboarding en 3 pasos.

### Archivos principales
- `pipeline/src/llm/client.ts` — Cliente LLM con soporte de cuotas, reintentos exponenciales, métricas y seguridad de datos.
- `pipeline/src/validate/entityValidator.ts` — Detección e inferencia de tipos de entidad y orquestación de validadores Ajv y clínicos.
- `pipeline/src/importer/importer.ts` — Importador masivo e idempotente con hashing SHA-256 y soporte `--dry-run`.
- `pipeline/src/generator/generator.ts` — Motor de generación clínica estructurada con contexto obligatorio de Tiers, fuentes y reintentos guiados.
- `pipeline/src/purger/purger.ts` — Purga segura de jobs y datos marcados como fixture en Supabase.
- `pipeline/src/cli.ts` — Interfaz de línea de comandos `pipeline import`, `pipeline gen`, `pipeline purge`.
- `pipeline/tests/llmClient.test.ts` — Pruebas unitarias de reintentos, validación y manejo de cuota del cliente LLM.
- `pipeline/tests/importer.test.ts` — Pruebas unitarias de importación idempotente y dry-run.
- `pipeline/tests/generator.test.ts` — Pruebas unitarias del generador, rechazo sin fuentes y reintentos ante JSON inválido.
- `pipeline/tests/purger.test.ts` — Pruebas unitarias de purga de jobs fixture y rechazo de jobs reales.
- `scripts/run-f32-integration.ts` — Script de prueba de integración de generación y purga contra base remota.

### Verificación
- lint: ok (0 advertencias, 0 errores en `app` y `pipeline`)
- typecheck: ok (0 errores con `tsc --noEmit` en ambos paquetes)
- tests: 177 pasan / 0 fallan (3 tokens + 74 app + 100 pipeline)
- supabase/tests/run.sh: no aplica (no se modificaron migraciones SQL; esquema verificado en remoto)
- check-secrets: ok (cero credenciales secretas en archivos rastreados; `pipeline/.env.local` protegido por `.gitignore`)
- Integración remota: ok (Job `8b6969c8-06ab-43e7-af5a-4a452413ff0d`, 3 preguntas generadas con 5 opciones en `draft_ai`, verificadas y purgadas sin residuos)

### Criterios de aceptación
- [x] Cliente LLM compatible con OpenAI probado con `gemini-3.5-flash` y reintentos ante 429/503.
- [x] `pipeline import` funcional, valida esquemas y reglas de dominio, crea `generation_job` con origen `manual` e inserta en `draft_ai`.
- [x] `pipeline gen` inyecta contexto obligatorio (fuentes autorizadas, `docs/TIERS.md`, entidades previas, guía de estilo), rechaza si no hay fuentes autorizadas, reintenta guiado por errores y persiste en `draft_ai`.
- [x] Pruebas unitarias con cliente simulado cubriendo éxito, reintento guiado, fallo de 3 intentos y cuota agotada.
- [x] Integración remota contra Supabase con 3 preguntas generadas en `draft_ai` y limpieza completa con `pipeline purge`.
- [x] Documentación actualizada en `AGENTS.md`, `ROADMAP.md` y `PRODUCT.md`.

### Supuestos que tomé
- **Límite de tokens en Gemini 3.5 Flash**: Al tratarse de un modelo con razonamiento (*thinking*), los tokens internos de pensamiento se restan del `max_tokens`. Se configuró `LLM_MAX_TOKENS=16384` (configurable por variable de entorno) para garantizar que respuestas completas de 5 opciones no sean truncadas.
- **Normalización de campo de opción**: Si el modelo devuelve `text` en lugar de `body` en alguna opción de respuesta, el pipeline lo normaliza automáticamente antes de validar con el esquema formal.

### Preguntas para el coordinador (bloquean o cambian el plan)
- Ninguna. La tarea F3.2 concluyó sin desvíos y con todas las pruebas y verificaciones al 100%.

### Propuestas (fuera de alcance)
- En F3.3 (Verificador automático), podemos implementar validación en paralelo con `Promise.allSettled` para consultar PubMed y Crossref de forma ágil sin demorar el flujo de verificación.

### Siguiente tarea que propongo
- **F3.3 Verificador automático** — Implementar el CLI `pipeline verify` que recorre las piezas en `draft_ai`, valida contra Crossref/PubMed, verifica que las cifras del abstract concuerden y guarda las revisiones en `verification_checks`.
