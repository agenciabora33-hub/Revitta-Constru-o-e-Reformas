import React, { useState, useEffect, useCallback, Suspense, lazy } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { BeforeAfterGallery } from './components/BeforeAfterGallery';
import { About } from './components/About';
import { Areas } from './components/Areas';
import { Testimonials } from './components/Testimonials';
import { FaqSection } from './components/FaqSection';
import { CtaFinal } from './components/CtaFinal';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { CookieBanner } from './components/CookieBanner';
import { AtendimentoTransparencia } from './components/AtendimentoTransparencia';
import { resolveServiceLink } from './data/serviceLinks';
import { PARTNER_REGISTRATION_URL } from './data/revittaData';

const LazyServicePage = lazy(() =>
  import('./components/ServicePage').then((module) => ({ default: module.ServicePage }))
);
const LazyNotFoundPage = lazy(() =>
  import('./components/NotFoundPage').then((module) => ({ default: module.NotFoundPage }))
);
const PrivacyPolicyModal = lazy(() =>
  import('./components/PrivacyPolicyModal').then((module) => ({ default: module.PrivacyPolicyModal }))
);
const LazyBioPage = lazy(() =>
  import('./components/BioPage').then((module) => ({ default: module.BioPage }))
);
const LazyIaPage = lazy(() =>
  import('./components/IaPage').then((module) => ({ default: module.IaPage }))
);
const LazyComparacaoPage = lazy(() =>
  import('./components/ComparacaoPage').then((module) => ({ default: module.ComparacaoPage }))
);

export interface AppSsrComponents {
  ServicePage?: React.ComponentType<{
    serviceId?: string;
    onBackToHome: () => void;
    onNavigateToService: (serviceId: string) => void;
  }>;
  NotFoundPage?: React.ComponentType;
  BioPage?: React.ComponentType;
  IaPage?: React.ComponentType<{
    onBackToHome: () => void;
    onNavigateToService?: (serviceId: string) => void;
    onNavigateToComparacao?: () => void;
  }>;
  ComparacaoPage?: React.ComponentType<{
    onBackToHome: () => void;
    onNavigateToIa?: () => void;
    onNavigateToService?: (serviceId: string) => void;
  }>;
}

interface AppProps {
  ssrPath?: string;
  ssrComponents?: AppSsrComponents;
}

export default function App({ ssrPath, ssrComponents }: AppProps) {
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);

  const resolveCurrentRoute = useCallback(() => {
    let rawPath = '';
    if (ssrPath) {
      rawPath = ssrPath;
    } else if (typeof window !== 'undefined') {
      const hash = window.location.hash || '';
      if (hash.startsWith('#/servicos/')) {
        const slug = hash.replace('#/servicos/', '').split('?')[0].split('/')[0];
        const srv = resolveServiceLink(slug);
        if (srv) {
          try {
            window.history.replaceState(null, '', `/${srv.slug}/`);
            rawPath = `/${srv.slug}/`;
          } catch {
            rawPath = `/${srv.slug}/`;
          }
        }
      } else if (hash === '#/trabalhe-conosco' || hash === '#trabalhe-conosco') {
        rawPath = '/trabalhe-conosco/';
      }

      if (!rawPath) {
        rawPath = window.location.pathname || '/';
      }
    } else {
      rawPath = '/';
    }

    const trimmed = rawPath.replace(/^\/+|\/+$/g, '').trim();

    if (!trimmed || trimmed === 'index.html') {
      return { type: 'home' as const, serviceId: null };
    }

    if (trimmed === 'trabalhe-conosco') {
      return { type: 'trabalhe-redirect' as const, serviceId: null };
    }

    if (trimmed === 'bio') {
      return { type: 'bio' as const, serviceId: null };
    }

    if (trimmed === 'ia') {
      return { type: 'ia' as const, serviceId: null };
    }

    if (trimmed === 'comparacao-reformas-caxias-do-sul') {
      return { type: 'comparacao' as const, serviceId: null };
    }

    if (trimmed === '404' || trimmed === '404.html') {
      return { type: '404' as const, serviceId: null };
    }

    const foundService = resolveServiceLink(trimmed);
    if (foundService) {
      return { type: 'service' as const, serviceId: foundService.id };
    }

    return { type: '404' as const, serviceId: null };
  }, [ssrPath]);

  const [routeState, setRouteState] = useState(() => resolveCurrentRoute());

  useEffect(() => {
    const handleLocationChange = () => {
      setRouteState(resolveCurrentRoute());
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, [resolveCurrentRoute]);

  useEffect(() => {
    if (routeState.type === 'trabalhe-redirect' && typeof window !== 'undefined') {
      window.location.replace(PARTNER_REGISTRATION_URL);
    }
  }, [routeState.type]);

  const navigateToService = (serviceId: string) => {
    const srv = resolveServiceLink(serviceId);
    if (srv) {
      if (typeof window !== 'undefined') {
        window.history.pushState(null, '', `/${srv.slug}/`);
      }
      setRouteState({ type: 'service', serviceId: srv.id });
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const navigateToHome = () => {
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', '/');
    }
    setRouteState({ type: 'home', serviceId: null });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateToIa = () => {
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', '/ia/');
    }
    setRouteState({ type: 'ia', serviceId: null });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateToComparacao = () => {
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', '/comparacao-reformas-caxias-do-sul/');
    }
    setRouteState({ type: 'comparacao', serviceId: null });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const ActiveServicePage = ssrComponents?.ServicePage ?? LazyServicePage;
  const ActiveNotFoundPage = ssrComponents?.NotFoundPage ?? LazyNotFoundPage;
  const ActiveBioPage = ssrComponents?.BioPage ?? LazyBioPage;
  const ActiveIaPage = ssrComponents?.IaPage ?? LazyIaPage;
  const ActiveComparacaoPage = ssrComponents?.ComparacaoPage ?? LazyComparacaoPage;

  if (routeState.type === 'bio') {
    if (ssrComponents?.BioPage) {
      return <ActiveBioPage />;
    }
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#0D0F12]" />}>
        <ActiveBioPage />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-obsidian font-sans selection:bg-amber-luxury/25 selection:text-obsidian relative">
      <Header
        onNavigateHome={navigateToHome}
        isServicePage={routeState.type === 'service'}
      />

      <main id="main-content" className="flex-grow pt-16 sm:pt-[72px]">
        {routeState.type === 'trabalhe-redirect' ? (
          <section className="min-h-[60vh] flex items-center justify-center px-4 py-16">
            <div className="max-w-lg w-full bg-white rounded-3xl border border-stone-200 shadow-xl p-8 text-center space-y-5">
              <h1 className="text-2xl font-bold font-display text-obsidian">
                Redirecionando para o Cadastro de Profissionais
              </h1>
              <p className="text-sm text-stone-600 leading-relaxed">
                O cadastro de profissionais parceiros da Revitta agora é feito diretamente no nosso formulário oficial. Se você não for redirecionado automaticamente, clique no botão abaixo:
              </p>
              <a
                href={PARTNER_REGISTRATION_URL}
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full bg-obsidian hover:bg-graphite text-white font-bold text-sm py-3.5 px-6 rounded-xl transition-colors"
              >
                Acessar Formulário de Cadastro de Profissionais
              </a>
            </div>
          </section>
        ) : routeState.type === 'service' && routeState.serviceId ? (
          ssrComponents?.ServicePage ? (
            <ActiveServicePage
              serviceId={routeState.serviceId}
              onBackToHome={navigateToHome}
              onNavigateToService={navigateToService}
            />
          ) : (
            <Suspense fallback={<div className="min-h-[60vh] bg-ivory" />}>
              <ActiveServicePage
                serviceId={routeState.serviceId}
                onBackToHome={navigateToHome}
                onNavigateToService={navigateToService}
              />
            </Suspense>
          )
        ) : routeState.type === 'ia' ? (
          ssrComponents?.IaPage ? (
            <ActiveIaPage
              onBackToHome={navigateToHome}
              onNavigateToService={navigateToService}
              onNavigateToComparacao={navigateToComparacao}
            />
          ) : (
            <Suspense fallback={<div className="min-h-[60vh] bg-ivory" />}>
              <ActiveIaPage
                onBackToHome={navigateToHome}
                onNavigateToService={navigateToService}
                onNavigateToComparacao={navigateToComparacao}
              />
            </Suspense>
          )
        ) : routeState.type === 'comparacao' ? (
          ssrComponents?.ComparacaoPage ? (
            <ActiveComparacaoPage
              onBackToHome={navigateToHome}
              onNavigateToIa={navigateToIa}
              onNavigateToService={navigateToService}
            />
          ) : (
            <Suspense fallback={<div className="min-h-[60vh] bg-ivory" />}>
              <ActiveComparacaoPage
                onBackToHome={navigateToHome}
                onNavigateToIa={navigateToIa}
                onNavigateToService={navigateToService}
              />
            </Suspense>
          )
        ) : routeState.type === '404' ? (
          ssrComponents?.NotFoundPage ? (
            <ActiveNotFoundPage />
          ) : (
            <Suspense fallback={<div className="min-h-[60vh] bg-ivory" />}>
              <ActiveNotFoundPage />
            </Suspense>
          )
        ) : (
          <>
            <Hero />
            <Stats />
            <Services onSelectService={navigateToService} />
            <AtendimentoTransparencia />
            <Process />
            <BeforeAfterGallery />
            <About />
            <Areas />
            <Testimonials />
            <FaqSection />
            <CtaFinal />
          </>
        )}
      </main>

      <Footer
        onOpenPrivacyPolicy={() => setPrivacyModalOpen(true)}
        onSelectService={navigateToService}
        onNavigateIa={navigateToIa}
        onNavigateComparacao={navigateToComparacao}
      />

      <FloatingWhatsApp />

      <CookieBanner onOpenPrivacyPolicy={() => setPrivacyModalOpen(true)} />

      {privacyModalOpen && (
        <Suspense fallback={null}>
          <PrivacyPolicyModal
            isOpen={privacyModalOpen}
            onClose={() => setPrivacyModalOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
