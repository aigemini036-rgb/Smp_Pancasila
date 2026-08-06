import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { EXTRACURRICULARS } from '../data/schoolData';
import { Extracurricular } from '../types';
import { Activity, Calendar, User, CheckCircle2, X, Compass, Cpu, Flag, MessageSquare, Music } from 'lucide-react';

export const ExtracurricularSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [activeEkskul, setActiveEkskul] = useState<Extracurricular | null>(null);

  const categories = ['Semua', 'Wajib', 'Sains & Teknologi', 'Olahraga', 'Bela Negara', 'Bahasa', 'Seni & Budaya'];

  const filteredEkskul = selectedCategory === 'Semua'
    ? EXTRACURRICULARS
    : EXTRACURRICULARS.filter((e) => e.category === selectedCategory);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Compass': return <Compass className="w-5 h-5 text-[#F9CF00]" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-[#F9CF00]" />;
      case 'Flag': return <Flag className="w-5 h-5 text-[#F9CF00]" />;
      case 'Activity': return <Activity className="w-5 h-5 text-[#F9CF00]" />;
      case 'MessageSquare': return <MessageSquare className="w-5 h-5 text-[#F9CF00]" />;
      case 'Music': return <Music className="w-5 h-5 text-[#F9CF00]" />;
      default: return <Activity className="w-5 h-5 text-[#F9CF00]" />;
    }
  };

  return (
    <section id="ekskul" className="py-20 lg:py-28 bg-[#EEF3E5] dark:bg-[#1A2314] text-[#2D3A1F] dark:text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-white/10 text-[#729144] dark:text-[#F9CF00] text-xs font-bold uppercase tracking-wider mb-4 shadow-xs">
            <Activity className="w-4 h-4" />
            <span>PENGEMBANGAN DIRI & MINAT BAKAT</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D3A1F] dark:text-white leading-tight">
            24+ Ekstrakulikuler Unggulan
          </h2>

          <p className="mt-4 text-base text-[#4A4A4A] dark:text-gray-300 leading-relaxed">
            Menyediakan ruang bagi siswa untuk mengeksplorasi kepemimpinan, olahraga, seni budaya, serta teknologi masa depan.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mt-10 flex items-center justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#729144] text-white shadow-md'
                  : 'bg-white dark:bg-white/10 text-[#4A4A4A] dark:text-gray-300 hover:bg-[#D9DED3]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEkskul.map((ekskul, idx) => (
            <motion.div
              key={ekskul.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              onClick={() => setActiveEkskul(ekskul)}
              className="rounded-3xl bg-white dark:bg-[#12180E] border border-[#D9DED3] dark:border-white/10 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col group cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={ekskul.image}
                  alt={ekskul.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                <div className="absolute top-4 left-4 p-2 rounded-xl bg-[#2D3A1F]/80 backdrop-blur-md border border-white/20">
                  {getIcon(ekskul.iconName)}
                </div>

                <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#F9CF00] text-[#2D3A1F] text-[10px] font-bold uppercase shadow-md">
                  {ekskul.category}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading text-xl font-bold text-[#2D3A1F] dark:text-white group-hover:text-[#729144] dark:group-hover:text-[#F9CF00] transition-colors">
                    {ekskul.name}
                  </h3>
                  <p className="mt-2 text-xs text-[#4A4A4A] dark:text-gray-300 line-clamp-2 leading-relaxed">
                    {ekskul.description}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-[#D9DED3] dark:border-white/10 space-y-1.5 text-xs text-[#2D3A1F] dark:text-gray-200">
                  <div className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5 text-[#729144]" />
                    <span className="font-semibold">{ekskul.mentor}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-[#729144]" />
                    <span>{ekskul.schedule}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Ekskul Detail Modal */}
      <AnimatePresence>
        {activeEkskul && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-[#12180E] rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-[#D9DED3] dark:border-white/10 relative p-6 sm:p-8"
            >
              <button
                onClick={() => setActiveEkskul(null)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-gray-500 hover:text-gray-900 dark:hover:text-white"
                aria-label="Tutup"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-2xl bg-[#729144] text-[#F9CF00]">
                  {getIcon(activeEkskul.iconName)}
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#729144] uppercase tracking-wider">
                    {activeEkskul.category}
                  </span>
                  <h3 className="font-heading text-2xl font-bold text-[#2D3A1F] dark:text-white">
                    {activeEkskul.name}
                  </h3>
                </div>
              </div>

              <p className="text-xs text-[#4A4A4A] dark:text-gray-300 leading-relaxed font-sans mb-6">
                {activeEkskul.description}
              </p>

              <div className="space-y-3 mb-6 p-4 rounded-2xl bg-[#F8F9F5] dark:bg-white/5 border border-[#D9DED3] dark:border-white/10 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Pembina / Pelatih:</span>
                  <span className="font-bold text-[#2D3A1F] dark:text-white">{activeEkskul.mentor}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Jadwal Latihan:</span>
                  <span className="font-bold text-[#729144] dark:text-[#F9CF00]">{activeEkskul.schedule}</span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Capaian & Keunggulan</h4>
                <div className="space-y-2">
                  {activeEkskul.highlights.map((hl, hIdx) => (
                    <div key={hIdx} className="flex items-center gap-2 text-xs font-semibold text-[#2D3A1F] dark:text-white">
                      <CheckCircle2 className="w-4 h-4 text-[#729144] shrink-0" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-gray-200 dark:border-white/10 flex justify-end">
                <button
                  onClick={() => setActiveEkskul(null)}
                  className="px-5 py-2.5 rounded-xl bg-[#2D3A1F] text-white font-bold text-xs"
                >
                  Tutup
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
