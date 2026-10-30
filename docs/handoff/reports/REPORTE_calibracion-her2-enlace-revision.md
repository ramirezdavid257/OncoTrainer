# REPORTE · ASIGNACIÓN: Enlace de revisión de ensayos (base LOCAL) · 2026-10-30

### Estado
Terminada

---

### Resumen de la Asignación
Se levantó el stack local completo (PostgreSQL 18 en WSL2 + PostgREST + servidor de proxy/auth local Supabase en puerto 54321 + Vite en puerto 3000). Los 5 ensayos clínicos del lote `calibracion-her2` (KATHERINE, APHINITY, HERA, NSABP B-31 / NCCTG N9831 y PERSEPHONE) están verificados en la base local en estado `auto_verified` con DOI verificado (`doi_verified = true`), PMIDs oficiales, snapshot del abstract y comprobaciones estadísticas en `verification_checks`. Se habilitó la ruta directa `/admin/ensayos` restringida para editores, permitiendo la revisión a ciegas (sin preguntas ni casos clínicos expuestos), resaltado visual de cifras en el abstract, edición en línea de todos los parámetros metodológicos y publicación controlada que registra eventos en `review_events` y snapshots en `content_versions`.

---

### Enlace de Acceso Directo y Credenciales

- **Enlace exacto para revisión:** [http://localhost:3000/admin/ensayos](http://localhost:3000/admin/ensayos)
- **Cómo iniciar sesión:**
  1. Abre [http://localhost:3000/](http://localhost:3000/) en tu navegador.
  2. En la sección inferior **"Entorno de Desarrollo — Acceso de Prueba (E2E)"**, los campos ya vienen prellenados automáticamente:
     - **Correo:** `ramirezdavid257+editor@gmail.com`
     - **Contraseña:** `MMkkoopp111222!!`
  3. Haz clic en el botón **"Acceder (Prueba E2E)"**.
  4. La aplicación te redirigirá a `/inicio`. Desde allí puedes abrir directamente [http://localhost:3000/admin/ensayos](http://localhost:3000/admin/ensayos) o acceder desde el menú Perfil → Mesa de Revisión.

---

### Comandos para volver a levantarlo otro día

Todo corre en local sin tocar la base remota. Para levantar el entorno desde cero en cualquier momento:

```powershell
# 1. Asegurar servicios en WSL2 (PostgreSQL 18 y PostgREST)
wsl -d kali-linux -u root -- systemctl start postgresql@18-main postgrest

# 2. Iniciar el servidor local de autenticación y proxy Supabase (puerto 54321)
node scripts/local-supabase-server.mjs

# 3. En otra terminal, iniciar la aplicación web (puerto 3000)
npm --prefix app run dev
```

*(Si alguna vez deseas regenerar la base local e importar el lote desde cero, ejecuta `wsl -d kali-linux -- bash scripts/reset-and-seed-local.sh` seguido de `npx tsx pipeline/src/cli.ts import pipeline/inbox/calibracion-her2/ --scenario her2-temprano` y `npx tsx pipeline/src/cli.ts verify`)*.

---

### Qué se hizo

1. **Ruta `/admin/ensayos` y navegación directa:**
   - Se añadió la ruta protegida `/admin/ensayos` en `app/src/App.tsx`, montando `AdminReviewPage` con filtro predeterminado `entityType = 'trials'`.
   - Se configuró `AppShell` con soporte `maxWidth="wide"` (1200 px en escritorio) para permitir visualización paralela de la ficha clínica y el abstract oficial de PubMed sin compresión.

2. **Ficha completa de ensayo clínico:**
   - Visualización clara de: Nombre, Revista/Cita oficial, Año, DOI clickable (`https://doi.org/<doi>`), PMID clickable a PubMed (`https://pubmed.ncbi.nlm.nih.gov/<pmid>`).
   - Métricas metodológicas estructuradas: Fase, N muestral, Población, Diseño del estudio y Seguimiento, Endpoint Primario.
   - Resultados por brazo de tratamiento: HR, intervalo de confianza con su nivel (`ci_level` 95%), y valor *p* (`font-variant-numeric: tabular-nums`).
   - Resultados clave y cambio de práctica clínica.

3. **Abstract Snapshot con resaltado de cifras y controles:**
   - Panel lateral con el texto íntegro del abstract oficial obtenido de PubMed.
   - Resaltado visual en chips amarillos de todas las cifras numéricas clave detectadas por el verificador (HR, límites del IC, nivel de confianza, valor *p*, N de pacientes).
   - Tarjetas de resultado de los 4 controles bloqueantes: `doi_exists`, `doi_title_match`, `pubmed_match`, `numbers_match_abstract` (todos en estado **PASA**).

4. **Revisión a ciegas estricta:**
   - Se ocultaron completamente las preguntas y casos clínicos vinculados al revisar ensayos clínicos (`PieceMetadataAndChecks`), garantizando que la evaluación metodológica del paper sea independiente del contenido didáctico derivado.

5. **Acciones editoriales y flujo DB riguroso:**
   - **"Aprobar y publicar" [A]:** Actualiza el estado a `published`. La base ejecuta los triggers existentes: `trials_publish_gate` valida `doi_verified = true`, `content_before_update` sella `reviewed_by = auth.uid()` y `reviewed_at = now()`, `content_after_write` crea un snapshot en `content_versions` e inserta el evento en `review_events`.
   - **"Editar" [E]:** Abre el nuevo modal `TrialEditModal` permitiendo corregir en línea cualquier campo del ensayo (título, acrónimo, población, diseño, endpoint primario, HR, IC, *p*, resultados clave y cambio de práctica).
   - **"Devolver con nota" [R]:** Abre `RegenRequestModal` para ingresar observaciones editoriales y transicionar el ensayo a `changes_requested`.

6. **Nueva regla clínica (Dr. Ramírez) — Ensayos NUNCA se autopublican:**
   - El pipeline en `pipeline/src/verify/verifier.ts` sella los ensayos verificados estrictamente en `auto_verified` (nunca `published`).
   - Se agregó prueba unitaria automatizada en `pipeline/tests/verifier.test.ts` certificando esta regla.
   - Se redactó la propuesta de migración SQL para el gate de base de datos.

---

### Propuesta de Migración SQL para la regla de ensayos (F3.5 / Base de Datos)

Para blindar a nivel de base de datos que **ningún** script de pipeline ni invocación de servicio pueda autopublicar un ensayo clínico sin la firma de un editor humano, se propone la siguiente migración:

**Archivo propuesto:** `supabase/migrations/20261029000200_trials_no_autopublish.sql`

```sql
-- Migración: Restricción estricta de publicación de ensayos clínicos
-- Regla clínica: Los ensayos clínicos nunca se autopublican; requieren firma explícita de editor humano (auth.uid() no nulo)

create or replace function public.trials_publish_gate()
returns trigger language plpgsql as $$
begin
  if new.status = 'published' then
    -- 1. Requiere sesión humana de editor/admin (rechaza updates automáticos anónimos o por service role sin usuario)
    if auth.uid() is null then
      raise exception 'Los ensayos clínicos nunca se autopublican: requieren aprobación humana en la mesa editorial';
    end if;

    -- 2. Requiere verificación de DOI
    if not new.doi_verified then
      raise exception 'El ensayo % no puede publicarse: el DOI % no está verificado', new.acronym, new.doi;
    end if;
  end if;

  return new;
end;
$$;
```

---

### Archivos Principales

- `app/src/App.tsx` — Ruta `/admin/ensayos` con prop `initialEntityType="trials"`.
- `app/src/features/admin/AdminReviewPage.tsx` — Lógica de filtro inicial, botones de acción editorial y conexión con `TrialEditModal`.
- `app/src/features/admin/components/PieceResidentPreview.tsx` — Maquetación de la ficha de ensayo clínico (Revista, enlaces DOI/PMID, población, diseño, brazos con HR/IC/p).
- `app/src/features/admin/components/PieceMetadataAndChecks.tsx` — Abstract snapshot con números resaltados, controles y ocultamiento de casos vinculados (revisión a ciegas).
- `app/src/features/admin/components/TrialEditModal.tsx` — Modal de edición en línea de campos de ensayo clínico con tokens de diseño.
- `app/src/features/admin/services/adminService.ts` — Inclusión de `ci_level` y soporte para actualizar todos los campos de `trials`.
- `app/src/design-system/composition/AppShell/AppShell.tsx` y `AppShell.module.css` — Soporte para layout ancho (`maxWidth="wide"` a 1200px) en la mesa editorial de escritorio.
- `pipeline/src/verify/verifier.ts` — Lógica de verificación con transición a `auto_verified` y registro de abstract/PMID.
- `pipeline/tests/verifier.test.ts` — Prueba unitaria que valida que un ensayo con 100% de controles superados transiciona a `auto_verified` y nunca a `published`.
- `scripts/local-supabase-server.mjs` — Servidor proxy local que expone `/auth/v1/*` y despacha a PostgREST en puerto 3001 con soporte completo de CORS.
- `scripts/capture-admin-ensayos.mjs` — Script Playwright para capturar pantallas de escritorio y móvil a 390 px.

---

### Verificación

- **lint:** ok (`eslint` y `stylelint` pasan con 0 advertencias y 0 errores).
- **typecheck:** ok (`tsc --noEmit` pasa sin errores tanto en `app` como en `pipeline`).
- **tests:**
  - `app`: 36 archivos de prueba pasados, 90 tests pasados.
  - `pipeline`: 11 archivos de prueba pasados, 134 tests pasados.
- **Base local:** PostgreSQL 18 + PostgREST + triggers (`trials_publish_gate`, `content_after_write`, `review_events`, `content_versions`) probados y funcionales. Cero modificaciones en base remota.
- **Capturas:**
  - Escritorio: `docs/handoff/screenshots/desktop-admin-ensayos.png`
  - Móvil (390 px - Vista residente): `docs/handoff/screenshots/mobile-admin-ensayos.png`
  - Móvil (390 px - Evidencia y controles): `docs/handoff/screenshots/mobile-admin-ensayos-evidence.png`

---

### Capturas de Pantalla

#### 1. Escritorio (1366 × 900 px) — Mesa de Revisión de Ensayos
![Escritorio Admin Ensayos](screenshots/desktop-admin-ensayos.png)

#### 2. Móvil (390 px) — Vista Ficha Residente
![Móvil Ficha Residente](screenshots/mobile-admin-ensayos.png)

#### 3. Móvil (390 px) — Abstract Snapshot con Cifras Resaltadas y Controles
![Móvil Evidencia y Controles](screenshots/mobile-admin-ensayos-evidence.png)

---

### Criterios de Aceptación Cumplidos

- [x] Base local levantada con los 5 ensayos del lote `calibracion-her2` en `auto_verified`.
- [x] Cuenta del Dr. David Ramírez (`ramirezdavid257+editor@gmail.com`) configurada con rol `editor` y `onboarding_done = true` en base local.
- [x] Ruta `/admin/ensayos` operativa para editores con sistema de diseño OncoTrainer (1px bordes, 2px radios, sin sombras decorativas, sin morado).
- [x] Datos completos por ensayo: Nombre, revista/cita, año, DOI como enlace y PMID como enlace a PubMed.
- [x] Población, brazos, objetivo primario y seguimiento visibles.
- [x] HR, IC (con su `ci_level`) y valor *p* mostrados por brazo con formato tabular.
- [x] Abstract snapshot completo al lado con cifras numéricas resaltadas donde el verificador las encontró.
- [x] Resultado detallado de cada `verification_check`.
- [x] Botones de acción: "Aprobar y publicar", "Editar" (en línea) y "Devolver con nota".
- [x] Revisión a ciegas estricta: casos y preguntas vinculadas no se muestran al revisar ensayos.
- [x] Flujo de datos respetado: eventos en `review_events`, puerta de `doi_verified` y snapshots en `content_versions`.
- [x] Regla nueva reflejada en pipeline con prueba unitaria y propuesta de migración formal.
- [x] Base remota intacta.
- [x] Capturas a 390 px y escritorio generadas e incluidas en el reporte.
