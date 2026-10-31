# Lote de Revisión Clínica (Piezas Reparadas) · Cáncer de mama triple negativo metastásico
- **Escenario:** `tn-metastasico`
- **Fecha:** 2026-10-31
- **Piezas:** 4 (reparadas / regenerada Tier 2)
- **Destinatario:** Coordinador Clínico IA (Claude)

---

## 1. [ENSAYO] KEYNOTE-355 (OS) (2022) · ID corto: `457f00c5`
- **ID completo:** `457f00c5-0b51-41f3-97ec-5cf0eb5de019`
- **Título:** Pembrolizumab plus Chemotherapy in Advanced Triple-Negative Breast Cancer
- **Fase:** III
- **DOI:** 10.1056/nejmoa2202809
- **Versión:** 1 · **Estado:** `auto_verified`
- **Resultados clave:** En pacientes con PD-L1 CPS ≥10, pembrolizumab más quimioterapia prolongó de forma muy significativa la supervivencia global mediana a 23.0 meses frente a 16.1 meses con quimioterapia sola (HR 0.73; IC 95 % 0.55–0.95; p = 0.0093), una ganancia de casi 7 meses de vida.
- **Cita:** Cortes J, et al. Pembrolizumab plus Chemotherapy in Advanced Triple-Negative Breast Cancer. N Engl J Med. 2022;387(3):217-226.

---

## 2. [CASO CLÍNICO] Manejo de toxicidad por sacituzumab govitecan: neutropenia grado 4 y diarrea grado 3 · ID corto: `29c8101a`
- **ID completo:** `29c8101a-d076-4f9a-9f7e-3825ce10fa7b`
- **Tier:** 1 · **Dificultad:** 2 · **Competencia:** `toxicity_management`
- **Versión:** 1 · **Estado:** `auto_verified`
- **Guía clínica de referencia:** ESMO Metastatic Breast Cancer CPG 2026: Sec 5.3; Ficha técnica de Sacituzumab govitecan EMA/FDA
- **Ensayos vinculados:** ASCENT (9070f2cb)

### Viñeta clínica
Paciente de 52 años con cáncer de mama metastásico triple negativo en su 2.º ciclo de sacituzumab govitecan (10 mg/kg días 1 y 8 cada 21 días) acude a urgencias el día 12 del ciclo por diarrea severa con 7 deposiciones líquidas al día (grado 3 CTCAE) acompañada de febrícula (38.1 °C). El hemograma urgente informa: neutrófilos totales 420/mm3 (grado 4 CTCAE, <500/mm3), hemoglobina 9.8 g/dL y plaquetas 110.000/mm3 (neutropenia febril grado 4). Se sospecha susceptibilidad farmacogenética por polimorfismo de UGT1A1. Contexto: recursos óptimos [Tier 1].

### Pregunta
**¿Cuál es la conducta médica inmediata y el ajuste posológico requerido para los siguientes ciclos?**

### Opciones
- **A** : Suspender permanentemente sacituzumab govitecan de forma irreversible al primer episodio.
  - *Pista:* Retiro prematuro de fármaco de alta eficacia en segunda línea
  - *Explicación:* Incorrecta. El primer episodio de neutropenia febril se maneja adecuadamente con reducción de dosis al 25 % y soporte con G-CSF; la discontinuación definitiva se reserva para toxicidades recurrentes tras reducciones sucesivas.
- **B** **(CORRECTA)**: Ingresar para hidratación intravenosa, antibióticos empíricos de amplio espectro, soporte con factor estimulante de colonias granulocíticas (G-CSF) y loperamida; retrasar el siguiente ciclo hasta que los neutrófilos alcancen ≥1500/mm3 y la diarrea resuelva a grado ≤1, y reiniciar sacituzumab con una reducción de dosis del 25 % (a 7.5 mg/kg) asociando profilaxis secundaria con G-CSF.
  - *Pista:* Protocolo de manejo de neutropenia febril y diarrea grado 3 con reducción del 25 % de dosis según ensayo ASCENT
  - *Explicación:* Correcta. En el ensayo fase III ASCENT y en la ficha técnica de sacituzumab govitecan, los eventos adversos limitantes de dosis más frecuentes son la neutropenia y la diarrea (debido a su carga tóxica de SN-38). Ante neutropenia febril grado 4 o diarrea grado 3, se requiere tratamiento urgente con antibióticos, G-CSF y loperamida; tras la recuperación hematológica y digestiva, el fármaco se reinicia obligatoriamente con una reducción del 25 % de la dosis (de 10 mg/kg a 7.5 mg/kg) y soporte profiláctico de G-CSF.
- **C** : Cambiar de inmediato a tamoxifeno en monoterapia.
  - *Pista:* Hormonoterapia en tumor receptor negativo
  - *Explicación:* Incorrecta. El tumor es triple negativo y la hormonoterapia no tiene diana.
- **D** : Continuar sacituzumab govitecan a la misma dosis de 10 mg/kg sin reducción en el día planificado.
  - *Pista:* Riesgo inminente de sepsis neutropénica letal
  - *Explicación:* Incorrecta. No ajustar la dosis tras neutropenia grado 4 y diarrea severa expone a sepsis fulminante y muerte tóxica.
- **E** : Administrar corticoides en pulsos intravenosos asumiendo colitis inmunomediada.
  - *Pista:* Confusión con diarrea por inhibidores de checkpoint
  - *Explicación:* Incorrecta. La toxicidad digestiva de sacituzumab se debe a la acción citotóxica directa de SN-38 sobre los enterocitos, no a una causa autoinmune; los corticoides en neutropenia febril aumentan el riesgo infeccioso.

### Justificación
En el ensayo clínico de fase III ASCENT, las toxicidades de grado 3 o superior más frecuentes con sacituzumab govitecan fueron la neutropenia (51 %) y la diarrea (10 %). El protocolo de modificación de dosis estipula que tras la aparición de neutropenia de grado 4 o diarrea de grado 3, se debe diferir el tratamiento hasta la recuperación a grado ≤1 y reanudar con una reducción de dosis del 25 % (a 7.5 mg/kg), implementando soporte rutinario con factores estimulantes de colonias (G-CSF).

---

## 3. [CASO CLÍNICO] Pembrolizumab más quimioterapia: manejo de neumonitis inmunomediada sintomática grado 2 · ID corto: `60cb2e27`
- **ID completo:** `60cb2e27-5a5f-4b4d-a24f-fe8ef49867c4`
- **Tier:** 1 · **Dificultad:** 2 · **Competencia:** `toxicity_management`
- **Versión:** 1 · **Estado:** `auto_verified`
- **Guía clínica de referencia:** ESMO Clinical Practice Guideline for the Management of Toxicities from Immunotherapy 2022; ASCO Management of Immune-Related Adverse Events Guideline 2021
- **Ensayos vinculados:** KEYNOTE-355 (OS) (457f00c5)

### Viñeta clínica
Paciente de 49 años con cáncer de mama metastásico triple negativo en tratamiento de primera línea con paclitaxel y pembrolizumab (ciclo 4) acude por tos seca irritativa de 10 días de evolución, febrícula (37.7 °C) y disnea de esfuerzo moderado (grado 2 según CTCAE). La saturación de oxígeno basal es de 95 % en aire ambiente. La tomografía torácica revela nuevas áreas de consolidación y opacidades multifocales en vidrio deslustrado bilaterales. Se descarta infección por panel microbiológico y PCR respiratoria viral. Contexto: recursos óptimos [Tier 1].

### Pregunta
**¿Cuál es la conducta terapéutica indicada respecto a la inmunoterapia y la terapia antiinflamatoria?**

### Opciones
- **A** : Intubar de urgencia e iniciar ventilación mecánica.
  - *Pista:* Medida innecesaria con saturación de oxígeno del 95 %
  - *Explicación:* Incorrecta. La paciente mantiene una oxigenación adecuada y no presenta criterios de insuficiencia respiratoria aguda grave.
- **B** : Continuar pembrolizumab a dosis plena prescribiendo inhaladores de salbutamol.
  - *Pista:* Riesgo crítico de progresión a insuficiencia respiratoria aguda
  - *Explicación:* Incorrecta. Mantener la inmunoterapia ante una neumonitis sintomática activa puede precipitar una neumonitis fulminante de grado 3-4 con fallo respiratorio mortal.
- **C** : Suspender permanentemente la quimioterapia y continuar pembrolizumab en monoterapia.
  - *Pista:* Retiro del fármaco equivocado
  - *Explicación:* Incorrecta. El fármaco causante de la neumonitis inmunomediada es el inhibidor de PD-1 pembrolizumab, no el taxano.
- **D** **(CORRECTA)**: Suspender temporalmente pembrolizumab e iniciar prednisona oral a dosis de 1 a 2 mg/kg/día (o metilprednisolona equivalente), realizando una pauta descendente lenta en un mínimo de 4 a 6 semanas tras mejoría clínica y radiológica.
  - *Pista:* Corticoterapia sistémica y suspensión temporal en neumonitis Grado 2 inmunomediada
  - *Explicación:* Correcta. De acuerdo con las guías de toxicidad por inhibidores de punto de control inmunitario (ASCO y ESMO), la neumonitis de grado 2 (sintomática con disnea de esfuerzo moderado) requiere la interrupción inmediata de pembrolizumab y el tratamiento con corticosteroides sistémicos a dosis de 1 a 2 mg/kg/día de prednisona/metilprednisolona, manteniendo una reducción muy gradual en al menos 4 a 6 semanas para prevenir el rebote inflamatorio.
- **E** : Administrar exclusivamente antibióticos orales ambulatorios sin corticoides.
  - *Pista:* Infección descartada; cuadro autoinmune no tratado
  - *Explicación:* Incorrecta. Habiendo descartado agentes infecciosos, la causa es inflamatoria autoinmune y requiere inmunosupresión con esteroides.

### Justificación
Las guías de ASCO/ESMO sobre el manejo de eventos adversos inmunomediados establecen que la neumonitis grado 2 inducida por inhibidores de PD-1 (pembrolizumab) debe tratarse suspendiendo temporalmente la inmunoterapia e iniciando glucocorticoides sistémicos a dosis de 1 a 2 mg/kg/día de prednisona equivalente, con una pauta de descenso pausado en 4 a 6 semanas para evitar recidivas.

---

## 4. [CASO CLÍNICO] Triple negativo metastásico sin dianas moleculares en Tier 2 (PD-L1 negativo, gBRCA salvaje): quimioterapia estándar · ID corto: `83487f24`
- **ID completo:** `83487f24-2498-46ce-9561-7d350c753422`
- **Tier:** 2 · **Dificultad:** 2 · **Competencia:** `treatment_selection`
- **Versión:** 2 · **Estado:** `auto_verified`
- **Guía clínica de referencia:** ESMO Metastatic Breast Cancer CPG 2026: Sec 5.1; NCCN Breast Cancer Guidelines v4.2026: BINV-20
- **Ensayos vinculados:** KEYNOTE-355 (OS) (457f00c5)

### Viñeta clínica
Mujer de 56 años con adenocarcinoma mamario ductal infiltrante triple negativo metastásico hepático y ganglionar de novo (RE 0 %, RP 0 %, HER2 0). El estudio molecular reporta PD-L1 CPS de 2 (negativo, umbral <10) y panel germinal sin mutaciones en BRCA1 ni BRCA2 (salvaje). En el hospital provincial de nivel intermedio no se dispone de anticuerpos conjugados (sacituzumab govitecan ni datopotamab deruxtecan), pero se cuenta con quimioterapia estándar citotóxica intravenosa. La paciente presenta buen estado general (ECOG 0) y función orgánica normal. Contexto: recursos intermedios [Tier 2].

### Pregunta
**¿Cuál es la conducta terapéutica de primera línea indicada en este entorno asistencial sustentada en el ensayo KEYNOTE-355?**

### Opciones
- **A** : Añadir pembrolizumab a la quimioterapia citotóxica independientemente del resultado de CPS.
  - *Pista:* Uso de inmunoterapia sin beneficio demostrado en CPS <10
  - *Explicación:* Incorrecta. En el contexto metastásico, el ensayo KEYNOTE-355 demostró que el beneficio de pembrolizumab se restringe a tumores con CPS ≥10, no estando indicado con CPS 2.
- **B** **(CORRECTA)**: Quimioterapia estándar citotóxica (como paclitaxel semanal o gemcitabina más carboplatino) sin pembrolizumab; en KEYNOTE-355 no se demostró beneficio en supervivencia con CPS <10.
  - *Pista:* Quimioterapia estándar en Tier 2 sin inmunoterapia ni anticuerpos conjugados
  - *Explicación:* Correcta. En pacientes con cáncer de mama triple negativo metastásico con PD-L1 CPS <10 y sin mutación germinal en BRCA, el ensayo KEYNOTE-355 demostró que la adición de pembrolizumab no aporta beneficio estadísticamente significativo en supervivencia, siendo la quimioterapia sola el tratamiento estándar de elección en entornos Tier 2. Como contraste, en Tier 1 las guías ESMO 2026 recomiendan considerar anticuerpos conjugados si están disponibles.
- **C** : Prescribir olaparib oral en monoterapia de primera línea.
  - *Pista:* Inhibidor de PARP en paciente con BRCA no mutado
  - *Explicación:* Incorrecta. Los inhibidores de PARP como olaparib o talazoparib solo están indicados en pacientes con mutaciones germinales patogénicas en BRCA1/2.
- **D** : Iniciar hormonoterapia de rescate con letrozol más ribociclib.
  - *Pista:* Tratamiento hormonal en tumor triple negativo estricto
  - *Explicación:* Incorrecta. El tumor es triple negativo con receptores de estrógeno y progesterona en 0 %, careciendo de sensibilidad a la modulación endocrina.
- **E** : Remitir a cuidados paliativos exclusivos sin iniciar tratamiento antineoplásico activo.
  - *Pista:* Omisión de tratamiento oncológico activo en paciente ECOG 0
  - *Explicación:* Incorrecta. La paciente presenta excelente estado funcional (ECOG 0) y función orgánica preservada, siendo plenamente candidata a quimioterapia paliativa sistémica.

### Justificación
En el ensayo clínico de fase III KEYNOTE-355, la adición de pembrolizumab a la quimioterapia de primera línea en cáncer de mama triple negativo avanzado prolongó de forma estadísticamente significativa la supervivencia global mediana a 23.0 meses frente a 16.1 meses exclusivamente en pacientes con PD-L1 CPS ≥10 (HR 0.73; IC 95 % 0.55–0.95; p = 0.0093), sin demostrar beneficio en pacientes con CPS <10. Por tanto, en entornos de recursos intermedios (Tier 2) donde no se dispone de anticuerpos conjugados, la quimioterapia citotóxica estándar (como paclitaxel semanal, nab-paclitaxel o gemcitabina más carboplatino) en monoterapia o combinación sin pembrolizumab es la indicación correcta. Como contraste clínico, en centros con recursos óptimos (Tier 1), las guías ESMO 2026 recomiendan considerar anticuerpos conjugados como datopotamab deruxtecan o sacituzumab govitecan si se encuentran disponibles.

---
