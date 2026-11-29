import React from 'react';
import { CalendarDays } from 'lucide-react';
import { Modal } from './Modal';

export function ScheduleModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;

  const scheduleItems = [
    { event: '國中教育會考報名', date: '115/03/05(四) ~ 115/03/07(六)', icon: 'edit' },
    { event: '國中教育會考寄發准考證', date: '115/04/10(五)', icon: 'mail' },
    { event: '國中教育會考日期', date: '115/05/16(六) ~ 115/05/17(日)', icon: 'pen', highlight: true },
    { event: '國中教育會考成績公布', date: '115/06/05(五)', icon: 'award' },
    { event: '個人序位區間公告/查詢', date: '115/06/18(四)', icon: 'bar-chart' },
    { event: '就學區免試入學志願選填', date: '115/06/18(四) - 115/06/25(四)', icon: 'list', highlight: true },
    { event: '就學區免試入學放榜', date: '115/07/07(二)', icon: 'check-circle' },
  ];

  return (
    <Modal title="115 學年度日程回顧" icon={<CalendarDays />} onClose={onClose}>
      <ul className="comic-modal-list comic-modal-dates">
        {scheduleItems.map(({ event, date, highlight }) => (
          <li key={event} className={highlight ? 'comic-modal-note' : ''}><strong>{event}</strong><small>{date}</small></li>
        ))}
      </ul>
      <a className="comic-modal-button primary" href="schedule.html">查看重要日程</a>
    </Modal>
  );
}
