# Lote de Revisión Clínica (Piezas Reparadas) · Cáncer de mama HER2+ temprano
- **Escenario:** `her2-temprano`
- **Fecha:** 2026-10-31
- **Piezas:** 7 (reparadas / regenerada Tier 2)
- **Destinatario:** Coordinador Clínico IA (Claude)

---

## 1. [CASO CLÍNICO] HER2+ operable estadio IIA en centro con recursos limitados: neoadyuvancia con trastuzumab IV · ID corto: `e5e8b4df`
- **ID completo:** `e5e8b4df-8f36-4310-bfa7-f21d0805ed8e`
- **Tier:** 3 · **Dificultad:** 2 · **Competencia:** `treatment_selection`
- **Versión:** 1 · **Estado:** `auto_verified`
- **Guía clínica de referencia:** ESMO Early Breast Cancer CPG 2024: Sec 4.1; NCCN v4.2026: BINV-11
- **Ensayos vinculados:** BCIRG-006 (85421185)

### Viñeta clínica
Mujer de 50 años premenopáusica consulta en un hospital provincial con carcinoma ductal invasivo de mama izquierda de 2.8 cm y axila clínicamente negativa (cT2 cN0 M0). La biopsia confirma grado 2, receptores de estrógeno 70 %, receptores de progesterona 60 %, Ki-67 25 % y HER2 positivo (IHC 3+). El centro no dispone de pertuzumab ni formulación subcutánea de trastuzumab, pero cuenta con quimioterapia estándar y biosimilar de trastuzumab intravenoso de la lista de medicamentos esenciales de la OMS. Contexto: recursos restringidos [Tier 3].

### Pregunta
**¿Cuál es la mejor conducta terapéutica inicial alcanzable en este centro?**

### Opciones
- **A** : Trastuzumab subcutáneo de dosis fija en monoterapia sin quimioterapia.
  - *Pista:* Formulación y monoterapia biológica
  - *Explicación:* Incorrecta. El trastuzumab subcutáneo no está disponible en Tier 3 y los anticuerpos monoclonales anti-HER2 nunca deben administrarse sin quimioterapia concomitante en la neoadyuvancia.
- **B** : Cirugía de entrada con vaciamiento axilar radical de niveles I a III sin tratamiento neoadyuvante.
  - *Pista:* Linfadenectomía innecesaria de entrada
  - *Explicación:* Incorrecta. El vaciamiento axilar radical no está indicado de entrada en axila clínicamente negativa y priva de la oportunidad de neoadyuvancia.
- **C** **(CORRECTA)**: Quimioterapia neoadyuvante con esquema AC seguido de docetaxel más trastuzumab intravenoso (AC-TH) por 6 ciclos.
  - *Pista:* Esquema estándar con monoterapia anti-HER2
  - *Explicación:* Correcta. En Tier 3, donde no se dispone de pertuzumab, el estándar respaldado por ensayos pivotales como BCIRG-006 es la quimioterapia con antraciclinas y taxanos asociada a trastuzumab intravenoso (AC-TH) o TCH. Esto permite reducir el tamaño tumoral y evaluar la respuesta antes de la cirugía.
- **D** : Tamoxifeno neoadyuvante exclusivo por 6 meses para evaluar respuesta endocrina.
  - *Pista:* Hormonoterapia en HER2+
  - *Explicación:* Incorrecta. Los tumores HER2 positivos presentan menor tasa de respuesta a la hormonoterapia exclusiva neoadyuvante y requieren quimioterapia con terapia anti-HER2.
- **E** : Remitir a compra privada de pertuzumab y posponer el inicio del tratamiento oncológico hasta conseguir fondos.
  - *Pista:* Retraso terapéutico en recursos limitados
  - *Explicación:* Incorrecta. Posponer el inicio del tratamiento con intención curativa en un tumor de rápida proliferación para buscar fármacos fuera de cobertura hospitalaria compromete el pronóstico oncológico. La quimioterapia con trastuzumab es sumamente eficaz.

### Justificación
En entornos con recursos limitados (Tier 3), la neoadyuvancia en tumores HER2+ ≥2 cm debe administrarse con quimioterapia basada en taxanos y trastuzumab intravenoso (biosimilar de la lista OMS). En el ensayo BCIRG-006, la adición de trastuzumab a la quimioterapia redujo significativamente el riesgo de recurrencia (DFS a 5 años del 84 % con AC-TH vs 75 % con AC-T; p < 0.001).

---

## 2. [CASO CLÍNICO] Esquema neoadyuvante sin antraciclinas TCH en centro de recursos intermedios · ID corto: `86d96d77`
- **ID completo:** `86d96d77-b418-4b28-93fa-f9f504a7ff6e`
- **Tier:** 2 · **Dificultad:** 2 · **Competencia:** `treatment_selection`
- **Versión:** 1 · **Estado:** `auto_verified`
- **Guía clínica de referencia:** ESMO Early Breast Cancer CPG 2024: Sec 4.1.2; NCCN v4.2026: BINV-K
- **Ensayos vinculados:** BCIRG-006 (85421185)

### Viñeta clínica
Mujer de 62 años posmenopáusica con diabetes mellitus tipo 2 y obesidad consulta por adenocarcinoma ductal infiltrante de mama izquierda de 3.5 cm con adenopatía axilar móvil (cT2 cN1 M0). Biopsia: RE 80 %, RP 70 %, HER2 3+, Ki-67 30 %. Ecocardiograma informa FEVI 53 %. El centro dispone de quimioterapia estándar, carboplatino y trastuzumab IV y subcutáneo, pero no cuenta con pertuzumab en su vademécum. Contexto: recursos intermedios [Tier 2].

### Pregunta
**¿Cuál es el régimen neoadyuvante más seguro y eficaz para esta paciente?**

### Opciones
- **A** : Iniciar hormonoterapia neoadyuvante con letrozol en monoterapia.
  - *Pista:* Terapia endocrina exclusiva en HER2+
  - *Explicación:* Incorrecta. La presencia de sobreexpresión de HER2 en tumores luminales B condiciona una respuesta subóptima a la hormonoterapia exclusiva neoadyuvante.
- **B** : Doxorrubicina + ciclofosfamida seguido de paclitaxel semanal (AC-T) sin trastuzumab para no arriesgar la función cardíaca.
  - *Pista:* Omisión injustificada de terapia anti-HER2
  - *Explicación:* Incorrecta. Omitir trastuzumab en un tumor HER2+ compromete gravemente la supervivencia libre de enfermedad y supervivencia global (BCIRG-006).
- **C** **(CORRECTA)**: Docetaxel + carboplatino + trastuzumab (esquema TCH) por 6 ciclos cada 3 semanas.
  - *Pista:* Esquema BCIRG-006 sin antraciclina
  - *Explicación:* Correcta. En Tier 2, en ausencia de pertuzumab y con una FEVI limítrofe del 53 %, el esquema TCH (docetaxel + carboplatino + trastuzumab) validado en BCIRG-006 ofrece un control oncológico equiparable a los esquemas con antraciclinas con menor riesgo de insuficiencia cardíaca.
- **D** : Trastuzumab emtansina (T-DM1) adyuvante de entrada antes de operar.
  - *Pista:* ADC en neoadyuvancia
  - *Explicación:* Incorrecta. T-DM1 no está aprobado en neoadyuvancia ni disponible en Tier 2.
- **E** : Prescribir pertuzumab por vía subcutánea de forma compasiva.
  - *Pista:* Fármaco fuera de cobertura Tier 2
  - *Explicación:* Incorrecta. Pertuzumab no está disponible en Tier 2 según las especificaciones asistenciales aprobadas.

### Justificación
El ensayo BCIRG-006 demostró que el régimen sin antraciclinas TCH (docetaxel, carboplatino y trastuzumab) proporciona una SLE a 5 años 81 % con TCH, 84 % con AC seguido de docetaxel y trastuzumab, 75 % con AC seguido de docetaxel; más insuficiencia y disfunción cardíaca con el esquema con antraciclina.

---

## 3. [CASO CLÍNICO] Respuesta patológica completa (pCR) tras TCHP neoadyuvante en paciente con ganglios positivos al diagnóstico · ID corto: `7346c7d7`
- **ID completo:** `7346c7d7-e097-4aa6-b514-6883d97adff2`
- **Tier:** 1 · **Dificultad:** 2 · **Competencia:** `treatment_selection`
- **Versión:** 1 · **Estado:** `auto_verified`
- **Guía clínica de referencia:** NCCN Guidelines v4.2026: BINV-12; ESMO Early Breast Cancer 2024: Sec 4.2
- **Ensayos vinculados:** APHINITY (a1020110), KATHERINE (926ca797)

### Viñeta clínica
Mujer de 49 años premenopáusica completó 6 ciclos de TCHP neoadyuvante por carcinoma de mama ductal infiltrante de 3.5 cm con ganglios positivos axilares (cT2 cN1 M0, RE 0 %, RP 0 %, HER2 3+). Se realiza cirugía conservadora y biopsia de ganglio centinela que confirman respuesta patológica completa en mama y axila: ypT0 ypN0 (0/3 ganglios). FEVI posquirúrgica es del 62 %. Contexto: recursos óptimos [Tier 1].

### Pregunta
**¿Cuál es el tratamiento sistémico adyuvante más apropiado para completar el año de terapia anti-HER2?**

### Opciones
- **A** : Iniciar capecitabina adyuvante por 8 ciclos.
  - *Pista:* Capecitabina adyuvante en HER2+
  - *Explicación:* Incorrecta. La capecitabina adyuvante es un estándar en enfermedad residual triple negativa (CREATE-X), no en HER2+ con respuesta completa.
- **B** : Suspender todo tratamiento anti-HER2 adicional al haber alcanzado respuesta patológica completa.
  - *Pista:* Omisión de completar el año estándar
  - *Explicación:* Incorrecta. El ensayo HERA y los consensos internacionales establecen que la duración estándar curativa del bloqueo anti-HER2 es de 12 meses; suspender precozmente incrementa las recaídas.
- **C** : Cambiar a trastuzumab emtansina (T-DM1) por 14 ciclos para consolidar el pronóstico.
  - *Pista:* T-DM1 en respuesta patológica completa
  - *Explicación:* Incorrecta. En el ensayo KATHERINE, T-DM1 demostró beneficio exclusivamente en pacientes con enfermedad residual invasiva (no pCR); en pacientes con pCR no aporta beneficio y genera toxicidad innecesaria.
- **D** : Iniciar hormonoterapia con tamoxifeno por 5 años.
  - *Pista:* Hormonoterapia en tumor RH negativo
  - *Explicación:* Incorrecta. El tumor es triple negativo para receptores hormonales (RE 0 %, RP 0 %).
- **E** **(CORRECTA)**: Continuar doble bloqueo anti-HER2 con trastuzumab y pertuzumab intravenoso o subcutáneo hasta completar 1 año de tratamiento total.
  - *Pista:* Completar doble bloqueo tras ganglios positivos iniciales
  - *Explicación:* Correcta. En pacientes con ganglios axilares positivos al diagnóstico (cN1) que alcanzan respuesta patológica completa (ypT0 ypN0) tras neoadyuvancia con pertuzumab y trastuzumab, el estándar respaldado por APHINITY y las guías NCCN/ESMO consiste en completar 1 año de doble bloqueo anti-HER2.

### Justificación
Las pacientes con cáncer de mama HER2+ y afectación ganglionar inicial que alcanzan respuesta patológica completa (ypT0 ypN0) tras neoadyuvancia deben completar 1 año de bloqueo anti-HER2 con trastuzumab y pertuzumab. En APHINITY, la adición de pertuzumab a trastuzumab redujo significativamente la recurrencia invasiva en pacientes con ganglios positivos (HR 0.77; IC 95 % 0.62–0.96). En ausencia de tumor residual invasivo, T-DM1 no está indicado.

---

## 4. [CASO CLÍNICO] Residual invasivo de alto riesgo en Tier 2 sin disponibilidad de conjugados de anticuerpo · ID corto: `5bc3af83`
- **ID completo:** `5bc3af83-a064-4ca3-b1a4-a8a49bdebf6f`
- **Tier:** 2 · **Dificultad:** 2 · **Competencia:** `treatment_selection`
- **Versión:** 1 · **Estado:** `auto_verified`
- **Guía clínica de referencia:** ESMO Early Breast Cancer CPG 2024: Sec 4.2; NCCN v4.2026: BINV-12
- **Ensayos vinculados:** HannaH (af778a27), KATHERINE (926ca797)

### Viñeta clínica
Mujer de 42 años premenopáusica diagnosticada de cáncer de mama cT3 cN1 M0 (RE 0 %, RP 0 %, HER2 3+) tratada con AC-TH neoadyuvante. La cirugía posneoadyuvante informa persistencia de enfermedad residual ypT2 ypN1a (2 de 4 ganglios positivos). En el hospital de nivel intermedio no se dispone de conjugados de anticuerpo y fármaco (ni T-DXd ni T-DM1), pero se cuenta con trastuzumab IV y subcutáneo. Contexto: recursos intermedios [Tier 2].

### Pregunta
**¿Cuál es la conducta terapéutica adyuvante adecuada?**

### Opciones
- **A** : Iniciar supresión ovárica exclusiva sin terapia anti-HER2.
  - *Pista:* Hormonoterapia en tumor RH 0%
  - *Explicación:* Incorrecta. El tumor es completamente negativo para receptores de estrógeno y progesterona.
- **B** **(CORRECTA)**: Completar 1 año total de tratamiento adyuvante con trastuzumab (intravenoso o subcutáneo de dosis fija 600 mg cada 3 semanas).
  - *Pista:* Estándar alcanzable en Tier 2
  - *Explicación:* Correcta. En Tier 2, donde no están disponibles los anticuerpos conjugados como T-DM1 o T-DXd, la conducta de elección consiste en completar 12 meses de bloqueo con trastuzumab (IV o formulación subcutánea demostrada no inferior en HannaH), asociando radioterapia locorregional.
- **C** : Administrar neratinib en monoterapia de entrada.
  - *Pista:* Neratinib sin indicación en Tier 2
  - *Explicación:* Incorrecta. Neratinib no está disponible en Tier 2 y se administra solo tras completar 1 año de trastuzumab en tumores RH+.
- **D** : Administrar quimioterapia con carboplatino y paclitaxel por 6 ciclos adicionales antes de continuar trastuzumab.
  - *Pista:* Re-quimioterapia no validada
  - *Explicación:* Incorrecta. Reiniciar quimioterapia convencional empírica tras cirugía sin evidencia de beneficio incrementa la toxicidad sin mejorar la supervivencia.
- **E** : Derivar a cuidados paliativos exclusivos por considerar la enfermedad residual como refractaria e incurable.
  - *Pista:* Desestimación de intención curativa
  - *Explicación:* Incorrecta. La enfermedad residual posneoadyuvante conserva clara intención curativa y requiere completar el tratamiento adyuvante.

### Justificación
En entornos donde los anticuerpos conjugados no están disponibles (Tier 2), completar 1 año de trastuzumab (vía intravenosa o subcutánea, demostrada equivalente en el ensayo HannaH con pCR de 40.7 % en ambos brazos) es la conducta estándar curativa de referencia según los ensayos HERA y KATHERINE.

---

## 5. [CASO CLÍNICO] Tumor HER2+ pT1c pN0 en paciente adulta mayor en Tier 3: desescalamiento con APT · ID corto: `df937f01`
- **ID completo:** `df937f01-3a19-4369-a4c6-bc6298e674ba`
- **Tier:** 3 · **Dificultad:** 1 · **Competencia:** `treatment_selection`
- **Versión:** 1 · **Estado:** `auto_verified`
- **Guía clínica de referencia:** ESMO Early Breast Cancer CPG 2024: Sec 4.2.1; NCCN v4.2026: BINV-11
- **Ensayos vinculados:** APT (b95812de)

### Viñeta clínica
Mujer de 72 años posmenopáusica con hipertensión arterial controlada y artrosis moderada consulta tras cuadrantectomía por nódulo mamario de 1.4 cm con ganglio centinela negativo (pT1c pN0 M0). Biopsia: carcinoma ductal invasivo grado 2, RE 85 %, RP 70 %, HER2 3+, Ki-67 18 %. FEVI basal del 62 %. El hospital distrital dispone de paclitaxel, trastuzumab intravenoso y anastrozol. Contexto: recursos restringidos [Tier 3].

### Pregunta
**¿Cuál es la mejor opción de tratamiento sistémico adyuvante para esta paciente?**

### Opciones
- **A** : Anastrozol exclusivo omitiendo la quimioterapia y el trastuzumab.
  - *Pista:* Omisión de terapia biológica en HER2+ pT1c
  - *Explicación:* Incorrecta. Omitir el tratamiento anti-HER2 en un tumor de 1.4 cm sobreexpresor de HER2 priva a la paciente del marcado beneficio de supervivencia demostrado en los ensayos adyuvantes.
- **B** : Quimioterapia agresiva con esquema AC cada 3 semanas por 4 ciclos seguido de docetaxel más trastuzumab.
  - *Pista:* Toxicidad innecesaria en adulta mayor pN0
  - *Explicación:* Incorrecta. El esquema AC-TH sometería a una paciente de 72 años con tumor pT1c pN0 a un riesgo inaceptable de cardiotoxicidad y neutropenia febril.
- **C** **(CORRECTA)**: Paclitaxel semanal más trastuzumab intravenoso por 12 semanas, completando 1 año de trastuzumab e iniciando anastrozol adyuvante por 5 años.
  - *Pista:* Esquema APT con hormonoterapia adyuvante
  - *Explicación:* Correcta. En pacientes adultas mayores con tumores HER2+ pT1 pN0, el esquema APT (paclitaxel semanal + trastuzumab por 12 semanas seguido de trastuzumab hasta el año) evita la toxicidad de las antraciclinas y poliquimioterapias pesadas, garantizando una excelente protección oncológica con mínima toxicidad. Al ser RH+, se asocia anastrozol.
- **D** : Observación y seguimiento mamográfico sin ningún tratamiento sistémico.
  - *Pista:* Omisión terapéutica total
  - *Explicación:* Incorrecta. La omisión terapéutica en pT1c incrementa significativamente el riesgo de recidiva sistémica.
- **E** : Trastuzumab subcutáneo de dosis fija en monoterapia.
  - *Pista:* Vía no disponible en Tier 3
  - *Explicación:* Incorrecta. La vía subcutánea no está disponible en Tier 3 y la monoterapia biológica sin quimioterapia previa no es el esquema estándar.

### Justificación
El ensayo APT demostró que el régimen desescalado con paclitaxel semanal y trastuzumab es sumamente seguro y altamente efectivo en tumores HER2+ tempranos con ganglios negativos (iDFS a 7 años del 93.3 %), siendo el esquema de preferencia en adultas mayores y en pacientes donde se desea minimizar la cardiotoxicidad.

---

## 6. [CASO CLÍNICO] Optimización de vía de administración: uso de trastuzumab subcutáneo de dosis fija · ID corto: `7c14c588`
- **ID completo:** `7c14c588-616b-4c49-80f1-300c4989a65c`
- **Tier:** 1 · **Dificultad:** 2 · **Competencia:** `pharmacology`
- **Versión:** 1 · **Estado:** `auto_verified`
- **Guía clínica de referencia:** ESMO Early Breast Cancer CPG 2024: Sec 4.2; NCCN v4.2026: BINV-12
- **Ensayos vinculados:** HannaH (af778a27)

### Viñeta clínica
Mujer de 48 años premenopáusica completó cirugía conservadora y 4 ciclos de quimioterapia adyuvante con docetaxel y ciclofosfamida con ganglio centinela negativo (pT1c pN0 M0, RE 80 %, RP 70 %, HER2 3+). Debe iniciar la fase de mantenimiento con trastuzumab hasta completar 1 año de tratamiento. La paciente trabaja a tiempo completo, tiene un acceso venoso periférico difícil tras la quimioterapia y solicita opciones que reduzcan el tiempo de estancia hospitalaria. FEVI del 65 %. Contexto: recursos óptimos [Tier 1].

### Pregunta
**¿Cuál es la alternativa terapéutica respaldada por evidencia para optimizar su administración?**

### Opciones
- **A** : Administrar trastuzumab por vía oral en cápsulas de absorción rápida.
  - *Pista:* Vía oral inexistente para anticuerpos monoclonales
  - *Explicación:* Incorrecta. Los anticuerpos monoclonales son proteínas que se degradan en el tracto digestivo; no existe formulación oral de trastuzumab.
- **B** : Reducir la duración total del tratamiento a 3 meses para evitar más accesos venosos.
  - *Pista:* Duración subóptima
  - *Explicación:* Incorrecta. Una duración de 3 meses es marcadamente inferior al estándar de 1 año demostrado en los ensayos pivotales.
- **C** : Suspender el trastuzumab y administrar únicamente tamoxifeno para evitar pinchazos intravenosos.
  - *Pista:* Omisión de terapia biológica
  - *Explicación:* Incorrecta. Omitir el tratamiento anti-HER2 por dificultades en el acceso venoso es inaceptable disponiendo de formulación subcutánea de probada eficacia.
- **D** **(CORRECTA)**: Administrar trastuzumab subcutáneo en dosis fija de 600 mg cada 3 semanas durante 2 a 5 minutos.
  - *Pista:* Formulación subcutánea validada en HannaH
  - *Explicación:* Correcta. El ensayo HannaH demostró que la formulación subcutánea de trastuzumab (dosis fija de 600 mg cada 3 semanas sin necesidad de dosis de carga ni ajuste por peso) es no inferior en farmacocinética y eficacia frente a la formulación intravenosa, reduciendo el tiempo de administración a menos de 5 minutos y preservando el capital venoso.
- **E** : Colocar un catéter venoso central tunelizado permanente exclusivo para recibir trastuzumab IV de forma obligatoria.
  - *Pista:* Invasividad innecesaria
  - *Explicación:* Incorrecta. Habiendo completado la quimioterapia irritante, colocar un catéter permanente conlleva riesgos de trombosis e infección cuando existe la vía subcutánea.

### Justificación
El ensayo de fase III HannaH demostró la no inferioridad farmacocinética y clínica de trastuzumab subcutáneo de dosis fija (600 mg cada 3 semanas) frente a la vía intravenosa ajustada por peso, con tasas de pCR equivalentes (40.7 % vs 40.7 %) y similar perfil de seguridad cardíaca, permitiendo una administración rápida y segura.

---

## 7. [CASO CLÍNICO] Recuperación de la función ventricular y reinicio seguro de trastuzumab en centro distrital · ID corto: `deade073`
- **ID completo:** `deade073-c04a-4714-998c-fce9a1ae8903`
- **Tier:** 3 · **Dificultad:** 2 · **Competencia:** `toxicity_management`
- **Versión:** 1 · **Estado:** `auto_verified`
- **Guía clínica de referencia:** ESMO Consensus Recommendations on Cardiotoxicity 2024; NCCN Guidelines v4.2026: BINV-K
- **Ensayos vinculados:** HERA (98c97713), NSABP B-31 / NCCTG N9831 (061321b4)

### Viñeta clínica
Mujer de 51 años posmenopáusica en tratamiento con trastuzumab intravenoso adyuvante por carcinoma de mama pT2 pN0 M0 presentó hace 4 semanas una caída asintomática de la FEVI del 58 % basal al 46 %, por lo cual se suspendió temporalmente el anticuerpo y se inició enalapril y carvedilol. El ecocardiograma de control a las 4 semanas informa una FEVI recuperada del 53 % con motilidad conservada y paciente totalmente asintomática. El centro dispone de trastuzumab IV biosimilar. Contexto: recursos restringidos [Tier 3].

### Pregunta
**¿Cuál es la conducta médica recomendada respecto a la continuidad del tratamiento oncológico?**

### Opciones
- **A** **(CORRECTA)**: Reanudar el tratamiento con trastuzumab intravenoso a dosis estándar (6 mg/kg cada 3 semanas), manteniendo la terapia cardioprotectora y monitorizando la FEVI cada 2 a 3 meses.
  - *Pista:* Reinicio tras recuperación objetiva de FEVI
  - *Explicación:* Correcta. Al haberse recuperado la FEVI a un valor normal (≥50 %), los consensos de cardio-oncología y los ensayos clínicos pivotales autorizan el reinicio de trastuzumab, manteniendo el tratamiento médico protector y realizando seguimiento ecocardiográfico estrecho.
- **B** : Reanudar trastuzumab duplicando la dosis para compensar el tiempo perdido durante la pausa.
  - *Pista:* Dosis doble tóxica
  - *Explicación:* Incorrecta. Nunca deben doblarse las dosis de mantenimiento de anticuerpos monoclonales.
- **C** : Suspender enalapril y carvedilol de inmediato para evitar hipotensión.
  - *Pista:* Retirada prematura de cardioprotección
  - *Explicación:* Incorrecta. La medicación cardioprotectora con betabloqueantes e IECA debe mantenerse durante el resto del tratamiento con trastuzumab.
- **D** : Reanudar trastuzumab sin repetir la ecocardiografía hasta terminar el año.
  - *Pista:* Re-exposición a antraciclina cardiotóxica
  - *Explicación:* Incorrecta. La doxorrubicina es un potente cardiotóxico y está absolutamente contraindicada tras disfunción ventricular reciente.
- **E** : Mantener la suspensión definitiva del trastuzumab para siempre por antecedente de toxicidad.
  - *Pista:* Pérdida de intención curativa
  - *Explicación:* Incorrecta. Si la FEVI se ha normalizado, privar a la paciente del resto de su tratamiento adyuvante con intención curativa es innecesario y contraproducente.

### Justificación
En los ensayos pivotales adyuvantes (HERA, NSABP B-31), la mayoría de las pacientes que experimentaron una suspensión temporal por caída asintomática de la FEVI lograron normalizar la función ventricular (FEVI ≥50 %) y completaron el año planificado de tratamiento sin complicaciones cardíacas a largo plazo.

---
