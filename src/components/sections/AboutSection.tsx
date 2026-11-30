import React from 'react';
import { Info, Award, CheckCircle, ChevronRight } from 'lucide-react';
import { CompanyProfile } from '../../types';
import { SectionBadge } from '../common/SectionBadge';
import { ImageWithFallback } from '../common/ImageWithFallback';

interface AboutSectionProps {
  company: CompanyProfile;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ company }) => {
  return (
    <section id="tentang-kami" className="py-12 sm:py-20 lg:py-24 bg-slate-50 bg-tech-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          {/* Left: Image Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Photo */}
              <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl border-2 sm:border-4 border-white bg-slate-200 aspect-[4/3]">
                <ImageWithFallback
                  src="/images/services/pengeboran-sumur-tanah.jpg"
                  alt="Aktivitas Pengeboran Sumur Air Tanah DEDI BOR"
                  fallbackCategory="drilling"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Secondary floating card */}
              <div className="absolute -bottom-6 -right-3 sm:-bottom-8 sm:-right-8 bg-brand-dark text-white p-4 sm:p-5 rounded-xl sm:rounded-2xl shadow-xl max-w-[220px] sm:max-w-[260px] border border-slate-700/80 hidden sm:block">
                <div className="flex items-center space-x-2.5 sm:space-x-3 mb-1.5 sm:mb-2">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
                    <Award className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm">Fokus Kualitas</h4>
                    <p className="text-[10px] sm:text-[11px] text-slate-400">Pengerjaan Teliti dan Peralatan Memadai</p>
                  </div>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                  Pengerjaan rapi dan teliti untuk menghasilkan sumber air bersih yang jernih serta instalasi pompa yang handal.
                </p>
              </div>

              {/* Experience Badge Pill */}
              <div className="absolute -top-3 -left-3 sm:-top-5 sm:-left-6 bg-white text-slate-900 px-3 py-1.5 sm:px-4 sm:py-2.5 rounded-xl sm:rounded-2xl shadow-md sm:shadow-lg border border-slate-200 flex items-center space-x-2 sm:space-x-3">
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs sm:text-sm">
                  ✓
                </div>
                <div className="text-[10px] sm:text-xs">
                  <span className="font-bold block text-slate-900 leading-none mb-0.5">Spesialis Sumur Bor</span>
                  <span className="text-slate-500 leading-none">Pengeboran dan Instalasi Pompa Air</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Company Profile & Description */}
          <div className="lg:col-span-6">
            <SectionBadge icon={<Info className="w-3.5 h-3.5" />} className="mb-3 sm:mb-4">
              Tentang DEDI BOR
            </SectionBadge>

            <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug sm:leading-tight mb-3 sm:mb-6">
              Mitra Terpercaya untuk Solusi Sumur Bor dan Kebutuhan Air Bersih
            </h2>

            <p className="text-slate-600 text-xs sm:text-base leading-relaxed mb-3 sm:mb-4">
              <strong className="text-slate-900">{company.name}</strong> menyediakan layanan pengeboran air tanah, instalasi sumur bor, pemasangan dan perbaikan pompa air, serta perawatan sumur bor.
            </p>

            <p className="text-slate-600 text-xs sm:text-base leading-relaxed mb-5 sm:mb-6">
              Kami berkomitmen memberikan pelayanan dengan memperhatikan kebutuhan pelanggan, kondisi lokasi, dan kesesuaian teknis pekerjaan. Layanan kami mencakup kebutuhan rumah tangga, komersial, hingga industri.
            </p>

            {/* Core Values Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5 mb-6 sm:mb-8 text-xs sm:text-sm">
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Analisis Kondisi Lokasi</span>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Peralatan Pengeboran Memadai</span>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Instalasi Pompa Air</span>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">Transparansi Biaya</span>
              </div>
            </div>

            {/* Company Info Card */}
            <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
              <div>
                <div className="text-[10px] sm:text-xs text-slate-500 uppercase tracking-wider font-semibold">
                  Alamat Workshop & Operasional
                </div>
                <div className="text-xs sm:text-sm font-bold text-slate-800 mt-0.5">
                  {company.address.full}
                </div>
                <div className="text-[11px] text-slate-500 mt-1">
                  Beroperasi sejak {company.foundedYear} • Siaga melayani wilayah Jabodetabek
                </div>
              </div>
              <a
                href="#kontak"
                className="shrink-0 inline-flex items-center space-x-1.5 text-xs font-bold text-brand-blue hover:text-sky-800 bg-sky-50 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl transition"
              >
                <span>Lokasi Kami</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
