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

async function updateOption(questionId: string, letter: string, updates: { explanation?: string; body?: string }) {
  const { error } = await supabase.from('question_options').update(updates).eq('question_id', questionId).eq('letter', letter);
  if (error) throw new Error(`Failed to update option ${questionId} ${letter}: ${error.message}`);
}

async function main() {
  console.log('--- Aplicando ajustes finos en question_options ---');

  // 1. cae31eeb Opt D (quitar SG inmadura de TROPiCS-02)
  await updateOption('cae31eeb-5147-4371-9928-8acb00c2913b', 'D', {
    explanation: 'Correcta. En el ensayo fase III TROPiCS-02, en pacientes con cáncer de mama avanzado RH+/HER2− endocrino-resistente que habían recibido al menos dos líneas de quimioterapia previa, el anticuerpo conjugado anti-Trop-2 sacituzumab govitecan demostró una prolongación estadísticamente significativa de la supervivencia libre de progresión (5.5 meses vs 4.0 meses; HR 0.66; IC 95 % 0.53–0.83; p = 0.0003) frente a quimioterapia estándar.'
  });
  console.log('✓ cae31eeb Opt D corregida');

  // 2. 371e614b Opt E (APT iDFS 3 años en vez de 7 años)
  await updateOption('371e614b-b12a-4f69-8749-99cd6a5705e7', 'E', {
    explanation: 'Correcta. En tumores pequeños con ganglios negativos (pT1a/b pN0, ≤1 cm) o hasta 3 cm pN0, el esquema APT de Tolaney et al. (paclitaxel semanal + trastuzumab por 12 semanas, completando 1 año de trastuzumab) proporciona un control oncológico sobresaliente (iDFS a 3 años del 98.7 %; IC 95 % 97.6–99.8) sin la toxicidad de las antraciclinas ni de regímenes poliquimioterápicos pesados.'
  });
  console.log('✓ 371e614b Opt E corregida');

  // 3. 08928c8f Opt C (abemaciclib reducción)
  await updateOption('08928c8f-3ee6-4a47-85ea-0f83a3bfa4cd', 'C', {
    explanation: 'Incorrecta. La gran mayoría de los pacientes toleran adecuadamente abemaciclib tras la primera reducción de dosis a 100 mg; suspender definitivamente priva a la paciente del beneficio en supervivencia.'
  });
  console.log('✓ 08928c8f Opt C corregida');

  // 4. 03c8d34e Opt C (neratinib diarrea)
  await updateOption('03c8d34e-ce8a-4dda-a820-aa99cf8c20d8', 'C', {
    explanation: 'Incorrecta. Neratinib induce diarrea de grado 3 con elevada frecuencia sin profilaxis; requiere asociarse a capecitabina y profilaxis obligada con loperamida desde el día 1.'
  });
  console.log('✓ 03c8d34e Opt C corregida');

  // 5. 96fff277 Opt B (mortalidad hormonoterapia)
  await updateOption('96fff277-fc0c-40ff-970f-0e10f595818b', 'B', {
    explanation: 'Incorrecta. La hormonoterapia reduce significativamente la mortalidad y nunca debe omitirse.'
  });
  console.log('✓ 96fff277 Opt B corregida');

  // 6. 13822153 Opt C (discordancia HER2)
  await updateOption('13822153-1c9e-4b0e-9381-daa841a1750a', 'C', {
    explanation: 'Correcta. Existe discordancia en la expresión de receptores hormonales y HER2 entre el tumor primario y las lesiones metastásicas en una proporción sustancial de casos. Las guías internacionales (ESMO 2026 y NCCN) establecen categóricamente que ante una discordancia confirmada por biopsia de la metástasis, la selección del tratamiento sistémico debe guiarse por la biología del tejido metastásico más reciente, indicando en este caso el estándar anti-HER2 con THP.'
  });
  console.log('✓ 13822153 Opt C corregida');

  // 7. 7b5a0e19 Opt D (SRS control local)
  await updateOption('7b5a0e19-7b1b-43db-9c5a-09c882dae91d', 'D', {
    explanation: 'Correcta. En pacientes con oligometástasis cerebrales (1 a 4 lesiones) de cáncer de mama, la radiocirugía estereotáctica (SRS) es el tratamiento ablativo local de elección sobre la radioterapia holocraneal (WBRT). La SRS logra un control local equivalente con un perfil de toxicidad marcadamente superior, preservando la función neurocognitiva, la memoria y la calidad de vida.'
  });
  console.log('✓ 7b5a0e19 Opt D corregida');

  // 8. 8db98c95 Opt C (HER2CLIMB cifras literales)
  await updateOption('8db98c95-ce0c-4b7d-8d26-f610267f5e00', 'C', {
    explanation: 'Correcta. En este subgrupo con metástasis cerebrales, la adición de tucatinib redujo significativamente el riesgo de progresión o muerte (HR 0.48; IC 95 % 0.34 a 0.69; p < 0.001; mediana de PFS 7.6 vs 5.4 meses) y mejoró la supervivencia global (HR 0.66; p = 0.005), siendo una opción de referencia indiscutible.'
  });
  console.log('✓ 8db98c95 Opt C corregida');

  console.log('--- Ajustes finos aplicados con éxito ---');
}

main().catch(err => {
  console.error('ERROR:', err);
  process.exit(1);
});
