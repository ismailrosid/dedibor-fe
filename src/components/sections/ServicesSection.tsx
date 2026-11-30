import React from 'react';
import { Wrench, CheckCircle2, ArrowRight, HelpCircle, Phone } from 'lucide-react';
import { ServiceItem } from '../../types';
import { SectionBadge } from '../common/SectionBadge';
import { ImageWithFallback } from '../common/ImageWithFallback';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

interface ServicesSectionProps {
  services: ServiceItem[];
  whatsappNumber: string;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ services, whatsappNumber }) => {
  return (
    <section id="layanan" className="py-12 sm:py-20 lg:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <SectionBadge icon={<Wrench className="w-3.5 h-3.5" />} className="mb-2 sm:mb-3">
            LAYANAN DEDI BOR
          </SectionBadge>
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug sm:leading-tight mb-2 sm:mb-4">
            Solusi Sumur Bor, Pompa Air, dan Perawatan Sumur
          </h2>
          <p className="text-slate-600 text-xs sm:text-base leading-relaxed">
            Kami melayani pengeboran sumur baru, instalasi dan perbaikan pompa air, hingga perawatan sumur bor untuk kebutuhan rumah tangga, komersial, dan industri.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
          {services.map((svc, index) => {
            const waText = `Halo DEDI BOR, saya tertarik dengan layanan *${svc.title}*. Mohon informasi biaya dan jadwal survei lokasi.`;
            const waLink = buildWhatsAppUrl(whatsappNumber, waText);

            return (
              <div
                key={svc.id}
                className="service-card group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-sky-500 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full hover:-translate-y-1.5"
              >
                {/* Service Image */}
                <div className="relative h-40 sm:h-56 overflow-hidden bg-slate-100">
                  <ImageWithFallback
                    src={svc.imageUrl}
                    alt={svc.title}
                    fallbackCategory={svc.category}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent pointer-events-none"></div>

                  {/* Badge */}
                  <span className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-sky-600/90 backdrop-blur-md text-white text-[11px] sm:text-xs font-semibold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full border border-sky-400/40">
                    {svc.badge}
                  </span>

                  <span className="absolute bottom-2.5 left-3 sm:bottom-3 sm:left-4 text-[11px] sm:text-xs text-white/90 font-medium tracking-wide">
                    0{index + 1} / 06 Layanan
                  </span>
                </div>

                {/* Service Content */}
                <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base sm:text-xl font-bold text-slate-900 group-hover:text-sky-600 transition-colors mb-1.5 sm:mb-2.5">
                      {svc.title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-2.5 sm:mb-4">
                      {svc.shortDesc}
                    </p>

                    <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed mb-3 sm:mb-4 border-l-2 border-sky-500 pl-2.5 sm:pl-3 italic line-clamp-2 sm:line-clamp-none">
                      {svc.fullDesc}
                    </p>

                    {/* Specs checklist */}
                    <ul className="space-y-1.5 sm:space-y-2 mb-4 sm:mb-6 border-t border-slate-100 pt-3 sm:pt-4">
                      {svc.specs.map((spec, sIdx) => (
                        <li key={sIdx} className="flex items-start text-[11px] sm:text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 mr-2 shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full py-2 sm:py-2.5 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold text-sky-700 bg-sky-50 hover:bg-sky-600 hover:text-white transition-all duration-200 border border-sky-200 hover:border-transparent group/btn"
                  >
                    <span>Konsultasi Layanan Ini</span>
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-1.5 sm:ml-2 transition-transform group-hover/btn:translate-x-1" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Consultation Strip */}
        <div className="mt-8 sm:mt-14 bg-gradient-to-r from-brand-dark to-brand-navy rounded-2xl p-4 sm:p-8 text-white flex flex-col md:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6 shadow-xl">
          <div className="flex items-start sm:items-center space-x-3 sm:space-x-4">
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
              <HelpCircle className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h3 className="text-sm sm:text-lg font-bold text-white mb-0.5 sm:mb-1">
                Bingung menentukan kedalaman sumur atau pompa Anda?
              </h3>
              <p className="text-[11px] sm:text-sm text-slate-300 leading-relaxed">
                Diskusikan kebutuhan air tanah atau proteksi petir bangunan Anda bersama teknisi kami tanpa biaya konsultasi.
              </p>
            </div>
          </div>
          <a
            href="#kontak"
            className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center space-x-2 bg-brand-blue hover:bg-sky-500 text-white font-semibold text-xs sm:text-sm px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl shadow-md transition"
          >
            <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Konsultasi Gratis Sekarang</span>
          </a>
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;
