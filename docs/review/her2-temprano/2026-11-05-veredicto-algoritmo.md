# Veredicto del coordinador · Algoritmo HER2+ temprano (draft 2026-11-05)

**Decisión: cambios requeridos. No publicar.** Rehacer como nueva versión draft y exportar de nuevo.

## Errores que bloquean
1. **Nodo 8 contradice casos ya publicados.** Enfermedad residual en acceso completo no es siempre T-DM1. Tras DESTINY-Breast05, el residual de alto riesgo (ypN+ en la cirugía o enfermedad inoperable al diagnóstico: cT4 o cN2-3) va a **T-DXd 5.4 mg/kg × 14 ciclos**; el resto del residual sigue con **T-DM1 × 14 ciclos** (KATHERINE). Los casos publicados 963c95e8 y 4d0fdbd9 enseñan T-DXd. Dividir el nodo 8 con una decisión "¿residual de alto riesgo?".
2. **Hueco en el nodo 2.** La rama NO dice "cT1a-b cN0", pero la pregunta es "≥ cT2 o cN+", así que cT1c cN0 cae en NO sin estar nombrado. Etiqueta: "NO (cT1 cN0)". En tier_note: en cT1c cN0 la neoadyuvancia es una opción aceptada.
3. **Faltan ramas tras cirugía primaria.** Desde el nodo 3 solo sale pT1b-c pN0 → APT. Agregar: pT1a pN0 → considerar trastuzumab ± paclitaxel o seguimiento; y hallazgo de pN+ o pT2+ inesperado → quimioterapia con antraciclinas o TCH + trastuzumab (± pertuzumab si pN+ en acceso completo) hasta 1 año.
4. **Los capítulos apuntan a nodos que no existen.** La tabla de vinculación usa ids como `node-1-diag`, `node-7-complete`, pero los nodos son `a1000001-…`. Corregir los highlight de los 5 capítulos a los ids reales y verificar que el lector los enciende.

## Ajustes (no bloquean, pero van en la misma versión)
5. **RH+**: agregar al final un nodo de terapia endocrina adyuvante para RH+ (y, en acceso completo, neratinib × 1 año tras trastuzumab en RH+ de alto riesgo, ExteNET). Hoy el algoritmo no menciona la hormonoterapia.
6. **Nodo 1 tier_note**: en recursos limitados sin ISH, un IHC 2+ queda sin resolver; decir explícitamente que no se clasifica como HER2+ y que debe referirse o tratarse como HER2− según la guía.
7. **Nodo 7**: aclarar que pertuzumab se continúa solo si había cN+ al diagnóstico (APHINITY) y solo en acceso completo.
8. **Nodo 8, entornos 2-3**: además de completar trastuzumab hasta 1 año, indicar que es la mejor alternativa disponible y no equivale a T-DM1/T-DXd.

## Lo que está bien
Nodo 4 (APT con mención de PERSEPHONE en recursos limitados), nodo 5 (TCHP en acceso completo y AC-TH/TCH sin pertuzumab en los otros entornos) y nodo 6 (definición de pCR ypT0/is ypN0) son correctos y coherentes con docs/TIERS.md. Fondo blanco y legibilidad del PNG: correctos.
