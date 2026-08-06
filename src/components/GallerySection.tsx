import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data/schoolData';
import { GalleryItem } from '../types';
import { Image as ImageIcon, Eye, X, Calendar, Play } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const categories = ['Semua', 'Kegiatan', 'Fasilitas', 'Prestasi', 'Seni & Seni Budaya', 'Ekskul'];

  const filteredItems = selectedCategory === 'Semua'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((g) => g.category === selectedCategory);

  return (
    <section id="galeri" className="py-20 lg:py-28 bg-[#EEF3E5] dark:bg-[#1A2314] text-[#2D3A1F] dark:text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-white/10 text-[#729144] dark:text-[#F9CF00] text-xs font-bold uppercase tracking-wider mb-4">
            <ImageIcon className="w-4 h-4" />
            <span>GALERI DOKUMENTASI & MEMORI</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D3A1F] dark:text-white leading-tight">
            Momen Berharga Kehidupan Sekolah
          </h2>

          <p className="mt-4 text-base text-[#4A4A4A] dark:text-gray-300 leading-relaxed">
            Kumpulan potret kegiatan belajar, unjuk bakat, perayaan kebudayaan, serta persahabatan di kampus SMP Pancasila.
          </p>
        </div>

        {/* Category Filter Pills */}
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

        {/* Gallery Masonry/Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              onClick={() => setActiveItem(item)}
              className="group relative h-72 rounded-3xl overflow-hidden shadow-lg border border-[#D9DED3] dark:border-white/10 cursor-pointer bg-black"
            >
              <img
                src={item.url}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#729144]/90 backdrop-blur-md text-white text-[10px] font-bold uppercase">
                {item.category}
              </span>

              {item.type === 'video' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-[#F9CF00] text-[#2D3A1F] flex items-center justify-center shadow-xl">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </div>
                </div>
              )}

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <h3 className="font-heading text-lg font-bold leading-snug group-hover:text-[#F9CF00] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-300 line-clamp-1 mt-1 font-sans">
                  {item.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Gallery Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-[#12180E] text-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-white/20 relative flex flex-col max-h-[90vh]"
            >
              <button
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 text-white hover:bg-black/80"
                aria-label="Tutup"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative flex-1 min-h-[350px] bg-black flex items-center justify-center">
                <img
                  src={activeItem.url}
                  alt={activeItem.title}
                  referrerPolicy="no-referrer"
                  className="max-h-[60vh] w-auto max-w-full object-contain"
                />
              </div>

              <div className="p-6 bg-[#1A2314] border-t border-white/10">
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-3 py-0.5 rounded bg-[#F9CF00] text-[#2D3A1F] text-[10px] font-extrabold uppercase">
                    {activeItem.category}
                  </span>
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {activeItem.date}
                  </span>
                </div>

                <h3 className="font-heading text-xl font-bold text-white">
                  {activeItem.title}
                </h3>

                <p className="mt-2 text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
                  {activeItem.caption}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
