## REPORTE · F3.1-tiers (Adenda 4) · 2026-10-26

### Estado
Terminada

---

### Qué se hizo

1. **Actualización de Modelo de Gemini:**
   - Se consultó la API de Google AI Studio (`GET /v1beta/models`) para identificar los modelos Flash vigentes y estables.
   - **Modelo elegido:** `gemini-2.5-flash` (versión multimodal estable de Google AI Studio con soporte de hasta 1M tokens de contexto y nivel de uso gratuito).
   - Se actualizó `LLM_MODEL=gemini-2.5-flash` en `pipeline/.env.local`, `pipeline/.env.example` y `scripts/setup-pipeline-env.mjs`.
   - **Prueba mínima de conexión ("responde OK"):** Se ejecutó una llamada mínima de prueba contra el endpoint OpenAI-compatible (`/chat/completions`) enviando el mensaje `"responde OK"`. Resultado:
     - Estado HTTP: `200 OK`.
     - Modelo confirmado: `gemini-2.5-flash`.
     - Respuesta recibida del asistente: `"OK"`.
     - Consumo: 4 tokens de prompt, 2 tokens de finalización. Cero llamadas de generación clínica adicionales.

2. **Revisión de Seguridad y Explicación de check-secrets:**
   - **Diagnóstico del fallo registrado (`run check-secrets · Exited with code 1`):**
     - En la sesión de F2-revision, el agente había creado un script efímero `scripts/check-secrets.mjs` que borraba con `Remove-Item` tras terminar.
     - Al invocarse nuevamente en la siguiente sesión, Node lanzó `Error: Cannot find module '.../scripts/check-secrets.mjs'`, saliendo con código 1 porque el archivo no existía en el disco.
     - Adicionalmente, el script anterior examinaba de manera ciega cualquier valor de más de 5 caracteres en `.env.local`, produciendo falsos positivos al detectar los correos de prueba (`...residente@gmail.com`) y nombres de modelos (`gemini-2.5-flash`) en reportes de documentación.
     - **Resolución:** Se creó de forma permanente y versionada `scripts/check-secrets.mjs`, el cual filtra estrictamente las variables con patrones de credenciales confidenciales (`KEY`, `PASSWORD`, `SECRET`, `TOKEN`). Al ejecutarse (`node scripts/check-secrets.mjs`), verifica las 5 credenciales reales contra todo el árbol Git rastreado y confirma: `SEGURIDAD CONFIRMADA: Cero credenciales secretas en archivos rastreados por Git`.
   - **Confirmación de que no hay secretos versionados:**
     - `setup-pipeline-env.mjs`: Lee la clave de `onco-app/.env.local` y la escribe en `pipeline/.env.local`; no contiene ninguna clave en su código ni imprime el valor en terminal.
     - Historial Git: `git log --all -- pipeline/.env.local` no devuelve nada (completamente vacío). Cero credenciales en ningún commit.

3. **Definición de Tiers (`docs/TIERS.md`) e Inyección en Prompts:**
   - Creación de [`docs/TIERS.md`](file:///c:/Users/David%20Ramirez/.gemini/antigravity/scratch/OncoTrainer/docs/TIERS.md) con el contenido exacto aprobado (definición general de Niveles 1, 2 y 3; tabla piloto de Mama; tabla de Próstata y 5 reglas para el generador).
   - En `pipeline/prompts/caso_clinico.v1.md` y `pipeline/prompts/pregunta_control.v1.md` se añadió en el frontmatter YAML `tiers_source: docs/TIERS.md`.
   - Implementación de `pipeline/src/prompts/promptLoader.ts` con funciones `loadPrompt()`, `loadTiersDefinition()` y compilación del método `render()`, inyectando dinámicamente el contenido íntegro de `docs/TIERS.md` en el marcador `{{tabla_tiers}}`.
   - Se incorporó la suite de pruebas en `pipeline/tests/prompts.test.ts` (3 pruebas nuevas) comprobando la existencia de `docs/TIERS.md`, su carga en las plantillas y la ausencia de marcadores residuales.

---

### Archivos principales

- `docs/TIERS.md` — Definición oficial y autorizada de recursos clínicos por Tier (Mama y Próstata).
- `pipeline/src/prompts/promptLoader.ts` — Cargador y renderizador tipado de plantillas con inyección de Tiers.
- `pipeline/prompts/caso_clinico.v1.md` y `pregunta_control.v1.md` — Enlazadas a `docs/TIERS.md` vía `tiers_source`.
- `pipeline/tests/prompts.test.ts` — Pruebas de integración de carga de Tiers.
- `pipeline/.env.example` — Documentación con `LLM_MODEL=gemini-2.5-flash`.
- `scripts/check-secrets.mjs` — Script permanente para auditoría de credenciales contra Git.

---

### Verificación

- **lint:** ok (`npm run lint` en monorepo con 0 errores y 0 advertencias).
- **typecheck:** ok (`npm run typecheck` en monorepo con 0 errores).
- **tests:** **162 pasan / 0 fallan** (3 tokens + 74 app + 85 pipeline).
- **check-secrets:** ok (`node scripts/check-secrets.mjs` confirma cero credenciales rastreadas por Git).
- **pipeline/.env.local:** verificado fuera de git (`git log --all -- pipeline/.env.local` vacío).

---

### Criterios de aceptación

- [x] `LLM_MODEL` actualizado a `gemini-2.5-flash` en `.env.local` y `.env.example`.
- [x] Prueba mínima de Gemini ejecutada ("responde OK") confirmada con código 200 y respuesta OK sin llamadas adicionales.
- [x] Explicación del fallo de `check-secrets` y script permanente añadido.
- [x] Confirmación de cero claves en Git y `setup-pipeline-env.mjs` limpio.
- [x] `docs/TIERS.md` creado con el texto clínico idéntico.
- [x] Conexión de `{{tabla_tiers}}` a `docs/TIERS.md` en `caso_clinico` y `pregunta_control` con pruebas unitarias.
- [x] Fusión limpia en `main`.

---

### Preguntas para el coordinador

1. En `docs/TIERS.md`, se clasifica `Trastuzumab` como disponible en Recursos Limitados (Tier 3), mientras que `Pertuzumab` y los `Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)` se reservan exclusivamente para Recursos Óptimos (Tier 1). Dado que en Tier 2 (Recursos intermedios) no figura ningún anti-HER2 adicional a Trastuzumab, ¿confirmamos que en una paciente HER2+ metastásica en Tier 2 la conducta correcta no incluirá Pertuzumab ni T-DM1? (Esto queda anotado para contrastarlo cuando el Dr. Ramírez configure los escenarios de Mama en F4).
