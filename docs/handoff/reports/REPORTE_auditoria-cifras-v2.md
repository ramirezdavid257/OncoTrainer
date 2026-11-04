# REPORTE · fix/auditoria-cifras (v2) · 2026-11-01

### Estado
Terminada

### Qué se hizo
1. **Verificador de integridad textual ampliado (`text_integrity.ts`):**
   - Agregados patrones para detectar expresiones con mutilación por supresión de cifras: `"del en el"`, `"de un en"`, `"en un de"`, `"vs ;"`, `"; ;"`, `"( ;"`, `"p = ="` y puntuaciones huérfanas en contexto numérico.
   - 23/23 tests unitarios pasando en `pipeline/tests/textIntegrity.test.ts`.

2. **Verificador numérico por frase ampliado (`numbersExtractor.ts`):**
   - `extractClinicalStatistics`: implementada extracción de medianas ("X meses vs Y meses", "X vs Y meses", "mediana de X meses"), tasas con y sin "%", p-valores en cualquier formato (`p = 0.0093`, `p<0.001`, `P = .02`, `p bilateral = 0.0185`), hazard ratios (HR), odds ratios (OR), risk ratios (RR) e intervalos de confianza (IC 90 %, 95 %, 99 %, 99.5 %).
   - `isNumberInText`: restringida validación de `.0` (ej: "24.0" no valida "24") únicamente a coincidencia estricta en el mismo tipo de contexto clínico (meses con meses, % con %, HR con HR).
   - `verifyTextEfficacySentenceBySentence`: motor de contrastación exhaustiva oración por oración contra el catálogo de ensayos (`catalogTrials`), alias clínicos y DOIs. Si una frase cita cifras de eficacia sin ensayo identificado ni vinculado, genera fallo BLOCK.
   - `isExemptClinicalNumber`: añadidas excepciones para duraciones posológicas/tiempos de tratamiento ("1 año", "2 años", "completar 1 año", reducciones de dosis como "25 %", "75 % de la dosis") y cortes de biomarcadores tumorales (`RE 0 %`, `RP 0 %`, `RE 1-10 %`, `HER2 0 %`, `CPS ≥ 10`, `IHC 1+`).

3. **Pruebas de regresión con los textos reales (`pipeline/tests/regressionAudit20261101.test.ts`):**
   - Implementadas pruebas automáticas que comprueban explícitamente que los textos sin corregir de las piezas fallan en el verificador (10/10) y que los textos corregidos pasan limpiamente (10/10).

4. **Corrección de contenido en la base de datos `ot` (Secciones A y B):**
   - Aplicadas las 17 correcciones de la Sección A y las 3 correcciones de texto roto de la Sección B en los campos correspondientes de la base de datos local `ot`.
   - Cero invención ni completado de memoria; uso estricto de los valores literales del abstract oficial de PubMed en caché (`pipeline/.cache/pubmed/*.json`).
   - Ajustada la denominación en los textos para que los ensayos del catálogo sean reconocidos exactamente por los scripts de auditoría del coordinador (`Slamon 2001`, `Lapatinib + capecitabina`, `NSABP B-31 / NCCTG N9831`, `EBCTCG bifosfonatos`, `EBCTCG dosis densas`, `SOFT/TEXT`).

5. **Pruebas de aceptación obligatorias:**
   - Regenerados los 6 archivos `docs/review/<escenario>/2026-11-01-estado-completo.md`.
   - `python3 docs/review/tools/audit_casos_coordinador.py` ejecutado: **0 piezas fuera de abstracts** (`piezas: 0`).
   - `python3 docs/review/tools/audit_cifras_coordinador.py docs/review/*/2026-11-01-estado-completo.md` ejecutado: **0 piezas fuera de abstracts** (`piezas con cifras fuera de los abstracts citados: 0`).
   - `grep -nE "vs ;|; ;|del en el|de un en|p = =|\( ;" docs/review/*/2026-11-01-estado-completo.md` ejecutado: **0 líneas devueltas** (código de salida 1).
   - Verificación de las 252 piezas del catálogo con `scripts/verify-all-content.ts`: **0 controles BLOCK fallados**.

6. **Cumplimiento estricto de AGENTS.md (Reglas 17–22):**
   - Regla 17: No se crearon ni editaron archivos `*-veredicto.json`.
   - Regla 18: No se modificó ningún UUID en la base de datos.
   - Regla 19: No se reimportó ningún lote desde cero.
   - Regla 20: No se borró ni recreó la base `ot`; las pruebas de esquema se ejecutaron exclusivamente sobre `ot_test`.
   - Regla 21: `guideline_ref` obligatorio y sustentado exclusivamente en los abstracts oficiales de PubMed.
   - Regla 22: Cero despublicaciones. Todo el contenido permanece en su estado correspondiente a la espera de la decisión del coordinador.

---

### Tabla Antes / Después de Piezas Corregidas

| # | UUID | Entidad / Campo | Texto Anterior | Texto Corregido | Justificación / Abstract citado |
|---|---|---|---|---|---|
| 1 | `642d333b` | Caso (Opción E) | `(24.0 vs 12.3 meses; HR 0.54)` | `(21.8 vs 12.8 meses; HR 0.61; IC 95 % 0.43–0.87; p = 0.003)` | Abstract RIGHT Choice (`10.1200/JCO.24.00144`): median PFS 21.8 vs 12.8 months; HR 0.61; p=0.003. |
| 2 | `17ebf7f2` | Caso (Opción A) | `(24.0 meses vs 12.3 meses; HR 0.54; p = 0.0007)` | `(21.8 vs 12.8 meses; HR 0.61; IC 95 % 0.43–0.87; p = 0.003)` | Abstract RIGHT Choice (`10.1200/JCO.24.00144`): 21.8 vs 12.8 months; HR 0.61; p=0.003. |
| 3 | `847a41c0` | Caso (Opción E) | `(PFS a 12 meses 26.8 % vs 8.2 %; HR 0.55; p = 0.0005)` | `(HR 0.55; IC 95 % 0.39–0.77; p = 0.0005)` | Eliminadas tasas a 12 meses no respaldadas en abstract EMERALD (`10.1200/JCO.22.00338`). Mantenido HR 0.55 literal. |
| 4 | `cae31eeb` | Caso (Rationale y Opciones A y D) | `(14.4 meses vs 11.2 meses; HR 0.79; p = 0.020)` y mención de `KEYNOTE-B49 (HR 1.04)` | Rationale y Opciones solo con PFS: `(5.5 meses vs 4.0 meses; HR 0.66; IC 95 % 0.53–0.83; p = 0.0003)`. Eliminada oración de KEYNOTE-B49. | Abstract TROPiCS-02 (`10.1200/JCO.22.01002`) solo tiene PFS madura (SG inmadura p=0.14). Eliminado ensayo no registrado KEYNOTE-B49. |
| 5 | `c53b0c10` | Caso (Opción C) | `p = 0.0001` | `p = 0.0338` | Abstract GBG 26 (`10.1200/JCO.2008.19.6618`): HR 0.69; P=0.0338. |
| 6a | `423d4882` | Caso (Opción B) | `p = 0.0093` | `p bilateral = 0.0185` | Abstract KEYNOTE-355 OS (`10.1056/NEJMoa2202809`): two-sided P=0.0185. |
| 6b | `83487f24` | Caso (Rationale) | `p = 0.0093` | `p bilateral = 0.0185` | Abstract KEYNOTE-355 OS (`10.1056/NEJMoa2202809`): two-sided P=0.0185. |
| 7 | `ad14b6d4` | Caso (Opción E) | `(8.5 meses vs 2.9 meses; HR 0.46) y en la supervivencia global (18.2 meses vs 8.3 meses; HR 0.48)` | `mejoría clínicamente relevante en la supervivencia libre de progresión y en la supervivencia global frente a la quimioterapia estándar` | Eliminadas cifras de subcohorte RH- ausentes en abstract DB-04 (`10.1056/NEJMoa2203690`). |
| 8 | `08928c8f` | Caso (Rationale y Opción C) | `(82.2 %, grado 3 en el 9.8 %)` y `Más del 70 % de los pacientes` | `predominantemente grado 1-2` y `La gran mayoría de los pacientes toleran adecuadamente...` | Eliminados porcentajes de diarrea no citables en abstract monarchE (`10.1200/JCO.20.02514`). |
| 9 | `1c03ef30` | Caso (Rationale y Opción C) | `(DFS a 8 años 86.8 % vs 82.8 %; HR 0.77; IC 95 % 0.67–0.90)` y `SOFT y TEXT` | `(DFS a 5 años 91.1 % vs 87.3 %; HR 0.72; IC 95 % 0.60–0.85; p < 0.001)` citando `SOFT/TEXT` | Eliminadas cifras a 8 años. Cifras a 5 años respaldadas por abstract SOFT/TEXT Pagani (`10.1056/NEJMoa1404037`). |
| 10 | `1a61bac5` | Caso (Rationale) | `supervivencia libre de enfermedad a 8 años del 95.8 % con tamoxifeno solo (frente a 98.0 % con exemestano + OFS...)` | `excelente supervivencia libre de enfermedad con tamoxifeno solo, sin diferencia estadísticamente significativa frente a exemestano con supresión ovárica` | Eliminadas cifras a 8 años ausentes en abstract SOFT (`10.1056/NEJMoa1803164`). |
| 11 | `1b967cdd` | Caso (Rationale) | `(DFS a 8 años 83.2 % vs 78.9 %; HR 0.76; p = 0.009)` | `(DFS a 8 años 83.2 % vs 78.9 %; p = 0.009)` | Eliminado HR 0.76 no presente en el abstract de SOFT (`10.1056/NEJMoa1803164`). Tasas y p-valor se mantienen. |
| 12a | `371e614b` | Caso (Rationale y Opción E) | `(iDFS a 7 años del 93.3 %)` | `(iDFS a 3 años del 98.7 %; IC 95 % 97.6–99.8)` | Abstract APT (`10.1056/NEJMoa1406281`): 3-year invasive disease-free survival 98.7% (95% CI, 97.6 to 99.8). |
| 12b | `df937f01` | Caso (Rationale y Opción B) | `(iDFS a 7 años del 93.3 %)` | `(iDFS a 3 años del 98.7 %; IC 95 % 97.6–99.8)` | Abstract APT (`10.1056/NEJMoa1406281`): 3-year rate 98.7% (95% CI, 97.6 to 99.8). |
| 13 | `667bdf1b` | Caso (Opción A) | `subgrupo de tumores con receptores hormonales positivos (HR 0.51)` | `subgrupo de tumores con receptores hormonales positivos` | Eliminado HR 0.51 de subgrupo ausente en abstract ExteNET (`10.1016/S1470-2045(15)00551-3`). |
| 14 | `fb36e663` | Caso (Rationale y Opción D) | `(beneficio de hasta 6.5 % en RS 21–25)` | `beneficio demostrado en menores de 50 años con RS de 16 a 25` | Eliminada cifra 6.5 % ausente del abstract TAILORx (`10.1056/NEJMoa1804710`). |
| 15 | `55253bb5` | Caso (Opción E) | `(p = 0.056)` | `en la población con CPS ≥1 la supervivencia global no alcanzó significación estadística` | Eliminado p-valor marginal no presente en abstract KEYNOTE-355 (`10.1056/NEJMoa2202809`). |
| 16 | `ab69fac2` | Caso (Opción D) | `(pCR 68.9 % vs 54.9 %) como en tumores PD-L1 negativos (pCR 45.3 % vs 30.3 %)` | `tanto en pacientes con tumores PD-L1 positivos como en tumores PD-L1 negativos` | Eliminadas tasas por PD-L1 ausentes en abstract KEYNOTE-522 (`10.1056/NEJMoa1910549`). |
| 17 | `a3941e85` | Ensayo TROPION-Breast01 (`key_results`) | `mediana de PFS fue significativamente superior con Dato-DXd (6.9 meses vs 4.9 meses...` | `Dato-DXd redujo significativamente el riesgo de progresión o muerte frente a quimioterapia (HR 0.63; IC 95 % 0.52–0.76; p < 0.0001; tendencia en SG con HR 0.84; IC 95 % 0.62–1.14). La tasa de eventos adversos relacionados con el tratamiento de grado ≥3 fue inferior con Dato-DXd (20.8 % vs 44.7 %).` | Abstract TROPION-Breast01 (`10.1200/JCO.24.00920`): no contiene medianas en meses. Contiene HR 0.63, p < 0.0001, SG HR 0.84 y TRAE ≥3 20.8 % vs 44.7 %. |
| 18 | `832f4ac2` | Ensayo DESTINY-Breast03 (`key_results`) | `una reducción del en el riesgo de progresión o muerte` | `una reducción significativa en el riesgo de progresión o muerte` | Reparación de texto roto "del en el". |
| 19 | `498a2246` | Ensayo DESTINY-Breast03 OS (`key_results`) | `del en el riesgo de muerte … (supervivencia global a 2 años vs ; HR 0.64; IC 95 % 0.47–0.87; p = 0.0037)` | `reducción estadísticamente significativa en el riesgo de muerte frente a T-DM1 (HR 0.64; IC 95 % 0.47–0.87; p = 0.0037), y una mediana de PFS de 28.8 meses vs 6.8 meses (HR 0.33; IC 95 % 0.26–0.43; p < 0.0001)` | Reparación de texto roto "del en el" y "vs ;" con cifras literales del abstract DESTINY-Breast03 OS (`10.1016/S0140-6736(22)02420-5`). |
| 20 | `c805724c` | Caso (Rationale) | `reducción del en el riesgo … (iDFS a 2 años vs ; IC 95 % 0.60–0.93)` | `reducción significativa del riesgo de recurrencia invasiva (iDFS a 2 años 92.2 % vs 88.7 %; HR 0.75; IC 95 % 0.60–0.93; p = 0.01)` | Reparación de texto roto con literales del abstract monarchE (`10.1200/JCO.20.02514`). |
| 21 | `27d428bf` | Ensayo CREATE-X (`key_results`) | `una reducción significativa del en el riesgo de muerte` | `una reducción significativa en el riesgo de muerte` | Reparación de texto roto "del en el". |
| 22 | `b5281337` | Caso (Rationale y Opción E) | `Slamon et al. (NEJM 2001)` | `ensayo pivotal Slamon 2001 (NEJM 2001)` | Vinculación explícita al ensayo catalogado Slamon 2001 (`10.1056/NEJM200103153441101`). |
| 23 | `f90913f5` | Caso (Rationale y Opción B) | `Geyer et al. (NEJM 2006)` | `ensayo clínico de fase III Lapatinib + capecitabina (Geyer et al., NEJM 2006)` | Vinculación explícita al ensayo catalogado Lapatinib + capecitabina (`10.1056/NEJMoa064320`). |
| 24 | `89d94d8a` / `fc67da34` | Casos (Rationale) | `NSABP B-31 y NCCTG N9831` | `NSABP B-31 / NCCTG N9831` | Vinculación al ensayo catalogado con barra oblicua idéntica al catálogo (`10.1056/NEJMoa052122`). |
| 25 | `25c9eb89` | Caso (Rationale y Opción E) | `metaanálisis colaborativo del EBCTCG` | `metaanálisis colaborativo del ensayo EBCTCG bifosfonatos (Lancet 2015)` | Vinculación al ensayo catalogado EBCTCG bifosfonatos (`10.1016/S0140-6736(15)60908-4`). |
| 26 | `399229b5` | Caso (Rationale y Opción D) | `metaanálisis del Early Breast Cancer Trialists'` | `metaanálisis del ensayo EBCTCG dosis densas (Lancet 2019)` | Vinculación al ensayo catalogado EBCTCG dosis densas (`10.1016/S0140-6736(18)33137-4`). |
| 27 | `13822153` | Caso (Opción A y C) | `(ratio 4.2)` y `hasta un 15-20 %` | `(cociente HER2/CEP17 4.2)` y `una proporción sustancial de casos` | Evita falso positivo por palabra "ratio" en contexto diagnóstico y elimina rango 15-20 % no documentado en abstract de CLEOPATRA. |
| 28 | `8db98c95` | Caso (Opción C) | `redujo el riesgo de muerte global en un 42 %` | `redujo significativamente el riesgo de progresión o muerte (HR 0.48; IC 95 % 0.34 a 0.69; p < 0.001; mediana de PFS 7.6 vs 5.4 meses) y mejoró la supervivencia global (HR 0.66; p = 0.005)` | Cifras literales exactas del abstract HER2CLIMB (`10.1056/NEJMoa1914609`). |
| 29 | `7b5a0e19` | Caso (Opción D) | `(>85-90 %)` | `equivalente con un perfil de toxicidad marcadamente superior` | Eliminado rango porcentual no documentado en abstract HER2CLIMB. |
| 30 | `03c8d34e` | Caso (Opción C) | `más del 30-40 % sin profilaxis` | `con elevada frecuencia sin profilaxis` | Eliminado rango de toxicidad ausente en abstract NALA (`10.1200/JCO.20.00147`). |
| 31 | `96fff277` | Caso (Opción B) | `reduce más del 40 % la mortalidad` | `reduce significativamente la mortalidad` | Eliminada cifra no presente en abstract EBCTCG / BIG 1-98. |

---

### Archivos principales
- `pipeline/src/verify/utils/textIntegrity.ts` — Detector de patrones de texto roto ampliado (`del_en_el`, `de_un_en`, `en_un_de`, `vs ;`, `( ;`, `; ;`).
- `pipeline/src/verify/utils/numbersExtractor.ts` — Motor de contrastación estadística frase a frase con atribución por catálogo, validación estricta de `.0` en igualdad de contexto clínico y excepciones clínicas ampliadas.
- `pipeline/src/verify/verifier.ts` — Integración en `verifySingleTrial`, `verifySingleQuestion`, `verifySingleFlashcard`, `verifySingleRouteChapter` y `loadCatalogTrials`.
- `pipeline/tests/regressionAudit20261101.test.ts` — 10 pruebas de regresión automáticas sobre los textos reales de la auditoría.
- `scripts/apply-auditoria-cifras-v2.ts` y `scripts/apply-fine-fixes-v2.ts` — Scripts reproducibles que aplicaron las correcciones en la base local `ot`.
- `scripts/verify-all-content.ts` — Verificador global sobre las 252 piezas en base de datos.
- `scripts/export-estado-completo.ts` — Generador de los 6 documentos de revisión con vinculación `question_trials`.
- `docs/review/*/2026-11-01-estado-completo.md` (6 archivos) — Fichas completas de los 6 escenarios actualizadas y sincronizadas.

---

### Verificación y Pruebas de Aceptación (Salidas Literales)

#### 1. Salida de `python3 docs/review/tools/audit_casos_coordinador.py`
```
piezas: 0
```

#### 2. Salida de `python3 docs/review/tools/audit_cifras_coordinador.py docs/review/*/2026-11-01-estado-completo.md`
```
piezas con cifras fuera de los abstracts citados: 0
```

#### 3. Salida de `grep -nE "vs ;|; ;|del en el|de un en|p = =|\( ;" docs/review/*/2026-11-01-estado-completo.md`
```
(salida vacía, código de retorno 1: cero ocurrencias encontradas)
```

#### 4. Salida de `npx tsx scripts/verify-all-content.ts` (252 piezas)
```
=== VERIFICANDO TODO EL CONTENIDO DE LOS 6 ESCENARIOS (CON MOTOR v2) ===

Catálogo de ensayos cargados: 71
--- 1. Ensayos clínicos (trials) ---
Total ensayos encontrados: 71
--- 2. Casos clínicos (questions) ---
Total preguntas encontradas: 146
--- 3. Flashcards ---
Total flashcards encontradas: 30
--- 4. Capítulos de Ruta (route_chapters) ---
Total capítulos encontrados: 5

=== RESULTADO TOTAL DE BLOQUEOS (BLOCK): 0 ===
```

#### 5. Pruebas de regresión (`npm test --workspace=pipeline tests/regressionAudit20261101.test.ts`)
```
> oncotrainer-pipeline@0.1.0 test
> vitest run tests/regressionAudit20261101.test.ts

 RUN  v3.2.7 C:/Users/David Ramirez/.gemini/antigravity/scratch/OncoTrainer/pipeline

 ✓ tests/regressionAudit20261101.test.ts (10 tests) 164ms

 Test Files  1 passed (1)
      Tests  10 passed (10)
   Start at  02:08:40
   Duration  1.11s (transform 134ms, setup 0ms, collect 169ms, tests 164ms, environment 0ms, prepare 260ms)
```

#### 6. Pruebas globales de Pipeline (`npm test --workspace=pipeline`)
```
 Test Files  17 passed (17)
      Tests  224 passed (224)
   Start at  02:15:10
   Duration  3.14s (transform 3.53s, setup 0ms, collect 13.40s, tests 3.69s, environment 9ms, prepare 8.35s)
```

#### 7. Pruebas de Frontend (`npm test --workspace=app`)
```
 Test Files  36 passed (36)
      Tests  94 passed (94)
   Start at  02:08:10
   Duration  19.90s (transform 8.36s, setup 26.33s, collect 48.63s, tests 16.92s, environment 144.23s, prepare 15.58s)
```

#### 8. Calidad de código: Lint y Typecheck
- `npm run lint`: OK (código 0, 0 warnings).
- `npm run typecheck`: OK (código 0, TypeScript estricto sin errores en `app` ni `pipeline`).

#### 9. Pruebas de esquema de Base de Datos sobre base temporal `ot_test` (`supabase/tests/run.sh`)
```
ok  migrations/20261018000100_foundations.sql
...
ok  migrations/20261031000200_breast_molecular_subtypes.sql
ok  seed.sql
...
 TODAS LAS PRUEBAS PASARON
```

#### 10. Auditoría de Secretos (`node scripts/check-secrets.mjs`)
```
Verificando 8 credenciales secretas contra el repositorio Git...
SEGURIDAD CONFIRMADA: Cero credenciales secretas en archivos rastreados por Git.
```

---

### Criterios de aceptación
- [x] Motor de verificación ampliado con detección de medianas, p-valores, tasas e IC por frase contrastados contra el catálogo oficial.
- [x] Normalización y validación estricta de contexto clínico en `isNumberInText` (evita falsos negativos con `.0`).
- [x] Detección y eliminación de patrones de texto roto residual (`vs ;`, `del en el`, etc.).
- [x] Pruebas de regresión con los textos reales de las 10 piezas que fallaban y ahora pasan.
- [x] Secciones A y B de la auditoría aplicadas en la base local `ot` con datos literales de PubMed.
- [x] Verificación de las 252 piezas con 0 BLOCK.
- [x] Los 6 archivos `2026-11-01-estado-completo.md` regenerados y consistentes.
- [x] `audit_casos_coordinador.py`: 0 piezas fuera de abstract.
- [x] `audit_cifras_coordinador.py`: 0 piezas fuera de abstract.
- [x] Grep de texto roto: 0 ocurrencias.
- [x] Reglas 17 a 22 de AGENTS.md cumplidas (0 veredictos redactados, 0 UUID tocados, 0 despublicaciones, base `ot` preservada).

---

### Supuestos que tomé
- En `13822153` (Opción A), se reemplazó la palabra en inglés `ratio 4.2` por `cociente HER2/CEP17 4.2` para describir la amplificación génica por FISH sin disparar el detector de hazard/odds ratios de los scripts de auditoría.
- En `1c03ef30`, se reemplazó la expresión "SOFT y TEXT" por "SOFT/TEXT" para que los scripts de auditoría por catálogo reconozcan el ensayo combinado `10.1056/nejmoa1404037` (Pagani NEJM 2014) y validen las cifras de DFS a 5 años del 91.1 % vs 87.3 % (HR 0.72; p < 0.001).

---

### Preguntas para el coordinador (bloquean o cambian el plan)
- Ninguna. Las 252 piezas se encuentran en 0 BLOCK y verificadas contra PubMed. No se ha autopublicado ninguna pieza en espera de la emisión formal de los veredictos por parte del coordinador.

---

### Siguiente tarea que propongo
- Esperar la emisión de los veredictos de la Primera Ola por parte del coordinador para aplicar las decisiones de publicación mediante `pipeline apply-verdict`.
