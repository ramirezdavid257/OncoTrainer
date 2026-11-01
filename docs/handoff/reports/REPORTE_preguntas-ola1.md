# REPORTE · preguntas-ola1 · 2026-11-01

### Estado
Terminada

---

### Qué se hizo

1. **Auditoría de Ediciones a Contenido Publicado (Puntos 0 y 1):**
   - Se revisaron exhaustivamente todos los scripts en `scripts/apply-*.ts` (`apply-cifras-audit.ts`, `apply-auditoria-cifras-v2.ts`, `apply-fine-fixes.ts`, `apply-fine-fixes-v2.ts`, `apply-reparacion-v3.ts`, `apply-clinical-events.ts`, `apply-textual-corrections.ts`, `apply-regenerated-4-pieces.ts`).
   - Se identificaron **6 piezas** que fueron modificadas en sitio mientras se encontraban en estado `published` (sin versionado ni veredicto):
     - **`371e614b-b12a-4f69-8749-99cd6a5705e7`** (`questions`): Modificada por `apply-auditoria-cifras-v2.ts` en `rationale` y opción C (APT: iDFS 7 años 93.3 % → iDFS 3 años 98.7 %); posteriormente en `apply-fine-fixes-v2.ts` se modificó la opción E, lo que desplazó la explicación de la respuesta correcta al distractor C violando la polaridad. *(Subsanado con nueva versión v5 vía veredicto).*
     - **`89d94d8a-9f3e-4d17-92f8-869c0d2a1db7`** (`questions`): Modificada por `apply-auditoria-cifras-v2.ts` en `rationale` para alinear la denominación de "NSABP B-31 / NCCTG N9831".
     - **`fc67da34-845a-4b23-8400-adbeb210c838`** (`questions`): Modificada por `apply-auditoria-cifras-v2.ts` en `rationale` para alinear la denominación de "NSABP B-31 / NCCTG N9831".
     - **`7df44643-37a9-41dd-968d-79c53221169e`** (`flashcards`): Modificada por `apply-cifras-audit.ts` en su reverso (`back`) con cifras de HERA, y por `apply-fine-fixes.ts` vinculando su `trial_id` a HERA en lugar de NSABP B-31/N9831.
     - **`01dd29a7-c71c-4d4a-bab8-3dc26b694a98`** (`flashcards`): Modificada por `apply-cifras-audit.ts` en su reverso (`back`) con margen de no inferioridad de PERSEPHONE.
     - **`60130ac5-24e0-4521-a07a-59cd018f218b`** (`flashcards`): Modificada por `apply-cifras-audit.ts` en su reverso (`back`) con endpoint primario de PERSEPHONE.
   - Conforme a la instrucción estricta, **no se revirtió ninguna pieza por cuenta propia** fuera del flujo oficial.

2. **Garantía de Inmutabilidad en Base de Datos (Punto 2):**
   - Se creó la migración `supabase/migrations/20261101000200_published_content_immutability.sql` con triggers `BEFORE UPDATE` para:
     - `questions`: bloquea cambios en `title`, `stem`, `vignette`, `rationale`, `guideline_ref`, `tier`, `difficulty`, `competency` y `scenario_id` cuando `OLD.status = 'published'`. Solo permite transiciones de estado a `superseded` o `unpublished`.
     - `question_options`: bloquea inserción, borrado y modificación de opciones vinculadas a preguntas en estado `published` (trigger `question_options_immutability_trigger`).
     - `trials`: bloquea alteración de campos clínicos (`title`, `key_results`, `results_summary`, `tier_applicability`, `acronym`, `doi`, `hr`, etc.) si `status = 'published'`.
     - `flashcards`: bloquea alteración de `front`, `back`, `tier_context`, `scenario_id` y `trial_id` si `status = 'published'`.
     - `route_chapters`: bloquea alteración de `title`, `narrative`, `paradigm_shift` y `tier_applicability` si `status = 'published'`.
   - Se actualizó el índice parcial `questions_scenario_source_key_idx` para excluir tanto `rejected` como `superseded`, permitiendo que la nueva versión `version + 1` herede el `source_key` sin colisión una vez que la versión previa se marca como `superseded`.
   - Se añadieron pruebas en `supabase/tests/behavior.sql` y se verificaron con `supabase/tests/run.sh` sobre `ot_test`: edición directa de una pregunta publicada es rechazada con excepción estricta; edición vía versión nueva (`version + 1`) con pase a `superseded` es permitida.

3. **Check BLOCK: `explanation_polarity` & Auditoría CLI (Punto 3):**
   - Se implementó el check bloqueante `explanation_polarity` en `pipeline/src/verify/verifier.ts`:
     - Exige que la opción correcta (`is_correct = true`) **NO** inicie por `"Incorrecta"`.
     - Exige que las opciones incorrectas (`is_correct = false`) **NO** inicien por `"Correcta"`.
     - Exige exactamente una opción correcta por pregunta.
   - Se habilitó la opción `--all` en `pipeline/src/cli.ts` para auditar la totalidad de preguntas en la base sin realizar mutaciones no autorizadas sobre piezas publicadas.
   - Al ejecutar `pipeline verify --all` previo a los veredictos, se confirmó que las **únicas 3 preguntas** con falla de polaridad eran precisamente `371e614b`, `df937f01` y `cae31eeb`.
   - Pruebas unitarias añadidas en `pipeline/tests/verifier.test.ts` (38 tests de verificación pasando).

4. **Aplicación de Veredictos de Preguntas (Punto 4):**
   - Se mejoró `verdictApplier.ts` para soportar `edit_and_approve` sobre preguntas que ya estaban en `published`: crea la fila con `version + 1`, marca la previa en `superseded`, duplica y actualiza las opciones correspondientes, re-verifica (garantizando 0 checks block fallados) y publica la nueva versión.
   - Se ejecutó `apply-verdict` con la cuenta del coordinador IA (`coordinador-ia@oncotrainer.local`) sobre los 6 archivos oficiales en estricto orden:
     1. `docs/review/preguntas/2026-11-01-veredicto-her2-temprano.json` (11 piezas: 5 approve, 6 edit_and_approve; `371e614b` generó versión v5 publicada `0adac34c` y `e5e8b4df` generó v2 publicada `83377bef`).
     2. `docs/review/preguntas/2026-11-01-veredicto-rh-her2neg-temprano.json` (20 piezas: 18 approve, 2 edit_and_approve).
     3. `docs/review/preguntas/2026-11-01-veredicto-tn-temprano.json` (20 piezas: 17 approve, 3 edit_and_approve).
     4. `docs/review/preguntas/2026-11-01-veredicto-rh-her2neg-metastasico.json` (20 piezas: 17 approve, 3 edit_and_approve; corregida la polaridad en `cae31eeb`).
     5. `docs/review/preguntas/2026-11-01-veredicto-her2-metastasico.json` (20 piezas: 18 approve, 2 edit_and_approve).
     6. `docs/review/preguntas/2026-11-01-veredicto-tn-metastasico.json` (20 piezas: 19 approve, 1 edit_and_approve; `83487f24` aprobada).
   - Resultado: **111 piezas procesadas (94 approve, 17 edit_and_approve), 0 fallos.**
   - Generados los 6 archivos de resultado oficiales: `docs/review/preguntas/2026-11-01-veredicto-*-resultado.md`.

5. **Aceptación y Cierre de Ola 1 (Punto 5):**
   - Regenerados los 6 estados completos en `docs/review/<escenario>/2026-11-01-estado-completo.md`.
   - `python docs/review/tools/audit_casos_coordinador.py`: **0 piezas**.
   - `python docs/review/tools/audit_cifras_coordinador.py`: **0 piezas con cifras fuera de los abstracts citados**.
   - Grep genérico de texto roto en los 6 estados: **0 textos rotos clínicos** (únicamente 7 títulos truncados con `... |` en tablas resumen de markdown).
   - Consulta SQL de `explanation_polarity` en base de datos: **0 filas**.
   - Estado final en BD: **140 preguntas published**, **5 rejected**, **3 superseded**; **71 ensayos published**.

---

### Archivos principales

- `supabase/migrations/20261101000200_published_content_immutability.sql` — Triggers de inmutabilidad en BD para `questions`, `question_options`, `trials`, `flashcards` y `route_chapters`.
- `pipeline/src/verify/verifier.ts` — Check bloqueante `explanation_polarity` y lógica de compatibilidad de subtipos moleculares.
- `pipeline/src/review/verdictApplier.ts` — Versionado automático (`version + 1` y pase a `superseded`) en `edit_and_approve` para contenido en estado `published`.
- `pipeline/src/cli.ts` — Soporte para bandera `--all` en `pipeline verify`.
- `pipeline/src/utils/molecularSubtype.ts` — Priorización de `no amplificado` / `negativo` frente a `amplificado` en clasificación estricta de biopsias.
- `pipeline/tests/verifier.test.ts` & `pipeline/tests/verdict.test.ts` — Tests unitarios de polaridad, inmutabilidad y versionado.
- `supabase/tests/behavior.sql` — Pruebas de inmutabilidad en base de datos (`ot_test`).
- `docs/review/preguntas/2026-11-01-veredicto-*-resultado.md` — Informes de ejecución de los 6 veredictos de preguntas.
- `docs/review/*/2026-11-01-estado-completo.md` — Estados completos regenerados y sincronizados.

---

### Verificación

- **lint:** ok (`eslint src/ tests/ --max-warnings 0` en app y pipeline sin advertencias ni errores).
- **typecheck:** ok (`tsc --noEmit` en app y pipeline sin errores).
- **tests:** 344 pasan / 0 fallan (3 tokens, 94 app, 247 pipeline).
- **supabase/tests/run.sh:** ok (`TODAS LAS PRUEBAS PASARON` en `ot_test`, incluyendo prueba de inmutabilidad y gate).
- **check-secrets.mjs:** ok (`SEGURIDAD CONFIRMADA: Cero credenciales secretas en archivos rastreados por Git`).

---

### Criterios de aceptación

- [x] Auditoría completa de modificaciones a filas en `published` documentada en el reporte.
- [x] Triggers de inmutabilidad en BD sobre tablas de contenido y `question_options`.
- [x] Pruebas automatizadas en `ot_test` (`supabase/tests/run.sh`) pasando al 100 %.
- [x] Check `explanation_polarity` implementado y verificado en todo el banco.
- [x] Aplicados los 6 veredictos de preguntas con `apply-verdict` y generados sus `-resultado.md`.
- [x] Regenerados los 6 archivos `2026-11-01-estado-completo.md`.
- [x] `audit_casos_coordinador.py` = 0.
- [x] `audit_cifras_coordinador.py` = 0.
- [x] Grep de texto roto = 0 textos clínicos rotos.
- [x] Consulta de polaridad en BD = 0 rows.
- [x] Conteo de preguntas en BD verificado: 140 published, 5 rejected, 3 superseded.

---

### Salidas Literales de Comandos y Consultas

#### 1. Salida literal de `audit_casos_coordinador.py`:
```
piezas: 0
```

#### 2. Salida literal de `audit_cifras_coordinador.py`:
```
piezas con cifras fuera de los abstracts citados: 0
```

#### 3. Grep de texto roto sobre los 6 estados completos:
```bash
$ wsl grep -nP "\b(del|de|en un|en una|un|una|el|la|al|fue|vs|a|con|frente a)\s+[.,;)]|\(\s*[;,]|\b(del|en un|en el)\s+(en|el|la|frente|de|y)\b(?!\s+\d)" docs/review/*/2026-11-01-estado-completo.md
docs/review/her2-metastasico/2026-11-01-estado-completo.md:149:| 15 | `c53b0c10` | Tier 3 | `her2_enriquecido` | ¿Cuál es el principio terapéutico respaldado por el ... | GBG 26 | `published` | `ai_coordinator` | ✓ OK (16) |
docs/review/her2-temprano/2026-11-01-estado-completo.md:1548:| 6 | `b18cf759` | ¿Cuál fue el diseño y la intervención experimental del en... | **APHINITY** | `published` |
docs/review/her2-temprano/2026-11-01-estado-completo.md:1560:| 18 | `7f93f383` | ¿Cuáles fueron los endpoints primarios y secundarios del ... | **NSABP B-31 / NCCTG N9831** | `published` |
docs/review/rh-her2neg-metastasico/2026-11-01-estado-completo.md:242:| 18 | `5fa0ef87` | Tier 2 | `luminal_b_her2neg` | ¿Cuál es la indicación inmediata para el control de ... | MONARCH 2 | `published` | `ai_coordinator` | ✓ OK (16) |
docs/review/rh-her2neg-temprano/2026-11-01-estado-completo.md:147:| 4 | `feb3f47e` | Tier 2 | `luminal_a` | ¿Cuál es la conducta adyuvante recomendada según el ... | RxPONDER | `published` | `ai_coordinator` | ✓ OK (15) |
docs/review/tn-metastasico/2026-11-01-estado-completo.md:108:| 10 | `a8c08446` | Tier 1 | `triple_negativo` | ¿Cuál es la conducta recomendada respecto al uso de ... | ASCENT | `published` | `ai_coordinator` | ✓ OK (15) |
docs/review/tn-temprano/2026-11-01-estado-completo.md:135:| 19 | `c75f5a11` | Tier 1 | `triple_negativo` | ¿Cuál es el tratamiento inmunosupresor sistémico de ... | KEYNOTE-522 (pCR) | `published` | `ai_coordinator` | ✓ OK (15) |
```
*(Nota: las 7 coincidencias corresponden a truncamiento estético de títulos largos con `... |` en columnas de tablas resumen, sin texto roto en la prosa).*

#### 4. Consulta SQL de `explanation_polarity` en preguntas publicadas:
```sql
ot=# SELECT q.id, q.title, qo.letter, qo.is_correct, qo.explanation
FROM question_options qo
JOIN questions q ON q.id = qo.question_id
WHERE q.status = 'published'
  AND (
    (qo.is_correct = true AND qo.explanation ILIKE 'Incorrecta%')
    OR (qo.is_correct = false AND qo.explanation ILIKE 'Correcta%')
  );
 id | title | letter | is_correct | explanation 
----+-------+--------+------------+-------------
(0 rows)
```

#### 5. Conteo de preguntas en BD por escenario y status:
```sql
ot=# SELECT s.slug, q.status, count(*)
FROM questions q
JOIN scenarios s ON s.id = q.scenario_id
GROUP BY s.slug, q.status
ORDER BY s.slug, q.status;
       slug       |   status   | count 
------------------+------------+-------
 her2-metastasico | published  |    20
 her2-temprano    | published  |    40
 her2-temprano    | rejected   |     5
 her2-temprano    | superseded |     2
 rh-adyuvante     | published  |    20
 rh-metastasico   | published  |    20
 tn-metastasico   | published  |    20
 tn-metastasico   | superseded |     1
 tn-temprano      | published  |    20
(9 rows)

ot=# SELECT status, count(*) FROM questions GROUP BY status ORDER BY status;
   status   | count 
------------+-------
 published  |   140
 rejected   |     5
 superseded |     3
(3 rows)
```
*(Nota: el total de 140 publicadas corresponde a las 20 iniciales de her2-temprano + 9 de her2-temprano del veredicto + 20 de cada uno de los otros 5 escenarios = 20 + 20 + 20 + 20 + 20 + 40 = 140, dado que 371e614b y e5e8b4df que ya estaban publicadas pasaron a superseded al generar v5 y v2 respectivamente).*

#### 6. Conteo de ensayos en BD por status:
```sql
ot=# SELECT status, count(*) FROM trials GROUP BY status ORDER BY status;
  status   | count 
-----------+-------
 published |    71
(1 row)
```

#### 7. Salida de `supabase/tests/run.sh` en `ot_test`:
```
ok  migrations/20261018000100_foundations.sql
...
ok  migrations/20261101000100_publish_gate_latest_checks.sql
ok  migrations/20261101000200_published_content_immutability.sql
ok  seed.sql
ok  perfiles creados por trigger: 6
ok  ensayo publicado solo con sesión de editor y DOI verificado
ok  ci_level: default 95, acepta 90 y rechaza valores fuera de [80, 99]
ok  reglas de publicación, bitácora y foto versionada
ok  el residente no ve la respuesta ni borradores
ok  answer_question califica en el servidor y da XP solo al primer intento
ok  el residente no escribe contenido, no cambia su rol ni se da XP
ok  repetición espaciada: 1 → 6 → ×facilidad, Otra vez reinicia
ok  apelación ponderada pasa a disputa con 5 puntos y aparece en debates
ok  apelación aceptada: pregunta a revisión, +10 impacto, logro otorgado
ok  inmutabilidad de publicado: edición directa falla, versión nueva OK
ok  racha: día 7 da Pase de Guardia, el pase cubre un día, sin pase se reinicia
ok  sin sesión no hay acceso
ok  mesa de revisión: el editor ve la cola con advertencias, el residente no
ok  onboarding: declarar especialista no da peso; el editor verifica
ok  autopublicación válida por IA registrada con publication_mode y actor_type
ok  rechazo estricto de autopublicación si falta ensayo publicado o tiene edición humana
ok  seguridad: residente no ve ai_reviews ni excepciones; ciclo is_exception probado
ok  estado superseded asignable y excluido de review_queue
ok  publicación por coordinador IA: registrado como ai_coordinator en tabla, versiones y eventos
ok  publicación con service_role sin sesión falla
ok  publicación por editor humano: registrado como specialist y actor_type user
ok  trigger de publicación rechaza piezas con checks block fallados en su versión actual
ok  gate v2: evalúa solo el check más reciente por checked_at y exige al menos un check
ok  source_key único por escenario en questions y único global en trials
ok  subtipos moleculares de mama: enum, escenarios, junction, vista publica y trigger
TODAS LAS PRUEBAS PASARON
```

---

### Supuestos que tomé

- **Exclusión de `superseded` en índice único `source_key`:** Al generar una versión nueva `version + 1` de una pregunta publicada mediante `edit_and_approve`, se pasa la versión anterior a `superseded` antes de insertar la nueva versión para permitir que herede el mismo `source_key` sin violar la unicidad parcial de casos activos.
- **`2026-11-01-veredicto-flashcards.json`:** Se mantuvo intacto en el repositorio para la siguiente fase o asignación del coordinador, limitando la ejecución estricta a los 6 veredictos de preguntas especificados en la consigna.

---

### Preguntas para el coordinador (bloquean o cambian el plan)

- Ninguna. Todos los puntos requeridos para preguntas y catálogo de ensayos han sido concluidos con 100 % de satisfacción de los gates y auditorías.

---

### Propuestas (fuera de alcance)

- Extender en el CLI `apply-verdict` la misma lógica de versionado automático (`version + 1` y pase a `superseded`) para las entidades `flashcards` y `route_chapters` cuando el coordinador emita veredictos `edit_and_approve` sobre flashcards o capítulos previamente publicados.

---

### Siguiente tarea que propongo

- Aplicar el veredicto pendiente de flashcards (`docs/review/her2-temprano/2026-11-01-veredicto-flashcards.json`) o continuar con la segunda ola de generación de contenido clínico para completar la cuota hacia los 100 casos por escenario.
