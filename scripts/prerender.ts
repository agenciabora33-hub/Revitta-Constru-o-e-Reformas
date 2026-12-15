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
import { TrabalheConosco, TRABALHE_FAQS } from '../src/components/TrabalheConosco';
import { GuiaPrecosPage, GUIA_PRECOS_FAQS } from '../src/components/GuiaPrecosPage';
import { ContatoPage } from '../src/components/ContatoPage';
import { DETAILED_SERVICES } from '../src/data/servicesDetailedData';
import { COMPANY_INFO } from '../src/data/revittaData';
import { ALL_PRERENDER_ROUTES, SITE_ORIGIN } from '../src/config/routes';
import { syncSitemapFiles } from './generate-sitemap';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const templatePath = path.resolve(distDir, 'index.html');

async function runPrerender() {
  console.log('[SSG Prerender] Starting static HTML generation from src/config/routes.ts...');

  if (!fs.existsSync(templatePath)) {
    console.error(`[SSG Prerender] Error: Template file not found at ${templatePath}`);
    process.exit(1);
  }

  const baseTemplate = fs.readFileSync(templatePath, 'utf-8');
  console.log(`[SSG Prerender] Processing ${ALL_PRERENDER_ROUTES.length} routes...`);

  const homeJsonLdRegex =
    /<!-- Schema\.org Structured Data \(JSON-LD\) -->\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/i;
  const heroPosterPreloadsRegex =
    /<!-- High-priority Preload for Local Hero LCP Poster Image \(Responsive Mobile \/ Desktop\) -->[\s\S]*?<link[^>]+hero-poster-desktop\.webp[^>]*\/>/i;

  const serviceById = Object.fromEntries(DETAILED_SERVICES.map((s) => [s.id, s]));

  for (const route of ALL_PRERENDER_ROUTES) {
    try {
      const outputFile = path.resolve(distDir, route.outputFileName);
      const serviceData = route.serviceId ? serviceById[route.serviceId] : undefined;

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
      if (route.type !== 'home') {
        html = html.replace(heroPosterPreloadsRegex, '');
      }

      // 8. Robots (noindex,follow for 404 / non-indexable routes)
      if (!route.indexable) {
        html = html.replace(
          /<meta name="robots" content=".*?" \/>/i,
          '<meta name="robots" content="noindex,follow" />'
        );
        html = html.replace(homeJsonLdRegex, '');
      }

      // 9. Route-specific Schema.org JSON-LD
      if (serviceData) {
        const s = serviceData;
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
                  item: `${SITE_ORIGIN}/`,
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Serviços',
                  item: `${SITE_ORIGIN}/#servicos`,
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
      } else if (route.type === 'guia-precos') {
        const guiaSchema = {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${route.canonical}#webpage`,
              url: route.canonical,
              name: route.title,
              description: route.description,
              inLanguage: 'pt-BR',
              dateModified: route.lastmod,
              isPartOf: {
                '@type': 'WebSite',
                url: COMPANY_INFO.website,
                name: COMPANY_INFO.brand,
              },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_ORIGIN}/` },
                { '@type': 'ListItem', position: 2, name: 'Guia de Preços', item: route.canonical },
              ],
            },
            {
              '@type': 'FAQPage',
              '@id': `${route.canonical}#faq`,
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
      } else if (route.type === 'trabalhe') {
        const trabalheSchema = {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${route.canonical}#webpage`,
              url: route.canonical,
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
                { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_ORIGIN}/` },
                { '@type': 'ListItem', position: 2, name: 'Trabalhe Conosco', item: route.canonical },
              ],
            },
            {
              '@type': 'FAQPage',
              '@id': `${route.canonical}#faq`,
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
      } else if (route.type === 'contato') {
        const contatoSchema = {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'ContactPage',
              '@id': `${route.canonical}#webpage`,
              url: route.canonical,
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
                { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_ORIGIN}/` },
                { '@type': 'ListItem', position: 2, name: 'Contato', item: route.canonical },
              ],
            },
          ],
        };
        const jsonLdTag = `<!-- Schema.org Structured Data (JSON-LD) -->\n    <script id="prerender-structured-data" type="application/ld+json">\n${JSON.stringify(contatoSchema, null, 2)}\n    </script>`;
        html = html.replace(homeJsonLdRegex, jsonLdTag);
      } else if (route.type === 'bio') {
        html = html.replace(
          /<meta name="robots" content=".*?" \/>/i,
          '<meta name="robots" content="index,follow" />'
        );
        const bioSchema = {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': `${route.canonical}#webpage`,
          url: route.canonical,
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
      } else if (route.type === 'ia') {
        const iaSchema = {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${route.canonical}#webpage`,
              url: route.canonical,
              name: route.title,
              description: route.description,
              inLanguage: 'pt-BR',
              dateModified: route.lastmod,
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
      } else if (route.type === 'comparacao') {
        const compSchema = {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${route.canonical}#webpage`,
              url: route.canonical,
              name: route.title,
              description: route.description,
              inLanguage: 'pt-BR',
              dateModified: route.lastmod,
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
                  item: `${SITE_ORIGIN}/`,
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Comparação Regional em Caxias do Sul',
                  item: route.canonical,
                },
              ],
            },
            {
              '@type': 'FAQPage',
              '@id': `${route.canonical}#faq`,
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

      const targetDir = path.dirname(outputFile);
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }

      fs.writeFileSync(outputFile, html, 'utf-8');
      console.log(
        `[SSG Prerender] ✓ Rendered: ${route.path} -> ${path.relative(rootDir, outputFile)} (${appHtml.length} chars)`
      );
    } catch (err) {
      console.error(`[SSG Prerender] ✗ Error rendering route ${route.path}:`, err);
      process.exit(1);
    }
  }

  syncSitemapFiles();

  console.log('[SSG Prerender] All routes successfully generated with 100% static HTML!');
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

runPrerender();
