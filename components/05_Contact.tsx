
import React from 'react';
import { Mail, Phone, Building2, FlaskConical, Factory } from 'lucide-react';
import { Language, translations } from '../translations';
import { PageHeader } from './PageHeader';

interface ContactProps { 
  lang: Language; 
  onAddressClick: (title: string, address: string) => void;
}

export const Contact: React.FC<ContactProps> = ({ lang, onAddressClick }) => {
  const ct = translations[lang].contact;
  const ft = translations[lang].footer;
  
  // A dark office hallway image similar to the screenshot
  const BG_IMAGE = "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000";


  return (
    <div className="min-h-screen bg-black">
      <PageHeader label={ct.label} title1={ct.title1} backgroundImage={BG_IMAGE} />
      
      <div className="max-w-[1350px] mx-auto px-6 py-24 md:py-32">
        <div className="w-full">
          <h2 className="text-3xl md:text-6xl text-center font-bold tracking-tighter text-white mb-10">
            Get in touch.
          </h2>
          <p className="text-xl md:text-3xl text-center text-zinc-400 font-medium tracking-tight leading-relaxed mb-24 whitespace-pre-line">
            {ct.desc}
          </p>

          <div className="mb-32">
            <div className="items-center flex flex-col">

              <div className="flex flex-col space-y-8 w-fit">

                <div className="flex items-center space-x-4 md:space-x-6">
                  <Mail className="text-zinc-400 w-8 h-8 md:w-10 md:h-10" strokeWidth={1.5} />
                  <span className="text-xl md:text-2xl font-bold text-white transition-colors tracking-tight">
                    {ct.email}
                  </span>
                </div>

                <div className="flex items-center space-x-4 md:space-x-6">
                  <Phone className="text-zinc-400 w-8 h-8 md:w-10 md:h-10" strokeWidth={1.5} />
                  <span className="text-xl md:text-2xl font-bold text-white transition-colors  tracking-tight">
                    {ct.phone}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div>

            <h3 className="text-3xl md:text-5xl font-bold uppercase text-center tracking-tighter text-white mb-10">
              our locations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Songdo Lab(HQ) */}
              <div 
                onClick={() => onAddressClick(ft.songdo, ft.songdoAddr)}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden group border border-white/10 transition-colors cursor-pointer"
              >
                <img 
                  src="https://i.postimg.cc/KYCLMJkm/kenkoa-eneoteg-bonsa.jpg" 
                  alt="Sondo Lab(HQ)" 
                  className="absolute inset-0 w-full h-full object-cover brightness-[0.4] group-hover:brightness-[0.5] group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                  <div className="flex items-center space-x-3">
                    <Building2 className="text-brand-light w-6 h-6" strokeWidth={2} />
                    <div>
                      <h4 className="text-xl font-bold text-white tracking-tight uppercase">{ft.songdo}</h4>
                      <p className="text-sm text-zinc-300">{lang === 'KOR' ? '인천' : 'Incheon'}</p>
                    </div>
                  </div>
                  <p className="text-zinc-300 text-sm md:text-base leading-relaxed whitespace-pre-line font-medium">
                    {ft.songdoAddr}
                  </p>
                </div>
              </div>

              {/* Goyang Lab */}
              <div 
                onClick={() => onAddressClick(ft.goyang, ft.goyangAddr)}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden group border border-white/10 transition-colors cursor-pointer"
              >
                <img 
                  src="https://i.postimg.cc/J0rbrtHB/goyangdeulon-aengkeosenteo.jpg" 
                  alt="Goyang Lab" 
                  className="absolute inset-0 w-full h-full object-cover brightness-[0.4] group-hover:brightness-[0.5] group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                  <div className="flex items-center space-x-3">
                    <FlaskConical className="text-brand-light w-6 h-6" strokeWidth={2} />
                    <div>
                      <h4 className="text-xl font-bold text-white tracking-tight uppercase">{ft.goyang}</h4>
                      <p className="text-sm text-zinc-300">{lang === 'KOR' ? '고양' : 'Goyang'}</p>
                    </div>
                  </div>
                  <p className="text-zinc-300 text-sm md:text-base leading-relaxed whitespace-pre-line font-medium">
                    {ft.goyangAddr}
                  </p>
                </div>
              </div>

              {/* Osan Factory */}
              <div 
                onClick={() => onAddressClick(ft.factory, ft.factoryAddr)}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden group border border-white/10 transition-colors mb-[10px] cursor-pointer"
              >
                <img 
                  src="https://i.postimg.cc/wTSQJqSf/kenkoa-eneoteg-osansa-eobjang.png" 
                  alt="Osan Factory" 
                  className="absolute inset-0 w-full h-full object-cover brightness-[0.4] group-hover:brightness-[0.5] group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                  <div className="flex items-center space-x-3">
                    <Factory className="text-brand-light w-6 h-6" strokeWidth={2} />
                    <div>
                      <h4 className="text-xl font-bold text-white tracking-tight uppercase">{ft.factory}</h4>
                      <p className="text-sm text-zinc-300">{lang === 'KOR' ? '오산' : 'Osan'}</p>
                    </div>
                  </div>
                  <p className="text-zinc-300 text-sm md:text-base leading-relaxed whitespace-pre-line font-medium">
                    {ft.factoryAddr}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
