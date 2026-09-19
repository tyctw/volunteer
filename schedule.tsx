import React from 'react';
import ReactDOM from 'react-dom/client';
import { ArrowLeft, CalendarDays, ExternalLink, GraduationCap } from 'lucide-react';

type Event = { date: string; weekday: string; items: string[]; highlight?: boolean };
type Month = { name: string; events: Event[] };

const months: Month[] = [
  { name: '2 月', events: [
    { date: '11', weekday: '四', items: ['身心障礙學生適性輔導安置報名（臺北市、新北市、桃園市、臺中市及高雄市除外）'] },
    { date: '18–3/3', weekday: '四至三', items: ['科學班甄選入學報名'] },
    { date: '22–3/8', weekday: '一至一', items: ['藝才班甄選入學（音樂班、美術班、舞蹈班及戲劇班）術科測驗報名'] },
  ]},
  { name: '3 月', events: [
    { date: '2', weekday: '二', items: ['建教合作班報名開始日'] }, { date: '4–6', weekday: '四至六', items: ['國中教育會考報名'] },
    { date: '8', weekday: '一', items: ['進修部辦理非應屆畢業生免試入學報名開始日', '特色招生專業群科甄選入學報名'] },
    { date: '13', weekday: '六', items: ['科學班甄選入學科學能力檢定'], highlight: true },
  ]},
  { name: '4 月', events: [
    { date: '1', weekday: '二', items: ['身心障礙學生適性輔導安置結果公告（臺北市、新北市、桃園市、臺中市及高雄市除外）'] },
    { date: '4–6', weekday: '四至六', items: ['國中教育會考准考證寄發', '藝才班甄選入學（音樂班、美術班、舞蹈班及戲劇班）分發報名'] },
    { date: '6', weekday: '日', items: ['運動績優生（甄試）術科檢定'] },
    { date: '8–12', weekday: '四至一', items: ['進修部辦理非應屆畢業生免試入學報名', '特色招生專業群科甄選入學報名'] },
    { date: '9', weekday: '五', items: ['寄發國中教育會考准考證', '科學班甄選入學報到後聲明放棄錄取資格'] },
    { date: '10–11', weekday: '六至日', items: ['身心障礙學生適性輔導安置高級中等學校集中式特殊教育班能力評估', '特色招生專業群科甄選入學術科測驗'] },
    { date: '12–5/3', weekday: '一至一', items: ['運動績優生（甄審、甄試）報名'] }, { date: '17–18', weekday: '六至日', items: ['藝才班甄選入學（美術班、戲劇班）術科測驗'] },
    { date: '22–29', weekday: '四至四', items: ['免試入學變更就學區申請'] }, { date: '27–5/3', weekday: '二至一', items: ['五專完全免試入學報名'] },
  ]},
  { name: '5 月', events: [
    { date: '4', weekday: '二', items: ['藝才班甄選入學術科測驗成績公告', '學習區完全免試入學報名'] }, { date: '13', weekday: '四', items: ['學習區完全免試入學放榜', '五專完全免試入學放榜'] },
    { date: '15–16', weekday: '六至日', items: ['國中教育會考'], highlight: true },
    { date: '17–21', weekday: '一至五', items: ['各就學區辦理優先免試入學開始日', '特色招生專業群科甄選入學術科測驗成績公告', '免試入學變更就學區審查結果通知截止日', '體育班甄選入學術科測驗報名', '運動績優生（獨招）術科測驗報名', '五專優先免試入學報名'] },
    { date: '20–21', weekday: '四至五', items: ['技優甄審入學報名', '實用技能學程報名'] }, { date: '22', weekday: '六', items: ['體育班甄選入學術科測驗', '運動績優生（獨招）術科測驗'], highlight: true },
    { date: '24', weekday: '一', items: ['體育班甄選入學放榜', '運動績優生（獨招）放榜'] }, { date: '27–6/4', weekday: '四至五', items: ['各校直升入學報名'] },
  ]},
  { name: '6 月', events: [
    { date: '4', weekday: '五', items: ['寄發國中教育會考成績通知單', '藝才班甄選入學分發報名'] },
    { date: '11', weekday: '五', items: ['技優甄審入學放榜', '特色招生專業群科甄選入學放榜', '實用技能學程放榜', '各校直升入學、五專優先免試入學、五專完全免試入學報到截止日'] },
    { date: '14–15', weekday: '一至二', items: ['學習區完全免試、技優甄審、特色招生專業群科甄選、實用技能學程報到及放棄錄取資格'] },
    { date: '16–18', weekday: '三至五', items: ['特色招生考試分發入學學科測驗報名'] },
    { date: '18–24', weekday: '五至四', items: ['五專聯合免試入學報名', '各就學區免試入學公告實際招生名額', '各就學區免試入學開放個人序位查詢及志願選填'], highlight: true },
    { date: '20', weekday: '日', items: ['特色招生考試分發入學學科測驗'] }, { date: '21–25', weekday: '一至五', items: ['特色招生考試分發入學學科測驗分數查詢', '藝才班甄選入學分發志願選填', '運動績優生放榜'] },
    { date: '24', weekday: '四', items: ['各就學區個人序位查詢、免試入學及特色招生考試分發入學志願選填截止日'] }, { date: '29', weekday: '二', items: ['各就學區高級中等學校免試入學、特色招生考試分發入學報名截止日'] },
  ]},
  { name: '7 月', events: [
    { date: '6', weekday: '二', items: ['各就學區免試入學及特色招生考試分發入學放榜', '藝才班甄選入學分發放榜'] }, { date: '7', weekday: '三', items: ['藝才班甄選入學報到', '五專聯合免試入學現場登記分發報到', '特色招生專業群科甄選入學簡章公告截止日'] },
    { date: '8', weekday: '四', items: ['各就學區免試入學及特色招生考試分發入學報到', '體育班、運動績優生報到', '建教合作班報到截止日', '藝才班甄選入學報到後聲明放棄錄取資格'] },
    { date: '12', weekday: '一', items: ['各就學區免試入學及特色招生考試分發入學、五專聯合免試入學、體育班及運動績優生報到後聲明放棄錄取資格'] }, { date: '27', weekday: '二', items: ['各就學區高級中等學校免試入學續招學校簡章公告截止日'] },
  ]},
];

function SchedulePage() {
  return <div className="min-h-screen bg-[#f7f8fc] text-slate-800"><nav className="sticky top-0 z-20 px-4 pt-4"><div className="mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl border border-white bg-white/90 px-5 shadow-sm backdrop-blur-xl"><a href="./" className="flex items-center gap-3 font-black"><span className="rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 p-2 text-white"><GraduationCap className="h-5 w-5" /></span><span>全國會考入口網</span></a><a href="./" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-bold text-slate-600 hover:bg-indigo-50 hover:text-indigo-700"><ArrowLeft className="h-4 w-4" />回首頁</a></div></nav><main className="mx-auto max-w-7xl px-4 pb-20 pt-10 sm:px-6"><header className="rounded-[2rem] bg-slate-900 px-7 py-10 text-white shadow-xl sm:px-12"><p className="text-sm font-black tracking-[.18em] text-indigo-300">116 學年度｜完整公告</p><h1 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">國中教育會考及適性入學重要日程表</h1><p className="mt-5 max-w-3xl text-sm font-medium leading-7 text-slate-300">依教育部公告整理 2 月至 7 月各項辦理事項，涵蓋國中教育會考、免試入學、特色招生、技優甄審、五專及體育班等流程。</p></header><div className="mt-10 space-y-8">{months.map(month => <section key={month.name} className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm"><div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50 px-6 py-5"><CalendarDays className="h-5 w-5 text-indigo-600" /><h2 className="text-2xl font-black text-slate-900">{month.name}</h2><span className="text-xs font-bold text-slate-400">{month.events.length} 項日程</span></div><div className="divide-y divide-slate-100">{month.events.map((event, i) => <article key={i} className={`grid gap-4 px-5 py-5 sm:grid-cols-[9rem_1fr] sm:px-7 ${event.highlight ? 'bg-indigo-50/60' : ''}`}><div><time className="text-lg font-black text-slate-900">{event.date}</time><p className="mt-1 text-xs font-bold text-slate-400">星期{event.weekday}</p></div><ol className="space-y-2 text-sm font-medium leading-6 text-slate-700">{event.items.map((item, j) => <li key={j} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />{item}</li>)}</ol></article>)}</div></section>)}</div><section className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm leading-7 text-slate-700"><p className="font-black text-amber-800">備註</p><ol className="mt-2 list-decimal space-y-1 pl-5"><li>有關各入學管道詳細日程，以各區招生簡章內容為準，請詳閱簡章。</li><li>身心障礙學生適性輔導安置日程，以公告之招生簡章為準。</li><li>各單獨招生入學相關資訊，請參閱各單獨招生公告簡章。</li></ol><a href="https://cap.rcpet.edu.tw/" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 font-black text-indigo-700 hover:underline">前往國中教育會考官網 <ExternalLink className="h-4 w-4" /></a></section></main></div>;
}

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><SchedulePage /></React.StrictMode>);
