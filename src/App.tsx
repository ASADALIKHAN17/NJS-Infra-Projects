"use client";

import {useState} from 'react';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {AboutTurnkeySection} from './components/AboutTurnkeySection';
import {ScopeSelection, ServicesSection} from './components/ServicesSection';
import {AreasWeServeSection} from './components/AreasWeServeSection';
import {GallerySection} from './components/GallerySection';
import {FaqSection} from './components/FaqSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';

export default function App() {
  const [preselectedScope, setPreselectedScope] =
    useState<ScopeSelection>('Full Turnkey Solution');
  const [preselectedSpaceType, setPreselectedSpaceType] = useState<'Residential' | 'Commercial'>(
    'Residential'
  );

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleSelectServiceForInquiry = (
    scope: ScopeSelection,
    spaceType: 'Residential' | 'Commercial'
  ) => {
    setPreselectedScope(scope);
    setPreselectedSpaceType(spaceType);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <Header onRequestSiteVisit={scrollToContact} />
      <main>
        <HeroSection onRequestSiteVisit={scrollToContact} />
        <AboutTurnkeySection />
        <ServicesSection onSelectServiceForInquiry={handleSelectServiceForInquiry} />
        <AreasWeServeSection />
        <GallerySection onRequestSiteVisit={scrollToContact} />
        <FaqSection />
        <ContactSection
          preselectedScope={preselectedScope}
          preselectedSpaceType={preselectedSpaceType}
        />
      </main>
      <Footer />
    </div>
  );
}
