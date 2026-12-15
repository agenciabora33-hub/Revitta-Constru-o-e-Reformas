import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App, { AppSsrComponents } from './App.tsx';
import { resolveRouteFromPath } from './config/routes';
import { resolveServiceLink } from './data/serviceLinks';
import './index.css';

async function bootstrap() {
  const rootEl = document.getElementById('root')!;
  const pathname = window.location.pathname || '/';
  const hash = window.location.hash || '';

  let rawPath = pathname;
  if (hash.startsWith('#/servicos/')) {
    const slug = hash.replace('#/servicos/', '').split('?')[0].split('/')[0];
    const srv = resolveServiceLink(slug);
    if (srv) rawPath = `/${srv.slug}`;
  } else if (hash === '#/trabalhe-conosco' || hash === '#trabalhe-conosco') {
    rawPath = '/trabalhe-conosco';
  }

  const resolved = resolveRouteFromPath(rawPath);
  let preloadedComponents: AppSsrComponents | undefined;

  if (resolved.type === 'trabalhe') {
    const mod = await import('./components/TrabalheConosco');
    preloadedComponents = { TrabalheConosco: mod.TrabalheConosco };
  } else if (resolved.type === 'guia-precos') {
    const mod = await import('./components/GuiaPrecosPage');
    preloadedComponents = { GuiaPrecosPage: mod.GuiaPrecosPage };
  } else if (resolved.type === 'contato') {
    const mod = await import('./components/ContatoPage');
    preloadedComponents = { ContatoPage: mod.ContatoPage };
  } else if (resolved.type === 'bio') {
    const mod = await import('./components/BioPage');
    preloadedComponents = { BioPage: mod.BioPage };
  } else if (resolved.type === 'ia') {
    const mod = await import('./components/IaPage');
    preloadedComponents = { IaPage: mod.IaPage };
  } else if (resolved.type === 'comparacao') {
    const mod = await import('./components/ComparacaoPage');
    preloadedComponents = { ComparacaoPage: mod.ComparacaoPage };
  } else if (resolved.type === 'service') {
    const mod = await import('./components/ServicePage');
    preloadedComponents = { ServicePage: mod.ServicePage };
  } else if (resolved.type === '404') {
    const mod = await import('./components/NotFoundPage');
    preloadedComponents = { NotFoundPage: mod.NotFoundPage };
  }

  const appTree = (
    <StrictMode>
      <App ssrComponents={preloadedComponents} />
    </StrictMode>
  );

  if (rootEl.firstElementChild) {
    hydrateRoot(rootEl, appTree);
  } else {
    createRoot(rootEl).render(appTree);
  }
}

bootstrap();
