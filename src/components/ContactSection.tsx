import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CONTACT_INFO } from '../data/schoolData';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Informasi PPDB',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <section id="kontak" className="py-20 lg:py-28 bg-[#F8F9F5] dark:bg-[#12180E] text-[#2D3A1F] dark:text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF3E5] dark:bg-white/10 text-[#729144] dark:text-[#F9CF00] text-xs font-bold uppercase tracking-wider mb-4">
            <Mail className="w-4 h-4" />
            <span>KONTAK & LOKASI SEKOLAH</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2D3A1F] dark:text-white leading-tight">
            Hubungi Tim Informasi SMP Pancasila
          </h2>

          <p className="mt-4 text-base text-[#4A4A4A] dark:text-gray-300 leading-relaxed">
            Kami siap menjawab pertanyaan Anda mengenai pendaftaran, tur kampus, sertifikasi, serta kerjasama pendidikan.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-3xl bg-white dark:bg-[#1A2314] border border-[#D9DED3] dark:border-white/10 shadow-lg flex items-start gap-4">
              <div className="p-3.5 rounded-2xl bg-[#729144] text-[#F9CF00] shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-[#2D3A1F] dark:text-white">Alamat Sekolah</h3>
                <p className="text-xs text-[#4A4A4A] dark:text-gray-300 mt-1 leading-relaxed font-sans">
                  {CONTACT_INFO.address}
                </p>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-[#1A2314] border border-[#D9DED3] dark:border-white/10 shadow-lg flex items-start gap-4">
              <div className="p-3.5 rounded-2xl bg-[#729144] text-[#F9CF00] shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-[#2D3A1F] dark:text-white">Telepon & WhatsApp</h3>
                <p className="text-xs text-[#4A4A4A] dark:text-gray-300 mt-1 leading-relaxed font-sans">
                  Kantor: {CONTACT_INFO.phone}<br />
                  WhatsApp PPDB: <a href={`https://wa.me/62${CONTACT_INFO.whatsapp.replace(/[^0-9]/g, '')}`} target="_blank" rel="noreferrer" className="text-[#729144] font-bold underline">{CONTACT_INFO.whatsapp}</a>
                </p>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-[#1A2314] border border-[#D9DED3] dark:border-white/10 shadow-lg flex items-start gap-4">
              <div className="p-3.5 rounded-2xl bg-[#729144] text-[#F9CF00] shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-[#2D3A1F] dark:text-white">Jam Operasional Layanan</h3>
                <p className="text-xs text-[#4A4A4A] dark:text-gray-300 mt-1 leading-relaxed font-sans">
                  {CONTACT_INFO.officeHours}
                </p>
              </div>
            </div>

            {/* Simulated Interactive Map */}
            <div className="h-64 rounded-3xl overflow-hidden border border-[#D9DED3] dark:border-white/10 shadow-lg relative bg-[#EEF3E5]">
              <iframe
                title="Peta Lokasi SMP Pancasila"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.7289025184287!2d106.797204!3d-6.300627!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTgnMDIuMyJTIDEwNsKwNDcnNTA.0IkE!5e0!3m2!1sid!2sid!4v1620000000000!5m2!1sid!2sid"
                className="w-full h-full border-0 filter grayscale contrast-120 opacity-85 hover:grayscale-0 transition-all duration-500"
                loading="lazy"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#1A2314] border border-[#D9DED3] dark:border-white/10 shadow-2xl">
              <h3 className="font-heading text-2xl font-bold text-[#2D3A1F] dark:text-white mb-2">
                Kirim Pesan Langsung
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-300 mb-8">
                Isi formulir di bawah ini, tim kami akan merespons dalam waktu 1x24 jam kerja.
              </p>

              {!formSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">Nama Anda *</label>
                      <input
                        required
                        type="text"
                        placeholder="Nama Lengkap"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-[#12180E] text-xs focus:ring-2 focus:ring-[#729144]"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">Email *</label>
                      <input
                        required
                        type="email"
                        placeholder="email@domain.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-[#12180E] text-xs focus:ring-2 focus:ring-[#729144]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">Nomor Telepon / WA *</label>
                      <input
                        required
                        type="tel"
                        placeholder="081234567890"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-[#12180E] text-xs focus:ring-2 focus:ring-[#729144]"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">Kategori Pertanyaan</label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-[#12180E] text-xs focus:ring-2 focus:ring-[#729144]"
                      >
                        <option value="Informasi PPDB">Informasi PPDB 2026/2027</option>
                        <option value="Jadwal Tur Kampus">Jadwal Tur Kampus / Visit</option>
                        <option value="Pertanyaan Akademik">Pertanyaan Akademik & Kurikulum</option>
                        <option value="Lainnya">Lainnya</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-gray-700 dark:text-gray-300 mb-1">Isi Pesan / Pertanyaan *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tuliskan pertanyaan Anda secara lengkap..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 bg-white dark:bg-[#12180E] text-xs focus:ring-2 focus:ring-[#729144]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-[#729144] hover:bg-[#5E7936] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all active:scale-98"
                  >
                    <Send className="w-4 h-4 text-[#F9CF00]" />
                    <span>Kirim Pesan Sekarang</span>
                  </button>
                </form>
              ) : (
                <div className="text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="font-heading text-xl font-bold text-[#2D3A1F] dark:text-white">
                    Pesan Berhasil Terkirim!
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-300 mt-2">
                    Terima kasih, {formData.name}. Tim Humas SMP Pancasila akan segera menghubungi Anda melalui email atau WhatsApp.
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="mt-6 px-6 py-2.5 rounded-xl bg-[#729144] text-white font-bold text-xs"
                  >
                    Kirim Pesan Lain
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
