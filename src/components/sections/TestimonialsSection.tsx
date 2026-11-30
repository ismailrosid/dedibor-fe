import React from 'react';
import { Star } from 'lucide-react';
import { TestimonialItem } from '../../types';
import { SectionBadge } from '../common/SectionBadge';

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ testimonials }) => {
  return (
    <section className="py-12 sm:py-20 lg:py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <SectionBadge icon={<Star className="w-3.5 h-3.5 text-amber-500" />} className="mb-2 sm:mb-3">
            Kepuasan Pelanggan
          </SectionBadge>
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug sm:leading-tight mb-2 sm:mb-4">
            Testimoni Klien DEDI BOR
          </h2>
          <p className="text-slate-600 text-xs sm:text-base leading-relaxed">
            Pengalaman nyata pemilik rumah, manajer industri, dan kontraktor yang mempercayakan kebutuhan sumber air bersih dan instalasi grounding kepada kami.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {testimonials.map((t, idx) => {
            const initials = t.name
              .split(' ')
              .map(w => w[0])
              .slice(0, 2)
              .join('');

            return (
              <div
                key={t.id || idx}
                className="bg-white p-4 sm:p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between h-full"
              >
                <div>
                  {/* Stars */}
                  <div className="flex items-center space-x-1 mb-3 sm:mb-4">
                    {Array.from({ length: t.rating }).map((_, sIdx) => (
                      <Star key={sIdx} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  {/* Quote */}
                  <p className="text-slate-700 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 italic">
                    "{t.content}"
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-3 sm:pt-4 flex items-center space-x-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-slate-100 text-sky-800 font-bold flex items-center justify-center text-xs sm:text-sm border border-slate-200 shrink-0">
                    {initials}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-xs sm:text-sm leading-tight">{t.name}</h4>
                    <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                      {t.role} - <span className="text-sky-600 font-medium">{t.location}</span>
                    </p>
                    <span className="inline-block mt-1 text-[10px] sm:text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                      {t.service}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default TestimonialsSection;
