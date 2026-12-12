import React, { useState, useRef, useEffect } from 'react';
import {
  MessageSquare,
  ShieldCheck,
  Clock,
  Users,
  CreditCard,
  CheckCircle2,
  Star,
  ChevronRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { createWhatsAppUrl } from '../data/revittaData';

export const Hero: React.FC = () => {
  const heroWhatsAppUrl = createWhatsAppUrl();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let timerId = 0;
    const rafId = window.requestAnimationFrame(() => {
      timerId = window.setTimeout(() => {
        const isMobile = window.innerWidth < 768;
        setVideoSrc(
          isMobile
            ? '/assets/hero-banheiro-mobile.mp4'
            : '/assets/hero-banheiro-desktop.mp4'
        );
      }, 120);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      if (timerId) window.clearTimeout(timerId);
    };
  }, []);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const trustPillars = [
    {
      icon: Clock,
      title: 'Desde Abril de 2020',
      sub: 'Solidez e mais de 1.200 atendimentos em Caxias do Sul',
    },
    {
      icon: ShieldCheck,
      title: 'Garantia & ABNT',
      sub: 'Contrato claro, NF-e e conformidade técnica NBR 16280',
    },
    {
      icon: Users,
      title: 'Hub com +50 Especialistas',
      sub: 'Pedreiros, eletricistas, encanadores, pintores e telhadistas',
    },
    {
      icon: CreditCard,
      title: 'Pagamento Flexível',
      sub: 'PIX, dinheiro e cartões com transparência total',
    },
  ];

  const clientAvatars = [
    {
      name: 'Rodrigo M.',
      img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=72&h=72&q=75&fm=webp',
    },
    {
      name: 'Mariana S.',
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=72&h=72&q=75&fm=webp',
    },
    {
      name: 'Carlos B.',
      img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=72&h=72&q=75&fm=webp',
    },
    {
      name: 'Luciana P.',
      img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=72&h=72&q=75&fm=webp',
    },
  ];

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-obsidian text-ivory min-h-[590px] sm:min-h-[660px] flex flex-col justify-center py-10 sm:py-14 border-b border-white/10"
    >
      {/* Background LCP Image + Deferred Compressed Video with Obsidian Luxury Scrim */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <img
          src="/img/hero-poster-mobile.webp"
          srcSet="/img/hero-poster-mobile.webp 720w, /img/hero-poster-desktop.webp 1280w"
          sizes="100vw"
          width={1344}
          height={768}
          alt=""
          fetchPriority="high"
          loading="eager"
          decoding="sync"
          className="absolute inset-0 w-full h-full object-cover object-center scale-105"
        />

        {videoSrc && (
          <video
            ref={videoRef}
            src={videoSrc}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="metadata"
            onCanPlay={() => setVideoReady(true)}
            className={`absolute inset-0 w-full h-full object-cover object-center scale-105 transition-opacity duration-500 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0F12]/92 via-[#0D0F12]/72 to-[#0D0F12]/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0F12]/55 via-transparent to-[#0D0F12]/80" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Clean Architectural Top Bar & Video Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-3 border-l-2 border-amber-bright pl-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-stone-200">
            <span>Caxias do Sul · RS</span>
            <span className="text-stone-500">•</span>
            <span className="text-amber-bright">Comércio, Indústria &amp; Residência</span>
            <span className="hidden sm:inline text-stone-500">•</span>
            <span className="hidden sm:inline text-emerald-400">Plantão 24h</span>
          </div>

          <div className="hidden sm:inline-flex items-center gap-2.5 bg-graphite/85 border border-white/10 px-3 py-1.5 rounded-lg text-xs text-stone-300 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-wa-green animate-pulse" />
            <span className="font-semibold text-ivory">Obra em Andamento</span>
            <span className="text-stone-600">·</span>
            <button
              type="button"
              onClick={togglePlay}
              className="hover:text-white transition-colors flex items-center gap-1 cursor-pointer focus:outline-none"
              aria-label={isPlaying ? 'Pausar vídeo de fundo' : 'Reproduzir vídeo de fundo'}
            >
              {isPlaying ? (
                <Pause className="w-3.5 h-3.5 text-stone-300" />
              ) : (
                <Play className="w-3.5 h-3.5 text-amber-bright" />
              )}
              <span>{isPlaying ? 'Pausar' : 'Play'}</span>
            </button>
            <span className="text-stone-600">·</span>
            <button
              type="button"
              onClick={toggleMute}
              className="hover:text-white transition-colors flex items-center gap-1 cursor-pointer focus:outline-none"
              aria-label={isMuted ? 'Ativar som do vídeo' : 'Desativar som do vídeo'}
            >
              {isMuted ? (
                <VolumeX className="w-3.5 h-3.5 text-stone-400" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-amber-bright" />
              )}
              <span>{isMuted ? 'Mudo' : 'Som'}</span>
            </button>
          </div>
        </div>

        {/* Main Hero Copy */}
        <div className="max-w-4xl py-2 sm:py-4">
          <div className="space-y-5 sm:space-y-6">
            <h1 className="text-fluid-hero font-bold text-ivory tracking-tight font-display drop-shadow-lg">
              Reformas, Construção e Manutenção Predial em{' '}
              <span className="text-amber-bright">Caxias do Sul</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-stone-200 leading-relaxed max-w-2xl font-normal">
              Hub integrado de engenharia para{' '}
              <strong className="font-bold text-white">
                residências, comércios, indústrias, condomínios e imobiliárias
              </strong>
              . Pedreiros, eletricistas, encanadores, azulejistas, pintores e telhadistas sob{' '}
              <strong className="font-semibold text-amber-bright">gestão única e contrato transparente</strong>.
            </p>

            {/* Primary Dual CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <a
                id="hero-cta-whatsapp"
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-3 bg-wa-green hover:bg-wa-green-dark text-white font-extrabold text-base sm:text-lg px-8 py-4 rounded-xl shadow-xl shadow-wa-green/25 hover:shadow-2xl transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer overflow-hidden"
              >
                <MessageSquare className="w-5 h-5 fill-white text-white shrink-0" />
                <span>Solicitar Orçamento no WhatsApp</span>
              </a>

              <a
                id="hero-cta-servicos"
                href="#servicos"
                className="inline-flex items-center justify-center gap-2 bg-graphite/90 hover:bg-graphite-light text-ivory font-bold text-base px-6 py-4 rounded-xl border border-white/15 hover:border-amber-bright/60 shadow-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer backdrop-blur-md"
              >
                <span>Explorar as 12 Especialidades</span>
                <ChevronRight className="w-4 h-4 text-amber-bright" />
              </a>
            </div>

            {/* Social Proof & Friction-Free Summary */}
            <div className="pt-4 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 border-t border-white/10 mt-4">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2.5 overflow-hidden">
                  {clientAvatars.map((client, i) => (
                    <img
                      key={i}
                      src={client.img}
                      alt={client.name}
                      width={36}
                      height={36}
                      className="inline-block w-9 h-9 rounded-full ring-2 ring-obsidian object-cover"
                      loading="eager"
                      decoding="async"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1 text-amber-bright">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-bright text-amber-bright" />
                    ))}
                    <span className="font-extrabold text-xs text-ivory ml-1">4.9 / 5.0</span>
                  </div>
                  <p className="text-[11px] text-stone-300 font-medium mt-0.5">
                    Avaliações reais no Perfil do Google
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-stone-200 sm:border-l sm:border-white/10 sm:pl-6">
                <span className="flex items-center gap-1.5 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-wa-green shrink-0" />
                  Triagem rápida no WhatsApp
                </span>
                <span className="flex items-center gap-1.5 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-wa-green shrink-0" />
                  Canteiro limpo e isolado
                </span>
                <span className="flex items-center gap-1.5 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-wa-green shrink-0" />
                  NF-e &amp; Garantia formal
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Architectural Authority Pillars */}
        <h2 className="sr-only">Diferenciais da Revitta Construção e Reformas em Caxias do Sul</h2>
        <div className="mt-8 sm:mt-10 pt-6 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {trustPillars.map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <div
                key={idx}
                className="bg-graphite/85 border border-white/10 backdrop-blur-md p-4 sm:p-5 rounded-xl flex flex-col items-start sm:flex-row sm:items-start gap-3 hover:border-amber-bright/50 transition-all duration-200 h-full group"
              >
                <div className="w-10 h-10 rounded-lg bg-obsidian border border-white/10 flex items-center justify-center text-amber-bright shrink-0 group-hover:bg-amber-bright group-hover:text-obsidian transition-colors duration-200">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0 w-full">
                  <h3 className="text-xs sm:text-sm font-bold text-ivory leading-snug font-sans">
                    {badge.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-stone-300 mt-1 leading-relaxed">
                    {badge.sub}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
