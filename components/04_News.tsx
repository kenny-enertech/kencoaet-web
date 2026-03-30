
import React, { useState, memo } from 'react';
import { Language, translations } from '../translations';
import { PageHeader } from './PageHeader';

interface NewsProps { 
  lang: Language;
  onNewsSelect: (id: string) => void;
}

export const News: React.FC<NewsProps> = memo(({ lang, onNewsSelect }) => {
  const t = translations[lang].news;
  const [activeCat, setActiveCat] = useState('all');

  const cats = [
    { id: 'all', label: t.all }, { id: 'press', label: t.cat1 }, { id: 'media', label: t.cat2 }, 
    { id: 'exhibition', label: t.cat3 }, { id: 'notice', label: t.cat4 }
  ];

  const newsItems = [
    { id: 'n1', date: lang === 'KOR' ? ' 2025년 12월 17일' : 'Dec 17, 2025', cat: 'press', label: t.cat1, title: lang === 'KOR' ? '2025 경남형 미래항공산업 성과 공유 워크숍' : '2025 Gyeongnam Future Aviation Industry Workshop', img: 'https://cdn.gnnews.co.kr/news/photo/202512/626189_426931_504.jpg' },
    { id: 'n2', date: lang === 'KOR' ? ' 2025년 11월 24일' :'Nov 24, 2025', cat: 'exhibition', label: t.cat3, title: lang === 'KOR' ? '2025 K-UAM Confex 참가' : 'Participated in K-UAM Confex 2025', img: 'https://cdn.kr.aving.net/news/photo/202511/1806428_761983_5639.jpg' },
    { id: 'n3', date: lang === 'KOR' ? ' 2023년 11월 10일' :'Nov 10, 2023', cat: 'press', label: t.cat1, title: lang === 'KOR' ? '다비오·켄코아에비에이션, 미래 신산업 UAM 분야 혁신 위한 MOU' : 'Dabeeo and Kencoa Aerospace Sign MOU for Innovation in the UAM Industry', img: 'https://img.newspim.com/news/2023/11/10/2311101629580990.jpg' },
    { id: 'n4', date: lang === 'KOR' ? ' 2022년 11월 11일' :'Nov 11, 2022', cat: 'exhibition', label: t.cat3, title: lang === 'KOR' ? '2022 K-UAM Confex 참가' : 'Participated in K-UAM Confex 2022', img: 'https://image.edaily.co.kr/images/photo/files/NP/S/2022/11/PS22111101157.jpg' }

  ];

  const filtered = newsItems.filter(i => activeCat === 'all' || i.cat === activeCat);
  const BG_IMAGE = "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000";

  return (
    <div className="min-h-screen bg-black">
      <PageHeader label={t.label} title1={t.title1} backgroundImage={BG_IMAGE} />
      <div className="max-w-[1200px] mx-auto px-6 pt-32 pb-80">
        <div className="flex flex-wrap gap-3 mb-24 justify-center">
          {cats.map(c => (
            <button key={c.id} onClick={() => setActiveCat(c.id)} className={`px-8 py-3 rounded-[1rem] border text-[14px] font-black uppercase tracking-widest transition-all ${activeCat === c.id ? 'bg-white text-black border-white shadow-xl' : 'border-white/10 text-zinc-500 hover:text-white hover:bg-white/5'}`}>{c.label}</button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-20 gap-y-24">
          {filtered.map(n => (
            <div key={n.id} onClick={() => onNewsSelect(n.id)} className="group cursor-pointer">
              <div className="relative h-[320px] rounded-[1rem] overflow-hidden mb-6 border border-white/10">
                <img src={n.img} alt={n.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-colors"></div>
                <div className="absolute top-4 left-4 bg-black/60 px-3 py-1 rounded-[0.5rem] text-xs font-bold tracking-widest uppercase border border-white/10">{n.label}</div>
              </div>
              <p className="text-brand-light text-[14px] font-bold tracking-widest mb-2 uppercase">{n.date}</p>
              <h3 className="text-xl font-bold text-zinc-300 leading-snug group-hover:text-white transition-colors">{n.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
});