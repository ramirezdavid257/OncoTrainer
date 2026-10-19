import React, { useState, useRef } from 'react';
import { Navigate } from 'react-router-dom';
import styles from './DevKitPage.module.css';
import {
  Button,
  IconButton,
  TierBadge,
  StatusChip,
  DrugChip,
  TrialCard,
  AnswerOption,
  FeedbackPanel,
  Flashcard,
  AlgorithmNode,
  BranchLabel,
  AlgorithmConnector,
  ProgressBar,
  CaseStepper,
  StreakPill,
  XpPill,
  LevelBadge,
  TabBar,
  SearchField,
  FilterChip,
  Toggle,
  Select,
  EmptyState,
  Toast,
  Sheet,
  ScreenHeader,
  Skeleton,
  ErrorState
} from '../../design-system';

export default function DevKitPage(): React.ReactElement {
  // Viewport toggle
  const [isNarrowViewport, setIsNarrowViewport] = useState(true);

  // Estados interactivos
  const [selectedAnswer, setSelectedAnswer] = useState<string>('B');
  const [caseStep, setCaseStep] = useState(2);
  const [activeTab, setActiveTab] = useState<'inicio' | 'aprender' | 'practicar' | 'farmacos' | 'perfil'>('practicar');
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const sheetTriggerRef = useRef<HTMLButtonElement>(null);
  const [feedbackExpanded, setFeedbackExpanded] = useState(true);
  const [searchValue, setSearchValue] = useState('');
  const [filters, setFilters] = useState<Record<string, boolean>>({
    mama: true,
    pulmon: false,
    colorrectal: false,
    tier1: true
  });
  const [toggleChecked, setToggleChecked] = useState(false);
  const [selectValue, setSelectValue] = useState('Primera Línea Metastásica');

  // Accesible solo en desarrollo
  if (!import.meta.env.DEV) {
    return <Navigate to="/" replace />;
  }

  const toggleFilter = (key: string) => {
    setFilters((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className={styles.pageContainer}>
      {/* Top Header Institucional */}
      <header className={styles.topHeader}>
        <div className={styles.headerContent}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div className={styles.logoBadge}>OT</div>
            <div className={styles.headerTitleBlock}>
              <h1 className={styles.headerTitle}>OncoTrainer UI System</h1>
              <p className={styles.headerSubtitle}>
                Módulo de Referencia de Componentes v1.4 • Especialidades Oncológicas
              </p>
            </div>
          </div>
          <div className={styles.headerMeta}>
            <span className={styles.tagPill}>ES / Móvil</span>
          </div>
        </div>
      </header>

      {/* Viewport Control Bar */}
      <div className={styles.viewportToolbar}>
        <span style={{ color: 'var(--ink-secondary)', fontWeight: 500 }}>
          Simulación de pantalla clínica:
        </span>
        <div className={styles.viewportButtons}>
          <button
            type="button"
            className={`${styles.viewportBtn} ${isNarrowViewport ? styles.viewportBtnActive : ''}`}
            onClick={() => setIsNarrowViewport(true)}
          >
            390 px (Móvil)
          </button>
          <button
            type="button"
            className={`${styles.viewportBtn} ${!isNarrowViewport ? styles.viewportBtnActive : ''}`}
            onClick={() => setIsNarrowViewport(false)}
          >
            Completo
          </button>
        </div>
      </div>

      {/* Main Container */}
      <main
        className={`${styles.mainFrame} ${isNarrowViewport ? styles.frameNarrow : styles.frameWide}`}
        data-testid="devkit-main-frame"
      >
        {/* Directriz Visual */}
        <section className={styles.introBox}>
          <p className={styles.introText}>
            <strong style={{ color: 'var(--ink-primary)' }}>Directriz visual:</strong> Estética
            clínica, académica y sobria (Medical Journal + Apple Health). Fondo blanco puro
            separado por líneas de 1px (<code className={styles.introCode}>#D9DEE3</code>), radios
            estrictos de 2px, sin gradientes ni sombras elevadas.
          </p>
        </section>

        {/* 1. Paleta de Color & Tipografía */}
        <section className={styles.section} id="section-tokens">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>1. Paleta de Color & Tipografía</h2>
            <span className={styles.sectionTag}>Tokens design/tokens.json</span>
          </div>

          <div className={styles.grid2}>
            {/* Brand */}
            <div className={styles.colorCard}>
              <div className={styles.colorSwatch} style={{ backgroundColor: 'var(--brand)' }} />
              <div className={styles.colorMeta}>
                <span className={styles.colorName}>Brand Primary</span>
                <span className={styles.colorHex}>#1F4E79 (var(--brand))</span>
                <span className={styles.colorRole}>Acciones principales, encabezados</span>
              </div>
            </div>
            <div className={styles.colorCard}>
              <div
                className={styles.colorSwatch}
                style={{ backgroundColor: 'var(--brand-dark)' }}
              />
              <div className={styles.colorMeta}>
                <span className={styles.colorName}>Brand Dark</span>
                <span className={styles.colorHex}>#163857 (var(--brand-dark))</span>
                <span className={styles.colorRole}>Hover de botones, estados activos</span>
              </div>
            </div>
            <div className={styles.colorCard}>
              <div
                className={styles.colorSwatch}
                style={{ backgroundColor: 'var(--brand-light)', border: '1px solid var(--surface-border)' }}
              />
              <div className={styles.colorMeta}>
                <span className={styles.colorName}>Brand Light</span>
                <span className={styles.colorHex}>#EAF1F7 (var(--brand-light))</span>
                <span className={styles.colorRole}>Fondos de selección, badges</span>
              </div>
            </div>

            {/* Inks */}
            <div className={styles.colorCard}>
              <div
                className={styles.colorSwatch}
                style={{ backgroundColor: 'var(--ink-primary)' }}
              />
              <div className={styles.colorMeta}>
                <span className={styles.colorName}>Ink Primary</span>
                <span className={styles.colorHex}>#1A1F24 (var(--ink-primary))</span>
                <span className={styles.colorRole}>Títulos, texto clínico principal</span>
              </div>
            </div>
            <div className={styles.colorCard}>
              <div
                className={styles.colorSwatch}
                style={{ backgroundColor: 'var(--ink-secondary)' }}
              />
              <div className={styles.colorMeta}>
                <span className={styles.colorName}>Ink Secondary</span>
                <span className={styles.colorHex}>#5B6670 (var(--ink-secondary))</span>
                <span className={styles.colorRole}>Metadatos, subtítulos, etiquetas</span>
              </div>
            </div>

            {/* Tiers */}
            <div className={styles.colorCard}>
              <div className={styles.colorSwatch} style={{ backgroundColor: 'var(--tier-1)' }} />
              <div className={styles.colorMeta}>
                <span className={styles.colorName}>Tier 1 (Óptimo)</span>
                <span className={styles.colorHex}>#2E7D32 (var(--tier-1))</span>
                <span className={styles.colorRole}>Recurso completo / ESMO MCBS 4-5</span>
              </div>
            </div>
            <div className={styles.colorCard}>
              <div className={styles.colorSwatch} style={{ backgroundColor: 'var(--tier-2)' }} />
              <div className={styles.colorMeta}>
                <span className={styles.colorName}>Tier 2 (Intermedio)</span>
                <span className={styles.colorHex}>#B26A00 (var(--tier-2))</span>
                <span className={styles.colorRole}>Recurso limitado / Alternativa costo-efectiva</span>
              </div>
            </div>
            <div className={styles.colorCard}>
              <div className={styles.colorSwatch} style={{ backgroundColor: 'var(--tier-3)' }} />
              <div className={styles.colorMeta}>
                <span className={styles.colorName}>Tier 3 (Restringido)</span>
                <span className={styles.colorHex}>#B3261E (var(--tier-3))</span>
                <span className={styles.colorRole}>Recurso básico / Esencial OMS</span>
              </div>
            </div>
          </div>

          {/* Type Scale */}
          <div className={styles.typeScaleBox}>
            <div className={styles.typeRow}>
              <span className={styles.typeLabel}>ot-type-h1 • 24px / 600 • Inter</span>
              <span className="ot-type-h1">Carcinoma Ductal Infiltrante</span>
            </div>
            <div className={styles.typeRow}>
              <span className={styles.typeLabel}>ot-type-h2 • 20px / 600 • Inter</span>
              <span className="ot-type-h2">Conducta Terapéutica en Primera Línea</span>
            </div>
            <div className={styles.typeRow}>
              <span className={styles.typeLabel}>ot-type-h3 • 17px / 600 • Inter</span>
              <span className="ot-type-h3">Resultados del Ensayo CLEOPATRA</span>
            </div>
            <div className={styles.typeRow}>
              <span className={styles.typeLabel}>ot-type-body • 15px / 400 • Inter</span>
              <p className="ot-type-body" style={{ margin: 0 }}>
                Mujer de 52 años, premenopáusica, con nódulo palpable en mama derecha de 2.5 cm.
                Biopsia confirma carcinoma ductal infiltrante, RE 95%, RP 80%, HER2 positivo por IHC 3+.
              </p>
            </div>
            <div className={styles.typeRow}>
              <span className={styles.typeLabel}>ot-type-body-sm • 13px / 400 • Inter</span>
              <span className="ot-type-body-sm">
                Seguimiento ecocardiográfico cada 12 semanas durante el tratamiento con agentes anti-HER2.
              </span>
            </div>
            <div className={styles.typeRow}>
              <span className={styles.typeLabel}>ot-type-caption • 11px / 500 • IBM Plex Sans</span>
              <span className="ot-type-caption">ESTADIFICACIÓN CLÍNICA TNM 8ª EDICIÓN</span>
            </div>
            <div className={styles.typeRow} style={{ borderBottom: 'none' }}>
              <span className={styles.typeLabel}>ot-type-mono • 13px • JetBrains Mono (tnum)</span>
              <span className="ot-type-mono">HR 0.68 (IC 95% 0.56-0.84) p &lt; 0.001</span>
            </div>
          </div>
        </section>

        {/* 2. Botones & Acciones */}
        <section className={styles.section} id="section-buttons">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>2. Botones & Acciones</h2>
            <span className={styles.sectionTag}>Button & IconButton</span>
          </div>

          <div className={styles.componentRow}>
            <span className={styles.demoNote}>Variantes de Button:</span>
            <div className={styles.componentGroup}>
              <Button variant="primary">Confirmar Conducta</Button>
              <Button variant="secondary">Ver Justificación</Button>
              <Button variant="text">Detalles</Button>
              <Button variant="destructive">Reportar Error</Button>
            </div>
          </div>

          <div className={styles.componentRow}>
            <span className={styles.demoNote}>Variantes de IconButton:</span>
            <div className={styles.componentGroup}>
              <IconButton icon="chevron-left" label="Volver" />
              <IconButton icon="bookmark" label="Guardar ficha" />
              <IconButton icon="share" label="Compartir" />
              <IconButton icon="close" label="Cerrar modal" />
              <IconButton icon="search" label="Buscar" />
            </div>
          </div>
        </section>

        {/* 3. Badges de Recurso & Estados */}
        <section className={styles.section} id="section-badges">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>3. Badges de Recurso & Estados</h2>
            <span className={styles.sectionTag}>TierBadge & StatusChip</span>
          </div>

          <div className={styles.componentRow}>
            <span className={styles.demoNote}>TierBadge (Niveles de Recursos):</span>
            <div className={styles.componentGroup}>
              <TierBadge tier={1}>Tier 1 Óptimo</TierBadge>
              <TierBadge tier={2}>Tier 2 Intermedio</TierBadge>
              <TierBadge tier={3}>Tier 3 Restringido</TierBadge>
            </div>
          </div>

          <div className={styles.componentRow}>
            <span className={styles.demoNote}>StatusChip (Estados Editoriales):</span>
            <div className={styles.componentGroup}>
              <StatusChip status="aprobado">Aprobado</StatusChip>
              <StatusChip status="revision">En Revisión</StatusChip>
              <StatusChip status="disputa">En Disputa</StatusChip>
            </div>
          </div>
        </section>

        {/* 4. Chips de Fármacos */}
        <section className={styles.section} id="section-drugs">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>4. Chips de Fármacos Oncológicos</h2>
            <span className={styles.sectionTag}>DrugChip</span>
          </div>

          <div className={styles.componentRow}>
            <span className={styles.demoNote}>Familias de Fármacos:</span>
            <div className={styles.componentGroup}>
              <DrugChip name="Trastuzumab" family="Anticuerpo anti-HER2" emphasis />
              <DrugChip name="Pertuzumab" family="Anticuerpo anti-HER2" />
              <DrugChip name="Docetaxel" family="Taxano citotóxico" />
              <DrugChip name="Pembrolizumab" family="Anti-PD-1" />
              <DrugChip name="Tamoxifeno" family="SERM endocrino" />
            </div>
          </div>
        </section>

        {/* 5. Ficha de Ensayo Clínico */}
        <section className={styles.section} id="section-trial">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>5. Ficha de Ensayo Clínico</h2>
            <span className={styles.sectionTag}>TrialCard</span>
          </div>

          <TrialCard
            name="CLEOPATRA"
            year="2015"
            title="Docetaxel + Trastuzumab + Pertuzumab en Cáncer de Mama Metastásico HER2+"
            design="Ensayo Clínico Fase III Aleatorizado, Doble Ciego"
            endpoint="Supervivencia Global (SG)"
            hr="0.68"
            ci="0.56-0.84"
            citation="Swain SM et al. N Engl J Med 2015; 372:724-734"
            doi="10.1056/NEJMoa1413513"
          />
        </section>

        {/* 6. Opciones de Pregunta Clínica */}
        <section className={styles.section} id="section-questions">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>6. Opciones de Pregunta Clínica (4 Estados)</h2>
            <span className={styles.sectionTag}>AnswerOption interactivo</span>
          </div>

          <div className={styles.componentRow}>
            <span className={styles.demoNote}>
              Haz clic para probar la selección interactiva:
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <AnswerOption
                letter="A"
                state={selectedAnswer === 'A' ? 'selected' : 'default'}
                onClick={() => setSelectedAnswer('A')}
              >
                Trastuzumab + Emtansina (T-DM1) en monoterapia
              </AnswerOption>
              <AnswerOption
                letter="B"
                state={selectedAnswer === 'B' ? 'correct' : 'default'}
                onClick={() => setSelectedAnswer('B')}
              >
                Docetaxel + Trastuzumab + Pertuzumab (Esquema CLEOPATRA)
              </AnswerOption>
              <AnswerOption
                letter="C"
                state={selectedAnswer === 'C' ? 'incorrect' : 'default'}
                onClick={() => setSelectedAnswer('C')}
              >
                Paclitaxel semanal + Carboplatino sin terapia anti-HER2
              </AnswerOption>
              <AnswerOption
                letter="D"
                state="default"
                onClick={() => setSelectedAnswer('D')}
              >
                Inhibidor de aromatasa en monoterapia
              </AnswerOption>
            </div>
          </div>
        </section>

        {/* 7. Panel de Retroalimentación */}
        <section className={styles.section} id="section-feedback">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>7. Panel de Retroalimentación Post-Respuesta</h2>
            <span className={styles.sectionTag}>FeedbackPanel</span>
          </div>

          <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
            <Button
              variant="secondary"
              onClick={() => setFeedbackExpanded(!feedbackExpanded)}
            >
              {feedbackExpanded ? 'Ocultar Panel' : 'Mostrar Panel'}
            </Button>
          </div>

          {feedbackExpanded && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <FeedbackPanel
                correct={true}
                verdict="Conducta Correcta"
                xp={50}
                guideline="NCCN Cáncer de Mama v2.2024 (Categoría 1) / ESMO MCBS 4"
                rationale="El régimen de triplete con Docetaxel, Trastuzumab y Pertuzumab demostró una prolongación estadísticamente significativa de la supervivencia global (mediana de 56.5 vs 40.8 meses) en pacientes con carcinoma mamario metastásico HER2 positivo no tratado previamente."
                evidence={[{ label: 'CLEOPATRA (NEJM 2015)', href: 'https://doi.org/10.1056/NEJMoa1413513' }]}
              />

              <FeedbackPanel
                correct={false}
                verdict="Conducta Subóptima"
                guideline="ESMO Clinical Practice Guidelines"
                rationale="Omitir el bloqueo dual anti-HER2 en primera línea compromete el beneficio de sobrevida global demostrado en CLEOPATRA, salvo contraindicación formal por fracción de eyección del ventrículo izquierdo (FEVI) menor a 50%."
              />
            </div>
          )}
        </section>

        {/* 8. Flashcard */}
        <section className={styles.section} id="section-flashcard">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>8. Flashcard (Anverso / Reverso)</h2>
            <span className={styles.sectionTag}>Flashcard interactiva</span>
          </div>

          <span className={styles.demoNote}>Haz clic en la tarjeta para voltearla:</span>
          <Flashcard
            category="Mama HER2+ • Toxicidad"
            cardId="FC-102"
            question="¿Cuál es el criterio clínico para suspender temporalmente el tratamiento con Trastuzumab por toxicidad cardíaca?"
            answer="Se suspende si la FEVI cae ≥ 16% respecto al basal, o cae por debajo del límite institucional Y ≥ 10% respecto al basal."
            detail="Reevaluar con ecocardiograma a las 4 semanas. Suspender definitivamente si no hay recuperación en 8 semanas."
            intervals={{ again: '10m', hard: '1d', good: '3d', easy: '7d' }}
          />
        </section>

        {/* 9. Nodos de Algoritmo Clínico */}
        <section className={styles.section} id="section-algorithm">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>9. Nodos de Algoritmo Clínico</h2>
            <span className={styles.sectionTag}>AlgorithmNode & Conectores</span>
          </div>

          <div className={styles.algorithmFlow}>
            <AlgorithmNode
              kind="decision"
              kicker="Punto de Decisión"
              title="¿FEVI Basal ≥ 50%?"
              sub="Evaluación ecocardiográfica pre-tratamiento"
            />
            <AlgorithmConnector length={24} />
            <BranchLabel tone="yes">Sí (Apto para anti-HER2)</BranchLabel>
            <AlgorithmConnector length={24} />
            <AlgorithmNode
              kind="outcome"
              kicker="Esquema 1L"
              title="Docetaxel + Trastuzumab + Pertuzumab"
              sub="6 ciclos seguidos de mantenimiento dual hasta progresión"
              reference="CLEOPATRA (Tier 1)"
            />
            <AlgorithmConnector length={24} />
            <BranchLabel>Control</BranchLabel>
            <AlgorithmConnector length={24} />
            <AlgorithmNode
              kind="outcome"
              kicker="Seguimiento"
              title="Mantenimiento y Control Oncológico"
              sub="Trastuzumab + Pertuzumab cada 3 semanas con ecocardiograma cada 12 semanas"
            />
          </div>
        </section>

        {/* 10. Progresión, Stepper & Gamificación */}
        <section className={styles.section} id="section-gamification">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>10. Progresión, Stepper & Gamificación</h2>
            <span className={styles.sectionTag}>Progreso clínico y mérito</span>
          </div>

          <div className={styles.componentRow}>
            <ProgressBar value={caseStep * 25} label="Progreso del Caso Clínico" />
          </div>

          <div className={styles.componentRow}>
            <span className={styles.demoNote}>CaseStepper (Paso actual: {caseStep} de 4):</span>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <CaseStepper total={4} current={caseStep} />
              <Button
                variant="secondary"
                onClick={() => setCaseStep((s) => (s < 4 ? s + 1 : 1))}
              >
                Avanzar Paso
              </Button>
            </div>
          </div>

          <div className={styles.componentRow}>
            <span className={styles.demoNote}>Insignias de Racha y XP:</span>
            <div className={styles.componentGroup}>
              <StreakPill days={7} />
              <XpPill points={1450} />
              <LevelBadge code="R2" level="Residente R2" />
            </div>
          </div>
        </section>

        {/* 11. Barra de Navegación Inferior */}
        <section className={styles.section} id="section-tabbar">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>11. Barra de Navegación Inferior (5 Tabs)</h2>
            <span className={styles.sectionTag}>TabBar interactivo</span>
          </div>

          <span className={styles.demoNote}>Pestaña activa: {activeTab}</span>
          <div style={{ border: '1px solid var(--surface-border)', borderRadius: '2px' }}>
            <TabBar
              active={activeTab}
              onChange={(tab) => setActiveTab(tab as 'inicio' | 'aprender' | 'practicar' | 'farmacos' | 'perfil')}
            />
          </div>
        </section>

        {/* 12. Entradas de Datos & Controles */}
        <section className={styles.section} id="section-inputs">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>12. Entradas de Datos & Controles</h2>
            <span className={styles.sectionTag}>Formularios clínicos</span>
          </div>

          <div className={styles.componentRow}>
            <SearchField
              value={searchValue}
              placeholder="Buscar ensayos, fármacos, guías..."
              onChange={(e) => setSearchValue(e.target.value)}
            />
          </div>

          <div className={styles.componentRow}>
            <span className={styles.demoNote}>Filtros interactivos:</span>
            <div className={styles.componentGroup}>
              <FilterChip
                selected={filters.mama}
                onClick={() => toggleFilter('mama')}
              >
                Mama
              </FilterChip>
              <FilterChip
                selected={filters.pulmon}
                onClick={() => toggleFilter('pulmon')}
              >
                Pulmón
              </FilterChip>
              <FilterChip
                selected={filters.colorrectal}
                onClick={() => toggleFilter('colorrectal')}
              >
                Colorrectal
              </FilterChip>
              <FilterChip
                selected={filters.tier1}
                onClick={() => toggleFilter('tier1')}
              >
                Solo Tier 1
              </FilterChip>
            </div>
          </div>

          <div className={styles.componentRow}>
            <Toggle
              on={toggleChecked}
              label="Filtrar recomendaciones según Tier del hospital"
              onChange={(chk) => setToggleChecked(chk)}
            />
          </div>

          <div className={styles.componentRow}>
            <Select
              label="Línea de Tratamiento Oncológico"
              value={selectValue}
              options={[
                'Neoadyuvancia',
                'Adyuvancia',
                'Primera Línea Metastásica',
                'Segunda Línea en adelante'
              ]}
              onChange={(e) => setSelectValue(e.target.value)}
            />
          </div>
        </section>

        {/* 13. Estado Vacío & Notificación Toast */}
        <section className={styles.section} id="section-feedback-states">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>13. Estado Vacío & Notificación Toast</h2>
            <span className={styles.sectionTag}>EmptyState & Toast</span>
          </div>

          <EmptyState
            title="Sin casos completados hoy"
            body="Selecciona una patología de la ruta de aprendizaje para comenzar una sesión clínica."
            actionLabel="Comenzar Caso Clínico"
            onAction={() => alert('Iniciar sesión clínica')}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <Toast tone="success">Caso clínico resuelto correctamente (+50 XP)</Toast>
            <Toast tone="alert">Toxicidad de grado 3 reportada: suspender fármaco</Toast>
          </div>
        </section>

        {/* 14. Componentes de Composición */}
        <section className={styles.section} id="section-composition">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>14. Componentes de Composición</h2>
            <span className={styles.sectionTag}>ScreenHeader, Skeleton, ErrorState, Sheet</span>
          </div>

          {/* ScreenHeader */}
          <div className={styles.componentRow}>
            <span className={styles.demoNote}>ScreenHeader:</span>
            <div style={{ border: '1px solid var(--surface-border)' }}>
              <ScreenHeader
                kicker="Caso Clínico #14"
                title="Cáncer de Mama HER2+ Metastásico"
                onBack={() => alert('Volver atrás')}
              />
            </div>
          </div>

          {/* Skeleton */}
          <div className={styles.componentRow}>
            <span className={styles.demoNote}>Skeleton (Carga suave y sobria):</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Skeleton variant="text" width="60%" />
              <Skeleton variant="text" width="90%" />
              <Skeleton variant="text" width="75%" />
              <Skeleton variant="card" height="80px" />
            </div>
          </div>

          {/* ErrorState */}
          <div className={styles.componentRow}>
            <span className={styles.demoNote}>ErrorState (Fallo de red o carga clínica):</span>
            <ErrorState
              title="No se pudieron cargar los datos del ensayo"
              message="Ocurrió un error al consultar el registro de evidencia clínica. Verifica tu conexión e intenta nuevamente."
              onRetry={() => alert('Reintentando...')}
            />
          </div>

          {/* Sheet Modal */}
          <div className={styles.componentRow}>
            <span className={styles.demoNote}>Sheet (Modal deslizable inferior):</span>
            <Button
              ref={sheetTriggerRef}
              variant="secondary"
              onClick={() => setIsSheetOpen(true)}
            >
              Abrir Ficha de Trastuzumab en Sheet
            </Button>

            <Sheet
              isOpen={isSheetOpen}
              onClose={() => setIsSheetOpen(false)}
              title="Ficha Farmacológica: Trastuzumab"
              triggerRef={sheetTriggerRef}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <TierBadge tier={1}>Tier 1 Óptimo</TierBadge>
                  <DrugChip name="Trastuzumab" family="Anticuerpo anti-HER2" emphasis />
                </div>
                <p className="ot-type-body-sm" style={{ margin: 0, color: 'var(--ink-secondary)' }}>
                  Anticuerpo monoclonal humanizado IgG1 dirigido contra el dominio extracelular IV del receptor HER2 (ERBB2). Inhibe la señalización proliferativa MAPK y PI3K/Akt y promueve citotoxicidad mediada por células dependiente de anticuerpos (ADCC).
                </p>
                <div style={{ borderTop: '1px solid var(--surface-border)', paddingTop: '8px' }}>
                  <strong className="ot-type-caption" style={{ color: 'var(--ink-primary)', display: 'block', marginBottom: '4px' }}>
                    DOSIS ESTÁNDAR
                  </strong>
                  <span className="ot-type-mono" style={{ color: 'var(--ink-primary)' }}>
                    Carga: 8 mg/kg IV en 90 min. Mantenimiento: 6 mg/kg cada 3 semanas en 30 min.
                  </span>
                </div>
                <Button variant="primary" onClick={() => setIsSheetOpen(false)}>
                  Entendido / Cerrar
                </Button>
              </div>
            </Sheet>
          </div>
        </section>
      </main>
    </div>
  );
}
