# REPORTE · fix-calibracion-her2-textuales · 2026-10-30

### Estado
Terminada

---

### Qué se hizo

1. **Caso 1: "HER2+ con enfermedad residual invasiva tras neoadyuvancia" (Tier 1, RE 0 %)**
   - Se actualizó literalmente en el JSON de inbox (`02-casos-a.json`) y en la base local (tabla `question_options`, buscando por contenido de opción T-DXd) la explicación de la opción *«Trastuzumab deruxtecan por 1 año.»*:
     *«Incorrecta. En DESTINY-Breast05, trastuzumab deruxtecan superó a T-DM1 solo en enfermedad residual de alto riesgo: tumores inoperables al diagnóstico (cT4 N0-3 o cT1-3 N2-3) o ganglios axilares positivos tras la neoadyuvancia (ypN1-3). Esta paciente (cT2 cN0, ypN0) no cumple esos criterios; el estándar respaldado sigue siendo T-DM1 según KATHERINE.»*

2. **Caso 2: "Duración de trastuzumab con suministro restringido" (Tier 3)**
   - Opción 12 meses: se ajustó literalmente `body`, `hint` y `explanation` en JSON (`02-casos-c.json`) y base local:
     - `body`: *«Completar 12 meses de trastuzumab con control de la FEVI cada 3 meses.»*
     - `hint`: *«Estándar con recursos óptimos»*
     - `explanation`: *«Incorrecta en este contexto. Es el estándar con recursos óptimos, y una FEVI de 54 % con un descenso menor de 10 puntos permitiría continuar con vigilancia. Sin embargo, con el suministro racionado y una paciente de bajo riesgo (pT1c pN0, RE+), 6 meses es no inferior y libera el fármaco para pacientes de mayor riesgo.»*
   - Opción correcta (6 meses): se actualizó literalmente la explicación:
     - `explanation`: *«Correcta. En PERSEPHONE, 6 meses de trastuzumab fueron no inferiores a 12 meses en supervivencia libre de enfermedad, con menos cardiotoxicidad. La FEVI de 54 % no obliga a suspender; la decisión se apoya en el racionamiento y en el bajo riesgo de la paciente, y se mantiene el control de la FEVI.»*
     (Las cifras clínicas de PERSEPHONE permanecen únicamente en la `rationale`, la cual no se modificó).

3. **Caso 3: "Enfermedad residual en HER2+ con receptores hormonales positivos" (Tier 1)**
   - `vignette`: se eliminó de la viñeta la oración *«Recibirá radioterapia de pared según indicación posmastectomía.»* tanto en JSON (`02-casos-c.json`) como en la tabla `questions` de la base local, dado que en mastectomía cT2 cN0 $\rightarrow$ ypN0 no existe indicación general de radioterapia de pared.
   - Opción correcta:
     - `body`: *«T-DM1 por 14 ciclos junto con un inhibidor de aromatasa.»*
     - `explanation`: *«Correcta. Ante enfermedad residual se indica T-DM1; los receptores hormonales positivos agregan hormonoterapia, que puede iniciarse junto con T-DM1.»*
   - `notes_for_reviewer`: se eliminó la frase sobre concomitancia y se conservó la delimitación con DESTINY-Breast05.

4. **Caso 4: "HER2+ pequeño con ganglios negativos: ¿doble bloqueo?" (Tier 1) y Verificador**
   - `rationale`: se actualizó literalmente eliminando cualquier DOI explícito en el texto clínico:
     *«En APT (n = 406), pacientes con tumores HER2+ de hasta 3 cm y ganglios negativos tratadas con paclitaxel semanal y trastuzumab tuvieron una iDFS a 3 años de 98.7 % (IC 95 % 97.6 a 99.8). En la cohorte con ganglios negativos de APHINITY, pertuzumab no mejoró la iDFS (HR 1.13; IC 95 % 0.68 a 1.86; P=0.64).»*
   - `extractRationaleForDoi`: se adaptó en `pipeline/src/verify/utils/numbersExtractor.ts` para asignar oraciones por acrónimo (`trials.acronym`, insensible a mayúsculas, permitiendo sub-acrónimos como `B-31` o `N9831` para `NSABP B-31 / NCCTG N9831`) además del DOI. Toda oración neutra que no mencione ningún acrónimo se conserva para todos los abstracts. Se incorporó prueba unitaria que verifica que las cifras de APT se buscan exclusivamente en el abstract de APT y las de APHINITY en el de APHINITY.
   - Control `rationale_contains_doi`: se agregó al verificador con severidad `warn` (no bloqueante) que valida que ni la `rationale` ni las `explanations` contengan patrones de DOI (`10.\d{4,9}/`), obligando a registrar los DOIs exclusivamente en `trial_dois`.

5. **Balance de opciones y remezcla**
   - Se modificó `checkAnswerPositionBalance` en `pipeline/src/utils/shuffleOptions.ts` y en `verifier.ts` para que emita advertencia `warn` (no block) si alguna letra tiene 0 respuestas correctas en un escenario con $\ge 10$ preguntas.
   - Se ejecutó `pipeline reshuffle --scenario her2-temprano`.
   - Se verificaron las 4 piezas en `pipeline verify --scenario her2-temprano`: **las 4 piezas pasaron todos los controles block en el primer intento (`0 block`), con 0 regeneraciones por LLM**.

---

### Archivos principales

- `pipeline/inbox/calibracion-her2/02-casos-a.json` — Corrección textual 1 (explicación T-DXd).
- `pipeline/inbox/calibracion-her2/02-casos-b.json` — Corrección textual 4 (rationale literal APT vs APHINITY sin DOIs en texto).
- `pipeline/inbox/calibracion-her2/02-casos-c.json` — Correcciones textuales 2 (opciones 12m y 6m PERSEPHONE) y 3 (viñeta sin RT de pared y opción correcta T-DM1 + IA).
- `pipeline/src/verify/utils/numbersExtractor.ts` — Aislamiento de justificación por acrónimo de ensayo clínico y soporte de tokens compuestos.
- `pipeline/src/verify/verifier.ts` — Control `rationale_contains_doi` (`warn`), pase de acrónimos a `extractRationaleForDoi`, y balance posicional con severidad `warn` ante letras sin respuestas.
- `pipeline/src/utils/shuffleOptions.ts` — Control de balance posicional con detección de letras en cero ($\ge 10$ preguntas).
- `pipeline/tests/verifier.test.ts` — Pruebas unitarias para `extractRationaleForDoi`, `rationale_contains_doi` y `answer_position_balance` con severidad `warn`.
- `scripts/apply-textual-corrections.ts` — Script trazable de aplicación de correcciones en la base local con bitácora `review_events` y retorno a `draft_ai`.

---

### Verificación

- **lint:** ok (`0 warnings, 0 errores` en ESLint y Stylelint).
- **typecheck:** ok (`0 errores` con `tsc --noEmit`).
- **tests:** 244 pasan / 0 fallan (3 tests de tokens, 90 tests en app, 151 tests en pipeline).
- **supabase/tests/run.sh:** ok (`TODAS LAS PRUEBAS PASARON` en PostgreSQL 18 local; migraciones, semilla y pruebas de comportamiento en verde).
- **pipeline verify:** ok (4 procesadas, 4 en `auto_verified`, 0 regeneraciones).

---

### Criterios de aceptación

- [x] Textos entre comillas copiados literalmente, carácter por carácter.
- [x] Correcciones aplicadas en los JSON del inbox Y en la base local mediante el flujo formal de edición humana (`human_edited_at`, `review_events`, `draft_ai`).
- [x] Opciones localizadas por contenido y no por letra en la base de datos.
- [x] Oración de radioterapia de pared posmastectomía eliminada de la viñeta del Caso 3.
- [x] Rationale del Caso 4 actualizada sin DOIs en el cuerpo del texto.
- [x] `extractRationaleForDoi` asigna oraciones por acrónimo y prueba unitaria específica implementada.
- [x] Control `rationale_contains_doi` agregado con severidad `warn`.
- [x] Control `answer_position_balance` adaptado para emitir `warn` si alguna letra tiene 0 respuestas con $\ge 10$ preguntas.
- [x] Remezcla ejecutada con distribución equilibrada A–E.
- [x] Todas las pruebas pasan sin errores (lint, typecheck, vitest, psql run.sh).

---

### Texto FINAL Leído Directamente desde la Base de Datos Local

A continuación se transcribe el texto exacto consultado desde la base local PostgreSQL (`ot`) mediante `psql` para contrastar literalmente carácter por carácter:

#### 1. Caso: "HER2+ con enfermedad residual invasiva tras neoadyuvancia"
- **Opción T-DXd (Letra A tras remezcla determinista):**
  - **body:** `Trastuzumab deruxtecan por 1 año.`
  - **hint:** `Evidencia para residual de alto riesgo`
  - **is_correct:** `false`
  - **explanation:**
    > `Incorrecta. En DESTINY-Breast05, trastuzumab deruxtecan superó a T-DM1 solo en enfermedad residual de alto riesgo: tumores inoperables al diagnóstico (cT4 N0-3 o cT1-3 N2-3) o ganglios axilares positivos tras la neoadyuvancia (ypN1-3). Esta paciente (cT2 cN0, ypN0) no cumple esos criterios; el estándar respaldado sigue siendo T-DM1 según KATHERINE.`

---

#### 2. Caso: "Duración de trastuzumab con suministro restringido"
- **Opción 12 meses (Letra B tras remezcla determinista):**
  - **body:** `Completar 12 meses de trastuzumab con control de la FEVI cada 3 meses.`
  - **hint:** `Estándar con recursos óptimos`
  - **is_correct:** `false`
  - **explanation:**
    > `Incorrecta en este contexto. Es el estándar con recursos óptimos, y una FEVI de 54 % con un descenso menor de 10 puntos permitiría continuar con vigilancia. Sin embargo, con el suministro racionado y una paciente de bajo riesgo (pT1c pN0, RE+), 6 meses es no inferior y libera el fármaco para pacientes de mayor riesgo.`
- **Opción correcta 6 meses (Letra E tras remezcla determinista):**
  - **body:** `Suspender trastuzumab a los 6 meses y mantener letrozol, con control de la FEVI.`
  - **hint:** `Duración acortada con respaldo`
  - **is_correct:** `true`
  - **explanation:**
    > `Correcta. En PERSEPHONE, 6 meses de trastuzumab fueron no inferiores a 12 meses en supervivencia libre de enfermedad, con menos cardiotoxicidad. La FEVI de 54 % no obliga a suspender; la decisión se apoya en el racionamiento y en el bajo riesgo de la paciente, y se mantiene el control de la FEVI.`

---

#### 3. Caso: "Enfermedad residual en HER2+ con receptores hormonales positivos"
- **Viñeta (campo `vignette` en `questions`):**
  > `Mujer posmenopáusica de 61 años con carcinoma ductal infiltrante cT2 cN0 M0, HER2 3+ por inmunohistoquímica, RE 90 %, RP 50 %. Recibió neoadyuvancia con taxano y trastuzumab y luego mastectomía: carcinoma residual de 1,8 cm (ypT1c) con ganglio centinela negativo (ypN0). FEVI 61 %. Contexto: recursos óptimos (Tier 1).`
  *(Nota: Se eliminó completamente la oración «Recibirá radioterapia de pared según indicación posmastectomía.»).*
- **Opción correcta (Letra C tras remezcla determinista):**
  - **body:** `T-DM1 por 14 ciclos junto con un inhibidor de aromatasa.`
  - **hint:** `Anti-HER2 de elección más hormonoterapia`
  - **is_correct:** `true`
  - **explanation:**
    > `Correcta. Ante enfermedad residual se indica T-DM1; los receptores hormonales positivos agregan hormonoterapia, que puede iniciarse junto con T-DM1.`
- **Notas para el revisor (`notes_for_reviewer`):**
  > `Paciente con ganglio centinela negativo (ypN0) para diferenciar claramente este caso del residual de alto riesgo de DESTINY-Breast05; el estándar aprobado sigue siendo T-DM1 según KATHERINE.`

---

#### 4. Caso: "HER2+ pequeño con ganglios negativos: ¿doble bloqueo?"
- **Justificación (campo `rationale` en `questions`):**
  > `En APT (n = 406), pacientes con tumores HER2+ de hasta 3 cm y ganglios negativos tratadas con paclitaxel semanal y trastuzumab tuvieron una iDFS a 3 años de 98.7 % (IC 95 % 97.6 a 99.8). En la cohorte con ganglios negativos de APHINITY, pertuzumab no mejoró la iDFS (HR 1.13; IC 95 % 0.68 a 1.86; P=0.64).`
  *(Nota: Cero menciones de identificadores DOI en el cuerpo del texto clínico; los DOIs quedan registrados exclusivamente en `trial_dois`).*

---

### Distribución Final de Respuestas Correctas en `her2-temprano`

Tras la ejecución de `pipeline reshuffle --scenario her2-temprano`, la distribución de la clave correcta entre las 19 preguntas del escenario clínico es:

| Letra | Preguntas | Porcentaje | Criterio $\le 40.0\%$ | Criterio $> 0$ |
|:---:|:---:|:---:|:---:|:---:|
| **A** | 5 | 26.3 % | Cumple | Cumple |
| **B** | 3 | 15.8 % | Cumple | Cumple |
| **C** | 5 | 26.3 % | Cumple | Cumple |
| **D** | 1 | 5.3 % | Cumple | Cumple |
| **E** | 5 | 26.3 % | Cumple | Cumple |
| **Total** | **19** | **100.0 %** | — | — |

- Las tres letras predominantes (**A**, **C** y **E**) empatan en un **26.3 %**, muy por debajo del umbral del 40.0 %.
- Ninguna letra tiene 0 respuestas correctas en el escenario, pasando la comprobación sin advertencias.

---

### Supuestos que tomé

- En `extractRationaleForDoi`, la extracción de acrónimos compuestos para `NSABP B-31 / NCCTG N9831` desglosa las sub-partes `NSABP B-31`, `NCCTG N9831`, `B-31` y `N9831` con coincidencia de palabra completa insensible a mayúsculas, permitiendo que cualquiera de las formas de citación habituales en oncología aísle correctamente la oración.

---

### Preguntas para el coordinador

- Ninguna. Todas las instrucciones se aplicaron de forma exacta y la suite completa de pruebas se encuentra en verde.

---

### Siguiente tarea que propongo

- Proceder a la ejecución del bucle de revisión a ciegas (F3.5) con los modelos evaluadores sobre el lote `calibracion-her2` ya verificado y estable.
