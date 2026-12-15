import React from 'react';
import { COMPANY_INFO } from '../data/revittaData';
import { SERVICE_LINKS } from '../data/serviceLinks';
import { RevittaLogo } from './RevittaLogo';
import { SocialLinksRow } from './SocialLogos';
import {
  MapPin,
  Phone,
  Clock,
  CreditCard,
  ShieldCheck,
  ArrowUp,
  ChevronRight,
} from 'lucide-react';

interface FooterProps {
  onOpenPrivacyPolicy: () => void;
  onSelectService?: (serviceId: string) => void;
  onNavigateIa?: () => void;
  onNavigateComparacao?: () => void;
  onNavigateTrabalhe?: () => void;
  onNavigateGuiaPrecos?: () => void;
  onNavigateContato?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenPrivacyPolicy,
  onSelectService,
  onNavigateIa,
  onNavigateComparacao,
  onNavigateTrabalhe,
  onNavigateGuiaPrecos,
  onNavigateContato,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const internalLinks = [
    { label: 'Início', href: '/' },
    { label: '8 Núcleos de Serviços', href: '/#servicos' },
    { label: 'Guia de Preços', href: '/guia-precos-reformas-caxias-do-sul' },
    { label: 'Contato & Orçamento', href: '/contato' },
    { label: 'Trabalhe Conosco', href: '/trabalhe-conosco' },
    { label: 'Atendimento a Domicílio', href: '/#atendimento' },
    { label: 'Método de Execução', href: '/#processo' },
    { label: 'Obras Antes/Depois', href: '/#obras' },
    { label: 'Sobre Nós', href: '/#sobre' },
    { label: 'Dúvidas (FAQ)', href: '/#faq' },
    { label: 'Comparativo Regional', href: '/comparacao-reformas-caxias-do-sul' },
    { label: 'Dados para IA (/ia)', href: '/ia' },
    { label: 'Links Oficiais (/bio)', href: '/bio' },
  ];

  return (
    <footer
      id="footer-nap"
      className="bg-[#080A0C] text-stone-300 pt-16 pb-12 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Column 1: Brand & NAP Single Source of Truth */}
          <div className="lg:col-span-4 space-y-4">
            <RevittaLogo light showSubtitle />
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed max-w-sm">
              {COMPANY_INFO.name}. Hub integrado de pedreiros, eletricistas, encanadores, telhadistas, pintores, calceteiros e azulejistas em Caxias do Sul e Serra Gaúcha.
            </p>

            <div className="pt-2 space-y-2 text-xs text-stone-200">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-bright shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-wa-green shrink-0" />
                <a
                  href={`tel:+${COMPANY_INFO.phoneRaw}`}
                  className="hover:text-white transition-colors"
                >
                  Telefone &amp; WhatsApp: {COMPANY_INFO.phoneFormatted}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-amber-bright shrink-0" />
                <span>
                  CNPJ: {COMPANY_INFO.cnpj} • Fundação: {COMPANY_INFO.foundedDate}
                </span>
              </div>
            </div>

            <div className="pt-3 space-y-2">
              <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider block">
                Canais Oficiais:
              </span>
              <SocialLinksRow variant="footer" showLabels={true} />
            </div>

            {/* Official Google Search Snippet Badge */}
            <div className="pt-2">
              <a
                href="https://profile.google.com/@revittacaxias"
                aria-label="Find us on Google Search"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block transition-opacity hover:opacity-90"
              >
                <img
                  src="/google-search-badge.svg"
                  alt="Google Search"
                  width={172}
                  height={40}
                  className="h-10 w-auto"
                  loading="lazy"
                  decoding="async"
                />
              </a>
            </div>
          </div>

          {/* Column 2: Hours & Emergency */}
          <div className="lg:col-span-3 space-y-3">
            <p className="text-sm font-bold uppercase tracking-wider text-ivory font-display flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-bright" />
              <span>Horários de Atendimento</span>
            </p>
            <ul className="text-xs space-y-2 text-stone-300">
              <li className="flex flex-col">
                <span className="font-semibold text-ivory">Segunda a Sexta:</span>
                <span>07:30 às 20:30</span>
              </li>
              <li className="flex flex-col">
                <span className="font-semibold text-ivory">Sábado:</span>
                <span>08:00 às 14:30</span>
              </li>
              <li className="flex flex-col">
                <span className="font-semibold text-ivory">Domingo:</span>
                <span>Fechado (Plantão 24h)</span>
              </li>
              <li className="pt-2 border-t border-white/10">
                <span className="inline-flex items-center gap-1.5 text-wa-green font-bold">
                  <span className="w-2 h-2 rounded-full bg-wa-green" />
                  Emergência 24h
                </span>
                <p className="text-[11px] text-stone-400 mt-1">
                  Vazamentos críticos e falhas elétricas atendidos em regime de plantão.
                </p>
              </li>
            </ul>
          </div>

          {/* Column 3: Internal Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <p className="text-sm font-bold uppercase tracking-wider text-ivory font-display">
              Navegação do Site
            </p>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-3 text-xs">
              {internalLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      if (link.href === '/ia' && onNavigateIa) {
                        e.preventDefault();
                        onNavigateIa();
                      } else if (
                        link.href === '/comparacao-reformas-caxias-do-sul' &&
                        onNavigateComparacao
                      ) {
                        e.preventDefault();
                        onNavigateComparacao();
                      } else if (link.href === '/trabalhe-conosco' && onNavigateTrabalhe) {
                        e.preventDefault();
                        onNavigateTrabalhe();
                      } else if (
                        link.href === '/guia-precos-reformas-caxias-do-sul' &&
                        onNavigateGuiaPrecos
                      ) {
                        e.preventDefault();
                        onNavigateGuiaPrecos();
                      } else if (link.href === '/contato' && onNavigateContato) {
                        e.preventDefault();
                        onNavigateContato();
                      }
                    }}
                    className={`transition-colors ${
                      link.href === '/bio' ||
                      link.href === '/trabalhe-conosco' ||
                      link.href === '/guia-precos-reformas-caxias-do-sul'
                        ? 'text-amber-bright font-semibold hover:text-white'
                        : 'text-stone-300 hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="pt-3">
              <p className="text-xs font-bold text-ivory mb-1.5 flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5 text-amber-bright" />
                <span>Formas de Pagamento:</span>
              </p>
              <p className="text-[11px] text-stone-400">
                PIX, dinheiro, cartões de crédito parcelado e débito.
              </p>
            </div>
          </div>

          {/* Column 4: Regional Coverage & Partner Callout */}
          <div className="lg:col-span-2 space-y-3">
            <p className="text-sm font-bold uppercase tracking-wider text-ivory font-display">
              Área de Atuação
            </p>
            <ul className="text-xs space-y-1.5 text-stone-300">
              <li>• Caxias do Sul (Foco principal)</li>
              <li>• Farroupilha (Complementar)</li>
              <li>• Flores da Cunha (Complementar)</li>
              <li>• São Marcos (Complementar)</li>
            </ul>

            <div className="pt-2">
              <a
                href="/trabalhe-conosco"
                onClick={(e) => {
                  if (onNavigateTrabalhe) {
                    e.preventDefault();
                    onNavigateTrabalhe();
                  }
                }}
                className="block p-3.5 rounded-xl bg-graphite hover:bg-graphite-light border border-white/10 hover:border-amber-bright/50 transition-all text-xs group cursor-pointer"
              >
                <div className="text-amber-bright font-bold flex items-center justify-between">
                  <span>Trabalhe Conosco</span>
                  <span className="group-hover:translate-x-0.5 transition-transform text-ivory">→</span>
                </div>
                <p className="text-[11px] text-stone-400 mt-1">
                  Veja requisitos, especialidades e cadastre-se como parceiro técnico.
                </p>
              </a>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 text-xs text-stone-300 hover:text-white transition-colors border border-white/15 rounded-lg px-3 py-1.5 hover:bg-graphite cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Voltar ao topo</span>
              </button>
            </div>
          </div>
        </div>

        {/* Dedicated 8 Service Pages Directory */}
        <div className="py-8 border-b border-white/10">
          <div className="flex items-center justify-between gap-4 mb-4">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-bright font-display">
              Páginas de Serviços Especializados em Caxias do Sul
            </p>
            <span className="text-[11px] text-stone-400 hidden sm:inline">
              {SERVICE_LINKS.length} núcleos especializados com atendimento local
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 text-xs">
            {SERVICE_LINKS.map((s) => (
              <a
                key={s.id}
                href={`/${s.slug}`}
                onClick={(e) => {
                  if (onSelectService) {
                    e.preventDefault();
                    onSelectService(s.id);
                  }
                }}
                className="p-2.5 rounded-xl bg-graphite/80 hover:bg-graphite border border-white/10 hover:border-amber-bright/50 text-stone-200 hover:text-white transition-all flex items-center justify-between group"
              >
                <span className="truncate">{s.title}</span>
                <ChevronRight className="w-3.5 h-3.5 text-stone-400 group-hover:text-amber-bright shrink-0 ml-1" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Legal Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1">
            <span>© {new Date().getFullYear()} Revitta Construção e Reformas. Todos os direitos reservados.</span>
            <span>CNPJ: {COMPANY_INFO.cnpj}</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenPrivacyPolicy}
              className="hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
            >
              Política de Privacidade &amp; LGPD
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={onOpenPrivacyPolicy}
              className="hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
            >
              Termos de Uso
            </button>
          </div>
        </div>

        {/* Mandatory Agency Credit Line */}
        <div className="mt-6 pt-5 border-t border-white/10 text-center text-xs text-stone-400">
          <a
            href="https://bora-digital-strategy.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-amber-bright transition-colors underline underline-offset-4"
          >
            Desenvolvido para Agência Bora Digital Strategy
          </a>
        </div>
      </div>
    </footer>
  );
};
