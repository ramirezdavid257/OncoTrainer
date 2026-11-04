# Auditoría de cifras vs. abstract citado — 2026-10-31 (coordinador)

Fuente auditada: exports `docs/review/*/2026-10-31-lote-*.md` (estado de la BD a las 17:55) contra `pipeline/.cache/pubmed/*.json`.
Script de referencia: `docs/review/tools/audit_cifras_coordinador.py` (no es parte del pipeline; el agente debe implementar el equivalente en el verificador).

**Regla:** toda cifra de eficacia (HR, OR, IC, p, medianas, tasas, % de reducción) en `key_results`, `rationale`, `explanation` de opciones, `back` de flashcards y `narrative` de capítulos debe aparecer **literal** en el abstract del DOI citado en esa misma pieza. Si la cifra viene de otra publicación (p. ej. análisis de SG posterior), o se cita esa publicación como ensayo propio con su DOI verificado, o se elimina. Prohibido completar cifras "de memoria".

## A. Correcciones obligatorias (valores literales del abstract citado)

| # | Pieza (ID corto) | Problema | Texto correcto (literal del abstract) |
|---|---|---|---|
| 1 | OlympiA `1ef24630` (y casos que lo citen, p. ej. `a5b7a7c8`) | SG "HR 0.68; IC 95 % 0.47–0.97; p = 0.009 … significativa" viene de Geyer, Ann Oncol 2022, no del NEJM 2021 citado | SG: HR 0.68; **IC 99 % 0.44–1.05; p = 0.02**, **no significativa** en el análisis interino (umbral p < 0.01). iDFS 3 a 85.9 % vs 77.1 %; DDFS 87.5 % vs 80.4 % (HR 0.57; IC 99.5 % 0.39–0.83; p < 0.001) |
| 2 | TROPiCS-02 `3e7c5531`, caso `cae31eeb` | SG 14.4 vs 11.2, HR 0.79 (0.65–0.96), p = 0.02 es de Rugo, Lancet 2023 | Con el DOI citado (JCO 2022): PFS 5.5 vs 4.0 meses; HR 0.66 (IC 95 % 0.53–0.83; p = 0.0003); SG inmadura (HR 0.84; p = 0.14). Si se quiere la SG final, crear ensayo "TROPiCS-02 (OS)" con el DOI de Lancet 2023 verificado en PubMed |
| 3 | MONARCH 2 `e51919fa` | "ganancia de SG de 9.4 meses" es de Sledge, JAMA Oncol 2020 | PFS 16.4 vs 9.3 meses; HR 0.553 (IC 95 % 0.449–0.681; p < 0.001); ORR 48.1 % vs 21.3 %. SG: eliminar o crear ensayo "MONARCH 2 (OS)" con su DOI |
| 4 | EMERALD `f5aee1f6`, caso `847a41c0` | PFS a 12 meses 26.8 % vs 8.2 % no está en el abstract | Global: HR 0.70 (IC 95 % 0.55–0.88; p = 0.002). ESR1 mutado: HR 0.55 (IC 95 % 0.39–0.77; p = 0.0005). Eliminar 26.8/8.2 |
| 5 | FALCON `e4e8c5fb` | Cifras redondeadas y 22.3 meses (no visceral) ausente | PFS 16.6 meses (IC 95 % 13.83–20.99) vs 13.8 meses (11.99–16.59); HR 0.797 (IC 95 % 0.637–0.999; p = 0.0486). Eliminar 22.3 salvo que esté literal |
| 6 | GBG 26 `f79c8224`, caso `c53b0c10` | IC 0.48–0.99 (real 0.48–0.97); el caso dice p = 0.0001 | TTP 8.2 vs 5.6 meses; HR 0.69 (IC 95 % 0.48–0.97; p = 0.0338); ORR 48.1 % vs 27.0 % (OR 2.50; p = 0.0115); SG 25.5 vs 20.4 meses (p = 0.257) |
| 7 | MINDACT `994015db` | HR 0.78 (0.50–1.21; p = 0.27) no está en el abstract | Alto riesgo clínico/bajo genómico sin quimioterapia: supervivencia sin metástasis a distancia a 5 años 94.7 % (IC 95 % 92.5–96.2); 1550 pacientes (23.2 %); ~46 % podrían evitar quimioterapia |
| 8 | monarchE `539f64e6` | DRFS HR 0.72 (0.56–0.92) y diarrea G3 9.8 % no están en el abstract | iDFS HR 0.75 (IC 95 % 0.60–0.93; p = 0.01); iDFS a 2 años 92.2 % vs 88.7 %. Eliminar el resto |
| 9 | SOFT `e1ec6ee8` | HR 0.76 (0.62–0.93) no está en el abstract | DFS a 8 años 78.9 % (T) vs 83.2 % (T+SO) vs 85.9 % (E+SO) (p = 0.009 T vs T+SO); SG a 8 años 91.5 % vs 93.3 % vs 92.1 % (p = 0.01) |
| 10 | KEYNOTE-355 (OS) `457f00c5`, caso `423d4882` | p = 0.0093 incorrecto | CPS ≥10: SG 23.0 vs 16.1 meses; HR 0.73 (IC 95 % 0.55–0.95; **p bilateral = 0.0185**, criterio 0.0113) |
| 11 | KEYNOTE-522 (OS) `41c9bb92` | HR 0.66 (0.50–0.87; p = 0.0015) no está en el abstract | SG a 60 meses 86.6 % (IC 95 % 84.0–88.8) vs 81.7 % (77.5–85.2); p = 0.002 |
| 12 | EA1131 `416ab87a` | HR 1.06 (0.62–1.81) no está en el abstract; además texto roto "; ; p )" | iDFS a 3 años 42 % (IC 95 % 30–53) con platino vs 49 % (39–59) con capecitabina |
| 13 | CALGB 40603 `b0f9203c` | Mezcla pCR mama y mama/axila; OR 1.71 ausente | Carboplatino: pCR mama 60 % vs 44 % (p = 0.0018); pCR mama/axila 54 % vs 41 % (p = 0.0029) (p unilaterales). Bevacizumab: pCR mama 59 % vs 48 % (p = 0.0089) |
| 14 | CLEOPATRA `3338e2c9` | "prolongación de 6.1 meses" es derivado | PFS 18.5 vs 12.4 meses; HR 0.62 (IC 95 % 0.51–0.75; p < 0.001) |
| 15 | PALOMA-3 `aa81543b` | 9.5 vs 4.6 meses (de otra publicación) + texto roto "; ;" | PFS 9.2 meses (IC 95 % 7.5–NE) vs 3.8 meses (3.5–5.5); HR 0.42; p < 0.001 |
| 16 | RIGHT Choice `8666e5ef`, casos `642d333b`, `17ebf7f2` | 24.0 vs 12.3, HR 0.54, p = 0.0007 son de otra presentación | PFS 21.8 (IC 95 % 17.4–26.7) vs 12.8 meses (10.1–18.4); HR 0.61 (IC 95 % 0.43–0.87); p = 0.003 |
| 17 | BOLERO-2 `54269986` | Texto roto "la meses vs 3.2 meses" | PFS local 6.9 vs 2.8 meses (HR 0.43); central 10.6 vs 4.1 meses (HR 0.36; IC 95 % 0.27–0.47; p < 0.001) |
| 18 | TNT `6fbc3f23` | Texto roto "68.0 % vs ;"; PFS 6.8 vs 4.4 ausente | No seleccionadas: ORR 31.4 % vs 34.0 % (p = 0.66). gBRCA: ORR 68 % vs 33 % (interacción p = 0.01) |
| 19 | BrighTNess `e8d86a88` | Texto roto "diferencia ;"; IC 15–39 ausente | pCR 53 % (168/316) con paclitaxel+carboplatino+veliparib vs 31 % (49/158) con paclitaxel; p < 0.0001. Cifra del brazo paclitaxel+carboplatino solo si está literal |
| 20 | EBCTCG dosis densas `4df36c83` | Texto roto "reducción absoluta del ;" | Completar solo con cifras literales del abstract |
| 21 | DESTINY-Breast03 (OS) `498a2246` y otros | Campo estructurado "p = = 0.0037" | Bug de render/valor: el campo `p_value` no debe incluir el signo; corregir en todos los ensayos |
| 22 | Flashcards HERA `7df44643`, `940267bf` | SG HR 0.67 (0.48–0.93; p = 0.015) no está en el abstract citado | Usar cifras literales del DOI citado o citar la publicación que las contiene |
| 23 | Flashcard APHINITY `488f8e50` | p = 0.019 ausente | Valor literal del abstract |
| 24 | Flashcards PERSEPHONE `01dd29a7`, `60130ac5` | "margen HR 1.25" no está en el abstract | Margen de no inferioridad tal como lo expresa el abstract (diferencia absoluta de DFS a 4 años) |
| 25 | Caso `cae31eeb` | KEYNOTE-B49 "HR 1.04" sin DOI publicado | Eliminar la cifra; mencionar solo que no mejoró la SG (ESMO 2026, sin publicación revisada por pares) |
| 26 | Caso `ad14b6d4` | DB-04 cohorte RH−: 8.5 vs 2.9 / 18.2 vs 8.3 no están en el abstract | Citar el DOI que las contenga o usar las cifras de la cohorte global del abstract |

## B. Texto roto residual (text_integrity no lo detectó)

En los exports aparecen todavía: `vs ;`, `; ;`, `; p )`, `( ;`, `del ;`, `diferencia ;`, `la meses`, `% vs )`, `p = =`. Afecta como mínimo a PALOMA-3, BOLERO-2, TNT, FALCON, MONARCH 2, SOFT, EA1131, BrighTNess, EBCTCG dosis densas, DESTINY-Breast03, HannaH y un ensayo de rh-her2neg-temprano lote-2 ("iDFS a 2 años vs ;").

## C. Falsos positivos que el verificador NO debe marcar
- Dosis (mg, mg/kg, mg/m²): son competencia de `dosing_has_label_source`.
- Datos de la viñeta (edad, laboratorio, FEVI, tamaño tumoral, meses de tratamiento).
- p con cero inicial omitido en el abstract (".0338" = 0.0338) y separadores de miles.
- Derivados exactos declarados: reducción relativa = (1 − HR) × 100 redondeado a entero; diferencia absoluta = resta exacta de dos cifras del abstract.
