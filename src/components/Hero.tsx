import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HERO_SLIDES } from '../data/schoolData';
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Shield, Award, Sparkles, Compass } from 'lucide-react';

interface HeroProps {
  onOpenPPDB: () => void;
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenPPDB, onExploreClick }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[currentSlide];

  return (
    <section id="hero" className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-[#12180E] text-white">
      {/* Background Image Carousel with Gradient Overlay */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
          className="absolute inset-0 z-0"
        >
          <img
            src={slide.image}
            alt={slide.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center filter brightness-[0.65] contrast-[1.05]"
          />
          {/* Dual Multi-layer Cinematic Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#12180E] via-[#12180E]/40 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#12180E]/90 via-[#12180E]/50 to-transparent z-10" />
        </motion.div>
      </AnimatePresence>

      {/* Top Spacer */}
      <div className="h-24 sm:h-28 z-20"></div>

      {/* Main Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-8">
        <div className="max-w-3xl">
          {/* Tag / Badge */}
          <motion.div
            key={`badge-${slide.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#729144]/80 backdrop-blur-md border border-[#F9CF00]/40 text-[#F9CF00] text-xs font-bold tracking-widest uppercase mb-6 shadow-lg"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>{slide.tag}</span>
            <Sparkles className="w-3.5 h-3.5 ml-1 animate-pulse" />
          </motion.div>

          {/* Heading */}
          <motion.h1
            key={`title-${slide.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08] drop-shadow-md"
          >
            {slide.title}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            key={`sub-${slide.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-gray-200 font-normal leading-relaxed max-w-2xl font-sans"
          >
            {slide.subtitle}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              onClick={onOpenPPDB}
              className="px-8 py-4 rounded-2xl bg-[#F9CF00] hover:bg-[#E3BA00] text-[#2D3A1F] font-extrabold text-base shadow-xl hover:shadow-[#F9CF00]/20 transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center gap-2 group cursor-pointer"
            >
              <span>Daftar PPDB 2026/2027</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onExploreClick}
              className="px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-base backdrop-blur-md border border-white/30 transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center gap-2 cursor-pointer"
            >
              <Compass className="w-5 h-5 text-[#F9CF00]" />
              <span>Jelajahi Profil Sekolah</span>
            </button>
          </motion.div>
        </div>

        {/* Floating Quick Feature Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-12 lg:mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-6 border-t border-white/15"
        >
          <div className="p-3.5 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#729144] text-[#F9CF00]">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Akreditasi A</div>
              <div className="text-[11px] text-gray-300">Predikat Unggul</div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#729144] text-[#F9CF00]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Kurikulum Merdeka</div>
              <div className="text-[11px] text-gray-300">+ Profil Pancasila</div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#729144] text-[#F9CF00]">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Lab AI & Coding</div>
              <div className="text-[11px] text-gray-300">Fasilitas Modern</div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#729144] text-[#F9CF00]">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">100+ Prestasi</div>
              <div className="text-[11px] text-gray-300">Tingkat Nasional</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar: Slider Controls & Scroll Down Indicator */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-8 flex items-center justify-between">
        {/* Slide Indicators & Navigation Arrows */}
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            {HERO_SLIDES.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentSlide === index
                    ? 'w-8 bg-[#F9CF00]'
                    : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Slide ${index + 1}`}
              />
            ))}
          </div>

          <div className="ml-4 flex items-center gap-1">
            <button
              onClick={() => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={onExploreClick}
          className="hidden md:flex items-center gap-2 text-xs font-semibold text-gray-300 hover:text-[#F9CF00] transition-colors cursor-pointer group"
        >
          <span>GULIR KE BAWAH</span>
          <div className="p-2 rounded-full bg-white/10 group-hover:bg-[#F9CF00] group-hover:text-[#2D3A1F] transition-colors">
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </div>
        </button>
      </div>
    </section>
  );
};
