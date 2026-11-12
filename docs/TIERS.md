# Entornos de recursos · OncoTrainer

Decisión del Dr. Ramírez (2026-11-06): dos entornos, en los extremos. Sustituye la clasificación de tres niveles.

El campo `tier` describe el contexto económico y de recursos de la paciente hipotética de cada caso. Es informativo: la respuesta correcta es la mejor conducta disponible en ese contexto. No condiciona el perfil del usuario ni las preguntas que ve.

En la interfaz siempre se muestra el nombre del entorno. En ningún texto visible debe aparecer "Tier", "Nivel 1/2/3", "pago parcial" ni "acceso completo".

| Código (DB) | Nombre visible | Descripción |
|---|---|---|
| 3 | Recursos limitados | Hospital público, sin pago de bolsillo |
| 1 | Recursos óptimos | Todo lo que recomiendan las guías vigentes (sistema de alto ingreso o seguro internacional) |
| 2 | (retirado) | No se usa. Ningún contenido nuevo puede tener tier = 2. |

## Mama (piloto)

| Recurso | Recursos limitados | Recursos óptimos |
|---|---|---|
| IHC: RE, RP, HER2, Ki-67 | Sí | Sí |
| Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna) | Sí | Sí |
| Hormonoterapia (tamoxifeno, inhibidores de aromatasa) | Sí | Sí |
| Trastuzumab | Sí | Sí |
| Agonistas de GnRH (goserelina, leuprolida) | Sí | Sí |
| Ácido zoledrónico | Sí | Sí |
| G-CSF (filgrastim) | Sí | Sí |
| Vinorelbina | Sí | Sí |
| Everolimus | Sí | Sí |
| Fulvestrant | Sí | Sí |
| Gemcitabina | Sí | Sí |
| Radioterapia externa y radiocirugía estereotáctica (SRS) | Sí | Sí |
| FISH/ISH HER2, Oncotype DX y otras pruebas genómicas | No | Sí |
| Pembrolizumab | No | Sí |
| Inhibidores de CDK4/6 | No | Sí |
| Terapias agnósticas | No | Sí |
| Prueba germinal BRCA1/2 | No | Sí |
| Olaparib | No | Sí |
| Trastuzumab subcutáneo | No | Sí |
| Lapatinib | No | Sí |
| Eribulina | No | Sí |
| Tucatinib | No | Sí |
| Atezolizumab | No | Sí |
| Nab-paclitaxel | No | Sí |
| Doxorrubicina liposomal pegilada | No | Sí |
| Denosumab | No | Sí |
| Neratinib | No | Sí |
| Pertuzumab | No | Sí |
| Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab) | No | Sí |

## Otros bloques (clasificación parcial; se completa al llegar a cada bloque)

| Bloque | Recurso | Recursos limitados | Recursos óptimos |
|---|---|---|---|
| Próstata | Abiraterona | No | Sí |

## Reglas para el generador
1. La respuesta correcta solo puede usar recursos disponibles en el entorno del caso.
2. En recursos limitados, si la conducta de guía no está disponible, la correcta es la mejor alternativa disponible, y la justificación debe mencionar cuál sería la conducta en recursos óptimos.
3. En recursos limitados, un distractor puede ser la conducta de recursos óptimos; la explicación debe aclarar que no está disponible en ese entorno.
4. Cualquier recurso que no figure en esta tabla se considera solo de recursos óptimos hasta que el Dr. Ramírez lo clasifique.
5. Esta tabla tiene prioridad sobre `drug_tier_availability` mientras esa tabla esté vacía; cuando se llene desde la mesa (F4.3), deben coincidir.
