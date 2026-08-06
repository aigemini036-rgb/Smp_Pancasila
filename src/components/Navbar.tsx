import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Search, Moon, Sun, Menu, X, Bot, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenAI: () => void;
  onOpenPPDB: () => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenSearch,
  onOpenAI,
  onOpenPPDB,
  darkMode,
  setDarkMode,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { name: 'Beranda', href: '#hero' },
    { name: 'Profil', href: '#profil' },
    { name: 'Fasilitas', href: '#fasilitas' },
    { name: 'Ekskul', href: '#ekskul' },
    { name: 'Berita', href: '#berita' },
    { name: 'Pengumuman', href: '#pengumuman' },
    { name: 'Galeri', href: '#galeri' },
    { name: 'Kontak', href: '#kontak' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // ScrollSpy logic
      const sections = navLinks.map((link) => link.href.replace('#', ''));
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass-header py-3 shadow-md border-b border-[#D9DED3]/50 dark:border-white/10'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, '#hero')}
          className="flex items-center gap-3 group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#729144] to-[#5E7936] flex items-center justify-center text-[#F9CF00] shadow-md border border-[#F9CF00]/30 group-hover:scale-105 transition-transform duration-300">
            <Shield className="w-5 h-5 fill-[#F9CF00]/20" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-lg font-bold tracking-tight text-[#2D3A1F] dark:text-white leading-none">
              SMP PANCASILA
            </span>
            <span className="text-[10px] font-medium tracking-widest text-[#729144] dark:text-[#A3C775] uppercase mt-0.5">
              Jakarta
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => {
            const id = link.href.replace('#', '');
            const isActive = activeSection === id;

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 relative ${
                  isActive
                    ? 'text-[#729144] dark:text-[#F9CF00] font-semibold'
                    : 'text-[#4A4A4A] dark:text-gray-300 hover:text-[#729144] dark:hover:text-white'
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#729144] dark:bg-[#F9CF00] rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden sm:flex items-center gap-2.5">
          {/* Quick Search */}
          <button
            onClick={onOpenSearch}
            className="p-2 rounded-xl text-[#4A4A4A] dark:text-gray-300 hover:bg-[#EEF3E5] dark:hover:bg-white/10 transition-colors relative"
            title="Cari Berita, Fasilitas & Informasi (Ctrl+K)"
            aria-label="Cari"
          >
            <Search className="w-5 h-5" />
          </button>

          {/* Tanya AI Bot */}
          <button
            onClick={onOpenAI}
            className="px-3 py-1.5 rounded-xl bg-[#EEF3E5] dark:bg-white/10 text-[#729144] dark:text-[#F9CF00] font-semibold text-xs flex items-center gap-1.5 border border-[#729144]/20 hover:bg-[#729144] hover:text-white dark:hover:bg-[#F9CF00] dark:hover:text-[#2D3A1F] transition-all duration-300 shadow-xs"
            title="Tanya AI Asisten Sekolah"
          >
            <Bot className="w-4 h-4" />
            <span className="hidden xl:inline">Tanya AI</span>
            <Sparkles className="w-3 h-3 animate-pulse" />
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-xl text-[#4A4A4A] dark:text-gray-300 hover:bg-[#EEF3E5] dark:hover:bg-white/10 transition-colors"
            title={darkMode ? 'Mode Terang' : 'Mode Gelap'}
            aria-label="Toggle Dark Mode"
          >
            {darkMode ? <Sun className="w-5 h-5 text-[#F9CF00]" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* PPDB CTA Button */}
          <button
            onClick={onOpenPPDB}
            className="ml-1 px-4 py-2 rounded-xl bg-[#F9CF00] hover:bg-[#E3BA00] text-[#2D3A1F] font-bold text-sm shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 flex items-center gap-1.5 border border-[#2D3A1F]/10"
          >
            <span>PPDB 2026/2027</span>
          </button>
        </div>

        {/* Mobile menu trigger button */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={onOpenSearch}
            className="p-2 rounded-xl text-[#4A4A4A] dark:text-gray-300"
            aria-label="Cari"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-xl text-[#4A4A4A] dark:text-gray-300"
            aria-label="Toggle Mode"
          >
            {darkMode ? <Sun className="w-5 h-5 text-[#F9CF00]" /> : <Moon className="w-5 h-5" />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-[#EEF3E5] dark:bg-white/10 text-[#2D3A1F] dark:text-white"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="sm:hidden glass-header border-b border-[#D9DED3] dark:border-white/10 overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="block px-4 py-3 rounded-xl font-semibold text-base text-[#2D3A1F] dark:text-white hover:bg-[#729144]/10 dark:hover:bg-white/5 active:bg-[#729144]/20 transition-colors"
                >
                  {link.name}
                </a>
              ))}

              <div className="pt-4 border-t border-[#D9DED3] dark:border-white/10 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAI();
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-[#EEF3E5] dark:bg-white/10 text-[#729144] dark:text-[#F9CF00] font-bold text-sm flex items-center justify-center gap-2"
                >
                  <Bot className="w-5 h-5" />
                  <span>Tanya AI Asisten Sekolah</span>
                </button>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenPPDB();
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-[#F9CF00] hover:bg-[#E3BA00] text-[#2D3A1F] font-bold text-base shadow-md text-center"
                >
                  Daftar PPDB 2026/2027
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
