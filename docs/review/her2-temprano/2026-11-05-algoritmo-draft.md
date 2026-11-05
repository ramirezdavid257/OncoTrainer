# Algoritmo Clínico Draft · HER2+ Temprano (Neoadyuvancia y Adyuvancia)

- **Escenario ID:** `2fd6062b-21fa-47a2-8d67-6ebdd90d2f20`
- **Escenario:** HER2+ temprano: neoadyuvancia y adyuvancia
- **Estado:** `draft_ai` (Pendiente de veredicto del Dr. Ramírez / Coordinador)
- **Fecha:** 2026-11-05
- **Nodos:** 8 nodos (1 start, 2 decision, 5 outcome)
- **Aristas:** 7 conexiones con bifurcación clínica

---

## 1. Nodos del Algoritmo

| Sort | ID | Tipo | Kicker | Título | Evidencia | Entornos (Tiers) | Consideración de Entorno (`tier_note`) |
|---|---|---|---|---|---|---|---|
| 1 | `a1000001-0000-4000-8000-000000000001` | `start` | Evaluación Inicial | **Biopsia Mamaria y Estadificación: HER2+ (IHC 3+ o ISH+)** | ESMO I, A / ASCO-CAP | 1, 2, 3 | En Recursos limitados: pruebas ISH/FISH no disponibles de rutina; el diagnóstico se fundamenta en IHC 3+ estandarizada (consenso ASCO/CAP). |
| 2 | `a1000001-0000-4000-8000-000000000002` | `decision` | Criterio de Riesgo Anatómico | **¿Estadio clínico inicial ≥ cT2 (≥ 2.0 cm) o cN+ axilar?** | ESMO I, A / NCCN 1 | 1, 2, 3 | Aplica en todos los entornos: la estadificación clínica rigurosa define la bifurcación entre cirugía inicial vs neoadyuvancia. |
| 3 | `a1000001-0000-4000-8000-000000000003` | `outcome` | Bajo Riesgo (cT1a-b cN0) | **Cirugía Primaria de Entrada (Lumpectomía/Mastectomía + BSGC)** | ESMO I, A | 1, 2, 3 | Estándar quirúrgico universal sin restricción por nivel de recursos. |
| 4 | `a1000001-0000-4000-8000-000000000004` | `outcome` | Adyuvancia Desescalada | **Paclitaxel Semanal + Trastuzumab × 12 sem -> Trastuzumab hasta 1 año** | ESMO I, A / NCCN 1 | 1, 2, 3 | En Recursos limitados: si ocurre desabastecimiento crítico o toxicidad cardíaca, considerar esquema abreviado a 6 meses según PERSEPHONE. |
| 5 | `a1000001-0000-4000-8000-000000000005` | `outcome` | Tratamiento Neoadyuvante | **Quimioterapia Sistémica + Doble Bloqueo Anti-HER2 (TCHP × 6 ciclos)** | ESMO I, A / NCCN 1 | 1, 2, 3 | En Recursos limitados con pago parcial o limitados: Pertuzumab no está disponible. Administrar quimioterapia basada en taxanos + Trastuzumab biosimilar sin pertuzumab (ej. AC-TH o TCbH). |
| 6 | `a1000001-0000-4000-8000-000000000006` | `decision` | Evaluación Patológica Posquirúrgica | **¿Respuesta Patológica Completa (pCR: ypT0/is ypN0)?** | ESMO I, A / NCCN 1 | 1, 2, 3 | Evaluación patológica estándar aplicable en todos los entornos asistenciales. |
| 7 | `a1000001-0000-4000-8000-000000000007` | `outcome` | Mantenimiento en pCR | **Completar Trastuzumab ± Pertuzumab Adyuvante hasta 1 Año** | ESMO I, A | 1, 2, 3 | En Recursos limitados con pago parcial o limitados: Trastuzumab biosimilar en monoterapia por 1 año. |
| 8 | `a1000001-0000-4000-8000-000000000008` | `outcome` | Enfermedad Residual Invasiva | **Trastuzumab Emtansina (T-DM1) 3.6 mg/kg IV cada 3 semanas × 14 ciclos** | ESMO I, A / NCCN 1 | 1, 2, 3 | En Recursos limitados con pago parcial o limitados: Los anticuerpos conjugados (T-DM1) no están disponibles. Se continúa Trastuzumab en monoterapia hasta completar 1 año. |

---

## 2. Aristas y Conexiones (Ramas de Decisión)

| Sort | ID | Desde | Hacia | Etiqueta Clínica | Tono |
|---|---|---|---|---|---|
| 1 | `b1000001-0000-4000-8000-000000000001` | Biopsia Mamaria y Estadificación: HER2+ (IHC 3+ o ISH+) | ¿Estadio clínico inicial ≥ cT2 (≥ 2.0 cm) o cN+ axilar? | **(flujo directo)** | `neutral` |
| 2 | `b1000001-0000-4000-8000-000000000002` | ¿Estadio clínico inicial ≥ cT2 (≥ 2.0 cm) o cN+ axilar? | Cirugía Primaria de Entrada (Lumpectomía/Mastectomía + BSGC) | **NO (cT1a-b cN0)** | `no` |
| 3 | `b1000001-0000-4000-8000-000000000003` | Cirugía Primaria de Entrada (Lumpectomía/Mastectomía + BSGC) | Paclitaxel Semanal + Trastuzumab × 12 sem -> Trastuzumab hasta 1 año | **pT1b-c pN0 resecado** | `yes` |
| 4 | `b1000001-0000-4000-8000-000000000004` | ¿Estadio clínico inicial ≥ cT2 (≥ 2.0 cm) o cN+ axilar? | Quimioterapia Sistémica + Doble Bloqueo Anti-HER2 (TCHP × 6 ciclos) | **SÍ (≥ cT2 o cN+)** | `yes` |
| 5 | `b1000001-0000-4000-8000-000000000005` | Quimioterapia Sistémica + Doble Bloqueo Anti-HER2 (TCHP × 6 ciclos) | ¿Respuesta Patológica Completa (pCR: ypT0/is ypN0)? | **Cirugía tras neoadyuvancia** | `neutral` |
| 6 | `b1000001-0000-4000-8000-000000000006` | ¿Respuesta Patológica Completa (pCR: ypT0/is ypN0)? | Completar Trastuzumab ± Pertuzumab Adyuvante hasta 1 Año | **SÍ (pCR: ypT0/is ypN0)** | `yes` |
| 7 | `b1000001-0000-4000-8000-000000000007` | ¿Respuesta Patológica Completa (pCR: ypT0/is ypN0)? | Trastuzumab Emtansina (T-DM1) 3.6 mg/kg IV cada 3 semanas × 14 ciclos | **NO (Residual: ypT+ o ypN+)** | `no` |

---

## 3. Vinculación Pedagógica con los Capítulos Publicados de la Ruta

| Capítulo | Título | Nodos Encendidos | Concepto Clave Resaltado |
|---|---|---|---|
| Cap. 1 | La era de la amplificación de HER2 | `node-1-diag` | Confirmación histológica y FISH en acceso completo vs IHC 3+ en recursos limitados |
| Cap. 2 | La revolución adyuvante: Trastuzumab en HERA y NSABP B-31 | `node-1-diag`, `node-2-stage`, `node-3-surgery`, `node-7-complete` | Trastuzumab por 12 meses adyuvante tras cirugía |
| Cap. 3 | Desescalamiento y optimización de recursos (APT, PERSEPHONE) | `node-1-diag`, `node-2-stage`, `node-3-surgery`, `node-4-apt` | Régimen Paclitaxel + Trastuzumab (APT) en tumores pequeños pN0 |
| Cap. 4 | Doble bloqueo sinérgico (APHINITY) | `node-1-diag`, `node-2-stage`, `node-5-neoadj`, `node-6-pcr`, `node-7-complete` | TCHP neoadyuvante en ≥ cT2 o cN+; Trastuzumab monoterapia en Tier 2/3 |
| Cap. 5 | Terapia guiada por respuesta patológica (KATHERINE) | Los 8 nodos completos | T-DM1 en enfermedad residual (Tier 1) vs completar Trastuzumab (Tier 2/3) |

---

> [!NOTE]
> Este algoritmo se encuentra en estado `draft_ai` en la base remota. Ningún nodo ha sido autopublicado.
