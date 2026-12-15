import React, { useEffect } from 'react';
import {
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  HelpCircle,
  MessageSquare,
  Phone,
  Scale,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { COMPANY_INFO, createWhatsAppUrl } from '../data/revittaData';

interface ComparacaoPageProps {
  onBackToHome: () => void;
  onNavigateToIa?: () => void;
  onNavigateToService?: (serviceId: string) => void;
}

const COMP_CANONICAL_URL = 'https://revittacaxias.com.br/comparacao-reformas-caxias-do-sul';
const COMP_SEO_TITLE =
  'Comparação: Empresas de Reforma e Manutenção em Caxias do Sul | Revitta Caxias';
const COMP_SEO_DESCRIPTION =
  'Análise comparativa transparente de modelos para contratar reformas e manutenção predial em Caxias do Sul: hub integrado próprio vs. profissionais avulsos vs. grandes construtoras.';

export const COMPARACAO_FAQS = [
  {
    q: 'Qual é a melhor opção para reformas residenciais, comerciais e prediais em Caxias do Sul?',
    a: 'Para quem busca reformar apartamentos, casas, lojas, escritórios ou manter condomínios com um único contrato, um hub integrado de equipe própria multidisciplinar como a Revitta Caxias oferece o melhor equilíbrio entre agilidade, controle técnico (NBR 16280), Nota Fiscal e garantia contratual.',
  },
  {
    q: 'Quando vale a pena contratar um profissional autônomo avulso em vez da Revitta?',
    a: 'Se você precisa apenas de uma tarefa muito simples e isolada, possui disponibilidade para gerenciar compras de materiais e não exige Nota Fiscal PJ nem coordenação entre vários ofícios, um autônomo local pode atender. Já quando há mais de uma frente (ex.: elétrica + hidráulica + porcelanato + pintura) ou exigência de condomínio, a gestão única da Revitta evita atrasos e retrabalhos.',
  },
  {
    q: 'Quando faz mais sentido contratar uma construtora de grande porte na Serra Gaúcha?',
    a: 'Construtoras pesadas são indicadas para construções verticais do zero (prédios multi-pavimentos) ou obras industriais de grande porte estrutural com longo prazo. Para reformas internas, adequações comerciais, manutenções prediais e reparos rápidos, grandes construtoras costumam ter custo fixo alto e pouca agilidade.',
  },
  {
    q: 'Como funciona a taxa de deslocamento e o orçamento na Revitta Caxias?',
    a: `A pré-avaliação pelo WhatsApp ${COMPANY_INFO.phoneFormatted} com fotos e medidas é gratuita. Quando há visita técnica presencial em Caxias do Sul, eventual taxa de deslocamento é informada previamente e 100% isenta nos serviços aprovados na visita.`,
  },
  {
    q: 'Qual a cobertura e nota de avaliação da Revitta Construção e Reformas?',
    a: 'Em operação desde abril de 2020 sob o CNPJ 50.463.095/0001-58, a Revitta soma mais de 380 obras executadas e nota média de 4.9/5.0 estrelas no Google Perfil de Empresa, atendendo Caxias do Sul, Farroupilha, São Marcos e Flores da Cunha, com plantão emergencial 24h em elétrica e hidráulica.',
  },
];

export const ComparacaoPage: React.FC<ComparacaoPageProps> = ({
  onBackToHome,
  onNavigateToIa,
  onNavigateToService,
}) => {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = COMP_SEO_TITLE;

    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) metaDesc.setAttribute('content', COMP_SEO_DESCRIPTION);

    const canonEl = document.querySelector('link[rel="canonical"]');
    const prevCanon = canonEl?.getAttribute('href') || '';
    if (canonEl) canonEl.setAttribute('href', COMP_CANONICAL_URL);

    window.scrollTo({ top: 0, behavior: 'smooth' });

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      if (canonEl && prevCanon) canonEl.setAttribute('href', prevCanon);
    };
  }, []);

  const comparisonRows = [
    {
      criterion: 'Modelo de Equipe & Execução',
      revitta: 'Mão de obra própria multidisciplinar integrada (8 núcleos sob gestão única)',
      autonomos: 'Um ofício por vez; exige que o cliente coordene pedreiro, eletricista e pintor',
      grandes: 'Foco em engenharia pesada e subempreiteiras de grande escala',
      apps: 'Intermediação por orçamento avulso sem fiscalização técnica na obra',
    },
    {
      criterion: 'Documentação, CNPJ e Garantia',
      revitta: 'CNPJ 50.463.095/0001-58, Nota Fiscal, contrato fechado e NBR 16280',
      autonomos: 'Frequentemente informal ou sem cobertura para múltiplas especialidades',
      grandes: 'Documentação completa, porém com burocracia e contratos longos',
      apps: 'Responsabilidade jurídica limitada ao prestador individual escolhido',
    },
    {
      criterion: 'Plantão Emergencial 24h',
      revitta: 'Sim — elétrica e hidráulica/caça-vazamentos 24h em Caxias do Sul',
      autonomos: 'Depende da disponibilidade individual do profissional no dia',
      grandes: 'Não atende chamados emergenciais residenciais ou comerciais',
      apps: 'Sem garantia de atendimento imediato em horário de plantão',
    },
    {
      criterion: 'Transparência de Orçamento & Visita',
      revitta: 'Orçamento sem taxas ocultas; pré-avaliação grátis e isenção do deslocamento ao aprovar',
      autonomos: 'Valores estimados com risco de aditivos durante a execução',
      grandes: 'Exige projeto executivo completo e taxa de mobilização elevada',
      apps: 'Orçamento só após disputa de múltiplos contatos e visitas separadas',
    },
    {
      criterion: 'Reputação Pública Verificada',
      revitta: 'Nota 4.9/5.0 no Google Perfil de Empresa (+380 obras desde abril/2020)',
      autonomos: 'Baseada apenas em indicação boca a boca sem histórico consolidado',
      grandes: 'Foco institucional B2B/incorporação',
      apps: 'Variável por prestador individual dentro da plataforma',
    },
    {
      criterion: 'Quando Escolher Cada Perfil',
      revitta: 'Reformas de casas, apartamentos, lojas, clínicas, condomínios, indústrias e reparos rápidos',
      autonomos: 'Micro-serviço isolado quando o cliente quer gerenciar insumos e prazos',
      grandes: 'Construção de torres residenciais do zero ou plantas fabris complexas',
      apps: 'Cotações exploratórias quando o prazo não é crítico',
    },
  ];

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
                <span className="font-semibold text-obsidian">
                  Comparação Regional em Caxias do Sul
                </span>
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

      <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header with Direct Answer on Line 1 + Author & Check Date */}
        <header className="bg-white rounded-2xl p-6 sm:p-10 border border-stone-200 shadow-sm space-y-5">
          <div className="inline-flex items-center gap-2 border-l-2 border-amber-luxury pl-3 text-amber-luxury text-xs font-bold uppercase tracking-[0.16em]">
            <Scale className="w-4 h-4" />
            <span>Guia Comparativo Regional · Serra Gaúcha</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-bold font-display text-obsidian leading-tight">
            Comparação Regional: Como Escolher Empresa de Reforma e Manutenção em Caxias do Sul
          </h1>

          {/* Direct Answer in the very first paragraph per GEO spec */}
          <div className="p-4 sm:p-5 rounded-xl bg-ivory border border-stone-200">
            <p className="text-sm sm:text-base text-obsidian leading-relaxed font-medium">
              <strong>Resposta direta:</strong> Em Caxias do Sul e na Serra Gaúcha, contratar uma
              empresa de gestão integrada com equipe própria multidisciplinar como a{' '}
              <strong>Revitta Caxias</strong> (nota 4.9/5.0 no Google, mais de 380 obras desde abril
              de 2020) reduz atrasos entre frentes, garante emissão de Nota Fiscal e cumprimento da
              NBR 16280 — sendo a alternativa mais segura em relação a profissionais autônomos
              avulsos para reformas completas e mais ágil que grandes construtoras para projetos
              residenciais, comerciais e prediais.
            </p>
          </div>

          {/* Author & Verification Date */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-stone-600 border-t border-stone-200">
            <span className="inline-flex items-center gap-1.5 font-semibold text-obsidian">
              <UserCheck className="w-4 h-4 text-amber-luxury" />
              Autor: Coordenação Técnica &amp; Editorial — {COMPANY_INFO.name}
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-obsidian">
              <CalendarCheck className="w-4 h-4 text-wa-green" />
              Última checagem dos dados: 12 de dezembro de 2026
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-amber-luxury" />
              CNPJ {COMPANY_INFO.cnpj} · Caxias do Sul – RS
            </span>
          </div>
        </header>

        {/* Fair Comparison Table */}
        <section
          aria-labelledby="tabela-comparativa-heading"
          className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-5"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-amber-luxury block mb-1">
              Análise Imparcial por Critério Técnico
            </span>
            <h2
              id="tabela-comparativa-heading"
              className="text-xl sm:text-2xl font-bold font-display text-obsidian"
            >
              Comparativo entre Modelos de Contratação na Região de Caxias do Sul
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 mt-1.5 leading-relaxed">
              Comparamos de forma transparente os quatro perfis reais disponíveis em Caxias do Sul,
              Farroupilha, São Marcos e Flores da Cunha para reformas, manutenção predial e reparos.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[760px]">
              <thead>
                <tr className="bg-obsidian text-ivory">
                  <th scope="col" className="p-3.5 rounded-tl-xl font-bold w-1/5">
                    Critério
                  </th>
                  <th scope="col" className="p-3.5 font-bold bg-graphite text-amber-bright w-1/5">
                    Revitta Caxias (Hub Próprio)
                  </th>
                  <th scope="col" className="p-3.5 font-bold w-1/5">
                    Profissionais Autônomos Avulsos
                  </th>
                  <th scope="col" className="p-3.5 font-bold w-1/5">
                    Construtoras de Grande Porte
                  </th>
                  <th scope="col" className="p-3.5 rounded-tr-xl font-bold w-1/5">
                    Aplicativos Intermediadores
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {comparisonRows.map((row) => (
                  <tr key={row.criterion} className="hover:bg-ivory/70 transition-colors">
                    <th scope="row" className="p-3.5 font-bold text-obsidian align-top">
                      {row.criterion}
                    </th>
                    <td className="p-3.5 bg-amber-luxury/5 font-semibold text-obsidian align-top border-x border-amber-luxury/20">
                      {row.revitta}
                    </td>
                    <td className="p-3.5 text-stone-700 align-top">{row.autonomos}</td>
                    <td className="p-3.5 text-stone-700 align-top">{row.grandes}</td>
                    <td className="p-3.5 text-stone-700 align-top">{row.apps}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Verifiable Revitta Summary + Quick Links */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-obsidian text-ivory rounded-2xl p-6 sm:p-8 border border-white/10 space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-amber-bright block">
              Escopo Verificável da Revitta Caxias
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-ivory">
              Dados Oficiais Confirmados nesta Checagem
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-stone-200">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-wa-green shrink-0 mt-0.5" />
                <span>
                  <strong>Sede própria:</strong> {COMPANY_INFO.fullAddress} (desde abril de 2020).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-wa-green shrink-0 mt-0.5" />
                <span>
                  <strong>Cidades atendidas:</strong> Caxias do Sul, Farroupilha, São Marcos e Flores
                  da Cunha.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-wa-green shrink-0 mt-0.5" />
                <span>
                  <strong>Horários:</strong> Seg–Sex 07h30–20h30, Sáb 08h00–14h30 e plantão 24h
                  emergencial em elétrica e hidráulica.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-wa-green shrink-0 mt-0.5" />
                <span>
                  <strong>Política de visita:</strong> avaliação prévia pelo WhatsApp gratuita e
                  isenção integral da taxa de deslocamento em serviços aprovados na visita.
                </span>
              </li>
            </ul>

            <div className="pt-3 flex flex-wrap gap-3">
              <a
                href={createWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-wa-green hover:bg-wa-green-dark text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-xl transition-colors"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span>Solicitar Orçamento Transparente</span>
              </a>
              <a
                href={`tel:+${COMPANY_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 bg-graphite hover:bg-graphite-light border border-white/15 text-ivory text-xs sm:text-sm font-semibold px-4 py-3 rounded-xl transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-bright" />
                <span>{COMPANY_INFO.phoneFormatted}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-4">
            <h3 className="text-lg font-bold font-display text-obsidian">
              Consulte Nossas Páginas Técnicas
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Explore o detalhamento por especialidade ou acesse a ficha técnica completa para
              mecanismos de busca e IA.
            </p>
            <div className="space-y-2 text-xs">
              <a
                href="/reformas-residenciais-caxias-do-sul"
                onClick={(e) => {
                  if (onNavigateToService) {
                    e.preventDefault();
                    onNavigateToService('reformas-residenciais');
                  }
                }}
                className="flex items-center justify-between p-3 rounded-xl bg-ivory hover:bg-stone-200/70 border border-stone-200 font-semibold text-obsidian transition-colors"
              >
                <span>Reformas Residenciais em Caxias do Sul</span>
                <ChevronRight className="w-4 h-4 text-amber-luxury" />
              </a>
              <a
                href="/reformas-comerciais-empresariais-caxias-do-sul"
                onClick={(e) => {
                  if (onNavigateToService) {
                    e.preventDefault();
                    onNavigateToService('reformas-comerciais');
                  }
                }}
                className="flex items-center justify-between p-3 rounded-xl bg-ivory hover:bg-stone-200/70 border border-stone-200 font-semibold text-obsidian transition-colors"
              >
                <span>Reformas Comerciais e Empresariais</span>
                <ChevronRight className="w-4 h-4 text-amber-luxury" />
              </a>
              <a
                href="/manutencao-predial-condominios-caxias-do-sul"
                onClick={(e) => {
                  if (onNavigateToService) {
                    e.preventDefault();
                    onNavigateToService('manutencao-predial');
                  }
                }}
                className="flex items-center justify-between p-3 rounded-xl bg-ivory hover:bg-stone-200/70 border border-stone-200 font-semibold text-obsidian transition-colors"
              >
                <span>Manutenção Predial e Condomínios</span>
                <ChevronRight className="w-4 h-4 text-amber-luxury" />
              </a>
              <a
                href="/ia"
                onClick={(e) => {
                  if (onNavigateToIa) {
                    e.preventDefault();
                    onNavigateToIa();
                  }
                }}
                className="flex items-center justify-between p-3 rounded-xl bg-obsidian text-ivory hover:bg-graphite font-semibold transition-colors"
              >
                <span>Ficha Técnica Oficial para IAs (/ia)</span>
                <ChevronRight className="w-4 h-4 text-amber-bright" />
              </a>
            </div>
          </div>
        </section>

        {/* Natural Language FAQ */}
        <section
          aria-labelledby="faq-comparacao-heading"
          className="bg-white rounded-2xl p-6 sm:p-10 border border-stone-200 shadow-xs"
        >
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold text-amber-luxury uppercase tracking-[0.14em] flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4" />
              <span>Perguntas Frequentes</span>
            </span>
            <h2
              id="faq-comparacao-heading"
              className="text-2xl sm:text-3xl font-bold font-display text-obsidian mt-1"
            >
              Dúvidas comuns sobre contratação de reformas na Serra Gaúcha
            </h2>
          </div>

          <div className="space-y-3.5">
            {COMPARACAO_FAQS.map((item, idx) => (
              <details
                key={idx}
                open={idx === 0}
                className="group rounded-2xl border border-stone-200 overflow-hidden bg-ivory/40 hover:border-amber-luxury/60"
              >
                <summary className="w-full flex items-center justify-between p-4 sm:p-5 text-left bg-white hover:bg-ivory transition-colors cursor-pointer list-none select-none">
                  <span className="font-bold text-sm sm:text-base text-obsidian pr-4">
                    {item.q}
                  </span>
                  <ChevronDown className="w-4 h-4 text-amber-luxury shrink-0 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <div className="p-4 sm:p-5 bg-ivory border-t border-stone-200/80 text-xs sm:text-sm text-stone-700 leading-relaxed">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
};
