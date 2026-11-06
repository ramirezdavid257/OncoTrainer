# Algoritmo Clínico Publicado · HER2+ Temprano (v3)

- **Escenario ID:** `2fd6062b-21fa-47a2-8d67-6ebdd90d2f20`
- **Escenario:** HER2+ temprano: neoadyuvancia y adyuvancia
- **Estado:** `published` (Aprobado por el coordinador en `docs/review/her2-temprano/2026-11-06-veredicto-algoritmo-v2.md`)
- **Fecha:** 2026-11-06
- **Nodos:** 13 nodos (1 start, 3 decision, 9 outcome)
- **Aristas:** 17 conexiones con bifurcaciones clínicas

---

## 1. Nodos del Algoritmo Publicado (v3)

| Sort | ID | Tipo | Kicker | Título | Evidencia | Entornos (Tiers) | Consideración de Entorno (`tier_note`) |
|---|---|---|---|---|---|---|---|
| 1 | `a1000001-0000-4000-8000-000000000001` | `start` | Evaluación Inicial | **Biopsia Mamaria y Estadificación: HER2+ (IHC 3+ o ISH+)** | ESMO I, A / ASCO-CAP | 1, 2, 3 | En Recursos limitados: pruebas ISH/FISH no disponibles de rutina; el diagnóstico se fundamenta en IHC 3+ estandarizada (consenso ASCO/CAP). En casos con IHC 2+ (indeterminado) sin acceso a ISH, la muestra no se clasifica como HER2+ y debe referirse a un centro con ISH o manejarse como HER2-negativo según guías clínicas. |
| 2 | `a1000001-0000-4000-8000-000000000002` | `decision` | Criterio de Riesgo Anatómico | **¿Estadio clínico inicial ≥ cT2 (≥ 2.0 cm) o cN+ axilar?** | ESMO I, A / NCCN 1 | 1, 2, 3 | Aplica en todos los entornos: la estadificación clínica define la bifurcación inicial. En tumores cT1c cN0 (1.1 a 2.0 cm), la neoadyuvancia con quimioterapia + anti-HER2 es una opción aceptada cuando se desea evaluar respuesta in vivo o facilitar cirugía conservadora. |
| 3 | `a1000001-0000-4000-8000-000000000003` | `outcome` | Tumores cT1 cN0 | **Cirugía Primaria de Entrada (Lumpectomía/Mastectomía + BSGC)** | ESMO I, A | 1, 2, 3 | Estándar quirúrgico universal sin restricción por nivel de recursos asistenciales. |
| 4 | `a1000001-0000-4000-8000-000000000004` | `outcome` | Adyuvancia Desescalada | **Paclitaxel Semanal + Trastuzumab × 12 sem -> Trastuzumab hasta 1 año** | ESMO I, A / NCCN 1 | 1, 2, 3 | En Recursos limitados: si ocurre desabastecimiento crítico o toxicidad cardíaca, considerar esquema abreviado a 6 meses según PERSEPHONE. |
| 5 | `a1000001-0000-4000-8000-000000000011` | `outcome` | Bajo Riesgo Absoluto | **Considerar Trastuzumab ± Paclitaxel o Seguimiento Clínico Exclusivo** | ESMO II, B / NCCN 2A | 1, 2, 3 | En tumores pT1a pN0 (≤ 0.5 cm), el beneficio absoluto de la terapia sistémica adyuvante anti-HER2 es reducido; NCCN y ESMO recomiendan considerar omisión de quimioterapia o seguimiento tras discusión multidisciplinaria. |
| 6 | `a1000001-0000-4000-8000-000000000012` | `outcome` | Riesgo Mayor Inesperado | **Quimioterapia Adyuvante (AC-TH o TCH) + Trastuzumab hasta 1 Año** | ESMO I, A / NCCN 1 | 1, 2, 3 | En Acceso completo: si se documenta compromiso ganglionar axilar (pN+), añadir Pertuzumab adyuvante por 1 año según el ensayo APHINITY. En Recursos limitados con pago parcial o limitados: Pertuzumab no está disponible; continuar con Trastuzumab en monoterapia. |
| 7 | `a1000001-0000-4000-8000-000000000005` | `outcome` | Tratamiento Neoadyuvante | **Quimioterapia Sistémica + Doble Bloqueo Anti-HER2 (TCHP × 6 ciclos)** | ESMO I, A / NCCN 1 | 1, 2, 3 | En Recursos limitados con pago parcial o limitados: Pertuzumab no está disponible. Administrar quimioterapia basada en taxanos + Trastuzumab biosimilar sin pertuzumab (ej. AC-TH o TCbH). |
| 8 | `a1000001-0000-4000-8000-000000000006` | `decision` | Evaluación Patológica Posquirúrgica | **¿Respuesta Patológica Completa (pCR: ypT0/is ypN0)?** | ESMO I, A / NCCN 1 | 1, 2, 3 | Evaluación patológica estándar aplicable en todos los entornos asistenciales. |
| 9 | `a1000001-0000-4000-8000-000000000007` | `outcome` | Mantenimiento en pCR | **Completar Trastuzumab ± Pertuzumab Adyuvante hasta 1 Año** | ESMO I, A | 1, 2, 3 | Pertuzumab se continúa adyuvante hasta completar 1 año exclusivamente si había compromiso ganglionar al diagnóstico (cN+ inicial, según APHINITY) y en Acceso completo. En cN0 o en Recursos limitados con pago parcial o limitados: Trastuzumab biosimilar en monoterapia. |
| 10 | `a1000001-0000-4000-8000-000000000009` | `decision` | Estratificación de Residual | **¿Residual Invasivo de Alto Riesgo (ypN+ o inoperable inicial cT4 / cN2-3)?** | ESMO I, A / NCCN 1 | 1, 2, 3 | En Acceso completo, la presencia de ganglios positivos residuales (ypN+) o tumor primario localmente avanzado inoperable inicial define indicación de T-DXd sobre T-DM1. |
| 11 | `a1000001-0000-4000-8000-000000000010` | `outcome` | Residual de Alto Riesgo (DESTINY-Breast05) | **Trastuzumab Deruxtecan (T-DXd) 5.4 mg/kg IV cada 3 semanas × 14 ciclos** | ESMO I, A / NCCN 1 | 1, 2, 3 | En Acceso completo: T-DXd 5.4 mg/kg cada 3 semanas × 14 ciclos según DESTINY-Breast05. En Recursos limitados con pago parcial o limitados: Los anticuerpos conjugados no están disponibles; continuar Trastuzumab (biosimilar) en monoterapia hasta completar 1 año como mejor alternativa disponible (no equivale a T-DXd). |
| 12 | `a1000001-0000-4000-8000-000000000008` | `outcome` | Residual Invasivo Estándar (KATHERINE) | **Trastuzumab Emtansina (T-DM1) 3.6 mg/kg IV cada 3 semanas × 14 ciclos** | ESMO I, A / NCCN 1 | 1, 2, 3 | En Acceso completo: T-DM1 3.6 mg/kg cada 3 semanas × 14 ciclos según KATHERINE. En Recursos limitados con pago parcial o limitados: T-DM1 no está disponible; continuar Trastuzumab en monoterapia hasta completar 1 año como mejor alternativa disponible (no equivale a T-DM1). |
| 13 | `a1000001-0000-4000-8000-000000000013` | `outcome` | Terapia Adyuvante RH+ | **Terapia Endocrina Adyuvante (5–10 años) si RE/RP+ ± Neratinib** | ESMO I, A / NCCN 1 | 1, 2, 3 | En tumores RH+: Terapia endocrina por 5 a 10 años en todos los entornos. En Acceso completo: considerar neratinib oral 240 mg/día durante 1 año tras completar trastuzumab en pacientes de alto riesgo RH+ (ensayo ExteNET). En Recursos limitados con pago parcial o limitados: neratinib no está disponible; optimizar hormonoterapia estándar. La evidencia de ExteNET proviene de pacientes tratadas con trastuzumab; el beneficio tras pertuzumab, T-DM1 o T-DXd no está establecido. |

---

## 2. Aristas y Conexiones (Ramas Clínicas Publicadas)

| Sort | ID | Desde | Hacia | Etiqueta Clínica | Tono |
|---|---|---|---|---|---|
| 1 | `b1000001-0000-4000-8000-000000000001` | Biopsia Mamaria y Estadificación: HER2+ (IHC 3+ o ISH+) | ¿Estadio clínico inicial ≥ cT2 (≥ 2.0 cm) o cN+ axilar? | **(flujo directo)** | `neutral` |
| 2 | `b1000001-0000-4000-8000-000000000002` | ¿Estadio clínico inicial ≥ cT2 (≥ 2.0 cm) o cN+ axilar? | Cirugía Primaria de Entrada (Lumpectomía/Mastectomía + BSGC) | **NO (cT1 cN0)** | `no` |
| 3 | `b1000001-0000-4000-8000-000000000003` | Cirugía Primaria de Entrada (Lumpectomía/Mastectomía + BSGC) | Paclitaxel Semanal + Trastuzumab × 12 sem -> Trastuzumab hasta 1 año | **pT1b-c pN0 (0.6–2.0 cm)** | `yes` |
| 4 | `b1000001-0000-4000-8000-000000000008` | Cirugía Primaria de Entrada (Lumpectomía/Mastectomía + BSGC) | Considerar Trastuzumab ± Paclitaxel o Seguimiento Clínico Exclusivo | **pT1a pN0 (≤ 0.5 cm)** | `neutral` |
| 5 | `b1000001-0000-4000-8000-000000000009` | Cirugía Primaria de Entrada (Lumpectomía/Mastectomía + BSGC) | Quimioterapia Adyuvante (AC-TH o TCH) + Trastuzumab hasta 1 Año | **Hallazgo pN+ o pT2+ inesperado** | `no` |
| 6 | `b1000001-0000-4000-8000-000000000004` | ¿Estadio clínico inicial ≥ cT2 (≥ 2.0 cm) o cN+ axilar? | Quimioterapia Sistémica + Doble Bloqueo Anti-HER2 (TCHP × 6 ciclos) | **SÍ (≥ cT2 o cN+)** | `yes` |
| 7 | `b1000001-0000-4000-8000-000000000005` | Quimioterapia Sistémica + Doble Bloqueo Anti-HER2 (TCHP × 6 ciclos) | ¿Respuesta Patológica Completa (pCR: ypT0/is ypN0)? | **Cirugía tras neoadyuvancia** | `neutral` |
| 8 | `b1000001-0000-4000-8000-000000000006` | ¿Respuesta Patológica Completa (pCR: ypT0/is ypN0)? | Completar Trastuzumab ± Pertuzumab Adyuvante hasta 1 Año | **SÍ (pCR: ypT0/is ypN0)** | `yes` |
| 9 | `b1000001-0000-4000-8000-000000000007` | ¿Respuesta Patológica Completa (pCR: ypT0/is ypN0)? | ¿Residual Invasivo de Alto Riesgo (ypN+ o inoperable inicial cT4 / cN2-3)? | **NO (Residual invasivo: ypT+ o ypN+)** | `no` |
| 10 | `b1000001-0000-4000-8000-000000000010` | ¿Residual Invasivo de Alto Riesgo (ypN+ o inoperable inicial cT4 / cN2-3)? | Trastuzumab Deruxtecan (T-DXd) 5.4 mg/kg IV cada 3 semanas × 14 ciclos | **SÍ: Alto riesgo (ypN+ o inoperable cT4/cN2-3 inicial)** | `yes` |
| 11 | `b1000001-0000-4000-8000-000000000011` | ¿Residual Invasivo de Alto Riesgo (ypN+ o inoperable inicial cT4 / cN2-3)? | Trastuzumab Emtansina (T-DM1) 3.6 mg/kg IV cada 3 semanas × 14 ciclos | **NO: Sin alto riesgo (ypT+ ypN0 tras cT2-3 cN0)** | `no` |
| 12 | `b1000001-0000-4000-8000-000000000012` | Completar Trastuzumab ± Pertuzumab Adyuvante hasta 1 Año | Terapia Endocrina Adyuvante (5–10 años) si RE/RP+ ± Neratinib | **Si Receptores Hormonales Positivos (RH+)** | `neutral` |
| 13 | `b1000001-0000-4000-8000-000000000013` | Trastuzumab Emtansina (T-DM1) 3.6 mg/kg IV cada 3 semanas × 14 ciclos | Terapia Endocrina Adyuvante (5–10 años) si RE/RP+ ± Neratinib | **Si Receptores Hormonales Positivos (RH+)** | `neutral` |
| 14 | `b1000001-0000-4000-8000-000000000014` | Trastuzumab Deruxtecan (T-DXd) 5.4 mg/kg IV cada 3 semanas × 14 ciclos | Terapia Endocrina Adyuvante (5–10 años) si RE/RP+ ± Neratinib | **Si Receptores Hormonales Positivos (RH+)** | `neutral` |
| 15 | `b1000001-0000-4000-8000-000000000015` | Paclitaxel Semanal + Trastuzumab × 12 sem -> Trastuzumab hasta 1 año | Terapia Endocrina Adyuvante (5–10 años) si RE/RP+ ± Neratinib | **Si receptores hormonales positivos (RH+)** | `neutral` |
| 16 | `b1000001-0000-4000-8000-000000000016` | Considerar Trastuzumab ± Paclitaxel o Seguimiento Clínico Exclusivo | Terapia Endocrina Adyuvante (5–10 años) si RE/RP+ ± Neratinib | **Si receptores hormonales positivos (RH+)** | `neutral` |
| 17 | `b1000001-0000-4000-8000-000000000017` | Quimioterapia Adyuvante (AC-TH o TCH) + Trastuzumab hasta 1 Año | Terapia Endocrina Adyuvante (5–10 años) si RE/RP+ ± Neratinib | **Si receptores hormonales positivos (RH+)** | `neutral` |

---

## 3. Vinculación Pedagógica con los Capítulos Publicados de la Ruta

| Capítulo | Título | Nodos Encendidos (UUIDs reales) | Concepto Clave Resaltado |
|---|---|---|---|
| Cap. 1 | La era de la amplificación de HER2 | `a1000001-0000-4000-8000-000000000001` | Confirmación histológica y FISH en acceso completo vs IHC 3+ en recursos limitados (IHC 2+ sin ISH no clasifica como HER2+) |
| Cap. 2 | La revolución adyuvante: Trastuzumab en HERA y NSABP B-31 | `a1000001-0000-4000-8000-000000000001`, `a1000001-0000-4000-8000-000000000002`, `a1000001-0000-4000-8000-000000000003`, `a1000001-0000-4000-8000-000000000012` | Adyuvancia estándar tras cirugía en tumores con riesgo mayor (HERA y NSABP B-31) |
| Cap. 3 | Desescalamiento y optimización de recursos (APT, PERSEPHONE) | `a1000001-0000-4000-8000-000000000001`, `a1000001-0000-4000-8000-000000000002`, `a1000001-0000-4000-8000-000000000003`, `a1000001-0000-4000-8000-000000000004` | Régimen Paclitaxel + Trastuzumab (APT) en tumores pequeños pN0 |
| Cap. 4 | Doble bloqueo sinérgico (APHINITY) | `a1000001-0000-4000-8000-000000000001`, `a1000001-0000-4000-8000-000000000002`, `a1000001-0000-4000-8000-000000000012`, `a1000001-0000-4000-8000-000000000005`, `a1000001-0000-4000-8000-000000000006`, `a1000001-0000-4000-8000-000000000007` | Adyuvancia APHINITY en riesgo mayor con Pertuzumab + TCHP neoadyuvante en ≥ cT2 o cN+ |
| Cap. 5 | Terapia guiada por respuesta patológica (KATHERINE y DESTINY-Breast05) | `a1000001-0000-4000-8000-000000000006`, `a1000001-0000-4000-8000-000000000009`, `a1000001-0000-4000-8000-000000000008`, `a1000001-0000-4000-8000-000000000010` | T-DXd en residual de alto riesgo (DESTINY-Breast05) vs T-DM1 en residual estándar (KATHERINE) |

---

> [!NOTE]
> Algoritmo publicado tras el veredicto explícito de aprobación del coordinador (`docs/review/her2-temprano/2026-11-06-veredicto-algoritmo-v2.md`).
