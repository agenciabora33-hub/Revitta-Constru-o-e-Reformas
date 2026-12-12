import React from 'react';
import { STATS } from '../data/revittaData';
import { AnimatedCounter } from './AnimatedCounter';
import { SectionReveal } from './SectionReveal';

export const Stats: React.FC = () => {
  return (
    <section
      id="numeros"
      className="bg-graphite text-ivory relative overflow-hidden py-12 sm:py-16 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 border-b border-white/10 pb-6">
            <div>
              <div className="border-l-2 border-amber-bright pl-3 text-amber-bright text-xs font-bold tracking-[0.16em] uppercase mb-2">
                Capacidade Operacional em Caxias do Sul
              </div>
              <h2 className="text-fluid-h2 font-bold font-display tracking-tight text-ivory">
                Autoridade comprovada em cada etapa da sua obra
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-stone-300 max-w-sm leading-relaxed">
              Estrutura própria de profissionais habilitados para entregar prazos rigorosos do residencial ao industrial.
            </p>
          </div>
        </SectionReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {STATS.map((stat, idx) => (
            <SectionReveal key={idx} delay={idx * 0.08}>
              <div className="bg-obsidian/90 border border-white/10 rounded-2xl p-5 sm:p-7 hover:border-amber-bright/50 transition-all duration-200 flex flex-col justify-between group h-full">
                <div>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-ivory tracking-tight flex items-baseline gap-1.5">
                    <AnimatedCounter value={stat.value} duration={1.6} />
                    <span className="text-amber-bright text-xl font-sans inline-block">•</span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-stone-100 mt-2 font-sans">
                    {stat.label}
                  </h3>
                </div>
                <p className="text-xs text-stone-400 mt-4 pt-3.5 border-t border-white/10 leading-relaxed">
                  {stat.detail}
                </p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
