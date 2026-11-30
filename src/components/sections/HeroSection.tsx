import React from 'react';
import { MessageSquareMore, ArrowDown, Wrench, Droplet, MapPinned, ArrowRight } from 'lucide-react';
import { CompanyProfile } from '../../types';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

interface HeroSectionProps {
  company: CompanyProfile;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ company }) => {
  const waConsultUrl = buildWhatsAppUrl(
    company.whatsappNumber,
    'Halo DEDI BOR, saya ingin berkonsultasi mengenai jasa pengeboran air / grounding system. Mohon info lebih lanjut.'
  );

  return (
    <section
      id="beranda"
      className="relative bg-brand-dark text-white overflow-hidden min-h-[calc(100vh-4rem)] min-h-[calc(100dvh-4rem)] sm:min-h-[calc(100vh-5rem)] sm:min-h-[calc(100dvh-5rem)] md:min-h-[calc(100vh-7.3rem)] md:min-h-[calc(100dvh-7.3rem)] flex flex-col justify-center"
    >
      {/* Background with Dark Blue Technical Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1541888946425-d0fbb18f15f6?auto=format&fit=crop&w=2000&q=85"
          alt="Pengeboran Sumur Air Tanah & Konstruksi"
          className="w-full h-full object-cover object-center scale-105 filter brightness-75"
        />
        <div className="absolute inset-0 hero-gradient"></div>
        <div className="absolute inset-0 bg-tech-grid-dark opacity-40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10 xl:py-12 w-full flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Text Column */}
          <div className="lg:col-span-8">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-sky-500/20 border border-sky-400/40 text-sky-200 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-medium backdrop-blur-md mb-3 sm:mb-4 lg:mb-5">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-400 animate-pulse-subtle"></span>
              <span>Spesialis Pengeboran Sumur &amp; Solusi Air Bersih</span>
            </div>

            {/* Headline */}
            <h1 className="text-2xl sm:text-4xl lg:text-[2.65rem] xl:text-5xl 2xl:text-6xl font-extrabold text-white tracking-tight leading-snug sm:leading-[1.12] mb-3 sm:mb-4 lg:mb-5">
              Solusi Pengeboran Sumur dan Kebutuhan Air Bersih
            </h1>

            {/* Description */}
            <p className="text-xs sm:text-base lg:text-lg text-slate-200/90 leading-relaxed max-w-2xl mb-5 sm:mb-6 lg:mb-7 font-normal">
              Melayani pengeboran sumur baru, instalasi dan perbaikan pompa air, serta perawatan sumur bor untuk kebutuhan rumah tangga, komersial, dan industri.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2.5 sm:space-y-0 sm:space-x-4">
              <a
                href={waConsultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-2 bg-brand-blue hover:bg-sky-500 text-white text-sm sm:text-base font-semibold px-5 py-3 sm:px-6 sm:py-3.5 rounded-xl shadow-lg hover:shadow-sky-500/30 transition-all duration-200"
              >
                <MessageSquareMore className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Konsultasi Sekarang</span>
              </a>
              <a
                href="/#layanan"
                className="inline-flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/20 text-white text-sm sm:text-base font-semibold px-5 py-3 sm:px-6 sm:py-3.5 rounded-xl border border-white/20 backdrop-blur-md transition-all duration-200"
              >
                <span>Lihat Layanan</span>
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>

            {/* Trust Badges Under Hero */}
            <div className="mt-5 pt-4 sm:mt-7 sm:pt-5 lg:mt-8 lg:pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5">
              <div className="flex items-center space-x-2.5 sm:space-x-3">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-sky-500/20 text-sky-300 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6M9 22l3 2 3-2" />
                  </svg>
                </div>
                <div className="text-[11px] sm:text-xs">
                  <div className="font-bold text-white">Mesin Modern</div>
                  <div className="text-slate-300">Geolistrik & Bor Dalam</div>
                </div>
              </div>

              <div className="flex items-center space-x-2.5 sm:space-x-3">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-sky-500/20 text-sky-300 flex items-center justify-center shrink-0">
                  <Wrench className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="text-[11px] sm:text-xs">
                  <div className="font-bold text-white">Pompa &amp; Perawatan</div>
                  <div className="text-slate-300">Servis Pompa &amp; Kuras Sumur</div>
                </div>
              </div>

              <div className="flex items-center space-x-2.5 sm:space-x-3">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-sky-500/20 text-sky-300 flex items-center justify-center shrink-0">
                  <Droplet className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="text-[11px] sm:text-xs">
                  <div className="font-bold text-white">Air Bersih Jernih</div>
                  <div className="text-slate-300">Bebas Bau & Karat</div>
                </div>
              </div>

              <div className="flex items-center space-x-2.5 sm:space-x-3">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-sky-500/20 text-sky-300 flex items-center justify-center shrink-0">
                  <MapPinned className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="text-[11px] sm:text-xs">
                  <div className="font-bold text-white">Jabodetabek</div>
                  <div className="text-slate-300">Survei Lokasi Cepat</div>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Hero Card / Quick Specs Summary */}
          <div className="lg:col-span-4 hidden lg:block">
            <div className="bg-brand-navy/85 backdrop-blur-xl border border-sky-400/20 rounded-2xl p-5 shadow-2xl relative">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3.5">
                <div className="flex items-center space-x-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
                  <span className="text-xs uppercase tracking-wider font-semibold text-slate-300">
                    Status Layanan
                  </span>
                </div>
                <span className="text-xs font-bold text-sky-300">Siaga Operasional</span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="bg-brand-dark/60 p-3 rounded-xl border border-white/5">
                  <div className="text-slate-400 mb-0.5">Cakupan Pekerjaan</div>
                  <div className="font-bold text-sm text-white">Rumah Tinggal, Ruko, Pabrik & Gedung</div>
                </div>

                <div className="bg-brand-dark/60 p-3 rounded-xl border border-white/5">
                  <div className="text-slate-400 mb-0.5">Kedalaman Pengeboran</div>
                  <div className="font-bold text-sm text-white">20 Meter s/d 150+ Meter (Deep Well)</div>
                </div>

                <div className="bg-brand-dark/60 p-3 rounded-xl border border-white/5">
                  <div className="text-slate-400 mb-0.5">Servis &amp; Layanan Pendukung</div>
                  <div className="font-bold text-sm text-white">Pompa Air, Kuras Sumur &amp; Grounding</div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 text-center">
                <a
                  href="#kontak"
                  className="inline-flex items-center justify-center text-xs font-semibold text-sky-300 hover:text-white transition"
                >
                  <span>Ajukan Konsultasi Teknis Gratis</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
