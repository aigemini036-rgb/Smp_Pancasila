import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Compass, Target, Flag, CheckCircle } from 'lucide-react';

export const VisionMission: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'visi' | 'misi' | 'tujuan'>('visi');

  return (
    <section className="py-20 lg:py-28 bg-[#F8F9F5] dark:bg-[#12180E] text-[#2D3A1F] dark:text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF3E5] dark:bg-white/10 text-[#729144] dark:text-[#F9CF00] text-xs font-bold uppercase tracking-wider mb-4">
            <Compass className="w-4 h-4" />
            <span>ARAH & DEDIKASI PENDIDIKAN</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D3A1F] dark:text-white leading-tight">
            Visi, Misi & Tujuan Strategis Sekolah
          </h2>
        </div>

        {/* Tabs Controls */}
        <div className="mt-10 flex justify-center">
          <div className="p-1.5 rounded-2xl bg-[#EEF3E5] dark:bg-[#1A2314] border border-[#D9DED3] dark:border-white/10 inline-flex gap-2">
            <button
              onClick={() => setActiveTab('visi')}
              className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 cursor-pointer ${
                activeTab === 'visi'
                  ? 'bg-[#729144] text-white shadow-md'
                  : 'text-[#4A4A4A] dark:text-gray-300 hover:text-[#729144]'
              }`}
            >
              Visi Utama
            </button>
            <button
              onClick={() => setActiveTab('misi')}
              className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 cursor-pointer ${
                activeTab === 'misi'
                  ? 'bg-[#729144] text-white shadow-md'
                  : 'text-[#4A4A4A] dark:text-gray-300 hover:text-[#729144]'
              }`}
            >
              6 Misi Strategis
            </button>
            <button
              onClick={() => setActiveTab('tujuan')}
              className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 cursor-pointer ${
                activeTab === 'tujuan'
                  ? 'bg-[#729144] text-white shadow-md'
                  : 'text-[#4A4A4A] dark:text-gray-300 hover:text-[#729144]'
              }`}
            >
              Tujuan Mutu Lulusan
            </button>
          </div>
        </div>

        {/* Tab Contents */}
        <div className="mt-12 max-w-4xl mx-auto">
          {activeTab === 'visi' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-[#1A2314] border border-[#D9DED3] dark:border-white/10 shadow-2xl text-center relative overflow-hidden"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#EEF3E5] dark:bg-white/10 text-[#729144] dark:text-[#F9CF00] flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8" />
              </div>

              <span className="text-xs font-bold text-[#729144] dark:text-[#F9CF00] uppercase tracking-widest">
                VISI SMP PANCASILA
              </span>

              <h3 className="font-editorial text-2xl sm:text-3xl lg:text-4xl italic text-[#2D3A1F] dark:text-white mt-4 font-bold leading-relaxed">
                "Terwujudnya Lulusan yang Beriman, Berkarakter Pancasila, Unggul dalam Prestasi Akademik & Non-Akademik, Berbudaya Lingkungan, serta Mampu Bersaing di Era Global."
              </h3>
            </motion.div>
          )}

          {activeTab === 'misi' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {[
                'Menyelenggarakan pendidikan agama & nilai moral yang kokoh.',
                'Mengembangkan pembelajaran Kurikulum Merdeka berbasis STEAM & AI.',
                'Menumbuhkan 6 Dimensi Profil Pelajar Pancasila secara berkesinambungan.',
                'Memfasilitasi potensi siswa melalui 24+ pilihan ekstrakulikuler.',
                'Menciptakan lingkungan sekolah asri, aman, dan berbudaya lingkungan (Green School).',
                'Membangun kemitraan strategis dengan orang tua, masyarakat, dan lembaga global.'
              ].map((misi, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white dark:bg-[#1A2314] border border-[#D9DED3] dark:border-white/10 shadow-md flex items-start gap-4"
                >
                  <div className="w-8 h-8 rounded-xl bg-[#729144] text-[#F9CF00] flex items-center justify-center font-bold text-sm shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <p className="text-sm font-medium text-[#2D3A1F] dark:text-gray-200 leading-relaxed">
                    {misi}
                  </p>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'tujuan' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#1A2314] border border-[#D9DED3] dark:border-white/10 shadow-xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <Flag className="w-6 h-6 text-[#729144] dark:text-[#F9CF00]" />
                <h3 className="font-heading text-xl font-bold text-[#2D3A1F] dark:text-white">
                  Target Mutu Lulusan SMP Pancasila
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-[#4A4A4A] dark:text-gray-200">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-[#F8F9F5] dark:bg-white/5">
                  <CheckCircle className="w-5 h-5 text-[#729144] shrink-0 mt-0.5" />
                  <span>100% Lulusan diterima di SMA/SMK Negeri dan Favorit Nasional.</span>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-xl bg-[#F8F9F5] dark:bg-white/5">
                  <CheckCircle className="w-5 h-5 text-[#729144] shrink-0 mt-0.5" />
                  <span>Memiliki sertifikasi kecakapan digital (Coding & Office Suite).</span>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-xl bg-[#F8F9F5] dark:bg-white/5">
                  <CheckCircle className="w-5 h-5 text-[#729144] shrink-0 mt-0.5" />
                  <span>Mampu berkomunikasi aktif dalam Bahasa Indonesia & Bahasa Inggris.</span>
                </div>
                <div className="flex items-start gap-3 p-3 rounded-xl bg-[#F8F9F5] dark:bg-white/5">
                  <CheckCircle className="w-5 h-5 text-[#729144] shrink-0 mt-0.5" />
                  <span>Aktif berorganisasi dan siap menjadi teladan kepemimpinan bermoral.</span>
                </div>
              </div>
            </motion.div>
          )}
        </div>

      </div>
    </section>
  );
};
