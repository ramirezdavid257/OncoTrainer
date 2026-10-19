import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { Button } from '../../design-system';
import { t } from '../../i18n';
import styles from './WelcomePage.module.css';

export default function WelcomePage(): React.ReactElement {
  const { user, profile, isLoading, signInWithGoogle, signInWithPassword } = useAuth();
  const [isSigningIn, setIsSigningIn] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  // Test credentials state for local dev & E2E
  const [testEmail, setTestEmail] = React.useState('');
  const [testPassword, setTestPassword] = React.useState('');

  const isTestLoginEnabled =
    import.meta.env.DEV && import.meta.env.VITE_ENABLE_TEST_LOGIN === 'true';

  if (!isLoading && user) {
    if (profile && !profile.onboarding_done) {
      return <Navigate to="/onboarding" replace />;
    }
    if (profile && profile.onboarding_done) {
      return <Navigate to="/inicio" replace />;
    }
  }

  const handleGoogleSignIn = async () => {
    setIsSigningIn(true);
    setErrorMessage(null);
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
          {errorMessage && (
            <div
              style={{
                color: 'var(--tier-3)',
                fontSize: '12px',
                border: '1px solid var(--tier-3)',
                padding: '8px',
                borderRadius: '2px',
                backgroundColor: 'var(--tier-3-tint)',
                textAlign: 'left'
              }}
              role="alert"
            >
              {errorMessage}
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
