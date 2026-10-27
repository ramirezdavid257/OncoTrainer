import React, { useState } from 'react';
import { Button } from '../../../design-system';

interface RegenRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (note: string) => Promise<void>;
  isSubmitting?: boolean;
}

export default function RegenRequestModal({
  isOpen,
  onClose,
  onConfirm,
  isSubmitting
}: RegenRequestModalProps): React.ReactElement | null {
  const [note, setNote] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;
    await onConfirm(note.trim());
    setNote('');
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
          borderRadius: '4px',
          padding: '20px',
          width: '100%',
          maxWidth: '520px',
          border: '1px solid #cbd5e1'
        }}
      >
        <h3 style={{ margin: '0 0 8px 0', fontSize: '18px' }}>Solicitar Regeneración con Comentario</h3>
        <p style={{ margin: '0 0 16px 0', fontSize: '13px', color: '#475569', lineHeight: 1.5 }}>
          La pieza quedará en estado <strong>changes_requested</strong>. La nota clínica servirá de guía
          estricta cuando ejecutes <code>pipeline regen --pending</code> en tu PC.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label
              htmlFor="regen-note-input"
              style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}
            >
              Comentario clínico / Crítica editorial obligatoria:
            </label>
            <textarea
              id="regen-note-input"
              required
              rows={4}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ej: Corregir dosis del comparador adyuvante. El abstract oficial cita HR 0.50 y no 0.58."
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
            <Button type="submit" variant="primary" disabled={isSubmitting || !note.trim()}>
              {isSubmitting ? 'Guardando...' : 'Marcar para regenerar'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
