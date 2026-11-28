import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { useTheme } from '../../lib/theme/ThemeContext';
import { useSound } from '../../lib/sound/SoundContext';
import { Icon } from '../../design-system/icons/Icon';
import {
  AppShell,
  Button,
  LevelBadge,
  ProgressBar,
  ScreenHeader,
  StatusChip,
  StreakPill,
  XpPill,
} from '../../design-system';
import { useTabNavigation } from '../navigation/useTabNavigation';
import { supabase } from '../../lib/supabase';
import { t } from '../../i18n';
import {
  COMPETENCY_LABELS,
  gamificationService,
  type ProfileDashboardData,
} from '../home/services/gamificationService';
import styles from './ProfilePage.module.css';

export default function ProfilePage(): React.ReactElement {
  const { user, profile, signOut, updateProfile } = useAuth();
  const { theme, setTheme } = useTheme();
  const { soundEnabled, setSoundEnabled } = useSound();
  const navigate = useNavigate();
  const { handleTabChange } = useTabNavigation();

  const [dashboard, setDashboard] = useState<ProfileDashboardData | null>(null);
  const [orcid, setOrcid] = useState<string>(profile?.orcid ?? '');
  const [researchgateUrl, setResearchgateUrl] = useState<string>(profile?.researchgate_url ?? '');
  const [linkedinUrl, setLinkedinUrl] = useState<string>(profile?.linkedin_url ?? '');
  const [xHandle, setXHandle] = useState<string>(profile?.x_handle ?? '');
  const [savingLinks, setSavingLinks] = useState<boolean>(false);
  const [linksSaved, setLinksSaved] = useState<boolean>(false);
  const [linksError, setLinksError] = useState<string | null>(null);

  useEffect(() => {
    setOrcid(profile?.orcid ?? '');
    setResearchgateUrl(profile?.researchgate_url ?? '');
    setLinkedinUrl(profile?.linkedin_url ?? '');
    setXHandle(profile?.x_handle ?? '');
  }, [profile?.orcid, profile?.researchgate_url, profile?.linkedin_url, profile?.x_handle]);

  useEffect(() => {
    let active = true;
    void gamificationService
      .getProfileDashboard(user?.id)
      .then((data) => {
        if (active) setDashboard(data);
      })
      .catch(() => {
        // Mantiene estado inicial seguro
      });
    return () => {
      active = false;
    };
  }, [user?.id]);

  const isReviewer = profile?.role === 'editor' || profile?.role === 'validator';
  const displayName = profile?.display_name || profile?.full_name || 'Médico OncoTrainer';
  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0])
    .join('')
    .toUpperCase();

  const roleLabel =
    profile?.role === 'resident'
      ? `Residente R${profile?.residency_year || 1}`
      : profile?.role === 'specialist'
      ? `Especialista (${profile?.years_experience || 0} años de exp.)`
      : profile?.role === 'validator'
      ? 'Validador Clínico'
      : profile?.role === 'editor'
      ? 'Editor Editorial'
      : 'Administrador';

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
    academicLevel: roleLabel,
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/', { replace: true });
  };

  const persistPreferences = async (mode: 'claro' | 'oscuro' | 'sistema', sound: boolean) => {
    if (!profile?.id) return;
    try {
      await supabase.rpc('set_preferences', { theme: mode, sound_enabled: sound });
    } catch {
      // El valor permanece en localStorage aunque falle la red
    }
  };

  const handleThemeChange = (mode: 'claro' | 'oscuro' | 'sistema') => {
    setTheme(mode);
    void persistPreferences(mode, soundEnabled);
  };

  const handleSoundToggle = (enabled: boolean) => {
    setSoundEnabled(enabled);
    void persistPreferences(theme, enabled);
  };

  const handleSaveAcademicLinks = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingLinks(true);
    setLinksSaved(false);
    setLinksError(null);
    try {
      const { error } = await updateProfile({
        orcid: orcid.trim() || null,
        researchgate_url: researchgateUrl.trim() || null,
        linkedin_url: linkedinUrl.trim() || null,
        x_handle: xHandle.trim() || null,
      });
      if (error) {
        setLinksError('No se pudieron guardar los enlaces académicos.');
      } else {
        setLinksSaved(true);
      }
    } catch {
      setLinksError('No se pudieron guardar los enlaces académicos.');
    } finally {
      setSavingLinks(false);
    }
  };

  const roleTag =
    profile?.role === 'editor'
      ? 'EDITOR'
      : profile?.role === 'validator'
      ? 'VALIDADOR'
      : profile?.role === 'specialist'
      ? 'ESPECIALISTA'
      : 'RESIDENCIA';

  return (
    <AppShell activeTab="perfil" onTabChange={handleTabChange} roleTag={roleTag}>
      <ScreenHeader title={t('tabs.perfil')} kicker="Identidad Médica" />

      <div className={styles.profileWrap}>
        <div className={styles.profileCard}>
          <div className={styles.cardHead}>
            <div className={styles.avatar}>{initials || 'OT'}</div>
            <div className={styles.userMeta}>
              <h2 className={styles.userName}>{displayName}</h2>
              <p className={styles.userRoleText}>
                {roleLabel} · {stats.academicLevel}
              </p>
            </div>
          </div>

          <div className={styles.badgeRow}>
            <StatusChip status="aprobado">{profile?.specialty || 'Oncología médica'}</StatusChip>
            <StatusChip status="revision">
              <span className="ot-tnum">Impacto científico: {stats.impactScore}</span>
            </StatusChip>
          </div>

          <div className={styles.infoSection}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Institución</span>
              <span className={styles.infoValue}>{profile?.institution || 'No especificada'}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>País</span>
              <span className={styles.infoValue}>{profile?.country || 'No especificado'}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Mejor racha / Pases de guardia</span>
              <span className={`${styles.infoValue} ot-tnum`}>
                {stats.longestStreak} d · {stats.guardPasses}/2
              </span>
            </div>
          </div>

          <div className={styles.badgeRow} style={{ marginTop: 'var(--space-2)' }}>
            <LevelBadge code={t('gamification.level')} level={String(stats.level)} />
            <XpPill points={stats.xpTotal} />
            <StreakPill days={stats.currentStreak} />
          </div>
        </div>

        {/* Progreso en Ruta y Competencias */}
        {dashboard && dashboard.scenarioProgress.length > 0 && (
          <section className={styles.prefCard} aria-labelledby="route-progress-title">
            <h3 id="route-progress-title" className={styles.prefSectionTitle}>
              Progreso en Ruta de Aprendizaje
            </h3>
            <div className={styles.stackList}>
              {dashboard.scenarioProgress.map((sc) => {
                const pct =
                  sc.chaptersTotal > 0 ? Math.round((sc.chaptersDone / sc.chaptersTotal) * 100) : 0;
                return (
                  <div key={sc.scenarioId} className={styles.progressItem}>
                    <div className={styles.progressItemHead}>
                      <span className={styles.progressTitle}>{sc.scenarioName}</span>
                      <span className={`${styles.progressNumbers} ot-tnum`}>
                        {sc.chaptersDone}/{sc.chaptersTotal} cap.
                      </span>
                    </div>
                    <ProgressBar value={pct} />
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {dashboard && dashboard.competencies.length > 0 && (
          <section className={styles.prefCard} aria-labelledby="competencies-title">
            <h3 id="competencies-title" className={styles.prefSectionTitle}>
              Mapa de Competencias Clínicas
            </h3>
            <div className={styles.stackList}>
              {dashboard.competencies.map((comp) => (
                <div
                  key={`${comp.blockId}-${comp.competency}`}
                  className={styles.progressItem}
                >
                  <div className={styles.progressItemHead}>
                    <span className={styles.progressTitle}>
                      {comp.blockName} · {COMPETENCY_LABELS[comp.competency] ?? comp.competency}
                    </span>
                    <span className={`${styles.progressNumbers} ot-tnum`}>
                      {comp.accuracyPct}% ({comp.correct}/{comp.attempts})
                    </span>
                  </div>
                  <ProgressBar value={comp.accuracyPct} />
                </div>
              ))}
            </div>
          </section>
        )}

        {dashboard && dashboard.achievements.length > 0 && (
          <section className={styles.prefCard} aria-labelledby="achievements-title">
            <h3 id="achievements-title" className={styles.prefSectionTitle}>
              Logros e Hitos Clínicos
            </h3>
            <div className={styles.achievementsGrid}>
              {dashboard.achievements.map((ach) => (
                <div
                  key={ach.code}
                  className={`${styles.achievementCard} ${
                    ach.earned ? styles.achievementCardEarned : ''
                  }`}
                >
                  <div className={styles.achievementHeader}>
                    <span className={styles.achievementTitle}>{ach.name}</span>
                    <span className={`${styles.achievementBadge} ot-tnum`}>
                      {ach.earned ? 'Obtenido' : `+${ach.xp_reward} XP`}
                    </span>
                  </div>
                  <p className={styles.achievementDesc}>{ach.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Enlaces académicos */}
        <form className={styles.prefCard} onSubmit={handleSaveAcademicLinks}>
          <h3 className={styles.prefSectionTitle}>Redes e Identificadores Académicos</h3>
          <div className={styles.formGrid}>
            <label className={styles.fieldLabel}>
              <span>ORCID</span>
              <input
                type="text"
                className={styles.textInput}
                value={orcid}
                onChange={(e) => setOrcid(e.target.value)}
                placeholder="0000-0000-0000-0000"
              />
            </label>
            <label className={styles.fieldLabel}>
              <span>Usuario X / Twitter</span>
              <input
                type="text"
                className={styles.textInput}
                value={xHandle}
                onChange={(e) => setXHandle(e.target.value)}
                placeholder="@usuario"
              />
            </label>
            <label className={styles.fieldLabel}>
              <span>ResearchGate</span>
              <input
                type="url"
                className={styles.textInput}
                value={researchgateUrl}
                onChange={(e) => setResearchgateUrl(e.target.value)}
                placeholder="https://www.researchgate.net/profile/..."
              />
            </label>
            <label className={styles.fieldLabel}>
              <span>LinkedIn</span>
              <input
                type="url"
                className={styles.textInput}
                value={linkedinUrl}
                onChange={(e) => setLinkedinUrl(e.target.value)}
                placeholder="https://www.linkedin.com/in/..."
              />
            </label>
          </div>
          <div className={styles.formActions}>
            <Button type="submit" variant="secondary" disabled={savingLinks}>
              {savingLinks ? 'Guardando...' : 'Guardar enlaces'}
            </Button>
            {linksSaved && <span className={styles.savedMessage}>Enlaces actualizados</span>}
            {linksError && <span className={styles.errorMessage}>{linksError}</span>}
          </div>
        </form>

        {/* Preferencias de UX (Tema y Sonidos) */}
        <div className={styles.prefCard}>
          <h3 className={styles.prefSectionTitle}>Preferencias de la Aplicación</h3>

          {/* Selector de Tema */}
          <div className={styles.prefItem}>
            <div>
              <span className={styles.prefLabel}>Tema visual</span>
              <p className={styles.prefSub}>Elige entre interfaz clara, azul oscuro o según el sistema</p>
            </div>
            <div className={styles.themeOptionsGrid}>
              {(['claro', 'oscuro', 'sistema'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  className={`${styles.themeOptionBtn} ${theme === mode ? styles.themeOptionActive : ''}`}
                  onClick={() => handleThemeChange(mode)}
                  aria-pressed={theme === mode}
                >
                  <Icon name={mode === 'oscuro' ? 'moon' : mode === 'claro' ? 'sun' : 'bolt'} size="sm" />
                  <span>{mode === 'claro' ? 'Claro' : mode === 'oscuro' ? 'Azul Oscuro' : 'Sistema'}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Toggle de Sonido */}
          <div
            className={styles.prefItem}
            style={{ borderTop: '1px solid var(--surface-border)', paddingTop: 'var(--space-3)' }}
          >
            <div>
              <span className={styles.prefLabel}>Efectos sonoros y hápticos</span>
              <p className={styles.prefSub}>Tonos sintéticos en casos clínicos y volteo de flashcards</p>
            </div>
            <div className={styles.soundToggleRow}>
              <button
                type="button"
                className={`${styles.themeOptionBtn} ${soundEnabled ? styles.themeOptionActive : ''}`}
                onClick={() => handleSoundToggle(true)}
                aria-pressed={soundEnabled}
              >
                <Icon name="volume" size="sm" />
                <span>Activado</span>
              </button>
              <button
                type="button"
                className={`${styles.themeOptionBtn} ${!soundEnabled ? styles.themeOptionActive : ''}`}
                onClick={() => handleSoundToggle(false)}
                aria-pressed={!soundEnabled}
              >
                <Icon name="volumeMute" size="sm" />
                <span>Silenciado</span>
              </button>
            </div>
          </div>
        </div>

        {isReviewer && (
          <div className={styles.adminBanner}>
            <div className={styles.adminText}>
              <h3 className={styles.adminTitle}>Mesa de Revisión Editorial</h3>
              <p className={styles.adminDesc}>
                Tienes permisos para validar y aprobar piezas de contenido clínico.
              </p>
            </div>
            <Button variant="secondary" onClick={() => navigate('/admin')}>
              Ir a /admin
            </Button>
          </div>
        )}

        <div className={styles.logoutSection}>
          <Button variant="secondary" block onClick={handleSignOut}>
            {t('auth.signOut')}
          </Button>
        </div>
      </div>
    </AppShell>
  );
}
