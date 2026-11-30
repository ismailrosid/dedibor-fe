import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Navigation, ArrowRight, MessageCircle } from 'lucide-react';
import { MainRegionCard } from '../../types';
import { SectionBadge } from '../common/SectionBadge';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

interface AreasSectionProps {
  mainRegions: MainRegionCard[];
  whatsappNumber: string;
}

export const AreasSection: React.FC<AreasSectionProps> = ({ mainRegions, whatsappNumber }) => {
  const waLocationConsultUrl = buildWhatsAppUrl(
    whatsappNumber,
    'Halo DEDI BOR, saya ingin berkonsultasi mengenai ketersediaan layanan pengeboran sumur / grounding untuk proyek di lokasi saya: [Mohon sebutkan Kota / Kecamatan / Lokasi Proyek]. Apakah dapat dilayani?'
  );

  return (
    <section id="area-layanan" className="py-12 sm:py-20 lg:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14">
          <SectionBadge icon={<Navigation className="w-3.5 h-3.5" />} className="mb-2 sm:mb-3">
            Jangkauan Wilayah
          </SectionBadge>
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug sm:leading-tight mb-2 sm:mb-4">
            Melayani Bogor dan Sekitarnya
          </h2>
          <p className="text-slate-600 text-xs sm:text-base leading-relaxed">
            Berpusat di Gunung Putri, DEDI BOR melayani berbagai kebutuhan pengeboran air tanah, instalasi sumur bor, pompa air, dan grounding untuk berbagai wilayah.
          </p>
        </div>

        {/* 4 - 6 Minimalist Region Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5 max-w-5xl mx-auto mb-8 sm:mb-12">
          {mainRegions.map((region) => {
            const isMainArea = region.tier === 'Area Utama';

            return (
              <div
                key={region.id}
                className="group bg-white p-4 sm:p-6 rounded-2xl border border-slate-200/90 hover:border-sky-500 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between mb-3 sm:mb-4">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-sky-50 text-brand-blue flex items-center justify-center group-hover:bg-brand-blue group-hover:text-white transition-colors duration-200">
                      <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <span
                      className={`text-[10px] sm:text-[11px] font-bold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full border ${
                        isMainArea
                          ? 'bg-sky-50 text-sky-700 border-sky-200'
                          : 'bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      {region.tier}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1 group-hover:text-brand-blue transition-colors">
                    {region.name}
                  </h3>
                  {region.description && (
                    <p className="text-xs text-slate-500 leading-relaxed mb-3 sm:mb-4">
                      {region.description}
                    </p>
                  )}
                </div>

                {region.slug && (
                  <div className="pt-2.5 sm:pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-brand-blue">
                    <Link
                      to={`/area-layanan/${region.slug}`}
                      className="inline-flex items-center space-x-1 hover:text-sky-700 transition"
                    >
                      <span>Info Wilayah {region.name}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                )}
              </div>
            );
          })}

          {/* Quick Hubungkan CTA Card */}
          <div className="bg-gradient-to-br from-slate-900 via-brand-dark to-brand-navy p-4 sm:p-6 rounded-2xl text-white flex flex-col justify-between border border-slate-800 shadow-md">
            <div>
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-sky-500/20 text-sky-300 flex items-center justify-center mb-3 sm:mb-4">
                <Navigation className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-1">
                Kecamatan & Desa Lengkap
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Telusuri seluruh rincian kecamatan dan desa yang kami layani secara bertingkat.
              </p>
            </div>

            <div className="pt-3 sm:pt-4 mt-2 sm:mt-3 border-t border-white/10">
              <Link
                to="/area-layanan"
                className="inline-flex items-center justify-center w-full py-2 sm:py-2.5 px-3 sm:px-4 rounded-xl text-xs font-bold text-slate-900 bg-white hover:bg-sky-50 transition shadow-sm"
              >
                <span>Lihat Seluruh Area Layanan</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Central Button to /area-layanan */}
        <div className="text-center mb-8 sm:mb-14">
          <Link
            to="/area-layanan"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-brand-blue hover:bg-sky-700 text-white text-xs sm:text-sm font-semibold px-5 py-3 sm:px-7 sm:py-3.5 rounded-xl shadow-md hover:shadow-sky-500/25 transition-all duration-200"
          >
            <span>Lihat Seluruh Area Layanan</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Information for Other Regions (Section 3) */}
        <div className="bg-slate-50 border border-slate-200/90 rounded-2xl p-4 sm:p-8 max-w-4xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6 shadow-sm">
          <div className="flex items-start space-x-3 sm:space-x-4">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0 mt-0.5">
              <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-0.5 sm:mb-1">
                Memiliki proyek di luar wilayah tersebut?
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                DEDI BOR juga menerima permintaan pekerjaan dari luar kota sesuai kebutuhan dan jangkauan operasional.
              </p>
            </div>
          </div>

          <a
            href={waLocationConsultUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto text-center shrink-0 inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl shadow-md hover:shadow-emerald-500/25 transition"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Konsultasikan Lokasi Anda</span>
          </a>
        </div>

      </div>
    </section>
  );
};

export default AreasSection;
