
import React from 'react';
import { FileText, Download } from 'lucide-react';
import { Language, translations } from '../translations';
import { PageHeader } from './PageHeader';

interface IRProps { lang: Language; }

export const IRCenter: React.FC<IRProps> = ({ lang }) => {
  const t = translations[lang].ir;
  const BG_IMAGE = "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2000";

  const stats = [
    { label: 'Founded', value: '2022' },
    { label: 'Projects', value: '12+' },
    { label: 'Patent', value: '6' },
  ];

  return (
    <div className="min-h-screen bg-black">
      <PageHeader label={t.label} title1={t.title1} backgroundImage={BG_IMAGE} />

      <div className="container mx-auto px-6 py-32 space-y-48">
        <section className="max-w-4xl mx-auto text-center space-y-8">
          <p className="text-zinc-500 font-bold uppercase tracking-widest text-sm leading-relaxed">{t.desc}</p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((s, i) => (
            <div key={i} className="p-12 bg-zinc-950 rounded-[2.5rem] border border-white/5 flex flex-col items-center justify-center text-center space-y-4">
              <span className="text-zinc-500 font-black uppercase tracking-widest text-[10px]">{s.label}</span>
              <span className="text-6xl font-black italic text-brand-light">{s.value}</span>
            </div>
          ))}
        </section>

        <section className="space-y-16">
          <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-center">{t.reports}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="flex items-center justify-between p-8 bg-zinc-900/40 rounded-3xl border border-white/5 hover:border-brand transition-all group">
                <div className="flex items-center space-x-6">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-zinc-400 group-hover:text-brand-light transition-colors">
                    <FileText />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase">202{n} {lang === 'KOR' ? '정기 경영 보고서' : 'Annual Management Report'}</h4>
                    <p className="text-[10px] text-zinc-500 font-bold tracking-widest uppercase">PDF Document</p>
                  </div>
                </div>
                <button className="p-3 rounded-full bg-white/5 hover:bg-brand text-zinc-400 hover:text-white transition-all">
                  <Download size={20} />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
