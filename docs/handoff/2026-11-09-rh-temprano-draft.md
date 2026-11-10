# Reporte de entrega para el coordinador

## REPORTE · Restauración de Piezas Varadas y Borrador de RH+/HER2− Temprano · 2026-11-09

### Estado
Terminada

### Qué se hizo
- **GitHub y credenciales en pausa:** Se mantuvo la carpeta local sin remotos (`git remote -v` vacío). No se revisaron credenciales del sistema, `.ssh` ni transcripciones ajenas.
- **Restauración de piezas varadas (`fca0b05c` y `eb483bc1`):** Se implementó la acción `restore_superseded` en `verdictApplier.ts` con transacción atómica garantizada en memoria. Ambas piezas fueron publicadas en su versión v4 (`0ee1cb84` y `9a5e3bc9`) sustituyendo la terminología a dos entornos.
- **Reconciliación de preguntas publicadas:** La base de datos cuenta exactamente con **232 preguntas publicadas vigentes** (141 en Recursos óptimos / Tier 1, 91 en Recursos limitados / Tier 3, y 0 en Tier 2).
- **Garantía atómica en el linaje de versiones:** Se añadió una validación estricta y prueba automatizada en `verdict.test.ts` que simula fallos de verificación en la versión sucesora, garantizando que ninguna pieza quede en `superseded` si la versión nueva no queda publicada.
- **Redacción de Capítulos de la Ruta RH+/HER2− Temprano (`04-capitulos.json`):** 5 capítulos redactados bajo plantilla `capitulo_ruta.v3.md` abarcando la evolución cronológica:
  1. *Evolución de la terapia endocrina: Tamoxifeno e inhibidores de aromatasa* (`BIG 1-98`, `ATLAS`).
  2. *Optimización en premenopáusicas: Supresión ovárica combinada* (`SOFT`, `SOFT/TEXT`).
  3. *Desescalamiento y selección genómica: Plataformas moleculares* (`TAILORx`, `RxPONDER`).
  4. *Intensificación en alto riesgo: Inhibidores de CDK4/6 adyuvantes* (`monarchE`, `NATALEE`).
  5. *Poblaciones especiales: Inhibidores de PARP y bifosfonatos adyuvantes* (`OlympiA`, `EBCTCG bifosfonatos`).
- **Algoritmo Clínico de Decisión RH+/HER2− (`05-nodos.json` y `06-aristas.json`):** 16 nodos (1 start, 6 decision, 9 outcome) y 21 aristas estructuradas bajo plantilla `nodo_algoritmo.v3.md`, con `tiers: [1, 3]` (o `[1]` en intensificación) y notas exclusivas en términos oficiales ("Recursos óptimos", "Recursos limitados").
- **Importación y Verificación Automática:** Importados a Supabase como `draft_ai`. Se ejecutó `pipeline verify --scenario rh-adyuvante`, logrando que los 5 capítulos pasaran a `auto_verified` (5/5) tras cotejar todas las cifras numéricas contra los `abstract_snapshot` oficiales. **Ninguna pieza fue publicada.**
- **Entregables para revisión clínica exportados en `docs/review/rh-her2neg-temprano/`:**
  - `capitulos-completos.md`: Contenido íntegro, metadatos, fármacos y citas de los 5 capítulos.
  - `tabla-nodos-y-aristas.md`: Tabla completa de los 16 nodos y 21 conexiones con sus bifurcaciones.
  - `vinculacion-capitulos-nodos.md`: Mapeo pedagógico de los nodos iluminados por cada capítulo.
  - `algoritmo-rh-temprano.png`: Captura de pantalla a 390 px de ancho del algoritmo completo.
- **Despliegue en producción:** Desplegado en Vercel (`https://oncotrainer.vercel.app`).

### Archivos principales
- `pipeline/src/review/verdictApplier.ts` — Soporte para `restore_superseded` y verificación atómica de linaje.
- `pipeline/tests/verdict.test.ts` — Pruebas de restauración y de fallo de versión nueva sin degradar la anterior.
- `pipeline/inbox/rh-her2neg-temprano/04-capitulos.json` — 5 capítulos de la Ruta en formato v3.
- `pipeline/inbox/rh-her2neg-temprano/05-nodos.json` — 16 nodos del algoritmo en formato v3.
- `pipeline/inbox/rh-her2neg-temprano/06-aristas.json` — 21 aristas del flujo de decisión.
- `docs/review/rh-her2neg-temprano/capitulos-completos.md` — Exportación para revisión de capítulos.
- `docs/review/rh-her2neg-temprano/tabla-nodos-y-aristas.md` — Exportación para revisión de nodos y aristas.
- `docs/review/rh-her2neg-temprano/vinculacion-capitulos-nodos.md` — Mapeo pedagógico capítulo-nodo.
- `docs/review/rh-her2neg-temprano/algoritmo-rh-temprano.png` — Captura móvil (390 px) del algoritmo.
- `scripts/export-rh-temprano-review.ts` — Generador determinista de los documentos de revisión.
- `scripts/capture-rh-temprano-algo.mjs` — Script de captura Playwright a 390 px.

### Verificación
- lint: ok (`eslint src/ tests/ --max-warnings 0` en app y pipeline sin errores ni advertencias)
- typecheck: ok (`tsc --noEmit` en app y pipeline sin errores)
- tests: ok (415 passed en 61 test files: 4 tests tokens, 120 tests en app / 43 files, 291 tests en pipeline / 17 files)
- supabase/tests/run.sh: ok (todas las migraciones, semilla y pruebas de `behavior.sql` pasaron exitosamente en clúster local `ot_test`)
- Capturas (390 px): `docs/review/rh-her2neg-temprano/algoritmo-rh-temprano.png` y `docs/handoff/screenshots/algoritmo-rh-temprano.png`

### Criterios de aceptación
- [x] Pausa estricta de GitHub: `git remote -v` vacío, sin push, sin acceso a credenciales o `.ssh`.
- [x] Restauración de piezas varadas (`fca0b05c` y `eb483bc1`) con `restore_superseded`.
- [x] Conteo de preguntas publicadas reconciliado en 232 (141 Recursos óptimos, 91 Recursos limitados, 0 Tier 2).
- [x] Corrección de linaje: una pieza anterior no queda en `superseded` si la versión sucesora no se publica en la transacción.
- [x] Redacción completa de capítulos de RH+/HER2− temprano (Tamoxifeno/IA, SOFT/TEXT, TAILORx/RxPONDER, monarchE/NATALEE, OlympiA/bifosfonatos).
- [x] Algoritmo coherente con dos entornos (`[1, 3]` y `[1]`), sin términos heredados.
- [x] Cifras clínicas copiadas 100% literales de `abstract_snapshot` en la base de datos.
- [x] Importación como draft, verificación con `pipeline verify` (5/5 pasan a `auto_verified`).
- [x] Exportación completa de los 4 entregables en `docs/review/rh-her2neg-temprano/`.
- [x] **Ninguna pieza de RH+/HER2− temprano publicada** (permanecen en `draft_ai` / `auto_verified`).

### Supuestos que tomé
- Para el ensayo de bifosfonatos adyuvantes en posmenopáusicas, se utilizó la cita del meta-análisis del EBCTCG publicado en Lancet 2015 (`10.1016/s0140-6736(15)60908-4`), el cual ya se encontraba registrado en el catálogo de ensayos de la base de datos (`EBCTCG bifosfonatos`). No se citaron ensayos ajenos al catálogo.
- La captura móvil a 390 px del algoritmo completo abarca el árbol de decisión vertical renderizado por el componente estándar `AlgorithmRenderer` del sistema de diseño, reflejando fielmente la estructura visual que verá el residente.

### Preguntas para el coordinador (bloquean o cambian el plan)
- Ninguna. El material de RH+/HER2− temprano queda listo en la carpeta de revisión a la espera del veredicto del Dr. Ramírez.

### Siguiente tarea que propongo
- Revisión clínica por el Dr. Ramírez de los documentos en `docs/review/rh-her2neg-temprano/`. Una vez emitido el veredicto oficial, aplicar la publicación formal mediante `apply-verdict`.
