# Revisión del coordinador — entrega `REPORTE_auditoria-cifras-v2` (2026-11-01)

## Resultado
- Cifras: los dos scripts del coordinador dan 0 sobre los estados completos regenerados. Lo comprobó el coordinador con sus propias copias de los scripts; los cambios del agente en ellos solo afectan a la codificación UTF-8 y al glob, sin alterar la lógica.
- Catálogo: **59 ensayos aprobados** en `docs/review/catalogo-ensayos/2026-11-01-veredicto-ensayos.json` (6 ya estaban publicados).
- **Texto roto nuevo o residual.** El grep del prompt anterior era demasiado estrecho. Al eliminar cifras no respaldadas, el agente borró el número y dejó la frase mutilada, y en dos casos (`3eca99be`, `98f19ece`) rompió piezas que estaban sanas.

## A. Retenidos (no aprobados)

| Pieza | Problema | Corrección |
|---|---|---|
| DESTINY-Breast12 `b623ec94` | "respuesta objetiva intracraneal del en metástasis activas … control intracraneal del . La PFS … fue del ." | Reescribir con cifras literales del abstract o sin cifras |
| EMBRACA `0ec9828f` | "Anemia grado 3 en el ." | Ídem |
| EMBER-3 `4f71df94` | "(; p < 0.001)" | Ídem; el HR en ESR1 mutado solo si está literal en el abstract |
| BIG 1-98 `a8299933` | "en un frente a tamoxifeno", "reduciendo en un el riesgo" | Ídem |
| ATLAS `ffdc121d` | "(reducción del en la tasa de mortalidad)" | Ídem |
| TRYPHAENA `d032f596` | Brazos invertidos y definición de pCR errónea | Literal del abstract: pCR **(ypT0/is)** 61.6 % brazo A (FEC+HP concurrente → THP), 57.3 % brazo B (FEC secuencial → THP), 66.2 % brazo C (TCHP). Disfunción sistólica sintomática del VI 2.7 % (brazo B) |
| Caso `98f19ece` | "y una reducción del en metástasis a distancia" (roto por la v2) | Reescribir la frase |
| Caso `3eca99be` | "BrighTNess … logró una pCR del frente al con paclitaxel solo" (roto por la v2) | Usar 53 % (168/316) vs 31 % (49/158), p < 0.0001, aclarando que el 53 % corresponde al brazo con veliparib, o reescribir sin cifras |

## B. Regla para eliminar cifras
Al retirar una cifra no respaldada, se reescribe la frase completa para que quede gramatical y con el mismo sentido clínico. Nunca se borra el número dejando el resto.

## C. Detector de texto roto (genérico)
Además de los patrones literales, `text_integrity` debe marcar:
- preposición, artículo o conector seguido de puntuación: `\b(del|de|en un|en una|un|una|el|la|al|fue|vs|a|con|frente a)\s+[.,;)]`
- paréntesis que abre con puntuación: `\(\s*[;,]`
- dos preposiciones o artículos seguidos sin cifra entre ellos: `\b(del|en un|en el)\s+(en|el|la|frente|de|y)\b(?!\s+\d)`, excluyendo frases legítimas ("en el que", "de la"). Afinar con la lista blanca necesaria y documentarla.
