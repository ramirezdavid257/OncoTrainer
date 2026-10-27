import React, { useState } from 'react';
import { Button, StatusChip } from '../../../design-system';
import type { BlockTaxonomy, ScenarioWithCounts } from '../services/practiceService';
import styles from './PracticeSelector.module.css';

interface PracticeSelectorProps {
  taxonomy: BlockTaxonomy[];
  selectedScenarioId: string | null;
  onSelectScenario: (scenarioId: string) => void;
  selectedMode: 'study' | 'exam';
  onChangeMode: (mode: 'study' | 'exam') => void;
  onStartPractice: () => void;
  isLoading?: boolean;
}

export default function PracticeSelector({
  taxonomy,
  selectedScenarioId,
  onSelectScenario,
  selectedMode,
  onChangeMode,
  onStartPractice,
  isLoading
}: PracticeSelectorProps): React.ReactElement {
  const [selectedBlockId, setSelectedBlockId] = useState<string>('all');
  const [selectedPathologyId, setSelectedPathologyId] = useState<string>('all');

  // Filtrar patologías según el bloque seleccionado
  const availablePathologies = selectedBlockId === 'all'
    ? taxonomy.flatMap((b) => b.pathologies)
    : taxonomy.find((b) => b.id === selectedBlockId)?.pathologies || [];

  // Filtrar escenarios según bloque y patología seleccionados
  const availableScenarios: ScenarioWithCounts[] = (
    selectedPathologyId === 'all'
      ? availablePathologies.flatMap((p) => p.scenarios)
      : availablePathologies.find((p) => p.id === selectedPathologyId)?.scenarios || []
  );

  const currentScenario = availableScenarios.find((s) => s.id === selectedScenarioId);

  return (
    <div className={styles.container}>
      <div className={styles.selectorCard}>
        <div className={styles.cardHeader}>
          <h2 className={styles.title}>Configurar Sesión de Casos Clínicos</h2>
          <p className={styles.subtitle}>
            Selecciona el bloque temático, la patología o el escenario específico que deseas entrenar.
            Los casos presentan situaciones de decisión terapéutica reales con evidencia clínica vinculada.
          </p>
        </div>

        {/* Filtros de selección */}
        <div className={styles.formGrid}>
          {/* Bloque */}
          <div className={styles.formGroup}>
            <label htmlFor="block-select" className={styles.label}>
              1. Bloque Anatómico
            </label>
            <select
              id="block-select"
              aria-label="Seleccionar bloque anatómico"
              className={styles.select}
              value={selectedBlockId}
              onChange={(e) => {
                setSelectedBlockId(e.target.value);
                setSelectedPathologyId('all');
              }}
            >
              <option value="all">Todos los bloques ({taxonomy.length})</option>
              {taxonomy.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          {/* Patología */}
          <div className={styles.formGroup}>
            <label htmlFor="pathology-select" className={styles.label}>
              2. Patología
            </label>
            <select
              id="pathology-select"
              aria-label="Seleccionar patología"
              className={styles.select}
              value={selectedPathologyId}
              onChange={(e) => setSelectedPathologyId(e.target.value)}
            >
              <option value="all">Todas las patologías ({availablePathologies.length})</option>
              {availablePathologies.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          {/* Escenario */}
          <div className={styles.formGroup}>
            <label htmlFor="scenario-select" className={styles.label}>
              3. Escenario Clínico
            </label>
            <select
              id="scenario-select"
              aria-label="Seleccionar escenario clínico"
              className={styles.select}
              value={selectedScenarioId || ''}
              onChange={(e) => onSelectScenario(e.target.value)}
            >
              <option value="">Selecciona un escenario...</option>
              {availableScenarios.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.publishedQuestionsCount} casos)
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Modalidad de entrenamiento */}
        <div className={styles.modeSelection}>
          <span className={styles.label}>Modalidad de Práctica</span>
          <div className={styles.modeGrid}>
            <button
              type="button"
              className={`${styles.modeOption} ${selectedMode === 'study' ? styles.modeOptionActive : ''}`}
              onClick={() => onChangeMode('study')}
            >
              <div className={styles.modeTitle}>
                <span>Modo Estudio</span>
                {selectedMode === 'study' && <StatusChip status="aprobado">Activo</StatusChip>}
              </div>
              <p className={styles.modeDesc}>
                Retroalimentación inmediata tras cada pregunta. Revisa la justificación global,
                el análisis de distractores y los ensayos clínicos antes de avanzar.
              </p>
            </button>

            <button
              type="button"
              className={`${styles.modeOption} ${selectedMode === 'exam' ? styles.modeOptionActive : ''}`}
              onClick={() => onChangeMode('exam')}
            >
              <div className={styles.modeTitle}>
                <span>Modo Examen Cronometrado</span>
                {selectedMode === 'exam' && <StatusChip status="aprobado">Activo</StatusChip>}
              </div>
              <p className={styles.modeDesc}>
                Flujo continuo con límite de tiempo por caso (90 seg). Retroalimentación
                y puntaje consolidado de XP al finalizar la tanda.
              </p>
            </button>
          </div>
        </div>

        {/* Aviso de Tiers */}
        <div className={styles.tierNotice}>
          <span>ℹ️</span>
          <span>
            <strong>Sin filtro por recursos:</strong> Cada caso clínico especifica el contexto de recursos
            del paciente (Tier 1 óptimo, Tier 2 intermedio, Tier 3 restringido). Los casos se mezclan para
            entrenar tu adaptabilidad clínica real en cualquier entorno hospitalario.
          </span>
        </div>

        {/* Botón de inicio */}
        <div className={styles.actions}>
          <Button
            variant="primary"
            onClick={onStartPractice}
            disabled={!selectedScenarioId || isLoading}
          >
            {isLoading
              ? 'Cargando casos...'
              : currentScenario
              ? `Comenzar práctica (${currentScenario.publishedQuestionsCount} disponibles)`
              : 'Selecciona un escenario para comenzar'}
          </Button>
        </div>
      </div>
    </div>
  );
}
