import fs from 'node:fs';
import path from 'node:path';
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

const supabase = createClient(
  process.env.SUPABASE_URL || 'http://127.0.0.1:54321',
  process.env.SUPABASE_SERVICE_ROLE_KEY || 'mock-local-service-key'
);

async function updateTrial(id: string, updates: { key_results?: string; practice_change?: string }) {
  const { error } = await supabase.from('trials').update(updates).eq('id', id);
  if (error) throw new Error(`Error updating trial ${id}: ${error.message}`);
}

async function updateQuestion(id: string, updates: { rationale?: string }) {
  const { error } = await supabase.from('questions').update(updates).eq('id', id);
  if (error) throw new Error(`Error updating question ${id}: ${error.message}`);
}

async function updateOption(questionId: string, letter: string, updates: { explanation?: string }) {
  const { error } = await supabase
    .from('question_options')
    .update(updates)
    .eq('question_id', questionId)
    .eq('letter', letter);
  if (error) throw new Error(`Error updating option ${questionId} ${letter}: ${error.message}`);
}

async function main() {
  console.log('=== APLICANDO REPARACIÓN DE TEXTO ROTO Y AJUSTES DE AUDITORÍA v3 ===\n');

  // 1. DESTINY-Breast12 b623ec94-00e7-4e44-8719-b5ac9fdfd723
  console.log('1. DESTINY-Breast12 (b623ec94)...');
  await updateTrial('b623ec94-00e7-4e44-8719-b5ac9fdfd723', {
    key_results:
      'A 12 meses, la tasa de PFS en la cohorte con metástasis cerebrales fue del 61.6 % (IC 95 % 54.9–67.6) y la PFS en el sistema nervioso central fue del 58.9 % (IC 95 % 51.9–65.3). En la cohorte sin metástasis cerebrales, la tasa de respuesta objetiva fue del 62.7 % (IC 95 % 56.5–68.8). Los eventos adversos de grado ≥3 ocurrieron en el 51 % de pacientes con metástasis cerebrales y en el 49 % sin metástasis cerebrales.'
  });

  // 2. EMBRACA 0ec9828f-a5d9-42e2-b82a-186d3fa5a64e
  console.log('2. EMBRACA (0ec9828f)...');
  await updateTrial('0ec9828f-a5d9-42e2-b82a-186d3fa5a64e', {
    key_results:
      'La mediana de PFS fue significativamente superior con talazoparib (8.6 meses vs 5.6 meses con quimioterapia; HR 0.54; IC 95 % 0.41–0.71; p < 0.001). Tasa de respuesta objetiva del 62.6 % vs 27.2 % (odds ratio 5.0; IC 95 % 2.9–8.8; p < 0.001). Los eventos adversos hematológicos de grado 3-4 (principalmente anemia) se presentaron en el 55 % con talazoparib vs 38 % con quimioterapia.'
  });

  // 3. EMBER-3 4f71df94-7a30-4546-b441-e5b4da94ec45
  console.log('3. EMBER-3 (4f71df94)...');
  await updateTrial('4f71df94-7a30-4546-b441-e5b4da94ec45', {
    key_results:
      'Imlunestrant demostró una prolongación estadísticamente significativa de la PFS frente a la terapia endocrina estándar en pacientes con mutaciones en ESR1 (mediana 5.5 meses vs 3.8 meses; diferencia en tiempo medio restringido de 2.6 meses; IC 95 % 1.2–3.9; p < 0.001) y un perfil de tolerabilidad oral favorable sin bradicardia ni toxicidad visual limitante.'
  });

  // 4. BIG 1-98 a8299933-4f18-4083-9bd4-9f31f2153681
  console.log('4. BIG 1-98 (a8299933)...');
  await updateTrial('a8299933-4f18-4083-9bd4-9f31f2153681', {
    key_results:
      'Letrozol redujo significativamente el riesgo de eventos de DFS frente a tamoxifeno (DFS a 5 años 84.0 % vs 81.4 %; HR 0.81; IC 95 % 0.70–0.93; p = 0.003), con una reducción significativa en el riesgo de recurrencia a distancia (HR 0.73; IC 95 % 0.60–0.88; p = 0.001).'
  });

  // 5. ATLAS ffdc121d-dc1d-4ca5-aba6-3a47f7d839b6
  console.log('5. ATLAS (ffdc121d)...');
  await updateTrial('ffdc121d-dc1d-4ca5-aba6-3a47f7d839b6', {
    key_results:
      'En pacientes con receptores de estrógeno positivos, continuar tamoxifeno a 10 años redujo significativamente el riesgo de recurrencia (617 vs 711 recurrencias; p = 0.002) y la mortalidad por cáncer de mama (331 vs 397 muertes; p = 0.01), con una reducción de la mortalidad particularmente pronunciada a partir del año 10 (RR 0.71; IC 95 % 0.58–0.88).'
  });

  // 6. TRYPHAENA d032f596-60bf-4c8f-ae67-3655bb56931d
  console.log('6. TRYPHAENA (d032f596)...');
  await updateTrial('d032f596-60bf-4c8f-ae67-3655bb56931d', {
    key_results:
      'Las tasas de respuesta patológica completa (ypT0/is) fueron del 61.6 % en el brazo A (FEC+HP concurrente seguido de THP), 57.3 % en el brazo B (FEC secuencial seguido de THP) y 66.2 % en el brazo C (TCHP sin antraciclinas). Se observó disfunción sistólica sintomática del ventrículo izquierdo en el 2.7 % de las pacientes (brazo B).'
  });

  // 7. Caso RxPONDER 98f19ece-c285-41f1-873c-a3f52eedf208
  console.log('7. Caso RxPONDER (98f19ece)...');
  await updateQuestion('98f19ece-c285-41f1-873c-a3f52eedf208', {
    rationale:
      'En el ensayo RxPONDER (Kalinsky et al.), las mujeres premenopáusicas con 1 a 3 ganglios positivos y Recurrence Score de 0 a 25 que recibieron quimioterapia adyuvante más terapia endocrina presentaron una reducción significativa en el riesgo de recurrencia invasiva (iDFS a 5 años 93.9 % vs 89.0 %; HR 0.60; IC 95 % 0.43–0.83; p = 0.002) y una reducción significativa en metástasis a distancia (HR 0.58; IC 95 % 0.39–0.87; p = 0.009) frente a terapia endocrina sola, demostrando una clara divergencia biológica respecto a las pacientes posmenopáusicas.'
  });

  // 8. Caso BrighTNess 3eca99be-231a-4e55-9e6e-3fad47560414
  console.log('8. Caso BrighTNess (3eca99be)...');
  await updateQuestion('3eca99be-231a-4e55-9e6e-3fad47560414', {
    rationale:
      'En pacientes con cáncer de mama triple negativo en estadio II-III donde no se dispone de pembrolizumab, la incorporación de carboplatino a la quimioterapia neoadyuvante basada en taxanos y antraciclinas incrementa notablemente la pCR. En el ensayo BrighTNess, el régimen con carboplatino, paclitaxel y veliparib logró una pCR del 53 % (168 de 316) frente al 31 % (49 de 158) con paclitaxel solo (p < 0.0001). En el ensayo CALGB 40603, la adición de carboplatino aumentó significativamente la pCR en mama y axila (54 % vs 41 %; p = 0.0029).'
  });
  await updateOption('3eca99be-231a-4e55-9e6e-3fad47560414', 'D', {
    explanation:
      'Correcta. En ausencia de inmunoterapia (Tier 3), los ensayos aleatorizados BrighTNess y CALGB 40603 demostraron que la adición de carboplatino a la quimioterapia con taxanos y antraciclinas incrementa significativamente la tasa de respuesta patológica completa (53 % con carboplatino y veliparib vs 31 % con paclitaxel solo en BrighTNess, p < 0.0001; y 54 % vs 41 % en CALGB 40603, p = 0.0029).'
  });

  console.log('\n✅ Las 8 piezas fueron actualizadas exitosamente en la BD.');
}

main().catch((err) => {
  console.error('Error:', err);
  process.exit(1);
});
