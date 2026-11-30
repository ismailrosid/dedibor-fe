import React, { useEffect } from 'react';
import { X, MapPin, MessageSquare } from 'lucide-react';
import { GalleryItem } from '../../types';
import { ImageWithFallback } from './ImageWithFallback';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

interface GalleryModalProps {
  item: GalleryItem | null;
  onClose: () => void;
  whatsappNumber: string;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({ item, onClose, whatsappNumber }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (item) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const waText = `Halo DEDI BOR, saya melihat dokumentasi proyek *${item.title}* di ${item.location}. Saya ingin konsultasi pekerjaan serupa untuk lokasi saya.`;
  const waUrl = buildWhatsAppUrl(whatsappNumber, waText);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-950/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Content Card */}
      <div className="relative bg-slate-900 text-white rounded-3xl overflow-hidden max-w-3xl w-full shadow-2xl z-10 border border-slate-700 animate-scale-up">
        <div className="relative aspect-video w-full bg-slate-950">
          <ImageWithFallback
            src={item.imageUrl}
            alt={item.title}
            fallbackCategory={item.category}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/90 transition z-10"
          >
            <X className="w-5 h-5" />
          </button>
          <span className="absolute bottom-4 left-4 bg-sky-600 text-white text-xs font-semibold px-3 py-1 rounded-full border border-sky-400/40">
            {item.categoryName}
          </span>
        </div>

        <div className="p-6">
          <div className="flex items-center space-x-2 text-xs text-sky-400 mb-1">
            <MapPin className="w-3.5 h-3.5" />
            <span>{item.location}</span>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
          <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
          <div className="mt-5 pt-4 border-t border-slate-800 flex justify-end">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition shadow-md"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Konsultasikan Pekerjaan Serupa</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GalleryModal;
