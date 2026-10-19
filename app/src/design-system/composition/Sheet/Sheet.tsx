import React, { useEffect, useRef } from 'react';
import { IconButton } from '../../components/IconButton/IconButton';
import styles from './Sheet.module.css';

export interface SheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  triggerRef?: React.RefObject<HTMLElement | null>;
  className?: string;
}

export function Sheet({
  isOpen,
  onClose,
  title,
  children,
  triggerRef,
  className = ''
}: SheetProps): React.ReactElement | null {
  const previousActiveElement = useRef<HTMLElement | null>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      previousActiveElement.current = (document.activeElement as HTMLElement) || null;
      // Focus first interactive element inside sheet, or the sheet container without outline
      setTimeout(() => {
        const interactive = sheetRef.current?.querySelector<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (interactive) {
          interactive.focus();
        } else {
          sheetRef.current?.focus();
        }
      }, 0);
    } else {
      // Return focus when closed
      if (triggerRef?.current) {
        triggerRef.current.focus();
      } else if (previousActiveElement.current) {
        previousActiveElement.current.focus();
      }
    }
  }, [isOpen, triggerRef]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className={styles.scrim}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      aria-modal="true"
      role="dialog"
      aria-label={title}
    >
      <div
        ref={sheetRef}
        tabIndex={-1}
        className={`${styles.sheet} ${className}`}
      >
        <div className={styles.header}>
          {title ? <h2 className={styles.title}>{title}</h2> : <div />}
          <IconButton icon="chevron" label="Cerrar panel" onClick={onClose} />
        </div>
        <div className={styles.body}>{children}</div>
      </div>
    </div>
  );
}

export default Sheet;
