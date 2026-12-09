import {
  Activity,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserCheck,
  type LucideIcon,
} from 'lucide-react';
import {
  DIFFERENTIALS,
  type DifferentialIconKey,
} from '../../data/differentials';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';

const ICON_MAP: Record<DifferentialIconKey, LucideIcon> = {
  userCheck: UserCheck,
  activity: Activity,
  trendingUp: TrendingUp,
  sparkles: Sparkles,
  heartHandshake: HeartHandshake,
  shieldCheck: ShieldCheck,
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
            const Icon = ICON_MAP[item.icon];
            return (
              <Reveal key={item.id} delay={index * 0.06}>
                <div className="group h-full rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/12 p-4 sm:p-6 lg:p-7 transition-all duration-300 hover:bg-white/[0.09] hover:border-apice-200/35 hover:-translate-y-1">
                  <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-apice-200/15 text-apice-200 border border-apice-200/20 transition-all duration-300 group-hover:bg-apice-200 group-hover:text-apice-950">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>

                  <h3 className="mt-3.5 sm:mt-5 font-display text-sm sm:text-lg lg:text-xl font-bold text-white leading-snug">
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
