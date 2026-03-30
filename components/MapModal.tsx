
import React, { useEffect, useRef } from 'react';
import { X, MapPin, ExternalLink } from 'lucide-react';

interface MapModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  address: string;
}

export const MapModal: React.FC<MapModalProps> = ({ isOpen, onClose, title, address }) => {
  const modalRef = useRef<HTMLDivElement>(null);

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

  // Use a reliable search embed URL
  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  const externalMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop: Reduced opacity and blur for background visibility */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity animate-in fade-in duration-300"
        onClick={onClose}
      />
      
      <div 
        ref={modalRef}
        className="relative w-full max-w-5xl bg-zinc-900 rounded-[1.5rem] overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.6)] border border-white/10 flex flex-col scale-in-center"
      >
        {/* Modal Header */}
        <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between bg-zinc-900/50 backdrop-blur-md">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-brand/10 rounded-2xl flex items-center justify-center">
              <MapPin className="text-brand-light w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white">{title}</h3>
              <p className="text-zinc-500 text-sm font-medium">{address}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <a 
              href={externalMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 text-zinc-400 hover:text-white hover:bg-white/5 rounded-xl transition-all"
              title="Open in Google Maps"
            >
              <ExternalLink size={24} />
            </a>
            <button 
              onClick={onClose}
              className="p-3 text-zinc-400 hover:text-white hover:bg-white/5 rounded-xl transition-all"
              aria-label="Close"
            >
              <X size={28} />
            </button>
          </div>
        </div>

        {/* Map Container */}
        <div className="flex-1 min-h-[400px] md:min-h-[600px] relative bg-zinc-950">
          <iframe
            src={mapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={title}
            className="absolute inset-0"
          ></iframe>
        </div>
        
        {/* Footer info */}
        <div className="px-8 py-4 bg-zinc-900 border-t border-white/5 flex justify-center">
            <button 
              onClick={onClose}
              className="text-zinc-500 hover:text-white text-xs font-bold uppercase tracking-[0.2em] transition-colors"
            >
              Click background to close
            </button>
        </div>
      </div>
    </div>
  );
};
