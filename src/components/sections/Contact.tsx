import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import {
  SITE_CONFIG,
  getGoogleMapsEmbedUrl,
  getGoogleMapsUrl,
  getWhatsAppUrl,
} from '../../data/siteConfig';
import { useLgpd } from '../../context/LgpdContext';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../ui/Reveal';
import { WhatsAppIcon } from '../icons/WhatsAppIcon';

const INTEREST_OPTIONS = [
  'Agendar avaliação inicial',
  'Fisioterapia Funcional',
  'Treinamento Funcional',
  'Reabilitação Física',
  'Laser de Recuperação Celular',
  'Eletroterapia — TENS e FES',
  'Informações gerais',
];

function formatBrazilPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function isValidBrazilPhone(formatted: string): boolean {
  const digits = formatted.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 11) return false;
  const ddd = Number(digits.slice(0, 2));
  if (ddd < 11 || ddd > 99) return false;
  if (digits.length === 11 && digits[2] !== '9') return false;
  return true;
}

export function Contact() {
  const { externalMediaAllowed, savePreferences, openLegalModal } = useLgpd();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [interest, setInterest] = useState(INTEREST_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [lgpdAccepted, setLgpdAccepted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handlePhoneChange = (value: string) => {
    const formatted = formatBrazilPhone(value);
    setPhone(formatted);
    if (phoneError) setPhoneError('');
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!lgpdAccepted) return;

    if (!isValidBrazilPhone(phone)) {
      setPhoneError(
        'Digite um número válido com DDD no padrão (51) 99999-9999.'
      );
      return;
    }

    const lines = [
      'Olá! Encontrei o site da Ápice Fisioterapia Funcional e gostaria de conversar:',
      '',
      `*Nome:* ${name.trim()}`,
      `*Telefone/WhatsApp:* ${phone}`,
      `*Assunto:* ${interest}`,
      message.trim() ? `*Mensagem:* ${message.trim()}` : '',
    ].filter(
      (line, index, arr) =>
        line !== '' || (index > 0 && arr[index - 1] !== '')
    );

    const url = getWhatsAppUrl(lines.join('\n'));
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const mapsUrl = getGoogleMapsUrl();
  const mapsEmbedUrl = getGoogleMapsEmbedUrl();
  const whatsappContactUrl = getWhatsAppUrl(
    SITE_CONFIG.whatsappMessages.contact
  );

  return (
    <section id="contato" className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Localização e Contato"
          title="Estamos prontos para receber você."
          description="Entre em contato pelo WhatsApp, envie sua mensagem pelo formulário ou veja como chegar à Ápice Fisioterapia Funcional."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Coluna Esquerda: Informações Oficiais + Mapa */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <Reveal>
              <div className="rounded-[1.75rem] bg-surface p-6 sm:p-8 border border-apice-800/10 space-y-6">
                {/* Endereço */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-apice-800 text-white">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-apice-700">
                      Endereço
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-ink">
                      {SITE_CONFIG.address.street}
                    </p>
                    {SITE_CONFIG.address.complement && (
                      <p className="text-sm text-muted">
                        {SITE_CONFIG.address.complement}
                      </p>
                    )}
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-white shadow-[0_8px_20px_rgba(37,211,102,0.28)]">
                    <WhatsAppIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-apice-700">
                      WhatsApp Oficial
                    </p>
                    <a
                      href={whatsappContactUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block font-display text-lg font-bold text-ink hover:text-apice-800 transition-colors"
                    >
                      {SITE_CONFIG.whatsapp.display}
                    </a>
                    <p className="text-sm text-muted">
                      Agendamentos e informações direto com nossa equipe.
                    </p>
                  </div>
                </div>

                {/* Horários */}
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-apice-50 text-apice-800 border border-apice-800/15">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-apice-700">
                      Atendimento
                    </p>
                    {SITE_CONFIG.businessHours.confirmed &&
                    SITE_CONFIG.businessHours.schedule.length > 0 ? (
                      <ul className="mt-1 space-y-1 text-sm text-ink">
                        {SITE_CONFIG.businessHours.schedule.map((row) => (
                          <li key={row.days}>
                            <strong className="font-semibold">
                              {row.days}:
                            </strong>{' '}
                            {row.hours}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-1 text-sm text-muted leading-relaxed">
                        {SITE_CONFIG.businessHours.note}
                      </p>
                    )}
                  </div>
                </div>

                {/* Botões rápidos */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappContactUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1EB858] px-5 py-3.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,211,102,0.28)] hover:bg-[#179E4A] transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Conversar pelo WhatsApp</span>
                  </a>

                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-apice-800/20 bg-white px-5 py-3.5 text-sm font-semibold text-apice-800 hover:bg-apice-50 transition-colors"
                  >
                    <span>Abrir no Google Maps</span>
                    <ExternalLink className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Mapa Interativo Google Maps (respeita preferência LGPD) */}
            <Reveal delay={0.1}>
              <div className="relative z-0 isolate overflow-hidden rounded-[1.75rem] border border-apice-800/12 bg-surface shadow-[0_10px_30px_rgba(17,20,23,0.05)]">
                <div className="flex items-center justify-between gap-3 px-5 py-3 bg-white border-b border-apice-800/10">
                  <div className="flex items-center gap-2 text-xs font-semibold text-apice-800">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{SITE_CONFIG.address.street}</span>
                  </div>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-apice-700 hover:text-apice-900 transition-colors"
                  >
                    <span>Ver rota</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                {externalMediaAllowed ? (
                  <iframe
                    title={`Mapa de localização — ${SITE_CONFIG.brandName}, ${SITE_CONFIG.address.street}`}
                    src={mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="block h-[270px] sm:h-[290px] w-full border-0 bg-apice-50"
                  />
                ) : (
                  <div className="flex h-[270px] sm:h-[290px] flex-col items-center justify-center gap-3 p-6 text-center bg-surface">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-apice-800 shadow-sm border border-apice-800/10">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div className="max-w-sm">
                      <p className="font-display text-sm font-bold text-ink">
                        Mapa interativo protegido pela LGPD
                      </p>
                      <p className="mt-1 text-xs text-muted leading-relaxed">
                        Para carregar o mapa incorporado do Google Maps, autorize
                        conteúdo de terceiros ou abra a localização diretamente
                        no botão acima.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => savePreferences(true)}
                      className="rounded-full bg-apice-800 px-5 py-2.5 text-xs font-semibold text-white hover:bg-apice-950 transition-colors cursor-pointer"
                    >
                      Autorizar e carregar mapa
                    </button>
                  </div>
                )}
              </div>
            </Reveal>
          </div>

          {/* Coluna Direita: Formulário de Contato Integrado ao WhatsApp */}
          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="h-full rounded-[1.75rem] bg-white p-6 sm:p-8 lg:p-10 border border-apice-800/12 shadow-[0_16px_44px_rgba(17,20,23,0.06)]">
              <h3 className="font-display text-2xl font-bold text-ink">
                Envie uma mensagem
              </h3>
              <p className="mt-2 text-sm sm:text-base text-muted leading-relaxed">
                Preencha os campos abaixo e sua mensagem será enviada diretamente
                para o WhatsApp oficial da Ápice, agilizando o seu atendimento.
              </p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-ink mb-2"
                  >
                    Nome completo *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={80}
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="Como podemos chamar você?"
                    className="w-full rounded-xl border border-apice-800/15 bg-surface/60 px-4 py-3.5 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-apice-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-apice-800/15"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-ink mb-2"
                    >
                      Telefone / WhatsApp *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      required
                      maxLength={15}
                      value={phone}
                      onChange={(e) => handlePhoneChange(e.target.value)}
                      placeholder="(51) 99999-9999"
                      aria-invalid={Boolean(phoneError)}
                      aria-describedby={phoneError ? 'contact-phone-error' : undefined}
                      className={`w-full rounded-xl border bg-surface/60 px-4 py-3.5 text-sm text-ink placeholder:text-muted/70 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                        phoneError
                          ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                          : 'border-apice-800/15 focus:border-apice-800 focus:ring-apice-800/15'
                      }`}
                    />
                    {phoneError && (
                      <p
                        id="contact-phone-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-rose-600"
                      >
                        {phoneError}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-interest"
                      className="block text-sm font-semibold text-ink mb-2"
                    >
                      Assunto
                    </label>
                    <select
                      id="contact-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full rounded-xl border border-apice-800/15 bg-surface/60 px-4 py-3.5 text-sm text-ink transition-colors focus:border-apice-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-apice-800/15"
                    >
                      {INTEREST_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-ink mb-2"
                  >
                    Mensagem (opcional)
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    maxLength={500}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="Conte brevemente seu objetivo ou dúvida..."
                    className="w-full resize-none rounded-xl border border-apice-800/15 bg-surface/60 px-4 py-3.5 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-apice-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-apice-800/15"
                  />
                </div>

                {/* Consentimento explícito LGPD */}
                <label className="flex items-start gap-3 rounded-xl bg-surface/80 p-3.5 border border-apice-800/10 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={lgpdAccepted}
                    onChange={(e) => setLgpdAccepted(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-apice-800/30 text-apice-800 focus:ring-apice-800"
                  />
                  <span className="text-xs text-muted leading-relaxed">
                    Concordo com o envio destes dados para atendimento via
                    WhatsApp, de acordo com a{' '}
                    <button
                      type="button"
                      onClick={() => openLegalModal('privacy')}
                      className="font-semibold text-apice-800 underline underline-offset-2 hover:text-apice-950 cursor-pointer"
                    >
                      Política de Privacidade (LGPD)
                    </button>
                    .
                  </span>
                </label>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#1EB858] px-6 py-4 text-sm sm:text-base font-semibold text-white shadow-[0_12px_28px_rgba(37,211,102,0.3)] transition-all duration-200 hover:bg-[#179E4A] hover:-translate-y-0.5 cursor-pointer"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>Enviar mensagem pelo WhatsApp</span>
                </button>

                {submitted && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl bg-apice-50 border border-apice-800/20 p-3.5 text-xs sm:text-sm text-apice-900"
                  >
                    <CheckCircle2 className="w-4 h-4 text-apice-800 shrink-0 mt-0.5" />
                    <span>
                      Conversa pronta! Caso o WhatsApp não tenha aberto
                      automaticamente,{' '}
                      <a
                        href={whatsappContactUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold underline"
                      >
                        clique aqui para abrir agora
                      </a>
                      .
                    </span>
                  </div>
                )}

                <p className="text-xs text-muted leading-relaxed">
                  Ao enviar, você será direcionado(a) ao WhatsApp oficial com sua
                  mensagem preenchida. Nenhum dado é armazenado em servidores
                  externos por este site.
                </p>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
