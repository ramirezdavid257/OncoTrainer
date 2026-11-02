# Notas del coordinador · Ola 2 · Lote 1 · 2026-11-02

Revisión clínica de los 120 casos. Veredictos en `docs/review/<escenario>/2026-11-02-veredicto-ola2-lote1.json`
(aplicar con `pipeline apply-verdict`; primero en seco).

| Escenario | Aprobados | Regenerar | Rechazados | Pendientes de Tier |
|---|---|---|---|---|
| her2-temprano | 17 | 0 | 3 | 0 |
| rh-her2neg-temprano | 11 | 9 | 0 | 0 |
| tn-temprano | 18 | 1 | 1 | 0 |
| rh-her2neg-metastasico | 16 | 2 | 1 | 1 |
| her2-metastasico | 12 | 0 | 3 | 5 |
| tn-metastasico | 8 | 1 | 7 | 4 |
| **Total** | **82** | **13** | **15** | **10** |

El ensayo DESTINY-Breast05 (`94cb0766`) queda pendiente de su propio veredicto (no es una pregunta).

## Errores clínicos graves encontrados (todos en "auto_verified")
- d26c84b2: ribociclib adyuvante a 600 mg (NATALEE usa 400 mg).
- eadbbe1d: afirma que RxPONDER no mostró beneficio de quimioterapia en premenopáusicas N1 (sí lo mostró).
- a66bc9cd: olaparib adyuvante en RH+ con pCR (OlympiA exigía enfermedad residual y CPS+EG ≥3).
- c499df68: tamoxifeno como correcta en una paciente con TEP masivo previo.
- 627663dd: inhibidor de aromatasa sin supresión ovárica en premenopáusica.
- 3c5e9fc2: manejo de neutropenia grado 3 por palbociclib contrario a la ficha técnica.
- acd5964b y b0f99be2: el campo `tier` no coincide con el Tier del enunciado.
Patrón común: viñeta y justificación describen pacientes distintas (edad, menopausia, TNM, Ki-67). El verificador no lo detecta.

## Pendientes de decisión del Dr. Ramírez (Tier)
Según la regla 4 de `docs/TIERS.md`, todo recurso que no figura en la tabla es solo de Tier 1. Estos casos usan recursos no clasificados en Tier 2 o 3; no se incluyen en los veredictos hasta que se clasifiquen:
- Tucatinib en Tier 2: 900e7a41, fc91bca6.
- Lapatinib + capecitabina en Tier 2/3: ef128250, 4aedff40, 9030a20a.
- Everolimus + exemestano en Tier 3: d77b9490.
- Eribulina / vinorelbina en Tier 2/3: a5476cd3, 34cee02a, 4ad2ad42.
- Atezolizumab + nab-paclitaxel en Tier 2: 8db7163d (además, retirado en EE. UU. para esta indicación).
Además, fc91bca6 y 4aedff40 (Tier 2) describen primera línea previa con pertuzumab, que no existe en Tier 2: corregir la viñeta al regenerar.

## Hallazgos para el pipeline
1. `tier_drugs_available` aprobó casos con fármacos no clasificados: debe aplicar la regla 4 de TIERS.md (lo no listado = solo Tier 1).
2. `scenario_and_tier_in_stem` no compara el Tier del enunciado con el campo `tier`.
3. Falta un control de coherencia viñeta ↔ justificación (edad, menopausia, TNM, Ki-67, receptores).
4. Hay casi-duplicados dentro del mismo escenario y Tier que pasaron `near_duplicate`; bajar el umbral o comparar por (Tier, conducta correcta).
5. Todo el lote salió con el prompt v4 editado en sitio.
