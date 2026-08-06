import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ANNOUNCEMENTS } from '../data/schoolData';
import { Megaphone, Calendar, Download, AlertTriangle, FileText, ChevronDown, ChevronUp } from 'lucide-react';

export const AnnouncementsSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(ANNOUNCEMENTS[0].id);

  return (
    <section id="pengumuman" className="py-20 lg:py-28 bg-[#F8F9F5] dark:bg-[#12180E] text-[#2D3A1F] dark:text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF3E5] dark:bg-white/10 text-[#729144] dark:text-[#F9CF00] text-xs font-bold uppercase tracking-wider mb-4">
            <Megaphone className="w-4 h-4" />
            <span>PENGUMUMAN RESMI SEKOLAH</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D3A1F] dark:text-white leading-tight">
            Pemberitahuan & Instruksi Penting
          </h2>

          <p className="mt-4 text-base text-[#4A4A4A] dark:text-gray-300 leading-relaxed">
            Akses surat edaran, jadwal kegiatan, serta pengumuman kedinasan resmi SMP Pancasila secara cepat.
          </p>
        </div>

        {/* Announcements Accordion List */}
        <div className="mt-12 max-w-4xl mx-auto space-y-4">
          {ANNOUNCEMENTS.map((ann) => {
            const isExpanded = expandedId === ann.id;

            return (
              <motion.div
                key={ann.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`rounded-3xl border transition-all duration-300 overflow-hidden ${
                  ann.urgent
                    ? 'bg-gradient-to-r from-red-50/80 to-white dark:from-red-950/20 dark:to-[#1A2314] border-red-200 dark:border-red-900/50 shadow-md'
                    : 'bg-white dark:bg-[#1A2314] border-[#D9DED3] dark:border-white/10 shadow-sm'
                }`}
              >
                <div
                  onClick={() => setExpandedId(isExpanded ? null : ann.id)}
                  className="p-6 cursor-pointer flex items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-3 rounded-2xl shrink-0 mt-0.5 ${
                        ann.urgent ? 'bg-red-500 text-white' : 'bg-[#729144] text-[#F9CF00]'
                      }`}
                    >
                      {ann.urgent ? <AlertTriangle className="w-5 h-5 animate-bounce" /> : <FileText className="w-5 h-5" />}
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                            ann.urgent
                              ? 'bg-red-100 text-red-800 dark:bg-red-900/60 dark:text-red-200'
                              : 'bg-[#EEF3E5] text-[#729144] dark:bg-white/10 dark:text-[#F9CF00]'
                          }`}
                        >
                          {ann.category}
                        </span>

                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {ann.date}
                        </span>
                      </div>

                      <h3 className="font-heading text-lg font-bold text-[#2D3A1F] dark:text-white leading-snug">
                        {ann.title}
                      </h3>
                    </div>
                  </div>

                  <div className="text-gray-400 p-2">
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </div>

                {/* Expanded Body */}
                {isExpanded && (
                  <div className="px-6 pb-6 pt-2 border-t border-gray-100 dark:border-white/5 space-y-4 text-sm text-[#4A4A4A] dark:text-gray-200 font-sans leading-relaxed">
                    <p>{ann.content}</p>

                    {ann.downloadUrl && (
                      <div className="pt-2">
                        <button
                          onClick={() => alert(`Mengunduh berkas: ${ann.fileName}`)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#729144] hover:bg-[#5E7936] text-white text-xs font-bold shadow-md transition-all active:scale-95"
                        >
                          <Download className="w-4 h-4 text-[#F9CF00]" />
                          <span>Unduh Lampiran ({ann.fileName})</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
