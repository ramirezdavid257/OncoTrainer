import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient';
import * as fs from 'fs';

const ACTIVE_16_IDS = [
  'ff4c64f0-1b48-4960-b21e-e5832b5f7c14', // 34cee02a
  'e7714cac-ecbc-4599-a2f4-f1c5602430c7', // 4ad2ad42
  '293b1adf-2cde-49f4-85c2-8990fe9f6e55', // 3c5e9fc2
  'c5500f3c-fdec-4201-ba78-e50478338dba', // 1485f471
  '1a7ed325-7620-4349-b15e-b57eb3f136f4', // 2a2f6684
  '4b4bbd2d-1f9e-4aa7-978e-a676845e9a1e', // 627663dd
  'c14f7e69-3e99-46ce-a896-257712ee9341', // 99228071
  'c63296d3-95c4-4888-ae5c-5cc45c4171e0', // a66bc9cd
  '2aced0ba-6d60-4e7e-9f64-80b200454298', // c499df68
  '49209cac-1fa3-4688-8ae5-f4de4d0d6995', // d26c84b2
  'ba7439ec-71de-4b14-9c36-e1264295864c', // eadbbe1d
  '54dc31a1-c651-4876-be30-b7d90ac7d18f', // 4aedff40
  'a083015b-856b-45be-ad7f-890394d4b546', // 9030a20a
  '5196e9cc-62df-4fe9-aa66-f4fa59aeaabf', // fc91bca6
  '50adf779-c85c-437c-b8a0-7af207526175', // 900e7a41
  '93e63682-a87d-4130-be91-aee7d78c4ae7'  // bdf226d4
];

const AUTO_VERIFIED_3_IDS = [
  '15953151-d97a-4052-8ce1-4e162d4cd932',
  '687ecd79-af06-4f8e-ab09-8e1fe3a718b0',
  'cf5b8b2c-c562-4b05-9173-54f565034a8e'
];

async function main() {
  const sb = createPipelineSupabaseClient();

  const { data: questions, error: qErr } = await sb
    .from('questions')
    .select('*, scenarios(slug, name)')
    .in('id', [...ACTIVE_16_IDS, ...AUTO_VERIFIED_3_IDS]);

  if (qErr) {
    console.error('Error fetching questions:', qErr);
    return;
  }

  const { data: options, error: oErr } = await sb
    .from('question_options')
    .select('*')
    .in('question_id', [...ACTIVE_16_IDS, ...AUTO_VERIFIED_3_IDS]);

  if (oErr) {
    console.error('Error fetching options:', oErr);
    return;
  }

  const { data: qTrials, error: qtErr } = await sb
    .from('question_trials')
    .select('*, trials(*)')
    .in('question_id', [...ACTIVE_16_IDS, ...AUTO_VERIFIED_3_IDS]);

  if (qtErr) {
    console.error('Error fetching trials:', qtErr);
    return;
  }

  const { data: reviewEvents, error: reErr } = await sb
    .from('review_events')
    .select('*')
    .in('entity_id', [...ACTIVE_16_IDS, ...AUTO_VERIFIED_3_IDS])
    .order('created_at', { ascending: false });

  if (reErr) {
    console.error('Error fetching review_events:', reErr);
    return;
  }

  console.log(`Loaded ${questions.length} questions, ${options?.length} options, ${qTrials?.length} trials, ${reviewEvents?.length} events.`);

  const fullData = questions.map(q => {
    const qOpts = (options || []).filter(o => o.question_id === q.id).sort((a, b) => a.letter.localeCompare(b.letter));
    const qTrs = (qTrials || []).filter(qt => qt.question_id === q.id).map(qt => qt.trials);
    const qEvs = (reviewEvents || []).filter(re => re.entity_id === q.id);
    return {
      question: q,
      options: qOpts,
      trials: qTrs,
      events: qEvs
    };
  });

  fs.writeFileSync('scripts/detailed-19-pieces.json', JSON.stringify(fullData, null, 2), 'utf-8');
  console.log('Saved to scripts/detailed-19-pieces.json');
}

main().catch(console.error);
