/**
 * ============================================================================
 * CORPO CLÍNICO / NOSSA EQUIPE — MODELO EDITÁVEL
 * IMPORTANTE: Os cartões abaixo são modelos demonstrativos (placeholders).
 * Substitua fotos, nomes, formações, especialidades e registros CREFITO pelos
 * dados reais dos profissionais da Ápice antes da publicação oficial.
 * Para adicionar novos profissionais, basta incluir um novo objeto na lista.
 * ============================================================================
 */

export interface TeamMember {
  id: string;
  isPlaceholder: boolean;
  name: string;
  role: string;
  specialties: string[];
  education: string;
  crefito: string;
  bio: string;
  photo: string;
  photoAlt: string;
  instagramUrl?: string;
  whatsappMessage: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'profissional-1',
    isPlaceholder: true,
    name: 'Nome do(a) Profissional 01',
    role: 'Fisioterapeuta — Fisioterapia Funcional',
    specialties: ['Fisioterapia Funcional', 'Avaliação do Movimento'],
    education: 'Graduação e especializações — [inserir formação acadêmica]',
    crefito: 'CREFITO — [inserir registro]',
    bio: 'Espaço reservado para uma breve apresentação profissional, áreas de foco no atendimento e abordagem de cuidado ao paciente.',
    photo: './images/team-1.jpg',
    photoAlt: 'Retrato ilustrativo de profissional de fisioterapia (modelo editável)',
    instagramUrl: '',
    whatsappMessage:
      'Olá! Gostaria de agendar uma avaliação com a equipe da Ápice Fisioterapia Funcional.',
  },
  {
    id: 'profissional-2',
    isPlaceholder: true,
    name: 'Nome do(a) Profissional 02',
    role: 'Fisioterapeuta — Reabilitação e Movimento',
    specialties: ['Reabilitação Física', 'Fortalecimento'],
    education: 'Graduação e especializações — [inserir formação acadêmica]',
    crefito: 'CREFITO — [inserir registro]',
    bio: 'Espaço reservado para apresentar a trajetória, áreas de interesse clínico e forma de acompanhamento individualizado.',
    photo: './images/team-2.jpg',
    photoAlt: 'Retrato ilustrativo de profissional de fisioterapia (modelo editável)',
    instagramUrl: '',
    whatsappMessage:
      'Olá! Gostaria de agendar uma avaliação com a equipe da Ápice Fisioterapia Funcional.',
  },
  {
    id: 'profissional-3',
    isPlaceholder: true,
    name: 'Nome do(a) Profissional 03',
    role: 'Profissional — Movimento e Mobilidade',
    specialties: ['Treinamento Funcional', 'Prevenção e Mobilidade'],
    education: 'Graduação e especializações — [inserir formação acadêmica]',
    crefito: 'Registro profissional — [inserir se aplicável]',
    bio: 'Espaço reservado para destacar a atuação no estúdio, acompanhamento da evolução e foco na qualidade de vida de cada pessoa.',
    photo: './images/team-3.jpg',
    photoAlt: 'Retrato ilustrativo de profissional da equipe clínica (modelo editável)',
    instagramUrl: '',
    whatsappMessage:
      'Olá! Gostaria de agendar uma avaliação com a equipe da Ápice Fisioterapia Funcional.',
  },
];
