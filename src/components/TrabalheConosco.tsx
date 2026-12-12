import React, { useState } from 'react';
import {
  Briefcase,
  HardHat,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Coins,
  Users,
  Wrench,
  MapPin,
  ArrowLeft,
  Send,
  FileText,
  Check,
  AlertCircle,
  Phone,
  Mail,
  ChevronDown,
  HelpCircle,
  Award,
  Copy,
  CheckCheck,
  ChevronRight,
} from 'lucide-react';
import { SocialLinksRow } from './SocialLogos';
import { COMPANY_INFO, createWhatsAppUrl } from '../data/revittaData';

export const PARTNER_EMAIL = 'comercial@revittacaxias.com.br';

interface TrabalheConoscoProps {
  onBackToHome: () => void;
}

interface PartnerFormData {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  neighborhood: string;
  mainSpecialty: string;
  secondarySpecialties: string[];
  experienceYears: string;
  taxStatus: string;
  hasOwnTools: string;
  hasOwnVehicle: string;
  portfolioUrl: string;
  bio: string;
  availability: string;
  agreedLgpd: boolean;
}

const SPECIALTY_OPTIONS = [
  'Eletricista / Instalações Elétricas & Padrão RGE',
  'Encanador / Hidráulica & Caça-Vazamentos',
  'Azulejista / Porcelanataria de Alto Padrão',
  'Calceteiro / Pavimentações & Calçadas',
  'Pintor / Pintura Fina, Predial & Epóxi',
  'Pedreiro / Alvenaria & Reformas Estruturais',
  'Gesseiro / Drywall, Forro PVC & Sancas',
  'Telhadista / Calhas, Rufos & Impermeabilização',
  'Marceneiro / Esquadrias & Acabamentos em Madeira',
  'Serralheiro / Estruturas Metálicas & Portões',
  'Técnico em Edificações / Mestre de Obras Autônomo',
  'Outra Especialidade Civil',
];

const SECONDARY_SPECIALTIES = [
  'Elétrica básica',
  'Hidráulica básica',
  'Pintura',
  'Drywall',
  'Pequenos reparos',
  'Impermeabilização',
  'Instalação de pisos e rodapés',
  'Calhas e rufos',
];

export const TrabalheConosco: React.FC<TrabalheConoscoProps> = ({ onBackToHome }) => {
  const [formData, setFormData] = useState<PartnerFormData>({
    fullName: '',
    phone: '',
    email: '',
    city: 'Caxias do Sul',
    neighborhood: '',
    mainSpecialty: '',
    secondarySpecialties: [],
    experienceYears: '3 a 5 anos',
    taxStatus: 'MEI (Microempreendedor Individual)',
    hasOwnTools: 'Sim, ferramentas completas para meu ofício',
    hasOwnVehicle: 'Sim, veículo próprio',
    portfolioUrl: '',
    bio: '',
    availability: 'Por empreitada / projetos fechados',
    agreedLgpd: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<{ protocol: string; date: string } | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [faqOpenIndex, setFaqOpenIndex] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: checked }));
  };

  const handleSecondaryToggle = (item: string) => {
    setFormData((prev) => {
      const exists = prev.secondarySpecialties.includes(item);
      if (exists) {
        return {
          ...prev,
          secondarySpecialties: prev.secondarySpecialties.filter((i) => i !== item),
        };
      }
      return { ...prev, secondarySpecialties: [...prev.secondarySpecialties, item] };
    });
  };

  const generateEmailPayload = (data: PartnerFormData, protocol: string) => {
    const subject = `[Cadastro Parceiro Revitta] ${data.fullName} - ${data.mainSpecialty} (${protocol})`;
    const body = `CANDIDATURA DE PROFISSIONAL LIBERAL / PRESTADOR PARCEIRO REVITTA
========================================================================
Protocolo de Registro: ${protocol}
Data de Envio: ${new Date().toLocaleDateString('pt-BR')} às ${new Date().toLocaleTimeString('pt-BR')}
E-mail de Destino: ${PARTNER_EMAIL}

1. DADOS DE IDENTIFICAÇÃO E CONTATO
• Nome Completo: ${data.fullName}
• Telefone / WhatsApp: ${data.phone}
• E-mail do Prestador: ${data.email || 'Não informado'}
• Cidade onde reside: ${data.city}
• Bairro: ${data.neighborhood || 'Não informado'}

2. PERFIL TÉCNICO & ESPECIALIDADE
• Especialidade Principal: ${data.mainSpecialty}
• Habilidades Secundárias: ${data.secondarySpecialties.length > 0 ? data.secondarySpecialties.join(', ') : 'Nenhuma selecionada'}
• Tempo de Experiência: ${data.experienceYears}
• Situação Fiscal / Nota: ${data.taxStatus}
• Ferramental Próprio: ${data.hasOwnTools}
• Transporte / Deslocamento: ${data.hasOwnVehicle}

3. HISTÓRICO E PORTFÓLIO
• Link Portfólio / Instagram: ${data.portfolioUrl || 'Não informado'}
• Resumo da Experiência e Obras:
${data.bio || 'Não informado'}

4. DISPONIBILIDADE & LGPD
• Disponibilidade para Obras: ${data.availability}
• Consentimento LGPD: Aceito pelo candidato em conformidade legal

========================================================================
Revitta Construção e Reformas • Caxias do Sul - RS
Encaminhado para: ${PARTNER_EMAIL}`;
    return { subject, body };
  };

  const handleCopySummary = () => {
    if (!submittedData) return;
    const { body } = generateEmailPayload(formData, submittedData.protocol);
    navigator.clipboard.writeText(body);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!formData.fullName.trim() || formData.fullName.trim().length < 4) {
      setFormError('Por favor, informe seu nome completo.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 9) {
      setFormError('Por favor, informe um telefone/WhatsApp válido com DDD.');
      return;
    }
    if (!formData.mainSpecialty) {
      setFormError('Por favor, selecione sua especialidade principal de atuação.');
      return;
    }
    if (!formData.agreedLgpd) {
      setFormError('É necessário aceitar os termos de consentimento para envio do cadastro.');
      return;
    }

    setIsSubmitting(true);
    const protocol = `REV-PARC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const submissionInfo = {
      protocol,
      date: new Date().toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }),
    };

    try {
      const existing = JSON.parse(localStorage.getItem('revitta_partner_applications') || '[]');
      existing.unshift({
        ...formData,
        ...submissionInfo,
        targetEmail: PARTNER_EMAIL,
        submittedAt: new Date().toISOString(),
      });
      localStorage.setItem('revitta_partner_applications', JSON.stringify(existing));
    } catch {
      // Ignore storage errors safely
    }

    // Forwarding to comercial@revittacaxias.com.br via AJAX endpoint
    const { subject } = generateEmailPayload(formData, protocol);

    try {
      await fetch(`https://formsubmit.co/ajax/${PARTNER_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: subject,
          _replyto: formData.email || undefined,
          _template: 'table',
          Protocolo: protocol,
          Destino: PARTNER_EMAIL,
          'Nome Completo': formData.fullName,
          'Telefone / WhatsApp': formData.phone,
          'E-mail do Prestador': formData.email || 'Não informado',
          Cidade: formData.city,
          Bairro: formData.neighborhood || 'Não informado',
          Especialidade: formData.mainSpecialty,
          'Habilidades Secundárias': formData.secondarySpecialties.join(', ') || 'Nenhuma',
          'Tempo de Experiência': formData.experienceYears,
          'Situação Fiscal': formData.taxStatus,
          Ferramentas: formData.hasOwnTools,
          Transporte: formData.hasOwnVehicle,
          Portfólio: formData.portfolioUrl || 'Não informado',
          'Resumo Experiência': formData.bio || 'Não informado',
          Disponibilidade: formData.availability,
        }),
      });
    } catch {
      // Fallback handled in UI with direct mailto / copy / WhatsApp options
    }

    setIsSubmitting(false);
    setSubmittedData(submissionInfo);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const faqPartner = [
    {
      q: 'Preciso ter CNPJ ou MEI ativo para prestar serviços?',
      a: 'Preferencialmente sim. A grande maioria de nossos parceiros atua como MEI (Microempreendedor Individual), o que agiliza as notas fiscais e os pagamentos diretos. Caso ainda não tenha MEI, você pode se cadastrar como autônomo enquanto orientamos os passos para regularização.',
    },
    {
      q: 'Como e quando são realizados os pagamentos?',
      a: 'Os pagamentos são efetuados pontualmente via PIX ou transferência bancária, conforme cronograma de medição pré-estabelecido em contrato para cada etapa concluída e aprovada pela nossa fiscalização técnica.',
    },
    {
      q: 'Quem é responsável pela compra e entrega dos materiais?',
      a: 'A Revitta cuida de 100% da compra, especificação e entrega dos materiais no canteiro da obra. Você e sua equipe não precisam se preocupar com logística pesada ou faturamento de insumos: você foca exclusivamente na excelência da mão de obra técnica.',
    },
    {
      q: 'Como funciona o processo de seleção após o envio do formulário?',
      a: 'Nossa coordenação técnica avalia seu perfil em até 2 dias úteis. Entraremos em contato via WhatsApp ou telefone para alinhar detalhes de experiências anteriores, apresentação de obras e agendamento de uma reunião técnica no nosso escritório no Centro de Caxias do Sul.',
    },
    {
      q: 'Posso continuar atendendo meus próprios clientes particulares?',
      a: 'Sim, com total liberdade! Trabalhamos com profissionais parceiros em regime de prestação de serviços por empreitada e projetos contratados, respeitando sua agenda e sua autonomia profissional.',
    },
  ];

  return (
    <div className="bg-ivory min-h-screen pb-20 text-obsidian">
      {/* Top Breadcrumb & Return Bar */}
      <div className="bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackToHome();
            }}
            className="inline-flex items-center gap-2 text-obsidian font-bold hover:text-amber-luxury transition-colors cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 text-amber-luxury group-hover:-translate-x-1 transition-transform" />
            <span>Voltar para a Página Inicial</span>
          </a>

          <nav aria-label="breadcrumb">
            <ol
              className="flex items-center gap-1.5 text-stone-500 text-xs list-none p-0 m-0"
              itemScope
              itemType="https://schema.org/BreadcrumbList"
            >
              <li
                itemProp="itemListElement"
                itemScope
                itemType="https://schema.org/ListItem"
                className="inline-flex items-center gap-1.5"
              >
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onBackToHome();
                  }}
                  className="hover:text-amber-luxury transition-colors"
                  itemProp="item"
                >
                  <span itemProp="name">Início</span>
                </a>
                <meta itemProp="position" content="1" />
                <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
              </li>
              <li
                itemProp="itemListElement"
                itemScope
                itemType="https://schema.org/ListItem"
                className="inline-flex items-center"
              >
                <span className="text-obsidian font-semibold" itemProp="name">
                  Trabalhe Conosco
                </span>
                <meta itemProp="position" content="2" />
              </li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Hero Header Section */}
      <section className="relative pt-10 sm:pt-14 pb-12 sm:pb-16 bg-obsidian text-ivory overflow-hidden border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 border-l-2 border-amber-bright pl-3 text-amber-bright text-xs sm:text-sm font-bold uppercase tracking-[0.16em] mb-4">
            <span>Rede de Especialistas • Caxias do Sul e Serra Gaúcha</span>
          </div>

          <h1 className="text-fluid-hero font-bold text-ivory font-display tracking-tight">
            Trabalhe Conosco: Seja um Prestador Parceiro{' '}
            <span className="text-amber-bright">Revitta</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-stone-300 max-w-3xl mx-auto leading-relaxed">
            Conectamos pedreiros, eletricistas, encanadores, telhadistas, pintores, calceteiros e
            azulejistas às obras residenciais, comerciais, industriais e condominiais da Revitta em
            Caxias do Sul. Tenha fluxo contínuo de obras e{' '}
            <strong className="text-white font-semibold">pagamento pontual por medição</strong>.
          </p>
        </div>

        {/* Dedicated Partnership Form */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-10 relative z-10">
          <div className="bg-white text-obsidian p-6 sm:p-9 rounded-3xl border border-stone-200 shadow-2xl relative">
            {/* Form Title & Subtitle */}
            <div className="mb-6 pb-5 border-b border-stone-200">
              <div className="inline-flex items-center gap-1.5 text-amber-luxury text-xs font-bold uppercase tracking-[0.14em] mb-1">
                <FileText className="w-3.5 h-3.5" />
                <span>Formulário de Credenciamento Técnico</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-obsidian font-display">
                Cadastro de Profissional Liberal
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 mt-1.5">
                Preencha as informações abaixo para integrar o banco de profissionais prestadores
                da Revitta em Caxias do Sul, Farroupilha e Flores da Cunha.
              </p>
            </div>

            {submittedData ? (
              (() => {
                const { subject: mailSubject, body: mailBody } = generateEmailPayload(
                  formData,
                  submittedData.protocol
                );
                const mailtoHref = `mailto:${PARTNER_EMAIL}?subject=${encodeURIComponent(
                  mailSubject
                )}&body=${encodeURIComponent(mailBody)}`;
                return (
                  <div className="py-6 px-5 sm:px-7 rounded-2xl bg-ivory border border-wa-green/40 text-center space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-wa-green/15 text-wa-green flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-wa-green block">
                        Cadastro Registrado com Sucesso!
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-obsidian font-display mt-1">
                        Obrigado, {formData.fullName.split(' ')[0]}!
                      </h3>
                      <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto mt-2 leading-relaxed">
                        Seu perfil foi registrado sob o protocolo{' '}
                        <strong className="text-obsidian font-semibold">
                          {submittedData.protocol}
                        </strong>{' '}
                        e direcionado para a equipe comercial e de engenharia da Revitta em{' '}
                        <strong className="text-obsidian font-semibold">{PARTNER_EMAIL}</strong>.
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-obsidian text-white text-xs font-medium shadow-sm">
                      <Mail className="w-3.5 h-3.5 text-amber-bright" />
                      <span>
                        Encaminhado para: <strong>{PARTNER_EMAIL}</strong>
                      </span>
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-stone-200 text-left max-w-md mx-auto text-xs space-y-1.5 text-stone-600 shadow-xs">
                      <div>
                        <strong className="text-obsidian">Especialidade:</strong>{' '}
                        {formData.mainSpecialty}
                      </div>
                      <div>
                        <strong className="text-obsidian">WhatsApp de Contato:</strong>{' '}
                        {formData.phone}
                      </div>
                      <div>
                        <strong className="text-obsidian">Cidade:</strong> {formData.city}
                      </div>
                      <div>
                        <strong className="text-obsidian">E-mail de Destino:</strong>{' '}
                        {PARTNER_EMAIL}
                      </div>
                      <div>
                        <strong className="text-obsidian">Protocolo:</strong>{' '}
                        {submittedData.protocol} ({submittedData.date})
                      </div>
                    </div>

                    <div className="pt-2 flex flex-col gap-2.5 max-w-md mx-auto">
                      <a
                        href={mailtoHref}
                        className="w-full inline-flex items-center justify-center gap-2 bg-obsidian hover:bg-graphite text-white text-xs sm:text-sm font-bold py-3 px-4 rounded-xl shadow-md transition-all"
                      >
                        <Mail className="w-4 h-4 text-amber-bright" />
                        <span>Abrir no seu E-mail ({PARTNER_EMAIL})</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="w-full inline-flex items-center justify-center gap-2 bg-ivory hover:bg-stone-200/70 text-obsidian text-xs sm:text-sm font-semibold py-2.5 px-4 rounded-xl border border-stone-300 transition-all cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <CheckCheck className="w-4 h-4 text-wa-green" />
                            <span className="text-wa-green font-bold">
                              Resumo copiado com sucesso!
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4 text-amber-luxury" />
                            <span>Copiar Resumo dos Dados</span>
                          </>
                        )}
                      </button>

                      <a
                        href={createWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 bg-wa-green hover:bg-wa-green-dark text-white text-xs sm:text-sm font-bold py-2.5 px-4 rounded-xl shadow-sm transition-all"
                      >
                        <Phone className="w-4 h-4 fill-white" />
                        <span>Falar no WhatsApp da Revitta</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => setSubmittedData(null)}
                        className="text-xs font-bold text-stone-500 hover:text-obsidian py-1 transition-colors cursor-pointer"
                      >
                        Cadastrar Outro Profissional
                      </button>
                    </div>
                  </div>
                );
              })()
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="p-3.5 rounded-2xl bg-ivory border border-stone-200 flex items-start gap-3 text-xs text-obsidian">
                  <div className="w-8 h-8 rounded-xl bg-obsidian text-amber-bright flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="leading-snug">
                    <span className="font-bold text-obsidian block">
                      Encaminhamento Direto por E-mail
                    </span>
                    <span className="text-stone-600">
                      Os dados cadastrados serão encaminhados para a coordenação em{' '}
                      <strong className="text-obsidian font-semibold">{PARTNER_EMAIL}</strong> para
                      análise técnica e contato.
                    </span>
                  </div>
                </div>

                {formError && (
                  <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                    <span>{formError}</span>
                  </div>
                )}

                {/* Section 1 */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-obsidian border-b border-stone-200 pb-1.5 flex items-center gap-2">
                    <Users className="w-3.5 h-3.5 text-amber-luxury" />
                    <span>1. Identificação e Contato</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-semibold text-obsidian mb-1"
                      >
                        Nome Completo <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="Ex: Carlos Eduardo de Oliveira"
                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-luxury bg-white text-obsidian"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold text-obsidian mb-1"
                      >
                        WhatsApp / Celular com DDD <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Ex: (54) 99999-9999"
                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-luxury bg-white text-obsidian"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold text-obsidian mb-1"
                      >
                        E-mail de Contato
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Ex: seuemail@exemplo.com"
                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-luxury bg-white text-obsidian"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="city"
                        className="block text-xs font-semibold text-obsidian mb-1"
                      >
                        Cidade onde reside <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-luxury bg-white text-obsidian"
                      >
                        <option value="Caxias do Sul">Caxias do Sul</option>
                        <option value="Farroupilha">Farroupilha</option>
                        <option value="Flores da Cunha">Flores da Cunha</option>
                        <option value="São Marcos">São Marcos</option>
                        <option value="Bento Gonçalves">Bento Gonçalves</option>
                        <option value="Outra cidade da Serra Gaúcha">
                          Outra cidade da Serra Gaúcha
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="neighborhood"
                        className="block text-xs font-semibold text-obsidian mb-1"
                      >
                        Bairro
                      </label>
                      <input
                        type="text"
                        id="neighborhood"
                        name="neighborhood"
                        value={formData.neighborhood}
                        onChange={handleInputChange}
                        placeholder="Ex: São Pelegrino, Pio X, Centro..."
                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-luxury bg-white text-obsidian"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 2 */}
                <div className="space-y-4 pt-2">
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-obsidian border-b border-stone-200 pb-1.5 flex items-center gap-2">
                    <Wrench className="w-3.5 h-3.5 text-amber-luxury" />
                    <span>2. Especialidade e Perfil Técnico</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="mainSpecialty"
                        className="block text-xs font-semibold text-obsidian mb-1"
                      >
                        Especialidade Principal <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="mainSpecialty"
                        name="mainSpecialty"
                        required
                        value={formData.mainSpecialty}
                        onChange={handleInputChange}
                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-luxury bg-white text-obsidian"
                      >
                        <option value="">Selecione sua principal especialidade...</option>
                        {SPECIALTY_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="experienceYears"
                        className="block text-xs font-semibold text-obsidian mb-1"
                      >
                        Tempo de Experiência
                      </label>
                      <select
                        id="experienceYears"
                        name="experienceYears"
                        value={formData.experienceYears}
                        onChange={handleInputChange}
                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-luxury bg-white text-obsidian"
                      >
                        <option value="Menos de 2 anos">Menos de 2 anos</option>
                        <option value="2 a 5 anos">2 a 5 anos</option>
                        <option value="5 a 10 anos">5 a 10 anos</option>
                        <option value="Mais de 10 anos">Mais de 10 anos (Mestre de ofício)</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="taxStatus"
                        className="block text-xs font-semibold text-obsidian mb-1"
                      >
                        Situação de Emissão de Nota
                      </label>
                      <select
                        id="taxStatus"
                        name="taxStatus"
                        value={formData.taxStatus}
                        onChange={handleInputChange}
                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-luxury bg-white text-obsidian"
                      >
                        <option value="MEI (Microempreendedor Individual)">Possuo MEI ativo</option>
                        <option value="ME ou EPP (Empresa de Pequeno Porte)">
                          Possuo ME / EPP / Ltda
                        </option>
                        <option value="Autônomo com emissão de RPA">
                          Autônomo (Emissão de RPA)
                        </option>
                        <option value="Pessoa Física (Interesse em regularizar MEI)">
                          Pessoa Física (em regularização)
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="hasOwnTools"
                        className="block text-xs font-semibold text-obsidian mb-1"
                      >
                        Ferramental Próprio
                      </label>
                      <select
                        id="hasOwnTools"
                        name="hasOwnTools"
                        value={formData.hasOwnTools}
                        onChange={handleInputChange}
                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-luxury bg-white text-obsidian"
                      >
                        <option value="Sim, ferramentas completas para meu ofício">
                          Sim, ferramentas completas para o ofício
                        </option>
                        <option value="Ferramentas básicas">
                          Ferramentas básicas essenciais
                        </option>
                        <option value="Necessito de apoio com maquinário pesado">
                          Preciso de apoio com maquinário pesado
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="hasOwnVehicle"
                        className="block text-xs font-semibold text-obsidian mb-1"
                      >
                        Transporte e Deslocamento
                      </label>
                      <select
                        id="hasOwnVehicle"
                        name="hasOwnVehicle"
                        value={formData.hasOwnVehicle}
                        onChange={handleInputChange}
                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-luxury bg-white text-obsidian"
                      >
                        <option value="Sim, carro / utilitário próprio">
                          Sim, carro ou utilitário próprio
                        </option>
                        <option value="Sim, moto própria">Sim, moto própria</option>
                        <option value="Transporte público / Carona">
                          Transporte público / outros
                        </option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-obsidian mb-1.5">
                        Habilidades Secundárias (Marque o que mais domina além do seu ofício
                        principal)
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {SECONDARY_SPECIALTIES.map((item) => {
                          const isChecked = formData.secondarySpecialties.includes(item);
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => handleSecondaryToggle(item)}
                              className={`text-left px-2.5 py-2 rounded-xl border text-xs transition-colors flex items-center gap-1.5 cursor-pointer ${
                                isChecked
                                  ? 'bg-obsidian text-white border-obsidian font-medium'
                                  : 'bg-ivory hover:bg-stone-200/70 text-obsidian border-stone-200'
                              }`}
                            >
                              <span
                                className={`w-3.5 h-3.5 rounded flex items-center justify-center shrink-0 text-[10px] ${
                                  isChecked
                                    ? 'bg-amber-bright text-obsidian font-bold'
                                    : 'border border-stone-400'
                                }`}
                              >
                                {isChecked && '✓'}
                              </span>
                              <span className="truncate">{item}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 3 */}
                <div className="space-y-4 pt-2">
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-obsidian border-b border-stone-200 pb-1.5 flex items-center gap-2">
                    <Briefcase className="w-3.5 h-3.5 text-amber-luxury" />
                    <span>3. Histórico e Portfólio</span>
                  </h3>

                  <div className="space-y-3">
                    <div>
                      <label
                        htmlFor="portfolioUrl"
                        className="block text-xs font-semibold text-obsidian mb-1"
                      >
                        Link para Fotos / Instagram Profissional / Portfólio (opcional)
                      </label>
                      <input
                        type="text"
                        id="portfolioUrl"
                        name="portfolioUrl"
                        value={formData.portfolioUrl}
                        onChange={handleInputChange}
                        placeholder="Ex: @seuperfil no Instagram ou link do Google Drive"
                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-luxury bg-white text-obsidian"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="bio"
                        className="block text-xs font-semibold text-obsidian mb-1"
                      >
                        Resumo da sua experiência e obras de destaque
                      </label>
                      <textarea
                        id="bio"
                        name="bio"
                        rows={3}
                        value={formData.bio}
                        onChange={handleInputChange}
                        placeholder="Conte brevemente sobre o tipo de reformas que você mais executa, bairros onde já trabalhou em Caxias do Sul e diferenciais do seu acabamento..."
                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-luxury bg-white text-obsidian"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 4 */}
                <div className="space-y-4 pt-2">
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-obsidian border-b border-stone-200 pb-1.5 flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-amber-luxury" />
                    <span>4. Disponibilidade e Termos</span>
                  </h3>

                  <div>
                    <label
                      htmlFor="availability"
                      className="block text-xs font-semibold text-obsidian mb-1"
                    >
                      Disponibilidade para Obras
                    </label>
                    <select
                      id="availability"
                      name="availability"
                      value={formData.availability}
                      onChange={handleInputChange}
                      className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-luxury bg-white text-obsidian"
                    >
                      <option value="Por empreitada / projetos fechados">
                        Por empreitada / projetos fechados (Flexível)
                      </option>
                      <option value="Integral (dedicação prioritária à Revitta)">
                        Integral (Dedicação prioritária à Revitta)
                      </option>
                      <option value="Atendimento pontual em manutenções rápidas">
                        Atendimento pontual em manutenções rápidas
                      </option>
                      <option value="Finais de semana e plantões emergenciais">
                        Finais de semana e plantões emergenciais
                      </option>
                    </select>
                  </div>

                  <div className="pt-2">
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        name="agreedLgpd"
                        checked={formData.agreedLgpd}
                        onChange={handleCheckboxChange}
                        className="mt-1 w-4 h-4 rounded text-amber-luxury border-stone-300 focus:ring-amber-luxury"
                      />
                      <span className="text-xs text-stone-600 leading-snug">
                        Concordo que a{' '}
                        <strong className="text-obsidian font-semibold">{COMPANY_INFO.name}</strong>{' '}
                        armazene meus dados profissionais para fins de contato e avaliação para
                        prestação de serviços técnicos, em conformidade com a LGPD.
                      </span>
                    </label>
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2.5 bg-obsidian hover:bg-graphite text-white font-bold text-sm sm:text-base py-3.5 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all active:scale-[0.99] disabled:opacity-75 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Enviando cadastro para análise técnica...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-amber-bright" />
                        <span>Enviar Cadastro de Profissional Parceiro</span>
                      </>
                    )}
                  </button>
                  <p className="text-[11px] text-stone-500 text-center mt-2">
                    Os dados são encaminhados diretamente para{' '}
                    <strong className="text-obsidian font-semibold">{PARTNER_EMAIL}</strong>.
                    Retorno em até 48 horas úteis.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 relative z-20">
        {/* Quick Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-10">
          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs text-center">
            <Coins className="w-5 h-5 text-wa-green mx-auto mb-1.5" />
            <div className="text-xs sm:text-sm font-bold text-obsidian">Pagamento Pontual</div>
            <div className="text-[11px] text-stone-500 mt-0.5">Por etapa e medição</div>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs text-center">
            <HardHat className="w-5 h-5 text-amber-luxury mx-auto mb-1.5" />
            <div className="text-xs sm:text-sm font-bold text-obsidian">Canteiro Organizado</div>
            <div className="text-[11px] text-stone-500 mt-0.5">Materiais entregues</div>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs text-center">
            <ShieldCheck className="w-5 h-5 text-amber-luxury mx-auto mb-1.5" />
            <div className="text-xs sm:text-sm font-bold text-obsidian">Segurança Jurídica</div>
            <div className="text-[11px] text-stone-500 mt-0.5">Contrato transparente</div>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs text-center">
            <Users className="w-5 h-5 text-amber-luxury mx-auto mb-1.5" />
            <div className="text-xs sm:text-sm font-bold text-obsidian">+50 Especialistas</div>
            <div className="text-[11px] text-stone-500 mt-0.5">Rede ativa em Caxias</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-7 rounded-3xl border border-stone-200 shadow-sm space-y-5">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-obsidian text-amber-bright flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-obsidian font-display">
                    Vantagens para Você
                  </h2>
                  <p className="text-xs text-stone-500">
                    Por que os melhores profissionais de Caxias do Sul escolhem a Revitta
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-2 text-sm text-stone-600">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-wa-green/10 flex items-center justify-center text-wa-green shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-obsidian text-sm">
                      Sem tempo ocioso entre obras
                    </h3>
                    <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">
                      Garantimos um fluxo contínuo de projetos residenciais, prediais, comerciais e
                      industriais em Caxias do Sul, com obras em todos os bairros.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-wa-green/10 flex items-center justify-center text-wa-green shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-obsidian text-sm">Você não gasta com materiais</h3>
                    <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">
                      Toda a especificação, compra e logística de entrega de insumos no canteiro
                      ficam sob responsabilidade da Revitta. Você traz seu ofício e ferramentas.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-wa-green/10 flex items-center justify-center text-wa-green shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-obsidian text-sm">
                      Respaldo técnico de coordenação de obra
                    </h3>
                    <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">
                      Escopos fechados antes do início, alinhamento técnico entre frentes e suporte
                      comercial junto ao cliente final ou síndico.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-wa-green/10 flex items-center justify-center text-wa-green shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-obsidian text-sm">
                      Valorização da sua mão de obra
                    </h3>
                    <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">
                      Remuneração justa por etapa entregue, prazos realistas e parceria de longo
                      prazo para quem executa com rigor e limpeza.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-ivory border border-stone-200 flex items-center justify-between gap-3 text-xs">
                <div>
                  <span className="font-bold text-obsidian block">Dúvidas sobre o cadastro?</span>
                  <span className="text-stone-600">
                    Fale direto com nossa coordenação em Caxias do Sul.
                  </span>
                </div>
                <a
                  href={createWhatsAppUrl(
                    'Olá! Gostaria de falar sobre cadastro de prestador parceiro na Revitta Caxias.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-wa-green hover:bg-wa-green-dark text-white font-bold py-2 px-3.5 rounded-xl transition-all shadow-sm shrink-0"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-xs space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-obsidian font-display flex items-center gap-2">
                <Wrench className="w-4 h-4 text-amber-luxury" />
                <span>Profissionais mais requisitados</span>
              </h3>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="px-2.5 py-1.5 rounded-lg bg-ivory border border-stone-200 text-obsidian font-medium">
                  Pedreiros &amp; Calceteiros
                </span>
                <span className="px-2.5 py-1.5 rounded-lg bg-ivory border border-stone-200 text-obsidian font-medium">
                  Eletricistas NR-10 / NBR 5410
                </span>
                <span className="px-2.5 py-1.5 rounded-lg bg-ivory border border-stone-200 text-obsidian font-medium">
                  Encanadores &amp; Caça-vazamento
                </span>
                <span className="px-2.5 py-1.5 rounded-lg bg-ivory border border-stone-200 text-obsidian font-medium">
                  Azulejistas / Porcelanatistas
                </span>
                <span className="px-2.5 py-1.5 rounded-lg bg-ivory border border-stone-200 text-obsidian font-medium">
                  Pintores Residenciais &amp; Prediais
                </span>
                <span className="px-2.5 py-1.5 rounded-lg bg-ivory border border-stone-200 text-obsidian font-medium">
                  Gesseiros Drywall &amp; Forro PVC
                </span>
                <span className="px-2.5 py-1.5 rounded-lg bg-ivory border border-stone-200 text-obsidian font-medium">
                  Telhadistas NR-35 &amp; Calheiros
                </span>
              </div>
            </div>

            <div className="bg-obsidian text-ivory p-6 rounded-3xl border border-white/10 shadow-xl space-y-3 text-xs">
              <div className="flex items-center gap-2 text-amber-bright font-bold text-sm">
                <MapPin className="w-4 h-4" />
                <span>Sede Revitta em Caxias do Sul</span>
              </div>
              <p className="text-stone-300 leading-relaxed">{COMPANY_INFO.fullAddress}</p>
              <p className="text-stone-400">
                Telefone &amp; WhatsApp:{' '}
                <strong className="text-ivory">{COMPANY_INFO.phoneFormatted}</strong>
              </p>
              <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-stone-300">
                <span>Nossos canais oficiais:</span>
                <SocialLinksRow variant="header" />
              </div>
            </div>
          </div>
        </div>

        {/* Regional & Technical Criteria Depth */}
        <section className="mt-12 bg-white rounded-3xl border border-stone-200 p-6 sm:p-10 shadow-xs max-w-4xl mx-auto space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-amber-luxury block mb-1">
              Padrão de Qualidade &amp; Segurança na Obra
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-obsidian font-display">
              Como funciona o credenciamento de prestadores em Caxias do Sul e Serra Gaúcha
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
              A Revitta Construção e Reformas mantém uma rede ativa de profissionais autônomos e
              microempreendedores individuais (MEI) para atender demandas contínuas de reformas
              residenciais, comerciais, industriais, manutenção predial em condomínios e reparos
              para imobiliárias em{' '}
              <strong className="text-obsidian">
                Caxias do Sul, Farroupilha, Flores da Cunha e São Marcos
              </strong>
              . Nossos parceiros atuam com organização de canteiro, respeito às normas dos
              condomínios (ABNT NBR 16280) e compromisso rigoroso com o prazo combinado.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
            <div className="p-4 rounded-2xl bg-ivory border border-stone-200">
              <div className="font-bold text-obsidian mb-1">1. Análise &amp; Triagem Técnica</div>
              <p className="text-stone-600 text-xs leading-relaxed">
                Avaliamos portfólio de obras executadas, especialidade principal, ferramental
                próprio e referências profissionais na região de Caxias do Sul.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-ivory border border-stone-200">
              <div className="font-bold text-obsidian mb-1">2. Alinhamento &amp; Contrato</div>
              <p className="text-stone-600 text-xs leading-relaxed">
                Definimos escopo fechado por empreitada ou diária técnica, normas ABNT aplicáveis
                (NBR 5410, NR-10, NR-35) e prazos de entrega transparentes.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-ivory border border-stone-200">
              <div className="font-bold text-obsidian mb-1">3. Obra Assistida &amp; PIX</div>
              <p className="text-stone-600 text-xs leading-relaxed">
                Materiais entregues no local pela Revitta, suporte de coordenação no canteiro e
                repasse pontual via PIX após conferência da etapa executada.
              </p>
            </div>
          </div>
        </section>

        {/* Semantic FAQ Section */}
        <div className="mt-10 bg-white rounded-3xl border border-stone-200 p-6 sm:p-10 shadow-xs max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 border-l-2 border-amber-luxury pl-3 text-obsidian text-xs font-bold uppercase tracking-[0.14em] mb-2">
              <HelpCircle className="w-3.5 h-3.5 text-amber-luxury" />
              <span>Dúvidas dos Prestadores</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-obsidian font-display">
              Perguntas Frequentes sobre a Parceria
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 mt-1">
              Transparência total desde o primeiro contato em Caxias do Sul.
            </p>
          </div>

          <div className="space-y-3">
            {faqPartner.map((item, index) => (
              <details
                key={index}
                open={index === 0}
                className="group rounded-2xl border border-stone-200 overflow-hidden transition-all bg-ivory/40 hover:border-amber-luxury/60"
              >
                <summary
                  onClick={() => setFaqOpenIndex(faqOpenIndex === index ? null : index)}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 text-xs sm:text-sm font-bold text-obsidian hover:text-amber-luxury transition-colors cursor-pointer list-none select-none"
                >
                  <span>{item.q}</span>
                  <ChevronDown className="w-4 h-4 text-amber-luxury shrink-0 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-sm text-stone-700 leading-relaxed border-t border-stone-200/80 pt-3 bg-white">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
