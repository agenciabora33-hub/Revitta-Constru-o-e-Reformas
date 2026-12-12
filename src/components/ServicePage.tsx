import React, { useState, useEffect } from 'react';
import {
  Building2,
  Zap,
  Droplets,
  Home,
  Layers,
  Maximize2,
  Paintbrush,
  Hammer,
  ShieldCheck,
  Wrench,
  ArrowLeft,
  MessageSquare,
  Phone,
  CheckCircle2,
  Award,
  FileText,
  Sparkles,
  MapPin,
  ChevronRight,
  ChevronDown,
  HelpCircle,
  ArrowRight,
  Shield,
  Check,
} from 'lucide-react';
import { ServiceDetailed } from '../types';
import { DETAILED_SERVICES } from '../data/servicesDetailedData';
import {
  COMPANY_INFO,
  CITIES,
  BEFORE_AFTER_ITEMS,
  createServiceCityWhatsAppUrl,
} from '../data/revittaData';
import { AtendimentoTransparencia } from './AtendimentoTransparencia';

const iconComponents: Record<string, React.ElementType> = {
  Building2,
  Zap,
  Droplets,
  Home,
  Layers,
  Maximize2,
  Paintbrush,
  Hammer,
  ShieldCheck,
  Wrench,
};

interface ServicePageProps {
  service?: ServiceDetailed;
  serviceId?: string;
  onBackToHome: () => void;
  onNavigateToService: (serviceId: string) => void;
}

export const ServicePage: React.FC<ServicePageProps> = ({
  service: serviceProp,
  serviceId,
  onBackToHome,
  onNavigateToService,
}) => {
  const service =
    serviceProp ?? DETAILED_SERVICES.find((s) => s.id === serviceId) ?? DETAILED_SERVICES[0];
  const [selectedCity, setSelectedCity] = useState<string>(CITIES[0].name);

  useEffect(() => {
    const originalTitle = document.title;
    document.title = service.seoTitle;

    let metaDesc = document.querySelector('meta[name="description"]');
    const originalDesc = metaDesc ? metaDesc.getAttribute('content') : '';
    if (metaDesc) {
      metaDesc.setAttribute('content', service.seoDescription);
    } else {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      metaDesc.setAttribute('content', service.seoDescription);
      document.head.appendChild(metaDesc);
    }

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    const originalCanonical = canonicalEl?.getAttribute('href') || '';
    if (canonicalEl) canonicalEl.setAttribute('href', service.canonicalUrl);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    const originalOgTitle = ogTitle?.getAttribute('content') || '';
    if (ogTitle) ogTitle.setAttribute('content', service.seoTitle);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    const originalOgDesc = ogDesc?.getAttribute('content') || '';
    if (ogDesc) ogDesc.setAttribute('content', service.seoDescription);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    const originalOgUrl = ogUrl?.getAttribute('content') || '';
    if (ogUrl) ogUrl.setAttribute('content', service.canonicalUrl);

    const prerenderScript = document.getElementById('prerender-structured-data');
    const alreadyPrerenderedForService =
      prerenderScript && prerenderScript.textContent?.includes(service.canonicalUrl);

    let injectedScript: HTMLScriptElement | null = null;
    if (!alreadyPrerenderedForService) {
      const existingDynamic = document.getElementById('service-structured-data');
      if (existingDynamic) existingDynamic.remove();

      const schemaScript = document.createElement('script');
      schemaScript.type = 'application/ld+json';
      schemaScript.id = 'service-structured-data';
      const structuredData = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Service',
            '@id': `${service.canonicalUrl}#service`,
            name: service.title,
            serviceType: service.categoryLabel,
            description: service.geoDirectAnswer,
            url: service.canonicalUrl,
            provider: {
              '@type': 'HomeAndConstructionBusiness',
              '@id': `${COMPANY_INFO.website}#empresa`,
              name: COMPANY_INFO.name,
              url: COMPANY_INFO.website,
              telephone: `+${COMPANY_INFO.phoneRaw}`,
              address: {
                '@type': 'PostalAddress',
                streetAddress: COMPANY_INFO.address,
                addressLocality: COMPANY_INFO.city,
                addressRegion: COMPANY_INFO.state,
                postalCode: COMPANY_INFO.cep,
                addressCountry: 'BR',
              },
              taxID: COMPANY_INFO.cnpj,
            },
            areaServed: [
              { '@type': 'City', name: 'Caxias do Sul' },
              { '@type': 'City', name: 'Farroupilha' },
              { '@type': 'City', name: 'Flores da Cunha' },
              { '@type': 'City', name: 'São Marcos' },
            ],
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: `Escopo de ${service.title}`,
              itemListElement: service.scopeIncluded.map((item, idx) => ({
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: item,
                },
                position: idx + 1,
              })),
            },
          },
          {
            '@type': 'BreadcrumbList',
            '@id': `${service.canonicalUrl}#breadcrumb`,
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Início',
                item: COMPANY_INFO.website,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Serviços',
                item: `${COMPANY_INFO.website}#servicos`,
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: service.title,
                item: service.canonicalUrl,
              },
            ],
          },
          {
            '@type': 'FAQPage',
            '@id': `${service.canonicalUrl}#faq`,
            mainEntity: service.serviceFaqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          },
        ],
      };
      schemaScript.text = JSON.stringify(structuredData);
      document.head.appendChild(schemaScript);
      injectedScript = schemaScript;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });

    return () => {
      document.title = originalTitle;
      if (metaDesc && originalDesc) metaDesc.setAttribute('content', originalDesc);
      if (canonicalEl && originalCanonical) canonicalEl.setAttribute('href', originalCanonical);
      if (ogTitle && originalOgTitle) ogTitle.setAttribute('content', originalOgTitle);
      if (ogDesc && originalOgDesc) ogDesc.setAttribute('content', originalOgDesc);
      if (ogUrl && originalOgUrl) ogUrl.setAttribute('content', originalOgUrl);
      if (injectedScript) injectedScript.remove();
    };
  }, [service]);

  const IconComp = iconComponents[service.iconName] || Building2;
  const serviceWhatsAppUrl = createServiceCityWhatsAppUrl(service.title, selectedCity);

  const relatedServices = DETAILED_SERVICES.filter(
    (s) => service.relatedServiceIds.includes(s.id) && s.id !== service.id
  ).slice(0, 3);

  const beforeAfterCase = BEFORE_AFTER_ITEMS.find(
    (item) => item.id === service.recommendedBeforeAfterId
  );

  return (
    <div className="bg-ivory min-h-screen py-6 sm:py-10">
      {/* Breadcrumb & Return Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-200 text-xs sm:text-sm">
          <nav aria-label="breadcrumb" className="text-stone-600">
            <ol
              className="flex items-center gap-1.5 list-none p-0 m-0"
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
                  className="hover:text-amber-luxury font-medium transition-colors"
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
                className="inline-flex items-center gap-1.5"
              >
                <a
                  href="/#servicos"
                  onClick={(e) => {
                    e.preventDefault();
                    onBackToHome();
                    setTimeout(() => {
                      const el = document.querySelector('#servicos');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }, 150);
                  }}
                  className="hover:text-amber-luxury font-medium transition-colors"
                  itemProp="item"
                >
                  <span itemProp="name">Serviços</span>
                </a>
                <meta itemProp="position" content="2" />
                <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
              </li>
              <li
                itemProp="itemListElement"
                itemScope
                itemType="https://schema.org/ListItem"
                className="inline-flex items-center"
              >
                <span
                  className="font-semibold text-obsidian truncate max-w-[200px] sm:max-w-none"
                  itemProp="name"
                >
                  {service.title}
                </span>
                <meta itemProp="position" content="3" />
              </li>
            </ol>
          </nav>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackToHome();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-stone-100 border border-stone-200 text-obsidian font-semibold text-xs transition-colors shadow-xs"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-amber-luxury" />
            <span>Voltar para a página inicial</span>
          </a>
        </div>
      </div>

      <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Service Hero */}
        <header className="bg-white rounded-2xl p-6 sm:p-10 border border-stone-200 shadow-md relative overflow-hidden">
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 border-l-2 border-amber-luxury pl-3 text-amber-luxury text-xs font-bold tracking-[0.14em] uppercase mb-4">
                <IconComp className="w-4 h-4 text-amber-luxury" />
                <span>{service.categoryLabel}</span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold font-display text-obsidian tracking-tight leading-tight">
                {service.h1}
              </h1>

              <p className="text-base sm:text-lg text-stone-600 mt-3 leading-relaxed">
                {service.subtitle}
              </p>

              {/* E-E-A-T Authority Row */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs pt-5 border-t border-stone-100">
                <span className="inline-flex items-center gap-1.5 text-obsidian font-semibold">
                  <ShieldCheck className="w-4 h-4 text-amber-luxury" />
                  Equipe Própria Multidisciplinar
                </span>
                <span className="inline-flex items-center gap-1.5 text-obsidian font-semibold">
                  <Award className="w-4 h-4 text-wa-green" />
                  Garantia Contratual Formal
                </span>
                <span className="inline-flex items-center gap-1.5 text-obsidian font-semibold">
                  <FileText className="w-4 h-4 text-amber-luxury" />
                  CNPJ: {COMPANY_INFO.cnpj}
                </span>
                <span className="inline-flex items-center gap-1.5 text-obsidian font-semibold">
                  <MapPin className="w-4 h-4 text-amber-luxury" />
                  Caxias do Sul &amp; Serra Gaúcha
                </span>
              </div>
            </div>

            {/* Fast Conversion Card */}
            <div className="w-full lg:w-80 shrink-0 bg-obsidian text-ivory rounded-2xl p-5 sm:p-6 shadow-xl border border-white/10 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-amber-bright flex items-center gap-1.5 mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-wa-green" />
                  Orçamento Transparente
                </span>
                <p className="text-sm text-stone-300 leading-snug mb-4">
                  Triagem rápida pelo WhatsApp e agendamento presencial com memorial técnico completo.
                </p>

                <div className="mb-4">
                  <label
                    htmlFor="hero-city-select"
                    className="block text-xs text-stone-300 font-medium mb-1.5"
                  >
                    Cidade do imóvel:
                  </label>
                  <select
                    id="hero-city-select"
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="w-full bg-graphite text-ivory text-xs font-semibold rounded-xl px-3 py-2.5 border border-white/15 focus:outline-none focus:ring-2 focus:ring-amber-bright cursor-pointer"
                  >
                    {CITIES.map((c) => (
                      <option key={c.name} value={c.name} className="bg-obsidian text-ivory">
                        {c.name} (CEP: {c.cep})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2.5">
                <a
                  href={serviceWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-wa-green hover:bg-wa-green-dark text-white text-sm font-bold py-3 px-4 rounded-xl shadow-md transition-all active:scale-[0.98]"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>Pedir Orçamento no WhatsApp</span>
                </a>
                <a
                  href={`tel:+${COMPANY_INFO.phoneRaw}`}
                  className="w-full inline-flex items-center justify-center gap-2 bg-graphite hover:bg-graphite-light border border-white/10 text-ivory text-xs font-semibold py-2.5 px-3 rounded-xl transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-bright" />
                  <span>Ligar Agora: {COMPANY_INFO.phoneFormatted}</span>
                </a>
              </div>
            </div>
          </div>
        </header>

        {/* GEO Direct Answer & Fact Sheet */}
        <section
          id="geo-resumo-tecnico"
          aria-label="Resumo Técnico GEO"
          className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 shadow-xs"
        >
          <div className="border-l-2 border-amber-luxury pl-3 text-obsidian font-bold text-xs uppercase tracking-[0.14em] mb-4">
            Síntese Técnica e Diretrizes Operacionais
          </div>

          <div className="bg-ivory rounded-xl p-4 sm:p-5 border border-stone-200 mb-6">
            <p className="text-sm sm:text-base text-obsidian leading-relaxed font-medium">
              &ldquo;{service.geoDirectAnswer}&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {service.geoKeyFacts.map((fact, idx) => (
              <div
                key={idx}
                className="bg-ivory/70 rounded-xl p-3.5 border border-stone-200 text-left"
              >
                <div className="text-[11px] font-bold text-amber-luxury uppercase tracking-wider mb-0.5">
                  {fact.label}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-obsidian">{fact.value}</div>
              </div>
            ))}
          </div>
        </section>

        {/* E-E-A-T Standards */}
        <section
          id="eeat-conformidade"
          aria-label="Autoridade e Normas Técnicas"
          className="bg-white rounded-2xl p-6 sm:p-10 border border-stone-200 shadow-xs"
        >
          <div className="max-w-3xl mb-8">
            <div className="inline-flex items-center gap-2 border-l-2 border-wa-green pl-3 text-obsidian text-xs font-bold uppercase tracking-[0.14em] mb-2">
              <Shield className="w-3.5 h-3.5 text-wa-green" />
              <span>Conformidade Técnica &amp; Normas ABNT</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-obsidian tracking-tight">
              Critérios técnicos, segurança e respaldo contratual
            </h2>
            <p className="text-sm text-stone-600 mt-2">
              Cada intervenção segue padrões técnicos documentados para garantir durabilidade e segurança ao seu patrimônio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-ivory rounded-2xl p-5 border border-stone-200 flex flex-col justify-between">
              <div>
                <div className="w-8 h-8 rounded-lg bg-obsidian text-amber-bright flex items-center justify-center font-bold text-xs mb-3">
                  01
                </div>
                <h3 className="text-sm font-bold text-obsidian mb-1 font-sans">Experiência Local</h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {service.eeat.experienceYears}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-stone-200 text-[11px] font-semibold text-obsidian">
                Desde abril de 2020
              </div>
            </div>

            <div className="bg-ivory rounded-2xl p-5 border border-stone-200 flex flex-col justify-between">
              <div>
                <div className="w-8 h-8 rounded-lg bg-obsidian text-amber-bright flex items-center justify-center font-bold text-xs mb-3">
                  02
                </div>
                <h3 className="text-sm font-bold text-obsidian mb-1 font-sans">Equipe Especializada</h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {service.eeat.teamExpertise}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-stone-200 text-[11px] font-semibold text-obsidian">
                Hub multidisciplinar próprio
              </div>
            </div>

            <div className="bg-ivory rounded-2xl p-5 border border-stone-200 flex flex-col justify-between">
              <div>
                <div className="w-8 h-8 rounded-lg bg-obsidian text-amber-bright flex items-center justify-center font-bold text-xs mb-3">
                  03
                </div>
                <h3 className="text-sm font-bold text-obsidian mb-1 font-sans">Normas Aplicadas</h3>
                <ul className="text-xs text-stone-700 space-y-1.5 mt-2">
                  {service.eeat.abntNorms.map((n, i) => (
                    <li key={i} className="flex flex-col">
                      <span className="font-semibold text-obsidian">{n.code}</span>
                      <span className="text-[11px] text-stone-500">{n.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 pt-3 border-t border-stone-200 text-[11px] font-semibold text-obsidian">
                Rigor executivo e EPIs
              </div>
            </div>

            <div className="bg-ivory rounded-2xl p-5 border border-stone-200 flex flex-col justify-between">
              <div>
                <div className="w-8 h-8 rounded-lg bg-obsidian text-amber-bright flex items-center justify-center font-bold text-xs mb-3">
                  04
                </div>
                <h3 className="text-sm font-bold text-obsidian mb-1 font-sans">Garantia &amp; Nota Fiscal</h3>
                <p className="text-xs text-stone-600 leading-relaxed mb-2">
                  {service.eeat.guaranteePeriod}
                </p>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {service.eeat.taxCompliance}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-stone-200 text-[11px] font-semibold text-obsidian">
                CNPJ ativo e NF-e
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Overview & Materials */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 sm:p-10 border border-stone-200 shadow-xs space-y-6">
            <div>
              <h2 className="text-2xl font-bold font-display text-obsidian tracking-tight mb-3">
                Escopo Técnico e Execução em Caxias do Sul
              </h2>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                {service.overview}
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold text-obsidian mb-4 flex items-center gap-2 font-sans">
                <CheckCircle2 className="w-5 h-5 text-wa-green" />
                <span>O que contemplamos neste serviço:</span>
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.scopeIncluded.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-ivory border border-stone-200/70 text-xs sm:text-sm text-stone-700"
                  >
                    <Check className="w-4 h-4 text-amber-luxury shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-obsidian text-ivory rounded-2xl p-6 sm:p-8 flex flex-col justify-between border border-white/10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-bright uppercase tracking-[0.14em] mb-3">
                <Wrench className="w-4 h-4 text-amber-bright" />
                <span>Insumos &amp; Ferramental</span>
              </div>
              <h3 className="text-xl font-bold font-display text-ivory mb-4">
                Materiais e tecnologia aplicados
              </h3>
              <p className="text-xs text-stone-300 leading-relaxed mb-6">
                Especificamos materiais preparados para o clima úmido, o frio intenso e as exigências técnicas da Serra Gaúcha:
              </p>

              <ul className="space-y-3 text-xs text-stone-200">
                {service.materialsAndTech.map((tech, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-bright mt-1.5 shrink-0" />
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 text-xs text-stone-300">
              <span className="font-semibold text-ivory block mb-1">
                Assessoria na compra de insumos
              </span>
              Orientamos quantitativos exatos para evitar sobras ou faltas de materiais no decorrer da obra.
            </div>
          </div>
        </section>

        {/* Execution Steps */}
        <section className="bg-white rounded-2xl p-6 sm:p-10 border border-stone-200 shadow-xs">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-amber-luxury uppercase tracking-[0.14em]">
              Etapas do Atendimento
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-obsidian mt-1">
              Da triagem inicial à entrega garantida
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.executionSteps.map((step, idx) => (
              <div
                key={idx}
                className="relative p-5 rounded-xl bg-ivory border border-stone-200 flex flex-col justify-between"
              >
                <div>
                  <span className="text-2xl font-black font-display text-amber-luxury block mb-2">
                    {step.step}
                  </span>
                  <h3 className="text-sm font-bold text-obsidian mb-2 font-sans">{step.title}</h3>
                  <p className="text-xs text-stone-600 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Before/After Case Study */}
        {beforeAfterCase && (
          <section className="bg-white rounded-2xl p-6 sm:p-10 border border-stone-200 shadow-xs">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-bold text-amber-luxury uppercase tracking-wider">
                  Padrão de Entrega Revitta
                </span>
                <h2 className="text-xl sm:text-2xl font-bold font-display text-obsidian">
                  {beforeAfterCase.title}
                </h2>
                <p className="text-xs text-stone-500 mt-0.5">Local: {beforeAfterCase.location}</p>
              </div>
              <a
                href={serviceWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-wa-green-dark hover:underline"
              >
                <span>Quero um resultado assim no meu imóvel</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative rounded-xl overflow-hidden border border-stone-200">
                <img
                  src={beforeAfterCase.beforeImg}
                  alt={`Antes: ${beforeAfterCase.title}`}
                  width={720}
                  height={450}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-56 sm:h-72 object-cover"
                />
                <span className="absolute top-3 left-3 bg-black/80 text-white text-[11px] font-bold px-3 py-1 rounded-lg">
                  ANTES DA INTERVENÇÃO
                </span>
              </div>
              <div className="relative rounded-xl overflow-hidden border border-stone-300 shadow-md">
                <img
                  src={beforeAfterCase.afterImg}
                  alt={`Depois: ${beforeAfterCase.title}`}
                  width={720}
                  height={450}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-56 sm:h-72 object-cover"
                />
                <span className="absolute top-3 left-3 bg-wa-green text-white text-[11px] font-bold px-3 py-1 rounded-lg">
                  DEPOIS DA REVITTA
                </span>
              </div>
            </div>
            <p className="text-xs text-stone-600 mt-4 leading-relaxed bg-ivory p-4 rounded-xl border border-stone-200">
              <strong className="text-obsidian">Memorial da Obra:</strong>{' '}
              {beforeAfterCase.description}
            </p>
          </section>
        )}

        {/* Home Service & Transparency */}
        <AtendimentoTransparencia />

        {/* Semantic <details> Service FAQs (100% visible in SSR HTML for crawlers) */}
        <section
          id="faq-servico"
          aria-label={`Dúvidas Frequentes sobre ${service.title}`}
          className="bg-white rounded-2xl p-6 sm:p-10 border border-stone-200 shadow-xs"
        >
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold text-amber-luxury uppercase tracking-[0.14em] flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4" />
              Perguntas Frequentes &amp; Respostas Técnicas
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-obsidian mt-1">
              Dúvidas comuns sobre {service.title}
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 mt-2">
              Esclarecimentos diretos da nossa coordenação técnica em Caxias do Sul.
            </p>
          </div>

          <div className="space-y-3.5">
            {service.serviceFaqs.map((faq, index) => (
              <details
                key={index}
                open={index === 0}
                className="group rounded-2xl border border-stone-200 overflow-hidden transition-colors bg-ivory/40 hover:border-amber-luxury/60"
              >
                <summary className="w-full flex items-center justify-between p-4 sm:p-5 text-left bg-white hover:bg-ivory transition-colors cursor-pointer list-none select-none">
                  <span className="font-bold text-sm sm:text-base text-obsidian pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown className="w-4 h-4 text-amber-luxury shrink-0 transition-transform duration-200 group-open:rotate-180" />
                </summary>

                <div className="p-4 sm:p-5 bg-ivory border-t border-stone-200/80 text-xs sm:text-sm text-stone-700 space-y-3">
                  <div className="p-3 rounded-xl bg-white border border-stone-200 text-xs text-obsidian font-semibold flex items-start gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-amber-luxury shrink-0 mt-0.5" />
                    <span>
                      <strong>Resumo Direto:</strong> {faq.geoShortAnswer}
                    </span>
                  </div>
                  <p className="leading-relaxed">{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Neighborhood Coverage */}
        <section className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 shadow-xs">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4">
            <div>
              <h3 className="text-lg font-bold font-display text-obsidian flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-luxury" />
                <span>Bairros e Cidades Atendidas em {service.title}</span>
              </h3>
              <p className="text-xs text-stone-600 mt-1">
                Foco operacional em Caxias do Sul com atendimento complementar em cidades vizinhas.
              </p>
            </div>
            <span className="text-xs font-semibold text-obsidian bg-ivory px-3 py-1.5 rounded-lg border border-stone-200">
              Atendimento mediante agendamento
            </span>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {service.neighborhoodCoverage.map((bairro, idx) => (
              <span
                key={idx}
                className="text-xs px-3 py-1.5 rounded-lg bg-ivory border border-stone-200 text-obsidian font-medium"
              >
                • {bairro}
              </span>
            ))}
          </div>
        </section>

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <section className="pt-2">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs font-bold text-amber-luxury uppercase tracking-wider">
                  Especialidades Relacionadas
                </span>
                <h3 className="text-xl font-bold font-display text-obsidian mt-0.5">
                  Integre outras frentes na mesma gestão:
                </h3>
              </div>
              <button
                type="button"
                onClick={onBackToHome}
                className="text-xs font-bold text-obsidian hover:text-amber-luxury hover:underline cursor-pointer"
              >
                Ver todas as 12 especialidades →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedServices.map((rel) => {
                const RelIcon = iconComponents[rel.iconName] || Building2;
                return (
                  <div
                    key={rel.id}
                    className="p-5 rounded-2xl bg-white border border-stone-200 hover:border-amber-luxury/60 hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-9 h-9 rounded-lg bg-obsidian text-amber-bright flex items-center justify-center mb-3">
                        <RelIcon className="w-4 h-4" />
                      </div>
                      <h4 className="text-sm font-bold text-obsidian mb-1 font-sans">{rel.title}</h4>
                      <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                        {rel.subtitle}
                      </p>
                    </div>

                    <a
                      href={`/${rel.slug}/`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateToService(rel.id);
                      }}
                      className="mt-4 pt-3 border-t border-stone-100 text-xs font-bold text-obsidian hover:text-amber-luxury flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>Ver página completa</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Bottom CTA */}
        <section className="bg-obsidian text-ivory rounded-2xl p-6 sm:p-10 shadow-xl text-center relative overflow-hidden border border-white/10">
          <div className="max-w-2xl mx-auto space-y-4 relative z-10">
            <span className="inline-block border-b border-amber-bright pb-0.5 text-xs font-bold uppercase tracking-[0.14em] text-amber-bright">
              Atendimento Imediato em Caxias do Sul
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-display text-ivory">
              Solicite seu orçamento de {service.title}
            </h3>
            <p className="text-sm text-stone-300 leading-relaxed">
              Envie fotos ou medidas pelo WhatsApp para triagem rápida com nossa coordenação técnica.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={serviceWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-wa-green hover:bg-wa-green-dark text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-lg transition-all active:scale-[0.98]"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span>Pedir Orçamento no WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onBackToHome}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-graphite hover:bg-graphite-light border border-white/15 text-ivory font-semibold text-sm px-5 py-3.5 rounded-xl transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Voltar ao Início</span>
              </button>
            </div>
          </div>
        </section>
      </article>
    </div>
  );
};
