# Veredicto del coordinador · Aprender RH+/HER2− temprano (borrador del 2026-11-09)

**Decisión: cambios requeridos.** Buen borrador: las cifras de BIG 1-98, ATLAS, SOFT/TEXT, SOFT, TAILORx, RxPONDER, monarchE, NATALEE, OlympiA y EBCTCG coinciden con los abstracts, y la vinculación capítulo-nodos usa ids reales. Corrige lo siguiente en una versión nueva (draft) y vuelve a exportar. Cualquier otro cambio requiere nuevo veredicto.

## Bloqueantes
1. **Oncotype en pN0 (capítulo 3, nodos 5 y 6, aristas 4 y 5).** "RS ≤ 25 en pN0 → endocrina sola" es correcto para > 50 años, pero no para ≤ 50 años: en TAILORx ese grupo, con RS 16–25, tuvo beneficio de la quimioterapia (análisis exploratorio). Las guías lo recogen y el mecanismo sigue en estudio: el beneficio podría deberse a la supresión ovárica inducida por la quimioterapia, y NRG-BR009 (OFSET) compara quimioterapia + supresión ovárica + endocrina frente a supresión ovárica + endocrina en premenopáusicas pN0 con RS 16–25 y pN1 con RS ≤ 25. Regla para el algoritmo:
   - pN0, > 50 años (o posmenopáusica), RS ≤ 25: endocrina sola.
   - pN0, ≤ 50 años, RS ≤ 15: endocrina sola.
   - pN0, ≤ 50 años, RS 16–25: quimioterapia seguida de endocrina, o supresión ovárica + endocrina como alternativa; la tier_note debe decir que la pregunta está abierta (OFSET).
   - pN1 (1–3 ganglios): endocrina sola solo en posmenopáusicas con RS ≤ 25; en premenopáusicas la quimioterapia mantiene beneficio (RxPONDER).
   - RS > 25: quimioterapia.
   Ajusta el título y el detalle del nodo 5, el detalle del nodo 6, las etiquetas de las aristas 4 y 5 y la viñeta de "Recursos óptimos" del capítulo 3. No uses cifras de TAILORx que no estén en su abstract_snapshot.
2. **Secuencia olaparib / CDK4/6 (nodos 12–15, aristas 16–18).** El algoritmo lleva a CDK4/6 y después a olaparib, como si se sumaran. No hay datos de la combinación ni de la secuencia. Coloca la decisión de mutación germinal BRCA **antes** de la de CDK4/6 en la rama de alto riesgo: si es portadora y cumple criterios OlympiA → olaparib × 1 año; si no → evaluar CDK4/6. Añade en la tier_note del nodo de olaparib: "Si también cumple criterios de monarchE o NATALEE, no hay evidencia para combinar ni para secuenciar olaparib y un inhibidor de CDK4/6; la decisión es individual."

## Ajustes (también obligatorios)
3. **Nodo 8 (posmenopáusicas):** el ácido zoledrónico no es para todas. Título: "Posmenopáusicas: Inhibidor de Aromatasa × 5–10 Años (± Ácido Zoledrónico)". Detalle: "considerar ácido zoledrónico 4 mg IV c/6 meses × 3 años, sobre todo en riesgo intermedio o alto (EBCTCG)".
4. **Capítulo 1, viñeta de recursos óptimos:** "inhibidores de aromatasa … por 5 a 10 años" aplica a posmenopáusicas; agrega "en posmenopáusicas; en premenopáusicas, ver capítulo 2".
5. **Capítulo 2, viñeta de recursos óptimos:** "combinados preferentemente con un inhibidor de aromatasa (exemestano en SOFT/TEXT)".
6. **Capítulo 4, viñeta de recursos limitados:** "maximizar el bloqueo endocrino: inhibidor de aromatasa (con supresión ovárica en premenopáusicas) durante 5 a 10 años".
7. **Capítulo 5:** traduce "percentage points" a "puntos porcentuales" (dos veces).
8. **Capítulo 4:** elimina "beneficiando también a pacientes con ganglios negativos de riesgo elevado" o cítalo solo si figura en el abstract de NATALEE.

## Entrega
Exporta de nuevo los tres archivos y el PNG con la versión corregida, y una lista de los cambios hechos (antes → después) para cada punto.

## Agregado del Dr. Ramírez (2026-11-09): salud ósea, ácido zoledrónico y denosumab
`docs/TIERS.md` ya incluye **denosumab solo en recursos óptimos** (el ácido zoledrónico está en ambos entornos).

9. **Algoritmo, nodo 8 (posmenopáusicas) y nodo 11 (premenopáusicas con supresión ovárica):** detalle práctico del ácido zoledrónico:
   - A quién: posmenopáusicas (natural o por supresión ovárica) candidatas a terapia adyuvante, sobre todo con riesgo intermedio o alto; en premenopáusicas sin supresión ovárica no hay beneficio antitumoral (EBCTCG).
   - Esquema: 4 mg IV cada 6 meses durante 3 años (las guías aceptan 3 a 5 años).
   - Antes de iniciar: evaluación odontológica (riesgo de osteonecrosis de mandíbula), calcio sérico y función renal; suplementar calcio y vitamina D.
   - tier_note del nodo 8: "En recursos óptimos, denosumab 60 mg SC cada 6 meses es una opción para prevenir la pérdida ósea y las fracturas por inhibidores de aromatasa (ABCSG-18); no se usa como tratamiento antitumoral adyuvante (D-CARE, con 120 mg, fue negativo). Al suspender denosumab debe pasarse a un bifosfonato para evitar el rebote de fracturas vertebrales."
10. **Capítulo 5:** agrega a la narrativa de bifosfonatos los mismos detalles prácticos (a quién, esquema, requisitos previos) y un párrafo sobre denosumab (ABCSG-18 frente a D-CARE) con su viñeta por entorno. Las cifras deben salir del abstract_snapshot: si ABCSG-12, ABCSG-18 o D-CARE no están en el catálogo, impórtalos primero con el flujo normal de ensayos (DOI y abstract de PubMed verificados) y exporta sus fichas para mi revisión antes de citarlos.
11. **Casos nuevos de práctica para rh-her2neg-temprano (8 casos, en draft, para mi revisión):**
   1. Posmenopáusica pT2 pN1 → inhibidor de aromatasa + ácido zoledrónico 4 mg cada 6 meses × 3 años (recursos limitados).
   2. Mismo perfil en recursos óptimos con osteopenia: elegir entre ácido zoledrónico (efecto antitumoral) y denosumab 60 mg (solo salud ósea).
   3. Premenopáusica con supresión ovárica + inhibidor de aromatasa → agregar ácido zoledrónico (ABCSG-12 / EBCTCG).
   4. Premenopáusica sin supresión ovárica con tamoxifeno → no indicar bifosfonato con fin antitumoral.
   5. Requisitos antes de iniciar: paciente con extracción dental programada (diferir el inicio hasta completar el procedimiento).
   6. Toxicidad: osteonecrosis de mandíbula durante el ácido zoledrónico (conducta).
   7. Denosumab 60 mg frente a 120 mg (D-CARE): cuál dosis y con qué propósito en adyuvancia.
   8. Suspensión de denosumab tras 3 años: transición a bifosfonato para evitar el rebote.
   Cada caso: 1 correcta y 4 distractores plausibles, entorno explícito, cifras solo del abstract_snapshot, plantilla caso_clinico.v7.
