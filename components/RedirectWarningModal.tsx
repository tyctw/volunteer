import React from 'react';
import { AlertTriangle, Clock3 } from 'lucide-react';
import { Modal } from './Modal';

interface RedirectWarningModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  siteName: string;
}

export function RedirectWarningModal({ isOpen, onClose, onConfirm, siteName }: RedirectWarningModalProps) {
  if (!isOpen) return null;

  return (
    <Modal title="系統尚未開放" icon={<AlertTriangle />} onClose={onClose} variant="warning">
      <p><strong>{siteName}</strong> 的志願選填與序位查詢尚未開放。實際開放時間請以官方公告為準。</p>
      <div className="comic-modal-note">
        <Clock3 size={20} aria-hidden="true" />
        <span>預計開放 <strong>116／06／18 起</strong></span>
      </div>
      <div className="comic-modal-actions">
        <button type="button" className="comic-modal-button primary" onClick={onClose} data-modal-focus>留在目前頁面</button>
        <button type="button" className="comic-modal-button" onClick={onConfirm}>仍要前往</button>
      </div>
    </Modal>
  );
}
