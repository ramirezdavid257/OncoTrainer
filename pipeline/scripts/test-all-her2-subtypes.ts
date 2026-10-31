import { createPipelineSupabaseClient } from '../src/db/supabaseClient';
import { classifyMolecularSubtypes } from '../src/utils/molecularSubtype';

async function main() {
  const supabase = createPipelineSupabaseClient();
  const { data: sc } = await supabase.from('scenarios').select('id').eq('slug', 'her2-temprano').single();
  const { data: questions, error } = await supabase
    .from('questions')
    .select('id, title, vignette, vignette_data, stem, molecular_subtypes, status')
    .eq('scenario_id', sc!.id)
    .order('title');

  if (error || !questions) {
    console.error('Error fetching questions:', error);
    process.exit(1);
  }

  console.log(`Analyzing ${questions.length} questions in her2-temprano:`);
  let matches = 0;
  let discrepancies = 0;

  for (const q of questions) {
    const classification = classifyMolecularSubtypes({
      vignette_data: q.vignette_data,
      vignette: q.vignette,
      title: q.title,
      stem: q.stem
    });

    const declared = q.molecular_subtypes || [];
    const classified = classification.subtypes;

    const setDeclared = new Set(declared);
    const setClassified = new Set(classified);
    const isExactMatch = declared.length === classified.length && declared.every((st: string) => setClassified.has(st));

    const statusMark = isExactMatch ? 'MATCH' : 'MISMATCH';
    if (isExactMatch) {
      matches++;
    } else {
      discrepancies++;
    }

    console.log(`[${statusMark}] ${q.id.slice(0, 8)} | ${q.title.slice(0, 45)}...`);
    console.log(`  Declared:   ${JSON.stringify(declared)}`);
    console.log(`  Classified: ${JSON.stringify(classified)}`);
    if (classification.warnings.length) {
      console.log(`  Warnings:   ${classification.warnings.join('; ')}`);
    }
  }

  console.log(`\nSummary: ${matches} matches, ${discrepancies} discrepancies.`);
}

main().catch(console.error);
