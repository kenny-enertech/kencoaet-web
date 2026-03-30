
import React from 'react';
import { Users, Briefcase, GraduationCap, ArrowRight } from 'lucide-react';
import { Language, translations } from '../translations';
import { PageHeader } from './PageHeader';


interface CareersProps { 
  lang: Language; 
  onViewChange?: (view: String) => void;
}

export const Careers: React.FC<CareersProps> = ({ lang, onViewChange }) => {
  const t = translations[lang].careers;
  const BG_IMAGE = "https://images.unsplash.com/photo-1522071823991-b9677353c4d5?auto=format&fit=crop&q=80&w=2000";

  const processes = [
    { icon: <Briefcase />, title: t.p1, desc: lang === 'KOR' ? '기본 역량 및 경험 검토' : 'Reviewing core competencies' },
    { icon: <GraduationCap />, title: t.p2, desc: lang === 'KOR' ? '직무 역량 및 심층 인터뷰' : 'In-depth job competency check' },
    { icon: <Users />, title: t.p3, desc: lang === 'KOR' ? '조직 적합성 및 비전 공유' : 'Culture fit and vision sharing' },
    { icon: <ArrowRight />, title: t.p4, desc: lang === 'KOR' ? '최종 처우 협의 및 입사' : 'Onboarding and offer' },
  ];

  return (
    <div className="min-h-screen bg-black">
      <PageHeader label={t.label} title1={t.title1} backgroundImage={BG_IMAGE} />
      
      <div className="container mx-auto px-6 py-32 space-y-32">
        <section className="max-w-4xl mx-auto text-center space-y-8">
          <p className="text-zinc-300 font-bold uppercase tracking-widest text-base leading-relaxed">{t.desc}</p>
          <div className="h-px w-24 bg-brand mx-auto"></div>
        </section>

        <section className="space-y-16">
          <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-center">{t.process}</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {processes.map((p, i) => (
              <div key={i} className="p-10 bg-zinc-900/40 rounded-[2.5rem] border border-white/5 hover:border-brand/40 transition-all text-center space-y-6 group">
                <div className="w-16 h-16 rounded-2xl bg-brand/10 flex items-center justify-center mx-auto text-brand-light group-hover:scale-110 transition-transform">
                  {p.icon}
                </div>
                <div>
                  <h4 className="text-xl font-bold uppercase mb-2">{p.title}</h4>
                  <p className="text-zinc-400 text-[11px] font-black uppercase tracking-widest leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-zinc-900/50 p-12 md:p-24 rounded-[3rem] border border-white/5 text-center space-y-8">
          <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">JOIN OUR TEAM</h3>
          <p className="text-zinc-400 font-medium max-w-2xl mx-auto">
            {lang === 'KOR' ? '현재 상시 채용이 진행 중입니다. 당신의 이력서를 보내주세요.' : 'We are always looking for talent. Please send us your CV.'}
          </p>
          <button 
            onClick={() => { onViewChange?.('contact'); window.scrollTo(0, 0); }} 
            className="inline-block bg-white text-black px-12 py-5 rounded-full font-black uppercase tracking-[0.2em] hover:bg-brand hover:text-white transition-all"
          >
            Apply via Email
          </button>
        </section>
      </div>
    </div>
  );
};
