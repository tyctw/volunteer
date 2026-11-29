import React from 'react';
import { MessageCircle, Share2 } from 'lucide-react';
import { Modal } from './Modal';

export function PromotionModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;

  return (
    <Modal title="參與資料分享" icon={<Share2 />} onClose={onClose}>
      <p>匿名分享會考成績與序位，讓更多人規劃志願時有真實資料可以參考。</p>
      <div className="comic-modal-list">
        <a href="https://tyctw.github.io/score/" target="_blank" rel="noopener noreferrer" onClick={onClose}>
          <Share2 size={20} /><span><strong>分享會考序位</strong><small>匿名提供成績與序位。</small></span>
        </a>
        <a href="https://line.me/R/ti/p/@166zozmd" target="_blank" rel="noopener noreferrer" onClick={onClose}>
          <MessageCircle size={20} /><span><strong>加入本站 LINE</strong><small>接收會考與志願選填資訊。</small></span>
        </a>
      </div>
    </Modal>
  );
}
