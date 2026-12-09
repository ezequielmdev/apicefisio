import {
  Award,
  BadgeCheck,
  GraduationCap,
  Users,
} from 'lucide-react';
import { TEAM_MEMBERS } from '../../data/team';
import { getBookingUrl } from '../../data/siteConfig';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { WhatsAppIcon } from '../icons/WhatsAppIcon';
import { InstagramIcon } from '../icons/SocialIcons';

export function Team() {
  const hasPlaceholders = TEAM_MEMBERS.some((member) => member.isPlaceholder);

  return (
    <section id="corpo-clinico" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Corpo Clínico"
          title="Profissionais que cuidam do seu movimento."
          description="Conheça a equipe preparada para acolher sua história, avaliar suas necessidades e acompanhar cada etapa da sua evolução com proximidade e rigor técnico."
          align="center"
        />

        {/* Grid de Cards Individuais (inspiração ProTrauma + ficha clínica completa) */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {TEAM_MEMBERS.map((member, index) => {
            const bookingUrl = getBookingUrl(member.whatsappMessage);

            return (
              <Reveal key={member.id} delay={index * 0.08}>
                <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white border border-apice-800/12 shadow-[0_10px_34px_rgba(17,20,23,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-apice-800/25 hover:shadow-[0_22px_48px_rgba(17,20,23,0.1)]">
                  {/* Foto Profissional em Destaque */}
                  <div
                    className={`relative aspect-[4/4.4] w-full overflow-hidden bg-surface ${
                      member.photoFit === 'contain'
                        ? 'flex items-center justify-center p-6 sm:p-7'
                        : ''
                    }`}
                    style={
                      member.photoBg
                        ? { backgroundColor: member.photoBg }
                        : undefined
                    }
                  >
                    <img
                      src={member.photo}
                      alt={member.photoAlt}
                      loading="lazy"
                      className={`h-full w-full transition-transform duration-700 group-hover:scale-[1.04] ${
                        member.photoFit === 'contain'
                          ? 'object-contain object-center drop-shadow-[0_14px_28px_rgba(17,20,23,0.14)]'
                          : 'object-cover object-top'
                      }`}
                    />
                    {member.photoFit !== 'contain' && (
                      <div
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-apice-950/35 to-transparent"
                        aria-hidden="true"
                      />
                    )}

                    {/* Selo discreto apenas enquanto for conteúdo demonstrativo */}
                    {member.isPlaceholder && (
                      <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold text-apice-800 shadow-sm border border-apice-800/15">
                        <Users className="w-3.5 h-3.5" />
                        <span>Perfil demonstrativo editável</span>
                      </span>
                    )}

                    {/* Instagram opcional (padrão ProTrauma) */}
                    {member.instagramUrl && (
                      <a
                        href={member.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Instagram de ${member.name}`}
                        className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/92 backdrop-blur-sm px-3 py-1.5 text-xs font-semibold text-apice-800 shadow-sm hover:bg-apice-800 hover:text-white transition-colors"
                      >
                        <InstagramIcon className="w-3.5 h-3.5" />
                        <span>Instagram</span>
                      </a>
                    )}
                  </div>

                  {/* Informações Clínicas */}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    {/* Especialidades em destaque */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {member.specialties.map((spec) => (
                        <span
                          key={spec}
                          className="inline-flex items-center rounded-full bg-apice-50 px-2.5 py-1 text-[11px] font-semibold text-apice-800 border border-apice-800/10"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>

                    <h3 className="font-display text-xl font-bold text-ink leading-snug">
                      {member.name}
                    </h3>

                    <p className="mt-1 text-sm font-semibold text-apice-700">
                      {member.role}
                    </p>

                    {/* Formação e Registro Profissional */}
                    <div className="mt-4 space-y-2.5 rounded-xl bg-surface p-3.5 border border-apice-800/8">
                      <div className="flex items-start gap-2.5 text-xs text-ink/85">
                        <GraduationCap className="w-4 h-4 text-apice-700 shrink-0 mt-0.5" />
                        <span>{member.education}</span>
                      </div>
                      <div className="flex items-start gap-2.5 text-xs text-ink/85">
                        <BadgeCheck className="w-4 h-4 text-apice-700 shrink-0 mt-0.5" />
                        <span className="font-medium">{member.crefito}</span>
                      </div>
                    </div>

                    {/* Biografia */}
                    <p className="mt-4 flex-1 text-sm text-muted leading-relaxed">
                      {member.bio}
                    </p>

                    {/* Ação de Agendamento */}
                    <div className="mt-6 pt-4 border-t border-apice-800/10">
                      <a
                        href={bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-apice-800 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-apice-900 hover:shadow-md"
                      >
                        <WhatsAppIcon className="w-4 h-4 shrink-0" />
                        <span>Agendar avaliação</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Aviso claro de edição quando placeholders estão ativos */}
        {hasPlaceholders && (
          <Reveal delay={0.15}>
            <div className="mt-10 mx-auto max-w-3xl flex items-start gap-3.5 rounded-2xl bg-apice-50/80 border border-apice-800/15 px-5 py-4 text-sm text-ink/85">
              <Award className="w-5 h-5 text-apice-800 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong className="font-semibold text-apice-900">
                  Perfis demonstrativos preparados para edição:
                </strong>{' '}
                os cartões identificados como demonstrativos são modelos
                estruturais sem nomes ou registros fictícios. Para adicionar ou
                atualizar os demais profissionais da equipe (fotos, formações e
                CREFITO), basta editar{' '}
                <code className="rounded bg-white px-1.5 py-0.5 text-xs font-semibold text-apice-800 border border-apice-800/15">
                  src/data/team.ts
                </code>{' '}
                — novos profissionais podem ser adicionados facilmente à lista.
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
