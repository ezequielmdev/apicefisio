import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { STRUCTURE_PHOTOS } from '../../data/structure';
import { SITE_CONFIG, getBookingUrl } from '../../data/siteConfig';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { WhatsAppIcon } from '../icons/WhatsAppIcon';
import {
  ElectrotherapyIcon,
  LaserTherapyIcon,
} from '../icons/TechAnimatedIcons';

export function Structure() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + STRUCTURE_PHOTOS.length) % STRUCTURE_PHOTOS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % STRUCTURE_PHOTOS.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showNext, showPrev]);

  const activePhoto =
    activeIndex !== null ? STRUCTURE_PHOTOS[activeIndex] : null;

  return (
    <section id="estrutura" className="bg-surface py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Nossa Estrutura"
            title="Um espaço planejado para o seu conforto e evolução."
            description="Cada ambiente da Ápice foi idealizado para unir organização, luminosidade e funcionalidade — oferecendo uma experiência acolhedora da recepção à área de exercícios."
          />

          <Reveal delay={0.1} className="shrink-0">
            <a
              href={getBookingUrl(SITE_CONFIG.whatsappMessages.scheduling)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1EB858] px-5 py-3 text-sm font-semibold text-white hover:bg-[#179E4A] transition-all duration-200 shadow-[0_8px_20px_rgba(37,211,102,0.26)]"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Agende uma visita</span>
            </a>
          </Reveal>
        </div>

        {/* Galeria Editorial Assimétrica (2 quadradinhos por linha no mobile, bento no desktop) */}
        <div className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-6">
          {STRUCTURE_PHOTOS.map((photo, index) => {
            // Layout editorial balanceado no desktop:
            // Linha 1: 7 colunas + 5 colunas
            // Linha 2: 5 colunas + 7 colunas
            // Linha 3: 6 colunas + 6 colunas
            const colSpanClass =
              index === 0
                ? 'lg:col-span-7'
                : index === 1
                  ? 'lg:col-span-5'
                  : index === 2
                    ? 'lg:col-span-5'
                    : index === 3
                      ? 'lg:col-span-7'
                      : 'lg:col-span-6';

            return (
              <Reveal
                key={photo.id}
                delay={(index % 3) * 0.06}
                className={colSpanClass}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Ampliar foto: ${photo.title}`}
                  className="group relative block w-full overflow-hidden rounded-2xl sm:rounded-[1.5rem] bg-white text-left shadow-[0_10px_30px_rgba(17,20,23,0.06)] border border-apice-800/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-apice-800 cursor-pointer"
                >
                  <div className="aspect-square sm:aspect-[16/10] w-full overflow-hidden bg-apice-50">
                    <img
                      src={photo.image}
                      alt={photo.imageAlt}
                      loading="lazy"
                      draggable={false}
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  {/* Overlay elegante */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-apice-950/85 via-apice-950/25 to-transparent transition-opacity duration-300 group-hover:from-apice-950/90"
                    aria-hidden="true"
                  />

                  {/* Botão de ampliar */}
                  <div className="absolute top-2.5 right-2.5 sm:top-4 sm:right-4 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/90 text-apice-800 backdrop-blur-sm opacity-90 shadow-md transition-all duration-300 group-hover:scale-110 group-hover:bg-apice-800 group-hover:text-white">
                    <Expand className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>

                  {/* Legenda */}
                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5 lg:p-6">
                    <span className="inline-block rounded-full bg-white/18 backdrop-blur-md border border-white/20 px-2 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-[11px] font-semibold uppercase tracking-wider text-apice-100">
                      {photo.tag}
                    </span>
                    <h3 className="mt-1.5 sm:mt-2 font-display text-sm sm:text-xl lg:text-2xl font-bold text-white leading-tight">
                      {photo.title}
                    </h3>
                    <p className="hidden sm:line-clamp-2 mt-1.5 text-sm text-white/80 max-w-xl">
                      {photo.description}
                    </p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs text-muted">
          Clique em qualquer imagem para ampliar a visualização. Imagens
          ilustrativas preparadas para fácil substituição pelas fotografias
          oficiais do estúdio.
        </p>

        {/* Recursos e Tecnologias Terapêuticas do Estúdio */}
        <div className="mt-12 sm:mt-16">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-apice-700">
                  Recursos Terapêuticos do Estúdio
                </p>
                <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-ink">
                  Tecnologia aliada à sua recuperação.
                </h3>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <Reveal delay={0.05}>
              <div className="group h-full rounded-2xl sm:rounded-[1.5rem] bg-white p-5 sm:p-7 border border-apice-800/12 shadow-[0_8px_28px_rgba(17,20,23,0.04)] flex flex-col justify-between gap-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(17,20,23,0.08)]">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-50 to-white border border-rose-200/70 shadow-[0_8px_20px_rgba(244,63,94,0.14)] transition-transform duration-300 group-hover:scale-105">
                    <LaserTherapyIcon />
                  </div>
                  <div>
                    <span className="inline-block rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-semibold text-rose-600 border border-rose-200/70">
                      Fotobiomodulação
                    </span>
                    <h4 className="mt-2 font-display text-lg sm:text-xl font-bold text-ink">
                      Laser de Recuperação Celular
                    </h4>
                    <p className="mt-2 text-sm text-muted leading-relaxed">
                      Utilizamos laser terapêutico para auxiliar na recuperação
                      celular, modular processos inflamatórios e acelerar o
                      conforto e a resposta tecidual durante o tratamento.
                    </p>
                  </div>
                </div>

                <a
                  href={getBookingUrl(
                    'Olá! Gostaria de saber mais sobre o Laser de Recuperação Celular na Ápice.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E9FBF0] border border-[#25D366]/25 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#128C40] hover:bg-[#1EB858] hover:border-[#1EB858] hover:text-white transition-colors self-start"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Saber mais sobre Laser</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="group h-full rounded-2xl sm:rounded-[1.5rem] bg-white p-5 sm:p-7 border border-apice-800/12 shadow-[0_8px_28px_rgba(17,20,23,0.04)] flex flex-col justify-between gap-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(17,20,23,0.08)]">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-50 to-white border border-sky-200/70 shadow-[0_8px_20px_rgba(14,165,233,0.14)] transition-transform duration-300 group-hover:scale-105">
                    <ElectrotherapyIcon />
                  </div>
                  <div>
                    <span className="inline-block rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700 border border-sky-200/70">
                      Eletroterapia Clínica
                    </span>
                    <h4 className="mt-2 font-display text-lg sm:text-xl font-bold text-ink">
                      Correntes TENS e FES
                    </h4>
                    <p className="mt-2 text-sm text-muted leading-relaxed">
                      Contamos com <strong className="text-ink">TENS</strong>{' '}
                      (estimulação elétrica nervosa transcutânea para alívio da
                      dor) e <strong className="text-ink">FES</strong>{' '}
                      (estimulação elétrica funcional para ativação e
                      fortalecimento muscular assistido).
                    </p>
                  </div>
                </div>

                <a
                  href={getBookingUrl(
                    'Olá! Gostaria de saber mais sobre os atendimentos com TENS e FES na Ápice.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E9FBF0] border border-[#25D366]/25 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#128C40] hover:bg-[#1EB858] hover:border-[#1EB858] hover:text-white transition-colors self-start"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Saber mais sobre TENS e FES</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* Lightbox Modal Interativo */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activePhoto && activeIndex !== null && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                role="dialog"
                aria-modal="true"
                aria-label={`Visualização ampliada: ${activePhoto.title}`}
                onClick={closeLightbox}
                className="fixed inset-0 z-[95] flex items-center justify-center bg-apice-950/92 backdrop-blur-md p-4 sm:p-6"
              >
            {/* Botão Fechar */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Fechar visualização"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/12 text-white border border-white/20 hover:bg-white hover:text-apice-950 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Navegação Anterior */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Imagem anterior"
              className="hidden sm:flex absolute left-4 lg:left-8 z-20 h-12 w-12 items-center justify-center rounded-full bg-white/12 text-white border border-white/20 hover:bg-white hover:text-apice-950 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Navegação Próxima */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Próxima imagem"
              className="hidden sm:flex absolute right-4 lg:right-8 z-20 h-12 w-12 items-center justify-center rounded-full bg-white/12 text-white border border-white/20 hover:bg-white hover:text-apice-950 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-apice-950 border border-white/15 shadow-2xl"
            >
              <div className="max-h-[70vh] w-full overflow-hidden bg-black/40 flex items-center justify-center">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.imageAlt}
                  className="max-h-[70vh] w-full object-contain"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 bg-apice-900/95">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-apice-200">
                      {activePhoto.tag}
                    </span>
                    <span className="text-xs text-white/40">•</span>
                    <span className="text-xs text-white/60">
                      {activeIndex + 1} de {STRUCTURE_PHOTOS.length}
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-white">
                    {activePhoto.title}
                  </h3>
                  <p className="mt-1 text-sm text-white/75 max-w-2xl">
                    {activePhoto.description}
                  </p>
                </div>

                {/* Controles mobile */}
                <div className="flex sm:hidden items-center justify-between pt-2 border-t border-white/10">
                  <button
                    type="button"
                    onClick={showPrev}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Anterior
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white"
                  >
                    Próxima
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
