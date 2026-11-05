import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient';

async function verifyAll19() {
  const sb = createPipelineSupabaseClient();

  const auto3 = ['15953151-d97a-4052-8ce1-4e162d4cd932', '687ecd79-af06-4f8e-ab09-8e1fe3a718b0', 'cf5b8b2c-c562-4b05-9173-54f565034a8e'];
  
  const regen16 = [
    '3d0ce28c-dd98-485e-9da6-008436012a9f', // ff4c64f0 / 34cee02a
    'a6b80bd0-1912-4810-8cd4-403d6317be3b', // e7714cac / 4ad2ad42
    'bc9ee6f4-3638-4e70-a5c9-68a6fe1140d8', // 293b1adf / 3c5e9fc2
    'c7f3393c-f256-4336-9b1d-73e622f06f7f', // c5500f3c / 1485f471
    '0b150529-5333-4eb5-83da-ea6314301a54', // 1a7ed325 / 2a2f6684
    '11205aea-c410-4852-93bd-09d2bfbbe20d', // 4b4bbd2d / 627663dd
    '8776b407-5be5-4f72-9ac1-8284776d32be', // c14f7e69 / 99228071
    '8a54306f-2e21-4e42-b1c3-468363f803ac', // c63296d3 / a66bc9cd
    'dfed3d9e-2618-49f2-b3bc-3daf1c21f88b', // 2aced0ba / c499df68
    '9f8f2afa-0eed-4503-b813-f4b53d9b755b', // 49209cac / d26c84b2
    '3a84b945-5187-48db-a7b9-d001a7ef5e3d', // ba7439ec / eadbbe1d
    '66cf5f16-78ae-4bf8-8f63-b0573a4f267f', // 54dc31a1 / 4aedff40
    'e1ea6d87-74af-47dc-a393-e8da7643fd7e', // a083015b / 9030a20a
    '4c385a74-e040-40ba-a9fe-f8311dadc8b7', // 5196e9cc / fc91bca6
    '601de8f9-5f07-4ea9-84a9-8b319554e99d', // 50adf779 / 900e7a41
    'fcf93892-687d-44d9-99d4-507ee6b8b14e'  // 93e63682 / bdf226d4
  ];

  const all19 = [...auto3, ...regen16];

  const { data: rows, error } = await sb
    .from('questions')
    .select('id, version, status, title, tier, scenario_id, scenarios(slug)')
    .in('id', all19);

  if (error) {
    console.error(error);
    return;
  }

  console.log(`=== STATUS OF ALL 19 PIECES ===`);
  console.log(`Total queried: ${rows.length}`);
  const notAutoVerified = rows.filter(r => r.status !== 'auto_verified');
  console.log(`Pieces with status != 'auto_verified': ${notAutoVerified.length}`);
  for (const r of rows) {
    console.log(`- [${r.id.slice(0, 8)}] v${r.version} | ${r.status} | Tier ${r.tier} | ${r.scenarios?.slug} | ${r.title?.slice(0, 45)}`);
  }

  // Check public questions count
  const { count, error: cErr } = await sb
    .from('questions_public')
    .select('*', { count: 'exact', head: true });
  console.log(`\nquestions_public count: ${count} (must be 225)`);
}

verifyAll19().catch(console.error);
