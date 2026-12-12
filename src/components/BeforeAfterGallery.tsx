import React, { useState } from 'react';
import { BEFORE_AFTER_ITEMS, createWhatsAppUrl } from '../data/revittaData';
import { MapPin, MessageSquare, SlidersHorizontal } from 'lucide-react';
import { SectionReveal } from './SectionReveal';

function buildResponsiveSrcSet(url: string): string {
  const small = url.replace(/w=\d+/, 'w=480');
  const medium = url.replace(/w=\d+/, 'w=720');
  return `${small} 480w, ${medium} 720w`;
}

export const BeforeAfterGallery: React.FC = () => {
  const [selectedItemIndex, setSelectedItemIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);

  const currentItem = BEFORE_AFTER_ITEMS[selectedItemIndex];

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <section
      id="obras"
      className="bg-ivory relative py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionReveal>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block border-b-2 border-amber-luxury pb-1 text-amber-luxury text-xs font-bold tracking-[0.16em] uppercase mb-3">
              Transformações em Caxias do Sul
            </span>
            <h2 className="text-fluid-h2 font-bold font-display text-obsidian tracking-tight">
              Antes e Depois: Acabamento Fino Padrão Revitta
            </h2>
            <p className="text-base sm:text-lg text-stone-600 mt-3 leading-relaxed">
              Arraste o controle comparativo para visualizar a evolução de obras residenciais, comerciais e industriais entregues com rigor técnico.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
              {BEFORE_AFTER_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedItemIndex(idx);
                    setSliderPosition(50);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    selectedItemIndex === idx
                      ? 'bg-obsidian text-ivory shadow-md'
                      : 'bg-white text-obsidian hover:bg-stone-100 border border-stone-200'
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-stone-200 shadow-xl overflow-hidden">
            <div className="p-5 sm:p-6 border-b border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 text-xs font-bold mb-1">
                  <span className="text-amber-luxury uppercase tracking-wider">
                    {currentItem.category}
                  </span>
                  <span className="text-stone-300">•</span>
                  <span className="flex items-center gap-1 text-stone-600 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-amber-luxury" />
                    {currentItem.location}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-obsidian">
                  {currentItem.title}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 mt-1">
                  {currentItem.description}
                </p>
              </div>

              <a
                href={createWhatsAppUrl(`Olá! Gostaria de orçar um projeto similar a: ${currentItem.title}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-wa-green hover:bg-wa-green-dark text-white font-bold py-2.5 px-4 rounded-xl text-xs sm:text-sm shadow-sm transition-all shrink-0 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span>Orçar projeto similar</span>
              </a>
            </div>

            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full select-none overflow-hidden bg-obsidian">
              <img
                src={currentItem.afterImg}
                srcSet={buildResponsiveSrcSet(currentItem.afterImg)}
                sizes="(max-width: 768px) 92vw, 720px"
                alt={`Depois: ${currentItem.title}`}
                width={720}
                height={450}
                className="absolute inset-0 w-full h-full object-cover object-center"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute top-4 right-4 bg-obsidian/85 backdrop-blur-md text-ivory px-3.5 py-1.5 rounded-lg text-xs font-bold border border-white/15 shadow-md">
                {currentItem.afterLabel || 'Depois (Revitta)'}
              </div>

              <div
                className="absolute inset-0 overflow-hidden will-change-[clip-path]"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <img
                  src={currentItem.beforeImg}
                  srcSet={buildResponsiveSrcSet(currentItem.beforeImg)}
                  sizes="(max-width: 768px) 92vw, 720px"
                  alt={`Antes: ${currentItem.title}`}
                  width={720}
                  height={450}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute top-4 left-4 bg-black/75 backdrop-blur-md text-white px-3.5 py-1.5 rounded-lg text-xs font-bold border border-white/15 shadow-md">
                  {currentItem.beforeLabel || 'Antes (Original)'}
                </div>
              </div>

              <div
                className="absolute top-0 bottom-0 w-1 bg-amber-bright cursor-ew-resize shadow-[0_0_12px_rgba(0,0,0,0.6)] flex items-center justify-center"
                style={{ left: `calc(${sliderPosition}% - 2px)` }}
              >
                <div className="w-10 h-10 rounded-full bg-obsidian text-amber-bright shadow-2xl border-2 border-amber-bright flex items-center justify-center pointer-events-none">
                  <SlidersHorizontal className="w-4 h-4 rotate-90" />
                </div>
              </div>

              <input
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={handleSliderChange}
                aria-label="Controle deslizante para comparar Antes e Depois"
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
              />
            </div>

            <div className="p-4 bg-ivory border-t border-stone-100 flex items-center justify-between text-xs text-stone-600">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSliderPosition(100)}
                  className="px-3 py-1.5 bg-white border border-stone-200 rounded-lg hover:bg-stone-100 font-medium transition-colors cursor-pointer"
                >
                  Ver 100% Antes
                </button>
                <button
                  type="button"
                  onClick={() => setSliderPosition(50)}
                  className="px-3 py-1.5 bg-white border border-stone-200 rounded-lg hover:bg-stone-100 font-medium transition-colors cursor-pointer"
                >
                  50 / 50
                </button>
                <button
                  type="button"
                  onClick={() => setSliderPosition(0)}
                  className="px-3 py-1.5 bg-white border border-stone-200 rounded-lg hover:bg-stone-100 font-medium transition-colors cursor-pointer"
                >
                  Ver 100% Depois
                </button>
              </div>
              <span className="hidden sm:inline text-obsidian font-semibold">
                Deslize para comparar os padrões
              </span>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};
