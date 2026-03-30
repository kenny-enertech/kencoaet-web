import React, { useEffect } from 'react';
import { Language, translations } from '../translations';
import { ArrowLeft, Calendar } from 'lucide-react';

interface NewsDetailProps {
  lang: Language;
  articleId: string | null;
  onBack: () => void;
}

export const NewsDetail: React.FC<NewsDetailProps> = ({ lang, articleId, onBack }) => {
  const nt = translations[lang].news;
  
  const newsItems = [
    { 
      id: 'n1', 
      date: 'Dec 17, 2025', 
      cat: 'press', 
      label: nt.cat1, 
      title: lang === 'KOR' ? '2026 경남형 미래항공산업 성과 공유 워크숍' : '2026 Gyeongnam Future Aviation Industry Workshop', 
      img: 'https://cdn.gnnews.co.kr/news/photo/202512/626189_426931_504.jpg', 
      content: nt.contents.n1 
    },
    { 
      id: 'n2', 
      date: 'Nov 24, 2025', 
      cat: 'exhibition', 
      label: nt.cat3, 
      title: lang === 'KOR' ? '2025 K-UAM Confex 참가' : 'Participated in K-UAM Confex 2025', 
      img: 'https://cdn.kr.aving.net/news/photo/202511/1806428_761983_5639.jpg', 
      content: nt.contents.n2 
    },
    { 
      id: 'n3', 
      date: 'Nov 11, 2022', 
      cat: 'exhibition', 
      label: nt.cat3, 
      title: lang === 'KOR' ? '2022 K-UAM Confex 참가' : 'Participated in K-UAM Confex 2022', 
      img: 'https://image.edaily.co.kr/images/photo/files/NP/S/2022/11/PS22111101157.jpg', 
      content: nt.contents.n3 
    },
    { 
      id: 'n4', 
      date: 'Nov 13, 2023', 
      cat: 'press', 
      label: nt.cat1, 
      title: lang === 'KOR' ? '다비오·켄코아에비에이션, 미래 신산업 UAM 분야 혁신 위한 MOU' : 'Dabeeo and Kencoa Aerospace Sign MOU for Innovation in the UAM Industry', 
      img: 'https://img.newspim.com/news/2023/11/10/2311101629580990.jpg', 
      content: nt.contents.n4 
    }
  ];

  const article = newsItems.find(item => item.id === articleId) || newsItems[0];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [articleId]);

  return (
    <div className="min-h-screen bg-black pt-32 pb-60">
      <div className="max-w-[1350px] mx-auto px-6 py-6 mb-12">
        <div className="flex items-center justify-between">
          <button 
            onClick={onBack} 
            className="flex items-center space-x-3 text-zinc-400 hover:text-white transition-all group"
          >
            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-brand-light group-hover:bg-brand/5 transition-all">
              <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            </div>
            <span className="text-[16px] font-black uppercase tracking-[0.2em]">
              {nt.back}
            </span>
          </button>
        </div>
      </div>

      <article className="max-w-[1350px] mx-auto px-6">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <span className="px-4 py-1.5 bg-brand text-white text-[14px] font-black uppercase tracking-widest rounded-[1rem]">
                {article.label}
              </span>
              <div className="flex items-center text-zinc-400 space-x-2 text-[14px] font-bold uppercase tracking-widest">
                <Calendar size={18} className="text-brand-light" />
                <span>{article.date}</span>
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter leading-tight text-white">
              {article.title}
            </h1>
          </div>

          <div className="relative aspect-video w-full rounded-[1rem] overflow-hidden border border-white/5 shadow-2xl">
            <img 
              src={article.img} 
              alt={article.title} 
              className="w-full h-full object-cover" 
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12">
             <div className="lg:col-span-8">
                <div className="prose prose-invert prose-lg max-w-none">
                  <p className="text-xl md:text-2xl text-zinc-300 leading-relaxed font-medium whitespace-pre-line first-letter:text-5xl first-letter:font-black first-letter:text-brand first-letter:mr-3 first-letter:float-left">
                    {article.content}
                  </p>
                  <div className="mt-16 pt-16 border-t border-white/5">
                    <p className="text-zinc-500 font-bold uppercase tracking-widest text-sm italic">
                      &mdash; KENCOA ENERTECH Media Relations Center
                    </p>
                  </div>
                </div>
             </div>
             
             <div className="lg:col-span-4 space-y-12">
                <div className="p-8 bg-zinc-900/40 rounded-[2rem] border border-white/5 space-y-6">
                   <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-light">
                    Related Topics
                   </h4>
                   <div className="flex flex-wrap gap-2">
                    {['UAM', 'AEROSPACE', 'BATTERY', 'ENERGY'].map(tag => ( 
                      <span key={tag} className="px-4 py-2 bg-white/5 rounded-full text-[10px] font-bold text-zinc-400 border border-white/5">
                        #{tag}
                      </span> 
                    ))}
                   </div>
                </div>
                
                <div className="p-8 bg-zinc-950 border border-brand/20 rounded-[2rem] space-y-4">
                   <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-white">
                    Media Inquiries
                   </h4>
                   <p className="text-zinc-500 text-xs font-bold leading-relaxed">
                    For press materials and interview requests, please contact our PR department.
                   </p>
                   <a 
                    href="mailto:enertech@kencoa.com" 
                    className="block text-brand-light font-black text-xs hover:underline uppercase tracking-widest"
                   >
                    enertech@kencoa.com
                   </a>
                </div>
             </div>
          </div>
        </div>
      </article>

      <div className="max-w-[1350px] mx-auto px-6 mt-32">
        <div className="max-w-5xl mx-auto pt-12 border-t border-white/10 flex justify-center">
          <button 
            onClick={onBack} 
            className="px-12 py-5 bg-white text-black rounded-full font-black uppercase tracking-widest text-base hover:bg-brand hover:text-white transition-all shadow-xl shadow-white/5"
          >
            {nt.back}
          </button>
        </div>
      </div>
    </div>
  );
};