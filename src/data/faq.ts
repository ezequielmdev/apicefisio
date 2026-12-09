/**
 * ============================================================================
 * PERGUNTAS FREQUENTES (FAQ) — CONTEÚDO EDITÁVEL
 * Respostas redigidas sem informações não confirmadas. Ajuste conforme a
 * rotina e políticas oficiais da Ápice.
 * ============================================================================
 */

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'como-agendar',
    question: 'Como faço para agendar uma avaliação?',
    answer:
      'O agendamento é feito de forma rápida e direta pelo nosso WhatsApp (51) 98263-7797. Basta clicar em qualquer botão de agendamento do site para iniciar uma conversa com nossa equipe e verificar os horários disponíveis.',
  },
  {
    id: 'localizacao',
    question: 'Onde fica localizado o estúdio?',
    answer:
      'A Ápice Fisioterapia Funcional está localizada na Rua Dom Pedro II, 891. Na seção de Localização e Contato você encontra o mapa interativo e o botão para abrir a rota diretamente no Google Maps.',
  },
  {
    id: 'como-funciona',
    question: 'Como funciona a fisioterapia funcional?',
    answer:
      'A fisioterapia funcional começa com uma avaliação individualizada do seu movimento, das suas demandas e dos seus objetivos. A partir disso, é estruturado um acompanhamento personalizado que une cuidado clínico e exercícios funcionais voltados à sua evolução e qualidade de vida.',
  },
  {
    id: 'encaminhamento',
    question: 'Preciso de encaminhamento médico?',
    answer:
      'Na fisioterapia, você pode agendar uma avaliação diretamente com o profissional. Caso já possua encaminhamento médico ou exames anteriores relacionados à sua queixa, recomenda-se levá-los no dia da avaliação para complementar a análise. Em caso de dúvida, fale com nossa equipe pelo WhatsApp.',
  },
  {
    id: 'contato',
    question: 'Como posso entrar em contato?',
    answer:
      'Você pode falar conosco diretamente pelo WhatsApp (51) 98263-7797, usando o botão flutuante no canto da tela ou preenchendo o formulário na seção de Contato, que direciona sua mensagem diretamente para nosso atendimento.',
  },
  {
    id: 'servicos',
    question: 'Quais serviços são oferecidos?',
    answer:
      'Na seção Especialidades apresentamos as principais frentes de cuidado em movimento, fisioterapia e fortalecimento. Como cada plano é definido conforme a avaliação individual, converse com nossa equipe pelo WhatsApp para confirmar a melhor opção para o seu objetivo.',
  },
];
