import React from 'react';
import { Language, translations } from '../translations';
import { ArrowUpRight, ShieldCheck, Activity, Zap, ArrowRight } from 'lucide-react';
import { PageHeader } from './PageHeader';
import { ViewType } from '../App';

interface SolutionsProps { 
  lang: Language; 
  onViewChange?: (view: ViewType) => void;
}

export const Solutions: React.FC<SolutionsProps> = ({ lang, onViewChange }) => {
  const t = translations[lang].solutions;
  const ct = translations[lang].common;

  const solutions = [
    { 
      id: 'sol-aerospace', 
      title: t.s1, 
      tag: t.t1, 
      img: "https://i.postimg.cc/LspGBSWS/UAM.png", 
      icon: <Activity size={18} className="text-brand-light" /> 
    },
    { 
      id: 'sol-railway', 
      title: t.s2, 
      tag: t.t2, 
      img: 'https://i.postimg.cc/gkVCxfx3/train.png', 
      icon: <ShieldCheck size={18} className="text-brand-light" /> 
    },
    { 
      id: 'sol-lev', 
      title: t.s3, 
      tag: t.t3, 
      img: 'https://i.postimg.cc/TPCg7Yp2/clubcar.png', 
      icon: <Zap size={18} className="text-brand-light" /> 
    },
    { 
      id: 'sol-defense', 
      title: t.s4, 
      tag: t.t4, 
      img: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&q=80&w=1200', 
      icon: <Activity size={18} className="text-brand-light" /> 
    }
  ];

  const SOLUTIONS_BG = "https://images.unsplash.com/photo-1464039397811-476f652a343b?auto=format&fit=crop&q=80&w=2500";

  return (
    <div className="min-h-screen bg-black">
      <PageHeader 
        label={t.label} 
        title1={t.title1}
        backgroundImage={SOLUTIONS_BG}
      />
      
      <div className="max-w-[1350px] mx-auto px-6 py-32 space-y-32">
        {/* Intro Section */}
        <section className="max-w-5xl mx-auto text-center space-y-10 animate-fade-in-up">
          <div className="flex flex-col items-center space-y-4">
            <span className="text-brand-light font-black uppercase tracking-[0.4em] text-base">
              Business Overview
            </span>
            <div className="h-px w-12 bg-brand"></div>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight uppercase whitespace-pre-line">
            {t.overviewTitle}
          </h2>
          <p className="text-zinc-500 font-medium text-lg md:text-xl leading-relaxed max-w-3xl mx-auto whitespace-pre-line">
            {t.overviewSub}
          </p>
        </section>

        {/* Solutions Grid */}
        <section className="space-y-10 max-w-[1350px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {solutions.map((item) => (
              <div 
                key={item.id} 
                onClick={() => onViewChange?.(item.id as ViewType)} 
                className="relative h-[600px] rounded-[1.5rem] overflow-hidden group border border-white/5 cursor-pointer shadow-2xl bg-zinc-900 transition-all duration-700 hover:border-brand/40"
              >
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 brightness-[0.4]" 
                />
                
                <div className="absolute top-12 right-12 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 z-20">
                  <div className="w-14 h-14 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/20 hover:bg-brand transition-colors">
                    <ArrowUpRight size={24} className="text-white" />
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 p-12 md:p-16 space-y-8 w-full z-10">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-lg bg-brand/5 border border-brand/40 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div className="h-[2px] w-8 bg-brand/60"></div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-3xl md:text-5xl font-black tracking-tight uppercase leading-tight text-white group-hover:text-brand-light transition-colors">
                      {item.title}
                    </h3>
                    <div className="border-l border-white/20 pl-6 group-hover:border-brand transition-colors duration-500">
                      <p className="text-zinc-400 font-bold uppercase tracking-widest text-[10px] md:text-xs leading-relaxed max-w-lg whitespace-pre-line">
                        {item.tag}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="relative py-28 px-12 md:px-24 rounded-[1rem] bg-[#09090b] border border-white/5 overflow-hidden flex flex-col items-center justify-center text-center group max-w-[1350px] mx-auto">
          <div className="absolute -right-20 top-1/2 -translate-y-1/2 opacity-[0.03] text-white pointer-events-none select-none transition-transform duration-1000 group-hover:scale-110 group-hover:rotate-3">
            <Zap size={500} strokeWidth={0.5} />
          </div>
          <div className="relative z-10 space-y-12">
            <div className="space-y-6">
              <h4 className="text-brand-light font-medium uppercase tracking-[0.4em] text-xs md:text-base animate-fade-in-up">
                {ct.label}
              </h4>
              <h2 className="text-2xl md:text-5xl font-black uppercase tracking-tight text-white leading-tight animate-fade-in-up delay-100 ">
                {ct.title1}
              </h2>
            </div>
            <div className="flex justify-center animate-fade-in-up delay-300">
              <button 
                onClick={() => { onViewChange?.('contact'); window.scrollTo(0, 0); }} 
                className="bg-white text-black px-16 py-6 rounded-full font-black uppercase tracking-widest text-[12px] md:text-[20px] hover:bg-brand hover:text-white transition-all duration-500 shadow-2xl shadow-white/5 active:scale-95 flex items-center gap-4"
              >
                <span>CONTACT US</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};