import React, { useState, useEffect, useCallback } from 'react';
import { AppShell, ScreenHeader, Toast, EmptyState } from '../../design-system';
import { useTabNavigation } from '../navigation/useTabNavigation';
import { t } from '../../i18n';
import {
  practiceService,
  type BlockTaxonomy,
  type QuestionWithPublicOptions
} from './services/practiceService';
import type { MolecularSubtypeKey } from './constants/molecularSubtypes';
import PracticeSelector from './components/PracticeSelector';
import QuestionRunner, { type ExamSessionResult } from './components/QuestionRunner';
import ExamSummary from './components/ExamSummary';
import styles from './PracticePage.module.css';

export default function PracticePage(): React.ReactElement {
  const { handleTabChange } = useTabNavigation();

  const [viewState, setViewState] = useState<'select' | 'running' | 'summary'>('select');
  const [taxonomy, setTaxonomy] = useState<BlockTaxonomy[]>([]);
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(null);
  const [selectedSubtype, setSelectedSubtype] = useState<MolecularSubtypeKey>('her2_enriquecido');
  const [selectedMode, setSelectedMode] = useState<'study' | 'exam'>('study');
  const [questions, setQuestions] = useState<QuestionWithPublicOptions[]>([]);
  const [sessionResults, setSessionResults] = useState<ExamSessionResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const loadTaxonomy = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await practiceService.fetchTaxonomyWithQuestionCounts();
      setTaxonomy(data);

      // Preseleccionar el primer escenario disponible que tenga preguntas
      const firstAvailable = data
        .flatMap((b) => b.pathologies)
        .flatMap((p) => p.scenarios)
        .find((s) => s.publishedQuestionsCount > 0);

      if (firstAvailable) {
        setSelectedScenarioId(firstAvailable.id);
      }
    } catch (err: unknown) {
      setToastMessage(`Error al cargar taxonomía: ${(err as Error).message}`);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTaxonomy();
  }, [loadTaxonomy]);

  const handleStartPractice = async () => {
    if (!selectedScenarioId) return;

    try {
      setIsLoading(true);
      const loadedQuestions = await practiceService.fetchQuestionsForScenario(
        selectedScenarioId,
        25,
        selectedSubtype || undefined
      );
      if (loadedQuestions.length === 0) {
        setToastMessage('Este escenario no cuenta con casos clínicos publicados actualmente.');
        return;
      }

      setQuestions(loadedQuestions);
      setViewState('running');
    } catch (err: unknown) {
      setToastMessage(`Error al iniciar casos: ${(err as Error).message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFinishSession = (results: ExamSessionResult[]) => {
    setSessionResults(results);
    setViewState('summary');
  };

  const handleRestart = () => {
    setQuestions([]);
    setSessionResults([]);
    setViewState('select');
  };

  return (
    <AppShell activeTab="practicar" onTabChange={handleTabChange}>
      <ScreenHeader
        title={t('tabs.practicar')}
        kicker="Casos Clínicos de Decisión Terapéutica"
      />

      {toastMessage && (
        <div style={{ margin: 'var(--space-3) 0' }}>
          <Toast tone="alert" onAction={() => setToastMessage(null)}>
            {toastMessage}
          </Toast>
        </div>
      )}

      <div className={styles.container}>
        {isLoading && viewState === 'select' && taxonomy.length === 0 ? (
          <div className={styles.loadingBox}>
            Cargando catálogo de casos clínicos publicados...
          </div>
        ) : viewState === 'select' ? (
          taxonomy.length === 0 ? (
            <EmptyState
              icon="clipboard"
              title={t('emptyStates.practicarTitle')}
              body={t('emptyStates.practicarBody')}
            />
          ) : (
            <PracticeSelector
              taxonomy={taxonomy}
              selectedScenarioId={selectedScenarioId}
              onSelectScenario={setSelectedScenarioId}
              selectedSubtype={selectedSubtype}
              onSelectSubtype={setSelectedSubtype}
              selectedMode={selectedMode}
              onChangeMode={setSelectedMode}
              onStartPractice={handleStartPractice}
              isLoading={isLoading}
            />
          )
        ) : viewState === 'running' ? (
          <QuestionRunner
            questions={questions}
            mode={selectedMode}
            onFinishSession={handleFinishSession}
            onExit={handleRestart}
          />
        ) : (
          <ExamSummary
            results={sessionResults}
            mode={selectedMode}
            onRestart={handleRestart}
          />
        )}
      </div>
    </AppShell>
  );
}
