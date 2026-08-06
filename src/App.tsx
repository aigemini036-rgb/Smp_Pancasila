import React, { useState, useEffect } from 'react';
import { ScrollProgress } from './components/ScrollProgress';
import { LoadingScreen } from './components/LoadingScreen';
import { BackToTop } from './components/BackToTop';
import { FloatingAnnouncement } from './components/FloatingAnnouncement';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PrincipalWelcome } from './components/PrincipalWelcome';
import { AboutAndValues } from './components/AboutAndValues';
import { VisionMission } from './components/VisionMission';
import { StatsCounter } from './components/StatsCounter';
import { WhyChooseUs } from './components/WhyChooseUs';
import { FacilitiesSection } from './components/FacilitiesSection';
import { VirtualTourModal } from './components/VirtualTourModal';
import { ExtracurricularSection } from './components/ExtracurricularSection';
import { AchievementsSection } from './components/AchievementsSection';
import { NewsSection } from './components/NewsSection';
import { AnnouncementsSection } from './components/AnnouncementsSection';
import { GallerySection } from './components/GallerySection';
import { PPDBPortal } from './components/PPDBPortal';
import { PreRegistrationModal } from './components/PreRegistrationModal';
import { ContactSection } from './components/ContactSection';
import { FAQSection } from './components/FAQSection';
import { SearchModal } from './components/SearchModal';
import { AIAssistantModal } from './components/AIAssistantModal';
import { Footer } from './components/Footer';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [aiModalOpen, setAiModalOpen] = useState<boolean>(false);
  const [virtualTourOpen, setVirtualTourOpen] = useState<boolean>(false);
  const [preRegOpen, setPreRegOpen] = useState<boolean>(false);

  // Keyboard shortcut Ctrl/Cmd + K for search modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Dark Mode html class toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleExploreClick = () => {
    const el = document.getElementById('profil');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenPPDB = () => {
    const el = document.getElementById('ppdb');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9F5] dark:bg-[#12180E] text-[#4A4A4A] dark:text-[#E2E8F0] selection:bg-[#729144] selection:text-white transition-colors duration-300 font-sans">
      {/* Reading Progress Indicator */}
      <ScrollProgress />

      {/* Initial Animated Loader */}
      <LoadingScreen />

      {/* Back To Top Floating Button */}
      <BackToTop />

      {/* Floating Announcement Banner */}
      <FloatingAnnouncement onOpenPPDB={() => setPreRegOpen(true)} />

      {/* Sticky Header Navigation */}
      <Navbar
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAI={() => setAiModalOpen(true)}
        onOpenPPDB={handleOpenPPDB}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Main Page Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onOpenPPDB={() => setPreRegOpen(true)}
          onExploreClick={handleExploreClick}
        />

        {/* 2. Principal Welcome */}
        <PrincipalWelcome />

        {/* 3. About School & 6 Profil Pelajar Pancasila */}
        <AboutAndValues />

        {/* 4. Vision, Mission & Goals */}
        <VisionMission />

        {/* 5. Animated School Statistics */}
        <StatsCounter />

        {/* 6. Why Choose SMP Pancasila */}
        <WhyChooseUs />

        {/* 7. Facilities & Virtual Tour Preview */}
        <FacilitiesSection
          onOpenVirtualTour={() => setVirtualTourOpen(true)}
        />

        {/* 8. Achievements Timeline & Badges */}
        <AchievementsSection />

        {/* 9. Extracurricular Activities */}
        <ExtracurricularSection />

        {/* 10. News & Articles */}
        <NewsSection />

        {/* 11. Official Announcements */}
        <AnnouncementsSection />

        {/* 12. Photos & Videos Gallery */}
        <GallerySection />

        {/* 13. PPDB 2026/2027 Portal & Fee Simulator */}
        <PPDBPortal
          onOpenPreRegistration={() => setPreRegOpen(true)}
        />

        {/* 14. Contact & Interactive Location Map */}
        <ContactSection />

        {/* 15. Searchable Accordion FAQ */}
        <FAQSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Modals */}
      <VirtualTourModal
        isOpen={virtualTourOpen}
        onClose={() => setVirtualTourOpen(false)}
      />

      <PreRegistrationModal
        isOpen={preRegOpen}
        onClose={() => setPreRegOpen(false)}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />

      <AIAssistantModal
        isOpen={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
      />
    </div>
  );
}
