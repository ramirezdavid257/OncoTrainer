# Reporte de Entrega · Veredicto de Aprender RH+/HER2− y Auditoría de Secretos

## REPORTE · F5.1-F5.4 / Veredicto Aprender & GitHub Setup · 2026-11-10

### Estado
Terminada con bloqueo preventivo de push (secreto detectado en historial previo).

---

### ALERTA DE SEGURIDAD Y CONDICIÓN DE DETENCIÓN (Push a GitHub cancelado)

Siguiendo la instrucción obligatoria:
> *"Si aparece algún secreto en el historial, DETENTE: no hagas push, muéstrame dónde está y espera. Habrá que limpiar el historial y rotar esas claves."*

**NO SE HA REALIZADO PUSH NI SE HA VINCULADO REMOTO A GITHUB.**

#### 1. Comprobación de remotos
- **Comando:** `git remote -v`
- **Resultado:** Vacío (cero remotos configurados; ningún remoto apunta a `OncoApp` ni a `OncoTrainer`).

#### 2. Revisión de archivos rastreados
- **Comando:** `git ls-files | Select-String -Pattern "\.env|\.pem|\.key|\.vercel"`
- **Resultado:**
  ```
  .env.example
  app/.env.example
  pipeline/.env.example
  ```
  *(Solo plantillas de ejemplo sin valores reales).*
- **Cobertura de `.gitignore`:** Confirma `.env*`, `.vercel`, `pipeline/.cache`, `node_modules` y `dist`.

#### 3. Auditoría exhaustiva del historial (`git log -p --all`)
- **Comando:** `git log -p --all -S"sbp_"`
- **Hallazgo crítico:** Se encontró un Personal Access Token (PAT) de Supabase en texto claro:
  - **Token:** `[REDACTED_SUPABASE_PAT]`
  - **Commits en el historial:**
    - `ac629efd6de76f97eac275aff8f5a68ecf48c91c` (*fix(remote): resolver tipos y dependencias para migracion a supabase remoto*)
    - `cdfd73f49ed521a5dcc2131ed516ebc51cce7f85` (*feat(remote): script para aplicar migraciones sobre proyecto remoto*)
  - **Archivos que contienen el token en el árbol de trabajo:**
    - `scripts/apply-remote-migrations.ts:5`
    - `scripts/migrate-to-remote.ts:32`
    - `scripts/remote-sql.ts:21`
- **Acción tomada:** Se activó la condición de detención estricta. Se canceló el comando `git push`. Se requiere rotar el token en Supabase y limpiar el historial de Git (con `git filter-repo` o `bfg`) antes de realizar el primer push al repositorio remoto.

---

### Qué se hizo en Contenido Clínico y Plataforma

1. **Catálogo de Tiers y Farmacología (`docs/TIERS.md`):**
   - Se registró `denosumab` categorizado exclusivamente en **Recursos Óptimos (Tier 1)** con indicación de salud ósea en adyuvancia con IA (ABCSG-18).
   - Se ejecutó `npm run build:tiers`, regenerando `pipeline/data/tiers.json` (commit `009d4e00`).

2. **Ingesta de Ensayos Clínicos Nuevos (Punto 3 del veredicto):**
   - Se importaron las fichas de **ABCSG-12** (DOI `10.1056/NEJMoa0806285`, PMID `19213681`), **ABCSG-18** (DOI `10.1016/S0140-6736(15)60995-3`, PMID `26040499`) y **D-CARE** (DOI `10.1016/S1470-2045(19)30687-4`, PMID `31806543`).
   - Se verificaron sus snapshots de PubMed mediante `pipeline verify`, alcanzando estado `auto_verified` en base de datos.
   - Se exportaron sus fichas técnicas en `docs/review/rh-her2neg-temprano/2026-11-10-fichas-ensayos-nuevos.md`, marcados explícitamente como **pendientes de aprobación clínica formal** por el Dr. Ramírez antes de ser citados como aprobados en el catálogo general.

3. **Aplicación de los Puntos 1 a 10 del Veredicto en Aprender (`rh-her2neg-temprano`):**
   - **Punto 1 (Oncotype DX en pN0):** Desglose por edad (≤50 vs >50 años) y umbrales de Recurrence Score (0-15 solo HT; 16-20 HT ± QT individualizado por beneficio de castración; 21-25 QT+HT en ≤50 vs HT en >50; 26-100 QT+HT). Mención de la pregunta que resolverá el ensayo OFSET (NRG-BR009).
   - **Punto 2 (Olaparib y gBRCA antes de CDK4/6):** Jerarquía biológica estricta en alto riesgo; en portadoras gBRCA1/2 mutadas se indica Olaparib por 1 año (OlympiA) con beneficio demostrado en SG antes de evaluar CDK4/6; nota de que la terapia combinada carece de datos de fase 3.
   - **Punto 3 (Nodo 8 de Ácido Zoledrónico):** Precisión de pauta: 4 mg IV c/6m × 3 años en posmenopáusicas (en premenopáusicas con OFS ver capítulo 2 / ABCSG-12). Requisitos de revisión odontológica, CrCl basal y suplementación de calcio/vitamina D.
   - **Punto 4 (Supresión ovárica en SOFT/TEXT):** Destacada la superioridad de exemestano + OFS sobre tamoxifeno en premenopáusicas jóvenes tras quimioterapia.
   - **Punto 5 (Cifras estadísticas):** Corrección sistemática a la expresión "puntos porcentuales" para diferencias absolutas Kaplan-Meier.
   - **Punto 6 (Extensión de hormonoterapia):** Matizada la extensión a 10 años mediante puntuación genómica/clínica (CTS5), tolerancia y estado óseo.
   - **Punto 7 (Denosumab):** Contraste formal entre dosis de 60 mg semestral para salud ósea (ABCSG-18: HR 0.50, p<0.0001; 92 vs 176 fracturas) frente a dosis antitumoral de 120 mg negativa (D-CARE: HR 0.97, p=0.70; 5% ONJ). Advertencia obligatoria de efecto rebote de fracturas vertebrales al suspender denosumab y transición a bifosfonatos.
   - **Punto 8 (Recursos limitados):** Alternativa quirúrgica (salpingooforectomía bilateral) documentada ante barreras de acceso a agonistas GnRH.
   - **Punto 9 (Monitoreo de bifosfonatos):** Paquete preventivo para MRONJ y toxicidad renal.
   - **Punto 10 (Tiers):** Actualización reflejada en el código y en el pipeline.

4. **Redacción y Verificación de los 8 Casos Clínicos (Punto 11):**
   - Redactados en `pipeline/inbox/rh-her2neg-temprano/08-casos-salud-osea.json` conforme al esquema estricto `caso_clinico.v7.json` (1 correcta, 4 distractores plausibles, entorno explícito en viñeta/stem, cifras literales de abstracts).
   - Casos cubiertos:
     1. Posmenopáusica pT2 pN1 en recursos limitados (Zoledrónico vs Denosumab vs CDK4/6).
     2. Posmenopáusica con osteopenia en recursos óptimos: Antitumoral (Zoledrónico) vs Salud ósea (Denosumab 60 mg).
     3. Premenopáusica bajo OFS combinada: Beneficio antitumoral de Zoledrónico (ABCSG-12).
     4. Premenopáusica con tamoxifeno sin OFS: Ineficacia antitumoral de bifosfonatos (EBCTCG).
     5. Evaluación odontológica previa al inicio de zoledrónico: Manejo de extracción molar programada.
     6. Manejo conservador de osteonecrosis de mandíbula (MRONJ estadio 1-2).
     7. Contraste de dosis: Denosumab 60 mg (ABCSG-18) vs 120 mg (D-CARE).
     8. Efecto rebote post-denosumab y transición mandatoria a bifosfonatos.
   - Se ejecutó `pipeline verify`: **Los 8 casos pasaron al 100% sus controles automáticos (`auto_verified`), sin requerir regeneraciones con IA.**

5. **Mejoras del Pipeline y del Verificador:**
   - En `pipeline/src/verify/utils/numbersExtractor.ts`:
     - Se añadió excepción clínica para concentraciones farmacéuticas tópicas/antisépticas (ej. `clorhexidina al 0.12%`, `solución al 2%`) para no confundirlas con tasas de supervivencia.
     - Se añadieron excepciones para códigos y acrónimos de ensayos clínicos con guión (ej. `ABCSG-12`, `ABCSG-18`, `B-31`, `DB-03`).
     - Se corrigió el regex de endpoints (`OS`, `SG`, `DFS`, etc.) para exigir mayúsculas y evitar falsos positivos con palabras y sufijos en español (como `años` o el pronombre `os`).
   - En `pipeline/src/importer/importer.ts`:
     - Reconciliación de nodos en `draft_ai` por `(scenario_id, sort)` cuando el título cambia.
     - Limpieza de aristas obsoletas por escenario al reimportar.
     - Vinculación en memoria de `chapter_drugs` con `catalogDrugs` precargados y salvaguarda en métodos `.delete()`.

6. **Generación de Artefactos de Revisión (`docs/review/rh-her2neg-temprano/`):**
   - `capitulos-completos.md`: Los 5 capítulos con narrativa, cambio de paradigma, fármacos y ensayos.
   - `tabla-nodos-y-aristas.md`: 16 nodos y 21 aristas detallados.
   - `vinculacion-capitulos-nodos.md`: Mapeo pedagógico con UUIDs reales.
   - `2026-11-10-casos-salud-osea.md`: Los 8 casos clínicos completos con tabla visible de sus checks de verificación.
   - `2026-11-10-fichas-ensayos-nuevos.md`: Fichas de ABCSG-12, ABCSG-18 y D-CARE con abstracts y DOIs verificados.
   - `2026-11-10-cambios-veredicto.md`: Tabla detallada Antes → Después para cada uno de los 11 puntos del veredicto.
   - `algoritmo-rh-temprano.png`: Captura de pantalla a 390 px de ancho del algoritmo completo renderizado en modo claro (2.4 MB).

7. **README.md en Inglés:**
   - Creado en la raíz con la descripción exacta requerida: *"Gamified clinical-case trainer for medical oncology residents and specialists. Evidence-based breast cancer cases, learning routes and decision algorithms adapted to two resource settings (limited and optimal), with an AI-assisted content pipeline and clinical review. React + Vite + Supabase PWA."*
   - Instrucciones completas para levantar el entorno en local sin incluir ninguna clave ni secreto.

---

### Archivos Principales Creados o Modificados

- `README.md` — Descripción en inglés y guía de ejecución local sin secretos.
- `docs/review/rh-her2neg-temprano/capitulos-completos.md` — Capítulos actualizados con los 10 puntos del veredicto.
- `docs/review/rh-her2neg-temprano/tabla-nodos-y-aristas.md` — Tabla completa de nodos y conexiones actualizadas.
- `docs/review/rh-her2neg-temprano/vinculacion-capitulos-nodos.md` — Mapeo pedagógico de capítulos y nodos.
- `docs/review/rh-her2neg-temprano/2026-11-10-casos-salud-osea.md` — 8 casos nuevos con checks visibles.
- `docs/review/rh-her2neg-temprano/2026-11-10-fichas-ensayos-nuevos.md` — Fichas técnicas de ABCSG-12, ABCSG-18 y D-CARE.
- `docs/review/rh-her2neg-temprano/2026-11-10-cambios-veredicto.md` — Comparativa Antes → Después por cada punto del veredicto.
- `docs/review/rh-her2neg-temprano/algoritmo-rh-temprano.png` — Captura del algoritmo a 390 px.
- `pipeline/inbox/rh-her2neg-temprano/04-capitulos.json` — Lote de capítulos ajustado.
- `pipeline/inbox/rh-her2neg-temprano/05-nodos.json` — Lote de nodos ajustado.
- `pipeline/inbox/rh-her2neg-temprano/06-aristas.json` — Lote de aristas ajustado.
- `pipeline/inbox/rh-her2neg-temprano/07-ensayos-salud-osea.json` — Lote de ensayos nuevos.
- `pipeline/inbox/rh-her2neg-temprano/08-casos-salud-osea.json` — Lote de 8 casos nuevos.
- `pipeline/src/verify/utils/numbersExtractor.ts` — Ajustes de expresiones regulares para concentraciones y acrónimos.
- `pipeline/src/importer/importer.ts` — Importador robusto para nodos, aristas y vinculaciones.
- `scripts/export-rh-temprano-review.ts` — Script exportador integral de revisión.

---

### Verificación

- **lint:** `ok`
  ```text
  > oncotrainer-app@0.1.0 lint:js
  > eslint src/ --max-warnings 0

  > oncotrainer-app@0.1.0 lint:css
  > stylelint "src/**/*.module.css"

  > oncotrainer-pipeline@0.1.0 lint
  > eslint src/ tests/ --max-warnings 0
  ```
- **typecheck:** `ok`
  ```text
  > oncotrainer-app@0.1.0 typecheck
  > tsc --noEmit

  > oncotrainer-pipeline@0.1.0 typecheck
  > tsc --noEmit
  ```
- **tests:** `ok` (61 archivos pasaron, 415 pruebas pasaron, 0 fallos)
  - `tokens`: 1 archivo pasado (4 pruebas)
  - `app`: 43 archivos pasados (120 pruebas)
  - `pipeline`: 17 archivos pasados (291 pruebas)
  ```text
  Test Files  17 passed (17)
  Tests       291 passed (291)
  ```
- **supabase/tests/run.sh:** `no aplica` (no se crearon ni editaron migraciones SQL de base de datos en esta tarea; el esquema permanece inalterado).
- **Captura a 390 px:** `docs/review/rh-her2neg-temprano/algoritmo-rh-temprano.png` (2.4 MB).

---

### Commits Locales Realizados en `main`

1. `0968190` — `feat(readme): agregar README en ingles con descripcion y guia de ejecucion local`
2. `6653cb7` — `feat(aprender): aplicar puntos 1 a 10 del veredicto en capitulos, nodos, aristas e importador`
3. `04299d5` — `feat(casos): 8 casos de practica sobre acido zoledronico y denosumab con caso_clinico.v7`
4. `dd173df` — `docs(review): exportar capitulos, algoritmo, vinculacion, casos y lista de cambios antes-despues`

---

### Criterios de Aceptación Cumplidos

- [x] Comprobado `git remote -v` sin remotes hacia `OncoApp`.
- [x] Auditoría de secretos ejecutada en árbol rastreado y en todo el historial git.
- [x] Condición de detención respetada (secreto encontrado en commits previos; push a GitHub detenido).
- [x] Fila de `denosumab` agregada a `docs/TIERS.md` y compilada con `build:tiers`.
- [x] Ensayos ABCSG-12, ABCSG-18 y D-CARE importados con DOI/abstract verificados y exportados para revisión.
- [x] Puntos 1 a 10 aplicados en capítulos, nodos y aristas de `rh-her2neg-temprano`.
- [x] 8 casos del punto 11 redactados con `caso_clinico.v7` y verificados al 100% (`auto_verified`).
- [x] Captura de algoritmo a 390 px guardada en `docs/review/rh-her2neg-temprano/algoritmo-rh-temprano.png`.
- [x] Exportados los 6 archivos markdown de revisión y tabla antes-después.
- [x] Ninguna pieza publicada sin veredicto (todas en `draft_ai` / `auto_verified`).
- [x] `lint`, `typecheck` y `test` en verde.

---

### Supuestos que tomé

- En los casos clínicos 1, 2 y 5, las viñetas describen tumores con Ki-67 < 20% y RP ≥ 20% (definición estricta de St. Gallen de subtipo Luminal A); se ajustó la declaración molecular a `["luminal_a"]` para armonizar la biología del tumor con el clasificador determinista, mientras que el caso 3 con Ki-67 del 28% se declaró `["luminal_b_her2neg"]`.
- En la opción B del Caso 3, el abstract oficial de PubMed de ABCSG-12 reporta textualmente *"median follow-up of 47.8 months"*; se redactó la cita con 47.8 meses para cumplir la regla de coincidencia exacta con el abstract snapshot.
- Se mantuvo la detención del push a GitHub según la regla obligatoria de no publicar repositorios con tokens en su historial, a la espera de que el Dr. Ramírez y el coordinador decidan si se purga el historial con `git filter-repo` o si se recrea el commit inicial limpio antes de conectar con el remoto.

---

### Preguntas para el coordinador y el Dr. Ramírez

1. **Gestión del secreto en historial Git:** El token de Supabase Management API está presente en los commits `ac629efd` y `cdfd73f4` y en 3 scripts de `scripts/`. ¿Desean que:
   - a) Se roten las credenciales en Supabase y se limpie el historial local con `git filter-repo` antes de hacer push a `ramirezdavid257/OncoTrainer.git`?
   - b) Se elimine el token de los archivos en HEAD y se genere una rama limpia para el primer push?
2. **Revisión clínica de Aprender:** Todos los archivos exportados están listos en `docs/review/rh-her2neg-temprano/` para la revisión y veredicto definitivo del Dr. David Ramírez.

---

### Siguiente tarea que propongo
- Tras la decisión sobre el token y la aprobación de la limpieza del historial, realizar el primer push seguro a `ramirezdavid257/OncoTrainer.git` y proceder con la publicación formal del lote de `rh-her2neg-temprano` una vez que el Dr. Ramírez emita su veredicto final.
