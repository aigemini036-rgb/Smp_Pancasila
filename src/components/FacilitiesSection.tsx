import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FACILITIES } from '../data/schoolData';
import { Facility } from '../types';
import { Building2, Compass, CheckCircle2, Eye, X } from 'lucide-react';

interface FacilitiesSectionProps {
  onOpenVirtualTour: () => void;
}

export const FacilitiesSection: React.FC<FacilitiesSectionProps> = ({ onOpenVirtualTour }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [activeFacility, setActiveFacility] = useState<Facility | null>(null);

  const categories = ['Semua', 'Akademik', 'Teknologi', 'Olahraga', 'Seni', 'Fasilitas Umum'];

  const filteredFacilities = selectedCategory === 'Semua'
    ? FACILITIES
    : FACILITIES.filter((f) => f.category === selectedCategory);

  return (
    <section id="fasilitas" className="py-20 lg:py-28 bg-[#F8F9F5] dark:bg-[#12180E] text-[#2D3A1F] dark:text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF3E5] dark:bg-white/10 text-[#729144] dark:text-[#F9CF00] text-xs font-bold uppercase tracking-wider mb-4">
              <Building2 className="w-4 h-4" />
              <span>SARANA & PRASARANA</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D3A1F] dark:text-white leading-tight">
              Fasilitas Modern Penunjang Potensi Siswa
            </h2>
          </div>

          <button
            onClick={onOpenVirtualTour}
            className="px-6 py-3.5 rounded-2xl bg-[#729144] hover:bg-[#5E7936] text-white font-bold text-sm shadow-xl flex items-center gap-2 transition-all duration-300 hover:scale-105 cursor-pointer shrink-0"
          >
            <Compass className="w-5 h-5 text-[#F9CF00] animate-spin-slow" />
            <span>Jelajahi Tur Virtual 360°</span>
          </button>
        </div>

        {/* Category Filters */}
        <div className="mt-10 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#2D3A1F] dark:bg-[#F9CF00] text-white dark:text-[#2D3A1F] shadow-md'
                  : 'bg-white dark:bg-white/10 text-[#4A4A4A] dark:text-gray-300 hover:bg-[#EEF3E5]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Facility Cards Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFacilities.map((facility, idx) => (
            <motion.div
              key={facility.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="rounded-3xl bg-white dark:bg-[#1A2314] border border-[#D9DED3] dark:border-white/10 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col group cursor-pointer"
              onClick={() => setActiveFacility(facility)}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={facility.image}
                  alt={facility.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#729144] text-white text-[11px] font-bold shadow-md">
                  {facility.category}
                </span>

                <div className="absolute bottom-4 right-4 p-2 rounded-xl bg-white/20 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Eye className="w-5 h-5" />
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading text-xl font-bold text-[#2D3A1F] dark:text-white group-hover:text-[#729144] dark:group-hover:text-[#F9CF00] transition-colors">
                    {facility.name}
                  </h3>
                  <p className="mt-2 text-xs text-[#4A4A4A] dark:text-gray-300 leading-relaxed line-clamp-2">
                    {facility.description}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-[#D9DED3] dark:border-white/10 flex flex-wrap gap-2">
                  {facility.specs.slice(0, 2).map((spec, sIdx) => (
                    <span
                      key={sIdx}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#EEF3E5] dark:bg-white/5 text-[11px] font-medium text-[#2D3A1F] dark:text-gray-200"
                    >
                      <CheckCircle2 className="w-3 h-3 text-[#729144] dark:text-[#F9CF00]" />
                      <span>{spec}</span>
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Facility Detail Modal */}
      <AnimatePresence>
        {activeFacility && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-[#1A2314] rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-[#D9DED3] dark:border-white/10 relative max-h-[90vh] flex flex-col"
            >
              <button
                onClick={() => setActiveFacility(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/80"
                aria-label="Tutup"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-64 sm:h-72 shrink-0">
                <img
                  src={activeFacility.image}
                  alt={activeFacility.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="px-3 py-1 rounded-full bg-[#F9CF00] text-[#2D3A1F] text-xs font-bold uppercase">
                    {activeFacility.category}
                  </span>
                  <h3 className="font-heading text-2xl font-bold mt-2">
                    {activeFacility.name}
                  </h3>
                </div>
              </div>

              <div className="p-6 overflow-y-auto space-y-6">
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Deskripsi Fasilitas</h4>
                  <p className="mt-1 text-sm text-[#4A4A4A] dark:text-gray-200 leading-relaxed font-sans">
                    {activeFacility.description}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Spesifikasi & Keunggulan</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeFacility.specs.map((spec, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-3 rounded-xl bg-[#F8F9F5] dark:bg-white/5 border border-[#D9DED3] dark:border-white/10 flex items-center gap-2 text-xs font-semibold text-[#2D3A1F] dark:text-white"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#729144] dark:text-[#F9CF00]" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-white/10 flex justify-end">
                  <button
                    onClick={() => {
                      setActiveFacility(null);
                      onOpenVirtualTour();
                    }}
                    className="px-5 py-2.5 rounded-xl bg-[#729144] text-white font-bold text-xs flex items-center gap-2 hover:bg-[#5E7936]"
                  >
                    <Compass className="w-4 h-4 text-[#F9CF00]" />
                    <span>Lihat di Tur Virtual 360°</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
