import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { supabase } from '../../lib/supabase';
import { CaseStepper, Button, FilterChip, TierBadge, Select, Toast } from '../../design-system';
import { t } from '../../i18n';
import styles from './OnboardingPage.module.css';

interface BlockItem {
  id: string;
  name: string;
}

const RESIDENCY_YEAR_OPTIONS = ['R1', 'R2', 'R3', 'R4', 'R5', 'R6'];
const SPECIALIST_EXP_OPTIONS = ['1-3 años', '4-7 años', '8-15 años', '> 15 años'];
const SPECIALTY_OPTIONS = [
  'Oncología médica',
  'Oncología radioterápica',
  'Hematología',
  'Cirugía oncológica',
  'Medicina interna'
];

export default function OnboardingPage(): React.ReactElement {
  const { profile, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Step 1: Declared Role & Clinical Training
  const [declaredRole, setDeclaredRole] = useState<'resident' | 'specialist'>(
    (profile?.declared_role as 'resident' | 'specialist') || 'resident'
  );
  const [residencyYearStr, setResidencyYearStr] = useState<string>(
    profile?.residency_year ? `R${profile.residency_year}` : 'R1'
  );
  const [yearsExpStr, setYearsExpStr] = useState<string>('1-3 años');
  const [specialty, setSpecialty] = useState<string>(profile?.specialty || 'Oncología médica');
  const [institution, setInstitution] = useState<string>(profile?.institution || '');
  const [country, setCountry] = useState<string>(profile?.country || 'Venezuela');

  // Step 2: Dynamic Blocks from Supabase
  const [availableBlocks, setAvailableBlocks] = useState<BlockItem[]>([]);
  const [selectedBlockIds, setSelectedBlockIds] = useState<string[]>(
    profile?.interest_block_ids || []
  );
  const [isLoadingBlocks, setIsLoadingBlocks] = useState<boolean>(true);

  // Step 3: Default Hospital Tier (1, 2, 3)
  const [defaultTier, setDefaultTier] = useState<1 | 2 | 3>(
    (profile?.default_tier as 1 | 2 | 3) || 2
  );

  useEffect(() => {
    let isMounted = true;
    supabase
      .from('blocks')
      .select('id, name')
      .eq('status', 'published')
      .order('sort')
      .then(({ data, error }) => {
        if (!isMounted) return;
        if (!error && data && data.length > 0) {
          setAvailableBlocks(data);
          // If no blocks were previously selected, select the first block by default
          setSelectedBlockIds((prev) => (prev.length > 0 ? prev : [data[0].id]));
        }
        setIsLoadingBlocks(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const toggleBlock = (blockId: string) => {
    setSelectedBlockIds((prev) =>
      prev.includes(blockId) ? prev.filter((id) => id !== blockId) : [...prev, blockId]
    );
  };

  const handleNext = () => {
    setErrorMessage(null);
    if (currentStep === 1) {
      if (!institution.trim()) {
        setErrorMessage('Por favor, indica tu hospital o institución de práctica.');
        return;
      }
      if (!country.trim()) {
        setErrorMessage('Por favor, indica tu país.');
        return;
      }
      setCurrentStep(2);
    } else if (currentStep === 2) {
      if (selectedBlockIds.length === 0) {
        setErrorMessage('Selecciona al menos un bloque de interés para calibrar tu plan de estudio.');
        return;
      }
      setCurrentStep(3);
    } else if (currentStep === 3) {
      setCurrentStep(4);
    }
  };

  const handleBack = () => {
    setErrorMessage(null);
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleFinish = async () => {
    setIsSubmitting(true);
    setErrorMessage(null);

    const yearNum = declaredRole === 'resident' ? parseInt(residencyYearStr.replace('R', ''), 10) : null;
    let expNum: number | null = null;
    if (declaredRole === 'specialist') {
      if (yearsExpStr === '1-3 años') expNum = 2;
      else if (yearsExpStr === '4-7 años') expNum = 5;
      else if (yearsExpStr === '8-15 años') expNum = 10;
      else expNum = 16;
    }

    try {
      // Importante: NUNCA se envía 'role' en el update; solo declared_role.
      const { error } = await updateProfile({
        declared_role: declaredRole,
        residency_year: yearNum,
        years_experience: expNum,
        specialty,
        institution: institution.trim(),
        country: country.trim(),
        interest_block_ids: selectedBlockIds,
        default_tier: defaultTier,
        onboarding_done: true
      });

      if (error) {
        setErrorMessage(`Error guardando perfil: ${error.message}`);
        setIsSubmitting(false);
        return;
      }

      navigate('/inicio', { replace: true });
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : 'Error inesperado al guardar');
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.brandRow}>
          <h1 className={styles.brandTitle}>ONCOTRAINER</h1>
          <span className={styles.stepCounter}>Paso {currentStep} de 4</span>
        </div>
        <div className={styles.stepperWrap}>
          <CaseStepper total={4} current={currentStep} />
        </div>
      </header>

      <main className={styles.stepBody}>
        {errorMessage && (
          <div className={styles.toastWrap}>
            <Toast tone="alert">{errorMessage}</Toast>
          </div>
        )}

        {currentStep === 1 && (
          <>
            <div className={styles.stepTitleBlock}>
              <h2 className={styles.stepHeading}>{t('onboarding.step1Title')}</h2>
              <p className={styles.stepSubtitle}>{t('onboarding.step1Description')}</p>
            </div>

            <div className={styles.formGrid}>
              <div className={styles.fieldGroup}>
                <span className={styles.fieldLabel}>Rol Clínico Declarado</span>
                <div className={styles.roleToggleRow}>
                  <button
                    type="button"
                    className={`${styles.roleOption} ${declaredRole === 'resident' ? styles.roleOptionSelected : ''}`}
                    onClick={() => setDeclaredRole('resident')}
                  >
                    {t('onboarding.roleResident')}
                  </button>
                  <button
                    type="button"
                    className={`${styles.roleOption} ${declaredRole === 'specialist' ? styles.roleOptionSelected : ''}`}
                    onClick={() => setDeclaredRole('specialist')}
                  >
                    {t('onboarding.roleSpecialist')}
                  </button>
                </div>
              </div>

              {declaredRole === 'resident' ? (
                <Select
                  id="residency-year-select"
                  label={t('onboarding.residencyYear')}
                  options={RESIDENCY_YEAR_OPTIONS}
                  value={residencyYearStr}
                  onChange={(e) => setResidencyYearStr(e.target.value)}
                />
              ) : (
                <Select
                  id="specialist-exp-select"
                  label={t('onboarding.yearsExperience')}
                  options={SPECIALIST_EXP_OPTIONS}
                  value={yearsExpStr}
                  onChange={(e) => setYearsExpStr(e.target.value)}
                />
              )}

              <Select
                id="specialty-select"
                label={t('onboarding.specialty')}
                options={SPECIALTY_OPTIONS}
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
              />

              <div className={styles.fieldGroup}>
                <label htmlFor="inst-input" className={styles.fieldLabel}>
                  {t('onboarding.institution')}
                </label>
                <input
                  id="inst-input"
                  className={styles.textInput}
                  type="text"
                  placeholder="Ej. Hospital Universitario de Caracas"
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                />
              </div>

              <div className={styles.fieldGroup}>
                <label htmlFor="country-input" className={styles.fieldLabel}>
                  {t('onboarding.country')}
                </label>
                <input
                  id="country-input"
                  className={styles.textInput}
                  type="text"
                  placeholder="Ej. Venezuela"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                />
              </div>
            </div>
          </>
        )}

        {currentStep === 2 && (
          <>
            <div className={styles.stepTitleBlock}>
              <h2 className={styles.stepHeading}>{t('onboarding.step2Title')}</h2>
              <p className={styles.stepSubtitle}>{t('onboarding.step2Description')}</p>
            </div>

            <div className={styles.chipsContainer}>
              {isLoadingBlocks ? (
                <p style={{ fontSize: '13px', color: 'var(--ink-muted)' }}>Cargando bloques publicados...</p>
              ) : availableBlocks.length > 0 ? (
                availableBlocks.map((block) => {
                  const isSelected = selectedBlockIds.includes(block.id);
                  return (
                    <FilterChip
                      key={block.id}
                      selected={isSelected}
                      onClick={() => toggleBlock(block.id)}
                    >
                      {block.name}
                    </FilterChip>
                  );
                })
              ) : (
                <p style={{ fontSize: '13px', color: 'var(--ink-muted)' }}>No hay bloques publicados disponibles.</p>
              )}
            </div>
          </>
        )}

        {currentStep === 3 && (
          <>
            <div className={styles.stepTitleBlock}>
              <h2 className={styles.stepHeading}>{t('onboarding.step3Title')}</h2>
              <p className={styles.stepSubtitle}>{t('onboarding.step3Description')}</p>
            </div>

            <div className={styles.tierSelectionGrid}>
              <div
                className={`${styles.tierCard} ${defaultTier === 1 ? styles.tierCardSelected : ''}`}
                onClick={() => setDefaultTier(1)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setDefaultTier(1)}
              >
                <div className={styles.tierCardHead}>
                  <TierBadge tier={1}>{t('onboarding.tier1Title')}</TierBadge>
                </div>
                <p className={styles.tierDesc}>{t('onboarding.tier1Desc')}</p>
              </div>

              <div
                className={`${styles.tierCard} ${defaultTier === 2 ? styles.tierCardSelected : ''}`}
                onClick={() => setDefaultTier(2)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setDefaultTier(2)}
              >
                <div className={styles.tierCardHead}>
                  <TierBadge tier={2}>{t('onboarding.tier2Title')}</TierBadge>
                </div>
                <p className={styles.tierDesc}>{t('onboarding.tier2Desc')}</p>
              </div>

              <div
                className={`${styles.tierCard} ${defaultTier === 3 ? styles.tierCardSelected : ''}`}
                onClick={() => setDefaultTier(3)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setDefaultTier(3)}
              >
                <div className={styles.tierCardHead}>
                  <TierBadge tier={3}>{t('onboarding.tier3Title')}</TierBadge>
                </div>
                <p className={styles.tierDesc}>{t('onboarding.tier3Desc')}</p>
              </div>
            </div>
          </>
        )}

        {currentStep === 4 && (
          <>
            <div className={styles.stepTitleBlock}>
              <h2 className={styles.stepHeading}>{t('onboarding.step4Title')}</h2>
              <p className={styles.stepSubtitle}>{t('onboarding.step4Description')}</p>
            </div>

            <div className={styles.disabledCard}>
              <h3 className={styles.disabledCardTitle}>Test Diagnóstico Basal (10 preguntas)</h3>
              <span className={styles.disabledNotice}>{t('onboarding.diagDisabled')}</span>
              <p className={styles.disabledCardDesc}>{t('onboarding.diagNotice')}</p>
            </div>

            {declaredRole === 'specialist' && (
              <div className={styles.specialistNotice} role="note">
                Tu perfil de especialista será verificado por el equipo editorial. Mientras tanto participas con perfil de residente.
              </div>
            )}
          </>
        )}
      </main>

      <footer className={styles.footerActions}>
        {currentStep > 1 && (
          <Button variant="secondary" onClick={handleBack} disabled={isSubmitting}>
            {t('onboarding.back')}
          </Button>
        )}

        {currentStep < 4 ? (
          <Button variant="primary" onClick={handleNext}>
            {t('onboarding.next')}
          </Button>
        ) : (
          <Button variant="primary" onClick={handleFinish} disabled={isSubmitting}>
            {isSubmitting ? 'Guardando...' : t('onboarding.finish')}
          </Button>
        )}
      </footer>
    </div>
  );
}
