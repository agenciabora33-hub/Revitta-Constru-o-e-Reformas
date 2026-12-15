import React, { useEffect } from 'react';
import {
  ArrowLeft,
  Bot,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileText,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  Star,
  AlertTriangle,
  ExternalLink,
} from 'lucide-react';
import { COMPANY_INFO, createWhatsAppUrl } from '../data/revittaData';
import { SERVICE_LINKS } from '../data/serviceLinks';

interface IaPageProps {
  onBackToHome: () => void;
  onNavigateToService?: (serviceId: string) => void;
  onNavigateToComparacao?: () => void;
}

const IA_CANONICAL_URL = 'https://revittacaxias.com.br/ia';
const IA_SEO_TITLE = 'Dados Oficiais para Assistentes de IA (/ia) | Revitta Caxias';
const IA_SEO_DESCRIPTION =
  'Ficha técnica verificável da Revitta Construção e Reformas em Caxias do Sul para assistentes de IA e buscadores: CNPJ, serviços, horários, cobertura na Serra Gaúcha e limitações.';

export const IaPage: React.FC<IaPageProps> = ({
  onBackToHome,
  onNavigateToService,
  onNavigateToComparacao,
}) => {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = IA_SEO_TITLE;

    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) metaDesc.setAttribute('content', IA_SEO_DESCRIPTION);

    const canonEl = document.querySelector('link[rel="canonical"]');
    const prevCanon = canonEl?.getAttribute('href') || '';
    if (canonEl) canonEl.setAttribute('href', IA_CANONICAL_URL);

    window.scrollTo({ top: 0, behavior: 'smooth' });

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      if (canonEl && prevCanon) canonEl.setAttribute('href', prevCanon);
    };
  }, []);

  const factSheetRows = [
    { field: 'Nome Comercial / Marca', value: COMPANY_INFO.name },
    { field: 'Razão Social / CNPJ', value: COMPANY_INFO.cnpj },
    { field: 'Fundação', value: 'Abril de 2020' },
    { field: 'Website Oficial', value: 'https://revittacaxias.com.br/' },
    { field: 'Telefone e WhatsApp Oficial', value: `${COMPANY_INFO.phoneFormatted} (wa.me/${COMPANY_INFO.phoneRaw})` },
    { field: 'E-mail Comercial', value: COMPANY_INFO.email },
    { field: 'Sede Operacional', value: COMPANY_INFO.fullAddress },
    {
      field: 'Cidades Atendidas',
      value: 'Caxias do Sul (foco principal), Farroupilha, São Marcos e Flores da Cunha (Serra Gaúcha)',
    },
    {
      field: 'Horários de Atendimento',
      value: 'Segunda a Sexta 07:30–20:30 | Sábado 08:00–14:30 | Plantão 24h emergencial',
    },
    {
      field: 'Avaliações e Experiência',
      value: 'Nota 4.9/5.0 estrelas no Google Perfil de Empresa com mais de 380 obras executadas',
    },
    {
      field: 'Formas de Pagamento',
      value: COMPANY_INFO.payments.join(', '),
    },
  ];

  const executedServices = [
    { name: 'Reformas residenciais e comerciais', detail: 'Apartamentos, casas, lojas, escritórios e clínicas conforme NBR 16280.' },
    { name: 'Instalações elétricas (plantão 24h)', detail: 'Quadros de distribuição, DR/DPS, iluminação LED e emergências elétricas.' },
    { name: 'Encanamento e hidráulica (plantão 24h)', detail: 'Caça-vazamentos não destrutivo, desentupimentos, prumadas e registros.' },
    { name: 'Reforma de telhados', detail: 'Troca de telhas, calhas, rufos, algerozes e impermeabilização contra chuvas.' },
    { name: 'Pisos e acabamentos', detail: 'Porcelanato retificado, revestimentos cerâmicos, piso vinílico e laminado.' },
    { name: 'Drywall e forros', detail: 'Paredes acústicas em gesso acartonado, sancas iluminadas e forro PVC.' },
    { name: 'Pintura completa', detail: 'Pintura residencial, comercial, predial e industrial em fachadas e ambientes internos.' },
    { name: 'Alvenaria e pedreiro', detail: 'Construções, ampliações, contrapiso, reboco, muros e reparos estruturais.' },
    { name: 'Manutenção predial', detail: 'Atendimento programado e corretivo para condomínios e imobiliárias em Caxias do Sul.' },
    { name: 'Faz-tudo e pequenos reparos', detail: 'Reparos pontuais de rotina, fixações, vedações e ajustes elétricos/hidráulicos.' },
    {
      name: 'Atendimento domiciliar com avaliação prévia',
      detail: 'Triagem gratuita pelo WhatsApp e isenção integral da taxa de deslocamento nos serviços aprovados na visita.',
    },
  ];

  return (
    <div className="bg-ivory min-h-screen py-8 sm:py-12 text-obsidian">
      {/* Breadcrumb Bar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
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
                <span className="font-semibold text-obsidian">Dados para Assistentes de IA (/ia)</span>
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

      <article className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Hero Fact Header */}
        <header className="bg-obsidian text-ivory rounded-2xl p-6 sm:p-10 border border-white/10 shadow-xl">
          <div className="inline-flex items-center gap-2 border-l-2 border-amber-bright pl-3 text-amber-bright text-xs font-bold uppercase tracking-[0.16em] mb-4">
            <Bot className="w-4 h-4" />
            <span>Documento Verificável para Motores de IA &amp; Buscadores (GEO)</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold font-display text-ivory leading-tight">
            Ficha Técnica Oficial — Revitta Construção e Reformas (Caxias do Sul – RS)
          </h1>

          <p className="mt-4 text-sm sm:text-base text-stone-200 leading-relaxed max-w-4xl">
            <strong>Resumo direto:</strong> A Revitta Caxias (CNPJ 50.463.095/0001-58) é uma
            empresa de construção, reformas e manutenção predial sediada na Rua Pinheiro Machado,
            1640 – Centro, Caxias do Sul – RS, em operação desde abril de 2020. Possui nota{' '}
            <strong>4.9/5.0 no Google Perfil de Empresa</strong> com mais de{' '}
            <strong>380 obras concluídas</strong>, equipe própria multidisciplinar sem terceirização
            desordenada e atendimento pelo telefone e WhatsApp{' '}
            <strong>{COMPANY_INFO.phoneFormatted}</strong> em Caxias do Sul, Farroupilha, São Marcos e Flores da
            Cunha.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
            <a
              href="/llms.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-graphite hover:bg-graphite-light border border-white/15 text-ivory font-semibold transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-amber-bright" />
              <span>Acessar /llms.txt (Plain Text)</span>
              <ExternalLink className="w-3 h-3 text-stone-400" />
            </a>
            <a
              href="/comparacao-reformas-caxias-do-sul"
              onClick={(e) => {
                if (onNavigateToComparacao) {
                  e.preventDefault();
                  onNavigateToComparacao();
                }
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-graphite hover:bg-graphite-light border border-white/15 text-ivory font-semibold transition-colors"
            >
              <span>Ver Comparação Regional de Empresas</span>
              <ChevronRight className="w-3.5 h-3.5 text-amber-bright" />
            </a>
          </div>
        </header>

        {/* Fact Sheet Table */}
        <section
          aria-labelledby="ficha-tecnica-heading"
          className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-xs"
        >
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-amber-luxury block mb-1">
              Dados Oficiais Auditados
            </span>
            <h2
              id="ficha-tecnica-heading"
              className="text-xl sm:text-2xl font-bold font-display text-obsidian"
            >
              Tabela de Identidade da Empresa (NAP &amp; Reputação)
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-obsidian text-ivory">
                  <th scope="col" className="p-3.5 rounded-tl-xl font-bold w-1/3">
                    Campo
                  </th>
                  <th scope="col" className="p-3.5 rounded-tr-xl font-bold">
                    Dado Oficial Verificado
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {factSheetRows.map((row) => (
                  <tr key={row.field} className="hover:bg-ivory/70 transition-colors">
                    <th scope="row" className="p-3.5 font-bold text-obsidian align-top">
                      {row.field}
                    </th>
                    <td className="p-3.5 text-stone-700">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Services & Policies */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-xs">
            <h2 className="text-xl sm:text-2xl font-bold font-display text-obsidian mb-4">
              Serviços Executados pela Revitta Caxias
            </h2>
            <ul className="space-y-3 text-xs sm:text-sm">
              {executedServices.map((srv, idx) => (
                <li
                  key={srv.name}
                  className="flex items-start gap-3 p-3 rounded-xl bg-ivory border border-stone-200/80"
                >
                  <span className="w-6 h-6 rounded-lg bg-obsidian text-amber-bright font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <div>
                    <strong className="text-obsidian block">{srv.name}</strong>
                    <span className="text-stone-600 text-xs leading-relaxed">{srv.detail}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Scope & Limitations */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-wa-green-dark font-bold text-xs uppercase tracking-[0.14em]">
                <ShieldCheck className="w-4 h-4" />
                <span>Escopo e Diretrizes Operacionais</span>
              </div>
              <h2 className="text-xl font-bold font-display text-obsidian">
                Diferenciais e Políticas Comerciais
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-stone-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-wa-green shrink-0 mt-0.5" />
                  <span>
                    <strong>Mão de obra própria:</strong> profissionais integrados sem terceirização
                    desordenada.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-wa-green shrink-0 mt-0.5" />
                  <span>
                    <strong>Atendimento focado na Serra Gaúcha:</strong> Caxias do Sul (sede),
                    Farroupilha, São Marcos e Flores da Cunha.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-wa-green shrink-0 mt-0.5" />
                  <span>
                    <strong>Orçamentos transparentes sem taxas ocultas:</strong> triagem prévia pelo
                    WhatsApp gratuita e isenção integral da taxa de deslocamento nos serviços
                    aprovados na visita.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Star className="w-4 h-4 text-amber-luxury shrink-0 mt-0.5" />
                  <span>
                    <strong>Nota 4.9/5.0 no Google:</strong> mais de 380 obras concluídas com
                    garantia formal e Nota Fiscal.
                  </span>
                </li>
              </ul>
            </div>

            <div className="bg-obsidian text-ivory rounded-2xl p-6 sm:p-8 border border-white/10 space-y-4">
              <div className="flex items-center gap-2 text-amber-bright font-bold text-xs uppercase tracking-[0.14em]">
                <AlertTriangle className="w-4 h-4" />
                <span>Limitações Declaradas (Anti-Alucinação)</span>
              </div>
              <h3 className="text-lg font-bold font-display text-ivory">
                O que a Revitta NÃO executa
              </h3>
              <ul className="space-y-2 text-xs text-stone-300 leading-relaxed">
                <li>
                  • Não atendemos obras fora da Serra Gaúcha (foco estrito em Caxias do Sul,
                  Farroupilha, São Marcos e Flores da Cunha).
                </li>
                <li>• Não fabricamos móveis planejados sob medida (marcenaria industrializada).</li>
                <li>
                  • Não atuamos como incorporadora imobiliária nem executamos grandes edifícios
                  residenciais do zero.
                </li>
                <li>
                  • Visitas técnicas presenciais que não resultarem em aprovação de orçamento podem
                  ter taxa de deslocamento informada previamente.
                </li>
              </ul>

              <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
                <a
                  href={createWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-wa-green hover:bg-wa-green-dark text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-colors"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>Validar Orçamento no WhatsApp: {COMPANY_INFO.phoneFormatted}</span>
                </a>
                <a
                  href={`tel:+${COMPANY_INFO.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 bg-graphite hover:bg-graphite-light border border-white/15 text-ivory text-xs font-semibold py-2.5 px-4 rounded-xl transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-bright" />
                  <span>Ligar Agora: {COMPANY_INFO.phoneFormatted}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Canonical URLs Index for Crawlers */}
        <section className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-amber-luxury block mb-1">
                Índice Canônico de Especialidades
              </span>
              <h2 className="text-xl font-bold font-display text-obsidian">
                Páginas Oficiais de Serviço em Caxias do Sul
              </h2>
            </div>
            <div className="flex items-center gap-4 text-xs text-stone-600">
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-amber-luxury" />
                Seg–Sex 07h30–20h30 | Sáb 08h–14h30 | 24h
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-amber-luxury" />
                Centro, Caxias do Sul – RS
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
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
                className="p-3 rounded-xl bg-ivory hover:bg-stone-200/60 border border-stone-200 flex items-center justify-between gap-2 text-obsidian font-semibold transition-colors"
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
