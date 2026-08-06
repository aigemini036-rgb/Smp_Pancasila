import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PPDB_JALUR, PPDB_REQUIREMENTS } from '../data/schoolData';
import { Shield, CheckCircle2, Calculator, ArrowRight, FileCheck, Award, Users, MapPin, Sparkles } from 'lucide-react';

interface PPDBPortalProps {
  onOpenPreRegistration: () => void;
}

export const PPDBPortal: React.FC<PPDBPortalProps> = ({ onOpenPreRegistration }) => {
  const [selectedJalur, setSelectedJalur] = useState<string>(PPDB_JALUR[0].id);
  const [discountCheck, setDiscountCheck] = useState({
    ranking1To3: false,
    osnMedal: false,
    hafizQuran: false,
    siblingInSchool: false
  });

  const baseRegistrationFee = 12500000; // Uang Pangkal Gedung Base

  const calculateTotalFee = () => {
    let discount = 0;
    if (discountCheck.osnMedal) discount += 50; // 50%
    if (discountCheck.hafizQuran) discount += 30; // 30%
    if (discountCheck.ranking1To3) discount += 20; // 20%
    if (discountCheck.siblingInSchool) discount += 10; // 10%

    discount = Math.min(100, discount); // max 100%
    const finalFee = baseRegistrationFee * (1 - discount / 100);
    return { discount, finalFee };
  };

  const { discount, finalFee } = calculateTotalFee();
  const activeJalurData = PPDB_JALUR.find((j) => j.id === selectedJalur) || PPDB_JALUR[0];

  return (
    <section id="ppdb" className="py-20 lg:py-28 bg-[#EEF3E5] dark:bg-[#1A2314] text-[#2D3A1F] dark:text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-white/10 text-[#729144] dark:text-[#F9CF00] text-xs font-bold uppercase tracking-wider mb-4 shadow-xs">
            <Shield className="w-4 h-4" />
            <span>PORTAL PPDB 2026/2027</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D3A1F] dark:text-white leading-tight">
            Penerimaan Peserta Didik Baru Gelombang 1
          </h2>

          <p className="mt-4 text-base text-[#4A4A4A] dark:text-gray-300 leading-relaxed">
            Bergabunglah dengan keluarga besar SMP Pancasila. Nikmati kesempatan Beasiswa Early Bird Gelombang 1 hingga 28 Februari 2027.
          </p>

          <button
            onClick={onOpenPreRegistration}
            className="mt-8 px-8 py-4 rounded-2xl bg-[#F9CF00] hover:bg-[#E3BA00] text-[#2D3A1F] font-extrabold text-base shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer inline-flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5 text-[#2D3A1F]" />
            <span>Daftar Pre-Registration Online</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* 4 Jalur Pendaftaran Tabs & Info */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h3 className="font-heading text-2xl font-bold text-[#2D3A1F] dark:text-white">
              Pilihan Jalur Pendaftaran
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
            {PPDB_JALUR.map((j) => (
              <button
                key={j.id}
                onClick={() => setSelectedJalur(j.id)}
                className={`p-4 rounded-2xl text-left border transition-all duration-200 cursor-pointer ${
                  selectedJalur === j.id
                    ? 'bg-[#729144] text-white border-[#729144] shadow-lg ring-2 ring-[#F9CF00]/40'
                    : 'bg-white dark:bg-[#12180E] text-[#2D3A1F] dark:text-white border-[#D9DED3] dark:border-white/10 hover:shadow-md'
                }`}
              >
                <div className="text-xs font-bold opacity-80">{j.quota}</div>
                <div className="font-heading font-extrabold text-sm sm:text-base mt-1 leading-snug">
                  {j.name.split('(')[0]}
                </div>
              </button>
            ))}
          </div>

          {/* Jalur Details Box */}
          <motion.div
            key={activeJalurData.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 max-w-4xl mx-auto p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#12180E] border border-[#D9DED3] dark:border-white/10 shadow-xl"
          >
            <div className="flex items-center justify-between flex-wrap gap-4 pb-4 border-b border-gray-200 dark:border-white/10">
              <h4 className="font-heading text-xl font-bold text-[#2D3A1F] dark:text-white">
                {activeJalurData.name}
              </h4>
              <span className="px-3 py-1 rounded-full bg-[#F9CF00] text-[#2D3A1F] font-bold text-xs">
                {activeJalurData.quota}
              </span>
            </div>

            <p className="mt-4 text-xs sm:text-sm text-[#4A4A4A] dark:text-gray-300 leading-relaxed font-sans">
              {activeJalurData.description}
            </p>

            <div className="mt-6">
              <h5 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Persyaratan Khusus Jalur Ini</h5>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activeJalurData.criteria.map((c, cIdx) => (
                  <div key={cIdx} className="p-3 rounded-xl bg-[#F8F9F5] dark:bg-white/5 border border-[#D9DED3] dark:border-white/10 flex items-center gap-2 text-xs font-semibold text-[#2D3A1F] dark:text-white">
                    <CheckCircle2 className="w-4 h-4 text-[#729144] shrink-0" />
                    <span>{c}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Interactive Fee & Beasiswa Simulator */}
        <div className="mt-20 max-w-4xl mx-auto p-8 rounded-3xl bg-white dark:bg-[#12180E] border border-[#D9DED3] dark:border-white/10 shadow-2xl">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200 dark:border-white/10">
            <div className="p-3 rounded-2xl bg-[#729144] text-[#F9CF00]">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold text-[#2D3A1F] dark:text-white">
                Simulator Potongan Beasiswa Uang Pangkal
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-300">
                Centang kriteria prestasi Anda untuk menghitung estimasi beasiswa PPDB
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
            <label className="p-3.5 rounded-xl border border-gray-200 dark:border-white/10 flex items-center gap-3 cursor-pointer hover:bg-[#EEF3E5] dark:hover:bg-white/5">
              <input
                type="checkbox"
                checked={discountCheck.ranking1To3}
                onChange={(e) => setDiscountCheck({ ...discountCheck, ranking1To3: e.target.checked })}
                className="w-4 h-4 text-[#729144] rounded"
              />
              <span>Peringkat 1 - 3 Paralel SD/MI (Diskon 20%)</span>
            </label>

            <label className="p-3.5 rounded-xl border border-gray-200 dark:border-white/10 flex items-center gap-3 cursor-pointer hover:bg-[#EEF3E5] dark:hover:bg-white/5">
              <input
                type="checkbox"
                checked={discountCheck.osnMedal}
                onChange={(e) => setDiscountCheck({ ...discountCheck, osnMedal: e.target.checked })}
                className="w-4 h-4 text-[#729144] rounded"
              />
              <span>Peraih Medali OSN/FLS2N (Diskon 50%)</span>
            </label>

            <label className="p-3.5 rounded-xl border border-gray-200 dark:border-white/10 flex items-center gap-3 cursor-pointer hover:bg-[#EEF3E5] dark:hover:bg-white/5">
              <input
                type="checkbox"
                checked={discountCheck.hafizQuran}
                onChange={(e) => setDiscountCheck({ ...discountCheck, hafizQuran: e.target.checked })}
                className="w-4 h-4 text-[#729144] rounded"
              />
              <span>Hafiz Qur'an min 2 Juz (Diskon 30%)</span>
            </label>

            <label className="p-3.5 rounded-xl border border-gray-200 dark:border-white/10 flex items-center gap-3 cursor-pointer hover:bg-[#EEF3E5] dark:hover:bg-white/5">
              <input
                type="checkbox"
                checked={discountCheck.siblingInSchool}
                onChange={(e) => setDiscountCheck({ ...discountCheck, siblingInSchool: e.target.checked })}
                className="w-4 h-4 text-[#729144] rounded"
              />
              <span>Kakak/Adik Kandung di SMP Pancasila (Diskon 10%)</span>
            </label>
          </div>

          <div className="mt-8 p-6 rounded-2xl bg-[#EEF3E5] dark:bg-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs text-gray-500 dark:text-gray-400 font-bold uppercase">TOTAL POTONGAN BEASISWA</span>
              <div className="font-heading text-3xl font-extrabold text-[#729144] dark:text-[#F9CF00]">
                {discount}% BEASISWA
              </div>
            </div>

            <div className="text-right sm:text-right">
              <span className="text-xs text-gray-500 dark:text-gray-400 font-bold uppercase">ESTIMASI UANG PANGKAL</span>
              <div className="font-heading text-2xl sm:text-3xl font-extrabold text-[#2D3A1F] dark:text-white">
                Rp {finalFee.toLocaleString('id-ID')}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
