import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Megaphone, X, ArrowRight } from 'lucide-react';

interface FloatingAnnouncementProps {
  onOpenPPDB: () => void;
}

export const FloatingAnnouncement: React.FC<FloatingAnnouncementProps> = ({ onOpenPPDB }) => {
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        className="fixed bottom-6 left-6 z-40 max-w-sm w-[calc(100%-3rem)] sm:w-auto"
      >
        <div className="relative p-4 rounded-2xl bg-[#2D3A1F] text-white shadow-2xl border border-[#F9CF00]/40 backdrop-blur-md flex items-start gap-3">
          <div className="p-2 rounded-xl bg-[#F9CF00] text-[#2D3A1F] shrink-0 mt-0.5">
            <Megaphone className="w-5 h-5 animate-bounce" />
          </div>

          <div className="flex-1 pr-6">
            <span className="inline-block px-2 py-0.5 mb-1 text-[10px] font-bold tracking-wider uppercase rounded bg-[#729144] text-white">
              PPDB 2026/2027
            </span>
            <p className="text-xs font-semibold text-white leading-snug">
              Pendaftaran Gelombang 1 Resmi Dibuka!
            </p>
            <p className="text-[11px] text-gray-300 mt-0.5">
              Dapatkan kuota potongan beasiswa prestasi awal.
            </p>

            <button
              onClick={onOpenPPDB}
              className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-bold text-[#F9CF00] hover:text-white transition-colors group"
            >
              Daftar Pre-Registration <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <button
            onClick={() => setIsDismissed(true)}
            className="absolute top-3 right-3 text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Tutup Pengumuman"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
