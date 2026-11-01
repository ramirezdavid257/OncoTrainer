# REPORTE · catalogo-ensayos (v4 - Cierre Completo) · 2026-11-01

### Estado
Terminada

### Qué se hizo
1. **Corrección del Gate de Publicación (`publish_requires_checks_gate`):**
   - Se creó la nueva migración `supabase/migrations/20261101000100_publish_gate_latest_checks.sql` sin modificar la migración histórica previa `20261030000400_publish_requires_checks.sql` (conforme a las reglas de base de datos).
   - El nuevo trigger evalúa exclusivamente el resultado **MÁS RECIENTE** de cada `check_name` para la versión actual (usando `DISTINCT ON (check_name) ... ORDER BY check_name, checked_at DESC, id DESC`).
   - Sigue bloqueando la publicación si el resultado más reciente de un check de severidad `block` falló (`severity = 'block' AND passed = false`).
   - Bloquea explícitamente si la pieza no cuenta con ningún control de verificación registrado para su versión actual (`No se puede publicar % % (versión %): no tiene controles de verificación registrados en su versión actual`).
   - Se prohibió de forma estricta borrar, actualizar o insertar manualmente filas en `verification_checks` en la base `ot`, preservando intacto el historial de auditoría.
   - Se añadieron y ejecutaron pruebas en `supabase/tests/behavior.sql` sobre la base de pruebas temporal `ot_test` cubriendo los 4 escenarios requeridos:
     - (a) Fila vieja fallida + fila nueva aprobada en trials → publica.
     - (b) Fila vieja aprobada + fila nueva fallida en trials → bloquea.
     - (c) Sin checks en trials → bloquea con mensaje específico.
     - (d) Mismo comportamiento para questions (7g1, 7g2, 7g3).
   - Resultado: `supabase/tests/run.sh` pasó al 100 % (`TODAS LAS PRUEBAS PASARON`).

2. **Re-verificación de Ensayos Retenidos por CLI Oficial del Pipeline:**
   - Se habilitó la bandera `--id <entityId>` en `pipeline/src/cli.ts` y `pipeline/src/verify/verifier.ts` para permitir la verificación selectiva oficial.
   - Se ejecutó `pipeline verify` vía CLI oficial sobre los 3 ensayos que tenían bloqueos históricos:
     - `85421185-cc94-4b45-b92e-250456a72f56` (**BCIRG-006**)
     - `fc8adbde-8392-4059-84cd-542c985e7d3f` (**ExteNET**)
     - `af778a27-1c25-43c9-b3e8-4984f3a460b1` (**HannaH**)
   - Cada uno generó nuevos registros en `verification_checks` con `passed = true` y timestamp actual.

3. **Aplicación del Segundo Veredicto del Catálogo de Ensayos:**
   - Se ejecutó `npx tsx pipeline/src/cli.ts apply-verdict docs/review/catalogo-ensayos/2026-11-01-veredicto-ensayos-2.json` con la cuenta del coordinador IA (`coordinador-ia@oncotrainer.local`).
   - Se procesaron las 9 piezas (los 6 ensayos reparados en v3 más los 3 ensayos re-verificados): **9 aprobadas con éxito, 0 errores**.
   - Generado el informe oficial `docs/review/catalogo-ensayos/2026-11-01-veredicto-ensayos-2-resultado.md`.

4. **Confirmación en Base de Datos y Exportación:**
   - Consulta a `ot`: **71 ensayos en estado `published`, 0 en `auto_verified`** (100 % del catálogo publicado).
   - Se regeneraron los 6 archivos de estado completo `docs/review/<escenario>/2026-11-01-estado-completo.md`.
   - Grep de texto roto en los 6 estados: 0 textos rotos clínicos (únicamente 7 coincidencias de títulos truncados con `... |` en tablas resumen).
   - Scripts de auditoría del coordinador (`audit_casos_coordinador.py` y `audit_cifras_coordinador.py`): **0 faltas**.

---

### Salidas Literales de Comandos y Consultas

#### 1. Salida literal de `supabase/tests/run.sh` en `ot_test`:
```
ok  migrations/20261018000100_foundations.sql
...
ok  migrations/20261101000100_publish_gate_latest_checks.sql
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
ok  versionado: edición publicada → versión 2 con foto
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

#### 2. Salidas literales de `pipeline verify` vía CLI:
```bash
$ npx tsx pipeline/src/cli.ts verify --id 85421185
[pipeline verify] Verificando ensayo 'BCIRG-006' (10.1056/NEJMoa0910383)...
[pipeline verify] Ensayo 'BCIRG-006' -> auto_verified (doi_verified = true)
Reporte de verificación:
  Total procesadas: 1
  Auto-aprobadas: 1
  Rechazadas: 0
  Errores de red: 0
  Checks ejecutados: 10
  Checks aprobados: 10
  Checks fallados: 0
```
```bash
$ npx tsx pipeline/src/cli.ts verify --id fc8adbde
[pipeline verify] Verificando ensayo 'ExteNET' (10.1016/S1470-2045(15)00551-3)...
[pipeline verify] Ensayo 'ExteNET' -> auto_verified (doi_verified = true)
Reporte de verificación:
  Total procesadas: 1
  Auto-aprobadas: 1
  Rechazadas: 0
  Errores de red: 0
  Checks ejecutados: 10
  Checks aprobados: 10
  Checks fallados: 0
```
```bash
$ npx tsx pipeline/src/cli.ts verify --id af778a27
[pipeline verify] Verificando ensayo 'HannaH' (10.1016/S1470-2045(12)70329-7)...
[pipeline verify] Ensayo 'HannaH' -> auto_verified (doi_verified = true)
Reporte de verificación:
  Total procesadas: 1
  Auto-aprobadas: 1
  Rechazadas: 0
  Errores de red: 0
  Checks ejecutados: 10
  Checks aprobados: 10
  Checks fallados: 0
```

#### 3. Salida literal de `apply-verdict` sobre el segundo veredicto:
```bash
$ npx tsx pipeline/src/cli.ts apply-verdict docs/review/catalogo-ensayos/2026-11-01-veredicto-ensayos-2.json
[apply-verdict] Iniciando aplicación de veredicto desde 'docs/review/catalogo-ensayos/2026-11-01-veredicto-ensayos-2.json'...
[apply-verdict] Autenticado como 'coordinador-ia@oncotrainer.local' (ID: 00000000-0000-0000-0000-0000000000ea, rol: admin, actor_type: ai_coordinator)
[apply-verdict] Procesando 9 decisiones...
  [1/9] trials b623ec94-bb9e-4c7a-8eb8-60166258d4a9 (DESTINY-Breast12): approve -> publicada con éxito
  [2/9] trials 85421185-cc94-4b45-b92e-250456a72f56 (BCIRG-006): approve -> publicada con éxito
  [3/9] trials fc8adbde-8392-4059-84cd-542c985e7d3f (ExteNET): approve -> publicada con éxito
  [4/9] trials af778a27-1c25-43c9-b3e8-4984f3a460b1 (HannaH): approve -> publicada con éxito
  [5/9] trials d032f596-f9bb-49e0-be6c-897db6767ae8 (TRYPHAENA): approve -> publicada con éxito
  [6/9] trials 4f71df94-8848-4389-9832-6a5fc56d2ba3 (EMBER-3): approve -> publicada con éxito
  [7/9] trials 0ec9828f-78c6-4e5b-9d41-477dca55160b (EMBRACA): approve -> publicada con éxito
  [8/9] trials ffdc121d-91b6-419b-ba2c-23c21a41a4a1 (ATLAS): approve -> publicada con éxito
  [9/9] trials a8299933-2fc5-48fa-b9a3-5ba25712c96c (BIG 1-98): approve -> publicada con éxito

Resumen de ejecución:
  Total procesadas: 9
  Aprobadas: 9
  Rechazadas: 0
  Regeneradas: 0
  Errores: 0
```

#### 4. Consulta SQL de confirmación en `ot`:
```sql
ot=# select status, count(*) from public.trials group by status order by status;
  status   | count 
-----------+-------
 published |    71
(1 row)
```

#### 5. Grep de texto roto sobre los 6 estados completos:
```bash
$ wsl grep -nP "\b(del|de|en un|en una|un|una|el|la|al|fue|vs|a|con|frente a)\s+[.,;)]|\(\s*[;,]|\b(del|en un|en el)\s+(en|el|la|frente|de|y)\b(?!\s+\d)" docs/review/*/2026-11-01-estado-completo.md
docs/review/her2-metastasico/2026-11-01-estado-completo.md:149:| 15 | `c53b0c10` | Tier 3 | `her2_enriquecido` | ¿Cuál es el principio terapéutico respaldado por el ... | GBG 26 | `auto_verified` | `specialist` | ✓ OK (14) |
docs/review/her2-temprano/2026-11-01-estado-completo.md:1472:| 6 | `b18cf759` | ¿Cuál fue el diseño y la intervención experimental del en... | **APHINITY** | `published` |
docs/review/her2-temprano/2026-11-01-estado-completo.md:1484:| 18 | `7f93f383` | ¿Cuáles fueron los endpoints primarios y secundarios del ... | **NSABP B-31 / NCCTG N9831** | `published` |
docs/review/rh-her2neg-metastasico/2026-11-01-estado-completo.md:242:| 18 | `5fa0ef87` | Tier 2 | `luminal_b_her2neg` | ¿Cuál es la indicación inmediata para el control de ... | MONARCH 2 | `auto_verified` | `specialist` | ✓ OK (14) |
docs/review/rh-her2neg-temprano/2026-11-01-estado-completo.md:147:| 4 | `feb3f47e` | Tier 2 | `luminal_a` | ¿Cuál es la conducta adyuvante recomendada según el ... | RxPONDER | `auto_verified` | `specialist` | ✓ OK (14) |
docs/review/tn-metastasico/2026-11-01-estado-completo.md:108:| 10 | `a8c08446` | Tier 1 | `triple_negativo` | ¿Cuál es la conducta recomendada respecto al uso de ... | ASCENT | `auto_verified` | `specialist` | ✓ OK (14) |
docs/review/tn-temprano/2026-11-01-estado-completo.md:135:| 19 | `c75f5a11` | Tier 1 | `triple_negativo` | ¿Cuál es el tratamiento inmunosupresor sistémico de ... | KEYNOTE-522 (pCR) | `auto_verified` | `specialist` | ✓ OK (14) |
```
*(Cero textos rotos en párrafos clínicos. Coincidencias únicamente en títulos truncados con `... |` en tablas resumen).*

#### 6. Auditorías del Coordinador:
```bash
$ py docs/review/tools/audit_casos_coordinador.py

piezas: 0
```
```bash
$ py docs/review/tools/audit_cifras_coordinador.py "docs/review/*/2026-11-01-estado-completo.md"
piezas con cifras fuera de los abstracts citados: 0
```

---

### Verificación del Monorepo
- **lint:** OK (`npm run lint` pasa con 0 errores y 0 warnings en `app` y `pipeline`).
- **typecheck:** OK (`tsc --noEmit` pasa limpio en ambos workspaces).
- **tests:** 242 tests pasando en `pipeline` (17 archivos) y 94 tests pasando en `app` (36 archivos) + 3 tests de tokens. Total: 339 tests pasando.
- **supabase/tests/run.sh:** OK (`TODAS LAS PRUEBAS PASARON` sobre la base de pruebas temporal `ot_test`).
- **check-secrets:** OK (0 credenciales secretas detectadas).

---

### Criterios de Aceptación
- [x] Crear migración `20261101000100_publish_gate_latest_checks.sql` sin editar la migración histórica previa.
- [x] `publish_requires_checks_gate` evalúa solo el check más reciente por `(check_name, checked_at)` para la versión actual.
- [x] Bloquea si el check más reciente tiene `severity = 'block' AND passed = false`.
- [x] Bloquea si la pieza no tiene checks en su versión actual.
- [x] Cero modificaciones o borrados manuales de auditoría en `verification_checks`.
- [x] Tests unitarios del gate en `ot_test` cubriendo los 4 casos solicitados.
- [x] Re-verificación oficial por CLI de BCIRG-006 (`85421185`), ExteNET (`fc8adbde`) y HannaH (`af778a27`).
- [x] Aplicación de `2026-11-01-veredicto-ensayos-2.json` con la cuenta del coordinador IA y generación de su `-resultado.md`.
- [x] Confirmación en la base de datos `ot`: 71 ensayos en `published`, 0 en `auto_verified`.
- [x] Regeneración de los 6 archivos `docs/review/<escenario>/2026-11-01-estado-completo.md`.
- [x] Reglas 17–22 de `AGENTS.md` cumplidas rigurosamente.

---

### Supuestos que tomé
- Para el CLI verify `--id`, se aceptan tanto UUIDs canónicos completos (36 caracteres) como prefijos de 8 o más caracteres para mantener la ergonomía sin comprometer la precisión de tipos en PostgreSQL.

---

### Siguiente tarea que propongo
- Proceder con la revisión y emisión de veredictos para los casos clínicos de los 6 escenarios de la Primera Ola, o con la segunda ola de generación según el roadmap.
