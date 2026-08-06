import React from 'react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_US } from '../data/schoolData';
import { BookOpen, Cpu, Award, Trees, Compass, Zap, Sparkles } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'BookOpen': return <BookOpen className="w-6 h-6" />;
      case 'Cpu': return <Cpu className="w-6 h-6" />;
      case 'Award': return <Award className="w-6 h-6" />;
      case 'Trees': return <Trees className="w-6 h-6" />;
      case 'Compass': return <Compass className="w-6 h-6" />;
      case 'Zap': return <Zap className="w-6 h-6" />;
      default: return <Sparkles className="w-6 h-6" />;
    }
  };

  return (
    <section className="py-20 lg:py-28 bg-[#EEF3E5] dark:bg-[#1A2314] text-[#2D3A1F] dark:text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-white/10 text-[#729144] dark:text-[#F9CF00] text-xs font-bold uppercase tracking-wider mb-4 shadow-xs">
            <Sparkles className="w-4 h-4" />
            <span>MENGAPA MEMILIH SMP PANCASILA</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D3A1F] dark:text-white leading-tight">
            6 Keunggulan Utama Ekosistem Pendidikan Kami
          </h2>

          <p className="mt-4 text-base text-[#4A4A4A] dark:text-gray-300 leading-relaxed">
            Menghadirkan lingkungan belajar yang holistik, kondusif, dan didukung fasilitas mutakhir untuk memastikan pertumbuhan optimal setiap siswa.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_US.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="p-8 rounded-3xl bg-white dark:bg-[#12180E] border border-[#D9DED3] dark:border-white/10 shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#EEF3E5] dark:bg-white/10 text-[#729144] dark:text-[#F9CF00] flex items-center justify-center mb-6 group-hover:bg-[#729144] group-hover:text-white transition-colors duration-300">
                {getIcon(item.icon)}
              </div>

              <h3 className="font-heading text-xl font-bold text-[#2D3A1F] dark:text-white group-hover:text-[#729144] dark:group-hover:text-[#F9CF00] transition-colors">
                {item.title}
              </h3>

              <p className="mt-3 text-sm text-[#4A4A4A] dark:text-gray-300 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
