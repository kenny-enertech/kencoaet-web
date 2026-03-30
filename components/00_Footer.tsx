
import React from 'react';
import { Linkedin, Twitter, Youtube, Mail, MapPin } from 'lucide-react';
import { Language, translations } from '../translations';
import { ViewType } from '../App';

interface FooterProps {
  lang: Language;
  onAddressClick: (title: string, address: string) => void;
  onViewChange: (view: ViewType) => void;
  currentView: ViewType;
}

export const Footer: React.FC<FooterProps> = ({ lang, onAddressClick, onViewChange, currentView }) => {
  const t = translations[lang].footer;
  const LOGO_URL = "https://i.postimg.cc/MTHctmcj/kenkoa-eneoteg-logo-baegyeongjegeo.png";

  const handleLinkClick = (e: React.MouseEvent, view: ViewType) => {
    e.preventDefault();
    onViewChange(view);
    window.scrollTo(0, 0);
  };

  const socialLinks = [
    { Icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
    { Icon: Twitter, label: 'Twitter', href: 'https://twitter.com' },
    { Icon: Youtube, label: 'YouTube', href: 'https://www.youtube.com/@kencoaaerospace1170' },
    { Icon: Mail, label: 'Email', href: 'mailto:enertech@kencoa.com' },
  ];

  return (
    <footer className="bg-zinc-950 pt-24 pb-12 border-t border-white/5">
      <div className="max-w-[1350px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-20">
          <div className="lg:col-span-2 space-y-6">
            <button onClick={(e) => handleLinkClick(e, 'home')} className="flex items-center leading-none select-none text-left group">
              <img src={LOGO_URL} alt="KENCOA ENERTECH" className="h-16 md:h-32 w-auto object-contain logo-brand group-hover:scale-105" />
            </button>
            <p className="text-gray-300 font-medium leading-relaxed text-base max-w-none whitespace-pre-line">{t.desc}</p>
            <div className="flex space-x-4">
              {socialLinks.map(({ Icon, label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all"><Icon className="w-4 h-4" /></a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-white uppercase tracking-wider text-lg">Categories</h4>
            <ul className="space-y-4 text-gray-300 font-bold text-sm normal-case tracking-widest text-left">
              <li><button onClick={(e) => handleLinkClick(e, 'company')} className="hover:text-brand-light transition-colors">ABOUT COMPANY</button></li>
              <li><button onClick={(e) => handleLinkClick(e, 'tech')} className="hover:text-brand-light transition-colors">CORE TECHNOLOGY</button></li>
              <li><button onClick={(e) => handleLinkClick(e, 'solutions')} className="hover:text-brand-light transition-colors">OUR SOLUTIONS</button></li>
              <li><button onClick={(e) => handleLinkClick(e, 'news')} className="hover:text-brand-light transition-colors">NEWSROOM</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-white uppercase tracking-wider text-lg">Support</h4>
            <ul className="space-y-4 text-gray-300 font-bold text-sm normal-case tracking-widest text-left">
              <li><button onClick={(e) => handleLinkClick(e, 'contact')} className="hover:text-brand-light transition-colors uppercase">CONTACT</button></li>
              <li><button onClick={(e) => handleLinkClick(e, 'careers')} className="hover:text-brand-light transition-colors uppercase">CAREERS</button></li>
              <li><button onClick={(e) => handleLinkClick(e, 'ir')} className="hover:text-brand-light transition-colors uppercase">IR CENTER</button></li>
              <li><button onClick={(e) => handleLinkClick(e, 'brand')} className="hover:text-brand-light transition-colors uppercase">BRAND ASSETS</button></li>
            </ul>
          </div>
          <div className="lg:col-span-2">
            <h4 className="font-bold mb-6 text-white uppercase tracking-wider text-lg text-left">{t.officeTitle}</h4>
            <ul className="space-y-6 text-gray-300 font-medium text-sm leading-relaxed">
              <li className="flex items-start">
                <button
                  onClick={() => onAddressClick(t.songdo, t.songdoAddr)}
                  className="flex items-start text-left space-x-3 group hover:text-white transition-colors"
                >
                  <MapPin size={14} className="text-brand-light shrink-0 mt-0.5" />
                  <div className="flex flex-col">
                    <span className="font-bold text-sm">{t.songdo}</span>
                    <span className="whitespace-pre-line text-sm opacity-80">{t.songdoAddr}</span>
                  </div>
                </button>
              </li>
              <li className="flex items-start">
                <button
                  onClick={() => onAddressClick(t.goyang, t.goyangAddr)}
                  className="flex items-start text-left space-x-3 group hover:text-white transition-colors "
                >
                  <MapPin size={14} className="text-brand-light shrink-0 mt-0.5" />
                  <div className="flex flex-col">
                    <span className="font-bold text-sm">{t.goyang}</span>
                    <span className="whitespace-pre-line text-sm opacity-80">{t.goyangAddr}</span>
                  </div>
                </button>
              </li>
              <li className="flex items-start">
                <button
                  onClick={() => onAddressClick(t.factory, t.factoryAddr)}
                  className="flex items-start text-left space-x-3 group hover:text-white transition-colors"
                >
                  <MapPin size={14} className="text-brand-light shrink-0 mt-0.5" />
                  <div className="flex flex-col">
                    <span className="font-bold text-sm">{t.factory}</span>
                    <span className="whitespace-pre-line text-sm opacity-80">{t.factoryAddr}</span>
                  </div>
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-left">
          <p className="text-gray-300 text-sm font-bold tracking-widest uppercase">{t.rights}</p>
          <div className="flex space-x-8 text-sm text-gray-300 font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};