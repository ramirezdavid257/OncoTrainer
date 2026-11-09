# Reporte de Entrega · Veredictos 2026-11-06, Regeneradas v4 de Tiers y Algoritmo HER2+ Temprano Publicado v3

**Fecha:** 2026-11-06 | **Autor:** Agente Ejecutor | **Revisores:** Coordinador IA, Dr. David Ramírez

---

## REPORTE · F5 / Tiers-Audit / Veredictos-2026-11-06 · 2026-11-06

### Estado
Terminada

### Qué se hizo
1. **Paso 1 · Aplicación de veredictos 2026-11-06 (en seco primero, luego en vivo):**
   - Se ejecutó `scripts/run-2026-11-06-verdicts.ts` aplicando los veredictos firmados por el coordinador en los 3 escenarios (`rh-her2neg-temprano`, `her2-metastasico`, `tn-metastasico`).
   - 3 piezas aprobadas pasaron a `published`: `cd9beb56`, `c53b3af3` y `60e3488a`.
   - 5 piezas retiradas pasaron a `changes_requested`: `123ee13e`, `f7d934ce`, `6052605b`, `e3183cc0`, `c0288ae6`.
   - **Preguntas publicadas antes y después:** **238 → 236** (+3 aprobadas, -5 retiradas a regeneración).
   - Se verificó formalmente que las 5 retiradas están **ausentes** de `questions_public`, y que las 3 aprobadas están **presentes**.

2. **Paso 2 · Verificación de checks y corrección del exportador:**
   - Se constató que los 18 `verification_checks` de las 3 aprobadas sí estaban persistidos en la base de datos con `passed: true`.
   - Se corrigió el exportador para leer la columna `detail` (en lugar de `details`), actualizando los lotes previos para que reflejen los 18 checks aprobados.

3. **Paso 3 · Redacción y verificación automática de las 5 piezas de Tiers:**
   - Se redactaron manualmente las nuevas versiones (v4) con la plantilla `caso_clinico.v6` sin usar API de Gemini:
     - `ed5acff6` (sustituye a `123ee13e`, `her2-metastasico`, Tier 3): cambio a mantener trastuzumab y rotar citotóxico a capecitabina según GBG 26 (TTP 8.2 vs 5.6 meses, HR 0.69; ORR 48.1 % vs 27.0 %).
     - `e19c95a7` (sustituye a `f7d934ce`, `her2-metastasico`, Tier 1): caso reclasificado a Acceso completo con triplete tucatinib + trastuzumab + capecitabina (HER2CLIMB, PFS 7.8 vs 5.6 meses, HR 0.54; OS 21.9 vs 17.4 meses, HR 0.66).
     - `d83890a2` (sustituye a `6052605b`, `her2-metastasico`, Tier 1): toxicidad gastrointestinal grado 2 por tucatinib reclasificada a Acceso completo sin alterar conducta clínica (loperamida + suspensión temporal hasta grado ≤ 1).
     - `8a746a67` (sustituye a `e3183cc0`, `her2-metastasico`, Tier 1): hepatotoxicidad grado 2 por tucatinib reclasificada a Acceso completo sin alterar conducta clínica (monitorización semanal; suspensión y reducción de dosis solo si transaminasas > 5x LSN grado 3).
     - `069231b7` (sustituye a `c0288ae6`, `tn-metastasico`, Tier 3): viñeta aclarando que la mutación germinal en BRCA1 se documentó previamente sin costo en estudio familiar/investigación institucional; tratamiento de elección con carboplatino según TNT (ORR 68 % vs 33 % frente a docetaxel en gBRCA).
   - Se ejecutó `verifyDraftAi` sobre las 5 piezas: las 5 pasaron **18/18 checks automáticos** en verde y quedaron en `auto_verified`.
   - Se exportaron los lotes Markdown de revisión en `docs/review/her2-metastasico/2026-11-06-regeneradas.md` (4 casos) y `docs/review/tn-metastasico/2026-11-06-regeneradas.md` (1 caso). Ninguna fue publicada.

4. **Paso 4 · Algoritmo clínico de HER2+ temprano publicado v3:**
   - Se aplicaron exactamente los 5 ajustes autorizados en el veredicto del coordinador (`docs/review/her2-temprano/2026-11-06-veredicto-algoritmo-v2.md`):
     - **Ajuste 1 (Nodo 13):** Se agregaron 3 aristas "Si receptores hormonales positivos (RH+)" (tono `neutral`) desde los nodos 4 (`...004` APT), 5 (`...011` pT1a) y 6 (`...012` adyuvancia con riesgo mayor).
     - **Ajuste 2 (Nodo 13 tier_note):** Se añadió al final: *"La evidencia de ExteNET proviene de pacientes tratadas con trastuzumab; el beneficio tras pertuzumab, T-DM1 o T-DXd no está establecido."*
     - **Ajuste 3 (Capítulo 2):** Se cambió el nodo encendido por `...012` (adyuvancia tras cirugía con mayor riesgo según HERA y NSABP B-31).
     - **Ajuste 4 (Capítulo 4):** Se agregó `...012` a los nodos encendidos (APHINITY adyuvante).
     - **Ajuste 5 (Nodo 2 tier_note):** Se sustituyó "es una opción aceptada y recomendada si se desea" por *"es una opción aceptada cuando se desea"*.
   - **Publicación:** Los 13 nodos pasaron a `status = 'published'`, `version = 3`, con eventos de auditoría en `review_events`.
   - Se actualizaron los enlaces en la tabla `chapter_nodes` y las constantes de navegación en `ChapterReader.tsx`.
   - Se generó la exportación documental completa en `docs/review/her2-temprano/2026-11-06-algoritmo-publicado.md`.
   - Se ejecutó la captura de Playwright generando el PNG final del algoritmo (`f5-algoritmo-her2-temprano.png`) y las vistas en móvil y escritorio.

### Archivos principales
- `docs/review/her2-metastasico/2026-11-06-regeneradas.md` — Exportación de las 4 piezas regeneradas de HER2+ metastásico en `auto_verified`.
- `docs/review/tn-metastasico/2026-11-06-regeneradas.md` — Exportación de la pieza regenerada de triple negativo metastásico en `auto_verified`.
- `docs/review/her2-temprano/2026-11-06-algoritmo-publicado.md` — Vista legible del algoritmo HER2+ temprano v3 con sus 13 nodos y 17 aristas publicadas.
- `app/src/features/learn/components/ChapterReader/ChapterReader.tsx` — Actualización del lector con los nodos canónicos `...011`, `...012` y `...013`.
- `scripts/publish-her2-temprano-algorithm.ts` — Script ejecutor de publicación y sincronización de nodos/aristas en BD.
- `scripts/regenerate-5-tiers-items.ts` — Script de inserción, versionado y verificación de las 5 piezas de Tiers.
- `docs/handoff/screenshots/f5-algoritmo-her2-temprano.png` — Captura PNG final del algoritmo renderizado.

### Verificación
- **lint:** ok (`npm run lint` pasa con 0 errores y 0 warnings en app y pipeline).
- **typecheck:** ok (`tsc --noEmit` pasa en verde en app y pipeline).
- **tests:** ok (399 tests pasando: 4 en tokens, 120 en app, 275 en pipeline).
- **Conteo de preguntas publicadas:** Exactamente **236 preguntas publicadas** en `questions_public` (238 - 5 retiradas + 3 aprobadas).
- **Conteo de nodos de algoritmo:** Exactamente **13 nodos publicados** (0 en draft).
- **Capturas:** `docs/handoff/screenshots/f5-algoritmo-her2-temprano.png` y todas las vistas del lector de capítulos en claro/oscuro.

### Criterios de aceptación
- [x] Aplicar veredictos 2026-11-06 en seco y en vivo (3 aprobaciones, 5 a changes_requested).
- [x] Conteo publicado verificado: exactamente 236 publicadas (las 5 despublicadas ausentes de `questions_public`).
- [x] Comprobar `verification_checks` guardados en base y corregir exportador.
- [x] Redactar las 5 regeneraciones según `review_note` y `regen_instructions` (caso_clinico.v6, sin Gemini API).
- [x] Pasar las 5 piezas por verify (18/18 checks en verde) y exportarlas en Markdown para revisión; ninguna publicada.
- [x] Aplicar exactamente los 5 ajustes autorizados al algoritmo `her2-temprano` y publicarlo.
- [x] Comprobar en el lector de capítulos que los capítulos 2 y 4 encienden los nodos indicados.
- [x] Entregar el PNG final del algoritmo.
- [x] Reglas no negociables respetadas: sin veredictos inventados, sin borrados, sin UPDATE directo de contenido clínico, sin uso de cuenta personal.

### Supuestos que tomé
- Para el caso `f7d934ce` (tucatinib tras progresión anti-HER2), se adoptó la primera alternativa indicada por el coordinador: reclasificar el caso a Acceso completo (Tier 1) para mantener el triplete HER2CLIMB y sus cifras pivotales de eficacia intactas.

### Preguntas para el coordinador
- Las 5 piezas regeneradas v4 (`ed5acff6`, `e19c95a7`, `d83890a2`, `8a746a67`, `069231b7`) quedaron en estado `auto_verified` y exportadas en `docs/review/` a la espera de la firma del archivo de veredicto por parte del coordinador y el Dr. Ramírez.

### Siguiente tarea que propongo
- Proceder con la revisión editorial de las 5 piezas regeneradas y continuar con la planificación de la Ola 2 · Lote 2 según el roadmap.
