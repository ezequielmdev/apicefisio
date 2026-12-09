import { LayoutGrid, MapPin } from 'lucide-react';
import {
  SITE_CONFIG,
  getBookingUrl,
  getGoogleMapsUrl,
} from '../../data/siteConfig';
import { WhatsAppIcon } from '../icons/WhatsAppIcon';

/**
 * Barra fixa inferior exclusiva para dispositivos móveis (< md),
 * oferecendo acesso imediato na zona do polegar sem sobrepor textos ou botões.
 */
export function MobileQuickBar() {
  const bookingUrl = getBookingUrl(SITE_CONFIG.whatsappMessages.floating);
  const mapsUrl = getGoogleMapsUrl();

  return (
    <nav
      aria-label="Ações rápidas mobile"
      className="md:hidden fixed inset-x-0 bottom-0 z-50 border-t border-apice-800/12 bg-white/95 backdrop-blur-lg shadow-[0_-8px_28px_rgba(17,20,23,0.08)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-12 items-center gap-2 px-3 py-2.5">
        <a
          href="#especialidades"
          className="col-span-3 flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-semibold text-ink/80 active:bg-surface"
        >
          <LayoutGrid className="w-4 h-4 text-apice-700" />
          <span>Serviços</span>
        </a>

        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-3 flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-semibold text-ink/80 active:bg-surface"
        >
          <MapPin className="w-4 h-4 text-apice-700" />
          <span>Rota</span>
        </a>

        <a
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-6 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-xs font-bold text-white shadow-[0_6px_18px_rgba(37,211,102,0.34)] active:scale-[0.98] transition-transform"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>Agendar WhatsApp</span>
        </a>
      </div>
    </nav>
  );
}
