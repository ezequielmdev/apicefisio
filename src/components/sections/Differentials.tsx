import type { ComponentType } from 'react';
import {
  DIFFERENTIALS,
  type DifferentialIconKey,
} from '../../data/differentials';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import {
  DiffActivityIcon,
  DiffCareIcon,
  DiffEvolutionIcon,
  DiffHeartCareIcon,
  DiffShieldIcon,
  DiffSpaceSparklesIcon,
} from '../icons/DifferentialsAnimatedIcons';

const ICON_CONFIG: Record<
  DifferentialIconKey,
  { Icon: ComponentType; badgeClass: string }
> = {
  userCheck: {
    Icon: DiffCareIcon,
    badgeClass:
      'bg-emerald-500/12 border-emerald-400/25 shadow-[0_8px_24px_rgba(16,185,129,0.18)]',
  },
  activity: {
    Icon: DiffActivityIcon,
    badgeClass:
      'bg-sky-500/12 border-sky-400/25 shadow-[0_8px_24px_rgba(14,165,233,0.18)]',
  },
  trendingUp: {
    Icon: DiffEvolutionIcon,
    badgeClass:
      'bg-indigo-500/12 border-indigo-400/25 shadow-[0_8px_24px_rgba(99,102,241,0.18)]',
  },
  sparkles: {
    Icon: DiffSpaceSparklesIcon,
    badgeClass:
      'bg-amber-500/12 border-amber-400/25 shadow-[0_8px_24px_rgba(245,158,11,0.18)]',
  },
  heartHandshake: {
    Icon: DiffHeartCareIcon,
    badgeClass:
      'bg-rose-500/12 border-rose-400/25 shadow-[0_8px_24px_rgba(244,63,94,0.18)]',
  },
  shieldCheck: {
    Icon: DiffShieldIcon,
    badgeClass:
      'bg-teal-500/12 border-teal-400/25 shadow-[0_8px_24px_rgba(20,184,166,0.18)]',
  },
};

export function Differentials() {
  return (
    <section
      id="diferenciais"
      className="relative overflow-hidden bg-gradient-to-br from-apice-950 via-apice-900 to-apice-800 py-20 sm:py-24 lg:py-28 text-white"
    >
      {/* Elementos luminosos sutis */}
      <div
        className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-apice-500/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 left-0 h-80 w-80 rounded-full bg-apice-200/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Por que escolher a Ápice"
          title="Excelência em cada detalhe do seu cuidado."
          description="Nosso modelo de atendimento foi construído para oferecer proximidade, critério técnico e um ambiente que valoriza o movimento saudável."
          align="center"
          theme="dark"
        />

        <div className="mt-10 sm:mt-14 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-6">
          {DIFFERENTIALS.map((item, index) => {
            const { Icon, badgeClass } = ICON_CONFIG[item.icon];
            return (
              <Reveal key={item.id} delay={index * 0.06}>
                <div className="group h-full rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/12 p-4 sm:p-6 lg:p-7 transition-all duration-300 hover:bg-white/[0.09] hover:border-white/25 hover:-translate-y-1">
                  <div
                    className={`flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 ${badgeClass}`}
                  >
                    <Icon />
                  </div>

                  <h3 className="mt-4 sm:mt-5 font-display text-sm sm:text-lg lg:text-xl font-bold text-white leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-sm lg:text-[15px] text-white/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
