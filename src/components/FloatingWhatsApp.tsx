import { SITE_CONFIG, getWhatsAppUrl } from '../data/siteConfig';
import { WhatsAppIcon } from './icons/WhatsAppIcon';

export function FloatingWhatsApp() {
  const url = getWhatsAppUrl(SITE_CONFIG.whatsappMessages.floating);

  return (
    <div className="group fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-3">
      {/* Tooltip discreta exibida ao passar o mouse no desktop (não obstrui conteúdo) */}
      <span
        aria-hidden="true"
        className="pointer-events-none hidden md:inline-flex items-center rounded-full bg-white/95 backdrop-blur-md px-4 py-2 text-xs font-semibold text-apice-900 shadow-[0_10px_28px_rgba(26,31,22,0.14)] border border-apice-800/12 opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0"
      >
        Agende pelo WhatsApp
      </span>

      {/* Botão Circular Oficial */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Conversar no WhatsApp da ${SITE_CONFIG.brandName}`}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_rgba(37,211,102,0.42)] transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
      >
        <span
          className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366] animate-whatsapp-pulse"
          aria-hidden="true"
        />
        <WhatsAppIcon className="relative z-10 w-7 h-7" />
      </a>
    </div>
  );
}
