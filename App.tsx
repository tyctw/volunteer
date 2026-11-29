import React, { lazy, Suspense, useMemo, useState } from 'react';
import { Search, GraduationCap, Menu, Share2, MapPin, CalendarDays, BookOpen, Mail, ExternalLink } from 'lucide-react';
import { PORTAL_DATA } from './constants';
import { RegionCategory } from './types';
import { Modal } from './components/Modal';
import { LinkCard } from './components/LinkCard';
import { CountdownTimer } from './components/CountdownTimer';
import { ResourceCard } from './components/ResourceCard';
import './styles.css';

const ShareModal = lazy(() => import('./components/ShareModal').then(m => ({ default: m.ShareModal })));
const PromotionModal = lazy(() => import('./components/PromotionModal').then(m => ({ default: m.PromotionModal })));
const SiteSearchModal = lazy(() => import('./components/SiteSearchModal').then(m => ({ default: m.SiteSearchModal })));

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<RegionCategory | 'ALL'>('ALL');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isPromoOpen, setIsPromoOpen] = useState(false);
  const filtered = useMemo(() => PORTAL_DATA.filter(link =>
    (selectedCategory === 'ALL' || link.category === selectedCategory) &&
    `${link.name} ${link.description} ${link.tags.join(' ')}`.includes(searchTerm.trim())
  ), [searchTerm, selectedCategory]);
  const reset = () => { setSearchTerm(''); setSelectedCategory('ALL'); };
  return <div className="portal">
    <a className="skip-link" href="#main-content">跳至主要內容</a>
    <header className="portal-header" id="top">
      <nav className="header-nav" aria-label="主要導覽">
        <a className="brand" href="#top">
          <span className="brand-icon"><GraduationCap size={24} strokeWidth={2.5} /></span>
          <span>全國會考入口網</span>
        </a>
        <div className="header-links">
          <a href="#main-content">各區入口</a>
          <a href="schedule.html">重要日程</a>
          <a href="articles.html">選填攻略</a>
        </div>
        <div className="header-controls">
          <button className="header-control" onClick={() => setIsSearchOpen(true)} aria-label="搜尋全站">
            <Search size={20} /><span>搜尋</span>
          </button>
          <button className="header-control orange" onClick={() => setIsDrawerOpen(true)} aria-label="開啟選單" aria-expanded={isDrawerOpen} aria-controls={isDrawerOpen ? 'resource-menu' : undefined}>
            <Menu size={22} />
          </button>
        </div>
      </nav>

      <div className="header-stage">
        <div className="header-intro">
          <p className="header-edition">116 學年度</p>
          <h1><span>國中教育會考</span><span>志願選填入口</span></h1>
          <p className="header-description">查詢各就學區的會考序位、志願選填與放榜資訊。</p>
          <div className="header-actions">
            <a href="#main-content" className="comic-button yellow"><MapPin size={21} />我要找考區</a>
            <a href="guide.html" className="header-guide"><BookOpen size={19} />初次選填指南</a>
          </div>
        </div>
        <aside className="countdown-board" aria-label="會考倒數">
          <CountdownTimer compact />
          <a href="schedule.html"><CalendarDays size={17} />查看完整日程</a>
        </aside>
      </div>
    </header>
    <main id="main-content" tabIndex={-1} className="main-content">
      <section className="region-section" aria-labelledby="region-title">
        <div className="section-heading"><div><span className="eyebrow">FIND YOUR NEXT STOP</span><h2 id="region-title">選你的考區，<span>開始吧！</span></h2><p>找到所屬就學區，前往官方系統查詢與選填。</p></div><span className="region-stamp">全國 <strong>{PORTAL_DATA.length}</strong> 就學區</span></div>
        <div className="filter-toolbar">
          <label className="region-search">
            <Search size={19} />
            <input type="search" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="輸入考區或關鍵字" aria-label="搜尋考區" />
          </label>
          <div className="category-tabs" role="group" aria-label="篩選就學區">
            {(['ALL', ...Object.values(RegionCategory)] as const).map(category => (
              <button
                key={category}
                className={selectedCategory === category ? 'active' : ''}
                onClick={() => setSelectedCategory(category)}
                aria-pressed={selectedCategory === category}
              >
                {category === 'ALL' ? '全部考區' : category}
              </button>
            ))}
          </div>
        </div>
        <div className="results-heading"><span><MapPin size={16} />{selectedCategory === 'ALL' ? '全國就學區' : `${selectedCategory}就學區`}</span><span aria-live="polite">共 {filtered.length} 個入口</span></div>
        {filtered.length ? <div className="region-grid">{filtered.map(link => <LinkCard key={link.id} link={link} />)}</div> : <div className="empty-state"><Search size={36} /><h3>找不到相關考區</h3><p>換個關鍵字，或查看全部考區。</p><button className="comic-button yellow" onClick={reset}>清除搜尋條件</button></div>}
        <p className="official-note"><ExternalLink size={16} />各區連結將開啟官方網站，實際作業時間與規定請依官方公告。</p>
      </section>
      <section className="tool-section" aria-labelledby="tools-title"><div className="section-heading"><div><span className="eyebrow">A LITTLE HELP ALONG THE WAY</span><h2 id="tools-title">升學路上，<span>幫你一把。</span></h2><p>多一點參考，讓每個選擇更有方向。</p></div><span className="doodle-star" aria-hidden="true">✳</span></div><div className="tools-grid"><ResourceCard href="https://tyctw.github.io/score/" icon={<Share2 />} title="會考序位分享" desc="分享你的成績與序位，讓真實資料幫更多人找到適合的志願。" fromColor="mint" toColor="" /><ResourceCard href="https://tyctw.github.io/" icon={<GraduationCap />} title="會考落點分析" desc="用數據輔助規劃，探索適合自己的學校與未來方向。" fromColor="yellow" toColor="" /><ResourceCard href="https://tyctw.github.io/shared/" icon={<BookOpen />} title="會考錄取分享" desc="看看學長姐的真實錄取經驗，為自己的選填多添一份參考。" fromColor="pink" toColor="" /></div></section>
      <section className="reading-section" aria-labelledby="reading-title"><div><span className="eyebrow">選填前，先做一點功課</span><h2 id="reading-title">不慌張，<br />我們陪你一步一步來。</h2><a href="articles.html" className="comic-button yellow">閱讀全部攻略 <BookOpen size={18} /></a></div><div className="reading-links"><a href="guide.html"><span className="reading-icon"><BookOpen /></span><span><small>第一次志願選填</small><h3>先搞懂流程，再排好志願</h3><p>從準備資料到確認送出，掌握每個環節。</p></span></a><a href="ranking.html"><span className="reading-icon"><GraduationCap /></span><span><small>成績公布後</small><h3>看懂你的序位，找到可能性</h3><p>理解序位與落點，建立自己的志願清單。</p></span></a><a href="after-submission.html"><span className="reading-icon"><CalendarDays /></span><span><small>送出還沒結束</small><h3>放榜、報到，三件事別忘了</h3><p>保存紀錄並留意日程，安心走完最後一哩路。</p></span></a></div></section>
    </main>
    <footer className="site-footer"><div className="footer-top"><a className="brand" href="#top"><span className="brand-icon"><GraduationCap /></span><span>全國會考入口網<small>下一站，遇見更好的自己。</small></span></a><div><a href="schedule.html">重要日程</a><a href="info.html">常見問題</a><button onClick={() => setIsPromoOpen(true)}>參與分享</button><button onClick={() => setIsShareOpen(true)}>分享網站</button></div></div><div className="footer-bottom"><p>© {new Date().getFullYear()} TYCTW 會考落點分析</p><a href="mailto:tyctw.analyze@gmail.com"><Mail size={16} />tyctw.analyze@gmail.com</a><p>升學資格與作業規定，請以各區官方公告為準。</p></div></footer>
    <button className="floating-share icon-button yellow" onClick={() => setIsShareOpen(true)} aria-label="分享網站"><Share2 size={22} /></button>
    {isDrawerOpen && (
      <Modal id="resource-menu" title="網站選單" icon={<Menu />} variant="menu" onClose={() => setIsDrawerOpen(false)}>
        <nav className="comic-modal-list" aria-label="資源選單">
          <a href="#main-content" onClick={() => setIsDrawerOpen(false)}><MapPin size={20} />各區升學入口</a>
          <a href="schedule.html"><CalendarDays size={20} />重要日程</a>
          <a href="articles.html"><BookOpen size={20} />選填攻略</a>
          <a href="info.html"><BookOpen size={20} />常見問題</a>
          <a href="https://cap.rcpet.edu.tw/" target="_blank" rel="noopener noreferrer"><ExternalLink size={20} />會考官方網站</a>
          <button type="button" onClick={() => { setIsDrawerOpen(false); setIsPromoOpen(true); }}>一起參與資料分享</button>
          <button type="button" onClick={() => { setIsDrawerOpen(false); setIsShareOpen(true); }}><Share2 size={20} />分享網站</button>
        </nav>
      </Modal>
    )}
    <Suspense fallback={null}>{isShareOpen && <ShareModal isOpen onClose={() => setIsShareOpen(false)} />}{isSearchOpen && <SiteSearchModal isOpen onClose={() => setIsSearchOpen(false)} />}{isPromoOpen && <PromotionModal isOpen onClose={() => setIsPromoOpen(false)} />}</Suspense>
  </div>;
};
export default App;
