export interface ServiceLinkItem {
  id: string;
  slug: string;
  title: string;
}

export const SERVICE_LINKS: ServiceLinkItem[] = [
  {
    id: 'reformas-residenciais',
    slug: 'reformas-residenciais-caxias-do-sul',
    title: 'Reformas Residenciais',
  },
  {
    id: 'reformas-comerciais',
    slug: 'reformas-comerciais-empresariais-caxias-do-sul',
    title: 'Reformas Comerciais e Empresariais',
  },
  {
    id: 'reformas-industriais',
    slug: 'reformas-manutencao-industrial-caxias-do-sul',
    title: 'Reformas e Manutenção Industrial',
  },
  {
    id: 'manutencao-predial',
    slug: 'manutencao-predial-condominios-caxias-do-sul',
    title: 'Manutenção Predial e Condomínios',
  },
  {
    id: 'reforma-telhados',
    slug: 'conserto-reparo-telhados-calhas-caxias-do-sul',
    title: 'Conserto e Reparo de Telhados e Calhas',
  },
  {
    id: 'porcelanato-revestimentos',
    slug: 'colocacao-porcelanato-revestimentos-caxias-do-sul',
    title: 'Colocação de Porcelanato e Revestimentos',
  },
  {
    id: 'piso-vinilico-laminado',
    slug: 'instalacao-piso-vinilico-laminado-caxias-do-sul',
    title: 'Instalação de Piso Vinílico e Laminado',
  },
  {
    id: 'pintura-residencial-comercial',
    slug: 'pintura-residencial-comercial-caxias-do-sul',
    title: 'Pintura Residencial e Comercial',
  },
  {
    id: 'pintura-predial-industrial',
    slug: 'pintura-predial-industrial-caxias-do-sul',
    title: 'Pintura Predial e Industrial',
  },
  {
    id: 'instalacoes-eletricas',
    slug: 'eletricista-instalacao-manutencao-caxias-do-sul',
    title: 'Instalação e Manutenção Elétrica',
  },
  {
    id: 'encanamento-hidraulica',
    slug: 'encanador-hidraulica-caca-vazamentos-caxias-do-sul',
    title: 'Reparo Hidráulico e Caça-Vazamentos',
  },
  {
    id: 'alvenaria-construcao',
    slug: 'alvenaria-construcao-ampliacoes-caxias-do-sul',
    title: 'Alvenaria, Drywall, Forro PVC e Ampliações',
  },
];

export const LEGACY_SLUG_MAP: Record<string, string> = {
  // Reformas Residenciais
  'reformas-gerais': 'reformas-residenciais-caxias-do-sul',
  'reformas-residenciais-comerciais': 'reformas-residenciais-caxias-do-sul',
  'reformas-residenciais': 'reformas-residenciais-caxias-do-sul',
  'reforma-residencial-caxias-do-sul': 'reformas-residenciais-caxias-do-sul',
  'reformas-residenciais-em-caxias-do-sul': 'reformas-residenciais-caxias-do-sul',
  'quanto-custa-reformar-em-caxias-do-sul-guia-precos': 'reformas-residenciais-caxias-do-sul',

  // Reformas Comerciais e Empresariais
  'reformas-comerciais': 'reformas-comerciais-empresariais-caxias-do-sul',
  'reformas-comerciais-caxias-do-sul': 'reformas-comerciais-empresariais-caxias-do-sul',
  'reformas-comerciais-em-caxias-do-sul': 'reformas-comerciais-empresariais-caxias-do-sul',
  'reformas-comerciais-em-caxias-do-sul-lojas-escritorios-e-salas-or-revitta': 'reformas-comerciais-empresariais-caxias-do-sul',
  'reforma-comercial-em-caxias-do-sul-agilidade-e-projetos': 'reformas-comerciais-empresariais-caxias-do-sul',

  // Reformas e Manutenção Industrial
  'reformas-industriais': 'reformas-manutencao-industrial-caxias-do-sul',
  'manutencao-reforma-industrial-caxias-do-sul': 'reformas-manutencao-industrial-caxias-do-sul',

  // Manutenção Predial, Condomínios e Imobiliárias
  'manutencao-predial': 'manutencao-predial-condominios-caxias-do-sul',
  'manutencao-predial-caxias-do-sul': 'manutencao-predial-condominios-caxias-do-sul',
  'manutencao-predial-em-caxias-do-sul': 'manutencao-predial-condominios-caxias-do-sul',
  'manutencao-predial-e-em-condominios-em-caxias-do-sul-revitta': 'manutencao-predial-condominios-caxias-do-sul',
  'manutencao-predial-e-em-condomínios-em-caxias-do-sul-revitta': 'manutencao-predial-condominios-caxias-do-sul',
  'manutencao-predial-e-em-condominios-em-condominios-em-caxias-do-sul-revitta': 'manutencao-predial-condominios-caxias-do-sul',
  'faz-tudo-reparos': 'manutencao-predial-condominios-caxias-do-sul',
  'faz-tudo-caxias-do-sul': 'manutencao-predial-condominios-caxias-do-sul',
  'faz-tudo-em-caxias-do-sul': 'manutencao-predial-condominios-caxias-do-sul',
  'faz-tudo': 'manutencao-predial-condominios-caxias-do-sul',

  // Telhados e Impermeabilização
  'reforma-telhados': 'conserto-reparo-telhados-calhas-caxias-do-sul',
  'conserto-telhado-caxias-do-sul': 'conserto-reparo-telhados-calhas-caxias-do-sul',
  'conserto-telhado-em-caxias-do-sul': 'conserto-reparo-telhados-calhas-caxias-do-sul',
  'reforma-telhado-caxias-do-sul': 'conserto-reparo-telhados-calhas-caxias-do-sul',
  'manutencao-reforma-telhados-impermeabilizacao-caxias-do-sul': 'conserto-reparo-telhados-calhas-caxias-do-sul',
  'conserto-telhado': 'conserto-reparo-telhados-calhas-caxias-do-sul',

  // Porcelanato e Revestimentos
  'porcelanato-revestimentos': 'colocacao-porcelanato-revestimentos-caxias-do-sul',
  'porcelanato': 'colocacao-porcelanato-revestimentos-caxias-do-sul',
  'azulejista': 'colocacao-porcelanato-revestimentos-caxias-do-sul',

  // Piso Vinílico e Laminado
  'piso-vinilico-laminado': 'instalacao-piso-vinilico-laminado-caxias-do-sul',
  'pisos-acabamentos': 'instalacao-piso-vinilico-laminado-caxias-do-sul',
  'pisos-e-acabamentos': 'instalacao-piso-vinilico-laminado-caxias-do-sul',
  'piso-vinilico-caxias-do-sul': 'instalacao-piso-vinilico-laminado-caxias-do-sul',
  'piso-vinilico-em-caxias-do-sul': 'instalacao-piso-vinilico-laminado-caxias-do-sul',
  'piso-vinilico': 'instalacao-piso-vinilico-laminado-caxias-do-sul',

  // Pintura Residencial e Comercial
  'pintura-residencial-comercial': 'pintura-residencial-comercial-caxias-do-sul',
  'pintura-completa': 'pintura-residencial-comercial-caxias-do-sul',
  'pintor-caxias-do-sul': 'pintura-residencial-comercial-caxias-do-sul',
  'pintor-em-caxias-do-sul': 'pintura-residencial-comercial-caxias-do-sul',
  'pintor': 'pintura-residencial-comercial-caxias-do-sul',

  // Pintura Predial e Industrial
  'pintura-predial-industrial': 'pintura-predial-industrial-caxias-do-sul',
  'pintura-interna-externa-fachadas-industrial-caxias-do-sul': 'pintura-predial-industrial-caxias-do-sul',

  // Elétrica
  'instalacoes-eletricas': 'eletricista-instalacao-manutencao-caxias-do-sul',
  'eletricista-caxias-do-sul': 'eletricista-instalacao-manutencao-caxias-do-sul',
  'eletricista-em-caxias-do-sul': 'eletricista-instalacao-manutencao-caxias-do-sul',
  'manutencao-eletrica-caxias-do-sul': 'eletricista-instalacao-manutencao-caxias-do-sul',
  'eletricista': 'eletricista-instalacao-manutencao-caxias-do-sul',

  // Hidráulica
  'encanamento-hidraulica': 'encanador-hidraulica-caca-vazamentos-caxias-do-sul',
  'encanador-caxias-do-sul': 'encanador-hidraulica-caca-vazamentos-caxias-do-sul',
  'encanador-em-caxias-do-sul': 'encanador-hidraulica-caca-vazamentos-caxias-do-sul',
  'manutencao-hidraulica-desentupimento-caxias-do-sul': 'encanador-hidraulica-caca-vazamentos-caxias-do-sul',
  'encanador': 'encanador-hidraulica-caca-vazamentos-caxias-do-sul',

  // Alvenaria, Drywall, Forro PVC, Construção e Ampliações
  'alvenaria-construcao': 'alvenaria-construcao-ampliacoes-caxias-do-sul',
  'alvenaria-pedreiro': 'alvenaria-construcao-ampliacoes-caxias-do-sul',
  'pedreiro-caxias-do-sul': 'alvenaria-construcao-ampliacoes-caxias-do-sul',
  'pedreiro-em-caxias-do-sul': 'alvenaria-construcao-ampliacoes-caxias-do-sul',
  'pedreiro-alvenaria-caxias-do-sul': 'alvenaria-construcao-ampliacoes-caxias-do-sul',
  'pedreiro': 'alvenaria-construcao-ampliacoes-caxias-do-sul',
  'drywall-forros': 'alvenaria-construcao-ampliacoes-caxias-do-sul',
  'drywall-e-forros': 'alvenaria-construcao-ampliacoes-caxias-do-sul',
  'drywall-caxias-do-sul': 'alvenaria-construcao-ampliacoes-caxias-do-sul',
  'drywall-em-caxias-do-sul': 'alvenaria-construcao-ampliacoes-caxias-do-sul',
  'drywall': 'alvenaria-construcao-ampliacoes-caxias-do-sul',
};

export function resolveServiceLink(identifier: string): ServiceLinkItem | undefined {
  if (!identifier) return undefined;
  const clean = identifier.toLowerCase().replace(/^\/+|\/+$/g, '').trim();

  const direct = SERVICE_LINKS.find((s) => s.id === clean || s.slug === clean);
  if (direct) return direct;

  const mappedSlug = LEGACY_SLUG_MAP[clean];
  if (mappedSlug) {
    return SERVICE_LINKS.find((s) => s.slug === mappedSlug || s.id === mappedSlug);
  }

  return undefined;
}
