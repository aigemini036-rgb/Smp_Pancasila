import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { SCHOOL_STATS } from '../data/schoolData';
import { GraduationCap, UserCheck, Trophy, Activity, Award } from 'lucide-react';

interface CounterItemProps {
  label: string;
  count: number;
  suffix: string;
  icon: string;
}

const CounterItem: React.FC<CounterItemProps> = ({ label, count, suffix, icon }) => {
  const [currentCount, setCurrentCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000; // 2 sec
      const steps = 60;
      const increment = count / steps;
      const stepTime = duration / steps;

      const timer = setInterval(() => {
        start += increment;
        if (start >= count) {
          setCurrentCount(count);
          clearInterval(timer);
        } else {
          setCurrentCount(Math.floor(start));
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [isInView, count]);

  const renderIcon = (name: string) => {
    switch (name) {
      case 'GraduationCap': return <GraduationCap className="w-8 h-8 text-[#F9CF00]" />;
      case 'UserCheck': return <UserCheck className="w-8 h-8 text-[#F9CF00]" />;
      case 'Trophy': return <Trophy className="w-8 h-8 text-[#F9CF00]" />;
      case 'Activity': return <Activity className="w-8 h-8 text-[#F9CF00]" />;
      case 'Award': return <Award className="w-8 h-8 text-[#F9CF00]" />;
      default: return <GraduationCap className="w-8 h-8 text-[#F9CF00]" />;
    }
  };

  return (
    <div ref={ref} className="text-center p-6 rounded-3xl bg-white/10 backdrop-blur-md border border-white/15 shadow-xl">
      <div className="w-14 h-14 rounded-2xl bg-[#2D3A1F]/80 flex items-center justify-center mx-auto mb-4 shadow-md">
        {renderIcon(icon)}
      </div>
      <div className="font-heading text-4xl sm:text-5xl font-extrabold text-[#F9CF00] tracking-tight">
        {currentCount}{suffix}
      </div>
      <div className="mt-2 text-xs sm:text-sm font-semibold text-gray-100">
        {label}
      </div>
    </div>
  );
};

export const StatsCounter: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-[#729144] via-[#5E7936] to-[#2D3A1F] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {SCHOOL_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <CounterItem
                label={stat.label}
                count={stat.count}
                suffix={stat.suffix}
                icon={stat.icon}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
