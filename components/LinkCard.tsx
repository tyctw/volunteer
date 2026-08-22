import React, { useState } from 'react';
import { ArrowUpRight, Building2, Factory, Landmark, MapPin, Mountain, School, Ship, TreePine, Waves } from 'lucide-react';
import { RegionCategory, RegionLink } from '../types';
import { RedirectWarningModal } from './RedirectWarningModal';

interface LinkCardProps {
  link: RegionLink;
}

const TARGET_DATE = new Date('2027-06-17T18:27:00');

const categoryThemes = [
  { accent: 'from-blue-500 to-cyan-400', surface: 'from-blue-50 to-cyan-100/70', soft: 'bg-blue-50', ink: 'text-blue-600', ring: 'ring-blue-100', button: 'hover:bg-blue-600', glow: 'group-hover:shadow-blue-500/20' },
  { accent: 'from-emerald-500 to-teal-400', surface: 'from-emerald-50 to-teal-100/70', soft: 'bg-emerald-50', ink: 'text-emerald-600', ring: 'ring-emerald-100', button: 'hover:bg-emerald-600', glow: 'group-hover:shadow-emerald-500/20' },
  { accent: 'from-orange-500 to-amber-400', surface: 'from-orange-50 to-amber-100/70', soft: 'bg-orange-50', ink: 'text-orange-600', ring: 'ring-orange-100', button: 'hover:bg-orange-600', glow: 'group-hover:shadow-orange-500/20' },
  { accent: 'from-violet-500 to-fuchsia-400', surface: 'from-violet-50 to-fuchsia-100/70', soft: 'bg-violet-50', ink: 'text-violet-600', ring: 'ring-violet-100', button: 'hover:bg-violet-600', glow: 'group-hover:shadow-violet-500/20' },
  { accent: 'from-slate-600 to-slate-400', surface: 'from-slate-100 to-slate-200/70', soft: 'bg-slate-100', ink: 'text-slate-600', ring: 'ring-slate-200', button: 'hover:bg-slate-700', glow: 'group-hover:shadow-slate-500/20' },
];

const includedAreas: Record<string, string> = {
  ttk: '臺北市、新北市、基隆市', tyc: '桃園市、連江縣', hhm: '新竹市、新竹縣、苗栗縣', iln: '宜蘭縣',
  ct: '臺中市、南投縣', chc: '彰化縣', ylc: '雲林縣', cyc: '嘉義市、嘉義縣',
  tn: '臺南市', kh: '高雄市', ptc: '屏東縣', hlc: '花蓮縣', ttf: '臺東縣', ph: '澎湖縣', km: '金門縣',
};

const regionIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  ttk: Landmark, tyc: Factory, hhm: TreePine, iln: Mountain,
  ct: Building2, chc: Landmark, ylc: TreePine, cyc: School,
  tn: Landmark, kh: Building2, ptc: TreePine, hlc: Mountain,
  ttf: Waves, ph: Ship, km: Landmark,
};

export const LinkCard: React.FC<LinkCardProps> = ({ link }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const categoryIndex = Math.max(0, Object.values(RegionCategory).indexOf(link.category));
  const theme = categoryThemes[categoryIndex] ?? categoryThemes[4];
  const RegionIcon = regionIcons[link.id] ?? MapPin;

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (new Date() < TARGET_DATE) {
      event.preventDefault();
      setIsModalOpen(true);
    }
  };

  const handleConfirmRedirect = () => {
    setIsModalOpen(false);
    window.open(link.url, '_blank', 'noopener,noreferrer');
  };

  return <>
    <a href={link.url} target="_blank" rel="noopener noreferrer" aria-label={`前往${link.name}官方免試入學系統`} onClick={handleClick} className={`group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white p-2 no-underline shadow-[0_14px_36px_-25px_rgba(15,23,42,.32)] transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-200 ${theme.glow}`}>
      <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${theme.accent}`} />
      <div className="relative flex flex-1 flex-col overflow-hidden rounded-[1.55rem] bg-white px-5 pb-4 pt-5 sm:px-6 sm:pb-5">
        <div className={`pointer-events-none absolute -right-14 -top-16 h-44 w-44 rounded-full ${theme.soft} opacity-80 blur-3xl transition duration-500 group-hover:scale-125`} />
        <div className={`relative flex items-start justify-between gap-4 rounded-[1.35rem] bg-gradient-to-br ${theme.surface} p-4`}>
          <div><span className={`inline-flex items-center gap-1.5 text-[10px] font-black tracking-[.16em] ${theme.ink}`}><MapPin className="h-3.5 w-3.5" />{link.category}就學區</span><h3 className="mt-2 font-['Noto_Sans_TC'] text-3xl font-black leading-none tracking-tight text-slate-900">{link.name}</h3></div>
          <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${theme.soft} ${theme.ink} ring-1 ${theme.ring} shadow-sm transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}><RegionIcon className="h-4 w-4" /></span>
        </div>

        <div className="relative mt-5 border-t border-slate-100 pt-4"><p className="text-[10px] font-black tracking-[.16em] text-slate-400">包含區域</p><p className="mt-1.5 text-sm font-black leading-6 text-slate-700">{includedAreas[link.id] ?? link.name}</p></div>
        <div className="relative mt-4 grid grid-cols-2 gap-2">{link.tags.slice(0, 2).map((tag, index) => <span key={tag} className={`rounded-xl px-3 py-2 text-center text-xs font-black ${index === 0 ? `${theme.soft} ${theme.ink}` : 'bg-slate-100 text-slate-600'}`}>{tag}</span>)}</div>
        <div className={`relative mt-auto flex items-center justify-between pt-5 text-sm font-black ${theme.ink}`}><span>進入區域入口</span><span className={`flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br ${theme.accent} text-white shadow-md transition-transform duration-300 group-hover:translate-x-1`}><ArrowUpRight className="h-4 w-4" /></span></div>
      </div>
    </a>

    <RedirectWarningModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onConfirm={handleConfirmRedirect} siteName={link.name} />
  </>;
};
