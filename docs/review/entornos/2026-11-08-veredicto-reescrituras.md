# Veredicto del coordinador · Reescrituras para dos entornos (2026-11-08)

Revisé las 175 oraciones de la regla 2 de `2026-11-08-reescrituras-para-revision.md`.

**Decisión: aprobado con las correcciones de abajo.** Las demás oraciones (regla 2) y todas las sustituciones de la regla 1 quedan aprobadas tal como están en ese documento.

## Correcciones obligatorias (reemplazan tu "Después")

Siguen apareciendo los dos errores que la regla 2 prohibía: decir que algo no está disponible en recursos óptimos, y decir que una conducta es estándar "en recursos óptimos y recursos limitados" cuando usa fármacos que no existen en limitados.

1. **7ed40679 · Opción C (explicación):** "Sacituzumab govitecán es un conjugado anticuerpo-fármaco que no está aprobado ni indicado en el tratamiento neoadyuvante del cáncer de mama temprano."
2. **8519b0e1 · Opción C (explicación):** "Sacituzumab govitecán es un conjugado anticuerpo-fármaco indicado en líneas posteriores, tras quimioterapia y hormonoterapia previas; no es una opción de primera línea."
3. **1bcd1fc2 · Opción D (explicación):** "Sacituzumab govitecán es una opción en líneas posteriores; en primera línea con mutación germinal en BRCA la conducta preferida es un inhibidor de PARP."
4. **696593e2 · Opción A (explicación):** "El esquema con pembrolizumab adyuvante (KEYNOTE-522) es el estándar en recursos óptimos cuando se administró pembrolizumab neoadyuvante; en recursos limitados no está disponible."
5. **1f3aefe6 · rationale (esa oración):** "En recursos óptimos, la adición de un inhibidor de CDK4/6 a un inhibidor de aromatasa es el estándar de manejo."
6. **1f3aefe6 · Opción A (explicación):** "Aunque la combinación de terapia endocrina con un inhibidor de CDK4/6 es la conducta preferida en recursos óptimos, en recursos limitados se debe recurrir a la monoterapia endocrina estándar."
7. **1f3aefe6 · Opción E (explicación):** "Aunque la combinación de un inhibidor de CDK4/6 como ribociclib con hormonoterapia es el estándar de primera línea en recursos óptimos según MONALEESA-2, los inhibidores de CDK4/6 no están disponibles en recursos limitados."
8. **e3451595 · rationale (esa oración):** "En recursos óptimos, la adición de un inhibidor de CDK4/6 es el estándar de primera línea (MONALEESA-7)."
9. **b6797d9e (capítulo 5) · narrative:** elimina la viñeta de la lista que empieza con "recursos limitados con pago parcial (Intermedio)". No la conviertas en "recursos óptimos": la viñeta de recursos limitados ya cubre esa conducta.

## Correcciones de redacción (también obligatorias)
- "recursos de recursos óptimos" / "recursos de recursos limitados" → "recursos óptimos" / "recursos limitados" (8519b0e1 rationale, cd9adb58 stem y rationale, 0dc4d720 B).
- 97646cb0 C: "T-DXd no está disponible en recursos limitados."
- e1ea6d87 B: "Lapatinib no está disponible en recursos limitados; es una opción en recursos óptimos."
- 18428265 B y 2f71faa2 C: elimina "según la tabla de recursos de OncoTrainer" / "según la tabla de asignación de recursos". El contenido clínico no menciona la herramienta.
- Nodos 6, 7, 9, 11, 12 y 13: la tier_note empieza con mayúscula ("En recursos limitados: …").

## Cómo aplicarlo
- Genera los veredictos de aplicación desde este documento y el de reescrituras con un script determinista (sin redactar texto nuevo), uno por escenario, más uno para nodos, flashcards y capítulos. Acciones: reclassify_tier con target_tier para las 56 piezas de `2026-11-08-decisiones-reclasificacion.json`; edit_and_approve para la categoría D, flashcards y capítulos; reclassify_tier con target_tiers [1, 3] para los nodos.
- Antes de aplicar, corre una comprobación automática que compare cada campo nuevo con el original y falle si hay cualquier diferencia que no sea una sustitución de la regla 1, una oración aprobada de la regla 2 o una corrección de este veredicto. Entrega su salida en el reporte.
- Aplica primero en seco. Luego aplica, y vuelve a correr la búsqueda de términos heredados sobre todo el contenido publicado: debe dar 0.
