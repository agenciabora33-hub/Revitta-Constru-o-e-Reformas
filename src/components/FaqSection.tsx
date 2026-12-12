import React from 'react';
import { FAQ_ITEMS, createWhatsAppUrl } from '../data/revittaData';
import { ChevronDown, MessageSquare } from 'lucide-react';
import { SectionReveal } from './SectionReveal';

export const FaqSection: React.FC = () => {
  return (
    <section
      id="faq"
      className="bg-ivory relative py-14 sm:py-20"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center mb-12 sm:mb-14">
            <span className="inline-block border-b-2 border-amber-luxury pb-1 text-amber-luxury text-xs font-bold tracking-[0.16em] uppercase mb-3">
              Dúvidas Técnicas &amp; Comerciais
            </span>
            <h2 className="text-fluid-h2 font-bold font-display text-obsidian tracking-tight">
              Perguntas Frequentes sobre Obras em Caxias do Sul
            </h2>
            <p className="text-base sm:text-lg text-stone-600 mt-3 leading-relaxed">
              Respostas objetivas sobre modelo de hub integrado, prazos, pagamento e garantia.
            </p>
          </div>
        </SectionReveal>

        <div className="space-y-3.5">
          {FAQ_ITEMS.map((faq, index) => (
            <SectionReveal key={index} delay={index * 0.03} yOffset={12}>
              <details
                className="group bg-white rounded-2xl border border-stone-200 shadow-xs hover:border-amber-luxury/60 transition-all overflow-hidden"
                open={index === 0}
              >
                <summary className="flex items-center justify-between p-5 sm:p-6 cursor-pointer list-none select-none focus:outline-none focus:ring-2 focus:ring-amber-luxury rounded-2xl">
                  <div className="flex items-center gap-3.5 pr-4">
                    <span className="w-8 h-8 rounded-lg bg-obsidian text-amber-bright font-bold text-xs flex items-center justify-center shrink-0">
                      0{index + 1}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold font-display text-obsidian group-hover:text-amber-luxury transition-colors">
                      {faq.question}
                    </h3>
                  </div>

                  <div className="w-8 h-8 rounded-lg bg-ivory flex items-center justify-center text-obsidian transition-transform duration-300 group-open:rotate-180 shrink-0">
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </summary>

                <div className="px-5 pb-6 sm:px-6 pt-3 text-sm sm:text-base text-stone-600 leading-relaxed border-t border-stone-100">
                  <p className="font-normal">{faq.answer}</p>
                  <div className="mt-3 text-[11px] font-bold uppercase tracking-wider text-amber-luxury">
                    {faq.tag}
                  </div>
                </div>
              </details>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal delay={0.15}>
          <div className="mt-12 p-6 sm:p-8 bg-white rounded-2xl border border-stone-200 shadow-sm text-center flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="text-left">
              <h3 className="text-base sm:text-lg font-bold text-obsidian font-display">
                Ficou com alguma dúvida sobre seu imóvel ou empresa?
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">
                Nossa coordenação técnica atende diretamente pelo WhatsApp com retorno ágil.
              </p>
            </div>
            <a
              href={createWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-wa-green hover:bg-wa-green-dark text-white font-bold py-3 px-6 rounded-xl text-xs sm:text-sm shadow-md transition-all shrink-0 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Tirar Dúvida no WhatsApp</span>
            </a>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};
