import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { AppShell, ScreenHeader, Skeleton, EmptyState } from '../../design-system';
import { useTabNavigation } from '../navigation/useTabNavigation';
import { t } from '../../i18n';
import {
  learnService,
  type LearnScenarioSummary,
  type ScenarioAlgorithmData
} from './services/learnService';
import { ChapterReader } from './components/ChapterReader/ChapterReader';
import { AlgorithmRenderer } from './components/AlgorithmRenderer/AlgorithmRenderer';
import styles from './LearnPage.module.css';

type LearnViewMode = 'catalog' | 'chapter' | 'algorithm';

export default function LearnPage(): React.ReactElement {
  const { handleTabChange } = useTabNavigation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialMode = (searchParams.get('view') as LearnViewMode) || 'catalog';
  const initialScenario = searchParams.get('scenario') || 'her2-temprano';

  const [viewMode, setViewMode] = useState<LearnViewMode>(initialMode);
  const [selectedScenarioSlug, setSelectedScenarioSlug] = useState<string>(initialScenario);
  const [scenarios, setScenarios] = useState<LearnScenarioSummary[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [algoData, setAlgoData] = useState<ScenarioAlgorithmData | null>(null);
  const [algoLoading, setAlgoLoading] = useState<boolean>(false);

  useEffect(() => {
    let mounted = true;
    async function loadCatalog() {
      setLoading(true);
      try {
        const data = await learnService.getCatalog();
        if (mounted) setScenarios(data);
      } catch (err) {
        console.error('Error fetching learn catalog:', err);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadCatalog();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (viewMode !== 'algorithm') return;
    let mounted = true;
    async function loadAlgorithm() {
      setAlgoLoading(true);
      try {
        const data = await learnService.getAlgorithmBySlug(selectedScenarioSlug);
        if (mounted) setAlgoData(data);
      } catch (err) {
        console.error('Error fetching scenario algorithm:', err);
        if (mounted) setAlgoData(null);
      } finally {
        if (mounted) setAlgoLoading(false);
      }
    }

    loadAlgorithm();
    return () => {
      mounted = false;
    };
  }, [viewMode, selectedScenarioSlug]);

  const scrollToTop = () => {
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      try {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch {
        // Safe fallback in tests
      }
    }
  };

  const handleOpenRoute = (scenarioSlug: string) => {
    setSelectedScenarioSlug(scenarioSlug);
    setViewMode('chapter');
    scrollToTop();
  };

  const handleOpenAlgorithm = (scenarioSlug: string) => {
    setSelectedScenarioSlug(scenarioSlug);
    setViewMode('algorithm');
    scrollToTop();
  };

  const handleBackToCatalog = () => {
    setViewMode('catalog');
    scrollToTop();
  };

  return (
    <AppShell activeTab="aprender" onTabChange={handleTabChange}>
      <ScreenHeader
        title={t('tabs.aprender')}
        kicker="Ruta de Aprendizaje Clínico"
      />

      <div style={{ marginTop: 'var(--space-4)' }}>
        {/* VISTA 1: CAPÍTULO DE LA RUTA */}
        {viewMode === 'chapter' && (
          <ChapterReader
            scenarioSlugOrId={selectedScenarioSlug}
            onBackToCatalog={handleBackToCatalog}
            onOpenFullAlgorithm={() => handleOpenAlgorithm(selectedScenarioSlug)}
            onPracticeCases={() => navigate('/practicar')}
            onPracticeFlashcards={() => navigate('/practicar?mode=flashcards')}
          />
        )}

        {/* VISTA 2: ALGORITMO COMPLETO */}
        {viewMode === 'algorithm' && (
          <div className={styles.container} data-testid="full-algorithm-view">
            <div className={styles.actionButtonsRow} style={{ marginBottom: 'var(--space-2)' }}>
              <button
                type="button"
                className={styles.secondaryActionBtn}
                onClick={handleBackToCatalog}
                data-testid="back-to-catalog-from-algo-btn"
              >
                ← Volver al Catálogo
              </button>
              <button
                type="button"
                className={styles.primaryActionBtn}
                onClick={() => setViewMode('chapter')}
                style={{ flex: 'none' }}
              >
                Abrir Ruta de Capítulos ↗
              </button>
            </div>

            {algoLoading ? (
              <div data-testid="algorithm-loading">
                <Skeleton variant="card" height={320} width="100%" />
              </div>
            ) : algoData && algoData.nodes.length > 0 ? (
              <AlgorithmRenderer
                nodes={algoData.nodes}
                edges={algoData.edges}
                title={`Algoritmo Global de Manejo: ${algoData.scenario.name}`}
                showControls={true}
              />
            ) : (
              <EmptyState
                icon="book"
                title="Algoritmo en preparación"
                body="Este escenario aún no cuenta con un árbol de decisión publicado tras revisión clínica."
                actionLabel="Volver al Catálogo"
                onAction={handleBackToCatalog}
              />
            )}
          </div>
        )}

        {/* VISTA 3: CATÁLOGO Y MAPA DE RUTAS */}
        {viewMode === 'catalog' && (() => {
          const totalChapters = scenarios.reduce((acc, s) => acc + s.chapters_total, 0);
          const completedChapters = scenarios.reduce((acc, s) => acc + s.chapters_completed, 0);
          const overallPct = totalChapters > 0 ? Math.round((completedChapters / totalChapters) * 100) : 0;
          const heroScenario =
            scenarios.find((s) => s.chapters_total > 0 && s.chapters_completed < s.chapters_total) ||
            scenarios.find((s) => s.chapters_total > 0) ||
            null;
          const ringRadius = 34;
          const ringCircumference = 2 * Math.PI * ringRadius;
          const ringDashOffset = ringCircumference * (1 - Math.max(8, overallPct) / 100);

          return (
            <div className={styles.container} data-testid="learn-catalog">
              <div className={styles.headerIntro}>
                <h2 className={styles.introTitle}>Rutas de Decisión Oncológica</h2>
                <p className={styles.introSubtitle}>
                  Aprende la evolución histórica y el estándar actual de cada patología
                  a través de capítulos cronológicos, ensayos clínicos pivotales y algoritmos guiados por recursos.
                </p>
              </div>

              {!loading && heroScenario && (
                <article className={styles.learnHero}>
                  <div className={styles.learnHeroCopy}>
                    <span className={styles.learnHeroKicker}>
                      {heroScenario.chapters_completed > 0 ? 'En curso · Retomar lectura' : 'Ruta sugerida'}
                    </span>
                    <h3 className={styles.learnHeroTitle}>
                      {heroScenario.chapters_completed > 0
                        ? `Retoma: ${heroScenario.name}`
                        : `Siguiente: ${heroScenario.name}`}
                    </h3>
                    <p className={`${styles.learnHeroBody} ot-tnum`}>
                      {heroScenario.chapters_completed} de {heroScenario.chapters_total} capítulos completados en este escenario · {completedChapters}/{totalChapters} globales
                    </p>
                    <button
                      type="button"
                      className={styles.learnHeroCta}
                      onClick={() => handleOpenRoute(heroScenario.slug)}
                    >
                      {heroScenario.chapters_completed > 0 ? 'Continuar Ruta →' : 'Iniciar Ruta →'}
                    </button>
                  </div>
                  <div className={styles.learnHeroRing} aria-hidden="true">
                    <svg className={styles.heroRingSvg} viewBox="0 0 88 88">
                      <circle cx="44" cy="44" r={ringRadius} className={styles.heroRingTrack} />
                      <circle
                        cx="44"
                        cy="44"
                        r={ringRadius}
                        className={styles.heroRingProgress}
                        strokeDasharray={ringCircumference}
                        strokeDashoffset={ringDashOffset}
                        transform="rotate(-90 44 44)"
                      />
                      <circle cx="44" cy="44" r="7" className={styles.heroRingCore} />
                    </svg>
                    <span className={`${styles.heroRingCaption} ot-tnum`}>{overallPct}% global</span>
                  </div>
                </article>
              )}

            {loading ? (
              <div className={styles.scenariosGrid}>
                {[1, 2, 3].map(i => (
                  <Skeleton
                    key={i}
                    variant="card"
                    height={220}
                    width="100%"
                  />
                ))}
              </div>
            ) : (
              <div className={styles.blockSection}>
                <div className={styles.blockHeader}>
                  <h3 className={styles.blockTitle}>Bloque Mama</h3>
                  <span className={styles.blockBadge}>
                    {scenarios.length} {scenarios.length === 1 ? 'variante' : 'variantes'}
                  </span>
                </div>

                <div className={styles.scenariosGrid}>
                  {scenarios.map((scen, idx) => {
                    const hasChapters = scen.chapters_total > 0;
                    const pct =
                      scen.chapters_total > 0
                        ? Math.round((scen.chapters_completed / scen.chapters_total) * 100)
                        : 0;

                    return (
                      <div
                        key={scen.id}
                        className={`${styles.scenarioCard} ${!hasChapters ? styles.scenarioCardDisabled : ''}`}
                        data-testid={`scenario-card-${scen.slug}`}
                      >
                        <div className={styles.cardTop}>
                          <div className={styles.cardMetaRow}>
                            <span className={styles.variantMeta}>
                              <span className={`${styles.variantIndex} ot-tnum`}>
                                {idx + 1}
                              </span>
                              <span className={styles.pathologyPill}>{scen.pathology_name}</span>
                            </span>
                            {hasChapters ? (
                              <span className={`${styles.statusPill} ${styles.statusPillAvailable}`}>
                                {scen.chapters_total} Capítulos
                              </span>
                            ) : (
                              <span className={`${styles.statusPill} ${styles.statusPillComingSoon}`}>
                                <span aria-hidden="true">🚧</span>
                                <span>Próximamente</span>
                              </span>
                            )}
                          </div>

                          <h4 className={styles.scenarioName}>{scen.name}</h4>
                          <p className={styles.scenarioDesc}>
                            {scen.slug === 'her2-temprano'
                              ? 'De la biología de ERBB2 y el hito de Trastuzumab a la desescalada (APT) y el rescate con T-DM1 (KATHERINE).'
                              : `Ruta de aprendizaje y árbol de decisión clínica para ${scen.name}.`}
                          </p>
                        </div>

                        <div className={styles.cardBottom}>
                          {hasChapters ? (
                            <>
                              <div className={styles.progressLabelRow}>
                                <span className={styles.progressLabel}>
                                  Progreso: {scen.chapters_completed}/{scen.chapters_total}
                                </span>
                                <span className={styles.progressPct}>{pct}%</span>
                              </div>
                              <div className={styles.progressBarTrack}>
                                <div
                                  className={styles.progressBarFill}
                                  style={{ width: `${pct}%` }}
                                />
                              </div>

                              <div className={styles.actionButtonsRow}>
                                <button
                                  type="button"
                                  className={styles.primaryActionBtn}
                                  onClick={() => handleOpenRoute(scen.slug)}
                                  data-testid={`start-route-btn-${scen.slug}`}
                                >
                                  {scen.chapters_completed > 0 ? 'Continuar Ruta' : 'Iniciar Ruta'}
                                </button>
                                <button
                                  type="button"
                                  className={styles.secondaryActionBtn}
                                  onClick={() => handleOpenAlgorithm(scen.slug)}
                                  data-testid={`view-algo-btn-${scen.slug}`}
                                >
                                  Algoritmo
                                </button>
                              </div>
                            </>
                          ) : (
                            <div className={styles.constructionRow}>
                              <span className={styles.constructionLabel}>
                                <span aria-hidden="true">🔨</span> En desarrollo de contenido clínico
                              </span>
                              {scen.has_published_algorithm && (
                                <button
                                  type="button"
                                  className={styles.secondaryActionBtn}
                                  onClick={() => handleOpenAlgorithm(scen.slug)}
                                  data-testid={`view-algo-btn-${scen.slug}`}
                                >
                                  Ver Algoritmo
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            </div>
          );
        })()}
      </div>
    </AppShell>
  );
}
