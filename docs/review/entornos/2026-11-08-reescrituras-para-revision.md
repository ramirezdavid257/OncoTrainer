# Reescritura de Textos de Entorno para Modelo de Dos Niveles

**Fecha:** 2026-11-08  
**Revisor:** coordinador-ia@oncotrainer.local  
**Destino:** Aprobación clínica del Dr. David Ramírez  
**Documento base:** `docs/review/entornos/2026-11-08-reglas-reescritura.md` y `2026-11-08-decisiones-reclasificacion.json`  

> [!IMPORTANT]
> Este documento contiene **SOLO las oraciones de la Regla 2** (reescritura manual de frases que mencionan "pago parcial", "intermedio", "Tier 2", "Nivel 2" o listas de tres entornos, conservando estrictamente el sentido clínico y eliminando los paréntesis obsoletos).
> Las sustituciones mecánicas de la **Regla 1** ("acceso completo" → "recursos óptimos", "Tier 1" → "recursos óptimos", "Tier 3" / "Nivel 3" → "recursos limitados") se reportan exclusivamente como **conteo de ocurrencias por pieza** sin detalle, conforme a la instrucción.

---

## Tabla Resumen de Piezas y Reescrituras

| Bloque / Categoría | Total piezas | Piezas con Regla 2 | Oraciones Regla 2 | Sustituciones Regla 1 |
| --- | --- | --- | --- | --- |
| **Cat. A:** Reclasificación a Recursos limitados | 3 | 3 | 10 | 0 |
| **Cat. B:** Reclasificación a Recursos óptimos | 17 | 17 | 29 | 3 |
| **Cat. C:** Casos parecidos conservados | 36 | 36 | 118 | 12 |
| **Cat. D:** Publicadas en Tier 1 o Tier 3 | 123 | 8 | 10 | 197 |
| **Nodos del algoritmo** (her2-temprano) | 13 | 6 | 6 | 6 |
| **Flashcards** | 2 | 1 | 1 | 2 |
| **Capítulos de la Ruta** | 2 | 1 | 1 | 2 |
| **TOTAL GENERAL** | **196** | **72** | **175** | **222** |

---

## 1. Categoría A · Piezas reclasificadas a Recursos Limitados (3 piezas)

### [63df2683] Vigilancia cardíaca durante trastuzumab adyuvante
- **ID:** `63df2683-3975-4925-8556-22eb17a3e1cc`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial; hay ecocardiografía disponible."
    - **Después:** "Contexto: recursos limitados; hay ecocardiografía disponible."

### [18428265] Duración del trastuzumab adyuvante en hospital provincial con restricciones de suministro (recursos limitados con pago parcial)
- **ID:** `18428265-aac1-4ed5-8534-1b80b2932753`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (4 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos limitados."
  - **Campo:** `stem`
    - **Antes:** "¿Qué opción de manejo cuenta con respaldo científico de no inferioridad para orientar a la paciente en este escenario de recursos limitados con pago parcial?"
    - **Después:** "¿Qué opción de manejo cuenta con respaldo científico de no inferioridad para orientar a la paciente en este escenario de recursos limitados?"
  - **Campo:** `Opción B (explicación)`
    - **Antes:** "Pertuzumab no está disponible en recursos limitados con pago parcial según la tabla de recursos de OncoTrainer y no tiene indicación como monoterapia adyuvante sin trastuzumab."
    - **Después:** "Pertuzumab no está disponible en recursos limitados según la tabla de recursos de OncoTrainer y no tiene indicación como monoterapia adyuvante sin trastuzumab."
  - **Campo:** `Opción E (explicación)`
    - **Antes:** "Trastuzumab deruxtecan no está disponible en recursos limitados con pago parcial y no está aprobado en adyuvancia de cáncer de mama temprano operable de entrada."
    - **Después:** "Trastuzumab deruxtecan no está disponible en recursos limitados y no está aprobado en adyuvancia de cáncer de mama temprano operable de entrada."

### [cf6244bb] Manejo adyuvante de cáncer de mama HER2+ temprano cT1c cN0 en recursos limitados con pago parcial
- **ID:** `cf6244bb-7cbc-4be3-8310-c01a25d0e31f`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (5 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos limitados."
  - **Campo:** `rationale`
    - **Antes:** "en recursos limitados con pago parcial, esta estrategia es altamente alcanzable y óptima, evitando esquemas poliquimioterápicos más tóxicos o el uso de fármacos no disponibles como pertuzumab o T-DM1."
    - **Después:** "en recursos limitados, esta estrategia es altamente alcanzable y óptima, evitando esquemas poliquimioterápicos más tóxicos o el uso de fármacos no disponibles como pertuzumab o T-DM1."
  - **Campo:** `Opción B (explicación)`
    - **Antes:** "Además, pertuzumab no está disponible en recursos limitados con pago parcial, lo que hace que esta opción sea inviable en este contexto."
    - **Después:** "Además, pertuzumab no está disponible en recursos limitados, lo que hace que esta opción sea inviable en este contexto."
  - **Campo:** `Opción C (explicación)`
    - **Antes:** "En tumores pequeños HER2+ cT1c cN0 (≤2 cm sin afectación ganglionar), la cirugía inicial seguida del esquema adyuvante desescalado del estudio APT (paclitaxel semanal + trastuzumab por 12 semanas, seguido de trastuzumab monoterapia hasta completar 1 año) ofrece una excelente supervivencia libre de enfermedad invasiva a 3 años del 98.7% (IC 95% 97.6 a 99.8) con muy baja toxicidad, estando plenamente disponible en recursos limitados con pago parcial."
    - **Después:** "En tumores pequeños HER2+ cT1c cN0 (≤2 cm sin afectación ganglionar), la cirugía inicial seguida del esquema adyuvante desescalado del estudio APT (paclitaxel semanal + trastuzumab por 12 semanas, seguido de trastuzumab monoterapia hasta completar 1 año) ofrece una excelente supervivencia libre de enfermedad invasiva a 3 años del 98.7% (IC 95% 97.6 a 99.8) con muy baja toxicidad, estando plenamente disponible en recursos limitados."
  - **Campo:** `Opción D (explicación)`
    - **Antes:** "Además, los anticuerpos conjugados (ADCs) como T-DM1 no están disponibles en recursos limitados con pago parcial."
    - **Después:** "Además, los anticuerpos conjugados (ADCs) como T-DM1 no están disponibles en recursos limitados."

## 2. Categoría B · Piezas reclasificadas a Recursos Óptimos (17 piezas)

### [ff1c3673] Carcinoma triple negativo cT1c cN0 (1.2 cm): no elegibilidad estricta para pembrolizumab neoadyuvante
- **ID:** `ff1c3673-b706-40fb-85b8-927e07312898`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial con acceso a inmunoterapia en recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos con acceso a inmunoterapia."

### [4c4d1c5c] Manejo de toxicidad endocrina inmunomediada durante neoadyuvancia con pembrolizumab
- **ID:** `4c4d1c5c-f923-40c9-925e-c7c474b27b31`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."

### [5f81d002] Manejo adyuvante tras neoadyuvancia sin inmunoterapia en carcinoma mamario triple negativo con enfermedad residual
- **ID:** `5f81d002-6fe7-44f5-b822-e604b51f718f`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (4 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."
  - **Campo:** `rationale`
    - **Antes:** "En un entorno de recursos recursos limitados con pago parcial, donde la capecitabina está disponible y los ADCs no, esta constituye la conducta óptima recomendada por las guías NCCN y ESMO."
    - **Después:** "En un entorno de recursos óptimos, donde la capecitabina está disponible y los ADCs no, esta constituye la conducta óptima recomendada por las guías NCCN y ESMO."
  - **Campo:** `Opción A (explicación)`
    - **Antes:** "Dado que la paciente no recibió pembrolizumab neoadyuvante por contraindicación autoinmune y su prueba germinal BRCA es negativa, capecitabina es el estándar indicado disponible en recursos limitados con pago parcial."
    - **Después:** "Dado que la paciente no recibió pembrolizumab neoadyuvante por contraindicación autoinmune y su prueba germinal BRCA es negativa, capecitabina es el estándar indicado disponible en recursos óptimos."
  - **Campo:** `Opción B (explicación)`
    - **Antes:** "Sacituzumab govitecan es un conjugado anticuerpo-fármaco indicado en enfermedad metastásica previamente tratada y no está disponible en recursos limitados con pago parcial (recursos limitados con pago parcial), además de no constituir un estándar aprobado en adyuvancia temprana post-neoadyuvancia."
    - **Después:** "Sacituzumab govitecan es un conjugado anticuerpo-fármaco indicado en enfermedad metastásica previamente tratada; además, no constituye un estándar aprobado en adyuvancia temprana post-neoadyuvancia."

### [a3498dcd] Manejo de toxicidad por inhibidores de PARP: anemia grado 3 inducida por talazoparib u olaparib
- **ID:** `a3498dcd-6c70-43fa-90a6-c3997d710968`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."

### [792ca50c] Pembrolizumab adyuvante: sospecha de hipofisitis / insuficiencia suprarrenal secundaria
- **ID:** `792ca50c-ea6e-47b8-8ebb-5c40a0c60d30`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."

### [0fe83131] Triple negativo metastásico sin dianas moleculares en recursos limitados con pago parcial (PD-L1 negativo, gBRCA salvaje): quimioterapia estándar
- **ID:** `0fe83131-62af-4846-b2ac-6d64decf7b47`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 2 ocurrencias
- **Oraciones Regla 2 (3 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."
  - **Campo:** `rationale`
    - **Antes:** "Por tanto, en entornos de recursos limitados con pago parcial donde no se dispone de anticuerpos conjugados, la quimioterapia citotóxica estándar (como paclitaxel semanal, nab-paclitaxel o gemcitabina más carboplatino) en monoterapia o combinación sin pembrolizumab es la indicación correcta."
    - **Después:** "Por tanto, ante PD-L1 CPS <10 y sin mutación germinal en BRCA (KEYNOTE-355), la quimioterapia citotóxica estándar (como paclitaxel semanal, nab-paclitaxel o gemcitabina más carboplatino) en monoterapia o combinación sin pembrolizumab es la indicación correcta en recursos óptimos."
  - **Campo:** `Opción B (explicación)`
    - **Antes:** "En pacientes con cáncer de mama triple negativo metastásico con PD-L1 CPS <10 y sin mutación germinal en BRCA, el ensayo KEYNOTE-355 demostró que la adición de pembrolizumab no aporta beneficio estadísticamente significativo en supervivencia, siendo la quimioterapia sola el tratamiento estándar de elección en entornos recursos limitados con pago parcial."
    - **Después:** "En pacientes con cáncer de mama triple negativo metastásico con PD-L1 CPS <10 y sin mutación germinal en BRCA, el ensayo KEYNOTE-355 demostró que la adición de pembrolizumab no aporta beneficio estadísticamente significativo en supervivencia, siendo la quimioterapia sola el tratamiento estándar de elección en entornos recursos óptimos."

### [e1fb336e] Recaída metastásica de cáncer triple negativo: estudio obligatorio de PD-L1 y secuenciación germinal de BRCA1/2
- **ID:** `e1fb336e-007c-417d-97f6-f6c978eac676`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial con acceso a inmunoterapia y pruebas germinales en recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos con acceso a inmunoterapia y pruebas germinales."

### [e3c38e87] Selección de esquema de quimioterapia adyuvante en cáncer de mama triple negativo operado de entrada
- **ID:** `e3c38e87-5e75-41c6-84c9-dd0994d8795e`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (3 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."
  - **Campo:** `rationale`
    - **Antes:** "En el contexto recursos limitados con pago parcial, este régimen con doxorrubicina, ciclofosfamida, paclitaxel y filgrastim está completamente disponible y constituye la conducta de elección de acuerdo con las guías ESMO y NCCN."
    - **Después:** "En el contexto recursos óptimos, este régimen con doxorrubicina, ciclofosfamida, paclitaxel y filgrastim está completamente disponible y constituye la conducta de elección de acuerdo con las guías ESMO y NCCN."
  - **Campo:** `Opción D (explicación)`
    - **Antes:** "Todos los fármacos y el factor estimulante de colonias están disponibles en recursos limitados con pago parcial."
    - **Después:** "Todos los fármacos y el factor estimulante de colonias están disponibles en recursos óptimos."

### [ef4fdc4c] Manejo de toxicidad por abemaciclib: diarrea aguda grado 2 e inicio precoz de loperamida
- **ID:** `ef4fdc4c-04a4-4bfe-803c-fd65c94c4be7`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."

### [9b9190cc] Metastásico con mutación germinal en BRCA1/2 en recursos limitados con pago parcial: terapia dirigida con talazoparib (EMBRACA)
- **ID:** `9b9190cc-0e2d-4888-8f28-de4de4ab484d`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (3 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."
  - **Campo:** `Opción B (explicación)`
    - **Antes:** "El tumor es HER2 0 (no HER2-low) y en recursos limitados con pago parcial los anticuerpos conjugados no están disponibles."
    - **Después:** "El tumor es HER2 0 (no HER2-low) y en recursos óptimos los anticuerpos conjugados no están disponibles."
  - **Campo:** `Opción C (explicación)`
    - **Antes:** "Disponiendo de talazoparib en recursos limitados con pago parcial, la terapia oral dirigida con PARPi es preferida sobre la quimioterapia intravenosa por mayor PFS y preservación de la calidad de vida."
    - **Después:** "Disponiendo de talazoparib en recursos óptimos, la terapia oral dirigida con PARPi es preferida sobre la quimioterapia intravenosa por mayor PFS y preservación de la calidad de vida."

### [bc9ee6f4] Manejo de neutropenia grado 3 por palbociclib en cáncer de mama metastásico RH+/HER2−
- **ID:** `bc9ee6f4-3638-4e70-a5c9-68a6fe1140d8`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Es atendida en un centro con recursos limitados con pago parcial."
    - **Después:** "Es atendida en un centro con recursos óptimos."

### [53aaeb14] Estadio IIA sin ganglios (pT2 pN0) de alto riesgo biológico: ribociclib adyuvante 3 años (NATALEE)
- **ID:** `53aaeb14-51d1-4850-a4d8-1532158064c8`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."

### [3a84b945] Omisión de quimioterapia adyuvante en posmenopáusica con afectación ganglionar y bajo índice de recurrencia en recursos limitados con pago parcial
- **ID:** `3a84b945-5187-48db-a7b9-d001a7ef5e3d`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Es evaluada en un centro con recursos limitados con pago parcial."
    - **Después:** "Es evaluada en un centro con recursos óptimos."

### [16feb3d9] Premenopáusica pT2 pN1 (2 ganglios) con RS 14: beneficio categórico de quimioterapia (RxPONDER)
- **ID:** `16feb3d9-6292-49d0-9885-23dfc1b73072`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."

### [0b150529] Intensificación de terapia adyuvante con abemaciclib en cáncer de mama RH+/HER2− de alto riesgo
- **ID:** `0b150529-5333-4eb5-83da-ea6314301a54`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2 (2 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Es atendida en un centro con recursos limitados con pago parcial."
    - **Después:** "Es atendida en un centro con recursos óptimos."
  - **Campo:** `Opción A (explicación)`
    - **Antes:** "Es el esquema estándar de intensificación adyuvante respaldado por monarchE para pacientes con 1 a 3 ganglios y tumor ≥ 5 cm o Ki-67 ≥ 20%, disponible en recursos limitados con pago parcial."
    - **Después:** "Es el esquema estándar de intensificación adyuvante respaldado por monarchE para pacientes con 1 a 3 ganglios y tumor ≥ 5 cm o Ki-67 ≥ 20%, disponible en recursos óptimos."

### [cd9beb56] Adyuvancia con olaparib en carcinoma mamario RH+/HER2- con gBRCA y residual de alto riesgo tras neoadyuvancia
- **ID:** `cd9beb56-2b08-4207-a1ef-6ed689de1fbd`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (3 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."
  - **Campo:** `rationale`
    - **Antes:** "En recursos limitados con pago parcial, los inhibidores de PARP están disponibles bajo cobertura compartida."
    - **Después:** "en recursos óptimos, los inhibidores de PARP están disponibles bajo cobertura compartida."
  - **Campo:** `Opción A (explicación)`
    - **Antes:** "En recursos limitados con pago parcial, olaparib está disponible bajo esquemas de copago."
    - **Después:** "en recursos óptimos, olaparib está disponible bajo esquemas de copago."

### [8174be6f] HER2 equívoco (2+) por inmunohistoquímica
- **ID:** `8174be6f-6c00-40dc-b8e9-d3c41c075b00`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial; hay hibridación in situ (FISH) disponible."
    - **Después:** "Contexto: recursos óptimos; hay hibridación in situ (FISH) disponible."

## 3. Categoría C · Casos Parecidos Conservados (36 piezas)

### [899f5870] Pembrolizumab adyuvante: hipotiroidismo inmunomediado grado 2
- **ID:** `899f5870-f626-45fe-ba2e-453e45348d34`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."

### [97646cb0] Manejo adyuvante de enfermedad residual invasiva en recursos limitados con pago parcial
- **ID:** `97646cb0-40f7-4c41-84c5-79525b0233a1`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 2 ocurrencias
- **Oraciones Regla 2 (7 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos limitados."
  - **Campo:** `stem`
    - **Antes:** "¿Cuál es la estrategia adyuvante guiada por respuesta patológica indicada para esta paciente en recursos limitados con pago parcial?"
    - **Después:** "¿Cuál es la estrategia adyuvante guiada por respuesta patológica indicada para esta paciente en recursos limitados?"
  - **Campo:** `rationale`
    - **Antes:** "Sin embargo, en un entorno de recursos limitados con pago parcial, los ADC como T-DM1 no se encuentran disponibles."
    - **Después:** "Sin embargo, en un entorno de recursos limitados, los ADC como T-DM1 no se encuentran disponibles."
  - **Campo:** `rationale`
    - **Antes:** "La regla metodológica de OncoTrainer para recursos limitados con pago parcial establece que ante la no disponibilidad de ADCs, la conducta médica correcta es completar el tratamiento estándar con Trastuzumab IV hasta alcanzar 1 año total (ensayos HERA / NCCTG N9831)."
    - **Después:** "La regla metodológica de OncoTrainer para recursos limitados establece que ante la no disponibilidad de ADCs, la conducta médica correcta es completar el tratamiento estándar con Trastuzumab IV hasta alcanzar 1 año total (ensayos HERA / NCCTG N9831)."
  - **Campo:** `Opción A (explicación)`
    - **Antes:** "En el contexto de recursos limitados con pago parcial, donde los conjugados anticuerpo-fármaco (T-DM1 o T-DXd) no están disponibles por restricciones de acceso, la conducta estándar recomendada por guías internacionales es completar 1 año total de terapia adyuvante con trastuzumab IV solo."
    - **Después:** "En el contexto de recursos limitados, donde los conjugados anticuerpo-fármaco (T-DM1 o T-DXd) no están disponibles por restricciones de acceso, la conducta estándar recomendada por guías internacionales es completar 1 año total de terapia adyuvante con trastuzumab IV solo."
  - **Campo:** `Opción B (explicación)`
    - **Antes:** "Aunque T-DM1 es el estándar preferido en acceso completo según el ensayo KATHERINE (HR 0.50), los ADCs no forman parte del formulario disponible en recursos limitados con pago parcial."
    - **Después:** "Aunque T-DM1 es el estándar preferido en recursos óptimos según el ensayo KATHERINE (HR 0.50), los ADCs no forman parte del formulario disponible en recursos limitados."
  - **Campo:** `Opción C (explicación)`
    - **Antes:** "T-DXd no está disponible en recursos limitados con pago parcial (recursos intermedios sin ADCs)."
    - **Después:** "T-DXd no está disponible en recursos limitados (recursos limitados sin ADCs)."

### [74137189] Triple negativo metastásico en recursos limitados con pago parcial con PD-L1 CPS ≥10: pembrolizumab más paclitaxel convencional semanal
- **ID:** `74137189-f4b3-47a0-8e02-e46aa3abec97`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (4 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "El hospital de recursos limitados con pago parcial dispone de pembrolizumab y de quimioterapias citotóxicas estándar (paclitaxel convencional, gemcitabina, carboplatino), pero no dispone de nab-paclitaxel por limitaciones de catálogo."
    - **Después:** "El hospital de recursos óptimos dispone de pembrolizumab y de quimioterapias citotóxicas estándar (paclitaxel convencional, gemcitabina, carboplatino), pero no dispone de nab-paclitaxel por limitaciones de catálogo."
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."
  - **Campo:** `rationale`
    - **Antes:** "En el ensayo clínico de fase III KEYNOTE-355, el beneficio de pembrolizumab en supervivencia global y libre de progresión fue consistente independientemente de si el socio de quimioterapia utilizado fue paclitaxel convencional, nab-paclitaxel o gemcitabina-carboplatino, respaldando plenamente el uso de paclitaxel convencional en entornos de recursos limitados con pago parcial."
    - **Después:** "En el ensayo clínico de fase III KEYNOTE-355, el beneficio de pembrolizumab en supervivencia global y libre de progresión fue consistente independientemente de si el socio de quimioterapia utilizado fue paclitaxel convencional, nab-paclitaxel o gemcitabina-carboplatino, respaldando plenamente el uso de paclitaxel convencional en entornos de recursos óptimos."
  - **Campo:** `Opción C (explicación)`
    - **Antes:** "En centros de recursos limitados con pago parcial sin nab-paclitaxel, la combinación de pembrolizumab con paclitaxel convencional semanal (con premedicación estándar) o gemcitabina-carboplatino es el tratamiento de elección."
    - **Después:** "En centros de recursos óptimos sin nab-paclitaxel, la combinación de pembrolizumab con paclitaxel convencional semanal (con premedicación estándar) o gemcitabina-carboplatino es el tratamiento de elección."

### [7ed40679] Selección de neoadyuvancia sistémica en carcinoma mamario triple negativo estadio II
- **ID:** `7ed40679-cdc8-4b37-8805-5e9778756e28`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (5 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."
  - **Campo:** `rationale`
    - **Antes:** "En un contexto de recursos recursos limitados con pago parcial, donde el pembrolizumab y la quimioterapia estándar se encuentran disponibles, este esquema constituye el estándar prioritario de tratamiento independientemente del estado de PD-L1."
    - **Después:** "En un contexto de recursos óptimos, donde el pembrolizumab y la quimioterapia estándar se encuentran disponibles, este esquema constituye el estándar prioritario de tratamiento independientemente del estado de PD-L1."
  - **Campo:** `Opción A (explicación)`
    - **Antes:** "Este esquema se encuentra disponible en recursos limitados con pago parcial ya que incluye pembrolizumab y quimioterapia estándar."
    - **Después:** "Este esquema se encuentra disponible en recursos óptimos ya que incluye pembrolizumab y quimioterapia estándar."
  - **Campo:** `Opción B (explicación)`
    - **Antes:** "Omitir el carboplatino y el pembrolizumab en una paciente con estadio II (cT2 cN1) con recursos disponibles de recursos limitados con pago parcial subtrata a la paciente, privándola del beneficio demostrado en supervivencia libre de eventos y supervivencia global del esquema KEYNOTE-522."
    - **Después:** "Omitir el carboplatino y el pembrolizumab en una paciente con estadio II (cT2 cN1) con recursos disponibles de recursos óptimos subtrata a la paciente, privándola del beneficio demostrado en supervivencia libre de eventos y supervivencia global del esquema KEYNOTE-522."
  - **Campo:** `Opción C (explicación)`
    - **Antes:** "Sacituzumab govitecan es un conjugado anticuerpo-fármaco (ADC) que no está aprobado ni indicado en el tratamiento neoadyuvante temprano, y además no está disponible en el nivel de recursos recursos limitados con pago parcial."
    - **Después:** "Sacituzumab govitecan es un conjugado anticuerpo-fármaco (ADC) que no está aprobado ni indicado en el tratamiento neoadyuvante temprano, y además no está disponible en el nivel de recursos óptimos."

### [6d401975] Quimioterapia adyuvante en cáncer de mama RH+/HER2- con cardiopatía y afectación ganglionar (recursos limitados con pago parcial)
- **ID:** `6d401975-84fe-437a-bb8e-b8da35de2055`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (2 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos limitados."
  - **Campo:** `rationale`
    - **Antes:** "Este régimen está disponible en recursos limitados con pago parcial y es la mejor opción para esta paciente."
    - **Después:** "Este régimen está disponible en recursos limitados y es la mejor opción para esta paciente."

### [5869def3] Manejo de segunda línea en triple negativo metastásico con neurotoxicidad previa por paclitaxel
- **ID:** `5869def3-616b-4c3f-80b8-1161ad106db4`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (4 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos limitados."
  - **Campo:** `rationale`
    - **Antes:** "En el contexto de recursos limitados con pago parcial, donde no se dispone de anticuerpos conjugados (sacituzumab govitecan), el tratamiento de segunda línea en tumores BRCA no mutados se basa en la selección de agentes citotóxicos secuenciales en monoterapia."
    - **Después:** "En el contexto de recursos limitados, donde no se dispone de anticuerpos conjugados (sacituzumab govitecan), el tratamiento de segunda línea en tumores BRCA no mutados se basa en la selección de agentes citotóxicos secuenciales en monoterapia."
  - **Campo:** `Opción A (explicación)`
    - **Antes:** "Dado que la paciente presenta una neuropatía periférica grado 2 secundaria al taxano de primera línea, capecitabina representa la elección más adecuada por carecer de neurotoxicidad y estar plenamente disponible en el entorno de recursos limitados con pago parcial."
    - **Después:** "Dado que la paciente presenta una neuropatía periférica grado 2 secundaria al taxano de primera línea, capecitabina representa la elección más adecuada por carecer de neurotoxicidad y estar plenamente disponible en el entorno de recursos limitados."
  - **Campo:** `Opción E (explicación)`
    - **Antes:** "Aunque sacituzumab govitecan es el estándar de segunda línea tras el ensayo ASCENT en recursos óptimos, los anticuerpos conjugados no están disponibles en los hospitales de recursos limitados con pago parcial."
    - **Después:** "Aunque sacituzumab govitecan es el estándar de segunda línea tras el ensayo ASCENT en recursos óptimos, los anticuerpos conjugados no están disponibles en los hospitales de recursos limitados."

### [f59c7d70] Residual tras neoadyuvancia en paciente portadora de mutación gBRCA1: adyuvancia con olaparib
- **ID:** `f59c7d70-2692-44e7-9d40-f3a37ad7323c`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial con acceso a PARP inhibidores y pruebas germinales en recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos con acceso a PARP inhibidores y pruebas germinales en recursos óptimos."

### [e374591c] Conducta adyuvante tras respuesta patológica completa post-KEYNOTE-522
- **ID:** `e374591c-52e0-45da-97ee-822ed2300828`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (3 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."
  - **Campo:** `Opción A (explicación)`
    - **Antes:** "en recursos limitados con pago parcial, el pembrolizumab adyuvante está plenamente disponible."
    - **Después:** "en recursos óptimos, el pembrolizumab adyuvante está plenamente disponible."
  - **Campo:** `Opción D (explicación)`
    - **Antes:** "Sacituzumab govitecan no tiene indicación aprobada en adyuvancia y no está disponible en recursos recursos limitados con pago parcial."
    - **Después:** "Sacituzumab govitecan no tiene indicación aprobada en adyuvancia y carece de respaldo de guías clínicas en este escenario."

### [b634f665] Residual patológico tras esquema KEYNOTE-522 en paciente gBRCA salvaje: completar pembrolizumab adyuvante
- **ID:** `b634f665-f663-4002-9b5f-db54f4da54d5`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."

### [fa8eb376] Manejo adyuvante de enfermedad residual post-neoadyuvancia en mutación BRCA1
- **ID:** `fa8eb376-fc2b-48e0-b3cd-9ea1f89e11b4`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (5 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."
  - **Campo:** `rationale`
    - **Antes:** "en recursos limitados con pago parcial, las pruebas BRCA y olaparib están expresamente disponibles."
    - **Después:** "en recursos óptimos, las pruebas BRCA y olaparib están expresamente disponibles."
  - **Campo:** `Opción A (explicación)`
    - **Antes:** "Ambos fármacos (olaparib y pembrolizumab) están disponibles en recursos limitados con pago parcial."
    - **Después:** "Ambos fármacos (olaparib y pembrolizumab) están disponibles en recursos óptimos."
  - **Campo:** `Opción C (explicación)`
    - **Antes:** "Sacituzumab govitecan es un ADC que no está disponible en recursos recursos limitados con pago parcial y carece de aprobación de guía como tratamiento adyuvante estándar."
    - **Después:** "Sacituzumab govitecan es un ADC que carece de aprobación de guía como tratamiento adyuvante estándar."
  - **Campo:** `Opción E (explicación)`
    - **Antes:** "T-DM1 es una terapia dirigida contra HER2 demostrada en el ensayo KATHERINE para carcinomas HER2 positivos, sin indicación en tumores triple negativo, además de no estar disponible en recursos limitados con pago parcial."
    - **Después:** "T-DM1 es una terapia dirigida contra HER2 demostrada en el ensayo KATHERINE para carcinomas HER2 positivos, sin indicación en tumores triple negativo."

### [1bcd1fc2] Selección terapéutica de primera línea en cáncer de mama triple negativo metastásico BRCA mutado
- **ID:** `1bcd1fc2-4ae1-4ee2-a580-b4a924ef0b41`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2 (4 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."
  - **Campo:** `rationale`
    - **Antes:** "En Recursos limitados con pago parcial, el estudio genético de BRCA y los inhibidores de PARP (olaparib y talazoparib) están disponibles y representan la conducta de elección en primera línea para pacientes gBRCA positivos sin indicación de inmunoterapia."
    - **Después:** "en recursos óptimos, el estudio genético de BRCA y los inhibidores de PARP (olaparib y talazoparib) están disponibles y representan la conducta de elección en primera línea para pacientes gBRCA positivos sin indicación de inmunoterapia."
  - **Campo:** `Opción D (explicación)`
    - **Antes:** "Sacituzumab govitecan es una opción excelente en líneas posteriores en acceso completo, pero no se encuentra disponible dentro de la cobertura de recursos de recursos limitados con pago parcial."
    - **Después:** "Sacituzumab govitecan es una opción excelente en líneas posteriores en recursos óptimos, pero no se encuentra disponible dentro de la cobertura de recursos de recursos óptimos."
  - **Campo:** `Opción E (explicación)`
    - **Antes:** "Al ser un entorno de recursos limitados con pago parcial, los inhibidores de PARP están disponibles."
    - **Después:** "Al ser un entorno de recursos óptimos, los inhibidores de PARP están disponibles."

### [232699fc] Triple negativo cT2 cN1: indicación de quimioterapia neoadyuvante con pembrolizumab
- **ID:** `232699fc-b86e-43ba-b8e7-3510606b01ee`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (2 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial con acceso a inmunoterapia y pruebas germinales en recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos con acceso a inmunoterapia y pruebas germinales."
  - **Campo:** `Opción A (explicación)`
    - **Antes:** "Disponiendo de pembrolizumab y carboplatino (recursos limitados con pago parcial), el régimen KEYNOTE-522 es superior a la quimioterapia convencional AC-T en pCR, EFS y supervivencia global."
    - **Después:** "Disponiendo de pembrolizumab y carboplatino (recursos óptimos), el régimen KEYNOTE-522 es superior a la quimioterapia convencional AC-T en pCR, EFS y supervivencia global."

### [a8d35b6d] Mutación germinal patogénica en BRCA1 con residual tras neoadyuvancia: olaparib adyuvante (OlympiA)
- **ID:** `a8d35b6d-7fc6-4180-8176-c14329b4bc39`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."

### [fa4f31cb] Triple negativo metastásico con mutación en gBRCA1/2 en recursos limitados con pago parcial: monoterapia con talazoparib (EMBRACA)
- **ID:** `fa4f31cb-3163-4edb-a3d5-0da404666e02`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."

### [55bcd307] Primera línea con Pembrolizumab y Quimioterapia en Triple Negativo Metastásico con PD-L1 positivo
- **ID:** `55bcd307-d324-4095-a088-8b87bc4e5be1`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (4 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."
  - **Campo:** `stem`
    - **Antes:** "¿Cuál es la conducta terapéutica de primera línea más adecuada para esta paciente en el contexto de recursos limitados con pago parcial?"
    - **Después:** "¿Cuál es la conducta terapéutica de primera línea más adecuada para esta paciente en el contexto de recursos óptimos?"
  - **Campo:** `Opción A (explicación)`
    - **Antes:** "En el contexto de recursos limitados con pago parcial, la combinación de pembrolizumab con quimioterapia constituye el estándar de primera línea para pacientes con cáncer de mama triple negativo metastásico y PD-L1 CPS >= 10, demostrando una mejora estadísticamente significativa en la supervivencia libre de progresión y supervivencia global."
    - **Después:** "En el contexto de recursos óptimos, la combinación de pembrolizumab con quimioterapia constituye el estándar de primera línea para pacientes con cáncer de mama triple negativo metastásico y PD-L1 CPS >= 10, demostrando una mejora estadísticamente significativa en la supervivencia libre de progresión y supervivencia global."
  - **Campo:** `Opción B (explicación)`
    - **Antes:** "Además, este conjugado no está disponible en recursos limitados con pago parcial."
    - **Después:** "Además, este conjugado no está indicado como tratamiento de primera línea."

### [09bb00a3] Respuesta patológica completa (pCR) tras esquema KEYNOTE-522: necesidad de completar pembrolizumab adyuvante
- **ID:** `09bb00a3-89f9-4fd7-aa89-889ce51fa0f4`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."

### [3aacdd78] Metastásico RH+/HER2− en mujer premenopáusica: CDK4/6 más supresión ovárica (MONALEESA-7)
- **ID:** `3aacdd78-981d-4aa6-a385-8601e39d244f`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial con acceso a inhibidores de CDK4/6 y análogos de GnRH en recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos con acceso a inhibidores de CDK4/6 y análogos de GnRH en recursos óptimos."

### [8519b0e1] Primera línea en paciente postmenopáusica con cáncer de mama RH+/HER2− metastásico
- **ID:** `8519b0e1-ea1c-4d42-9e36-c7134128646e`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (5 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."
  - **Campo:** `stem`
    - **Antes:** "¿Cuál es la conducta terapéutica de primera línea más adecuada en este escenario clínico según los recursos disponibles en recursos limitados con pago parcial?"
    - **Después:** "¿Cuál es la conducta terapéutica de primera línea más adecuada en este escenario clínico según los recursos disponibles en recursos óptimos?"
  - **Campo:** `rationale`
    - **Antes:** "En pacientes postmenopáusicas con cáncer de mama avanzado RH+/HER2−, la combinación de un inhibidor de CDK4/6 (como ribociclib, palbociclib o abemaciclib) con terapia endocrina (inhibidor de aromatasa o fulvestrant) es el estándar de manejo avalado por guías internacionales y disponible en recursos de recursos limitados con pago parcial, logrando incrementos significativos en la supervivencia libre de progresión y global frente a la hormonoterapia sola."
    - **Después:** "En pacientes postmenopáusicas con cáncer de mama avanzado RH+/HER2−, la combinación de un inhibidor de CDK4/6 (como ribociclib, palbociclib o abemaciclib) con terapia endocrina (inhibidor de aromatasa o fulvestrant) es el estándar de manejo avalado por guías internacionales y disponible en recursos de recursos óptimos, logrando incrementos significativos en la supervivencia libre de progresión y global frente a la hormonoterapia sola."
  - **Campo:** `Opción C (explicación)`
    - **Antes:** "Sacituzumab govitecan es un conjugado anticuerpo-fármaco indicado en líneas avanzadas posteriores tras quimioterapia y hormonoterapia previa, y además no se encuentra disponible en recursos limitados con pago parcial."
    - **Después:** "Sacituzumab govitecan es un conjugado anticuerpo-fármaco indicado en líneas avanzadas posteriores tras quimioterapia y hormonoterapia previa, y además no se encuentra disponible en recursos óptimos."
  - **Campo:** `Opción E (explicación)`
    - **Antes:** "en recursos limitados con pago parcial se dispone de inhibidores de CDK4/6, por lo que la monoterapia representa un subtratamiento."
    - **Después:** "en recursos óptimos se dispone de inhibidores de CDK4/6, por lo que la monoterapia representa un subtratamiento."

### [1a194a2b] Manejo de toxicidad gastrointestinal por abemaciclib en recursos limitados con pago parcial
- **ID:** `1a194a2b-ea0f-4aff-a9b8-fbefb9d8b06f`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (2 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."
  - **Campo:** `stem`
    - **Antes:** "¿Cuál es la conducta médica inicial más adecuada para el manejo de la diarrea grado 2 asociada a abemaciclib en recursos limitados con pago parcial?"
    - **Después:** "¿Cuál es la conducta médica inicial más adecuada para el manejo de la diarrea grado 2 asociada a abemaciclib en recursos óptimos?"

### [12ac70c7] Cáncer de Mama HER2+ Temprano con FEVI Limítrofe en Neoadyuvancia (recursos limitados con pago parcial)
- **ID:** `12ac70c7-e17f-4c76-b29a-937b274d6293`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2 (5 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos limitados."
  - **Campo:** `rationale`
    - **Antes:** "En una paciente con FEVI limítrofe (52%) en recursos limitados con pago parcial (donde pertuzumab no está disponible), TCH es la opción de elección por su perfil de eficacia y menor cardiotoxicidad."
    - **Después:** "En una paciente con FEVI limítrofe (52%) en recursos limitados (donde pertuzumab no está disponible), TCH es la opción de elección por su perfil de eficacia y menor cardiotoxicidad."
  - **Campo:** `Opción A (explicación)`
    - **Antes:** "Además, los anticuerpos conjugados (ADCs) como T-DM1 no están disponibles en recursos limitados con pago parcial, lo que lo convierte en una opción inaccesible y no estándar para neoadyuvancia."
    - **Después:** "Además, los anticuerpos conjugados (ADCs) como T-DM1 no están disponibles en recursos limitados, lo que lo convierte en una opción inaccesible y no estándar para neoadyuvancia."
  - **Campo:** `Opción B (explicación)`
    - **Antes:** "Al no requerir pertuzumab, está totalmente disponible en recursos limitados con pago parcial y es la opción más segura y efectiva para este perfil de riesgo cardíaco."
    - **Después:** "Al no requerir pertuzumab, está totalmente disponible en recursos limitados y es la opción más segura y efectiva para este perfil de riesgo cardíaco."
  - **Campo:** `Opción E (explicación)`
    - **Antes:** "Aunque TCHP es un estándar en acceso completo para el cáncer de mama HER2+ localmente avanzado, pertuzumab NO está disponible en recursos limitados con pago parcial."
    - **Después:** "Aunque TCHP es un estándar en recursos óptimos para el cáncer de mama HER2+ localmente avanzado, pertuzumab NO está disponible en recursos limitados."

### [79ac178e] Terapia de primera línea en posmenopáusica con metástasis óseas y pulmonares RH+/HER2− de biología agresiva (recursos limitados con pago parcial)
- **ID:** `79ac178e-cb0d-4064-872a-dfa878d1d2ab`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 2 ocurrencias
- **Oraciones Regla 2 (5 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."
  - **Campo:** `vignette`
    - **Antes:** "En Recursos limitados con pago parcial, se selecciona la terapia inicial."
    - **Después:** "en recursos óptimos, se selecciona la terapia inicial."
  - **Campo:** `rationale`
    - **Antes:** "Este régimen se encuentra cubierto y disponible en recursos limitados con pago parcial."
    - **Después:** "Este régimen se encuentra cubierto y disponible en recursos óptimos."
  - **Campo:** `Opción B (explicación)`
    - **Antes:** "Esta opción está plenamente disponible en el entorno de recursos limitados con pago parcial."
    - **Después:** "Esta opción está plenamente disponible en el entorno de recursos óptimos."
  - **Campo:** `Opción E (explicación)`
    - **Antes:** "Sacituzumab govitecan es un anticuerpo conjugado dirigido contra Trop-2 indicado en líneas avanzadas tras quimioterapia y hormonoterapia previa, y además constituye un recurso de acceso completo no disponible en recursos limitados con pago parcial."
    - **Después:** "Sacituzumab govitecan es un anticuerpo conjugado dirigido contra Trop-2 indicado en líneas avanzadas tras quimioterapia y hormonoterapia previa, no como terapia de primera línea."

### [cd9adb58] Selección de tratamiento en paciente premenopáusica con enfermedad RH+/HER2− agresiva en recursos limitados con pago parcial
- **ID:** `cd9adb58-7020-486b-9262-316542f09dc5`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (5 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."
  - **Campo:** `stem`
    - **Antes:** "¿Cuál es la opción terapéutica inicial más adecuada para esta paciente premenopáusica según la evidencia y los recursos de recursos limitados con pago parcial?"
    - **Después:** "¿Cuál es la opción terapéutica inicial más adecuada para esta paciente premenopáusica según la evidencia y los recursos de recursos óptimos?"
  - **Campo:** `rationale`
    - **Antes:** "Los recursos de recursos limitados con pago parcial permiten el uso de esta combinación."
    - **Después:** "Los recursos de recursos óptimos permiten el uso de esta combinación."
  - **Campo:** `Opción D (explicación)`
    - **Antes:** "Esta estrategia es el estándar preferido frente a la quimioterapia en ausencia de crisis visceral, estando disponible en recursos limitados con pago parcial."
    - **Después:** "Esta estrategia es el estándar preferido frente a la quimioterapia en ausencia de crisis visceral, estando disponible en recursos óptimos."
  - **Campo:** `Opción E (explicación)`
    - **Antes:** "Sacituzumab govitecan no está indicado como primera línea en tumores RH+/HER2− y además constituye un fármaco de alta complejidad no disponible en recursos limitados con pago parcial."
    - **Después:** "Sacituzumab govitecan no está indicado como primera línea en tumores RH+/HER2− (está indicado en líneas avanzadas tras quimioterapia y hormonoterapia previa)."

### [d7c038c1] Decisión de quimioterapia adyuvante guiada por Oncotype DX en cáncer de mama RH+/HER2- con afectación ganglionar en posmenopáusica (recursos limitados con pago parcial)
- **ID:** `d7c038c1-622b-49fd-b71c-b5c90844ab88`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."

### [47557d6a] Hormonoterapia adyuvante en cáncer de mama RH+/HER2- premenopáusico con afectación ganglionar (recursos limitados con pago parcial)
- **ID:** `47557d6a-140e-42d0-a84b-8113c0a7d969`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (3 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos limitados."
  - **Campo:** `rationale`
    - **Antes:** "en recursos limitados con pago parcial, la supresión ovárica mediante análogos de LHRH junto con un inhibidor de aromatasa está plenamente disponible y constituye el estándar de máxima protección."
    - **Después:** "en recursos limitados, la supresión ovárica mediante análogos de LHRH junto con un inhibidor de aromatasa está plenamente disponible y constituye el estándar de máxima protección."
  - **Campo:** `Opción B (explicación)`
    - **Antes:** "Esta es la opción más efectiva disponible en recursos limitados con pago parcial para este perfil de paciente."
    - **Después:** "Esta es la opción más efectiva disponible en recursos limitados para este perfil de paciente."

### [3fb6cbb9] Residual invasivo de alto riesgo en recursos limitados con pago parcial sin disponibilidad de conjugados de anticuerpo
- **ID:** `3fb6cbb9-b557-4440-b8ec-a5c9f4a8d11d`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Edición adicional:** Opción B (enunciado): Eliminada mención de trastuzumab subcutáneo -> "Completar 1 año total de tratamiento adyuvante con trastuzumab intravenoso cada 3 semanas."
- **Oraciones Regla 2 (4 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos limitados."
  - **Campo:** `rationale`
    - **Antes:** "Cuando no hay conjugados anticuerpo-fármaco (recursos limitados con pago parcial), la conducta estándar ante enfermedad residual es completar 1 año de trastuzumab, por vía intravenosa o subcutánea."
    - **Después:** "Cuando no hay conjugados anticuerpo-fármaco (recursos limitados), la conducta estándar ante enfermedad residual es completar 1 año de trastuzumab, por vía intravenosa o subcutánea."
  - **Campo:** `Opción B (explicación)`
    - **Antes:** "en recursos limitados con pago parcial, donde no están disponibles los anticuerpos conjugados como T-DM1 o T-DXd, la conducta de elección consiste en completar 12 meses de bloqueo con trastuzumab (IV o formulación subcutánea demostrada no inferior en HannaH), asociando radioterapia locorregional."
    - **Después:** "en recursos limitados, donde no están disponibles los anticuerpos conjugados como T-DM1 o T-DXd, la conducta de elección consiste en completar 12 meses de bloqueo con trastuzumab (IV o formulación subcutánea demostrada no inferior en HannaH), asociando radioterapia locorregional."
  - **Campo:** `Opción C (explicación)`
    - **Antes:** "Neratinib no está disponible en recursos limitados con pago parcial y se administra solo tras completar 1 año de trastuzumab en tumores RH+."
    - **Después:** "Neratinib no está disponible en recursos limitados y se administra solo tras completar 1 año de trastuzumab en tumores RH+."

### [1cf02b6a] Posmenopáusica pT2 pN1 (2 ganglios) con RS 14: omisión de quimioterapia (RxPONDER)
- **ID:** `1cf02b6a-5b34-4b33-b06d-f68552706f04`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos óptimos."

### [9f47db89] Manejo pos-trastuzumab en cáncer de mama HR+/HER2+ de alto riesgo en recursos limitados con pago parcial
- **ID:** `9f47db89-ac2f-476a-a4e7-7818e7dc97f5`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2 (5 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos limitados."
  - **Campo:** `rationale`
    - **Antes:** "Sin embargo, neratinib no está disponible en recursos limitados con pago parcial."
    - **Después:** "Sin embargo, neratinib no está disponible en recursos limitados."
  - **Campo:** `rationale`
    - **Antes:** "La conducta óptima en recursos limitados con pago parcial es la intensificación del tratamiento endocrino adyuvante con supresión de la función ovárica e inhibidor de aromatasa (SOFT/TEXT) durante 5 a 10 años, sin prolongar la terapia anti-HER2 ni añadir fármacos no disponibles."
    - **Después:** "La conducta óptima en recursos limitados es la intensificación del tratamiento endocrino adyuvante con supresión de la función ovárica e inhibidor de aromatasa (SOFT/TEXT) durante 5 a 10 años, sin prolongar la terapia anti-HER2 ni añadir fármacos no disponibles."
  - **Campo:** `Opción B (explicación)`
    - **Antes:** "En recursos limitados con pago parcial, neratinib no está disponible."
    - **Después:** "en recursos limitados, neratinib no está disponible."
  - **Campo:** `Opción E (explicación)`
    - **Antes:** "El inhibidor irreversible pan-HER neratinib está indicado en acceso completo para tumores RH+/HER2+ de alto riesgo post-trastuzumab (estudio ExteNET), pero NO está disponible en recursos limitados con pago parcial."
    - **Después:** "El inhibidor irreversible pan-HER neratinib está indicado en recursos óptimos para tumores RH+/HER2+ de alto riesgo post-trastuzumab (estudio ExteNET), pero NO está disponible en recursos limitados."

### [2f71faa2] Primera línea en adenocarcinoma mamario HER2+ avanzado
- **ID:** `2f71faa2-d624-4897-8b13-9cb1dae3fcf4`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2 (6 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos limitados."
  - **Campo:** `stem`
    - **Antes:** "¿Cuál es el esquema sistémico de primera línea indicado en este escenario clínico según los recursos disponibles en recursos limitados con pago parcial?"
    - **Después:** "¿Cuál es el esquema sistémico de primera línea indicado en este escenario clínico según los recursos disponibles en recursos limitados?"
  - **Campo:** `rationale`
    - **Antes:** "En pacientes con carcinoma de mama HER2+ avanzado en un contexto de recursos limitados con pago parcial, donde el pertuzumab no está disponible, el tratamiento de primera línea se basa en la combinación de un taxano (docetaxel) con trastuzumab intravenoso, demostrando eficacia en la supervivencia libre de progresión y respuesta objetiva."
    - **Después:** "En pacientes con carcinoma de mama HER2+ avanzado en un contexto de recursos limitados, donde el pertuzumab no está disponible, el tratamiento de primera línea se basa en la combinación de un taxano (docetaxel) con trastuzumab intravenoso, demostrando eficacia en la supervivencia libre de progresión y respuesta objetiva."
  - **Campo:** `Opción C (explicación)`
    - **Antes:** "Aunque el triple esquema con pertuzumab es el estándar global en acceso completo, en el contexto de recursos limitados con pago parcial el pertuzumab no se encuentra disponible según la tabla de asignación de recursos."
    - **Después:** "Aunque el triple esquema con pertuzumab es el estándar global en recursos óptimos, en el contexto de recursos limitados el pertuzumab no se encuentra disponible según la tabla de asignación de recursos."
  - **Campo:** `Opción D (explicación)`
    - **Antes:** "Trastuzumab deruxtecan no está disponible en recursos limitados con pago parcial y, además, su indicación actual aprobada con sólida evidencia en primera línea aún no sustituye al estándar de inducción con taxano y trastuzumab."
    - **Después:** "Trastuzumab deruxtecan no está disponible en recursos limitados y, además, su indicación actual aprobada con sólida evidencia en primera línea aún no sustituye al estándar de inducción con taxano y trastuzumab."
  - **Campo:** `Opción E (explicación)`
    - **Antes:** "En recursos limitados con pago parcial, al no disponer de pertuzumab, el estándar de primera línea consiste en la combinación de quimioterapia con taxano (docetaxel) y el bloqueo anti-HER2 con trastuzumab intravenoso, logrando controlar eficazmente la enfermedad visceral."
    - **Después:** "en recursos limitados, al no disponer de pertuzumab, el estándar de primera línea consiste en la combinación de quimioterapia con taxano (docetaxel) y el bloqueo anti-HER2 con trastuzumab intravenoso, logrando controlar eficazmente la enfermedad visceral."

### [6d6d3ab7] Esquema neoadyuvante sin antraciclinas TCH en centro de recursos intermedios
- **ID:** `6d6d3ab7-9de1-4ef7-b9b2-8d2b162799ad`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (4 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos limitados."
  - **Campo:** `Opción C (explicación)`
    - **Antes:** "en recursos limitados con pago parcial, en ausencia de pertuzumab y con una FEVI limítrofe del 53 %, el esquema TCH (docetaxel + carboplatino + trastuzumab) validado en BCIRG-006 ofrece un control oncológico equiparable a los esquemas con antraciclinas con menor riesgo de insuficiencia cardíaca."
    - **Después:** "en recursos limitados, en ausencia de pertuzumab y con una FEVI limítrofe del 53 %, el esquema TCH (docetaxel + carboplatino + trastuzumab) validado en BCIRG-006 ofrece un control oncológico equiparable a los esquemas con antraciclinas con menor riesgo de insuficiencia cardíaca."
  - **Campo:** `Opción D (explicación)`
    - **Antes:** "T-DM1 no está aprobado en neoadyuvancia ni disponible en recursos limitados con pago parcial."
    - **Después:** "T-DM1 no está aprobado en neoadyuvancia ni disponible en recursos limitados."
  - **Campo:** `Opción E (explicación)`
    - **Antes:** "Pertuzumab no está disponible en recursos limitados con pago parcial según las especificaciones asistenciales aprobadas."
    - **Después:** "Pertuzumab no está disponible en recursos limitados según las especificaciones asistenciales aprobadas."

### [fcf93892] Hormonoterapia adyuvante intensificada con abemaciclib en cáncer de mama RH+/HER2− posmenopáusica de alto riesgo
- **ID:** `fcf93892-687d-44d9-99d4-507ee6b8b14e`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Es evaluada en un centro con recursos limitados con pago parcial."
    - **Después:** "Es evaluada en un centro con recursos óptimos."

### [687ecd79] Carcinoma de mama triple negativo temprano pT1c pN0 resecado quirúrgicamente
- **ID:** `687ecd79-af06-4f8e-ab09-8e1fe3a718b0`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (3 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos limitados."
  - **Campo:** `rationale`
    - **Antes:** "El esquema de docetaxel más ciclofosfamida (TC) por 4 ciclos ha demostrado reducir significativamente el riesgo de recurrencia y mortalidad frente a esquemas basados en antraciclinas de primera generación en estadios tempranos, constituyendo la mejor opción terapéutica disponible en recursos limitados con pago parcial."
    - **Después:** "El esquema de docetaxel más ciclofosfamida (TC) por 4 ciclos ha demostrado reducir significativamente el riesgo de recurrencia y mortalidad frente a esquemas basados en antraciclinas de primera generación en estadios tempranos, constituyendo la mejor opción terapéutica disponible en recursos limitados."
  - **Campo:** `Opción B (explicación)`
    - **Antes:** "El esquema de docetaxel más ciclofosfamida (TC) durante 4 ciclos representa una alternativa estándar eficaz y bien tolerada en recursos limitados con pago parcial para tumores de riesgo intermedio."
    - **Después:** "El esquema de docetaxel más ciclofosfamida (TC) durante 4 ciclos representa una alternativa estándar eficaz y bien tolerada en recursos limitados para tumores de riesgo intermedio."

### [c48b333f] Elección de mantenimiento tras primera línea HER2+
- **ID:** `c48b333f-7ba3-4484-919c-e9da10d5ec16`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2 (5 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos limitados."
  - **Campo:** `stem`
    - **Antes:** "¿Cuál es el tratamiento de mantenimiento anti-HER2 adecuado tras la inducción con quimioterapia en recursos limitados con pago parcial?"
    - **Después:** "¿Cuál es el tratamiento de mantenimiento anti-HER2 adecuado tras la inducción con quimioterapia en recursos limitados?"
  - **Campo:** `Opción A (explicación)`
    - **Antes:** "El doble bloqueo con pertuzumab y trastuzumab es el estándar en acceso completo; sin embargo, en el contexto de recursos limitados con pago parcial, el pertuzumab no se encuentra disponible."
    - **Después:** "El doble bloqueo con pertuzumab y trastuzumab es el estándar en recursos óptimos; sin embargo, en el contexto de recursos limitados, el pertuzumab no se encuentra disponible."
  - **Campo:** `Opción B (explicación)`
    - **Antes:** "Tras finalizar la quimioterapia de inducción con taxanos, el mantenimiento con trastuzumab en monoterapia hasta la progresión de la enfermedad es el estándar establecido en recursos limitados con pago parcial, donde el pertuzumab adyuvante/mantenimiento no está disponible."
    - **Después:** "Tras finalizar la quimioterapia de inducción con taxanos, el mantenimiento con trastuzumab en monoterapia hasta la progresión de la enfermedad es el estándar establecido en recursos limitados, donde el pertuzumab adyuvante/mantenimiento no está disponible."
  - **Campo:** `Opción D (explicación)`
    - **Antes:** "Trastuzumab deruxtecan no está disponible en recursos limitados con pago parcial y su indicación de mantenimiento no reemplaza al trastuzumab estándar tras una respuesta en primera línea."
    - **Después:** "Trastuzumab deruxtecan no está disponible en recursos limitados y su indicación de mantenimiento no reemplaza al trastuzumab estándar tras una respuesta en primera línea."

### [a23fab3d] HER2+ metastásico en centro con recursos limitados con pago parcial: quimioterapia con taxano más trastuzumab
- **ID:** `a23fab3d-a8ae-467e-9455-a4dbf18a2c7c`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Edición adicional:** Opción B (enunciado): Eliminada mención de trastuzumab subcutáneo -> "Taxano (paclitaxel semanal o docetaxel cada 3 semanas) combinado con trastuzumab intravenoso hasta progresión o toxicidad limitante."
- **Oraciones Regla 2 (2 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos limitados."
  - **Campo:** `Opción E (explicación)`
    - **Antes:** "en recursos limitados con pago parcial, donde no se dispone de pertuzumab, la combinación de un taxano (paclitaxel semanal o docetaxel) con trastuzumab constituye el estándar de tratamiento, respaldado por el ensayo pivotal Slamon 2001 (NEJM 2001), que demostró una prolongación significativa de la supervivencia global (25.1 meses vs 20.3 meses; p = 0.01) y duplicación de la tasa de respuesta objetiva."
    - **Después:** "en recursos limitados, donde no se dispone de pertuzumab, la combinación de un taxano (paclitaxel semanal o docetaxel) con trastuzumab constituye el estándar de tratamiento, respaldado por el ensayo pivotal Slamon 2001 (NEJM 2001), que demostró una prolongación significativa de la supervivencia global (25.1 meses vs 20.3 meses; p = 0.01) y duplicación de la tasa de respuesta objetiva."

### [0dc4d720] Selección del esquema de quimioterapia neoadyuvante en cáncer de mama HR+/HER2+ en contexto de recursos intermedios
- **ID:** `0dc4d720-ac2e-4e93-85b9-7cc203e10bf7`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 2 ocurrencias
- **Oraciones Regla 2 (6 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos limitados."
  - **Campo:** `rationale`
    - **Antes:** "En el contexto de recursos limitados con pago parcial, pertuzumab no está disponible, por lo que el esquema de doble bloqueo anti-HER2 (TCHP) no puede administrarse."
    - **Después:** "En el contexto de recursos limitados, pertuzumab no está disponible, por lo que el esquema de doble bloqueo anti-HER2 (TCHP) no puede administrarse."
  - **Campo:** `rationale`
    - **Antes:** "Para pacientes con cáncer de mama HER2+ estadio IIB (cT2 cN1), el estándar neoadyuvante disponible en recursos limitados con pago parcial es la combinación de quimioterapia secuencial con antraciclinas y taxanos asociada a monobloqueo con trastuzumab (AC-TH)."
    - **Después:** "Para pacientes con cáncer de mama HER2+ estadio IIB (cT2 cN1), el estándar neoadyuvante disponible en recursos limitados es la combinación de quimioterapia secuencial con antraciclinas y taxanos asociada a monobloqueo con trastuzumab (AC-TH)."
  - **Campo:** `Opción B (explicación)`
    - **Antes:** "Sin embargo, pertuzumab no se encuentra disponible en la lista de recursos de recursos limitados con pago parcial."
    - **Después:** "Sin embargo, pertuzumab no se encuentra disponible en la lista de recursos de recursos limitados."
  - **Campo:** `Opción D (explicación)`
    - **Antes:** "T-DM1 no está disponible en recursos limitados con pago parcial y además no constituye un estándar aprobado en neoadyuvancia para cáncer de mama HER2+ operable de primera línea."
    - **Después:** "T-DM1 no está disponible en recursos limitados y además no constituye un estándar aprobado en neoadyuvancia para cáncer de mama HER2+ operable de primera línea."
  - **Campo:** `Opción E (explicación)`
    - **Antes:** "En el contexto de recursos limitados con pago parcial, pertuzumab no está disponible."
    - **Después:** "En el contexto de recursos limitados, pertuzumab no está disponible."

### [a81cb9d0] Selección de esquema no antracilínico con carboplatino vs AC-TH en hospital general de recursos intermedios
- **ID:** `a81cb9d0-0f4d-4a06-8ca2-9f7ef9930163`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (7 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial."
    - **Después:** "Contexto: recursos limitados."
  - **Campo:** `stem`
    - **Antes:** "¿Cuál es el esquema de tratamiento más recomendado para optimizar la supervivencia evitando la toxicidad de antraciclinas en recursos limitados con pago parcial?"
    - **Después:** "¿Cuál es el esquema de tratamiento más recomendado para optimizar la supervivencia evitando la toxicidad de antraciclinas en recursos limitados?"
  - **Campo:** `rationale`
    - **Antes:** "Para evitar la cardiotoxicidad demostrada en el análisis conjunto NSABP B-31 / NCCTG N9831 (hasta 4.1 % de insuficiencia cardíaca clínica severa o muerte cardíaca con esquemas basados en AC), el régimen sin antraciclinas TCH (docetaxel + carboplatino + trastuzumab) proporciona un estándar curativo sin comprometer la función ventricular, siendo plenamente ejecutable en hospitales generales de recursos limitados con pago parcial."
    - **Después:** "Para evitar la cardiotoxicidad demostrada en el análisis conjunto NSABP B-31 / NCCTG N9831 (hasta 4.1 % de insuficiencia cardíaca clínica severa o muerte cardíaca con esquemas basados en AC), el régimen sin antraciclinas TCH (docetaxel + carboplatino + trastuzumab) proporciona un estándar curativo sin comprometer la función ventricular, siendo plenamente ejecutable en hospitales generales de recursos limitados."
  - **Campo:** `Opción A (explicación)`
    - **Antes:** "Trastuzumab deruxtecan no está disponible en recursos limitados con pago parcial y no tiene indicación adyuvante en este escenario."
    - **Después:** "Trastuzumab deruxtecan no está disponible en recursos limitados y no tiene indicación adyuvante en este escenario."
  - **Campo:** `Opción C (explicación)`
    - **Antes:** "El esquema TCH (docetaxel, carboplatino y trastuzumab por 6 ciclos, seguido de trastuzumab hasta 1 año) está disponible en recursos limitados con pago parcial y ofrece una protección oncológica de alto nivel evitando la cardiotoxicidad miocárdica de las antraciclinas."
    - **Después:** "El esquema TCH (docetaxel, carboplatino y trastuzumab por 6 ciclos, seguido de trastuzumab hasta 1 año) está disponible en recursos limitados y ofrece una protección oncológica de alto nivel evitando la cardiotoxicidad miocárdica de las antraciclinas."
  - **Campo:** `Opción C (explicación)`
    - **Antes:** "En pacientes con riesgo metabólico y cardíaco en recursos limitados con pago parcial, TCH es la alternativa preferida."
    - **Después:** "En pacientes con riesgo metabólico y cardíaco en recursos limitados, TCH es la alternativa preferida."
  - **Campo:** `Opción D (explicación)`
    - **Antes:** "Pertuzumab no está disponible en recursos limitados con pago parcial según la estratificación hospitalaria de recursos de OncoTrainer."
    - **Después:** "Pertuzumab no está disponible en recursos limitados según la estratificación hospitalaria de recursos de OncoTrainer."

### [95e86994] HER2+ con receptores hormonales positivos y enfermedad residual
- **ID:** `95e86994-2e89-4112-ba25-763f63e791b9`
- **Tier actual:** Tier 2 (Recursos intermedios)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `vignette`
    - **Antes:** "Contexto: Recursos limitados con pago parcial; hay quimioterapia, hormonoterapia, trastuzumab y pruebas moleculares, pero no anticuerpos conjugados ni pertuzumab."
    - **Después:** "Contexto: recursos limitados; hay quimioterapia, hormonoterapia, trastuzumab y pruebas moleculares, pero no anticuerpos conjugados ni pertuzumab."

## 4. Categoría D · Piezas Publicadas en Tier 1 o Tier 3 que contienen menciones de entorno (123 piezas)

### [4b7ccae7] Tratamiento endocrino de primera línea en cáncer de mama metastásico RH+/HER2− en entorno de recursos limitados
- **ID:** `4b7ccae7-5624-424e-80c9-d9afe66686a4`
- **Tier actual:** Tier 3 (Recursos limitados)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `Opción B (explicación)`
    - **Antes:** "La combinación de un inhibidor de CDK4/6 (como ribociclib, abemaciclib o palbociclib) con hormonoterapia es el estándar de primera línea en Acceso completo (óptimo) y recursos limitados con pago parcial (intermedio)."
    - **Después:** "La combinación de un inhibidor de CDK4/6 (como ribociclib, abemaciclib o palbociclib) con hormonoterapia es el estándar de primera línea en recursos óptimos. Sin embargo, los inhibidores de CDK4/6 no están disponibles en recursos limitados, por lo que esta conducta no es factible en este entorno."

### [2932fa9c] Carcinoma triple negativo pT1a pN0 (0.4 cm): omisión de quimioterapia adyuvante
- **ID:** `2932fa9c-9dee-4f34-bc5e-6807840c8b18`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [a14f1a05] Manejo de toxicidad por trastuzumab deruxtecan: enfermedad pulmonar intersticial sintomática grado 2
- **ID:** `a14f1a05-7713-405c-a17c-b3beceb46ce1`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [e16bb07c] Recaída metastásica precoz durante trastuzumab adyuvante: indicación de trastuzumab deruxtecan
- **ID:** `e16bb07c-385c-4c44-a7ac-744a7ca04556`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [053ba350] Manejo adyuvante tras respuesta patológica no completa post-KEYNOTE-522 en paciente gBRCA silvestre
- **ID:** `053ba350-42b2-4343-817c-4d065a6119b6`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 3 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [d4a88e34] Pembrolizumab neoadyuvante: diarrea y colitis inmunomediada grado 3
- **ID:** `d4a88e34-86a7-47e9-b85f-a04703fa11cd`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [48597765] Selección de quimioterapia adyuvante en cáncer de mama triple negativo operado de entrada (pT1c pN0)
- **ID:** `48597765-7b5d-4ca2-896b-b38973a1001b`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [608c8323] Manejo de diarrea severa (Grado 3) asociada a abemaciclib adyuvante
- **ID:** `608c8323-866b-4db8-9066-7147a7e29334`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [081802fc] Segunda línea en cáncer de mama HER2+ metastásico tras progresión a taxano y doble bloqueo
- **ID:** `081802fc-01c2-4828-8f02-319e312771a1`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [83fcd365] Manejo de toxicidad por sacituzumab govitecan: neutropenia grado 4 y diarrea grado 3
- **ID:** `83fcd365-ea84-4198-b6b8-bda93904ee33`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [41707233] Triple negativo metastásico de novo con PD-L1 CPS ≥10: pembrolizumab combinado con quimioterapia
- **ID:** `41707233-8388-4095-8d46-3a45cff5c8c5`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [d156e345] Selección del régimen neoadyuvante sistémico en cáncer de mama triple negativo estadio II
- **ID:** `d156e345-a5c2-470f-87ac-308f2e485198`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 4 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [4afbdacf] HER2+ metastásico con metástasis cerebrales asintomáticas: actividad intracraneal de T-DXd (DESTINY-Breast12)
- **ID:** `4afbdacf-1e88-421c-bf5c-89ae03898f53`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [0af8ec53] Adulta mayor frágil con cáncer triple negativo metastásico: quimioterapia oral adaptada con capecitabina a dosis reducida
- **ID:** `0af8ec53-001a-4150-8d2d-efab46e18ca4`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [a0682446] Cáncer triple negativo estadio III: independencia de la expresión de PD-L1 en el esquema neoadyuvante
- **ID:** `a0682446-8780-4ee0-b13d-2cbbd6972056`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [a326f1c0] Manejo de cardiotoxicidad por trastuzumab: caída asintomática de la fracción de eyección ventricular
- **ID:** `a326f1c0-fc24-46d9-99d1-5dfdd7cb5bdf`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [d38eb2e1] Ajuste del esquema neoadyuvante KEYNOTE-522 en paciente con insuficiencia renal crónica leve-moderada
- **ID:** `d38eb2e1-e026-4ae0-b07b-3206631e7858`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 2 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [12ee9e13] Evaluación diagnóstica de PD-L1 en cáncer triple negativo metastásico: diferencias entre CPS (22C3) y células inmunes (SP142)
- **ID:** `12ee9e13-0109-4741-8602-2b7ba869a900`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [468ec426] Pembrolizumab más quimioterapia: manejo de neumonitis inmunomediada sintomática grado 2
- **ID:** `468ec426-d7d4-4e04-a45c-81217b5578c5`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [6a9e747e] Manejo adyuvante de cáncer de mama triple negativo residual post-neoadyuvancia en portadora de mutación germinal BRCA1
- **ID:** `6a9e747e-73cd-47f5-bde5-0a1d3a2433d4`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 3 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [0b29034b] Metástasis cerebrales sintomáticas en cáncer triple negativo: prioridad de radioterapia ablativa local (SRS) o neurocirugía
- **ID:** `0b29034b-ee86-48fb-bb70-7b4392fa879c`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [43d1e75a] Triple negativo metastásico con mutación en gBRCA1 y PD-L1 negativo: terapia dirigida con olaparib (OlympiAD)
- **ID:** `43d1e75a-5d19-451b-bdd4-d37b012fc173`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [963f2cf5] Segunda línea metastásica en cáncer triple negativo: prolongación masiva de supervivencia con sacituzumab govitecan (ASCENT)
- **ID:** `963f2cf5-2055-40fe-b01d-1b916032ed26`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [e044ac65] Recaída metastásica precoz durante pembrolizumab adyuvante: manejo de refractariedad inmune
- **ID:** `e044ac65-5f67-424a-85d9-e0f1949ce91b`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [b71805f3] Conducta adyuvante tras respuesta patológica completa (ypT0 ypN0) post-esquema KEYNOTE-522
- **ID:** `b71805f3-aa05-40f6-ac96-44851d14c9b8`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [de536ea7] Cáncer triple negativo metastásico con expresión HER2-low tras progresión a quimioterapia: opción de trastuzumab deruxtecan
- **ID:** `de536ea7-50b8-49ec-93f3-509dca94380a`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [faeb7fdf] Primera línea en cáncer de mama triple negativo metastásico con PD-L1 positivo
- **ID:** `faeb7fdf-f0b6-4248-8e85-92472ed1b4a8`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 3 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [19314906] Terapia dirigida de segunda línea en cáncer de mama metastásico RH+/HER2− con mutación germinal en BRCA2
- **ID:** `19314906-c8c5-4275-a64c-29f9ea047f27`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [9780368d] Desescalamiento adyuvante con paclitaxel semanal y trastuzumab en mujer de 72 años en recursos óptimos
- **ID:** `9780368d-b4e5-47a7-905d-2daf3f258b88`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [b15ace1b] Manejo de primera línea en cáncer de mama triple negativo metastásico con mutación germinal de BRCA1
- **ID:** `b15ace1b-9258-4fd6-80db-abe6e529b090`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [239b817f] Premenopáusica joven de alto riesgo tras quimioterapia: supresión ovárica más exemestano (SOFT/TEXT)
- **ID:** `239b817f-c4d5-43a3-8881-5dd11c1324e0`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [d170fbca] Manejo de primera línea en cáncer de mama triple negativo metastásico con mutación germinal BRCA1
- **ID:** `d170fbca-f739-4bb3-8361-47f0404a0b8f`
- **Tier actual:** Tier 3 (Recursos limitados)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [db051fc1] Premenopáusica con metástasis viscerales agresivas pero sin crisis visceral: CDK4/6 frente a poliquimioterapia (RIGHT Choice)
- **ID:** `db051fc1-54ff-4325-bc77-092bb612247d`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [ca2b9cdd] Tumor HER2+ pequeño sin ganglios (pT1b pN0): desescalamiento con paclitaxel semanal y trastuzumab (APT)
- **ID:** `ca2b9cdd-c06e-4266-858f-9de38793e2d4`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [0f93a0b7] Metastásico RH+/HER2− con mutación germinal en BRCA2: terapia dirigida con olaparib (OlympiAD)
- **ID:** `0f93a0b7-4875-449e-ab29-3d7e49f275cc`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [78780f08] Tratamiento de primera línea en cáncer de mama metastásico RH+/HER2− de novo
- **ID:** `78780f08-8e6d-4cb8-8b33-5b8cbde353e3`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 4 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [f3589da2] Cáncer metastásico RH+/HER2− con expresión HER2-low tras quimioterapia previa: trastuzumab deruxtecan
- **ID:** `f3589da2-a7a3-4ec6-ba1c-fc47a6d867aa`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [15953151] Tratamiento de segunda línea en cáncer de mama triple negativo metastásico
- **ID:** `15953151-d97a-4052-8ce1-4e162d4cd932`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 4 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [696593e2] Manejo adyuvante tras respuesta patológica completa en cáncer de mama triple negativo
- **ID:** `696593e2-7d97-4033-9c42-9e580af42e0e`
- **Tier actual:** Tier 3 (Recursos limitados)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `Opción A (explicación)`
    - **Antes:** "El esquema con pembrolizumab adyuvante (KEYNOTE-522) forma parte del estándar en entornos de recursos óptimos e intermedios (acceso completo y recursos limitados con pago parcial) cuando se administró pembrolizumab neoadyuvante."
    - **Después:** "El esquema con pembrolizumab adyuvante (KEYNOTE-522) forma parte del estándar en entornos de recursos óptimos e intermedios (recursos óptimos y recursos limitados) cuando se administró pembrolizumab neoadyuvante."

### [8119280f] Terapia dirigida de segunda línea en carcinoma metastásico RH+/HER2− con mutación en PIK3CA
- **ID:** `8119280f-a410-4229-a3b2-85f038f20171`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 4 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [7fe9202f] Manejo de tiroiditis inmunomediada de inicio temprano durante pembrolizumab neoadyuvante
- **ID:** `7fe9202f-e51a-465f-9610-6e510475873a`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [62b88d2a] Posmenopáusica con osteoporosis grave establecida: elección entre IA con protección ósea o tamoxifeno
- **ID:** `62b88d2a-adcb-4ec6-8770-5413ee6f2129`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [727019ec] Elección de neoadyuvancia en paciente HER2+ con disfunción ventricular izquierda limítrofe en recursos limitados
- **ID:** `727019ec-665e-4265-baca-3b34bac18b69`
- **Tier actual:** Tier 3 (Recursos limitados)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [43518fbf] HER2 equívoco (2+) en centro de recursos óptimos con laboratorio de citogenética molecular
- **ID:** `43518fbf-0d38-4650-b5d0-394d4b849b9b`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 3 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [58b64a99] Adulta mayor con cardiopatía isquémica previa y fracción de eyección limítrofe: selección de quimioterapia sin antraciclinas
- **ID:** `58b64a99-b2d2-48f4-aa4e-4a772c25a330`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [c687b56e] Manejo de toxicidad por ribociclib: prolongación del intervalo QTc en electrocardiograma de control
- **ID:** `c687b56e-866d-4d3a-ae71-d997a6256e3c`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [1a03ab96] Tratamiento de primera línea en paciente premenopáusica con cáncer de mama metastásico RH+/HER2−
- **ID:** `1a03ab96-91a8-40dc-b79b-8acb2bc687d9`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 3 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [449d24ea] Esquema de quimioterapia sin antraciclinas (TC) en paciente con cardiopatía isquémica previa (USOR 9735)
- **ID:** `449d24ea-7ed2-4745-a21a-ca7e317da639`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [b9c95871] Segunda línea metastásica tras CDK4/6 con mutación detectada en ESR1: tratamiento con elacestrant
- **ID:** `b9c95871-4642-4be9-b886-c10879aee605`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [77924162] Progresión a CDK4/6 con alteración en la vía AKT/PTEN: fulvestrant más capivasertib
- **ID:** `77924162-f46e-495c-a9e6-aaca56f3dbb7`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [1f3aefe6] Primera línea sistémica en paciente posmenopáusica con cáncer de mama metastásico RH+/HER2− en recursos limitados
- **ID:** `1f3aefe6-e610-4f8b-b93d-19d01b599c09`
- **Tier actual:** Tier 3 (Recursos limitados)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 3 ocurrencias
- **Oraciones Regla 2 (3 reescritas):**
  - **Campo:** `rationale`
    - **Antes:** "En contextos de recursos óptimos e intermedios (acceso completo y recursos limitados con pago parcial), la adición de un inhibidor de CDK4/6 a un inhibidor de aromatasa es el estándar de manejo."
    - **Después:** "En contextos de recursos óptimos e intermedios (recursos óptimos y recursos limitados), la adición de un inhibidor de CDK4/6 a un inhibidor de aromatasa es el estándar de manejo."
  - **Campo:** `Opción A (explicación)`
    - **Antes:** "Aunque la combinación de terapia endocrina con CDK4/6i es la conducta preferida en acceso completo y recursos limitados con pago parcial, en recursos limitados se debe recurrir a la monoterapia endocrina estándar."
    - **Después:** "Aunque la combinación de terapia endocrina con CDK4/6i es la conducta preferida en recursos óptimos y recursos limitados, en recursos limitados se debe recurrir a la monoterapia endocrina estándar."
  - **Campo:** `Opción E (explicación)`
    - **Antes:** "Aunque la combinación de un inhibidor de CDK4/6 como ribociclib con hormonoterapia representa el estándar de primera línea en entornos de recursos óptimos e intermedios (acceso completo y recursos limitados con pago parcial) según los resultados del estudio MONALEESA-2, los inhibidores de CDK4/6 no están disponibles en la lista de recursos esenciales de recursos limitados."
    - **Después:** "Aunque la combinación de un inhibidor de CDK4/6 como ribociclib con hormonoterapia representa el estándar de primera línea en entornos de recursos óptimos e intermedios (recursos óptimos y recursos limitados) según los resultados del estudio MONALEESA-2, los inhibidores de CDK4/6 no están disponibles en la lista de recursos esenciales de recursos limitados."

### [dd3df61e] Recaída temprana durante inhibidor de aromatasa adyuvante con mutación en PIK3CA: triplete con inavolisib
- **ID:** `dd3df61e-75be-4e77-b439-6b45dcc15495`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [687206f0] Segunda línea en cáncer de mama metastásico RH+/HER2− con mutación en ESR1
- **ID:** `687206f0-aa27-4731-9507-082829dac6f6`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 2 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [e19c95a7] Triplete con tucatinib, trastuzumab y capecitabina tras progresión a terapia anti-HER2 en acceso completo
- **ID:** `e19c95a7-5523-4a27-8ef0-97cbf446a609`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 4 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [8b63b2bf] Hormonoterapia adyuvante con supresión ovárica y exemestano en premenopáusica con afectación ganglionar
- **ID:** `8b63b2bf-9423-4b2e-9c53-bfbeaa798d14`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [aae727ce] Manejo de toxicidad metabólica: hiperglucemia grado 3 inducida por inhibidores de PI3K
- **ID:** `aae727ce-131d-4b5e-b3ca-7e3d936f8348`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [34c02a31] Progresión a inhibidor de aromatasa y CDK4/6: indicación de biopsia líquida (ctDNA) para mutaciones de ESR1
- **ID:** `34c02a31-86b1-45eb-90cf-eca37698d0f8`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [8d7a97b5] Metastásico RH+/HER2− politratado tras quimioterapia y endocrinoterapia: sacituzumab govitecan
- **ID:** `8d7a97b5-169a-4dea-b27f-70db36b45a89`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [7919ee64] Manejo de toxicidad por trastuzumab deruxtecan: detección de enfermedad pulmonar intersticial (EPI) grado 1 asintomática
- **ID:** `7919ee64-9f0a-432b-908a-8f04909d48fc`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [3ff207ea] Selección de conjugado anticuerpo-fármaco en cáncer de mama metastásico RH+/HER2-low
- **ID:** `3ff207ea-e5ea-4c02-9c7a-6de2306696ed`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 3 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [faedbd03] Metastásico RH+/HER2− de novo posmenopáusica: inhibidor de aromatasa más ribociclib con beneficio en OS
- **ID:** `faedbd03-4ffa-467d-9d66-50eca1fe9b86`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 2 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [94f31137] Segunda línea endocrina en cáncer de mama metastásico RH+/HER2− progresivo en recursos limitados
- **ID:** `94f31137-1d97-47a4-9a33-09f32318220e`
- **Tier actual:** Tier 3 (Recursos limitados)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 2 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [75cc7dba] Hormonoterapia adyuvante en premenopáusica de alto riesgo RH+/HER2- post-quimioterapia (recursos limitados)
- **ID:** `75cc7dba-cb90-4d0f-8948-789b366d7fb2`
- **Tier actual:** Tier 3 (Recursos limitados)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [e3451595] Primera línea sistémica en paciente premenopáusica con cáncer de mama metastásico RH+/HER2− en recursos limitados
- **ID:** `e3451595-ced0-463b-82a8-18bf8c60d539`
- **Tier actual:** Tier 3 (Recursos limitados)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 2 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `rationale`
    - **Antes:** "En entornos de recursos óptimos e intermedios (acceso completo y recursos limitados con pago parcial), la adición de un inhibidor de CDK4/6 es el estándar de primera línea (MONALEESA-7)."
    - **Después:** "En entornos de recursos óptimos e intermedios (recursos óptimos y recursos limitados), la adición de un inhibidor de CDK4/6 es el estándar de primera línea (MONALEESA-7)."

### [cfd063ef] Cáncer de Mama RH+/HER2- Temprano de Alto Riesgo en Paciente Premenopáusica: Adyuvancia con CDK4/6
- **ID:** `cfd063ef-e2cb-43fe-81f1-93daa649ea85`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 6 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [3deb1e1d] Terapia dirigida de segunda línea en enfermedad RH+/HER2− con alteración en la vía AKT
- **ID:** `3deb1e1d-e1bd-4ea8-a581-1a80efd4ffb3`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 3 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [d116f196] Disfunción ventricular asintomática por trastuzumab y reinicio tras normalización en recursos óptimos
- **ID:** `d116f196-e675-40c9-995a-0f1cee159fd2`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [1533e90d] HER2+ con ganglios positivos operada de entrada
- **ID:** `1533e90d-f7f3-405e-a562-161500b72776`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [20c68dbe] Posmenopáusica pT1c pN0 con Recurrence Score intermedio (RS 18): omisión de quimioterapia
- **ID:** `20c68dbe-7c07-4a48-ab66-1f903ad192ce`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [fa254f53] Manejo adyuvante de enfermedad residual de alto riesgo tras neoadyuvancia
- **ID:** `fa254f53-9ab8-4284-936f-7beb74c9b3f4`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 4 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [eb9bc1ce] Selección de hormonoterapia y protección ósea en posmenopáusica con osteopenia en hospital esencial (recursos limitados)
- **ID:** `eb9bc1ce-b229-4c29-a7f8-6408189c6422`
- **Tier actual:** Tier 3 (Recursos limitados)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [8898a18c] Carcinoma de mama HER2+ HR+ con alto riesgo de recaída post-adyuvancia
- **ID:** `8898a18c-0c42-4447-8aa2-991ed3c65993`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 2 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [359e7d12] Enfermedad residual en HER2+ con receptores hormonales positivos
- **ID:** `359e7d12-c60b-4374-beff-1f1190c410ed`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [a886547f] Adyuvancia en paciente de muy alto riesgo (5 ganglios positivos): abemaciclib 2 años (monarchE)
- **ID:** `a886547f-a106-4ba4-a340-bfc7cd4686f1`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [9c7773ec] Tumor con receptores de estrógeno muy bajos (RE 5%): manejo neoadyuvante tipo triple negativo (ASCO #2/#9)
- **ID:** `9c7773ec-0b98-4940-b6a6-27fd6a8d4e8b`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [e7f4d1c1] HER2+ operable estadio IIA: indicación de neoadyuvancia con doble bloqueo
- **ID:** `e7f4d1c1-5952-40bb-b17d-ddd1941d7e9e`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [b3af8e27] HER2+ con respuesta patológica completa
- **ID:** `b3af8e27-e485-4d51-b1e7-bd041c923ded`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [717ab4a0] Manejo adyuvante con abemaciclib en cáncer de mama RH+/HER2- de alto riesgo en premenopáusica
- **ID:** `717ab4a0-d9ca-4672-bdcf-80fab31a08fd`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [4a11f78a] Adición de ácido zoledrónico adyuvante en posmenopáusica con cáncer de mama RH+/HER2- y osteopenia
- **ID:** `4a11f78a-68b5-4889-a971-799edd26de27`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [79fabe9f] Manejo adyuvante con abemaciclib y supresión ovárica en cáncer de mama RH+/HER2- estadio IIIA premenopáusica
- **ID:** `79fabe9f-16e0-4f65-8d28-f85d9926908a`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 7 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [057d77e9] Caída de la FEVI durante el bloqueo anti-HER2 adyuvante
- **ID:** `057d77e9-f234-42b0-89eb-3ef2773df34e`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [134bf3dd] Selección de esquema neoadyuvante sin antraciclinas (TCHP) en paciente con FEVI limítrofe
- **ID:** `134bf3dd-5adf-48e2-ae0b-d0d04e0fe8e1`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [67689024] Premenopáusica de 44 años pT1c pN0 con RS 23: beneficio de quimioterapia y supresión ovárica
- **ID:** `67689024-ece7-485c-b28c-256e950befeb`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [03a1b2c1] Tercera línea metastásica tras progresión a T-DXd: triplete con tucatinib, trastuzumab y capecitabina
- **ID:** `03a1b2c1-5925-43c7-a81c-21d9623c057c`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [c9925ff2] Adyuvancia extendida con neratinib en paciente de alto riesgo con receptores hormonales fuertemente positivos
- **ID:** `c9925ff2-e24f-4a16-9b21-486b0b0292ab`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [b4764ce9] Selección de régimen adyuvante sin antraciclinas con doble bloqueo (TCHP) en paciente con riesgo cardíaco y ganglios positivos en recursos óptimos
- **ID:** `b4764ce9-c3e3-4f4a-9c31-bd55a80d3db5`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 4 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `Opción C (explicación)`
    - **Antes:** "TCH sin pertuzumab es la opción de elección en entornos de recursos limitados con pago parcial, pero en un sistema de acceso completo la presencia de ganglios positivos (pN1a) exige intensificar con pertuzumab según los datos de APHINITY."
    - **Después:** "TCH sin pertuzumab es la opción de elección en entornos de recursos limitados, pero en un sistema de recursos óptimos la presencia de ganglios positivos (pN1a) exige intensificar con pertuzumab según los datos de APHINITY."

### [fca0b05c] Cáncer HER2+ operado de entrada con ganglios positivos: adyuvancia con doble bloqueo en acceso completo
- **ID:** `fca0b05c-1e01-4eb5-8eb5-87b19df172bb`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [9f16271b] Respuesta patológica completa (pCR) tras TCHP neoadyuvante en paciente con ganglios positivos al diagnóstico
- **ID:** `9f16271b-3ec5-4928-9610-2d1536a0df06`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [aaa8e584] Cuarta línea HER2+ metastásica politratada: neratinib más capecitabina (NALA)
- **ID:** `aaa8e584-0c5d-4e25-86a6-97ccf98c2799`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [58259834] Optimización de vía de administración: uso de trastuzumab subcutáneo de dosis fija
- **ID:** `58259834-8da0-445b-a7f1-015f976ce7ce`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [aa7b666b] Manejo adyuvante de enfermedad residual invasiva post-neoadyuvancia en cáncer de mama HER2+ en recursos limitados
- **ID:** `aa7b666b-41d5-4c47-a9dc-d92fbc3f0443`
- **Tier actual:** Tier 3 (Recursos limitados)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 3 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [f0279879] Recaída metastásica tardía: conversión de HER2 negativo a HER2 positivo en la re-biopsia tisular
- **ID:** `f0279879-aed0-418c-a99c-02e95e2b20cf`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [045ab04d] Tratamiento neoadyuvante en cáncer de mama HER2+ estadio IIB
- **ID:** `045ab04d-3916-4bd1-9c2d-c0b71a88d897`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 3 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [e60271bb] Manejo de metástasis cerebrales activas en cáncer de mama HER2+ avanzado
- **ID:** `e60271bb-4a88-4ed5-b98d-44a47e0e5ea7`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 2 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [7cfa4fe6] Adulta mayor frágil con cáncer HER2+ metastásico: régimen desescalado con doble bloqueo y taxano semanal adaptado
- **ID:** `7cfa4fe6-28e8-4286-aa18-f959e9aecec0`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [8776b407] Selección de quimioterapia adyuvante sin antraciclinas en cáncer de mama RH+/HER2− con comorbilidad cardíaca
- **ID:** `8776b407-5be5-4f72-9ac1-8284776d32be`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [9f8f2afa] Ribociclib adyuvante en cáncer de mama RH+/HER2− estadio II de alto riesgo en posmenopáusica
- **ID:** `9f8f2afa-0eed-4503-b813-f4b53d9b755b`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [e2b37c1e] Segunda línea HER2+ metastásica: superioridad categórica de trastuzumab deruxtecan sobre T-DM1
- **ID:** `e2b37c1e-664e-41ac-b458-2170564eb427`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [8f5721bf] Primera línea en adenocarcinoma mamario HER2+ metastásico de novo
- **ID:** `8f5721bf-f5c7-480e-8a8a-005778adce13`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 3 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [1550506f] Metástasis cerebrales activas por cáncer HER2+: beneficio del triplete con tucatinib (HER2CLIMB)
- **ID:** `1550506f-a5e2-44ea-8b7e-3c8989acb88f`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [e1ea6d87] Manejo de segunda línea tras progresión a primera línea anti-HER2 en recursos limitados
- **ID:** `e1ea6d87-74af-47dc-a393-e8da7643fd7e`
- **Tier actual:** Tier 3 (Recursos limitados)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 2 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `Opción B (explicación)`
    - **Antes:** "Lapatinib no está disponible en la canasta básica de recursos limitados; requiere al menos recursos limitados con pago parcial."
    - **Después:** "Lapatinib no está disponible en la canasta básica de recursos limitados; no está disponible en recursos limitados (es una opción en recursos óptimos)."

### [46a7bfe7] HER2+ metastásico de novo: primera línea con docetaxel, trastuzumab y pertuzumab
- **ID:** `46a7bfe7-d35b-414a-9bbc-dbced49cadd1`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [eb483bc1] Enfermedad residual invasiva posneoadyuvancia (ypT1b ypN0): estándar con T-DM1 en acceso completo
- **ID:** `eb483bc1-2968-4ce4-9c3d-de1b10481ec4`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [f352b080] Tercera línea en cáncer de mama HER2+ avanzado tras exposición a taxano, doble bloqueo y T-DXd
- **ID:** `f352b080-cd19-4489-ad45-fd7c3e5fc4d0`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [cf5b8b2c] Cáncer de mama metastásico RH+/HER2− refractario a terapia endocrina en recursos restringidos
- **ID:** `cf5b8b2c-c562-4b05-9173-54f565034a8e`
- **Tier actual:** Tier 3 (Recursos limitados)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 2 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [3d0ce28c] Segunda línea de quimioterapia en cáncer de mama triple negativo metastásico en recursos limitados
- **ID:** `3d0ce28c-dd98-485e-9da6-008436012a9f`
- **Tier actual:** Tier 3 (Recursos limitados)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 3 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `Opción B (explicación)`
    - **Antes:** "Eribulina no está disponible en el entorno de recursos limitados; requiere al menos recursos limitados con pago parcial o acceso completo."
    - **Después:** "Eribulina no está disponible en el entorno de recursos limitados; no está disponible en recursos limitados (es una opción en recursos óptimos)."

### [779d491a] Toxicidad esperable con el doble bloqueo adyuvante
- **ID:** `779d491a-30e9-4046-9a18-8452d7aeb63b`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [bf8c0603] Mantenimiento en cáncer metastásico doble positivo (RH+/HER2+): adición de hormonoterapia tras suspender el taxano
- **ID:** `bf8c0603-5791-4e00-8f51-ea0ecfee647f`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [a6b80bd0] Manejo de tercera línea en cáncer de mama triple negativo metastásico pretratado en recursos limitados
- **ID:** `a6b80bd0-1912-4810-8cd4-403d6317be3b`
- **Tier actual:** Tier 3 (Recursos limitados)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 3 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [9db81ad7] Manejo adyuvante sistémico de enfermedad residual invasiva de alto riesgo tras neoadyuvancia
- **ID:** `9db81ad7-cfa9-4290-b45b-e466bcca315e`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 3 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [479c64e5] Manejo de metástasis cerebrales en HER2+ avanzado (recursos limitados)
- **ID:** `479c64e5-7bed-495b-ace5-ee02d0a8b6be`
- **Tier actual:** Tier 3 (Recursos limitados)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [3404ad0a] Manejo de toxicidad pulmonar severa por Trastuzumab Deruxtecan en cáncer HER2+
- **ID:** `3404ad0a-7c7b-4c97-8e42-5f94d1eda035`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [9af3d793] Decisión terapéutica inicial en cáncer de mama HER2+ temprano cT1b N0 en recursos limitados
- **ID:** `9af3d793-b3f5-4fc9-ac5a-4c2f4f76f146`
- **Tier actual:** Tier 3 (Recursos limitados)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [8e262793] HER2+ pequeño con ganglios negativos: ¿doble bloqueo?
- **ID:** `8e262793-0713-41ef-8f9b-a0fb5b469e8b`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [81753955] Manejo endocrino adyuvante de consolidación en cáncer de mama HR+/HER2+ de alto riesgo en recursos limitados
- **ID:** `81753955-6e56-498e-8156-9f7250793720`
- **Tier actual:** Tier 3 (Recursos limitados)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 2 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [0f1e5469] Selección de terapia adyuvante en enfermedad residual invasiva de NO alto riesgo tras neoadyuvancia
- **ID:** `0f1e5469-ec28-4e28-9a94-6e95a9350a5d`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 2 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [58a15899] Selección de tratamiento neoadyuvante en carcinoma HER2+ estadio IIB en entorno de recursos limitados
- **ID:** `58a15899-5112-4785-bcb0-8ef5441237f7`
- **Tier actual:** Tier 3 (Recursos limitados)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [b7dc2c75] HER2+ con enfermedad residual invasiva tras neoadyuvancia
- **ID:** `b7dc2c75-a4e7-479c-bed3-e34f47054e54`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [e596db2e] Selección de neoadyuvancia libre de antraciclinas en carcinoma de mama HER2+ con FEVI limítrofe
- **ID:** `e596db2e-c42c-480e-bba4-230d07798161`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 4 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [ed5acff6] Continuación de trastuzumab más allá de la progresión con capecitabina en cáncer de mama HER2+ metastásico en recursos limitados
- **ID:** `ed5acff6-74de-4034-995a-19e6fbdeb765`
- **Tier actual:** Tier 3 (Recursos limitados)
- **Entorno destino:** Recursos limitados (Tier 3)
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `Opción B (explicación)`
    - **Antes:** "En la canasta básica de recursos limitados, el inhibidor de tirosina quinasa lapatinib no se encuentra disponible; su indicación requiere al menos un entorno de recursos limitados con pago parcial."
    - **Después:** "En la canasta básica de recursos limitados, el inhibidor de tirosina quinasa lapatinib no se encuentra disponible; su indicación no está disponible en recursos limitados (es una opción en recursos óptimos)."

### [698c8c8c] Selección de neoadyuvancia de doble bloqueo anti-HER2 en estadio IIB
- **ID:** `698c8c8c-97ef-4bd4-8afa-6e3aed5849c9`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 2 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [d83890a2] Manejo de diarrea y transaminitis grado 2 asociadas al régimen con tucatinib en acceso completo
- **ID:** `d83890a2-7c7b-4aa2-883b-d97291a2dedb`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 2 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

### [8a746a67] Hepatotoxicidad y diarrea grado 2 por tucatinib: conducta y algoritmo de ajuste posológico en acceso completo
- **ID:** `8a746a67-0f6a-4191-822c-cf14ba3303f1`
- **Tier actual:** Tier 1 (Recursos óptimos)
- **Entorno destino:** Recursos óptimos (Tier 1)
- **Regla 1 (sustituciones directas):** 2 ocurrencias
- **Oraciones Regla 2:** 0 oraciones (no requiere reescritura manual).

## 5. Nodos del Algoritmo Clínico (her2-temprano · 13 nodos)

### [Nodo 1 (a1000001...0001)] Biopsia Mamaria y Estadificación: HER2+ (IHC 3+ o ISH+)
- **Tiers actuales:** `[1, 2, 3]`
- **Tiers destino:** `[1, 3] (Recursos óptimos y limitados)`
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2:** 0 oraciones.

### [Nodo 2 (a1000001...0002)] ¿Estadio clínico inicial ≥ cT2 (≥ 2.0 cm) o cN+ axilar?
- **Tiers actuales:** `[1, 2, 3]`
- **Tiers destino:** `[1, 3] (Recursos óptimos y limitados)`
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2:** 0 oraciones.

### [Nodo 3 (a1000001...0003)] Cirugía Primaria de Entrada (Lumpectomía/Mastectomía + BSGC)
- **Tiers actuales:** `[1, 2, 3]`
- **Tiers destino:** `[1, 3] (Recursos óptimos y limitados)`
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2:** 0 oraciones.

### [Nodo 4 (a1000001...0004)] Paclitaxel Semanal + Trastuzumab × 12 sem -> Trastuzumab hasta 1 año
- **Tiers actuales:** `[1, 2, 3]`
- **Tiers destino:** `[1, 3] (Recursos óptimos y limitados)`
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2:** 0 oraciones.

### [Nodo 5 (a1000001...0011)] Considerar Trastuzumab ± Paclitaxel o Seguimiento Clínico Exclusivo
- **Tiers actuales:** `[1, 2, 3]`
- **Tiers destino:** `[1, 3] (Recursos óptimos y limitados)`
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2:** 0 oraciones.

### [Nodo 6 (a1000001...0012)] Quimioterapia Adyuvante (AC-TH o TCH) + Trastuzumab hasta 1 Año
- **Tiers actuales:** `[1, 2, 3]`
- **Tiers destino:** `[1, 3] (Recursos óptimos y limitados)`
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `tier_note`
    - **Antes:** "En Recursos limitados con pago parcial o limitados: Pertuzumab no está disponible; continuar con Trastuzumab en monoterapia."
    - **Después:** "en recursos limitados: Pertuzumab no está disponible; continuar con Trastuzumab en monoterapia."

### [Nodo 7 (a1000001...0005)] Quimioterapia Sistémica + Doble Bloqueo Anti-HER2 (TCHP × 6 ciclos)
- **Tiers actuales:** `[1, 2, 3]`
- **Tiers destino:** `[1, 3] (Recursos óptimos y limitados)`
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `tier_note`
    - **Antes:** "En Recursos limitados con pago parcial o limitados: Pertuzumab no está disponible."
    - **Después:** "en recursos limitados: Pertuzumab no está disponible."

### [Nodo 8 (a1000001...0006)] ¿Respuesta Patológica Completa (pCR: ypT0/is ypN0)?
- **Tiers actuales:** `[1, 2, 3]`
- **Tiers destino:** `[1, 3] (Recursos óptimos y limitados)`
- **Regla 1 (sustituciones directas):** 0 ocurrencias
- **Oraciones Regla 2:** 0 oraciones.

### [Nodo 9 (a1000001...0007)] Completar Trastuzumab ± Pertuzumab Adyuvante hasta 1 Año
- **Tiers actuales:** `[1, 2, 3]`
- **Tiers destino:** `[1, 3] (Recursos óptimos y limitados)`
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `tier_note`
    - **Antes:** "En cN0 o en Recursos limitados con pago parcial o limitados: Trastuzumab biosimilar en monoterapia."
    - **Después:** "En cN0 o en recursos limitados: Trastuzumab biosimilar en monoterapia."

### [Nodo 10 (a1000001...0009)] ¿Residual Invasivo de Alto Riesgo (ypN+ o inoperable inicial cT4 / cN2-3)?
- **Tiers actuales:** `[1, 2, 3]`
- **Tiers destino:** `[1, 3] (Recursos óptimos y limitados)`
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones.

### [Nodo 11 (a1000001...0010)] Trastuzumab Deruxtecan (T-DXd) 5.4 mg/kg IV cada 3 semanas × 14 ciclos
- **Tiers actuales:** `[1, 2, 3]`
- **Tiers destino:** `[1, 3] (Recursos óptimos y limitados)`
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `tier_note`
    - **Antes:** "En Recursos limitados con pago parcial o limitados: Los anticuerpos conjugados no están disponibles; continuar Trastuzumab (biosimilar) en monoterapia hasta completar 1 año como mejor alternativa disponible (no equivale a T-DXd)."
    - **Después:** "en recursos limitados: Los anticuerpos conjugados no están disponibles; continuar Trastuzumab (biosimilar) en monoterapia hasta completar 1 año como mejor alternativa disponible (no equivale a T-DXd)."

### [Nodo 12 (a1000001...0008)] Trastuzumab Emtansina (T-DM1) 3.6 mg/kg IV cada 3 semanas × 14 ciclos
- **Tiers actuales:** `[1, 2, 3]`
- **Tiers destino:** `[1, 3] (Recursos óptimos y limitados)`
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `tier_note`
    - **Antes:** "En Recursos limitados con pago parcial o limitados: T-DM1 no está disponible; continuar Trastuzumab en monoterapia hasta completar 1 año como mejor alternativa disponible (no equivale a T-DM1)."
    - **Después:** "en recursos limitados: T-DM1 no está disponible; continuar Trastuzumab en monoterapia hasta completar 1 año como mejor alternativa disponible (no equivale a T-DM1)."

### [Nodo 13 (a1000001...0013)] Terapia Endocrina Adyuvante (5–10 años) si RE/RP+ ± Neratinib
- **Tiers actuales:** `[1, 2, 3]`
- **Tiers destino:** `[1, 3] (Recursos óptimos y limitados)`
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `tier_note`
    - **Antes:** "En Recursos limitados con pago parcial o limitados: neratinib no está disponible; optimizar hormonoterapia estándar."
    - **Después:** "en recursos limitados: neratinib no está disponible; optimizar hormonoterapia estándar."

## 6. Flashcards Afectadas (2 piezas)

### [4d3edeb3] ¿Cuál es el cambio de práctica clínica derivado del ensayo APHINITY?
- **ID:** `4d3edeb3-bf2b-4a5d-a57f-f334fea58432`
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `detail`
    - **Antes:** "No se recomienda adicionar pertuzumab en adyuvancia en enfermedad con ganglios negativos ni en Tier 2 o Tier 3 donde no está disponible."
    - **Después:** "No se recomienda adicionar pertuzumab en adyuvancia en enfermedad con ganglios negativos ni en recursos limitados donde no está disponible."

### [ee4a9be0] ¿Cuál es el valor y cambio de práctica derivado del ensayo PERSEPHONE en sistemas de salud?
- **ID:** `ee4a9be0-b24e-4361-a0c6-70b37cc2dcb5`
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones.

## 7. Capítulos de Ruta Afectados (2 piezas)

### [4c91ac67] Doble bloqueo sinérgico: Pertuzumab y trastuzumab en enfermedad ganglionar positiva (APHINITY)
- **ID:** `4c91ac67-4b78-41ee-963c-f5bb973a593d`
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2:** 0 oraciones.

### [b6797d9e] Terapia posneoadyuvante guiada por respuesta patológica: El salto de KATHERINE y el algoritmo por recursos
- **ID:** `b6797d9e-1ed8-4811-ad6f-2ce4e98a19ce`
- **Regla 1 (sustituciones directas):** 1 ocurrencias
- **Oraciones Regla 2 (1 reescritas):**
  - **Campo:** `narrative`
    - **Antes:** "- recursos limitados con pago parcial (Intermedio): Si no se dispone de conjugados anticuerpo-fármaco (ADC), se completa el año de tratamiento con trastuzumab en monoterapia."
    - **Después:** "- recursos óptimos: Si no se dispone de conjugados anticuerpo-fármaco (ADC), se completa el año de tratamiento con trastuzumab en monoterapia."

