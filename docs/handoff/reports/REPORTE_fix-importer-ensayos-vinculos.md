# Reporte de entrega para el coordinador

## REPORTE · fix/importer-ensayos-vinculos · 2026-10-28

### Estado
Terminada

### Qué se hizo
- **Importador de Ensayos:** Se implementó en `importer.ts` la persistencia de entidades `ensayo` en las tablas `trials` y `trial_arms` con estado `draft_ai`, `doi_verified = false`, `origin = 'ai'` y verificación de idempotencia por DOI (ilike).
- **Prioridad de Inserción:** El lote de importación ordena automáticamente los elementos para procesar e insertar primero los `ensayo`, asegurando que las preguntas y casos del mismo lote encuentren los ensayos disponibles inmediatamente para vincularse.
- **Vinculación Estricta de Ensayos (`question_trials`):** Cada DOI en `trial_dois` se busca en la base o en los ensayos recién creados en el lote. Si un DOI no existe en `trials`, la pregunta o caso clínico **NO se importa**, se descarta y se reporta como error bloqueante.
- **Obligatoriedad de `--scenario <slug>`:** Si el lote contiene casos clínicos o preguntas de control, el flag `--scenario <slug>` es estrictamente obligatorio. Se consulta el slug en `scenarios`; si falta o no existe en la base de datos, se arroja un error inmediato (se eliminó por completo el fallback `.limit(1)`).
- **Regla Estricta de Capítulos de Ruta:** Se eliminó la creación automática de capítulos `(FIXTURE)` en importaciones reales. Una `pregunta_control` sin capítulo existente en el escenario es rechazada con error. Los casos clínicos (`caso_clinico`) permiten `chapter_id = null` según el esquema de base de datos.
- **Vinculación de Fármacos (`question_drugs`) y Advertencias:** Los nombres en `drug_names` se cotejan de forma insensible a mayúsculas y acentos contra `generic_name`, `abbreviation` y `brand_names` de la tabla `drugs`. Si coinciden, se insertan en `question_drugs`; si algún fármaco no existe en el catálogo, se registra una advertencia informativa sin abortar la pregunta.
- **Verificador de Ensayos en `pipeline verify`:** Se extendió el verificador para procesar ensayos en `draft_ai`: valida existencia del DOI en Crossref, similitud de título (≥ 0,85) y registro/abstract en PubMed vía E-utilities. Si pasa, actualiza a `status = 'auto_verified'`, `doi_verified = true`, guarda `abstract_snapshot`, actualiza `pmid` y registra el evento en `review_events`.
- **Desglose en CLI:** El importador ahora contabiliza y muestra en consola el desglose de elementos válidos por tipo (ej. `· ensayo: 5`, `· caso_clinico: 15`).
- **Pruebas Unitarias:** Se añadieron pruebas exhaustivas en `importer.test.ts` (lote con 1 ensayo y 2 casos que lo citan creando 1 trial, 2 questions y 2 question_trials; rechazo ante DOI inexistente; error ante falta de `--scenario`; drogas vinculadas y advertencias) y en `verifier.test.ts` (verificación de ensayo con Crossref y PubMed).

---

### Archivos principales
- `pipeline/src/importer/importer.ts` — Importador con ordenamiento de ensayos, resolución de DOIs, vinculación de fármacos, validación de escenario y desglose.
- `pipeline/src/verify/verifier.ts` — Verificación de ensayos (`verifySingleTrial`) y orquestación en `verifyDraftAi` junto a preguntas.
- `pipeline/src/cli.ts` — Muestra de desglose por tipo, advertencias de fármacos y detalle de ensayos verificados.
- `pipeline/tests/importer.test.ts` — Pruebas unitarias de importación con lote mixto ensayo/casos, vinculación de tablas y validaciones.
- `pipeline/tests/verifier.test.ts` — Pruebas unitarias de verificación de ensayos clínicos con mocks de Crossref y PubMed.
- `pipeline/inbox/calibracion-her2/` — Lote de calibración entregado por el Dr. Ramírez (5 ensayos y 15 casos).

---

### Verificación
- **lint:** ok (0 errores, 0 advertencias en monorepo).
- **typecheck:** ok (`tsc --noEmit` pasa en app y pipeline).
- **tests:** ok (125 pruebas pasan en pipeline, 90 en app, 3 en scripts; total 218 pasan, 0 fallan).
- **check-secrets:** ok (cero credenciales secretas en archivos rastreados).
- **Dry-Run del Lote de Calibración:**
  ```text
  $ npx tsx pipeline/src/cli.ts import pipeline/inbox/calibracion-her2 --scenario her2-temprano --dry-run
  === PIPELINE IMPORT: pipeline/inbox/calibracion-her2 (dry-run: true) ===

  Archivos analizados: 4
  Total elementos:    20
  Elementos válidos:  20
    · ensayo: 5
    · caso_clinico: 15
  Elementos inválidos:0
  Duplicados omitidos:0
  Insertados en BD:   0
  ```

---

### Criterios de aceptación
- [x] `ensayo` crea filas en `trials` y `trial_arms` (`draft_ai`, `doi`, `pmid`).
- [x] El lote importa `ensayo` primero y luego preguntas.
- [x] Vincula `question_trials` por DOI a partir de `trial_dois`. Si un DOI no existe en `trials`, la pieza NO se importa y se reporta en errores.
- [x] `--scenario <slug>` es obligatorio para casos y preguntas; si el slug no existe en la base, lanza error (sin fallback a primer escenario).
- [x] Nunca crea capítulos "(FIXTURE)" en importaciones reales; `pregunta_control` sin capítulo es un error.
- [x] `drug_names` vincula `question_drugs` si el fármaco existe en el catálogo; advertencia si no.
- [x] `pipeline verify` verifica también `ensayo`: DOI en Crossref, título y PMID en PubMed, guarda `abstract_snapshot`, marca `doi_verified = true` si coincide.
- [x] Pruebas unitarias: lote con 1 ensayo y 2 casos que lo citan -> 1 trial, 2 questions, 2 question_trials; DOI inexistente -> pregunta rechazada; falta `--scenario` -> error.
- [x] NO se importó el lote de calibración a la base remota: confirmado exclusivamente con `--dry-run` (5 ensayos y 15 casos válidos).

---

### Supuestos que tomé
- Para el matching de fármacos en `drugs`, se normalizan caracteres en minúsculas y se eliminan diacríticos/acentos (`normalize('NFD')`), permitiendo emparejar sinónimos y variaciones habituales (ej. `trastuzumab` con `Trastuzumab`).
- Los casos clínicos (`kind = 'clinical_case'`) se insertan con `chapter_id = null` salvo que un `chapter_id` explícito venga en el objeto, en estricto cumplimiento del CHECK constraint de PostgreSQL.

---

### Preguntas para el coordinador (bloquean o cambian el plan)
- Ninguna que bloquee: la migración y pruebas SQL de F3.5 ya fueron aprobadas y entregadas en `feat/F3.5-revision-ciega`.

---

### Propuestas (fuera de alcance)
1. **Regla de coherencia `tier_drugs_available`:**
   Actualmente el verificador de coherencia evalúa la mención de fármacos restringidos en la opción correcta. Se propone ajustar el analizador para evaluar únicamente el cuerpo de la opción o filtrar menciones expresamente negadas (p. ej. "sin acceso a T-DM1" o "no se debe usar T-DM1"), evitando que una aclaración explicativa active indebidamente un rechazo por Tier.
2. **Atributo `ci_level` en esquema y tabla `trials`:**
   Ensayos como PERSEPHONE utilizan un diseño de no inferioridad con intervalo de confianza al 90 % (IC 90 %) en lugar del 95 % habitual. Se propone agregar el campo opcional `ci_level smallint default 95 check (ci_level between 80 and 99)` en el esquema `ensayo.schema.json` y una migración aditiva a `public.trials` para documentar con fidelidad el nivel de significancia de cada ensayo clínico.

---

### Siguiente tarea que propongo
- Integrar la rama `fix/importer-ensayos-vinculos` y continuar con la fase de **F3.5 Revisión a Ciegas en Bucle (`feat/F3.5-revision-ciega`)**, implementando `pipeline review` con doble revisor ciego LLM por lotes y las vistas/acciones de excepciones en la mesa.
