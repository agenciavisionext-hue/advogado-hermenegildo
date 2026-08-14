export interface NavLink {
  label: string;
  href: string;
}

export interface PracticeArea {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  items: string[];
  icon: 'scale' | 'users' | 'shield' | 'file-text';
}

export interface HighlightItem {
  number?: string;
  title: string;
  description: string;
  icon: 'award' | 'users' | 'shield-check' | 'landmark';
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  alt: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Início', href: '#inicio' },
  { label: 'O Escritório', href: '#sobre' },
  { label: 'Áreas de Atuação', href: '#areas' },
  { label: 'Dr. Hermenegildo', href: '#advogado' },
  { label: 'Nosso Espaço', href: '#espaco' },
  { label: 'Localização', href: '#localizacao' },
  { label: 'Contato', href: '#contato' },
];

export const HIGHLIGHTS: HighlightItem[] = [
  {\n    number: '+20 Anos',
    title: 'Solidez e Experiência',
    description: 'Trajetória contínua e respeitada na advocacia rondoniense com rigor técnico e comprometimento.',
    icon: 'award',
  },
  {
    title: 'Atendimento Personalizado',
    description: 'Cada causa é conduzida diretamente pelo advogado titular, com escuta atenta e dedicação exclusiva.',
    icon: 'users',
  },
  {
    title: 'Ética e Transparência',
    description: 'Conduta pautada pelo sigilo profissional, clareza nas orientações e respeito aos preceitos da OAB.',
    icon: 'shield-check',
  },
  {
    title: 'Sede Própria em Porto Velho',
    description: 'Instalações na Av. Calama, 1996 - São João Bosco, atuando em toda a Justiça de Rondônia e Tribunais Superiores.',
    icon: 'landmark',
  },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'civel',
    title: 'Direito Cível',
    shortDesc: 'Orientação, consultoria e atuação contenciosa em relações civis, contratos e patrimônio.',
    fullDesc: 'Assistência jurídica integral voltada à resolução de conflitos patrimoniais, elaboração e revisão de contratos, reparações civis, posse, propriedade e execuções.',
    items: [
      'Contratos e obrigações civis',
      'Responsabilidade civil e indenizações',
      'Direitos reais, posse e propriedade',
      'Cobranças e execuções de títulos'
    ],
    icon: 'scale',
  },
  {
    id: 'familia',
    title: 'Direito de Família',
    shortDesc: 'Acompanhamento jurídico sensível, técnico e humanizado em relações familiares e sucessões.',
    fullDesc: 'Atuação focada na preservação de direitos e na condução respeitosa de questões familiares, prezando pelo sigilo, pelo diálogo e pela proteção do patrimônio.',
    items: [
      'Inventários e partilhas de bens',
      'Divórcios e dissolução de união estável',
      'Pensões alimentícias e guarda',
      'Planejamento sucessório e testamentos'
    ],
    icon: 'users',
  },
  {
    id: 'criminal',
    title: 'Direito Criminal',
    shortDesc: 'Orientação jurídica, assistência em procedimentos investigatórios e defesa técnica processual.',
    fullDesc: 'Atuação responsável na salvaguarda dos direitos e garantias constitucionais, acompanhamento minucioso de inquéritos policiais, audiências de custódia e processos judiciais.',
    items: [
      'Acompanhamento em inquéritos policiais',
      'Defesa em processos penais e recursos',
      'Audiências de custódia e medidas cautelares',
      'Consultoria preventiva e pareceres'
    ],
    icon: 'shield',
  },
  {
    id: 'outras-demandas',
    title: 'Outras demandas jurídicas',
    shortDesc: 'Avaliação criteriosa e consultoria estratégica para outras necessidades jurídicas sob consulta prévia.',
    fullDesc: 'O escritório coloca sua experiência de mais de duas décadas à disposição para analisar detalhadamente a viabilidade de outras matérias jurídicas específicas.',
    items: [
      'Análise de viabilidade jurídica',
      'Consultoria estratégica preventiva',
      'Acompanhamento de procedimentos administrativos',
      'Avaliação individualizada de casos'
    ],
    icon: 'file-text',
  },
];

export const OFFICE_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gabinete-atendimento',
    title: 'Gabinete de Atendimento Consultivo',
    subtitle: 'Mesa executiva e acervo documental para atendimento e reuniões com clientes',
    src: '/images/hl-advocacia/sala-escritorio.webp',
    alt: 'Gabinete de atendimento do Dr. Hermenegildo com diplomas e mesa de reuniões',
  },
  {
    id: 'recepcao-hall-espera',
    title: 'Recepção e Hall de Entrada',
    subtitle: 'Ambiente aconchegante com obras de arte, assentos de espera e acolhimento inicial',
    src: '/images/hl-advocacia/entrada-advocacia.webp',
    alt: 'Recepção e hall de entrada do escritório com quadros e poltronas confortáveis',
  },
];
