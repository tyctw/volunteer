import React, { useRef, useState } from 'react';
import ReactDOM from 'react-dom/client';
import { BookOpen, CalendarDays, ChevronDown, HelpCircle, Mail, MapPin, Search, X } from 'lucide-react';
import './info.css';

const faqs = [
  { category: '準備與登入', question: '志願選填前，應該先準備什麼？', answer: '先確認個人免試入學相關資料與時程，整理想就讀的學校與科別，再依序查看各就學區網站公布的簡章、名額與超額比序資訊。' },
  { category: '準備與登入', question: '這個網站可以直接幫我完成選填嗎？', answer: '本頁提供資訊入口與使用指引；實際志願選填仍須前往各就學區的官方系統，並依該系統流程完成。' },
  { category: '準備與登入', question: '忘記帳號或密碼怎麼辦？', answer: '請依官方系統登入頁面的說明進行帳號或密碼查詢；若仍無法處理，請洽就讀國中或所屬就學區承辦單位。' },
  { category: '送出與求助', question: '送出志願後還可以修改嗎？', answer: '可否修改與截止時間會依各就學區規定不同。送出前請再次核對志願順序，並以官方公告的時間與規則為準。' },
  { category: '送出與求助', question: '遇到不確定的規則時該問誰？', answer: '優先詢問學校輔導室、註冊組或導師；涉及系統操作與招生日程時，請直接參考官方網站與各就學區公告。' },
  { category: '序位與排序', question: '序位或成績資料可以直接決定志願順序嗎？', answer: '不建議只靠單一數字決定。序位與成績是判讀相對位置的參考，仍應搭配所屬就學區的招生簡章、校科名額、比序規定，以及自己的就讀意願一併思考。' },
  { category: '序位與排序', question: '不同就學區的資料可以互相比較嗎？', answer: '不同就學區的招生規則、學生組成與資料呈現方式可能不同。規劃時請優先使用自己所屬就學區的官方資料，不要把不同地區的數字直接當作同一把尺。' },
  { category: '序位與排序', question: '我和家長對志願順序想法不同，怎麼討論？', answer: '可先把每個校科的課程、交通、費用、未來方向與個人意願寫成清單，再逐項討論。比起只討論校名或分數，這樣更容易找到真正需要確認的問題。' },
  { category: '序位與排序', question: '看到網路上的錄取分享，能直接當成今年的標準嗎？', answer: '分享資料只能作為理解趨勢的參考，不能替代當年度的正式招生資訊。招生名額、比序與志願分布每年都可能不同，請以官方公告為準。' },
  { category: '送出與求助', question: '選填完成後，為什麼還要保存畫面或收據？', answer: '系統提供的完成畫面、志願表或收據可協助確認自己已完成作業，也能在後續詢問時快速說明狀況。實際需保存的資料類型，請依官方系統說明辦理。' },
];

const categories = ['準備與登入', '序位與排序', '送出與求助'];

const steps = [
  ['確認時程', '記下報名、選填、繳交資料與放榜的日期。'],
  ['蒐集資訊', '確認就學區與帳密，查看校科特色、名額、比序與通勤。'],
  ['安排志願', '依就讀意願與條件排出志願，和家長、師長討論。'],
  ['送出前核對', '確認志願順序及所有欄位，再依官方流程送出。'],
];

function InfoPage() {
  const [search, setSearch] = useState('');
  const searchInput = useRef<HTMLInputElement>(null);
  const keywords = search.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = faqs.filter(({ question, answer, category }) =>
    keywords.every(keyword => `${question} ${answer} ${category}`.toLowerCase().includes(keyword)),
  );

  function clearSearch() {
    setSearch('');
    searchInput.current?.focus();
  }

  return (
    <main id="inner-main" className="faq-page" tabIndex={-1}>
      <header className="faq-hero">
        <div>
          <p className="faq-context">國中教育會考・志願選填</p>
          <h1>常見問題</h1>
          <p className="faq-intro">查詢選填準備、帳號登入、志願排序與送出後的注意事項。</p>
        </div>
        <div className="faq-search">
          <label htmlFor="faq-query">搜尋問題</label>
          <div className="faq-search-field">
            <Search size={21} aria-hidden="true" />
            <input
              ref={searchInput}
              id="faq-query"
              type="search"
              placeholder="例如：密碼、序位、修改"
              value={search}
              onChange={event => setSearch(event.target.value)}
              aria-controls="faq-results"
            />
            {search && <button type="button" onClick={clearSearch} aria-label="清除搜尋"><X size={20} aria-hidden="true" /></button>}
          </div>
        </div>
      </header>

      <div className="faq-layout">
        <section id="faq" aria-labelledby="faq-title">
          <div className="faq-list-heading">
            <h2 id="faq-title">{keywords.length ? '搜尋結果' : '依主題查看'}</h2>
            <span role="status">共 {matches.length} 題</span>
          </div>
          <div id="faq-results">
            {categories.map(category => {
              const questions = matches.filter(faq => faq.category === category);
              if (!questions.length) return null;

              return (
                <section className="faq-group" key={category}>
                  <h3>{category}</h3>
                  {questions.map(({ question, answer }) => (
                    <details key={question}>
                      <summary>
                        <span>{question}</span>
                        <ChevronDown size={19} aria-hidden="true" />
                      </summary>
                      <p>{answer}</p>
                    </details>
                  ))}
                </section>
              );
            })}
            {!matches.length && (
              <div className="faq-empty">
                <p>找不到符合的問題。試試較短的關鍵字，例如「序位」或「密碼」。</p>
                <button type="button" onClick={clearSearch}>查看全部問題</button>
              </div>
            )}
          </div>
        </section>

        <aside className="faq-sidebar" aria-label="選填步驟與相關入口">
          <section className="faq-resources">
            <h2>選填相關入口</h2>
            <div>
              <a href="./#main-content"><MapPin size={19} aria-hidden="true" />各就學區官方入口</a>
              <a href="schedule.html"><CalendarDays size={19} aria-hidden="true" />重要日程</a>
              <a href="guide.html"><BookOpen size={19} aria-hidden="true" />完整選填指南</a>
            </div>
          </section>
          <section className="faq-checklist">
            <h2>選填前檢查清單</h2>
            <ol>
              {steps.map(([title, description]) => (
                <li key={title}><strong>{title}</strong><p>{description}</p></li>
              ))}
            </ol>
            <p className="faq-account-note">請妥善保管帳號與密碼。</p>
          </section>
        </aside>
      </div>

      <section className="faq-help" aria-labelledby="faq-help-title">
        <HelpCircle size={26} aria-hidden="true" />
        <div>
          <h2 id="faq-help-title">還有其他問題？</h2>
          <p>選填規則可詢問學校輔導室、註冊組或導師。系統與時程以各區官方公告為準。</p>
          <div className="faq-help-actions">
            <a href="https://cap.rcpet.edu.tw/" target="_blank" rel="noopener noreferrer">會考官網（另開分頁）</a>
            <a href="mailto:tyctw.analyze@gmail.com"><Mail size={17} aria-hidden="true" />聯絡本站</a>
          </div>
        </div>
      </section>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><InfoPage /></React.StrictMode>);
