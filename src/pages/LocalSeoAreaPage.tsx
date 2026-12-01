import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Home,
  CheckCircle2,
  ArrowRight,
  Phone,
  MessageCircle,
  Wrench,
  Layers,
  Gauge,
  ArrowLeft
} from 'lucide-react';
import { LocalSeoAreaContent, CompanyProfile, ServiceItem } from '../types';
import { areasService, companyService, servicesService } from '../services';
import { localSeoAreas } from '../data/areasData';
import { TopBar } from '../components/layout/TopBar';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { FloatingWhatsApp } from '../components/common/FloatingWhatsApp';
import { SectionBadge } from '../components/common/SectionBadge';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const LocalSeoAreaPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const [company, setCompany] = useState<CompanyProfile>(companyService.getInitialProfile());
  const [area, setArea] = useState<LocalSeoAreaContent | null>(null);
  const [services, setServices] = useState<ServiceItem[]>(servicesService.getInitialServices());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (!slug) {
      navigate('/area-layanan');
      return;
    }

    const loadData = async () => {
      setIsLoading(true);
      const [compRes, areaRes, servRes] = await Promise.all([
        companyService.getProfile(),
        areasService.getLocalSeoAreaBySlug(slug),
        servicesService.getServices(),
      ]);

      if (compRes) setCompany(compRes);
      if (servRes && servRes.length > 0) setServices(servRes);

      if (areaRes) {
        setArea(areaRes);
        document.title = areaRes.title;

        const canonicalUrl = `https://dedibor.com/area-layanan/${areaRes.slug}`;

        const setMeta = (selector: string, attr: string, value: string) => {
          const el = document.querySelector(selector);
          if (el) el.setAttribute(attr, value);
        };

        setMeta('meta[name="description"]', 'content', areaRes.metaDescription);
        setMeta('meta[property="og:title"]', 'content', areaRes.title);
        setMeta('meta[property="og:description"]', 'content', areaRes.metaDescription);
        setMeta('meta[property="og:url"]', 'content', canonicalUrl);

        let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
        if (!canonicalEl) {
          canonicalEl = document.createElement('link');
          canonicalEl.setAttribute('rel', 'canonical');
          document.head.appendChild(canonicalEl);
        }
        canonicalEl.setAttribute('href', canonicalUrl);

        // Inject Schema.org LocalBusiness + Service JSON-LD for this area
        const existingJsonLd = document.getElementById('local-seo-jsonld');
        if (existingJsonLd) existingJsonLd.remove();
        const script = document.createElement('script');
        script.id = 'local-seo-jsonld';
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: areaRes.h1,
          description: areaRes.metaDescription,
          url: canonicalUrl,
          areaServed: [areaRes.name, ...areaRes.coveredDistrictsOrVillages],
          provider: {
            '@type': 'GeneralContractor',
            name: 'DEDI BOR',
            telephone: '+6281383112047',
            url: 'https://dedibor.com/',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Kp. Pabuaran, RT.02 / RW.12 No. 103, Cikeas Udik',
              addressLocality: 'Kec. Gunung Putri, Kabupaten Bogor',
              addressRegion: 'Jawa Barat',
              postalCode: '16456',
              addressCountry: 'ID',
            },
          },
        });
        document.head.appendChild(script);
      } else {
        setArea(null);
      }
      setIsLoading(false);
    };

    loadData();

    return () => {
      document.getElementById('local-seo-jsonld')?.remove();
    };
  }, [slug, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-brand-blue border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // Fallback jika slug tidak ditemukan
  if (!area) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
        <TopBar company={company} />
        <Navbar company={company} />
        <main className="flex-1 flex items-center justify-center p-6 text-center">
          <div className="max-w-md bg-white p-8 rounded-3xl border border-slate-200 shadow-md">
            <MapPin className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Area Tidak Ditemukan</h2>
            <p className="text-slate-600 text-sm mb-6">
              Halaman lokasi yang Anda tuju belum terdaftar atau telah dipindahkan.
            </p>
            <Link
              to="/area-layanan"
              className="inline-flex items-center space-x-2 bg-brand-blue text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-sky-700 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Lihat Daftar Seluruh Area Layanan</span>
            </Link>
          </div>
        </main>
        <Footer company={company} />
      </div>
    );
  }

  const waSpecificUrl = buildWhatsAppUrl(
    company.whatsappNumber,
    `Halo DEDI BOR, saya ingin berkonsultasi mengenai jasa pengeboran sumur / grounding khusus untuk wilayah *${area.name}*. Mohon informasi estimasi kedalaman dan jadwal survei lokasi.`
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      <TopBar company={company} />
      <Navbar company={company} />

      <main className="flex-1">
        {/* Hero Section Local SEO */}
        <section className="bg-brand-dark text-white py-10 sm:py-16 lg:py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-tech-grid-dark opacity-35"></div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb Navigation */}
            <nav className="flex items-center space-x-2 text-xs text-slate-400 mb-4 sm:mb-6 flex-wrap">
              <Link to="/" className="hover:text-white transition flex items-center space-x-1">
                <Home className="w-3.5 h-3.5" />
                <span>Beranda</span>
              </Link>
              <span>/</span>
              <Link to="/area-layanan" className="hover:text-white transition">
                <span>Area Layanan</span>
              </Link>
              <span>/</span>
              <span className="text-sky-400 font-semibold">{area.name}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center">
              <div className="lg:col-span-8">
                {/* Badge Tier */}
                <div className="inline-flex items-center space-x-2 bg-sky-500/20 border border-sky-400/40 text-sky-200 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md mb-3 sm:mb-4">
                  <MapPin className="w-3.5 h-3.5 text-sky-300" />
                  <span>{area.tier} • {area.parentRegion || 'Jawa Barat'}</span>
                </div>

                {/* H1 Heading Spesifik Lokasi */}
                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-3 sm:mb-5">
                  {area.h1}
                </h1>

                {/* Lead Text */}
                <p className="text-slate-200 text-xs sm:text-base lg:text-lg leading-relaxed mb-6 sm:mb-8 max-w-3xl">
                  {area.leadText}
                </p>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2.5 sm:space-y-0 sm:space-x-4">
                  <a
                    href={waSpecificUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center space-x-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-base px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl shadow-lg hover:shadow-emerald-500/25 transition"
                  >
                    <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>Konsultasi Proyek di {area.name}</span>
                  </a>
                  <a
                    href={`tel:${company.phoneRaw}`}
                    className="inline-flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-base px-5 py-3 sm:px-6 sm:py-3.5 rounded-xl border border-white/20 backdrop-blur-md transition"
                  >
                    <Phone className="w-4 h-4 text-sky-300" />
                    <span>Telepon Langsung</span>
                  </a>
                </div>
              </div>

              {/* Quick Specs Highlight Card */}
              <div className="lg:col-span-4">
                <div className="bg-brand-navy/90 border border-sky-400/30 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md text-xs space-y-3 sm:space-y-4">
                  <h3 className="text-sm font-bold text-white border-b border-white/10 pb-3 flex items-center justify-between">
                    <span>Ringkasan Teknis Wilayah</span>
                    <span className="text-sky-300">{area.name}</span>
                  </h3>

                  <div className="bg-brand-dark/70 p-3.5 rounded-xl border border-white/5">
                    <div className="text-slate-400 mb-1 flex items-center space-x-1.5">
                      <Layers className="w-3.5 h-3.5 text-sky-400" />
                      <span>Estimasi Kedalaman Bor</span>
                    </div>
                    <div className="font-bold text-white text-sm">{area.typicalDepth}</div>
                  </div>

                  <div className="bg-brand-dark/70 p-3.5 rounded-xl border border-white/5">
                    <div className="text-slate-400 mb-1 flex items-center space-x-1.5">
                      <Gauge className="w-3.5 h-3.5 text-sky-400" />
                      <span>Rekomendasi Pompa</span>
                    </div>
                    <div className="font-bold text-white text-sm">{area.recommendedPump}</div>
                  </div>

                  <div className="bg-brand-dark/70 p-3.5 rounded-xl border border-white/5">
                    <div className="text-slate-400 mb-1 flex items-center space-x-1.5">
                      <MapPin className="w-3.5 h-3.5 text-sky-400" />
                      <span>Basis Workshop</span>
                    </div>
                    <div className="font-bold text-white text-sm">
                      Gunung Putri, Bogor (Siap Mobilisasi)
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Technical Geology & Soil Analysis Section */}
        <section className="py-16 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              
              <div className="lg:col-span-7">
                <SectionBadge icon={<Layers className="w-3.5 h-3.5" />} className="mb-3">
                  Analisis Geologi & Tanah
                </SectionBadge>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
                  Karakteristik Lapisan Tanah di {area.name}
                </h2>
                <p className="text-slate-600 text-base leading-relaxed mb-6">
                  {area.soilCharacteristics}
                </p>

                <div className="space-y-3">
                  {area.keyHighlights.map((highlight, hIdx) => (
                    <div key={hIdx} className="flex items-start space-x-3 text-sm text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                      <span className="font-medium">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Covered Subdistricts / Villages Box */}
              <div className="lg:col-span-5 bg-slate-50 p-6 sm:p-7 rounded-3xl border border-slate-200/90 shadow-sm">
                <h3 className="font-bold text-slate-900 text-base mb-2 flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-brand-blue" />
                  <span>Cakupan Area di {area.name}</span>
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  Kami melayani panggilan pengeboran dan grounding ke seluruh desa dan kelurahan berikut:
                </p>

                <div className="flex flex-wrap gap-2">
                  {area.coveredDistrictsOrVillages.map((loc, lIdx) => (
                    <span
                      key={lIdx}
                      className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-800 shadow-2xs"
                    >
                      {loc}
                    </span>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200">
                  <Link
                    to="/area-layanan"
                    className="inline-flex items-center space-x-1.5 text-xs font-bold text-brand-blue hover:text-sky-800"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Lihat Rincian Seluruh Kecamatan Lainnya</span>
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Relevant Services in This Area */}
        <section className="py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <SectionBadge icon={<Wrench className="w-3.5 h-3.5" />} className="mb-3">
                Layanan Tersedia
              </SectionBadge>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
                Layanan Pengeboran Air &amp; Service Pompa di {area.name}
              </h2>
              <p className="text-slate-600 text-sm">
                Semua layanan kami dikerjakan langsung oleh teknisi berpengalaman dengan mesin berstandar konstruksi.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.slice(0, 3).map((svc) => (
                <div
                  key={svc.id}
                  className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold text-brand-blue bg-sky-50 px-2.5 py-1 rounded-md mb-3 inline-block">
                      {svc.badge}
                    </span>
                    <h3 className="font-bold text-slate-900 text-lg mb-2">
                      {svc.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {svc.shortDesc}
                    </p>
                    <ul className="space-y-1.5 mb-6 text-xs text-slate-600">
                      {svc.specs.slice(0, 3).map((sp, sIdx) => (
                        <li key={sIdx} className="flex items-center space-x-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                          <span>{sp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={buildWhatsAppUrl(
                      company.whatsappNumber,
                      `Halo DEDI BOR, saya ingin konsultasi layanan ${svc.title} di wilayah ${area.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full py-2.5 text-xs font-bold text-brand-blue bg-sky-50 hover:bg-brand-blue hover:text-white rounded-xl transition"
                  >
                    <span>Konsultasikan untuk {area.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </a>
                </div>
              ))}
            </div>

            {/* Local FAQ & Nearby Area Internal Links */}
            <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-sm">
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-4">
                  Pertanyaan Umum Pengeboran &amp; Service Pompa {area.name}
                </h2>
                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="border-b border-slate-100 pb-3">
                    <h3 className="font-bold text-slate-800 mb-1">
                      Berapa estimasi kedalaman pengeboran sumur bor di {area.name}?
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      Rata-rata pengeboran air tanah di wilayah {area.name} berkisar antara {area.typicalDepth}, disesuaikan dengan kondisi lapisan tanah setempat agar air tetap jernih dan lancar.
                    </p>
                  </div>
                  <div className="border-b border-slate-100 pb-3">
                    <h3 className="font-bold text-slate-800 mb-1">
                      Apakah DEDI BOR melayani service pompa air panggilan ke {area.name}?
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      Ya, teknisi kami melayani panggilan service pompa air jet pump dan pompa satelit submersible di seluruh area {area.name} ({area.coveredDistrictsOrVillages.slice(0, 4).join(', ')} dan sekitarnya).
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 mb-1">
                      Pompa air apa yang direkomendasikan untuk wilayah {area.name}?
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      Untuk kondisi tanah di {area.name}, kami umumnya merekomendasikan {area.recommendedPump} agar debit air optimal dan hemat listrik.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <h3 className="font-bold text-slate-900 text-base mb-3">
                  Area Layanan Terdekat Lainnya
                </h3>
                <div className="flex flex-col space-y-2">
                  {Object.values(localSeoAreas)
                    .filter((other) => other.slug !== area.slug)
                    .slice(0, 7)
                    .map((other) => (
                      <Link
                        key={other.slug}
                        to={`/area-layanan/${other.slug}`}
                        className="flex items-center justify-between text-xs font-semibold text-slate-700 hover:text-brand-blue py-1.5 px-2.5 rounded-lg hover:bg-sky-50 transition"
                      >
                        <span>Pengeboran &amp; Pompa {other.name}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </Link>
                    ))}
                </div>
              </div>
            </div>

            {/* Bottom CTA Box */}
            <div className="mt-14 text-center">
              <Link
                to="/#layanan"
                className="inline-flex items-center space-x-2 text-sm font-bold text-brand-blue hover:text-sky-800"
              >
                <span>Lihat Seluruh 6 Layanan Lengkap DEDI BOR</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

      </main>

      <Footer company={company} />
      <FloatingWhatsApp whatsappNumber={company.whatsappNumber} />
    </div>
  );
};

export default LocalSeoAreaPage;
