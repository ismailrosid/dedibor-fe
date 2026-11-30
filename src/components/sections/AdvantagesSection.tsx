import React from 'react';
import { Users, ShieldCheck, Wrench, MessageCircleMore, Building2 } from 'lucide-react';
import { AdvantageItem } from '../../types';
import { SectionBadge } from '../common/SectionBadge';

interface AdvantagesSectionProps {
  advantages: AdvantageItem[];
}

export const AdvantagesSection: React.FC<AdvantagesSectionProps> = ({ advantages }) => {
  const getIcon = (iconName: AdvantageItem['icon']) => {
    switch (iconName) {
      case 'users':
        return <Users className="w-6 h-6" />;
      case 'shield-check':
        return <ShieldCheck className="w-6 h-6" />;
      case 'tool':
        return <Wrench className="w-6 h-6" />;
      case 'message-square':
        return <MessageCircleMore className="w-6 h-6" />;
      case 'building':
        return <Building2 className="w-6 h-6" />;
      default:
        return <ShieldCheck className="w-6 h-6" />;
    }
  };

  return (
    <section id="keunggulan" className="py-12 sm:py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <SectionBadge icon={<ShieldCheck className="w-3.5 h-3.5" />} className="mb-2 sm:mb-3">
            Mengapa Memilih Kami
          </SectionBadge>
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug sm:leading-tight mb-2 sm:mb-4">
            Keunggulan Standar Kerja DEDI BOR
          </h2>
          <p className="text-slate-600 text-xs sm:text-base leading-relaxed">
            Kami mengutamakan kejujuran teknis, ketepatan waktu, dan kepuasan jangka panjang klien atas setiap meter pengeboran dan instalasi yang kami selesaikan.
          </p>
        </div>

        {/* Strengths Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {advantages.map((item, idx) => (
            <div
              key={idx}
              className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-200 hover:border-sky-400 group h-full flex flex-col"
            >
              <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center mb-3 sm:mb-5 group-hover:bg-sky-600 group-hover:text-white transition-colors duration-200">
                {getIcon(item.icon)}
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1 sm:mb-2">
                {item.title}
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AdvantagesSection;
