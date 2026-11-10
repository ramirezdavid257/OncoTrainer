import { executeRemoteSql } from './remote-sql';

async function main() {
  const trials = await executeRemoteSql(`
    SELECT id, acronym, title, year, phase, n, primary_endpoint, hr, ci_low, ci_high, p_value, doi, status, abstract_snapshot
    FROM trials
    WHERE acronym ILIKE ANY(ARRAY['%TAILOR%', '%RxPONDER%', '%monarchE%', '%NATALEE%', '%OlympiA%', '%TEXT%', '%SOFT%', '%MINDACT%', '%ATAC%', '%BIG 1-98%', '%Onyx%', '%monarch%'])
       OR abstract_snapshot ILIKE '%recurrence score%'
       OR abstract_snapshot ILIKE '%abemaciclib%'
       OR abstract_snapshot ILIKE '%ribociclib%'
       OR abstract_snapshot ILIKE '%tamoxifen%'
       OR abstract_snapshot ILIKE '%aromatase%'
    ORDER BY acronym ASC;
  `);

  console.log(`Ensayos encontrados (${trials.length}):`);
  for (const t of trials) {
    console.log(`\n- [${t.acronym}] (${t.year}, Fase ${t.phase}, n=${t.n}) status=${t.status}`);
    console.log(`    Título: ${t.title}`);
    console.log(`    DOI: ${t.doi}`);
    console.log(`    Primary Endpoint: ${t.primary_endpoint} | HR: ${t.hr} (IC: ${t.ci_low}-${t.ci_high}), p: ${t.p_value}`);
    console.log(`    Abstract: ${t.abstract_snapshot?.slice(0, 180)}...`);
  }
}

main().catch(console.error);
