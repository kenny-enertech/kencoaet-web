
import React, { useEffect } from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { Language, translations } from '../translations';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  certId: string | null;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ isOpen, onClose, lang, certId }) => {
  const ct = translations[lang].cert;
  const AS9100D_IMAGE = "https://i.postimg.cc/7PpvC2Sm/00038739-AS9100-ENGUS-UKAS-injeungseo-1p.png";
  const ISO9001_IMAGE = "https://i.postimg.cc/FHnhqcgh/ISO-9001-2015-injeungseo-1p.png";
  const ISO14001_IMAGE = "https://i.postimg.cc/jSSht8Ck/ISO-14001-Rev-2025-Kor-1p.png";

  const getCertData = () => {
    switch (certId) {
      case 'ISO9001':
        return {
          image: ISO9001_IMAGE,
          title: 'ISO 9001',
          qms: lang === 'KOR' ? '품질 경영 시스템' : 'QUALITY MANAGEMENT SYSTEM'
        };
      case 'ISO14001':
        return {
          image: ISO14001_IMAGE,
          title: 'ISO 14001',
          qms: lang === 'KOR' ? '환경 경영 시스템' : 'ENVIRONMENTAL MANAGEMENT SYSTEM'
        };
      default:
        return {
          image: AS9100D_IMAGE,
          title: 'AS9100D',
          qms: ct.qms
        };
    }
  };

  const { image: certImage, title: certTitle, qms: qmsText } = getCertData();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-title"
    >
      {/* Backdrop: Reduced opacity and blur for background visibility */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity animate-in fade-in duration-500"
        onClick={onClose}
      />
      
      {/* Modal Content Wrapper */}
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#fdfdfd] rounded-[2rem] overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.5)] flex flex-col scale-in-center border border-white/10">
        
        {/* Modern Minimal Header */}
        <div className="px-8 py-5 border-b border-gray-100 flex items-center justify-between bg-white/80 backdrop-blur-md z-30 shrink-0">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-brand/5 rounded-2xl flex items-center justify-center">
              <ShieldCheck className="text-brand w-6 h-6" />
            </div>
            <div>
              <h3 id="cert-title" className="text-xl font-black tracking-tight text-gray-900">{certTitle}</h3>
              <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.3em]">{qmsText}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
             <button 
              onClick={onClose}
              className="p-3 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all active:scale-90"
              aria-label="Close modal"
            >
              <X size={28} />
            </button>
          </div>
        </div>

        {/* Certificate Display Area */}
        <div className="flex-1 overflow-y-auto p-6 md:p-12 bg-zinc-100/50 flex flex-col items-center">
          <div className="relative w-full max-w-[700px] group">
            {/* The Actual Certificate Image */}
            <div className="bg-white shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-200 rounded-sm overflow-hidden p-1">
               <img 
                src={certImage} 
                alt={`${certTitle} Official Document`} 
                className="w-full h-auto block brightness-[0.98] contrast-[1.02]"
                loading="eager"
              />
            </div>

            {/* User Requested Overlay Look: Shield + ACTIVE Badge */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none animate-in zoom-in fade-in duration-700 delay-300">
               <div className="bg-white/20 backdrop-blur-sm p-8 rounded-full border border-white/30 shadow-2xl mb-4">
                  <ShieldCheck size={80} className="text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]" />
               </div>
               <div className="bg-brand px-10 py-3 rounded-full shadow-[0_10px_30px_rgba(0,102,204,0.4)] border border-white/20">
                  <span className="text-white text-xl md:text-2xl font-black tracking-[0.2em] uppercase">ACTIVE</span>
               </div>
            </div>

            {/* Article corners / accentuation */}
            <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-brand/20 rounded-tl-2xl"></div>
            <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-brand/20 rounded-br-2xl"></div>
          </div>
          
          {/* Metadata Text */}
          <div className="mt-12 max-w-2xl text-center space-y-4 pb-12">
            <h4 className="text-gray-900 font-black text-2xl uppercase tracking-tight">{ct.companyName}</h4>
            <p className="text-gray-500 text-sm font-medium leading-relaxed italic">
              "{ct.scopeDesc}"
            </p>
            {certId === 'AS9100D' && (
              <div className="flex flex-wrap justify-center gap-4 text-[11px] font-black text-gray-400 uppercase tracking-widest pt-4">
                <span className="bg-gray-100 px-4 py-2 rounded-lg">{ct.issueDate}</span>
                <span className="bg-gray-100 px-4 py-2 rounded-lg">{ct.expiryDate}</span>
              </div>
            )}
          </div>
        </div>

        {/* Footer info */}
        <div className="px-8 py-4 bg-white border-t border-gray-100 flex justify-center shrink-0">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] text-center">
            {lang === 'KOR' ? '켄코아에너텍 공식 품질 인증 데이터베이스' : 'KENCOA ENERTECH OFFICIAL QUALITY RECORDS'}
          </p>
        </div>
      </div>
    </div>
  );
};
