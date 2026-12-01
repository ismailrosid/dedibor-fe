import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  ChevronDown,
  ChevronRight,
  Search,
  ArrowRight,
  MessageCircle,
  Home,
  CheckCircle2,
  Building,
} from 'lucide-react';
import { ProvinceItem, CompanyProfile, AreaTier } from '../types';
import { areasService, companyService } from '../services';
import { localSeoAreas } from '../data/areasData';
import { TopBar } from '../components/layout/TopBar';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { FloatingWhatsApp } from '../components/common/FloatingWhatsApp';
import { SectionBadge } from '../components/common/SectionBadge';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const AreaLayananPage: React.FC = () => {
  const [company, setCompany] = useState<CompanyProfile>(companyService.getInitialProfile());
  const [provinces, setProvinces] = useState<ProvinceItem[]>(areasService.getInitialHierarchicalAreas());
  const [searchQuery, setSearchQuery] = useState('');
  
  // State untuk accordion Kabupaten & Kecamatan
  // Default: Kabupaten Bogor terbuka
  const [expandedRegencies, setExpandedRegencies] = useState<Record<string, boolean>>({
    'kab-bogor': true,
  });
  // Default: Kecamatan Gunung Putri terbuka
  const [expandedDistricts, setExpandedDistricts] = useState<Record<string, boolean>>({
    'kec-gunung-putri': true,
  });

  useEffect(() => {
    // Scroll to top saat membuka halaman
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Set document title
    document.title = 'Seluruh Area Layanan Pengeboran & Grounding - DEDI BOR';

    const loadData = async () => {
      const [compRes, hierRes] = await Promise.all([
        companyService.getProfile(),
        areasService.getHierarchicalAreas(),
      ]);
      if (compRes) setCompany(compRes);
      if (hierRes && hierRes.length > 0) setProvinces(hierRes);
    };

    loadData();
  }, []);

  const toggleRegency = (regencyId: string) => {
    setExpandedRegencies(prev => ({
      ...prev,
      [regencyId]: !prev[regencyId],
    }));
  };

  const toggleDistrict = (districtId: string) => {
    setExpandedDistricts(prev => ({
      ...prev,
      [districtId]: !prev[districtId],
    }));
  };

  const expandAll = () => {
    const allRegs: Record<string, boolean> = {};
    const allDists: Record<string, boolean> = {};
    provinces.forEach(p => {
      p.regencies.forEach(r => {
        allRegs[r.id] = true;
        r.districts.forEach(d => {
          allDists[d.id] = true;
        });
      });
    });
    setExpandedRegencies(allRegs);
    setExpandedDistricts(allDists);
  };

  const collapseAll = () => {
    setExpandedRegencies({});
    setExpandedDistricts({});
  };

  const getTierBadge = (tier: AreaTier) => {
    switch (tier) {
      case 'Area Utama':
        return (
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
            Area Utama
          </span>
        );
      case 'Area Jangkauan':
        return (
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            Area Jangkauan
          </span>
        );
      case 'By Request':
        return (
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
            By Request
          </span>
        );
      default:
        return null;
    }
  };

  const waLocationConsultUrl = buildWhatsAppUrl(
    company.whatsappNumber,
    'Halo DEDI BOR, saya ingin berkonsultasi mengenai ketersediaan layanan pengeboran sumur / grounding untuk lokasi saya: [Sebutkan Kecamatan & Desa]. Mohon info jadwal survei.'
  );

  // Filter pencarian jika user mengetik
  const query = searchQuery.toLowerCase().trim();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      <TopBar company={company} />
      <Navbar company={company} />

      <main className="flex-1">
        {/* Header / Hero Banner */}
        <section className="bg-brand-dark text-white py-10 sm:py-16 lg:py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-tech-grid-dark opacity-30"></div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav className="flex items-center space-x-2 text-xs text-slate-400 mb-4 sm:mb-6">
              <Link to="/" className="hover:text-white transition flex items-center space-x-1">
                <Home className="w-3.5 h-3.5" />
                <span>Beranda</span>
              </Link>
              <span>/</span>
              <span className="text-sky-400 font-medium">Area Layanan</span>
            </nav>

            <div className="max-w-3xl">
              <SectionBadge className="mb-3 sm:mb-4 bg-sky-950/80 text-sky-300 border-sky-800">
                Cakupan Operasional DEDI BOR
              </SectionBadge>
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-3 sm:mb-4">
                Daftar Seluruh Wilayah & Area Layanan
              </h1>
              <p className="text-slate-300 text-xs sm:text-base leading-relaxed">
                Berpusat di workshop Gunung Putri, Bogor, kami melayani pengeboran air tanah, instalasi pompa air, dan pembuatan grounding system di berbagai kabupaten, kota, kecamatan, dan desa di wilayah Jabodetabek.
              </p>
            </div>
          </div>
        </section>

        {/* Content Section: Hierarchy Accordion */}
        <section className="py-8 sm:py-14 lg:py-20 bg-slate-50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Search & Actions Toolbar */}
            <div className="bg-white p-3 sm:p-5 rounded-xl sm:rounded-2xl border border-slate-200 shadow-sm mb-6 sm:mb-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
              {/* Search Bar */}
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 absolute left-3 sm:left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Cari kecamatan atau nama desa (contoh: Gunung Putri, Cicadas, Cileungsi)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 sm:pl-10 pr-3.5 py-2 sm:py-2.5 bg-slate-50 border border-slate-200 rounded-lg sm:rounded-xl text-[11px] sm:text-sm focus:outline-none focus:border-brand-blue focus:bg-white transition"
                />
              </div>

              {/* Expand / Collapse Controls */}
              <div className="flex items-center space-x-2 shrink-0 text-[11px] sm:text-xs font-semibold text-slate-600">
                <button
                  type="button"
                  onClick={expandAll}
                  className="px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg bg-slate-100 hover:bg-slate-200 transition"
                >
                  Buka Semua
                </button>
                <button
                  type="button"
                  onClick={collapseAll}
                  className="px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg bg-slate-100 hover:bg-slate-200 transition"
                >
                  Tutup Semua
                </button>
              </div>
            </div>

            {/* Hierarchical Accordion List */}
            <div className="space-y-8">
              {provinces.map((province) => (
                <div key={province.id} className="space-y-4">
                  
                  {/* Province Header */}
                  <div className="flex items-center space-x-2 text-slate-800 border-b-2 border-slate-200 pb-2.5">
                    <Building className="w-5 h-5 text-brand-blue" />
                    <h2 className="text-xl font-bold tracking-tight">
                      Provinsi {province.name}
                    </h2>
                  </div>

                  {/* Regencies / Cities */}
                  <div className="space-y-3.5">
                    {province.regencies.map((regency) => {
                      const isRegencyOpen = expandedRegencies[regency.id] || Boolean(query);

                      // Filter pencarian kecamatan di regency ini
                      const matchingDistricts = regency.districts.filter(dist => {
                        if (!query) return true;
                        const matchDist = dist.name.toLowerCase().includes(query);
                        const matchVillage = dist.villages.some(v => v.toLowerCase().includes(query));
                        return matchDist || matchVillage;
                      });

                      if (query && matchingDistricts.length === 0) return null;

                      return (
                        <div
                          key={regency.id}
                          className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all"
                        >
                          {/* Regency Accordion Header */}
                          <button
                            type="button"
                            onClick={() => toggleRegency(regency.id)}
                            className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-50 transition focus:outline-none"
                          >
                            <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 rounded-lg bg-sky-50 text-brand-blue flex items-center justify-center shrink-0 font-bold text-xs">
                                <MapPin className="w-4 h-4" />
                              </div>
                              <div>
                                <span className="font-extrabold text-slate-900 text-sm sm:text-base">
                                  {regency.name}
                                </span>
                                <span className="text-xs text-slate-400 ml-2">
                                  ({matchingDistricts.length} Kecamatan)
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center space-x-3">
                              {getTierBadge(regency.tier)}
                              <div
                                className={`w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 transition-transform duration-200 ${
                                  isRegencyOpen ? 'rotate-180 bg-sky-100 text-brand-blue' : ''
                                }`}
                              >
                                <ChevronDown className="w-4 h-4" />
                              </div>
                            </div>
                          </button>

                          {/* Districts Container */}
                          {isRegencyOpen && (
                            <div className="px-5 pb-5 pt-1 border-t border-slate-100 bg-slate-50/50 space-y-3">
                              {matchingDistricts.map((district) => {
                                const isDistrictOpen = expandedDistricts[district.id] || Boolean(query);

                                return (
                                  <div
                                    key={district.id}
                                    className="bg-white rounded-xl border border-slate-200/90 overflow-hidden shadow-sm"
                                  >
                                    {/* District Header Toggle */}
                                    <button
                                      type="button"
                                      onClick={() => toggleDistrict(district.id)}
                                      className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-sky-50/40 transition focus:outline-none"
                                    >
                                      <div className="flex items-center space-x-2.5">
                                        <ChevronRight
                                          className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                                            isDistrictOpen ? 'rotate-90 text-brand-blue' : ''
                                          }`}
                                        />
                                        <span className="font-bold text-slate-800 text-xs sm:text-sm">
                                          {district.name}
                                        </span>
                                      </div>

                                      <div className="flex items-center space-x-2">
                                        {getTierBadge(district.tier)}
                                        {district.slug && (
                                          <Link
                                            to={`/area-layanan/${district.slug}`}
                                            onClick={(e) => e.stopPropagation()}
                                            className="text-[11px] font-semibold text-brand-blue hover:text-sky-700 bg-sky-50 px-2 py-0.5 rounded border border-sky-200 hidden sm:inline-flex items-center space-x-1"
                                          >
                                            <span>Halaman Wilayah</span>
                                            <ArrowRight className="w-3 h-3" />
                                          </Link>
                                        )}
                                      </div>
                                    </button>

                                    {/* Villages / Kelurahan Badges List */}
                                    {isDistrictOpen && (
                                      <div className="px-4 pb-4 pt-2 border-t border-slate-100 bg-slate-50/30">
                                        <div className="text-[11px] text-slate-500 font-semibold mb-2 flex items-center space-x-1">
                                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                          <span>Desa / Kelurahan yang Dilayani:</span>
                                        </div>
                                        <div className="flex flex-wrap gap-1.5">
                                          {district.villages.map((village, vIdx) => {
                                            const isMatch = query && village.toLowerCase().includes(query);

                                            return (
                                              <span
                                                key={vIdx}
                                                className={`text-xs px-2.5 py-1 rounded-lg border ${
                                                  isMatch
                                                    ? 'bg-amber-100 text-amber-900 border-amber-300 font-bold'
                                                    : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300'
                                                }`}
                                              >
                                                {village}
                                              </span>
                                            );
                                          })}
                                        </div>

                                        {district.slug && (
                                          <div className="mt-3 pt-2 border-t border-slate-100 flex justify-end">
                                            <Link
                                              to={`/area-layanan/${district.slug}`}
                                              className="inline-flex items-center space-x-1 text-xs font-bold text-brand-blue hover:text-sky-700"
                                            >
                                              <span>Pelajari Karakteristik Air & Tanah di {district.name}</span>
                                              <ArrowRight className="w-3.5 h-3.5" />
                                            </Link>
                                          </div>
                                        )}
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                </div>
              ))}
            </div>

            {/* Direct Internal Links to All Local SEO Area & Cluster Pages */}
            <div className="mt-14 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              <div className="mb-5">
                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  Halaman Layanan Pengeboran Air &amp; Service Pompa per Wilayah
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Pilih daerah, desa, atau perumahan Anda untuk melihat estimasi kedalaman sumur dan rekomendasi pompa.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {Object.values(localSeoAreas).map((item) => (
                  <Link
                    key={item.slug}
                    to={`/area-layanan/${item.slug}`}
                    className="group flex items-center justify-between px-4 py-3 rounded-xl border border-slate-200 hover:border-brand-blue hover:bg-sky-50/50 transition"
                  >
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-brand-blue truncate">
                        Pengeboran &amp; Pompa {item.name}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">{item.parentRegion}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-brand-blue shrink-0 ml-2" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Bottom Call to Action for Consultation */}
            <div className="mt-14 bg-gradient-to-r from-brand-dark to-brand-navy rounded-3xl p-6 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-slate-800">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-sky-500/20 text-sky-300 flex items-center justify-center shrink-0 mt-0.5">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1.5">
                    Desa atau Lokasi Anda Belum Tertera di Atas?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                    DEDI BOR tetap melayani survei dan pengerjaan untuk wilayah di luar daftar ini sesuai rute dan jangkauan mesin bor. Konsultasikan lokasi Anda sekarang.
                  </p>
                </div>
              </div>

              <a
                href={waLocationConsultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm px-7 py-3.5 rounded-xl shadow-lg hover:shadow-emerald-500/25 transition duration-200"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Konsultasikan Lokasi Anda</span>
              </a>
            </div>

          </div>
        </section>
      </main>

      <Footer company={company} />
      <FloatingWhatsApp whatsappNumber={company.whatsappNumber} />
    </div>
  );
};

export default AreaLayananPage;
