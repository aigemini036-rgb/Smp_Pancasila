import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, ArrowRight, BookOpen, Building2, Trophy, Activity, Megaphone } from 'lucide-react';
import { NEWS_ARTICLES, FACILITIES, ACHIEVEMENTS, EXTRACURRICULARS, ANNOUNCEMENTS } from '../data/schoolData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectResult?: (type: string, id: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const results = [];

  if (query.trim().length > 1) {
    const q = query.toLowerCase();

    NEWS_ARTICLES.forEach((n) => {
      if (n.title.toLowerCase().includes(q) || n.excerpt.toLowerCase().includes(q)) {
        results.push({ type: 'Berita', title: n.title, desc: n.excerpt, sectionId: 'berita' });
      }
    });

    FACILITIES.forEach((f) => {
      if (f.name.toLowerCase().includes(q) || f.description.toLowerCase().includes(q)) {
        results.push({ type: 'Fasilitas', title: f.name, desc: f.description, sectionId: 'fasilitas' });
      }
    });

    ACHIEVEMENTS.forEach((a) => {
      if (a.title.toLowerCase().includes(q) || a.winner.toLowerCase().includes(q)) {
        results.push({ type: 'Prestasi', title: a.title, desc: a.winner, sectionId: 'prestasi' });
      }
    });

    EXTRACURRICULARS.forEach((e) => {
      if (e.name.toLowerCase().includes(q) || e.description.toLowerCase().includes(q)) {
        results.push({ type: 'Ekskul', title: e.name, desc: e.description, sectionId: 'ekskul' });
      }
    });

    ANNOUNCEMENTS.forEach((an) => {
      if (an.title.toLowerCase().includes(q) || an.content.toLowerCase().includes(q)) {
        results.push({ type: 'Pengumuman', title: an.title, desc: an.content, sectionId: 'pengumuman' });
      }
    });
  }

  const handleGoToSection = (sectionId: string) => {
    onClose();
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4 bg-black/75 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          className="bg-white dark:bg-[#1A2314] text-[#2D3A1F] dark:text-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-[#D9DED3] dark:border-white/10 relative p-6"
        >
          <div className="flex items-center gap-3 pb-4 border-b border-gray-200 dark:border-white/10">
            <Search className="w-5 h-5 text-[#729144]" />
            <input
              autoFocus
              type="text"
              placeholder="Ketik kata kunci untuk mencari (e.g. PPDB, AI, Basket, Beasiswa)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent text-sm font-semibold text-[#2D3A1F] dark:text-white focus:outline-none"
            />
            <button onClick={onClose} className="p-1 rounded-lg text-gray-400 hover:text-gray-900 dark:hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-4 max-h-80 overflow-y-auto space-y-2">
            {query.trim().length <= 1 ? (
              <div className="text-center py-8 text-xs text-gray-400">
                Ketik minimal 2 karakter untuk mencari informasi di seluruh website SMP Pancasila
              </div>
            ) : results.length === 0 ? (
              <div className="text-center py-8 text-xs text-gray-400">
                Tidak ditemukan hasil untuk "{query}"
              </div>
            ) : (
              results.map((res, idx) => (
                <div
                  key={idx}
                  onClick={() => handleGoToSection(res.sectionId)}
                  className="p-3.5 rounded-2xl bg-[#F8F9F5] dark:bg-white/5 hover:bg-[#EEF3E5] dark:hover:bg-white/10 transition-colors cursor-pointer flex items-center justify-between gap-3"
                >
                  <div>
                    <span className="px-2 py-0.5 rounded bg-[#729144] text-white text-[10px] font-bold uppercase">
                      {res.type}
                    </span>
                    <h4 className="font-heading font-bold text-sm text-[#2D3A1F] dark:text-white mt-1">
                      {res.title}
                    </h4>
                    <p className="text-xs text-gray-500 dark:text-gray-300 line-clamp-1 font-sans">
                      {res.desc}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#729144] shrink-0" />
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
