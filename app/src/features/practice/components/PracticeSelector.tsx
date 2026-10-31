import React, { useState, useEffect } from 'react';
import { Button, StatusChip } from '../../../design-system';
import type { BlockTaxonomy, ScenarioWithCounts } from '../services/practiceService';
import {
  MOLECULAR_SUBTYPE_CONFIG,
  type MolecularSubtypeKey
} from '../constants/molecularSubtypes';
import styles from './PracticeSelector.module.css';

export interface PracticeSelectorProps {
  taxonomy: BlockTaxonomy[];
  selectedScenarioId: string | null;
  onSelectScenario: (scenarioId: string) => void;
  selectedSubtype?: MolecularSubtypeKey | null;
  onSelectSubtype?: (subtype: MolecularSubtypeKey) => void;
  selectedMode: 'study' | 'exam';
  onChangeMode: (mode: 'study' | 'exam') => void;
  onStartPractice: () => void;
  isLoading?: boolean;
}

export default function PracticeSelector({
  taxonomy,
  selectedScenarioId,
  onSelectScenario,
  selectedSubtype: initialSubtype,
  onSelectSubtype,
  selectedMode,
  onChangeMode,
  onStartPractice,
  isLoading
}: PracticeSelectorProps): React.ReactElement {
  // Subtipo molecular de mama activo (por defecto HER2 enriquecido / o según props)
  const [activeSubtypeKey, setActiveSubtypeKey] = useState<MolecularSubtypeKey>(
    initialSubtype || 'her2_enriquecido'
  );

  // Estadio seleccionado: temprano o metastásico
  const [selectedStage, setSelectedStage] = useState<'early' | 'metastatic'>('early');

  // Filtros de bloque y patología
  const [selectedBlockId, setSelectedBlockId] = useState<string>('all');
  const [selectedPathologyId, setSelectedPathologyId] = useState<string>('all');

  // Todos los escenarios de la taxonomía
  const allScenarios: ScenarioWithCounts[] = taxonomy
    .flatMap((b) => b.pathologies)
    .flatMap((p) => p.scenarios);

  // Determinar si el bloque actual es Mama
  const activeBlock = taxonomy.find((b) => b.id === selectedBlockId);
  const isBreastActive = selectedBlockId === 'all' || activeBlock?.slug === 'mama';

  // Configuración del subtipo molecular activo
  const activeSubtypeConfig = MOLECULAR_SUBTYPE_CONFIG.find(
    (cfg) => cfg.key === activeSubtypeKey
  ) || MOLECULAR_SUBTYPE_CONFIG[3];

  // Escenarios correspondientes al subtipo activo
  const earlyScenario = allScenarios.find((s) => s.slug === activeSubtypeConfig.earlySlug);
  const metaScenario = allScenarios.find((s) => s.slug === activeSubtypeConfig.metastaticSlug);

  const handleSubtypeClick = (key: MolecularSubtypeKey) => {
    setActiveSubtypeKey(key);
    if (onSelectSubtype) onSelectSubtype(key);

    const cfg = MOLECULAR_SUBTYPE_CONFIG.find((c) => c.key === key);
    if (cfg) {
      const targetSlug = selectedStage === 'early' ? cfg.earlySlug : cfg.metastaticSlug;
      const target = allScenarios.find((s) => s.slug === targetSlug);
      if (target) onSelectScenario(target.id);
    }
  };

  const handleStageClick = (stage: 'early' | 'metastatic') => {
    setSelectedStage(stage);
    const targetSlug = stage === 'early' ? activeSubtypeConfig.earlySlug : activeSubtypeConfig.metastaticSlug;
    const target = allScenarios.find((s) => s.slug === targetSlug);
    if (target) onSelectScenario(target.id);
  };

  // Filtrado tradicional para dropdowns
  const availablePathologies = selectedBlockId === 'all'
    ? taxonomy.flatMap((b) => b.pathologies)
    : taxonomy.find((b) => b.id === selectedBlockId)?.pathologies || [];

  const availableScenarios: ScenarioWithCounts[] = (
    selectedPathologyId === 'all'
      ? availablePathologies.flatMap((p) => p.scenarios)
      : availablePathologies.find((p) => p.id === selectedPathologyId)?.scenarios || []
  );

  const currentScenario = allScenarios.find((s) => s.id === selectedScenarioId);

  // Sincronizar subtipo y estadio si el escenario actual coincide con uno de mama
  useEffect(() => {
    if (currentScenario) {
      const matchedEarly = MOLECULAR_SUBTYPE_CONFIG.find((c) => c.earlySlug === currentScenario.slug);
      const matchedMeta = MOLECULAR_SUBTYPE_CONFIG.find((c) => c.metastaticSlug === currentScenario.slug);

      if (matchedEarly) {
        setSelectedStage('early');
      } else if (matchedMeta) {
        setSelectedStage('metastatic');
      }
    }
  }, [currentScenario]);

  return (
    <div className={styles.container}>
      <div className={styles.selectorCard}>
        <div className={styles.cardHeader}>
          <h2 className={styles.title}>Configurar Sesión de Casos Clínicos</h2>
          <p className={styles.subtitle}>
            El entrenamiento clínico de cáncer de mama se organiza por 5 subtipos biológicos deterministas
            y 9 rutas de decisión clínica (enfermedad temprana y metastásica).
          </p>
        </div>

        {/* NAVEGACIÓN PRINCIPAL: SUBTIPOS MOLECULARES DE MAMA (DECISIÓN DR. RAMÍREZ) */}
        {isBreastActive && (
          <div className={styles.subtypeSection} data-testid="breast-subtype-section">
            <div className={styles.sectionTitle}>
              <span>1. Subtipo Molecular de Mama (5)</span>
              <span style={{ fontSize: '11px', color: 'var(--ink-secondary)', fontWeight: 'normal' }}>
                Consenso St. Gallen / ASCO-CAP
              </span>
            </div>

            {/* Chips de los 5 subtipos moleculares */}
            <div className={styles.subtypesGrid} role="tablist" aria-label="Subtipos moleculares de cáncer de mama">
              {MOLECULAR_SUBTYPE_CONFIG.map((cfg) => {
                const isActive = activeSubtypeKey === cfg.key;
                return (
                  <button
                    key={cfg.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`${styles.subtypeChip} ${isActive ? styles.subtypeChipActive : ''}`}
                    onClick={() => handleSubtypeClick(cfg.key)}
                    data-testid={`subtype-chip-${cfg.key}`}
                  >
                    {cfg.label}
                  </button>
                );
              })}
            </div>

            {/* Descripción biológica y clínica del subtipo seleccionado */}
            <div style={{ padding: '8px 12px', backgroundColor: 'var(--surface-white)', border: '1px solid var(--surface-border)', borderRadius: 'var(--radius-micro)' }}>
              <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--ink-primary)', marginBottom: '2px' }}>
                Perfil biológico: {activeSubtypeConfig.biomarkers}
              </div>
              <p className={styles.subtypeMetaDesc}>
                {activeSubtypeConfig.clinicalNote}
              </p>
            </div>

            {/* Selector de Estadio / Fase de Enfermedad (Temprano vs Metastásico) */}
            <div style={{ marginTop: '4px' }}>
              <div className={styles.sectionTitle}>
                <span>2. Fase de la Enfermedad</span>
                <span style={{ fontSize: '11px', color: 'var(--ink-secondary)', fontWeight: 'normal' }}>
                  {activeSubtypeKey === 'luminal_a' || activeSubtypeKey === 'luminal_b_her2neg'
                    ? 'Luminal A y B HER2− comparten el escenario metastásico RH+/HER2−'
                    : 'Escenarios temprano y metastásico calibrados'}
                </span>
              </div>

              <div className={styles.stagesGrid}>
                {/* Opción Temprano */}
                <button
                  type="button"
                  className={`${styles.stageCard} ${selectedStage === 'early' ? styles.stageCardActive : ''}`}
                  onClick={() => handleStageClick('early')}
                  data-testid="stage-early"
                >
                  <div className={styles.stageHeader}>
                    <span className={styles.stageTitle}>Enfermedad Temprana</span>
                    <span className={styles.stageCount}>
                      {earlyScenario ? `${earlyScenario.publishedQuestionsCount} casos` : '0 casos'}
                    </span>
                  </div>
                  <span className={styles.stageScenarioName}>
                    {activeSubtypeConfig.earlyTitle}
                  </span>
                </button>

                {/* Opción Metastásico */}
                <button
                  type="button"
                  className={`${styles.stageCard} ${selectedStage === 'metastatic' ? styles.stageCardActive : ''}`}
                  onClick={() => handleStageClick('metastatic')}
                  data-testid="stage-metastatic"
                >
                  <div className={styles.stageHeader}>
                    <span className={styles.stageTitle}>Enfermedad Metastásica</span>
                    <span className={styles.stageCount}>
                      {metaScenario ? `${metaScenario.publishedQuestionsCount} casos` : '0 casos'}
                    </span>
                  </div>
                  <span className={styles.stageScenarioName}>
                    {activeSubtypeConfig.metastaticTitle}
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* NAVEGACIÓN SECUNDARIA / SELECTORES DE CATÁLOGO GENERAL */}
        <div className={styles.formGrid}>
          {/* Bloque */}
          <div className={styles.formGroup}>
            <label htmlFor="block-select" className={styles.label}>
              Bloque Anatómico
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
              Patología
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
              Escenario Clínico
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
