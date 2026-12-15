import React, { useState } from 'react';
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
  MessageSquare,
  ArrowRight,
  Check,
  MapPin,
  Sparkles,
} from 'lucide-react';
import {
  SERVICES,
  CITIES,
  createServiceCityWhatsAppUrl,
} from '../data/revittaData';
import { resolveServiceLink } from '../data/serviceLinks';
import { SectionReveal } from './SectionReveal';

const iconMap: Record<string, React.ElementType> = {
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

interface ServicesProps {
  onSelectService?: (serviceId: string) => void;
  onNavigateToGuiaPrecos?: () => void;
}

export const Services: React.FC<ServicesProps> = ({
  onSelectService,
  onNavigateToGuiaPrecos,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('todos');
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].title);
  const [selectedCity, setSelectedCity] = useState<string>(CITIES[0].name);

  const categories = [
    { id: 'todos', label: 'Todos os 8 Núcleos' },
    { id: 'civil', label: 'Obras & Industrial' },
    { id: 'instalacoes', label: 'Elétrica & Hidráulica' },
    { id: 'acabamentos', label: 'Pedreiro, Pisos & Drywall' },
    { id: 'manutencao', label: 'Condomínios, Pintura & Telhados' },
  ];

  const filteredServices =
    activeCategory === 'todos'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  const fastWhatsAppUrl = createServiceCityWhatsAppUrl(selectedService, selectedCity);

  return (
    <section
      id="servicos"
      className="bg-ivory relative py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
            <span className="inline-block border-b-2 border-amber-luxury pb-1 text-amber-luxury text-xs font-bold tracking-[0.16em] uppercase mb-3">
              Hub Técnico em Caxias do Sul
            </span>
            <h2 className="text-fluid-h2 font-bold font-display text-obsidian tracking-tight">
              8 núcleos especializados sob uma única coordenação de engenharia
            </h2>
            <p className="text-base sm:text-lg text-stone-600 mt-4 leading-relaxed">
              Do apartamento no Centro ao pavilhão no Distrito Industrial: atuamos com pedreiros, eletricistas, encanadores, azulejistas, pintores, telhadistas e calceteiros próprios em Caxias do Sul, Farroupilha e Flores da Cunha.
            </p>

            {/* Fast Estimator Selector */}
            <div className="mt-8 p-6 sm:p-7 bg-white rounded-2xl border border-stone-200/90 shadow-lg shadow-obsidian/5 text-left">
              <div className="flex items-center gap-2 text-obsidian font-bold text-sm sm:text-base mb-1.5">
                <Sparkles className="w-4 h-4 text-amber-luxury" />
                <span>Simulador Direto de Orçamento por Cidade</span>
              </div>
              <p className="text-xs sm:text-sm text-stone-600 mb-5">
                Escolha a especialidade e a cidade para abrir o WhatsApp com sua solicitação técnica pronta:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 items-center">
                <div>
                  <label
                    htmlFor="service-select"
                    className="block text-[11px] font-bold text-obsidian mb-1.5 uppercase tracking-wider"
                  >
                    Especialidade
                  </label>
                  <select
                    id="service-select"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full bg-ivory border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-obsidian font-semibold focus:outline-none focus:ring-2 focus:ring-amber-luxury cursor-pointer"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="city-select"
                    className="block text-[11px] font-bold text-obsidian mb-1.5 uppercase tracking-wider"
                  >
                    Cidade de Atendimento
                  </label>
                  <select
                    id="city-select"
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="w-full bg-ivory border border-stone-300 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-obsidian font-semibold focus:outline-none focus:ring-2 focus:ring-amber-luxury cursor-pointer"
                  >
                    {CITIES.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name} (RS)
                      </option>
                    ))}
                  </select>
                </div>

                <div className="md:pt-5">
                  <a
                    id="btn-fast-whatsapp-selector"
                    href={fastWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 bg-wa-green hover:bg-wa-green-dark text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm shadow-md transition-all duration-200 active:scale-[0.98] cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4 fill-white" />
                    <span>Pedir Proposta no WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="mt-4 pt-3.5 border-t border-stone-100 flex items-center gap-2 text-xs text-stone-500">
                <MapPin className="w-3.5 h-3.5 text-amber-luxury shrink-0" />
                <span>
                  Base operacional na Rua Pinheiro Machado, 1640 – Centro, Caxias do Sul
                </span>
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-10">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-obsidian text-ivory shadow-md'
                      : 'bg-white text-obsidian hover:bg-stone-100 border border-stone-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </SectionReveal>

        {/* 8 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredServices.map((service) => {
            const IconComponent = iconMap[service.iconName] || Building2;
            const serviceWaUrl = createServiceCityWhatsAppUrl(service.title, 'Caxias do Sul');
            const detailedSrv = resolveServiceLink(service.id);
            const targetSlug = detailedSrv?.slug || service.id;

            return (
              <div
                key={service.id}
                id={`card-servico-${service.id}`}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-stone-200/90 shadow-sm hover:shadow-xl hover:shadow-obsidian/8 hover:border-amber-luxury/50 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-obsidian text-amber-bright flex items-center justify-center group-hover:bg-amber-luxury group-hover:text-white transition-colors duration-200">
                      <IconComponent className="w-6 h-6" />
                    </div>

                    {service.popular && (
                      <span className="text-[11px] font-bold uppercase tracking-wider text-amber-luxury border-b border-amber-luxury/40 pb-0.5">
                        Alta Demanda
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold font-display text-obsidian group-hover:text-amber-luxury transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 mt-2.5 leading-relaxed">
                    {service.shortDesc}
                  </p>
                  <p className="text-xs text-stone-500 mt-2 font-normal leading-relaxed border-t border-stone-100 pt-2">
                    {service.longDesc}
                  </p>

                  <div className="mt-4 space-y-1.5 border-t border-stone-100 pt-3">
                    {service.highlights.map((item, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-obsidian">
                        <Check className="w-3.5 h-3.5 text-wa-green shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-stone-100 space-y-2.5">
                  <a
                    href={`/${targetSlug}`}
                    onClick={(e) => {
                      if (onSelectService) {
                        e.preventDefault();
                        onSelectService(detailedSrv?.id || service.id);
                      }
                    }}
                    className="w-full flex items-center justify-center gap-1.5 text-xs font-bold text-obsidian hover:text-amber-luxury py-2 rounded-xl bg-ivory hover:bg-stone-100 border border-stone-200/70 transition-colors cursor-pointer"
                  >
                    <span>Ver detalhes e normas técnicas</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={serviceWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 bg-wa-green hover:bg-wa-green-dark text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm shadow-sm transition-all active:scale-[0.98] cursor-pointer"
                    aria-label={`Orçar ${service.title} no WhatsApp`}
                  >
                    <MessageSquare className="w-4 h-4 fill-white" />
                    <span>Orçar este serviço</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Link estratégico para Guia de Preços */}
        <div className="mt-10 bg-obsidian text-ivory rounded-2xl p-6 sm:p-8 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-bright block mb-1">
              Planejamento &amp; Orçamento Transparente
            </span>
            <h3 className="text-lg sm:text-xl font-bold font-display text-ivory">
              Quer entender quanto custa reformar em Caxias do Sul antes de solicitar visita?
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 mt-1">
              Consulte nosso guia atualizado de composição de preços por especialidade, metragem e nível de acabamento.
            </p>
          </div>
          <a
            href="/guia-precos-reformas-caxias-do-sul"
            onClick={(e) => {
              if (onNavigateToGuiaPrecos) {
                e.preventDefault();
                onNavigateToGuiaPrecos();
              }
            }}
            className="shrink-0 inline-flex items-center gap-2 bg-amber-bright hover:bg-amber-luxury text-obsidian hover:text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors"
          >
            <span>Acessar Guia de Preços</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
