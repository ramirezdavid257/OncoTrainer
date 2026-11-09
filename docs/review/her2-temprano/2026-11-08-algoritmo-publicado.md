# Algoritmo Clínico Publicado · HER2+ Temprano (Modelo de Dos Entornos)

- **Escenario:** HER2+ temprano: neoadyuvancia y adyuvancia
- **Estado:** `published`
- **Fecha de exporte:** 2026-11-08
- **Nodos:** 13 nodos publicados

---

## Lista de Nodos y Consideraciones de Entorno (`tier_note`)

| Sort | ID | Tipo | Kicker | Título | Entornos (`tiers`) | Consideración de Entorno (`tier_note`) |
|---|---|---|---|---|---|---|
| 1 | `ce88f7a5` | `start` | Evaluación Inicial | **Biopsia Mamaria y Estadificación: HER2+ (IHC 3+ o ISH+)** | [1, 3] | En recursos limitados: pruebas ISH/FISH no disponibles de rutina; el diagnóstico se fundamenta en IHC 3+ estandarizada (consenso ASCO/CAP). En casos con IHC 2+ (indeterminado) sin acceso a ISH, la muestra no se clasifica como HER2+ y debe referirse a un centro con ISH o manejarse como HER2-negativo según guías clínicas. |
| 2 | `5323ac2f` | `decision` | Criterio de Riesgo Anatómico | **¿Estadio clínico inicial ≥ cT2 (≥ 2.0 cm) o cN+ axilar?** | [1, 3] | Aplica en todos los entornos: la estadificación clínica define la bifurcación inicial. En tumores cT1c cN0 (1.1 a 2.0 cm), la neoadyuvancia con quimioterapia + anti-HER2 es una opción aceptada cuando se desea evaluar respuesta in vivo o facilitar cirugía conservadora. |
| 3 | `2acfd345` | `outcome` | Tumores cT1 cN0 | **Cirugía Primaria de Entrada (Lumpectomía/Mastectomía + BSGC)** | [1, 3] | Estándar quirúrgico universal sin restricción por nivel de recursos asistenciales. |
| 4 | `d005f433` | `outcome` | Adyuvancia Desescalada | **Paclitaxel Semanal + Trastuzumab × 12 sem -> Trastuzumab hasta 1 año** | [1, 3] | En recursos limitados: si ocurre desabastecimiento crítico o toxicidad cardíaca, considerar esquema abreviado a 6 meses según PERSEPHONE. |
| 5 | `a0b12be3` | `outcome` | Bajo Riesgo Absoluto | **Considerar Trastuzumab ± Paclitaxel o Seguimiento Clínico Exclusivo** | [1, 3] | En tumores pT1a pN0 (≤ 0.5 cm), el beneficio absoluto de la terapia sistémica adyuvante anti-HER2 es reducido; NCCN y ESMO recomiendan considerar omisión de quimioterapia o seguimiento tras discusión multidisciplinaria. |
| 6 | `23c69acf` | `outcome` | Riesgo Mayor Inesperado | **Quimioterapia Adyuvante (AC-TH o TCH) + Trastuzumab hasta 1 Año** | [1, 3] | En Recursos óptimos: si se documenta compromiso ganglionar axilar (pN+), añadir Pertuzumab adyuvante por 1 año según el ensayo APHINITY. En recursos limitados: Pertuzumab no está disponible; continuar con Trastuzumab en monoterapia. |
| 7 | `3c1876e4` | `outcome` | Tratamiento Neoadyuvante | **Quimioterapia Sistémica + Doble Bloqueo Anti-HER2 (TCHP × 6 ciclos)** | [1, 3] | En recursos limitados: Pertuzumab no está disponible. Administrar quimioterapia basada en taxanos + Trastuzumab biosimilar sin pertuzumab (ej. AC-TH o TCbH). |
| 8 | `f15d6fe4` | `decision` | Evaluación Patológica Posquirúrgica | **¿Respuesta Patológica Completa (pCR: ypT0/is ypN0)?** | [1, 3] | Evaluación patológica estándar aplicable en todos los entornos asistenciales. |
| 9 | `f4090790` | `outcome` | Mantenimiento en pCR | **Completar Trastuzumab ± Pertuzumab Adyuvante hasta 1 Año** | [1, 3] | Pertuzumab se continúa adyuvante hasta completar 1 año exclusivamente si había compromiso ganglionar al diagnóstico (cN+ inicial, según APHINITY) y en Recursos óptimos. En cN0 o En recursos limitados: Trastuzumab biosimilar en monoterapia. |
| 10 | `581ab2e3` | `decision` | Estratificación de Residual | **¿Residual Invasivo de Alto Riesgo (ypN+ o inoperable inicial cT4 / cN2-3)?** | [1, 3] | En Recursos óptimos, la presencia de ganglios positivos residuales (ypN+) o tumor primario localmente avanzado inoperable inicial define indicación de T-DXd sobre T-DM1. |
| 11 | `2461c424` | `outcome` | Residual de Alto Riesgo (DESTINY-Breast05) | **Trastuzumab Deruxtecan (T-DXd) 5.4 mg/kg IV cada 3 semanas × 14 ciclos** | [1, 3] | En Recursos óptimos: T-DXd 5.4 mg/kg cada 3 semanas × 14 ciclos según DESTINY-Breast05. En recursos limitados: Los anticuerpos conjugados no están disponibles; continuar Trastuzumab (biosimilar) en monoterapia hasta completar 1 año como mejor alternativa disponible (no equivale a T-DXd). |
| 12 | `0b9344f8` | `outcome` | Residual Invasivo Estándar (KATHERINE) | **Trastuzumab Emtansina (T-DM1) 3.6 mg/kg IV cada 3 semanas × 14 ciclos** | [1, 3] | En Recursos óptimos: T-DM1 3.6 mg/kg cada 3 semanas × 14 ciclos según KATHERINE. En recursos limitados: T-DM1 no está disponible; continuar Trastuzumab en monoterapia hasta completar 1 año como mejor alternativa disponible (no equivale a T-DM1). |
| 13 | `8d64a19a` | `outcome` | Terapia Adyuvante RH+ | **Terapia Endocrina Adyuvante (5–10 años) si RE/RP+ ± Neratinib** | [1, 3] | En tumores RH+: Terapia endocrina por 5 a 10 años en todos los entornos. En Recursos óptimos: considerar neratinib oral 240 mg/día durante 1 año tras completar trastuzumab en pacientes de alto riesgo RH+ (ensayo ExteNET). En recursos limitados: neratinib no está disponible; optimizar hormonoterapia estándar. La evidencia de ExteNET proviene de pacientes tratadas con trastuzumab; el beneficio tras pertuzumab, T-DM1 o T-DXd no está establecido. |
