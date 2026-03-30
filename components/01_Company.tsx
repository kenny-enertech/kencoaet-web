import React, { useEffect } from 'react';
import { Award, ShieldCheck, FileText, Beaker, Users, Globe } from 'lucide-react';
import { Language, translations } from '../translations';
import { PageHeader } from './PageHeader';

interface CompanyProps {
  lang: Language;
  onOpenCert: (id: string) => void;
  targetId?: string;
  targetTimestamp?: number;
}

export const Company: React.FC<CompanyProps> = ({ lang, onOpenCert, targetId, targetTimestamp }) => {
  const t = translations[lang].company;
  const tt = translations[lang].tech; 

  const historyData = [
    {
      year: '2025',
      events: [
        { 
          month: '09', 
          title: lang === 'KOR' ? '켄코아에너텍 주식회사로 사명 변경' : 'Changed company name to KENCOA ENERTECH Co., Ltd.' 
        },
        { 
          month: '04', 
          title: lang === 'KOR' ? 'KAI AAM 시험기 배터리 팩 개발 수주' : 'Secured KAI AAM Battery Pack Development Project' 
        },
      ]
    },
    {
      year: '2024',
      events: [
        { 
          month: '08', 
          title: lang === 'KOR' ? 'KIAT 국가 R&D 과제 수주' : 'Awarded KIAT National R&D Project' 
        },
      ]
    },
    {
      year: '2023',
      events: [
        { 
          month: '07', 
          title: lang === 'KOR' ? '경남형 AAM 항로발굴 및 실증 사업' : 'Gyeongnam AAM Route Discovery & Validation Project' 
        },
      ]
    },
    {
      year: '2022',
      events: [
        { 
          month: '12', 
          title: lang === 'KOR' ? 'AS9100D 항공우주 품질 인증 획득' : 'Achieved AS9100D Aerospace Quality Certification' 
        },
        { 
          month: '04', 
          title: lang === 'KOR' ? '켄코아에비에이션 주식회사 설립' : 'KENCOA AVIATION Founded' 
        },
      ]
    }
  ];

  const stats = [
    { icon: <Users size={28} />, value: '20', label: lang === 'KOR' ? '직원수' : 'Employees' },
    { icon: <Beaker size={28} />, value: '5', label: lang === 'KOR' ? '전략 프로젝트' : 'Strategic Projects' },
    { icon: <Globe size={28} />, value: '8', label: lang === 'KOR' ? '파트너' : 'Partners' },
    { icon: <Award size={28} />, value: '6', label: lang === 'KOR' ? '지식재산권(특허/인증)' : 'Intellectual Property' },
  ];

  const partners = [
    { name: 'KENCOA AEROSPACE', logo: 'https://i.postimg.cc/R02WxwRW/kenkoa-eeoloseupeiseu.png'},
    { name: 'KOREA AEROSPACE INDUSTRIES', logo: 'https://i.postimg.cc/R04FxKMy/KAI-logo.png'},
    { name: 'LG ENERGY SOLUTION', logo: 'https://i.postimg.cc/cL4xDZTj/LG-Energy-Solution-logo-EN.png'},
    { name: 'PURDUE UNIVERSITY', logo: 'https://i.postimg.cc/bwd3wsqv/PU-H-Full-Rev-RGB.png'},
    { name: 'NEXT AEROSPACE', logo: 'https://i.postimg.cc/zGJ6mFLp/Next-Aerospace-sujeong.png'},
    { name: 'KOREA POLYTECHNICS (NAM-INCHEON)', logo: 'https://i.postimg.cc/XYTJTCpP/(yeongmunjwau)-nam-incheonkaempeoseu.png'},
    { name: 'ASTRO X', logo: 'https://i.postimg.cc/0QsZ8ntM/aseuteulo-egseu-CI.png'},
    { name: 'HYUNDAI ROTEM', logo: 'https://i.postimg.cc/vZfRyHjm/Hyundai-Rotem-logo.png'},
  ];

  const certData = [
    { id: 'AS9100D', active: true, title: 'AS9100D', subtitle: 'AEROSPACE QMS' },
    { id: 'ISO9001', active: true, title: 'ISO 9001', subtitle: 'QUALITY MANAGEMENT' },
    { id: 'ISO14001', active: true, title: 'ISO 14001', subtitle: 'ENVIRONMENTAL' },
    { id: 'NADCAP', active: false, title: 'NADCAP', subtitle: 'SPECIAL PROCESS' }
  ];

  const BG_IMAGE = "https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&q=80&w=2000";
  const AS9100D_IMAGE = "https://i.postimg.cc/7PpvC2Sm/00038739-AS9100-ENGUS-UKAS-injeungseo-1p.png";
  const ISO9001_IMAGE = "https://i.postimg.cc/FHnhqcgh/ISO-9001-2015-injeungseo-1p.png";
  const ISO14001_IMAGE = "https://i.postimg.cc/jSSht8Ck/ISO-14001-Rev-2025-Kor-1p.png";
  const HISTORY_SIDE_IMAGE = "https://i.postimg.cc/CLYHQN1w/kenkoa-eneoteg-deulon(BLACK)-R5.png";
  
  const getCertImage = (id: string) => {
    switch (id) {
      case 'AS9100D': return AS9100D_IMAGE;
      case 'ISO9001': return ISO9001_IMAGE;
      case 'ISO14001': return ISO14001_IMAGE;
      default: return "";
    }
  };

  useEffect(() => {
    if (targetId) {
      // Small delay to ensure the DOM is fully rendered before scrolling
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          const yOffset = -100; // offset for navbar
          const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 300);
    }
  }, [targetId, targetTimestamp]);

  return (
    <div className="min-h-screen bg-black">
      <PageHeader 
        label={t.label}
        title1={t.label1}
        backgroundImage={BG_IMAGE}
      />

      <div className="max-w-[1350px] mx-auto px-6 py-32 space-y-48">
        {/* History Section */}
        <section id="c1" className="relative space-y-20 pt-10 scroll-m-32">
          <div className="flex items-center space-x-6 relative z-10 px-4 lg:px-0">
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">
              {t.c1}
            </h2>
            <div className="h-px flex-grow bg-white/10"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start relative z-10 px-4 lg:px-0">
            <div className="lg:col-span-6 relative">
              <div className="absolute left-[7px] md:left-[10px] top-4 bottom-0 w-[2px] bg-zinc-800 z-0"></div>
              <div className="space-y-16">
                {historyData.map((yearGroup, yearIdx) => (
                  <div key={yearIdx} className="relative pl-12 md:pl-16 group">
                    <div className="absolute left-0 top-3 w-4 h-4 md:w-6 md:h-6 rounded-full border-4 border-black bg-brand z-10 shadow-[0_0_15px_rgba(0,102,204,0.6)] group-hover:scale-125 transition-transform duration-300"></div>
                    <div className="flex flex-col items-start">
                       <h3 className="text-3xl md:text-4xl font-black text-white mb-8 tracking-tight">
                        {yearGroup.year}
                       </h3>
                       <div className="space-y-6 w-full">
                         {yearGroup.events.map((evt, evtIdx) => (
                           <div key={evtIdx} className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8 group/item">
                             <div className="shrink-0 w-12 text-left">
                               <span className="text-2xl md:text-2xl font-black text-brand tracking-tighter opacity-90 group-hover/item:text-brand-light transition-colors">
                                {evt.month}
                               </span>
                             </div>
                             <div className="border-l-2 border-transparent sm:border-l sm:border-zinc-800 sm:pl-8 transition-colors duration-300 group-hover/item:border-brand/50">
                               <p className="text-zinc-400 font-bold text-base md:text-xl leading-relaxed group-hover/item:text-zinc-200 transition-colors">
                                {evt.title}
                               </p>
                             </div>
                           </div>
                         ))}
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden lg:block lg:col-span-6 sticky top-32">
               <div className="relative w-full">
                  <img src={HISTORY_SIDE_IMAGE} alt="History Visual" className="w-full h-auto object-contain relative z-0" />
                  <div className="absolute inset-0 pointer-events-none z-10 bg-[radial-gradient(closest-side,transparent_60%,black_100%)]"></div>
               </div>
            </div>
          </div>
        </section>

        {/* Growth Section */}
        <section id="c2" className="space-y-16 scroll-m-32">
          <div className="flex items-center space-x-6">
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">
              {t.c2}
            </h2>
            <div className="h-px flex-grow bg-white/10"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-stretch">
            <div className="lg:col-span-6 grid grid-cols-2 gap-4 md:gap-6">
              {stats.map((s, i) => (
                <div 
                  key={i} 
                  className="p-8 bg-zinc-950 rounded-[2rem] border border-white/5 text-center flex flex-col justify-center space-y-6 group hover:border-brand/50 hover:-translate-y-2 hover:bg-zinc-900 transition-all duration-500 shadow-xl overflow-hidden cursor-default relative"
                >
                  <div className="text-brand transition-all duration-700 ease-out flex justify-center">
                    <div className="transform transition-transform duration-700 group-hover:scale-125 group-hover:text-brand-light">
                      {s.icon}
                    </div>
                  </div>
                  <div className="relative z-10 space-y-5">
                    <h4 className="text-4xl md:text-5xl font-black italic text-white leading-none group-hover:text-brand-light transition-colors duration-500">
                      {s.value}
                    </h4>
                    <p className="text-[14px] md:text-sm text-zinc-300 font-bold uppercase tracking-[0.2em] leading-tight group-hover:text-zinc-300 transition-colors">
                      {s.label}
                    </p>
                  </div>
                  <div className="absolute inset-0 bg-brand/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
                </div>
              ))}
            </div>
            <div className="lg:col-span-6 bg-zinc-950 rounded-[2rem] p-10 md:p-16 border border-brand/20 flex flex-col justify-center items-center text-center space-y-10 min-h-[400px] relative overflow-hidden group shadow-2xl transition-all duration-500 hover:border-brand hover:bg-zinc-900">
              <div className="absolute inset-0 bg-brand/5 opacity-20 pointer-events-none"></div>
              <div className="relative z-10 space-y-8">
                <h3 className="text-xl md:text-2xl font-black uppercase tracking-[0.4em] text-white/50 group-hover:text-brand-light transition-colors">
                  {tt.researchTaskTitle}
                </h3>
                <div className="h-[2px] w-12 bg-brand/40 mx-auto rounded-full group-hover:w-24 group-hover:bg-brand transition-all duration-700"></div>
                <p className="text-lg md:text-2xl text-zinc-300 leading-relaxed font-black uppercase tracking-tight max-w-2xl mx-auto group-hover:text-white transition-colors duration-500">
                  {tt.researchTaskDesc}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Certifications Section */}
        <section id="c3" className="space-y-16 scroll-m-32">
          <div className="flex items-center space-x-6">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase">
              {t.c3}
            </h2>
            <div className="h-px flex-grow bg-white/5"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {certData.map((cert) => (
              <div key={cert.id} className="space-y-6 group">
                <div 
                  onClick={() => cert.active && onOpenCert(cert.id)} 
                  className={`aspect-[1/1.35] rounded-3xl border overflow-hidden flex flex-col items-center justify-center transition-all duration-500 relative cursor-pointer ${
                    cert.active 
                      ? 'border-brand/20 bg-zinc-900/50 shadow-2xl group-hover:border-brand/50' 
                      : 'border-white/5 bg-zinc-950 opacity-40 group-hover:opacity-60'
                  }`}
                >
                  {cert.id === 'AS9100D' || cert.id === 'ISO9001' || cert.id === 'ISO14001' ? (
                    <div className="relative w-full h-full">
                      <img 
                        src={getCertImage(cert.id)} 
                        className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity" 
                        alt={cert.title} 
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <ShieldCheck className="text-white mb-4" size={56} />
                        <div className="px-5 py-1.5 bg-brand rounded-full">
                          <p className="text-[11px] text-white font-black uppercase tracking-widest">Active</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center p-8 text-center">
                      <FileText className="text-zinc-800" size={64} />
                      <h3 className="mt-8 text-2xl font-black uppercase tracking-tighter text-zinc-700">
                        {cert.title}
                      </h3>
                    </div>
                  )}
                </div>
                <div className="px-2 space-y-1 text-left">
                  <h4 className="text-xl md:text-2xl font-black uppercase tracking-tight group-hover:text-brand-light transition-colors leading-tight">
                    {cert.title}
                  </h4>
                  <p className="text-[12px] md:text-sm text-zinc-500 font-bold uppercase tracking-widest leading-snug">
                    {cert.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Partners Section */}
        <section id="c4" className="space-y-16 scroll-m-32">
          <div className="flex items-center space-x-6">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase">
              {t.c4}
            </h2>
            <div className="h-px flex-grow bg-white/10"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12 items-center justify-items-center">
            {partners.map((partner, idx) => (
              <div 
                key={idx} 
                className="w-full grayscale hover:grayscale-0 hover:invert-0 hover:brightness-100 transition-all duration-500 p-4"
              >
                <img 
                  src={partner.logo} 
                  alt={partner.name} 
                  className="max-h-16 md:max-h-20 w-auto object-contain mx-auto transition-transform group-hover:scale-105" 
                />
              </div>
            ))}
          </div>
        </section>

        {/* CEO Message Section */}
        <section className="py-24 px-12 rounded-[3rem] bg-zinc-900/30 border border-white/5 text-center space-y-10">
          <h2 className="text-3xl md:text-5xl font-extrabold uppercase leading-tight tracking-tighter max-w-4xl mx-auto whitespace-pre-line">
            "{t.ceoSub}"
          </h2>
          <div className="w-16 h-1.5 bg-brand mx-auto rounded-full"></div>
          <p className="text-base md:text-xl text-zinc-400 leading-relaxed max-w-3xl mx-auto font-medium">
            {t.ceoText}
          </p>
        </section>
      </div>
    </div>
  );
};