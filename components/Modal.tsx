import React, { useId, useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import './modal.css';

type ModalProps = {
  id?: string;
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  onClose: () => void;
  variant?: 'wide' | 'warning' | 'menu' | 'share';
};

export function Modal({ id, title, icon, children, onClose, variant }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const dialog = dialogRef.current!;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    dialog.querySelector<HTMLElement>('[data-modal-focus]')?.focus({ preventScroll: true });
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return createPortal(
    <dialog
      ref={dialogRef}
      id={id}
      className={`comic-modal${variant ? ' comic-modal--' + variant : ''}`}
      aria-labelledby={titleId}
      onKeyDown={event => {
        if (event.key === 'Escape' && !event.nativeEvent.isComposing) {
          event.preventDefault();
          onClose();
        }
      }}
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="comic-modal-frame">
        <header className="comic-modal-head">
          <span className="comic-modal-icon" aria-hidden="true">{icon}</span>
          <h2 id={titleId}>{title}</h2>
          <button className="comic-modal-close" type="button" onClick={onClose} aria-label="關閉"><X size={22} /></button>
        </header>
        <div className="comic-modal-body">{children}</div>
      </div>
    </dialog>,
    document.body,
  );
}
