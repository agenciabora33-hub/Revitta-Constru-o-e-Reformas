import React from 'react';
import { CITIES, createWhatsAppUrl } from '../data/revittaData';
import { MapPin, ArrowRight, Building } from 'lucide-react';
import { SectionReveal } from './SectionReveal';

export const Areas: React.FC = () => {
  return (
    <section
      id="areas"
      className="bg-ivory relative py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block border-b-2 border-amber-luxury pb-1 text-amber-luxury text-xs font-bold tracking-[0.16em] uppercase mb-3">
              Cobertura Geográfica Estratégica
            </span>
            <h2 className="text-fluid-h2 font-bold font-display text-obsidian tracking-tight">
              Foco absoluto em Caxias do Sul e atendimento regional
            </h2>
            <p className="text-base sm:text-lg text-stone-600 mt-4 leading-relaxed font-normal">
              Com sede central em Caxias do Sul, atendemos todos os bairros e distritos industriais caxienses, além de atendimento complementar programado em Farroupilha, Flores da Cunha e São Marcos.
            </p>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CITIES.map((city, index) => {
            const cityWaUrl = createWhatsAppUrl(
              `Olá! Gostaria de solicitar um orçamento para atendimento em ${city.name}.`
            );

            return (
              <SectionReveal key={city.name} delay={index * 0.06}>
                <div
                  id={`card-cidade-${city.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className={`bg-white rounded-2xl p-6 sm:p-7 border shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group h-full ${
                    index === 0
                      ? 'border-amber-luxury/60 ring-1 ring-amber-luxury/20'
                      : 'border-stone-200 hover:border-amber-luxury/50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-xl bg-obsidian text-amber-bright flex items-center justify-center group-hover:bg-amber-luxury group-hover:text-white transition-colors duration-200">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-bold text-stone-600 bg-ivory px-2.5 py-1 rounded-md border border-stone-200">
                        CEP {city.cep}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold font-display text-obsidian group-hover:text-amber-luxury transition-colors">
                      {city.name}
                    </h3>

                    <p className="text-xs text-amber-luxury font-semibold mt-1.5 leading-relaxed">
                      {city.highlight}
                    </p>

                    <p className="text-xs text-stone-600 mt-3 border-t border-stone-100 pt-3 leading-relaxed">
                      <strong className="text-obsidian">Frentes:</strong> {city.focus}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-stone-100">
                    <a
                      href={cityWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 bg-ivory hover:bg-obsidian hover:text-ivory text-obsidian font-bold py-2.5 px-3 rounded-xl text-xs transition-all border border-stone-200 cursor-pointer"
                    >
                      <span>Solicitar em {city.name}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-amber-luxury" />
                    </a>
                  </div>
                </div>
              </SectionReveal>
            );
          })}
        </div>

        <SectionReveal delay={0.15}>
          <div className="mt-12 p-6 bg-white rounded-2xl border border-stone-200 shadow-sm max-w-4xl mx-auto text-center text-xs sm:text-sm text-stone-600">
            <div className="flex items-center justify-center gap-2 text-obsidian font-bold text-sm mb-1.5">
              <Building className="w-4 h-4 text-amber-luxury" />
              <span>Base Operacional em Caxias do Sul</span>
            </div>
            <p className="leading-relaxed">
              <strong className="text-obsidian">Endereço:</strong> Rua Pinheiro Machado, 1640 – Centro, Caxias do Sul – RS (CEP 95020-170). Cobertura diária em bairros como Centro, Lourdes, São Pelegrino, Panazzolo, Pio X, Cinquentenário, Exposição, Villagio Iguatemi, Cruzeiro, Sanvitto, Desvio Rizzo, Ana Rech, Forqueta e Distrito Industrial.
            </p>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};
