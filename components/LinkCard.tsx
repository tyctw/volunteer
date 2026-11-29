import React, { useState } from 'react';
import { Building2, Factory, Landmark, MapPin, Mountain, School, Ship, TreePine, Waves } from 'lucide-react';
import { RegionCategory, RegionLink } from '../types';
import { RedirectWarningModal } from './RedirectWarningModal';

interface LinkCardProps {
  link: RegionLink;
}

const TARGET_DATE = new Date('2027-06-17T18:27:00');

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
    <a href={link.url} target="_blank" rel="noopener noreferrer" aria-label={`前往${link.name}官方免試入學系統`} onClick={handleClick} className={`region-card region-tone-${categoryIndex}`}>
      <div className="region-card-top"><span className="region-label"><MapPin size={14} />{link.category}就學區</span><span className="region-card-icon"><RegionIcon className="region-icon" /></span></div>
      <h3>{link.name}</h3><p className="region-areas">{includedAreas[link.id] ?? link.name}</p>
      <div className="region-tags">{link.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      <div className="region-card-bottom"><span>前往官方入口</span><span className="entry-icon"><School size={19} /></span></div>
    </a>
    <RedirectWarningModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onConfirm={handleConfirmRedirect} siteName={link.name} />
  </>;
};
