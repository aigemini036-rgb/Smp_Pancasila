import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PRINCIPAL_INFO } from '../data/schoolData';
import { Quote, X, BookOpen, Award, CheckCircle } from 'lucide-react';

export const PrincipalWelcome: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="py-20 lg:py-28 bg-[#F8F9F5] dark:bg-[#12180E] text-[#2D3A1F] dark:text-white relative overflow-hidden">
      {/* Background Subtle Pattern */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#729144]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Principal Photo Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer Decorative Frame */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[#729144] to-[#F9CF00] opacity-30 blur-xl transform -rotate-1" />

              {/* Main Image Container */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-white/10 bg-[#EEF3E5]">
                <img
                  src={PRINCIPAL_INFO.photo}
                  alt={PRINCIPAL_INFO.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-[460px] object-cover object-top hover:scale-105 transition-transform duration-700"
                />

                {/* Overlay Badge */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl glass-header border border-white/20 shadow-lg">
                  <div className="font-heading font-bold text-lg text-[#2D3A1F] dark:text-white">
                    {PRINCIPAL_INFO.name}
                  </div>
                  <div className="text-xs font-semibold text-[#729144] dark:text-[#F9CF00] mt-0.5">
                    {PRINCIPAL_INFO.title}
                  </div>
                </div>
              </div>

              {/* Floating Award Tag */}
              <div className="absolute -top-6 -right-6 hidden sm:flex items-center gap-2 p-3 rounded-2xl bg-[#F9CF00] text-[#2D3A1F] font-bold text-xs shadow-xl border border-[#2D3A1F]/10">
                <Award className="w-5 h-5 text-[#2D3A1F]" />
                <span>Pengabdi Pendidikan Terbaik</span>
              </div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF3E5] dark:bg-white/10 text-[#729144] dark:text-[#F9CF00] text-xs font-bold uppercase tracking-wider mb-4">
              <BookOpen className="w-4 h-4" />
              <span>SAMBUTAN KEPALA SEKOLAH</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D3A1F] dark:text-white leading-tight">
              Mendidik Karakter, Menyulut Potensi Terbaik Setiap Anak
            </h2>

            {/* Quote Block */}
            <div className="mt-6 p-6 rounded-2xl bg-[#EEF3E5]/60 dark:bg-white/5 border-l-4 border-[#729144] relative">
              <Quote className="w-8 h-8 text-[#729144]/30 absolute top-4 right-4" />
              <p className="font-editorial text-lg italic text-[#2D3A1F] dark:text-gray-200 leading-relaxed">
                "{PRINCIPAL_INFO.quote}"
              </p>
            </div>

            <p className="mt-6 text-base text-[#4A4A4A] dark:text-gray-300 leading-relaxed">
              {PRINCIPAL_INFO.speechShort}
            </p>

            {/* Core Values Checklist */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-semibold text-[#2D3A1F] dark:text-gray-200">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#729144] dark:text-[#F9CF00]" />
                <span>Pendidikan Karakter Pancasila</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#729144] dark:text-[#F9CF00]" />
                <span>Penguasaan Sains & AI Terapan</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#729144] dark:text-[#F9CF00]" />
                <span>Wawasan Global & Seni Budaya</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#729144] dark:text-[#F9CF00]" />
                <span>Ekosistem Ramah Anak & Asri</span>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <button
                onClick={() => setModalOpen(true)}
                className="px-6 py-3.5 rounded-xl bg-[#729144] hover:bg-[#5E7936] text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 cursor-pointer"
              >
                Baca Sambutan Lengkap
              </button>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Speech Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-[#1A2314] rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-[#D9DED3] dark:border-white/10 relative"
            >
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-gray-500 hover:text-gray-900 dark:hover:text-white"
                aria-label="Tutup"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4 mb-6 pb-4 border-b border-gray-200 dark:border-white/10">
                <img
                  src={PRINCIPAL_INFO.photo}
                  alt={PRINCIPAL_INFO.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-full object-cover border-2 border-[#729144]"
                />
                <div>
                  <h3 className="font-heading font-bold text-xl text-[#2D3A1F] dark:text-white">
                    {PRINCIPAL_INFO.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#729144] dark:text-[#F9CF00]">
                    {PRINCIPAL_INFO.title}
                  </p>
                </div>
              </div>

              <div className="prose dark:prose-invert max-w-none text-sm leading-relaxed text-[#4A4A4A] dark:text-gray-200 whitespace-pre-line font-sans">
                {PRINCIPAL_INFO.speechFull}
              </div>

              <div className="mt-8 pt-4 border-t border-gray-200 dark:border-white/10 flex justify-end">
                <button
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-[#2D3A1F] text-white font-bold text-sm hover:bg-[#729144] transition-colors"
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
