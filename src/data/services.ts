/**
 * ============================================================================
 * ESPECIALIDADES E SERVIÇOS — CONTEÚDO INICIAL EDITÁVEL
 * IMPORTANTE: Valide, ajuste ou remova itens antes da publicação oficial
 * para refletir exatamente os atendimentos confirmados pela Ápice.
 * ============================================================================
 */

export type ServiceCategory =
  | 'Todas'
  | 'Fisioterapia'
  | 'Movimento & Treino'
  | 'Recuperação';

export interface ServiceItem {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, 'Todas'>;
  description: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
  ctaLabel: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Todas',
  'Fisioterapia',
  'Movimento & Treino',
  'Recuperação',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'fisioterapia-funcional',
    title: 'Fisioterapia Funcional',
    category: 'Fisioterapia',
    description:
      'Atendimento focado na qualidade do movimento, integrando avaliação individualizada e exercícios direcionados às demandas da sua rotina.',
    image: './images/hero-studio.jpg',
    imageAlt: 'Atendimento de fisioterapia funcional acompanhado em estúdio moderno',
    whatsappMessage:
      'Olá! Gostaria de saber mais sobre os atendimentos de Fisioterapia Funcional da Ápice.',
    ctaLabel: 'Agende sua avaliação',
  },
  {
    id: 'fisioterapia-traumato-ortopedica',
    title: 'Fisioterapia Traumato-Ortopédica',
    category: 'Fisioterapia',
    description:
      'Cuidado voltado ao sistema musculoesquelético, auxiliando na recuperação articular, muscular e postural com acompanhamento próximo.',
    image: './images/service-traumato.jpg',
    imageAlt: 'Avaliação e cuidado em fisioterapia traumato-ortopédica',
    whatsappMessage:
      'Olá! Gostaria de saber mais sobre Fisioterapia Traumato-Ortopédica na Ápice.',
    ctaLabel: 'Saiba mais',
  },
  {
    id: 'reabilitacao-fisica',
    title: 'Reabilitação Física',
    category: 'Recuperação',
    description:
      'Processos graduais de retomada da autonomia e da capacidade funcional, respeitando o ritmo, a segurança e os objetivos de cada pessoa.',
    image: './images/about-studio.jpg',
    imageAlt: 'Sessão individualizada de reabilitação física assistida',
    whatsappMessage:
      'Olá! Gostaria de saber mais sobre Reabilitação Física na Ápice Fisioterapia Funcional.',
    ctaLabel: 'Agende sua avaliação',
  },
  {
    id: 'fisioterapia-esportiva',
    title: 'Fisioterapia Esportiva',
    category: 'Fisioterapia',
    description:
      'Suporte ao movimento de praticantes de atividades físicas e esportes, com foco em controle motor, retorno seguro e continuidade nos treinos.',
    image: './images/service-esportiva.jpg',
    imageAlt: 'Exercício de equilíbrio e controle motor em fisioterapia esportiva',
    whatsappMessage:
      'Olá! Gostaria de saber mais sobre Fisioterapia Esportiva na Ápice.',
    ctaLabel: 'Saiba mais',
  },
  {
    id: 'treinamento-funcional',
    title: 'Treinamento Funcional',
    category: 'Movimento & Treino',
    description:
      'Exercícios planejados para desenvolver força, coordenação, estabilidade e resistência de forma segura, consciente e orientada.',
    image: './images/structure-funcional.jpg',
    imageAlt: 'Espaço equipado para treinamento funcional orientado',
    whatsappMessage:
      'Olá! Gostaria de saber mais sobre o Treinamento Funcional na Ápice.',
    ctaLabel: 'Agende sua avaliação',
  },
  {
    id: 'prevencao-de-lesoes',
    title: 'Prevenção de Lesões',
    category: 'Movimento & Treino',
    description:
      'Identificação de sobrecargas e desequilíbrios de movimento com estratégias preventivas para manter o corpo ativo com mais confiança.',
    image: './images/structure-equipamentos.jpg',
    imageAlt: 'Equipamentos para avaliação e prevenção de sobrecargas musculares',
    whatsappMessage:
      'Olá! Gostaria de saber mais sobre programas de Prevenção de Lesões na Ápice.',
    ctaLabel: 'Saiba mais',
  },
  {
    id: 'recuperacao-e-mobilidade',
    title: 'Recuperação e Mobilidade',
    category: 'Recuperação',
    description:
      'Trabalho direcionado para ganho de amplitude articular, alívio de tensões e maior fluidez nos movimentos do dia a dia.',
    image: './images/service-mobilidade.jpg',
    imageAlt: 'Prática assistida de mobilidade e alongamento orientado',
    whatsappMessage:
      'Olá! Gostaria de saber mais sobre Recuperação e Mobilidade na Ápice.',
    ctaLabel: 'Agende sua avaliação',
  },
  {
    id: 'fortalecimento-muscular',
    title: 'Fortalecimento Muscular',
    category: 'Movimento & Treino',
    description:
      'Progressão segura de carga e resistência muscular, estruturada para dar suporte às articulações e sustentar a evolução física.',
    image: './images/service-fortalecimento.jpg',
    imageAlt: 'Exercício de fortalecimento muscular supervisionado no estúdio',
    whatsappMessage:
      'Olá! Gostaria de saber mais sobre Fortalecimento Muscular na Ápice.',
    ctaLabel: 'Saiba mais',
  },
  {
    id: 'laser-recuperacao-celular',
    title: 'Laser de Recuperação Celular',
    category: 'Recuperação',
    description:
      'Recurso terapêutico utilizado no estúdio para estimular a recuperação celular, auxiliar no controle inflamatório e favorecer a regeneração tecidual.',
    image: './images/structure-atendimento.jpg',
    imageAlt: 'Ambiente clínico preparado para aplicação de laser de recuperação celular',
    whatsappMessage:
      'Olá! Gostaria de saber mais sobre o atendimento com Laser de Recuperação Celular na Ápice.',
    ctaLabel: 'Agende sua avaliação',
  },
  {
    id: 'tens-e-fes',
    title: 'Eletroterapia — TENS e FES',
    category: 'Recuperação',
    description:
      'Aplicação de correntes TENS (modulação e alívio da dor) e FES (estimulação elétrica funcional) como apoio ao processo de reabilitação.',
    image: './images/service-traumato.jpg',
    imageAlt: 'Atendimento fisioterapêutico com recursos de eletroterapia TENS e FES',
    whatsappMessage:
      'Olá! Gostaria de saber mais sobre atendimentos com TENS e FES na Ápice Fisioterapia Funcional.',
    ctaLabel: 'Saiba mais',
  },
];
