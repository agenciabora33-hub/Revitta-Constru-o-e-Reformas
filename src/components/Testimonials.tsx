import React from 'react';
import { TESTIMONIALS, COMPANY_INFO } from '../data/revittaData';
import { Star, MapPin, CheckCircle } from 'lucide-react';
import { SectionReveal } from './SectionReveal';

export const Testimonials: React.FC = () => {
  return (
    <section
      id="depoimentos"
      className="bg-white relative overflow-hidden py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block border-b-2 border-amber-luxury pb-1 text-amber-luxury text-xs font-bold tracking-[0.16em] uppercase mb-3">
              Reputação Verificada em Caxias do Sul
            </span>
            <h2 className="text-fluid-h2 font-bold font-display text-obsidian tracking-tight">
              A palavra de quem já confiou sua obra à Revitta
            </h2>
            <p className="text-base sm:text-lg text-stone-600 mt-4 leading-relaxed">
              Pontualidade, limpeza de canteiro e transparência refletidas nas avaliações públicas de clientes residenciais, lojistas e indústrias da região.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mt-6">
              <div className="inline-flex items-center gap-3 bg-ivory px-4 py-2 rounded-xl border border-stone-200">
                <div className="flex text-amber-luxury">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-luxury text-amber-luxury" />
                  ))}
                </div>
                <span className="text-xs font-bold text-obsidian">4.9 / 5.0</span>
                <span className="text-xs text-stone-600 border-l border-stone-300 pl-2 font-medium">
                  Avaliações no Perfil do Google
                </span>
              </div>

              <a
                href={COMPANY_INFO.socials.google}
                aria-label="Find us on Google Search"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center transition-transform hover:scale-105 active:scale-95 rounded-lg overflow-hidden"
              >
                <img
                  src="/google-search-badge.svg"
                  alt="Google Search"
                  width={172}
                  height={40}
                  className="h-9 w-auto"
                  loading="lazy"
                  decoding="async"
                />
              </a>
            </div>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {TESTIMONIALS.map((item, index) => (
            <SectionReveal key={index} delay={index * 0.08}>
              <div className="bg-ivory rounded-2xl p-6 sm:p-8 border border-stone-200/80 shadow-sm hover:shadow-xl hover:border-amber-luxury/50 transition-all duration-200 flex flex-col justify-between group h-full">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex text-amber-luxury gap-0.5">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-luxury text-amber-luxury" />
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-obsidian">
                      <CheckCircle className="w-3.5 h-3.5 text-wa-green" />
                      <span>Cliente Verificado</span>
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-obsidian leading-relaxed italic font-normal">
                    &ldquo;{item.text}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-stone-200/80 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-obsidian font-sans">{item.name}</h3>
                    <div className="flex items-center gap-1.5 text-xs text-stone-600 mt-0.5">
                      <MapPin className="w-3 h-3 text-amber-luxury shrink-0" />
                      <span>{item.location}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="block text-[11px] font-semibold text-amber-luxury">
                      {item.service}
                    </span>
                    <span className="block text-[10px] text-stone-500 mt-0.5">{item.date}</span>
                  </div>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
