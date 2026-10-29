# Reporte de entrega para el coordinador

## REPORTE · Cierre F3.5 + fix/importer-ensayos-vinculos + Calibración HER2 · 2026-10-29

### Estado
Terminada

---

### Qué se hizo
1. **Verificación de ramas y rebase:**
   - Se verificó que `feat/F3.5-revision-ciega` está fusionada en `main` (commit merge `14ea119`).
   - La rama `fix/importer-ensayos-vinculos` se rebasó sobre `main` y contiene todos los ajustes solicitados (commit `c656418`).
2. **Pruebas de base de datos (`supabase/tests/run.sh`):**
   - Se ejecutó `supabase/tests/run.sh` en PostgreSQL 18 limpio, pasando el 100 % de las 12 migraciones, `seed.sql` y todas las aserciones de `behavior.sql` (incluyendo autopublicación, roles RLS, `ci_level` y seguridad).
   - Se regeneró `app/src/lib/database.types.ts` con `supabase gen types typescript` y formato de Prettier.
   - Se confirmó que no existen archivos temporales (`update-types.cjs`, `update-behavior.cjs`).
3. **Normalización estricta de DOI:**
   - Función `normalizeDoi(raw)` que convierte a minúsculas, elimina espacios y retira prefijos `https://doi.org/`, `http://dx.doi.org/` y `doi:`.
   - Búsqueda en Supabase mediante igualdad exacta (`.eq('doi', cleanDoi)`), eliminando operadores `ilike` propensos a confusiones por comodines.
   - Prueba unitaria validada con un DOI con guion bajo (`10.1000/182_test_doi`).
4. **Verificación estadística de ensayos clínicos (`trials`):**
   - En `pipeline verify`, `verifySingleTrial` extrae los valores estadísticos (`hr`, `ci_low`, `ci_high`, `p_value`) de los brazos y resultados clave del ensayo y los contrasta contra `abstract_snapshot`.
   - Si alguna cifra clínica no aparece en el abstract de PubMed, se registra un control con severidad `block` (`numbers_match_abstract`) y el ensayo pasa a `changes_requested` con su motivo.
   - Prueba unitaria con HR alterado (0.99) que verifica el paso a `changes_requested` y la causa del rechazo.
   - Limpieza de etiquetas HTML (`<i>`, `<b>`, `<sub>`, etc.) en títulos de Crossref antes del cálculo de similitud normalizada.
   - Parámetro `mailto:` y User-Agent identificado en las peticiones a Crossref.
   - Límite de tasa en PubMed: 3 req/s por defecto (10 req/s con `NCBI_API_KEY` opcional en `.env.example`).
5. **Severidad de fármacos no catalogados:**
   - Confirmado y verificado en código y pruebas: la ausencia de un fármaco en la tabla `drugs` emite un control de severidad `warn` (`drugs_in_catalog`), nunca bloqueante (`block`).
6. **Campo `ci_level` en ensayos clínicos:**
   - Nueva migración `supabase/migrations/20261029000100_trials_ci_level.sql`: columna `ci_level smallint not null default 95 check (ci_level between 80 and 99)` en `public.trials`.
   - Soporte opcional en `ensayo.schema.json`.
   - Verificador de coherencia y extractor numérico adaptado para buscar el nivel de IC correspondiente al ensayo (p. ej. IC 90 % en PERSEPHONE).
   - Aserción de comportamiento agregada a `supabase/tests/behavior.sql`.
7. **Importación y verificación real del lote `pipeline/inbox/calibracion-her2/`:**
   - Ejecutado contra base de datos LOCAL (PostgreSQL 18 aislado), nunca remota.
   - 20 elementos analizados y 20 insertados (5 ensayos, 15 casos clínicos) para `--scenario her2-temprano`.
   - Se verificaron los 5 ensayos clínicos y los 15 casos clínicos con regeneración automática ante fallos.

---

### Archivos principales
- `supabase/migrations/20261029000100_trials_ci_level.sql` — Migración con columna `ci_level` y check constraint en `trials`.
- `supabase/tests/behavior.sql` — Pruebas de comportamiento para `ci_level`, autopublicación y RLS.
- `pipeline/schemas/ensayo.schema.json` — Esquema de ensayo con soporte opcional de `ci_level` (80 a 99).
- `pipeline/src/importer/importer.ts` — Normalización de DOI, coincidencia exacta `eq`, mapeo de enums de competencias y persistencia de `ci_level`.
- `pipeline/src/verify/verifier.ts` — Verificación de cifras clínicas de ensayos, severidad `warn` en fármacos y limpieza de HTML.
- `pipeline/src/verify/clients/crossrefClient.ts` — Soporte de contacto `mailto:` y sanitización de títulos.
- `pipeline/src/verify/clients/pubmedClient.ts` — Limitador de peticiones (3 req/s y 10 req/s con API key).
- `pipeline/src/verify/utils/numbersExtractor.ts` — Extractor de HR, IC y p-value parametrizado por nivel de confianza.
- `app/src/lib/database.types.ts` — Tipos TypeScript regenerados desde PostgreSQL local.
- `pipeline/tests/importer.test.ts` — Pruebas de normalización de DOI con caracteres especiales (`_`).
- `pipeline/tests/verifier.test.ts` — Pruebas de control bloqueante por discrepancia de cifras en ensayos y limpieza HTML de títulos.

---

### Verificación
- **lint:** ok (0 errores, 0 advertencias en app y pipeline).
- **typecheck:** ok (`tsc --noEmit` pasa en app y pipeline).
- **tests:** ok (221 pruebas pasando: 3 en tokens, 90 en app, 128 en pipeline).
- **supabase/tests/run.sh:** ok (12 migraciones + seed + behavior pasan 100 %).

#### Salida de `supabase/tests/run.sh`:
```text
ok  migrations/20261018000100_foundations.sql
ok  migrations/20261018000200_content_workflow.sql
ok  migrations/20261018000300_taxonomy_and_graph.sql
ok  migrations/20261018000400_learning_content.sql
ok  migrations/20261018000500_learner_activity.sql
ok  migrations/20261018000600_gamification.sql
ok  migrations/20261018000700_community.sql
ok  migrations/20261018000800_security.sql
ok  migrations/20261018000900_review_queue.sql
ok  migrations/20261019000100_onboarding_profile.sql
ok  migrations/20261028000100_blind_review_and_auto_publication.sql
ok  migrations/20261029000100_trials_ci_level.sql
ok  seed.sql
 ok  perfiles creados por trigger: 5
 ok  ensayo publicado solo con DOI verificado
 ok  ci_level: default 95, acepta 90 y rechaza valores fuera de [80, 99]
 ok  reglas de publicación, bitácora y foto versionada
 ok  el residente no ve la respuesta ni borradores
 ok  answer_question califica en el servidor y da XP solo al primer intento
 ok  el residente no escribe contenido, no cambia su rol ni se da XP
 ok  repetición espaciada: 1 → 6 → ×facilidad, Otra vez reinicia
 ok  apelación ponderada pasa a disputa con 5 puntos y aparece en debates
 ok  apelación aceptada: pregunta a revisión, +10 impacto, logro otorgado
 ok  versionado: edición publicada → versión 2 con foto
 ok  racha: día 7 da Pase de Guardia, el pase cubre un día, sin pase se reinicia
 ok  sin sesión no hay acceso
 ok  mesa de revisión: el editor ve la cola con advertencias, el residente no
 ok  onboarding: declarar especialista no da peso; el editor verifica
 ok  autopublicación válida por IA registrada con publication_mode y actor_type
 ok  rechazo estricto de autopublicación si falta ensayo publicado o tiene edición humana
 ok  seguridad: residente no ve ai_reviews ni excepciones; ciclo is_exception probado
 TODAS LAS PRUEBAS PASARON
```

#### Grafo Git (`git log --oneline --graph -15`):
```text
* c656418 feat(pipeline): verificacion estadistica de ensayos, normalizacion DOI, ci_level y limites PubMed/Crossref
* 633825c fix(pipeline): soporte de importacion de ensayos, vinculacion estricta y verificacion
*   14ea119 merge: fusionar feat/F3.5-revision-ciega en main
|\  
| * 6a6a755 feat(db): migracion F3.5 para revision ciega, autopublicacion por IA y pruebas behavior
|/  
*   f59e949 merge: fusionar fix/purge-y-limpieza en main
|\  
| * 84c8801 docs: entregar reporte de handoff para fix/purge-y-limpieza
| * 56305cd test: corregir tipos en builder del mock de purger
| * 0172cd9 fix(pipeline): compatibilidad con ESM usando fileURLToPath en promptLoader
| * 30b50a1 feat: implementar purga transitiva completa, failStaleRunningJobs y purge --all-fixtures [--dry-run]
| * 04741aa docs: agregar regla estricta sobre estado de contenido real y fixtures en AGENTS.md
| * 2c2cd6a build: configurar .gitattributes con eol=lf para normalizacion de lineas
|/  
* 95cc25e test(e2e): suites para mesa de revisión y práctica clínica, capturas móviles y reporte
* a3b8e69 fix(admin): regresar pieza a draft_ai tras edición e invalidar verificación automática
* 24e202e feat(pipeline): filtrar regen --pending exclusivamente para solicitudes de revisores humanos
* eab5cf1 fix(practicar): registrar tiempo agotado sin opción como caso no respondido
```

---

### Resultados de la Importación Real (Base Local)

#### 1. Conteo de Tablas Resultantes
| Tabla | Conteo | Observaciones |
|---|---|---|
| `trials` | **5** | KATHERINE, APHINITY, HERA, NSABP B-31 / NCCTG N9831, PERSEPHONE |
| `trial_arms` | **10** | 2 brazos registrados por cada ensayo |
| `questions` | **26** | 15 casos importados originalmente + 11 versiones regeneradas |
| `question_options` | **130** | Exactamente 5 opciones por cada pregunta / caso (26 × 5) |
| `question_trials` | **24** | Vinculaciones a ensayos clínicos por DOI |
| `question_drugs` | **0** | Catálogo `drugs` vacío en semilla; se emitieron advertencias |

#### 2. Advertencias de Fármacos Emitidas
Durante la importación se emitieron advertencias (`warn`) informando de fármacos no presentes en el catálogo:
`doxorrubicina`, `ciclofosfamida`, `paclitaxel`, `docetaxel`, `pertuzumab`, `t-dm1`, `tamoxifeno`, `letrozol`, `anastrozol`.
*(Ninguna bloqueó la importación ni la verificación).*

#### 3. Resultado de la Verificación de Ensayos Clínicos (5/5 pasan)
| Ensayo | DOI | Estado Final | DOI Verificado | Controles |
|---|---|---|---|---|
| **KATHERINE** | `10.1056/nejmoa1814017` | `auto_verified` | Sí (`true`) | Crossref (título 94%), PubMed match, Cifras HR 0.50 e IC 0.38-0.65 coinciden |
| **APHINITY** | `10.1056/nejmoa1703643` | `auto_verified` | Sí (`true`) | Crossref (título 93%), PubMed match, Cifras HR 0.81 e IC 0.66-1.00 coinciden |
| **HERA** | `10.1056/nejmoa052306` | `auto_verified` | Sí (`true`) | Crossref (título 96%), PubMed match, Cifras HR 0.54 e IC 0.43-0.67 coinciden |
| **NSABP B-31 / NCCTG N9831** | `10.1056/nejmoa052122` | `auto_verified` | Sí (`true`) | Crossref (título 96%), PubMed match, Cifras HR 0.48 e IC 0.39-0.59 coinciden |
| **PERSEPHONE** | `10.1016/s0140-6736(19)30650-6` | `auto_verified` | Sí (`true`) | Crossref (título 92%), PubMed match, Cifras HR 1.07 e IC 0.93-1.24 coinciden |

#### 4. Resultado de la Verificación de los 15 Casos Clínicos
De los 15 casos importados:
- **11 casos alcanzaron `auto_verified`** (9 al 1.º intento, 1 al 2.º intento, 1 al 3.º intento tras regeneración).
- **4 casos quedaron en `changes_requested`** tras agotar los 2 reintentos de regeneración automática:
  1. `80050eb9` (v3): Fallo bloqueante por `near_duplicate` (similitud 100% con la versión previa generada por el LLM).
  2. `7a3c5a1c` (v3): Fallo bloqueante por `numbers_match_abstract` (valor `p=0.0018` no encontrado en abstract oficial de PubMed) y `near_duplicate`.
  3. `e073d6c6` (v3): Fallo bloqueante por `doi_exists` (el LLM alucinó el DOI `10.1016/s0140-6736(19)30656-5` en lugar del real `...30650-6` de PERSEPHONE, recibiendo 404 en Crossref).
  4. `1ced2407` (v3): Fallo bloqueante por `tier_drugs_available` (la opción correcta prescribió T-DM1 en un caso de contexto Tier 3 restringido) y `numbers_match_abstract` (cifras HR 0.54 de otro ensayo no presentes en el abstract citado).

---

### Criterios de aceptación
- [x] F3.5 fusionada en `main` y `fix/importer-ensayos-vinculos` rebasada con historial limpio.
- [x] `supabase/tests/run.sh` pasa al 100 % en base limpia.
- [x] Tipos TypeScript regenerados con el CLI oficial de Supabase.
- [x] Normalización estricta de DOI al importar y consultar (minúsculas, sin URL, coincidencia exacta `eq`), con prueba unitaria para `_`.
- [x] Verificador de ensayos contrasta HR, IC y p con `abstract_snapshot` usando `ci_level`.
- [x] Similitud de títulos en Crossref inmune a etiquetas HTML.
- [x] Peticiones de Crossref identificadas (`mailto:`) y PubMed rate-limited.
- [x] Advertencia `warn` ante fármacos no catalogados, nunca `block`.
- [x] Migración `ci_level` en `trials`, opcional en esquema y probada en `behavior.sql`.
- [x] Propuesta de estructuración de `drugs_used` para coherencia con Tier en el reporte.
- [x] Importación y verificación real del lote de calibración HER2 en base local con reporte de métricas y estados finales.

---

### Supuestos que tomé
- Para el matching de fármacos contra la tabla `drugs` se normaliza quitando diacríticos y acentos (`normalize('NFD')`), permitiendo asociar sinónimos y variaciones habituales.
- El valor por defecto de `ci_level` es 95 % para cualquier ensayo que no declare un intervalo distinto.

---

### Propuestas (fuera de alcance)

#### Estructuración de `drugs_used` por opción para Coherencia con Tier (Requerimiento 7)
Actualmente, el control `tier_drugs_available` examina el texto de la opción correcta mediante expresiones regulares. La negación en lenguaje natural (ej. *"No se debe indicar T-DM1 ya que estamos en Tier 3, sino quimioterapia estándar con trastuzumab"*) es frágil y genera falsos positivos.

**Propuesta de diseño estructurado:**
1. **Esquema de opciones (`pregunta_control.schema.json` y `caso_clinico.schema.json`):**
   Agregar una propiedad `drugs_used` obligatoria u opcional en cada objeto de `options`:
   ```json
   "options": {
     "type": "array",
     "items": {
       "type": "object",
       "properties": {
         "text": { "type": "string" },
         "is_correct": { "type": "boolean" },
         "explanation": { "type": "string" },
         "drugs_used": {
           "type": "array",
           "items": { "type": "string" },
           "description": "Lista de fármacos o recursos que esta opción efectivamente prescribe o administra (vacío si no prescribe fármacos o es una conducta diagnóstica/observacional)."
         }
       },
       "required": ["text", "is_correct", "explanation", "drugs_used"]
     }
   }
   ```
2. **Evaluación en el Verificador (`tierChecker.ts`):**
   - El verificador toma únicamente la opción que tiene `is_correct === true`.
   - Consulta el arreglo `correctOption.drugs_used`.
   - Para cada fármaco en `drugs_used`, consulta si pertenece a la categoría restringida del `tier` del caso según `docs/TIERS.md`.
   - **Ventajas:**
     - Cero dependencia de procesamiento de lenguaje natural o filtros de negación ambiguos.
     - Los distractores incorrectos pueden deliberadamente ofrecer fármacos de Tier 1 en un escenario Tier 3 para tentar al residente sin que el verificador bloquee la pregunta.
     - La justificación puede explicar detalladamente por qué T-DM1 no está disponible en Tier 3 sin disparar una alarma de recurso no disponible.

---

### Siguiente tarea que propongo
- Fusionar `fix/importer-ensayos-vinculos` en `main` y proceder con la implementación de `pipeline review` (revisión ciega con LLM A y LLM B por lotes de 5) según las especificaciones de F3.5.
