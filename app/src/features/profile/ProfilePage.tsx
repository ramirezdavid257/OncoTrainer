import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { useTheme } from '../../lib/theme/ThemeContext';
import { useSound } from '../../lib/sound/SoundContext';
import { Icon } from '../../design-system/icons/Icon';
import { AppShell, ScreenHeader, LevelBadge, StreakPill, XpPill, Button, StatusChip } from '../../design-system';
import { useTabNavigation } from '../navigation/useTabNavigation';
import { supabase } from '../../lib/supabase';
import { t } from '../../i18n';
import styles from './ProfilePage.module.css';

export default function ProfilePage(): React.ReactElement {
  const { profile, signOut } = useAuth();
  const { theme, setTheme } = useTheme();
  const { soundEnabled, setSoundEnabled } = useSound();
  const navigate = useNavigate();
  const { handleTabChange } = useTabNavigation();

  const isReviewer = profile?.role === 'editor' || profile?.role === 'validator';
  const displayName = profile?.display_name || profile?.full_name || 'Médico OncoTrainer';
  const initials = displayName
    .split(' ')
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

  const handleSignOut = async () => {
    await signOut();
    navigate('/', { replace: true });
  };

  const persistPreferences = async (mode: 'claro' | 'oscuro' | 'sistema', sound: boolean) => {
    if (!profile?.id) return;
    try {
      await supabase.rpc('set_preferences', { theme: mode, sound_enabled: sound });
    } catch {
      // Ignorar fallos de red silenciosamente, el valor queda persistido en localStorage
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

  return (
    <AppShell activeTab="perfil" onTabChange={handleTabChange}>
      <ScreenHeader
        title={t('tabs.perfil')}
        kicker="Identidad Médica"
      />

      <div className={styles.profileWrap}>
        <div className={styles.profileCard}>
          <div className={styles.cardHead}>
            <div className={styles.avatar}>{initials}</div>
            <div className={styles.userMeta}>
              <h2 className={styles.userName}>{displayName}</h2>
              <p className={styles.userRoleText}>{roleLabel}</p>
            </div>
          </div>

          <div className={styles.badgeRow}>
            <StatusChip status="aprobado">{profile?.specialty || 'Oncología médica'}</StatusChip>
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
          </div>

          <div className={styles.badgeRow} style={{ marginTop: 'var(--space-2)' }}>
            <LevelBadge code={t('gamification.level')} level="1" />
            <XpPill points={0} />
            <StreakPill days={0} />
          </div>
        </div>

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
          <div className={styles.prefItem} style={{ borderTop: '1px solid var(--surface-border)', paddingTop: 'var(--space-3)' }}>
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
              <p className={styles.adminDesc}>Tienes permisos para validar y aprobar piezas de contenido clínico.</p>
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
