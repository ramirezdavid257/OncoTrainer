import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient';
import * as fs from 'fs';

async function main() {
  const sb = createPipelineSupabaseClient();
  const targetPrefixes = [
    '4ad2ad42', '34cee02a', '9030a20a', '4aedff40', 
    'fc91bca6', '900e7a41', 'c499df68', '627663dd', 
    '2a2f6684', 'bdf226d4', '99228071', '3c5e9fc2', 
    '1485f471', 'a66bc9cd', 'eadbbe1d', 'd26c84b2'
  ];

  const autoVerifiedPrefixes = ['15953151', '687ecd79', 'cf5b8b2c'];

  const { data: allQuestions, error: qErr } = await sb
    .from('questions')
    .select('*')
    .order('created_at', { ascending: false });

  if (qErr || !allQuestions) {
    console.error('Error fetching questions:', qErr);
    return;
  }

  const { data: allOptions, error: optErr } = await sb
    .from('question_options')
    .select('*')
    .order('sort_order', { ascending: true });

  if (optErr) console.error('Opt error:', optErr);

  const { data: qTrials, error: qtErr } = await sb
    .from('question_trials')
    .select('*, trials(*)');

  if (qtErr) console.error('QT error:', qtErr);

  const { data: allEvents, error: evErr } = await sb
    .from('review_events')
    .select('*')
    .order('created_at', { ascending: false });

  if (evErr) console.error('EV error:', evErr);

  // Group options by question_id
  const optionsByQ = new Map<string, any[]>();
  for (const opt of allOptions || []) {
    const list = optionsByQ.get(opt.question_id) || [];
    list.push(opt);
    optionsByQ.set(opt.question_id, list);
  }

  // Group trials by question_id
  const trialsByQ = new Map<string, any[]>();
  for (const qt of qTrials || []) {
    const list = trialsByQ.get(qt.question_id) || [];
    list.push(qt.trials);
    trialsByQ.set(qt.question_id, list);
  }

  // Group events by target_id
  const eventsByTarget = new Map<string, any[]>();
  for (const ev of allEvents || []) {
    const list = eventsByTarget.get(ev.target_id) || [];
    list.push(ev);
    eventsByTarget.set(ev.target_id, list);
  }

  console.log('--- 3 AUTO_VERIFIED PIECES ---');
  for (const prefix of autoVerifiedPrefixes) {
    const match = allQuestions.find(q => q.id.toLowerCase().startsWith(prefix) && q.status === 'auto_verified');
    if (match) {
      console.log(`Found auto_verified: ${match.id} (v${match.version}) scenario: ${match.scenario_id}`);
    } else {
      const anyMatch = allQuestions.find(q => q.id.toLowerCase().startsWith(prefix));
      console.log(`Prefix ${prefix}: status=${anyMatch?.status}, id=${anyMatch?.id}`);
    }
  }

  console.log('\n--- 16 CHANGES_REQUESTED PIECES ---');
  const detailedResults: any[] = [];

  for (const prefix of targetPrefixes) {
    // Find all versions with this prefix or lineage
    // First find any question matching prefix directly
    const directMatch = allQuestions.find(q => q.id.toLowerCase().startsWith(prefix));
    if (!directMatch) {
      console.log(`Prefix ${prefix}: NOT FOUND`);
      continue;
    }

    // Now trace forward to latest version that is active (superseded_by is null or status is changes_requested)
    let current = directMatch;
    while (current.superseded_by) {
      const next = allQuestions.find(q => q.id === current.superseded_by);
      if (next) {
        current = next;
      } else {
        break;
      }
    }

    const qOpts = optionsByQ.get(current.id) || [];
    const qTrs = trialsByQ.get(current.id) || [];
    const qEvs = eventsByTarget.get(current.id) || eventsByTarget.get(directMatch.id) || [];

    const regenEvent = qEvs.find(e => e.verdict === 'regen' || e.action === 'regen' || (e.notes && e.notes.length > 0));

    console.log(`\n======================================================`);
    console.log(`Prefix: ${prefix} -> Active ID: ${current.id.slice(0, 8)} (v${current.version}) [${current.status}]`);
    console.log(`Scenario: ${current.scenario_id} | Tier: ${current.tier}`);
    console.log(`Title: ${current.title}`);
    console.log(`Review note / verdict notes: ${regenEvent?.notes || 'None'}`);

    detailedResults.push({
      prefix,
      initial_id: directMatch.id,
      active_id: current.id,
      version: current.version,
      status: current.status,
      scenario_id: current.scenario_id,
      tier: current.tier,
      difficulty: current.difficulty,
      competency: current.competency,
      kind: current.kind,
      title: current.title,
      vignette: current.vignette,
      stem: current.stem,
      rationale: current.rationale,
      guideline_ref: current.guideline_ref,
      options: qOpts,
      trials: qTrs,
      review_event: regenEvent
    });
  }

  fs.writeFileSync('scripts/target-16-details.json', JSON.stringify(detailedResults, null, 2), 'utf-8');
  console.log('\nWrote details to scripts/target-16-details.json');
}

main().catch(console.error);
