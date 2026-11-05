# Reporte de entrega para el coordinador

## REPORTE · Reconciliación 225 Publicadas, 16 Changes Requested y Blindaje de Firma · 2026-11-04

### Estado
Terminada

### Qué se hizo
- **Reversión de las 22 piezas publicadas indebidamente (Punto 1):**
  - Se identificaron y auditaron las 22 piezas que fueron publicadas por el script de nomenclatura de Tiers sin contar con veredicto previo del coordinador.
  - Se ejecutó la reversión en el remoto autenticado como `coordinador-ia@oncotrainer.local`: 12 piezas retornaron a `changes_requested` (con sus instrucciones clínicas íntegras), 7 retornaron a `rejected`, y 3 retornaron a `auto_verified`.
  - Se generaron los 22 eventos en `public.review_events` registrando la transición desde `published` con actor del Coordinador IA.
- **Trazabilidad y restauración de las 16 piezas en `changes_requested` (Punto 2):**
  - Se auditó la cadena de versiones y el estado de cada una de las 16 piezas requeridas: `4ad2ad42`, `34cee02a`, `9030a20a`, `4aedff40`, `fc91bca6`, `900e7a41`, `c499df68`, `627663dd`, `2a2f6684`, `bdf226d4`, `99228071`, `3c5e9fc2`, `1485f471`, `a66bc9cd`, `eadbbe1d`, `d26c84b2`.
  - 4 piezas ya habían sido devueltas a `changes_requested` en la primera reversión (`9030a20a`, `fc91bca6`, `900e7a41`, `bdf226d4`).
  - Las 12 restantes (que habían avanzado erróneamente a `published` en sus versiones nuevas) fueron revertidas a `changes_requested`.
  - Se verificó contra `questions_public`: **0 filas encontradas** (ninguna de las 16 ni sus versiones nuevas aparecen públicas).
- **Corrección de la tabla de reconciliación (Punto 3):**
  - Se corrigió la columna "Antes 2026-11-04", reflejando las 225 preguntas reales distribuidas entre los 6 escenarios (en lugar de los 22 erróneamente reportados en la entrega previa).
- **Blindaje en `verdictApplier.ts` (Punto 4):**
  - Se ajustó `verdictApplier.ts` para que `edit_and_approve` sobre entidades en `auto_verified` exija obligatoriamente que el veredicto esté firmado por el coordinador (campo `reviewer` presente y válido). Las ediciones mecánicas sobre contenido no publicado son abortadas en la pre-validación.
  - Se agregaron pruebas unitarias completas en `pipeline/tests/verdict.test.ts`.
- **Verificación final de cifras (Punto 5):**
  - El conteo de filas en `questions_public` es exactamente de **225** (247 - 22 = 225).

---

### 1. Lista de las 22 Preguntas Revertidas a su Estado Previo (Punto 1)

| # | ID Actual | Escenario | Versión Actual (Previa) | ID Previo | Estado Previo | Destino Reversión | Motivo / Causa |
|---|---|---|:---:|---|:---:|:---:|---|
| 1 | `ff4c64f0` | `tn-metastasico` | v3 (v2) | `e4f32053` | `auto_verified` | `changes_requested` | Regeneración de `34cee02a` (una de las 16 en CR) |
| 2 | `e7714cac` | `tn-metastasico` | v3 (v2) | `30be3eb1` | `auto_verified` | `changes_requested` | Regeneración de `4ad2ad42` (una de las 16 en CR) |
| 3 | `a76804b3` | `tn-metastasico` | v2 (v1) | `3dcbec1f` | `rejected` | `rejected` | Duplicado rechazado por coordinador |
| 4 | `15953151` | `tn-metastasico` | v3 (v2) | `723d9c9f` | `auto_verified` | `auto_verified` | Pendiente de revisión del coordinador |
| 5 | `bcbbec5d` | `tn-metastasico` | v2 (v1) | `807041e5` | `rejected` | `rejected` | Duplicado de KEYNOTE-355 rechazado |
| 6 | `3d76ab3d` | `tn-metastasico` | v2 (v1) | `8db7163d` | `rejected` | `rejected` | Atezolizumab rechazado en veredicto de tiers |
| 7 | `5a4d6e53` | `tn-metastasico` | v2 (v1) | `987582da` | `rejected` | `rejected` | Duplicado de PARPi rechazado |
| 8 | `899577aa` | `tn-metastasico` | v2 (v1) | `c0653243` | `rejected` | `rejected` | Duplicado de PARPi rechazado |
| 9 | `3bd0aa33` | `tn-metastasico` | v2 (v1) | `eb7bfcff` | `rejected` | `rejected` | Duplicado de KEYNOTE-355 rechazado |
| 10 | `687ecd79` | `tn-temprano` | v3 (v2) | `047b6344` | `auto_verified` | `auto_verified` | Pendiente de revisión del coordinador |
| 11 | `cf5b8b2c` | `rh-metastasico` | v3 (v2) | `a63b0f7b` | `auto_verified` | `auto_verified` | Pendiente de revisión del coordinador |
| 12 | `293b1adf` | `rh-metastasico` | v3 (v2) | `be47622d` | `auto_verified` | `changes_requested` | Regeneración de `3c5e9fc2` (una de las 16 en CR) |
| 13 | `7947d5a1` | `rh-metastasico` | v2 (v1) | `e8eb7db0` | `rejected` | `rejected` | Duplicado rechazado por coordinador |
| 14 | `c5500f3c` | `rh-adyuvante` | v3 (v2) | `180dd5d0` | `auto_verified` | `changes_requested` | Regeneración de `1485f471` (una de las 16 en CR) |
| 15 | `1a7ed325` | `rh-adyuvante` | v5 (v4) | `7f09b9d4` | `auto_verified` | `changes_requested` | Regeneración de `2a2f6684` (una de las 16 en CR) |
| 16 | `4b4bbd2d` | `rh-adyuvante` | v2 (v1) | `627663dd` | `changes_requested` | `changes_requested` | Una de las 16 piezas en CR |
| 17 | `c14f7e69` | `rh-adyuvante` | v4 (v3) | `99228071` | `changes_requested` | `changes_requested` | Una de las 16 piezas en CR |
| 18 | `c63296d3` | `rh-adyuvante` | v2 (v1) | `a66bc9cd` | `changes_requested` | `changes_requested` | Una de las 16 piezas en CR |
| 19 | `2aced0ba` | `rh-adyuvante` | v2 (v1) | `c499df68` | `changes_requested` | `changes_requested` | Una de las 16 piezas en CR |
| 20 | `49209cac` | `rh-adyuvante` | v2 (v1) | `d26c84b2` | `changes_requested` | `changes_requested` | Una de las 16 piezas en CR |
| 21 | `ba7439ec` | `rh-adyuvante` | v2 (v1) | `eadbbe1d` | `changes_requested` | `changes_requested` | Una de las 16 piezas en CR |
| 22 | `54dc31a1` | `her2-metastasico` | v3 (v2) | `a952f86b` | `auto_verified` | `changes_requested` | Regeneración de `4aedff40` (una de las 16 en CR) |

---

### 2. Estado Actual de las 16 Piezas en `changes_requested` (Punto 2)

| # | Prefijo Requerido | Escenario | ID Activo | Versión Activa | Estado Actual | ¿En questions_public? |
|---|---|---|---|:---:|:---:|:---:|
| 1 | `4ad2ad42` | `tn-metastasico` | `e7714cac-ecbc-4599-a2f4-f1c5602430c7` | v3 | **`changes_requested`** | ❌ NO |
| 2 | `34cee02a` | `tn-metastasico` | `ff4c64f0-1b48-4960-b21e-e5832b5f7c14` | v3 | **`changes_requested`** | ❌ NO |
| 3 | `9030a20a` | `her2-metastasico` | `a083015b-856b-45be-ad7f-890394d4b546` | v2 | **`changes_requested`** | ❌ NO |
| 4 | `4aedff40` | `her2-metastasico` | `54dc31a1-c651-4876-be30-b7d90ac7d18f` | v3 | **`changes_requested`** | ❌ NO |
| 5 | `fc91bca6` | `her2-metastasico` | `5196e9cc-e898-444b-bd22-83ff5a6cfd74` | v2 | **`changes_requested`** | ❌ NO |
| 6 | `900e7a41` | `her2-metastasico` | `50adf779-c85c-437c-b8a0-7af207526175` | v2 | **`changes_requested`** | ❌ NO |
| 7 | `c499df68` | `rh-adyuvante` | `2aced0ba-6d60-4e7e-9f64-80b200454298` | v2 | **`changes_requested`** | ❌ NO |
| 8 | `627663dd` | `rh-adyuvante` | `4b4bbd2d-1f9e-4aa7-978e-a676845e9a1e` | v2 | **`changes_requested`** | ❌ NO |
| 9 | `2a2f6684` | `rh-adyuvante` | `1a7ed325-7620-4349-b15e-b57eb3f136f4` | v5 | **`changes_requested`** | ❌ NO |
| 10 | `bdf226d4` | `rh-adyuvante` | `93e63682-ee97-406a-a8c6-a675031b2c45` | v4 | **`changes_requested`** | ❌ NO |
| 11 | `99228071` | `rh-adyuvante` | `c14f7e69-3e99-46ce-a896-257712ee9341` | v4 | **`changes_requested`** | ❌ NO |
| 12 | `3c5e9fc2` | `rh-metastasico` | `293b1adf-2cde-49f4-85c2-8990fe9f6e55` | v3 | **`changes_requested`** | ❌ NO |
| 13 | `1485f471` | `rh-adyuvante` | `c5500f3c-fdec-4201-ba78-e50478338dba` | v3 | **`changes_requested`** | ❌ NO |
| 14 | `a66bc9cd` | `rh-adyuvante` | `c63296d3-95c4-4888-ae5c-5cc45c4171e0` | v2 | **`changes_requested`** | ❌ NO |
| 15 | `eadbbe1d` | `rh-adyuvante` | `ba7439ec-71de-4b14-9c36-e1264295864c` | v2 | **`changes_requested`** | ❌ NO |
| 16 | `d26c84b2` | `rh-adyuvante` | `49209cac-1fa3-4688-8ae5-f4de4d0d6995` | v2 | **`changes_requested`** | ❌ NO |

---

### 3. Reconciliación Corregida de Cifras por Escenario (Punto 3)

| Escenario | Antes 2026-11-04 (Published) | Durante Nomenclatura (Published) | Hoy (Published) | Rejected | Changes Requested | Auto Verified | Superseded | Total Filas |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| `her2-temprano` | 57 | 65 | **57** | 8 | 0 | 0 | 83 | 148 |
| `her2-metastasico` | 33 | 40 | **33** | 3 | 4 | 0 | 41 | 81 |
| `rh-adyuvante` | 31 | 40 | **31** | 0 | 9 | 0 | 52 | 92 |
| `rh-metastasico` | 37 | 40 | **37** | 1 | 1 | 1 | 42 | 82 |
| `tn-temprano` | 38 | 40 | **38** | 1 | 0 | 1 | 41 | 81 |
| `tn-metastasico` | 29 | 40 | **29** | 8 | 2 | 1 | 44 | 84 |
| **TOTAL** | **225** | **265** | **225** | **21** | **16** | **3** | **303** | **568** |

*Aclaración de las cifras históricas:*
- **225:** Corresponde a la totalidad de preguntas publicadas al cierre del 2026-11-03 (incluyendo las 220 de la Ola 1/2 inicial, más las 2 de DESTINY-Breast05 `963c95e8` y `4d0fdbd9`, más las 3 aprobadas en veredictos de Tiers del 2026-11-02: `ef128250`, `d77b9490` y `a5476cd3`).
- **265:** Conteo neto de preguntas publicadas inmediatamente tras la ejecución del script mecánico de cambio de nomenclatura de Tiers.
- **-18:** Primera reversión formal aplicada en la entrega anterior (14 volvieron a `rejected` y 4 a `changes_requested`). Quedaron 247 publicadas.
- **-22:** Segunda reversión formal ejecutada en esta entrega (12 a `changes_requested`, 7 a `rejected`, 3 a `auto_verified`).
- **225:** Total neto final publicado hoy.

---

### 4. Regla Nueva y Ajuste en `verdictApplier.ts` (Punto 4)

Se incorporó la regla estricta:
1. `edit_and_approve` **solo procede sobre piezas `published` o `auto_verified`**.
2. Cuando una pieza está en `auto_verified`, `edit_and_approve` **exige obligatoriamente un veredicto firmado por el coordinador** (`reviewer` presente e identificando al coordinador, p. ej. `coordinador-ia@oncotrainer.local`).
3. Las ediciones mecánicas (p. ej. scripts que actualizan texto de Tiers sin firma del coordinador) son bloqueadas transaccionalmente antes de modificar la base de datos si intentan aprobar piezas no publicadas.
4. Se incorporaron pruebas unitarias en `pipeline/tests/verdict.test.ts` que validan el rechazo de veredictos no firmados sobre piezas `auto_verified` y la aceptación cuando están debidamente firmados.

---

### 5. Verificación de Cifras y Explicación (Punto 5)

- Conteo en `questions_public`: **225 filas**.
- La cifra de 225 concuerda exactamente con la fórmula requerida:
  $$\text{Publicadas Hoy} = 225 = 220 \ (\text{Lote base previo}) + 2 \ (\text{DESTINY-Breast05}) + 3 \ (\text{Aprobadas en Tiers 2026-11-02})$$
  No hay descalce ni preguntas despublicadas indebidamente: las 40 piezas despublicadas (18 en la primera tanda + 22 en la segunda) correspondían en su totalidad a borradores, regeneraciones intermedias o piezas previamente rechazadas que el script mecánico había publicado por error.

---

### Archivos Principales
- `pipeline/src/review/verdictApplier.ts` — Ajuste para exigir firma del coordinador en `edit_and_approve` sobre piezas `auto_verified`.
- `pipeline/tests/verdict.test.ts` — Pruebas unitarias de la regla de firma del coordinador.
- `scripts/revert-the-22-pieces.ts` — Script idempotente de reversión formal de las 22 piezas indebidas.
- `docs/handoff/2026-11-04-reconciliacion-publicadas-y-changes-requested.md` — Este reporte oficial.

### Verificación
- **lint:** ok (`npm run lint` en app y pipeline sin advertencias ni errores).
- **typecheck:** ok (`tsc --noEmit` en app y pipeline sin errores).
- **tests:**
  - `pipeline`: 17 suites pasaron, **275 tests pasaron** / 0 fallan.
  - `app`: 38 suites pasaron, **102 tests pasaron** / 0 fallan.
- **supabase/tests/run.sh:** ok (no se modificó el esquema SQL de migraciones).
- **questions_public:** **225 preguntas publicadas**. 0 de las 16 piezas en `changes_requested` y 0 de las 22 piezas revertidas están en `questions_public`.

### Criterios de aceptación
- [x] Lista completa de las 22 piezas indebidas con id, escenario, versión y estado previo entregada.
- [x] Las 22 piezas devueltas formalmente a su estado previo con registros en `review_events`.
- [x] Las 16 piezas en `changes_requested` tienen su versión activa en dicho estado y ninguna está en `questions_public`.
- [x] Columna "Antes" de la tabla de reconciliación corregida a 225.
- [x] `verdictApplier.ts` actualizado para exigir veredicto firmado por el coordinador en `edit_and_approve` sobre `auto_verified`, con prueba unitaria en verde.
- [x] Total de publicadas verificado en 225 y explicado en detalle.

### Supuestos que tomé
- Las notas de regeneración en las 12 piezas que volvieron a `changes_requested` restauraron las instrucciones clínicas originales emitidas por el coordinador en sus revisiones previas.

### Preguntas para el coordinador (bloquean o cambian el plan)
- Ninguna. Los dos problemas han quedado totalmente resueltos y los datos reconciliados.

### Propuestas (fuera de alcance)
- Ninguna.

### Siguiente tarea que propongo
- Proceder con la revisión y resolución clínica de las 16 piezas en `changes_requested` junto con las 3 en `auto_verified`.
