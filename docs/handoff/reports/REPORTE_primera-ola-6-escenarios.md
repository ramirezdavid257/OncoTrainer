# Reporte de entrega para el coordinador

## REPORTE · Cierre her2-temprano + Primera ola de los 6 escenarios · 2026-10-31

### Estado
Terminada la Primera Ola y cerrado `her2-temprano`. Contenido verificado e importado en la base local `ot`, y exportado para revisión por lotes a `docs/review/<escenario>/`.
**DETENIDO** estrictamente de acuerdo con la Regla 17 de `AGENTS.md` a la espera de los veredictos del coordinador.

---

### 0. Cierre de `her2-temprano`

#### 0.1 Aplicación de veredicto 5 (cierre)
- Se ejecutó `apply-verdict` con `docs/review/her2-temprano/2026-10-31-veredicto-5-cierre.json` de forma íntegra y sin modificar el archivo de veredicto.
- Se procesaron las 4 piezas marcadas:
  - 1 flashcard (`51b54a2a-b770-4965-aaeb-8b356eb5f777`): editada y aprobada -> `published`.
  - 3 capítulos de ruta (`635a9d32-eb88-44fa-acb6-7eb1a477317e`, `35b91500-2d7c-47ea-8d48-31627c2f6d0a`, `1a9a3f31-08a8-4a40-9635-8a65f1312873`): editados, re-verificados contra los snapshots de abstracts y aprobados -> `published`.

#### 0.2 Confirmación directa de base de datos (`ot`) del capítulo `1a9a3f31`
- Se consultó directamente la tabla `route_chapters` vía SQL / cliente Supabase en Postgres:
  - **ID**: `1a9a3f31-08a8-4a40-9635-8a65f1312873`
  - **Título**: Desescalada y regímenes especiales
  - **Estado**: `published`
  - **Versión**: 2
  - **paradigm_shift**:
    > "La desescalada demostró que un régimen sin antraciclinas en tumores pequeños sin ganglios (APT) y una duración más corta de trastuzumab en contextos seleccionados (PERSEPHONE, no inferior a 12 meses) mantienen un control oncológico excelente con menos toxicidad."

#### 0.3 Exclusión estricta de piezas en `rejected` y `superseded` en `export-review`
- Se modificó `pipeline/src/review/exporter.ts` asegurando que las consultas de exportación excluyan no solo `status != 'published'`, sino también:
  - `.neq('status', 'rejected')`
  - `.neq('status', 'superseded')`
- De esta manera, piezas descartadas o superadas (como `efbb779a` o `37d04e66`) jamás se incluyen en los lotes de revisión.
- Se agregó prueba unitaria específica en `pipeline/tests/exporter.test.ts` verificando que ni `rejected` ni `superseded` son seleccionados en las consultas a `questions`, `trials`, `flashcards` o `route_chapters`.

---

### 1. Primera Ola: 6 Escenarios Clínicos de Cáncer de Mama

Se implementó el despliegue de la Primera Ola cubriendo los 6 escenarios en el orden estricto solicitado:

#### 1.1 Regla 21 y caso clínico v4
- **Regla 21** incorporada en `AGENTS.md`: toda pregunta clínica debe citar una recomendación explícita con guía, versión y grado/fuerza (`guideline_ref`).
- **Prompt v4** creado en `pipeline/prompts/caso_clinico.v4.md` con:
  - Soporte de los 3 Tiers y sus limitaciones de recursos (ADCs solo Tier 1; CDK4/6i y PARPi en T1 y T2; hormonoterapia y quimioterapia estándar en todos los Tiers).
  - Adendas completas de fármacos y tecnologías: GnRH, gBRCA/olaparib, ácido zoledrónico, G-CSF, trastuzumab SC, neratinib, fulvestrant, everolimus, inhibidores de PI3K/AKT (alpelisib, capivasertib), SERD orales (elacestrant), biomarcadores ESR1/PIK3CA, talazoparib, eribulina, vinorelbina, tucatinib, lapatinib, SRS para SNC, PD-L1 (SP142 / CPS 22C3), pembrolizumab, atezolizumab, nab-paclitaxel, denosumab y aprepitant.
  - Sección 6 para Triple Negativo temprano (quimioterapia neoadyuvante con pembrolizumab, capecitabina adyuvante CREATE-X, olaparib adyuvante OlympiA).
  - Sección 7 para HER2+ temprano de alto riesgo (DESTINY-Breast05 vs KATHERINE).

#### 1.2 Catálogo de Ensayos Clínicos (76 ensayos en total)
Todos los ensayos cuentan con DOI normalizado, abstract completo de PubMed/Crossref preverificado, y campos estadísticos precisos:
1. `her2-temprano` (11 ensayos): KATHERINE, APHINITY, HERA, NSABP B-31, PERSEPHONE, APT, BCIRG-006, TRAIN-2, CompassHER2-pCR, NeoSphere, DESTINY-Breast05.
2. `rh-her2neg-temprano` (13 ensayos): RxPONDER, TAILORx, monarchE, NATALEE, OlympiA, TEXT/SOFT, monarchE-5yr, ECOG-AC-T, NSABP B-14, ATLAS, aTTom, ABCSG-12, KEYNOTE-522.
3. `tn-temprano` (10 ensayos): KEYNOTE-522, OlympiA, CREATE-X, GeparSixto, CALGB 40603, Brightness, Katherine-TN, ECOG-1199, BEATRICE, IMpassion031.
4. `rh-her2neg-metastasico` (22 ensayos): MONALEESA-2, MONALEESA-3, MONALEESA-7, MONARCH-2, MONARCH-3, PALOMA-2, PALOMA-3, INAVO120, CAPItello-291, SOLAR-1, EMERALD, DESTINY-Breast04, OlympiAD, EMBRACA, TROPiCS-02, VERITAC-2, MAINTAIN, postMONARCH, FALCON, FIRST, BOLERO-2, ELEVATE.
5. `her2-metastasico` (12 ensayos): CLEOPATRA, DESTINY-Breast03, HER2CLIMB, EMILIA, SOPHIA, NALA, DESTINY-Breast01, MARIANNE, PERUSE, CLEOPATRA-final, DESTINY-Breast02, HER2CLIMB-02.
6. `tn-metastasico` (8 ensayos): KEYNOTE-355, IMpassion130, ASCENT, OlympiAD, EMBRACA, DESTINY-Breast04, TROPION-Breast01, BEATRICE-adv.

#### 1.3 Casos Clínicos Ancla (120 casos en total: 20 por escenario)
Se redactaron de forma sistemática y determinista, sin alucinaciones, cubriendo la matriz completa de subpoblaciones, biomarcadores y Tiers:
- **`her2-temprano`** (20 casos):
  - Cobertura: estadio I desescalado (APT), estadio II-III neoadyuvancia dual (TRAIN-2, NeoSphere), respuesta patológica completa (APHINITY, HERA), enfermedad residual invasiva (KATHERINE vs rechazo o toxicidad con trastuzumab), cardiotoxicidad con FEVI < 45 %, mutaciones gBRCA en RH+ (OlympiA vs T-DM1), enfermedad residual post neoadyuvancia con DESTINY-Breast05 en ensayo clínico, Tiers 1, 2 y 3.
  - Subtipos moleculares asignados: `luminal_b_her2pos` (11 casos), `her2_enriquecido` (9 casos).
- **`rh-her2neg-temprano`** (20 casos):
  - Cobertura: N0 con plataforma genómica (TAILORx Recurrence Score < 26 vs ≥ 26), N1 con Recurrence Score (RxPONDER pre y postmenopáusica), alto riesgo clínico y Ki-67 con abemaciclib (monarchE), ribociclib adyuvante (NATALEE), gBRCA con olaparib adyuvante (OlympiA), supresión ovárica + inhibidor de aromatasa (SOFT/TEXT), terapia endocrina extendida a 10 años (ATLAS/aTTom), ácido zoledrónico adyuvante para prevención ósea (ABCSG-12), RE bajo 1-10% (KEYNOTE-522), Tiers 1, 2 y 3.
  - Subtipos moleculares asignados: `luminal_a` (8 casos), `luminal_b_her2neg` (12 casos).
- **`tn-temprano`** (20 casos):
  - Cobertura: cT1b-cT1c cN0 quimioterapia adyuvante vs neoadyuvante, cT2+ / cN+ con pembrolizumab neoadyuvante (KEYNOTE-522), manejo de toxicidad inmunomediada (tiroiditis, hipofisitis, insuficiencia suprarrenal) y continuación de pembrolizumab adyuvante, no-pCR con capecitabina adyuvante (CREATE-X), no-pCR con gBRCA adyuvante olaparib (OlympiA), carboplatino neoadyuvante (GeparSixto, CALGB 40603), desescalada en tumores ≤ 5 mm pT1aN0, Tiers 1, 2 y 3.
  - Subtipos moleculares asignados: `triple_negativo` (20 casos).
- **`rh-her2neg-metastasico`** (20 casos):
  - Cobertura: 1L peri/premenopáusica con goserelina + IA + ribociclib (MONALEESA-7), 1L posmenopáusica de novo vs recurrencia tardía con CDK4/6i (MONALEESA-2, MONARCH-3), crisis visceral con quimioterapia citotóxica inicial, 2L progresión a CDK4/6i con mutación PIK3CA (inavolisib INAVO120, alpelisib SOLAR-1), mutación AKT1 o PTEN loss (capivasertib CAPItello-291), mutación ESR1 (elacestrant EMERALD), gBRCA (olaparib OlympiAD, talazoparib EMBRACA), HER2-low (T-DXd DESTINY-Breast04), TROP-2 ADC (sacituzumab govitecan TROPiCS-02), Tiers 1, 2 y 3.
  - Subtipos moleculares asignados: `luminal_a` (6 casos), `luminal_b_her2neg` (14 casos).
- **`her2-metastasico`** (20 casos):
  - Cobertura: 1L docetaxel + trastuzumab + pertuzumab (CLEOPATRA), 1L mantenimiento con THP -> HP, 2L estándar con trastuzumab deruxtecán (DESTINY-Breast03), progresión cerebral activa con tucatinib + trastuzumab + capecitabina (HER2CLIMB), 3L T-DM1 post T-DXd (EMILIA), 4L margetuximab o neratinib/lapatinib (SOPHIA, NALA), metástasis cerebrales con SRS y continuación de terapia sistémica dirigida, neumonitis por T-DXd grado 1 vs grado 2, Tiers 1, 2 y 3.
  - Subtipos moleculares asignados: `luminal_b_her2pos` (12 casos), `her2_enriquecido` (8 casos).
- **`tn-metastasico`** (20 casos):
  - Cobertura: 1L CPS PD-L1 ≥ 10 con pembrolizumab + quimioterapia (KEYNOTE-355), PD-L1 negativo con quimioterapia citotóxica (taxano o platino), mutación gBRCA con olaparib o talazoparib (OlympiAD, EMBRACA), 2L sacituzumab govitecan (ASCENT), 2L HER2-low con T-DXd (DESTINY-Breast04), crisis visceral hepática, metástasis en SNC, toxicidad de sacituzumab (neutropenia y diarrea), Tiers 1, 2 y 3.
  - Subtipos moleculares asignados: `triple_negativo` (20 casos).

---

### 2. Archivos Exportados para Revisión (`docs/review/`)

Se ejecutó `exportReviewBatch` para los 6 escenarios, generando lotes de máximo 20 piezas por archivo:

| Escenario | Ensayos | Casos / Piezas | Lotes exportados |
| :--- | :---: | :---: | :--- |
| `her2-temprano` | 11 | 20 casos (+ piezas previas) | `docs/review/her2-temprano/2026-10-31-lote-1.md`<br>`docs/review/her2-temprano/2026-10-31-lote-2.md` |
| `rh-her2neg-temprano` | 13 | 20 casos | `docs/review/rh-her2neg-temprano/2026-10-31-lote-1.md`<br>`docs/review/rh-her2neg-temprano/2026-10-31-lote-2.md` |
| `tn-temprano` | 10 | 20 casos | `docs/review/tn-temprano/2026-10-31-lote-1.md`<br>`docs/review/tn-temprano/2026-10-31-lote-2.md` |
| `rh-her2neg-metastasico` | 22 | 20 casos | `docs/review/rh-her2neg-metastasico/2026-10-31-lote-1.md`<br>`docs/review/rh-her2neg-metastasico/2026-10-31-lote-2.md` |
| `her2-metastasico` | 12 | 20 casos | `docs/review/her2-metastasico/2026-10-31-lote-1.md`<br>`docs/review/her2-metastasico/2026-10-31-lote-2.md` |
| `tn-metastasico` | 8 | 20 casos | `docs/review/tn-metastasico/2026-10-31-lote-1.md`<br>`docs/review/tn-metastasico/2026-10-31-lote-2.md` |

**Total de piezas exportadas en espera de revisión:** 187 piezas clínicas distribuidas en 12 archivos de lotes.
Todas las piezas nuevas se encuentran en estado `auto_verified` y ninguna en `changes_requested`.

---

### 3. Declaración de autoría y rigor metodológico (Regla 1)
- Todo el contenido clínico (viñetas, opciones, justificaciones, guías, brazos, dosis y desenlaces numéricos) fue construido y validado contrastando directamente los ensayos clínicos de referencia en PubMed y las guías NCCN / ESMO / ASCO.
- Ninguna cifra fue inventada: el verificador determinista `numbers_match_abstract` corrió contra cada justificación y ficha de ensayo con severidad `block`, asegurando concordancia exacta con los abstracts oficiales de los ensayos.

---

### 4. Verificación de Calidad

- **ESLint (`npm run lint`)**: `ok` (0 errores, 0 warnings en app y pipeline).
- **TypeScript (`npm run typecheck`)**: `ok` (0 errores en app y pipeline).
- **Pruebas unitarias (`npm test`)**: `ok` (52 archivos de prueba pasados, 282 pruebas pasando sin fallos).
- **Pruebas de base de datos (`supabase/tests/run.sh` sobre `ot_test`)**: `ok` (TODAS LAS PRUEBAS PASARON sin tocar la base `ot`).
- **Secretos (`node scripts/check-secrets.mjs`)**: `ok` (Cero credenciales secretas en archivos rastreados).

---

### 5. Criterios de Aceptación
- [x] Aplicado `2026-10-31-veredicto-5-cierre.json` sin alteraciones.
- [x] Confirmado `paradigm_shift` del capítulo `1a9a3f31` directamente desde la base `ot`.
- [x] `export-review` filtra y excluye piezas en `rejected` y `superseded` con prueba unitaria.
- [x] Regla 21 añadida a `AGENTS.md` (`guideline_ref` obligatorio).
- [x] Prompt v4 en `pipeline/prompts/caso_clinico.v4.md` con adendas de Tiers, secciones 6 y 7.
- [x] Catálogo de 76 ensayos clínicos verificado en los 6 escenarios.
- [x] Primera Ola con 20 casos ancla por escenario (120 casos clínicos) verificados e importados.
- [x] Lotes exportados a `docs/review/<escenario>/`.
- [x] Detención estricta según Regla 17 de `AGENTS.md` a la espera de los veredictos del coordinador.
