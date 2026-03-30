
import React from 'react';

interface PageHeaderProps {
  label: string;
  title1: string;
  title2: string;
  backgroundImage: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ 
  label, 
  title1,
  backgroundImage
}) => {
  return (
    <div className="relative h-screen min-h-[400px] md:min-h-[500px] w-full flex items-center justify-center overflow-hidden bg-[#050505]">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <img 
          src={backgroundImage} 
          alt={title1} 
          className="w-full h-full object-cover opacity-80 scale-105 transition-transform duration-[20s] ease-out hover:scale-100"
          onLoad={(e) => (e.currentTarget.style.opacity = '0.8')}
        />
      </div>
      
      {/* Visual Overlay Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/30 to-black/30 z-[1]"></div>

      {/* Content Layer */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
        <div className="absolute bottom-full mb-6 inline-flex items-center space-x-3 animate-fade-in-up whitespace-nowrap">
          <div className="w-8 h-[1px] bg-brand/60"></div>
          <span className="text-brand-light font-medium tracking-[0.3em] uppercase text-xs md:text-base">
            {label}
          </span>
          <div className="w-8 h-[1px] bg-brand/60"></div>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter uppercase text-white animate-fade-in-up delay-100 leading-none">
          {title1}
        </h1>
      </div>
      
      {/* Scroll indicator - simplified */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-fade-in-up delay-300 flex flex-col items-center">
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent"></div>
      </div>
    </div>
  );
};
