import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  HelpCircle,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { COMPANY_INFO, CITIES, createWhatsAppUrl } from '../data/revittaData';
import { AtendimentoTransparencia } from './AtendimentoTransparencia';

interface GuiaPrecosPageProps {
  onBackToHome: () => void;
  onNavigateToService?: (serviceId: string) => void;
  onNavigateToContato?: () => void;
}

export const GUIA_PRECOS_CANONICAL_URL =
  'https://revittacaxias.com.br/guia-precos-reformas-caxias-do-sul';
export const GUIA_PRECOS_SEO_TITLE =
  'Quanto Custa Reformar em Caxias do Sul? Guia de Preços | Revitta Caxias';
export const GUIA_PRECOS_SEO_DESCRIPTION =
  'Guia completo e transparente de preços de reformas, pedreiro, porcelanato, elétrica, hidráulica e pintura em Caxias do Sul, Farroupilha e Flores da Cunha. Simule e peça orçamento.';

export const GUIA_PRECOS_FAQS = [
  {
    q: 'Quanto custa em média uma reforma residencial completa em Caxias do Sul?',
    a: 'Os valores variam conforme o padrão dos materiais e a profundidade das intervenções. Reformas setoriais (como banheiros ou cozinhas) costumam partir de escopos focados em impermeabilização, hidráulica e revestimento, enquanto reformas completas de apartamentos envolvem elétrica, drywall, pisos e pintura com orçamento fechado após vistoria técnica presencial.',
  },
  {
    q: 'O que mais encarece ou barateia o valor do metro quadrado em uma reforma?',
    a: 'Os principais fatores são: necessidade de troca de infraestrutura antiga (fiação elétrica e tubulação hidráulica), demolições e descarte de entulho, nível de complexidade dos acabamentos (grandes formatos de porcelanato em 45°, sancas em drywall, efeitos decorativos) e regras de horário do condomínio.',
  },
  {
    q: 'Vocês cobram pela pré-avaliação ou pelo orçamento?',
    a: 'A pré-avaliação pelo WhatsApp (54) 99917-5763 com fotos, vídeos e metragem estimada é totalmente gratuita. Quando há visita técnica presencial para diagnóstico detalhado em Caxias do Sul, eventual taxa de deslocamento é informada antes do agendamento e é 100% isenta quando o orçamento é aprovado.',
  },
  {
    q: 'Posso contratar apenas a mão de obra ou pacote com materiais incluídos?',
    a: 'Sim, trabalhamos nos dois formatos. No modelo de mão de obra especializada, entregamos a lista exata de quantitativos para você comprar com desconto em lojas de Caxias do Sul; no pacote completo, incluímos insumos básicos ou completos conforme sua preferência em contrato.',
  },
  {
    q: 'Quais formas de pagamento a Revitta aceita para reformas e manutenções?',
    a: 'Aceitamos PIX, dinheiro, cartões de débito e cartões de crédito com parcelamento comercial descrito em contrato, além de medição por etapas concluídas em obras maiores, sempre com emissão de Nota Fiscal.',
  },
];

export const GuiaPrecosPage: React.FC<GuiaPrecosPageProps> = ({
  onBackToHome,
  onNavigateToService,
  onNavigateToContato,
}) => {
  const [selectedCity, setSelectedCity] = useState<string>(CITIES[0].name);
  const [selectedScope, setSelectedScope] = useState<string>('Reforma de Apartamento / Casa');

  useEffect(() => {
    const prevTitle = document.title;
    document.title = GUIA_PRECOS_SEO_TITLE;

    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) metaDesc.setAttribute('content', GUIA_PRECOS_SEO_DESCRIPTION);

    const canonEl = document.querySelector('link[rel="canonical"]');
    const prevCanon = canonEl?.getAttribute('href') || '';
    if (canonEl) canonEl.setAttribute('href', GUIA_PRECOS_CANONICAL_URL);

    window.scrollTo({ top: 0, behavior: 'smooth' });

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      if (canonEl && prevCanon) canonEl.setAttribute('href', prevCanon);
    };
  }, []);

  const estimationRows = [
    {
      service: 'Reforma Completa de Banheiro (Hidráulica + Impermeabilização + Porcelanato)',
      scope: 'Troca de prumadas/ramais em PPR, manta líquida, porcelanato retificado, nicho 45° e rejunte',
      duration: '7 a 15 dias úteis',
      pricingModel: 'Por empreitada fechada conforme metragem e cortes',
    },
    {
      service: 'Pintura Completa Residencial / Imobiliária',
      scope: 'Mascaramento, correção de massa corrida/acrílica, lixamento aspirado sem pó e 2 a 3 demãos',
      duration: '2 a 7 dias úteis',
      pricingModel: 'Por m² (só mão de obra ou com tinta incluída)',
    },
    {
      service: 'Instalação de Piso Vinílico ou Laminado',
      scope: 'Preparo com massa niveladora sobre cerâmica, assentamento das réguas e rodapé em 45°',
      duration: '1 a 4 dias úteis',
      pricingModel: 'Por m² + metro linear de rodapé e regularização',
    },
    {
      service: 'Atualização de Quadro Elétrico (NBR 5410) & Fiação',
      scope: 'Disjuntores DIN, DR contra choques, DPS contra surtos, etiquetas e revisão de circuitos',
      duration: '1 a 3 dias úteis',
      pricingModel: 'Por ponto elétrico e complexidade do quadro',
    },
    {
      service: 'Caça-Vazamentos Eletrônico + Reparo Hidráulico',
      scope: 'Localização com geofone digital, abertura cirúrgica, troca de trecho e teste hidrostático',
      duration: 'Mesmo dia / 1 a 2 dias',
      pricingModel: 'Diagnóstico técnico + reparo pontual com laudo SAMAE',
    },
    {
      service: 'Reforma de Telhado, Calhas & Impermeabilização',
      scope: 'Substituição de telhas pós-granizo, rufos galvalume, calhas, subcobertura térmica e vedação PU',
      duration: '1 a 5 dias úteis',
      pricingModel: 'Por metro linear de calha/rufo e área coberta',
    },
    {
      service: 'Alvenaria, Drywall Acústico & Calçadas (Pedreiro/Calceteiro)',
      scope: 'Paredes com lã de rocha, forros tabicados, reboco a laser, muros e calçadas em Paver',
      duration: 'Sob cronograma do projeto',
      pricingModel: 'Por m² ou empreitada discriminada em contrato',
    },
  ];

  const customWaUrl = createWhatsAppUrl(
    `Olá! Li o Guia de Preços da Revitta e gostaria de um orçamento para "${selectedScope}" em ${selectedCity}.`
  );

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
                  Guia de Preços de Reformas em Caxias do Sul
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

      <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Hero */}
        <header className="bg-white rounded-2xl p-6 sm:p-10 border border-stone-200 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 border-l-2 border-amber-luxury pl-3 text-amber-luxury text-xs font-bold tracking-[0.16em] uppercase">
                <Calculator className="w-4 h-4" />
                <span>Planejamento Financeiro &amp; Transparência</span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold font-display text-obsidian tracking-tight leading-tight">
                Guia de Preços e Orçamentos de Reformas em Caxias do Sul
              </h1>

              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                Entenda como são compostos os custos reais de reformas residenciais, comerciais,
                prediais e reparos técnicos em Caxias do Sul, Farroupilha e Flores da Cunha. Com a
                gestão integrada da Revitta, você recebe memorial descritivo transparente antes de
                iniciar qualquer serviço — sem surpresas ou aditivos escondidos.
              </p>

              <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold text-obsidian">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-wa-green" />
                  Pré-avaliação gratuita pelo WhatsApp
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-amber-luxury" />
                  Nota Fiscal (CNPJ {COMPANY_INFO.cnpj})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-amber-luxury" />
                  Caxias do Sul &amp; Serra Gaúcha
                </span>
              </div>
            </div>

            {/* Simulator Box */}
            <div className="lg:col-span-5 bg-obsidian text-ivory rounded-2xl p-6 border border-white/10 shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-bright">
                <Sparkles className="w-4 h-4 text-wa-green" />
                <span>Estime seu Orçamento Agora</span>
              </div>

              <div className="space-y-3">
                <div>
                  <label htmlFor="guide-scope" className="block text-xs text-stone-300 mb-1">
                    Tipo de reforma ou serviço:
                  </label>
                  <select
                    id="guide-scope"
                    value={selectedScope}
                    onChange={(e) => setSelectedScope(e.target.value)}
                    className="w-full bg-graphite border border-white/15 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-ivory font-semibold cursor-pointer"
                  >
                    <option value="Reforma de Apartamento / Casa">Reforma de Apartamento / Casa</option>
                    <option value="Reforma de Banheiro / Cozinha">Reforma de Banheiro / Cozinha</option>
                    <option value="Reforma Comercial / Loja / Clínica">Reforma Comercial / Loja / Clínica</option>
                    <option value="Pedreiro, Alvenaria, Porcelanato ou Drywall">Pedreiro, Porcelanato ou Drywall</option>
                    <option value="Pintura, Fachada ou Telhado">Pintura, Fachada ou Telhado</option>
                    <option value="Eletricista ou Encanador 24h">Eletricista ou Encanador 24h</option>
                    <option value="Manutenção Predial / Condomínio">Manutenção Predial / Condomínio</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="guide-city" className="block text-xs text-stone-300 mb-1">
                    Cidade da obra:
                  </label>
                  <select
                    id="guide-city"
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="w-full bg-graphite border border-white/15 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-ivory font-semibold cursor-pointer"
                  >
                    {CITIES.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name} – RS
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <a
                  href={customWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-wa-green hover:bg-wa-green-dark text-white text-sm font-bold py-3 px-4 rounded-xl transition-all"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>Receber Estimativa no WhatsApp</span>
                </a>
                <a
                  href={`tel:+${COMPANY_INFO.phoneRaw}`}
                  className="w-full inline-flex items-center justify-center gap-2 bg-graphite hover:bg-graphite-light border border-white/15 text-ivory text-xs font-semibold py-2.5 px-4 rounded-xl transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-bright" />
                  <span>Ligar: {COMPANY_INFO.phoneFormatted}</span>
                </a>
              </div>
            </div>
          </div>
        </header>

        {/* Reference Matrix Table */}
        <section className="bg-white rounded-2xl p-6 sm:p-10 border border-stone-200 shadow-xs space-y-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-amber-luxury block mb-1">
              Composições Técnicas e Prazos Médios
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-obsidian">
              Como precificamos cada especialidade em Caxias do Sul
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 mt-1.5 leading-relaxed max-w-3xl">
              Evitamos "chutes por m² genéricos" porque imóveis antigos no Centro ou pavilhões no
              Distrito Industrial têm exigências hidráulicas, elétricas e estruturais distintas. Veja
              como estruturamos o orçamento de cada frente:
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[720px]">
              <thead>
                <tr className="bg-obsidian text-ivory">
                  <th scope="col" className="p-3.5 rounded-tl-xl font-bold">
                    Frente de Serviço
                  </th>
                  <th scope="col" className="p-3.5 font-bold">
                    O que costuma estar incluso
                  </th>
                  <th scope="col" className="p-3.5 font-bold">
                    Prazo Médio
                  </th>
                  <th scope="col" className="p-3.5 rounded-tr-xl font-bold">
                    Critério de Orçamento
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {estimationRows.map((row) => (
                  <tr key={row.service} className="hover:bg-ivory/70 transition-colors">
                    <th scope="row" className="p-3.5 font-bold text-obsidian align-top">
                      {row.service}
                    </th>
                    <td className="p-3.5 text-stone-700 align-top">{row.scope}</td>
                    <td className="p-3.5 font-semibold text-amber-luxury align-top whitespace-nowrap">
                      {row.duration}
                    </td>
                    <td className="p-3.5 text-stone-700 align-top">{row.pricingModel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Cost Drivers & Savings Guide */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs space-y-2.5">
            <span className="text-xs font-bold text-amber-luxury uppercase tracking-wider">
              01 · Economia Real
            </span>
            <h3 className="text-lg font-bold font-display text-obsidian">
              Gestão Única evita Retrabalhos
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Quando pedreiro, eletricista e pintor trabalham descoordenados, paredes recém-pintadas
              são quebradas para passar conduítes e atrasos elevam o custo de aluguel. Nosso hub
              sincroniza todas as frentes em cronograma único.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs space-y-2.5">
            <span className="text-xs font-bold text-amber-luxury uppercase tracking-wider">
              02 · Compra Inteligente
            </span>
            <h3 className="text-lg font-bold font-display text-obsidian">
              Lista Exata de Materiais
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Calculamos com precisão caixas de porcelanato (margem de 10% a 15%), sacos de
              argamassa AC-III, metragem de fios e latas de tinta para que você não desperdice verba
              com sobras ou fretes extras.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs space-y-2.5">
            <span className="text-xs font-bold text-amber-luxury uppercase tracking-wider">
              03 · Segurança Financeira
            </span>
            <h3 className="text-lg font-bold font-display text-obsidian">
              Contrato, NF-e &amp; Garantia
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Cada proposta especifica valores fechados, etapas de entrega e garantia legal prevista
              em contrato, com pagamento facilitado em PIX ou cartões parcelados.
            </p>
          </div>
        </section>

        {/* Home Transparency Policy */}
        <AtendimentoTransparencia />

        {/* FAQ Section */}
        <section className="bg-white rounded-2xl p-6 sm:p-10 border border-stone-200 shadow-xs">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold text-amber-luxury uppercase tracking-[0.14em] flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4" />
              <span>Dúvidas sobre Valores e Pagamento</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-obsidian mt-1">
              Perguntas frequentes sobre custos de reforma em Caxias do Sul
            </h2>
          </div>

          <div className="space-y-3.5">
            {GUIA_PRECOS_FAQS.map((item, idx) => (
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

          <div className="mt-8 pt-6 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-3 text-xs">
              <a
                href="/reformas-residenciais-caxias-do-sul"
                onClick={(e) => {
                  if (onNavigateToService) {
                    e.preventDefault();
                    onNavigateToService('reformas-residenciais');
                  }
                }}
                className="px-3.5 py-2 rounded-xl bg-ivory hover:bg-stone-200/70 border border-stone-200 font-semibold text-obsidian"
              >
                Reformas Residenciais →
              </a>
              <a
                href="/pedreiro-alvenaria-caxias-do-sul"
                onClick={(e) => {
                  if (onNavigateToService) {
                    e.preventDefault();
                    onNavigateToService('pedreiro-alvenaria');
                  }
                }}
                className="px-3.5 py-2 rounded-xl bg-ivory hover:bg-stone-200/70 border border-stone-200 font-semibold text-obsidian"
              >
                Pedreiro, Porcelanato &amp; Drywall →
              </a>
            </div>
            <a
              href="/contato"
              onClick={(e) => {
                if (onNavigateToContato) {
                  e.preventDefault();
                  onNavigateToContato();
                }
              }}
              className="inline-flex items-center gap-2 bg-obsidian hover:bg-graphite text-ivory font-bold text-xs px-5 py-3 rounded-xl transition-colors"
            >
              <span>Falar com nossa equipe na página de Contato</span>
              <ChevronRight className="w-4 h-4 text-amber-bright" />
            </a>
          </div>
        </section>
      </article>
    </div>
  );
};
