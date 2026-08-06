import React, { useState } from 'react';
import { CONTACT_INFO } from '../data/schoolData';
import { Shield, Mail, Send, CheckCircle2, Heart, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#12180E] text-white pt-20 pb-10 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-white/10">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#729144] to-[#5E7936] flex items-center justify-center text-[#F9CF00] shadow-md border border-[#F9CF00]/30">
                <Shield className="w-5 h-5 fill-[#F9CF00]/20" />
              </div>
              <span className="font-heading text-xl font-bold tracking-tight text-white">
                SMP PANCASILA
              </span>
            </div>

            <p className="text-xs text-gray-300 leading-relaxed font-sans max-w-sm">
              Mewujudkan generasi penerus bangsa yang beriman, berkarakter Pancasila, unggul dalam prestasi akademik dan teknologi, serta berwawasan global.
            </p>

            <div className="pt-2 text-xs text-gray-400 space-y-1">
              <p>📍 {CONTACT_INFO.address}</p>
              <p>📞 {CONTACT_INFO.phone} | WA: {CONTACT_INFO.whatsapp}</p>
              <p>✉️ {CONTACT_INFO.email}</p>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-sm text-[#F9CF00] uppercase tracking-wider">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-gray-300">
              <li><a href="#hero" className="hover:text-white transition-colors">Beranda</a></li>
              <li><a href="#profil" className="hover:text-white transition-colors">Profil Sekolah</a></li>
              <li><a href="#fasilitas" className="hover:text-white transition-colors">Sarana & Prasana</a></li>
              <li><a href="#ekskul" className="hover:text-white transition-colors">Ekstrakulikuler</a></li>
              <li><a href="#berita" className="hover:text-white transition-colors">Berita & Pengumuman</a></li>
              <li><a href="#galeri" className="hover:text-white transition-colors">Galeri Foto & Video</a></li>
            </ul>
          </div>

          {/* Col 3: PPDB & Program */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-sm text-[#F9CF00] uppercase tracking-wider">
              PPDB & Layanan
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-gray-300">
              <li><a href="#ppdb" className="hover:text-white transition-colors">Jalur Pendaftaran 2026</a></li>
              <li><a href="#ppdb" className="hover:text-white transition-colors">Beasiswa Prestasi</a></li>
              <li><a href="#ppdb" className="hover:text-white transition-colors">Syarat & Brosur PDF</a></li>
              <li><a href="#kontak" className="hover:text-white transition-colors">Jadwal Tur Kampus</a></li>
              <li><a href="#kontak" className="hover:text-white transition-colors">Hubungi Layanan Humas</a></li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-sm text-[#F9CF00] uppercase tracking-wider">
              Berlangganan Buletin
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed font-sans">
              Dapatkan berita terbaru dan informasi pendaftaran langsung di inbox Anda.
            </p>

            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  required
                  type="email"
                  placeholder="Email Anda"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-xs text-white focus:outline-none focus:ring-2 focus:ring-[#F9CF00]"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#729144] hover:bg-[#5E7936] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-[#F9CF00]" />
                  <span>Berlangganan</span>
                </button>
              </form>
            ) : (
              <div className="p-3 rounded-xl bg-[#729144]/30 border border-[#729144] text-xs text-[#F9CF00] flex items-center gap-2 font-semibold">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Terima kasih telah berlangganan!</span>
              </div>
            )}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>
            © 2026 SMP Pancasila Jakarta. Hak Cipta Dilindungi Undang-Undang.
          </p>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 font-bold text-[#F9CF00] hover:text-white transition-colors cursor-pointer"
            >
              <span>Kembali Ke Atas</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
