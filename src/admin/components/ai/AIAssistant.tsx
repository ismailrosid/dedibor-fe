import React, { useState, useRef, useEffect } from 'react';
import { X, Bot, Send, Trash2, Loader2, Sparkles } from 'lucide-react';
import { aiService } from '../../services/aiService';
import type { AIMessage } from '../../types/admin';
import { useLocation } from 'react-router-dom';

interface AIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

const pageContextMap: Record<string, string> = {
  '/admin/dasbor': 'halaman Dasbor Admin DEDI BOR',
  '/admin/layanan': 'halaman Manajemen Layanan DEDI BOR (pengeboran sumur, pompa, grounding)',
  '/admin/galeri': 'halaman Galeri Pekerjaan DEDI BOR',
  '/admin/testimoni': 'halaman Testimoni pelanggan DEDI BOR',
  '/admin/konten': 'halaman Konten Website DEDI BOR (FAQ, About, dll)',
  '/admin/pelanggan': 'halaman Calon Pelanggan / Leads DEDI BOR',
  '/admin/area-layanan': 'halaman Area Layanan DEDI BOR (Kabupaten Bogor dan sekitarnya)',
  '/admin/pengaturan': 'halaman Pengaturan Umum website DEDI BOR',
  '/admin/profil': 'halaman Profil Admin',
  '/admin/analisis': 'halaman Analisis Pengunjung website DEDI BOR',
};

const quickPrompts = [
  'Buatkan deskripsi layanan pengeboran sumur',
  'Buat meta title & description untuk SEO',
  'Buatkan 3 pertanyaan FAQ tentang sumur bor',
  'Perbaiki tulisan ini agar lebih profesional',
  'Berikan ide konten untuk website jasa bor',
];

export const AIAssistant: React.FC<AIAssistantProps> = ({ isOpen, onClose }) => {
  const { pathname } = useLocation();
  const [messages, setMessages] = useState<AIMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Halo! Saya AI Assistant DEDI BOR 👋\n\nSaya bisa membantu Anda:\n• Membuat deskripsi layanan\n• Memperbaiki tulisan\n• Membuat meta title & description SEO\n• Membuat FAQ\n• Memberikan ide konten\n\nApa yang bisa saya bantu hari ini?',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const pageContext = Object.entries(pageContextMap).find(([k]) => pathname.startsWith(k))?.[1] ?? 'Admin Dashboard DEDI BOR';

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const sendMessage = async (text?: string) => {
    const content = (text || input).trim();
    if (!content || loading) return;

    const userMsg: AIMessage = { id: Date.now().toString(), role: 'user', content, timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const result = await aiService.assist({ prompt: content, page: pathname, context: pageContext });
      const aiMsg: AIMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: result,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: '⚠️ Terjadi kesalahan. Pastikan backend sudah berjalan dan konfigurasi AI sudah diatur.',
          timestamp: new Date(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        role: 'assistant',
        content: 'Chat dibersihkan. Ada yang bisa saya bantu?',
        timestamp: new Date(),
      },
    ]);
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Panel */}
      <aside
        className={`fixed top-0 right-0 z-50 h-[100dvh] w-full sm:w-96 bg-white border-l border-slate-200 flex flex-col shadow-2xl transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 bg-slate-900 shrink-0">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <Bot size={16} className="text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white font-semibold text-sm leading-none">AI Assistant</p>
            <p className="text-slate-400 text-xs mt-0.5 truncate">Konteks: {pageContext}</p>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={clearChat}
              className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-colors"
              title="Bersihkan chat"
            >
              <Trash2 size={15} />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            >
              <X size={15} />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'assistant' && (
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-2 mt-0.5 shrink-0">
                  <Sparkles size={12} className="text-blue-600" />
                </div>
              )}
              <div
                className={`max-w-[88%] rounded-2xl px-3 py-2 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-blue-600 text-white rounded-br-sm'
                    : 'bg-slate-100 text-slate-800 rounded-bl-sm'
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                <Sparkles size={12} className="text-blue-600" />
              </div>
              <div className="bg-slate-100 rounded-2xl rounded-bl-sm px-3.5 py-2.5">
                <Loader2 size={16} className="text-slate-500 animate-spin" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick prompts */}
        <div className="px-4 py-2 border-t border-slate-100 shrink-0">
          <p className="text-xs text-slate-500 mb-2">Pertanyaan cepat:</p>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {quickPrompts.map((p) => (
              <button
                key={p}
                onClick={() => sendMessage(p)}
                disabled={loading}
                className="shrink-0 text-xs px-3 py-1.5 rounded-full border border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 transition-colors whitespace-nowrap disabled:opacity-50"
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="px-4 py-3 border-t border-slate-200 bg-slate-50 shrink-0">
          <div className="flex gap-2 items-end">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ketik pesan... (Enter untuk kirim)"
              rows={2}
              className="flex-1 resize-none rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white scrollbar-hide"
              disabled={loading}
            />
            <button
              onClick={() => sendMessage()}
              disabled={loading || !input.trim()}
              className="p-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
            >
              <Send size={16} />
            </button>
          </div>
          <p className="text-xs text-slate-400 mt-1.5 text-center">
            Hasil AI hanya rekomendasi — perlu persetujuan Anda
          </p>
        </div>
      </aside>
    </>
  );
};
