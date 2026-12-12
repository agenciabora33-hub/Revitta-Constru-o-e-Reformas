import React from 'react';
import { COMPANY_INFO, createWhatsAppUrl } from '../data/revittaData';
import { MessageSquare, Phone, Clock, ShieldCheck, MapPin } from 'lucide-react';
import { SectionReveal } from './SectionReveal';

export const CtaFinal: React.FC = () => {
  const finalWaUrl = createWhatsAppUrl();

  return (
    <section
      id="contato"
      className="bg-obsidian text-ivory relative overflow-hidden py-16 sm:py-20 border-t border-white/10"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <SectionReveal>
          <span className="inline-block border-b-2 border-amber-bright pb-1 text-amber-bright text-xs font-bold tracking-[0.16em] uppercase mb-6">
            Atendimento Direto em Caxias do Sul &amp; Região
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-ivory max-w-4xl mx-auto leading-tight">
            Sua reforma ou manutenção predial com engenharia única e entrega pontual.
          </h2>

          <p className="text-base sm:text-xl text-stone-300 mt-4 max-w-2xl mx-auto leading-relaxed font-normal">
            Fale agora com a Revitta Construção e Reformas pelo WhatsApp ou telefone e agende uma avaliação transparente.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              id="cta-final-whatsapp"
              href={finalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-wa-green hover:bg-wa-green-dark text-white font-bold text-base sm:text-lg px-8 py-4 rounded-xl shadow-xl shadow-wa-green/25 transition-all duration-200 active:scale-[0.98] cursor-pointer"
            >
              <MessageSquare className="w-5 h-5 fill-white" />
              <span>WhatsApp: {COMPANY_INFO.phoneFormatted}</span>
            </a>

            <a
              href={`tel:+${COMPANY_INFO.phoneRaw}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-graphite hover:bg-graphite-light text-ivory font-bold text-base px-7 py-4 rounded-xl border border-white/15 hover:border-amber-bright/60 transition-all duration-200 cursor-pointer"
            >
              <Phone className="w-5 h-5 text-amber-bright" />
              <span>Ligar Agora</span>
            </a>
          </div>

          <div className="mt-14 pt-10 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-5 text-left">
            <div className="flex items-start gap-3 bg-graphite/80 p-5 rounded-xl border border-white/10">
              <Clock className="w-5 h-5 text-amber-bright shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-ivory font-sans">Horário Comercial</h3>
                <p className="text-xs text-stone-300 mt-1">Seg–Sex 07:30–20:30 • Sáb 08:00–14:30</p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-graphite/80 p-5 rounded-xl border border-white/10">
              <ShieldCheck className="w-5 h-5 text-wa-green shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-ivory font-sans">Plantão Emergencial 24h</h3>
                <p className="text-xs text-stone-300 mt-1">Vazamentos graves e falhas elétricas de risco</p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-graphite/80 p-5 rounded-xl border border-white/10">
              <MapPin className="w-5 h-5 text-amber-bright shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-ivory font-sans">Sede em Caxias do Sul</h3>
                <p className="text-xs text-stone-300 mt-1">
                  Rua Pinheiro Machado, 1640 – Centro · Atendimento regional
                </p>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};
