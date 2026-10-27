import React, { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { Button, Toast, ErrorState } from '../../design-system';
import { t } from '../../i18n';
import styles from './WelcomePage.module.css';

export function parseOAuthError(search: string, hash: string): string | null {
  const searchParams = new URLSearchParams(search);
  let error = searchParams.get('error');
  let description = searchParams.get('error_description');

  if (!error && !description && hash) {
    const cleanHash = hash.startsWith('#') ? hash.slice(1) : hash;
    const hashParams = new URLSearchParams(cleanHash);
    error = hashParams.get('error');
    description = hashParams.get('error_description');
  }

  if (!error && !description) return null;

  if (description) {
    const decoded = decodeURIComponent(description.replace(/\+/g, ' '));
    if (/unable to exchange external code/i.test(decoded)) {
      return 'No fue posible canjear el código de autorización externo. Por favor, intenta iniciar sesión nuevamente.';
    }
    if (/access_denied/i.test(decoded)) {
      return 'Acceso denegado: el inicio de sesión fue cancelado o rechazado.';
    }
    return `Error de autenticación: ${decoded}`;
  }

  if (error) {
    if (error === 'access_denied') {
      return 'Acceso denegado: el inicio de sesión fue cancelado o rechazado.';
    }
    return `Error de autenticación: ${error}`;
  }

  return null;
}

export default function WelcomePage(): React.ReactElement {
  const { user, profile, isLoading, refreshProfile, signOut, signInWithGoogle, signInWithPassword } = useAuth();
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [oauthError, setOauthError] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    return parseOAuthError(window.location.search, window.location.hash);
  });

  useEffect(() => {
    if (oauthError && typeof window !== 'undefined' && window.history && window.history.replaceState) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, [oauthError]);

  // Test credentials state for local dev & E2E
  const [testEmail, setTestEmail] = useState('');
  const [testPassword, setTestPassword] = useState('');

  const isTestLoginEnabled =
    import.meta.env.DEV && import.meta.env.VITE_ENABLE_TEST_LOGIN === 'true';

  if (!isLoading && user) {
    if (profile && !profile.onboarding_done) {
      return <Navigate to="/onboarding" replace />;
    }
    if (profile && profile.onboarding_done) {
      return <Navigate to="/inicio" replace />;
    }
    // Sesión activa pero perfil nulo
    return (
      <div className={styles.welcomeContainer}>
        <div className={styles.contentWrap} style={{ justifyContent: 'center', minHeight: '60vh' }}>
          <div style={{ maxWidth: '420px', width: '100%', margin: '0 auto' }}>
            <ErrorState
              title="Error al cargar perfil"
              message="Existe una sesión activa pero no se pudieron obtener los datos de tu perfil. Puedes reintentar la conexión o cerrar sesión."
              onRetry={refreshProfile}
              retryLabel="Reintentar"
              onSecondaryAction={signOut}
              secondaryActionLabel="Cerrar sesión"
            />
          </div>
        </div>
      </div>
    );
  }

  const handleGoogleSignIn = async () => {
    setIsSigningIn(true);
    setErrorMessage(null);
    setOauthError(null);
    const { error } = await signInWithGoogle();
    if (error) {
      setErrorMessage(error.message);
      setIsSigningIn(false);
    }
  };

  const handleTestPasswordSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testEmail || !testPassword) {
      setErrorMessage('Ingresa correo y contraseña de prueba');
      return;
    }
    setIsSigningIn(true);
    setErrorMessage(null);
    setOauthError(null);
    const { error } = await signInWithPassword(testEmail, testPassword);
    if (error) {
      setErrorMessage(error.message);
      setIsSigningIn(false);
    }
  };

  return (
    <div className={styles.welcomeContainer}>
      <div className={styles.contentWrap}>
        <div className={styles.brandHeader}>
          <div className={styles.logoBadge}>OT</div>
          <h1 className={styles.title}>{t('app.name')}</h1>
          <p className={styles.tagline}>{t('app.tagline')}</p>
          <p className={styles.subtitle}>{t('app.subtitle')}</p>
        </div>

        <div className={styles.featureList}>
          <div className={styles.featureItem}>
            <span className={styles.featureBullet} />
            <span>Evidencia trazable a ensayos clínicos clave con DOI</span>
          </div>
          <div className={styles.featureItem}>
            <span className={styles.featureBullet} />
            <span>Conductas adaptadas a Tiers de recursos hospitalarios</span>
          </div>
          <div className={styles.featureItem}>
            <span className={styles.featureBullet} />
            <span>Algoritmos paso a paso, casos reales y flashcards SM-2</span>
          </div>
        </div>

        <div className={styles.actionBox}>
          {oauthError && (
            <div style={{ marginBottom: 'var(--space-4)', width: '100%' }}>
              <Toast tone="alert">{oauthError}</Toast>
            </div>
          )}

          {errorMessage && (
            <div style={{ marginBottom: 'var(--space-4)', width: '100%' }}>
              <Toast tone="alert">{errorMessage}</Toast>
            </div>
          )}

          <div className={styles.googleBtnWrap}>
            <Button
              variant="primary"
              block
              disabled={isSigningIn || isLoading}
              onClick={handleGoogleSignIn}
            >
              {isSigningIn ? 'Conectando...' : t('auth.signInWithGoogle')}
            </Button>
          </div>

          {isTestLoginEnabled && (
            <>
              <div className={styles.testSeparator}>Entorno de Desarrollo</div>
              <form onSubmit={handleTestPasswordSignIn} className={styles.testLoginForm}>
                <span className={styles.testLoginTitle}>Acceso de Prueba (E2E)</span>
                <input
                  id="test-email-input"
                  type="email"
                  placeholder="Correo de prueba"
                  className={styles.testInput}
                  value={testEmail}
                  onChange={(e) => setTestEmail(e.target.value)}
                  disabled={isSigningIn || isLoading}
                />
                <input
                  id="test-password-input"
                  type="password"
                  placeholder="Contraseña de prueba"
                  className={styles.testInput}
                  value={testPassword}
                  onChange={(e) => setTestPassword(e.target.value)}
                  disabled={isSigningIn || isLoading}
                />
                <Button
                  type="submit"
                  variant="secondary"
                  block
                  disabled={isSigningIn || isLoading}
                >
                  {isSigningIn ? 'Iniciando...' : 'Acceder (Prueba E2E)'}
                </Button>
              </form>
            </>
          )}
        </div>
      </div>

      <footer className={styles.footer}>
        <p className={styles.disclaimer}>{t('auth.disclaimer')}</p>
      </footer>
    </div>
  );
}
