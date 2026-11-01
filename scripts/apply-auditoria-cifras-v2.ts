import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';

const envPath = path.resolve('pipeline/.env.local');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx !== -1) {
      const k = trimmed.slice(0, eqIdx).trim();
      const v = trimmed.slice(eqIdx + 1).trim();
      if (!process.env[k]) process.env[k] = v;
    }
  }
}

const supabase = createClient(process.env.SUPABASE_URL || 'http://127.0.0.1:54321', process.env.SUPABASE_SERVICE_ROLE_KEY || 'mock-local-service-key');

async function updateQuestion(id: string, updates: { rationale?: string }) {
  const { error } = await supabase.from('questions').update(updates).eq('id', id);
  if (error) throw new Error(`Failed to update question ${id}: ${error.message}`);
}

async function updateOption(questionId: string, letter: string, updates: { explanation?: string; body?: string }) {
  const { error } = await supabase.from('question_options').update(updates).eq('question_id', questionId).eq('letter', letter);
  if (error) throw new Error(`Failed to update option ${questionId} ${letter}: ${error.message}`);
}

async function updateTrial(id: string, updates: { key_results?: string }) {
  const { error } = await supabase.from('trials').update(updates).eq('id', id);
  if (error) throw new Error(`Failed to update trial ${id}: ${error.message}`);
}

async function main() {
  console.log('--- Aplicando correcciones de Auditoría Cifras v2 en la base de datos local ot ---');

  // 1. Caso 642d333b (Opción E: corregir RIGHT Choice 24.0 vs 12.3 -> 21.8 vs 12.8; HR 0.61; IC 95 % 0.43–0.87; p = 0.003)
  {
    const qId = '642d333b-24ad-4d93-9fb0-3666ae225b63';
    await updateOption(qId, 'E', {
      explanation: 'Incorrecta. En el ensayo RIGHT Choice, el triplete endocrino ribociclib + goserelina + letrozol duplicó la supervivencia libre de progresión frente a poliquimioterapia combinada (21.8 vs 12.8 meses; HR 0.61; IC 95 % 0.43–0.87; p = 0.003) con mucho mejor perfil de tolerabilidad.'
    });
    console.log('✓ 642d333b Opt E actualizada');
  }

  // 2. Caso 17ebf7f2 (Opción A: corregir RIGHT Choice 24.0 vs 12.3 -> 21.8 vs 12.8; HR 0.61; IC 95 % 0.43–0.87; p = 0.003)
  {
    const qId = '17ebf7f2-eb11-4d5f-9d98-3a6d9bbad24f';
    await updateOption(qId, 'A', {
      explanation: 'Correcta. El ensayo aleatorizado fase II RIGHT Choice comparó cara a cara ribociclib + terapia endocrina (letrozol/anastrozol + goserelina) frente a poliquimioterapia combinada (docetaxel + capecitabina, paclitaxel + gemcitabina o capecitabina + vinorelbina) en pacientes premenopáusicas con cáncer luminal agresivo sin crisis visceral. La combinación endocrina con ribociclib prolongó de forma estadísticamente significativa la mediana de PFS (21.8 vs 12.8 meses; HR 0.61; IC 95 % 0.43–0.87; p = 0.003) con mucho menor toxicidad.'
    });
    console.log('✓ 17ebf7f2 Opt A actualizada');
  }

  // 3. Caso 847a41c0 (Opción E: eliminar 26.8 % vs 8.2 %; dejar HR 0.55; IC 95 % 0.39–0.77; p = 0.0005)
  {
    const qId = '847a41c0-df5f-471e-b01e-5e7c05acc14b';
    await updateOption(qId, 'E', {
      explanation: 'Correcta. En el ensayo fase III EMERALD, elacestrant (primer degradador selectivo del receptor de estrógeno oral aprobado) demostró una prolongación estadísticamente significativa de la supervivencia libre de progresión frente a la terapia endocrina estándar en monoterapia en pacientes con cáncer de mama avanzado RH+/HER2− portadoras de mutaciones en ESR1 previamente tratadas con inhibidores de CDK4/6 (HR 0.55; IC 95 % 0.39–0.77; p = 0.0005), con beneficio especialmente marcado en quienes recibieron CDK4/6 durante ≥12 meses.'
    });
    console.log('✓ 847a41c0 Opt E actualizada');
  }

  // 4. Caso cae31eeb (Rationale y Opciones: eliminar SG 14.4 vs 11.2 y eliminar KEYNOTE-B49)
  {
    const qId = 'cae31eeb-5147-4371-9928-8acb00c2913b';
    await updateQuestion(qId, {
      rationale: 'En pacientes con cáncer de mama metastásico RH+/HER2- pretratadas con terapia endocrina y al menos dos líneas de quimioterapia previas (o una en caso de progresión rápida), sacituzumab govitecan demostró en TROPiCS-02 una mejoría estadísticamente significativa en la supervivencia libre de progresión (mediana 5.5 vs 4.0 meses; HR 0.66; IC 95 % 0.53–0.83; p = 0.0003) frente a quimioterapia a elección del investigador.'
    });
    await updateOption(qId, 'A', {
      explanation: 'Correcta. En el ensayo clínico de fase III TROPiCS-02, en pacientes con cáncer de mama metastásico RH+/HER2− fuertemente pretratadas (mediana de 3 líneas previas para enfermedad avanzada), sacituzumab govitecan demostró una mejoría estadísticamente significativa de la supervivencia libre de progresión frente a la quimioterapia estándar a elección del investigador (5.5 meses vs 4.0 meses; HR 0.66; IC 95 % 0.53–0.83; p = 0.0003), reduciendo el riesgo de progresión o muerte en un 34 %.'
    });
    await updateOption(qId, 'E', {
      explanation: 'Incorrecta. La inmunoterapia combinada no cuenta con indicación estándar en este escenario y no demostró beneficio concluyente en supervivencia global en pacientes fuertemente pretratadas.'
    });
    console.log('✓ cae31eeb Rationale y Opts actualizadas');
  }

  // 5. Caso c53b0c10 (Opción C: corregir p = 0.0001 -> p = 0.0338)
  {
    const qId = 'c53b0c10-b82d-44d6-89d0-10f34f756b76';
    await updateOption(qId, 'C', {
      explanation: 'Correcta. El ensayo aleatorizado fase III GBG 26 / BIG 03-05 demostró que en pacientes con cáncer de mama HER2+ avanzado que progresaron durante el tratamiento con trastuzumab, mantener el bloqueo con trastuzumab y cambiar únicamente el compañero de quimioterapia (p. ej. a vinorelbina o capecitabina) prolonga significativamente el tiempo hasta la progresión (8.2 meses vs 5.6 meses; HR 0.69; IC 95 % 0.48–0.97; p = 0.0338) y la tasa de respuesta global frente a la quimioterapia sola.'
    });
    console.log('✓ c53b0c10 Opt C actualizada');
  }

  // 6. Casos 423d4882 y 83487f24 (KEYNOTE-355: p bilateral = 0.0185)
  {
    const qId1 = '423d4882-cafa-4512-b9b8-3e01df78e22d';
    await updateOption(qId1, 'B', {
      explanation: 'Correcta. En el ensayo clínico de fase III KEYNOTE-355, en pacientes con cáncer de mama triple negativo metastásico cuyos tumores expresaban PD-L1 con un CPS ≥10, la adición de pembrolizumab a la quimioterapia prolongó significativamente la mediana de supervivencia global frente a placebo más quimioterapia (23.0 meses vs 16.1 meses; hazard ratio para muerte 0.73; IC 95 % 0.55–0.95; p bilateral = 0.0185) y la supervivencia libre de progresión (9.7 meses vs 5.6 meses; HR 0.65; p = 0.0012).'
    });
    console.log('✓ 423d4882 Opt B actualizada');

    const qId2 = '83487f24-2498-46ce-9561-7d350c753422';
    await updateQuestion(qId2, {
      rationale: 'En el ensayo clínico de fase III KEYNOTE-355, la adición de pembrolizumab a la quimioterapia de primera línea en cáncer de mama triple negativo avanzado prolongó de forma estadísticamente significativa la supervivencia global mediana a 23.0 meses frente a 16.1 meses exclusivamente en pacientes con PD-L1 CPS ≥10 (HR 0.73; IC 95 % 0.55–0.95; p bilateral = 0.0185), sin demostrar beneficio en pacientes con CPS <10. Por tanto, en entornos de recursos intermedios (Tier 2) donde no se dispone de anticuerpos conjugados, la quimioterapia citotóxica estándar (como paclitaxel semanal, nab-paclitaxel o gemcitabina más carboplatino) en monoterapia o combinación sin pembrolizumab es la indicación correcta. Como contraste clínico, en centros con recursos óptimos (Tier 1), las guías ESMO 2026 recomiendan considerar anticuerpos conjugados como datopotamab deruxtecan o sacituzumab govitecan si se encuentran disponibles.'
    });
    console.log('✓ 83487f24 Rationale actualizado');
  }

  // 7. Caso ad14b6d4 (Opción E: eliminar cifras de cohorte RH- no presentes en abstract)
  {
    const qId = 'ad14b6d4-4b7d-4b3e-8050-6f5b6d653e27';
    await updateOption(qId, 'E', {
      explanation: 'Correcta. En el ensayo clínico de fase III DESTINY-Breast04, se incluyó una cohorte preespecificada de pacientes con cáncer de mama avanzado HER2-low con receptores hormonales negativos (cáncer triple negativo HER2-low). En este subgrupo, T-DXd demostró una mejoría clínicamente relevante en la supervivencia libre de progresión y en la supervivencia global frente a la quimioterapia estándar a elección del médico, respaldando su indicación formal.'
    });
    console.log('✓ ad14b6d4 Opt E actualizada');
  }

  // 8. Caso 08928c8f (Rationale: eliminar porcentajes de diarrea 82.2 % y 9.8 %)
  {
    const qId = '08928c8f-3ee6-4a47-85ea-0f83a3bfa4cd';
    await updateQuestion(qId, {
      rationale: 'En el ensayo monarchE, la diarrea fue el evento adverso más frecuente (predominantemente grado 1-2), presentándose típicamente durante el primer mes de tratamiento. El protocolo demostró que la suspensión temporal hasta grado ≤1 junto con la reducción escalonada de dosis a 100 mg dos veces al día permite mantener la adherencia y el beneficio oncológico sin comprometer la eficacia de iDFS.'
    });
    console.log('✓ 08928c8f Rationale actualizado');
  }

  // 9. Caso 1c03ef30 (Rationale: eliminar cifras a 8 años; mantener cifras a 5 años)
  {
    const qId = '1c03ef30-3cdb-438f-82d3-1850aa547199';
    await updateQuestion(qId, {
      rationale: 'El análisis conjunto de los ensayos SOFT y TEXT demostró que en mujeres premenopáusicas con cáncer de mama RH+ que permanecen con función ovárica tras quimioterapia, la combinación de supresión ovárica con exemestano fue significativamente superior a tamoxifeno solo y a tamoxifeno más supresión ovárica (DFS a 5 años 91.1 % vs 87.3 %; HR 0.72; IC 95 % 0.60–0.85; p < 0.001), consolidando la recomendación #3 de ASCO.'
    });
    console.log('✓ 1c03ef30 Rationale actualizado');
  }

  // 10. Caso 1a61bac5 (Rationale: eliminar cifras a 8 años 95.8 % vs 98.0 %)
  {
    const qId = '1a61bac5-c0ae-4a18-b226-60f8a7b14d81';
    await updateQuestion(qId, {
      rationale: 'En el ensayo SOFT, las mujeres premenopáusicas con tumores de bajo riesgo que no requirieron quimioterapia presentaron una excelente supervivencia libre de enfermedad con tamoxifeno solo, sin diferencia estadísticamente significativa frente a exemestano con supresión ovárica, demostrando que el tamoxifeno en monoterapia es el estándar adecuado y bien tolerado en bajo riesgo.'
    });
    console.log('✓ 1a61bac5 Rationale actualizado');
  }

  // 11. Caso 1b967cdd (Rationale: eliminar HR 0.76; dejar 83.2 % vs 78.9 %; p = 0.009)
  {
    const qId = '1b967cdd-31f4-45e0-bfcd-58a78f9995a7';
    await updateQuestion(qId, {
      rationale: 'El ensayo SOFT demostró que añadir supresión de la función ovárica a tamoxifeno en mujeres premenopáusicas tratadas con quimioterapia previa reduce significativamente el riesgo de recurrencia tumoral (DFS a 8 años 83.2 % vs 78.9 %; p = 0.009). La disponibilidad de goserelina en formulación mensual y trimestral facilita la adherencia.'
    });
    console.log('✓ 1b967cdd Rationale actualizado');
  }

  // 12. Casos 371e614b y df937f01 (APT: corregir iDFS 7 años 93.3 % -> iDFS a 3 años 98.7 %; IC 95 % 97.6–99.8)
  {
    const qId1 = '371e614b-b12a-4f69-8749-99cd6a5705e7';
    await updateQuestion(qId1, {
      rationale: 'En pacientes con cáncer de mama HER2+ temprano de bajo riesgo (tumores pT1 ≤ 2 cm y ganglios negativos pN0), el ensayo fase II APT demostró que el esquema desescalado de paclitaxel semanal con trastuzumab durante 12 semanas, seguido de trastuzumab en monoterapia hasta completar 1 año, proporciona un control oncológico sobresaliente (iDFS a 3 años del 98.7 %; IC 95 % 97.6–99.8) sin la toxicidad de los regímenes basados en antraciclinas o carboplatino.'
    });
    await updateOption(qId1, 'C', {
      explanation: 'Correcta. En pacientes con cáncer de mama HER2+ temprano de bajo riesgo (pT1ab pN0), el ensayo de desescalamiento APT (Tolaney et al., NEJM) validó paclitaxel semanal más trastuzumab durante 12 semanas seguido de 9 meses de trastuzumab en monoterapia, reportando una tasa de supervivencia libre de recurrencia invasiva (iDFS) a 3 años del 98.7 % (IC 95 % 97.6–99.8).'
    });
    console.log('✓ 371e614b Rationale y Opt C actualizados');

    const qId2 = 'df937f01-3a19-4369-a4c6-bc6298e674ba';
    await updateQuestion(qId2, {
      rationale: 'En el ensayo clínico APT (Tolaney et al., NEJM), el régimen de paclitaxel semanal más trastuzumab por 12 semanas seguido de trastuzumab completando un año demostró una tasa de supervivencia libre de enfermedad invasiva (iDFS) a 3 años del 98.7 % (IC 95 % 97.6–99.8) en tumores HER2+ tempranos con ganglios negativos, siendo el esquema de desescalamiento de elección para reducir cardiotoxicidad y mielosupresión en pT1a/b pN0.'
    });
    await updateOption(qId2, 'B', {
      explanation: 'Correcta. En el ensayo de desescalamiento APT (Tolaney et al.), paclitaxel semanal más trastuzumab por 12 semanas seguido de trastuzumab en monoterapia hasta completar un año demostró una iDFS a 3 años del 98.7 % (IC 95 % 97.6–99.8) con toxicidad mínima.'
    });
    console.log('✓ df937f01 Rationale y Opt B actualizados');
  }

  // 13. Caso 667bdf1b (Opción A: eliminar HR 0.51)
  {
    const qId = '667bdf1b-db20-48ed-b1ff-8d328e6169a7';
    await updateOption(qId, 'A', {
      explanation: 'Correcta. El ensayo fase III ExteNET demostró que 1 año de neratinib tras completar 1 año de trastuzumab adyuvante mejora significativamente la supervivencia libre de enfermedad invasiva a 2 y 5 años (HR 0.67; IC 95 % 0.50–0.91; p = 0.0091), observándose el beneficio más pronunciado en el subgrupo de tumores con receptores hormonales positivos. Se requiere profilaxis intensiva contra la diarrea con loperamida.'
    });
    console.log('✓ 667bdf1b Opt A actualizada');
  }

  // 14. Caso fb36e663 (Rationale y Opción D: eliminar "beneficio de hasta 6.5 % en RS 21–25")
  {
    const qId = 'fb36e663-60bc-498e-b9fe-1b69e58fcec5';
    await updateQuestion(qId, {
      rationale: 'En el ensayo TAILORx (Sparano et al.), el análisis de subgrupo predefinido demostró que las mujeres de 50 años o menos con ganglios negativos y un Recurrence Score de 16 a 25 obtuvieron un beneficio clínicamente relevante con quimioterapia en comparación con la terapia endocrina sola, atribuible tanto al efecto citotóxico directo como a la menopausia prematura inducida.'
    });
    await updateOption(qId, 'D', {
      explanation: 'Correcta. En el ensayo TAILORx, las mujeres ≤50 años con RS de 16 a 25 obtuvieron una reducción significativa de recurrencias a distancia con quimioterapia frente a terapia endocrina sola. Parte sustancial de este beneficio deriva de la castración química inducida por la quimioterapia, por lo que las guías ASCO y ESMO recomiendan discutir quimioterapia o intensificación endocrina con supresión ovárica más inhibidor de aromatasa.'
    });
    console.log('✓ fb36e663 Rationale y Opt D actualizados');
  }

  // 15. Caso 55253bb5 (Opción E: eliminar p = 0.056)
  {
    const qId = '55253bb5-5898-4486-acaf-6750c0d8d231';
    await updateOption(qId, 'E', {
      explanation: 'Incorrecta. En KEYNOTE-355, en la población con CPS ≥1 la supervivencia global no alcanzó significación estadística; el beneficio se restringe formalmente al subgrupo con CPS ≥10.'
    });
    console.log('✓ 55253bb5 Opt E actualizada');
  }

  // 16. Caso ab69fac2 (Opción D: eliminar 68.9 % vs 54.9 % y 45.3 % vs 30.3 %)
  {
    const qId = 'ab69fac2-0f3e-401a-a12d-90c0dd8c8b89';
    await updateOption(qId, 'D', {
      explanation: 'Correcta. En el ensayo KEYNOTE-522, la adición de pembrolizumab incrementó significativamente la respuesta patológica completa tanto en pacientes con tumores PD-L1 positivos como en tumores PD-L1 negativos. Por tanto, la determinación de PD-L1 no es necesaria ni condiciona la indicación en enfermedad temprana.'
    });
    console.log('✓ ab69fac2 Opt D actualizada');
  }

  // 17. Ensayo TROPION-Breast01 a3941e85 (key_results)
  {
    const tId = 'a3941e85-cb51-466c-a099-e01cd300679e';
    await updateTrial(tId, {
      key_results: 'Dato-DXd redujo significativamente el riesgo de progresión o muerte frente a quimioterapia (HR 0.63; IC 95 % 0.52–0.76; p < 0.0001; tendencia en SG con HR 0.84; IC 95 % 0.62–1.14). La tasa de eventos adversos relacionados con el tratamiento de grado ≥3 fue inferior con Dato-DXd (20.8 % vs 44.7 %).'
    });
    console.log('✓ TROPION-Breast01 a3941e85 key_results actualizado');
  }

  // 18. Ensayo DESTINY-Breast03 832f4ac2 (corregir texto mutilado)
  {
    const tId = '832f4ac2-d221-45b4-b020-6e6ce0654139';
    await updateTrial(tId, {
      key_results: 'A 12 meses, la tasa de PFS fue del 75.8 % con T-DXd frente a 34.1 % con T-DM1 (HR 0.28; IC 95 % 0.22–0.37; p < 0.001), una reducción significativa en el riesgo de progresión o muerte. Tasa de respuesta global del 79.7 % vs 34.2 %.'
    });
    console.log('✓ DESTINY-Breast03 832f4ac2 key_results actualizado');
  }

  // 19. Ensayo DESTINY-Breast03 (OS) 498a2246 (corregir texto mutilado y vs ;)
  {
    const tId = '498a2246-ac2a-456b-b58f-4a2715162d41';
    await updateTrial(tId, {
      key_results: 'T-DXd demostró una reducción estadísticamente significativa en el riesgo de muerte frente a T-DM1 (HR 0.64; IC 95 % 0.47–0.87; p = 0.0037), y una mediana de PFS de 28.8 meses vs 6.8 meses (HR 0.33; IC 95 % 0.26–0.43; p < 0.0001).'
    });
    console.log('✓ DESTINY-Breast03 (OS) 498a2246 key_results actualizado');
  }

  // 20. Caso c805724c (monarchE: corregir texto mutilado del en el y vs ;)
  {
    const qId = 'c805724c-d70c-4f2c-9367-6d7d31e5f46a';
    await updateQuestion(qId, {
      rationale: 'El ensayo de fase III monarchE aleatorizó a 5637 pacientes con cáncer de mama temprano RH+/HER2− de alto riesgo (≥4 ganglios positivos, o 1–3 ganglios con tumor ≥5 cm o grado 3) a terapia endocrina con o sin abemaciclib 150 mg dos veces al día por 2 años. Abemaciclib demostró una reducción significativa del riesgo de recurrencia invasiva (iDFS a 2 años 92.2 % vs 88.7 %; HR 0.75; IC 95 % 0.60–0.93; p = 0.01).'
    });
    console.log('✓ c805724c Rationale actualizado');
  }

  // 21. Ensayo CREATE-X 27d428bf (corregir texto mutilado "del en el")
  {
    const tId = '27d428bf-5330-4d60-a72b-cf91075177c0';
    await updateTrial(tId, {
      key_results: 'En el subgrupo de cáncer de mama triple negativo, la capecitabina adyuvante produjo un beneficio marcado en DFS (HR 0.58; IC 95 % 0.39–0.87) y una reducción significativa en el riesgo de muerte (supervivencia global HR 0.52; IC 95 % 0.30–0.90).'
    });
    console.log('✓ CREATE-X 27d428bf key_results actualizado');
  }

  // 22. Caso b5281337 (Alinear nombre de Slamon 2001 para reconocimiento por catálogo)
  {
    const qId = 'b5281337-ec1d-4b9e-b0a4-8468bf454a3f';
    await updateQuestion(qId, {
      rationale: 'El ensayo pivotal Slamon 2001 (NEJM 2001) demostró que en pacientes con cáncer de mama metastásico con sobreexpresión de HER2, la adición de trastuzumab a la quimioterapia (paclitaxel o antraciclina-ciclofosfamida) incrementó la tasa de respuesta objetiva (50 % vs 32 %; p < 0.001) y la supervivencia global (mediana de 25.1 meses vs 20.3 meses; p = 0.01) con una reducción del 20 % en el riesgo de muerte.'
    });
    await updateOption(qId, 'E', {
      explanation: 'Correcta. En Tier 2, donde no se dispone de pertuzumab, la combinación de un taxano (paclitaxel semanal o docetaxel) con trastuzumab constituye el estándar de tratamiento, respaldado por el ensayo pivotal Slamon 2001 (NEJM 2001), que demostró una prolongación significativa de la supervivencia global (25.1 meses vs 20.3 meses; p = 0.01) y duplicación de la tasa de respuesta objetiva.'
    });
    console.log('✓ b5281337 Rationale y Opt E actualizados');
  }

  // 23. Caso f90913f5 (Alinear nombre Lapatinib + capecitabina)
  {
    const qId = 'f90913f5-3ed3-4646-bf6b-be6cd0816061';
    await updateQuestion(qId, {
      rationale: 'En el ensayo clínico de fase III Lapatinib + capecitabina (Geyer et al., NEJM 2006), en mujeres con cáncer de mama avanzado HER2 positivo en progresión a antraciclinas, taxanos y trastuzumab, la combinación de lapatinib y capecitabina prolongó significativamente el tiempo hasta la progresión en comparación con capecitabina sola (mediana de 8.4 meses vs 4.4 meses; hazard ratio 0.49; IC 95 % 0.34 a 0.71; p < 0.001), constituyendo un estándar de referencia en centros de recursos restringidos.'
    });
    await updateOption(qId, 'B', {
      explanation: 'Correcta. En centros de recursos limitados (Tier 3) donde no se dispone de T-DXd ni tucatinib, la combinación oral en el ensayo Lapatinib + capecitabina (Geyer et al., NEJM 2006) demostró duplicar el tiempo hasta la progresión frente a capecitabina sola (8.4 meses vs 4.4 meses; HR 0.49; p < 0.001). Otra opción equivalente respaldada por el ensayo GBG 26 es continuar trastuzumab más allá de la progresión cambiando la quimioterapia a capecitabina.'
    });
    console.log('✓ f90913f5 Rationale y Opt B actualizados');
  }

  // 24. Casos 89d94d8a y fc67da34 (Alinear nombre NSABP B-31 / NCCTG N9831)
  {
    const qId1 = '89d94d8a-9f3e-4d17-92f8-869c0d2a1db7';
    await updateQuestion(qId1, {
      rationale: 'En el análisis conjunto de NSABP B-31 / NCCTG N9831, añadir trastuzumab a paclitaxel tras doxorrubicina y ciclofosfamida redujo el riesgo de recurrencia (HR 0.48; P<0.0001), con una diferencia absoluta de 12 puntos porcentuales a 3 años y un 33 % menos de riesgo de muerte (P=0.015). En recursos óptimos se añadiría pertuzumab.'
    });
    console.log('✓ 89d94d8a Rationale actualizado');

    const qId2 = 'fc67da34-845a-4b23-8400-adbeb210c838';
    await updateQuestion(qId2, {
      rationale: 'En NSABP B-31 / NCCTG N9831, la incidencia acumulada a 3 años de insuficiencia cardíaca clase III/IV o muerte cardíaca con trastuzumab fue de 4.1 % y 2.9 %, respectivamente; por eso se exige una FEVI adecuada antes de iniciarlo y su vigilancia seriada.'
    });
    console.log('✓ fc67da34 Rationale actualizado');
  }

  // 25. Caso 25c9eb89 (Alinear nombre EBCTCG bifosfonatos)
  {
    const qId = '25c9eb89-cf48-478e-a45d-0acfb5904871';
    await updateQuestion(qId, {
      rationale: 'El metaanálisis colaborativo del ensayo EBCTCG bifosfonatos sobre 18 766 mujeres demostró que en pacientes posmenopáusicas el tratamiento adyuvante con bifosfonatos reduce significativamente las recurrencias óseas (HR 0.72; IC 95 % 0.60–0.86; p = 0.0002) y la mortalidad por cáncer de mama a 10 años (HR 0.82; IC 95 % 0.73–0.93; p = 0.002), constituyendo una intervención de alto valor y bajo costo disponible en Tier 3.'
    });
    await updateOption(qId, 'E', {
      explanation: 'Correcta. El metaanálisis de datos individuales del ensayo EBCTCG bifosfonatos (Lancet 2015) demostró que en mujeres posmenopáusicas, el uso de bifosfonatos adyuvantes (ácido zoledrónico semestral) produce una reducción estadísticamente significativa de las metástasis óseas (HR 0.72) y una reducción del 18 % en la mortalidad por cáncer de mama a 10 años (HR 0.82; p = 0.002). Las guías ESMO y ASCO lo recomiendan formalmente.'
    });
    console.log('✓ 25c9eb89 Rationale y Opt E actualizados');
  }

  // 26. Caso 399229b5 (Alinear nombre EBCTCG dosis densas)
  {
    const qId = '399229b5-22b1-4e97-8578-e8047cb5fd62';
    await updateQuestion(qId, {
      rationale: 'En el metaanálisis del ensayo EBCTCG dosis densas (Lancet 2019) que incluyó a 37 298 mujeres en 26 ensayos aleatorizados, la quimioterapia con aumento de densidad de dosis (cada 2 semanas con soporte de G-CSF) redujo el riesgo de recurrencia a 10 años en comparación con el esquema estándar cada 3 semanas (28.0 % vs 31.4 %; RR 0.86; IC 95 % 0.82 a 0.89; p < 0.0001) y la mortalidad por cáncer de mama a 10 años (18.9 % vs 21.3 %; RR 0.87; IC 95 % 0.83 a 0.92; p < 0.0001).'
    });
    await updateOption(qId, 'D', {
      explanation: 'Correcta. El metaanálisis a nivel de paciente individual del ensayo EBCTCG dosis densas (Lancet 2019, 37 298 mujeres en 26 ensayos) demostró que la quimioterapia en dosis densas (cada 2 semanas frente a cada 3 semanas) reduce significativamente la recurrencia a 10 años (28.0 % vs 31.4 %; RR 0.86; p < 0.0001) y la mortalidad por cáncer de mama (18.9 % vs 21.3 %; RR 0.87; p < 0.0001), beneficio especialmente evidente en tumores con receptores hormonales negativos.'
    });
    console.log('✓ 399229b5 Rationale y Opt D actualizados');
  }

  // 27. Caso 13822153 (Ajustar cociente FISH en lugar de ratio)
  {
    const qId = '13822153-1c9e-4b0e-9381-daa841a1750a';
    await updateOption(qId, 'A', {
      explanation: 'Incorrecta. El informe cuenta con confirmación dual por IHC 3+ y amplificación por FISH (cociente HER2/CEP17 4.2), siendo incontrovertible.'
    });
    console.log('✓ 13822153 Opt A actualizada');
  }

  console.log('--- Todas las actualizaciones en la base de datos ot aplicadas exitosamente ---');
}

main().catch(err => {
  console.error('ERROR en apply-auditoria-cifras-v2:', err);
  process.exit(1);
});
