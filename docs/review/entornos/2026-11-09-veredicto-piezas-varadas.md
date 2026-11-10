# Veredicto del coordinador · Piezas varadas fca0b05c y eb483bc1 (2026-11-09)

Ambas son clínicamente correctas en recursos óptimos y ya estaban aprobadas en la categoría D:
- fca0b05c: pT2 pN1a HER2+ RH+ operada de entrada → antraciclinas y taxanos + trastuzumab + pertuzumab por 1 año, seguido de IA (APHINITY).
- eb483bc1: ypT1b ypN0 tras TCHP en cT2 cN0 (no cumple criterios de alto riesgo de DESTINY-Breast05) → T-DM1 × 14 ciclos (KATHERINE).

**Decisión: restaurar y publicar.** La versión publicada debe ser la última versión de cada linaje con solo estas sustituciones de la regla 1:
- título: "en acceso completo" → "en recursos óptimos";
- viñeta: "Contexto: Acceso completo." → "Contexto: Recursos óptimos."
Ningún otro cambio.

**Cómo:** a través de verdictApplier, no por UPDATE directo. Si no existe una acción que permita publicar una versión nueva a partir de una pieza superseded sin sucesora publicada, agrégala (por ejemplo, restore_superseded), solo válida con veredicto del coordinador y solo si el linaje no tiene ninguna versión published ni draft vigente, con pruebas. Genera el archivo de aplicación desde este documento con el script determinista y su comprobación de diferencias.

**Además:** corrige la falla que las dejó varadas. Una pieza no puede pasar a superseded si su versión nueva no queda publicada en la misma transacción. Agrega una prueba que simule el fallo de verificación de la versión nueva y compruebe que la anterior sigue publicada.
