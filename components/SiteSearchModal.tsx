import React, { useMemo, useState } from 'react';
import { BookOpen, Calendar, FileText, MapPin, Search } from 'lucide-react';
import { Modal } from './Modal';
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
  const results = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    const areas = PORTAL_DATA.map(link => ({ title: `${link.name}｜就學區入口`, description: `包含區域：${link.name}。提供 ${link.tags.join('、')}。`, href: link.url, icon: MapPin, type: '就學區', external: true, searchText: `${link.name} ${link.category} ${link.description} ${link.tags.join(' ')}` }));
    const allItems = [...pages.map(item => ({ ...item, external: false, searchText: `${item.title} ${item.description} ${item.type}` })), ...areas];
    return keyword ? allItems.filter(item => item.searchText.toLowerCase().includes(keyword)) : allItems.slice(0, 7);
  }, [query]);

  if (!isOpen) return null;
  return (
    <Modal title="搜尋全站" icon={<Search />} onClose={onClose} variant="wide">
      <label className="comic-modal-search" htmlFor="site-search">
        <Search size={20} aria-hidden="true" />
        <input
          data-modal-focus
          id="site-search"
          type="search"
          aria-label="搜尋考區、文章或日程"
          placeholder="搜尋考區、文章或日程"
          value={query}
          onChange={event => setQuery(event.target.value)}
        />
      </label>
      <p className="comic-modal-caption" role="status">{query.trim() ? `搜尋結果 ${results.length} 筆` : '快速前往'}</p>
      {results.length ? (
        <div className="comic-modal-list">
          {results.map(({ href, title, description, icon: Icon, external, type }) => (
            <a key={title} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} onClick={onClose}>
              <Icon size={20} aria-hidden="true" />
              <span><strong>{title}</strong><small>{description}</small></span>
              <span className="comic-modal-tag">{type}</span>
            </a>
          ))}
        </div>
      ) : <p className="comic-modal-note">找不到符合的內容。請試試考區名稱或「志願選填」。</p>}
    </Modal>
  );
};
