import { motion } from 'framer-motion';
import {
  Activity,
  Compass,
  HeartPulse,
  ShieldCheck,
  Target,
  UserCheck,
} from 'lucide-react';
import { SITE_CONFIG, getBookingUrl } from '../../data/siteConfig';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import { WhatsAppIcon } from '../icons/WhatsAppIcon';

const ABOUT_HIGHLIGHTS = [
  {
    icon: UserCheck,
    title: 'Cuidado individualizado',
    text: 'Cada atendimento é conduzido a partir da escuta e da avaliação real das suas necessidades.',
    badgeClass:
      'bg-emerald-50 text-emerald-600 border-emerald-200/70 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600',
    animate: { y: [0, -3.5, 0] },
    transition: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' as const },
  },
  {
    icon: Activity,
    title: 'Fisioterapia funcional',
    text: 'Integração entre raciocínio clínico e movimento ativo para resultados consistentes.',
    badgeClass:
      'bg-sky-50 text-sky-600 border-sky-200/70 group-hover:bg-sky-600 group-hover:text-white group-hover:border-sky-600',
    animate: { scale: [1, 1.14, 1], x: [0, 1.5, -1.5, 0] },
    transition: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' as const },
  },
  {
    icon: HeartPulse,
    title: 'Movimento e qualidade de vida',
    text: 'Construção de autonomia e bem-estar para o corpo responder melhor ao seu dia a dia.',
    badgeClass:
      'bg-rose-50 text-rose-500 border-rose-200/70 group-hover:bg-rose-500 group-hover:text-white group-hover:border-rose-500',
    animate: { scale: [1, 1.16, 1, 1.1, 1] },
    transition: {
      duration: 1.8,
      repeat: Infinity,
      repeatDelay: 0.4,
      ease: 'easeInOut' as const,
    },
  },
  {
    icon: ShieldCheck,
    title: 'Prevenção e recuperação',
    text: 'Estratégias seguras tanto para reabilitação quanto para prevenção de novas sobrecargas.',
    badgeClass:
      'bg-teal-50 text-teal-600 border-teal-200/70 group-hover:bg-teal-600 group-hover:text-white group-hover:border-teal-600',
    animate: { rotate: [0, -7, 7, 0] },
    transition: {
      duration: 2.8,
      repeat: Infinity,
      repeatDelay: 0.3,
      ease: 'easeInOut' as const,
    },
  },
  {
    icon: Compass,
    title: 'Acompanhamento profissional',
    text: 'Orientação constante na execução dos exercícios e ajustes conforme o seu progresso.',
    badgeClass:
      'bg-amber-50 text-amber-600 border-amber-200/70 group-hover:bg-amber-500 group-hover:text-white group-hover:border-amber-500',
    animate: { rotate: [-14, 16, -14] },
    transition: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' as const },
  },
  {
    icon: Target,
    title: 'Evolução no seu ritmo',
    text: 'Planejamento respeitando a rotina, os limites e os objetivos individuais de cada pessoa.',
    badgeClass:
      'bg-indigo-50 text-indigo-600 border-indigo-200/70 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600',
    animate: { scale: [1, 1.12, 1], rotate: [0, 10, 0] },
    transition: { duration: 2.6, repeat: Infinity, ease: 'easeInOut' as const },
  },
];

export function About() {
  const bookingUrl = getBookingUrl(SITE_CONFIG.whatsappMessages.hero);

  return (
    <section id="sobre" className="relative bg-surface py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Imagem Editorial do Estúdio */}
          <Reveal className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative">
              <div
                className="absolute -top-4 -left-4 h-24 w-24 rounded-2xl bg-apice-800/10 -z-0"
                aria-hidden="true"
              />
              <div className="relative z-10 overflow-hidden rounded-[1.75rem] bg-white shadow-[0_20px_50px_rgba(17,20,23,0.09)] border border-apice-800/10">
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    src="./images/about-studio.jpg"
                    alt="Atendimento individualizado de fisioterapia funcional na Ápice"
                    loading="lazy"
                    draggable={false}
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>

              {/* Selo editorial minimalista */}
              <div className="relative z-20 -mt-10 ml-6 mr-6 sm:ml-auto sm:mr-6 sm:max-w-[270px] rounded-2xl bg-apice-800 p-5 text-white shadow-xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-apice-200">
                  Propósito Ápice
                </p>
                <p className="mt-1.5 font-display text-base font-semibold leading-snug">
                  Unir ciência do movimento, cuidado humano e evolução contínua.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Texto Institucional & Pilares */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <SectionHeader
              eyebrow="Sobre a Ápice"
              title="Mais do que tratar, queremos transformar sua relação com o movimento."
              description="A Ápice Fisioterapia Funcional nasce com a proposta de oferecer um cuidado atento, moderno e verdadeiramente personalizado — conectando prevenção, recuperação e qualidade de vida em um ambiente preparado para você evoluir com segurança."
            />

            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
              {ABOUT_HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={idx * 0.05}>
                    <div className="group h-full rounded-2xl bg-white p-3.5 sm:p-5 border border-apice-800/8 shadow-[0_4px_20px_rgba(17,20,23,0.03)] transition-all duration-300 hover:border-apice-800/20 hover:shadow-[0_12px_30px_rgba(17,20,23,0.07)]">
                      <div className="flex flex-col sm:flex-row items-start gap-2.5 sm:gap-3.5">
                        <div
                          className={`flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 ${item.badgeClass}`}
                        >
                          <motion.span
                            animate={item.animate}
                            transition={item.transition}
                            className="inline-flex items-center justify-center"
                          >
                            <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                          </motion.span>
                        </div>
                        <div>
                          <h3 className="font-display text-sm sm:text-base font-bold text-ink leading-snug">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-xs sm:text-sm text-muted leading-relaxed">
                            {item.text}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.2} className="mt-8">
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#1EB858] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(37,211,102,0.28)] transition-all duration-200 hover:bg-[#179E4A] hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Conversar com a equipe da Ápice</span>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
