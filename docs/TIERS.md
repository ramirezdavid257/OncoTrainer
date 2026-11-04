# Definición de Tiers · OncoTrainer

El Tier describe el contexto económico y de recursos del paciente hipotético de cada caso clínico. Es informativo: la respuesta correcta es la mejor conducta disponible en ese contexto. No condiciona el perfil del usuario ni las preguntas que ve.

En la interfaz siempre se muestra el nombre del nivel, no solo el número.

| Código | Nombre | Definición general |
|---|---|---|
| 3 | Recursos limitados | Quimioterapia convencional, hormonoterapia y trastuzumab. Sin inmunoterapia, sin pruebas genómicas ni FISH. |
| 2 | Recursos intermedios | Todo lo anterior, más pruebas de mayor costo (FISH, Oncotype DX, otras pruebas genómicas), inmunoterapia, inhibidores de CDK4/6 y terapias agnósticas. Sin anticuerpos conjugados ni otras terapias de alto costo. |
| 1 | Recursos óptimos | Todo lo que recomiendan las guías vigentes. |

## Mama (piloto)

| Recurso | Limitados (3) | Intermedios (2) | Óptimos (1) |
|---|---|---|---|
| IHC: RE, RP, HER2, Ki-67 | Sí | Sí | Sí |
| Quimioterapia convencional (antraciclinas, ciclofosfamida, taxanos, platinos, capecitabina, ifosfamida/mesna) | Sí | Sí | Sí |
| Hormonoterapia (tamoxifeno, inhibidores de aromatasa) | Sí | Sí | Sí |
| Trastuzumab | Sí | Sí | Sí |
| FISH/ISH HER2, Oncotype DX y otras pruebas genómicas | No | Sí | Sí |
| Pembrolizumab | No | Sí | Sí |
| Inhibidores de CDK4/6 | No | Sí | Sí |
| Terapias agnósticas | No | Sí | Sí |
| Agonistas de GnRH (goserelina, leuprolida) | Sí | Sí | Sí |
| Ácido zoledrónico | Sí | Sí | Sí |
| G-CSF (filgrastim) | Sí | Sí | Sí |
| Prueba germinal BRCA1/2 | No | Sí | Sí |
| Olaparib | No | Sí | Sí |
| Trastuzumab subcutáneo | No | Sí | Sí |
| Vinorelbina | Sí | Sí | Sí |
| Everolimus | Sí | Sí | Sí |
| Lapatinib | No | Sí | Sí |
| Eribulina | No | Sí | Sí |
| Tucatinib | No | No | Sí |
| Atezolizumab | No | No | Sí |
| Neratinib | No | No | Sí |
| Pertuzumab | No | No | Sí |
| Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab) | No | No | Sí |

## Otros bloques (clasificación parcial; se completa al llegar a cada bloque)

| Bloque | Recurso | Limitados (3) | Intermedios (2) | Óptimos (1) |
|---|---|---|---|---|
| Próstata | Abiraterona | No | Sí | Sí |

## Reglas para el generador
1. La respuesta correcta solo puede usar recursos disponibles en el Tier del caso.
2. Si la conducta de guía no está disponible, la correcta es la mejor alternativa disponible, y la justificación debe mencionar cuál sería la conducta en recursos óptimos.
3. Un distractor puede ser la conducta de un Tier superior; la explicación debe aclarar que no está disponible en ese contexto.
4. Cualquier recurso que no figure en esta tabla se considera solo de recursos óptimos hasta que el Dr. Ramírez lo clasifique.
5. Esta tabla tiene prioridad sobre `drug_tier_availability` mientras esa tabla esté vacía; cuando se llene desde la mesa (F4.3), deben coincidir.
