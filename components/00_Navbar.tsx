
import React, { useState, useRef, useEffect, memo } from 'react';
import { Menu, X, Globe, ChevronDown } from 'lucide-react';
import { Language, translations } from '../translations';
import { ViewType } from '../App';

interface NavbarProps {
  scrolled: boolean;
  currentLang: Language;
  onLangChange: (lang: Language) => void;
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  onCompanySectionSelect?: (id: string) => void;
  onTechSectionSelect?: (id: string) => void;
  onSolutionSectionSelect?: (id: string) => void;
  forceTransparent?: boolean;
}

export const Navbar: React.FC<NavbarProps> = memo(({ scrolled, currentLang, onLangChange, currentView, onViewChange, onCompanySectionSelect, onTechSectionSelect, onSolutionSectionSelect, forceTransparent }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [isCompanyHovered, setIsCompanyHovered] = useState(false);
  const [isTechHovered, setIsTechHovered] = useState(false);
  const [isSolutionsHovered, setIsSolutionsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);
  
  const t = translations[currentLang].nav;
  const tc = translations[currentLang].company;
  const tt = translations[currentLang].tech;
  const ts = translations[currentLang].solutions;
  
  const isTransparent = forceTransparent || !scrolled;

  const LOGO_URL = "https://i.postimg.cc/6ptJ0cXw/kenkoa-eneoteg-logo-baegyeong-eobs-eum.png";

  const languages: { code: Language; label: string }[] = [
    { code: 'ENG', label: 'English' },
    { code: 'KOR', label: '한국어' },
  ];

  const companySublinks = [
    { id: 'c1', name: tc.c1 },
    { id: 'c2', name: tc.c2 },
    { id: 'c3', name: tc.c3 },
    { id: 'c4', name: tc.c4 },
  ];

  const techSublinks = [
    { id: 'p2', name: tt.p2 },
    { id: 'p3', name: tt.p3 },
    { id: 'p4', name: tt.p4 },
    { id: 'p1', name: tt.p1 },
  ];

  const solutionSublinks = [
    { id: 's1', name: ts.s1 },
    { id: 's2', name: ts.s2 },
    { id: 's3', name: ts.s3 },
    { id: 's4', name: ts.s4 },
  ];

  const navLinks: { name: string; view: ViewType; hasSub?: boolean }[] = [
    { name: t.company, view: 'company', hasSub: true },
    { name: t.tech, view: 'tech', hasSub: true },
    { name: t.solutions, view: 'solutions', hasSub: true },
    { name: t.news, view: 'news' },
    { name: t.contact, view: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY < 50) {
        setIsVisible(true);
      } else {
        const delta = currentScrollY - lastScrollY.current;
        if (delta > 10) {
          // Scrolling down
          setIsVisible(false);
          setIsCompanyHovered(false);
          setIsTechHovered(false);
          setIsSolutionsHovered(false);
          setIsLangDropdownOpen(false);
        } else if (delta < -10) {
          // Scrolling up
          setIsVisible(true);
        }
      }
      
      if (Math.abs(currentScrollY - lastScrollY.current) > 10 || currentScrollY < 50) {
        lastScrollY.current = currentScrollY;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsLangDropdownOpen(false);
      }
    };
    if (isLangDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isLangDropdownOpen]);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const handleViewChange = (v: ViewType) => {
    onViewChange(v);
    setIsMobileMenuOpen(false);
  };

  const handleCompanySubSelect = (id: string) => {
    if (onCompanySectionSelect) {
      onCompanySectionSelect(id);
    }
    setIsMobileMenuOpen(false);
    setIsCompanyHovered(false);
  };

  const handleTechSubSelect = (id: string) => {
    if (onTechSectionSelect) {
      onTechSectionSelect(id);
    }
    setIsMobileMenuOpen(false);
    setIsTechHovered(false);
  };

  const handleSolutionSubSelect = (id: string) => {
    if (onSolutionSectionSelect) {
      onSolutionSectionSelect(id);
    }
    setIsMobileMenuOpen(false);
    setIsSolutionsHovered(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isTransparent ? 'bg-transparent py-1' : 'glass-morphism py-1 border-none'} ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}>
      <div className="max-w-[1350px] mx-auto px-6 flex justify-between items-center">
        <button onClick={() => handleViewChange('home')} className="flex items-center group text-left">
          <img 
            src={LOGO_URL} 
            alt="KENCOA ENERTECH" 
            className="h-14 md:h-20 w-auto object-contain logo-brand group-hover:scale-105"
          />
        </button>

        <div className="hidden md:flex items-center space-x-10 text-[15px] font-bold tracking-widest uppercase h-full">
          {navLinks.map((link) => (
            <div 
              key={link.view} 
              className="relative py-2 group/nav"
              onMouseEnter={() => {
                if (link.view === 'company') setIsCompanyHovered(true);
                if (link.view === 'tech') setIsTechHovered(true);
                if (link.view === 'solutions') setIsSolutionsHovered(true);
              }}
              onMouseLeave={() => {
                if (link.view === 'company') setIsCompanyHovered(false);
                if (link.view === 'tech') setIsTechHovered(false);
                if (link.view === 'solutions') setIsSolutionsHovered(false);
              }}
            >
              <button
                onClick={() => handleViewChange(link.view)}
                className={`transition-all duration-300 relative flex items-center gap-1 ${currentView === link.view ? 'text-brand' : 'text-gray-300 hover:text-white hover:scale-105'}`}
              >
                {link.name}
                {link.hasSub && (
                  <ChevronDown 
                    size={14} 
                    className={`transition-transform duration-300 ${(link.view === 'company' && isCompanyHovered) || (link.view === 'tech' && isTechHovered) || (link.view === 'solutions' && isSolutionsHovered) ? 'rotate-180 text-brand' : ''}`} 
                  />
                )}
                {currentView === link.view && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-brand animate-in fade-in zoom-in duration-300"></span>
                )}
              </button>

              {/* Company Dropdown */}
              {link.view === 'company' && isCompanyHovered && (
                <div className="absolute top-full -left-7 pt-4 animate-in fade-in slide-in-from-top-2 duration-300 w-90">
                  <div className="bg-zinc-900/95 backdrop-blur-xl border border-white/5 rounded-2xl overflow-hidden shadow-2xl p-2">
                    {companySublinks.map((sub) => (
                      <button
                        key={sub.id}
                        onClick={() => handleCompanySubSelect(sub.id)}
                        className="w-full text-left px-5 py-3.5 text-[13px] font-black tracking-widest text-zinc-300 hover:text-white hover:bg-white/5 rounded-xl transition-all uppercase whitespace-nowrap"
                      >
                        {sub.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Technology Dropdown */}
              {link.view === 'tech' && isTechHovered && (
                <div className="absolute top-full -left-7 pt-4 animate-in fade-in slide-in-from-top-2 duration-300 w-90">
                  <div className="bg-zinc-900/95 backdrop-blur-xl border border-white/5 rounded-2xl overflow-hidden shadow-2xl p-2">
                    {techSublinks.map((sub) => (
                      <button
                        key={sub.id}
                        onClick={() => handleTechSubSelect(sub.id)}
                        className="w-full text-left px-5 py-3.5 text-[13px] font-black tracking-widest text-zinc-300 hover:text-white hover:bg-white/5 rounded-xl transition-all uppercase whitespace-nowrap"
                      >
                        {sub.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Solutions Dropdown */}
              {link.view === 'solutions' && isSolutionsHovered && (
                <div className="absolute top-full -left-7 pt-4 animate-in fade-in slide-in-from-top-2 duration-300 w-90">
                  <div className="bg-zinc-900/95 backdrop-blur-xl border border-white/5 rounded-2xl overflow-hidden shadow-2xl p-2">
                    {solutionSublinks.map((sub) => (
                      <button
                        key={sub.id}
                        onClick={() => handleSolutionSubSelect(sub.id)}
                        className="w-full text-left px-5 py-3.5 text-[13px] font-black tracking-widest text-zinc-300 hover:text-white hover:bg-white/5 rounded-xl transition-all uppercase whitespace-nowrap"
                      >
                        {sub.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
          
          <div className="relative" ref={dropdownRef}>
            <button 
              onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
              className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors border-l border-white/10 pl-8 ml-4"
            >
              <Globe className="w-4 h-4" />
              <span>{currentLang}</span>
              <ChevronDown className={`w-3 h-3 transition-transform ${isLangDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isLangDropdownOpen && (
              <div className="absolute right-0 mt-4 w-40 bg-zinc-900/95 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden shadow-2xl animate-in fade-in slide-in-from-top-2">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      onLangChange(l.code);
                      setIsLangDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 text-xs font-bold transition-colors ${currentLang === l.code ? 'text-brand bg-white/5' : 'text-gray-400 hover:bg-white/5'}`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <button className="md:hidden text-white p-2" onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[72px] bg-black/95 backdrop-blur-xl p-6 flex flex-col space-y-6 animate-in slide-in-from-right duration-300 overflow-y-auto pb-32">
          {navLinks.map((link) => (
            <div key={link.view} className="space-y-3">
              <button
                onClick={() => handleViewChange(link.view)}
                className={`text-2xl font-black uppercase tracking-tight text-left ${currentView === link.view ? 'text-brand' : 'text-white'}`}
              >
                {link.name}
              </button>
              {link.view === 'company' && (
                <div className="flex flex-col space-y-3 pl-4 border-l border-brand/20">
                  {companySublinks.map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => handleCompanySubSelect(sub.id)}
                      className="text-zinc-500 font-bold uppercase tracking-widest text-left text-sm hover:text-brand transition-colors whitespace-nowrap"
                    >
                      {sub.name}
                    </button>
                  ))}
                </div>
              )}
              {link.view === 'tech' && (
                <div className="flex flex-col space-y-3 pl-4 border-l border-brand/20">
                  {techSublinks.map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => handleTechSubSelect(sub.id)}
                      className="text-zinc-500 font-bold uppercase tracking-widest text-left text-sm hover:text-brand transition-colors whitespace-nowrap"
                    >
                      {sub.name}
                    </button>
                  ))}
                </div>
              )}
              {link.view === 'solutions' && (
                <div className="flex flex-col space-y-3 pl-4 border-l border-brand/20">
                  {solutionSublinks.map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => handleSolutionSubSelect(sub.id)}
                      className="text-zinc-500 font-bold uppercase tracking-widest text-left text-xs hover:text-brand transition-colors leading-relaxed whitespace-nowrap"
                    >
                      {sub.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="pt-8 border-t border-white/10 flex gap-4">
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => { onLangChange(l.code); setIsMobileMenuOpen(false); }}
                className={`px-6 py-3 rounded-full border text-[10px] font-black tracking-widest uppercase transition-all ${currentLang === l.code ? 'bg-white text-black border-white' : 'border-white/10 text-gray-500'}`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
});