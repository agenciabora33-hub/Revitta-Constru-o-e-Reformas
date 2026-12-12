import React from 'react';
import { createWhatsAppUrl } from '../data/revittaData';
import { CheckCircle2, MessageSquare, ShieldCheck, DollarSign, Navigation } from 'lucide-react';

export const AtendimentoTransparencia: React.FC = () => {
  const whatsappUrl = createWhatsAppUrl();

  return (
    <section
      id="atendimento"
      aria-labelledby="atendimento-heading"
      className="bg-obsidian text-ivory border-y border-white/10 relative overflow-hidden py-14 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 xl:col-span-7 space-y-5">
            <div className="border-l-2 border-amber-bright pl-3 text-amber-bright text-xs font-bold uppercase tracking-[0.16em]">
              Atendimento em Domicílio &amp; Empresas
            </div>

            <h2
              id="atendimento-heading"
              className="text-fluid-h2 font-bold font-display text-ivory tracking-tight"
            >
              Atendimento técnico transparente do primeiro contato à entrega
            </h2>

            <div className="space-y-4 text-stone-300 text-sm sm:text-base leading-relaxed">
              <p className="font-medium text-stone-100">
                Realizamos triagem rápida pelo WhatsApp sempre que possível e vistoria presencial mediante agendamento no seu imóvel residencial, comercial, industrial ou condomínio.
              </p>
              <p className="text-stone-400">
                Nosso foco é dar clareza técnica para você aprovar sua obra com tranquilidade: escopo definido, lista de insumos, prazo real e nenhuma surpresa financeira no meio do caminho.
              </p>
            </div>

            <ul className="space-y-3 pt-2">
              <li className="flex items-start gap-3 text-xs sm:text-sm text-stone-200">
                <CheckCircle2 className="w-5 h-5 text-amber-bright shrink-0 mt-0.5" />
                <span>Pré-avaliação ágil pelo WhatsApp com análise de fotos, vídeos e metragem</span>
              </li>
              <li className="flex items-start gap-3 text-xs sm:text-sm text-stone-200">
                <CheckCircle2 className="w-5 h-5 text-amber-bright shrink-0 mt-0.5" />
                <span>Equipe uniformizada e ferramental completo levado ao local</span>
              </li>
              <li className="flex items-start gap-3 text-xs sm:text-sm text-stone-200">
                <CheckCircle2 className="w-5 h-5 text-amber-bright shrink-0 mt-0.5" />
                <span>Isenção total da taxa técnica quando o serviço é aprovado e executado</span>
              </li>
            </ul>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-6 xl:col-span-5">
            <div className="bg-graphite rounded-2xl p-6 sm:p-8 border border-white/10 shadow-2xl">
              <h3 className="text-sm sm:text-base font-bold font-display uppercase tracking-wider text-ivory mb-6 border-b border-white/10 pb-4">
                Transparência Comercial com o Cliente
              </h3>

              <div className="space-y-5 text-xs sm:text-sm text-stone-300">
                <div className="space-y-1.5">
                  <h4 className="font-bold text-ivory text-xs sm:text-sm flex items-center gap-2 font-sans">
                    <Navigation className="w-4 h-4 text-amber-bright shrink-0" />
                    <span>Taxa Técnica de Deslocamento</span>
                  </h4>
                  <p className="text-stone-300 leading-relaxed text-xs sm:text-[13px]">
                    Quando há necessidade de visita presencial para diagnóstico e o serviço não é executado, pode haver cobrança pelo deslocamento e avaliação técnica. Ao aprovar e executar o orçamento, essa taxa é totalmente isenta.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="font-bold text-ivory text-xs sm:text-sm flex items-center gap-2 font-sans">
                    <ShieldCheck className="w-4 h-4 text-wa-green shrink-0" />
                    <span>Garantia Formal e Nota Fiscal</span>
                  </h4>
                  <p className="text-stone-300 leading-relaxed text-xs sm:text-[13px]">
                    Todos os serviços possuem garantia contratual prevista em lei e emissão de Nota Fiscal de Serviços eletrônica (CNPJ 50.463.095/0001-58).
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h4 className="font-bold text-ivory text-xs sm:text-sm flex items-center gap-2 font-sans">
                    <DollarSign className="w-4 h-4 text-amber-bright shrink-0" />
                    <span>Formas de Pagamento</span>
                  </h4>
                  <p className="text-stone-300 leading-relaxed text-xs sm:text-[13px]">
                    PIX, dinheiro, cartão de débito e cartão de crédito parcelado conforme condições definidas na proposta.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-white/10">
                <a
                  id="btn-agendar-transparencia"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-wa-green hover:bg-wa-green-dark text-white font-bold py-3.5 px-5 rounded-xl text-sm sm:text-base shadow-lg transition-all active:scale-[0.98]"
                >
                  <MessageSquare className="w-5 h-5 fill-white text-white" />
                  <span>Agendar atendimento no WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
