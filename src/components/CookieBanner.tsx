import React, { useState, useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';

interface CookieBannerProps {
  onOpenPrivacyPolicy: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ onOpenPrivacyPolicy }) => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('revitta_cookie_consent');
    if (!consent) {
      // Default to Consent Mode v2 denial until explicit consent
      if (typeof window !== 'undefined') {
        const win = window as unknown as { gtag?: (...args: unknown[]) => void };
        win.gtag?.('consent', 'default', {
          ad_storage: 'denied',
          analytics_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied'
        });
      }
      setShowBanner(true);
    }
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem('revitta_cookie_consent', 'granted');
    if (typeof window !== 'undefined') {
      const win = window as unknown as { gtag?: (...args: unknown[]) => void };
      win.gtag?.('consent', 'update', {
        ad_storage: 'granted',
        analytics_storage: 'granted',
        ad_user_data: 'granted',
        ad_personalization: 'granted'
      });
    }
    setShowBanner(false);
  };

  const handleDecline = () => {
    localStorage.setItem('revitta_cookie_consent', 'denied');
    if (typeof window !== 'undefined') {
      const win = window as unknown as { gtag?: (...args: unknown[]) => void };
      win.gtag?.('consent', 'update', {
        ad_storage: 'denied',
        analytics_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
    }
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <aside
      id="cookie-consent-banner"
      role="region"
      aria-label="Aviso de Cookies e Privacidade"
      className="fixed bottom-4 left-4 z-40 max-w-[340px] sm:max-w-sm w-[calc(100vw-2rem)] bg-white/98 backdrop-blur-md rounded-2xl border border-stone-200 shadow-xl shadow-obsidian/15 p-3.5 sm:p-4 text-xs text-slate-700 animate-in fade-in slide-in-from-bottom-3 duration-300"
    >
      <div className="flex items-start justify-between gap-2.5 mb-2">
        <div className="flex items-center gap-1.5 font-bold text-obsidian text-xs">
          <ShieldCheck className="w-4 h-4 text-amber-luxury shrink-0" />
          <span>Privacidade & Cookies</span>
        </div>
        <button
          type="button"
          onClick={handleDecline}
          className="text-slate-500 hover:text-obsidian p-0.5 rounded-lg hover:bg-stone-100 transition-colors"
          aria-label="Fechar aviso de cookies"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="text-[11px] sm:text-xs leading-relaxed text-slate-700 mb-3">
        Utilizamos cookies essenciais e métricas anônimas (Consent Mode v2) para otimizar sua navegação e contatos via WhatsApp. Veja nossa{' '}
        <button
          type="button"
          onClick={onOpenPrivacyPolicy}
          className="text-obsidian font-bold underline hover:text-amber-luxury"
        >
          Política de Privacidade
        </button>.
      </p>

      <div className="flex items-center gap-2 justify-end">
        <button
          type="button"
          onClick={handleDecline}
          className="px-2.5 py-1.5 rounded-lg text-[11px] font-bold text-slate-700 hover:text-obsidian hover:bg-stone-100 transition-colors border border-stone-300"
        >
          Recusar
        </button>
        <button
          type="button"
          onClick={handleAcceptAll}
          className="px-3.5 py-1.5 rounded-lg text-[11px] font-bold text-white bg-obsidian hover:bg-graphite shadow-xs transition-colors"
        >
          Aceitar
        </button>
      </div>
    </aside>
  );
};
