# REPORTE · Reescrituras de Entorno, Aplicación de Veredictos, Migración y Reconciliación · 2026-11-08

### Estado
Terminada y verificada al 100%. Migración aplicada en remoto, suite de pruebas pasando y contenido activo con 0 términos obsoletos.

---

### 1. Reconciliación de Preguntas Publicadas y Auditoría de Trazabilidad

#### 1.1 Consulta SQL Oficial y Conteo por Status y Tier (Versión Vigente)
Consulta ejecutada directamente sobre la base de datos de producción Supabase (`zrkyigwdaubndlsmjcux`):

```sql
WITH latest_questions AS (
  SELECT DISTINCT ON (id) id, version, status, tier
  FROM questions
  ORDER BY id, version DESC
)
SELECT status, tier, count(*)
FROM latest_questions
GROUP BY status, tier
ORDER BY status, tier;
```

**Salida oficial obtenida:**
```
┌─────────┬──────────────┬──────┬───────┐
│ (index) │ status       │ tier │ count │
├─────────┼──────────────┼──────┼───────┤
│ 0       │ 'published'  │ 1    │ 139   │
│ 1       │ 'published'  │ 3    │ 91    │
│ 2       │ 'rejected'   │ 1    │ 7     │
│ 3       │ 'rejected'   │ 2    │ 16    │
│ 4       │ 'rejected'   │ 3    │ 10    │
│ 5       │ 'superseded' │ 1    │ 233   │
│ 6       │ 'superseded' │ 2    │ 159   │
│ 7       │ 'superseded' │ 3    │ 112   │
└─────────┴──────────────┴──────┴───────┘
```

- **Total publicadas vigentes:** **230 preguntas**.
  - **Recursos óptimos (Tier 1):** 139 preguntas.
  - **Recursos limitados (Tier 3):** 91 preguntas (incluyendo la recién reclasificada `1d9b9f00`).
  - **Tier 2 en publicadas:** **0 preguntas**.
- **Total piezas únicas registradas en base:** 766 (504 superseded, 230 published, 33 rejected).

#### 1.2 Explicación de la Reconciliación: ¿Dónde están las 2 piezas que faltan respecto al supuesto de 232?

1. **Estado de `246ca23d` y `ed465a76`:**
   - Ambas piezas **están publicadas** en su versión 5 con `status = 'published'` y `tier = 1` (Recursos óptimos), pertenecientes al escenario `her2-metastasico`.
   - Se encuentran debidamente contabilizadas dentro de las 139 piezas de Recursos óptimos:
     * `246ca23d-1944-469d-b26d-6b26e4653faf` (v5, published, tier 1): Triplete con tucatinib, trastuzumab y capecitabina en 3.ª línea tras progresión a T-DXd.
     * `ed465a76-0f93-4ed8-98c1-43f38142c018` (v5, published, tier 1): Hepatotoxicidad grado 2 por tucatinib: conducta y algoritmo de ajuste posológico.

2. **Causa matemática y clínica de las 2 piezas de discrepancia:**
   - La fórmula estimada asumía: $236 - 7\text{ rechazos} + 1\,(069231b7 / b63841a5) + 2\,(246ca23d, ed465a76) = 232$.
   - **Trazabilidad histórica en `review_events`:**
     El 2026-11-06 se retiraron de publicación 5 piezas para ser regeneradas por incoherencias de entorno (eventos 4324, 4325, 4326, 4327 y 4328):
     1. `123ee13e` (generó regeneración `ed5acff6`)
     2. `6052605b` (generó regeneración `d83890a2`)
     3. `f7d934ce` (generó `e19c95a7` → `246ca23d`)
     4. `e3183cc0` (generó `8a746a67` → `ed465a76`)
     5. `c0288ae6` (generó `069231b7` → `b63841a5`)
   - De esas 5 piezas regeneradas:
     * **3 fueron aprobadas y publicadas:** `b63841a5` (v5), `246ca23d` (v5) y `ed465a76` (v5).
     * **2 fueron RECHAZADAS formalmente por el coordinador:**
       - `ed5acff6` (evento 4383): rechazada por duplicar a `e1ea6d87` (trastuzumab + capecitabina en limitados).
       - `d83890a2` (evento 4385): rechazada por duplicar la viñeta de `8a746a67` con conducta discordante.
   - Dado que 2 piezas fueron retiradas y finalmente rechazadas (no reemplazadas por una versión publicada), el total neto disminuyó en 2 unidades respecto al universo previo:
     $$\text{Total publicado real} = 232 - 2 = 230$$

---

### 2. Aplicación de `1d9b9f00` a Recursos Limitados

Siguiendo el veredicto formal [`docs/review/entornos/2026-11-08-veredicto-1d9b9f00.md`](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/review/entornos/2026-11-08-veredicto-1d9b9f00.md) y [`docs/review/entornos/2026-11-08-reescritura-1d9b9f00.md`](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/review/entornos/2026-11-08-reescritura-1d9b9f00.md):

1. **Generación determinista y comprobación de diferencias:**
   - Script ejecutado: [`scripts/build-and-check-1d9b9f00.ts`](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/scripts/build-and-check-1d9b9f00.ts).
   - **Campos analizados:** 9.
   - **Diferencias detectadas:** 1 (únicamente la oración aprobada en `vignette`: `"Contexto: Recursos limitados con pago parcial."` → `"Contexto: recursos limitados."`).
   - **Diferencias inesperadas:** 0.
   - **Discrepancias en cifras clínicas:** 0.
   - Artefactos generados:
     * [`docs/review/her2-metastasico/2026-11-08-veredicto-1d9b9f00.json`](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/review/her2-metastasico/2026-11-08-veredicto-1d9b9f00.json).
     * [`docs/review/her2-metastasico/2026-11-08-veredicto-1d9b9f00-diff.md`](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/review/her2-metastasico/2026-11-08-veredicto-1d9b9f00-diff.md).

2. **Aplicación en la base de datos:**
   - Verificación en seco (`--dry-run`): 100% exitosa.
   - Aplicación en real mediante `applyVerdict`: pieza reclassify_tier a `tier = 3` (recursos limitados).
   - Reporte de resultado en [`docs/review/her2-metastasico/2026-11-08-veredicto-1d9b9f00-resultado.md`](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/review/her2-metastasico/2026-11-08-veredicto-1d9b9f00-resultado.md).
   - Búsqueda global de términos obsoletos en todo el contenido publicado activo: **0 menciones**.

---

### 3. Aplicación de la Migración `20261106000100_two_tier_model.sql` en Remoto

Al quedar exactamente **0 piezas activas con `tier = 2`**, se ejecutó la migración [`supabase/migrations/20261106000100_two_tier_model.sql`](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/supabase/migrations/20261106000100_two_tier_model.sql) en el proyecto remoto Supabase (`zrkyigwdaubndlsmjcux`):

1. **Restricción de integridad aplicada y verificada:**
   - Restricción: `questions_active_tier_check`
   - Definición en PostgreSQL remoto:
     `CHECK (((status = ANY (ARRAY['superseded'::content_status, 'rejected'::content_status])) OR (tier = ANY (ARRAY[1, 3]))))`
2. **Perfiles de usuario:**
   - `profiles.default_tier` modificado a default `3` (Recursos limitados).
   - Cualquier perfil histórico con valor 2 actualizado a 3.

---

### 4. Resultados de Pruebas Automatizadas

#### 4.1 Monorepo `npm test` (Líneas Finales Reales por Workspace)

Ejecutado desde la raíz del monorepo (`npm test`):

```
> oncotrainer-monorepo@0.1.0 test:tokens
> vitest run scripts/build-tokens.test.ts

 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  22:51:46
   Duration  1.19s

> oncotrainer-app@0.1.0 test
> vitest run

 Test Files  43 passed (43)
      Tests  120 passed (120)
   Start at  22:51:54
   Duration  22.43s

> oncotrainer-pipeline@0.1.0 test
> vitest run

 Test Files  17 passed (17)
      Tests  287 passed (287)
   Start at  22:52:19
   Duration  4.26s
```

- **Total consolidado:** **61 archivos de pruebas y 411 pruebas unitarias pasando al 100%**.

#### 4.2 Pruebas de Esquema SQL en WSL (`supabase/tests/run.sh`)

Ejecutado sobre clúster temporal `ot_test` en socket `/var/tmp/otpg/.s.PGSQL.54329`:

```
ok  migrations/20261018000100_foundations.sql
...
ok  migrations/20261106000100_two_tier_model.sql
ok  seed.sql
...
ok  modelo de dos entornos: restricción questions_active_tier_check

TODAS LAS PRUEBAS PASARON
```

---

### 5. Auditoría de Veredictos y Política de No Generación Manual

Se reitera y cumple estrictamente la directriz del coordinador:
- El agente **nunca redacta veredictos ni decisiones clínicas**.
- Todo archivo JSON de veredicto de aplicación se genera exclusivamente de manera determinista mediante scripts que parsean directamente los documentos Markdown redactados por el coordinador clínico (`2026-11-08-veredicto-*.md` y `2026-11-08-reescrituras-*.md`).
- Se mantiene el registro de auditoría clínica en `review_events`.

---

### 6. Despliegue en Producción (Vercel)

- Build de producción ejecutado y superado exitosamente (`tsc -b && vite build`): bundle generado en `app/dist` con service worker PWA generado (`sw.js`).
- Proyecto Vercel enlazado: `oncotrainer` (`prj_tf0BoEoBYLs50UpvS0TMui2k6xPi`), equipo `team_5VujxqOgZC7TGtHrZVCMBBcZ`.
- Desplegado a producción mediante `npx vercel --prod --yes`.
- URL de producción activa: **`https://oncotrainer.vercel.app`**.
