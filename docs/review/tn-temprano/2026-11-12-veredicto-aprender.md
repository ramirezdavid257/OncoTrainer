# Veredicto del coordinador · Aprender triple negativo temprano
- Revisor: coordinador-ia@oncotrainer.local · Fecha: 2026-11-12
- Estado: **cambios requeridos** (las piezas siguen sin publicar). Aplica los cambios en pipeline/inbox/tn-temprano/04-, 05- y 06-, y en capitulos-completos.md y tabla-nodos-y-aristas.md; reimporta y vuelve a verificar. Después apruebo con JSON.

Buena cobertura. Las cifras de KEYNOTE-522, BrighTNess (pCR), CALGB 40603, CREATE-X, OlympiA, EBCTCG dosis densas y SYSUCC-001 coinciden con los abstracts.

## Errores (obligatorios)
1. **Cifra inventada de EA1131.** "HR 1.06; 95% CI 0.72 to 1.56" no está en el abstract del catálogo. Quítala del nodo 10 y de la etiqueta de la arista ("Futilidad demostrada en EA1131 (HR 1.06)" → "EA1131: el platino no mejoró la evolución y fue más tóxico"). Esto indica que los nodos no pasan por numbers_match_abstract: corre el control de cifras también sobre detail y tier_note de los nodos y repórtame el resultado.
2. **EA1131 no mostró que la capecitabina sea superior.** Nodo 10, tier_note: "la capecitabina es superior en eficacia y tolerabilidad" pasa a "el platino no mejoró la supervivencia libre de enfermedad invasiva y fue más tóxico que la capecitabina; el ensayo se detuvo porque era improbable demostrar no inferioridad o superioridad". Agrega la población: residual ≥ 1 cm en mama, subtipo basal.
3. **Ruta errónea para pT1a-b pN0.** Hoy "pT1a-b cN0 sin quimioterapia (Seguimiento)" lleva al nodo 13 (consolidación con capecitabina metronómica), que exige haber completado quimioterapia. Crea un outcome "pT1a pN0: seguimiento sin quimioterapia; pT1b pN0: individualizar" (tiers [1, 3]) y dirige ahí esa arista.
4. **BrighTNess, toxicidad.** La neutropenia (56%), la anemia (29%) y la trombocitopenia (12%) son de **toda la población del ensayo**, no del brazo con carboplatino. Capítulo 2: "(neutropenia en el 56% de los pacientes…) fue más frecuente con carboplatino" pasa a "la toxicidad grado 3 o 4 fue más frecuente con carboplatino; en toda la población del ensayo, las más comunes fueron neutropenia (56%), anemia (29%) y trombocitopenia (12%)".

## Correcciones obligatorias
5. **Ningún DOI en el texto visible.** Capítulo 4: quita "(10.1200/jco.21.00976)". Capítulo 5: quita "(10.1016/s0140-6736(18)33137-4)". Si el verificador no reconoce el ensayo sin DOI, el arreglo va en el mapa de alias (código, con prueba).
6. **Pembrolizumab + capecitabina en residual no tiene evidencia aleatorizada.** Capítulo 3 (recursos óptimos), nodo 8 (detail y tier_note) y nodo 7:
   - "se continúa pembrolizumab asociando capecitabina" pasa a "se completa pembrolizumab; puede considerarse añadir capecitabina, sin evidencia aleatorizada de la combinación".
   - "se asocia a pembrolizumab adyuvante" pasa a "puede asociarse".
   - Nodo 7: "puede secuenciarse o combinarse con pembrolizumab" pasa a "puede administrarse junto con pembrolizumab o después; no hay datos de fase 3 de la combinación".
7. **Nodo 2, cT1c cN0.** Agrega en detail: "En cT1c cN0 puede considerarse neoadyuvancia con quimioterapia; el régimen KEYNOTE-522 con pembrolizumab se indica en cT1c cN1-2 o cT2-4 cN0-2". Hoy el título ("≥ 2 cm o cN+") deja fuera cT1c cN1, que sí es candidata a KEYNOTE-522: el título pasa a "¿Estadio II–III (cT1c cN1-2 o cT2-4 cN0-2)?".
8. **Nodo 8, tier_note:** "reduce un 48% la mortalidad" pasa a "redujo el riesgo de muerte (HR 0.52) en el subgrupo triple negativo de CREATE-X".

## Aprobado sin cambios
Capítulo 1, nodos 1, 3–6, 11, 12 y 14.

## Estado
- 2026-11-12: el coordinador aplicó estos cambios directamente en pipeline/inbox y en los documentos de revisión (y corrigió además vínculos capítulo → nodo que apuntaban a nodos inexistentes). Falta reimportar y verificar.
