import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, BookOpen, Calendar, FileText, MapPin, Search, X } from 'lucide-react';
import { PORTAL_DATA } from '../constants';

interface SiteSearchModalProps { isOpen: boolean; onClose: () => void; }

const pages = [
  { title: '首頁｜各就學區入口', description: '查詢全國各就學區的序位查詢與志願選填入口。', href: './#main-content', icon: MapPin, type: '入口頁' },
  { title: '重要日程', description: '會考、成績公布、序位查詢與志願選填的重要日期。', href: 'schedule.html', icon: Calendar, type: '日程' },
  { title: '升學資訊報', description: '志願選填、序位判讀與送出後流程的文章整理。', href: 'articles.html', icon: BookOpen, type: '文章' },
  { title: '志願選填完整說明', description: '從準備、排序到送出的完整選填指南。', href: 'guide.html', icon: FileText, type: '文章' },
  { title: '序位怎麼看才準？', description: '了解個人序位區間與志願排序的判讀方式。', href: 'ranking.html', icon: FileText, type: '文章' },
  { title: '送出志願後還要做什麼？', description: '確認資料、放榜與報到流程的重點提醒。', href: 'after-submission.html', icon: FileText, type: '文章' },
  { title: '使用說明與常見問題', description: '選填操作、資料準備與常見疑問。', href: 'info.html', icon: FileText, type: '文章' },
];

export const SiteSearchModal: React.FC<SiteSearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => { if (isOpen) window.setTimeout(() => inputRef.current?.focus(), 0); }, [isOpen]);
  useEffect(() => { const handler = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); }; window.addEventListener('keydown', handler); return () => window.removeEventListener('keydown', handler); }, [onClose]);

  const results = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    const areas = PORTAL_DATA.map(link => ({ title: `${link.name}｜就學區入口`, description: `包含區域：${link.name}。提供 ${link.tags.join('、')}。`, href: link.url, icon: MapPin, type: '就學區', external: true, searchText: `${link.name} ${link.category} ${link.description} ${link.tags.join(' ')}` }));
    const allItems = [...pages.map(item => ({ ...item, external: false, searchText: `${item.title} ${item.description} ${item.type}` })), ...areas];
    return keyword ? allItems.filter(item => item.searchText.toLowerCase().includes(keyword)) : allItems.slice(0, 7);
  }, [query]);

  if (!isOpen) return null;
  return <div className="fixed inset-0 z-[90] flex items-start justify-center bg-slate-950/35 p-4 pt-[10vh] backdrop-blur-sm sm:p-6 sm:pt-[12vh]" role="dialog" aria-modal="true" aria-labelledby="site-search-title">
    <button type="button" className="absolute inset-0 cursor-default" onClick={onClose} aria-label="關閉全站搜尋" />
    <section className="relative w-full max-w-2xl overflow-hidden rounded-[1.75rem] border border-white bg-white shadow-[0_30px_80px_-28px_rgba(15,23,42,.45)]"><div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4 sm:px-6"><Search className="h-5 w-5 shrink-0 text-indigo-600" /><label htmlFor="site-search" id="site-search-title" className="sr-only">搜尋全站</label><input ref={inputRef} id="site-search" value={query} onChange={event => setQuery(event.target.value)} placeholder="搜尋考區、文章、時程或關鍵字" className="min-w-0 flex-1 bg-transparent text-base font-bold text-slate-800 outline-none placeholder:font-medium placeholder:text-slate-400" /><button type="button" onClick={onClose} className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700" aria-label="關閉"><X className="h-5 w-5" /></button></div>
      <div className="max-h-[60vh] overflow-y-auto p-3 sm:p-4"><p className="px-2 pb-2 text-xs font-black tracking-[.14em] text-slate-400">{query ? `搜尋結果 ${results.length} 筆` : '快速前往'}</p>{results.length ? <div className="space-y-1.5">{results.map(item => { const Icon = item.icon; return <a key={`${item.href}-${item.title}`} href={item.href} target={item.external ? '_blank' : undefined} rel={item.external ? 'noopener noreferrer' : undefined} onClick={onClose} className="group flex items-center gap-3 rounded-2xl px-3 py-3 transition hover:bg-indigo-50"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition group-hover:bg-indigo-100 group-hover:text-indigo-600"><Icon className="h-5 w-5" /></span><span className="min-w-0 flex-1"><span className="flex items-center gap-2"><strong className="truncate text-sm text-slate-800">{item.title}</strong><small className="shrink-0 text-[10px] font-black text-indigo-500">{item.type}</small></span><span className="mt-1 block truncate text-xs font-medium text-slate-500">{item.description}</span></span><ArrowUpRight className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-indigo-600" /></a>; })}</div> : <div className="px-3 py-12 text-center"><p className="font-black text-slate-700">找不到符合的內容</p><p className="mt-2 text-sm text-slate-500">試試考區名稱、文章主題或「志願選填」。</p></div>}</div>
    </section>
  </div>;
};
