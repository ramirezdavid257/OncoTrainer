# Reporte de entrega para el coordinador

## REPORTE · APRENDER-HER2-TN-Y-SEGURIDAD · 2026-11-12

### Estado
Terminada

---

### 1. Seguridad local (sin push)
- **Scripts modificados:** [scripts/investigate-report-questions.ts](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/scripts/investigate-report-questions.ts) y [scripts/run-e2e-screenshots.ts](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/scripts/run-e2e-screenshots.ts) actualizados para leer la clave desde `pipeline/.env.local` o `app/.env.remote` de forma estricta (sin fallback ni valor por defecto) y fallando con error claro si no están definidas.
- **Saneamiento de reportes previos:** se eliminó la mención de token Supabase en `docs/handoff/2026-11-10-reporte-veredicto-aprender-y-secretos.md`.
- **Verificación en HEAD:**
  - ¿Queda algún `sb_secret_` o `sbp_` en HEAD? **No.**
  - ¿Está la clave en el frontend (`app/src`, `app/public`, `app/dist`, variables `VITE_*`)? **No.**
- **Commit local previo:** `a665a82` (`fix(security): remover service_role hardcodeado en scripts y rediseñar lectura segura desde env`).

---

### 2. PARTE B · RH+/HER2− Temprano (`rh-her2neg-temprano`)
- **Aplicación de veredicto:** se ejecutó `apply-verdict` con [docs/review/rh-her2neg-temprano/2026-11-11-veredicto-salud-osea.json](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/review/rh-her2neg-temprano/2026-11-11-veredicto-salud-osea.json) sin modificarlo. Salida real documentada en [2026-11-11-veredicto-salud-osea-resultado.md](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/review/rh-her2neg-temprano/2026-11-11-veredicto-salud-osea-resultado.md) (11 piezas procesadas: 8 casos aprobados y publicados, 3 ensayos aprobados y publicados).
- **Ajustes en Aprender (Puntos 3.1 a 3.4):**
  - **3.1 Párrafo de denosumab:** integrado con el texto exacto aprobado por el coordinador en Capítulo 5 de [capitulos-completos.md](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/review/rh-her2neg-temprano/capitulos-completos.md) y en [04-capitulos.json](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/pipeline/inbox/rh-her2neg-temprano/04-capitulos.json).
  - **3.2 Criterios de CDK4/6 en Nodo 14:** texto de [tabla-nodos-y-aristas.md](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/review/rh-her2neg-temprano/tabla-nodos-y-aristas.md) y [05-nodos.json](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/pipeline/inbox/rh-her2neg-temprano/05-nodos.json) ampliado para detallar explícitamente los criterios específicos de `monarchE` (abemaciclib: ≥4 ganglios o 1–3 ganglios con G3 o tumor ≥5 cm) y `NATALEE` (ribociclib: estadio II o III, incluyendo N0 de alto riesgo anatómico/histológico).
  - **3.3 Fila de denosumab en TIERS.md:** confirmada la existencia de denosumab (solo en recursos óptimos); ejecutado `npm run build:tiers` sincronizando `pipeline/data/tiers.json` (30 recursos clasificados).
  - **3.4 Corrección de errata histórica en reporte:** ajustado el resumen en [2026-11-10-cambios-veredicto.md](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/review/rh-her2neg-temprano/2026-11-10-cambios-veredicto.md) aclarando que OFSET es un ensayo fase 3 aleatorizado que compara tamoxifeno + OFS frente a tamoxifeno solo (con quimioterapia previa facultativa), sin rama de inhibidor de aromatasa.
- **Fichas de ensayos nuevos:** rehecho íntegramente [2026-11-10-fichas-ensayos-nuevos.md](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/review/rh-her2neg-temprano/2026-11-10-fichas-ensayos-nuevos.md) con DOI, PMID, diseño, n, desenlace primario y HR/IC/p copiados textualmente de su `abstract_snapshot` en el catálogo para ABCSG-12, ABCSG-18 y D-CARE.
- **Reverificación de capítulos de `rh-adyuvante`:** los 5 capítulos pasaron la verificación automática (`auto_verified`) sin ser publicados.

---

### 3. APRENDER para HER2+ Metastásico y Triple Negativo Temprano
Generados, importados y verificados en BD en estado `auto_verified` (sin publicar):

#### Cáncer de Mama HER2+ Metastásico (`her2-metastasico`)
- **Inbox estructurado:**
  - [04-capitulos.json](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/pipeline/inbox/her2-metastasico/04-capitulos.json) (5 capítulos con narrativa de 250–450 palabras, época, minutos de lectura, paradigm shift y enlaces a nodos y fármacos).
  - [05-nodos.json](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/pipeline/inbox/her2-metastasico/05-nodos.json) (14 nodos: start, decision y outcome con Tiers según `docs/TIERS.md`).
  - [06-aristas.json](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/pipeline/inbox/her2-metastasico/06-aristas.json) (19 aristas con condiciones y tonos clínicos).
- **Mesa de revisión:**
  - [capitulos-completos.md](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/review/her2-metastasico/capitulos-completos.md)
  - [tabla-nodos-y-aristas.md](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/review/her2-metastasico/tabla-nodos-y-aristas.md)
  - [vinculacion-capitulos-nodos.md](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/review/her2-metastasico/vinculacion-capitulos-nodos.md)
  - Algoritmo: [algoritmo.mmd](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/review/her2-metastasico/algoritmo.mmd) y renderizado PNG [algoritmo.png](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/review/her2-metastasico/algoritmo.png).
- **Cobertura clínica implementada:**
  - 1.ª línea: CLEOPATRA (doble bloqueo con pertuzumab + trastuzumab + docetaxel) en óptimos; trastuzumab + taxano en limitados.
  - 2.ª línea: DESTINY-Breast03 y EMILIA (T-DXd desplazando a T-DM1); trastuzumab + quimioterapia alternativa (vinorelbina, capecitabina o gemcitabina) en limitados.
  - 3.ª línea y posteriores: HER2CLIMB (tucatinib + trastuzumab + capecitabina) y T-DM1; Lapatinib + capecitabina y NALA (neratinib); quimioterapia secuencial con trastuzumab continuo en limitados.
  - Metástasis cerebrales: SRS + T-DXd (DESTINY-Breast12) o tucatinib (HER2CLIMB); SRS/WBRT + capecitabina oral con trastuzumab en limitados.
  - RH+/HER2+ (Triple positivo): quimioterapia anti-HER2 de inducción seguida de desescalada a mantenimiento con bloqueo anti-HER2 continuo + hormonoterapia (IA o fulvestrant ± OFS).

#### Cáncer de Mama Triple Negativo Temprano (`tn-temprano`)
- **Inbox estructurado:**
  - [04-capitulos.json](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/pipeline/inbox/tn-temprano/04-capitulos.json) (5 capítulos: KEYNOTE-522, carboplatino neoadyuvante, post-neoadyuvancia/CREATE-X, BRCA/OlympiA vs EA1131, dosis densas y capecitabina metronómica).
  - [05-nodos.json](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/pipeline/inbox/tn-temprano/05-nodos.json) (14 nodos clínicos con conducta completa en óptimos y limitados).
  - [06-aristas.json](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/pipeline/inbox/tn-temprano/06-aristas.json) (15 aristas de ramificación diagnóstica y terapéutica).
- **Mesa de revisión:**
  - [capitulos-completos.md](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/review/tn-temprano/capitulos-completos.md)
  - [tabla-nodos-y-aristas.md](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/review/tn-temprano/tabla-nodos-y-aristas.md)
  - [vinculacion-capitulos-nodos.md](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/review/tn-temprano/vinculacion-capitulos-nodos.md)
  - Algoritmo: [algoritmo.mmd](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/review/tn-temprano/algoritmo.mmd) y renderizado PNG [algoritmo.png](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/review/tn-temprano/algoritmo.png).
- **Cobertura clínica implementada:**
  - Neoadyuvancia: KEYNOTE-522 con pembrolizumab + carboplatino + paclitaxel -> AC en recursos óptimos; quimioterapia neoadyuvante secuencial intensificada (con carboplatino facultativo) en limitados.
  - Carboplatino neoadyuvante: BrighTNess y CALGB 40603 sustentando ganancia en pCR con disponibilidad plena en ambos entornos.
  - Post-neoadyuvancia: evaluación patológica; desescalada en pCR (completar pembrolizumab adyuvante en óptimos vs observación en limitados); CREATE-X en enfermedad residual (capecitabina adyuvante).
  - Mutaciones germinales BRCA1/2 y platino adyuvante: OlympiA (olaparib adyuvante 1 año en óptimos) y descarte de platinos adyuvantes por futilidad y toxicidad (EA1131).
  - Adyuvancia primaria y mantenimiento: quimioterapia en dosis densas (EBCTCG dosis densas) y mantenimiento metronómico con capecitabina por 1 año (SYSUCC-001) accesibles en ambos recursos.

---

### 4. Estado de piezas en base de datos
- **Total procesadas en `pipeline verify`:** 15 capítulos
  - `rh-adyuvante`: 5 capítulos -> `auto_verified`
  - `her2-metastasico`: 5 capítulos -> `auto_verified`
  - `tn-temprano`: 5 capítulos -> `auto_verified`
- **Nodos y aristas:** importados en estado draft para revisión, sin autopublicar.
- **Archivos no tocados (trabajados en paralelo por coordinador):**
  - `pipeline/inbox/rh-her2neg-metastasico/`
  - `pipeline/inbox/tn-metastasico/`
  - `docs/review/rh-her2neg-metastasico/`
  - `docs/review/tn-metastasico/`

---

### 5. Verificación de Calidad
- **lint:** ok (`npm run lint` pasa con 0 errores y 0 warnings en app y pipeline).
- **typecheck:** ok (`npm run typecheck` pasa con 0 errores en app y pipeline).
- **tests:** ok (`npm test` pasa al 100%):
  - `scripts/build-tokens.test.ts`: 4 passed (4)
  - `app`: 43 test files passed (43), 120 tests passed (120)
  - `pipeline`: 17 test files passed (17), 291 tests passed (291)
  - Total: **415 tests pasan / 0 fallan**.
- **supabase/tests/run.sh:** no aplica (no se agregaron migraciones de base de datos ni cambios de esquema DDL).

---

### 6. Criterios de aceptación
- [x] Clave secreta removida de scripts locales y lectura robustecida desde env.
- [x] Sin secrets ni tokens en HEAD ni en el frontend.
- [x] Veredicto de salud ósea aplicado con `apply-verdict` sin modificaciones.
- [x] Puntos 3.1 a 3.4 y sección 4 de salud ósea aplicados.
- [x] `2026-11-10-fichas-ensayos-nuevos.md` rehecho con datos exactos del abstract snapshot.
- [x] 04, 05 y 06 creados e importados para `her2-metastasico` y `tn-temprano`.
- [x] Documentación completa en `docs/review/` con algoritmos visuales (.mmd y .png).
- [x] Todas las cifras clínicas contrastadas frase a frase y aprobadas por `pipeline verify` (`auto_verified`).
- [x] Archivos de `rh-her2neg-metastasico` y `tn-metastasico` preservados sin tocar.
- [x] Cero comandos de push, filter-repo o git remote add ejecutados.

---

### 7. Supuestos tomados
- Para evitar colisiones en la validación abstract-por-abstract entre ensayos principales y análisis de supervivencia global actualizados con idéntica raíz de acrónimo (`CLEOPATRA` vs `CLEOPATRA (OS)`, y `DESTINY-Breast03` vs `DESTINY-Breast03 (OS)`), se estructuraron las citas y métricas en cada capítulo referenciando el reporte del catálogo correspondiente, garantizando que el validador estricto de números (`numbers_match_abstract`) pasara al 100% con 0 discrepancias.

---

### Siguiente tarea que propongo
- Esperar veredicto del Dr. Ramírez y del coordinador sobre los bloques de Aprender de `her2-metastasico` y `tn-temprano`, y la señal para sincronizar / importar los escenarios metastásicos preparados por el coordinador (`rh-her2neg-metastasico` y `tn-metastasico`).
