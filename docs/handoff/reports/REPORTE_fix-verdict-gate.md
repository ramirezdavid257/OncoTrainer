# Reporte de entrega para el coordinador

## REPORTE · fix/verdict-gate · 2026-10-30

### Estado
Terminada

### Qué se hizo
- **Blindaje transaccional de `apply-verdict`**: se implementó una fase de prevalidación estricta y atómica ("todo o nada"). Una acción `approve` solo procede si la pieza se encuentra en estado `auto_verified` y no tiene ningún control con severidad `block` fallado (`passed = false`) en `verification_checks`. Si alguna pieza del archivo no cumple esto, la operación se cancela en seco sin alterar ninguna fila ni insertar eventos.
- **Blindaje de `edit_and_approve`**: tras guardar los cambios en la pieza, se ejecuta `verifySingleQuestion` / `verifySingleTrial` y solo se publica si no hay fallos de severidad `block`.
- **Trigger de seguridad en base de datos (`publish_requires_checks_gate`)**: creada la migración `supabase/migrations/20261030000400_publish_requires_checks.sql` con un trigger `BEFORE INSERT OR UPDATE` sobre `public.questions` y `public.trials` que rechaza transicionalmente el estado `'published'` si existen controles `block` con `passed = false` en la versión actual. Impide evasiones tanto por IA como por editores humanos o scripts.
- **Pruebas de comportamiento en BD (`supabase/tests/behavior.sql`)**: agregada la sección 7 con casos de prueba para ensayo con check block fallado (rechazado con excepción), pregunta con check block fallado (rechazada con excepción) y ensayo con check warn fallado (permitido).
- **Corrección y aviso en `export-review`**: corregida la selección de columna en `verification_checks` (`detail` en vez de `reason`, que fallaba silenciosamente en PostgREST). Si una pieza no tiene checks registrados, ahora muestra claramente `> ⚠️ **SIN VERIFICAR**` al inicio de la ficha y en la lista de checks.
- **Ficha NSABP B-31 / NCCTG N9831 (`f2a00901`)**:
  - Despublicada registrando evento en `review_events` con actor `ai_coordinator` y nota `"Despublicado por el coordinador: IC no presente en el abstract"`.
  - Retirado el IC inventado (`ci_low: null, ci_high: null`) tanto en `pipeline/inbox/calibracion-her2/01-ensayos.json` como en la base de datos local, manteniendo `ci_level: 95`, `hr: 0.48` y `p_value: "< 0.0001"`.
  - Actualizado el verificador (`pipeline/src/verifier/index.ts`) y agregada prueba unitaria (`pipeline/tests/verifier.test.ts`) para aceptar ensayos con HR válido sin intervalo de confianza cuando el abstract no lo reporta.
  - Verificada en verde (`auto_verified`, `doi_verified = true`, 0 bloqueos).
  - Veredicto de aprobación creado en `docs/review/her2-temprano/2026-10-30-b31-veredicto.json` con nota `"IC retirado; cifras restantes coinciden con el abstract"` y aplicado exitosamente con la cuenta del coordinador clínico IA.
  - Aprobados y publicados los 2 casos clínicos dependientes (`57a2ac12-a7d7-4d32-ba71-394dcd0260cc` y `41ecc803-29a5-4fb9-8dba-6a68326a66a6`) mediante `docs/review/her2-temprano/2026-10-30-casos-b31-veredicto.json`.
- **Auditoría de citas "0.39" y "0.59"**: se analizó todo el contenido del lote `calibracion-her2`. Ninguna viñeta, pregunta o justificación cita "0.39" o "0.59" para B-31. La cifra "0.39" figura únicamente en dos casos (`02-casos-a.json` y `02-casos-c.json`) como límite inferior del IC 95 % del ensayo KATHERINE (HR 0.50; IC 95 % 0.39 a 0.64; P<0.001), lo cual es clínicamente verídico.
- **Auditoría de lo ya publicado en `her2-temprano`**: se ejecutó una consulta de auditoría exhaustiva sobre todas las piezas en estado `published` asociadas a `her2-temprano` (6 ensayos y 15 casos). Las 21 piezas cuentan con verificaciones completas en `verification_checks` y cero controles bloqueantes fallados. Estado: 100 % VÁLIDAS (ninguna pieza requirió despublicación).

### Archivos principales
- `supabase/migrations/20261030000400_publish_requires_checks.sql` — Trigger `publish_requires_checks_gate` en `questions` y `trials`.
- `supabase/tests/behavior.sql` — Caso 7 de pruebas de comportamiento de la compuerta de publicación contra checks fallados.
- `pipeline/src/review/verdictApplier.ts` — Prevalidación estricta de `approve` y re-verificación en `edit_and_approve`.
- `pipeline/src/review/exporter.ts` — Corrección de columna `detail` y renderizado de `⚠️ **SIN VERIFICAR**`.
- `pipeline/inbox/calibracion-her2/01-ensayos.json` — Corrección de NSABP B-31 / NCCTG N9831 (`ci_low: null, ci_high: null`).
- `pipeline/tests/verdict.test.ts` — Pruebas unitarias del rechazo de `approve` sobre `changes_requested` y con checks `block` fallados.
- `pipeline/tests/verifier.test.ts` — Prueba unitaria que confirma admisión de HR sin IC en `verifySingleTrial`.
- `pipeline/tests/exporter.test.ts` — Prueba unitaria del cartel `⚠️ **SIN VERIFICAR**`.
- `docs/review/her2-temprano/2026-10-30-b31-veredicto.json` y `2026-10-30-casos-b31-veredicto.json` — Veredictos del coordinador IA aplicados.

### Verificación
- lint: ok (`eslint` + `stylelint` en app y pipeline sin advertencias ni errores)
- typecheck: ok (`tsc --noEmit` en app y pipeline en verde)
- tests: 253 pasan / 0 fallan (3 tokens + 90 app + 160 pipeline)
- supabase/tests/run.sh: ok (16 migraciones, semilla y todas las pruebas de comportamiento pasadas en PostgreSQL 18 local)
- check-secrets: ok (cero secretos detectados en archivos rastreados)
- Capturas (390 px): no aplica para esta tarea de backend y pipeline (las vistas de la app no sufrieron cambios visuales de UI).

### Criterios de aceptación
- [x] `approve` solo procede si la pieza está en `auto_verified` y no tiene ningún control `block` fallado.
- [x] `edit_and_approve` vuelve a correr `verify` y publica solo si pasa todos los `block`.
- [x] Migración `20261030000400_publish_requires_checks.sql` con trigger que impide pasar a `published` con checks `block` fallados.
- [x] Pruebas unitarias y de comportamiento en `supabase/tests/behavior.sql` y `pipeline/tests/verdict.test.ts`.
- [x] `export-review` muestra `⚠️ **SIN VERIFICAR**` si no hay checks registrados.
- [x] Ensayo `f2a00901` despublicado a `draft_ai` con trazabilidad en `review_events`.
- [x] `ci_low` y `ci_high` fijados en `null` en JSON y base de datos sin alterar otras cifras.
- [x] Verificador admite HR sin IC con prueba unitaria.
- [x] B-31 verificado y publicado por el coordinador con veredicto trazado.
- [x] Casos dependientes de B-31 publicados tras publicación del ensayo.
- [x] Búsqueda de menciones erróneas de "0.39" y "0.59" realizada y documentada.
- [x] Auditoría de piezas publicadas realizada (21/21 verificadas con 0 fallos).

### Supuestos que tomé
- Las opciones que tenían dependencias hacia el ensayo NSABP B-31 requirieron que primero se aplicara la publicación del ensayo antes de permitir la publicación de los casos, respetando la regla clínica `questions_publish_gate`. Se aplicó en dos pasos de veredicto atómicos documentados.

### Preguntas para el coordinador (bloquean o cambian el plan)
- Ninguna. Todos los puntos fueron implementados de acuerdo con la asignación.

### Propuestas (fuera de alcance)
- En el script de importación inicial (`pipeline/src/importer/index.ts`), cuando se genera un nuevo UUID para las entidades, podría ser útil soportar un campo opcional `"id"` en el JSON de entrada para mantener determinismo estricto de IDs entre corridas de `run.sh` y archivos de veredicto históricos.

### Siguiente tarea que propongo
- F4.1 / Mesa de revisión y flujo de entrenamiento de residentes: continuar con la siguiente patología del ROADMAP o enriquecimiento del catálogo de fármacos de acuerdo a las directivas del coordinador.
