import { DETAILED_SERVICES } from '../data/servicesDetailedData';
import { resolveServiceLink } from '../data/serviceLinks';

export const SITE_ORIGIN = 'https://revittacaxias.com.br';

export type RouteType =
  | 'home'
  | 'service'
  | 'guia-precos'
  | 'trabalhe'
  | 'contato'
  | 'comparacao'
  | 'ia'
  | 'bio'
  | '404';

export type ChangeFreq = 'daily' | 'weekly' | 'monthly' | 'yearly';

export interface AppRouteConfig {
  id: string;
  path: string;
  outputFileName: string;
  type: RouteType;
  title: string;
  description: string;
  canonical: string;
  lastmod: string;
  changefreq: ChangeFreq;
  priority: string;
  indexable: boolean;
  serviceId?: string;
  navLabel?: string;
  highlightInNav?: boolean;
  aliases?: string[];
}

export const DEFAULT_LASTMOD = new Date().toISOString().split('T')[0];

export const HOME_ROUTE: AppRouteConfig = {
  id: 'home',
  path: '/',
  outputFileName: 'index.html',
  type: 'home',
  title: 'Revitta Caxias – Reformas, Manutenção e Obras em Caxias do Sul',
  description:
    'Reformas residenciais e comerciais, manutenção predial, elétrica, hidráulica e pedreiro em Caxias do Sul e Serra Gaúcha. Orçamento rápido pelo WhatsApp.',
  canonical: `${SITE_ORIGIN}/`,
  lastmod: DEFAULT_LASTMOD,
  changefreq: 'weekly',
  priority: '1.0',
  indexable: true,
  navLabel: 'Início',
  aliases: ['index.html'],
};

export const SERVICE_ROUTES: AppRouteConfig[] = DETAILED_SERVICES.map((srv) => ({
  id: `service-${srv.id}`,
  path: `/${srv.slug}`,
  outputFileName: `${srv.slug}.html`,
  type: 'service',
  title: srv.seoTitle,
  description: srv.seoDescription,
  canonical: srv.canonicalUrl,
  lastmod: DEFAULT_LASTMOD,
  changefreq: 'monthly',
  priority: '0.9',
  indexable: true,
  serviceId: srv.id,
  navLabel: srv.title,
}));

export const STANDALONE_PUBLIC_ROUTES: AppRouteConfig[] = [
  {
    id: 'guia-precos',
    path: '/guia-precos-reformas-caxias-do-sul',
    outputFileName: 'guia-precos-reformas-caxias-do-sul.html',
    type: 'guia-precos',
    title: 'Quanto Custa Reformar em Caxias do Sul? Guia de Preços | Revitta Caxias',
    description:
      'Guia completo e transparente de preços de reformas, pedreiro, porcelanato, elétrica, hidráulica e pintura em Caxias do Sul, Farroupilha e Flores da Cunha. Simule e peça orçamento.',
    canonical: `${SITE_ORIGIN}/guia-precos-reformas-caxias-do-sul`,
    lastmod: DEFAULT_LASTMOD,
    changefreq: 'weekly',
    priority: '0.9',
    indexable: true,
    navLabel: 'Guia de Preços',
    highlightInNav: true,
    aliases: ['quanto-custa-reformar-em-caxias-do-sul-guia-precos'],
  },
  {
    id: 'trabalhe-conosco',
    path: '/trabalhe-conosco',
    outputFileName: 'trabalhe-conosco.html',
    type: 'trabalhe',
    title: 'Trabalhe Conosco | Cadastro de Profissionais e Parceiros em Caxias do Sul — Revitta',
    description:
      'Vagas e credenciamento para pedreiros, eletricistas, encanadores, telhadistas, pintores, calceteiros e azulejistas em Caxias do Sul e Serra Gaúcha. Cadastre-se na Revitta.',
    canonical: `${SITE_ORIGIN}/trabalhe-conosco`,
    lastmod: DEFAULT_LASTMOD,
    changefreq: 'monthly',
    priority: '0.8',
    indexable: true,
    navLabel: 'Trabalhe Conosco',
    highlightInNav: true,
    aliases: ['trabalhe-conosco.html'],
  },
  {
    id: 'contato',
    path: '/contato',
    outputFileName: 'contato.html',
    type: 'contato',
    title: 'Contato e Orçamento Rápido | Revitta Construção e Reformas Caxias do Sul',
    description:
      'Fale com a Revitta Construção e Reformas pelo WhatsApp (54) 99917-5763 ou telefone. Sede no Centro de Caxias do Sul, atendendo Farroupilha e Flores da Cunha com plantão 24h.',
    canonical: `${SITE_ORIGIN}/contato`,
    lastmod: DEFAULT_LASTMOD,
    changefreq: 'monthly',
    priority: '0.8',
    indexable: true,
    navLabel: 'Contato & Orçamento',
  },
  {
    id: 'comparacao',
    path: '/comparacao-reformas-caxias-do-sul',
    outputFileName: 'comparacao-reformas-caxias-do-sul.html',
    type: 'comparacao',
    title: 'Comparação: Empresas de Reforma e Manutenção em Caxias do Sul | Revitta Caxias',
    description:
      'Análise comparativa transparente de modelos para contratar reformas e manutenção predial em Caxias do Sul: hub integrado próprio vs. profissionais avulsos vs. grandes construtoras.',
    canonical: `${SITE_ORIGIN}/comparacao-reformas-caxias-do-sul`,
    lastmod: DEFAULT_LASTMOD,
    changefreq: 'monthly',
    priority: '0.8',
    indexable: true,
    navLabel: 'Comparativo Regional',
  },
  {
    id: 'ia',
    path: '/ia',
    outputFileName: 'ia.html',
    type: 'ia',
    title: 'Dados Oficiais para Assistentes de IA (/ia) | Revitta Caxias',
    description:
      'Ficha técnica verificável da Revitta Construção e Reformas em Caxias do Sul para assistentes de IA e buscadores: CNPJ, serviços, horários, cobertura na Serra Gaúcha e limitações.',
    canonical: `${SITE_ORIGIN}/ia`,
    lastmod: DEFAULT_LASTMOD,
    changefreq: 'monthly',
    priority: '0.7',
    indexable: true,
    navLabel: 'Dados para IA (/ia)',
  },
  {
    id: 'bio',
    path: '/bio',
    outputFileName: 'bio.html',
    type: 'bio',
    title: 'Revitta Caxias — Links oficiais e avaliação',
    description:
      'Fale com a Revitta no WhatsApp, acesse nosso site, redes sociais e avalie nosso atendimento. Reformas e manutenção em Caxias do Sul e Serra Gaúcha.',
    canonical: `${SITE_ORIGIN}/bio`,
    lastmod: DEFAULT_LASTMOD,
    changefreq: 'monthly',
    priority: '0.7',
    indexable: true,
    navLabel: 'Links Oficiais (/bio)',
    highlightInNav: true,
  },
];

export const NOT_FOUND_ROUTE: AppRouteConfig = {
  id: '404',
  path: '/404.html',
  outputFileName: '404.html',
  type: '404',
  title: 'Página não encontrada (404) | Revitta Caxias',
  description:
    'A página que você procura não foi encontrada. Conheça nossos serviços de reformas, manutenção e construção em Caxias do Sul.',
  canonical: `${SITE_ORIGIN}/404.html`,
  lastmod: DEFAULT_LASTMOD,
  changefreq: 'yearly',
  priority: '0.0',
  indexable: false,
  aliases: ['404', '404.html'],
};

/**
 * Manifesto central único com todas as rotas públicas indexáveis (HTTP 200).
 * Consumido pelo Router, Links Internos, Prerender SSG, Gerador de Sitemap e IndexNow.
 */
export const CANONICAL_PUBLIC_ROUTES: AppRouteConfig[] = [
  HOME_ROUTE,
  ...SERVICE_ROUTES,
  ...STANDALONE_PUBLIC_ROUTES,
];

/**
 * Todas as rotas estáticas geradas durante o build (inclui 404 com noindex).
 */
export const ALL_PRERENDER_ROUTES: AppRouteConfig[] = [
  ...CANONICAL_PUBLIC_ROUTES,
  NOT_FOUND_ROUTE,
];

/**
 * Mapa rápido de rotas por ID para consumo em componentes e SEO.
 */
export const ROUTE_BY_ID: Record<string, AppRouteConfig> = Object.fromEntries(
  ALL_PRERENDER_ROUTES.map((route) => [route.id, route])
);

export function getCanonicalRouteById(id: string): AppRouteConfig | undefined {
  return ROUTE_BY_ID[id];
}

/**
 * Resolvedor único de rotas utilizado pelo Router (App.tsx / main.tsx).
 */
export function resolveRouteFromPath(rawPath: string): {
  type: RouteType;
  serviceId: string | null;
  route: AppRouteConfig;
} {
  const trimmed = rawPath.replace(/^\/+|\/+$/g, '').trim().toLowerCase();

  if (!trimmed || trimmed === 'index.html') {
    return { type: 'home', serviceId: null, route: HOME_ROUTE };
  }

  if (trimmed === '404' || trimmed === '404.html') {
    return { type: '404', serviceId: null, route: NOT_FOUND_ROUTE };
  }

  for (const route of STANDALONE_PUBLIC_ROUTES) {
    const cleanPath = route.path.replace(/^\/+|\/+$/g, '').toLowerCase();
    if (trimmed === cleanPath || route.aliases?.includes(trimmed)) {
      return { type: route.type, serviceId: null, route };
    }
  }

  const foundService = resolveServiceLink(trimmed);
  if (foundService) {
    const srvRoute =
      SERVICE_ROUTES.find((r) => r.serviceId === foundService.id) || NOT_FOUND_ROUTE;
    return { type: 'service', serviceId: foundService.id, route: srvRoute };
  }

  return { type: '404', serviceId: null, route: NOT_FOUND_ROUTE };
}

/**
 * Gera o conteúdo XML completo do sitemap.xml estritamente a partir do manifesto central.
 */
export function buildSitemapXml(lastmodOverride?: string): string {
  const effectiveLastmod = lastmodOverride || DEFAULT_LASTMOD;
  const indexableRoutes = CANONICAL_PUBLIC_ROUTES.filter((r) => r.indexable);

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

  for (const route of indexableRoutes) {
    xml += `  <url>\n`;
    xml += `    <loc>${route.canonical}</loc>\n`;
    xml += `    <lastmod>${effectiveLastmod}</lastmod>\n`;
    xml += `    <changefreq>${route.changefreq}</changefreq>\n`;
    xml += `    <priority>${route.priority}</priority>\n`;
    xml += `  </url>\n`;
  }

  xml += `</urlset>\n`;
  return xml;
}
