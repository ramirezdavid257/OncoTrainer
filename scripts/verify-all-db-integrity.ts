import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient';
import { checkTextIntegrity } from '../pipeline/src/verify/utils/textIntegrity';

async function verifyAll() {
  const sb = createPipelineSupabaseClient();
  const { data: trials, error: tErr } = await sb.from('trials').select('id, acronym, key_results');
  if (tErr) throw tErr;

  let trialFailures = 0;
  for (const t of trials || []) {
    const { passed, failures } = checkTextIntegrity([t.key_results]);
    if (!passed) {
      console.log(`[TRIAL BROKEN] ${t.acronym} (${t.id.slice(0, 8)}):`, failures);
      trialFailures++;
    }
  }

  const { data: questions, error: qErr } = await sb.from('questions').select('id, title, vignette, rationale');
  if (qErr) throw qErr;

  const { data: options, error: oErr } = await sb.from('question_options').select('question_id, letter, body');
  if (oErr) throw oErr;

  const optionsByQuestion = new Map<string, Array<{ letter: string; body: string }>>();
  for (const o of options || []) {
    if (!optionsByQuestion.has(o.question_id)) optionsByQuestion.set(o.question_id, []);
    optionsByQuestion.get(o.question_id)!.push(o);
  }

  let questionFailures = 0;
  for (const q of questions || []) {
    const texts = [q.vignette, q.rationale];
    const qOpts = optionsByQuestion.get(q.id) || [];
    for (const opt of qOpts) texts.push(opt.body);

    const { passed, failures } = checkTextIntegrity(texts);
    if (!passed) {
      console.log(`[QUESTION BROKEN] ${q.title} (${q.id.slice(0, 8)}):`, failures);
      questionFailures++;
    }
  }

  console.log(`\n=== VERIFICATION RESULT ===`);
  console.log(`Total Trials Checked: ${trials?.length || 0} (Broken: ${trialFailures})`);
  console.log(`Total Questions Checked: ${questions?.length || 0} (Broken: ${questionFailures})`);

  if (trialFailures === 0 && questionFailures === 0) {
    console.log('ALL DB PIECES PASSED TEXT INTEGRITY CHECK! PERFECT 0 FAILURES!');
  } else {
    process.exit(1);
  }
}

verifyAll().catch(e => {
  console.error(e);
  process.exit(1);
});
