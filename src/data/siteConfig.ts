/**
 * ============================================================================
 * CONFIGURAÇÃO CENTRAL — ÁPICE FISIOTERAPIA FUNCIONAL
 * Edite este arquivo para atualizar informações institucionais, WhatsApp,
 * endereço, horários, redes sociais ou integrar um sistema de agenda futuro.
 * ============================================================================
 */

export const SITE_CONFIG = {
  brandName: 'Ápice Fisioterapia Funcional',
  shortName: 'Ápice',
  tagline: 'Movimento, saúde e qualidade de vida com atendimento individualizado.',

  /** Informações oficiais confirmadas */
  address: {
    street: 'Rua Dom Pedro II, 891',
    /** Preencha bairro, cidade, estado e CEP quando desejar exibir */
    complement: '',
    /** Consulta usada no Google Maps */
    mapsQuery: 'Rua Dom Pedro II, 891',
    /**
     * Opcional: cole aqui a URL oficial de incorporação ("Incorporar um mapa")
     * gerada no Google Maps para fixar o pino exato da unidade.
     */
    customMapsEmbedUrl: '',
  },

  whatsapp: {
    /** DDI + DDD + Número (somente dígitos) */
    number: '5551982637797',
    display: '(51) 98263-7797',
    baseUrl: 'https://wa.me/5551982637797',
  },

  /**
   * Mensagens personalizadas conforme o ponto de clique no site.
   * Todas são codificadas automaticamente para URL pela função getWhatsAppUrl().
   */
  whatsappMessages: {
    header: 'Olá! Gostaria de agendar uma avaliação na Ápice Fisioterapia Funcional.',
    hero: 'Olá! Gostaria de agendar uma avaliação na Ápice Fisioterapia Funcional.',
    specialtyDefault:
      'Olá! Gostaria de saber mais sobre os atendimentos de fisioterapia funcional da Ápice.',
    scheduling:
      'Olá! Gostaria de agendar minha avaliação e conhecer a Ápice Fisioterapia Funcional.',
    contact:
      'Olá! Encontrei o site da Ápice e gostaria de obter mais informações.',
    floating:
      'Olá! Gostaria de conversar com a equipe da Ápice Fisioterapia Funcional.',
  },

  /**
   * Preparado para integração futura com sistema real de agendamento online.
   * Enquanto externalBookingUrl estiver vazio, todos os botões direcionam ao WhatsApp.
   */
  scheduling: {
    externalBookingUrl: '',
  },

  /**
   * Deixe vazio ou atualize quando os horários oficiais forem definidos.
   */
  businessHours: {
    confirmed: false,
    note: 'Consulte nossos horários disponíveis diretamente pelo WhatsApp.',
    schedule: [] as Array<{ days: string; hours: string }>,
  },

  /**
   * E-mail institucional opcional (deixe vazio se ainda não houver)
   */
  email: '',

  /**
   * Redes sociais — preencha a URL oficial quando desejar ativar cada canal.
   */
  social: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@apicefisioterapiafuncional (a configurar)',
      url: '',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'Facebook (a configurar)',
      url: '',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'LinkedIn (a configurar)',
      url: '',
    },
  ],

  logos: {
    primary: './assets/logo-apice.png',
    white: './assets/logo-apice-white.png',
  },
} as const;

export function getWhatsAppUrl(message: string): string {
  return `${SITE_CONFIG.whatsapp.baseUrl}?text=${encodeURIComponent(message)}`;
}

export function getBookingUrl(fallbackMessage: string): string {
  if (SITE_CONFIG.scheduling.externalBookingUrl.trim()) {
    return SITE_CONFIG.scheduling.externalBookingUrl;
  }
  return getWhatsAppUrl(fallbackMessage);
}

export function getGoogleMapsUrl(): string {
  const fullQuery = [SITE_CONFIG.address.street, SITE_CONFIG.address.complement]
    .filter(Boolean)
    .join(', ');
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullQuery)}`;
}

export function getGoogleMapsEmbedUrl(): string {
  if (SITE_CONFIG.address.customMapsEmbedUrl.trim()) {
    return SITE_CONFIG.address.customMapsEmbedUrl;
  }
  const fullQuery = [SITE_CONFIG.address.street, SITE_CONFIG.address.complement]
    .filter(Boolean)
    .join(', ');
  return `https://www.google.com/maps?q=${encodeURIComponent(fullQuery)}&hl=pt-BR&z=15&output=embed`;
}

export const NAV_ITEMS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre nós', href: '#sobre' },
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Estrutura', href: '#estrutura' },
  { label: 'Corpo clínico', href: '#corpo-clinico' },
  { label: 'Contato', href: '#contato' },
] as const;
