import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Sparkles } from 'lucide-react';

export const LoadingScreen: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#F8F9F5] dark:bg-[#12180E] text-[#2D3A1F] dark:text-white"
        >
          <div className="relative flex flex-col items-center">
            {/* Animated Logo Shield */}
            <motion.div
              animate={{
                scale: [0.95, 1.05, 0.95],
                rotate: [0, 2, -2, 0]
              }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-[#729144] to-[#5E7936] flex items-center justify-center shadow-2xl border-2 border-[#F9CF00]/40 p-4"
            >
              <Shield className="w-10 h-10 text-[#F9CF00]" />
              <motion.div
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="absolute -top-1 -right-1 text-[#F9CF00]"
              >
                <Sparkles className="w-5 h-5" />
              </motion.div>
            </motion.div>

            <motion.h1
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mt-5 font-heading text-2xl font-bold tracking-wider text-[#2D3A1F] dark:text-white"
            >
              SMP PANCASILA
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-1 text-xs tracking-widest uppercase font-medium text-[#729144] dark:text-[#A3C775]"
            >
              Berkarakter • Unggul • Berwawasan Global
            </motion.p>

            {/* Progress line */}
            <div className="mt-8 w-48 h-1 bg-[#D9DED3] dark:bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                className="h-full bg-gradient-to-r from-[#729144] via-[#F9CF00] to-[#729144] w-1/2 rounded-full"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
