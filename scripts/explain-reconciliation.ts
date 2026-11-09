import { executeRemoteSql } from './remote-sql';

async function main() {
  // Let's see the history of published questions count
  // We can query all questions that had published status at any point, or count by scenarios
  const query = `
    SELECT scenario_id, count(*) as count
    FROM (
      SELECT DISTINCT ON (id) id, version, status, tier, scenario_id
      FROM questions
      ORDER BY id, version DESC
    ) q
    WHERE q.status = 'published'
    GROUP BY scenario_id;
  `;
  const byScenario = await executeRemoteSql(query);
  console.log('Published por escenario:');
  console.table(byScenario);

  // Check 246ca23d and ed465a76 specifically
  const q246 = await executeRemoteSql(`
    SELECT id, version, status, tier, title, created_at 
    FROM questions 
    WHERE id::text LIKE '246ca23d%' OR id::text LIKE 'ed465a76%';
  `);
  console.log('\n246ca23d y ed465a76:');
  console.table(q246);

  // Check their predecessors: e19c95a7, 8a746a67, f7d934ce, e3183cc0
  const pred = await executeRemoteSql(`
    SELECT id, version, status, tier, title, created_at 
    FROM questions 
    WHERE id::text LIKE 'e19c95a7%' OR id::text LIKE '8a746a67%' OR id::text LIKE 'f7d934ce%' OR id::text LIKE 'e3183cc0%';
  `);
  console.log('\nPredecesores:');
  console.table(pred);

  // Check ed5acff6, d83890a2, 123ee13e, 6052605b
  const others = await executeRemoteSql(`
    SELECT id, version, status, tier, title, created_at 
    FROM questions 
    WHERE id::text LIKE 'ed5acff6%' OR id::text LIKE 'd83890a2%' OR id::text LIKE '123ee13e%' OR id::text LIKE '6052605b%';
  `);
  console.log('\nOtras piezas retiradas/regeneradas:');
  console.table(others);
}

main().catch(console.error);
