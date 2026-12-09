import { useState } from 'react';
import { MapPin, Phone } from 'lucide-react';
import {
  NAV_ITEMS,
  SITE_CONFIG,
  getGoogleMapsUrl,
  getWhatsAppUrl,
} from '../data/siteConfig';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
} from './icons/SocialIcons';
import { PrivacyModal } from './PrivacyModal';

const SOCIAL_ICONS = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  linkedin: LinkedInIcon,
} as const;

export function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="bg-apice-950 text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 sm:pt-20 sm:pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Marca e Descrição */}
            <div className="lg:col-span-4 space-y-5">
              <a
                href="#inicio"
                aria-label={`${SITE_CONFIG.brandName} — Voltar ao início`}
                className="inline-block"
              >
                <img
                  src={SITE_CONFIG.logos.white}
                  alt={SITE_CONFIG.brandName}
                  className="h-11 w-auto"
                />
              </a>

              <p className="text-sm text-white/70 leading-relaxed max-w-sm">
                {SITE_CONFIG.tagline} Cuidamos do seu movimento com atenção
                individualizada, conhecimento e foco na sua evolução.
              </p>

              <a
                href={getWhatsAppUrl(SITE_CONFIG.whatsappMessages.hero)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-2.5 text-xs font-semibold text-white hover:bg-apice-700 hover:border-apice-600 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Agendar avaliação pelo WhatsApp</span>
              </a>
            </div>

            {/* Links de Navegação */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-apice-200">
                Navegação
              </h3>
              <ul className="mt-5 space-y-3">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-sm text-white/75 hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#faq"
                    className="text-sm text-white/75 hover:text-white transition-colors"
                  >
                    Perguntas frequentes
                  </a>
                </li>
              </ul>
            </div>

            {/* Contato & Endereço */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-apice-200">
                Contato
              </h3>
              <ul className="mt-5 space-y-4 text-sm text-white/75">
                <li>
                  <a
                    href={getGoogleMapsUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2.5 hover:text-white transition-colors"
                  >
                    <MapPin className="w-4 h-4 text-apice-200 shrink-0 mt-0.5" />
                    <span>
                      {SITE_CONFIG.address.street}
                      {SITE_CONFIG.address.complement
                        ? `, ${SITE_CONFIG.address.complement}`
                        : ''}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={getWhatsAppUrl(SITE_CONFIG.whatsappMessages.contact)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 text-apice-200 shrink-0" />
                    <span>{SITE_CONFIG.whatsapp.display}</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Redes Sociais (preparadas para inserção) */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-apice-200">
                Redes Sociais
              </h3>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {SITE_CONFIG.social.map((network) => {
                  const Icon =
                    SOCIAL_ICONS[network.id as keyof typeof SOCIAL_ICONS];
                  const hasUrl = Boolean(network.url.trim());

                  if (hasUrl) {
                    return (
                      <a
                        key={network.id}
                        href={network.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={network.label}
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 border border-white/15 text-white hover:bg-apice-700 hover:border-apice-500 transition-colors"
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    );
                  }

                  return (
                    <span
                      key={network.id}
                      title={`${network.label} — link pronto para configuração em src/data/siteConfig.ts`}
                      aria-label={`${network.label} (em breve)`}
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.05] border border-white/10 text-white/45 cursor-default"
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                  );
                })}
              </div>
              <p className="mt-3 text-xs text-white/45 leading-relaxed">
                Canais sociais prontos para vinculação dos perfis oficiais.
              </p>
            </div>
          </div>

          {/* Barra Inferior */}
          <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
            <p>
              © {currentYear} {SITE_CONFIG.brandName}. Todos os direitos
              reservados.
            </p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="hover:text-white transition-colors underline-offset-4 hover:underline cursor-pointer"
              >
                Política de Privacidade
              </button>
              <a href="#inicio" className="hover:text-white transition-colors">
                Voltar ao topo
              </a>
            </div>
          </div>
        </div>
      </footer>

      <PrivacyModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />
    </>
  );
}
