import React from 'react';
import { ArrowUpRight, ExternalLink, MessageCircle, Share2, Sparkles, Users, X } from 'lucide-react';

interface PromotionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PromotionModal: React.FC<PromotionModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="promotion-title" aria-describedby="promotion-description">
      <button type="button" className="absolute inset-0 cursor-default bg-slate-950/55 backdrop-blur-sm" onClick={onClose} aria-label="關閉推薦視窗" />
      <section className="relative max-h-[calc(100dvh-2rem)] w-full max-w-2xl overflow-y-auto rounded-[1.75rem] bg-white shadow-[0_32px_90px_-28px_rgba(15,23,42,.55)] sm:rounded-[2rem]">
        <div className="relative isolate overflow-hidden bg-[#181642] px-6 pb-7 pt-6 text-white sm:px-9 sm:pb-9 sm:pt-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_92%_8%,rgba(167,139,250,.5),transparent_38%),radial-gradient(circle_at_2%_100%,rgba(34,211,238,.24),transparent_42%)]" />
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -right-9 -top-12 h-52 w-52 rounded-full border border-white/10" />
          <div className="absolute right-16 top-24 h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_22px_7px_rgba(103,232,249,.35)]" />
          <button type="button" onClick={onClose} className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/40 sm:right-6 sm:top-6" aria-label="關閉"><X className="h-5 w-5" /></button>

          <div className="relative max-w-lg pr-8">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-bold tracking-[.12em] text-indigo-100"><Sparkles className="h-3.5 w-3.5 text-cyan-300" />一起讓選填資訊更有幫助</p>
            <h2 id="promotion-title" className="mt-4 text-3xl font-black leading-[1.15] tracking-tight sm:mt-5 sm:text-[2.7rem]">分享一筆資料，<br /><span className="bg-gradient-to-r from-cyan-300 via-indigo-200 to-fuchsia-300 bg-clip-text text-transparent">點亮更多選擇。</span></h2>
            <p id="promotion-description" className="mt-3 max-w-md text-sm font-medium leading-6 text-indigo-100/85 sm:mt-4 sm:leading-7">匿名分享會考成績與序位，讓更多人規劃志願時，有真實資料可以參考。</p>
          </div>
          <div className="relative mt-6 hidden items-center gap-3 border-t border-white/15 pt-5 text-xs font-medium text-indigo-100/80 sm:flex"><span className="flex -space-x-2"><span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#181642] bg-indigo-400/50"><Share2 className="h-3.5 w-3.5" /></span><span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#181642] bg-cyan-400/40"><Users className="h-3.5 w-3.5" /></span></span>你的分享，可能正好幫助下一位同學。</div>
        </div>

        <div className="p-4 sm:p-7">
          <p className="mb-3 text-xs font-black tracking-[.14em] text-slate-400 sm:mb-4">選擇你想參與的方式</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <a href="https://tyctw.github.io/score/" target="_blank" rel="noopener noreferrer" onClick={onClose} className="group flex items-center gap-3 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-indigo-50 hover:shadow-lg hover:shadow-indigo-100/60 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-200 sm:flex-col sm:items-start sm:p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-500/20 sm:h-11 sm:w-11"><Share2 className="h-5 w-5" /></span>
              <span className="min-w-0 flex-1 sm:mt-4"><span className="block text-sm font-black text-slate-900 sm:text-base">分享會考序位</span><span className="mt-1 block text-xs font-medium leading-5 text-slate-600">匿名提供成績與序位，增加大家的選填參考。</span></span>
              <span className="inline-flex items-center gap-1.5 text-sm font-black text-indigo-700 sm:mt-5"> <span className="hidden sm:inline">前往分享</span><ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
            </a>
            <a href="https://line.me/R/ti/p/@166zozmd" target="_blank" rel="noopener noreferrer" onClick={onClose} className="group flex items-center gap-3 rounded-2xl border border-[#06C755]/20 bg-[#06C755]/5 p-4 transition hover:-translate-y-0.5 hover:border-[#06C755]/40 hover:bg-[#06C755]/10 hover:shadow-lg hover:shadow-emerald-100/60 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#06C755]/30 sm:flex-col sm:items-start sm:p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#06C755] text-white shadow-md shadow-emerald-500/20 sm:h-11 sm:w-11"><MessageCircle className="h-5 w-5" /></span>
              <span className="min-w-0 flex-1 sm:mt-4"><span className="block text-sm font-black text-slate-900 sm:text-base">加入本站官方 LINE</span><span className="mt-1 block text-xs font-medium leading-5 text-slate-600">掌握會考與志願選填資訊更新。</span></span>
              <span className="inline-flex items-center gap-1.5 text-sm font-black text-[#088a43] sm:mt-auto sm:pt-5"><span className="hidden sm:inline">立即加入</span><ExternalLink className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
