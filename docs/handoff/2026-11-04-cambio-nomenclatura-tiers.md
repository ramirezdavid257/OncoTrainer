# Reporte de Entrega · Cambio de Nomenclatura de Tiers

## REPORTE · Cambio de Nomenclatura de Tiers (Decisión Dr. David Ramírez) · 2026-11-04

### Estado
Terminada

---

### Qué se hizo
- **Equivalencias de nomenclatura implementadas estrictamente**:
  - `tier 3` → **"Recursos limitados"** (descripción asistencial: *sistema público, sin pago de bolsillo*).
  - `tier 2` → **"Recursos limitados con pago parcial"** (descripción asistencial: *la paciente puede costear algunos recursos de su bolsillo*).
  - `tier 1` → **"Acceso completo"** (descripción asistencial: *sistema de salud de alto ingreso o seguro internacional*).
  - Prohibición cumplida: Cero aseguradoras específicas mencionadas en todo el sistema.
- **Base de datos remota Supabase**: La columna `tier` permanece como entero `1`, `2` o `3` en todas las tablas (`questions`, `profiles`, `drugs`, etc.), sin alterar el esquema relacional.
- **App & UI**: Actualizadas todas las cadenas visibles, etiquetas, insignias (`TierBadge`), selector de práctica (`PracticeSelector`), onboarding y dev kit desde `src/i18n/es.json`. No queda ningún texto visible con "Tier 1/2/3" o "Nivel 1/2/3".
- **Documentación y Prompts**: Actualizados `docs/TIERS.md` y `docs/PRODUCT.md`. Recompilado `pipeline/data/tiers.json`. Creadas nuevas plantillas versionadas: `caso_clinico.v6.md`, `pregunta_control.v3.md`, `farmaco.v2.md`, `esquema.v2.md`, `nodo_algoritmo.v2.md`, `capitulo_ruta.v2.md`, `flashcard.v2.md`.
- **Verificador Automático**: Implementado nuevo control `no_legacy_tier_mentions` (severidad `block`) en `pipeline/src/verify/verifier.ts` para preguntas, flashcards y capítulos de ruta. Actualizado `scenario_and_tier_in_stem` para validar los nuevos nombres contra el valor numérico de `tier`.
- **Migración de Contenido Histórico sin UPDATEs directos**:
  - Todas las modificaciones se realizaron mediante `edit_and_approve` a través del motor `pipeline apply-verdict` utilizando la cuenta autenticada del Coordinador IA.
  - La versión superseded se conservó byte a byte; la nueva versión se creó con `version = version + 1`, se aplicaron exclusivamente los reemplazos de Tier, se ejecutó `verifySingleQuestion` y se publicó con registro de auditoría en `review_events`.
  - **Total de piezas modificadas y publicadas**: **269 piezas** (265 preguntas, 1 flashcard, 3 capítulos de ruta) con 0 fallas de verificación.
- **Despliegue a Producción**: App desplegada y activa en Vercel (`https://oncotrainer.vercel.app`).
- **Capturas E2E**: Generadas capturas a 390 px de ancho en mobile viewport del selector y del caso clínico con la nueva insignia.

---

### Conteo Total de Piezas Modificadas (269 en total)

| Escenario / Tipo de Pieza | Piezas Evaluadas | Veredicto Aplicado | Nueva Versión | Estado Final |
|---|---|---|---|---|
| `flashcards-chapters` | 4 | `edit_and_approve` (4) | v2 | `published` (4/4) |
| `tn-metastasico` (preguntas) | 40 | `edit_and_approve` (40) | v2 | `published` (40/40) |
| `tn-temprano` (preguntas) | 40 | `edit_and_approve` (40) | v2 | `published` (40/40) |
| `rh-metastasico` (preguntas) | 40 | `edit_and_approve` (40) | v2 | `published` (40/40) |
| `rh-adyuvante` (preguntas) | 40 | `edit_and_approve` (40) | v2 / v3 | `published` (40/40) |
| `her2-metastasico` (preguntas) | 40 | `edit_and_approve` (40) | v2 | `published` (40/40) |
| `her2-temprano` (preguntas) | 65 | `edit_and_approve` (65) | v2 | `published` (65/65) |
| **TOTAL GENERAL** | **269** | **edit_and_approve (269)** | **v2 / v3** | **published (269/269)** |

---

### 5 Ejemplos Antes / Después

#### Ejemplo 1 · Pregunta `a63b0f7b-29d1-4fb2-8b41-cefa29b044aa` (RH+/HER2− metastásico · Tier 3)
- **Campo `vignette`**:
  - *Antes (v2)*: `...Mantiene ECOG 1 con función hepática y renal conservadas. Contexto: recursos restringidos [Tier 3].`
  - *Después (v3)*: `...Mantiene ECOG 1 con función hepática y renal conservadas. Contexto: Recursos limitados.`
- **Campo `rationale`**:
  - *Antes (v2)*: `...En recursos óptimos (Tier 1), las opciones preferentes en enfermedad HER2-low pretratada incluyen anticuerpos conjugados... Sin embargo, en un entorno de recursos restringidos (Tier 3), la capecitabina en monoterapia por vía oral es el estándar más efectivo y tolerable...`
  - *Después (v3)*: `...En acceso completo, las opciones preferentes en enfermedad HER2-low pretratada incluyen anticuerpos conjugados... Sin embargo, en un entorno de recursos limitados, la capecitabina en monoterapia por vía oral es el estándar más efectivo y tolerable...`
- **Explicación opción A**:
  - *Antes (v2)*: `...Sin embargo, en el contexto de recursos restringidos (Tier 3), los conjugados anticuerpo-fármaco no están disponibles.`
  - *Después (v3)*: `...Sin embargo, en el contexto de recursos limitados, los conjugados anticuerpo-fármaco no están disponibles.`

#### Ejemplo 2 · Pregunta `00fc75a7-0e80-4908-8028-1d32b585cbf8` (Triple negativo metastásico · Tier 3)
- **Campo `vignette`**:
  - *Antes (v1)*: `Contexto: Recursos Nivel 3 (Tier 3). Paciente femenina de 50 años, perimenopáusica, ECOG 2...`
  - *Después (v2)*: `Contexto: Recursos limitados. Paciente femenina de 50 años, perimenopáusica, ECOG 2...`
- **Campo `stem`**:
  - *Antes (v1)*: `¿Cuál es la estrategia de primera línea más prudente en esta paciente con enfermedad visceral sintomática en Tier 3?`
  - *Después (v2)*: `¿Cuál es la estrategia de primera línea más prudente en esta paciente con enfermedad visceral sintomática en recursos limitados?`
- **Campo `rationale`**:
  - *Antes (v1)*: `Ante un cáncer de mama triple negativo con afectación visceral sintomática en un entorno de recursos limitados (Tier 3)...`
  - *Después (v2)*: `Ante un cáncer de mama triple negativo con afectación visceral sintomática en un entorno de recursos limitados...`

#### Ejemplo 3 · Pregunta `047b6344-57e0-4a26-8c3b-3d4eed20815c` (Triple negativo temprano · Tier 2)
- **Campo `vignette`**:
  - *Antes (v2)*: `...La paciente presenta un excelente estado funcional (ECOG 0). Contexto: recursos intermedios [Tier 2].`
  - *Después (v3)*: `...La paciente presenta un excelente estado funcional (ECOG 0). Contexto: Recursos limitados con pago parcial.`
- **Campo `rationale`**:
  - *Antes (v2)*: `...constituyendo la mejor opción terapéutica disponible en Tier 2.`
  - *Después (v3)*: `...constituyendo la mejor opción terapéutica disponible en recursos limitados con pago parcial.`
- **Explicación opción B**:
  - *Antes (v2)*: `...representa una alternativa estándar eficaz y bien tolerada en Tier 2 para tumores de riesgo intermedio.`
  - *Después (v3)*: `...representa una alternativa estándar eficaz y bien tolerada en recursos limitados con pago parcial para tumores de riesgo intermedio.`

#### Ejemplo 4 · Flashcard `b850a7e9-2f48-4a6b-91d4-c72b7772bc87` (HER2 temprano)
- **Campo `back`**:
  - *Antes (v1)*: `Proporciona una opción respaldada de no inferioridad de 6 meses para pacientes con toxicidad cardíaca o centros con recursos restringidos (Tier 3) y desabastecimiento farmacéutico.`
  - *Después (v2)*: `Proporciona una opción respaldada de no inferioridad de 6 meses para pacientes con toxicidad cardíaca o centros con recursos limitados y desabastecimiento farmacéutico.`

#### Ejemplo 5 · Capítulo de Ruta `488f8e50-8378-4612-af68-21c9af9f882a` (HER2 temprano)
- **Campo `narrative`**:
  - *Antes (v1)*: `...Por ello, las guías internacionales reservan el doble bloqueo adyuvante para enfermedad ganglionar positiva en sistemas de salud de recursos óptimos (Tier 1), reconociendo además la mayor incidencia de diarrea de grado 3 o superior (9.8 % vs 3.7 %).`
  - *Después (v2)*: `...Por ello, las guías internacionales reservan el doble bloqueo adyuvante para enfermedad ganglionar positiva en sistemas de salud de acceso completo, reconociendo además la mayor incidencia de diarrea de grado 3 o superior (9.8 % vs 3.7 %).`

---

### Archivos Principales
- `app/src/i18n/es.json` — Catálogo i18n con títulos y descripciones de los nuevos Tiers.
- `app/src/design-system/components/TierBadge/TierBadge.tsx` — Mapeo visual centralizado a los nuevos nombres.
- `app/src/features/practice/components/PracticeSelector.tsx` — Nota explicativa de práctica adaptada a los nuevos nombres.
- `docs/TIERS.md` — Definición normativa aprobada y tabla de medicamentos por nivel.
- `docs/PRODUCT.md` — Especificación de producto y reglas de presentación de casos.
- `pipeline/src/verify/verifier.ts` — Control `no_legacy_tier_mentions` (block) y nuevo parser en `scenario_and_tier_in_stem`.
- `pipeline/prompts/*.v2.md` y `pipeline/prompts/caso_clinico.v6.md` — Nuevas plantillas versionadas para generación futura.
- `docs/review/tier-nomenclatura/` — Veredictos auditables aplicados y actas markdown de resultado por escenario.
- `docs/handoff/screenshots/` — Capturas de pantalla e2e a 390 px.

---

### Verificación
- **lint**: ok (`eslint src/ --max-warnings 0` en app y pipeline; 0 errores, 0 warnings).
- **typecheck**: ok (`tsc --noEmit` en app y pipeline; 0 errores).
- **tests**:
  - `pipeline`: **272 pasan / 0 fallan** (17 suites).
  - `app`: **102 pasan / 0 fallan** (38 suites).
- **Auditoría en base de datos**: **0 piezas activas** (`published` o `draft_ai`) con mención obsoleta de Tiers.
- **Despliegue Vercel**: `https://oncotrainer.vercel.app` (Estado: `READY`, producción).
- **Capturas (390 px)**:
  - `docs/handoff/screenshots/09-practice-selector-new-tiers-390px.png`
  - `docs/handoff/screenshots/10-case-view-new-tier-badge-390px.png`

---

### Criterios de Aceptación
- [x] El campo `tier` en la base de datos se mantiene intacto como 1/2/3 numérico.
- [x] La interfaz visible utiliza exclusivamente los nuevos nombres ("Acceso completo", "Recursos limitados con pago parcial", "Recursos limitados") desde `src/i18n/es.json`.
- [x] `docs/TIERS.md`, `docs/PRODUCT.md` y todas las plantillas de `pipeline/prompts/` actualizados con nuevas versiones.
- [x] Verificador rechaza textos con menciones obsoletas de Tier (`no_legacy_tier_mentions`) y valida los nuevos nombres con pruebas unitarias.
- [x] Contenido existente actualizado mediante `edit_and_approve` con inmutabilidad byte a byte del historial, registro en `review_events` y cero updates directos a contenido clínico.
- [x] Despliegue en producción completado y verificado.
- [x] Capturas a 390 px adjuntas en el reporte.

---

### Supuestos que tomé
- Para títulos de preguntas preexistentes que incluían "(Tier 2)" o "en Tier 3", se generó la versión actualizada en `changes.title` con la nueva nomenclatura para evitar que el control de integridad visible rechazara la publicación.
- En la base de datos se mantuvieron los IDs originales en estado `superseded` inmutables, vinculando la trazabilidad de la nueva versión aprobada mediante `review_events`.

---

### Siguiente tarea que propongo
- Proceder con la **Ola 2 · Lote 2 de redacción de casos clínicos**, utilizando las plantillas versionadas `caso_clinico.v6.md` y la nueva nomenclatura de contexto de recursos.
