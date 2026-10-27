import React, { useState } from 'react';
import { Button } from '../../../design-system';

interface RejectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => Promise<void>;
  isSubmitting?: boolean;
}

export default function RejectModal({
  isOpen,
  onClose,
  onConfirm,
  isSubmitting
}: RejectModalProps): React.ReactElement | null {
  const [reason, setReason] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onConfirm(reason.trim() || 'Rechazado en mesa de revisión');
    setReason('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 50,
        padding: '16px'
      }}
    >
      <div
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '2px',
          padding: '20px',
          width: '100%',
          maxWidth: '500px',
          border: '1px solid #cbd5e1'
        }}
      >
        <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', color: '#b91c1c' }}>
          Rechazar Pieza Clínica
        </h3>
        <p style={{ margin: '0 0 16px 0', fontSize: '13px', color: '#475569', lineHeight: 1.5 }}>
          La pieza pasará a estado <strong>rejected</strong> y no se mostrará a los residentes.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label
              htmlFor="reject-reason-input"
              style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}
            >
              Motivo del rechazo (opcional):
            </label>
            <textarea
              id="reject-reason-input"
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Ej: Contenido redundante con el caso clínico #4 o hipótesis obsoleta."
              style={{
                width: '100%',
                padding: '8px 12px',
                fontSize: '14px',
                border: '1px solid #cbd5e1',
                borderRadius: '2px',
                outline: 'none',
                fontFamily: 'inherit',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
            <Button variant="secondary" onClick={onClose} disabled={isSubmitting}>
              Cancelar
            </Button>
            <Button type="submit" variant="destructive" disabled={isSubmitting}>
              {isSubmitting ? 'Rechazando...' : 'Confirmar rechazo'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
