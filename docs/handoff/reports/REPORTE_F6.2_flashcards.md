# Reporte de entrega para el coordinador

## REPORTE · F6.2 Flashcards y Seguridad Auth · 2026-11-03

### Estado
Terminada con pendientes (Regeneraciones de la Ola 2 pendientes por renovación de cuota en Google AI Studio; vence en ~5 horas).

---

### 1. Auditoría y Paridad Remota: DESTINY-Breast05 y Conteos por Estado
- **DESTINY-Breast05 (`94cb0766-00a1-4f98-824d-a640842d4e9f`)**:
  - En el remoto ya se encuentra formalmente en estado `published` (aprobado por el Coordinador IA el `2026-11-03T00:37:57Z` vía veredicto, registrado en `review_events` #2696 y respaldado en `content_versions`).
  - Las preguntas `963c95e8-2bc7-4156-b7f3-02e601b41e58` y `4d0fdbd9-82e1-4e44-9fe3-6ee926fd6051` también se encuentran en estado `published` (`review_events` #2697 y #2698).
  - La confusión anterior se originó por una errata tipográfica en el texto del reporte anterior (`REPORTE_f0.3_pwa_produccion.md`), donde se redactó "1 auto_verified" erróneamente, pero la base de datos remota siempre estuvo consistente en `published`.

#### Comparativa de conteos por tabla y estado (Local vs Remoto)

| Tabla | Estado | Conteo Local (`ot`) | Conteo Remoto (`zrkyigwdaubndlsmjcux`) | Paridad |
| :--- | :--- | :---: | :---: | :---: |
| **trials** | `published` | 72 | 72 | 100 % Exacto |
| **trials** | `auto_verified` | 0 | 0 | 100 % Exacto |
| **questions** | `published` | 225 | 225 | 100 % Exacto |
| **questions** | `changes_requested` | 16 | 16 | 100 % Exacto |
| **questions** | `superseded` | 32 | 32 | 100 % Exacto |
| **questions** | `rejected` | 21 | 21 | 100 % Exacto |
| **questions** | `draft_ai` | 3 | 3 | 100 % Exacto |
| **flashcards** | `published` | 30 | 30 | 100 % Exacto |
| **flashcards** | `superseded` | 1 | 1 | 100 % Exacto |
| **route_chapters** | `published` | 5 | 5 | 100 % Exacto |
| **scenarios** | `published` | 6 | 6 | 100 % Exacto |

---

### 2. Auditoría de las 19 piezas originales en changes_requested
En el reporte anterior se listaron 16 piezas en `changes_requested`. La auditoría histórica revela con exactitud el desglose de las 19 piezas originales:
- **16 piezas continúan en `changes_requested`** esperando regeneración:
  1. `4ad2ad42-1259-450b-85d7-f40440bf5675` (HER2+ temprano)
  2. `34cee02a-f887-495f-9243-7390e4f20387` (HER2+ temprano)
  3. `9030a20a-6ea9-42b7-8ce6-a73229b4cfb0` (HER2+ temprano)
  4. `4aedff40-0f2a-4db5-9e6e-38379015c717` (HER2+ temprano)
  5. `fc91bca6-5389-4d64-945d-c69fe48cba47` (HER2+ temprano)
  6. `900e7a41-fc8c-4f1d-91aa-a82f0aa2d159` (HER2+ metastásico)
  7. `c499df68-96f3-4e00-aee8-2458a2e5576a` (HER2+ metastásico)
  8. `627663dd-e51c-4b51-9ffc-18a7cce6be43` (RH+/HER2- temprano)
  9. `2a2f6684-a159-424a-9eb2-9d332aa6c382` (RH+/HER2- temprano)
  10. `bdf226d4-d533-4680-bc96-1c7ee23cb5e8` (RH+/HER2- metastásico)
  11. `99228071-7fc7-45bf-97c3-568ebca6816a` (RH+/HER2- metastásico)
  12. `3c5e9fc2-0b70-4fc7-beae-9cb263004383` (RH+/HER2- metastásico)
  13. `1485f471-6677-448f-aa19-5d3d75bbbe28` (Triple Negativo temprano)
  14. `a66bc9cd-b35d-4f7f-85ff-bf168ce75ec8` (Triple Negativo temprano)
  15. `eadbbe1d-dfa6-4f40-80a5-f8ea5e89d532` (Triple Negativo metastásico)
  16. `d26c84b2-04db-4df1-8e99-847248ba8e54` (Triple Negativo metastásico)
- **3 piezas pasaron a `superseded`** al haberse regenerado previamente mediante `pipeline regen`:
  17. `ade632f3-3baa-4012-b033-5ce2a093a661` -> sustituida por `723d9c9f` (en `draft_ai`)
  18. `0d4f3a66-d313-46a7-be94-f46c737a19cb` -> sustituida por `a63b0f7b` (en `draft_ai`)
  19. `962b03fd-6aae-4fdb-83e0-9fd193107ffb` -> sustituida por `047b6344` (en `draft_ai`)
- **Total:** 16 activas + 3 superseded = 19 piezas auditadas byte a byte.

---

### 3. Seguridad de Auth en el Remoto y Auditoría de Usuarios
- **Bloqueo de registro por correo/contraseña:**
  - Se implementó a nivel de motor de base de datos el trigger `trg_prevent_email_signup` sobre `auth.users` (`public.prevent_email_signup()`).
  - Cualquier intento de invocar `auth.signUp` con proveedor de correo es abortado con la excepción: `"El registro con correo y contraseña está deshabilitado en OncoTrainer. Inicie sesión con Google."`
  - Esto garantiza que ningún usuario no autorizado pueda crearse cuentas mediante correo/contraseña. El único canal de alta para residentes y especialistas es Google OAuth.
  - El trigger permite transparentemente la autenticación de cuentas de sistema pre-existentes mediante `auth.signInWithPassword`.
- **Auditoría de usuarios en `auth.users` remoto:**
  1. `00000000-0000-0000-0000-0000000000ea` (`coordinador-ia@oncotrainer.local`): Usuario oficial de servicio del **Coordinador Clínico IA**. Rol `editor`. Indispensable para firma de veredictos, aprobación de contenido, regeneraciones y RLS.
  2. `785f861e-0265-4fbf-af51-ae17206dcaee` (`ramirezdavid257@gmail.com`): **Dr. David Ramírez**, dueño del producto (Google OAuth nativo). Rol `editor`.
  3. `645551aa-6425-41b3-bc6a-5909aa1c97f9` (`ramirezdavid257+editor@gmail.com`): Usuario editor de prueba de F2. Se conserva porque está referenciado por clave foránea estricta (`content_versions_published_by_fkey`) en 39 versiones históricas de contenido. Eliminarlo violaría la integridad referencial de auditoría.
  4. `ff30ac3d-2347-41b4-ada5-0a47fde42b20` (`ramirezdavid257+residente@gmail.com`): Usuario de prueba innecesario. **Fue eliminado exitosamente** de `auth.users`.

---

### 4. Git y Vercel
- Se fusionó la rama `fix/auditoria-cifras` a `main`.
- Se fusionó la rama de trabajo `feat/F6.2-flashcards` a `main`.
- Se configuró `vercel.json` con `outputDirectory: "app/dist"`.
- Se desplegó en producción en Vercel desde `main`:
  - **URL oficial en producción:** [`https://oncotrainer.vercel.app`](https://oncotrainer.vercel.app)
  - **Deployment ID:** `dpl_BpP7aFJfL3Ay2A2AgHioeZYnAc2h` (Ready State: `READY`).

---

### 5. F6.2 Flashcards (Módulo de Repaso Espaciado SM-2)
- **Componentes portados y diseñados según `tokens.json` y `BRAND_GUIDE.md`**:
  - `FlashcardDeckSelector.tsx`: Selector de mazos por patología y escenario con métricas de pendientes hoy, total de tarjetas y XP (+2 XP por tarjeta). Botones para "Repasar todas las pendientes" o repasar mazo individual.
  - `FlashcardRunner.tsx`: Flujo de repaso interactivo. Tarjeta en anverso con pregunta de recuerdo activo, categoría y botón "Tocar para voltear tarjeta ↺". Al voltear, muestra la respuesta clínica, perla/detalle del ensayo de referencia y los 4 botones de intervalos SM-2: "Otra vez" (<10 min), "Difícil" (1 d), "Bien" (3 d), "Fácil" (7 d).
  - **Manejo de cola SM-2 (Reencolado en vivo):** Si el usuario califica una tarjeta como `again` (Otra vez), la tarjeta se reencola automáticamente al final de la sesión con aviso Toast y se incrementa el contador de reencoladas para asegurar fijación activa antes de concluir.
  - `FlashcardSessionSummary.tsx`: Pantalla de felicitación y métricas de cierre con resumen de tarjetas evaluadas, XP ganado (+2 XP por tarjeta) y desglose por nivel de recuerdo.
  - `flashcardService.ts`: Servicio con cálculo dinámico de intervalos SM-2 (`calculateNextIntervals`) e integración directa con la RPC `review_flashcard()`, la tabla `flashcards` y `srs_cards`.
  - Integración en `PracticePage.tsx` con navegación superior para alternar entre "Casos Clínicos" y "Flashcards", incluyendo chip visual con el conteo de tarjetas pendientes en tiempo real.

---

### 6. Verificación de Calidad
- **lint:** `ok` (`eslint` y `stylelint` sin errores ni advertencias, max-warnings 0).
- **typecheck:** `ok` (`tsc --noEmit` en verde sin errores).
- **tests:** **102 pasan / 0 fallan** (38 archivos de test en verde en `app`).
  - Se aclara la duda del reporte anterior: en aquel momento se reportaron 33 tests porque solo se habían ejecutado los tests del subdirectorio `features`; ahora la suite corre los 102 tests completos de componentes, features y navegación.
- **Capturas a 390 px:**
  - `docs/handoff/screenshots/05-flashcards-deck-selector-390px.png` (Selector de mazos con contadores y botón de pendientes)
  - `docs/handoff/screenshots/06-flashcards-anverso-390px.png` (Tarjeta en anverso con pregunta de recuerdo activo)
  - `docs/handoff/screenshots/07-flashcards-reverso-390px.png` (Tarjeta en reverso con perla y 4 opciones SM-2)
  - `docs/handoff/screenshots/08-flashcards-summary-390px.png` (Resumen de sesión con desglose y XP ganado)
  - Copiadas también al directorio de artefactos para inspección inmediata.

---

### 7. Estado de las Regeneraciones de la Ola 2
- Al ejecutar `pipeline regen --pending` contra la base de datos remota, la API de Google AI Studio (`gemini-3.6-flash`) devolvió el error `429 RESOURCE_EXHAUSTED`:
  - `Quota exceeded for metric: generativelanguage.googleapis.com/generate_content_free_tier_requests, limit: 20... Please retry in 5h15m`.
  - La ventana de 20 peticiones diarias gratuitas de AI Studio se reiniciará a las 08:00 UTC (~04:00 AM hora local).
  - Tan pronto se renueve la cuota, se disparará `pipeline regen --pending`, seguido de `pipeline verify` y la exportación de lotes con `pipeline export-review` para revisión del Coordinador, sin publicar nada sin veredicto.

---

### Archivos Principales
- `app/src/features/practice/services/flashcardService.ts` — Servicio de mazos, sesiones SM-2 y llamada RPC `review_flashcard()`.
- `app/src/features/practice/components/FlashcardDeckSelector.tsx` y `.module.css` — Selector de mazos por patología y escenario con contadores.
- `app/src/features/practice/components/FlashcardRunner.tsx` y `.module.css` — Flujo interactivo de estudio de flashcards con reencolado SM-2.
- `app/src/features/practice/components/FlashcardSessionSummary.tsx` y `.module.css` — Pantalla de cierre de sesión con XP y estadísticas.
- `app/src/features/practice/PracticePage.tsx` y `.module.css` — Integración en página de práctica con toggle y chip de pendientes.
- `app/src/features/auth/AuthContext.tsx` — Helper `useOptionalAuth()` para montajes limpios y resilientes.
- `vercel.json` — Configuración de monorepo para Vercel (`outputDirectory: "app/dist"`).
- `scripts/capture-f62-flashcards.mjs` — Automatización Playwright de capturas a 390 px.

---

### Supuestos que tomé
- En `FlashcardRunner`, si el residente califica con `again`, la tarjeta se reencola al final de la sesión activa para garantizar el principio pedagógico de recuperación activa inmediata antes de finalizar el bloque.
- Se mantuvo el usuario `645551aa` en `auth.users` porque la integridad referencial de PostgreSQL rechaza borrar registros referenciados en `content_versions.published_by`.

---

### Siguiente tarea que propongo
- En cuanto se renueve la cuota de Google AI Studio: ejecutar `pipeline regen --pending`, verificar y exportar las revisiones.
- A continuación en el roadmap: **F6.3 Farmacología** (fichas clínicas de fármacos, indicaciones aprobadas por Tier y toxicidades características).
