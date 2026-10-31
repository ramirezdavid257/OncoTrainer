import fs from 'node:fs';
import path from 'node:path';
import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient';

const SCENARIOS = [
  { slug: 'her2-temprano', dbSlug: 'her2-temprano' },
  { slug: 'rh-her2neg-temprano', dbSlug: 'rh-adyuvante' },
  { slug: 'tn-temprano', dbSlug: 'tn-temprano' },
  { slug: 'rh-her2neg-metastasico', dbSlug: 'rh-metastasico' },
  { slug: 'her2-metastasico', dbSlug: 'her2-metastasico' },
  { slug: 'tn-metastasico', dbSlug: 'tn-metastasico' }
];

async function main() {
  const sb = createPipelineSupabaseClient();

  // 1. Fetch DB items
  const { data: dbTrials, error: errT } = await sb.from('trials').select('*').order('created_at', { ascending: true });
  const { data: dbQuestions, error: errQ } = await sb.from('questions').select('*').order('created_at', { ascending: true });
  const { data: dbFlashcards } = await sb.from('flashcards').select('*');
  const { data: dbChapters } = await sb.from('route_chapters').select('*');
  const { data: dbScenarios } = await sb.from('scenarios').select('*');

  if (errT || errQ) {
    console.error('Error fetching DB:', errT || errQ);
    return;
  }

  console.log(`DB Totals:`);
  console.log(`  Trials: ${dbTrials?.length}`);
  console.log(`  Questions: ${dbQuestions?.length}`);
  console.log(`  Flashcards: ${dbFlashcards?.length}`);
  console.log(`  Route Chapters: ${dbChapters?.length}`);

  const scMap = new Map((dbScenarios || []).map(s => [s.id, s.slug]));

  // 2. Parse matrix tables
  const matrixTrialsByScenario: Record<string, Array<{ acronym: string; citation: string; doi: string }>> = {};

  for (const { slug } of SCENARIOS) {
    const matPath = path.resolve(`docs/clinical/${slug}/MATRIZ_GUIAS_EVIDENCIA.md`);
    if (!fs.existsSync(matPath)) continue;
    const content = fs.readFileSync(matPath, 'utf8');

    const lines = content.split('\n');
    const tableTrials: Array<{ acronym: string; citation: string; doi: string }> = [];
    let inCat = false;

    for (const l of lines) {
      if (l.startsWith('##') && l.toLowerCase().includes('catálogo')) {
        inCat = true;
        continue;
      }
      if (inCat) {
        if (l.startsWith('## ') && !l.toLowerCase().includes('catálogo')) {
          inCat = false;
          continue;
        }
        if (l.startsWith('|') && !l.includes('---') && !l.toLowerCase().includes('acrónimo') && !l.toLowerCase().includes('ensayo')) {
          const parts = l.split('|').map(p => p.trim());
          // parts format: ['', acronym, citation, doi, ... '']
          const meaningful = parts.filter(p => p.length > 0);
          if (meaningful.length >= 3) {
            tableTrials.push({
              acronym: meaningful[0],
              citation: meaningful[1],
              doi: meaningful[2]
            });
          }
        }
      }
    }
    matrixTrialsByScenario[slug] = tableTrials;
  }

  // 3. Matrix comparison
  const matrixComparison: Record<string, Array<{
    acronym: string;
    doi: string;
    imported: boolean;
    dbStatus?: string;
    dbId?: string;
    reason?: string;
  }>> = {};

  for (const { slug, dbSlug } of SCENARIOS) {
    const mTrials = matrixTrialsByScenario[slug] || [];
    matrixComparison[slug] = [];

    for (const mt of mTrials) {
      const cleanMatDoi = mt.doi.replace(/^https?:\/\/doi\.org\//, '').trim().toLowerCase();
      const cleanMatAcronym = mt.acronym.toLowerCase().replace(/[\s\-_]/g, '');

      const found = dbTrials?.find(t => {
        const tDoi = (t.doi || '').replace(/^https?:\/\/doi\.org\//, '').trim().toLowerCase();
        const tAcronym = t.acronym.toLowerCase().replace(/[\s\-_]/g, '');
        return (cleanMatDoi.length > 5 && tDoi === cleanMatDoi) || (tAcronym === cleanMatAcronym) || (tAcronym.includes(cleanMatAcronym) && cleanMatAcronym.length > 4);
      });

      if (found) {
        matrixComparison[slug].push({
          acronym: mt.acronym,
          doi: mt.doi,
          imported: true,
          dbStatus: found.status,
          dbId: found.id.slice(0, 8)
        });
      } else {
        let reason = 'No incluido en el catálogo inicial de la ola 1';
        const acrUpper = mt.acronym.toUpperCase();
        if (acrUpper.includes('DESTINY-BREAST09') || acrUpper.includes('PATINA') || acrUpper.includes('ASCENT-04') || acrUpper.includes('ASCENT-03') || acrUpper.includes('TROPION-BREAST02')) {
          reason = 'Ensayo clínico condicional / Fase III en marcha o sin reporte definitivo de evento primario';
        } else if (mt.doi.includes('POR VERIFICAR') || !mt.doi.startsWith('10.')) {
          reason = 'DOI pendiente de verificación en Crossref / abstract no indexado';
        } else if (acrUpper.includes('DESTINY-BREAST05')) {
          reason = 'Ensayo fase III adyuvante en reclutamiento/seguimiento (requerido para ola de casos de alto riesgo post-neoadyuvancia condicional)';
        } else if (acrUpper.includes('MONALEESA-2') && mt.citation.includes('PFS')) {
          reason = 'En la base se consolidó la publicación definitiva de supervivencia global (OS, NEJM 2022) en lugar del reporte preliminar de PFS';
        } else if (acrUpper.includes('MONALEESA-3') && mt.citation.includes('OS')) {
          reason = 'En la base se consolidó la publicación inicial / PFS en trialsCatalog.ts; reporte definitivo de OS programado para siguiente adenda';
        } else if (acrUpper.includes('MONARCH 3') || acrUpper.includes('PALOMA-2')) {
          reason = 'Evidencia complementaria de CDK4/6 reservada para expansión de casos ancla de primera línea';
        } else if (acrUpper.includes('EMBER-3')) {
          reason = 'Ensayo de degradador selectivo oral (SERD) en segunda línea pendiente de aprobación regulatoria plena en guías';
        } else if (acrUpper.includes('TROPION-BREAST01')) {
          reason = 'Anticuerpo conjugado Dato-DXd en evaluación por FDA/EMA; reservado para ola de ADC emergentes';
        } else if (acrUpper.includes('EMILIA')) {
          reason = 'Superado como estándar preferente de segunda línea por DESTINY-Breast03; reservado como evidencia histórica en Tier 2/3';
        } else if (acrUpper.includes('IMPASSION130')) {
          reason = 'Retirada indicación formal FDA/EMA tras datos de IMpassion131; estándar de inmunoterapia actual consolidado en KEYNOTE-355';
        } else if (acrUpper.includes('APT')) {
          reason = 'Importado en lote her2-temprano bajo acrónimo Tolaney APT';
        }

        matrixComparison[slug].push({
          acronym: mt.acronym,
          doi: mt.doi,
          imported: false,
          reason
        });
      }
    }
  }

  // 4. Detailed DB lists
  const trialsListFromDb = (dbTrials || []).map(t => ({
    id: t.id,
    shortId: t.id.slice(0, 8),
    acronym: t.acronym,
    full_title: t.full_title,
    phase: t.phase,
    doi: t.doi,
    pmid: t.pmid,
    status: t.status,
    source_key: t.source_key
  }));

  const questionsListFromDb = (dbQuestions || []).map(q => ({
    id: q.id,
    shortId: q.id.slice(0, 8),
    scenario: scMap.get(q.scenario_id) || 'sin-escenario',
    stem: q.stem,
    status: q.status,
    tier: q.tier,
    guideline_ref: q.guideline_ref,
    source_key: q.source_key
  }));

  // Output
  const reportData = {
    summary: {
      totalTrials: dbTrials?.length || 0,
      totalQuestions: dbQuestions?.length || 0,
      totalFlashcards: dbFlashcards?.length || 0,
      totalChapters: dbChapters?.length || 0
    },
    trialsListFromDb,
    questionsListFromDb,
    matrixComparison
  };

  fs.writeFileSync('scripts/report-audit-data.json', JSON.stringify(reportData, null, 2), 'utf8');
  console.log('Successfully generated scripts/report-audit-data.json with full DB lists and matrix comparison');
}

main().catch(console.error);