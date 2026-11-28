import type {
  Collection,
  Differential,
  FaqItem,
  Highlight,
  JourneyStep,
  NavItem,
  Review,
} from '@/domain/types';

/** Editorial content. Adding a step, collection or review = adding an item here (OCP). */

export const navItems: readonly NavItem[] = [
  { id: 'sobre', label: 'A Joalheria' },
  { id: 'jornada', label: 'Sob Medida' },
  { id: 'colecoes', label: 'Coleções' },
  { id: 'avaliacoes', label: 'Avaliações' },
  { id: 'duvidas', label: 'Dúvidas' },
  { id: 'visite', label: 'Visite' },
];

export const highlights: readonly Highlight[] = [
  { value: 4.7, decimals: 1, suffix: '★', label: 'Nota no Google' },
  { value: 285, suffix: '+', label: 'Avaliações reais' },
  { value: 18, suffix: 'K', label: 'Ouro certificado' },
  { value: 100, suffix: '%', label: 'Peças personalizadas' },
];

export const differentials: readonly Differential[] = [
  {
    title: 'Design autoral',
    description:
      'Nossa designer transforma sua ideia em um projeto exclusivo, com capricho em cada detalhe.',
  },
  {
    title: 'Atendimento próximo',
    description:
      'Do primeiro contato no WhatsApp à entrega, você é acompanhado por uma consultora dedicada.',
  },
  {
    title: 'Prazo respeitado',
    description:
      'Compromisso com a data combinada — porque cada joia marca um momento que não pode esperar.',
  },
];

export const journeySteps: readonly JourneyStep[] = [
  {
    number: '01',
    title: 'Compartilhe sua ideia',
    description:
      'Fale com nossa equipe pelo WhatsApp ou na loja. Conte a história, mostre referências, escolha o metal e as pedras. Quanto mais detalhes, mais fiel será a sua joia.',
    image: '/images/step-1-sketch.jpg',
  },
  {
    number: '02',
    title: 'Criamos juntos o design',
    description:
      'Nossa designer desenvolve esboços e projetos da peça. É um processo colaborativo: só seguimos para a produção quando você estiver completamente apaixonado pelo resultado.',
    image: '/images/step-2-design.jpg',
  },
  {
    number: '03',
    title: 'Receba a joia dos seus sonhos',
    description:
      'Nossos ourives dão forma ao projeto com acabamento impecável. No prazo combinado, sua joia é entregue lindamente embalada, pronta para eternizar o momento.',
    image: '/images/step-3-delivery.jpg',
  },
];

export const collections: readonly Collection[] = [
  {
    id: 'aliancas',
    title: 'Alianças',
    subtitle: 'Namoro, noivado e casamento',
    image: '/images/col-aliancas.jpg',
    whatsappMessage: 'Olá! Gostaria de conhecer as alianças da Alemão Joias.',
  },
  {
    id: 'aneis',
    title: 'Anéis & Solitários',
    subtitle: 'O sim que merece brilhar',
    image: '/images/col-aneis.jpg',
    whatsappMessage: 'Olá! Gostaria de ver opções de anéis e solitários.',
  },
  {
    id: 'brincos',
    title: 'Brincos',
    subtitle: 'Ponto de luz, argolas e mais',
    image: '/images/col-brincos.jpg',
    whatsappMessage: 'Olá! Gostaria de ver os modelos de brincos.',
  },
  {
    id: 'correntes',
    title: 'Correntes',
    subtitle: 'Grumet, cartier, cordão baiano',
    image: '/images/col-correntes.jpg',
    whatsappMessage: 'Olá! Gostaria de ver os modelos de correntes.',
  },
];

export const reviews: readonly Review[] = [
  {
    author: 'Elba Nayhara',
    meta: '2 avaliações · 1 foto',
    when: '9 meses atrás',
    rating: 5,
    text: 'Minha experiência com a Alemão foi maravilhosa, atendimento excelente desde o primeiro contato pelo zap. A atendente Rosana me passou segurança, credibilidade e a certeza de que eu ia trazer minha aliança.',
  },
  {
    author: 'Darla Lima',
    meta: '1 avaliação · 1 foto',
    when: '7 meses atrás',
    rating: 5,
    text: 'Gostei muito do atendimento da loja! A atendente Joyce é muito solícita e atenciosa. A moça responsável pelo design é muito caprichosa e sabe trabalhar para que as peças fiquem lindas e do gosto do cliente. Super recomendo!',
  },
  {
    author: 'Mileise Bomfim Sales',
    meta: '3 avaliações',
    when: '4 meses atrás',
    rating: 5,
    text: 'Atendimento e qualidade de ótima procedência. Ameiii!',
  },
  {
    author: 'Cliente Google',
    meta: 'Destaque das avaliações',
    when: 'Google Maps',
    rating: 5,
    text: 'Top linha atendimento, a entrega no prazo correto. Att: Ingryd é topada.',
  },
  {
    author: 'Cliente Google',
    meta: 'Destaque das avaliações',
    when: 'Google Maps',
    rating: 5,
    text: 'Experiência bacana, loja com variedades em joias.',
  },
  {
    author: 'Cliente Google',
    meta: 'Destaque das avaliações',
    when: 'Google Maps',
    rating: 5,
    text: 'Excelente atendimento, ótimos preços e grande variedade!',
  },
];

export const marqueeWords: readonly string[] = [
  'Alianças',
  'Ouro 18K',
  'Sob Medida',
  'Solitários',
  'Brincos',
  'Correntes',
  'Design Exclusivo',
  'Itabaiana · SE',
];

// TODO(cliente): validar as respostas abaixo antes de publicar.
export const faqs: readonly FaqItem[] = [
  {
    question: 'Como começo a criar uma joia sob medida?',
    answer:
      'Basta chamar nossa equipe no WhatsApp ou visitar a loja. Conte a sua ideia, envie referências e nós orientamos sobre metal, pedras e modelo até chegar ao projeto ideal.',
  },
  {
    question: 'Posso levar uma foto ou referência de outra joia?',
    answer:
      'Pode e deve! Fotos, prints e desenhos ajudam muito. Nossa designer usa as referências como ponto de partida para criar uma peça exclusiva, com a sua personalidade.',
  },
  {
    question: 'Quanto tempo leva para a joia ficar pronta?',
    answer:
      'O prazo depende da complexidade do design e é informado com clareza na aprovação do orçamento. Cumprir a data combinada é um compromisso nosso — e um dos pontos mais elogiados pelos clientes.',
  },
  {
    question: 'Vocês fazem alianças de namoro, noivado e casamento?',
    answer:
      'Sim. Temos modelos prontos e também criamos alianças sob medida. Fale com nossa equipe para conhecer as opções de largura, acabamento e personalização.',
  },
  {
    question: 'Consigo ser atendido totalmente pelo WhatsApp?',
    answer:
      'Sim. Muitos clientes iniciam e acompanham todo o processo pelo WhatsApp, com uma consultora dedicada do primeiro contato até a entrega.',
  },
];
