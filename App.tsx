import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Navbar } from './components/00_Navbar';
import { Hero } from './components/00_Hero';
import { Company } from './components/01_Company';
import { Technology } from './components/02_Technology';
import { Solutions } from './components/03_Solutions';
import { SolutionDetail } from './components/03_SolutionsDetail';
import { News } from './components/04_News';
import { NewsDetail } from './components/04_NewsDetail';
import { Contact } from './components/05_Contact';
import { Careers } from './components/06_Careers';
import { IRCenter } from './components/07_IR';
import { BrandAssets } from './components/08_BrandAssets';
import { Footer } from './components/00_Footer';
import { MapModal } from './components/MapModal';
import { CertificateModal } from './components/CertificateModal';
import { Language } from './translations';

export type ViewType = 
  | 'home' | 'company' | 'tech' | 'solutions' 
  | 'news' | 'news-detail' | 'contact' | 'careers' | 'ir' | 'brand'
  | 'sol-aerospace' | 'sol-railway' | 'sol-lev' | 'sol-defense';

const App = () => {
  const [view, setView] = useState<ViewType>('home');
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState<Language>('KOR');
  const [mapConfig, setMapConfig] = useState<{ title: string; address: string } | null>(null);
  const [selectedCert, setSelectedCert] = useState<string | null>(null);
  const [selectedNewsId, setSelectedNewsId] = useState<string | null>(null);
  const [techTarget, setTechTarget] = useState<{ id: string; timestamp: number } | null>(null);
  const [companyTarget, setCompanyTarget] = useState<{ id: string; timestamp: number } | null>(null);
  const [isNavTransparentOverride, setIsNavTransparentOverride] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!techTarget && !companyTarget) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      setIsNavTransparentOverride(false);
    }
  }, [view, techTarget, companyTarget]);

  const handleOpenMap = useCallback((title: string, address: string) => {
    setMapConfig({ title, address });
  }, []);

  const handleCloseMap = useCallback(() => {
    setMapConfig(null);
  }, []);

  const handleTechSectionSelect = useCallback((sectionId: string) => {
    setTechTarget({ id: sectionId, timestamp: Date.now() });
    setView('tech');
  }, []);

  const handleCompanySectionSelect = useCallback((sectionId: string) => {
    setCompanyTarget({ id: sectionId, timestamp: Date.now() });
    setView('company');
  }, []);

  const handleViewChange = useCallback((v: ViewType) => {
    setTechTarget(null);
    setCompanyTarget(null);
    setView(v);
  }, []);

  const handleNewsSelect = useCallback((id: string) => {
    setSelectedNewsId(id);
    setView('news-detail');
  }, []);

  const transitionKey = useMemo(() => {
    return view;
  }, [view]);

  const renderView = useMemo(() => {
    switch (view) {
      case 'home': 
        return <Hero lang={lang} onViewChange={handleViewChange} />;
      case 'company': 
        return <Company lang={lang} onOpenCert={(id) => setSelectedCert(id)} targetId={companyTarget?.id} targetTimestamp={companyTarget?.timestamp} />;
      case 'tech': 
        return (
          <Technology 
            lang={lang} 
            targetId={techTarget?.id} 
            targetTimestamp={techTarget?.timestamp}
            onHeaderInView={setIsNavTransparentOverride}
            onSectionSelect={handleTechSectionSelect}
            onViewChange={handleViewChange}
          />
        );
      case 'solutions': 
        return <Solutions lang={lang} onViewChange={handleViewChange} />;
      case 'sol-aerospace': 
        return <SolutionDetail lang={lang} type="aerospace" />;
      case 'sol-railway': 
        return <SolutionDetail lang={lang} type="railway" />;
      case 'sol-lev': 
        return <SolutionDetail lang={lang} type="lev" />;
      case 'sol-defense': 
        return <SolutionDetail lang={lang} type="defense" />;
      case 'news': 
        return <News lang={lang} onNewsSelect={handleNewsSelect} />;
      case 'news-detail': 
        return (
          <NewsDetail 
            lang={lang} 
            articleId={selectedNewsId} 
            onBack={() => setView('news')} 
          />
        );
      case 'contact': 
        return <Contact lang={lang} onAddressClick={handleOpenMap} />;
      case 'careers': 
        return <Careers lang={lang} onViewChange={handleViewChange} />;
      case 'ir': 
        return <IRCenter lang={lang} />;
      case 'brand': 
        return <BrandAssets lang={lang} />;
      default: 
        return <Hero lang={lang} onViewChange={handleViewChange} />;
    }
  }, [view, lang, handleOpenMap, techTarget, companyTarget, handleViewChange, handleTechSectionSelect, handleNewsSelect, selectedNewsId]);

  return (
    <div className="min-h-screen bg-black overflow-x-hidden text-white selection:bg-brand flex flex-col font-sans">
      <Navbar 
        scrolled={scrolled} 
        currentLang={lang} 
        onLangChange={setLang} 
        currentView={view}
        onViewChange={handleViewChange}
        onCompanySectionSelect={handleCompanySectionSelect}
        onTechSectionSelect={handleTechSectionSelect}
        onSolutionSectionSelect={(id) => {
          const viewMap: Record<string, ViewType> = {
            s1: 'sol-aerospace',
            s2: 'sol-railway',
            s3: 'sol-lev',
            s4: 'sol-defense'
          };
          handleViewChange(viewMap[id] || 'solutions');
        }}
        forceTransparent={isNavTransparentOverride}
      />
      
      <main key={transitionKey} className="flex-grow animate-page-entry">
        {renderView}
      </main>

      <Footer 
        lang={lang} 
        onAddressClick={handleOpenMap} 
        onViewChange={handleViewChange} 
        currentView={view} 
      />
      
      <MapModal 
        isOpen={!!mapConfig}
        onClose={handleCloseMap}
        title={mapConfig?.title || ''}
        address={mapConfig?.address || ''}
      />

      <CertificateModal 
        isOpen={!!selectedCert} 
        certId={selectedCert}
        onClose={() => setSelectedCert(null)} 
        lang={lang} 
      />
    </div>
  );
};

export default App;