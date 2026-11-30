import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

interface FloatingWhatsAppProps {
  whatsappNumber: string;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ whatsappNumber }) => {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    // Tampilkan popup kecil setelah 4 detik
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  const defaultMessage = 'Halo DEDI BOR, saya mengunjungi website Anda dan ingin menanyakan jasa pengeboran sumur atau pompa air.';
  const waUrl = buildWhatsAppUrl(whatsappNumber, defaultMessage);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {/* Greeting Popup Card */}
      {showPopup && (
        <div className="mb-2.5 sm:mb-3 bg-white text-slate-800 p-3 sm:p-3.5 rounded-2xl shadow-2xl border border-slate-200 max-w-[260px] sm:max-w-xs flex items-start space-x-2.5 sm:space-x-3 animate-fade-in transition-all">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
            <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
          <div className="flex-1 text-[11px] sm:text-xs">
            <div className="flex items-center justify-between font-bold text-slate-900 mb-0.5">
              <span>Konsultasi DEDI BOR</span>
              <button
                type="button"
                onClick={() => setShowPopup(false)}
                className="text-slate-400 hover:text-slate-700 ml-2"
                title="Tutup"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-slate-500 leading-snug">
              Halo! Ada yang bisa kami bantu seputar sumur bor atau pompa air hari ini?
            </p>
          </div>
        </div>
      )}

      {/* Floating Circular Button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="wa-float-btn group relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white transition-all duration-300 shadow-xl"
        aria-label="Hubungi DEDI BOR via WhatsApp"
      >
        <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7" />
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 sm:h-4 sm:w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 sm:h-4 sm:w-4 bg-emerald-500 border-2 border-white"></span>
        </span>
      </a>
    </div>
  );
};

export default FloatingWhatsApp;
