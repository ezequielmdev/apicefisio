import { SITE_CONFIG, getBookingUrl } from '../../data/siteConfig';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';
import { WhatsAppIcon } from '../icons/WhatsAppIcon';
import {
  CareIcon,
  EvolutionApexIcon,
  FunctionalWaveIcon,
  GuidanceCompassIcon,
  PreventionShieldIcon,
  VitalityHeartIcon,
} from '../icons/AboutAnimatedIcons';

const ABOUT_HIGHLIGHTS = [
  {
    icon: CareIcon,
    title: 'Cuidado individualizado',
    text: 'Cada atendimento é conduzido a partir da escuta e da avaliação real das suas necessidades.',
    containerClass:
      'bg-gradient-to-br from-emerald-50 to-white border-emerald-200/60 shadow-[0_8px_20px_rgba(16,185,129,0.12)]',
  },
  {
    icon: FunctionalWaveIcon,
    title: 'Fisioterapia funcional',
    text: 'Integração entre raciocínio clínico e movimento ativo para resultados consistentes.',
    containerClass:
      'bg-gradient-to-br from-sky-50 to-white border-sky-200/60 shadow-[0_8px_20px_rgba(14,165,233,0.12)]',
  },
  {
    icon: VitalityHeartIcon,
    title: 'Movimento e qualidade de vida',
    text: 'Construção de autonomia e bem-estar para o corpo responder melhor ao seu dia a dia.',
    containerClass:
      'bg-gradient-to-br from-rose-50 to-white border-rose-200/60 shadow-[0_8px_20px_rgba(225,29,72,0.11)]',
  },
  {
    icon: PreventionShieldIcon,
    title: 'Prevenção e recuperação',
    text: 'Estratégias seguras tanto para reabilitação quanto para prevenção de novas sobrecargas.',
    containerClass:
      'bg-gradient-to-br from-teal-50 to-white border-teal-200/60 shadow-[0_8px_20px_rgba(20,184,166,0.12)]',
  },
  {
    icon: GuidanceCompassIcon,
    title: 'Acompanhamento profissional',
    text: 'Orientação constante na execução dos exercícios e ajustes conforme o seu progresso.',
    containerClass:
      'bg-gradient-to-br from-amber-50 to-white border-amber-200/60 shadow-[0_8px_20px_rgba(245,158,11,0.12)]',
  },
  {
    icon: EvolutionApexIcon,
    title: 'Evolução no seu ritmo',
    text: 'Planejamento respeitando a rotina, os limites e os objetivos individuais de cada pessoa.',
    containerClass:
      'bg-gradient-to-br from-indigo-50 to-white border-indigo-200/60 shadow-[0_8px_20px_rgba(99,102,241,0.12)]',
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
                    <div className="group h-full rounded-2xl bg-white p-3.5 sm:p-5 border border-apice-800/8 shadow-[0_4px_20px_rgba(17,20,23,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:border-apice-800/20 hover:shadow-[0_14px_32px_rgba(17,20,23,0.08)]">
                      <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
                        <div
                          className={`flex h-12 w-12 sm:h-13 sm:w-13 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${item.containerClass}`}
                        >
                          <Icon />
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
