import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FAQS } from '../data/schoolData';
import { HelpCircle, ChevronDown, ChevronUp, Search } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);
  const [search, setSearch] = useState('');

  const filteredFaqs = FAQS.filter(
    (f) =>
      f.question.toLowerCase().includes(search.toLowerCase()) ||
      f.answer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="py-20 lg:py-28 bg-[#EEF3E5] dark:bg-[#1A2314] text-[#2D3A1F] dark:text-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-white/10 text-[#729144] dark:text-[#F9CF00] text-xs font-bold uppercase tracking-wider mb-4">
            <HelpCircle className="w-4 h-4" />
            <span>TANYA JAWAB (FAQ)</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#2D3A1F] dark:text-white leading-tight">
            Pertanyaan Yang Sering Diajukan
          </h2>
        </div>

        {/* Search */}
        <div className="mt-8 relative max-w-md mx-auto">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Cari kata kunci pertanyaan..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white dark:bg-[#12180E] border border-[#D9DED3] dark:border-white/10 text-xs text-[#2D3A1F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#729144]"
          />
        </div>

        {/* Accordion */}
        <div className="mt-10 space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-2xl bg-white dark:bg-[#12180E] border border-[#D9DED3] dark:border-white/10 shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full p-5 text-left font-heading font-bold text-base text-[#2D3A1F] dark:text-white flex items-center justify-between gap-4 cursor-pointer hover:text-[#729144]"
                >
                  <span>{faq.question}</span>
                  <div className="p-1 rounded-lg bg-[#EEF3E5] dark:bg-white/10 shrink-0">
                    {isOpen ? <ChevronUp className="w-4 h-4 text-[#729144]" /> : <ChevronDown className="w-4 h-4 text-[#729144]" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 border-t border-gray-100 dark:border-white/5 text-xs text-[#4A4A4A] dark:text-gray-300 leading-relaxed font-sans">
                    {faq.answer}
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
