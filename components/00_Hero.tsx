
import React, { useState } from 'react';
import { Play, X } from 'lucide-react';
import { Language, translations } from '../translations';
import { ViewType } from '../App';

interface HeroProps {
  lang: Language;
  onViewChange: (view: ViewType) => void;
}

const HERO_IMAGE = "https://i.postimg.cc/1zvcKZcf/enjin-imiji.jpg";

export const Hero: React.FC<HeroProps> = ({ lang, onViewChange }) => {
  const t = translations[lang].hero;
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Static Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src={HERO_IMAGE} 
          alt="Kencoa Enertech Hero" 
          className="w-full h-full object-cover brightness-[0.6] scale-105"
        />
      </div>
      


      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 max-w-7xl mx-auto space-y-8">
        <div className="space-y-4">
          <h2 className="text-brand font-bold uppercase tracking-[0.5em] text-base md:text-lg animate-fade-in-up">
            {t.top}
          </h2>
          <h1 className="text-4xl md:text-6xl font-bold tracking-normal text-shadow leading-normal uppercase animate-fade-in-up delay-100">
            {t.title1} <br />
            <span className="text-4xl md:text-6xl font-bold tracking-normal text-shadow leading-norma1 uppercase animate-fade-in-up delay-100">{t.title2}</span>
          </h1>
        </div>
        
        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-2 text-sm md:text-xl font-semibold tracking-[0.2em] text-gray-100 uppercase animate-fade-in-up delay-200">
          <span>{t.aerospace}</span>
          <span className="w-1.5 h-1.5 bg-brand rounded-full hidden sm:inline-block"></span>
          <span>{t.defence}</span>
          <span className="w-1.5 h-1.5 bg-brand rounded-full hidden sm:inline-block"></span>
          <span>{t.mobility}</span>
          <span className="w-1.5 h-1.5 bg-brand rounded-full hidden sm:inline-block"></span>
          <span>{t.ai}</span>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6 pt-8 animate-fade-in-up delay-300">
          <button 
            onClick={() => onViewChange('company')}
            className="bg-white text-black px-12 py-4 rounded-full font-bold text-lg hover:bg-brand hover:text-white transition-all duration-300 shadow-xl shadow-white/5 uppercase tracking-widest"
          >
            {t.explore}
          </button>
          <button 
            onClick={() => setIsVideoOpen(true)}
            className="flex items-center space-x-3 text-white font-semibold hover:text-brand transition-colors group"
          >
            <div className="w-12 h-12 border border-white/30 rounded-full flex items-center justify-center group-hover:border-brand transition-colors">
              <Play className="fill-white w-3 h-3" />
            </div>
            <span className="uppercase tracking-widest text-sm">{t.vision}</span>
          </button>
        </div>
      </div>

      {isVideoOpen && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md transition-all duration-300 p-4"
          onClick={() => setIsVideoOpen(false)}
        >
          <button 
            onClick={(e) => { e.stopPropagation(); setIsVideoOpen(false); }}
            className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors p-2 z-[110]"
            aria-label="Close video"
          >
            <X size={32} />
          </button>
          <div 
            className="w-full max-w-5xl aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/10 scale-in-center bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe 
              className="w-full h-full rounded-2xl shadow-2xl border border-white/10"
              src="https://www.youtube.com/embed/PwwCnK83PAI?rel=0&enablejsapi=1"
              title="Kencoa Aerospace Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
};