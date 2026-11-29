import React from 'react';
import { BookOpen } from 'lucide-react';
import { Modal } from './Modal';

export function InfoModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;

  const faqs = [
    {
      q: "序位區間是什麼？",
      a: "「個人序位區間」是將該就學區所有參加免試入學學生的超額比序積分（含會考成績、多元學習表現等）由高至低排列後，計算出學生所在的排名百分比區間（例如：0.3%~1%）。這能幫助學生預估自己的落點位置。"
    },
    {
      q: "志願序重要嗎？",
      a: "非常重要！大多數就學區（如基北、中投、高雄）都有「志願序積分」，填在越前面的志願積分越高。建議將「最想讀且有機會」的學校填在前面，並務必填寫「保險志願」以免落榜。"
    },
    {
      q: "忘記帳號密碼怎麼辦？",
      a: "請立即洽詢您就讀國中的「註冊組」或「教務處」協助重置密碼。若為個別報名學生，請聯繫該區免試入學委員會。"
    },
    {
      q: "可以跨區報名嗎？",
      a: "若您因搬家、戶籍遷徙等因素需變更就學區，必須在規定時間內向原就讀國中提出申請，經審核通過後才能跨區參加免試入學。"
    },
    {
      q: "五專可以一起報名嗎？",
      a: "可以。高中職免試入學與五專優先免試入學是分開的管道，可以同時報名，但報到時只能擇一報到。"
    }
  ];

  return (
    <Modal title="使用說明與常見問題" icon={<BookOpen />} onClose={onClose} variant="wide">
      <div className="comic-modal-faq">
        {faqs.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </div>
      <p>實際日程與規定，請以官方公告及各區簡章為準。</p>
      <div className="comic-modal-actions">
        <a className="comic-modal-button primary" href="info.html">查看完整常見問題</a>
        <a className="comic-modal-button" href="https://cap.rcpet.edu.tw/" target="_blank" rel="noopener noreferrer">會考官網</a>
      </div>
    </Modal>
  );
}
