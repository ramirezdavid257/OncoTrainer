import React, { useState, useEffect } from 'react';
import { AppShell, ScreenHeader, Skeleton } from '../../design-system';
import { useTabNavigation } from '../navigation/useTabNavigation';
import { t } from '../../i18n';
import { learnService, type LearnScenarioSummary } from './services/learnService';
import { ChapterReader } from './components/ChapterReader/ChapterReader';
import { AlgorithmRenderer } from './components/AlgorithmRenderer/AlgorithmRenderer';
import {
  FIXTURE_HER2_TEMPRANO_NODES,
  FIXTURE_HER2_TEMPRANO_EDGES
} from '../../dev/fixtures/algorithmFixtures';
import styles from './LearnPage.module.css';

type LearnViewMode = 'catalog' | 'chapter' | 'algorithm';

export default function LearnPage(): React.ReactElement {
  const { handleTabChange } = useTabNavigation();
  const [viewMode, setViewMode] = useState<LearnViewMode>('catalog');
  const [selectedScenarioSlug, setSelectedScenarioSlug] = useState<string>('her2-temprano');
  const [scenarios, setScenarios] = useState<LearnScenarioSummary[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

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

            <AlgorithmRenderer
              nodes={FIXTURE_HER2_TEMPRANO_NODES}
              edges={FIXTURE_HER2_TEMPRANO_EDGES}
              title="Algoritmo Global de Manejo: Cáncer de Mama Temprano HER2+"
              showControls={true}
            />
          </div>
        )}

        {/* VISTA 3: CATÁLOGO Y MAPA DE RUTAS */}
        {viewMode === 'catalog' && (
          <div className={styles.container} data-testid="learn-catalog">
            <div className={styles.headerIntro}>
              <h2 className={styles.introTitle}>Rutas de Decisión Oncológica</h2>
              <p className={styles.introSubtitle}>
                Aprende la evolución histórica y el estándar actual de cada patología
                a través de capítulos cronológicos, ensayos clínicos pivotales y algoritmos guiados por recursos.
              </p>
            </div>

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
                  <span className={styles.blockBadge}>Patología Principal</span>
                </div>

                <div className={styles.scenariosGrid}>
                  {scenarios.map(scen => {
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
                            <span className={styles.pathologyPill}>{scen.pathology_name}</span>
                            <span
                              className={`${styles.statusPill} ${hasChapters ? styles.statusPillAvailable : styles.statusPillComingSoon}`}
                            >
                              {hasChapters
                                ? `${scen.chapters_total} Capítulos`
                                : 'Próximamente'}
                            </span>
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
                            <div className={styles.progressLabelRow}>
                              <span className={styles.progressLabel} style={{ fontSize: '11px' }}>
                                En desarrollo de contenido clínico
                              </span>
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
        )}
      </div>
    </AppShell>
  );
}
