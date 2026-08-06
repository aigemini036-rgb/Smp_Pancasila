import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PANCASILA_VALUES } from '../data/schoolData';
import { PancasilaValue } from '../types';
import { Shield, Heart, Globe, Users, Target, Brain, Sparkles, CheckCircle2 } from 'lucide-react';

export const AboutAndValues: React.FC = () => {
  const [selectedValue, setSelectedValue] = useState<PancasilaValue>(PANCASILA_VALUES[0]);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Heart': return <Heart className="w-6 h-6" />;
      case 'Globe': return <Globe className="w-6 h-6" />;
      case 'Users': return <Users className="w-6 h-6" />;
      case 'Target': return <Target className="w-6 h-6" />;
      case 'Brain': return <Brain className="w-6 h-6" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6" />;
      default: return <Shield className="w-6 h-6" />;
    }
  };

  return (
    <section id="profil" className="py-20 lg:py-28 bg-[#EEF3E5] dark:bg-[#1A2314] text-[#2D3A1F] dark:text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-white/10 text-[#729144] dark:text-[#F9CF00] text-xs font-bold uppercase tracking-wider mb-4 shadow-xs">
            <Shield className="w-4 h-4" />
            <span>TENTANG & FILOSOFI PENDIDIKAN</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D3A1F] dark:text-white leading-tight">
            Menumbuhkan Generasi Berkarakter Berlandaskan Nilai Pancasila
          </h2>

          <p className="mt-4 text-base text-[#4A4A4A] dark:text-gray-300 leading-relaxed">
            SMP Pancasila berdiri sejak tahun 1985 sebagai lembaga pendidikan formal yang memadukan keunggulan ilmu pengetahuan, penguasaan teknologi digital, dan penanaman 6 Dimensi Profil Pelajar Pancasila secara berkelanjutan.
          </p>
        </div>

        {/* Storytelling Grid: History & Philosophy */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl bg-white dark:bg-[#12180E] border border-[#D9DED3] dark:border-white/10 shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#EEF3E5] text-[#729144] flex items-center justify-center font-bold text-xl mb-6">
                01
              </div>
              <h3 className="font-heading text-2xl font-bold text-[#2D3A1F] dark:text-white">
                Sejarah & Warisan
              </h3>
              <p className="mt-3 text-sm text-[#4A4A4A] dark:text-gray-300 leading-relaxed">
                Selama lebih dari 4 dekade, SMP Pancasila telah meluluskan puluhan ribu alumni sukses yang berkiprah sebagai akademisi, wirausahawan, pejabat publik, dan profesional di dalam serta luar negeri.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#D9DED3] dark:border-white/10 text-xs font-semibold text-[#729144] dark:text-[#F9CF00]">
              Berdiri Sejak 1985 • Terakreditasi A (Unggul)
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 rounded-3xl bg-[#729144] text-white shadow-xl flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 transform translate-x-8 -translate-y-8 w-40 h-40 bg-[#F9CF00]/20 rounded-full blur-2xl pointer-events-none" />
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#F9CF00] text-[#2D3A1F] flex items-center justify-center font-bold text-xl mb-6">
                02
              </div>
              <h3 className="font-heading text-2xl font-bold text-white">
                Filosofi "Eco-Digital"
              </h3>
              <p className="mt-3 text-sm text-gray-100 leading-relaxed">
                Menyinergikan kesadaran lingkungan (Green Campus) dengan kecanggihan teknologi informasi (AI & Smart Learning) untuk membentuk siswa yang tanggap zaman sekaligus peduli bumi.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/20 text-xs font-semibold text-[#F9CF00]">
              Eco-School Champion • Smart Digital Campus
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 rounded-3xl bg-white dark:bg-[#12180E] border border-[#D9DED3] dark:border-white/10 shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#EEF3E5] text-[#729144] flex items-center justify-center font-bold text-xl mb-6">
                03
              </div>
              <h3 className="font-heading text-2xl font-bold text-[#2D3A1F] dark:text-white">
                Jaminan Kualitas
              </h3>
              <p className="mt-3 text-sm text-[#4A4A4A] dark:text-gray-300 leading-relaxed">
                Sistem pembelajaran terukur dengan dukungan evaluasi berbasis standar internasional, pengembangan bakat terpadu, dan pendampingan psikologis siswa yang berkesinambungan.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#D9DED3] dark:border-white/10 text-xs font-semibold text-[#729144] dark:text-[#F9CF00]">
              100% Kelulusan • Beasiswa Unggulan
            </div>
          </motion.div>

        </div>

        {/* 6 Profil Pelajar Pancasila Interactive Grid */}
        <div className="mt-20">
          <div className="text-center mb-10">
            <span className="text-xs font-bold text-[#729144] dark:text-[#F9CF00] tracking-widest uppercase">
              PILAR KARAKTER SISWA
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#2D3A1F] dark:text-white mt-1">
              6 Dimensi Profil Pelajar Pancasila
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PANCASILA_VALUES.map((val) => {
              const isSelected = selectedValue.id === val.id;

              return (
                <motion.div
                  key={val.id}
                  whileHover={{ y: -4 }}
                  onClick={() => setSelectedValue(val)}
                  className={`p-6 rounded-3xl cursor-pointer transition-all duration-300 border ${
                    isSelected
                      ? 'bg-white dark:bg-[#12180E] border-[#729144] dark:border-[#F9CF00] shadow-2xl ring-2 ring-[#729144]/20'
                      : 'bg-white/80 dark:bg-[#12180E]/60 border-[#D9DED3] dark:border-white/10 hover:shadow-lg'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-white transition-colors ${
                        isSelected ? 'bg-[#729144] text-[#F9CF00]' : 'bg-[#2D3A1F] text-white'
                      }`}
                    >
                      {getIcon(val.icon)}
                    </div>
                    <div>
                      <h4 className="font-heading text-lg font-bold text-[#2D3A1F] dark:text-white">
                        {val.title}
                      </h4>
                      <p className="text-xs font-semibold text-[#729144] dark:text-[#F9CF00]">
                        {val.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-xs text-[#4A4A4A] dark:text-gray-300 leading-relaxed">
                    {val.description}
                  </p>

                  <div className="mt-4 flex items-center gap-1 text-[11px] font-bold text-[#729144] dark:text-[#F9CF00]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Terintegrasi Pembelajaran</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
