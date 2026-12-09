import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import { SITE_CONFIG, getBookingUrl } from '../../data/siteConfig';
import { WhatsAppIcon } from '../icons/WhatsAppIcon';

const HERO_PILLARS = [
  'Atendimento individualizado',
  'Foco no movimento funcional',
  'Acompanhamento próximo da evolução',
];

export function Hero() {
  const bookingUrl = getBookingUrl(SITE_CONFIG.whatsappMessages.hero);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-white pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      {/* Fundo sutil arquitetônico */}
      <div
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[520px] rounded-full bg-apice-100/70 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-apice-50/90 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 xl:gap-14 items-center">
          {/* Coluna Editorial */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-apice-800/15 bg-apice-50/90 px-4 py-1.5 text-xs sm:text-sm font-medium text-apice-800 mb-6"
            >
              <span className="h-2 w-2 rounded-full bg-apice-700" />
              <span>Estúdio de Fisioterapia Funcional</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] xl:text-[3.65rem] font-extrabold text-ink leading-[1.08] tracking-tight"
            >
              Movimento é qualidade de vida.{' '}
              <span className="text-apice-600">
                Seu próximo passo começa aqui.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-base sm:text-lg lg:text-xl text-muted leading-relaxed max-w-xl"
            >
              Na <strong className="font-semibold text-ink">Ápice Fisioterapia Funcional</strong>,
              cuidamos do seu movimento com atenção individualizada, conhecimento e
              foco na sua evolução.
            </motion.p>

            {/* Botões de Ação */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1EB858] px-7 py-4 text-base font-semibold text-white shadow-[0_14px_30px_rgba(37,211,102,0.3)] transition-all duration-200 hover:bg-[#179E4A] hover:-translate-y-0.5 hover:shadow-[0_18px_36px_rgba(37,211,102,0.38)]"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Agende sua avaliação</span>
              </a>

              <a
                href="#estrutura"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-apice-800/20 bg-white px-7 py-4 text-base font-semibold text-apice-800 transition-all duration-200 hover:border-apice-800/40 hover:bg-apice-50"
              >
                <span>Conheça nosso espaço</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </motion.div>

            {/* Pilares Sutis */}
            <motion.ul
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 pt-7 border-t border-apice-800/10 grid grid-cols-1 sm:grid-cols-3 gap-3.5"
            >
              {HERO_PILLARS.map((pillar) => (
                <li
                  key={pillar}
                  className="flex items-start gap-2 text-sm text-ink/85 font-medium"
                >
                  <CheckCircle2 className="w-4 h-4 text-apice-700 shrink-0 mt-0.5" />
                  <span>{pillar}</span>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Coluna Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            {/* Moldura arquitetônica verde atrás da imagem */}
            <div
              className="hidden sm:block absolute -inset-3 translate-x-3 translate-y-3 rounded-[2rem] border border-apice-800/15 bg-apice-50/70"
              aria-hidden="true"
            />

            <div className="relative rounded-[1.75rem] overflow-hidden shadow-[0_24px_60px_rgba(17,20,23,0.12)] border border-white">
              <div className="aspect-[16/11] sm:aspect-[16/11] lg:aspect-[5/4] w-full overflow-hidden bg-surface">
                <img
                  src="./images/hero-studio.jpg"
                  alt="Ambiente moderno de fisioterapia funcional com acompanhamento profissional na Ápice"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>

              {/* Detalhe sutil de gradiente inferior para legibilidade do cartão flutuante */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-apice-950/55 via-apice-950/15 to-transparent"
                aria-hidden="true"
              />

              {/* Cartão Flutuante Discreto de Localização & WhatsApp */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/94 backdrop-blur-md px-4 py-3.5 sm:px-5 shadow-lg border border-white/60">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-apice-800 text-white">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-apice-700">
                      Endereço do Estúdio
                    </p>
                    <p className="text-sm font-semibold text-ink truncate">
                      {SITE_CONFIG.address.street}
                    </p>
                  </div>
                </div>

                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#E9FBF0] border border-[#25D366]/30 px-3.5 py-2 text-xs font-semibold text-[#128C40] hover:bg-[#1EB858] hover:text-white transition-colors shrink-0"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>{SITE_CONFIG.whatsapp.display}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
