import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, Send, X, Sparkles, User, RefreshCw } from 'lucide-react';

interface AIAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Halo! Saya "Si Pancasila", Asisten Virtual Official SMP Pancasila. Ada yang bisa saya bantu terkait PPDB 2026/2027, Beasiswa, Ekstrakulikuler, atau Fasilitas Sekolah?'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!isOpen) return null;

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    const newMessages: Message[] = [...messages, { role: 'user', content: userMsg }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          history: newMessages.slice(0, -1)
        })
      });

      const data = await response.json();
      setMessages([...newMessages, { role: 'assistant', content: data.reply || 'Maaf, terjadi kesalahan koneksi.' }]);
    } catch (err) {
      console.error(err);
      setMessages([
        ...newMessages,
        { role: 'assistant', content: 'Terjadi gangguan jaringan. Silakan coba beberapa saat lagi atau hubungi Layanan WhatsApp Informasi di 0812-3456-7890.' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    'Syarat & Beasiswa PPDB 2026',
    'Jadwal Ekstrakulikuler',
    'Fasilitas Laboratorium AI',
    'Alamat & Kontak Sekolah'
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white dark:bg-[#1A2314] text-[#2D3A1F] dark:text-white rounded-3xl max-w-2xl w-full h-[80vh] flex flex-col overflow-hidden shadow-2xl border border-[#D9DED3] dark:border-white/10 relative"
        >
          {/* Header */}
          <div className="p-4 sm:p-5 bg-[#EEF3E5] dark:bg-[#12180E] border-b border-[#D9DED3] dark:border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#729144] text-[#F9CF00] flex items-center justify-center font-bold">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-extrabold text-[#2D3A1F] dark:text-white flex items-center gap-2">
                  <span>Tanya SMP Pancasila AI</span>
                  <Sparkles className="w-4 h-4 text-[#F9CF00] animate-pulse" />
                </h3>
                <p className="text-[11px] text-[#729144] dark:text-[#F9CF00] font-semibold">
                  Powered by Gemini 2.5 AI Engine
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-gray-500 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-white/10"
              aria-label="Tutup"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 font-sans text-xs sm:text-sm">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-xl bg-[#729144] text-[#F9CF00] flex items-center justify-center shrink-0 mt-1">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`p-4 rounded-2xl max-w-[80%] leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#729144] text-white rounded-br-none shadow-md'
                      : 'bg-[#EEF3E5] dark:bg-white/10 text-[#2D3A1F] dark:text-white rounded-bl-none border border-[#D9DED3] dark:border-white/10'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.content}</p>
                </div>

                {msg.role === 'user' && (
                  <div className="w-8 h-8 rounded-xl bg-[#2D3A1F] text-white flex items-center justify-center shrink-0 mt-1">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex gap-3 items-center text-xs text-gray-400">
                <div className="w-8 h-8 rounded-xl bg-[#729144] text-[#F9CF00] flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 animate-spin" />
                </div>
                <div className="px-4 py-3 rounded-2xl bg-[#EEF3E5] dark:bg-white/10 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#729144] animate-ping" />
                  <span>Si Pancasila sedang berpikir...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Bar */}
          <div className="p-3 bg-[#F8F9F5] dark:bg-[#12180E] border-t border-[#D9DED3] dark:border-white/10 flex items-center gap-2 overflow-x-auto scrollbar-none">
            {quickPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setInput(p);
                }}
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-white/10 text-[11px] font-semibold text-[#729144] dark:text-[#F9CF00] border border-[#D9DED3] dark:border-white/10 shrink-0 hover:bg-[#EEF3E5]"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="p-4 bg-white dark:bg-[#1A2314] border-t border-[#D9DED3] dark:border-white/10 flex items-center gap-3">
            <input
              type="text"
              placeholder="Tanyakan apapun seputar SMP Pancasila..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-4 py-3 rounded-xl border border-gray-300 dark:border-white/10 bg-[#F8F9F5] dark:bg-[#12180E] text-xs sm:text-sm text-[#2D3A1F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#729144]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="p-3 rounded-xl bg-[#729144] hover:bg-[#5E7936] text-white disabled:opacity-50 transition-colors shadow-md cursor-pointer"
            >
              <Send className="w-5 h-5 text-[#F9CF00]" />
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
