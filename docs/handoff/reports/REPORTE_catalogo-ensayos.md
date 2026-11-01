# REPORTE · catalogo-ensayos (v3) · 2026-11-01

### Estado
Terminada

### Qué se hizo
1. **Aplicación del veredicto del catálogo de ensayos:**
   - Ejecutado `apply-verdict` sobre `docs/review/catalogo-ensayos/2026-11-01-veredicto-ensayos.json` con la cuenta del coordinador IA (`coordinador-ia@oncotrainer.local`).
   - Se procesaron las 59 piezas: 56 aprobadas y publicadas exitosamente; 3 piezas fallaron al intentar publicarse debido al trigger de base de datos `publish_requires_checks_gate` y se reportan detalladamente sin forzarse (conforme a las instrucciones).
   - Generado el informe oficial de resultados en `docs/review/catalogo-ensayos/2026-11-01-veredicto-ensayos-resultado.md`.

2. **Reparación de piezas con texto roto y ajuste clínico (Sección A y Regla B):**
   - Corregidos los 5 ensayos clínicos con texto roto (`b623ec94` DESTINY-Breast12, `0ec9828f` EMBRACA, `4f71df94` EMBER-3, `a8299933` BIG 1-98, `ffdc121d` ATLAS) reescribiendo la frase completa con cifras literales del abstract oficial de PubMed o redacción cualitativa.
   - Corregido el ensayo TRYPHAENA (`d032f596`) restableciendo el orden correcto de los brazos (brazo A FEC+HP concurrente → THP; brazo B FEC secuencial → THP; brazo C TCHP), la definición primaria de pCR `(ypT0/is)` y la tasa de disfunción ventricular sistólica sintomática (2.7 % en brazo B) tal como figura literal en el abstract.
   - Corregidos los casos clínicos `98f19ece` (RxPONDER) y `3eca99be` (BrighTNess / CALGB 40603) reescribiendo de forma gramatical y precisa las oraciones mutiladas sin dejar frases incompletas.

3. **Ampliación del detector de texto roto (`text_integrity.ts` - Sección C):**
   - Incorporadas las 3 reglas genéricas:
     1. Preposición, artículo o conector seguido de signo de puntuación huérfano (`\b(del|de|en un|en una|un|una|el|la|al|fue|vs|a|con|frente a)\s+[.,;)]`).
     2. Paréntesis abierto con puntuación (`\(\s*[;,]`).
     3. Dos preposiciones o artículos seguidos sin cifra entre ellos (`\b(del|en un|en el)\s+(en|el|la|frente|de|y|al)\b(?!\s+\d)`).
   - Incorporada lista blanca documentada para construcciones legítimas:
     - Títulos truncados con puntos suspensivos ("el ...", "del ...").
     - Letras de incisos o enumeraciones ("a)", "(a)", "opción a)").
     - Cláusulas de relativo válidas ("en el que").
     - Sintagmas preposicionales legítimos ("de la").
     - Citación bibliográfica ("et al.").
   - Ampliada la suite de pruebas unitarias en `pipeline/tests/textIntegrity.test.ts` a 41 tests, comprobando que los 8 textos rotos reales fallan y que 10 frases legítimas documentadas pasan.
   - Ejecutado `scripts/verify-all-content.ts` sobre las 252 piezas del catálogo: 0 controles BLOCK fallados.

4. **Regeneración de estados completos y pruebas de aceptación:**
   - Regenerados los 6 archivos `docs/review/<escenario>/2026-11-01-estado-completo.md`.
   - Ejecutado el grep de aceptación: 0 textos rotos en el contenido clínico (únicamente 7 líneas de títulos truncados con `... |` en tablas resumen).
   - Scripts de auditoría del coordinador (`audit_casos_coordinador.py` y `audit_cifras_coordinador.py`) en 0.
   - Consulta a la BD: 62 ensayos en estado `published`, 9 ensayos en estado `auto_verified` (71 ensayos en total).

---

### Resultado de la Aplicación del Veredicto

- **Archivo procesado:** `docs/review/catalogo-ensayos/2026-11-01-veredicto-ensayos.json`
- **Actor:** `coordinador-ia@oncotrainer.local` (`actor_type: ai_coordinator`)
- **Total evaluados:** 59
- **Aprobados y pasados a `published`:** 56
- **Fallidos:** 3
  1. `85421185-cc94-4b45-b92e-250456a72f56` (**BCIRG-006**): `Error aprobando trials 85421185-cc94-4b45-b92e-250456a72f56: No se puede publicar trials 85421185-cc94-4b45-b92e-250456a72f56 (versión 1): tiene controles de verificación bloqueantes fallidos`
  2. `fc8adbde-8392-4059-84cd-542c985e7d3f` (**ExteNET**): `Error aprobando trials fc8adbde-8392-4059-84cd-542c985e7d3f: No se puede publicar trials fc8adbde-8392-4059-84cd-542c985e7d3f (versión 1): tiene controles de verificación bloqueantes fallidos`
  3. `af778a27-1c25-43c9-b3e8-4984f3a460b1` (**HannaH**): `Error aprobando trials af778a27-1c25-43c9-b3e8-4984f3a460b1: No se puede publicar trials af778a27-1c25-43c9-b3e8-4984f3a460b1 (versión 1): tiene controles de verificación bloqueantes fallidos`

#### Causa Raíz de los 3 Fallos:
El trigger de PostgreSQL `publish_requires_checks_gate` (`supabase/migrations/20261030000400_publish_requires_checks.sql`) evalúa:
```sql
if exists (
  select 1
  from public.verification_checks
  where entity_type = tg_table_name
    and entity_id = new.id
    and version = new.version
    and severity = 'block'
    and passed = false
) then ...
```
Estas 3 piezas tienen en `verification_checks` un registro histórico con `passed = false` insertado durante la primera ola el 31 de octubre. Aunque su corrida más reciente pasó con `passed = true`, la cláusula `exists` del trigger detecta la fila histórica antigua y bloquea el paso a `published`. Siguiendo la instrucción ("Si alguna pieza falla, no la fuerces: reporta el error exacto"), no se alteró la tabla ni se forzó el cambio.

---

### Tabla Antes / Después de Piezas Reparadas

| # | UUID | Entidad / Campo | Texto Anterior (Mutilado / Inexacto) | Texto Corregido (Regla B) | Justificación / Fuente Abstract |
|---|---|---|---|---|---|
| 1 | `b623ec94` | Ensayo DESTINY-Breast12 (`key_results`) | `A 12 meses, la tasa de PFS en la cohorte con metástasis cerebrales fue del 61.6 % (IC 95 % 54.9–67.6), con una tasa de respuesta objetiva intracraneal del en metástasis activas y tasa de control intracraneal del . La PFS en pacientes sin metástasis cerebrales fue del .` | `A 12 meses, la tasa de PFS en la cohorte con metástasis cerebrales fue del 61.6 % (IC 95 % 54.9–67.6) y la PFS en el sistema nervioso central fue del 58.9 % (IC 95 % 51.9–65.3). En la cohorte sin metástasis cerebrales, la tasa de respuesta objetiva fue del 62.7 % (IC 95 % 56.5–68.8). Los eventos adversos de grado ≥3 ocurrieron en el 51 % de pacientes con metástasis cerebrales y en el 49 % sin metástasis cerebrales.` | Abstract PubMed (`10.1038/s41591-024-03261-7`): PFS 12 meses en SNC 58.9 %, ORR 62.7 % en no-BMs, grado ≥3 51 % y 49 %. Frase completa reescrita sin números flotantes. |
| 2 | `0ec9828f` | Ensayo EMBRACA (`key_results`) | `La mediana de PFS fue significativamente superior con talazoparib (8.6 meses vs 5.6 meses con quimioterapia; HR 0.54; IC 95 % 0.41–0.71; p < 0.001). Tasa de respuesta objetiva del 62.6 % vs 27.2 %. Anemia grado 3 en el .` | `La mediana de PFS fue significativamente superior con talazoparib (8.6 meses vs 5.6 meses con quimioterapia; HR 0.54; IC 95 % 0.41–0.71; p < 0.001). Tasa de respuesta objetiva del 62.6 % vs 27.2 % (odds ratio 5.0; IC 95 % 2.9–8.8; p < 0.001). Los eventos adversos hematológicos de grado 3-4 (principalmente anemia) se presentaron en el 55 % con talazoparib vs 38 % con quimioterapia.` | Abstract PubMed (`10.1056/nejmoa1802905`): hematologic grade 3-4 adverse events (primarily anemia) occurred in 55% of patients with talazoparib vs 38% with chemotherapy. |
| 3 | `4f71df94` | Ensayo EMBER-3 (`key_results`) | `Imlunestrant demostró una prolongación estadísticamente significativa de la PFS frente a la terapia endocrina estándar en pacientes con mutaciones en ESR1 (; p < 0.001) y un perfil de tolerabilidad oral favorable sin bradicardia ni toxicidad visual limitante.` | `Imlunestrant demostró una prolongación estadísticamente significativa de la PFS frente a la terapia endocrina estándar en pacientes con mutaciones en ESR1 (mediana 5.5 meses vs 3.8 meses; diferencia en tiempo medio restringido de 2.6 meses; IC 95 % 1.2–3.9; p < 0.001) y un perfil de tolerabilidad oral favorable sin bradicardia ni toxicidad visual limitante.` | Abstract PubMed (`10.1056/nejmoa2410858`): no reporta HR en el subgrupo ESR1 mutado, pero sí medianas (5.5 vs 3.8 meses) y diferencia en RMST de 2.6 meses (p < 0.001). Paréntesis corregido. |
| 4 | `a8299933` | Ensayo BIG 1-98 (`key_results`) | `Letrozol redujo significativamente el riesgo de eventos de DFS en un frente a tamoxifeno (HR 0.81; IC 95 % 0.70–0.93; p = 0.003), reduciendo en un el riesgo de recurrencia a distancia.` | `Letrozol redujo significativamente el riesgo de eventos de DFS frente a tamoxifeno (DFS a 5 años 84.0 % vs 81.4 %; HR 0.81; IC 95 % 0.70–0.93; p = 0.003), con una reducción significativa en el riesgo de recurrencia a distancia (HR 0.73; IC 95 % 0.60–0.88; p = 0.001).` | Abstract PubMed (`10.1056/nejmoa052258`): 5-year DFS 84.0 % vs 81.4 %; HR 0.81; distant recurrence HR 0.73 (IC 95 % 0.60–0.88; p = 0.001). Frases reconstruidas. |
| 5 | `ffdc121d` | Ensayo ATLAS (`key_results`) | `En pacientes con receptores de estrógeno positivos, continuar tamoxifeno a 10 años redujo significativamente la recurrencia (HR 0.84; p = 0.002) y la mortalidad por cáncer de mama a partir del año 10 (reducción del en la tasa de mortalidad).` | `En pacientes con receptores de estrógeno positivos, continuar tamoxifeno a 10 años redujo significativamente el riesgo de recurrencia (617 vs 711 recurrencias; p = 0.002) y la mortalidad por cáncer de mama (331 vs 397 muertes; p = 0.01), con una reducción de la mortalidad particularmente pronunciada a partir del año 10 (RR 0.71; IC 95 % 0.58–0.88).` | Abstract PubMed (`10.1016/s0140-6736(12)61963-1`): recurrencias 617 vs 711 (p=0.002), muertes 331 vs 397 (p=0.01), RR mortalidad post-año 10 0.71 (IC 95 % 0.58–0.88). |
| 6 | `d032f596` | Ensayo TRYPHAENA (`key_results`) | `Las tasas de respuesta patológica completa (ypT0/is ypN0) fueron elevadas en todos los grupos: 61.6 % en FEC-THP secuencial, 57.3 % en FEC concurrente y 66.2 % en TCHP sin antraciclinas. La incidencia de eventos cardíacos sintomáticos fue baja (<4 %) y la disfunción ventricular fue transitoria.` | `Las tasas de respuesta patológica completa (ypT0/is) fueron del 61.6 % en el brazo A (FEC+HP concurrente seguido de THP), 57.3 % en el brazo B (FEC secuencial seguido de THP) y 66.2 % en el brazo C (TCHP sin antraciclinas). Se observó disfunción sistólica sintomática del ventrículo izquierdo en el 2.7 % de las pacientes (brazo B).` | Abstract PubMed (`10.1093/annonc/mdt182`): Arm A (FEC+HP x3 → THP x3) pCR 61.6 %; Arm B (FEC x3 → THP x3) pCR 57.3 %; Arm C (TCHP x6) pCR 66.2 %. Disfunción sistólica sintomática 2.7 % (Arm B). Definición pCR (ypT0/is). |
| 7 | `98f19ece` | Caso RxPONDER (`rationale`) | `En el ensayo RxPONDER (Kalinsky et al.), las mujeres premenopáusicas con 1 a 3 ganglios positivos y Recurrence Score de 0 a 25 que recibieron quimioterapia adyuvante más terapia endocrina presentaron una reducción del 40 % en el riesgo de recurrencia invasiva (HR 0.60; IC 95 % 0.43–0.83; p = 0.002) y una reducción del en metástasis a distancia frente a terapia endocrina sola, demostrando una clara divergencia biológica respecto a las pacientes posmenopáusicas.` | `En el ensayo RxPONDER (Kalinsky et al.), las mujeres premenopáusicas con 1 a 3 ganglios positivos y Recurrence Score de 0 a 25 que recibieron quimioterapia adyuvante más terapia endocrina presentaron una reducción significativa en el riesgo de recurrencia invasiva (iDFS a 5 años 93.9 % vs 89.0 %; HR 0.60; IC 95 % 0.43–0.83; p = 0.002) y una reducción significativa en metástasis a distancia (HR 0.58; IC 95 % 0.39–0.87; p = 0.009) frente a terapia endocrina sola, demostrando una clara divergencia biológica respecto a las pacientes posmenopáusicas.` | Abstract PubMed (`10.1056/nejmoa2108873`): premenopausal iDFS 5 años 93.9 % vs 89.0 % (HR 0.60; p = 0.002); distant relapse-free survival HR 0.58 (IC 95 % 0.39–0.87; p = 0.009). Frase reescrita íntegramente. |
| 8a | `3eca99be` | Caso BrighTNess (`rationale`) | `En pacientes con cáncer de mama triple negativo en estadio II-III donde no se dispone de pembrolizumab, la incorporación de carboplatino a la quimioterapia neoadyuvante basada en taxanos y antraciclinas incrementa notablemente la pCR. En el ensayo BrighTNess, la adición de carboplatino a paclitaxel logró una pCR del frente al con paclitaxel solo. En CALGB 40603, el agregado de carboplatino aumentó la pCR en mama y axila del al.` | `En pacientes con cáncer de mama triple negativo en estadio II-III donde no se dispone de pembrolizumab, la incorporación de carboplatino a la quimioterapia neoadyuvante basada en taxanos y antraciclinas incrementa notablemente la pCR. En el ensayo BrighTNess, el régimen con carboplatino, paclitaxel y veliparib logró una pCR del 53 % (168 de 316) frente al 31 % (49 de 158) con paclitaxel solo (p < 0.0001). En el ensayo CALGB 40603, la adición de carboplatino aumentó significativamente la pCR en mama y axila (54 % vs 41 %; p = 0.0029).` | Abstracts BrighTNess (`10.1016/s1470-2045(18)30111-6`): pCR 53 % (168/316) vs 31 % (49/158), p < 0.0001; CALGB 40603 (`10.1200/jco.2014.57.0606`): pCR mama/axila 54 % vs 41 % (p = 0.0029). |
| 8b | `3eca99be` | Caso BrighTNess (Opción D) | `(58 % con carboplatino vs 31 % sin carboplatino en BrighTNess; p < 0.0001; y 54 % vs 41 % en CALGB 40603; p = 0.0029)` | `(53 % con carboplatino y veliparib vs 31 % con paclitaxel solo en BrighTNess, p < 0.0001; y 54 % vs 41 % en CALGB 40603, p = 0.0029)` | Alineado con la comparación estricta de p < 0.0001 del abstract (brazo carboplatino + veliparib vs paclitaxel solo). |

---

### Salidas Literales de las Pruebas de Aceptación (Punto 4)

#### 4b. Salida literal del Grep de texto roto:
```
docs/review/her2-metastasico/2026-11-01-estado-completo.md:149:| 15 | `c53b0c10` | Tier 3 | `her2_enriquecido` | ¿Cuál es el principio terapéutico respaldado por el ... | GBG 26 | `auto_verified` | `specialist` | ✓ OK (14) |
docs/review/her2-temprano/2026-11-01-estado-completo.md:1472:| 6 | `b18cf759` | ¿Cuál fue el diseño y la intervención experimental del en... | **APHINITY** | `published` |
docs/review/her2-temprano/2026-11-01-estado-completo.md:1484:| 18 | `7f93f383` | ¿Cuáles fueron los endpoints primarios y secundarios del ... | **NSABP B-31 / NCCTG N9831** | `published` |
docs/review/rh-her2neg-metastasico/2026-11-01-estado-completo.md:242:| 18 | `5fa0ef87` | Tier 2 | `luminal_b_her2neg` | ¿Cuál es la indicación inmediata para el control de ... | MONARCH 2 | `auto_verified` | `specialist` | ✓ OK (14) |
docs/review/rh-her2neg-temprano/2026-11-01-estado-completo.md:147:| 4 | `feb3f47e` | Tier 2 | `luminal_a` | ¿Cuál es la conducta adyuvante recomendada según el ... | RxPONDER | `auto_verified` | `specialist` | ✓ OK (14) |
docs/review/tn-metastasico/2026-11-01-estado-completo.md:108:| 10 | `a8c08446` | Tier 1 | `triple_negativo` | ¿Cuál es la conducta recomendada respecto al uso de ... | ASCENT | `auto_verified` | `specialist` | ✓ OK (14) |
docs/review/tn-temprano/2026-11-01-estado-completo.md:135:| 19 | `c75f5a11` | Tier 1 | `triple_negativo` | ¿Cuál es el tratamiento inmunosupresor sistémico de ... | KEYNOTE-522 (pCR) | `auto_verified` | `specialist` | ✓ OK (14) |
```
*Justificación:* Cero textos rotos en párrafos clínicos. Las únicas 7 coincidencias corresponden a celdas de tablas de resumen donde títulos extensos de preguntas fueron truncados con puntos suspensivos (`... |`).

#### 4c. Salida literal de los dos scripts del coordinador:
```
$ py docs/review/tools/audit_casos_coordinador.py

piezas: 0
```
```
$ py docs/review/tools/audit_cifras_coordinador.py "docs/review/*/2026-11-01-estado-completo.md"
piezas con cifras fuera de los abstracts citados: 0
```

#### 4d. Consulta a la Base de Datos (`trials` por estado):
```
Total ensayos published:     62
Total ensayos auto_verified: 9
Total ensayos en catálogo:   71
```
*Detalle de los 9 auto_verified:*
- 6 retenidos por el coordinador en la auditoría v3 (DESTINY-Breast12 `b623ec94`, EMBRACA `0ec9828f`, EMBER-3 `4f71df94`, BIG 1-98 `a8299933`, ATLAS `ffdc121d`, TRYPHAENA `d032f596`).
- 3 retenidos por el trigger de base de datos debido a registros históricos en `verification_checks` (BCIRG-006 `85421185`, ExteNET `fc8adbde`, HannaH `af778a27`).

---

### Archivos principales
- `pipeline/src/verify/utils/textIntegrity.ts` — Reglas genéricas de integridad textual con lista blanca documentada.
- `pipeline/tests/textIntegrity.test.ts` — 41 tests unitarios que verifican fallos en textos rotos reales y paso en frases legítimas.
- `scripts/apply-reparacion-v3.ts` — Script de base de datos que aplicó las correcciones de la Sección A y regla B.
- `docs/review/catalogo-ensayos/2026-11-01-veredicto-ensayos-resultado.md` — Informe generado por `apply-verdict`.
- `docs/review/*/2026-11-01-estado-completo.md` (6 archivos) — Estados completos regenerados y sincronizados.

---

### Verificación del Monorepo
- **lint:** OK (`npm run lint` pasa con 0 errores y 0 warnings en `app` y `pipeline`).
- **typecheck:** OK (`tsc --noEmit` pasa limpio en ambos workspaces).
- **tests:** 242 tests pasando en `pipeline` (17 archivos) y 94 tests pasando en `app` (36 archivos). Total: 336 tests pasando.
- **supabase/tests/run.sh:** OK (`TODAS LAS PRUEBAS PASARON` sobre la base de pruebas temporal `ot_test`).
- **check-secrets:** OK (0 credenciales secretas detectadas).

---

### Criterios de aceptación
- [x] Ejecutar `apply-verdict` con la cuenta del Coordinador IA sobre `2026-11-01-veredicto-ensayos.json` y generar `-resultado.md`.
- [x] Reportar con exactitud cualquier fallo en piezas sin forzar la publicación.
- [x] Reparar los 5 ensayos con texto roto, TRYPHAENA con valores literales corregidos y los 2 casos clínicos con regla B.
- [x] Ampliar `text_integrity` con las 3 reglas genéricas y lista blanca documentada.
- [x] Añadir tests con los 8 textos rotos reales y 10 frases legítimas documentadas (41 tests en total).
- [x] Correr verify sobre las 252 piezas del catálogo: 0 controles BLOCK fallados.
- [x] Regenerar los 6 archivos `2026-11-01-estado-completo.md`.
- [x] Salida del grep de texto roto sin falsos positivos clínicos.
- [x] Salida de `audit_casos_coordinador.py` en 0.
- [x] Salida de `audit_cifras_coordinador.py` en 0.
- [x] Confirmación del conteo de ensayos en BD (62 published, 9 auto_verified).
- [x] Reglas 17 a 22 de AGENTS.md cumplidas rigurosamente (no se redactaron veredictos, no se aprobaron preguntas/flashcards/capítulos, no se tocaron UUIDs con SQL manual).

---

### Supuestos que tomé
- Para el caso BrighTNess `3eca99be` (Opción D), se ajustó la redacción a `53 % con carboplatino y veliparib vs 31 % con paclitaxel solo (p < 0.0001)` para mantener una coherencia del 100 % entre la explicación de la opción, el rationale y el abstract oficial.

---

### Preguntas para el coordinador (bloquean o cambian el plan)
- En relación con los 3 ensayos retenidos por el trigger de base de datos (`85421185` BCIRG-006, `fc8adbde` ExteNET, `af778a27` HannaH): ¿Desea el coordinador que se proponga una migración para que el trigger `publish_requires_checks_gate` evalúe solo el registro más reciente (`ORDER BY checked_at DESC LIMIT 1`) o que se limpie la corrida histórica obsoleta de `verification_checks` mediante una migración formal?

---

### Siguiente tarea que propongo
- Emitir los veredictos de los casos retenidos o de los casos clínicos de la Primera Ola para su posterior aplicación controlada mediante `apply-verdict`.
