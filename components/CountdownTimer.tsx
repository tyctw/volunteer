import React, { useEffect, useState } from 'react';
import { Timer } from 'lucide-react';

// 116 年國中教育會考官方公告日期首日：5 月 15 日。
const EVENT = { name: '國中教育會考首日', date: '2027-05-15T00:00:00+08:00' };
type TimeLeft = { days: number; hours: number; minutes: number; seconds: number };

export const CountdownTimer: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;
    const calculateTime = () => {
      const difference = new Date(EVENT.date).getTime() - Date.now();
      if (difference <= 0) { setTimeLeft(null); return; }
      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
      timeoutId = setTimeout(calculateTime, 1000 - (Date.now() % 1000));
    };
    calculateTime();
    return () => clearTimeout(timeoutId);
  }, []);

  if (!timeLeft) return null;
  return (
    <div className={`w-full animate-in fade-in slide-in-from-bottom-6 duration-700 ${compact ? '' : 'mx-auto mt-12 max-w-4xl'}`}>
      <section className={`relative border shadow-[0_8px_32px_0_rgba(31,38,135,0.08)] backdrop-blur-xl ${compact ? 'rounded-[1.7rem] border-violet-100 bg-violet-50/85 p-4 shadow-[0_18px_42px_-28px_rgba(79,70,229,.25)]' : 'rounded-[2rem] border-white/60 bg-white/55 p-8'}`}>
        <div className={`flex items-center gap-3 border-b ${compact ? 'border-violet-100 pb-3' : 'border-slate-200/50 pb-6'}`}>
          <span className={`shrink-0 bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-xl shadow-indigo-500/20 ${compact ? 'rounded-xl p-2.5' : 'rounded-2xl p-3'}`}><Timer className={compact ? 'h-4 w-4' : 'h-6 w-6'} /></span>
          <div className="text-left"><p className="text-[9px] font-black tracking-widest text-indigo-600">重要日程倒數</p><h3 className={`mt-0.5 font-black tracking-tight text-slate-800 ${compact ? 'text-sm' : 'text-xl'}`}>{EVENT.name}</h3></div>
        </div>
        <div className={`mt-3 grid grid-cols-2 ${compact ? 'gap-2.5' : 'gap-4'}`}>
          <TimeUnit value={timeLeft.days} label="天" compact={compact} /><TimeUnit value={timeLeft.hours} label="時" compact={compact} /><TimeUnit value={timeLeft.minutes} label="分" compact={compact} /><TimeUnit value={timeLeft.seconds} label="秒" compact={compact} />
        </div>
      </section>
    </div>
  );
};

const TimeUnit = ({ value, label, compact }: { value: number; label: string; compact: boolean }) => (
  <div className="flex flex-col items-center gap-1.5"><div className={`flex w-full items-center justify-center border bg-white/90 shadow-lg shadow-indigo-500/5 ${compact ? 'h-11 rounded-xl border-violet-100' : 'h-20 rounded-2xl border-white'}`}><span className={`font-mono font-black leading-none tracking-tighter text-indigo-700 ${compact ? 'text-xl' : 'text-3xl'}`}>{value.toString().padStart(2, '0')}</span></div><span className="text-[10px] font-bold tracking-wider text-indigo-500">{label}</span></div>
);
