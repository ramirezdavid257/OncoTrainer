# Reporte de Entrega · Transición al Modelo de Dos Entornos (Decisión Dr. Ramírez 2026-11-06)

**Fecha:** 2026-11-06  
**Rama:** `feat/F1.4-pasada-ux`  
**Autor:** Agente Ejecutor  
**Destinatario:** Coordinador de OncoTrainer & Dr. David Ramírez  

---

## Estado
**Terminada** (FASE A e infraestructura completada al 100%; FASE B auditoría y propuesta exhaustiva completada al 100% en modo solo lectura con cero afectación de BD).

---

## Qué se hizo

### FASE A · Infraestructura y Herramientas (100% Completada)
1. **`build:tiers` y sincronización de datos:**
   - Adaptado el analizador `scripts/build-tiers.ts` para la tabla de dos columnas de `docs/TIERS.md` (`Recursos limitados` y `Recursos óptimos`).
   - Regenerado `pipeline/data/tiers.json`. Actualizada la suite `pipeline/tests/tiersSync.test.ts`.
2. **Frontend e i18n:**
   - Actualizado `app/src/i18n/es.json` con la nueva nomenclatura: `tier1Title: "Recursos óptimos"`, `tier3Title: "Recursos limitados"`, eliminadas referencias a "Tier 2" y "pago parcial".
   - Adaptados y probados los componentes `TierBadge.tsx`, `AlgorithmRenderer.tsx` y `PracticeSelector.tsx`.
3. **Migración SQL propuesta (`supabase/migrations/20261106000100_two_tier_model.sql`):**
   - Actualiza los perfiles con `default_tier = 2` a `default_tier = 3`.
   - Modifica el valor predeterminado de la columna `profiles.default_tier` a `3`.
   - *Nota de seguridad clínica:* Conforme a las instrucciones, **no** se añadió aún la restricción CHECK sobre `questions.tier`, protegiendo la integridad de las piezas de Tier 2 pendientes de aprobación de veredicto. La migración está lista para aplicarse una vez firmados los veredictos.
4. **Plantillas del generador versionadas (sin tocar versiones anteriores):**
   - Creada `pipeline/prompts/caso_clinico.v7.md` (2 entornos, reglas de canasta básica estricta vs guías internacionales).
   - Creada `pipeline/prompts/pregunta_control.v4.md`.
   - Creada `pipeline/prompts/flashcard.v3.md`.
   - Creada `pipeline/prompts/capitulo_ruta.v3.md`.
   - Creada `pipeline/prompts/nodo_algoritmo.v3.md`.
   - Las plantillas preexistentes (`caso_clinico.v6.md`, etc.) permanecen intactas en el repositorio.
5. **Endurecimiento del Verificador Clínico (`pipeline/src/verify/verifier.ts` y `utils/tierCoherence.ts`):**
   - `scenario_and_tier_in_stem`: solo valida y admite "Recursos limitados" (Tier 3) y "Recursos óptimos" (Tier 1).
   - `no_legacy_tier_mentions`: regex `/\b(tiers?|nivel\s*[123]|pago\s*parcial|acceso\s*completo)\b/gi` bloquea cualquier mención en preguntas, flashcards y capítulos de ruta.
   - `no_retired_tier_two`: control bloqueante (`block`) para cualquier pieza nueva generada o importada con `tier = 2`.
   - `tier_drugs_available`: actualizado a tabla de dos entornos aplicando la regla 4 (cualquier fármaco no listado en TIERS.md se restringe a Recursos óptimos).
6. **Ampliación de `verdictApplier` con la acción `reclassify_tier`:**
   - Actualizado el esquema JSON `pipeline/schemas/veredicto.schema.json` permitiendo la acción `reclassify_tier`, `target_tier`, `target_tiers` y nuevos campos en `changes`.
   - Implementado en `verdictApplier.ts` con verificación de firma obligatoria del coordinador: si no viene firmado por el coordinador, la ejecución se rechaza inmediatamente.
   - Soporta versionado seguro (`version + 1`), marcado de versiones anteriores como `superseded`, registro de `review_events`, re-verificación automática completa (18/18 checks) y publicación controlada.
   - Válido para `questions`, `flashcards`, `route_chapters` y `algorithm_nodes`.
   - Respaldado por 18 pruebas automatizadas en `pipeline/tests/verdict.test.ts`.

---

### FASE B · Auditoría Exhaustiva y Propuesta Determinista (100% Completada)
7. **Documento formal generado:**
   - Publicado en `docs/review/entornos/2026-11-06-propuesta-reclasificacion.md` (499.5 KB, 3367 líneas).
8. **Alcance total de piezas auditadas (187 preguntas + 13 nodos + 17 aristas + 2 flashcards + 2 capítulos):**
   - **Preguntas originarias de Tier 2 (64 piezas):**
     - **Categoría A (11 piezas):** Se reclasifican a `tier: 3` (Recursos limitados) porque su prescripción y conducta corresponden al estándar óptimo en hospital público (quimioterapia citotóxica estándar, hormonoterapia, trastuzumab IV, filgrastim, SRS cerebral).
     - **Categoría B (39 piezas):** Se reclasifican a `tier: 1` (Recursos óptimos) porque corresponden a las guías de referencia internacional (pembrolizumab, inhibidores de CDK4/6, talazoparib/olaparib, firmas genómicas Oncotype DX) que estaban en Tier 2 por copago.
     - **Categoría C (14 piezas):** Fueron formuladas como compromisos de escasez (omisión de pertuzumab en neoadyuvancia o metastásico, omisión de T-DM1 en residuo invasivo, esquema de 6 meses de PERSEPHONE, omisión de neratinib o falta de terapia dirigida pos-CDK4/6). Si pasaran a Tier 1, la respuesta correcta sería errónea según guías. **No se reclasifican mecánicamente: requieren regeneración completa con `caso_clinico.v7.md`**.
   - **Preguntas de Tier 1 y Tier 3 con textos heredados (Categoría D = 123 piezas):**
     - Cada una cuenta con su ficha detallada completa con opción correcta, fármacos/pruebas utilizadas y reemplazos antes/después en viñeta, enunciado, justificación y opciones.
   - **Nodos de Algoritmo (13 nodos en `her2-temprano`):**
     - Transición propuesta de `tiers: [1, 2, 3]` a `tiers: [1, 3]` y limpieza de notas en `tier_note`.
   - **Aristas de Algoritmo (17 aristas en `her2-temprano`):**
     - Auditadas las 17 aristas: se certifica que operan exclusivamente con relaciones topológicas y etiquetas lógicas neutrales, sin condicionamiento de recursos. 0 aristas requieren modificación.
   - **Flashcards (2 piezas):**
     - Flashcard `4d3edeb3` (APHINITY) y `ee4a9be0` (PERSEPHONE) con propuestas de texto en `detail`.
   - **Capítulos de Ruta (2 capítulos):**
     - Capítulo `4c91ac67` (APHINITY) y `b6797d9e` (KATHERINE) con propuesta de ajuste textual y reestructuración de la lista de recursos a dos entornos.
   - **Detección de Duplicados Potenciales:**
     - Cruce automatizado contra las 172 preguntas ya publicadas en los mismos escenarios y entornos destino. Se identificaron solapamientos temáticos y se comprobó su complementariedad pedagógica (ningún duplicado exacto indeseable).
9. **Cero Modificación en Base de Datos:**
   - No se ejecutó ningún `UPDATE`, `INSERT` ni veredicto sobre las tablas de producción. Todo el contenido publicado permanece idéntico (236 preguntas publicadas), garantizando la regla de oro de revisión clínica.

---

### Tabla Resumen por Escenario y Categoría

| Escenario Clínico | Cat. A (Limitados) | Cat. B (Óptimos) | Cat. C (Regenerar) | Cat. D (Solo texto) | Total Piezas |
|---|:---:|:---:|:---:|:---:|:---:|
| `tn-temprano` | 4 | 10 | 0 | 12 | **26** |
| `her2-temprano` | 2 | 1 | 9 | 31 | **43** |
| `rh-adyuvante` | 2 | 9 | 0 | 17 | **28** |
| `her2-metastasico` | 1 | 2 | 3 | 23 | **29** |
| `rh-metastasico` | 0 | 9 | 2 | 24 | **35** |
| `tn-metastasico` | 2 | 8 | 0 | 16 | **26** |
| **TOTAL GENERAL** | **11** | **39** | **14** | **123** | **187** |

---

## Archivos principales

| Archivo | Qué contiene |
|---|---|
| `docs/review/entornos/2026-11-06-propuesta-reclasificacion.md` | Documento formal de propuesta determinista con las 187 preguntas, 13 nodos, 2 flashcards, 2 capítulos y análisis de duplicados. |
| `pipeline/prompts/caso_clinico.v7.md` | Nueva plantilla para generación de casos clínicos bajo el modelo de dos entornos. |
| `pipeline/prompts/pregunta_control.v4.md` | Nueva plantilla para preguntas de control en dos entornos. |
| `pipeline/prompts/flashcard.v3.md` | Nueva plantilla para flashcards en dos entornos. |
| `pipeline/prompts/capitulo_ruta.v3.md` | Nueva plantilla para capítulos de la Ruta en dos entornos. |
| `pipeline/prompts/nodo_algoritmo.v3.md` | Nueva plantilla para nodos del árbol de algoritmos en dos entornos. |
| `supabase/migrations/20261106000100_two_tier_model.sql` | Migración SQL propuesta para perfiles de usuario y default_tier = 3. |
| `pipeline/schemas/veredicto.schema.json` | Esquema JSON actualizado con acción `reclassify_tier` y nuevos campos. |
| `pipeline/src/review/verdictApplier.ts` | Aplicador de veredictos con soporte para `reclassify_tier`, control estricto de firma de coordinador y versionado. |
| `pipeline/src/verify/verifier.ts` | Verificador de contenidos con 4 nuevos controles/endurecimientos para dos entornos. |
| `scripts/build-tiers.ts` y `pipeline/data/tiers.json` | Parser de entornos adaptado a 2 columnas y catálogo JSON regenerado. |

---

## Verificación

- **lint:** `ok` (pasa con 0 errores y 0 warnings en `app` y `pipeline`).
- **typecheck:** `ok` (pasa con 0 errores en `app` y `pipeline`).
- **tests:** `ok` (409 tests pasando / 0 fallos):
  - Tokens: 4/4 pasaron.
  - App: 120/120 pasaron.
  - Pipeline: 285/285 pasaron (incluyendo las 18 pruebas de veredictos y las 61 de verificación).
- **supabase/tests/run.sh:** `no aplica` (no se alteró el esquema remoto de base de datos; la migración está en propuesta).
- **Capturas:** No aplica para esta tarea de infraestructura y propuesta de revisión clínica.

---

## Criterios de Aceptación

- [x] Adaptar parser `build:tiers` a dos columnas y regenerar `tiers.json`.
- [x] Selectores, filtros e insignias en la app adaptados a "Recursos limitados" y "Recursos óptimos" desde `es.json`.
- [x] Proponer migración SQL sin alterar restricción CHECK sobre `questions.tier`.
- [x] Crear nuevas versiones de plantillas (v7/v4/v3) sin editar las anteriores.
- [x] Endurecer verificador (`scenario_and_tier_in_stem`, `no_legacy_tier_mentions`, `no_retired_tier_two`, `tier_drugs_available`).
- [x] Ampliar `verdictApplier` con `reclassify_tier` con versionado, review_events y validación estricta de firma del coordinador.
- [x] Generar informe exhaustivo `docs/review/entornos/2026-11-06-propuesta-reclasificacion.md` con preclasificación determinista (A, B, C, D), reemplazos de texto y detección de duplicados.
- [x] Cero aplicación en BD (mantener las 236 preguntas publicadas intactas).

---

## Supuestos que tomé

1. **Definición de Categoría C para omisión de pertuzumab y conjugados:** Se siguió de forma rigurosa la instrucción clínica del Dr. Ramírez. Toda pregunta donde la opción correcta omita pertuzumab (ej. TCH o AC-TH sin pertuzumab, o taxano+trastuzumab en 1L metastásico) o conjugados (trastuzumab en residuo invasivo post-neoadyuvancia) fue clasificada en **Categoría C** (requiere regeneración), ya que etiquetarlas como Recursos óptimos crearía respuestas formalmente erróneas frente a guías vigentes, y etiquetarlas como Recursos limitados desvirtuaría el caso.
2. **Conservación de Casos de Desescalamiento en Categoría A:** Casos como `cf6244bb` (APT trial de Tolaney: paclitaxel semanal + trastuzumab x 1 año en tumores ≤ 2 cm ganglios negativos) o `ff1c3673` (cT1c cN0 exclusión de pembro por criterios KEYNOTE-522) no constituyen compromisos por falta de recursos, sino el estándar de cuidado médico basado en biología tumoral. Dado que usan exclusivamente recursos de la canasta básica pública, se asignaron a **Categoría A (Recursos limitados)**.
3. **Migración SQL sin aplicar:** La migración `20261106000100_two_tier_model.sql` solo se encuentra en disco en `supabase/migrations/` lista para ser revisada; no se ha ejecutado contra la base de datos remota para evitar desincronizaciones antes de los veredictos.

---

## Preguntas para el coordinador (bloquean o cambian el plan)

1. **Veredicto para Categorías A, B y D:** ¿El coordinador redactará un único archivo de veredicto consolidado `2026-11-06-veredicto-reclasificacion.json` o prefiere archivos por escenario (`docs/review/<escenario>/...`)?
2. **Prioridad de Regeneración de las 14 Piezas de Categoría C:** ¿Desea que comencemos de inmediato con la redacción de las 14 piezas de Categoría C bajo la plantilla `caso_clinico.v7.md` con citas literales de abstracts para que puedan ser revisadas en la próxima mesa?

---

## Siguiente tarea que propongo

- **Paso 1:** Revisión por parte del Coordinador y emisión del veredicto `2026-11-06-veredicto-reclasificacion.json` para autorizar `reclassify_tier` sobre las 11 piezas de Categoría A, las 39 de Categoría B, las 123 de Categoría D y los 13 nodos, 2 flashcards y 2 capítulos.
- **Paso 2:** Aplicación automatizada en seco y en real de dichos veredictos con `verdictApplier`.
- **Paso 3:** Redacción manual estructurada (sin API) de las 14 regeneraciones de Categoría C con `caso_clinico.v7.md`.
- **Paso 4:** Aplicación de la migración `20261106000100_two_tier_model.sql` una vez extinguidas las preguntas activas en tier 2.

---

## Correcciones posteriores a la revisión (2026-11-06, Claude)

Revisión solicitada por el Dr. Ramírez antes de firmar cualquier veredicto.

**Propuesta de reclasificación (`docs/review/entornos/2026-11-06-propuesta-reclasificacion.md`, regenerada):**
- Cuatro piezas pasan de Categoría B a C, porque en Recursos óptimos su respuesta correcta cambia: `fb72cb4a` (HER2+ 2.ª línea: T-DXd, no lapatinib + capecitabina), `31943eb0` (TN metastásico tras inmunoterapia: sacituzumab govitecán, no eribulina), `dba74e92` (PIK3CA mutado: considerar inhibidores de PI3K/AKT) y `60e3488a` (HER2+ con metástasis cerebrales: tucatinib + trastuzumab + capecitabina o T-DXd). Nuevos totales: A 11, B 35, C 18, D 123.
- `1bcd1fc2` queda en B con revisión clínica obligatoria (olaparib frente a quimioterapia + pembrolizumab según PD-L1).
- Ocho reemplazos automáticos de la Categoría B que afirmaban que un fármaco "no está disponible en Recursos óptimos" quedan marcados como **REDACCIÓN MANUAL**; no se pueden aplicar tal cual.
- Se corrigieron los duplicados "recursos Recursos óptimos" en el generador.
- La Categoría D se aplica con `edit_and_approve` (no cambia de tier), no con `reclassify_tier`.
- Las correcciones viven en `scripts/build-reclassification-doc.ts` (`CLINICAL_OVERRIDES`, `CLINICAL_REVIEW_FLAGS`, `flagForOptimal`), así que sobreviven a una regeneración. Las secciones 6 y 7 se conservaron de la versión anterior porque dependen de la base de datos.

**`pipeline/src/review/verdictApplier.ts`:**
- `reclassify_tier` revierte si algo falla después de pasar la original a `superseded`: borra la versión nueva y sus filas hijas y restaura el estado y la nota de la original (`rollbackReclassify`; en nodos, también devuelve las aristas).
- Se controlan los errores al copiar ensayos, fármacos, controles de verificación y aristas (antes se ignoraban).
- Corregido un error previo también presente en `edit_and_approve`: la copia de `question_drugs` incluía las columnas `role` y `tier`, que no existen en la tabla; el insert fallaba en silencio y la nueva versión quedaba sin fármacos vinculados.
- `--dry-run` ya no reporta las reclasificaciones como `rejected`.
- Nueva prueba: `si la nueva versión falla a mitad de camino, borra la versión nueva y restaura la original`.

**Pendiente de confirmar en Windows (con red):** `npm run lint`, `npm run typecheck` y `npm test`. En el entorno de revisión pasaron typecheck, lint de los archivos tocados y 283 de 286 pruebas del pipeline; las 3 restantes fallan igual con el código original porque necesitan conexión a Crossref y PubMed.

**Decisión pendiente del Dr. Ramírez:** si los perfiles con `default_tier = 2` deben pasar a Recursos limitados (3), como propone la migración, o a Recursos óptimos (1).

### Decisión posterior del Dr. Ramírez (2026-11-06): lote nuevo en lugar de reclasificar

- Las 64 preguntas de `tier = 2` **no se reclasifican**. Se usan como temas de un lote nuevo escrito de origen para cada entorno: `docs/review/entornos/2026-11-06-plan-lote-nuevo.md` (generado con `scripts/build-lote-nuevo-plan.ts`). Propuesta: 49 temas en par (óptimos + limitados), 8 solo en óptimos y 7 solo en limitados, 113 preguntas nuevas. El entorno de cada tema es una sugerencia que el Dr. Ramírez confirma.
- Las originales se retiran con `reject` solo cuando su reemplazo esté publicado.
- La propuesta de reclasificación queda vigente solo para la Categoría D (`edit_and_approve`) y para nodos, flashcards y capítulos; sus secciones 2 a 4 quedan como registro.
- El entorno es contexto del caso, no del usuario: no filtra ni condiciona la práctica. `profiles.default_tier` no se usa en la app; la migración solo actualiza su comentario y su valor por defecto.
- Pendiente de confirmar: la plantilla `caso_clinico.v7.md` pone la radiocirugía solo en recursos óptimos, mientras que la auditoría la contaba en la canasta básica. Definir en `docs/TIERS.md` si el hospital de referencia la ofrece.
