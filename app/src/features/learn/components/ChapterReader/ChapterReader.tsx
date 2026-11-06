import React, { useState, useEffect } from 'react';
import {
  TrialCard,
  DrugChip,
  Skeleton
} from '../../../../design-system';
import { AlgorithmRenderer } from '../AlgorithmRenderer/AlgorithmRenderer';
import { learnService, type ScenarioRouteData } from '../../services/learnService';
import {
  FIXTURE_HER2_TEMPRANO_NODES,
  FIXTURE_HER2_TEMPRANO_EDGES
} from '../../../../dev/fixtures/algorithmFixtures';
import styles from './ChapterReader.module.css';

// UUIDs canónicos del algoritmo clínico HER2+ temprano
const REAL_NODE_IDS = {
  NODE_1_DIAG: 'a1000001-0000-4000-8000-000000000001',
  NODE_2_STAGE: 'a1000001-0000-4000-8000-000000000002',
  NODE_3_SURGERY: 'a1000001-0000-4000-8000-000000000003',
  NODE_4_APT: 'a1000001-0000-4000-8000-000000000004',
  NODE_5_NEOADJ: 'a1000001-0000-4000-8000-000000000005',
  NODE_6_PCR: 'a1000001-0000-4000-8000-000000000006',
  NODE_7_COMPLETE: 'a1000001-0000-4000-8000-000000000007',
  NODE_8_KATHERINE: 'a1000001-0000-4000-8000-000000000008',
  NODE_9_RESIDUAL_DECISION: 'a1000001-0000-4000-8000-000000000009',
  NODE_10_TDXD: 'a1000001-0000-4000-8000-000000000010',
  NODE_11_SURG_PT1A: 'a1000001-0000-4000-8000-000000000011',
  NODE_12_SURG_HIGH_RISK: 'a1000001-0000-4000-8000-000000000012',
  NODE_13_ENDOCRINE_NERATINIB: 'a1000001-0000-4000-8000-000000000013'
};

// Mapeo pedagógico de nodos encendidos según el capítulo para HER2+ temprano (con UUIDs reales y alias fixture)
const CHAPTER_PARTIAL_NODES_MAP: Record<number, { partialIds: string[]; highlightId: string }> = {
  1: {
    partialIds: [REAL_NODE_IDS.NODE_1_DIAG, 'node-1-diag'],
    highlightId: REAL_NODE_IDS.NODE_1_DIAG
  },
  2: {
    // Ajuste 3: HERA y NSABP B-31 fueron de adyuvancia tras cirugía en mayor riesgo (...012)
    partialIds: [
      REAL_NODE_IDS.NODE_1_DIAG,
      REAL_NODE_IDS.NODE_2_STAGE,
      REAL_NODE_IDS.NODE_3_SURGERY,
      REAL_NODE_IDS.NODE_12_SURG_HIGH_RISK,
      'node-1-diag',
      'node-2-stage-dec',
      'node-3-surgery',
      'node-7-complete-trast'
    ],
    highlightId: REAL_NODE_IDS.NODE_12_SURG_HIGH_RISK
  },
  3: {
    partialIds: [
      REAL_NODE_IDS.NODE_1_DIAG,
      REAL_NODE_IDS.NODE_2_STAGE,
      REAL_NODE_IDS.NODE_3_SURGERY,
      REAL_NODE_IDS.NODE_4_APT,
      'node-1-diag',
      'node-2-stage-dec',
      'node-3-surgery',
      'node-4-apt'
    ],
    highlightId: REAL_NODE_IDS.NODE_4_APT
  },
  4: {
    // Ajuste 4: APHINITY fue adyuvante tras cirugía en riesgo mayor; incluye ...012
    partialIds: [
      REAL_NODE_IDS.NODE_1_DIAG,
      REAL_NODE_IDS.NODE_2_STAGE,
      REAL_NODE_IDS.NODE_12_SURG_HIGH_RISK,
      REAL_NODE_IDS.NODE_5_NEOADJ,
      REAL_NODE_IDS.NODE_6_PCR,
      REAL_NODE_IDS.NODE_7_COMPLETE,
      'node-1-diag',
      'node-2-stage-dec',
      'node-5-neoadj',
      'node-6-pcr-dec',
      'node-7-complete-trast'
    ],
    highlightId: REAL_NODE_IDS.NODE_5_NEOADJ
  },
  5: {
    partialIds: [
      REAL_NODE_IDS.NODE_6_PCR,
      REAL_NODE_IDS.NODE_9_RESIDUAL_DECISION,
      REAL_NODE_IDS.NODE_8_KATHERINE,
      REAL_NODE_IDS.NODE_10_TDXD,
      'node-6-pcr-dec',
      'node-8-katherine',
      'node-1-diag',
      'node-2-stage-dec',
      'node-3-surgery',
      'node-4-apt',
      'node-5-neoadj',
      'node-7-complete-trast'
    ],
    highlightId: REAL_NODE_IDS.NODE_10_TDXD
  }
};

export interface ChapterReaderProps {
  scenarioSlugOrId?: string;
  initialChapterPosition?: number;
  onBackToCatalog?: () => void;
  onOpenFullAlgorithm?: () => void;
}

export function ChapterReader({
  scenarioSlugOrId = 'her2-temprano',
  initialChapterPosition = 1,
  onBackToCatalog,
  onOpenFullAlgorithm
}: ChapterReaderProps): React.ReactElement {
  const [loading, setLoading] = useState(true);
  const [routeData, setRouteData] = useState<ScenarioRouteData | null>(null);
  const [currentPosition, setCurrentPosition] = useState(initialChapterPosition);
  const [completing, setCompleting] = useState(false);
  const [justCompleted, setJustCompleted] = useState(false);

  useEffect(() => {
    let mounted = true;
    async function loadData() {
      setLoading(true);
      try {
        const data = await learnService.getScenarioRoute(scenarioSlugOrId);
        if (mounted && data) {
          setRouteData(data);
          // Si el initialChapterPosition excede los capítulos disponibles, ajustar al primero
          if (initialChapterPosition > data.chapters.length && data.chapters.length > 0) {
            setCurrentPosition(1);
          }
        }
      } catch (err) {
        console.error('Error loading scenario route:', err);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadData();
    return () => {
      mounted = false;
    };
  }, [scenarioSlugOrId, initialChapterPosition]);

  if (loading) {
    return (
      <div className={styles.chapterContainer} data-testid="chapter-reader-loading">
        <Skeleton height={36} width={180} />
        <Skeleton height={90} width="100%" />
        <Skeleton height={240} width="100%" />
      </div>
    );
  }

  if (!routeData || routeData.chapters.length === 0) {
    return (
      <div className={styles.chapterContainer}>
        <div className={styles.topBarNavigation}>
          <button type="button" className={styles.backBtn} onClick={onBackToCatalog}>
            ← Volver a la Ruta
          </button>
        </div>
        <div className={styles.cardSection} style={{ textAlign: 'center', padding: 'var(--space-8)' }}>
          <h3>No se encontraron capítulos publicados para esta ruta</h3>
          <p style={{ color: 'var(--ink-secondary)' }}>
            Este escenario clínico aún no tiene capítulos disponibles.
          </p>
        </div>
      </div>
    );
  }

  const chapters = routeData.chapters;
  const currentChapter = chapters.find(c => c.position === currentPosition) || chapters[0];
  const currentIndex = chapters.findIndex(c => c.id === currentChapter.id);
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < chapters.length - 1;

  const handleStepClick = (position: number) => {
    setCurrentPosition(position);
    setJustCompleted(false);
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      try {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch {
        // Fallback para entornos de prueba como jsdom
      }
    }
  };

  const handleCompleteChapter = async () => {
    if (currentChapter.is_completed || completing) return;
    setCompleting(true);
    try {
      const ok = await learnService.completeChapter(currentChapter.id);
      if (ok) {
        currentChapter.is_completed = true;
        setJustCompleted(true);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setCompleting(false);
    }
  };

  // Nodos parciales para este capítulo (usando node_ids de la BD o el mapa pedagógico)
  const defaultMapping = CHAPTER_PARTIAL_NODES_MAP[currentChapter.position] || {
    partialIds: FIXTURE_HER2_TEMPRANO_NODES.map(n => n.id),
    highlightId: FIXTURE_HER2_TEMPRANO_NODES[0].id
  };

  const partialConfig = {
    partialIds: currentChapter.node_ids && currentChapter.node_ids.length > 0
      ? Array.from(new Set([...defaultMapping.partialIds, ...currentChapter.node_ids]))
      : defaultMapping.partialIds,
    highlightId: defaultMapping.highlightId || (currentChapter.node_ids?.[0] ?? FIXTURE_HER2_TEMPRANO_NODES[0].id)
  };

  return (
    <div className={styles.chapterContainer} data-testid="chapter-reader">
      {/* Barra superior de navegación */}
      <div className={styles.topBarNavigation}>
        <button
          type="button"
          className={styles.backBtn}
          onClick={onBackToCatalog}
          data-testid="back-to-catalog-btn"
        >
          ← Catálogo de Rutas
        </button>
        {onOpenFullAlgorithm && (
          <button
            type="button"
            className={styles.backBtn}
            onClick={onOpenFullAlgorithm}
            data-testid="open-full-algorithm-btn"
          >
            Ver Algoritmo Completo ↗
          </button>
        )}
      </div>

      {/* 1. Header con Stepper clínico y progreso */}
      <section className={styles.stepperSection} aria-label="Progreso de la Ruta">
        <div className={styles.stepperHeader}>
          <span className={styles.stepperKicker}>
            Ruta: {routeData.scenario.name}
          </span>
          <span className={styles.stepperProgressText}>
            Capítulo {currentChapter.position} de {chapters.length}
          </span>
        </div>

        <div className={styles.progressBarTrack}>
          <div
            className={styles.progressBarFill}
            style={{ width: `${Math.round(((currentIndex + 1) / chapters.length) * 100)}%` }}
          />
        </div>

        <div className={styles.stepsRow} role="tablist">
          {chapters.map(ch => {
            const isActive = ch.position === currentChapter.position;
            const isDone = ch.is_completed;
            const classes = [
              styles.stepItem,
              isActive ? styles.stepActive : '',
              isDone ? styles.stepDone : ''
            ].filter(Boolean).join(' ');

            return (
              <button
                key={ch.id}
                type="button"
                className={classes}
                onClick={() => handleStepClick(ch.position)}
                role="tab"
                aria-selected={isActive}
                data-testid={`stepper-step-${ch.position}`}
              >
                <div className={styles.stepCircle}>
                  {isDone ? '✓' : ch.position}
                </div>
                <span className={styles.stepLabel} title={ch.title}>
                  Cap. {ch.position}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Sección de Narrativa Académica y Cambio de Estándar */}
      <section className={styles.cardSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            <span>📖</span> Narrativa Clínica
          </h2>
          {currentChapter.era && (
            <span style={{ fontSize: '12px', color: 'var(--ink-secondary)', fontFamily: 'var(--font-data)' }}>
              Era: {currentChapter.era}
            </span>
          )}
        </div>

        <h1 className={styles.chapterTitle}>{currentChapter.title}</h1>

        <div className={styles.chapterMetaRow}>
          <span className={styles.chapterMetaItem}>
            ⏱️ {currentChapter.reading_minutes || 5} min de lectura
          </span>
          <span className={styles.chapterMetaItem}>
            🔬 {routeData.scenario.pathology_name || 'Mama'}
          </span>
        </div>

        <div className={styles.narrativeBody}>
          {currentChapter.narrative.split('\n\n').map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {currentChapter.paradigm_shift && (
          <div className={styles.paradigmCallout} role="note">
            <div className={styles.paradigmTitle}>Cambio de Estándar y Paradigma</div>
            <p className={styles.paradigmText}>{currentChapter.paradigm_shift}</p>
          </div>
        )}
      </section>

      {/* 3. Ensayos Clínicos Pivotales */}
      {currentChapter.trials && currentChapter.trials.length > 0 && (
        <section className={styles.cardSection}>
          <div className={styles.sectionHeader}>
            <h3 className={styles.sectionTitle}>
              <span>🧪</span> Evidencia Pivotal Citada
            </h3>
          </div>
          <div className={styles.trialsGrid}>
            {currentChapter.trials.map(trial => (
              <TrialCard
                key={trial.id}
                name={trial.acronym || trial.name}
                title={trial.name}
                year={trial.year ? `${trial.year}` : undefined}
                design={trial.phase || undefined}
                endpoint={trial.primary_endpoint || undefined}
                hr={trial.hazard_ratio ? `${trial.hazard_ratio}` : undefined}
                ci={
                  trial.ci_lower && trial.ci_upper
                    ? `${trial.ci_lower}–${trial.ci_upper}`
                    : undefined
                }
                citation={`${trial.year}`}
                doi={trial.doi || undefined}
              />
            ))}
          </div>
        </section>
      )}

      {/* 4. Algoritmo Parcial con el nodo introducido en este capítulo */}
      <section className={styles.cardSection}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>
            <span>🗺️</span> Algoritmo Clínico Parcial
          </h3>
          <span style={{ fontSize: '11px', color: 'var(--ink-secondary)' }}>
            Nodo resaltado: concepto clave de este capítulo
          </span>
        </div>

        <AlgorithmRenderer
          nodes={routeData?.nodes && routeData.nodes.length > 0 ? routeData.nodes : FIXTURE_HER2_TEMPRANO_NODES}
          edges={routeData?.edges && routeData.edges.length > 0 ? routeData.edges : FIXTURE_HER2_TEMPRANO_EDGES}
          partialNodeIds={partialConfig.partialIds}
          highlightNodeId={partialConfig.highlightId}
          title={`Algoritmo hasta el Capítulo ${currentChapter.position}`}
        />
      </section>

      {/* 5. Fármacos Clave del Capítulo */}
      {currentChapter.drugs && currentChapter.drugs.length > 0 && (
        <section className={styles.cardSection}>
          <div className={styles.sectionHeader}>
            <h3 className={styles.sectionTitle}>
              <span>💊</span> Fármacos del Capítulo
            </h3>
          </div>
          <div className={styles.drugsWrap}>
            {currentChapter.drugs.map(drug => (
              <DrugChip
                key={drug.id}
                name={drug.generic_name}
                emphasis={drug.emphasis}
              />
            ))}
          </div>
        </section>
      )}

      {/* 6. Acciones de Cierre de Capítulo y Navegación */}
      <div className={styles.footerActions}>
        <div>
          {currentChapter.is_completed || justCompleted ? (
            <div className={styles.completedBadge} data-testid="chapter-completed-badge">
              <span>✓</span> Capítulo Completado (+30 XP)
            </div>
          ) : (
            <button
              type="button"
              className={styles.completeBtn}
              onClick={handleCompleteChapter}
              disabled={completing}
              data-testid="complete-chapter-btn"
            >
              {completing ? 'Guardando progreso...' : 'Completar Capítulo (+30 XP)'}
            </button>
          )}
        </div>

        <div className={styles.navArrowsGroup}>
          <button
            type="button"
            className={styles.navArrowBtn}
            onClick={() => handleStepClick(chapters[currentIndex - 1].position)}
            disabled={!hasPrevious}
            data-testid="prev-chapter-btn"
          >
            ← Anterior
          </button>
          <button
            type="button"
            className={styles.navArrowBtn}
            onClick={() => handleStepClick(chapters[currentIndex + 1].position)}
            disabled={!hasNext}
            data-testid="next-chapter-btn"
          >
            Siguiente →
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChapterReader;
