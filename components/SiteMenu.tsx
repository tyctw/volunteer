import React from 'react';
import { BookOpen, CalendarDays, ExternalLink, HelpCircle, MapPin, Menu, Share2, Users } from 'lucide-react';
import { Modal } from './Modal';
import './site-menu.css';

const pages = [
  { href: '#main-content', title: '各區升學入口', description: '找你的就學區', icon: MapPin, tone: 'yellow' },
  { href: 'schedule.html', title: '重要日程', description: '查會考與放榜日期', icon: CalendarDays, tone: 'blue' },
  { href: 'articles.html', title: '選填攻略', description: '從準備到送出志願', icon: BookOpen, tone: 'green' },
  { href: 'info.html', title: '常見問題', description: '帳密、排序與送出', icon: HelpCircle, tone: 'pink' },
];

type SiteMenuProps = {
  onClose: () => void;
  onShare: () => void;
  onParticipate: () => void;
};

export function SiteMenu({ onClose, onShare, onParticipate }: SiteMenuProps) {
  return (
    <Modal id="resource-menu" title="網站選單" icon={<Menu />} variant="menu" onClose={onClose}>
      <nav aria-labelledby="menu-pages-title">
        <h3 id="menu-pages-title" className="site-menu-heading">升學導覽</h3>
        <ul className="site-menu-grid">
          {pages.map(({ href, title, description, icon: Icon, tone }) => (
            <li key={href}>
              <a className={`site-menu-card site-menu-card--${tone}`} href={href} onClick={onClose}>
                <span className="site-menu-card-icon"><Icon size={19} aria-hidden="true" /></span>
                <strong>{title}</strong>
                <small>{description}</small>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <section className="site-menu-tools" aria-labelledby="menu-tools-title">
        <h3 id="menu-tools-title" className="site-menu-heading">分享與資源</h3>
        <div className="site-menu-actions">
          <button type="button" onClick={onShare}><Share2 size={18} aria-hidden="true" />分享網站</button>
          <button type="button" onClick={onParticipate}><Users size={18} aria-hidden="true" />參與資料分享</button>
        </div>
        <a className="site-menu-official" href="https://cap.rcpet.edu.tw/" target="_blank" rel="noopener noreferrer" onClick={onClose}>
          <ExternalLink size={16} aria-hidden="true" />
          會考官方網站 <small>另開分頁</small>
        </a>
      </section>
    </Modal>
  );
}
