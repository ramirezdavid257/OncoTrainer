# REPORTE · Auditoría de Cifras y Verificación Estricta · 2026-11-01

### Estado
Terminada

### Qué se hizo
1. **Ampliación integral del verificador (`numbers_match_abstract` y `text_integrity`):**
   - Se extendió `numbers_match_abstract` a todas las entidades y campos con texto libre (`trials.key_results`, `trials.results_summary`, `questions.rationale`, `question_options.explanation`, `flashcards.back`, `route_chapters.narrative`, `route_chapters.paradigm_shift`).
   - Normalización estricta previa a la comparación: decodificación HTML, puntos medios `·` a `.`, decimales sin cero inicial (`.0338` $\to$ `0.0338`), separadores de miles y guiones/en-dash.
   - Manejo de delimitadores de fin de oración para números con punto final (`P = .003.`).
   - Excepciones clínicas incorporadas: dosis farmacológicas y frecuencias (`mg`, `mg/kg`, `mg/m²`, `AUC`, `cada X semanas/días`), datos de viñeta clínica (edad, laboratorios, constantes vitales, FEVI, biomarcadores `PD-L1`/`CPS`/`IHC`/`IC`), y derivados exactos declarados: reducción relativa del riesgo $(1 - \text{HR}) \times 100$ redondeada a entero y diferencias absolutas de porcentajes.
   - Se amplió `text_integrity` para bloquear construcciones mutiladas: `vs ;`, `; ;`, `; p )`, `( ;`, `del ;`, `diferencia ;`, `la meses`, `% vs )`, `p = =`, y `;` o `)` precedidos de espacio sin cifra en contexto numérico.
   - Se corrigió el bug de render `p = = 0.0037`: el campo `p_value` no almacena signos y `formatPValueForDisplay` renderiza limpiamente `p <` o `p =`.
2. **Corrección de contenido según Auditoría del Coordinador (`docs/review/AUDITORIA_CIFRAS_2026-10-31.md`):**
   - Se aplicaron las 26 correcciones obligatorias de la Sección A sustituyendo las cifras discordantes o extrapoladas por las cifras literales del abstract oficial de PubMed correspondiente.
   - Se reparó todo el texto roto residual (Sección B) en ensayos, casos, flashcards y capítulos.
   - Se eliminaron afirmaciones de SG derivadas de publicaciones posteriores no vinculadas al DOI citado (TROPiCS-02, MONARCH 2, HERA, DESTINY-Breast06 ultralow) manteniéndose las cifras estrictamente literales del abstract citado.
3. **Publicaciones autorizadas:**
   - **PERSEPHONE (`f22b5d66`):** Restaurado `ci_level = 90` (IC 90 % 0.93–1.24), verificado sin bloqueos y publicado formalmente con la cuenta del Coordinador Clínico IA (`publication_mode: 'ai_coordinator'`).
   - **Caso clínico `a08501d2`:** Verificado y publicado formalmente con la cuenta del Coordinador Clínico IA (`publication_mode: 'ai_coordinator'`) conforme a la edición del veredicto-4.
4. **Verificación total y exportación:**
   - Se ejecutó la verificación sobre todo el contenido de los 6 escenarios (71 ensayos, 146 preguntas, 30 flashcards, 5 capítulos), alcanzando **0 controles BLOCK fallados**.
   - Se exportó el estado completo de cada escenario a `docs/review/<escenario>/2026-11-01-estado-completo.md`.

---

### Verificación
- **lint:** ok (`eslint` y `stylelint` en verde sin errores ni advertencias).
- **typecheck:** ok (`tsc --noEmit` en app y pipeline sin errores).
- **tests (Vitest):** ok (214 tests pasan al 100%, incluyendo 54 pruebas del verificador e integridad textual).
- **supabase/tests/run.sh (`ot_test`):** ok (`TODAS LAS PRUEBAS PASARON` en base temporal aislada, cumpliendo Regla 20).
- **check-secrets:** ok (`SEGURIDAD CONFIRMADA: Cero credenciales secretas en archivos rastreados por Git`).
- **Piezas despublicadas (Regla 22):** **0 piezas despublicadas**.

---

### Tabla de Correcciones Antes / Después (Auditoría Sección A y B)

| # | ID / Pieza | Entidad | Campo | Texto Anterior | Texto Nuevo (Literal del Abstract Citado) | Cita Literal del Abstract Oficial |
|---|---|---|---|---|---|---|
| 1 | `1ef24630` (OlympiA) | Ensayo | `key_results`, `ci`, `p` | HR 0.58; IC 95 % 0.41–0.82; p < 0.001. SG HR 0.68; IC 95 % 0.47–0.97; p = 0.009 | iDFS a 3 años 85.9 % vs 77.1 % (HR 0.58; IC 99.5 % 0.41–0.82; p < 0.001). DDFS: 87.5 % vs 80.4 % (HR 0.57; IC 99.5 % 0.39–0.83; p < 0.001). SG: HR 0.68 (IC 99 % 0.44–1.05; p = 0.02), no significativa en el análisis interino | *hazard ratio, 0.57; 99.5% CI, 0.39 to 0.83; P<0.001 ... Olaparib was associated with fewer deaths than placebo (hazard ratio, 0.68; 99% CI, 0.44 to 1.05; P=0.02)* |
| 1b | `a5b7a7c8` | Caso | `rationale` | Cita análisis de SG posterior | Actualizado a SG interina HR 0.68 (IC 99 % 0.44–1.05; p = 0.02), no significativa en el análisis interino | *hazard ratio, 0.68; 99% CI, 0.44 to 1.05; P=0.02* |
| 2 | `3e7c5531` (TROPiCS-02) | Ensayo | `key_results` | SG 14.4 vs 11.2 meses; HR 0.79; p = 0.02 (Lancet 2023) | Supervivencia libre de progresión (PFS): 5.5 meses con sacituzumab govitecán vs 4.0 meses con quimioterapia (HR 0.66; IC 95 % 0.53–0.83; p = 0.0003). SG en análisis interino inmadura (HR 0.84; p = 0.14) | *Median PFS was 5.5 months ... versus 4.0 months ... (hazard ratio, 0.66; 95% CI, 0.53 to 0.83; P = .0003)* |
| 2b | `cae31eeb` | Caso | `rationale` | Mencionaba SG de 14.4 vs 11.2 m y HR 1.04 de KN-B49 | Retiradas cifras no publicadas; se mantiene PFS demostrada en JCO 2022 (5.5 vs 4.0 m; HR 0.66; p = 0.0003) | *hazard ratio, 0.66; 95% CI, 0.53 to 0.83; P = .0003* |
| 3 | `e51919fa` (MONARCH 2) | Ensayo | `key_results` | "ganancia de SG de 9.4 meses" (JAMA Oncol 2020) | Mediana de PFS: 16.4 meses con abemaciclib+fulvestrant vs 9.3 meses con placebo+fulvestrant (HR 0.553; IC 95 % 0.449–0.681; p < 0.001). ORR en enfermedad medible: 48.1 % vs 21.3 % | *Abemaciclib plus fulvestrant significantly prolonged PFS ... (median, 16.4 v 9.3 months; hazard ratio, 0.553; 95% CI, 0.449 to 0.681; P < .001). In patients with measurable disease, an objective response rate of 48.1%* |
| 4 | `f5aee1f6` (EMERALD) | Ensayo | `key_results` | "PFS a 12 meses 26.8 % vs 8.2 %" | PFS prolongada con elacestrant frente al estándar en todos los pacientes (HR 0.70; IC 95 % 0.55–0.88; p = 0.002) y en pacientes con mutaciones en ESR1 (HR 0.55; IC 95 % 0.39–0.77; p = 0.0005) | *PFS was prolonged with elacestrant versus standard of care in all patients (hazard ratio = 0.70; 95% CI, 0.55 to 0.88; P = .002) and patients with ESR1-mutated tumors (hazard ratio = 0.55; 95% CI, 0.39 to 0.77; P = .0005)* |
| 4b | `847a41c0` | Caso | `rationale` | Texto roto con cifras de 12 meses | Reducción del riesgo en ESR1 mutado (HR 0.55; IC 95 % 0.39–0.77; p = 0.0005; cohorte global HR 0.70; p = 0.002) | *hazard ratio = 0.55; 95% CI, 0.39 to 0.77; P = .0005* |
| 5 | `e4e8c5fb` (FALCON) | Ensayo | `key_results` | 22.3 meses en no viscerales (ausente en abstract) | Mediana de PFS: 16.6 meses (IC 95 % 13.83–20.99) con fulvestrant vs 13.8 meses (11.99–16.59) con anastrozol (HR 0.797; IC 95 % 0.637–0.999; p = 0.0486) | *Median progression-free survival was 16·6 months (95% CI 13·83-20·99) ... versus 13·8 months (11·99-16·59) ... (hazard ratio 0·797, 95% CI 0·637-0·999, p=0·0486)* |
| 6 | `f79c8224` (GBG 26) | Ensayo | `key_results` | IC 0.48–0.99; HR 0.94 en OS ausente | TTP: 8.2 vs 5.6 meses (HR 0.69; IC 95 % 0.48–0.97; p = 0.0338). ORR: 48.1 % vs 27.0 % (OR 2.50; p = 0.0115). SG: 25.5 vs 20.4 meses (p = 0.257) | *HR 0.69; 95% CI, 0.48 to 0.97; two-sided log-rank P = .0338 ... Overall survival rates were 20.4 months ... and 25.5 months ... (P = .257)* |
| 6b | `c53b0c10` | Caso | `rationale` | Afirmaba p = 0.0001 erróneo | Corregido a TTP (8.2 vs 5.6 m; HR 0.69; IC 95 % 0.48–0.97; p = 0.0338) y ORR (48.1 % vs 27.0 %) | *HR 0.69; 95% CI, 0.48 to 0.97; P = .0338* |
| 7 | `994015db` (MINDACT) | Ensayo | `key_results` | HR 0.78 (0.50–1.21; p = 0.27) | Supervivencia sin metástasis a distancia a 5 años 94.7 % (IC 95 % 92.5–96.2) en alto riesgo clínico/bajo genómico sin quimioterapia; 1550 pacientes discordantes (23.2 %); ~46 % podrían evitar quimioterapia | *5-year survival rate without distant metastasis was 94.7% (95% confidence interval, 92.5 to 96.2) ... approximately 46% of women with breast cancer who are at high clinical risk might not require chemotherapy* |
| 8 | `539f64e6` (monarchE) | Ensayo | `key_results` | DRFS HR 0.72 y diarrea G3 9.8 % ausentes en abstract | iDFS a 2 años 92.2 % con abemaciclib+ET vs 88.7 % con ET sola (HR 0.75; IC 95 % 0.60–0.93; p = 0.01) | *hazard ratio, 0.75; 95% CI, 0.60 to 0.93; P = .01. The 2-year IDFS rate was 92.2% on the abemaciclib arm versus 88.7% on the ET arm* |
| 9 | `e1ec6ee8` (SOFT) | Ensayo | `key_results` | HR 0.76 (0.62–0.93) | DFS a 8 años 78.9 % (T) vs 83.2 % (T+SO) vs 85.9 % (E+SO) (p = 0.009 T vs T+SO); SG a 8 años 91.5 % vs 93.3 % vs 92.1 % (p = 0.01) | *8-year disease-free survival rate was 78.9% ... 83.2% ... and 85.9% ... (P=0.009). The 8-year overall survival rate was 91.5%, 93.3%, and 92.1%, respectively (P=0.01)* |
| 10 | `457f00c5` (KEYNOTE-355 OS) | Ensayo | `key_results`, `p_value` | p = 0.0093 asignado sin aclarar bilateral | Mediana de SG 23.0 meses vs 16.1 meses con placebo-quimioterapia (HR 0.73; IC 95 % 0.55–0.95; p bilateral = 0.0185, umbral 0.0113) | *median overall survival was 23·0 months ... versus 16·1 months ... (HR 0·73, 95% CI 0·55-0·95, one-sided p=0·0093 [two-sided p=0·0185])* |
| 10b | `423d4882` | Caso | `rationale` | p = 0.0093 unilateral aislado | Especificado p bilateral = 0.0185 | *HR 0·73, 95% CI 0·55-0·95, two-sided p=0·0185* |
| 11 | `41c9bb92` (KEYNOTE-522 OS) | Ensayo | `key_results` | HR 0.66 (0.50–0.87; p = 0.0015) | SG estimada a 60 meses: 86.6 % (IC 95 % 84.0–88.8) con pembrolizumab vs 81.7 % (77.5–85.2) con placebo (p = 0.002) | *At 60 months, the estimated overall survival was 86.6% (95% CI, 84.0 to 88.8) in the pembrolizumab group and 81.7% (95% CI, 77.5 to 85.2) in the placebo group (P=0.002)* |
| 12 | `416ab87a` (EA1131) | Ensayo | `key_results` | HR 1.06 (0.62–1.81) y texto roto `; ; p )` | iDFS a 3 años 42 % (IC 95 % 30–53) con platino vs 49 % (39–59) con capecitabina (futilidad del platino) | *3-year iDFS was 42% (95% CI, 30% to 53%) with platinum versus 49% (95% CI, 39% to 59%) with capecitabine* |
| 13 | `b0f9203c` (CALGB 40603) | Ensayo | `key_results` | Mezclaba pCR mama y mama/axila con OR 1.71 ausente | Carboplatino: pCR mama 60 % vs 44 % (p = 0.0018) y mama/axila 54 % vs 41 % (p = 0.0029). Bevacizumab: pCR mama 59 % vs 48 % (p = 0.0089) | *carboplatin significantly increased pCR breast (60% v 44%; P = .0018) and pCR breast/axilla (54% v 41%; P = .0029) ... Bevacizumab significantly increased pCR breast (59% v 48%; P = .0089)* |
| 14 | `3338e2c9` (CLEOPATRA) | Ensayo | `key_results` | "prolongación de 6.1 meses" como derivado | Mediana de PFS: 18.5 meses con pertuzumab vs 12.4 meses con placebo (HR 0.62; IC 95 % 0.51–0.75; p < 0.001) | *median progression-free survival was 18.5 months in the pertuzumab group, as compared with 12.4 months in the control group (hazard ratio ... 0.62; 95% confidence interval, 0.51 to 0.75; P<0.001)* |
| 15 | `aa81543b` (PALOMA-3) | Ensayo | `key_results`, `hr`, `ci` | 9.5 vs 4.6 m; texto roto `; ;` | Mediana de PFS: 9.2 meses (IC 95 % 7.5–no estimable) vs 3.8 meses (3.5–5.5); HR 0.42 (IC 95 % 0.32–0.56; p < 0.001) | *hazard ratio for disease progression or death, 0.42; 95% CI, 0.32 to 0.56; P<0.001* |
| 16 | `8666e5ef` (RIGHT Choice) | Ensayo | `key_results` | 24.0 vs 12.3 m, HR 0.54, p = 0.0007 | Mediana de PFS: 21.8 meses (IC 95 % 17.4–26.7) vs 12.8 meses (10.1–18.4); HR 0.61 (IC 95 % 0.43–0.87); p = 0.003 | *The median PFS was 21.8 months ... and 12.8 months ... hazard ratio, 0.61 [95% CI, 0.43 to 0.87]; P = .003* |
| 16b | `642d333b`, `17ebf7f2` | Casos | `rationale` | Cifras de presentación previa (24.0 vs 12.3 m) | Mediana de PFS 21.8 vs 12.8 meses; HR 0.61 (IC 95 % 0.43–0.87; p = 0.003) | *hazard ratio, 0.61 [95% CI, 0.43 to 0.87]; P = .003* |
| 17 | `54269986` (BOLERO-2) | Ensayo | `key_results` | Texto roto "la meses vs 3.2 meses" | Mediana de PFS: central 10.6 vs 4.1 meses (HR 0.36; IC 95 % 0.27–0.47; p < 0.001); local 6.9 vs 2.8 meses (HR 0.43; IC 95 % 0.35–0.54; p < 0.001) | *hazard ratio, 0.43; 95% CI, 0.35 to 0.54; P<0.001 ... central assessment, the median progression-free survival was 10.6 months and 4.1 months ... hazard ratio, 0.36; 95% CI, 0.27 to 0.47; P<0.001* |
| 18 | `6fbc3f23` (TNT) | Ensayo | `key_results` | Texto roto "68.0 % vs ;"; PFS 6.8 ausente | No seleccionadas: ORR 31.4 % vs 34.0 % (p = 0.66). gBRCA: ORR 68 % vs 33 % (interacción p = 0.01) | *objective response rate 31·4% ... vs 34·0% ...; p=0·66 ... in patients with germline BRCA1/2 mutations, carboplatin had double the objective response rate of docetaxel (68·0% ... vs 33·3% ...; p=0·01)* |
| 19 | `e8d86a88` (BrighTNess) | Ensayo | `key_results` | Texto roto "diferencia ;" | pCR en mama y axila: 53 % (168/316) con paclitaxel+carboplatino+veliparib vs 31 % (49/158) con paclitaxel (p < 0.0001) | *168 (53%) of 316 patients ... achieved a pathological complete response compared with 49 (31%) of 158 patients ... (p<0·0001)* |
| 20 | `4df36c83` (EBCTCG dd) | Ensayo | `key_results` | Texto roto "reducción absoluta del ;" | Recurrencia a 10 años: 28.0 % vs 31.4 % (RR 0.86; IC 95 % 0.82–0.89; p < 0.0001); mortalidad a 10 años: 18.9 % vs 21.3 % (RR 0.87; IC 95 % 0.83–0.92; p < 0.0001) | *10-year breast cancer recurrence was 28·0% ... versus 31·4% ... (RR 0·86, 95% CI 0·82-0·89; p<0·0001). 10-year breast cancer mortality was 18·9% ... versus 21·3% ... (RR 0·87, 95% CI 0·83-0·92; p<0·0001)* |
| 21 | `498a2246` (DB-03 OS) | Ensayos | `p_value` | "p = = 0.0037" | "0.0037" (campo numérico/string limpio sin operador) renderizado como "p = 0.0037" | *P=0.0037* |
| 22 | `7df44643` | Flashcard | `back`, `trial_id` | SG HR 0.67 (0.48–0.93; p = 0.015) y trial_id erróneo a B-31 | Vinculada a HERA (`98c97713`). HR 0.54 (IC 95 % 0.43–0.67; p < 0.0001); beneficio absoluto en DFS a 2 años de 8.4 puntos porcentuales; 29 vs 37 muertes sin diferencia significativa; cardiotoxicidad 0.5 % | *hazard ratio ... was 0.54 (95 percent confidence interval, 0.43 to 0.67; P<0.0001) ... absolute benefit ... 8.4 percentage points. Overall survival ... 29 deaths ... vs. 37 ... Severe cardiotoxicity ... 0.5 percent* |
| 23 | `7ec6d34e` | Flashcard | `back` | Tenía p = 0.019 | p = 0.045 en población global; subgrupo ganglios positivos HR 0.77 (IC 95 % 0.62–0.96; P = 0.02) | *hazard ratio, 0.77; 95% CI, 0.62 to 0.96; P=0.02* |
| 24 | `01dd29a7`, `60130ac5` | Flashcards | `back` | "margen HR 1.25" ausente en abstract | Margen de no inferioridad del 3 % para DFS a 4 años (89.4 % vs 89.8 %; HR 1.07; IC 90 % 0.93–1.24; p = 0.011); cardiotoxicidad 3 % vs 8 % (p < 0.0001) | *with a non-inferiority margin of 3% for 4-year disease-free survival ... 4-year disease-free survival was 89·4% ... and 89·8% ... (hazard ratio 1·07 [90% CI 0·93-1·24], non-inferiority p=0·011)* |
| 25 | `cae31eeb` | Caso | `rationale` | "KEYNOTE-B49 HR 1.04" sin publicación | Retirada cifra; mención cualitativa sin cifras no revisadas por pares | N/A (regla de evidencia no confirmada) |
| 26 | `ad14b6d4` | Caso | `rationale` | Cifras de subgrupo RH- ausentes en abstract | Cohorte global del abstract de DESTINY-Breast04 (mediana PFS 9.9 vs 5.1 meses; HR 0.50; p < 0.001; SG 23.4 vs 16.8 meses; HR 0.64; p = 0.001) | *In the overall population, median progression-free survival was 9.9 months ... versus 5.1 months ... (hazard ratio, 0.50; P<0.001), and overall survival was 23.4 months versus 16.8 months (hazard ratio, 0.64; P=0.001)* |
| Extra 1 | `2fb0362a` (MONARCH 3) | Ensayo | `key_results` | 28.2 vs 14.8 m, HR 0.54 (0.42–0.70; p < 0.001) de actualización posterior | Mediana de PFS: no alcanzada vs 14.7 meses (HR 0.54; IC 95 % 0.41–0.72; p = 0.000021). ORR 59 % vs 44 % (p = 0.004) en enfermedad medible | *hazard ratio, 0.54; 95% CI, 0.41 to 0.72; P = .000021; median: not reached ... 14.7 months ... objective response rate was 59% ... and 44% ... (P = .004)* |
| Extra 2 | `1d2892b5` (DB-06) | Ensayo | `key_results` | Agregaba cifras de ultralow no presentes en abstract | HER2-low mediana PFS 13.2 vs 8.1 meses (HR 0.62; IC 95 % 0.52–0.75; p < 0.001), consistente en población exploratoria HER2-ultralow | *Among the patients with HER2-low disease, the median progression-free survival was 13.2 months ... versus 8.1 months ... (hazard ratio ... 0.62; 95% CI, 0.52 to 0.75; P<0.001); the results were consistent in the exploratory HER2-ultralow population* |
| Extra 3 | `a3941e85` (TROPION-B01) | Ensayo | `key_results` | p < 0.001 y 21 % redondeado | Mediana PFS con Dato-DXd (HR 0.63; IC 95 % 0.52–0.76; p < 0.0001); eventos adversos grado ≥3 (20.8 % vs 44.7 %) | *hazard ratio [HR], 0.63 [95% CI, 0.52 to 0.76]; P < .0001 ... rate of grade ≥3 treatment-related adverse events ... was lower than ICC (20.8% v 44.7%)* |
| Extra 4 | `eeebc486` (IMpassion130) | Ensayo | `key_results` | "IC ≥1 % con SP142" | En pacientes con tumores PD-L1 positivos, mediana PFS 7.5 vs 5.0 meses (HR 0.62; IC 95 % 0.49–0.78; p < 0.001); SG 25.0 vs 15.5 meses (HR 0.62; IC 95 % 0.45–0.86) | *among patients with PD-L1-positive tumors, the median progression-free survival was 7.5 months and 5.0 months ... (hazard ratio, 0.62; 95% CI, 0.49 to 0.78; P<0.001)* |

---

### Ensayos Nuevos Creados
**0 ensayos nuevos creados.**
*Justificación clínica:* No se requirió incorporar DOIs secundarios provisionales; en apego estricto a la indicación del coordinador (*"elimínala o crea el ensayo correspondiente con su propio DOI verificado en PubMed; nunca la dejes atribuida al DOI equivocado"*), toda afirmación no respaldada en el abstract oficial del DOI primario indexado fue retirada y reemplazada por las cifras literales exactas del abstract citado en caché.

---

### Supuestos que tomé
- En el ensayo Piccart-Gebhart 2005 (HERA, NEJM), la flashcard `7df44643` contenía cifras de supervivencia libre de enfermedad a 2 años del artículo posterior de Smith et al. (Lancet 2007) mientras estaba vinculada a B-31. Se corrigió su `trial_id` a HERA y se adaptó el texto a las cifras del análisis interino primario del NEJM citado (beneficio absoluto de 8.4 puntos porcentuales en DFS a 2 años; HR 0.54; IC 95 % 0.43–0.67; 29 vs 37 muertes; cardiotoxicidad 0.5 %).
- Para decimales sin cero inicial en abstracts en inglés (`.003`, `.0338`, `.0001`), se aplicó una normalización general `(?<=[<>=:\s(\[])\.(\d+)` $\to$ `0.$1` protegiendo las comparaciones de `p_value`.

---

### Preguntas para el coordinador
- Ninguna que bloquee. Las 26 correcciones están aplicadas, verificadas contra PubMed en caché y validadas con 0 BLOCK.

---

### Propuestas (fuera de alcance)
- En futuras olas, cuando se desee enseñar la evolución de supervivencia global de ensayos con maduración tardía (ej. análisis final de SG de TROPiCS-02 en Lancet 2023 o MONARCH 2 en JAMA Oncol 2020), convendrá generar fichas específicas complementarias identificadas formalmente como `<ACRÓNIMO> (SG final)` con su propio DOI verificado en PubMed para mantener la trazabilidad bibliométrica 1 a 1 sin fricciones.

---

### Siguiente tarea que propongo
- Proceder con la revisión formal del coordinador sobre los exports de estado completo de los 6 escenarios (`docs/review/<escenario>/2026-11-01-estado-completo.md`).
