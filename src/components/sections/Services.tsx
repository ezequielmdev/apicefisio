import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Info } from 'lucide-react';
import {
  SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategory,
} from '../../data/services';
import { SITE_CONFIG, getBookingUrl } from '../../data/siteConfig';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { WhatsAppIcon } from '../icons/WhatsAppIcon';

export function Services() {
  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategory>('Todas');

  const filteredServices =
    selectedCategory === 'Todas'
      ? SERVICES
      : SERVICES.filter((service) => service.category === selectedCategory);

  return (
    <section id="especialidades" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeader
            eyebrow="Especialidades e Serviços"
            title="Cuidado completo para cada fase do seu movimento."
            description="Conheça as frentes de atendimento pensadas para promover prevenção, reabilitação e evolução física com segurança e acompanhamento próximo."
          />

          {/* Filtros de Categoria (inspiração CIPROS) */}
          <Reveal delay={0.1}>
            <div
              role="tablist"
              aria-label="Filtrar especialidades por categoria"
              className="flex flex-wrap items-center gap-2"
            >
              {SERVICE_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-apice-800 text-white shadow-[0_6px_16px_rgba(17,20,23,0.2)]'
                        : 'bg-surface text-ink/75 hover:bg-apice-50 hover:text-apice-800 border border-apice-800/10'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Grid de Cards de Especialidades (2 colunas compactas no mobile, 4 no desktop) */}
        <motion.div
          layout
          className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service) => {
              const serviceUrl = getBookingUrl(service.whatsappMessage);
              return (
                <motion.article
                  layout
                  key={service.id}
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-apice-800/10 shadow-[0_6px_24px_rgba(17,20,23,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-apice-800/25 hover:shadow-[0_18px_40px_rgba(17,20,23,0.1)]"
                >
                  {/* Imagem do Serviço */}
                  <div className="relative aspect-[4/3.2] sm:aspect-[4/3] w-full overflow-hidden bg-surface">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      draggable={false}
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-apice-950/40 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40"
                      aria-hidden="true"
                    />
                    {/* Tag sutil */}
                    <span className="absolute top-2 left-2 sm:top-3.5 sm:left-3.5 inline-flex items-center rounded-full bg-white/92 backdrop-blur-sm px-2 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-[11px] font-semibold uppercase tracking-wider text-apice-800 shadow-sm">
                      {service.category}
                    </span>
                  </div>

                  {/* Conteúdo */}
                  <div className="flex flex-1 flex-col p-3 sm:p-5 lg:p-6">
                    <h3 className="font-display text-sm sm:text-base lg:text-lg font-bold text-ink leading-snug group-hover:text-apice-800 transition-colors">
                      {service.title}
                    </h3>

                    <p className="mt-1.5 sm:mt-2.5 flex-1 text-xs sm:text-sm text-muted leading-relaxed line-clamp-3 sm:line-clamp-none">
                      {service.description}
                    </p>

                    <div className="mt-3 sm:mt-5 pt-3 sm:pt-4 border-t border-apice-800/8">
                      <a
                        href={serviceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-between gap-1.5 sm:gap-2 rounded-xl bg-[#E9FBF0] border border-[#25D366]/25 px-2.5 py-2 sm:px-4 sm:py-2.5 text-[11px] sm:text-sm font-semibold text-[#128C40] transition-all duration-200 hover:bg-[#1EB858] hover:border-[#1EB858] hover:text-white"
                      >
                        <span className="inline-flex items-center gap-1.5 sm:gap-2 truncate">
                          <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                          <span className="truncate">{service.ctaLabel}</span>
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 hidden sm:block" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Nota transparente sobre personalização + CTA Geral */}
        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl bg-surface border border-apice-800/10 px-5 py-4 sm:px-6">
            <div className="flex items-start gap-3 text-sm text-muted">
              <Info className="w-5 h-5 text-apice-700 shrink-0 mt-0.5" />
              <p>
                <strong className="font-semibold text-ink">
                  Atendimento sob avaliação:
                </strong>{' '}
                a indicação de cada frente de cuidado é validada junto à nossa equipe
                conforme seus objetivos. Fale conosco pelo WhatsApp para confirmar a
                melhor opção para você.
              </p>
            </div>
            <a
              href={getBookingUrl(SITE_CONFIG.whatsappMessages.specialtyDefault)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1EB858] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white whitespace-nowrap shadow-[0_8px_20px_rgba(37,211,102,0.26)] hover:bg-[#179E4A] transition-colors shrink-0"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Tirar dúvidas no WhatsApp</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
