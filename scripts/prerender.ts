import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from '../src/App';
import { ServicePage } from '../src/components/ServicePage';
import { NotFoundPage } from '../src/components/NotFoundPage';
import { BioPage } from '../src/components/BioPage';
import { IaPage } from '../src/components/IaPage';
import { ComparacaoPage, COMPARACAO_FAQS } from '../src/components/ComparacaoPage';
import {
  TrabalheConosco,
  TRABALHE_CANONICAL_URL,
  TRABALHE_SEO_TITLE,
  TRABALHE_SEO_DESCRIPTION,
  TRABALHE_FAQS,
} from '../src/components/TrabalheConosco';
import {
  GuiaPrecosPage,
  GUIA_PRECOS_CANONICAL_URL,
  GUIA_PRECOS_SEO_TITLE,
  GUIA_PRECOS_SEO_DESCRIPTION,
  GUIA_PRECOS_FAQS,
} from '../src/components/GuiaPrecosPage';
import {
  ContatoPage,
  CONTATO_CANONICAL_URL,
  CONTATO_SEO_TITLE,
  CONTATO_SEO_DESCRIPTION,
} from '../src/components/ContatoPage';
import { DETAILED_SERVICES } from '../src/data/servicesDetailedData';
import { COMPANY_INFO } from '../src/data/revittaData';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const templatePath = path.resolve(distDir, 'index.html');

interface RouteConfig {
  path: string;
  outputFile: string;
  title: string;
  description: string;
  canonical: string;
  noindex?: boolean;
  serviceData?: (typeof DETAILED_SERVICES)[number];
}

async function runPrerender() {
  console.log('[SSG Prerender] Starting static HTML generation...');

  if (!fs.existsSync(templatePath)) {
    console.error(`[SSG Prerender] Error: Template file not found at ${templatePath}`);
    process.exit(1);
  }

  const baseTemplate = fs.readFileSync(templatePath, 'utf-8');

  const routes: RouteConfig[] = [
    {
      path: '/',
      outputFile: path.resolve(distDir, 'index.html'),
      title: 'Revitta Caxias – Reformas, Manutenção e Obras em Caxias do Sul',
      description:
        'Reformas residenciais e comerciais, manutenção predial, elétrica, hidráulica e pedreiro em Caxias do Sul e Serra Gaúcha. Orçamento rápido pelo WhatsApp.',
      canonical: 'https://revittacaxias.com.br/',
    },
    {
      path: '/guia-precos-reformas-caxias-do-sul',
      outputFile: path.resolve(distDir, 'guia-precos-reformas-caxias-do-sul.html'),
      title: GUIA_PRECOS_SEO_TITLE,
      description: GUIA_PRECOS_SEO_DESCRIPTION,
      canonical: GUIA_PRECOS_CANONICAL_URL,
    },
    {
      path: '/trabalhe-conosco',
      outputFile: path.resolve(distDir, 'trabalhe-conosco.html'),
      title: TRABALHE_SEO_TITLE,
      description: TRABALHE_SEO_DESCRIPTION,
      canonical: TRABALHE_CANONICAL_URL,
    },
    {
      path: '/contato',
      outputFile: path.resolve(distDir, 'contato.html'),
      title: CONTATO_SEO_TITLE,
      description: CONTATO_SEO_DESCRIPTION,
      canonical: CONTATO_CANONICAL_URL,
    },
    {
      path: '/bio',
      outputFile: path.resolve(distDir, 'bio.html'),
      title: 'Revitta Caxias — Links oficiais e avaliação',
      description:
        'Fale com a Revitta no WhatsApp, acesse nosso site, redes sociais e avalie nosso atendimento. Reformas e manutenção em Caxias do Sul e Serra Gaúcha.',
      canonical: 'https://revittacaxias.com.br/bio',
    },
    {
      path: '/ia',
      outputFile: path.resolve(distDir, 'ia.html'),
      title: 'Dados Oficiais para Assistentes de IA (/ia) | Revitta Caxias',
      description:
        'Ficha técnica verificável da Revitta Construção e Reformas em Caxias do Sul para assistentes de IA e buscadores: CNPJ, serviços, horários, cobertura na Serra Gaúcha e limitações.',
      canonical: 'https://revittacaxias.com.br/ia',
    },
    {
      path: '/comparacao-reformas-caxias-do-sul',
      outputFile: path.resolve(distDir, 'comparacao-reformas-caxias-do-sul.html'),
      title: 'Comparação: Empresas de Reforma e Manutenção em Caxias do Sul | Revitta Caxias',
      description:
        'Análise comparativa transparente de modelos para contratar reformas e manutenção predial em Caxias do Sul: hub integrado próprio vs. profissionais avulsos vs. grandes construtoras.',
      canonical: 'https://revittacaxias.com.br/comparacao-reformas-caxias-do-sul',
    },
    {
      path: '/404.html',
      outputFile: path.resolve(distDir, '404.html'),
      title: 'Página não encontrada (404) | Revitta Caxias',
      description:
        'A página que você procura não foi encontrada. Conheça nossos serviços de reformas, manutenção e construção em Caxias do Sul.',
      canonical: 'https://revittacaxias.com.br/404.html',
      noindex: true,
    },
  ];

  for (const srv of DETAILED_SERVICES) {
    routes.push({
      path: `/${srv.slug}`,
      outputFile: path.resolve(distDir, `${srv.slug}.html`),
      title: srv.seoTitle,
      description: srv.seoDescription,
      canonical: srv.canonicalUrl,
      serviceData: srv,
    });
  }

  console.log(`[SSG Prerender] Processing ${routes.length} flat static routes...`);

  const homeJsonLdRegex =
    /<!-- Schema\.org Structured Data \(JSON-LD\) -->\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/i;
  const heroPosterPreloadsRegex =
    /<!-- High-priority Preload for Local Hero LCP Poster Image \(Responsive Mobile \/ Desktop\) -->[\s\S]*?<link[^>]+hero-poster-desktop\.webp[^>]*\/>/i;

  for (const route of routes) {
    try {
      const rawAppHtml = renderToString(
        React.createElement(App, {
          ssrPath: route.path,
          ssrComponents: {
            ServicePage,
            NotFoundPage,
            BioPage,
            IaPage,
            ComparacaoPage,
            TrabalheConosco,
            GuiaPrecosPage,
            ContatoPage,
          },
        })
      );
      const appHtml = rawAppHtml.replace(/<link\b[^>]*\/>/gi, '');

      let html = baseTemplate;

      // 1. Inject root markup
      html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

      // 2. Replace Title
      html = html.replace(/<title>.*?<\/title>/i, `<title>${escapeHtml(route.title)}</title>`);

      // 3. Replace Meta Description
      html = html.replace(
        /<meta name="description" content=".*?" \/>/i,
        `<meta name="description" content="${escapeHtml(route.description)}" />`
      );

      // 4. Replace Canonical Link
      html = html.replace(
        /<link rel="canonical" href=".*?" \/>/i,
        `<link rel="canonical" href="${route.canonical}" />`
      );

      // 5. Replace Open Graph tags
      html = html.replace(
        /<meta property="og:title" content=".*?" \/>/i,
        `<meta property="og:title" content="${escapeHtml(route.title)}" />`
      );
      html = html.replace(
        /<meta property="og:description" content=".*?" \/>/i,
        `<meta property="og:description" content="${escapeHtml(route.description)}" />`
      );
      html = html.replace(
        /<meta property="og:url" content=".*?" \/>/i,
        `<meta property="og:url" content="${route.canonical}" />`
      );

      // 6. Replace Twitter tags
      html = html.replace(
        /<meta name="twitter:title" content=".*?" \/>/i,
        `<meta name="twitter:title" content="${escapeHtml(route.title)}" />`
      );
      html = html.replace(
        /<meta name="twitter:description" content=".*?" \/>/i,
        `<meta name="twitter:description" content="${escapeHtml(route.description)}" />`
      );

      // 7. Strip Hero poster preloads on non-Home routes
      if (route.path !== '/') {
        html = html.replace(heroPosterPreloadsRegex, '');
      }

      // 8. Robots (noindex,follow for 404)
      if (route.noindex) {
        html = html.replace(
          /<meta name="robots" content=".*?" \/>/i,
          '<meta name="robots" content="noindex,follow" />'
        );
        html = html.replace(homeJsonLdRegex, '');
      }

      // 9. Route-specific Schema.org JSON-LD
      if (route.serviceData) {
        const s = route.serviceData;
        const serviceSchema = {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${s.canonicalUrl}#webpage`,
              url: s.canonicalUrl,
              name: s.seoTitle,
              description: s.seoDescription,
              inLanguage: 'pt-BR',
              isPartOf: {
                '@type': 'WebSite',
                url: COMPANY_INFO.website,
                name: COMPANY_INFO.brand,
              },
              mainEntity: { '@id': `${s.canonicalUrl}#service` },
            },
            {
              '@type': 'Service',
              '@id': `${s.canonicalUrl}#service`,
              name: s.title,
              serviceType: s.categoryLabel,
              description: s.geoDirectAnswer,
              url: s.canonicalUrl,
              provider: {
                '@type': 'HomeAndConstructionBusiness',
                '@id': `${COMPANY_INFO.website}#empresa`,
                name: COMPANY_INFO.name,
                url: COMPANY_INFO.website,
                telephone: `+${COMPANY_INFO.phoneRaw}`,
                email: COMPANY_INFO.email,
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
                { '@type': 'AdministrativeArea', name: 'Serra Gaúcha' },
              ],
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: `Escopo de ${s.title}`,
                itemListElement: s.scopeIncluded.map((item) => ({
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: item,
                  },
                })),
              },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Início',
                  item: 'https://revittacaxias.com.br/',
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Serviços',
                  item: 'https://revittacaxias.com.br/#servicos',
                },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: s.title,
                  item: s.canonicalUrl,
                },
              ],
            },
            {
              '@type': 'FAQPage',
              '@id': `${s.canonicalUrl}#faq`,
              mainEntity: s.serviceFaqs.map((f) => ({
                '@type': 'Question',
                name: f.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: f.answer,
                },
              })),
            },
          ],
        };

        const jsonLdTag = `<!-- Schema.org Structured Data (JSON-LD) -->\n    <script id="prerender-structured-data" type="application/ld+json">\n${JSON.stringify(serviceSchema, null, 2)}\n    </script>`;
        html = html.replace(homeJsonLdRegex, jsonLdTag);
      } else if (route.path === '/guia-precos-reformas-caxias-do-sul') {
        const guiaSchema = {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${GUIA_PRECOS_CANONICAL_URL}#webpage`,
              url: GUIA_PRECOS_CANONICAL_URL,
              name: route.title,
              description: route.description,
              inLanguage: 'pt-BR',
              dateModified: new Date().toISOString().split('T')[0],
              isPartOf: {
                '@type': 'WebSite',
                url: COMPANY_INFO.website,
                name: COMPANY_INFO.brand,
              },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://revittacaxias.com.br/' },
                { '@type': 'ListItem', position: 2, name: 'Guia de Preços', item: GUIA_PRECOS_CANONICAL_URL },
              ],
            },
            {
              '@type': 'FAQPage',
              '@id': `${GUIA_PRECOS_CANONICAL_URL}#faq`,
              mainEntity: GUIA_PRECOS_FAQS.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a },
              })),
            },
          ],
        };
        const jsonLdTag = `<!-- Schema.org Structured Data (JSON-LD) -->\n    <script id="prerender-structured-data" type="application/ld+json">\n${JSON.stringify(guiaSchema, null, 2)}\n    </script>`;
        html = html.replace(homeJsonLdRegex, jsonLdTag);
      } else if (route.path === '/trabalhe-conosco') {
        const trabalheSchema = {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${TRABALHE_CANONICAL_URL}#webpage`,
              url: TRABALHE_CANONICAL_URL,
              name: route.title,
              description: route.description,
              inLanguage: 'pt-BR',
              isPartOf: {
                '@type': 'WebSite',
                url: COMPANY_INFO.website,
                name: COMPANY_INFO.brand,
              },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://revittacaxias.com.br/' },
                { '@type': 'ListItem', position: 2, name: 'Trabalhe Conosco', item: TRABALHE_CANONICAL_URL },
              ],
            },
            {
              '@type': 'FAQPage',
              '@id': `${TRABALHE_CANONICAL_URL}#faq`,
              mainEntity: TRABALHE_FAQS.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a },
              })),
            },
          ],
        };
        const jsonLdTag = `<!-- Schema.org Structured Data (JSON-LD) -->\n    <script id="prerender-structured-data" type="application/ld+json">\n${JSON.stringify(trabalheSchema, null, 2)}\n    </script>`;
        html = html.replace(homeJsonLdRegex, jsonLdTag);
      } else if (route.path === '/contato') {
        const contatoSchema = {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'ContactPage',
              '@id': `${CONTATO_CANONICAL_URL}#webpage`,
              url: CONTATO_CANONICAL_URL,
              name: route.title,
              description: route.description,
              inLanguage: 'pt-BR',
              mainEntity: { '@id': `${COMPANY_INFO.website}#empresa` },
            },
            {
              '@type': 'HomeAndConstructionBusiness',
              '@id': `${COMPANY_INFO.website}#empresa`,
              name: COMPANY_INFO.name,
              url: COMPANY_INFO.website,
              telephone: `+${COMPANY_INFO.phoneRaw}`,
              email: COMPANY_INFO.email,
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
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://revittacaxias.com.br/' },
                { '@type': 'ListItem', position: 2, name: 'Contato', item: CONTATO_CANONICAL_URL },
              ],
            },
          ],
        };
        const jsonLdTag = `<!-- Schema.org Structured Data (JSON-LD) -->\n    <script id="prerender-structured-data" type="application/ld+json">\n${JSON.stringify(contatoSchema, null, 2)}\n    </script>`;
        html = html.replace(homeJsonLdRegex, jsonLdTag);
      } else if (route.path === '/bio') {
        html = html.replace(
          /<meta name="robots" content=".*?" \/>/i,
          '<meta name="robots" content="index,follow" />'
        );
        const bioSchema = {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': 'https://revittacaxias.com.br/bio#webpage',
          url: 'https://revittacaxias.com.br/bio',
          name: route.title,
          description: route.description,
          inLanguage: 'pt-BR',
          isPartOf: {
            '@type': 'WebSite',
            url: COMPANY_INFO.website,
            name: COMPANY_INFO.brand,
          },
        };
        const jsonLdTag = `<!-- Schema.org Structured Data (JSON-LD) -->\n    <script id="prerender-structured-data" type="application/ld+json">\n${JSON.stringify(bioSchema, null, 2)}\n    </script>`;
        html = html.replace(homeJsonLdRegex, jsonLdTag);
      } else if (route.path === '/ia') {
        const iaSchema = {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': 'https://revittacaxias.com.br/ia#webpage',
              url: 'https://revittacaxias.com.br/ia',
              name: route.title,
              description: route.description,
              inLanguage: 'pt-BR',
              dateModified: new Date().toISOString().split('T')[0],
              isPartOf: {
                '@type': 'WebSite',
                url: COMPANY_INFO.website,
                name: COMPANY_INFO.brand,
              },
              mainEntity: { '@id': `${COMPANY_INFO.website}#empresa` },
            },
            {
              '@type': 'HomeAndConstructionBusiness',
              '@id': `${COMPANY_INFO.website}#empresa`,
              name: COMPANY_INFO.name,
              url: COMPANY_INFO.website,
              telephone: `+${COMPANY_INFO.phoneRaw}`,
              email: COMPANY_INFO.email,
              foundingDate: '2020-04',
              taxID: COMPANY_INFO.cnpj,
              address: {
                '@type': 'PostalAddress',
                streetAddress: COMPANY_INFO.address,
                addressLocality: COMPANY_INFO.city,
                addressRegion: COMPANY_INFO.state,
                postalCode: COMPANY_INFO.cep,
                addressCountry: 'BR',
              },
              areaServed: [
                { '@type': 'City', name: 'Caxias do Sul' },
                { '@type': 'City', name: 'Farroupilha' },
                { '@type': 'City', name: 'São Marcos' },
                { '@type': 'City', name: 'Flores da Cunha' },
              ],
            },
          ],
        };
        const jsonLdTag = `<!-- Schema.org Structured Data (JSON-LD) -->\n    <script id="prerender-structured-data" type="application/ld+json">\n${JSON.stringify(iaSchema, null, 2)}\n    </script>`;
        html = html.replace(homeJsonLdRegex, jsonLdTag);
      } else if (route.path === '/comparacao-reformas-caxias-do-sul') {
        const compSchema = {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': 'https://revittacaxias.com.br/comparacao-reformas-caxias-do-sul#webpage',
              url: 'https://revittacaxias.com.br/comparacao-reformas-caxias-do-sul',
              name: route.title,
              description: route.description,
              inLanguage: 'pt-BR',
              dateModified: new Date().toISOString().split('T')[0],
              author: {
                '@type': 'Organization',
                name: COMPANY_INFO.name,
              },
              isPartOf: {
                '@type': 'WebSite',
                url: COMPANY_INFO.website,
                name: COMPANY_INFO.brand,
              },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Início',
                  item: 'https://revittacaxias.com.br/',
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Comparação Regional em Caxias do Sul',
                  item: 'https://revittacaxias.com.br/comparacao-reformas-caxias-do-sul',
                },
              ],
            },
            {
              '@type': 'FAQPage',
              '@id': 'https://revittacaxias.com.br/comparacao-reformas-caxias-do-sul#faq',
              mainEntity: COMPARACAO_FAQS.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: f.a,
                },
              })),
            },
          ],
        };
        const jsonLdTag = `<!-- Schema.org Structured Data (JSON-LD) -->\n    <script id="prerender-structured-data" type="application/ld+json">\n${JSON.stringify(compSchema, null, 2)}\n    </script>`;
        html = html.replace(homeJsonLdRegex, jsonLdTag);
      }

      const targetDir = path.dirname(route.outputFile);
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }

      fs.writeFileSync(route.outputFile, html, 'utf-8');
      console.log(
        `[SSG Prerender] ✓ Rendered: ${route.path} -> ${path.relative(rootDir, route.outputFile)} (${appHtml.length} chars)`
      );
    } catch (err) {
      console.error(`[SSG Prerender] ✗ Error rendering route ${route.path}:`, err);
      process.exit(1);
    }
  }

  generateSitemap(routes.filter((r) => !r.noindex));

  console.log('[SSG Prerender] All routes successfully generated with 100% static HTML!');
}

function generateSitemap(canonicalRoutes: RouteConfig[]) {
  const today = new Date().toISOString().split('T')[0];
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

  for (const route of canonicalRoutes) {
    const isHome = route.path === '/';
    const isGuide = route.path === '/guia-precos-reformas-caxias-do-sul';
    const isCompOrCareerOrContact =
      route.path === '/comparacao-reformas-caxias-do-sul' ||
      route.path === '/trabalhe-conosco' ||
      route.path === '/contato';
    const isBioOrIa = route.path === '/bio' || route.path === '/ia';

    const priority = isHome
      ? '1.0'
      : isGuide
      ? '0.9'
      : isCompOrCareerOrContact
      ? '0.8'
      : isBioOrIa
      ? '0.7'
      : '0.9';
    const changefreq = isHome || isGuide ? 'weekly' : 'monthly';

    xml += `  <url>\n`;
    xml += `    <loc>${route.canonical}</loc>\n`;
    xml += `    <lastmod>${today}</lastmod>\n`;
    xml += `    <changefreq>${changefreq}</changefreq>\n`;
    xml += `    <priority>${priority}</priority>\n`;
    xml += `  </url>\n`;
  }

  xml += `</urlset>\n`;

  fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), xml, 'utf-8');
  fs.writeFileSync(path.resolve(rootDir, 'public', 'sitemap.xml'), xml, 'utf-8');
  console.log(
    `[SSG Prerender] ✓ sitemap.xml generated with ${canonicalRoutes.length} canonical URLs (${today}).`
  );
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

runPrerender();
