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
    id: 'manutencao-predial',
    slug: 'manutencao-predial-condominios-caxias-do-sul',
    title: 'Manutenção Predial e Condomínios',
  },
  {
    id: 'manutencao-industrial',
    slug: 'manutencao-reforma-industrial-caxias-do-sul',
    title: 'Manutenção e Reforma Industrial',
  },
  {
    id: 'instalacoes-eletricas',
    slug: 'eletricista-manutencao-eletrica-caxias-do-sul',
    title: 'Eletricista e Manutenção Elétrica',
  },
  {
    id: 'encanamento-hidraulica',
    slug: 'encanador-hidraulica-caxias-do-sul',
    title: 'Encanador, Hidráulica e Caça-Vazamentos',
  },
  {
    id: 'pedreiro-alvenaria',
    slug: 'pedreiro-alvenaria-caxias-do-sul',
    title: 'Pedreiro, Alvenaria, Porcelanato & Drywall',
  },
  {
    id: 'pintura-fachadas-telhados',
    slug: 'pintura-fachadas-telhados-caxias-do-sul',
    title: 'Pintura, Fachadas, Telhados & Impermeabilização',
  },
];

export const LEGACY_SLUG_MAP: Record<string, string> = {
  // Reformas Residenciais
  'reformas-gerais': 'reformas-residenciais-caxias-do-sul',
  'reformas-residenciais-comerciais': 'reformas-residenciais-caxias-do-sul',
  'reformas-residenciais': 'reformas-residenciais-caxias-do-sul',
  'reforma-residencial-caxias-do-sul': 'reformas-residenciais-caxias-do-sul',
  'reformas-residenciais-em-caxias-do-sul': 'reformas-residenciais-caxias-do-sul',

  // Reformas Comerciais e Empresariais
  'reformas-comerciais': 'reformas-comerciais-empresariais-caxias-do-sul',
  'reformas-comerciais-caxias-do-sul': 'reformas-comerciais-empresariais-caxias-do-sul',
  'reformas-comerciais-em-caxias-do-sul': 'reformas-comerciais-empresariais-caxias-do-sul',
  'reformas-comerciais-em-caxias-do-sul-lojas-escritorios-e-salas-or-revitta': 'reformas-comerciais-empresariais-caxias-do-sul',
  'reforma-comercial-em-caxias-do-sul-agilidade-e-projetos': 'reformas-comerciais-empresariais-caxias-do-sul',

  // Manutenção e Reforma Industrial
  'reformas-industriais': 'manutencao-reforma-industrial-caxias-do-sul',
  'reformas-manutencao-industrial-caxias-do-sul': 'manutencao-reforma-industrial-caxias-do-sul',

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

  // Elétrica
  'instalacoes-eletricas': 'eletricista-manutencao-eletrica-caxias-do-sul',
  'eletricista-instalacao-manutencao-caxias-do-sul': 'eletricista-manutencao-eletrica-caxias-do-sul',
  'eletricista-caxias-do-sul': 'eletricista-manutencao-eletrica-caxias-do-sul',
  'eletricista-em-caxias-do-sul': 'eletricista-manutencao-eletrica-caxias-do-sul',
  'manutencao-eletrica-caxias-do-sul': 'eletricista-manutencao-eletrica-caxias-do-sul',
  'eletricista': 'eletricista-manutencao-eletrica-caxias-do-sul',

  // Hidráulica
  'encanamento-hidraulica': 'encanador-hidraulica-caxias-do-sul',
  'encanador-hidraulica-caca-vazamentos-caxias-do-sul': 'encanador-hidraulica-caxias-do-sul',
  'encanador-caxias-do-sul': 'encanador-hidraulica-caxias-do-sul',
  'encanador-em-caxias-do-sul': 'encanador-hidraulica-caxias-do-sul',
  'manutencao-hidraulica-desentupimento-caxias-do-sul': 'encanador-hidraulica-caxias-do-sul',
  'encanador': 'encanador-hidraulica-caxias-do-sul',

  // Pedreiro, Alvenaria, Drywall, Calceteiro, Azulejista e Pisos
  'alvenaria-construcao': 'pedreiro-alvenaria-caxias-do-sul',
  'alvenaria-construcao-ampliacoes-caxias-do-sul': 'pedreiro-alvenaria-caxias-do-sul',
  'alvenaria-pedreiro': 'pedreiro-alvenaria-caxias-do-sul',
  'pedreiro-caxias-do-sul': 'pedreiro-alvenaria-caxias-do-sul',
  'pedreiro-em-caxias-do-sul': 'pedreiro-alvenaria-caxias-do-sul',
  'pedreiro': 'pedreiro-alvenaria-caxias-do-sul',
  'drywall-forros': 'pedreiro-alvenaria-caxias-do-sul',
  'drywall-e-forros': 'pedreiro-alvenaria-caxias-do-sul',
  'drywall-caxias-do-sul': 'pedreiro-alvenaria-caxias-do-sul',
  'drywall-em-caxias-do-sul': 'pedreiro-alvenaria-caxias-do-sul',
  'drywall': 'pedreiro-alvenaria-caxias-do-sul',
  'porcelanato-revestimentos': 'pedreiro-alvenaria-caxias-do-sul',
  'colocacao-porcelanato-revestimentos-caxias-do-sul': 'pedreiro-alvenaria-caxias-do-sul',
  'porcelanato': 'pedreiro-alvenaria-caxias-do-sul',
  'azulejista': 'pedreiro-alvenaria-caxias-do-sul',
  'piso-vinilico-laminado': 'pedreiro-alvenaria-caxias-do-sul',
  'instalacao-piso-vinilico-laminado-caxias-do-sul': 'pedreiro-alvenaria-caxias-do-sul',
  'pisos-acabamentos': 'pedreiro-alvenaria-caxias-do-sul',
  'pisos-e-acabamentos': 'pedreiro-alvenaria-caxias-do-sul',
  'piso-vinilico-caxias-do-sul': 'pedreiro-alvenaria-caxias-do-sul',
  'piso-vinilico-em-caxias-do-sul': 'pedreiro-alvenaria-caxias-do-sul',
  'piso-vinilico': 'pedreiro-alvenaria-caxias-do-sul',

  // Pintura, Fachadas, Telhados e Impermeabilização
  'pintura-residencial-comercial': 'pintura-fachadas-telhados-caxias-do-sul',
  'pintura-residencial-comercial-caxias-do-sul': 'pintura-fachadas-telhados-caxias-do-sul',
  'pintura-predial-industrial': 'pintura-fachadas-telhados-caxias-do-sul',
  'pintura-predial-industrial-caxias-do-sul': 'pintura-fachadas-telhados-caxias-do-sul',
  'pintura-completa': 'pintura-fachadas-telhados-caxias-do-sul',
  'pintor-caxias-do-sul': 'pintura-fachadas-telhados-caxias-do-sul',
  'pintor-em-caxias-do-sul': 'pintura-fachadas-telhados-caxias-do-sul',
  'pintura-interna-externa-fachadas-industrial-caxias-do-sul': 'pintura-fachadas-telhados-caxias-do-sul',
  'pintor': 'pintura-fachadas-telhados-caxias-do-sul',
  'reforma-telhados': 'pintura-fachadas-telhados-caxias-do-sul',
  'conserto-reparo-telhados-calhas-caxias-do-sul': 'pintura-fachadas-telhados-caxias-do-sul',
  'conserto-telhado-caxias-do-sul': 'pintura-fachadas-telhados-caxias-do-sul',
  'conserto-telhado-em-caxias-do-sul': 'pintura-fachadas-telhados-caxias-do-sul',
  'reforma-telhado-caxias-do-sul': 'pintura-fachadas-telhados-caxias-do-sul',
  'manutencao-reforma-telhados-impermeabilizacao-caxias-do-sul': 'pintura-fachadas-telhados-caxias-do-sul',
  'conserto-telhado': 'pintura-fachadas-telhados-caxias-do-sul',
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
