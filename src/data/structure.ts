/**
 * ============================================================================
 * NOSSA ESTRUTURA — GALERIA DO ESPAÇO FÍSICO
 * Substitua as imagens provisórias abaixo pelas fotografias reais do estúdio
 * assim que estiverem disponíveis.
 * ============================================================================
 */

export interface StructurePhoto {
  id: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const STRUCTURE_PHOTOS: StructurePhoto[] = [
  {
    id: 'recepcao',
    tag: 'Boas-vindas',
    title: 'Recepção Acolhedora',
    description:
      'Um ambiente tranquilo, iluminado e organizado para receber você com conforto desde o primeiro momento na Ápice.',
    image: './images/structure-recepcao.jpg',
    imageAlt: 'Recepção moderna e acolhedora do estúdio de fisioterapia funcional',
    featured: true,
  },
  {
    id: 'area-atendimento',
    tag: 'Avaliação & Cuidado',
    title: 'Área de Atendimento',
    description:
      'Espaço reservado para avaliação individualizada, escuta atenta e acompanhamento próximo em cada etapa do cuidado.',
    image: './images/structure-atendimento.jpg',
    imageAlt: 'Sala privativa de atendimento de fisioterapia com maca moderna',
  },
  {
    id: 'treinamento-funcional',
    tag: 'Movimento Livre',
    title: 'Espaço de Treinamento Funcional',
    description:
      'Área ampla pensada para exercícios integrados, mobilidade, estabilidade e evolução funcional com segurança.',
    image: './images/structure-funcional.jpg',
    imageAlt: 'Área dedicada ao treinamento funcional com pista e equipamentos',
    featured: true,
  },
  {
    id: 'equipamentos',
    tag: 'Recursos',
    title: 'Equipamentos Selecionados',
    description:
      'Acessórios e recursos modernos organizados para apoiar diferentes fases da reabilitação e do fortalecimento.',
    image: './images/structure-equipamentos.jpg',
    imageAlt: 'Equipamentos organizados de fisioterapia e treinamento funcional',
  },
  {
    id: 'ambiente-fisioterapia',
    tag: 'Fisioterapia',
    title: 'Ambiente de Fisioterapia',
    description:
      'Estrutura planejada para integrar avaliação clínica e movimento ativo em um espaço harmonioso e funcional.',
    image: './images/about-studio.jpg',
    imageAlt: 'Ambiente claro e moderno destinado à fisioterapia individualizada',
  },
  {
    id: 'espacos-exercicios',
    tag: 'Prática Orientada',
    title: 'Espaços de Exercícios',
    description:
      'Zonas dedicadas à prática orientada de força, coordenação e mobilidade, respeitando o ritmo de cada aluno ou paciente.',
    image: './images/service-fortalecimento.jpg',
    imageAlt: 'Espaço dedicado à realização de exercícios supervisionados',
  },
];
