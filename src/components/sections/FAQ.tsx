import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, MessageCircleQuestion } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/faq';
import { SITE_CONFIG, getWhatsAppUrl } from '../../data/siteConfig';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { WhatsAppIcon } from '../icons/WhatsAppIcon';

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-surface py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Coluna Esquerda */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeader
              eyebrow="Perguntas Frequentes"
              title="Dúvidas comuns sobre o atendimento."
              description="Reunimos respostas diretas para ajudar você antes do seu primeiro contato com a Ápice."
            />

            <Reveal delay={0.12}>
              <div className="mt-8 rounded-2xl bg-white p-6 border border-apice-800/10 shadow-[0_8px_28px_rgba(17,20,23,0.04)]">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-apice-50 text-apice-800">
                    <MessageCircleQuestion className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-ink">
                      Sua dúvida não está aqui?
                    </h3>
                    <p className="text-xs text-muted">
                      Nossa equipe responde diretamente pelo WhatsApp.
                    </p>
                  </div>
                </div>

                <a
                  href={getWhatsAppUrl(SITE_CONFIG.whatsappMessages.contact)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1EB858] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,211,102,0.26)] hover:bg-[#179E4A] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Perguntar pelo WhatsApp</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Coluna Direita — Acordeão */}
          <div className="lg:col-span-7 space-y-3.5">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openId === item.id;
              return (
                <Reveal key={item.id} delay={index * 0.05}>
                  <div
                    className={`overflow-hidden rounded-2xl bg-white border transition-all duration-200 ${
                      isOpen
                        ? 'border-apice-800/30 shadow-[0_12px_30px_rgba(17,20,23,0.07)]'
                        : 'border-apice-800/10 hover:border-apice-800/20'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      id={`faq-trigger-${item.id}`}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 sm:px-6 text-left cursor-pointer"
                    >
                      <span className="font-display text-base sm:text-lg font-semibold text-ink">
                        {item.question}
                      </span>
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                          isOpen
                            ? 'bg-apice-800 text-white rotate-180'
                            : 'bg-apice-50 text-apice-800'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${item.id}`}
                          role="region"
                          aria-labelledby={`faq-trigger-${item.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.28,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0 text-sm sm:text-[15px] text-muted leading-relaxed border-t border-apice-800/8">
                            <p className="pt-4">{item.answer}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
