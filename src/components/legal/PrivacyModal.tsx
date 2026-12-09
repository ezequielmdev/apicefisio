import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Copyright, Shield, X } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';
import { useLgpd } from '../../context/LgpdContext';

export function PrivacyModal() {
  const { legalModalTab, openLegalModal, closeLegalModal, openPreferences } =
    useLgpd();
  const isOpen = legalModalTab !== null;

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLegalModal();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, closeLegalModal]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeLegalModal}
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
            className="w-full max-w-2xl max-h-[86vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-apice-800/15"
          >
            {/* Cabeçalho */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-apice-800/10">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-apice-50 text-apice-800">
                  {legalModalTab === 'copyright' ? (
                    <Copyright className="w-5 h-5" />
                  ) : (
                    <Shield className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <h2
                    id="privacy-modal-title"
                    className="font-display text-xl font-bold text-ink"
                  >
                    {legalModalTab === 'copyright'
                      ? 'Termos de Uso e Direitos Autorais'
                      : 'Política de Privacidade (LGPD)'}
                  </h2>
                  <p className="text-xs text-muted">{SITE_CONFIG.brandName}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeLegalModal}
                aria-label="Fechar janela"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-ink hover:bg-apice-100 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Abas Privacidade / Direitos Autorais */}
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => openLegalModal('privacy')}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  legalModalTab === 'privacy'
                    ? 'bg-apice-800 text-white'
                    : 'bg-surface text-muted hover:text-ink'
                }`}
              >
                Privacidade & LGPD
              </button>
              <button
                type="button"
                onClick={() => openLegalModal('copyright')}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  legalModalTab === 'copyright'
                    ? 'bg-apice-800 text-white'
                    : 'bg-surface text-muted hover:text-ink'
                }`}
              >
                Termos & Direitos Autorais
              </button>
            </div>

            {legalModalTab === 'privacy' ? (
              <div className="mt-5 space-y-4 text-sm text-muted leading-relaxed">
                <p>
                  A <strong className="text-ink">{SITE_CONFIG.brandName}</strong>{' '}
                  atua como controladora dos dados pessoais eventualmente
                  fornecidos por seus canais oficiais e compromete-se com a
                  transparência e a proteção de dados nos termos da{' '}
                  <strong className="text-ink">
                    Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 —
                    LGPD)
                  </strong>
                  .
                </p>

                <div>
                  <h3 className="font-display text-base font-bold text-ink">
                    1. Finalidade e minimização de dados
                  </h3>
                  <p className="mt-1">
                    Este site possui caráter institucional. Os dados informados no
                    formulário de contato (nome, telefone/WhatsApp, assunto e
                    mensagem) são utilizados exclusivamente para compor sua
                    mensagem de atendimento e direcionar você ao WhatsApp oficial
                    ({SITE_CONFIG.whatsapp.display}), sem armazenamento em banco
                    de dados próprio deste website.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-bold text-ink">
                    2. Base legal e consentimento
                  </h3>
                  <p className="mt-1">
                    O envio de mensagens via formulário ou WhatsApp e o
                    carregamento do mapa interativo incorporado ocorrem mediante o
                    seu consentimento livre e informado (Art. 7º, I da LGPD) ou
                    para procedimentos preliminares relacionados ao atendimento
                    solicitado pelo próprio titular (Art. 7º, V).
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-bold text-ink">
                    3. Cookies e serviços de terceiros
                  </h3>
                  <p className="mt-1">
                    Utilizamos armazenamento local essencial apenas para registrar
                    suas preferências de privacidade. Não utilizamos rastreadores
                    publicitários. O mapa incorporado do Google Maps só é
                    carregado se você autorizar conteúdo de terceiros; ao clicar
                    nos links de WhatsApp ou Google Maps, aplicam-se as políticas
                    de privacidade dessas plataformas.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-bold text-ink">
                    4. Direitos do titular (Art. 18 da LGPD)
                  </h3>
                  <p className="mt-1">
                    Você pode solicitar a qualquer momento confirmação da
                    existência de tratamento, acesso, correção, eliminação ou
                    revogação do consentimento através do nosso canal oficial de
                    atendimento pelo WhatsApp{' '}
                    <strong className="text-ink">
                      {SITE_CONFIG.whatsapp.display}
                    </strong>{' '}
                    ou presencialmente em{' '}
                    <strong className="text-ink">
                      {SITE_CONFIG.address.street}
                    </strong>
                    .
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-5 space-y-4 text-sm text-muted leading-relaxed">
                <p>
                  Todo o conteúdo disponibilizado neste site — incluindo
                  identidade visual, marca, logomarca, textos institucionais,
                  fotografias, layout, organização visual e elementos gráficos —
                  é de propriedade ou uso licenciado pela{' '}
                  <strong className="text-ink">{SITE_CONFIG.brandName}</strong> e
                  está protegido pela{' '}
                  <strong className="text-ink">
                    Lei de Direitos Autorais (Lei nº 9.610/1998)
                  </strong>{' '}
                  e pela Lei da Propriedade Industrial (Lei nº 9.279/1996).
                </p>

                <div>
                  <h3 className="font-display text-base font-bold text-ink">
                    1. Proibição de cópia e plágio
                  </h3>
                  <p className="mt-1">
                    É expressamente proibida a reprodução, cópia total ou parcial,
                    clonagem de layout, uso comercial da marca ou redistribuição
                    de imagens e textos deste site sem autorização prévia e por
                    escrito da {SITE_CONFIG.brandName}.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-base font-bold text-ink">
                    2. Uso informativo
                  </h3>
                  <p className="mt-1">
                    As informações apresentadas têm caráter informativo e
                    institucional, não substituindo avaliação fisioterapêutica ou
                    diagnóstico profissional presencial individualizado.
                  </p>
                </div>
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-apice-800/10 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  closeLegalModal();
                  openPreferences();
                }}
                className="text-xs font-semibold text-apice-700 hover:text-apice-950 underline underline-offset-2 cursor-pointer"
              >
                Gerenciar preferências de privacidade
              </button>
              <button
                type="button"
                onClick={closeLegalModal}
                className="rounded-full bg-apice-800 px-6 py-2.5 text-sm font-semibold text-white hover:bg-apice-950 transition-colors cursor-pointer"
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
