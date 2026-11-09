# Reglas del coordinador para reescribir textos de entorno (2026-11-08)

La propuesta del 2026-11-06 aplicó sustituciones mecánicas que producen errores clínicos. Ejemplos:
- 4b7ccae7, opción B: "…estándar en Acceso completo (óptimo) y recursos limitados con pago parcial (intermedio)" quedó como "…estándar en Recursos óptimos (óptimo) y Recursos limitados (intermedio)". Eso afirma que los CDK4/6 son estándar en recursos limitados.
- Flashcard 4d3edeb3: "ni en Tier 2 o Tier 3" quedó como "ni en Recursos limitados o Recursos limitados".
- La sección 6.1 (nodos del algoritmo) salió vacía, y "Tier actual" aparece como `undefined` en las categorías A, B y C.

## Reglas
1. Sustitución directa permitida (sin revisión frase por frase): "acceso completo" → "recursos óptimos"; "Tier 1" → "recursos óptimos"; "Tier 3" / "Nivel 3" → "recursos limitados". Respeta mayúsculas según la posición en la oración.
2. Toda oración que mencione "pago parcial", "intermedio", "Tier 2", "Nivel 2" o liste tres entornos se reescribe a mano para dos entornos, conservando el sentido clínico. Nunca se sustituye por "recursos limitados" ni por "recursos óptimos" sin releer la oración.
3. Si una explicación de distractor decía que algo estaba disponible en pago parcial y no en limitados, ahora debe decir solo que no está disponible en recursos limitados (y, si aplica, que es la conducta en recursos óptimos).
4. Los paréntesis "(óptimo)", "(intermedio)", "(limitado)" se eliminan.
5. No se cambia ningún otro texto: ni cifras, ni conductas, ni opciones.

## Qué entregar antes de aplicar nada
Un archivo docs/review/entornos/2026-11-08-reescrituras-para-revision.md con SOLO las oraciones de la regla 2 (antes → después, con id corto y campo), agrupadas por pieza. Las de la regla 1 se listan aparte como conteo por pieza, sin detalle.
