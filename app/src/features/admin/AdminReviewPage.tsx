import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell, ScreenHeader, Button, StatusChip, Toast } from '../../design-system';
import { t } from '../../i18n';
import {
  adminService,
  type ReviewQueueItem,
  type ContentPipelineSummaryItem,
  type VerificationCheckRow,
  type ReviewEventRow,
  type QuestionDetail,
  type TrialDetail,
  type FlashcardDetail
} from './services/adminService';
import ReviewQueueList from './components/ReviewQueueList';
import PieceResidentPreview from './components/PieceResidentPreview';
import PieceMetadataAndChecks from './components/PieceMetadataAndChecks';
import PieceEditModal from './components/PieceEditModal';
import TrialEditModal from './components/TrialEditModal';
import RegenRequestModal from './components/RegenRequestModal';
import RejectModal from './components/RejectModal';
import ContentSourcesView from './components/ContentSourcesView';
import styles from './AdminReviewPage.module.css';

interface AdminReviewPageProps {
  initialEntityType?: string;
}

export default function AdminReviewPage({ initialEntityType }: AdminReviewPageProps = {}): React.ReactElement {
  const navigate = useNavigate();

  // Pestaña principal: 'queue' | 'sources'
  const [mainTab, setMainTab] = useState<'queue' | 'sources'>('queue');

  // Vista de la cola: 'split' (detalle de pieza) | 'list' (resumen de cola)
  const [queueViewMode, setQueueViewMode] = useState<'split' | 'list'>('split');

  // Pestaña móvil: 'preview' | 'checks'
  const [mobileTab, setMobileTab] = useState<'preview' | 'checks'>('preview');

  // Datos de la cola y resumen
  const [queueItems, setQueueItems] = useState<ReviewQueueItem[]>([]);
  const [summary, setSummary] = useState<ContentPipelineSummaryItem[]>([]);
  const [scenarios, setScenarios] = useState<Array<{ id: string; slug: string; name: string }>>([]);
  const [selectedItem, setSelectedItem] = useState<ReviewQueueItem | null>(null);

  // Filtros de la cola
  const [filters, setFilters] = useState({
    entityType: initialEntityType || (window.location.pathname.includes('/admin/ensayos') ? 'trials' : 'all'),
    scenarioId: 'all',
    status: 'all',
    publicationMode: 'all'
  });

  // Detalle de la pieza seleccionada
  const [pieceDetail, setPieceDetail] = useState<QuestionDetail | TrialDetail | FlashcardDetail | null>(null);
  const [checks, setChecks] = useState<VerificationCheckRow[]>([]);
  const [events, setEvents] = useState<ReviewEventRow[]>([]);

  // Estados de carga
  const [isLoadingQueue, setIsLoadingQueue] = useState(false);
  const [isLoadingPiece, setIsLoadingPiece] = useState(false);
  const [isActionInProgress, setIsActionInProgress] = useState(false);

  // Modales
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isTrialEditModalOpen, setIsTrialEditModalOpen] = useState(false);
  const [isRegenModalOpen, setIsRegenModalOpen] = useState(false);
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);

  // Notificaciones Toast
  const [toast, setToast] = useState<{ message: string; tone: 'success' | 'alert' } | null>(null);

  const showToast = (message: string, tone: 'success' | 'alert' = 'success') => {
    setToast({ message, tone });
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  // Cargar resumen y escenarios iniciales
  useEffect(() => {
    let isMounted = true;
    Promise.all([
      adminService.fetchPipelineSummary(),
      adminService.fetchScenarios()
    ])
      .then(([sumData, scData]) => {
        if (!isMounted) return;
        setSummary(sumData);
        setScenarios(scData);
      })
      .catch((err: unknown) => {
        if (!isMounted) return;
        showToast(`Error cargando metadatos iniciales: ${(err as Error).message}`, 'alert');
      });
    return () => {
      isMounted = false;
    };
  }, []);

  // Cargar elementos de la cola según filtros
  const loadQueue = useCallback(async (selectFirst = false) => {
    try {
      setIsLoadingQueue(true);
      const items = await adminService.fetchReviewQueue(filters);
      setQueueItems(items);

      setSelectedItem((prev) => {
        if (items.length === 0) {
          setPieceDetail(null);
          setChecks([]);
          setEvents([]);
          return null;
        }
        if (selectFirst || !prev || !items.some((it) => it.id === prev.id)) {
          return items[0];
        }
        return prev;
      });
    } catch (err: unknown) {
      showToast(`Error al consultar cola: ${(err as Error).message}`, 'alert');
    } finally {
      setIsLoadingQueue(false);
    }
  }, [filters]);

  useEffect(() => {
    loadQueue(false);
  }, [loadQueue]);

  const currentRequestIdRef = useRef(0);

  // Cargar detalles de la pieza seleccionada (con protección contra condiciones de carrera)
  const loadPieceDetail = useCallback(async (item: ReviewQueueItem) => {
    if (!item.id || !item.entity_type) return;
    const reqId = ++currentRequestIdRef.current;
    try {
      setIsLoadingPiece(true);
      setPieceDetail(null);
      let detail: QuestionDetail | TrialDetail | FlashcardDetail | null = null;

      if (item.entity_type === 'questions') {
        detail = await adminService.fetchQuestionDetail(item.id);
      } else if (item.entity_type === 'trials') {
        detail = await adminService.fetchTrialDetail(item.id);
      } else if (item.entity_type === 'flashcards') {
        detail = await adminService.fetchFlashcardDetail(item.id);
      }

      if (reqId !== currentRequestIdRef.current) return;

      setPieceDetail(detail);

      const [checksData, eventsData] = await Promise.all([
        adminService.fetchVerificationChecks(item.entity_type, item.id, item.version || 1),
        adminService.fetchReviewEvents(item.entity_type, item.id)
      ]);

      if (reqId !== currentRequestIdRef.current) return;

      setChecks(checksData);
      setEvents(eventsData);
    } catch (err: unknown) {
      if (reqId === currentRequestIdRef.current) {
        showToast(`Error al cargar datos de la pieza: ${(err as Error).message}`, 'alert');
      }
    } finally {
      if (reqId === currentRequestIdRef.current) {
        setIsLoadingPiece(false);
      }
    }
  }, []);

  useEffect(() => {
    if (selectedItem) {
      loadPieceDetail(selectedItem);
    }
  }, [selectedItem, loadPieceDetail]);

  // Navegación entre piezas (J / K)
  const currentIndex = selectedItem
    ? queueItems.findIndex((it) => it.id === selectedItem.id)
    : -1;

  const handleNext = useCallback(() => {
    if (queueItems.length === 0) return;
    const nextIdx = (currentIndex + 1) % queueItems.length;
    setSelectedItem({ ...queueItems[nextIdx] });
  }, [currentIndex, queueItems]);

  const handlePrev = useCallback(() => {
    if (queueItems.length === 0) return;
    const prevIdx = (currentIndex - 1 + queueItems.length) % queueItems.length;
    setSelectedItem({ ...queueItems[prevIdx] });
  }, [currentIndex, queueItems]);

  // Acciones de revisión
  const handleApprove = useCallback(async () => {
    if (!selectedItem || !selectedItem.id || !selectedItem.entity_type) return;
    const targetId = selectedItem.id;
    const targetType = selectedItem.entity_type;
    try {
      setIsActionInProgress(true);
      await adminService.approveAndPublish(targetType, targetId);
      showToast(`Pieza aprobada y publicada con éxito (${targetType}).`, 'success');

      // Remover o actualizar cola
      setQueueItems((prevItems) => prevItems.filter((it) => it.id !== targetId));

      setSelectedItem((prev) => {
        if (prev && prev.id !== targetId) return prev;
        const nextItems = queueItems.filter((it) => it.id !== targetId);
        if (nextItems.length > 0) {
          const nextIdx = currentIndex < nextItems.length ? currentIndex : 0;
          return nextItems[nextIdx] ? { ...nextItems[nextIdx] } : null;
        }
        return null;
      });

      // Actualizar resumen
      adminService.fetchPipelineSummary().then(setSummary).catch(() => {});
    } catch (err: unknown) {
      showToast((err as Error).message, 'alert');
    } finally {
      setIsActionInProgress(false);
    }
  }, [selectedItem, queueItems, currentIndex]);

  const handleConfirmRegen = async (note: string) => {
    if (!selectedItem || !selectedItem.id || !selectedItem.entity_type) return;
    const targetId = selectedItem.id;
    const targetType = selectedItem.entity_type;
    try {
      setIsActionInProgress(true);
      await adminService.requestRegeneration(targetType, targetId, note);
      showToast('Marcada para regeneración (changes_requested).', 'success');

      setQueueItems((prevItems) => prevItems.filter((it) => it.id !== targetId));

      setSelectedItem((prev) => {
        if (prev && prev.id !== targetId) return prev;
        const nextItems = queueItems.filter((it) => it.id !== targetId);
        if (nextItems.length > 0) {
          const nextIdx = currentIndex < nextItems.length ? currentIndex : 0;
          return nextItems[nextIdx] ? { ...nextItems[nextIdx] } : null;
        }
        return null;
      });

      adminService.fetchPipelineSummary().then(setSummary).catch(() => {});
    } catch (err: unknown) {
      showToast((err as Error).message, 'alert');
    } finally {
      setIsActionInProgress(false);
    }
  };

  const handleConfirmReject = async (reason: string) => {
    if (!selectedItem || !selectedItem.id || !selectedItem.entity_type) return;
    const targetId = selectedItem.id;
    const targetType = selectedItem.entity_type;
    try {
      setIsActionInProgress(true);
      await adminService.rejectPiece(targetType, targetId, reason);
      showToast('Pieza rechazada (rejected).', 'alert');

      setQueueItems((prevItems) => prevItems.filter((it) => it.id !== targetId));

      setSelectedItem((prev) => {
        if (prev && prev.id !== targetId) return prev;
        const nextItems = queueItems.filter((it) => it.id !== targetId);
        if (nextItems.length > 0) {
          const nextIdx = currentIndex < nextItems.length ? currentIndex : 0;
          return nextItems[nextIdx] ? { ...nextItems[nextIdx] } : null;
        }
        return null;
      });

      adminService.fetchPipelineSummary().then(setSummary).catch(() => {});
    } catch (err: unknown) {
      showToast((err as Error).message, 'alert');
    } finally {
      setIsActionInProgress(false);
    }
  };

  const handleSaveEdit = async (
    id: string,
    payload: { stem: string; rationale: string; guideline_ref?: string },
    options: Array<{ letter: string; body: string; hint?: string; is_correct?: boolean; explanation?: string }>
  ) => {
    try {
      setIsActionInProgress(true);
      await adminService.updateQuestionContent(id, payload, options);
      showToast('Cambios guardados con éxito en la pregunta.', 'success');
      if (selectedItem) {
        await loadPieceDetail(selectedItem);
      }
    } catch (err: unknown) {
      showToast((err as Error).message, 'alert');
    } finally {
      setIsActionInProgress(false);
    }
  };

  const handleSaveTrialEdit = async (
    id: string,
    payload: Parameters<typeof adminService.updateTrialContent>[1]
  ) => {
    try {
      setIsActionInProgress(true);
      await adminService.updateTrialContent(id, payload);
      showToast('Cambios guardados con éxito en el ensayo.', 'success');
      if (selectedItem) {
        await loadPieceDetail(selectedItem);
      }
      setIsTrialEditModalOpen(false);
    } catch (err: unknown) {
      showToast((err as Error).message, 'alert');
    } finally {
      setIsActionInProgress(false);
    }
  };

  // Atajos de teclado (A, E, R, X, J, K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Si un modal está abierto o el usuario escribe en un campo de formulario, ignorar
      if (isEditModalOpen || isTrialEditModalOpen || isRegenModalOpen || isRejectModalOpen) return;
      const target = e.target as HTMLElement;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      const key = e.key.toLowerCase();
      if (key === 'a') {
        e.preventDefault();
        handleApprove();
      } else if (key === 'e') {
        e.preventDefault();
        if (selectedItem?.entity_type === 'questions') {
          setIsEditModalOpen(true);
        } else if (selectedItem?.entity_type === 'trials') {
          setIsTrialEditModalOpen(true);
        }
      } else if (key === 'r') {
        e.preventDefault();
        setIsRegenModalOpen(true);
      } else if (key === 'x') {
        e.preventDefault();
        setIsRejectModalOpen(true);
      } else if (key === 'j') {
        e.preventDefault();
        handleNext();
      } else if (key === 'k') {
        e.preventDefault();
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isEditModalOpen,
    isTrialEditModalOpen,
    isRegenModalOpen,
    isRejectModalOpen,
    selectedItem,
    handleApprove,
    handleNext,
    handlePrev,
    queueItems,
    currentIndex
  ]);

  return (
    <AppShell hideTabBar={true} maxWidth="wide">
      <ScreenHeader
        title={t('admin.title')}
        kicker="Comité Editorial Clínico"
        onBack={() => navigate('/perfil')}
      />

      {/* Notificación flotante Toast */}
      {toast && (
        <div className={styles.toastWrapper}>
          <Toast tone={toast.tone}>{toast.message}</Toast>
        </div>
      )}

      <div className={styles.adminContainer}>
        {/* Pestañas principales */}
        <div className={styles.mainTabs}>
          <button
            type="button"
            className={`${styles.mainTabButton} ${mainTab === 'queue' ? styles.mainTabButtonActive : ''}`}
            onClick={() => setMainTab('queue')}
          >
            Cola de revisión
            {queueItems.length > 0 && <StatusChip status="revision">{queueItems.length}</StatusChip>}
          </button>
          <button
            type="button"
            className={`${styles.mainTabButton} ${mainTab === 'sources' ? styles.mainTabButtonActive : ''}`}
            onClick={() => setMainTab('sources')}
          >
            Fuentes autorizadas
          </button>
        </div>

        {/* Pestaña: Fuentes autorizadas */}
        {mainTab === 'sources' && (
          <ContentSourcesView
            onNotify={(msg, tone) => showToast(msg, tone === 'alert' ? 'alert' : 'success')}
          />
        )}

        {/* Pestaña: Cola de revisión */}
        {mainTab === 'queue' && (
          <>
            {/* Si el usuario pidió ver la lista de resumen o no hay elementos seleccionados */}
            {queueViewMode === 'list' || !selectedItem ? (
              <div>
                <ReviewQueueList
                  items={queueItems}
                  summary={summary}
                  scenarios={scenarios}
                  selectedItemId={selectedItem?.id || null}
                  filters={filters}
                  onFilterChange={setFilters}
                  isLoading={isLoadingQueue}
                  onSelectItem={(item) => {
                    setSelectedItem({ ...item });
                    setQueueViewMode('split');
                  }}
                />
              </div>
            ) : (
              <>
                {/* Barra de navegación de la mesa */}
                <div className={styles.queueNavHeader}>
                  <div className={styles.navInfo}>
                    <Button variant="secondary" onClick={() => setQueueViewMode('list')}>
                      ← Ver resumen de cola
                    </Button>
                    <span className={styles.counterText}>
                      Pieza {currentIndex + 1} de {queueItems.length}
                    </span>
                    <StatusChip status={selectedItem.status === 'published' ? 'aprobado' : 'revision'}>
                      {selectedItem.status || 'borrador'}
                    </StatusChip>
                    <span style={{ fontSize: '13px', color: '#1f4e79', fontWeight: 600 }}>
                      {selectedItem.entity_label || selectedItem.entity_type}
                    </span>
                  </div>

                  <div className={styles.navControls}>
                    <Button
                      variant="secondary"
                      onClick={handlePrev}
                      disabled={queueItems.length <= 1}
                    >
                      Anterior <kbd className={styles.kbd}>K</kbd>
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={handleNext}
                      disabled={queueItems.length <= 1}
                    >
                      Siguiente <kbd className={styles.kbd}>J</kbd>
                    </Button>
                  </div>
                </div>

                {/* Alternador para pantallas móviles (390 px) */}
                <div className={styles.mobileTabToggle}>
                  <button
                    type="button"
                    className={`${styles.mobileTabButton} ${mobileTab === 'preview' ? styles.mobileTabButtonActive : ''}`}
                    onClick={() => setMobileTab('preview')}
                  >
                    Vista residente
                  </button>
                  <button
                    type="button"
                    className={`${styles.mobileTabButton} ${mobileTab === 'checks' ? styles.mobileTabButtonActive : ''}`}
                    onClick={() => setMobileTab('checks')}
                  >
                    Evidencia y controles ({checks.length})
                  </button>
                </div>

                {/* Split view: izquierda = residente, derecha = evidencia y controles */}
                <div className={styles.reviewSplit}>
                  <div className={mobileTab !== 'preview' ? styles.mobileHidden : undefined}>
                    <PieceResidentPreview
                      entityType={selectedItem.entity_type || 'questions'}
                      data={pieceDetail}
                      isLoading={isLoadingPiece}
                    />
                  </div>

                  <div className={mobileTab !== 'checks' ? styles.mobileHidden : undefined}>
                    <PieceMetadataAndChecks
                      checks={checks}
                      events={events}
                      pieceData={pieceDetail}
                      isLoading={isLoadingPiece}
                    />
                  </div>
                </div>

                {/* Barra fija de acciones del revisor */}
                <div className={styles.actionBar}>
                  <div className={styles.actionButtonGroup}>
                    <Button
                      variant="primary"
                      onClick={handleApprove}
                      disabled={isActionInProgress || selectedItem.status === 'draft_ai'}
                    >
                      Aprobar y publicar <kbd className={styles.kbd}>A</kbd>
                    </Button>

                    {selectedItem.entity_type === 'questions' && (
                      <Button
                        variant="secondary"
                        onClick={() => setIsEditModalOpen(true)}
                        disabled={isActionInProgress}
                      >
                        Editar en línea <kbd className={styles.kbd}>E</kbd>
                      </Button>
                    )}

                    {selectedItem.entity_type === 'trials' && (
                      <Button
                        variant="secondary"
                        onClick={() => setIsTrialEditModalOpen(true)}
                        disabled={isActionInProgress}
                      >
                        Editar en línea <kbd className={styles.kbd}>E</kbd>
                      </Button>
                    )}

                    <Button
                      variant="secondary"
                      onClick={() => setIsRegenModalOpen(true)}
                      disabled={isActionInProgress}
                    >
                      Pedir regeneración <kbd className={styles.kbd}>R</kbd>
                    </Button>

                    <Button
                      variant="destructive"
                      onClick={() => setIsRejectModalOpen(true)}
                      disabled={isActionInProgress}
                    >
                      Rechazar <kbd className={styles.kbd}>X</kbd>
                    </Button>
                  </div>

                  <div className={styles.navControls}>
                    <span style={{ fontSize: '12px', color: '#64748b' }}>
                      Atajos: [A] Aprobar · [E] Editar · [R] Devolver con nota · [X] Rechazar · [J/K] Navegar
                    </span>
                  </div>
                </div>
              </>
            )}
          </>
        )}
      </div>

      {/* Modal: Edición en línea de pregunta */}
      {selectedItem?.entity_type === 'questions' && (
        <PieceEditModal
          key={selectedItem.id || 'edit-modal'}
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          question={pieceDetail as QuestionDetail}
          onSave={handleSaveEdit}
          isSaving={isActionInProgress}
        />
      )}

      {/* Modal: Edición en línea de ensayo clínico */}
      {selectedItem?.entity_type === 'trials' && (
        <TrialEditModal
          key={selectedItem.id || 'trial-edit-modal'}
          isOpen={isTrialEditModalOpen}
          onClose={() => setIsTrialEditModalOpen(false)}
          trial={pieceDetail as TrialDetail}
          onSave={handleSaveTrialEdit}
          isSaving={isActionInProgress}
        />
      )}

      {/* Modal: Pedir regeneración con nota */}
      <RegenRequestModal
        isOpen={isRegenModalOpen}
        onClose={() => setIsRegenModalOpen(false)}
        onConfirm={handleConfirmRegen}
        isSubmitting={isActionInProgress}
      />

      {/* Modal: Rechazar */}
      <RejectModal
        isOpen={isRejectModalOpen}
        onClose={() => setIsRejectModalOpen(false)}
        onConfirm={handleConfirmReject}
        isSubmitting={isActionInProgress}
      />
    </AppShell>
  );
}
