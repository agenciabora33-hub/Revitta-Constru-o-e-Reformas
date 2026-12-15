import React, { useEffect } from 'react';
import {
  ArrowLeft,
  Award,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  HelpCircle,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  COMPANY_INFO,
  PARTNER_REGISTRATION_URL,
  createWhatsAppUrl,
} from '../data/revittaData';

interface TrabalheConoscoProps {
  onBackToHome: () => void;
  onNavigateToContato?: () => void;
}

export const TRABALHE_CANONICAL_URL = 'https://revittacaxias.com.br/trabalhe-conosco';
export const TRABALHE_SEO_TITLE =
  'Trabalhe Conosco | Cadastro de Profissionais e Parceiros em Caxias do Sul — Revitta';
export const TRABALHE_SEO_DESCRIPTION =
  'Vagas e credenciamento para pedreiros, eletricistas, encanadores, telhadistas, pintores, calceteiros e azulejistas em Caxias do Sul e Serra Gaúcha. Cadastre-se na Revitta.';

export const TRABALHE_FAQS = [
  {
    q: 'Quais profissionais podem se cadastrar para trabalhar com a Revitta em Caxias do Sul?',
    a: 'Buscamos continuamente profissionais qualificados e comprometidos nas seguintes áreas: pedreiros, eletricistas (preferencialmente com NR-10), encanadores hidráulicos, azulejistas/porcelanatistas, pintores residenciais e prediais (NR-35), telhadistas, gesseiros/drywall e calceteiros.',
  },
  {
    q: 'Quais são os requisitos básicos para atuar como parceiro técnico da Revitta?',
    a: 'Exigimos experiência comprovada na função, posse de ferramentas próprias essenciais da especialidade, comprometimento rigoroso com pontualidade e limpeza de canteiro, postura profissional respeitosa dentro de condomínios e emissão de nota fiscal via MEI ou CNPJ ativo.',
  },
  {
    q: 'Como funciona o processo seletivo e as etapas até iniciar os serviços?',
    a: 'O processo tem 4 etapas transparentes: (1) Preenchimento do cadastro oficial no formulário Pipefy, (2) Análise técnica do perfil, especialidade e referências pela coordenação, (3) Entrevista rápida presencial ou por chamada para alinhamento de valores/padrões e (4) Integração e alocação em obras compatíveis em Caxias do Sul.',
  },
  {
    q: 'Os profissionais trabalham em regime CLT ou prestação de serviços MEI/PJ?',
    a: 'Atuamos principalmente com credenciamento de profissionais autônomos formalizados (MEI / PJ) para demandas recorrentes sob contrato claro de empreitada ou diária técnica, garantindo pagamentos em dia conforme medições combinadas.',
  },
];

export const TrabalheConosco: React.FC<TrabalheConoscoProps> = ({
  onBackToHome,
  onNavigateToContato,
}) => {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = TRABALHE_SEO_TITLE;

    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) metaDesc.setAttribute('content', TRABALHE_SEO_DESCRIPTION);

    const canonEl = document.querySelector('link[rel="canonical"]');
    const prevCanon = canonEl?.getAttribute('href') || '';
    if (canonEl) canonEl.setAttribute('href', TRABALHE_CANONICAL_URL);

    window.scrollTo({ top: 0, behavior: 'smooth' });

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      if (canonEl && prevCanon) canonEl.setAttribute('href', prevCanon);
    };
  }, []);

  const openPositions = [
    {
      role: 'Pedreiros & Mestres de Obras',
      desc: 'Alvenaria, reboco, contrapiso, muros, ampliações e reformas completas residenciais e comerciais.',
    },
    {
      role: 'Eletricistas (NR-10)',
      desc: 'Montagem de quadros DIN/DR/DPS, troca de fiação, iluminação LED e atendimento de plantão.',
    },
    {
      role: 'Encanadores & Caça-Vazamentos',
      desc: 'Redes PPR/PEX, reparos hidráulicos, registros, desentupimentos e testes de estanqueidade.',
    },
    {
      role: 'Azulejistas & Instaladores de Pisos',
      desc: 'Porcelanato grandes formatos, cortes em 45°, nichos, piso vinílico e piso laminado.',
    },
    {
      role: 'Pintores Residenciais & Prediais (NR-35)',
      desc: 'Massa corrida, lixamento aspirado, Airless, fachadas condominiais e epóxi industrial.',
    },
    {
      role: 'Telhadistas, Calceteiros & Gesseiros',
      desc: 'Reformas de coberturas, calhas/rufos, drywall acústico, forro PVC e calçadas em Paver/basalto.',
    },
  ];

  const selectionSteps = [
    {
      step: '01',
      title: 'Cadastro no Formulário Oficial',
      desc: 'Informe seus dados, especialidade principal, tempo de experiência e região de atendimento pelo link seguro do Pipefy.',
    },
    {
      step: '02',
      title: 'Triagem Técnica',
      desc: 'Nossa equipe administrativa e de engenharia avalia seu histórico, documentação MEI/PJ e disponibilidade na Serra Gaúcha.',
    },
    {
      step: '03',
      title: 'Alinhamento & Padrão Revitta',
      desc: 'Conversamos sobre ferramental próprio, EPIs, cronograma, qualidade de acabamento e tabela transparente de pagamentos.',
    },
    {
      step: '04',
      title: 'Integração em Obras',
      desc: 'Após aprovado, você passa a receber convocações organizadas para serviços em Caxias do Sul, Farroupilha e Flores da Cunha.',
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
                <span className="font-semibold text-obsidian">Trabalhe Conosco</span>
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
        <header className="bg-obsidian text-ivory rounded-2xl p-6 sm:p-10 border border-white/10 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 border-l-2 border-amber-bright pl-3 text-amber-bright text-xs font-bold tracking-[0.16em] uppercase">
                <Briefcase className="w-4 h-4" />
                <span>Recrutamento &amp; Credenciamento Técnico</span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold font-display text-ivory leading-tight">
                Trabalhe Conosco na Revitta Caxias: Faça Parte do Nosso Hub de Especialistas
              </h1>

              <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
                Se você é um profissional caprichoso da construção civil em Caxias do Sul ou Serra
                Gaúcha e busca obras organizadas, fluxo constante de atendimentos, orçamento técnico
                definido e pagamento pontual sem dor de cabeça com cobranças, cadastre seu perfil
                no nosso banco oficial de talentos e parceiros.
              </p>

              <div className="flex flex-wrap gap-4 pt-2 text-xs text-stone-200 font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-amber-bright" />
                  +50 Especialistas integrados
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-amber-bright" />
                  Caxias do Sul, Farroupilha e Flores da Cunha
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-wa-green" />
                  Empresa formal (CNPJ {COMPANY_INFO.cnpj})
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 bg-graphite rounded-2xl p-6 sm:p-7 border border-white/10 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-bright block">
                Formulário Oficial de Cadastro
              </span>
              <h2 className="text-lg sm:text-xl font-bold font-display text-ivory">
                Envie seus dados em menos de 3 minutos
              </h2>
              <p className="text-xs text-stone-300 leading-relaxed">
                Nosso cadastro técnico funciona via plataforma Pipefy para garantir triagem ágil de
                especialidades, fotos de trabalhos anteriores e documentação MEI/PJ.
              </p>

              <a
                href={PARTNER_REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-amber-bright hover:bg-amber-400 text-obsidian font-extrabold text-sm py-3.5 px-5 rounded-xl shadow-lg transition-all"
              >
                <span>Acessar Formulário de Cadastro</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <a
                href={createWhatsAppUrl(
                  'Olá! Sou profissional da construção civil e gostaria de tirar uma dúvida sobre o cadastro Trabalhe Conosco da Revitta.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-obsidian hover:bg-black/60 border border-white/15 text-ivory font-semibold text-xs py-2.5 px-4 rounded-xl transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-wa-green" />
                <span>Dúvidas no WhatsApp ({COMPANY_INFO.phoneFormatted})</span>
              </a>
            </div>
          </div>
        </header>

        {/* Open Specialties */}
        <section className="bg-white rounded-2xl p-6 sm:p-10 border border-stone-200 shadow-xs space-y-6">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-amber-luxury block mb-1">
              Especialidades com Demanda Contínua
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-obsidian">
              Profissionais que credenciamos na Serra Gaúcha
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 mt-1.5 leading-relaxed">
              Mantemos fluxo semanal de reformas residenciais, lojas comerciais, manutenção predial
              e reparos para imobiliárias em Caxias do Sul e municípios vizinhos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {openPositions.map((pos) => (
              <div
                key={pos.role}
                className="p-5 rounded-2xl bg-ivory border border-stone-200 flex flex-col justify-between space-y-3"
              >
                <div>
                  <h3 className="text-base font-bold text-obsidian font-sans">{pos.role}</h3>
                  <p className="text-xs sm:text-sm text-stone-600 mt-1.5 leading-relaxed">
                    {pos.desc}
                  </p>
                </div>
                <a
                  href={PARTNER_REGISTRATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-amber-luxury hover:underline inline-flex items-center gap-1 pt-2 border-t border-stone-200/80"
                >
                  <span>Cadastrar nesta especialidade</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Requirements & Culture */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-xs space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-amber-luxury">
              <Award className="w-4 h-4" />
              <span>Critérios Obrigatórios</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-obsidian">
              Requisitos para integrar a equipe Revitta
            </h2>
            <ul className="space-y-3 text-xs sm:text-sm text-stone-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-wa-green shrink-0 mt-0.5" />
                <span>Experiência prática comprovada na área de atuação escolhida e boas referências.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-wa-green shrink-0 mt-0.5" />
                <span>Cadastro MEI ou CNPJ ativo para emissão regular de Nota Fiscal de Serviços.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-wa-green shrink-0 mt-0.5" />
                <span>Ferramental básico completo da especialidade e uso rigoroso de EPIs.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-wa-green shrink-0 mt-0.5" />
                <span>Zelo absoluto por limpeza de canteiro, proteção de pisos e respeito aos horários de condomínios.</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6 bg-obsidian text-ivory rounded-2xl p-6 sm:p-8 border border-white/10 space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-amber-bright block">
              Por que atuar com a Revitta?
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-ivory">
              Benefícios para parceiros sérios e caprichosos
            </h2>
            <ul className="space-y-3 text-xs sm:text-sm text-stone-200">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-bright shrink-0 mt-0.5" />
                <span>Obras captadas e pré-orçadas comercialmente sem você precisar gastar tempo vendendo.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-bright shrink-0 mt-0.5" />
                <span>Coordenação técnica clara com memorial do serviço antes de entrar no imóvel.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-bright shrink-0 mt-0.5" />
                <span>Pagamento garantido e pontual nas datas acordadas após a conclusão da etapa.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-bright shrink-0 mt-0.5" />
                <span>Suporte administrativo e agenda concentrada em Caxias do Sul e região próxima.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Transparent Steps */}
        <section className="bg-white rounded-2xl p-6 sm:p-10 border border-stone-200 shadow-xs">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-bold text-amber-luxury uppercase tracking-[0.14em]">
              Processo Transparente
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-obsidian mt-1">
              Como funciona a seleção em 4 etapas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {selectionSteps.map((s) => (
              <div
                key={s.step}
                className="p-5 rounded-xl bg-ivory border border-stone-200 flex flex-col justify-between"
              >
                <div>
                  <span className="text-2xl font-black font-display text-amber-luxury block mb-2">
                    {s.step}
                  </span>
                  <h3 className="text-sm font-bold text-obsidian mb-2 font-sans">{s.title}</h3>
                  <p className="text-xs text-stone-600 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white rounded-2xl p-6 sm:p-10 border border-stone-200 shadow-xs">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold text-amber-luxury uppercase tracking-[0.14em] flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4" />
              <span>Dúvidas sobre o Credenciamento</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-obsidian mt-1">
              Perguntas frequentes de candidatos e parceiros
            </h2>
          </div>

          <div className="space-y-3.5">
            {TRABALHE_FAQS.map((item, idx) => (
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
            <a
              href={PARTNER_REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-obsidian hover:bg-graphite text-ivory font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
            >
              <span>Preencher Cadastro Oficial Agora</span>
              <ExternalLink className="w-4 h-4 text-amber-bright" />
            </a>
            <a
              href="/contato"
              onClick={(e) => {
                if (onNavigateToContato) {
                  e.preventDefault();
                  onNavigateToContato();
                }
              }}
              className="text-xs font-bold text-obsidian hover:text-amber-luxury hover:underline"
            >
              Ver todos os canais de Contato da Revitta →
            </a>
          </div>
        </section>
      </article>
    </div>
  );
};
