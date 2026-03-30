import React from 'react';
import { Download, Copy, Check, Info } from 'lucide-react';
import { Language, translations } from '../translations';
import { PageHeader } from './PageHeader';

interface BrandProps { lang: Language; }

export const BrandAssets: React.FC<BrandProps> = ({ lang }) => {
  const t = translations[lang].brand;
  const BG_IMAGE = "https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80&w=2000";
  const LOGO_URL = "https://i.postimg.cc/MTHctmcj/kenkoa-eneoteg-logo-baegyeongjegeo.png";

  const [copiedColor, setCopiedColor] = React.useState<string | null>(null);
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedColor(text);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  const colors = [
    { 
      name: 'DEEP BLUE', 
      hex: '#2E5085', 
      rgb: '46, 80, 133', 
      cmyk: 'C88, M72, Y23, K6', 
      pantone: 'PANTONE 7462C', 
      desc: lang === 'KOR' 
        ? '켄코아의 메인 컬러는 최첨단 산업의 미래지향적인 특성을 의미하며, 기업의 신뢰와 기술력을 상징합니다.' 
        : 'The primary brand color signifies the future-oriented vision of the high-tech aerospace industry and symbolizes corporate trust and technology.' 
    },
    { 
      name: 'PURE WHITE', 
      hex: '#FFFFFF', 
      rgb: '255, 255, 255', 
      cmyk: 'C0, M0, Y0, K0', 
      pantone: '-', 
      desc: lang === 'KOR' 
        ? '청정하고 맑은 이미지를 내포하며, 전문적인 레이아웃의 기본 바탕이 되는 색상입니다.' 
        : 'Implies a clean and clear image, serving as the base color for professional layouts.' 
    },
  ];

  const GRID_LIGHT_COLOR = 'rgba(0, 48, 135, 0.08)';
  const GRID_DARK_COLOR = 'rgba(255, 255, 255, 0.05)';
  
  const gridStyles = {
    light: { 
      backgroundImage: `linear-gradient(to right, ${GRID_LIGHT_COLOR} 1px, transparent 1px), linear-gradient(to bottom, ${GRID_LIGHT_COLOR} 1px, transparent 1px)`, 
      backgroundPosition: 'center center', 
      backgroundColor: '#ffffff' 
    },
    dark: { 
      backgroundImage: `linear-gradient(to right, ${GRID_DARK_COLOR} 1px, transparent 1px), linear-gradient(to bottom, ${GRID_DARK_COLOR} 1px, transparent 1px)`, 
      backgroundPosition: 'center center', 
      backgroundColor: '#09090b' 
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <PageHeader 
        label={t.label} 
        title1={t.title1}
        backgroundImage={BG_IMAGE} 
      />
      
      <div className="container mx-auto px-6 py-32 space-y-48">
        {/* Intro */}
        <section className="max-w-4xl mx-auto text-center space-y-8">
          <p className="text-zinc-300 font-bold uppercase tracking-widest text-base leading-relaxed">
            {t.desc}
          </p>
          <div className="flex justify-center">
            <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white px-8 py-4 rounded-full border border-white/10 transition-all font-bold uppercase tracking-widest text-[11px]">
              <Download size={16} className="text-brand-light" />
              {t.guide} (.PDF)
            </button>
          </div>
        </section>

        {/* Logo Guide */}
        <section className="space-y-16">
          <div className="flex items-center space-x-6">
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">
              {t.logoVars}
            </h2>
            <div className="h-px flex-grow bg-white/5"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Light Version */}
            <div 
              style={gridStyles.light} 
              className="relative aspect-video w-full rounded-none border border-white/5 overflow-hidden flex flex-col [background-size:24px_24px] md:[background-size:28px_28px] group transition-all hover:shadow-[0_0_50px_rgba(255,255,255,0.05)]"
            >
              <div className="flex-1 flex items-center justify-center p-12">
                <div className="relative z-10 h-36 md:h-56 aspect-[3.5/1] flex items-center justify-center">
                  <img src={LOGO_URL} alt="Logo Light" className="h-full w-full object-contain" />
                </div>
              </div>
              <div className="absolute bottom-10 left-10 md:bottom-12 md:left-12">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-1 leading-none">
                  LIGHT BACKGROUND / DEFAULT
                </h4>
                <div className="w-8 h-[2px] bg-brand/30"></div>
              </div>
              <button className="absolute bottom-10 right-10 md:bottom-12 md:right-12 p-3.5 bg-gray-50 text-gray-400 hover:text-brand hover:bg-brand/10 rounded-full transition-all active:scale-90 shadow-sm border border-gray-100">
                <Download size={22} />
              </button>
            </div>

            {/* Dark Version */}
            <div 
              style={gridStyles.dark} 
              className="relative aspect-video w-full rounded-none border border-white/5 overflow-hidden flex flex-col [background-size:24px_24px] md:[background-size:28px_28px] group transition-all hover:shadow-[0_0_50px_rgba(0,0,0,0.5)]"
            >
              <div className="flex-1 flex items-center justify-center p-12">
                <div className="relative z-10 h-36 md:h-56 aspect-[3.5/1] flex items-center justify-center">
                  <img src={LOGO_URL} alt="Logo Dark" className="h-full w-full object-contain logo-brand" />
                </div>
              </div>
              <div className="absolute bottom-10 left-10 md:bottom-12 md:left-12">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600 mb-1 leading-none">
                  DARK BACKGROUND / ALTERNATIVE
                </h4>
                <div className="w-8 h-[2px] bg-white/10"></div>
              </div>
              <button className="absolute bottom-10 right-10 md:bottom-12 md:right-12 p-3.5 bg-white/5 text-zinc-500 hover:text-white hover:bg-white/10 rounded-full transition-all active:scale-90 shadow-sm border border-white/5">
                <Download size={22} />
              </button>
            </div>
          </div>
        </section>

        {/* Colors Section */}
        <section className="space-y-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-6 max-w-2xl">
              <div className="flex items-center space-x-6">
                <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">
                  {t.colors}
                </h2>
                <div className="h-px flex-grow bg-white/5"></div>
              </div>
              <p className="text-zinc-400 text-sm md:text-base leading-relaxed font-medium">
                {lang === 'KOR' 
                  ? '색상은 기업의 이미지를 나타내는데 아주 중요한 역할을 합니다. 따라서 색을 사용할 경우 규정된 색상을 사용하여 기업의 이미지를 최대한 살려야 합니다.' 
                  : 'Color plays a crucial role in representing the corporate image. Therefore, regulated colors must be used to maximize the corporate identity.'}
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {colors.map((color) => (
              <div 
                key={color.hex} 
                className="bg-zinc-900/40 rounded-[1rem] p-10 border border-white/5 flex flex-col lg:flex-row gap-10 hover:border-brand/30 transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
                  <Info size={120} />
                </div>
                
                <div 
                  className={`aspect-square rounded-[1rem] w-full lg:w-48 shrink-0 shadow-2xl relative overflow-hidden flex items-end p-6 group/swatch`}
                  style={{ 
                    backgroundColor: color.hex, 
                    border: color.hex === '#FFFFFF' ? '1px solid rgba(0,0,0,0.1)' : 'none' 
                  }}
                >
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover/swatch:opacity-100 transition-opacity flex items-center justify-center">
                    <button 
                      onClick={() => copyToClipboard(color.hex)} 
                      className="p-4 bg-black/20 backdrop-blur-md rounded-full text-white hover:bg-black/40 transition-all active:scale-90"
                    >
                      {copiedColor === color.hex ? <Check size={24} /> : <Copy size={24} />}
                    </button>
                  </div>
                  <span className={`font-black text-lg tracking-tighter ${color.hex === '#FFFFFF' ? 'text-black' : 'text-white'}`}>
                    {color.hex}
                  </span>
                </div>

                <div className="space-y-6 flex-1">
                  <div className="space-y-2">
                    <h4 className="text-2xl font-black uppercase tracking-tight text-white">{color.name}</h4>
                    <div className="h-1 w-12 bg-brand rounded-full"></div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">CMYK</p>
                      <p className="text-xs font-bold text-zinc-300">{color.cmyk}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">RGB</p>
                      <p className="text-xs font-bold text-zinc-300">{color.rgb}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">PANTONE</p>
                      <p className="text-xs font-bold text-brand-light">{color.pantone}</p>
                    </div>
                  </div>
                  <p className="text-xs md:text-sm text-zinc-400 leading-relaxed pt-2 border-t border-white/5">
                    {color.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Typography Section */}
        <section className="space-y-16">
          <div className="flex items-center space-x-6">
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">
              {t.typography}
            </h2>
            <div className="h-px flex-grow bg-white/5"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 bg-zinc-950 p-12 md:p-20 rounded-[1rem] border border-white/5 space-y-10">
              <h3 className="text-8xl font-black italic tracking-tighter text-brand-light">Inter</h3>
              <div className="space-y-4">
                <p className="text-sm font-bold text-zinc-500 uppercase tracking-[0.3em]">
                  Primary Typeface
                </p>
                <p className="text-zinc-400 leading-relaxed text-sm">
                  Designed for high legibility and technical precision, the Inter font family aligns with our commitment to engineering excellence and digital clarity.
                </p>
              </div>
              <div className="pt-8 border-t border-white/5 flex flex-col space-y-3">
                <span className="text-[12px] font-black uppercase tracking-widest">
                  ABCDEFGHIJKLMNOPQRSTUVWXYZ
                </span>
                <span className="text-[12px] font-medium uppercase tracking-widest text-zinc-600">
                  abcdefghijklmnopqrstuvwxyz
                </span>
                <span className="text-[12px] font-black tracking-widest text-brand">
                  0123456789 !@#$%^&*
                </span>
              </div>
            </div>
            
            <div className="lg:col-span-7 space-y-6">
              {[ 
                { label: 'Headline ExtraBold', size: '72px', className: 'text-5xl md:text-7xl font-black italic tracking-tighter' }, 
                { label: 'Subhead Bold', size: '32px', className: 'text-3xl md:text-4xl font-bold uppercase tracking-tight' }, 
                { label: 'Body Regular', size: '16px', className: 'text-lg md:text-xl text-zinc-400 font-medium' }, 
                { label: 'Labels Black', size: '12px', className: 'text-xs font-black uppercase tracking-[0.5em] text-brand-light' }, 
              ].map((font, i) => (
                <div 
                  key={i} 
                  className="p-10 bg-zinc-900/30 rounded-3xl border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:bg-zinc-900/50 transition-all"
                >
                  <span className={font.className}>The future of flight</span>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-1">
                      {font.label}
                    </p>
                    <p className="text-[10px] font-bold text-brand uppercase">
                      {font.size}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};