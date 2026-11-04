# OncoTrainer — Producto y UX

## Concepto

OncoTrainer enseña oncología médica como un buen seminario: cada tema se aprende desde cero contando la evolución del tratamiento, ensayo por ensayo, hasta completar el algoritmo de cada escenario. Después ese conocimiento se aplica con casos clínicos, se fija con flashcards y se repasa en farmacología.

**Usuarios:** residentes y especialistas de oncología médica, primero en Venezuela y Latinoamérica.

**Problema que resuelve:**
- Las guías dan el algoritmo final pero no la historia de por qué se llegó a él.
- Las guías asumen recursos completos; la decisión real depende de qué hay disponible.
- Los bancos de preguntas evalúan pero no enseñan.

**Rasgos que lo diferencian:**
- Tres niveles de recursos en cada escenario: Acceso completo (Tier 1), Recursos limitados con pago parcial (Tier 2), Recursos limitados (Tier 3) (contexto económico y asistencial del paciente hipotético de cada caso, no preferencia del usuario).
- Evidencia trazable: cada respuesta enlaza al ensayo y su DOI.
- Comunidad que corrige: apelaciones con DOI obligatorio y peso por rol (residente 1, especialista 2, validador del bloque 3); con 5 puntos la pregunta entra en disputa.
- Casos reales de la comunidad, anonimizados, con el desenlace real desbloqueable.
- Detección de debilidades por bloque y competencia.

**El núcleo técnico es un grafo de conocimiento:** fármacos, esquemas, ensayos y nodos de algoritmo. Todos los módulos son vistas del mismo grafo. Cambiar un nodo actualiza la lección, los casos, las flashcards y la ficha del fármaco a la vez.

**Taxonomía:** bloque → patología → escenario (subtipo, estadio, línea) → competencia (selección de tratamiento, toxicidad, ajuste de dosis, progresión, estadificación, farmacología).

### Taxonomía de Cáncer de Mama por Subtipo Molecular (Decisión Dr. Ramírez)
El aprendizaje y entrenamiento de cáncer de mama se organiza por **5 subtipos biológicos/moleculares** deterministas (consenso St. Gallen / ASCO-CAP), estructurados en **9 rutas de decisión clínica** sobre **6 escenarios clínicos**:
1. **Luminal A** (`luminal_a`):
   - Temprano: `rh-adyuvante` ("RH+/HER2− temprano")
   - Metastásico: `rh-metastasico` ("RH+/HER2− metastásico")
2. **Luminal B HER2 negativo** (`luminal_b_her2neg`):
   - Temprano: `rh-adyuvante` ("RH+/HER2− temprano")
   - Metastásico: `rh-metastasico` ("RH+/HER2− metastásico") *(escenario metastásico compartido con Luminal A)*
3. **Luminal B HER2 positivo** (`luminal_b_her2pos`):
   - Temprano: `her2-temprano` ("HER2+ temprano: neoadyuvancia y adyuvancia")
   - Metastásico: `her2-metastasico` ("HER2+ metastásico")
4. **HER2 enriquecido** (`her2_enriquecido`):
   - Temprano: `her2-temprano` ("HER2+ temprano: neoadyuvancia y adyuvancia")
   - Metastásico: `her2-metastasico` ("HER2+ metastásico")
5. **Triple negativo** (`triple_negativo`):
   - Temprano: `tn-temprano` ("Triple negativo temprano")
   - Metastásico: `tn-metastasico` ("Triple negativo metastásico")

- **Reglas de contenido**: los casos clínicos portan `molecular_subtypes molecular_subtype[]`, clasificados deterministamente a partir de sus biomarcadores (`re_pct`, `rp_pct`, `ki67_pct`, `her2_status`). Los ensayos, flashcards y capítulos no llevan subtipos: se asocian al escenario clínico y se heredan a todos sus subtipos.
- **Visualización**: distintivo (badge) sobrio del subtipo biológico en la vista de resolución del caso y selector de subtipo en el configurador de práctica.

**Ecosistema:** OncoTrainer es la puerta de entrada de OncoTactic (copiloto en consulta) y Rosetta Onco (síntomas del paciente traducidos a CTCAE v5.0). No construyas nada de esos dos productos aquí.

**Contenido:** lo genera la IA a partir de fuentes autorizadas, lo verifica un proceso automático y lo aprueba el Dr. Ramírez pieza por pieza antes de publicarse.

## Estructura de la UX

Ciclo de estudio: **Aprender → Practicar → Repasar.** Todo fármaco, ensayo o esquema que aparece en pantalla es un enlace que abre su ficha en un panel lateral sin perder el lugar.

### Primer ingreso
1. Rol (residente y año, o especialista) y formación.
2. Bloques de interés.
3. Diagnóstico inicial opcional de 10 preguntas → plan de estudio sugerido (deshabilitado hasta que haya preguntas publicadas).

### Pestaña 1 · Inicio
Continuar donde quedaste · repasos de hoy (flashcards pendientes) · tus debilidades con botón para reforzarlas · debates activos · racha, XP y nivel.

### Pestaña 2 · Aprender
Bloque → patología → escenario → Ruta de aprendizaje.
- **Mapa de la patología:** escenarios con su progreso.
- **Ruta:** 4 a 8 capítulos por escenario, en orden cronológico.
- **Pantalla de capítulo**, siempre en este orden: narrativa breve → tarjeta del ensayo → algoritmo parcial con el nodo nuevo resaltado → fármacos del capítulo → 2 o 3 preguntas de control.
- **Cierre:** algoritmo completo sobre fondo blanco con ramas anotadas por nivel de recursos (BranchLabel) y selector exploratorio de recursos; desbloquea los casos y las flashcards del escenario.
- **Toxicidades:** bloque transversal (irAEs, TKIs, ADCs, urgencias) con grado CTCAE → conducta → rescate.
- Referencia visual: `design/stitch-screens/03-capitulo-ruta.png`.

### Pestaña 3 · Practicar
- **Casos clínicos** con filtros (bloque, escenario, competencia; sin filtro por Tier para entrenar adaptabilidad en todos los contextos), modo estudio y modo examen cronometrado.
- **Pantalla de caso:** escenario y contexto de recursos explícitos → viñeta → 5 opciones → feedback con justificación, por qué falla cada distractor, ensayos con DOI y nodo del algoritmo → comentarios y apelar. Referencias: `01-caso-clinico.png` y `02-feedback-caso.png`.
- **Flashcards** por mazo (mama, ginecológico, próstata…, farmacología, toxicidades) con SM-2.
- **OncoStage:** retos de estadificación TNM.

### Pestaña 4 · Farmacología
Buscador · navegación por familia · ficha del fármaco (familia, mecanismo con esquema visual, indicaciones enlazadas a escenarios, esquemas, dosis y ajustes renal/hepático, premedicación, interacciones, **efectos adversos que no pueden faltar** con conducta) · quiz por fármaco o familia. Referencia: `04-ficha-farmaco.png`.

### Pestaña 5 · Perfil y comunidad
Progreso por bloque y mapa de calor por competencia · Academic Impact Score, nivel y certificado PDF · enlaces ORCID, ResearchGate, LinkedIn, X · mis apelaciones y debates · casos que compartí · ajustes (idioma, notificaciones).

### Mesa de revisión (`/admin`, solo editores y validadores)
Cola filtrable por bloque, tipo y estado · pieza a la izquierda, fuente (abstract o fragmento de guía) a la derecha · **Aprobar / Editar / Regenerar con comentario / Rechazar** con atajos de teclado · aprobación en lote de flashcards · historial de cada pieza · editor de la tabla de Tiers · autorización de fuentes · resumen del pipeline.

### Gamificación
XP por acción (caso correcto 15, caso incorrecto 3, pregunta de control 5, capítulo 30, flashcard 2, apelación aceptada 50, caso real publicado 40) · racha diaria con Pase de Guardia (1 cada 7 días, máximo 2) · logros · Academic Impact Score con niveles: Colaborador Clínico, Autor Destacado, Par Revisor, Validador de Bloque · certificado curricular PDF · tarjetas OpenGraph del perfil. Todo esto ya está implementado en la base de datos; la app lo muestra.
