import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { CompanyProfile } from '../../types';

interface FooterProps {
  company: CompanyProfile;
}

export const Footer: React.FC<FooterProps> = ({ company }) => {
  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Logo & Info Perusahaan */}
          <div className="lg:col-span-4">
            <div className="flex items-center space-x-3 mb-4">
              <img
                src={company.logoUrl || '/logo.jpg'}
                alt="Logo DEDI BOR"
                className="w-10 h-10 rounded-full object-cover border border-slate-700 bg-white shadow-md shrink-0"
              />
              <div className="flex items-baseline space-x-1">
                <span className="text-2xl font-extrabold text-white">DEDI</span>
                <span className="text-2xl font-extrabold text-brand-blue">BOR</span>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed mb-6 text-xs sm:text-sm">
              DEDI BOR menyediakan jasa pengeboran sumur air tanah, instalasi dan perbaikan pompa air, serta perawatan sumur bor untuk kebutuhan rumah tangga, komersial, dan industri.
            </p>
            <div className="flex items-center space-x-3 text-slate-300">
              <span className="text-xs font-semibold text-slate-400">Wilayah Utama:</span>
              <span className="text-xs bg-slate-800 text-slate-300 px-2.5 py-1 rounded-md border border-slate-700">Gunung Putri</span>
              <span className="text-xs bg-slate-800 text-slate-300 px-2.5 py-1 rounded-md border border-slate-700">Bogor</span>
              <span className="text-xs bg-slate-800 text-slate-300 px-2.5 py-1 rounded-md border border-slate-700">Bekasi</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Navigasi</h4>
            <ul className="space-y-2.5">
              <li><a href="/#beranda" className="hover:text-brand-blue transition">Beranda</a></li>
              <li><a href="/#tentang-kami" className="hover:text-brand-blue transition">Tentang Kami</a></li>
              <li><a href="/#layanan" className="hover:text-brand-blue transition">Layanan Kami</a></li>
              <li><a href="/#keunggulan" className="hover:text-brand-blue transition">Keunggulan</a></li>
              <li><a href="/#galeri" className="hover:text-brand-blue transition">Galeri Pekerjaan</a></li>
              <li><a href="/area-layanan" className="hover:text-brand-blue transition">Area Layanan</a></li>
              <li><a href="/#faq" className="hover:text-brand-blue transition">Tanya Jawab (FAQ)</a></li>
              <li><a href="/#kontak" className="hover:text-brand-blue transition">Kontak & Lokasi</a></li>
            </ul>
          </div>

          {/* 6 Layanan List */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Daftar Layanan</h4>
            <ul className="space-y-2.5">
              <li><a href="#layanan" className="hover:text-brand-blue transition">1. Jasa Pengeboran Air Tanah</a></li>
              <li><a href="#layanan" className="hover:text-brand-blue transition">2. Jasa Instalasi Sumur Bor</a></li>
              <li><a href="#layanan" className="hover:text-brand-blue transition">3. Jasa Instalasi dan Service Pompa Air</a></li>
              <li><a href="#layanan" className="hover:text-brand-blue transition">4. Jasa Perawatan dan Perbaikan Sumur Bor</a></li>
              <li><a href="#layanan" className="hover:text-brand-blue transition">5. Jasa Instalasi Perpipaan Air</a></li>
              <li><a href="#layanan" className="hover:text-brand-blue transition">6. Jasa Pengeboran dan Instalasi Grounding</a></li>
            </ul>
          </div>

          {/* Kontak Ringkas */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Hubungi Kami</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>{company.address.full}</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <a href={`tel:${company.phoneRaw}`} className="hover:text-white transition">
                  {company.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <a href={`mailto:${company.email}`} className="hover:text-white transition">
                  {company.email}
                </a>
              </li>
              <li className="flex items-start space-x-2.5">
                <Clock className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block">{company.operatingHours.weekday}</span>
                  <span className="text-[11px] text-emerald-400">Siap melayani konsultasi melalui WhatsApp.</span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex items-center justify-center text-center text-slate-500 text-[11px]">
          <p>© 2026 DEDI BOR. All rights reserved. Solusi Pengeboran Sumur dan Kebutuhan Air Bersih.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
