import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  NAV_ITEMS,
  SITE_CONFIG,
  getBookingUrl,
} from '../../data/siteConfig';
import { WhatsAppIcon } from '../icons/WhatsAppIcon';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#inicio');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);

      const scrollPosition = window.scrollY + 130;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const id = NAV_ITEMS[i].href.replace('#', '');
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveHref(NAV_ITEMS[i].href);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const bookingUrl = getBookingUrl(SITE_CONFIG.whatsappMessages.header);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgba(17,20,23,0.06)] border-b border-apice-800/8 py-2.5'
          : 'bg-white/85 backdrop-blur-sm border-b border-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Logo Oficial — sem alterações ao desenho original */}
          <a
            href="#inicio"
            aria-label={`${SITE_CONFIG.brandName} — Ir para o início`}
            className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-apice-800 rounded-md"
          >
            <img
              src={SITE_CONFIG.logos.primary}
              alt={SITE_CONFIG.brandName}
              className={`w-auto transition-all duration-300 ${
                isScrolled ? 'h-9 sm:h-10' : 'h-10 sm:h-11'
              }`}
            />
          </a>

          {/* Navegação Desktop */}
          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-1 xl:gap-2"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                    isActive
                      ? 'text-apice-800 bg-apice-50'
                      : 'text-ink/80 hover:text-apice-800 hover:bg-apice-50/60'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* CTA Desktop + Botão Menu Mobile */}
          <div className="flex items-center gap-3">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#1EB858] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(37,211,102,0.3)] transition-all duration-200 hover:bg-[#179E4A] hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(37,211,102,0.38)] active:translate-y-0"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Agende sua avaliação</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-apice-800/15 bg-white text-apice-800 hover:bg-apice-50 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Menu Mobile */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-white border-t border-apice-800/10 shadow-xl"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-2">
              <nav aria-label="Navegação mobile" className="flex flex-col space-y-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeHref === item.href;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-apice-50 text-apice-800 font-semibold'
                          : 'text-ink/85 hover:bg-surface hover:text-apice-800'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-4 h-4 opacity-50" />
                    </a>
                  );
                })}
              </nav>

              <div className="pt-4 mt-3 border-t border-apice-800/10 space-y-3">
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2.5 w-full rounded-full bg-[#1EB858] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(37,211,102,0.28)] hover:bg-[#179E4A] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Agende sua avaliação</span>
                </a>
                <p className="text-center text-xs text-muted">
                  {SITE_CONFIG.address.street} • WhatsApp {SITE_CONFIG.whatsapp.display}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
