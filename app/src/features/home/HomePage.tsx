import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import {
  AppShell,
  Button,
  EmptyState,
  LevelBadge,
  ProgressBar,
  StatusChip,
  StreakPill,
  XpPill,
} from '../../design-system';
import { Icon } from '../../design-system/icons/Icon';
import { useTabNavigation } from '../navigation/useTabNavigation';
import { t } from '../../i18n';
import {
  COMPETENCY_LABELS,
  gamificationService,
  type HomeDashboardData,
} from './services/gamificationService';
import styles from './HomePage.module.css';

export default function HomePage(): React.ReactElement {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const { handleTabChange } = useTabNavigation();
  const [dashboard, setDashboard] = useState<HomeDashboardData | null>(null);

  useEffect(() => {
    let active = true;
    void gamificationService
      .getHomeDashboard(user?.id)
      .then((data) => {
        if (active) {
          setDashboard(data);
        }
      })
      .catch(() => {
        // Mantiene estado base seguro si falla la consulta
      });
    return () => {
      active = false;
    };
  }, [user?.id]);

  const displayName = profile?.display_name || profile?.full_name || 'Colega';
  const hospital = profile?.institution || 'Hospital de Formación';
  const stats = dashboard?.stats ?? {
    xpTotal: 0,
    currentStreak: 0,
    longestStreak: 0,
    lastActiveDate: null,
    guardPasses: 0,
    impactScore: 0,
    level: 1,
    nextLevelXp: 100,
    levelProgressPct: 0,
    academicLevel: 'Residente',
  };

  const hasActivity = Boolean(
    dashboard &&
      (dashboard.stats.xpTotal > 0 ||
        dashboard.dueFlashcardsCount > 0 ||
        dashboard.continueScenario !== null ||
        dashboard.weaknesses.length > 0),
  );

  const nextStreakMilestone = stats.currentStreak < 7 ? 7 : stats.currentStreak < 30 ? 30 : 90;
  const streakMilestonePct = Math.min(
    100,
    Math.round((stats.currentStreak / nextStreakMilestone) * 100),
  );
  const earnedCount = dashboard?.achievements.filter((a) => a.earned).length ?? 0;
  const roleTag =
    profile?.role === 'editor'
      ? 'EDITOR'
      : profile?.role === 'validator'
      ? 'VALIDADOR'
      : profile?.role === 'specialist'
      ? 'ESPECIALISTA'
      : 'RESIDENCIA';

  return (
    <AppShell activeTab="inicio" onTabChange={handleTabChange} roleTag={roleTag}>
      <header className={styles.greetingHeader}>
        <div className={styles.greetingTop}>
          <div>
            <p className={styles.academicKicker}>{stats.academicLevel}</p>
            <h1 className={styles.greetingTitle}>Hola, {displayName}</h1>
            <p className={styles.institutionSubtitle}>{hospital}</p>
          </div>
        </div>

        <div className={styles.statsRow}>
          <LevelBadge code={t('gamification.level')} level={String(stats.level)} />
          <XpPill points={stats.xpTotal} />
          <StreakPill days={stats.currentStreak} />
        </div>

        {dashboard && (
          <div className={styles.consistencyCard} aria-label="Consistencia semanal">
            <div className={styles.consistencyTop}>
              <span className={styles.sectionKicker}>Consistencia semanal</span>
              <span className={`${styles.guardPassChip} ot-tnum`}>
                Pase de guardia: {stats.guardPasses}/2
              </span>
            </div>

            <div className={styles.weekGrid} role="list" aria-label="Días activos de la semana">
              {dashboard.weekDays.map((day) => (
                <div
                  key={day.dateStr}
                  role="listitem"
                  aria-label={`${day.label}: ${day.active ? 'con actividad' : 'sin actividad'}`}
                  className={`${styles.weekCell} ${day.active ? styles.weekCellActive : ''} ${
                    day.isToday ? styles.weekCellToday : ''
                  }`}
                >
                  <span className={styles.weekDayLabel}>{day.label}</span>
                  <span className={styles.weekDayMark} aria-hidden="true">
                    {day.active ? '✓' : '·'}
                  </span>
                </div>
              ))}
            </div>

            <div className={styles.milestoneRow}>
              <span className={`${styles.milestoneText} ot-tnum`}>
                Siguiente nivel ({stats.nextLevelXp} XP) · Hito de racha: {stats.currentStreak}/
                {nextStreakMilestone} d
              </span>
              <div className={styles.miniProgressTrack} aria-hidden="true">
                <div
                  className={styles.miniProgressFill}
                  style={{ width: `${Math.max(streakMilestonePct, stats.levelProgressPct)}%` }}
                />
              </div>
            </div>
          </div>
        )}
      </header>

      <section className={styles.contentBody}>
        {!hasActivity ? (
          <EmptyState
            icon="home"
            title={t('emptyStates.inicioTitle')}
            body={t('emptyStates.inicioBody')}
            actionLabel="Explorar Ruta de Aprendizaje"
            onAction={() => navigate('/aprender')}
          />
        ) : (
          <>
            <div className={styles.actionGrid}>
              <article className={styles.panelCard}>
                <div className={styles.panelHead}>
                  <span className={styles.sectionKicker}>Repaso espaciado</span>
                  <StatusChip status={dashboard && dashboard.dueFlashcardsCount > 0 ? 'revision' : 'aprobado'}>
                    {dashboard && dashboard.dueFlashcardsCount > 0
                      ? `${dashboard.dueFlashcardsCount} pendientes`
                      : 'Al día'}
                  </StatusChip>
                </div>
                <h2 className={styles.panelTitle}>
                  {dashboard && dashboard.dueFlashcardsCount > 0
                    ? `Tienes ${dashboard.dueFlashcardsCount} flashcards para hoy`
                    : 'Sesión de práctica clínica'}
                </h2>
                <p className={styles.panelBody}>
                  Consolida dosis, criterios de estadificación y puntos clave de ensayos pivotales.
                </p>
                <div className={styles.panelFooter}>
                  <Button variant="primary" onClick={() => navigate('/practicar?mode=flashcards')}>
                    Ir a Practicar
                  </Button>
                </div>
              </article>

              {dashboard?.continueScenario && (
                <article className={styles.panelCard}>
                  <div className={styles.panelHead}>
                    <span className={styles.sectionKicker}>Continuar Ruta</span>
                    <span className={`${styles.numericMeta} ot-tnum`}>
                      {dashboard.continueScenario.chaptersDone}/
                      {dashboard.continueScenario.chaptersTotal} cap.
                    </span>
                  </div>
                  <h2 className={styles.panelTitle}>{dashboard.continueScenario.scenarioName}</h2>
                  <ProgressBar
                    value={
                      dashboard.continueScenario.chaptersTotal > 0
                        ? Math.round(
                            (dashboard.continueScenario.chaptersDone /
                              dashboard.continueScenario.chaptersTotal) *
                              100,
                          )
                        : 0
                    }
                  />
                  <div className={styles.panelFooter}>
                    <Button
                      variant="secondary"
                      onClick={() =>
                        navigate(`/aprender?view=chapter&scenario=${dashboard.continueScenario?.scenarioSlug}`)
                      }
                    >
                      Continuar capítulo
                    </Button>
                  </div>
                </article>
              )}
            </div>

            {dashboard && dashboard.weaknesses.length > 0 && (
              <section className={styles.panelCard} aria-labelledby="weaknesses-heading">
                <div className={styles.panelHead}>
                  <div>
                    <span className={styles.sectionKicker}>Diagnóstico adaptativo</span>
                    <h2 id="weaknesses-heading" className={styles.panelTitle}>
                      Áreas prioritarias de refuerzo
                    </h2>
                  </div>
                </div>
                <ul className={styles.weaknessList}>
                  {dashboard.weaknesses.map((w) => (
                    <li
                      key={`${w.blockId}-${w.competency}`}
                      className={styles.weaknessItem}
                    >
                      <div className={styles.weaknessMeta}>
                        <span className={styles.weaknessBlock}>{w.blockName}</span>
                        <span className={styles.weaknessComp}>
                          {COMPETENCY_LABELS[w.competency] ?? w.competency} ·{' '}
                          <span className="ot-tnum">
                            {w.accuracyPct}% acierto ({w.correct}/{w.attempts})
                          </span>
                        </span>
                      </div>
                      <Button variant="secondary" onClick={() => navigate('/practicar')}>
                        Reforzar
                      </Button>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {dashboard && dashboard.debates.length > 0 && (
              <section className={styles.panelCard} aria-labelledby="debates-heading">
                <div className={styles.panelHead}>
                  <div>
                    <span className={styles.sectionKicker}>Comunidad científica</span>
                    <h2 id="debates-heading" className={styles.panelTitle}>
                      Debates clínicos abiertos
                    </h2>
                  </div>
                </div>
                <ul className={styles.debateList}>
                  {dashboard.debates.map((d) => (
                    <li key={d.appealId} className={styles.debateItem}>
                      <div>
                        <p className={styles.debateTitle}>{d.title}</p>
                        <p className={`${styles.debateMeta} ot-tnum`}>
                          Apoyo ponderado: {d.weight} · {d.comments} comentarios
                        </p>
                      </div>
                      <Icon name="chevronRight" size="sm" />
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {dashboard && dashboard.achievements.length > 0 && (
              <section className={styles.panelCard} aria-labelledby="milestones-heading">
                <div className={styles.panelHead}>
                  <div>
                    <span className={styles.sectionKicker}>Bitácora de hitos</span>
                    <h2 id="milestones-heading" className={styles.panelTitle}>
                      Logros clínicos ({earnedCount}/{dashboard.achievements.length})
                    </h2>
                  </div>
                  <Button variant="text" onClick={() => navigate('/perfil')}>
                    Ver en Perfil
                  </Button>
                </div>
                <div className={styles.achievementStrip}>
                  {dashboard.achievements.slice(0, 4).map((ach) => (
                    <div
                      key={ach.code}
                      className={`${styles.achievementChip} ${
                        ach.earned ? styles.achievementEarned : ''
                      }`}
                    >
                      <span className={styles.achievementName}>{ach.name}</span>
                      <span className={`${styles.achievementXp} ot-tnum`}>
                        {ach.earned ? 'Desbloqueado' : `+${ach.xp_reward} XP`}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </section>
    </AppShell>
  );
}
