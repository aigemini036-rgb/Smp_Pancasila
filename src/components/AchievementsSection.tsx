import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ACHIEVEMENTS } from '../data/schoolData';
import { Trophy, Award, Medal, Calendar, User, Sparkles } from 'lucide-react';

export const AchievementsSection: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState<string>('Semua');

  const levels = ['Semua', 'Internasional', 'Nasional', 'Provinsi'];

  const filteredAchievements = selectedLevel === 'Semua'
    ? ACHIEVEMENTS
    : ACHIEVEMENTS.filter((a) => a.level === selectedLevel);

  return (
    <section className="py-20 lg:py-28 bg-[#F8F9F5] dark:bg-[#12180E] text-[#2D3A1F] dark:text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF3E5] dark:bg-white/10 text-[#729144] dark:text-[#F9CF00] text-xs font-bold uppercase tracking-wider mb-4">
            <Trophy className="w-4 h-4" />
            <span>PRESTASI & PENGHARGAAN</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D3A1F] dark:text-white leading-tight">
            Jejak Prestasi Siswa SMP Pancasila
          </h2>

          <p className="mt-4 text-base text-[#4A4A4A] dark:text-gray-300 leading-relaxed">
            Bukti nyata dedikasi dan bimbingan terpadu dalam melahirkan generasi juara berdaya saing global.
          </p>
        </div>

        {/* Level Filters */}
        <div className="mt-10 flex items-center justify-center gap-2">
          {levels.map((lvl) => (
            <button
              key={lvl}
              onClick={() => setSelectedLevel(lvl)}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 cursor-pointer ${
                selectedLevel === lvl
                  ? 'bg-[#F9CF00] text-[#2D3A1F] shadow-md'
                  : 'bg-white dark:bg-white/10 text-[#4A4A4A] dark:text-gray-300 hover:bg-[#EEF3E5]'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>

        {/* Timeline / Grid of Achievements */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAchievements.map((ach, idx) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="rounded-3xl bg-white dark:bg-[#1A2314] border border-[#D9DED3] dark:border-white/10 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={ach.image}
                  alt={ach.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#729144] text-white text-[10px] font-bold uppercase shadow-md flex items-center gap-1">
                  <Award className="w-3 h-3 text-[#F9CF00]" />
                  <span>Tingkat {ach.level}</span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="px-2.5 py-0.5 rounded bg-[#F9CF00] text-[#2D3A1F] text-[10px] font-extrabold uppercase">
                    {ach.badge}
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#2D3A1F] dark:text-white group-hover:text-[#729144] dark:group-hover:text-[#F9CF00] transition-colors leading-snug">
                    {ach.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#4A4A4A] dark:text-gray-300 leading-relaxed font-sans">
                    {ach.description}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-[#D9DED3] dark:border-white/10 space-y-1 text-xs">
                  <div className="flex items-center gap-2 font-semibold text-[#2D3A1F] dark:text-white">
                    <User className="w-3.5 h-3.5 text-[#729144]" />
                    <span>{ach.winner}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                    <Calendar className="w-3.5 h-3.5 text-[#729144]" />
                    <span>Tahun {ach.year}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
