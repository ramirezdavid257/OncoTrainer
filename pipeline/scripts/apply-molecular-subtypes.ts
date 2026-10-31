import { createPipelineSupabaseClient } from '../src/db/supabaseClient';
import {
  classifyMolecularSubtypes,
  extractBiomarkers,
  MOLECULAR_SUBTYPE_LABELS
} from '../src/utils/molecularSubtype';

async function run() {
  const supabase = createPipelineSupabaseClient();

  const { data: scenario, error: scErr } = await supabase
    .from('scenarios')
    .select('id, name')
    .eq('slug', 'her2-temprano')
    .single();

  if (scErr || !scenario) {
    console.error('Error fetching scenario her2-temprano:', scErr);
    process.exit(1);
  }

  const { data: questions, error: qErr } = await supabase
    .from('questions')
    .select('id, title, vignette, vignette_data, stem, version, status')
    .eq('scenario_id', scenario.id)
    .order('title');

  if (qErr || !questions) {
    console.error('Error fetching questions:', qErr);
    process.exit(1);
  }

  console.log(`Reclasificando ${questions.length} preguntas de '${scenario.name}'...`);

  const reportRows: Array<{
    shortId: string;
    title: string;
    re: string;
    rp: string;
    ki67: string;
    her2: string;
    subtypes: string;
    status: string;
  }> = [];

  for (const q of questions) {
    const classification = classifyMolecularSubtypes({
      vignette_data: q.vignette_data,
      vignette: q.vignette,
      title: q.title,
      stem: q.stem
    });

    const profile = classification.extractedProfile;

    // Actualizar molecular_subtypes en questions
    const { error: updErr } = await supabase
      .from('questions')
      .update({ molecular_subtypes: classification.subtypes })
      .eq('id', q.id);

    if (updErr) {
      console.error(`Error actualizando pregunta ${q.id}:`, updErr);
      process.exit(1);
    }

    // Registrar evento en review_events
    const { error: revErr } = await supabase.from('review_events').insert({
      entity_type: 'question',
      entity_id: q.id,
      version: q.version,
      from_status: q.status,
      to_status: q.status,
      actor: null,
      actor_type: 'system',
      note: 'Clasificación por subtipo molecular'
    });

    if (revErr) {
      console.error(`Error insertando review_event para ${q.id}:`, revErr);
      process.exit(1);
    }

    const reStr = profile.re_pct !== null && profile.re_pct !== undefined ? `${profile.re_pct} %` : '—';
    const rpStr = profile.rp_pct !== null && profile.rp_pct !== undefined ? `${profile.rp_pct} %` : '—';
    const kiStr = profile.ki67_pct !== null && profile.ki67_pct !== undefined ? `${profile.ki67_pct} %` : '—';
    let her2Str = '—';
    if (profile.her2_status === 'positive') her2Str = '3+ / Pos';
    else if (profile.her2_status === 'equivocal') her2Str = '2+ (equívoco)';
    else if (profile.her2_status === 'negative') her2Str = '0-1+ / Neg';

    const formattedSubtypes = classification.subtypes
      .map((st) => MOLECULAR_SUBTYPE_LABELS[st] || st)
      .join(', ');

    reportRows.push({
      shortId: q.id.slice(0, 8),
      title: q.title,
      re: reStr,
      rp: rpStr,
      ki67: kiStr,
      her2: her2Str,
      subtypes: formattedSubtypes,
      status: q.status
    });
  }

  console.log('\n### Tabla de Clasificación Molecular — Escenario her2-temprano\n');
  console.log('| ID corto | Título | RE | RP | Ki-67 | HER2 | Subtipos asignados | Estado |');
  console.log('|---|---|---|---|---|---|---|---|');
  for (const r of reportRows) {
    console.log(`| \`${r.shortId}\` | ${r.title} | ${r.re} | ${r.rp} | ${r.ki67} | ${r.her2} | **${r.subtypes}** | ${r.status} |`);
  }
}

run().catch(console.error);
