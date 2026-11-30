import React, { useState } from 'react';
import { HelpCircle, ChevronDown, MessageSquare } from 'lucide-react';
import { FaqItem } from '../../types';
import { SectionBadge } from '../common/SectionBadge';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

interface FaqSectionProps {
  faqs: FaqItem[];
  whatsappNumber: string;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ faqs, whatsappNumber }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const waAskUrl = buildWhatsAppUrl(
    whatsappNumber,
    'Halo DEDI BOR, saya ingin menanyakan hal teknis seputar layanan pengeboran sumur / grounding yang belum tercantum di FAQ.'
  );

  return (
    <section id="faq" className="py-12 sm:py-20 bg-white border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-14">
          <SectionBadge icon={<HelpCircle className="w-3.5 h-3.5" />} className="mb-2 sm:mb-3">
            Pertanyaan Umum
          </SectionBadge>
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug sm:leading-tight mb-2 sm:mb-4">
            Pertanyaan Seputar Layanan DEDI BOR
          </h2>
          <p className="text-slate-600 text-xs sm:text-base leading-relaxed">
            Berikut adalah jawaban atas pertanyaan yang paling sering diajukan pelanggan terkait biaya bor, jenis pompa, kapasitas industri, dan grounding gedung.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-2.5 sm:space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={faq.id || idx}
                className={`bg-white border rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-200 shadow-sm ${
                  isOpen ? 'border-sky-400 ring-1 ring-sky-300/40' : 'border-slate-200 hover:border-sky-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  className="w-full px-4 py-3 sm:px-5 sm:py-4 text-left flex items-center justify-between focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-bold text-slate-800 text-xs sm:text-base pr-2 sm:pr-4">
                    {idx + 1}. {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-50 text-slate-600 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-sky-100 text-sky-700' : ''
                    }`}
                  >
                    <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100/80 pt-2.5 sm:pt-3">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Additional Question Box */}
        <div className="mt-8 sm:mt-10 p-4 sm:p-6 bg-slate-50 border border-slate-200 rounded-xl sm:rounded-2xl text-center">
          <p className="text-xs sm:text-sm font-semibold text-slate-800 mb-1">
            Punya pertanyaan lain yang belum terjawab?
          </p>
          <p className="text-[11px] sm:text-xs text-slate-500 mb-3 sm:mb-4">
            Teknisi kami siap menjawab pertanyaan teknis Anda seputar lapisan tanah, jenis pipa, dan tipe pompa.
          </p>
          <a
            href={waAskUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 text-xs font-bold text-white bg-brand-blue hover:bg-sky-600 px-4 py-2.5 rounded-xl shadow-sm transition"
          >
            <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Tanyakan Langsung via WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};

export default FaqSection;
