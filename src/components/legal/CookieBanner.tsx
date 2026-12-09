import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import { useLgpd } from '../../context/LgpdContext';
import { SITE_CONFIG } from '../../data/siteConfig';

export function CookieBanner() {
  const {
    hasDecided,
    externalMediaAllowed,
    preferencesOpen,
    acceptAll,
    acceptEssentialOnly,
    savePreferences,
    openPreferences,
    closePreferences,
    openLegalModal,
  } = useLgpd();

  const [externalToggle, setExternalToggle] = useState(externalMediaAllowed);

  useEffect(() => {
    if (preferencesOpen) {
      setExternalToggle(hasDecided ? externalMediaAllowed : true);
    }
  }, [preferencesOpen, hasDecided, externalMediaAllowed]);

  useEffect(() => {
    if (!preferencesOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePreferences();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [preferencesOpen, closePreferences]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <>
      {/* Banner Discreto LGPD na primeira visita */}
      <AnimatePresence>
        {!hasDecided && !preferencesOpen && (
          <motion.aside
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            role="region"
            aria-label="Aviso de Privacidade e LGPD"
            className="fixed inset-x-3 bottom-[84px] md:bottom-5 md:left-6 md:right-auto md:max-w-lg z-[80]"
          >
            <div className="rounded-2xl bg-white/98 backdrop-blur-lg p-5 shadow-[0_20px_50px_rgba(17,20,23,0.22)] border border-apice-800/15">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-apice-50 text-apice-800 border border-apice-800/10">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-sm sm:text-base font-bold text-ink">
                    Sua privacidade importa (LGPD)
                  </h2>
                  <p className="mt-1 text-xs sm:text-[13px] text-muted leading-relaxed">
                    A <strong className="text-ink">{SITE_CONFIG.brandName}</strong>{' '}
                    utiliza recursos essenciais para o funcionamento do site e
                    conteúdo incorporado (Google Maps) mediante seu consentimento,
                    conforme a Lei nº 13.709/2018.{' '}
                    <button
                      type="button"
                      onClick={() => openLegalModal('privacy')}
                      className="font-semibold text-apice-800 underline underline-offset-2 hover:text-apice-950 cursor-pointer"
                    >
                      Ler Política de Privacidade
                    </button>
                    .
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={acceptAll}
                  className="inline-flex flex-1 sm:flex-none items-center justify-center gap-1.5 rounded-full bg-apice-800 px-4 py-2.5 text-xs font-semibold text-white hover:bg-apice-950 transition-colors cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Aceitar tudo</span>
                </button>

                <button
                  type="button"
                  onClick={acceptEssentialOnly}
                  className="inline-flex flex-1 sm:flex-none items-center justify-center rounded-full border border-apice-800/20 bg-white px-4 py-2.5 text-xs font-semibold text-ink hover:bg-surface transition-colors cursor-pointer"
                >
                  Apenas essenciais
                </button>

                <button
                  type="button"
                  onClick={openPreferences}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full px-3 py-2.5 text-xs font-semibold text-muted hover:text-ink transition-colors cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Preferências</span>
                </button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Modal de Preferências LGPD */}
      <AnimatePresence>
        {preferencesOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePreferences}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lgpd-preferences-title"
            className="fixed inset-0 z-[95] flex items-center justify-center bg-apice-950/80 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-white p-6 sm:p-7 shadow-2xl border border-apice-800/15"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-apice-800/10">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-apice-50 text-apice-800">
                    <SlidersHorizontal className="w-5 h-5" />
                  </div>
                  <div>
                    <h2
                      id="lgpd-preferences-title"
                      className="font-display text-lg font-bold text-ink"
                    >
                      Preferências de Privacidade (LGPD)
                    </h2>
                    <p className="text-xs text-muted">
                      Gerencie como este site utiliza recursos e terceiros
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closePreferences}
                  aria-label="Fechar preferências"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-ink hover:bg-apice-100 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-5 space-y-4">
                {/* Essenciais */}
                <div className="rounded-2xl bg-surface p-4 border border-apice-800/10">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-sm font-bold text-ink">
                      Recursos Essenciais
                    </span>
                    <span className="rounded-full bg-apice-800 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                      Sempre ativo
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-muted leading-relaxed">
                    Necessários para a navegação básica, acessibilidade e
                    armazenamento local da sua própria escolha de consentimento
                    LGPD. Não realizam rastreamento publicitário.
                  </p>
                </div>

                {/* Conteúdo de Terceiros (Google Maps) */}
                <div className="rounded-2xl bg-surface p-4 border border-apice-800/10">
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor="lgpd-external-toggle"
                      className="font-display text-sm font-bold text-ink cursor-pointer"
                    >
                      Mapa Interativo (Google Maps)
                    </label>
                    <button
                      id="lgpd-external-toggle"
                      type="button"
                      role="switch"
                      aria-checked={externalToggle}
                      onClick={() => setExternalToggle((prev) => !prev)}
                      className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                        externalToggle ? 'bg-apice-800' : 'bg-apice-200'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                          externalToggle ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                  <p className="mt-1.5 text-xs text-muted leading-relaxed">
                    Permite exibir o mapa incorporado do Google Maps na seção de
                    Localização. Se desativado, você ainda poderá abrir a rota
                    diretamente pelo botão externo.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-apice-800/10 flex flex-col gap-3.5">
                <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center sm:justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={acceptEssentialOnly}
                    className="rounded-full border border-apice-800/20 bg-white px-5 py-2.5 text-xs font-semibold text-ink hover:bg-surface transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Apenas essenciais
                  </button>
                  <button
                    type="button"
                    onClick={() => savePreferences(externalToggle)}
                    className="rounded-full bg-apice-800 px-5 py-2.5 text-xs font-semibold text-white hover:bg-apice-950 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Salvar preferências
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    closePreferences();
                    openLegalModal('privacy');
                  }}
                  className="text-xs font-semibold text-apice-700 hover:text-apice-950 underline underline-offset-2 text-center sm:text-left self-center sm:self-start cursor-pointer"
                >
                  Ver Política de Privacidade completa
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>,
    document.body
  );
}
