import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, formatEstimatorMessage } from '../../utils/whatsapp';
import { contactService } from '../../services';
import { CustomSelect } from '../common/CustomSelect';

const SERVICE_TYPE_OPTIONS = [
  { value: 'Jasa Pengeboran Air Tanah', label: 'Pengeboran Air Tanah' },
  { value: 'Jasa Instalasi Sumur Bor', label: 'Instalasi Sumur Bor Lengkap' },
  { value: 'Jasa Instalasi & Perbaikan Pompa Air', label: 'Instalasi / Servis Pompa Air' },
  { value: 'Jasa Pengeboran & Pembuatan Grounding', label: 'Pengeboran & Grounding System' },
  { value: 'Jasa Instalasi Perpipaan Air', label: 'Instalasi Pipa & Distribusi Air' },
  { value: 'Jasa Perawatan Sumur Bor', label: 'Perawatan / Kuras Sumur Bor' },
];

const PROPERTY_TYPE_OPTIONS = [
  { value: 'Rumah Tinggal / Residensial', label: 'Rumah Tinggal / Residensial' },
  { value: 'Ruko / Restoran / Komersial', label: 'Ruko / Restoran / Komersial' },
  { value: 'Pabrik / Pergudangan / Industri', label: 'Pabrik / Pergudangan / Industri' },
  { value: 'Masjid / Pesantren / Sosial', label: 'Masjid / Pesantren / Sosial' },
  { value: 'Perumahan / Cluster', label: 'Perumahan / Cluster' },
];

interface EstimatorSectionProps {
  whatsappNumber: string;
}

export const EstimatorSection: React.FC<EstimatorSectionProps> = ({ whatsappNumber }) => {
  const [serviceType, setServiceType] = useState('Jasa Pengeboran Air Tanah');
  const [propertyType, setPropertyType] = useState('Rumah Tinggal / Residensial');
  const [location, setLocation] = useState('Gunung Putri, Bogor');
  const [depth, setDepth] = useState(30);
  const [notes, setNotes] = useState('');

  const sliderProgress = ((depth - 15) / (120 - 15)) * 100;

  const getCategoryLabel = (d: number) => {
    if (d <= 25) return 'Sumur Dangkal / Jet Pump (15m - 25m)';
    if (d <= 50) return 'Standar Rumah / Submersible (30m - 50m)';
    if (d <= 80) return 'Semi Deep Well / Ruko & Kos (60m - 80m)';
    return 'Deep Well Industri & Gedung (90m - 120m+)';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      serviceType,
      propertyType,
      location,
      estimatedDepth: depth,
      notes,
    };

    // Log / submit ke service backend (ready for backend)
    await contactService.submitEstimator(payload);

    // Format pesan dan buka WhatsApp
    const message = formatEstimatorMessage(payload);
    const waUrl = buildWhatsAppUrl(whatsappNumber, message);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-10 sm:py-16 bg-white border-t border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 via-brand-dark to-brand-navy rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 text-white shadow-2xl border border-slate-800">
          
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
            <span className="text-[10px] sm:text-xs uppercase font-bold tracking-widest text-sky-400 bg-sky-950/60 border border-sky-800 px-3 py-1 rounded-full">
              Kalkulator & Estimasi Singkat
            </span>
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white mt-2.5 sm:mt-3 mb-1.5 sm:mb-2">
              Rencanakan Kebutuhan Pengeboran Anda
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Pilih kebutuhan layanan dan estimasi kedalaman untuk langsung mendapatkan draft konsultasi WhatsApp terstruktur bersama tim teknis DEDI BOR.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">
              
              {/* Service select */}
              <div>
                <label htmlFor="est-service" className="block text-[10px] sm:text-xs font-semibold text-slate-300 mb-1 sm:mb-2">
                  Jenis Layanan
                </label>
                <CustomSelect
                  id="est-service"
                  value={serviceType}
                  onChange={setServiceType}
                  options={SERVICE_TYPE_OPTIONS}
                  theme="dark"
                />
              </div>

              {/* Property type */}
              <div>
                <label htmlFor="est-property" className="block text-[10px] sm:text-xs font-semibold text-slate-300 mb-1 sm:mb-2">
                  Tipe Properti / Bangunan
                </label>
                <CustomSelect
                  id="est-property"
                  value={propertyType}
                  onChange={setPropertyType}
                  options={PROPERTY_TYPE_OPTIONS}
                  theme="dark"
                />
              </div>

              {/* Location */}
              <div>
                <label htmlFor="est-location" className="block text-[10px] sm:text-xs font-semibold text-slate-300 mb-1 sm:mb-2">
                  Wilayah / Kota
                </label>
                <input
                  type="text"
                  id="est-location"
                  placeholder="Contoh: Gunung Putri, Bogor"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-slate-800/90 border border-slate-700 text-white rounded-lg sm:rounded-xl px-3 py-2 sm:px-4 sm:py-3 text-[11px] sm:text-sm focus:outline-none focus:border-sky-400 transition"
                  required
                />
              </div>

            </div>

            {/* Slider Kedalaman (Flexible, Simple, Tanpa Preset) */}
            <div className="bg-slate-800/70 p-3 sm:p-5 rounded-xl sm:rounded-2xl border border-slate-700/80 shadow-inner">
              <div className="flex items-center justify-between gap-2 mb-2 sm:mb-3">
                <div>
                  <label htmlFor="est-depth" className="block text-[11px] sm:text-xs font-semibold text-slate-200">
                    Perkiraan Kedalaman Bor
                  </label>
                  <p className="text-[10px] sm:text-[11px] text-sky-400 font-medium">
                    {getCategoryLabel(depth)}
                  </p>
                </div>
                <div className="bg-sky-500/15 border border-sky-400/30 text-sky-300 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[11px] sm:text-sm font-extrabold tracking-tight">
                  {depth} Meter
                </div>
              </div>

              <div className="py-1">
                <input
                  type="range"
                  id="est-depth"
                  min="15"
                  max="120"
                  step="5"
                  value={depth}
                  onChange={(e) => setDepth(Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, #0284c7 0%, #38bdf8 ${sliderProgress}%, #334155 ${sliderProgress}%, #334155 100%)`,
                  }}
                  className="w-full h-2 sm:h-2.5 rounded-lg appearance-none cursor-pointer accent-sky-400 transition-all"
                />
              </div>

              {/* Clean Ruler Marks */}
              <div className="flex justify-between items-center text-[9px] sm:text-[11px] font-semibold text-slate-400 mt-1 px-0.5">
                <span>15m (Dangkal)</span>
                <span>40m (Rumah)</span>
                <span>80m (Deep Well)</span>
                <span>120m+</span>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label htmlFor="est-notes" className="block text-[10px] sm:text-xs font-semibold text-slate-300 mb-1">
                Catatan Tambahan (Opsional)
              </label>
              <input
                type="text"
                id="est-notes"
                placeholder="Contoh: Air lama bau besi / ingin pasang pompa submersible satelit"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-slate-800/90 border border-slate-700 text-white rounded-lg sm:rounded-xl px-3 py-2 sm:px-4 sm:py-2.5 text-[11px] sm:text-xs focus:outline-none focus:border-sky-400 transition"
              />
            </div>

            {/* Submit Button */}
            <div className="text-center pt-1 sm:pt-2">
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm px-5 py-2.5 sm:px-8 sm:py-3.5 rounded-lg sm:rounded-xl shadow-lg hover:shadow-emerald-500/25 transition duration-200"
              >
                <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>Kirim Rincian Estimasi ke WhatsApp</span>
              </button>
              <p className="text-[10px] sm:text-[11px] text-slate-400 mt-2">
                Tidak ada kewajiban pemesanan. Konsultasi dan survei awal bebas biaya.
              </p>
            </div>

          </form>

        </div>
      </div>
    </section>
  );
};

export default EstimatorSection;
