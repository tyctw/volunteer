import React from 'react';
import { ArrowRight, ExternalLink, Share2, Users, X } from 'lucide-react';

interface PromotionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PromotionModal: React.FC<PromotionModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="score-share-title">
      <button type="button" className="absolute inset-0 cursor-default bg-slate-900/30 backdrop-blur-sm" onClick={onClose} aria-label="關閉會考序位分享視窗" />
      <section className="relative max-h-[calc(100dvh-2rem)] w-full max-w-3xl overflow-y-auto rounded-[2rem] border border-white bg-white shadow-[0_32px_90px_-28px_rgba(15,23,42,.4)]">
        <button type="button" onClick={onClose} className="absolute right-4 top-4 z-10 rounded-full border border-slate-200 bg-white/90 p-2 text-slate-500 shadow-sm transition hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-200" aria-label="關閉"><X className="h-5 w-5" /></button>
        <div className="grid lg:grid-cols-[.9fr_1.1fr]">
          <div className="relative min-h-[9rem] overflow-hidden bg-gradient-to-br from-indigo-50 via-violet-50 to-fuchsia-50 p-5 sm:min-h-0 sm:p-6">
            <div className="absolute -left-16 -top-12 h-48 w-48 rounded-full bg-indigo-300/45 blur-2xl" />
            <div className="absolute -bottom-20 -right-14 h-60 w-60 rounded-full bg-fuchsia-300/35 blur-2xl" />
            <div className="absolute inset-0 opacity-35 [background-image:radial-gradient(#818cf8_1px,transparent_1px)] [background-size:17px_17px]" />
            <div className="relative flex h-full flex-col justify-center">
              <div><p className="text-sm font-black text-indigo-700">分享一筆資料，</p><h2 id="score-share-title" className="mt-1 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl">點亮更多<br /><span className="text-indigo-600">選擇。</span></h2></div>
            </div>
          </div>
          <div className="p-6 sm:p-7">
            <p className="text-xs font-black tracking-[.16em] text-indigo-600">會考序位分享</p>
            <h3 className="mt-2 text-2xl font-black tracking-tight text-slate-900">讓真實資料，成為選填的可靠參考。</h3>
            <p className="mt-3 text-sm font-medium leading-6 text-slate-600">匿名分享會考成績與序位，讓每個人規劃升學時，都能多一份理解與參考。</p>
            <div className="mt-5 grid grid-cols-2 gap-3"><div className="rounded-2xl bg-indigo-50 p-3.5"><Share2 className="h-5 w-5 text-indigo-600" /><p className="mt-3 text-xs font-black tracking-wide text-indigo-500">分享資料</p><p className="mt-1 text-sm font-black text-slate-800">成績與序位</p></div><div className="rounded-2xl bg-fuchsia-50 p-3.5"><Users className="h-5 w-5 text-fuchsia-600" /><p className="mt-3 text-xs font-black tracking-wide text-fuchsia-500">一起建立</p><p className="mt-1 text-sm font-black text-slate-800">選填參考</p></div></div>
            <a href="https://tyctw.github.io/score/" target="_blank" rel="noopener noreferrer" onClick={onClose} className="group mt-5 flex items-center justify-between rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-indigo-500/25 transition hover:-translate-y-0.5 hover:bg-indigo-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-200"><span className="flex items-center gap-2"><ExternalLink className="h-4 w-4" />前往分享序位</span><ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" /></a>
          </div>
        </div>
      </section>
    </div>
  );
};
