import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Shield, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          className="fixed inset-0 z-[95] flex items-center justify-center bg-apice-950/85 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-apice-800/15"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-apice-800/10">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-apice-50 text-apice-800">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h2
                    id="privacy-modal-title"
                    className="font-display text-xl font-bold text-ink"
                  >
                    Política de Privacidade
                  </h2>
                  <p className="text-xs text-muted">{SITE_CONFIG.brandName}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar Política de Privacidade"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-ink hover:bg-apice-50 hover:text-apice-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm text-muted leading-relaxed">
              <p>
                A <strong className="text-ink">{SITE_CONFIG.brandName}</strong>{' '}
                respeita a sua privacidade e trata seus dados pessoais em
                conformidade com a Lei Geral de Proteção de Dados (Lei nº
                13.709/2018 — LGPD).
              </p>

              <div>
                <h3 className="font-display text-base font-bold text-ink">
                  1. Coleta e uso de informações
                </h3>
                <p className="mt-1">
                  Este site tem caráter institucional. As informações preenchidas
                  no formulário de contato são utilizadas exclusivamente para
                  montar sua mensagem inicial de atendimento e direcionar você ao
                  nosso canal oficial de WhatsApp ({SITE_CONFIG.whatsapp.display}),
                  sem armazenamento em banco de dados próprio deste site.
                </p>
              </div>

              <div>
                <h3 className="font-display text-base font-bold text-ink">
                  2. Serviços de terceiros
                </h3>
                <p className="mt-1">
                  Ao clicar nos botões de WhatsApp ou interagir com o mapa
                  incorporado do Google Maps, você acessa plataformas de terceiros
                  sujeitas às suas respectivas políticas de privacidade.
                </p>
              </div>

              <div>
                <h3 className="font-display text-base font-bold text-ink">
                  3. Seus direitos e contato
                </h3>
                <p className="mt-1">
                  Para dúvidas sobre privacidade ou solicitações relacionadas aos
                  seus dados pessoais, entre em contato diretamente pelo nosso
                  WhatsApp oficial {SITE_CONFIG.whatsapp.display} ou visite-nos em{' '}
                  {SITE_CONFIG.address.street}.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-apice-800/10 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-apice-800 px-6 py-2.5 text-sm font-semibold text-white hover:bg-apice-900 transition-colors cursor-pointer"
              >
                Entendi
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
