import React, { lazy, Suspense, useState, useMemo, useEffect, useRef } from 'react';
import { Search, GraduationCap, Map, BookOpen, ExternalLink, HelpCircle, Calendar, Clock, Share2, BarChart3, Menu, X, Users, Mail, ArrowRight, Sparkles, QrCode, Send } from 'lucide-react';
import { PORTAL_DATA } from './constants';
import { RegionCategory } from './types';
import { LinkCard } from './components/LinkCard';
import { CountdownTimer } from './components/CountdownTimer';
import { ResourceCard } from './components/ResourceCard';

const ShareModal = lazy(() => import('./components/ShareModal').then(({ ShareModal }) => ({ default: ShareModal })));
const PromotionModal = lazy(() => import('./components/PromotionModal').then(({ PromotionModal }) => ({ default: PromotionModal })));
const SiteSearchModal = lazy(() => import('./components/SiteSearchModal').then(({ SiteSearchModal }) => ({ default: SiteSearchModal })));

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<RegionCategory | 'ALL'>('ALL');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isPromoModalOpen, setIsPromoModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isSiteSearchOpen, setIsSiteSearchOpen] = useState(false);
  const menuCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsPromoModalOpen(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsDrawerOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isDrawerOpen]);

  useEffect(() => () => {
    if (menuCloseTimer.current) clearTimeout(menuCloseTimer.current);
  }, []);

  const openDesktopMenu = () => {
    if (menuCloseTimer.current) clearTimeout(menuCloseTimer.current);
    setIsDrawerOpen(true);
  };

  const closeDesktopMenu = () => {
    if (menuCloseTimer.current) clearTimeout(menuCloseTimer.current);
    menuCloseTimer.current = setTimeout(() => setIsDrawerOpen(false), 180);
  };

  const categories = ['ALL', ...Object.values(RegionCategory)];

  const filteredLinks = useMemo(() => {
    return PORTAL_DATA.filter((link) => {
      const matchesSearch = 
        link.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        link.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        link.tags.some(tag => tag.includes(searchTerm));
      
      const matchesCategory = selectedCategory === 'ALL' || link.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="min-h-screen flex flex-col relative bg-slate-50 selection:bg-indigo-500 selection:text-white overflow-x-hidden">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-xl focus:bg-slate-900 focus:px-4 focus:py-3 focus:text-sm focus:font-bold focus:text-white">跳至主要內容</a>
      
      {/* Aurora Background Effects */}
      <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-400/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-purple-400/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-1/3 w-[500px] h-[500px] bg-pink-400/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      {/* Header navigation: desktop mega menu and mobile menu panel */}
      <nav aria-label="主要導覽" className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
        <div className="relative mx-auto max-w-[92rem]">
          <div className="flex h-[4.5rem] items-center justify-between rounded-[2rem] border border-white/80 bg-white/95 px-4 shadow-[0_18px_40px_-24px_rgba(15,23,42,.45)] backdrop-blur-xl sm:px-6">
            <button type="button" className="group flex shrink-0 items-center gap-2.5" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="回到頁面頂端">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 text-white shadow-md shadow-indigo-500/25 transition-transform group-hover:scale-105"><GraduationCap className="h-5 w-5" /></span>
              <span className="text-base font-black tracking-tight text-slate-900 sm:text-lg">全國會考入口網</span>
            </button>

            <div className="hidden items-center gap-1 lg:flex">
              <a href="#main-content" className="rounded-full px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-100 hover:text-indigo-700">各區入口</a>
              <a href="schedule.html" className="rounded-full px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-100 hover:text-indigo-700">重要日程</a>
              <a href="articles.html" className="rounded-full px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-100 hover:text-indigo-700">選填攻略</a>
              <button type="button" onMouseEnter={openDesktopMenu} onMouseLeave={closeDesktopMenu} onFocus={openDesktopMenu} onClick={() => setIsDrawerOpen(!isDrawerOpen)} className={`rounded-full px-4 py-2.5 text-sm font-bold transition ${isDrawerOpen ? 'bg-indigo-100 text-indigo-700' : 'text-slate-700 hover:bg-slate-100 hover:text-indigo-700'}`} aria-expanded={isDrawerOpen}>更多資源</button>
              <a href="https://cap.rcpet.edu.tw/" target="_blank" rel="noopener noreferrer" className="rounded-full px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-100 hover:text-indigo-700">會考官網</a>
            </div>

            <div className="flex items-center gap-1.5">
              <button type="button" onClick={() => setIsSiteSearchOpen(true)} className="rounded-full p-2.5 text-slate-800 transition hover:bg-slate-100 hover:text-indigo-700" aria-label="搜尋全站"><Search className="h-5 w-5" /></button>
              <button type="button" onClick={() => setIsDrawerOpen(true)} className="rounded-full bg-indigo-600 p-2.5 text-white shadow-md shadow-indigo-500/25 transition hover:bg-indigo-700 lg:hidden" aria-label="開啟選單" aria-expanded={isDrawerOpen}><Menu className="h-5 w-5" /></button>
            </div>
          </div>

          {isDrawerOpen && (
            <div id="desktop-resource-menu" onMouseEnter={openDesktopMenu} onMouseLeave={closeDesktopMenu} className="absolute left-0 right-0 top-[5.25rem] hidden overflow-hidden rounded-[2rem] border border-white/80 bg-white p-6 shadow-[0_24px_60px_-30px_rgba(15,23,42,.38)] lg:block" role="dialog" aria-label="更多資源">
              <div className="grid gap-8 xl:grid-cols-[1.28fr_.72fr]">
                <section><div className="mb-4 flex items-center justify-between"><h2 className="text-sm font-black tracking-wide text-slate-700">升學資源</h2><button onClick={() => setIsDrawerOpen(false)} className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-800" aria-label="關閉選單"><X className="h-5 w-5" /></button></div><div className="grid grid-cols-3 gap-3"><MenuCard href="https://tyctw.github.io/" icon={<BarChart3 />} label="會考落點分析" tone="violet" /><MenuCard href="https://tyctw.github.io/score/" icon={<Share2 />} label="會考序位分享" tone="emerald" /><MenuCard href="https://tyctw.github.io/shared/" icon={<Users />} label="會考錄取分享" tone="orange" /></div></section>
                <section><h2 className="mb-4 text-sm font-black tracking-wide text-slate-700">快速前往</h2><div className="space-y-2"><a href="schedule.html" className="flex items-center justify-between rounded-2xl bg-slate-50 px-5 py-4 font-bold text-slate-800 transition hover:bg-indigo-50 hover:text-indigo-700">查看完整時程 <Calendar className="h-5 w-5" /></a><a href="articles.html" className="flex items-center justify-between rounded-2xl bg-slate-50 px-5 py-4 font-bold text-slate-800 transition hover:bg-indigo-50 hover:text-indigo-700">閱讀選填攻略 <BookOpen className="h-5 w-5" /></a><button onClick={() => { setIsShareModalOpen(true); setIsDrawerOpen(false); }} className="flex w-full items-center justify-between rounded-2xl bg-slate-50 px-5 py-4 text-left font-bold text-slate-800 transition hover:bg-indigo-50 hover:text-indigo-700">分享本網站 <QrCode className="h-5 w-5" /></button></div></section>
              </div>
            </div>
          )}
        </div>
      </nav>

      {isDrawerOpen && (
        <div className="fixed inset-0 z-[60] bg-slate-950/30 px-3 pt-3 backdrop-blur-sm lg:hidden" role="dialog" aria-modal="true" aria-labelledby="mobile-menu-title">
          <div id="mobile-resource-menu" className="flex h-full flex-col overflow-hidden rounded-[2rem] bg-white shadow-2xl">
            <div className="flex h-[4.5rem] shrink-0 items-center justify-between border-b border-slate-100 px-4"><div className="flex items-center gap-2.5"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 text-white"><GraduationCap className="h-5 w-5" /></span><h2 id="mobile-menu-title" className="text-base font-black text-slate-900">全國會考入口網</h2></div><button onClick={() => setIsDrawerOpen(false)} className="rounded-full bg-indigo-600 p-3 text-white" aria-label="關閉選單"><X className="h-5 w-5" /></button></div>
            <div className="flex-1 space-y-3 overflow-y-auto p-4"><MobileMenuLink href="#main-content" icon={<Map />} label="各區入口" tone="bg-blue-50 text-blue-600" onClick={() => setIsDrawerOpen(false)} /><MobileMenuLink href="schedule.html" icon={<Calendar />} label="重要日程" tone="bg-violet-50 text-violet-600" /><MobileMenuLink href="articles.html" icon={<BookOpen />} label="選填攻略" tone="bg-emerald-50 text-emerald-600" /><MobileMenuLink href="https://tyctw.github.io/" icon={<BarChart3 />} label="會考落點分析" tone="bg-orange-50 text-orange-600" /><MobileMenuLink href="https://tyctw.github.io/score/" icon={<Share2 />} label="會考序位分享" tone="bg-pink-50 text-pink-600" /><MobileMenuLink href="https://cap.rcpet.edu.tw/" icon={<ExternalLink />} label="國中會考官網" tone="bg-slate-100 text-slate-600" /></div>
            <div className="border-t border-slate-100 p-4"><button onClick={() => { setIsShareModalOpen(true); setIsDrawerOpen(false); }} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-3.5 text-sm font-black text-white"><Send className="h-4 w-4" />分享本網站</button></div>
          </div>
        </div>
      )}

      {/* Modals */}
      {isPromoModalOpen && <Suspense fallback={null}><PromotionModal isOpen onClose={() => setIsPromoModalOpen(false)} /></Suspense>}
      {isShareModalOpen && <Suspense fallback={null}><ShareModal isOpen onClose={() => setIsShareModalOpen(false)} /></Suspense>}
      {isSiteSearchOpen && <Suspense fallback={null}><SiteSearchModal isOpen onClose={() => setIsSiteSearchOpen(false)} /></Suspense>}
      <button onClick={() => setIsShareModalOpen(true)} className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-3.5 text-sm font-black text-white shadow-[0_18px_35px_-14px_rgba(15,23,42,.45)] transition hover:-translate-y-1 hover:bg-indigo-600 hover:shadow-indigo-500/30 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-200 sm:bottom-6 sm:right-6" aria-label="分享網站"><Share2 className="h-5 w-5" /><span className="hidden sm:inline">分享網站</span></button>

      {/* Hero Section */}
      <header className="relative overflow-visible px-4 pb-12 pt-28 sm:pt-32">
        <section className="relative z-10 mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-white/80 bg-[linear-gradient(125deg,rgba(255,255,255,.98),rgba(245,243,255,.9),rgba(238,242,255,.85))] p-7 shadow-[0_28px_70px_-42px_rgba(67,56,202,.45)] sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full bg-violet-300/35 blur-3xl" /><div className="pointer-events-none absolute -bottom-28 left-[30%] h-72 w-72 rounded-full bg-sky-200/35 blur-3xl" /><div className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(99,102,241,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,.12)_1px,transparent_1px)] [background-size:30px_30px]" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.08fr_.92fr] lg:gap-14">
            <div className="text-center lg:text-left"><span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/75 px-4 py-2 text-xs font-black tracking-[.12em] text-indigo-700 shadow-sm"><Sparkles className="h-4 w-4" />116 學年度升學資訊</span><h1 className="mt-6 text-5xl font-black leading-[1.06] tracking-tighter text-slate-900 sm:text-6xl lg:text-7xl">國中教育會考<span className="mt-2 block bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent">&amp; 志願選填</span><span className="mt-5 block text-sm font-black leading-6 tracking-normal text-indigo-700 sm:text-base">會考序位查詢、志願選填各區網址</span></h1><p className="mt-6 max-w-2xl text-base font-medium leading-8 text-slate-600 sm:text-lg">彙整全國各就學區的志願選填、序位查詢與放榜查詢連結，快速找到您的考區，掌握升學關鍵時刻。</p><div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start"><a href="#main-content" className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-3.5 text-sm font-black text-white shadow-lg shadow-slate-900/20 transition hover:-translate-y-0.5 hover:bg-indigo-600 sm:w-auto">查看各區入口 <ArrowRight className="h-4 w-4" /></a><a href="schedule.html" className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-indigo-100 bg-white/85 px-5 py-3.5 text-sm font-black text-indigo-700 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 sm:w-auto"><Calendar className="h-4 w-4" />重要日程</a></div></div>
            <div className="relative rounded-[2rem] border border-white bg-white/60 p-3 shadow-[0_24px_50px_-30px_rgba(79,70,229,.4)] backdrop-blur-md sm:p-4"><div className="absolute -right-4 -top-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/30"><Clock className="h-5 w-5" /></div><div className="rounded-[1.5rem] border border-indigo-100/80 bg-gradient-to-br from-white to-indigo-50/70 p-4 sm:p-5"><CountdownTimer compact /></div></div>
          </div>
        </section>
        {false && <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center overflow-hidden rounded-[2.5rem] border border-white/80 bg-[linear-gradient(135deg,rgba(255,255,255,.94),rgba(245,243,255,.78))] p-6 text-center shadow-[0_28px_70px_-42px_rgba(67,56,202,.45)] backdrop-blur-xl sm:p-10 lg:p-12">
          
          {/* Notification Badge */}
          <div className="mb-8 inline-flex cursor-default select-none items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-600 shadow-sm transition-colors hover:bg-indigo-100 animate-fade-in-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            116 學年度升學資訊同步更新中
          </div>

          {/* Main Title */}
          <div className="relative mb-8 grid w-full items-stretch gap-6 lg:grid-cols-[minmax(0,1fr)_26rem] lg:text-left">
            <div className="relative px-3 py-5 text-center lg:px-6 lg:text-left">
              <h1 className="text-5xl font-black leading-[1.02] tracking-tighter text-slate-900 sm:text-6xl md:text-7xl">
                  國中教育會考
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 pb-2">
                      & 志願選填
                  </span>
                  <span className="relative mt-5 inline-flex rounded-full border border-indigo-100 bg-indigo-50 px-5 py-2 text-lg text-indigo-700 shadow-sm sm:text-xl">
                      查詢網址
                      {/* Decorative underline */}
                      <svg className="hidden absolute w-full h-3 md:h-4 -bottom-1 left-0 text-indigo-400 opacity-50" viewBox="0 0 100 10" preserveAspectRatio="none">
                          <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" />
                      </svg>
                  </span>
              </h1>
              <div className="mt-7 flex max-w-3xl flex-col items-center gap-3 lg:items-start lg:text-left">
                <p className="text-base font-medium leading-7 text-slate-600 sm:text-lg">彙整全國各就學區的<span className="mx-1 font-black text-indigo-600">志願選填</span>、<span className="mx-1 font-black text-indigo-600">序位查詢</span>與<span className="mx-1 font-black text-indigo-600">放榜查詢</span>連結。</p>
                <p className="inline-flex items-center gap-2 text-sm font-black text-violet-700"><Sparkles className="h-4 w-4" />快速找到您的考區，掌握升學關鍵時刻</p>
              </div>
              
              {/* Decorative elements behind title */}
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-yellow-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob pointer-events-none"></div>
              <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000 pointer-events-none"></div>
            </div>
            <CountdownTimer compact />
          </div>
          
          {/* Search Box Container */}
          <div className="group relative z-20 mt-8 w-full max-w-3xl">
             <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-[2rem] opacity-30 blur group-hover:opacity-50 transition duration-500"></div>
             <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                  <Search className="h-6 w-6 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-16 pr-6 py-5 bg-white text-slate-800 rounded-[1.7rem] shadow-xl border-0 ring-1 ring-slate-200 focus:ring-2 focus:ring-indigo-500 transition-all text-lg placeholder:text-slate-400 font-medium"
                  placeholder="搜尋區域（如：台北、高雄、花蓮...）"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
             </div>
          </div>
          
        </div>}
      </header>

      {/* Main Content */}
      <main id="main-content" tabIndex={-1} className="relative z-10 mx-auto w-full max-w-7xl flex-1 px-4 pb-24 sm:px-6 lg:px-8">
        
        {/* Important Dates Ticker Card */}
        <div className="bg-white/60 backdrop-blur-md rounded-3xl shadow-sm border border-white/60 p-1.5 mb-16 relative overflow-hidden group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
            <div className="bg-gradient-to-r from-white to-orange-50/50 rounded-2xl border border-orange-100/50 flex flex-col md:flex-row items-center justify-between p-5 md:px-8 gap-6">
                <div className="flex items-center gap-5 w-full md:w-auto">
                    <div className="bg-gradient-to-br from-orange-400 to-red-500 p-3.5 rounded-2xl text-white shadow-lg shadow-orange-500/30 shrink-0">
                        <Calendar className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1.5">
                            <h3 className="font-bold text-slate-800 text-lg">重要日程快訊</h3>
                            <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wide shadow-md shadow-red-500/20">熱門</span>
                        </div>
                        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600 font-medium">
                            <span className="flex items-center gap-1.5 bg-white/60 px-2 py-1 rounded-md border border-white"><Clock className="w-3.5 h-3.5 text-orange-500" /> 個人序位：116/06/18–06/24</span>
                            <span className="flex items-center gap-1.5 bg-white/60 px-2 py-1 rounded-md border border-white"><BookOpen className="w-3.5 h-3.5 text-blue-500" /> 志願選填：116/06/18–06/24</span>
                        </div>
                    </div>
                </div>
                <a
                    href="schedule.html"
                    className="w-full md:w-auto px-6 py-3.5 bg-slate-900 text-white hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-500/30 rounded-xl font-bold transition-all flex items-center justify-center gap-2 group/btn"
                >
                    查看完整時程
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </a>
            </div>
        </div>

        {/* Resources Grid (Bento Style) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <ResourceCard 
                href="https://tyctw.github.io/score/"
                icon={<Share2 className="w-7 h-7" />}
                title="會考序位分享"
                desc="分享你的成績與序位，讓真實資料幫更多人找到適合的志願。"
                fromColor="from-emerald-400"
                toColor="to-teal-500"
                shadowColor="shadow-emerald-500/30"
            />
            <ResourceCard 
                href="https://tyctw.github.io/"
                icon={<BarChart3 className="w-7 h-7" />}
                title="會考落點分析"
                desc="輸入會考成績，快速掌握可能錄取的學校與選填方向。"
                fromColor="from-violet-400"
                toColor="to-purple-500"
                shadowColor="shadow-purple-500/30"
            />
            <ResourceCard 
                href="https://tyctw.github.io/shared/"
                icon={<Users className="w-7 h-7" />}
                title="會考錄取分享"
                desc="查看真實錄取結果與志願序，選填前多一份有依據的參考。"
                fromColor="from-orange-400"
                toColor="to-amber-500"
                shadowColor="shadow-orange-500/30"
            />
        </div>

        {/* Filters */}
        <div className="flex flex-col items-center mb-12 space-y-5">
            <h3 className="text-slate-400 text-xs font-black tracking-[0.25em] bg-white/50 px-4 py-1 rounded-full border border-white">選擇考區</h3>
            <div className="flex w-full flex-nowrap justify-start gap-3 overflow-x-auto px-1 pb-2 sm:justify-center">
            {categories.map((cat) => (
                <button
                key={cat}
                onClick={() => setSelectedCategory(cat as RegionCategory | 'ALL')}
                aria-pressed={selectedCategory === cat}
                className={`shrink-0 px-6 py-3 rounded-2xl text-sm font-black transition-all duration-300 backdrop-blur-sm ${
                    selectedCategory === cat
                    ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/20 scale-105'
                    : 'bg-white/60 text-slate-600 hover:bg-white hover:text-indigo-600 border border-white/60 shadow-sm hover:shadow-md'
                }`}
                >
                {cat === 'ALL' ? '全部' : cat}
                </button>
            ))}
            </div>
        </div>

        {/* Links Grid */}
        <div className="space-y-8">
            <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-3">
                    <div className="w-2 h-8 bg-indigo-500 rounded-full shadow-lg shadow-indigo-500/30"></div>
                    <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                        {selectedCategory === 'ALL' ? '所有區域' : `${selectedCategory}區域`}列表
                    </h2>
                </div>
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider bg-indigo-50 px-4 py-1.5 rounded-full border border-indigo-100">
                    {filteredLinks.length} results
                </span>
            </div>

            {selectedCategory === 'ALL' && (
              <section className="hidden grid gap-3 rounded-[1.75rem] border border-violet-100 bg-violet-50/55 p-3 sm:grid-cols-3 sm:gap-4 sm:p-4" aria-label="選填文章推薦">
                <a href="guide.html" className="group rounded-2xl border border-white bg-white/85 p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><BookOpen className="h-4 w-4" /></span><p className="mt-3 text-[10px] font-black tracking-[0.13em] text-indigo-600">第一次選填？</p><h3 className="mt-1 text-sm font-black text-slate-800">別急著填！先搞懂志願排序</h3><p className="mt-1 text-xs font-medium leading-5 text-slate-500">從準備到送出，避免把最想讀的學校排錯位置。</p><span className="mt-3 inline-flex items-center gap-1 text-xs font-black text-indigo-600">立即看攻略 <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" /></span></a>
                <a href="ranking.html" className="group rounded-2xl border border-white bg-white/85 p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-md"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600"><BarChart3 className="h-4 w-4" /></span><p className="mt-3 text-[10px] font-black tracking-[0.13em] text-violet-600">成績公布後</p><h3 className="mt-1 text-sm font-black text-slate-800">你的序位，能填到哪裡？</h3><p className="mt-1 text-xs font-medium leading-5 text-slate-500">用個人序位判讀落點，把有機會的志願排進清單。</p><span className="mt-3 inline-flex items-center gap-1 text-xs font-black text-violet-600">看懂序位 <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" /></span></a>
                <a href="after-submission.html" className="group rounded-2xl border border-white bg-white/85 p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600"><Calendar className="h-4 w-4" /></span><p className="mt-3 text-[10px] font-black tracking-[0.13em] text-emerald-600">送出還沒結束</p><h3 className="mt-1 text-sm font-black text-slate-800">送出志願後，還有三件事別忘了</h3><p className="mt-1 text-xs font-medium leading-5 text-slate-500">放榜、報到與後續流程一次掌握，避免錯過關鍵日期。</p><span className="mt-3 inline-flex items-center gap-1 text-xs font-black text-emerald-600">查看清單 <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" /></span></a>
              </section>
            )}

            {filteredLinks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredLinks.map((link) => (
                <LinkCard key={link.id} link={link} />
                ))}
            </div>
            ) : (
            <div className="flex flex-col items-center justify-center py-24 bg-white/60 backdrop-blur-md rounded-3xl border border-dashed border-slate-300">
                <div className="bg-slate-100 p-5 rounded-full mb-4">
                    <Search className="w-10 h-10 text-slate-300" />
                </div>
                <h3 className="text-lg font-bold text-slate-800">找不到相關區域</h3>
                <button 
                    onClick={() => {setSearchTerm(''); setSelectedCategory('ALL');}}
                    className="mt-4 text-indigo-600 font-bold hover:underline text-sm"
                >
                    清除搜尋條件
                </button>
            </div>
            )}

            {selectedCategory === 'ALL' && filteredLinks.length > 0 && (
              <section className="grid gap-3 rounded-[1.75rem] border border-violet-100 bg-violet-50/55 p-4 sm:grid-cols-3 sm:gap-4 sm:p-5" aria-label="選填文章推薦">
                <div className="flex flex-col gap-1 px-1 pb-1 sm:col-span-3"><p className="text-xs font-black tracking-[0.14em] text-violet-600">延伸閱讀</p><h3 className="text-xl font-black tracking-tight text-slate-800">選填前後，這三篇先看</h3><p className="text-sm font-medium leading-6 text-slate-500">用幾分鐘掌握排序、序位與送出後的關鍵提醒。</p></div>
                <a href="guide.html" className="group rounded-2xl border border-white bg-white/85 p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><BookOpen className="h-4 w-4" /></span><p className="mt-3 text-[10px] font-black tracking-[0.13em] text-indigo-600">第一次選填？</p><h3 className="mt-1 text-sm font-black text-slate-800">別急著填！先搞懂志願排序</h3><p className="mt-1 text-xs font-medium leading-5 text-slate-500">從準備到送出，避免把最想讀的學校排錯位置。</p><span className="mt-3 inline-flex items-center gap-1 text-xs font-black text-indigo-600">立即看攻略 <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" /></span></a>
                <a href="ranking.html" className="group rounded-2xl border border-white bg-white/85 p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-md"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600"><BarChart3 className="h-4 w-4" /></span><p className="mt-3 text-[10px] font-black tracking-[0.13em] text-violet-600">成績公布後</p><h3 className="mt-1 text-sm font-black text-slate-800">你的序位，能填到哪裡？</h3><p className="mt-1 text-xs font-medium leading-5 text-slate-500">用個人序位判讀落點，把有機會的志願排進清單。</p><span className="mt-3 inline-flex items-center gap-1 text-xs font-black text-violet-600">看懂序位 <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" /></span></a>
                <a href="after-submission.html" className="group rounded-2xl border border-white bg-white/85 p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600"><Calendar className="h-4 w-4" /></span><p className="mt-3 text-[10px] font-black tracking-[0.13em] text-emerald-600">送出還沒結束</p><h3 className="mt-1 text-sm font-black text-slate-800">送出志願後，還有三件事別忘了</h3><p className="mt-1 text-xs font-medium leading-5 text-slate-500">放榜、報到與後續流程一次掌握，避免錯過關鍵日期。</p><span className="mt-3 inline-flex items-center gap-1 text-xs font-black text-emerald-600">查看清單 <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" /></span></a>
              </section>
            )}
        </div>

      </main>

      {/* Footer */}
      <footer className="relative mt-auto overflow-hidden bg-slate-950 text-white">
        <div className="pointer-events-none absolute -left-20 -top-28 h-72 w-72 rounded-full bg-indigo-600/25 blur-3xl" /><div className="pointer-events-none absolute -bottom-36 right-0 h-80 w-80 rounded-full bg-violet-600/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-6 py-7 sm:px-8 sm:py-10 lg:py-11"><div className="grid gap-6 sm:gap-8 lg:grid-cols-[1.25fr_.75fr_.9fr] lg:gap-12">
          <section><div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-400 to-violet-500 shadow-lg shadow-indigo-500/20"><GraduationCap className="h-5 w-5" /></span><div><p className="text-base font-black tracking-tight">全國會考入口網</p><p className="mt-0.5 text-xs font-bold text-indigo-200">升學資訊，從找到正確入口開始</p></div></div><p className="mt-4 hidden max-w-md text-sm font-medium leading-6 text-slate-300 sm:block">彙整國中教育會考各就學區的序位查詢、志願選填與重要日程。</p></section>
          <section><p className="text-xs font-black tracking-[.16em] text-indigo-300">快速導覽</p><nav aria-label="頁尾導覽" className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm font-bold text-slate-300 lg:grid-cols-1"><a href="#main-content" className="transition hover:text-white">各區入口</a><a href="schedule.html" className="transition hover:text-white">重要日程</a><a href="articles.html" className="transition hover:text-white">升學資訊報</a><a href="https://cap.rcpet.edu.tw/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-white">會考官網 <ExternalLink className="h-3.5 w-3.5" /></a></nav></section>
          <section><p className="hidden text-xs font-black tracking-[.16em] text-indigo-300 sm:block">聯絡與提醒</p><a href="mailto:tyctw.analyze@gmail.com" className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm font-bold text-white transition hover:border-indigo-300/40 hover:bg-white/10 sm:mt-4"><Mail className="h-4 w-4 text-indigo-300" />tyctw.analyze@gmail.com</a><p className="mt-4 hidden text-xs font-medium leading-5 text-slate-400 sm:block">資格、名額、比序、日程與作業規定，請以各就學區官方公告為準。</p></section>
        </div><div className="mt-6 flex flex-col gap-1 border-t border-white/10 pt-4 text-xs font-semibold text-slate-500 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:pt-5"><p>© {new Date().getFullYear()} TYCTW 會考落點分析</p><p className="hidden sm:block">教育會考志願選填資訊平台</p></div></div>
      </footer>
    </div>
  );
};

// Sub-components for cleaner code
const menuTones: Record<string, string> = {
  violet: 'bg-violet-50 text-violet-600 group-hover:bg-violet-100',
  emerald: 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100',
  orange: 'bg-orange-50 text-orange-600 group-hover:bg-orange-100',
};

const MenuCard = ({ href, icon, label, tone }: any) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="group rounded-[1.5rem] bg-slate-50 p-4 transition hover:-translate-y-0.5 hover:bg-slate-100">
    <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${menuTones[tone]} transition-transform group-hover:scale-105`}>{React.cloneElement(icon, { className: 'h-5 w-5' })}</span>
    <span className="mt-5 block text-sm font-black text-slate-800">{label}</span>
    <span className="mt-1 flex items-center gap-1 text-xs font-bold text-slate-500">立即前往 <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" /></span>
  </a>
);

const MobileMenuLink = ({ href, icon, label, tone, onClick }: any) => (
  <a href={href} onClick={onClick} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} className="flex min-h-[4.7rem] items-center justify-between rounded-[1.7rem] bg-slate-100 px-5 text-lg font-black text-slate-900 transition hover:bg-indigo-50 hover:text-indigo-700">
    <span>{label}</span>
    <span className={`flex h-12 w-12 items-center justify-center rounded-full ${tone}`}>{React.cloneElement(icon, { className: 'h-5 w-5' })}</span>
  </a>
);

const LegacyResourceCard = ({ href, icon, title, desc, fromColor, toColor, shadowColor }: any) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={`group relative bg-white/80 backdrop-blur-xl p-8 rounded-[2rem] border border-white/60 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)] hover:shadow-2xl hover:${shadowColor} hover:-translate-y-2 transition-all duration-300 flex flex-col h-full overflow-hidden`}>
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${fromColor} ${toColor} rounded-full blur-[40px] opacity-0 group-hover:opacity-20 transition-opacity duration-500 -mr-10 -mt-10`}></div>
      
      <div className={`w-16 h-16 bg-gradient-to-br ${fromColor} ${toColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-lg text-white relative z-10`}>
          {icon}
      </div>
      <h3 className="font-bold text-xl text-slate-800 mb-3 relative z-10">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-1 relative z-10 font-medium">{desc}</p>
      <div className={`flex items-center text-slate-800 text-sm font-black mt-auto relative z-10 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r ${fromColor} ${toColor} transition-all`}>
          立即前往 <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1.5 transition-transform text-current" />
      </div>
  </a>
);

export default App;
