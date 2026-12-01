import React, { useEffect, useState } from 'react';
import { X, MapPin, MessageSquare, ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryItem } from '../../types';
import { ImageWithFallback } from './ImageWithFallback';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

interface GalleryModalProps {
  item: GalleryItem | null;
  onClose: () => void;
  whatsappNumber: string;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({ item, onClose, whatsappNumber }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const photos = item
    ? item.images && item.images.length > 0
      ? item.images
      : [{ url: item.imageUrl, alt: item.title }]
    : [];

  useEffect(() => {
    setActiveIndex(0);
  }, [item]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (photos.length > 1) {
        if (e.key === 'ArrowRight') {
          setActiveIndex((prev) => (prev + 1) % photos.length);
        } else if (e.key === 'ArrowLeft') {
          setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
        }
      }
    };
    if (item) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose, photos.length]);

  if (!item) return null;

  const currentPhoto = photos[activeIndex] ?? photos[0];
  const waText = `Halo DEDI BOR, saya melihat dokumentasi proyek *${item.title}* di ${item.location}. Saya ingin konsultasi pekerjaan serupa untuk lokasi saya.`;
  const waUrl = buildWhatsAppUrl(whatsappNumber, waText);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Content Card */}
      <div className="relative bg-slate-900 text-white rounded-2xl sm:rounded-3xl overflow-hidden max-w-3xl w-full max-h-[90dvh] flex flex-col shadow-2xl z-10 border border-slate-700 animate-scale-up">
        {/* Image Stage */}
        <div className="relative h-[40dvh] sm:h-[46dvh] w-full bg-slate-950 shrink-0 flex items-center justify-center overflow-hidden">
          <ImageWithFallback
            src={currentPhoto?.url || item.imageUrl}
            alt={currentPhoto?.alt || item.title}
            fallbackCategory={item.category}
            className="w-full h-full object-contain"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="absolute top-3 right-3 sm:top-4 sm:right-4 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/65 text-white flex items-center justify-center hover:bg-black/90 transition z-10"
          >
            <X className="w-5 h-5" />
          </button>

          <span className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 bg-sky-600 text-white text-xs font-semibold px-3 py-1 rounded-full border border-sky-400/40">
            {item.categoryName}
          </span>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length)}
                aria-label="Foto sebelumnya"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center transition z-10"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % photos.length)}
                aria-label="Foto berikutnya"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center transition z-10"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <span className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 bg-black/65 text-white text-xs font-medium px-2.5 py-1 rounded-full">
                {activeIndex + 1} / {photos.length}
              </span>
            </>
          )}
        </div>

        {/* Thumbnails (when multiple photos exist) */}
        {photos.length > 1 && (
          <div className="flex items-center gap-2 px-4 sm:px-6 py-2.5 bg-slate-950/70 border-b border-slate-800 overflow-x-auto shrink-0">
            {photos.map((photo, idx) => (
              <button
                key={`${photo.url}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative w-14 h-11 sm:w-16 sm:h-12 rounded-lg overflow-hidden shrink-0 border-2 transition ${
                  idx === activeIndex
                    ? 'border-sky-400 ring-2 ring-sky-400/30'
                    : 'border-slate-700 opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={photo.url}
                  alt={photo.alt || item.title}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}

        {/* Details & CTA (scrollable on small screens) */}
        <div className="p-4 sm:p-6 overflow-y-auto">
          <div className="flex items-center space-x-2 text-xs text-sky-400 mb-1">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>{item.location}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{item.title}</h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.desc}</p>
          <div className="mt-4 sm:mt-5 pt-4 border-t border-slate-800 flex justify-end">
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
