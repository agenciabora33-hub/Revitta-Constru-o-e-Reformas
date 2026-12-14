import { ServiceItem, CityCoverage, ProcessStep, FaqItem, ReviewItem, BeforeAfterItem } from '../types';

export const COMPANY_INFO = {
  name: "Revitta Construção e Reformas | P/ Comércio, Indústria e Residência",
  shortName: "Revitta Caxias",
  brand: "Revitta Construção e Reformas",
  cnpj: "50.463.095/0001-58",
  foundedDate: "Abril de 2020",
  phoneRaw: "5554992162361",
  phoneFormatted: "(54) 99216-2361",
  address: "Rua Pinheiro Machado, 1640, Centro",
  city: "Caxias do Sul",
  state: "RS",
  cep: "95020-170",
  fullAddress: "Rua Pinheiro Machado, 1640, Centro, Caxias do Sul – RS, 95020-170",
  website: "https://revittacaxias.com.br/",
  hoursWeekday: "Segunda a Sexta: 07h30 às 20h30",
  hoursSaturday: "Sábado: 08h00 às 14h30",
  hoursSunday: "Domingo: Fechado (Plantão Emergencial 24h)",
  emergency: "Atendimento emergencial 24h para vazamentos e falhas elétricas",
  email: "comercial@revittacaxias.com.br",
  partnerEmail: "comercial@revittacaxias.com.br",
  payments: ["PIX", "Dinheiro", "Cartões de Débito", "Cartões de Crédito parcelado"],
  socials: {
    instagram: "https://www.instagram.com/revittacaxias/",
    facebook: "https://www.facebook.com/revittacaxias",
    linkedin: "https://www.linkedin.com/company/revittacaxias/",
    google: "https://profile.google.com/@revittacaxias",
    googleShare: "https://share.google/ucyC2x8xcNpm4zoXG"
  },
  technicalManagerPlaceholder: "[NOME + REGISTRO CREA/CFT]"
};

export const PARTNER_REGISTRATION_URL = "https://app.pipefy.com/public/form/2UH7gpVR";

export const CITIES: CityCoverage[] = [
  {
    name: "Caxias do Sul",
    cep: "95020-170",
    highlight: "Foco principal: sede no Centro com equipes dedicadas em todos os bairros e distritos industriais.",
    focus: "Reformas residenciais, lojas, indústrias, condomínios e imobiliárias"
  },
  {
    name: "Farroupilha",
    cep: "95180-000",
    highlight: "Atendimento complementar diário com deslocamento direto de Caxias do Sul.",
    focus: "Reformas completas, galpões, telhados, alvenaria e elétrica"
  },
  {
    name: "Flores da Cunha",
    cep: "95270-000",
    highlight: "Atendimento complementar programado para obras residenciais e comerciais.",
    focus: "Pinturas, porcelanatos, pisos vinílicos e restauração"
  },
  {
    name: "São Marcos",
    cep: "95190-000",
    highlight: "Cobertura regional agendada para pavilhões, condomínios e residências.",
    focus: "Manutenção industrial, elétrica, hidráulica e coberturas"
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: "reformas-residenciais",
    title: "Reformas Residenciais",
    shortDesc: "Gestão completa de casas e apartamentos em Caxias do Sul, da demolição ao acabamento de alto padrão.",
    longDesc: "Hub multidisciplinar com equipe própria de pedreiros, eletricistas, encanadores, azulejistas e pintores sob cronograma contratual.",
    highlights: ["Gestão única de ponta a ponta", "Conformidade ABNT NBR 16280", "Cronograma fixo em contrato", "Canteiro isolado e limpo"],
    iconName: "Building2",
    category: "civil",
    popular: true
  },
  {
    id: "reformas-comerciais",
    title: "Reformas Comerciais e Empresariais",
    shortDesc: "Obras ágeis para lojas, escritórios, clínicas e salas comerciais sem atrasar sua inauguração.",
    longDesc: "Execução coordenada inclusive em turnos noturnos e fins de semana, integrando layout, elétrica comercial, drywall e pisos.",
    highlights: ["Turnos estendidos e noturnos", "Elétrica comercial e luminotécnica", "Acessibilidade NBR 9050", "Nota Fiscal PJ e documentação"],
    iconName: "Building2",
    category: "civil",
    popular: true
  },
  {
    id: "reformas-industriais",
    title: "Reformas e Manutenção Industrial",
    shortDesc: "Adequação de pavilhões, pisos industriais, telhados metálicos e infraestrutura em distritos fabris.",
    longDesc: "Equipes habilitadas em NR-10 e NR-35 para intervir com segurança em fábricas, galpões logísticos e indústrias metalmecânicas.",
    highlights: ["Pisos epóxi e alta resistência", "Coberturas metálicas e exaustores", "Infraestrutura elétrica pesada", "Segurança NR-10 / NR-35"],
    iconName: "ShieldCheck",
    category: "civil"
  },
  {
    id: "manutencao-predial",
    title: "Manutenção Predial e Condomínios",
    shortDesc: "Planos preventivos e corretivos para síndicos, condomínios e imobiliárias em Caxias do Sul.",
    longDesc: "Vistorias técnicas, reparos em áreas comuns, vistorias de saída de locação, fachadas e plantão emergencial estruturado.",
    highlights: ["Contratos para condomínios", "Suporte ágil para imobiliárias", "Relatórios fotográficos e ART", "Prioridade em emergências"],
    iconName: "ShieldCheck",
    category: "manutencao",
    popular: true
  },
  {
    id: "reforma-telhados",
    title: "Conserto e Reparo de Telhados e Calhas",
    shortDesc: "Contenção definitiva de goteiras, troca de telhas pós-granizo, rufos, calhas e manta térmica.",
    longDesc: "Vedação completa para resistir às tempestades e amplitudes térmicas de Caxias do Sul com equipes certificadas em altura.",
    highlights: ["Atendimento pós-granizo e ventania", "Calhas e rufos em galvalume", "Manta térmica aluminizada", "Teste de estanqueidade"],
    iconName: "Home",
    category: "civil",
    popular: true
  },
  {
    id: "porcelanato-revestimentos",
    title: "Colocação de Porcelanato e Revestimentos",
    shortDesc: "Azulejistas especializados em grandes formatos, cortes em 45°, nichos esculpidos e nivelamento a laser.",
    longDesc: "Assentamento com dupla colagem, argamassa AC-III e niveladores de precisão para banheiros, cozinhas, salas e fachadas.",
    highlights: ["Grandes formatos e retificados", "Cortes em meia-esquadria (45°)", "Impermeabilização de áreas úmidas", "Rejunte epóxi ou acrílico"],
    iconName: "Layers",
    category: "acabamentos",
    popular: true
  },
  {
    id: "piso-vinilico-laminado",
    title: "Instalação de Piso Vinílico e Laminado",
    shortDesc: "Conforto térmico para o inverno caxiense com argamassa autonivelante e rodapés impecáveis.",
    longDesc: "Preparação de contrapiso sem poeira excessiva, instalação colada ou clicada sobre cerâmica antiga e acabamento em 45 graus.",
    highlights: ["Argamassa autonivelante de base", "Sobre cerâmica sem quebra-quebra", "Rodapés em poliestireno", "Isolamento térmico e acústico"],
    iconName: "Layers",
    category: "acabamentos"
  },
  {
    id: "pintura-residencial-comercial",
    title: "Pintura Residencial e Comercial",
    shortDesc: "Massa corrida com lixamento aspirado, pintura Airless, efeitos decorativos e tintas laváveis.",
    longDesc: "Proteção rigorosa de pisos, rodapés e esquadrias com tintas anti-mofo preparadas para a umidade da Serra Gaúcha.",
    highlights: ["Lixamento aspirado sem pó", "Acabamento liso sistema Airless", "Proteção 100% de móveis e pisos", "Tintas premium anti-mofo"],
    iconName: "Paintbrush",
    category: "acabamentos"
  },
  {
    id: "pintura-predial-industrial",
    title: "Pintura Predial e Industrial",
    shortDesc: "Restauração de fachadas de edifícios, lavagem em alta pressão, tratamento de trincas e pintura epóxi.",
    longDesc: "Equipes com certificação NR-35 para pintura externa elastomérica, demarcação fabril e proteção anticorrosiva de estruturas.",
    highlights: ["Fachadas de condomínios e prédios", "Tintas elastoméricas hidrorrepelentes", "Epóxi e poliuretano industrial", "Ancoragem e balancim NR-35"],
    iconName: "Paintbrush",
    category: "manutencao"
  },
  {
    id: "instalacoes-eletricas",
    title: "Instalação e Manutenção Elétrica",
    shortDesc: "Eletricistas NR-10 para quadros de distribuição, fiação certificada, iluminação LED e emergência 24h.",
    longDesc: "Dimensionamento de carga NBR 5410, proteção DR e DPS, circuitos dedicados para ar-condicionado e adequação padrão RGE.",
    highlights: ["Quadros de comando com DR e DPS", "Troca de fiação e padrão RGE", "Termografia de conexões", "Plantão emergencial 24h"],
    iconName: "Zap",
    category: "instalacoes",
    popular: true
  },
  {
    id: "encanamento-hidraulica",
    title: "Reparo Hidráulico e Caça-Vazamentos",
    shortDesc: "Localização de vazamentos com geofone digital sem quebra-quebra, termofusão PPR e desentupimentos.",
    longDesc: "Atendimento rápido para redes de água quente/fria, esgoto, caixas d'água e laudo técnico para revisão de fatura SAMAE.",
    highlights: ["Geofone sem quebrar paredes", "Redes em PPR, CPVC e PEX", "Desentupimento técnico limpo", "Atendimento emergencial 24h"],
    iconName: "Droplets",
    category: "instalacoes"
  },
  {
    id: "alvenaria-construcao",
    title: "Alvenaria, Drywall, Forro PVC e Ampliações",
    shortDesc: "Pedreiros, gesseiros e calceteiros para paredes, muros, sancas iluminadas, forros e pavimentações.",
    longDesc: "Execução estruturada de ampliações, abertura de vãos, reboco no prumo a laser, divisórias acústicas em drywall e calçadas.",
    highlights: ["Alvenaria, reboco e muros", "Drywall acústico e forro PVC", "Sancas iluminadas e cortineiros", "Calceteiros e ampliações civis"],
    iconName: "Hammer",
    category: "civil"
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Avaliação & Triagem",
    description: "Avaliação prévia pelo WhatsApp sempre que possível e atendimento no endereço do cliente mediante agendamento em Caxias do Sul e região.",
    tag: "Triagem ágil pelo WhatsApp"
  },
  {
    step: "02",
    title: "Orçamento com Transparência",
    description: "Apresentamos memorial descritivo claro com escopo detalhado, materiais recomendados, cronograma fixo e condições comerciais.",
    tag: "Transparência total e sem surpresas"
  },
  {
    step: "03",
    title: "Gestão Única e Execução",
    description: "Hub multidisciplinar próprio sob coordenação única: pedreiros, eletricistas, encanadores, azulejistas, pintores e telhadistas alinhados.",
    tag: "Equipe própria sem terceirizações soltas"
  },
  {
    step: "04",
    title: "Entrega com Garantia",
    description: "Checklist final na companhia do cliente, emissão de nota fiscal e garantia formal prevista em lei com suporte direto no WhatsApp.",
    tag: "Garantia formal e suporte"
  }
];

export const STATS = [
  { value: "+6", label: "Anos de atuação", detail: "Desde abril de 2020 construindo solidez e confiança em Caxias do Sul" },
  { value: "+1200", label: "Obras & atendimentos", detail: "Projetos residenciais, comerciais, industriais e condominiais entregues" },
  { value: "+50", label: "Especialistas no hub", detail: "Pedreiros, eletricistas, encanadores, pintores, azulejistas, telhadistas e calceteiros" },
  { value: "12", label: "Frentes especializadas", detail: "Tudo resolvido em um só lugar com gestão técnica única" }
];

export const TESTIMONIALS: ReviewItem[] = [
  {
    name: "Rodrigo Meneghel",
    location: "Centro, Caxias do Sul",
    date: "Agosto/2025",
    rating: 5,
    service: "Reforma Completa de Apartamento",
    text: "Contratei a Revitta para uma reforma completa de 110m². O diferencial foi reunir pedreiro, eletricista, gesseiro e azulejista sob um único cronograma, com limpeza diária exemplar."
  },
  {
    name: "Mariana Silveira",
    location: "Bairro Panazzolo, Caxias do Sul",
    date: "Novembro/2025",
    rating: 5,
    service: "Reforma Comercial & Elétrica",
    text: "Precisava adequar o quadro elétrico trifásico, drywall e iluminação da minha loja em tempo recorde. Entregaram no prazo exato da inauguração com nota fiscal e garantia."
  },
  {
    name: "Carlos Eduardo Boff",
    location: "Distrito Industrial, Caxias do Sul",
    date: "Janeiro/2026",
    rating: 5,
    service: "Telhado & Manutenção Industrial",
    text: "Após vendaval no pavilhão, a equipe da Revitta trocou telhas metálicas danificadas, revisou as calhas e reforçou a impermeabilização sem parar nossa produção."
  },
  {
    name: "Luciana Perini",
    location: "Bairro Lourdes, Caxias do Sul",
    date: "Março/2026",
    rating: 5,
    service: "Porcelanato, Vinílico & Pintura",
    text: "Fizeram assentamento de porcelanato nos banheiros, piso vinílico nos quartos e pintura completa com lixamento aspirado. Acabamento impecável e pontualidade rigorosa."
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Como funciona o atendimento da Revitta em Caxias do Sul?",
    answer: "Operamos como um hub integrado de engenharia, reformas e manutenção predial com base no Centro de Caxias do Sul. Reunimos em uma única gestão pedreiros, eletricistas, encanadores, telhadistas, pintores, calceteiros e azulejistas para atender residências, comércios, indústrias, condomínios e imobiliárias em todos os bairros e distritos industriais, além de atendimento complementar em Farroupilha e Flores da Cunha.",
    tag: "Modelo Hub Integrado"
  },
  {
    question: "Quanto custa uma reforma em Caxias do Sul?",
    answer: "O investimento varia conforme metragem, complexidade técnica e especificações de acabamento. Fazemos triagem inicial com fotos e medidas pelo WhatsApp e agendamos vistoria técnica presencial para entregar um orçamento fechado, transparente e sem cobranças ocultas.",
    tag: "Valores & Orçamento"
  },
  {
    question: "Quais segmentos a Revitta atende além de casas e apartamentos?",
    answer: "Atendemos reformas residenciais, adequações comerciais (lojas, clínicas, escritórios), reformas e manutenção industrial em pavilhões, contratos preventivos para condomínios e reparos rápidos de entrada/saída de imóveis para imobiliárias.",
    tag: "Comércio, Indústria & Condomínios"
  },
  {
    question: "A Revitta atende emergências 24h?",
    answer: "Sim. Mantemos plantão emergencial 24h em Caxias do Sul para vazamentos graves, panes elétricas com risco de curto-circuito e danos urgentes em coberturas pós-temporal.",
    tag: "Plantão 24h"
  },
  {
    question: "Vocês emitem ART/RRT e Nota Fiscal?",
    answer: "Sim. Somos empresa formalmente constituída (CNPJ 50.463.095/0001-58), com emissão de Nota Fiscal de Serviços para pessoas físicas, condomínios, comércios e indústrias, além de plano de reforma conforme a ABNT NBR 16280.",
    tag: "Conformidade & NF-e"
  },
  {
    question: "Quais formas de pagamento são aceitas?",
    answer: "Aceitamos PIX, dinheiro e cartões de débito e crédito (com parcelamento conforme condições comerciais descritas no orçamento).",
    tag: "Pagamento"
  },
  {
    question: "Como funciona a taxa de deslocamento na visita técnica?",
    answer: "Sempre que possível fazemos uma pré-avaliação gratuita pelo WhatsApp. Quando há necessidade de visita técnica presencial e o serviço não é executado, pode haver cobrança referente ao deslocamento e diagnóstico — valor totalmente isento quando o orçamento é aprovado e realizado.",
    tag: "Atendimento & Transparência"
  },
  {
    question: "Como solicitar orçamento rápido agora?",
    answer: "Chame pelo WhatsApp (54) 99216-2361 ou ligue diretamente. Nossa coordenação técnica responde rapidamente em horário comercial (seg–sex 07h30–20h30 e sáb 08h00–14h30).",
    tag: "Contato Direto"
  }
];

export const BEFORE_AFTER_ITEMS: BeforeAfterItem[] = [
  {
    id: "reforma-sala",
    title: "Reforma Residencial Integrada & Porcelanato",
    category: "Residencial",
    location: "Centro, Caxias do Sul",
    description: "Abertura de vão estrutural, forro tabicado em drywall com iluminação cênica, porcelanato retificado e pintura Airless.",
    beforeImg: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=720&q=70&fm=webp",
    afterImg: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=720&q=70&fm=webp",
    beforeLabel: "Antes (Estrutura original)",
    afterLabel: "Depois (Entrega Revitta)"
  },
  {
    id: "reforma-banheiro",
    title: "Banheiro Alto Padrão em Grandes Formatos",
    category: "Porcelanato & Hidráulica",
    location: "Bairro Panazzolo, Caxias do Sul",
    description: "Nova rede hidráulica PPR termofundida, impermeabilização rígida, nicho em 45° e porcelanato acetinado 90x90.",
    beforeImg: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=720&q=70&fm=webp",
    afterImg: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=720&q=70&fm=webp",
    beforeLabel: "Antes (Tubulação antiga)",
    afterLabel: "Depois (Porcelanato e nicho 45°)"
  },
  {
    id: "reforma-comercial",
    title: "Infraestrutura Comercial, Industrial & Drywall",
    category: "Comercial & Industrial",
    location: "Distrito Industrial, Caxias do Sul",
    description: "Divisórias acústicas com lã de rocha, quadro elétrico trifásico NBR 5410, piso vinílico alto tráfego e pintura corporativa.",
    beforeImg: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=720&q=70&fm=webp",
    afterImg: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=720&q=70&fm=webp",
    beforeLabel: "Antes (Pavilhão bruto)",
    afterLabel: "Depois (Espaço corporativo pronto)"
  }
];

export const STANDARD_WHATSAPP_MESSAGE =
  "Olá! Encontrei a Revitta Construção e Reformas e gostaria de solicitar um orçamento em Caxias do Sul.";

export function createWhatsAppUrl(customMessage?: string): string {
  const text = customMessage && customMessage.trim() ? customMessage.trim() : STANDARD_WHATSAPP_MESSAGE;
  return `https://wa.me/${COMPANY_INFO.phoneRaw}?text=${encodeURIComponent(text)}`;
}

export function createServiceCityWhatsAppUrl(serviceTitle?: string, cityName?: string): string {
  if (serviceTitle && cityName) {
    return createWhatsAppUrl(
      `Olá! Gostaria de um orçamento para ${serviceTitle} em ${cityName}.`
    );
  }
  return createWhatsAppUrl();
}
