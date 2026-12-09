/**
 * ============================================================================
 * DIFERENCIAIS DA ÁPICE
 * ============================================================================
 */

export type DifferentialIconKey =
  | 'userCheck'
  | 'activity'
  | 'trendingUp'
  | 'sparkles'
  | 'heartHandshake'
  | 'shieldCheck';

export interface DifferentialItem {
  id: string;
  icon: DifferentialIconKey;
  title: string;
  description: string;
}

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    id: 'individualizado',
    icon: 'userCheck',
    title: 'Atendimento individualizado',
    description:
      'Cada plano de cuidado parte da sua história, do seu corpo e dos seus objetivos reais — nunca de protocolos genéricos.',
  },
  {
    id: 'funcionalidade',
    icon: 'activity',
    title: 'Foco na funcionalidade',
    description:
      'Trabalhamos o movimento de forma integrada para que os resultados se reflitam com naturalidade na sua rotina diária.',
  },
  {
    id: 'evolucao',
    icon: 'trendingUp',
    title: 'Acompanhamento da evolução',
    description:
      'Ajustes contínuos e olhar atento em cada sessão para garantir progresso seguro, consistente e perceptível.',
  },
  {
    id: 'ambiente',
    icon: 'sparkles',
    title: 'Ambiente preparado para o movimento',
    description:
      'Espaço moderno, organizado e acolhedor, pensado especialmente para oferecer conforto e liberdade na prática.',
  },
  {
    id: 'necessidades',
    icon: 'heartHandshake',
    title: 'Atenção às necessidades de cada paciente',
    description:
      'Escuta ativa, clareza nas orientações e cuidado próximo para que você compreenda e participe do próprio processo.',
  },
  {
    id: 'qualidade-vida',
    icon: 'shieldCheck',
    title: 'Compromisso com qualidade de vida',
    description:
      'Mais do que aliviar desconfortos, buscamos construir autonomia, confiança corporal e saúde sustentável a longo prazo.',
  },
];
