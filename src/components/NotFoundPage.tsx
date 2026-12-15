import React from 'react';
import { Home, Wrench, MessageSquare } from 'lucide-react';
import { createWhatsAppUrl } from '../data/revittaData';

export const NotFoundPage: React.FC = () => {
  const whatsappUrl = createWhatsAppUrl();

  const quickServices = [
    { title: 'Reformas Residenciais', href: '/reformas-residenciais-caxias-do-sul' },
    { title: 'Reformas Comerciais', href: '/reformas-comerciais-empresariais-caxias-do-sul' },
    { title: 'Manutenção Industrial', href: '/manutencao-reforma-industrial-caxias-do-sul' },
    { title: 'Eletricista 24h', href: '/eletricista-manutencao-eletrica-caxias-do-sul' },
    { title: 'Encanador & Hidráulica', href: '/encanador-hidraulica-caxias-do-sul' },
    { title: 'Pedreiro, Pisos & Alvenaria', href: '/pedreiro-alvenaria-caxias-do-sul' },
    { title: 'Guia de Preços de Reformas', href: '/guia-precos-reformas-caxias-do-sul' },
    { title: 'Trabalhe Conosco', href: '/trabalhe-conosco' },
    { title: 'Contato & Orçamento', href: '/contato' },
  ];

  return (
    <div className="min-h-[70vh] bg-ivory flex flex-col justify-center items-center py-16 px-4 sm:px-6 lg:px-8 text-center">
      <div className="max-w-2xl bg-white rounded-2xl p-8 sm:p-12 border border-stone-200 shadow-xl relative overflow-hidden">
        <div className="inline-flex items-center gap-2 border-b-2 border-amber-luxury pb-1 text-amber-luxury text-xs font-bold uppercase tracking-[0.14em] mb-6">
          <Wrench className="w-3.5 h-3.5" />
          <span>Erro 404 • Página Não Encontrada</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-obsidian tracking-tight mb-4">
          Página não encontrada
        </h1>

        <p className="text-base sm:text-lg text-stone-600 mb-8 leading-relaxed max-w-xl mx-auto">
          O endereço acessado não existe ou foi atualizado. Confira nossas principais páginas de reformas e manutenção em Caxias do Sul:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 text-xs font-semibold mb-8 text-left">
          {quickServices.map((srv) => (
            <a
              key={srv.href}
              href={srv.href}
              className="p-3 rounded-xl bg-ivory hover:bg-stone-100 border border-stone-200 text-obsidian hover:text-amber-luxury transition-colors flex items-center justify-between"
            >
              <span>{srv.title}</span>
              <span className="text-amber-luxury">→</span>
            </a>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-obsidian hover:bg-graphite text-ivory font-bold text-sm px-6 py-3.5 rounded-xl shadow-md transition-all active:scale-95"
          >
            <Home className="w-4 h-4 text-amber-bright" />
            <span>Ir para a Página Inicial</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-wa-green hover:bg-wa-green-dark text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-md transition-all active:scale-95"
          >
            <MessageSquare className="w-4 h-4 fill-white text-white" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};
