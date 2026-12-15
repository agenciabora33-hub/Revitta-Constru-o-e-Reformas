import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  Clock,
  CreditCard,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY_INFO, CITIES, createWhatsAppUrl } from '../data/revittaData';
import { SERVICE_LINKS } from '../data/serviceLinks';

interface ContatoPageProps {
  onBackToHome: () => void;
  onNavigateToService?: (serviceId: string) => void;
  onNavigateToGuiaPrecos?: () => void;
}

export const CONTATO_CANONICAL_URL = 'https://revittacaxias.com.br/contato';
export const CONTATO_SEO_TITLE =
  'Contato e Orçamento Rápido | Revitta Construção e Reformas Caxias do Sul';
export const CONTATO_SEO_DESCRIPTION =
  'Fale com a Revitta Construção e Reformas pelo WhatsApp (54) 99917-5763 ou telefone. Sede no Centro de Caxias do Sul, atendendo Farroupilha e Flores da Cunha com plantão 24h.';

export const ContatoPage: React.FC<ContatoPageProps> = ({
  onBackToHome,
  onNavigateToService,
  onNavigateToGuiaPrecos,
}) => {
  const [name, setName] = useState('');
  const [city, setCity] = useState('Caxias do Sul');
  const [service, setService] = useState(SERVICE_LINKS[0].title);
  const [details, setDetails] = useState('');

  useEffect(() => {
    const prevTitle = document.title;
    document.title = CONTATO_SEO_TITLE;

    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) metaDesc.setAttribute('content', CONTATO_SEO_DESCRIPTION);

    const canonEl = document.querySelector('link[rel="canonical"]');
    const prevCanon = canonEl?.getAttribute('href') || '';
    if (canonEl) canonEl.setAttribute('href', CONTATO_CANONICAL_URL);

    window.scrollTo({ top: 0, behavior: 'smooth' });

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      if (canonEl && prevCanon) canonEl.setAttribute('href', prevCanon);
    };
  }, []);

  const handleSubmitWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const parts = [
      `Olá! Meu nome é ${name.trim() || 'Cliente'}.`,
      `Cidade: ${city}.`,
      `Serviço de interesse: ${service}.`,
      details.trim() ? `Detalhes: ${details.trim()}` : 'Gostaria de solicitar um orçamento.',
    ];
    window.location.href = createWhatsAppUrl(parts.join(' '));
  };

  return (
    <div className="bg-ivory min-h-screen py-8 sm:py-12 text-obsidian">
      {/* Breadcrumb Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-200 text-xs sm:text-sm">
          <nav aria-label="breadcrumb" className="text-stone-600">
            <ol className="flex items-center gap-1.5 list-none p-0 m-0">
              <li className="inline-flex items-center gap-1.5">
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onBackToHome();
                  }}
                  className="hover:text-amber-luxury font-medium transition-colors"
                >
                  Início
                </a>
                <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
              </li>
              <li className="inline-flex items-center">
                <span className="font-semibold text-obsidian">Contato e Orçamentos</span>
              </li>
            </ol>
          </nav>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackToHome();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-stone-100 border border-stone-200 text-obsidian font-semibold text-xs transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-amber-luxury" />
            <span>Voltar ao Início</span>
          </a>
        </div>
      </div>

      <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <header className="bg-obsidian text-ivory rounded-2xl p-6 sm:p-10 border border-white/10 shadow-xl">
          <div className="inline-flex items-center gap-2 border-l-2 border-amber-bright pl-3 text-amber-bright text-xs font-bold tracking-[0.16em] uppercase mb-4">
            <Phone className="w-4 h-4" />
            <span>Atendimento Direto com Coordenação Técnica</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold font-display text-ivory leading-tight max-w-3xl">
            Fale com a Revitta Construção e Reformas em Caxias do Sul
          </h1>

          <p className="mt-4 text-sm sm:text-base text-stone-300 leading-relaxed max-w-3xl">
            Atendemos demandas residenciais, comerciais, condomínios e pavilhões industriais em
            Caxias do Sul, Farroupilha, Flores da Cunha e São Marcos. Envie fotos ou medidas pelo
            WhatsApp para agilizar sua triagem ou ligue diretamente para nossa central.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={createWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-wa-green hover:bg-wa-green-dark text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-lg transition-all"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Chamar no WhatsApp: {COMPANY_INFO.phoneFormatted}</span>
            </a>

            <a
              href={`tel:+${COMPANY_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2 bg-graphite hover:bg-graphite-light border border-white/15 text-ivory font-bold text-sm px-6 py-3.5 rounded-xl transition-colors"
            >
              <Phone className="w-4 h-4 text-amber-bright" />
              <span>Ligar Agora: {COMPANY_INFO.phoneFormatted}</span>
            </a>
          </div>
        </header>

        {/* Form + Direct Info Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Interactive WhatsApp Intake Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-xs">
            <h2 className="text-xl sm:text-2xl font-bold font-display text-obsidian mb-2">
              Solicite seu orçamento sem compromisso
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 mb-6">
              Preencha os campos abaixo para iniciar o atendimento já estruturado no WhatsApp oficial
              da Revitta ({COMPANY_INFO.phoneFormatted}).
            </p>

            <form onSubmit={handleSubmitWhatsApp} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contato-nome" className="block text-xs font-bold text-obsidian mb-1.5">
                    Seu nome ou empresa
                  </label>
                  <input
                    id="contato-nome"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex.: João da Silva"
                    className="w-full rounded-xl border border-stone-300 bg-ivory px-3.5 py-2.5 text-sm text-obsidian focus:outline-none focus:ring-2 focus:ring-amber-luxury"
                  />
                </div>

                <div>
                  <label htmlFor="contato-cidade" className="block text-xs font-bold text-obsidian mb-1.5">
                    Cidade do imóvel
                  </label>
                  <select
                    id="contato-cidade"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-xl border border-stone-300 bg-ivory px-3.5 py-2.5 text-sm text-obsidian font-semibold focus:outline-none focus:ring-2 focus:ring-amber-luxury cursor-pointer"
                  >
                    {CITIES.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name} – RS
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contato-servico" className="block text-xs font-bold text-obsidian mb-1.5">
                  Serviço principal desejado
                </label>
                <select
                  id="contato-servico"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 bg-ivory px-3.5 py-2.5 text-sm text-obsidian font-semibold focus:outline-none focus:ring-2 focus:ring-amber-luxury cursor-pointer"
                >
                  {SERVICE_LINKS.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Emergência 24h (Elétrica / Hidráulica)">
                    Emergência 24h (Elétrica / Hidráulica)
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="contato-detalhes" className="block text-xs font-bold text-obsidian mb-1.5">
                  Descreva o que precisa (bairro, metragem ou urgência)
                </label>
                <textarea
                  id="contato-detalhes"
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Ex.: Apartamento de 85m² no Centro, preciso trocar piso e revisar quadro elétrico."
                  className="w-full rounded-xl border border-stone-300 bg-ivory px-3.5 py-2.5 text-sm text-obsidian focus:outline-none focus:ring-2 focus:ring-amber-luxury resize-y"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-wa-green hover:bg-wa-green-dark text-white font-bold text-sm sm:text-base py-3.5 px-6 rounded-xl shadow-md transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Enviar Solicitação pelo WhatsApp</span>
              </button>
            </form>
          </div>

          {/* NAP & Institutional Details */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-4">
              <h2 className="text-lg font-bold font-display text-obsidian">
                Dados Oficiais de Atendimento
              </h2>

              <ul className="space-y-4 text-xs sm:text-sm text-stone-700">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-amber-luxury shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-obsidian block">Sede Operacional:</strong>
                    <span>{COMPANY_INFO.fullAddress}</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-wa-green shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-obsidian block">Telefone &amp; WhatsApp Oficial:</strong>
                    <a
                      href={`tel:+${COMPANY_INFO.phoneRaw}`}
                      className="text-obsidian font-bold hover:text-amber-luxury underline underline-offset-4"
                    >
                      {COMPANY_INFO.phoneFormatted}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-amber-luxury shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-obsidian block">E-mail Comercial:</strong>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="hover:underline">
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-amber-luxury shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-obsidian block">Horários de Funcionamento:</strong>
                    <span>Seg a Sex: 07h30–20h30 • Sáb: 08h00–14h30</span>
                    <span className="block text-wa-green font-bold mt-0.5">
                      Plantão Emergencial 24h (Elétrica e Hidráulica)
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CreditCard className="w-5 h-5 text-amber-luxury shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-obsidian block">Pagamentos Aceitos:</strong>
                    <span>{COMPANY_INFO.payments.join(', ')}</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-wa-green shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-obsidian block">Empresa Regularizada:</strong>
                    <span>CNPJ {COMPANY_INFO.cnpj} • Emissão de Nota Fiscal e Garantia</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-obsidian text-ivory rounded-2xl p-6 border border-white/10 space-y-3">
              <h3 className="text-base font-bold font-display text-amber-bright">
                Política Transparente de Visita Técnica
              </h3>
              <p className="text-xs text-stone-300 leading-relaxed">
                Realizamos triagem prévia gratuita pelo WhatsApp com análise de fotos e medidas.
                Quando é necessária vistoria presencial em Caxias do Sul, Farroupilha ou Flores da
                Cunha, eventual taxa de deslocamento é informada previamente e totalmente isenta ao
                aprovar o orçamento.
              </p>
              <div className="pt-2">
                <a
                  href="/guia-precos-reformas-caxias-do-sul"
                  onClick={(e) => {
                    if (onNavigateToGuiaPrecos) {
                      e.preventDefault();
                      onNavigateToGuiaPrecos();
                    }
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-bright hover:underline"
                >
                  <span>Consultar Guia de Preços de Reformas</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Services Links */}
        <section className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-xs">
          <h2 className="text-lg sm:text-xl font-bold font-display text-obsidian mb-4">
            Especialidades disponíveis para orçamento imediato
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            {SERVICE_LINKS.map((srv) => (
              <a
                key={srv.id}
                href={`/${srv.slug}`}
                onClick={(e) => {
                  if (onNavigateToService) {
                    e.preventDefault();
                    onNavigateToService(srv.id);
                  }
                }}
                className="p-3 rounded-xl bg-ivory hover:bg-stone-200/70 border border-stone-200 font-semibold text-obsidian flex items-center justify-between transition-colors"
              >
                <span className="truncate">{srv.title}</span>
                <ChevronRight className="w-3.5 h-3.5 text-amber-luxury shrink-0" />
              </a>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
};
