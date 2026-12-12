import React from 'react';
import { PROCESS_STEPS, createWhatsAppUrl } from '../data/revittaData';
import { CalendarCheck, FileText, HardHat, Award, MessageSquare } from 'lucide-react';
import { SectionReveal } from './SectionReveal';

export const Process: React.FC = () => {
  const stepIcons = [CalendarCheck, FileText, HardHat, Award];

  return (
    <section
      id="processo"
      className="bg-white relative overflow-hidden py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionReveal>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block border-b-2 border-amber-luxury pb-1 text-amber-luxury text-xs font-bold tracking-[0.16em] uppercase mb-3">
              Método de Gestão Única
            </span>
            <h2 className="text-fluid-h2 font-bold font-display text-obsidian tracking-tight">
              Como conduzimos sua obra da primeira conversa à entrega final
            </h2>
            <p className="text-base sm:text-lg text-stone-600 mt-4 leading-relaxed">
              Eliminamos atrasos, retrabalhos e improviso através de 4 etapas objetivas com equipe própria multidisciplinar e canteiro limpo todos os dias.
            </p>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {PROCESS_STEPS.map((item, index) => {
            const Icon = stepIcons[index];
            return (
              <SectionReveal key={item.step} delay={index * 0.08}>
                <div className="relative bg-ivory rounded-2xl p-6 sm:p-7 border border-stone-200/80 shadow-sm flex flex-col justify-between hover:border-amber-luxury/60 hover:shadow-lg transition-all duration-200 group h-full">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-3xl sm:text-4xl font-extrabold font-display text-stone-300 group-hover:text-amber-luxury transition-colors duration-200">
                        {item.step}
                      </span>
                      <div className="w-11 h-11 rounded-xl bg-white text-obsidian flex items-center justify-center border border-stone-200 group-hover:bg-obsidian group-hover:text-amber-bright transition-colors duration-200">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="text-[11px] font-bold uppercase tracking-wider text-amber-luxury mb-2">
                      {item.tag}
                    </div>

                    <h3 className="text-lg font-bold font-display text-obsidian">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 mt-2.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-stone-200/70 text-xs font-semibold text-obsidian flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-wa-green" />
                    <span>Supervisão técnica contínua</span>
                  </div>
                </div>
              </SectionReveal>
            );
          })}
        </div>

        <SectionReveal delay={0.15}>
          <div className="mt-14 bg-obsidian rounded-2xl p-6 sm:p-10 text-ivory flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl border border-white/10">
            <div className="max-w-xl text-center lg:text-left">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-amber-bright inline-block mb-1.5">
                Atendimento em Caxias do Sul &amp; Região
              </span>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold font-display text-ivory">
                Pronto para tirar sua reforma ou manutenção do papel?
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 mt-2 leading-relaxed">
                Envie fotos ou medidas pelo WhatsApp para triagem imediata com nossa coordenação técnica.
              </p>
            </div>

            <a
              href={createWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-wa-green hover:bg-wa-green-dark text-white font-bold px-7 py-4 rounded-xl text-sm sm:text-base shadow-lg transition-all duration-200 active:scale-[0.98] shrink-0 cursor-pointer"
            >
              <MessageSquare className="w-5 h-5 fill-white" />
              <span>Agendar Visita no WhatsApp</span>
            </a>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};
