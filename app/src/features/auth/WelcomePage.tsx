import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { Button } from '../../design-system';
import { t } from '../../i18n';
import styles from './WelcomePage.module.css';

export default function WelcomePage(): React.ReactElement {
  const { user, profile, isLoading, signInWithGoogle } = useAuth();
  const [isSigningIn, setIsSigningIn] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  if (!isLoading && user) {
    if (profile && !profile.onboarding_done) {
      return <Navigate to="/onboarding" replace />;
    }
    if (profile && profile.onboarding_done) {
      return <Navigate to="/inicio" replace />;
    }
  }

  const handleSignIn = async () => {
    setIsSigningIn(true);
    setErrorMessage(null);
    const { error } = await signInWithGoogle();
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
                backgroundColor: 'var(--tier-3-tint)'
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
              onClick={handleSignIn}
            >
              {isSigningIn ? 'Conectando...' : t('auth.signInWithGoogle')}
            </Button>
          </div>
        </div>
      </div>

      <footer className={styles.footer}>
        <p className={styles.disclaimer}>{t('auth.disclaimer')}</p>
      </footer>
    </div>
  );
}
