import React, { useRef, useEffect } from 'react';
import { Plane, Cpu, Thermometer, FlaskConical, ArrowDown, Zap, ArrowRight  } from 'lucide-react';
import { Language, translations } from '../translations';
import { PageHeader } from './PageHeader';

interface TechnologyProps {
  lang: Language;
  targetId?: string | null;
  targetTimestamp?: number;
  onHeaderInView?: (isInView: boolean) => void;
  onSectionSelect?: (id: string) => void;
  onViewChange?: (view: string) => void;
}

export const Technology: React.FC<TechnologyProps> = ({ lang, targetId, targetTimestamp, onHeaderInView, onSectionSelect, onViewChange }) => {
  const t = translations[lang].tech;
  const ct = translations[lang].common;

  const sectionRefs = {
    p1: useRef<HTMLDivElement>(null),
    p2: useRef<HTMLDivElement>(null),
    p3: useRef<HTMLDivElement>(null),
    p4: useRef<HTMLDivElement>(null),
  };

  const scrollToSection = (id: string) => {
    const ref = sectionRefs[id as keyof typeof sectionRefs];
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    if (targetId) {
      setTimeout(() => {
        scrollToSection(targetId);
      }, 300);
    }
  }, [targetId, targetTimestamp]);

  useEffect(() => {
    if (!onHeaderInView) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const isAnyHeaderActive = entries.some(
          entry => entry.isIntersecting && entry.intersectionRatio > 0.5
        );
        onHeaderInView(isAnyHeaderActive);
      },
      {
        threshold: [0.1, 0.5, 0.9],
        rootMargin: "-80px 0px -50% 0px" 
      }
    );

    Object.values(sectionRefs).forEach(ref => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, [onHeaderInView]);

  const techFeatures = [
    { id: 'p2', icon: <Cpu size={32} />, title: t.p2, desc: t.d2 },
    { id: 'p3', icon: <Thermometer size={32} />, title: t.p3, desc: t.d3 },
    { id: 'p4', icon: <FlaskConical size={32} />, title: t.p4, desc: t.d4 },
    { id: 'p1', icon: <Plane size={32} />, title: t.p1, desc: t.d1 },
  ];

  const detailedSections = [
    {
      id: 'p2',
      ref: sectionRefs.p2,
      title: t.p2,
      image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=2500",
      details: lang === 'KOR' 
        ? ["UAM용 고에너지 밀도 배터리 팩 설계", "실시간 모니터링 고도화된 BMS 솔루션", "충격 및 진동 대응 항공 규격 배터리 함체", "모듈형 전원 관리 시스템"] 
        : ["High-energy density battery pack design for UAM", "Advanced BMS with real-time monitoring", "Aviation-spec housing for shock and vibration", "Modular power management systems"]
    },
    {
      id: 'p3',
      ref: sectionRefs.p3,
      title: t.p3,
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=2500",
      details: lang === 'KOR' 
        ? ["전기 추진 시스템을 위한 액체 냉각 솔루션", "고출력 배터리 열폭주 방지 기술", "경량화된 방열판 및 열교환기 설계", "우주/항공 극한 환경 온도 제어"] 
        : ["Liquid cooling solutions for electric propulsion", "Thermal runaway prevention for high-power packs", "Lightweight heat sink and exchanger design", "Temperature control for extreme environments"]
    },
    {
      id: 'p4',
      ref: sectionRefs.p4,
      title: t.p4,
      image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=2500",
      details: lang === 'KOR' 
        ? ["국가 전략 R&D 과제 주관 연구기관", "차세대 AAM 핵심 기술 표준화", "산학협동 기반 항공우주 전문 인력 양성", "기술 검증 및 신뢰성 평가 인프라"] 
        : ["Lead research institute for national R&D projects", "Standardization of next-gen AAM core tech", "Aerospace talent cultivation with academia", "Verification and reliability testing infrastructure"]
    },
    {
      id: 'p1',
      ref: sectionRefs.p1,
      title: t.p1,
      image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&q=80&w=2500",
      details: lang === 'KOR' 
        ? ["항공기 주익 및 동체 정밀 가공", "MRO 기반 기체 구조물 수리 및 개조", "초정밀 5축 가공 기술 보유", "글로벌 Tier-1 공급사 인증 프로세스"] 
        : ["Precision machining for main wings and fuselages", "MRO-based airframe repair and modification", "Ultra-precision 5-axis machining technology", "Certified Global Tier-1 supplier process"]
    }
  ];

  const TECH_BG = "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2500";

  return (
    <div className="min-h-screen bg-black">
      <PageHeader 
        label={t.label} 
        title1={t.title1}
        backgroundImage={TECH_BG} 
      />
      
      <div className="max-w-[1200px] mx-auto px-6 py-48">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-10">
          {techFeatures.map((f, i) => (
            <button 
              key={i} 
              onClick={() => onSectionSelect ? onSectionSelect(f.id) : scrollToSection(f.id)} 
              className="p-10 bg-zinc-900/30 rounded-2xl border border-white/5 hover:border-brand/50 transition-all group overflow-hidden text-left"
            >
              <div className="text-brand mb-8 group-hover:text-brand-light group-hover:scale-[1.1] transition-all duration-500 ease-out origin-left w-fit">
                {f.icon}
              </div>
              <h3 className="text-3xl font-bold uppercase mb-4">{f.title}</h3>
              <p className="text-zinc-500 text-sm font-black uppercase tracking-widest leading-relaxed mb-6">
                {f.desc}
              </p>
              <div className="flex items-center space-x-2 text-brand-light opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-sm font-black uppercase tracking-[0.2em]">Jump to details</span>
                <ArrowDown size={14} />
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col py-32 space-y-32">
        {detailedSections.map((section, idx) => (
          <div key={section.id} className="flex flex-col">
            <div 
              ref={section.ref as React.RefObject<HTMLDivElement>} 
              className="relative h-screen w-full flex items-center justify-center overflow-hidden"
            >
              <div className="absolute inset-0 z-0">
                <img 
                  src={section.image} 
                  alt={section.title} 
                  className="w-full h-full object-cover brightness-[0.6]" 
                />
              </div>
              {/* <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-[1]"></div> */}
              <div className="relative z-10 text-center space-y-4">
                <span className="text-brand-light font-bold tracking-[0.5em] uppercase text-xs md:text-base block animate-fade-in-up">
                  Technology Component {idx + 1}
                </span>
                <h2 className="text-4xl md:text-8xl font-bold tracking-tighter uppercase leading-none text-white drop-shadow-2xl animate-fade-in-up delay-100">
                  {section.title}
                </h2>
                <div className="w-24 h-1.5 bg-brand mx-auto rounded-full mt-8 shadow-[0_0_20px_rgba(0,102,204,0.8)] animate-fade-in-up delay-200"></div>
              </div>
              <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 animate-bounce">
                <ArrowDown className="text-white/30" size={32} />
              </div>
            </div>

            <div className="bg-zinc-950 py-32 md:py-48 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-20 opacity-[0.02] select-none pointer-events-none">
                <h3 className="text-[15rem] font-black leading-none uppercase">{idx + 1}</h3>
              </div>
              <div className="max-w-[1350px] mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
                  <div className="lg:col-span-4 space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-px bg-brand"></div>
                      <span className="text-brand text-xs font-black uppercase tracking-widest">Capabilities</span>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tighter leading-tight">
                      Defining the <br />
                      <span className="text-zinc-500">Industry Standard in</span> <br />
                      {section.title}
                    </h3>
                  </div>
                  <div className="lg:col-span-8 grid grid-cols-1 gap-6 md:gap-10">
                    {section.details.map((detail, dIdx) => (
                      <div 
                        key={dIdx} 
                        className="group border-l border-white/5 pl-8 py-3 hover:border-brand transition-colors duration-500"
                      >
                        <div className="flex items-center space-x-3 mb-4">
                          <span className="text-[20px] font-black text-brand tracking-widest">0{dIdx + 1}</span>
                          <div className="h-px flex-grow bg-white/5"></div>
                        </div>
                        <p className="text-lg md:text-2xl font-bold text-zinc-300 uppercase tracking-tight group-hover:text-white transition-colors leading-tight">
                          {detail}
                        </p>
                      </div>
                    ))}                    
                  </div>
                </div>
              </div>
            </div>
            <div className="h-px w-full bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
          </div>
        ))}

        {/* Call to Action */}
        <section className="relative py-28 px-12 md:px-24 rounded-[1rem] bg-[#09090b] border border-white/5 overflow-hidden flex flex-col items-center justify-center text-center group max-w-[1300px] mx-auto">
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