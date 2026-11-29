import React, { useRef, useState } from 'react';
import { Check, Copy, Facebook, MessageCircle, Share2 } from 'lucide-react';
import { Modal } from './Modal';
import './share-modal.css';

const shareUrl = 'https://tyctw.github.io/volunteer/';
const encodedUrl = encodeURIComponent(shareUrl);

export function ShareModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'manual'>('idle');
  const urlInput = useRef<HTMLTextAreaElement>(null);
  const canShare = typeof navigator.share === 'function';

  if (!isOpen) return null;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopyStatus('copied');
    } catch {
      urlInput.current?.select();
      setCopyStatus('manual');
    }
  }

  async function nativeShare() {
    try {
      await navigator.share({ title: '教育會考志願選填資訊｜升學資源與選填指南', url: shareUrl });
    } catch (error) {
      if ((error as Error).name !== 'AbortError') await copyLink();
    }
  }

  return (
    <Modal title="分享網站" icon={<Share2 />} onClose={onClose} variant="share">
      <div className="share-ticket">
        <figure className="share-code">
          <img width="140" height="140" src="./share-qr.png" alt="教育會考志願選填資訊網站 QR Code" />
          <figcaption>掃描開啟網站</figcaption>
        </figure>
        <div className="share-link">
          <label htmlFor="share-url">網站連結</label>
          <textarea id="share-url" ref={urlInput} rows={2} readOnly value={shareUrl} onFocus={event => event.currentTarget.select()} />
          <button type="button" className="comic-modal-button primary share-copy" onClick={copyLink}>
            {copyStatus === 'copied' ? <Check size={19} aria-hidden="true" /> : <Copy size={19} aria-hidden="true" />}
            {copyStatus === 'copied' ? '已複製連結' : '複製連結'}
          </button>
          <p className="share-status" role="status">
            {copyStatus === 'copied' ? '已複製，可貼到任何對話。' : copyStatus === 'manual' ? '請手動複製已選取的網址。' : ''}
          </p>
        </div>
      </div>

      <div className="share-channels" aria-label="分享方式" role="group">
        <a className="comic-modal-button" href={`https://social-plugins.line.me/lineit/share?url=${encodedUrl}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} aria-hidden="true" />LINE</a>
        <a className="comic-modal-button" href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noopener noreferrer"><Facebook size={19} aria-hidden="true" />Facebook</a>
        {canShare && <button className="comic-modal-button share-more" type="button" onClick={nativeShare}><Share2 size={19} aria-hidden="true" />更多分享方式</button>}
      </div>
    </Modal>
  );
}
