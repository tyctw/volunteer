import React from 'react';
import ReactDOM from 'react-dom/client';
import { CalendarDays, FileText } from 'lucide-react';
import './schedule.css';

type Event = { date: string; items: string[]; highlight?: boolean };
type Month = { number: number; events: Event[] };

const months: Month[] = [
  { number: 2, events: [
    { date: '11', items: ['身心障礙學生適性輔導安置報名（臺北市、新北市、桃園市、臺中市及高雄市除外）'] },
    { date: '18–3/3', items: ['科學班甄選入學報名'] },
    { date: '22–3/8', items: ['藝才班甄選入學（音樂班、美術班、舞蹈班及戲劇班）術科測驗報名'] },
  ]},
  { number: 3, events: [
    { date: '2', items: ['建教合作班報名開始日'] }, { date: '4–6', items: ['國中教育會考報名'] },
    { date: '8', items: ['進修部辦理非應屆畢業生免試入學報名開始日', '特色招生專業群科甄選入學報名'] },
    { date: '13', items: ['科學班甄選入學科學能力檢定'], highlight: true },
  ]},
  { number: 4, events: [
    { date: '1', items: ['身心障礙學生適性輔導安置結果公告（臺北市、新北市、桃園市、臺中市及高雄市除外）'] },
    { date: '4–6', items: ['國中教育會考准考證寄發', '藝才班甄選入學（音樂班、美術班、舞蹈班及戲劇班）分發報名'] },
    { date: '6', items: ['運動績優生（甄試）術科檢定'] },
    { date: '8–12', items: ['進修部辦理非應屆畢業生免試入學報名', '特色招生專業群科甄選入學報名'] },
    { date: '9', items: ['寄發國中教育會考准考證', '科學班甄選入學報到後聲明放棄錄取資格'] },
    { date: '10–11', items: ['身心障礙學生適性輔導安置高級中等學校集中式特殊教育班能力評估', '特色招生專業群科甄選入學術科測驗'] },
    { date: '12–5/3', items: ['運動績優生（甄審、甄試）報名'] }, { date: '17–18', items: ['藝才班甄選入學（美術班、戲劇班）術科測驗'] },
    { date: '22–29', items: ['免試入學變更就學區申請'] }, { date: '27–5/3', items: ['五專完全免試入學報名'] },
  ]},
  { number: 5, events: [
    { date: '4', items: ['藝才班甄選入學術科測驗成績公告', '學習區完全免試入學報名'] }, { date: '13', items: ['學習區完全免試入學放榜', '五專完全免試入學放榜'] },
    { date: '15–16', items: ['國中教育會考'], highlight: true },
    { date: '17–21', items: ['各就學區辦理優先免試入學開始日', '特色招生專業群科甄選入學術科測驗成績公告', '免試入學變更就學區審查結果通知截止日', '體育班甄選入學術科測驗報名', '運動績優生（獨招）術科測驗報名', '五專優先免試入學報名'] },
    { date: '20–21', items: ['技優甄審入學報名', '實用技能學程報名'] }, { date: '22', items: ['體育班甄選入學術科測驗', '運動績優生（獨招）術科測驗'], highlight: true },
    { date: '24', items: ['體育班甄選入學放榜', '運動績優生（獨招）放榜'] }, { date: '27–6/4', items: ['各校直升入學報名'] },
  ]},
  { number: 6, events: [
    { date: '4', items: ['寄發國中教育會考成績通知單', '藝才班甄選入學分發報名'] },
    { date: '11', items: ['技優甄審入學放榜', '特色招生專業群科甄選入學放榜', '實用技能學程放榜', '各校直升入學、五專優先免試入學、五專完全免試入學報到截止日'] },
    { date: '14–15', items: ['學習區完全免試、技優甄審、特色招生專業群科甄選、實用技能學程報到及放棄錄取資格'] },
    { date: '16–18', items: ['特色招生考試分發入學學科測驗報名'] },
    { date: '18–24', items: ['五專聯合免試入學報名', '各就學區免試入學公告實際招生名額', '各就學區免試入學開放個人序位查詢及志願選填'], highlight: true },
    { date: '20', items: ['特色招生考試分發入學學科測驗'] }, { date: '21–25', items: ['特色招生考試分發入學學科測驗分數查詢', '藝才班甄選入學分發志願選填', '運動績優生放榜'] },
    { date: '24', items: ['各就學區個人序位查詢、免試入學及特色招生考試分發入學志願選填截止日'] }, { date: '29', items: ['各就學區高級中等學校免試入學、特色招生考試分發入學報名截止日'] },
  ]},
  { number: 7, events: [
    { date: '6', items: ['各就學區免試入學及特色招生考試分發入學放榜', '藝才班甄選入學分發放榜'] }, { date: '7', items: ['藝才班甄選入學報到', '五專聯合免試入學現場登記分發報到', '特色招生專業群科甄選入學簡章公告截止日'] },
    { date: '8', items: ['各就學區免試入學及特色招生考試分發入學報到', '體育班、運動績優生報到', '建教合作班報到截止日', '藝才班甄選入學報到後聲明放棄錄取資格'] },
    { date: '12', items: ['各就學區免試入學及特色招生考試分發入學、五專聯合免試入學、體育班及運動績優生報到後聲明放棄錄取資格'] }, { date: '27', items: ['各就學區高級中等學校免試入學續招學校簡章公告截止日'] },
  ]},
];

const rocSchoolYear = 116;
const weekdays = ['日', '一', '二', '三', '四', '五', '六'];

function formatWeekdays(month: number, date: string) {
  const [start, end] = date.split('–');
  const weekday = (day: string, eventMonth: number) =>
    weekdays[new Date(Date.UTC(rocSchoolYear + 1911, eventMonth - 1, Number(day))).getUTCDay()];

  const first = weekday(start, month);
  if (!end) return `星期${first}`;

  const [endMonth, endDay] = end.includes('/') ? end.split('/').map(Number) : [month, Number(end)];
  return `星期${first}至星期${weekday(String(endDay), endMonth)}`;
}

const highlights = [
  { month: 5, day: '15–16', label: '國中教育會考' },
  { month: 6, day: '4', label: '寄發會考成績通知單' },
  { month: 6, day: '18–24', label: '序位查詢與志願選填' },
  { month: 7, day: '6', label: '免試入學放榜' },
];

const officialPdf = './116學年度國中教育會考及全國高級中等學校與專科學校五年制適性入學重要日程表.pdf';

function SchedulePage() {
  return (
    <main id="inner-main" className="schedule-page" tabIndex={-1}>
      <header className="schedule-hero">
        <p className="schedule-edition">{rocSchoolYear} 學年度</p>
        <h1>會考與入學重要日程</h1>
        <p>查閱 2 至 7 月的會考、免試入學、特色招生與五專等作業日期。</p>
        <a className="schedule-button" href={officialPdf} target="_blank" rel="noopener noreferrer">
          <FileText size={18} aria-hidden="true" />查看日程表 PDF（另開分頁）
        </a>
      </header>

      <section className="schedule-highlights" aria-labelledby="highlights-title">
        <h2 id="highlights-title">會考與免試入學重點</h2>
        <ul>
          {highlights.map(({ month, day, label }) => (
            <li key={label}>
              <a href={`#event-${month}-${day}`}>
                <span className="schedule-date">{month}/{day}</span>
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <nav className="schedule-month-nav" id="schedule-months" aria-label="跳至月份">
        <p>跳至月份</p>
        <div>
          {months.map(({ number }) => <a key={number} href={`#month-${number}`}>{number} 月</a>)}
        </div>
      </nav>

      <div className="schedule-timeline">
        {months.map(({ number, events }) => (
          <section className="schedule-month" key={number} id={`month-${number}`} aria-labelledby={`month-title-${number}`} tabIndex={-1}>
            <header>
              <CalendarDays size={22} aria-hidden="true" />
              <h2 id={`month-title-${number}`}>{number} 月</h2>
              <a href="#schedule-months">月份索引</a>
            </header>
            <ol className="schedule-events">
              {events.map(event => (
                <li
                  className={event.highlight ? 'schedule-event is-highlight' : 'schedule-event'}
                  id={`event-${number}-${event.date}`}
                  key={event.date}
                  tabIndex={-1}
                >
                  <div className="schedule-event-date">
                    <span className="schedule-date">{event.date.includes('/') ? number + '/' + event.date : event.date + ' 日'}</span>
                    <span>{formatWeekdays(number, event.date)}</span>
                  </div>
                  <ul>
                    {event.items.map(item => <li key={item}>{item}</li>)}
                  </ul>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>

      <section className="schedule-note" aria-labelledby="schedule-note-title">
        <h2 id="schedule-note-title">查閱提醒</h2>
        <ul>
          <li>各入學管道的詳細日程，請以各區招生簡章為準。</li>
          <li>身心障礙學生適性輔導安置及各單獨招生，以各自公告的簡章為準。</li>
        </ul>
        <a href="https://cap.rcpet.edu.tw/" target="_blank" rel="noopener noreferrer">國中教育會考官網（另開分頁）</a>
      </section>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><SchedulePage /></React.StrictMode>);
