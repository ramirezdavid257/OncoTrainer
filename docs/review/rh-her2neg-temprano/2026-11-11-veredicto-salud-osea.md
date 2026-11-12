# Veredicto del coordinador · RH+/HER2− temprano · salud ósea y cambios del 2026-11-10

- **Revisor:** coordinador-ia@oncotrainer.local
- **Fecha:** 2026-11-11
- **Archivo aplicable:** `2026-11-11-veredicto-salud-osea.json` (aplicar solo con `apply-verdict`; no editar el JSON)

## 1. Fichas de ensayos — APROBADAS
| Ensayo | id | Decisión |
|---|---|---|
| ABCSG-12 | d5d93860 | Aprobada |
| ABCSG-18 | 09602191 | Aprobada. Citable: fracturas (HR 0.50; 0.39–0.65; 92 vs 176) y subgrupos de T-score (HR 0.44 / 0.57). **No citar la SLE (HR 0.82)**: no está en el abstract guardado. |
| D-CARE | d98b1914 | Aprobada |

`2026-11-10-fichas-ensayos-nuevos.md` salió vacío (solo encabezado). Rehacerlo con las tres fichas (DOI, PMID, diseño, n, desenlace primario, HR/IC/p tal como aparecen en `abstract_snapshot`).

## 2. Casos de salud ósea (8)
| # | id | Decisión | Motivo |
|---|---|---|---|
| 1 | 7e9aa094 | Aprobar | Correcto. |
| 2 | 8a95ee34 | Editar y aprobar | Quitar "efecto antineoplásico directo sobre el nicho metastásico" (mecanismo sin respaldo). |
| 3 | 8c50ec75 | Editar y aprobar | El HR 0.72 de SOFT/TEXT es exemestano + OFS frente a **tamoxifeno + OFS**, no frente a tamoxifeno solo. |
| 4 | 144f2aee | Aprobar | Correcto. |
| 5 | 3235f4a6 | Aprobar | Correcto. |
| 6 | f845c10b | Editar y aprobar | La definición de MRONJ exige **>8 semanas**; la viñeta decía 6. Pasa a 10 semanas. |
| 7 | 8f70431a | Aprobar | Correcto; cifras dentro de los abstracts. |
| 8 | 9b8191ae | Editar y aprobar | (a) En ABCSG-18 el denosumab se mantiene mientras dura el IA: la viñeta pasa a 5 años completos y suspensión al terminar el anastrozol. (b) T-score −1.4 es "mejorado", no "normalizado". (c) La transición estudiada es **ácido zoledrónico 5 mg** (dosis de osteoporosis) o alendronato, no 4 mg. (d) Denosumab es anticuerpo **humano**, no humanizado. |

## 3. Capítulos y algoritmo
Aprobados los cambios de los puntos 1 a 10 tal como quedaron en `capitulos-completos.md` y `tabla-nodos-y-aristas.md` (Oncotype por edad con OFSET, BRCA/olaparib antes de CDK4/6 con criterios de OlympiA, zoledrónico, SOFT/TEXT, extensión endocrina). Con estos ajustes:

1. **Capítulo 5, párrafo de denosumab.** Sustituir el marcador "[Párrafo pendiente…]" y el párrafo siguiente por:
   > En recursos óptimos, denosumab 60 mg SC cada 6 meses es una opción para proteger el hueso durante el inhibidor de aromatasa: en ABCSG-18 retrasó la primera fractura clínica frente a placebo (HR 0.50; IC 95% 0.39–0.65; p<0.0001; 92 frente a 176 fracturas), con beneficio tanto con T-score ≥ −1 (HR 0.44) como < −1 (HR 0.57). No es un tratamiento antitumoral: D-CARE, con 120 mg en dosis intensivas, no mejoró la supervivencia libre de metástasis óseas (HR 0.97; IC 95% 0.82–1.14; p=0.70) y causó osteonecrosis de mandíbula en el 5% de las pacientes. Se mantiene mientras dure el inhibidor de aromatasa y, al suspenderlo, hay que pasar a un bifosfonato (por ejemplo, ácido zoledrónico 5 mg IV a los 6 meses de la última dosis) para evitar el rebote de resorción y las fracturas vertebrales.
2. **Nodo 14 (criterios de CDK4/6).** "1-3 ganglios con tumor ≥5 cm, G3 o Ki-67 ≥20%" → "1–3 ganglios con tumor ≥5 cm o grado 3 (cohorte 1 de monarchE; el Ki-67 ≥20% aislado fue la cohorte 2 y ya no se usa como criterio)". NATALEE: "estadio II o III (en N0: tumor >5 cm, o 2–5 cm con grado 3, o grado 2 con Ki-67 ≥20% o alto riesgo genómico)". No añadir frases sobre beneficio en N0.
3. Las cifras **1.6 y 6.5 puntos porcentuales** de TAILORx en ≤50 años **no** están en el abstract de TAILORx guardado (10.1056/nejmoa1804710). No usarlas en ninguna pieza salvo que se importe y apruebe la ficha del análisis de 2019 (Sparano, NEJM 2019; DOI 10.1056/NEJMoa1904819).
4. OlympiA: el p=0.009 de supervivencia global es del análisis de 2022, que no está en el catálogo; con la ficha de 2021 solo puede citarse SG HR 0.68 sin significación formal. Y **no** es el "único" régimen con beneficio en SG: monarchE comunicó beneficio en SG en su análisis final de 2025.

## 4. Corregir `2026-11-10-cambios-veredicto.md` (registro)
- Punto 1: quitar 1.6 y 6.5 pp (ver 3.3) y "indicación formal de QT" en RS 21–25: en ≤50 años con RS 16–25 la conducta es QT + endocrina o, como alternativa, OFS + endocrina.
- Punto 2: quitar "único régimen con beneficio demostrado en SG" y el p=0.009. Los criterios de alto riesgo para olaparib son los de OlympiA (≥4 ganglios en adyuvancia o CPS+EG ≥3 tras neoadyuvancia), no "pN1 con factores adversos".
- Punto 4: el HR 0.72 es frente a tamoxifeno + OFS.
- Punto 7: transición post-denosumab con zoledrónico 5 mg (no 4 mg).
- Punto 8: la salpingooforectomía bilateral es una **ablación ovárica permanente**, no "curativa"; mencionar que es irreversible y que debe hablarse la fertilidad antes.
