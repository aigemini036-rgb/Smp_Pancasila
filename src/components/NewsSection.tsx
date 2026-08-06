import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NEWS_ARTICLES } from '../data/schoolData';
import { NewsArticle } from '../types';
import { Newspaper, Calendar, Clock, ArrowRight, Search, X, Share2, Tag, BookOpen } from 'lucide-react';

export const NewsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);

  const categories = ['Semua', 'Inovasi', 'Prestasi', 'Kegiatan', 'Akademik'];

  const filteredNews = NEWS_ARTICLES.filter((item) => {
    const matchesCat = selectedCategory === 'Semua' || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const featuredArticle = NEWS_ARTICLES.find((a) => a.featured) || NEWS_ARTICLES[0];

  return (
    <section id="berita" className="py-20 lg:py-28 bg-[#EEF3E5] dark:bg-[#1A2314] text-[#2D3A1F] dark:text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-white/10 text-[#729144] dark:text-[#F9CF00] text-xs font-bold uppercase tracking-wider mb-4 shadow-xs">
              <Newspaper className="w-4 h-4" />
              <span>BERITA & KABAR SEKOLAH</span>
            </div>

            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D3A1F] dark:text-white leading-tight">
              Informasi Terbaru & Laporan Kegiatan
            </h2>
          </div>

          {/* Search Box */}
          <div className="relative max-w-xs w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Cari berita..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white dark:bg-[#12180E] border border-[#D9DED3] dark:border-white/10 text-xs text-[#2D3A1F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#729144]"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl font-bold text-xs whitespace-nowrap transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#729144] text-white shadow-md'
                  : 'bg-white dark:bg-white/10 text-[#4A4A4A] dark:text-gray-300 hover:bg-[#D9DED3]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured News Hero Card */}
        {selectedCategory === 'Semua' && !searchQuery && featuredArticle && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#12180E] border border-[#D9DED3] dark:border-white/10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center cursor-pointer group"
            onClick={() => setActiveArticle(featuredArticle)}
          >
            <div className="lg:col-span-7 h-64 sm:h-80 rounded-2xl overflow-hidden relative">
              <img
                src={featuredArticle.image}
                alt={featuredArticle.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#F9CF00] text-[#2D3A1F] text-xs font-extrabold uppercase">
                UTAMA • {featuredArticle.category}
              </span>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400 font-semibold mb-2">
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-[#729144]" /> {featuredArticle.date}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-[#729144]" /> {featuredArticle.readTime}</span>
                </div>

                <h3 className="font-heading text-2xl font-extrabold text-[#2D3A1F] dark:text-white group-hover:text-[#729144] dark:group-hover:text-[#F9CF00] transition-colors leading-snug">
                  {featuredArticle.title}
                </h3>

                <p className="mt-3 text-xs sm:text-sm text-[#4A4A4A] dark:text-gray-300 leading-relaxed font-sans">
                  {featuredArticle.excerpt}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs font-bold text-[#729144] dark:text-[#F9CF00] group-hover:translate-x-1 transition-transform">
                <span>Baca Selengkapnya</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </motion.div>
        )}

        {/* News Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNews.map((news, idx) => (
            <motion.div
              key={news.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              onClick={() => setActiveArticle(news)}
              className="rounded-3xl bg-white dark:bg-[#12180E] border border-[#D9DED3] dark:border-white/10 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col group cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={news.image}
                  alt={news.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#729144] text-white text-[10px] font-bold uppercase shadow-md">
                  {news.category}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[11px] text-gray-500 dark:text-gray-400 font-semibold mb-2">
                    <Calendar className="w-3 h-3 text-[#729144]" />
                    <span>{news.date}</span>
                  </div>

                  <h3 className="font-heading text-lg font-bold text-[#2D3A1F] dark:text-white group-hover:text-[#729144] dark:group-hover:text-[#F9CF00] transition-colors leading-snug">
                    {news.title}
                  </h3>

                  <p className="mt-2 text-xs text-[#4A4A4A] dark:text-gray-300 line-clamp-3 leading-relaxed">
                    {news.excerpt}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-[#D9DED3] dark:border-white/10 flex items-center justify-between text-xs text-[#729144] dark:text-[#F9CF00] font-bold">
                  <span>Baca Selengkapnya</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-[#12180E] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#D9DED3] dark:border-white/10 relative p-6 sm:p-8"
            >
              <button
                onClick={() => setActiveArticle(null)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-gray-500 hover:text-gray-900 dark:hover:text-white"
                aria-label="Tutup"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-[#729144] text-white text-xs font-bold uppercase">
                  {activeArticle.category}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400 font-semibold">• {activeArticle.readTime}</span>
              </div>

              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#2D3A1F] dark:text-white leading-tight">
                {activeArticle.title}
              </h2>

              <div className="mt-3 flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-white/10 pb-4">
                <span>Penulis: <strong>{activeArticle.author}</strong></span>
                <span>•</span>
                <span>{activeArticle.date}</span>
              </div>

              <div className="my-6 rounded-2xl overflow-hidden h-64 sm:h-80">
                <img
                  src={activeArticle.image}
                  alt={activeArticle.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="prose dark:prose-invert max-w-none text-sm text-[#4A4A4A] dark:text-gray-200 leading-relaxed font-sans whitespace-pre-line">
                {activeArticle.content}
              </div>

              {activeArticle.tags && (
                <div className="mt-8 pt-4 border-t border-gray-200 dark:border-white/10 flex items-center gap-2 flex-wrap">
                  <Tag className="w-4 h-4 text-[#729144]" />
                  {activeArticle.tags.map((t, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-lg bg-[#EEF3E5] dark:bg-white/5 text-xs font-semibold text-[#729144] dark:text-[#F9CF00]">
                      #{t}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-8 pt-4 border-t border-gray-200 dark:border-white/10 flex justify-between items-center">
                <button
                  onClick={() => alert("Tautan artikel berhasil disalin!")}
                  className="px-4 py-2 rounded-xl bg-gray-100 dark:bg-white/10 text-xs font-bold text-[#2D3A1F] dark:text-white flex items-center gap-2 hover:bg-gray-200"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Bagikan Artikel</span>
                </button>

                <button
                  onClick={() => setActiveArticle(null)}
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
