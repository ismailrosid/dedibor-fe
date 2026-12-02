import React, { useState } from 'react';
import { MessageCircle, Phone, MapPin, Mail, Clock, Send, Map, ExternalLink } from 'lucide-react';
import { CompanyProfile } from '../../types';
import { buildWhatsAppUrl, formatContactMessage } from '../../utils/whatsapp';
import { contactService } from '../../services';
import { CustomSelect } from '../common/CustomSelect';

const SERVICE_OPTIONS = [
  { value: 'Jasa Pengeboran Air Tanah', label: 'Jasa Pengeboran Air Tanah' },
  { value: 'Jasa Instalasi Sumur Bor', label: 'Jasa Instalasi Sumur Bor' },
  { value: 'Jasa Instalasi & Perbaikan Pompa Air', label: 'Jasa Pompa Air (Jet Pump / Submersible)' },
  { value: 'Jasa Pengeboran & Pembuatan Grounding', label: 'Jasa Grounding System / Penangkal Petir' },
  { value: 'Jasa Instalasi Perpipaan Air', label: 'Jasa Instalasi Perpipaan Air' },
  { value: 'Jasa Perawatan Sumur Bor', label: 'Jasa Perawatan / Kuras Sumur Bor' },
];

interface ContactSectionProps {
  company: CompanyProfile;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ company }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('Jasa Pengeboran Air Tanah');
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim()) {
      alert('Mohon masukkan nama dan nomor telepon Anda.');
      return;
    }

    const payload = {
      name,
      phone,
      service,
      location: address,
      message,
    };

    // Panggil service (siap dihubungkan ke API REST POST /inquiries)
    await contactService.submitInquiry(payload);

    // Format dan arahkan ke WhatsApp
    const waText = formatContactMessage(payload);
    const waUrl = buildWhatsAppUrl(company.whatsappNumber, waText);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const generalWaUrl = buildWhatsAppUrl(
    company.whatsappNumber,
    'Halo DEDI BOR, saya ingin berkonsultasi mengenai layanan Anda. Mohon info lebih lanjut.'
  );

  return (
    <section id="kontak" className="py-12 sm:py-20 lg:py-24 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-tech-grid-dark opacity-30"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* CTA Top Banner */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <span className="inline-block text-[11px] sm:text-xs uppercase font-bold tracking-widest text-sky-400 bg-sky-950/80 border border-sky-800 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full mb-3 sm:mb-4">
            Konsultasi & Pemesanan Layanan
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-3 sm:mb-5">
            Butuh Jasa Pengeboran Air atau Grounding?
          </h2>
          <p className="text-slate-300 text-xs sm:text-base lg:text-lg leading-relaxed mb-6 sm:mb-8">
            Jangan ragu untuk berkonsultasi mengenai kebutuhan air tanah, perbaikan pompa, instalasi pipa, atau pembuatan grounding penangkal petir di lokasi Anda. Tim kami siap melakukan survei dan memberikan estimasi transparan.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4">
            <a
              href={generalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center space-x-2.5 sm:space-x-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm sm:text-base px-6 py-3.5 sm:px-8 sm:py-4 rounded-xl shadow-xl transition-all duration-200"
            >
              <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
              <span>Chat WhatsApp Resmi</span>
            </a>
            <a
              href={`tel:${company.phoneRaw}`}
              className="inline-flex items-center justify-center space-x-2 bg-slate-800 hover:bg-slate-700 text-white text-sm sm:text-base font-semibold px-5 py-3.5 sm:px-6 sm:py-4 rounded-xl border border-slate-700 transition duration-200"
            >
              <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-sky-400" />
              <span>Telepon Langsung</span>
            </a>
          </div>
        </div>

        {/* Contact Details & Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-start">
          
          {/* Left: Contact Cards & Operating Hours */}
          <div className="lg:col-span-5 space-y-3 sm:space-y-4">
            
            {/* Address Card */}
            <div className="bg-slate-800/80 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-slate-700/80">
              <div className="flex items-start space-x-3.5 sm:space-x-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs sm:text-sm mb-1">Alamat Workshop & Operasional</h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {company.address.full}
                  </p>
                  <div className="mt-2.5 sm:mt-3 flex flex-wrap items-center gap-2 sm:gap-3">
                    <span className="text-[10px] sm:text-[11px] text-emerald-400 font-semibold flex items-center space-x-1">
                      <span>✓ Lokasi Terverifikasi di Google Maps</span>
                    </span>
                    {company.googleMapsUrl && (
                      <a
                        href={company.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 text-[11px] sm:text-xs text-sky-400 hover:text-white transition font-medium underline"
                      >
                        <span>Lihat Rute</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Phone & WhatsApp Card */}
            <div className="bg-slate-800/80 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-slate-700/80">
              <div className="flex items-start space-x-3.5 sm:space-x-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs sm:text-sm mb-1">Telepon & WhatsApp</h4>
                  <p className="text-xs sm:text-sm font-semibold text-white">{company.phoneDisplay}</p>
                  <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5 sm:mt-1">Konsultasi teknis, survei lokasi, dan informasi paket bor.</p>
                </div>
              </div>
            </div>

            {/* Email Card */}
            <div className="bg-slate-800/80 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-slate-700/80">
              <div className="flex items-start space-x-3.5 sm:space-x-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-xs sm:text-sm mb-1">Email Resmi</h4>
                  <p className="text-xs sm:text-sm font-semibold text-white">{company.email}</p>
                  <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5 sm:mt-1">Untuk penawaran proyek industri, ruko, dan tender konstruksi.</p>
                </div>
              </div>
            </div>

            {/* Jam Operasional Card */}
            <div className="bg-slate-800/80 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-slate-700/80">
              <div className="flex items-start space-x-3.5 sm:space-x-4">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="w-full">
                  <h4 className="font-bold text-white text-xs sm:text-sm mb-1">Jam Operasional</h4>
                  <div className="text-[11px] sm:text-xs text-slate-300 space-y-1.5">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Setiap Hari (Senin - Minggu):</span>
                      <span className="font-semibold text-white">07.00 - 17.00 WIB</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Panggilan Darurat:</span>
                      <span className="text-amber-400 font-semibold">Siaga Malam Hari</span>
                    </div>
                    <div className="pt-2 border-t border-slate-700/60 text-[10px] sm:text-[11px] text-emerald-400 font-medium">
                      Siap Panggilan Darurat Malam Hari & Konsultasi 24 Jam via WhatsApp
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right: Interactive Consultation Form & Map */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-6">
            
            {/* Contact Form */}
            <div className="bg-white text-slate-900 p-4 sm:p-8 rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200">
              <div className="mb-4 sm:mb-6">
                <h3 className="text-base sm:text-xl font-bold text-slate-900 mb-1">Kirim Pesan Konsultasi Cepat</h3>
                <p className="text-[11px] sm:text-xs text-slate-500">
                  Isi form berikut untuk mengirimkan rincian kebutuhan Anda secara otomatis ke WhatsApp teknisi DEDI BOR.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-[10px] sm:text-xs font-bold text-slate-700 mb-1">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      placeholder="Nama Anda / Perusahaan"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg sm:rounded-xl px-3 py-2 sm:px-4 sm:py-3 text-[11px] sm:text-sm text-slate-800 focus:outline-none focus:border-brand-blue focus:bg-white transition"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-[10px] sm:text-xs font-bold text-slate-700 mb-1">
                      Nomor Telepon / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      id="contact-phone"
                      placeholder="0813-8433-4407"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg sm:rounded-xl px-3 py-2 sm:px-4 sm:py-3 text-[11px] sm:text-sm text-slate-800 focus:outline-none focus:border-brand-blue focus:bg-white transition"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
                  <div>
                    <label htmlFor="contact-service" className="block text-[10px] sm:text-xs font-bold text-slate-700 mb-1">
                      Layanan yang Dibutuhkan
                    </label>
                    <CustomSelect
                      id="contact-service"
                      value={service}
                      onChange={setService}
                      options={SERVICE_OPTIONS}
                      theme="light"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-address" className="block text-[10px] sm:text-xs font-bold text-slate-700 mb-1">
                      Lokasi Proyek / Alamat
                    </label>
                    <input
                      type="text"
                      id="contact-address"
                      placeholder="Contoh: Gunung Putri / Cibubur"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg sm:rounded-xl px-3 py-2 sm:px-4 sm:py-3 text-[11px] sm:text-sm text-slate-800 focus:outline-none focus:border-brand-blue focus:bg-white transition"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-[10px] sm:text-xs font-bold text-slate-700 mb-1">
                    Pesan / Detail Kebutuhan
                  </label>
                  <textarea
                    id="contact-message"
                    rows={2}
                    placeholder="Ceritakan kendala air, target kedalaman, atau kebutuhan proteksi grounding gedung Anda..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg sm:rounded-xl px-3 py-2 sm:px-4 sm:py-3 text-[11px] sm:text-sm text-slate-800 focus:outline-none focus:border-brand-blue focus:bg-white transition"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-blue hover:bg-sky-700 text-white font-bold py-2.5 sm:py-3.5 px-5 sm:px-6 rounded-lg sm:rounded-xl shadow-md hover:shadow-sky-500/25 transition flex items-center justify-center space-x-2 text-xs sm:text-sm"
                >
                  <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>Kirim Konsultasi ke WhatsApp</span>
                </button>
              </form>
            </div>

            {/* Embedded Google Maps */}
            <div className="bg-slate-800/90 p-2 sm:p-2.5 rounded-2xl sm:rounded-3xl border border-slate-700 overflow-hidden shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 px-2.5 py-2 text-xs text-slate-300">
                <div className="flex items-center space-x-2">
                  <div className="w-7 h-7 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
                    <Map className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-xs sm:text-sm leading-tight">
                      Peta Lokasi Workshop
                    </h4>
                    <p className="text-[10px] text-slate-400 leading-tight mt-0.5">
                      Dedi bor sumur (Cikeas Udik, Gunung Putri)
                    </p>
                  </div>
                </div>

                {company.googleMapsUrl && (
                  <a
                    href={company.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-start sm:self-auto shrink-0 whitespace-nowrap inline-flex items-center space-x-1.5 text-[11px] font-semibold text-sky-300 hover:text-white bg-slate-700/90 hover:bg-slate-700 px-3 py-1.5 rounded-lg border border-slate-600 transition"
                  >
                    <span>Buka di Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
              <div className="w-full h-52 sm:h-72 rounded-xl sm:rounded-2xl overflow-hidden bg-slate-700">
                <iframe
                  title="Peta Lokasi Dedi bor sumur - Cikeas Udik, Gunung Putri, Bogor"
                  src={company.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="filter contrast-105"
                ></iframe>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;
