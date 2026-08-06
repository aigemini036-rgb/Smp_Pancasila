import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Eye, Compass, Info, CheckCircle2, ChevronRight, Volume2, VolumeX } from 'lucide-react';

interface VirtualTourModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VirtualTourModal: React.FC<VirtualTourModalProps> = ({ isOpen, onClose }) => {
  const [activeRoom, setActiveRoom] = useState('ai-lab');
  const [soundPlaying, setSoundPlaying] = useState(false);

  const rooms = [
    {
      id: 'ai-lab',
      name: 'Lab AI & Komputer',
      bgImage: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1600&auto=format&fit=crop',
      desc: '40 unit iMac/PC High Spec terhubung internet serat optik 1 Gbps untuk kelas koding dan AI.',
      hotspots: [
        { title: 'Server AI & GPU', pos: 'top-[35%] left-[25%]' },
        { title: 'Smart Interactive Board 85"', pos: 'top-[20%] left-[55%]' },
        { title: 'Stasiun Robotik Arduino', pos: 'top-[60%] left-[70%]' },
      ]
    },
    {
      id: 'library',
      name: 'Perpustakaan Digital',
      bgImage: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1600&auto=format&fit=crop',
      desc: 'Area membaca nyaman ber-AC, 15.000+ e-book, serta private study pods.',
      hotspots: [
        { title: 'Ruang Quiet Reading', pos: 'top-[30%] left-[30%]' },
        { title: 'E-Catalog Touchscreen', pos: 'top-[50%] left-[60%]' },
      ]
    },
    {
      id: 'gor',
      name: 'GOR Indoor Interaktif',
      bgImage: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1600&auto=format&fit=crop',
      desc: 'Lapangan vinyl bersertifikasi FIBA untuk Basket, Futsal, Voli, dan Bulutangkis.',
      hotspots: [
        { title: 'Papan Skor Digital 4K', pos: 'top-[25%] left-[45%]' },
        { title: 'Tribun Penonton 500 Seat', pos: 'top-[45%] left-[20%]' },
      ]
    },
    {
      id: 'auditorium',
      name: 'Auditorium Utama',
      bgImage: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1600&auto=format&fit=crop',
      desc: 'Gedung pertunjukan seni dan wisuda berkapasitas 800 tempat duduk.',
      hotspots: [
        { title: 'Panggung Utama Lighting 50kW', pos: 'top-[35%] left-[50%]' },
      ]
    }
  ];

  if (!isOpen) return null;

  const current = rooms.find((r) => r.id === activeRoom) || rooms[0];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-[#12180E] text-white rounded-3xl w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden border border-white/20 shadow-2xl relative"
        >
          {/* Header Bar */}
          <div className="p-4 sm:p-5 bg-[#1A2314] border-b border-white/10 flex items-center justify-between z-10">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[#729144] text-[#F9CF00]">
                <Compass className="w-5 h-5 animate-spin-slow" />
              </div>
              <div>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                  <span>Tur Virtual 360° SMP Pancasila</span>
                  <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-[#F9CF00] text-[#2D3A1F]">
                    Simulasi 3D
                  </span>
                </h3>
                <p className="text-xs text-gray-300 hidden sm:block">
                  Jelajahi area kampus dan fasilitas unggulan secara interaktif
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setSoundPlaying(!soundPlaying)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs flex items-center gap-1.5"
                title="Suara Ambience"
              >
                {soundPlaying ? <Volume2 className="w-4 h-4 text-[#F9CF00]" /> : <VolumeX className="w-4 h-4" />}
                <span className="hidden sm:inline">{soundPlaying ? 'Ambience ON' : 'Ambience OFF'}</span>
              </button>

              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"
                aria-label="Tutup"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Main Panorama Canvas */}
          <div className="relative flex-1 bg-black overflow-hidden group">
            <img
              src={current.bgImage}
              alt={current.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter brightness-[0.85] transition-all duration-700 group-hover:scale-105"
            />

            {/* Simulated Hotspots */}
            {current.hotspots.map((hs, index) => (
              <div
                key={index}
                className={`absolute ${hs.pos} transform -translate-x-1/2 -translate-y-1/2 z-20 group/hs`}
              >
                <div className="relative flex items-center justify-center">
                  <span className="absolute w-8 h-8 rounded-full bg-[#F9CF00] opacity-75 animate-ping" />
                  <div className="relative w-7 h-7 rounded-full bg-[#729144] border-2 border-[#F9CF00] text-white flex items-center justify-center shadow-lg cursor-pointer">
                    <Info className="w-4 h-4" />
                  </div>

                  {/* Tooltip */}
                  <div className="absolute left-1/2 bottom-full mb-2 -translate-x-1/2 px-3 py-1.5 rounded-xl bg-[#2D3A1F] text-white text-xs font-bold whitespace-nowrap shadow-xl border border-[#F9CF00]/40 opacity-0 group-hover/hs:opacity-100 transition-opacity duration-200 pointer-events-none">
                    {hs.title}
                  </div>
                </div>
              </div>
            ))}

            {/* Room Info Floating Box */}
            <div className="absolute bottom-6 left-6 right-6 sm:right-auto sm:max-w-md p-4 rounded-2xl bg-[#1A2314]/90 backdrop-blur-md border border-white/20 text-white z-20 shadow-2xl">
              <span className="text-[10px] font-bold text-[#F9CF00] uppercase tracking-wider">
                LOKASI AKTIF
              </span>
              <h4 className="font-heading text-lg font-bold text-white mt-0.5">
                {current.name}
              </h4>
              <p className="text-xs text-gray-200 mt-1 leading-relaxed">
                {current.desc}
              </p>
            </div>
          </div>

          {/* Room Selector Footer */}
          <div className="p-4 bg-[#1A2314] border-t border-white/10 flex items-center gap-3 overflow-x-auto z-10">
            <span className="text-xs font-bold text-gray-400 shrink-0">PILIH AREA:</span>
            {rooms.map((room) => (
              <button
                key={room.id}
                onClick={() => setActiveRoom(room.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 shrink-0 flex items-center gap-1.5 cursor-pointer ${
                  activeRoom === room.id
                    ? 'bg-[#F9CF00] text-[#2D3A1F] shadow-md'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{room.name}</span>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
