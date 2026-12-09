import { CalendarCheck2, Sparkles } from 'lucide-react';
import { SITE_CONFIG, getBookingUrl } from '../../data/siteConfig';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { WhatsAppIcon } from '../icons/WhatsAppIcon';

const STEPS = [
  {
    number: '01',
    icon: WhatsAppIcon,
    isWhatsApp: true,
    title: 'Entre em contato pelo WhatsApp',
    description:
      'Clique no botão abaixo para iniciar uma conversa direta com a Ápice — sem cadastros longos ou burocracia.',
  },
  {
    number: '02',
    icon: CalendarCheck2,
    isWhatsApp: false,
    title: 'Converse com nossa equipe e solicite um horário',
    description:
      'Nossa equipe entende sua necessidade inicial e apresenta as opções de horários disponíveis para você.',
  },
  {
    number: '03',
    icon: Sparkles,
    isWhatsApp: false,
    title: 'Agende sua avaliação e conheça a Ápice',
    description:
      'Venha conhecer nosso espaço na Rua Dom Pedro II, 891 e dê o primeiro passo para cuidar do seu movimento.',
  },
];

export function Scheduling() {
  const bookingUrl = getBookingUrl(SITE_CONFIG.whatsappMessages.scheduling);

  return (
    <section
      id="agendamento"
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-45"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Como Funciona o Agendamento"
          title="Começar seu atendimento é simples e direto."
          description="Em três passos rápidos pelo WhatsApp, você conversa com nossa equipe e agenda sua avaliação na Ápice."
          align="center"
        />

        {/* Três Etapas */}
        <div className="relative mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Linha conectora desktop */}
          <div
            className="hidden md:block absolute top-14 left-[16%] right-[16%] h-px bg-gradient-to-r from-apice-800/15 via-apice-800/35 to-apice-800/15"
            aria-hidden="true"
          />

          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.number} delay={index * 0.1}>
                <div className="relative flex h-full flex-col items-center text-center rounded-[1.75rem] bg-white p-7 sm:p-8 border border-apice-800/12 shadow-[0_10px_30px_rgba(17,20,23,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-apice-800/25 hover:shadow-[0_18px_40px_rgba(17,20,23,0.08)]">
                  <div
                    className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl text-white ${
                      step.isWhatsApp
                        ? 'bg-[#25D366] shadow-[0_10px_24px_rgba(37,211,102,0.34)]'
                        : 'bg-apice-800 shadow-[0_10px_24px_rgba(17,20,23,0.25)]'
                    }`}
                  >
                    <Icon className="w-7 h-7" />
                    <span className="absolute -top-2.5 -right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-apice-100 text-xs font-extrabold text-apice-900 border-2 border-white">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-ink leading-snug">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-[15px] text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Bloco CTA Principal */}
        <Reveal delay={0.2}>
          <div className="mt-12 rounded-[2rem] bg-apice-50 border border-apice-800/15 p-7 sm:p-10 text-center">
            <p className="text-sm sm:text-base font-medium text-apice-900 max-w-xl mx-auto">
              Pronto(a) para dar o próximo passo na sua saúde e qualidade de vida?
              Fale agora com nossa equipe pelo WhatsApp.
            </p>

            <div className="mt-6 flex justify-center">
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#1EB858] px-8 sm:px-10 py-4 sm:py-4.5 text-sm sm:text-base font-bold uppercase tracking-wide text-white shadow-[0_14px_34px_rgba(37,211,102,0.32)] transition-all duration-200 hover:bg-[#179E4A] hover:-translate-y-0.5 hover:shadow-[0_20px_42px_rgba(37,211,102,0.4)]"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>QUERO AGENDAR MINHA AVALIAÇÃO</span>
              </a>
            </div>

            <p className="mt-4 text-xs text-muted">
              Atendimento direto pelo WhatsApp oficial: {SITE_CONFIG.whatsapp.display}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
