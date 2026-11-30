import React, { useState } from 'react';
import { Camera, MapPin, ZoomIn } from 'lucide-react';
import { GalleryItem, ServiceCategory } from '../../types';
import { SectionBadge } from '../common/SectionBadge';
import { ImageWithFallback } from '../common/ImageWithFallback';
import { GalleryModal } from '../common/GalleryModal';

interface GallerySectionProps {
  galleryItems: GalleryItem[];
  whatsappNumber: string;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ galleryItems, whatsappNumber }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | ServiceCategory>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filterButtons: { label: string; filter: 'all' | ServiceCategory }[] = [
    { label: 'Semua Proyek', filter: 'all' },
    { label: 'Pengeboran Sumur', filter: 'drilling' },
    { label: 'Pompa Air', filter: 'pump' },
    { label: 'Grounding System', filter: 'grounding' },
    { label: 'Instalasi Pipa', filter: 'plumbing' },
  ];

  const filteredItems = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <section id="galeri" className="py-12 sm:py-20 lg:py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <SectionBadge icon={<Camera className="w-3.5 h-3.5" />} className="mb-2 sm:mb-3">
            Dokumentasi Lapangan
          </SectionBadge>
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug sm:leading-tight mb-2 sm:mb-4">
            Galeri Pekerjaan & Proyek Kami
          </h2>
          <p className="text-slate-600 text-xs sm:text-base leading-relaxed">
            Dokumentasi realistis proses pekerjaan pengeboran sumur, perakitan pompa satelit, instalasi perpipaan, dan pembuatan grounding system di berbagai lokasi proyek.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-6 sm:mb-10">
          {filterButtons.map((btn) => (
            <button
              key={btn.filter}
              type="button"
              onClick={() => setActiveFilter(btn.filter)}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold transition shadow-sm ${
                activeFilter === btn.filter
                  ? 'bg-brand-blue text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 py-12 px-4 text-center">
            <Camera className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-sm font-medium text-slate-600">
              Belum ada dokumentasi pekerjaan{activeFilter !== 'all' ? ' untuk kategori ini' : ''}.
            </p>
          </div>
        ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id || idx}
              onClick={() => setSelectedItem(item)}
              className="gallery-card group relative rounded-2xl overflow-hidden bg-slate-900 shadow-md cursor-pointer border border-slate-200"
            >
              <div className="aspect-[4/3] sm:aspect-video w-full overflow-hidden bg-slate-800">
                <ImageWithFallback
                  src={item.imageUrl}
                  alt={item.title}
                  fallbackCategory={item.category}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-90 transition-opacity pointer-events-none"></div>

              <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3">
                <span className="text-[10px] sm:text-[11px] font-semibold bg-sky-600/90 text-white px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full border border-sky-400/30 backdrop-blur-sm">
                  {item.categoryName}
                </span>
              </div>

              <div className="absolute bottom-0 inset-x-0 p-3 sm:p-4 text-white">
                <div className="flex items-center text-[11px] sm:text-xs text-sky-300 font-medium mb-1">
                  <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 mr-1 text-sky-400 shrink-0" />
                  <span className="truncate">{item.location}</span>
                </div>
                <h4 className="font-bold text-xs sm:text-base text-white leading-snug mb-1 group-hover:text-sky-300 transition-colors line-clamp-1 sm:line-clamp-none">
                  {item.title}
                </h4>
                <p className="text-[11px] sm:text-xs text-slate-300 line-clamp-1 sm:line-clamp-2 leading-relaxed opacity-90">
                  {item.desc}
                </p>
              </div>

              <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/40 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </div>
            </div>
          ))}
        </div>
        )}

      </div>

      {/* Lightbox Modal */}
      <GalleryModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        whatsappNumber={whatsappNumber}
      />
    </section>
  );
};

export default GallerySection;
