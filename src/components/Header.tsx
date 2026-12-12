import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare } from 'lucide-react';
import { RevittaLogo } from './RevittaLogo';
import { COMPANY_INFO, createWhatsAppUrl } from '../data/revittaData';

interface HeaderProps {
  onNavigateHome?: () => void;
  onNavigateTrabalheConosco?: () => void;
  isServicePage?: boolean;
  isTrabalheConosco?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onNavigateHome }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY > 16;
          setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome();
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-obsidian/95 backdrop-blur-xl border-b border-white/10 shadow-xl shadow-black/25'
          : 'bg-obsidian/92 backdrop-blur-md border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3">
        {/* 1. Logomarca Revitta */}
        <a
          href="/"
          onClick={handleHomeClick}
          className="focus:outline-none focus:ring-2 focus:ring-amber-bright rounded-lg text-left cursor-pointer transition-opacity hover:opacity-90 shrink-0"
          aria-label="Ir para a página inicial da Revitta Construção e Reformas"
        >
          <RevittaLogo light />
        </a>

        {/* 2. Ligar Agora + 3. WhatsApp */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={`tel:+${COMPANY_INFO.phoneRaw}`}
            className="inline-flex items-center justify-center gap-2 border border-white/15 bg-graphite/90 hover:border-amber-bright/60 hover:bg-graphite-light text-ivory text-xs sm:text-sm font-semibold px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl transition-all duration-200 whitespace-nowrap"
            aria-label={`Ligar agora para ${COMPANY_INFO.phoneFormatted}`}
          >
            <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-bright shrink-0" />
            <span className="hidden md:inline">Ligar Agora:</span>
            <span>{COMPANY_INFO.phoneFormatted}</span>
          </a>

          <a
            id="header-cta-whatsapp"
            href={createWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-wa-green hover:bg-wa-green-dark text-white text-xs sm:text-sm font-bold px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl shadow-md shadow-wa-green/20 transition-all duration-200 active:scale-[0.98] whitespace-nowrap"
            aria-label="Solicitar orçamento no WhatsApp"
          >
            <MessageSquare className="w-4 h-4 fill-white text-white shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
};
