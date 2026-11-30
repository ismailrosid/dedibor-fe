import React from 'react';

export const StatsSection: React.FC = () => {
  return (
    <section className="bg-white border-b border-slate-200 py-5 sm:py-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-slate-200">
          <div className="pt-2 md:pt-0">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-dark tracking-tight">12+</div>
            <div className="text-[11px] sm:text-xs lg:text-sm font-medium text-slate-500 mt-0.5 sm:mt-1">Tahun Pengalaman Kerja</div>
          </div>
          <div className="pt-2 md:pt-0">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-blue tracking-tight">850+</div>
            <div className="text-[11px] sm:text-xs lg:text-sm font-medium text-slate-500 mt-0.5 sm:mt-1">Titik Sumur & Grounding</div>
          </div>
          <div className="pt-2 md:pt-0">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-dark tracking-tight">&lt; 5 Ω</div>
            <div className="text-[11px] sm:text-xs lg:text-sm font-medium text-slate-500 mt-0.5 sm:mt-1">Tahanan Grounding SNI</div>
          </div>
          <div className="pt-2 md:pt-0">
            <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-brand-blue tracking-tight">100%</div>
            <div className="text-[11px] sm:text-xs lg:text-sm font-medium text-slate-500 mt-0.5 sm:mt-1">Garansi Pengerjaan</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
