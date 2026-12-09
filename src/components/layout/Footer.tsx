import { useState } from 'react';
import { MapPin, ShieldCheck } from 'lucide-react';
import {
  NAV_ITEMS,
  SITE_CONFIG,
  getGoogleMapsUrl,
  getWhatsAppUrl,
} from '../../data/siteConfig';
import { useLgpd } from '../../context/LgpdContext';
import { WhatsAppIcon } from '../icons/WhatsAppIcon';
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
} from '../icons/SocialIcons';

const SOCIAL_ICONS = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  linkedin: LinkedInIcon,
} as const;

const SOCIAL_BRAND_STYLES = {
  instagram:
    'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-[0_6px_16px_rgba(221,42,123,0.32)]',
  facebook:
    'bg-[#1877F2] text-white shadow-[0_6px_16px_rgba(24,119,242,0.32)]',
  linkedin:
    'bg-[#0A66C2] text-white shadow-[0_6px_16px_rgba(10,102,194,0.32)]',
} as const;

export function Footer() {
  const { openLegalModal, openPreferences } = useLgpd();
  const [pendingNetwork, setPendingNetwork] = useState<string | null>(null);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-apice-950 text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-28 md:pt-20 md:pb-16">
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
                draggable={false}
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
              className="inline-flex items-center gap-2 rounded-full bg-[#1EB858] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(37,211,102,0.26)] hover:bg-[#179E4A] transition-colors"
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
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                  <span>{SITE_CONFIG.whatsapp.display}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Redes Sociais */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-apice-200">
              Redes Sociais
            </h3>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {SITE_CONFIG.social.map((network) => {
                const key = network.id as keyof typeof SOCIAL_ICONS;
                const Icon = SOCIAL_ICONS[key];
                const brandStyle = SOCIAL_BRAND_STYLES[key];
                const hasUrl = Boolean(network.url.trim());

                if (hasUrl) {
                  return (
                    <a
                      key={network.id}
                      href={network.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={network.label}
                      className={`flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-200 hover:scale-105 ${brandStyle}`}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                }

                return (
                  <button
                    key={network.id}
                    type="button"
                    onClick={() =>
                      setPendingNetwork((prev) =>
                        prev === network.label ? null : network.label
                      )
                    }
                    title={`Abrir ${network.label}`}
                    aria-label={`${network.label} — perfil oficial em configuração`}
                    className={`flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${brandStyle}`}
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                );
              })}
            </div>
            {pendingNetwork ? (
              <p
                role="status"
                className="mt-3 rounded-xl bg-white/[0.08] border border-white/15 px-3 py-2 text-xs text-white/85 leading-relaxed"
              >
                O perfil oficial do <strong>{pendingNetwork}</strong> ainda está
                sendo vinculado. Enquanto isso, fale conosco pelo{' '}
                <a
                  href={getWhatsAppUrl(SITE_CONFIG.whatsappMessages.contact)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#25D366] underline underline-offset-2"
                >
                  WhatsApp
                </a>
                .
              </p>
            ) : (
              <p className="mt-3 text-xs text-white/55 leading-relaxed">
                Clique nos canais acima ou fale direto pelo WhatsApp.
              </p>
            )}
          </div>
        </div>

        {/* Barra Inferior Legal & LGPD */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <div className="flex items-center gap-2 text-center lg:text-left">
            <ShieldCheck className="w-4 h-4 text-apice-200 shrink-0 hidden sm:inline" />
            <p>
              © {currentYear} {SITE_CONFIG.brandName}. Todos os direitos
              reservados — Conteúdo protegido pela Lei nº 9.610/1998.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => openLegalModal('privacy')}
              className="hover:text-white transition-colors underline-offset-4 hover:underline cursor-pointer"
            >
              Política de Privacidade (LGPD)
            </button>
            <button
              type="button"
              onClick={openPreferences}
              className="hover:text-white transition-colors underline-offset-4 hover:underline cursor-pointer"
            >
              Preferências de Cookies
            </button>
            <button
              type="button"
              onClick={() => openLegalModal('copyright')}
              className="hover:text-white transition-colors underline-offset-4 hover:underline cursor-pointer"
            >
              Direitos Autorais
            </button>
            <a href="#inicio" className="hover:text-white transition-colors">
              Voltar ao topo
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
