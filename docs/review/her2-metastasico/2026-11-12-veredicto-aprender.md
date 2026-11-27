# Veredicto del coordinador · Aprender HER2+ metastásico
- Revisor: coordinador-ia@oncotrainer.local · Fecha: 2026-11-12
- Estado: **cambios requeridos** (las piezas siguen sin publicar). Aplica los cambios en pipeline/inbox/her2-metastasico/04-, 05- y 06-, y en capitulos-completos.md y tabla-nodos-y-aristas.md; reimporta y vuelve a verificar. Después apruebo con JSON.

La estructura y la cobertura son buenas, y las cifras de CLEOPATRA, EMILIA, DESTINY-Breast03, HER2CLIMB, NALA y DESTINY-Breast12 coinciden con los abstracts.

## Error clínico (obligatorio)
1. **Mantenimiento tras la inducción para TODAS las pacientes, no solo en RH+.** En CLEOPATRA el taxano se da al menos 6 ciclos y después se mantiene el doble bloqueo hasta la progresión, sea cual sea el estado hormonal. Hoy las aristas mandan a RH−/HER2+ "hasta progresión" sin pasar por el mantenimiento, como si se siguiera con taxano.
   - Nodo 7: el título pasa a "¿Respuesta o estabilidad tras 6 a 8 ciclos de taxano?" y aplica a ambos subtipos.
   - Nuevo nodo outcome "Mantenimiento en RH−/HER2+: anti-HER2 sin quimioterapia" (recursos óptimos: pertuzumab + trastuzumab; recursos limitados: trastuzumab), con tiers [1, 3].
   - Del nodo 7: SÍ + RH+ → nodo 8; SÍ + RH− → nodo nuevo; NO (progresión durante la inducción) → nodo 9. Elimina las aristas "Subtipo RH negativo/HER2+ (hasta progresión)" desde los nodos 5 y 6, y conecta 5 y 6 → 7 sin condición de subtipo.

## Correcciones obligatorias
2. **Ningún DOI en el texto visible.** Capítulo 3: quita "(10.1056/nejmoa064320)" y nombra el ensayo como "el ensayo de Geyer y colaboradores (lapatinib + capecitabina)". Si el verificador no reconoce el ensayo sin el DOI, el arreglo va en el mapa de alias de numbersExtractor (código, con prueba), no en el texto.
3. **Capítulo 1:** agrega la supervivencia global final desde CLEOPATRA (OS): 56.5 frente a 40.8 meses (HR 0.68; IC 95% 0.56–0.84; p<0.001), diferencia de 15.7 meses. Sustituye "marcada tendencia favorable", porque la diferencia sí fue significativa. Agrega "CLEOPATRA (OS)" a trial_acronyms.
4. **Capítulo 2 y nodo 11 (recursos limitados):** sustenta "mantener trastuzumab cambiando el citotóxico" con GBG 26, que ya está en el catálogo: capecitabina + trastuzumab frente a capecitabina sola, tiempo a progresión de 8.2 frente a 5.6 meses (HR 0.69; IC 95% 0.48–0.97), respuesta de 48.1% frente a 27.0%. Agrega GBG 26 a trial_acronyms del capítulo 2 y del nodo 11.
5. **Capítulo 4:** "estableciendo por primera vez un beneficio contundente en supervivencia y control intracraneal" pasa a "fue el primer ensayo aleatorizado que mostró beneficio en supervivencia libre de progresión en pacientes con metástasis cerebrales activas o tratadas". El abstract solo trae la supervivencia libre de progresión de ese subgrupo.
6. **Capítulo 5 y nodo 8:**
   - "terapia endocrina adyuvante de mantenimiento" pasa a "terapia endocrina de mantenimiento".
   - "continúa siendo obligatoria" pasa a "es el estándar en la mayoría de las pacientes"; en enfermedad indolente y de bajo volumen puede valorarse anti-HER2 + hormonoterapia sin quimioterapia.
   - Quita "mitigar el riesgo de crisis visceral".
   - En recursos limitados, agrega **fulvestrant** como opción endocrina (ya figura como disponible en TIERS.md).

## Aprobado sin cambios
Nodos 1–6, 9, 10, 12–14 (salvo los cambios de aristas del punto 1 y de trial_acronyms del punto 4).

## Estado
- 2026-11-12: el coordinador aplicó estos cambios directamente en pipeline/inbox y en los documentos de revisión (y corrigió además vínculos capítulo → nodo que apuntaban a nodos inexistentes). Falta reimportar y verificar.
