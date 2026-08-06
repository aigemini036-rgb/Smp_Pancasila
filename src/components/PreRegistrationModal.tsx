import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Shield, CheckCircle2, FileText, User, Phone, Mail, MapPin, Printer, ArrowRight } from 'lucide-react';

interface PreRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PreRegistrationModal: React.FC<PreRegistrationModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<number>(1);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    fullName: '',
    nisn: '',
    gender: 'Laki-laki',
    schoolOrigin: '',
    parentName: '',
    parentPhone: '',
    email: '',
    jalur: 'Jalur Prestasi',
    address: ''
  });

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const regCode = `PPDB-2026-${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white dark:bg-[#1A2314] text-[#2D3A1F] dark:text-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#D9DED3] dark:border-white/10 relative p-6 sm:p-8"
        >
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-gray-500 hover:text-gray-900 dark:hover:text-white"
            aria-label="Tutup"
          >
            <X className="w-5 h-5" />
          </button>

          {!isSubmitted ? (
            <div>
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200 dark:border-white/10">
                <div className="w-12 h-12 rounded-2xl bg-[#729144] text-[#F9CF00] flex items-center justify-center font-bold">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-extrabold text-[#2D3A1F] dark:text-white">
                    Formulir Pre-Registration PPDB 2026/2027
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-300">
                    Gelombang 1 • SMP Pancasila Jakarta
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">Nama Lengkap Siswa *</label>
                    <input
                      required
                      type="text"
                      name="fullName"
                      placeholder="Sesuai Akta / Ijazah SD"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-[#12180E] text-xs focus:ring-2 focus:ring-[#729144]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">NISN (Nomor Induk Siswa Nasional) *</label>
                    <input
                      required
                      type="text"
                      name="nisn"
                      placeholder="10 digit NISN"
                      value={formData.nisn}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-[#12180E] text-xs focus:ring-2 focus:ring-[#729144]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">Jenis Kelamin</label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-[#12180E] text-xs focus:ring-2 focus:ring-[#729144]"
                    >
                      <option value="Laki-laki">Laki-laki</option>
                      <option value="Perempuan">Perempuan</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">Asal Sekolah SD/MI *</label>
                    <input
                      required
                      type="text"
                      name="schoolOrigin"
                      placeholder="Contoh: SDN Cilandak 01"
                      value={formData.schoolOrigin}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-[#12180E] text-xs focus:ring-2 focus:ring-[#729144]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">Jalur Pendaftaran</label>
                    <select
                      name="jalur"
                      value={formData.jalur}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-[#12180E] text-xs focus:ring-2 focus:ring-[#729144]"
                    >
                      <option value="Jalur Prestasi">Jalur Prestasi (30% Kuota)</option>
                      <option value="Jalur Zonasi">Jalur Zonasi (50% Kuota)</option>
                      <option value="Jalur Afirmasi">Jalur Afirmasi (15% Kuota)</option>
                      <option value="Jalur PTO">Jalur Perpindahan Orang Tua (5% Kuota)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">Nama Orang Tua / Wali *</label>
                    <input
                      required
                      type="text"
                      name="parentName"
                      placeholder="Nama Ayah/Ibu/Wali"
                      value={formData.parentName}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-[#12180E] text-xs focus:ring-2 focus:ring-[#729144]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">Nomor WhatsApp Orang Tua *</label>
                    <input
                      required
                      type="tel"
                      name="parentPhone"
                      placeholder="081234567890"
                      value={formData.parentPhone}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-[#12180E] text-xs focus:ring-2 focus:ring-[#729144]"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">Email Aktif *</label>
                    <input
                      required
                      type="email"
                      name="email"
                      placeholder="alamat@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-[#12180E] text-xs focus:ring-2 focus:ring-[#729144]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">Alamat Rumah Lengkap *</label>
                  <textarea
                    required
                    rows={2}
                    name="address"
                    placeholder="Jalan, RT/RW, Kelurahan, Kecamatan, Kota"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-[#12180E] text-xs focus:ring-2 focus:ring-[#729144]"
                  />
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-white/10 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-white font-bold"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-[#729144] hover:bg-[#5E7936] text-white font-bold flex items-center gap-2 shadow-lg"
                  >
                    <span>Kirim Pre-Registration</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* Confirmation & Printable Slip */
            <div className="text-center py-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-300 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <h3 className="font-heading text-2xl font-extrabold text-[#2D3A1F] dark:text-white">
                Pre-Registration Berhasil!
              </h3>

              <p className="text-xs text-gray-500 dark:text-gray-300 mt-1">
                Bukti pendaftaran telah dikirim ke WhatsApp {formData.parentPhone} dan Email {formData.email}.
              </p>

              {/* Generated Printable Ticket Slip */}
              <div className="mt-6 p-6 rounded-2xl bg-[#EEF3E5] dark:bg-[#12180E] border-2 border-dashed border-[#729144] text-left relative">
                <div className="flex justify-between items-center border-b border-[#729144]/20 pb-3 mb-4">
                  <div>
                    <span className="font-heading font-bold text-base text-[#2D3A1F] dark:text-white">
                      SMP PANCASILA
                    </span>
                    <p className="text-[10px] text-[#729144]">KARTU BUKTI PRA-PENDAFTARAN</p>
                  </div>
                  <span className="px-3 py-1 rounded bg-[#F9CF00] text-[#2D3A1F] font-mono text-xs font-bold">
                    {regCode}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Nama Siswa:</span>
                    <div className="font-bold text-[#2D3A1F] dark:text-white">{formData.fullName}</div>
                  </div>
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">NISN:</span>
                    <div className="font-bold text-[#2D3A1F] dark:text-white">{formData.nisn}</div>
                  </div>
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Asal SD:</span>
                    <div className="font-bold text-[#2D3A1F] dark:text-white">{formData.schoolOrigin}</div>
                  </div>
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Jalur:</span>
                    <div className="font-bold text-[#729144] dark:text-[#F9CF00]">{formData.jalur}</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-center gap-3">
                <button
                  onClick={() => window.print()}
                  className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-white/10 text-[#2D3A1F] dark:text-white font-bold text-xs flex items-center gap-2"
                >
                  <Printer className="w-4 h-4" />
                  <span>Cetak / Simpan PDF</span>
                </button>

                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl bg-[#729144] text-white font-bold text-xs"
                >
                  Selesai
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
