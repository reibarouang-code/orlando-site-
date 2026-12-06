/**
 * ============================================================================
 * CONFIGURAÇÃO DE CONTEÚDO — ORLANDO 2.0 | DIGITAL CREATIVE
 * ============================================================================
 * Estrutura preparada para atualização fácil sem alterar componentes:
 * 1. Fotografia do proprietário: `SITE_IDENTITY.portrait.imageUrl`
 * 2. Projetos e galerias: `PROJECTS`
 * 3. Biblioteca e Publicações: `PUBLICATIONS`
 * 4. Contactos e redes sociais: `CONTACT_INFO` e `SOCIAL_CHANNELS`
 * ============================================================================
 */

export type PageId =
  | 'casa'
  | 'perfil'
  | 'sobre'
  | 'projetos'
  | 'publicacoes'
  | 'competencias'
  | 'contactos';

export type ProjectCategory =
  | 'Todos'
  | 'Entretenimento'
  | 'Editorial'
  | 'Comunidade'
  | 'Produto Digital'
  | 'Futuro';

export type PublicationCategory =
  | 'Todas'
  | 'Filosofia'
  | 'Psicologia'
  | 'Tecnologia'
  | 'Economia & Sociedade'
  | 'Ciência & Ideias';

export type SkillCategory = 'Todas' | 'Criação & Design' | 'Engenharia & Tech' | 'Pensamento & Estratégia';

export type SkillIconKey =
  | 'design'
  | 'web'
  | 'tech'
  | 'creativity'
  | 'research'
  | 'communication';

export interface NavDestination {
  id: PageId;
  label: string;
  shortLabel: string;
  tier: 'essential' | 'secondary';
}

export interface ProjectGalleryMedia {
  url: string | null;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'Todos'> | string;
  statusLabel: string;
  priceOrValue?: string | null;
  shortDescription: string;
  fullDescription: string;
  objective: string;
  technologies: string[] | null;
  technologiesNote: string;
  focusAreas: string[];
  imageUrl: string | null;
  imageAlt: string;
  gallery: ProjectGalleryMedia[];
  externalUrl: string | null;
  linkLabel: string;
  isUpcoming?: boolean;
}

export interface CustomContentItem {
  id: string;
  title: string;
  sectionLabel: string;
  description: string;
  priceOrValue: string | null;
  imageUrl: string | null;
  imageAlt: string;
  ctaLabel: string;
  ctaUrl: string | null;
}

export interface PublicationItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<PublicationCategory, 'Todas'> | string;
  formatLabel: string;
  excerpt: string;
  bodyParagraphs: string[];
  keyQuestions: string[];
  coverImageUrl: string | null;
  coverImageAlt: string;
}

export interface AboutPillar {
  index: string;
  title: string;
  content: string;
  highlights?: string[];
}

export interface SkillDomain {
  index: string;
  iconKey: SkillIconKey;
  category: Exclude<SkillCategory, 'Todas'> | string;
  title: string;
  summary: string;
  approach: string;
  focusMarkers: string[];
}

export interface SiteIdentityConfig {
  name: string;
  brand: string;
  descriptor: string;
  role: string;
  location: string;
  headline: string;
  subheadline: string;
  footerQuote: string;
  portrait: {
    imageUrl: string | null;
    imageAlt: string;
    placeholderTitle: string;
    placeholderSubtitle: string;
  };
}

export interface ContactInfoConfig {
  instagramHandle: string;
  instagramUrl: string;
  whatsappNumber: string | null;
  whatsappDefaultMessage: string;
  professionalEmail: string | null;
  professionalEmailPlaceholder: string;
  whatsappPlaceholder: string;
  locationLabel: string;
}

export interface PortfolioContentState {
  identity: SiteIdentityConfig;
  contact: ContactInfoConfig;
  projects: ProjectItem[];
  publications: PublicationItem[];
  skills: SkillDomain[];
  customItems: CustomContentItem[];
  socials: SocialChannelConfig[];
}

export const PAGE_ORDER: PageId[] = [
  'casa',
  'perfil',
  'sobre',
  'projetos',
  'publicacoes',
  'competencias',
  'contactos',
];

export const NAV_DESTINATIONS: NavDestination[] = [
  { id: 'casa', label: 'CASA', shortLabel: 'Casa', tier: 'essential' },
  { id: 'perfil', label: 'PERFIL', shortLabel: 'Perfil', tier: 'essential' },
  { id: 'sobre', label: 'SOBRE MIM', shortLabel: 'Sobre mim', tier: 'essential' },
  { id: 'projetos', label: 'PROJETOS', shortLabel: 'Projetos', tier: 'secondary' },
  { id: 'publicacoes', label: 'PUBLICAÇÕES', shortLabel: 'Publicações', tier: 'secondary' },
  { id: 'competencias', label: 'COMPETÊNCIAS', shortLabel: 'Competências', tier: 'secondary' },
  { id: 'contactos', label: 'CONTACTOS', shortLabel: 'Contactos', tier: 'secondary' },
];

export const SITE_IDENTITY: SiteIdentityConfig = {
  name: 'ORLANDO',
  brand: 'ORLANDO | Digital Creative',
  descriptor: 'DIGITAL CREATIVE.',
  role: 'Criador Digital & Empreendedor',
  location: 'Angola',
  headline: 'Transformando ideias em experiências digitais.',
  subheadline:
    'Criador digital, empreendedor e entusiasta de tecnologia, criatividade e desenvolvimento intelectual. Concebo plataformas, narrativas e experiências onde estética minimalista e pensamento crítico convergem.',
  footerQuote: 'Construindo ideias. Criando possibilidades.',
  portrait: {
    /** Fotografia oficial do proprietário */
    imageUrl:
      '/assets/aistudio/Gemini_Generated_Image_mj5yjdmj5yjdmj5y_5275b435.jfif',
    imageAlt: 'Retrato profissional de ORLANDO — Digital Creative',
    placeholderTitle: 'Fotografia original de ORLANDO',
    placeholderSubtitle:
      'Espaço preparado para o retrato pessoal do criador. Carregue uma fotografia local para pré-visualização ou configure a imagem oficial.',
  },
};

export const PROFILE_DATA = {
  name: 'Orlando',
  identity: 'Digital Creative',
  location: 'Angola',
  summary:
    'Jovem criador digital e empreendedor angolano com foco na conceção de experiências digitais, direção visual e desenvolvimento de projetos independentes. Encaro o design, o código e o pensamento estratégico como instrumentos complementares para transformar ideias em realidade.',
  journey:
    'Trajeto construído através da prática independente, investigação contínua e experimentação direta — articulando criação visual, desenvolvimento web, comunidades digitais e escrita reflexiva.',
  areasOfAction: [
    'Design Gráfico & Identidade Visual',
    'Desenvolvimento Web & Interfaces',
    'Direção Criativa de Projetos Digitais',
    'Conteúdo Filosófico & Comunicação',
  ],
  interests: [
    'Tecnologia',
    'Psicologia',
    'Filosofia',
    'Economia',
    'História',
    'Sociologia',
    'Negócios',
    'Desenvolvimento Intelectual',
  ],
  coreCompetencies: [
    'Design Gráfico',
    'Desenvolvimento Web',
    'Criatividade Digital',
    'Tecnologia',
    'Investigação',
    'Comunicação',
  ],
  objectives:
    'Consolidar uma marca pessoal e criativa de referência internacional a partir de Angola, lançar produtos e iniciativas digitais com propósito real e colaborar com pessoas que valorizem rigor intelectual e qualidade estética.',
};

export const ABOUT_SECTION_META = {
  coverImageUrl: '/src/assets/images/library_philosophy_cover_1796474567236.jpg',
  coverImageAlt: 'Mesa de estudo editorial com livros e luz natural suave',
};

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    index: '01.',
    title: 'Quem sou',
    content:
      'Sou um jovem criador digital e empreendedor angolano guiado pela curiosidade, pela disciplina e pelo desejo de construir projetos digitais próprios com identidade, clareza e exigência estética.',
  },
  {
    index: '02.',
    title: 'Visão do mundo',
    content:
      'Acredito que o pensamento crítico, a autonomia intelectual e a compreensão profunda da natureza humana são essenciais para criar algo duradouro num mundo saturado de ruído e superficialidade.',
  },
  {
    index: '03.',
    title: 'Percurso pessoal',
    content:
      'O meu percurso resulta de aprendizagem autodidata, observação atenta e construção prática constante — transformando curiosidade sobre sistemas digitais e ideias humanas em iniciativas tangíveis.',
  },
  {
    index: '04.',
    title: 'Filosofia pessoal',
    content:
      'Menos excesso, mais intenção. Prefiro o rigor à pressa, a substância à aparência vazia e a coerência contínua aos resultados passageiros.',
  },
  {
    index: '05.',
    title: 'Interesses intelectuais',
    content:
      'Áreas de estudo que moldam o meu repertório analítico e alimentam tanto a criação tecnológica como a escrita reflexiva.',
    highlights: [
      'Psicologia',
      'Filosofia',
      'Tecnologia',
      'Economia',
      'História',
      'Sociologia',
    ],
  },
  {
    index: '06.',
    title: 'Ambições & Desenvolvimento intelectual',
    content:
      'Continuar a expandir a minha capacidade técnica e analítica, edificar projetos digitais sustentáveis a partir de Angola e manter uma rotina vitalícia de estudo, investigação e criação.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'luxora-gaming',
    index: '01',
    title: 'LUXORA GAMING',
    category: 'Entretenimento',
    statusLabel: 'Em desenvolvimento conceitual',
    shortDescription:
      'Iniciativa orientada para o universo gaming e entretenimento digital, concebida com identidade visual sóbria, organização e foco comunitário.',
    fullDescription:
      'A LUXORA GAMING nasce como uma proposta diferenciada no ecossistema de jogos e entretenimento digital. Em vez de seguir a estética estridente habitual, aposta numa direção visual sóbria, elegante e estruturada para acolher experiências comunitárias.',
    objective:
      'Construir uma marca de entretenimento gaming com identidade visual distinta, clareza organizacional e experiência acolhedora para jogadores e criadores.',
    technologies: null,
    technologiesNote: 'Arquitetura e ferramentas em definição conforme a evolução do projeto.',
    focusAreas: ['Identidade Visual', 'Cultura Gaming', 'Direção Criativa'],
    imageUrl: '/src/assets/images/luxora_gaming_cover_1796473724793.jpg',
    imageAlt: 'Capa editorial escura do projeto LUXORA GAMING',
    gallery: [
      {
        url: '/src/assets/images/luxora_gaming_cover_1796473724793.jpg',
        alt: 'Direção visual principal LUXORA GAMING',
        caption: 'Direção estética principal — contraste escuro e detalhes em dourado discreto.',
      },
      {
        url: '/src/assets/images/studio_glass_detail_1796474568317.jpg',
        alt: 'Estudo de refração e materiais para identidade LUXORA GAMING',
        caption: 'Estudo de materiais, refração luminosa e acabamento minimalista.',
      },
    ],
    externalUrl: null,
    linkLabel: 'Explorar projeto',
  },
  {
    id: 'orlando-filosofando',
    index: '02',
    title: 'ORLANDO FILOSOFANDO',
    category: 'Editorial',
    statusLabel: 'Projeto autoral ativo',
    shortDescription:
      'Espaço autoral dedicado à filosofia aplicada, psicologia, comportamento humano, economia, história e desenvolvimento intelectual.',
    fullDescription:
      'ORLANDO FILOSOFANDO materializa o lado reflexivo e investigativo do meu trabalho. Funciona como caderno aberto de pensamento crítico sobre escolhas individuais, disciplina, tecnologia, sociedade e sentido prático da filosofia.',
    objective:
      'Estimular o pensamento independente, organizar reflexões autorais e dialogar com leitores interessados em desenvolvimento intelectual.',
    technologies: null,
    technologiesNote: 'Formato editorial multimédia com publicação contínua.',
    focusAreas: ['Filosofia Aplicada', 'Psicologia', 'Pensamento Crítico'],
    imageUrl: '/src/assets/images/orlando_filosofando_cover_1796473726111.jpg',
    imageAlt: 'Capa editorial do projeto ORLANDO FILOSOFANDO',
    gallery: [
      {
        url: '/src/assets/images/orlando_filosofando_cover_1796473726111.jpg',
        alt: 'Caderno e escrita de ORLANDO FILOSOFANDO',
        caption: 'Caderno de reflexões, ensaios e sínteses filosóficas.',
      },
      {
        url: '/src/assets/images/library_philosophy_cover_1796474567236.jpg',
        alt: 'Biblioteca e investigação de ORLANDO FILOSOFANDO',
        caption: 'Ambiente de estudo entre filosofia, psicologia, história e economia.',
      },
    ],
    externalUrl: null,
    linkLabel: 'Explorar projeto',
  },
  {
    id: 'orlando-rp',
    index: '03',
    title: 'ORLANDO RP',
    category: 'Comunidade',
    statusLabel: 'Conceito & Universo narrativo',
    shortDescription:
      'Ambiente de roleplay e construção narrativa onde regras claras, imersão urbana e interação comunitária moldam histórias vivas.',
    fullDescription:
      'ORLANDO RP explora a criação de mundos interativos baseados em narrativa colaborativa e roleplay estruturado. A prioridade está na coerência do ambiente, no respeito pelas histórias criadas em comunidade e na qualidade da experiência.',
    objective:
      'Proporcionar uma experiência comunitária de roleplay organizada, imersiva e orientada pela qualidade narrativa.',
    technologies: null,
    technologiesNote: 'Estrutura de comunidade e sistemas em preparação.',
    focusAreas: ['Narrativa Interativa', 'Comunidade', 'Experiência Digital'],
    imageUrl: '/src/assets/images/orlando_rp_cover_1796473727524.jpg',
    imageAlt: 'Capa atmosférica do projeto ORLANDO RP',
    gallery: [
      {
        url: '/src/assets/images/orlando_rp_cover_1796473727524.jpg',
        alt: 'Cenário noturno atmosférico de ORLANDO RP',
        caption: 'Atmosfera urbana e direção ambiental para narrativa em comunidade.',
      },
    ],
    externalUrl: null,
    linkLabel: 'Explorar projeto',
  },
  {
    id: 'didygram',
    index: '04',
    title: 'DIDYGRAM',
    category: 'Produto Digital',
    statusLabel: 'Em conceção & prototipagem',
    shortDescription:
      'Projeto digital focado em experiência social e partilha visual moderna, pensado com estética limpa e foco na simplicidade de utilização.',
    fullDescription:
      'DIDYGRAM representa uma exploração no domínio de aplicações e plataformas digitais orientadas à ligação entre pessoas e conteúdos visuais. O conceito procura privilegiar fluidez, design minimalista e experiência intuitiva no telemóvel e computador.',
    objective:
      'Desenhar uma experiência digital coesa, rápida e visualmente cuidada para comunicação e partilha.',
    technologies: null,
    technologiesNote: 'Stack tecnológica em fase de estudo e validação.',
    focusAreas: ['Design de Interface', 'Experiência Mobile', 'Produto Digital'],
    imageUrl: '/src/assets/images/didygram_cover_1796474567711.jpg',
    imageAlt: 'Capa minimalista tecnológica do projeto DIDYGRAM',
    gallery: [
      {
        url: '/src/assets/images/didygram_cover_1796474567711.jpg',
        alt: 'Estudo de dispositivo e interface DIDYGRAM',
        caption: 'Estética de vidro escuro e foco na fluidez móvel.',
      },
      {
        url: '/src/assets/images/studio_glass_detail_1796474568317.jpg',
        alt: 'Estudo ótico de refração DIDYGRAM',
        caption: 'Linguagem de transparências e profundidade para componentes de interface.',
      },
    ],
    externalUrl: null,
    linkLabel: 'Explorar projeto',
  },
  {
    id: 'outros-projetos-futuros',
    index: '05',
    title: 'Outros projetos futuros',
    category: 'Futuro',
    statusLabel: 'Laboratório de ideias',
    shortDescription:
      'Espaço reservado para novas plataformas web, estudos criativos e iniciativas empreendedoras atualmente em fase de investigação.',
    fullDescription:
      'Novas ideias continuam a ser estruturadas na interseção entre tecnologia, economia digital e criatividade. Esta secção acompanha o crescimento contínuo do portfólio sem antecipar promessas ou resultados ainda não realizados.',
    objective:
      'Acolher futuras iniciativas assim que concluírem o seu ciclo de conceção e validação.',
    technologies: null,
    technologiesNote: 'Definidas conforme a natureza de cada nova iniciativa.',
    focusAreas: ['Inovação Digital', 'Investigação', 'Novas Parcerias'],
    imageUrl: '/src/assets/images/studio_glass_detail_1796474568317.jpg',
    imageAlt: 'Prisma ótico representando futuros projetos digitais',
    gallery: [
      {
        url: '/src/assets/images/studio_glass_detail_1796474568317.jpg',
        alt: 'Prisma ótico e luz para futuros lançamentos',
        caption: 'Novas ideias em maturação entre tecnologia, design e pensamento estratégico.',
      },
    ],
    externalUrl: null,
    linkLabel: 'Explorar projeto',
    isUpcoming: true,
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 'pensamento-critico-era-algoritmos',
    index: '01',
    title: 'Independência intelectual na era da atenção fragmentada',
    category: 'Filosofia',
    formatLabel: 'Ensaio & Reflexão',
    excerpt:
      'Porque pensar com profundidade se tornou uma vantagem rara quando tudo ao nosso redor disputa segundos da nossa atenção.',
    coverImageUrl: '/src/assets/images/library_philosophy_cover_1796474567236.jpg',
    coverImageAlt: 'Mesa de estudo com livros e luz natural',
    bodyParagraphs: [
      'Vivemos rodeados de informação imediata, mas a abundância de dados não produz automaticamente clareza. Quando o ritmo do consumo supera o ritmo da reflexão, confundimos opinião repetida com pensamento próprio.',
      'Desenvolver independência intelectual exige disciplina silenciosa: saber abrandar, formular perguntas difíceis, ler fontes diversas entre filosofia, história e psicologia e testar ideias contra a realidade antes de as adotar.',
      'Na criação digital, essa postura traduz-se em intenção. Projetos relevantes nascem quando sabemos exatamente porque existem e que experiência humana querem melhorar.',
    ],
    keyQuestions: [
      'Que parte das nossas decisões nasce de reflexão própria e não de hábito?',
      'Como preservar espaço para estudo profundo num ambiente digital acelerado?',
    ],
  },
  {
    id: 'psicologia-da-interface-calma',
    index: '02',
    title: 'A psicologia da clareza visual nas interfaces digitais',
    category: 'Psicologia',
    formatLabel: 'Investigação UX',
    excerpt:
      'Como o espaçamento, o contraste e o movimento natural reduzem a fricção cognitiva e criam confiança imediata.',
    coverImageUrl: '/src/assets/images/didygram_cover_1796474567711.jpg',
    coverImageAlt: 'Dispositivo minimalista em superfície escura',
    bodyParagraphs: [
      'Cada elemento numa página exige esforço de interpretação. Quando um ecrã tenta gritar todas as informações ao mesmo tempo, o utilizador sente cansaço antes mesmo de compreender a proposta.',
      'A estética inspirada em vidro físico, profundidade subtil e hierarquia tipográfica clara respeita o modo como a perceção humana organiza o espaço: primeiro o essencial, depois o detalhe.',
      'Boas interfaces não exibem complexidade; absorvem a complexidade para devolver tranquilidade e controlo a quem navega.',
    ],
    keyQuestions: [
      'O que pode ser removido sem perder significado?',
      'O movimento ajuda a orientar o olhar ou apenas distrai?',
    ],
  },
  {
    id: 'tecnologia-e-criacao-a-partir-de-angola',
    index: '03',
    title: 'Construir padrão internacional a partir de Angola',
    category: 'Tecnologia',
    formatLabel: 'Nota Estratégica',
    excerpt:
      'Reflexão sobre criação independente, exigência técnica e o papel da ambição disciplinada no ecossistema digital.',
    coverImageUrl: '/src/assets/images/orlando_rp_cover_1796473727524.jpg',
    coverImageAlt: 'Perspetiva urbana noturna com iluminação discreta',
    bodyParagraphs: [
      'A geografia já não limita o padrão de qualidade a que um criador digital se pode propor. As mesmas linguagens, princípios de design e ferramentas estão ao alcance de quem estuda com rigor e pratica com consistência.',
      'Mais do que esperar condições perfeitas, importa construir portfólio, documentar ideias e tratar cada projeto próprio com o nível de exigência de uma equipa internacional.',
    ],
    keyQuestions: [
      'Qual é o padrão mínimo de qualidade que aceitamos no nosso próprio trabalho?',
      'Como transformar aprendizagem autodidata em ativos digitais concretos?',
    ],
  },
  {
    id: 'economia-da-disciplina-e-tempo',
    index: '04',
    title: 'Economia pessoal da atenção, tempo e esforço criativo',
    category: 'Economia & Sociedade',
    formatLabel: 'Caderno de Ideias',
    excerpt:
      'Paralelos entre alocação de recursos económicos e gestão consciente de energia intelectual no desenvolvimento de projetos.',
    coverImageUrl: '/src/assets/images/orlando_filosofando_cover_1796473726111.jpg',
    coverImageAlt: 'Caderno aberto e caneta em pedra escura',
    bodyParagraphs: [
      'Assim como a economia estuda a alocação de recursos escassos, a vida criativa depende de como investimos atenção e tempo — os dois ativos mais limitados de qualquer pessoa.',
      'Dispersar energia por dezenas de ideias sem acabamento raramente gera valor. Escolher poucos pilares, aprofundá-los com método e compreender as dinâmicas sociais ao redor multiplica o impacto de longo prazo.',
    ],
    keyQuestions: [
      'Onde está a gerar maior retorno o tempo dedicado ao estudo hoje?',
      'Que compromissos merecem consistência ao longo de anos?',
    ],
  },
  {
    id: 'metodo-cientifico-na-criatividade',
    index: '05',
    title: 'Observação, hipótese e iteração: ciência aplicada ao design',
    category: 'Ciência & Ideias',
    formatLabel: 'Artigo & Método',
    excerpt:
      'Porque experimentar, testar e corrigir hipóteses visuais e funcionais produz experiências digitais mais honestas.',
    coverImageUrl: '/src/assets/images/studio_glass_detail_1796474568317.jpg',
    coverImageAlt: 'Prisma ótico refratando feixe de luz',
    bodyParagraphs: [
      'A criatividade muitas vezes é confundida com inspiração aleatória. Na prática, aproximar a criação digital do método científico — observar um problema, formular uma hipótese de interface e testar o comportamento real — traz clareza enorme.',
      'Cada iteração elimina ruído, valida a legibilidade no mundo real e aproxima a ideia original da sua forma mais precisa.',
    ],
    keyQuestions: [
      'Que suposição sobre o utilizador ainda não foi testada na prática?',
      'Como equilibrar intuição estética com verificação rigorosa?',
    ],
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    index: '01',
    iconKey: 'design',
    category: 'Criação & Design',
    title: 'Design Gráfico',
    summary:
      'Construção de identidades visuais limpas, equilíbrio tipográfico e composições orientadas pela sobriedade estética.',
    approach: 'Aplicado na conceção visual de projetos e materiais digitais.',
    focusMarkers: ['Identidade Visual', 'Tipografia Editorial', 'Composição'],
  },
  {
    index: '02',
    iconKey: 'web',
    category: 'Engenharia & Tech',
    title: 'Desenvolvimento Web',
    summary:
      'Estruturação de interfaces modernas, responsivas e acessíveis, com atenção ao detalhe visual, gestos e fluidez.',
    approach: 'Prática contínua na criação de experiências digitais sob medida.',
    focusMarkers: ['Interfaces Responsivas', 'Acessibilidade', 'Interação'],
  },
  {
    index: '03',
    iconKey: 'tech',
    category: 'Engenharia & Tech',
    title: 'Tecnologia',
    summary:
      'Exploração ativa de ferramentas digitais, plataformas modernas e ecossistemas web para materializar conceitos.',
    approach: 'Aprendizagem autodidata aplicada a desafios reais de produto.',
    focusMarkers: ['Ecossistemas Web', 'Arquitetura Digital', 'Inovação'],
  },
  {
    index: '04',
    iconKey: 'creativity',
    category: 'Criação & Design',
    title: 'Criatividade Digital',
    summary:
      'Desenvolvimento de conceitos originais que combinam estética contemporânea, narrativa visual e personalidade.',
    approach: 'Conexão entre ideia, direção artística e formato interativo.',
    focusMarkers: ['Direção Criativa', 'Narrativa Visual', 'Conceito'],
  },
  {
    index: '05',
    iconKey: 'research',
    category: 'Pensamento & Estratégia',
    title: 'Investigação',
    summary:
      'Análise estruturada de temas ligados à tecnologia, economia, história, sociologia e psicologia.',
    approach: 'Base de pensamento crítico para fundamentar projetos e ensaios.',
    focusMarkers: ['Pensamento Crítico', 'Análise', 'Síntese'],
  },
  {
    index: '06',
    iconKey: 'communication',
    category: 'Pensamento & Estratégia',
    title: 'Comunicação',
    summary:
      'Expressão clara de ideias complexas, escrita organizada e diálogo construtivo com audiências e comunidades.',
    approach: 'Presente na vertente editorial e na articulação de projetos.',
    focusMarkers: ['Escrita Editorial', 'Clareza', 'Comunidade'],
  },
];

export type SocialPlatformId = 'linkedin' | 'github' | 'tiktok';

export interface SocialChannelConfig {
  id: SocialPlatformId;
  label: string;
  /** Preencha com o link confirmado (ex: "https://linkedin.com/in/...") para exibir publicamente */
  url: string | null;
}

export const SOCIAL_CHANNELS: SocialChannelConfig[] = [
  { id: 'linkedin', label: 'LinkedIn', url: null },
  { id: 'github', label: 'GitHub', url: null },
  { id: 'tiktok', label: 'TikTok', url: null },
];

export const CONTACT_INFO: ContactInfoConfig = {
  instagramHandle: '@alfredo.clean',
  instagramUrl: 'https://www.instagram.com/alfredo.clean/',
  whatsappNumber: '+244 933 239 701',
  whatsappDefaultMessage:
    'Olá Orlando, entro em contacto através do seu portfólio digital.',
  professionalEmail: 'orlandoalfredo46@gmail.com',
  professionalEmailPlaceholder: 'Email profissional a configurar brevemente',
  whatsappPlaceholder: 'Número de WhatsApp a configurar brevemente',
  locationLabel: 'Angola · Aberto a colaborações e projetos digitais',
};

export const DEFAULT_CUSTOM_ITEMS: CustomContentItem[] = [];

export function getDefaultPortfolioState(): PortfolioContentState {
  return {
    identity: {
      ...SITE_IDENTITY,
      portrait: { ...SITE_IDENTITY.portrait },
    },
    contact: { ...CONTACT_INFO },
    projects: PROJECTS.map((p) => ({
      ...p,
      focusAreas: [...p.focusAreas],
      gallery: p.gallery.map((g) => ({ ...g })),
      technologies: p.technologies ? [...p.technologies] : null,
    })),
    publications: PUBLICATIONS.map((pub) => ({
      ...pub,
      bodyParagraphs: [...pub.bodyParagraphs],
      keyQuestions: [...pub.keyQuestions],
    })),
    skills: SKILL_DOMAINS.map((s) => ({
      ...s,
      focusMarkers: [...s.focusMarkers],
    })),
    customItems: [],
    socials: SOCIAL_CHANNELS.map((s) => ({ ...s })),
  };
}
