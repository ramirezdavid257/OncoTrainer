import { supabase } from '../../../lib/supabase';
import type { Database } from '../../../lib/database.types';
import type { AlgorithmNodeItem, AlgorithmEdgeItem } from '../../../dev/fixtures/algorithmFixtures';

export type RouteChapterRow = Database['public']['Tables']['route_chapters']['Row'];

export interface ChapterTrial {
  id: string;
  acronym: string;
  name: string;
  year: number;
  phase?: string | null;
  design?: string | null;
  sample_size?: number | null;
  comparator?: string | null;
  primary_endpoint?: string | null;
  hazard_ratio?: number | null;
  ci_lower?: number | null;
  ci_upper?: number | null;
  p_value?: string | null;
  doi?: string | null;
}

export interface ChapterDrug {
  id: string;
  generic_name: string;
  brand_name_ref?: string | null;
  mechanism_action?: string | null;
  tier_primary?: number | null;
  emphasis?: boolean;
}

export interface RouteChapterDetail extends RouteChapterRow {
  trials: ChapterTrial[];
  drugs: ChapterDrug[];
  node_ids?: string[];
  is_completed?: boolean;
}

export interface ScenarioRouteData {
  scenario: {
    id: string;
    slug: string;
    name: string;
    pathology_name?: string;
    block_name?: string;
  };
  chapters: RouteChapterDetail[];
  progress: {
    total: number;
    completed: number;
    percentage: number;
    is_route_completed: boolean;
  };
  nodes?: AlgorithmNodeItem[];
  edges?: AlgorithmEdgeItem[];
}

export interface LearnScenarioSummary {
  id: string;
  slug: string;
  name: string;
  pathology_id: string;
  pathology_name: string;
  block_id: string;
  block_name: string;
  chapters_total: number;
  chapters_completed: number;
  is_completed: boolean;
}

interface BlockNested {
  id?: string;
  name?: string;
}

interface PathologyNested {
  id?: string;
  name?: string;
  blocks?: BlockNested | BlockNested[] | null;
}

interface ProgressJoinItem {
  chapter_id: string;
  route_chapters: { scenario_id: string } | null;
}

export const learnService = {
  /**
   * Obtiene el catálogo de escenarios disponibles para la Ruta de Aprendizaje
   * con el progreso actual del alumno.
   */
  async getCatalog(): Promise<LearnScenarioSummary[]> {
    // 1. Obtener escenarios con patología y bloque
    const { data: scenarios, error: scenError } = await supabase
      .from('scenarios')
      .select(`
        id,
        slug,
        name,
        pathologies (
          id,
          name,
          blocks (
            id,
            name
          )
        )
      `)
      .order('sort');

    if (scenError || !scenarios) {
      console.error('Error fetching scenarios:', scenError);
      return [];
    }

    // 2. Obtener conteo de capítulos publicados por escenario
    const { data: chaptersCount } = await supabase
      .from('route_chapters')
      .select('scenario_id')
      .eq('status', 'published');

    const totalMap = new Map<string, number>();
    for (const c of chaptersCount || []) {
      totalMap.set(c.scenario_id, (totalMap.get(c.scenario_id) || 0) + 1);
    }

    // 3. Obtener progreso de capítulos del usuario actual
    const { data: session } = await supabase.auth.getSession();
    const userId = session?.session?.user?.id;

    const completedMap = new Map<string, number>();
    if (userId) {
      const { data: progress } = await supabase
        .from('chapter_progress')
        .select('chapter_id, route_chapters!inner(scenario_id)')
        .eq('user_id', userId);

      const items = (progress as unknown as ProgressJoinItem[]) || [];
      for (const p of items) {
        const scenId = p.route_chapters?.scenario_id;
        if (scenId) {
          completedMap.set(scenId, (completedMap.get(scenId) || 0) + 1);
        }
      }
    }

    return scenarios.map(s => {
      const rawPath = s.pathologies as unknown;
      const pathData: PathologyNested | undefined = Array.isArray(rawPath) ? rawPath[0] : (rawPath as PathologyNested | undefined);
      const rawBlocks = pathData?.blocks;
      const blockData: BlockNested | undefined = Array.isArray(rawBlocks) ? rawBlocks[0] : rawBlocks || undefined;

      const total = totalMap.get(s.id) || 0;
      const completed = completedMap.get(s.id) || 0;

      return {
        id: s.id,
        slug: s.slug,
        name: s.name,
        pathology_id: pathData?.id || '',
        pathology_name: pathData?.name || 'Oncología Médica',
        block_id: blockData?.id || '',
        block_name: blockData?.name || 'Mama',
        chapters_total: total,
        chapters_completed: completed,
        is_completed: total > 0 && completed >= total
      };
    });
  },

  /**
   * Obtiene los capítulos publicados de la Ruta para un escenario específico,
   * con sus ensayos clínicos, fármacos y estado de completitud.
   */
  async getScenarioRoute(scenarioSlugOrId: string): Promise<ScenarioRouteData | null> {
    // 1. Obtener escenario
    let query = supabase.from('scenarios').select(`
      id,
      slug,
      name,
      pathologies (
        name,
        blocks (
          name
        )
      )
    `);

    if (scenarioSlugOrId.includes('-') && scenarioSlugOrId.length < 32) {
      query = query.eq('slug', scenarioSlugOrId);
    } else {
      query = query.or(`id.eq.${scenarioSlugOrId},slug.eq.${scenarioSlugOrId}`);
    }

    const { data: scenario, error: sError } = await query.maybeSingle();
    if (sError || !scenario) {
      console.error('Error fetching scenario for route:', sError);
      return null;
    }

    const rawPath = scenario.pathologies as unknown;
    const pathData: PathologyNested | undefined = Array.isArray(rawPath) ? rawPath[0] : (rawPath as PathologyNested | undefined);
    const rawBlocks = pathData?.blocks;
    const blockData: BlockNested | undefined = Array.isArray(rawBlocks) ? rawBlocks[0] : rawBlocks || undefined;

    // 2. Obtener capítulos publicados
    const { data: chapters, error: cError } = await supabase
      .from('route_chapters')
      .select(`
        *,
        chapter_trials (
          trial_id,
          trials (*)
        ),
        chapter_drugs (
          drug_id,
          emphasis,
          drugs (*)
        ),
        chapter_nodes (
          node_id
        )
      `)
      .eq('scenario_id', scenario.id)
      .eq('status', 'published')
      .order('position', { ascending: true });

    if (cError || !chapters) {
      console.error('Error fetching route chapters:', cError);
      return null;
    }

    // 3. Progreso del usuario
    const { data: session } = await supabase.auth.getSession();
    const userId = session?.session?.user?.id;
    const completedSet = new Set<string>();

    if (userId) {
      const { data: userProgress } = await supabase
        .from('chapter_progress')
        .select('chapter_id')
        .eq('user_id', userId);

      (userProgress || []).forEach(p => completedSet.add(p.chapter_id));
    }

    const detailedChapters: RouteChapterDetail[] = chapters.map(c => {
      const trials: ChapterTrial[] = (c.chapter_trials || [])
        .map(ct => (ct as unknown as { trials: ChapterTrial }).trials)
        .filter(Boolean);

      const drugs: ChapterDrug[] = (c.chapter_drugs || [])
        .map(cd => {
          const item = cd as unknown as { drugs: ChapterDrug; emphasis?: boolean };
          return {
            ...item.drugs,
            emphasis: item.emphasis
          };
        })
        .filter(Boolean);

      const node_ids: string[] = (c.chapter_nodes || []).map(cn => (cn as unknown as { node_id: string }).node_id);

      return {
        ...c,
        trials,
        drugs,
        node_ids,
        is_completed: completedSet.has(c.id)
      };
    });

    const total = detailedChapters.length;
    const completed = detailedChapters.filter(c => c.is_completed).length;

    const algorithm = await this.getAlgorithm(scenario.id);

    return {
      scenario: {
        id: scenario.id,
        slug: scenario.slug,
        name: scenario.name,
        pathology_name: pathData?.name,
        block_name: blockData?.name
      },
      chapters: detailedChapters,
      progress: {
        total,
        completed,
        percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
        is_route_completed: total > 0 && completed >= total
      },
      nodes: algorithm.nodes,
      edges: algorithm.edges
    };
  },

  /**
   * Obtiene los nodos y aristas de un algoritmo clínico.
   */
  async getAlgorithm(scenarioId: string): Promise<{ nodes: AlgorithmNodeItem[]; edges: AlgorithmEdgeItem[] }> {
    const { data: nodes } = await supabase
      .from('algorithm_nodes')
      .select('*')
      .eq('scenario_id', scenarioId)
      .order('sort');

    const { data: edges } = await supabase
      .from('algorithm_edges')
      .select('*')
      .eq('scenario_id', scenarioId)
      .order('sort');

    return {
      nodes: (nodes as unknown as AlgorithmNodeItem[]) || [],
      edges: (edges as unknown as AlgorithmEdgeItem[]) || []
    };
  },

  /**
   * Marca un capítulo como completado (+30 XP mediante RPC security definer).
   */
  async completeChapter(chapterId: string): Promise<boolean> {
    const { error } = await supabase.rpc('complete_chapter', {
      p_chapter_id: chapterId
    });

    if (error) {
      console.error('Error completing chapter:', error);
      return false;
    }

    return true;
  }
};
