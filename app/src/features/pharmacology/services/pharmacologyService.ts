import { supabase } from '../../../lib/supabase';

export interface DrugFamilyItem {
  id: string;
  slug: string;
  name: string;
  short_label: string;
  mechanism: string | null;
  moa_template: string | null;
  sort: number;
}

export interface DrugTierInfo {
  tier: number;
  available: boolean;
  notes: string | null;
}

export interface DrugAdverseEventItem {
  id: string;
  toxicity_id: string | null;
  event: string;
  frequency: string | null;
  management: string | null;
  must_know: boolean;
}

export interface DrugDetailItem {
  id: string;
  generic_name: string;
  abbreviation: string | null;
  brand_names: string[];
  family_id: string | null;
  familyName: string | null;
  mechanism: string | null;
  target: string | null;
  moa_template: string | null;
  routes: string[];
  usual_dosing: string | null;
  premedication: string | null;
  renal_adjustment: string | null;
  hepatic_adjustment: string | null;
  interactions: string | null;
  monitoring: string | null;
  pearls: string | null;
  tiers: DrugTierInfo[];
  adverseEvents: DrugAdverseEventItem[];
}

export interface ToxicityGradeItem {
  grade: number;
  definition: string;
  management: string;
  rescue: string | null;
  resume_rule: string | null;
}

export interface ToxicityItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  ctcae_term: string | null;
  summary: string | null;
  grades: ToxicityGradeItem[];
}

export interface PharmacologyCatalog {
  families: DrugFamilyItem[];
  drugs: DrugDetailItem[];
  toxicities: ToxicityItem[];
}

export const pharmacologyService = {
  async getCatalog(): Promise<PharmacologyCatalog> {
    let families: DrugFamilyItem[] = [];
    let rawDrugs: Array<{
      id: string;
      generic_name: string;
      abbreviation: string | null;
      brand_names: string[];
      family_id: string | null;
      mechanism: string | null;
      target: string | null;
      moa_template: string | null;
      routes: string[];
      usual_dosing: string | null;
      premedication: string | null;
      renal_adjustment: string | null;
      hepatic_adjustment: string | null;
      interactions: string | null;
      monitoring: string | null;
      pearls: string | null;
    }> = [];
    let rawTiers: Array<{
      drug_id: string;
      tier: number;
      available: boolean;
      notes: string | null;
    }> = [];
    let rawAes: Array<{
      id: string;
      drug_id: string;
      toxicity_id: string | null;
      event: string;
      frequency: string | null;
      management: string | null;
      must_know: boolean;
      sort: number;
    }> = [];
    let rawToxicities: Array<{
      id: string;
      slug: string;
      name: string;
      category: string;
      ctcae_term: string | null;
      summary: string | null;
    }> = [];
    let rawGrades: Array<{
      toxicity_id: string;
      grade: number;
      definition: string;
      management: string;
      rescue: string | null;
      resume_rule: string | null;
    }> = [];

    try {
      const [famRes, drugRes, toxRes] = await Promise.all([
        supabase
          .from('drug_families')
          .select('id, slug, name, short_label, mechanism, moa_template, sort')
          .eq('status', 'published')
          .order('sort', { ascending: true }),
        supabase
          .from('drugs')
          .select(
            'id, generic_name, abbreviation, brand_names, family_id, mechanism, target, moa_template, routes, usual_dosing, premedication, renal_adjustment, hepatic_adjustment, interactions, monitoring, pearls',
          )
          .eq('status', 'published')
          .order('generic_name', { ascending: true }),
        supabase
          .from('toxicities')
          .select('id, slug, name, category, ctcae_term, summary')
          .eq('status', 'published')
          .order('name', { ascending: true }),
      ]);

      families = (famRes?.data as DrugFamilyItem[]) || [];
      rawDrugs = (drugRes?.data as typeof rawDrugs) || [];
      rawToxicities = (toxRes?.data as typeof rawToxicities) || [];
    } catch {
      families = [];
      rawDrugs = [];
      rawToxicities = [];
    }

    if (rawDrugs.length > 0) {
      try {
        const [tierRes, aeRes] = await Promise.all([
          supabase
            .from('drug_tier_availability')
            .select('drug_id, tier, available, notes')
            .order('tier', { ascending: true }),
          supabase
            .from('drug_adverse_events')
            .select('id, drug_id, toxicity_id, event, frequency, management, must_know, sort')
            .order('sort', { ascending: true }),
        ]);
        rawTiers = (tierRes?.data as typeof rawTiers) || [];
        rawAes = (aeRes?.data as typeof rawAes) || [];
      } catch {
        rawTiers = [];
        rawAes = [];
      }
    }

    if (rawToxicities.length > 0) {
      try {
        const gradeRes = await supabase
          .from('toxicity_grades')
          .select('toxicity_id, grade, definition, management, rescue, resume_rule')
          .order('grade', { ascending: true });
        rawGrades = (gradeRes?.data as typeof rawGrades) || [];
      } catch {
        rawGrades = [];
      }
    }

    const familyMap = new Map(families.map((f) => [f.id, f]));
    const tiersByDrug = new Map<string, DrugTierInfo[]>();
    for (const row of rawTiers) {
      const list = tiersByDrug.get(row.drug_id) || [];
      list.push({ tier: row.tier, available: row.available, notes: row.notes });
      tiersByDrug.set(row.drug_id, list);
    }

    const aesByDrug = new Map<string, DrugAdverseEventItem[]>();
    for (const row of rawAes) {
      const list = aesByDrug.get(row.drug_id) || [];
      list.push({
        id: row.id,
        toxicity_id: row.toxicity_id,
        event: row.event,
        frequency: row.frequency,
        management: row.management,
        must_know: row.must_know,
      });
      aesByDrug.set(row.drug_id, list);
    }

    const gradesByTox = new Map<string, ToxicityGradeItem[]>();
    for (const row of rawGrades) {
      const list = gradesByTox.get(row.toxicity_id) || [];
      list.push({
        grade: row.grade,
        definition: row.definition,
        management: row.management,
        rescue: row.rescue,
        resume_rule: row.resume_rule,
      });
      gradesByTox.set(row.toxicity_id, list);
    }

    const drugs: DrugDetailItem[] = rawDrugs.map((d) => {
      const fam = d.family_id ? familyMap.get(d.family_id) : undefined;
      return {
        ...d,
        brand_names: d.brand_names || [],
        routes: d.routes || [],
        familyName: fam?.name ?? null,
        moa_template: d.moa_template || fam?.moa_template || null,
        tiers: tiersByDrug.get(d.id) || [],
        adverseEvents: aesByDrug.get(d.id) || [],
      };
    });

    const toxicities: ToxicityItem[] = rawToxicities.map((tox) => ({
      ...tox,
      grades: gradesByTox.get(tox.id) || [],
    }));

    return { families, drugs, toxicities };
  },
};
