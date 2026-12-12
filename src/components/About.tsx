import React from 'react';
import { COMPANY_INFO, createWhatsAppUrl } from '../data/revittaData';
import { SocialLinksRow } from './SocialLogos';
import { ShieldCheck, CheckCircle2, MessageSquare } from 'lucide-react';
import { SectionReveal } from './SectionReveal';

export const About: React.FC = () => {
  return (
    <section
      id="sobre"
      className="bg-white relative overflow-hidden py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Visual & Entity Credential Column */}
          <div className="lg:col-span-5 space-y-4">
            <SectionReveal yOffset={20}>
              <div className="relative bg-obsidian rounded-2xl overflow-hidden border border-stone-800 shadow-2xl">
                <figure className="relative bg-gradient-to-b from-graphite to-obsidian flex flex-col items-center justify-center p-8 overflow-hidden border-b border-white/10">
                  <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-2xl bg-white/5 border border-amber-luxury/30 p-3 shadow-xl flex items-center justify-center">
                    <img
                      src="/img/logo-revitta-416.webp"
                      alt="Revitta Construção e Reformas em Caxias do Sul"
                      width={208}
                      height={208}
                      className="w-full h-full object-contain filter drop-shadow-md"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </figure>

                <div className="p-5 bg-obsidian text-ivory space-y-2">
                  <div className="flex items-center justify-between text-xs border-b border-white/10 pb-2">
                    <span className="text-stone-400 font-medium">Razão &amp; CNPJ</span>
                    <span className="text-amber-bright font-bold">{COMPANY_INFO.cnpj}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs border-b border-white/10 pb-2">
                    <span className="text-stone-400 font-medium">Fundação</span>
                    <span className="font-bold text-ivory">Abril de 2020 · Caxias do Sul - RS</span>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-0.5">
                    <span className="text-stone-400 font-medium">Sede Operacional</span>
                    <span className="font-semibold text-stone-200">Rua Pinheiro Machado, 1640</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 bg-ivory p-4 rounded-xl border border-stone-200 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-wa-green/15 text-wa-green flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-wa-green" />
                </div>
                <p className="text-xs text-obsidian font-medium leading-relaxed">
                  Garantia contratual prevista em lei, emissão de Nota Fiscal eletrônica e suporte pós-entrega direto pelo WhatsApp.
                </p>
              </div>
            </SectionReveal>
          </div>

          {/* Narrative & Authority Column */}
          <div className="lg:col-span-7 space-y-6">
            <SectionReveal delay={0.1}>
              <div className="border-l-2 border-amber-luxury pl-3 text-amber-luxury text-xs font-bold tracking-[0.16em] uppercase">
                Hub Multidisciplinar na Serra Gaúcha
              </div>

              <h2 className="text-fluid-h2 font-bold font-display text-obsidian tracking-tight mt-3">
                Tudo resolvido em uma única gestão técnica, do reparo à grande reforma
              </h2>

              <p className="text-base sm:text-lg text-stone-600 leading-relaxed font-normal mt-4">
                Desde abril de 2020, com base no Centro de Caxias do Sul, a <strong className="text-obsidian">Revitta Construção e Reformas</strong> conecta todas as profissões essenciais da obra sob um único padrão de qualidade: <strong className="text-obsidian">pedreiros, eletricistas, encanadores, telhadistas, pintores, calceteiros e azulejistas</strong> trabalhando de forma sincronizada para residências, comércios, indústrias, condomínios e imobiliárias.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="p-4 rounded-xl bg-ivory border border-stone-200/80 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-wa-green shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-obsidian font-sans">Equipe Própria &amp; Padronizada</h3>
                    <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                      Mais de 50 profissionais habilitados e uniformizados, sem improviso de terceirizações soltas.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-ivory border border-stone-200/80 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-wa-green shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-obsidian font-sans">Canteiro Limpo &amp; Isolado</h3>
                    <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                      Proteção total de elevadores, corredores, pisos preservados e recolhimento diário de entulho.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-ivory border border-stone-200/80 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-wa-green shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-obsidian font-sans">Preparado p/ o Clima da Serra</h3>
                    <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                      Insumos dimensionados para enfrentar umidade, frio intenso, ventanias e granizo em Caxias do Sul.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-ivory border border-stone-200/80 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-wa-green shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-obsidian font-sans">Conformidade &amp; Plantão 24h</h3>
                    <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                      Atendimento normatizado ABNT NBR 16280 / NR-10 / NR-35 e suporte emergencial 24 horas.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-6 flex justify-start">
                <a
                  href={createWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 bg-obsidian hover:bg-graphite text-ivory font-bold py-4 px-8 rounded-xl text-sm transition-all duration-200 shadow-md active:scale-[0.98] cursor-pointer border border-white/10"
                >
                  <MessageSquare className="w-4 h-4 text-wa-green" />
                  <span>Conversar com nossa Engenharia no WhatsApp</span>
                </a>
              </div>

              <div className="pt-8 border-t border-stone-200 mt-4">
                <div className="mb-3 text-left">
                  <span className="text-xs font-bold text-obsidian uppercase tracking-wider block">
                    Canais Oficiais da Revitta
                  </span>
                  <p className="text-xs text-stone-600 mt-0.5">
                    Acompanhe obras em andamento e avaliações verificadas no Google.
                  </p>
                </div>
                <SocialLinksRow variant="cards" />
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
