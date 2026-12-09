import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  GraduationCap,
  Info,
  Users,
  X,
} from 'lucide-react';
import { TEAM_MEMBERS, type TeamMember } from '../../data/team';
import { getBookingUrl } from '../../data/siteConfig';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { WhatsAppIcon } from '../icons/WhatsAppIcon';
import { InstagramIcon } from '../icons/SocialIcons';

export function Team() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const hasPlaceholders = TEAM_MEMBERS.some((member) => member.isPlaceholder);

  useEffect(() => {
    if (!selectedMember) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedMember(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedMember]);

  return (
    <section id="corpo-clinico" className="bg-white py-16 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Corpo Clínico"
          title="Profissionais que cuidam do seu movimento."
          description="Conheça a equipe preparada para acolher sua história, avaliar suas necessidades e acompanhar cada etapa da sua evolução com proximidade e rigor técnico."
          align="center"
        />

        {/* Grid 2 colunas compactas ("quadradinhos") no mobile e 3 colunas amplas no desktop */}
        <div className="mt-10 sm:mt-14 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-8">
          {TEAM_MEMBERS.map((member, index) => {
            const bookingUrl = getBookingUrl(member.whatsappMessage);

            return (
              <Reveal key={member.id} delay={index * 0.06}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl sm:rounded-[1.75rem] bg-white border border-apice-800/12 shadow-[0_6px_24px_rgba(17,20,23,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-apice-800/25 hover:shadow-[0_22px_48px_rgba(17,20,23,0.1)]">
                  {/* Foto Profissional (quadrada compacta no mobile, editorial no desktop) */}
                  <div
                    onClick={() => setSelectedMember(member)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedMember(member);
                      }
                    }}
                    aria-label={`Ver detalhes do perfil de ${member.name}`}
                    className={`relative aspect-square md:aspect-[4/4.4] w-full overflow-hidden bg-surface cursor-pointer md:cursor-default ${
                      member.photoFit === 'contain'
                        ? 'flex items-center justify-center p-4 sm:p-6'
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
                      draggable={false}
                      className={`h-full w-full transition-transform duration-700 group-hover:scale-[1.04] ${
                        member.photoFit === 'contain'
                          ? 'object-contain object-center drop-shadow-[0_14px_28px_rgba(17,20,23,0.14)]'
                          : 'object-cover object-top'
                      }`}
                    />
                    {member.photoFit !== 'contain' && (
                      <div
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 md:h-24 bg-gradient-to-t from-apice-950/35 to-transparent"
                        aria-hidden="true"
                      />
                    )}

                    {/* Selo discreto apenas enquanto for conteúdo demonstrativo */}
                    {member.isPlaceholder && (
                      <span className="absolute top-2 left-2 sm:top-4 sm:left-4 inline-flex items-center gap-1 rounded-full bg-white/95 backdrop-blur-sm px-2 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-[11px] font-semibold text-apice-800 shadow-sm border border-apice-800/15">
                        <Users className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                        <span className="hidden sm:inline">
                          Perfil demonstrativo editável
                        </span>
                        <span className="sm:hidden">Modelo</span>
                      </span>
                    )}

                    {/* Instagram opcional */}
                    {member.instagramUrl && (
                      <a
                        href={member.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Instagram de ${member.name}`}
                        className="absolute bottom-2 right-2 sm:bottom-4 sm:right-4 inline-flex items-center gap-1 rounded-full bg-white/92 backdrop-blur-sm px-2.5 py-1 sm:px-3 sm:py-1.5 text-[10px] sm:text-xs font-semibold text-apice-800 shadow-sm hover:bg-apice-800 hover:text-white transition-colors"
                      >
                        <InstagramIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        <span className="hidden sm:inline">Instagram</span>
                      </a>
                    )}
                  </div>

                  {/* Informações Clínicas */}
                  <div className="flex flex-1 flex-col p-3 sm:p-5 md:p-6 lg:p-7">
                    {/* Especialidades */}
                    <div className="flex flex-wrap gap-1 sm:gap-1.5 mb-2 sm:mb-3">
                      {member.specialties.slice(0, 1).map((spec) => (
                        <span
                          key={spec}
                          className="inline-flex items-center rounded-full bg-apice-50 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-[11px] font-semibold text-apice-800 border border-apice-800/10 line-clamp-1"
                        >
                          {spec}
                        </span>
                      ))}
                      {member.specialties.slice(1).map((spec) => (
                        <span
                          key={spec}
                          className="hidden md:inline-flex items-center rounded-full bg-apice-50 px-2.5 py-1 text-[11px] font-semibold text-apice-800 border border-apice-800/10"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>

                    <h3 className="font-display text-sm sm:text-base md:text-xl font-bold text-ink leading-snug">
                      {member.name}
                    </h3>

                    <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-xs md:text-sm font-semibold text-apice-700 line-clamp-2">
                      {member.role}
                    </p>

                    {/* Formação e Registro — compacto no mobile, detalhado no desktop */}
                    <div className="mt-2.5 sm:mt-4 space-y-1.5 sm:space-y-2.5 rounded-xl bg-surface p-2 sm:p-3.5 border border-apice-800/8">
                      <div className="flex items-start gap-1.5 sm:gap-2.5 text-[10px] sm:text-xs text-ink/85">
                        <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-apice-700 shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{member.education}</span>
                      </div>
                      <div className="hidden sm:flex items-start gap-2.5 text-xs text-ink/85">
                        <BadgeCheck className="w-4 h-4 text-apice-700 shrink-0 mt-0.5" />
                        <span className="font-medium">{member.crefito}</span>
                      </div>
                    </div>

                    {/* Biografia completa apenas no tablet/desktop (no mobile abre pelo botão Ver perfil) */}
                    <p className="hidden md:block mt-4 flex-1 text-sm text-muted leading-relaxed">
                      {member.bio}
                    </p>

                    {/* Ações */}
                    <div className="mt-3 sm:mt-5 md:mt-6 pt-3 sm:pt-4 border-t border-apice-800/10 flex flex-col gap-1.5 sm:gap-2 mt-auto">
                      <button
                        type="button"
                        onClick={() => setSelectedMember(member)}
                        className="md:hidden inline-flex w-full items-center justify-center gap-1 rounded-full border border-apice-800/15 bg-surface px-3 py-1.5 text-[11px] font-semibold text-apice-800 hover:bg-apice-100 transition-colors cursor-pointer"
                      >
                        <Info className="w-3 h-3 shrink-0" />
                        <span>Ver perfil</span>
                      </button>

                      <a
                        href={bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-[#1EB858] px-3 py-2 sm:px-5 sm:py-3 text-[11px] sm:text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,211,102,0.24)] transition-all duration-200 hover:bg-[#179E4A] hover:shadow-md"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                        <span className="sm:hidden">Agendar</span>
                        <span className="hidden sm:inline">
                          Agendar avaliação
                        </span>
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
            <div className="mt-8 sm:mt-10 mx-auto max-w-3xl flex items-start gap-3 rounded-2xl bg-apice-50/80 border border-apice-800/15 px-4 py-3.5 sm:px-5 sm:py-4 text-xs sm:text-sm text-ink/85">
              <Award className="w-4 h-4 sm:w-5 sm:h-5 text-apice-800 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong className="font-semibold text-apice-900">
                  Perfis demonstrativos preparados para edição:
                </strong>{' '}
                os cartões identificados como demonstrativos são modelos
                estruturais sem nomes ou registros fictícios. Para adicionar ou
                atualizar os demais profissionais da equipe (fotos, formações e
                CREFITO), basta editar{' '}
                <code className="rounded bg-white px-1.5 py-0.5 text-[11px] sm:text-xs font-semibold text-apice-800 border border-apice-800/15">
                  src/data/team.ts
                </code>
                .
              </p>
            </div>
          </Reveal>
        )}
      </div>

      {/* Modal de Perfil Completo (ideal para visualizar detalhes no mobile) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedMember && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedMember(null)}
                role="dialog"
                aria-modal="true"
                aria-label={`Perfil completo de ${selectedMember.name}`}
                className="fixed inset-0 z-[95] flex items-end sm:items-center justify-center bg-apice-950/80 backdrop-blur-sm p-0 sm:p-4"
              >
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 30 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full sm:max-w-md max-h-[88vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white shadow-2xl border border-apice-800/15"
                >
                  <div className="relative aspect-[4/3.6] w-full overflow-hidden bg-surface">
                    <img
                      src={selectedMember.photo}
                      alt={selectedMember.photoAlt}
                      draggable={false}
                      className="h-full w-full object-cover object-top"
                    />
                    <button
                      type="button"
                      onClick={() => setSelectedMember(null)}
                      aria-label="Fechar perfil"
                      className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-ink shadow-md hover:bg-apice-800 hover:text-white transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {selectedMember.specialties.map((spec) => (
                        <span
                          key={spec}
                          className="inline-flex items-center rounded-full bg-apice-50 px-3 py-1 text-xs font-semibold text-apice-800 border border-apice-800/10"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>

                    <div>
                      <h3 className="font-display text-xl font-bold text-ink">
                        {selectedMember.name}
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-apice-700">
                        {selectedMember.role}
                      </p>
                    </div>

                    <div className="space-y-2 rounded-xl bg-surface p-3.5 border border-apice-800/10">
                      <div className="flex items-start gap-2.5 text-xs text-ink/85">
                        <GraduationCap className="w-4 h-4 text-apice-700 shrink-0 mt-0.5" />
                        <span>{selectedMember.education}</span>
                      </div>
                      <div className="flex items-start gap-2.5 text-xs text-ink/85">
                        <BadgeCheck className="w-4 h-4 text-apice-700 shrink-0 mt-0.5" />
                        <span className="font-medium">
                          {selectedMember.crefito}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-muted leading-relaxed">
                      {selectedMember.bio}
                    </p>

                    <div className="pt-2 flex flex-col gap-2">
                      <a
                        href={getBookingUrl(selectedMember.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1EB858] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(37,211,102,0.28)] hover:bg-[#179E4A] transition-colors"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Agendar avaliação pelo WhatsApp</span>
                      </a>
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
