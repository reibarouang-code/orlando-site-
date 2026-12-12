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
  | 'contactos'
  | 'privacidade'
  | 'demo-estudo-editorial'
  | 'demo-landing-minimal'
  | 'demo-social-grid'
  | 'demo-catalogo-luxo';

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
  videoUrl?: string | null;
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
  videoUrl?: string | null;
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
  descriptor: 'DIGITAL CREATIVE',
  role: 'Diretor Criativo & Designer de Produto',
  location: 'Kilamba, Angola · Local & Internacional',
  headline: 'Design digital, web e presença social com estética atemporal.',
  subheadline:
    'Direção visual, desenvolvimento web e sistemas digitais concebidos no Kilamba para marcas em Angola e no estrangeiro que valorizam rigor, clareza e forma.',
  footerQuote: 'Menos ruído, mais intenção e forma.',
  portrait: {
    /** Espaço reservado para fotografia oficial do Orlando Alfredo — preservada intacta */
    imageUrl:
      '/assets/aistudio/Gemini_Generated_Image_mj5yjdmj5yjdmj5y_5275b435.jfif',
    imageAlt: 'Orlando Alfredo — Digital Creative',
    placeholderTitle: 'Orlando Alfredo',
    placeholderSubtitle:
      'Espaço reservado para fotografia oficial do Orlando Alfredo — Kilamba, Angola.',
  },
};

export const PROFILE_DATA = {
  name: 'Orlando',
  identity: 'Digital Creative',
  location: 'Kilamba, Angola',
  summary:
    'Criador digital e designer de interfaces baseado no Kilamba, Angola, com atuação local e internacional. Encaro o design editorial, a engenharia frontend e o pensamento estratégico como instrumentos complementares para transformar ideias em experiências digitais sólidas.',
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
    'Consolidar um estúdio criativo independente de referência internacional a partir do Kilamba, Angola, lançar produtos digitais com propósito real e colaborar com marcas que valorizem rigor intelectual e qualidade estética.',
};

export const MANIFESTO_CONTENT = {
  kicker: 'Manifesto & Direção Criativa',
  title: 'Simplicidade que permanece quando o ruído passa.',
  lead: 'Acredito que um bom projeto digital não precisa de efeitos baratos nem de promessas exageradas. A clareza visual, a tipografia bem proporcionada e o respeito por quem navega são o que constrói confiança real.',
  paragraphs: [
    'A partir do Kilamba, em Angola, desenho e programo experiências digitais pensadas tanto para negócios locais como para equipas internacionais — unindo estética editorial escura, tato moderno e execução direta sem camadas desnecessárias.',
    'Em vez de seguir fórmulas visuais descartáveis ou simular históricos que não existiram, prefiro mostrar na prática como a arquitetura funciona: através de protótipos navegáveis, código limpo e atenção obsessiva a cada detalhe.',
  ],
  pillars: [
    {
      index: '01',
      title: 'Clareza antes de ornamento',
      text: 'Cada elemento no ecrã existe para orientar a leitura, reforçar a identidade da marca e facilitar a decisão.',
    },
    {
      index: '02',
      title: 'Acabamento de estúdio',
      text: 'Do alinhamento tipográfico ao desempenho no telemóvel, cada secção é verificada ao pormenor.',
    },
    {
      index: '03',
      title: 'Execução transparente',
      text: 'Comunicação direta pelo WhatsApp, prazos reais e investimento claro por nível de entrega.',
    },
  ],
  imageUrl: '/src/assets/images/manifesto_studio_space_1797107278557.jpg',
  imageAlt: 'Ambiente editorial minimalista de direção criativa com caderno e luz natural',
  originLabel: 'Kilamba, Angola · Atuação Local & Internacional',
} as const;

export const ABOUT_SECTION_META = {
  coverImageUrl: '/src/assets/images/manifesto_studio_space_1797107278557.jpg',
  coverImageAlt: 'Espaço de trabalho editorial minimalista com luz natural e livro encadernado',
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
        caption: 'Direção estética principal — contraste escuro e acabamento monocromático discreto.',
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
    'Olá Orlando, vi o teu portfólio e gostaria de falar contigo!',
  professionalEmail: 'orlandoalfredo46@gmail.com',
  professionalEmailPlaceholder: 'Email profissional a configurar brevemente',
  whatsappPlaceholder: 'Número de WhatsApp a configurar brevemente',
  locationLabel: 'Kilamba, Angola · Atuação local e internacional',
};

export const DEFAULT_CUSTOM_ITEMS: CustomContentItem[] = [];

export const FALLBACK_WHATSAPP_NUMBER = '+244 933 239 701';

export const PAYPAY_DETAILS = {
  methodName: 'PayPay',
  entity: '10116',
  reference: '933239701',
} as const;

export type PlanTierId = 'basico' | 'medio' | 'premium' | 'plus';

export interface ServicePlanTier {
  id: PlanTierId;
  name: 'Básico' | 'Médio' | 'Premium' | 'Plus';
  priceLabel: string;
  deliverables: string;
  recommended?: boolean;
}

export type ServiceId =
  | 'identidade-visual'
  | 'criacao-sites'
  | 'redes-sociais'
  | 'automacao';

export interface ServiceCatalogItem {
  id: ServiceId;
  title: string;
  shortTitle: string;
  subtitle: string;
  startingPrice: string;
  imageUrl: string;
  imageAlt: string;
  videoUrl?: string | null;
  plans: ServicePlanTier[];
}

export const SERVICE_PLANS: ServiceCatalogItem[] = [
  {
    id: 'identidade-visual',
    title: 'Identidade Visual & Branding',
    shortTitle: 'Identidade Visual',
    subtitle:
      'Posicionamento visual memorável, coerência estética e presença de alto padrão para a sua marca.',
    startingPrice: '15.000 Kz',
    imageUrl: '/src/assets/images/service_design_atelier_1797107276734.jpg',
    imageAlt: 'Cartões de identidade visual em papel texturado escuro sobre pedra grafite',
    plans: [
      {
        id: 'basico',
        name: 'Básico',
        priceLabel: '15.000 Kz',
        deliverables:
          'Logótipo principal, paleta de cores e versão de perfil.',
      },
      {
        id: 'medio',
        name: 'Médio',
        priceLabel: '28.000 Kz',
        deliverables:
          'Logótipo + variações, tipografia e kit para redes sociais.',
      },
      {
        id: 'premium',
        name: 'Premium',
        priceLabel: '45.000 Kz',
        recommended: true,
        deliverables:
          'Identidade visual completa, kit de artes base e guia rápido de marca.',
      },
      {
        id: 'plus',
        name: 'Plus',
        priceLabel: '70.000 Kz',
        deliverables:
          'Identidade total, brandbook, peças promocionais e prioridade máxima.',
      },
    ],
  },
  {
    id: 'criacao-sites',
    title: 'Criação de Sites',
    shortTitle: 'Criação de Sites',
    subtitle:
      'Interfaces responsivas em padrão internacional, rápidas no telemóvel e orientadas a gerar pedidos no WhatsApp.',
    startingPrice: '15.000 Kz',
    imageUrl: '/src/assets/images/service_web_editorial_1797107277063.jpg',
    imageAlt: 'Computador de estúdio exibindo site editorial monocromático com luz natural',
    plans: [
      {
        id: 'basico',
        name: 'Básico',
        priceLabel: '15.000 Kz',
        deliverables:
          'Página única / link-bio profissional responsivo com botão para WhatsApp.',
      },
      {
        id: 'medio',
        name: 'Médio',
        priceLabel: '30.000 Kz',
        deliverables:
          'Landing page estratégica completa com foco em conversão e CTA.',
      },
      {
        id: 'premium',
        name: 'Premium',
        priceLabel: '55.000 Kz',
        recommended: true,
        deliverables:
          'Site completo multi-secções ou catálogo/portfólio otimizado para mobile e PC.',
      },
      {
        id: 'plus',
        name: 'Plus',
        priceLabel: '85.000 Kz',
        deliverables:
          'Site completo com estrutura avançada, SEO base, performance e prioridade.',
      },
    ],
  },
  {
    id: 'redes-sociais',
    title: 'Gestão de Redes Sociais',
    shortTitle: 'Redes Sociais',
    subtitle:
      'Direção criativa, consistência de publicação e criativos pensados para atrair atenção qualificada e vendas.',
    startingPrice: '15.000 Kz',
    imageUrl: '/src/assets/images/service_social_direction_1797107277679.jpg',
    imageAlt: 'Telemóvel com grelha visual monocromática e folhas de contacto em mesa de pedra',
    plans: [
      {
        id: 'basico',
        name: 'Básico',
        priceLabel: '15.000 Kz',
        deliverables:
          '6 artes/criativos estratégicos + legendas prontas para publicar.',
      },
      {
        id: 'medio',
        name: 'Médio',
        priceLabel: '28.000 Kz',
        deliverables:
          '12 artes/criativos, calendário de publicação e otimização de bio/destaques.',
      },
      {
        id: 'premium',
        name: 'Premium',
        priceLabel: '45.000 Kz',
        recommended: true,
        deliverables:
          '20 artes/criativos, estratégia de conteúdo para vendas e acompanhamento.',
      },
      {
        id: 'plus',
        name: 'Plus',
        priceLabel: '75.000 Kz',
        deliverables:
          'Produção mensal reforçada, criativos de alto impacto, resposta rápida e prioridade.',
      },
    ],
  },
  {
    id: 'automacao',
    title: 'Automação & Soluções Digitais',
    shortTitle: 'Automação Digital',
    subtitle:
      'Atendimento rápido, qualificação automática de clientes e fluxos digitais que trabalham 24 horas pela sua marca.',
    startingPrice: '15.000 Kz',
    imageUrl: '/src/assets/images/service_automation_studio_1797107276850.jpg',
    imageAlt: 'Blocos de vidro fumado e cilindros metálicos escovados representando módulos de automação',
    plans: [
      {
        id: 'basico',
        name: 'Básico',
        priceLabel: '15.000 Kz',
        deliverables:
          'Configuração inicial de mensagens automáticas e respostas rápidas no WhatsApp.',
      },
      {
        id: 'medio',
        name: 'Médio',
        priceLabel: '28.000 Kz',
        deliverables:
          'Fluxo de atendimento estruturado para organizar leads e pedidos.',
      },
      {
        id: 'premium',
        name: 'Premium',
        priceLabel: '45.000 Kz',
        recommended: true,
        deliverables:
          'Automação completa de atendimento e integração de fluxos digitais.',
      },
      {
        id: 'plus',
        name: 'Plus',
        priceLabel: '70.000 Kz',
        deliverables:
          'Sistema de automação avançado, ajustes contínuos e suporte prioritário.',
      },
    ],
  },
];

export interface CaseStudyItem {
  id: string;
  category: string;
  title: string;
  whatWasDone: string;
  result: string;
  priceOrValue: string | null;
  imageUrl: string | null;
  imageAlt: string;
  videoUrl?: string | null;
  isDemo?: boolean;
  demoRoute?: PageId;
}

export interface InteractiveDemoSpec {
  id: string;
  pageId: PageId;
  routePath: string;
  index: string;
  category: string;
  title: string;
  subtitle: string;
  highlights: string[];
  imageUrl: string;
  imageAlt: string;
  linkedServiceId: ServiceId;
}

export const INTERACTIVE_DEMOS: InteractiveDemoSpec[] = [
  {
    id: 'estudo-editorial',
    pageId: 'demo-estudo-editorial',
    routePath: '/demos/estudo-editorial',
    index: '01',
    category: 'Design Editorial & Web',
    title: 'Estudo Editorial Clássico',
    subtitle:
      'Protótipo interativo de revista e portfólio de marca com alternância de capítulos, prévia tipográfica e moldura Liquid Glass.',
    highlights: [
      'Selector interativo de capítulos editoriais em tempo real',
      'Controlo ao vivo de escala de leitura e contraste serifado',
      'Demonstração técnica — conceito construído para teste',
    ],
    imageUrl: '/src/assets/images/demo_luxury_editorial_1797107277679.jpg',
    imageAlt: 'Livro editorial aberto em tipografia clássica com peça em vidro fumado',
    linkedServiceId: 'identidade-visual',
  },
  {
    id: 'landing-minimal',
    pageId: 'demo-landing-minimal',
    routePath: '/demos/landing-minimal',
    index: '02',
    category: 'Criação de Sites',
    title: 'Landing Page Minimalista de Conversão',
    subtitle:
      'Experiência web focada em clareza imediata, simulador prático de escopo por tipo de projeto e encaminhamento direto ao WhatsApp.',
    highlights: [
      'Simulador funcional de prazo e formato de página web',
      'Troca instantânea de enquadramento visual de abertura',
      'Demonstração técnica — conceito construído para teste',
    ],
    imageUrl: '/src/assets/images/service_web_editorial_1797107277063.jpg',
    imageAlt: 'Portátil exibindo interface minimalista sobre secretária escura',
    linkedServiceId: 'criacao-sites',
  },
  {
    id: 'social-grid',
    pageId: 'demo-social-grid',
    routePath: '/demos/social-grid',
    index: '03',
    category: 'Gestão de Redes Sociais',
    title: 'Grelha & Direção Visual Instagram',
    subtitle:
      'Simulador de feed editorial onde o visitante pode clicar em cada peça, alternar formatos de carrossel e ver a estrutura de legenda.',
    highlights: [
      'Grelha clicável de 6 publicações conceituais coerentes',
      'Pré-visualização de slides, bio e destaques de perfil',
      'Demonstração técnica — conceito construído para teste',
    ],
    imageUrl: '/src/assets/images/service_social_direction_1797107277679.jpg',
    imageAlt: 'Smartphone exibindo grelha fotográfica monocromática com folhas de contacto',
    linkedServiceId: 'redes-sociais',
  },
  {
    id: 'catalogo-luxo',
    pageId: 'demo-catalogo-luxo',
    routePath: '/demos/catalogo-luxo',
    index: '04',
    category: 'Produto & Identidade Digital',
    title: 'Catálogo & Experiência de Produto',
    subtitle:
      'Montra interativa escura para marcas autorais e coleções digitais com filtragem por linha, ficha de especificações e fluxo PayPay.',
    highlights: [
      'Filtro interativo entre peças e linhas conceituais',
      'Painel de ficha técnica com pré-simulação de pedido PayPay',
      'Demonstração técnica — conceito construído para teste',
    ],
    imageUrl: '/src/assets/images/service_design_atelier_1797107276734.jpg',
    imageAlt: 'Cartões escuros e caderno em linho preto sobre pedra de ardósia',
    linkedServiceId: 'identidade-visual',
  },
];

export const DEMO_CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'demo-estudo-editorial',
    category: 'Design Editorial & Web',
    title: 'Estudo Editorial Clássico (Demo Interativa)',
    whatWasDone:
      'Conceito demonstrativo de direção editorial com contraste serifado, grelha limpa e troca interativa de capítulos.',
    result:
      'Demo interativa — navegue capítulos, teste tipografia e avalie o ritmo de leitura em /demos/estudo-editorial.',
    priceOrValue: 'Desde 15.000 Kz',
    imageUrl: '/src/assets/images/demo_luxury_editorial_1797107277679.jpg',
    imageAlt: 'Monografia aberta ao lado de objeto escultórico em vidro escuro',
    isDemo: true,
    demoRoute: 'demo-estudo-editorial',
  },
  {
    id: 'demo-landing-minimal',
    category: 'Criação de Sites',
    title: 'Landing Minimalista de Conversão (Demo Interativa)',
    whatWasDone:
      'Modelo funcional de página única com simulador de escopo web, hierarquia de leitura e botão direto para WhatsApp.',
    result:
      'Demo interativa — experimente o simulador e o layout responsivo em /demos/landing-minimal.',
    priceOrValue: 'Desde 15.000 Kz',
    imageUrl: '/src/assets/images/service_web_editorial_1797107277063.jpg',
    imageAlt: 'Portátil em mesa escura exibindo interface editorial monocromática',
    isDemo: true,
    demoRoute: 'demo-landing-minimal',
  },
  {
    id: 'demo-social-grid',
    category: 'Redes Sociais',
    title: 'Sistema Visual de Feed Instagram (Demo Interativa)',
    whatWasDone:
      'Protótipo clicável de grelha mensal minimalista, estrutura de legendas e organização visual de destaques.',
    result:
      'Demo interativa — inspecione publicações, slides e bio ao vivo em /demos/social-grid.',
    priceOrValue: 'Desde 15.000 Kz',
    imageUrl: '/src/assets/images/service_social_direction_1797107277679.jpg',
    imageAlt: 'Telemóvel e folhas de contacto em fotografia monocromática de estúdio',
    isDemo: true,
    demoRoute: 'demo-social-grid',
  },
  {
    id: 'demo-catalogo-luxo',
    category: 'Identidade Visual',
    title: 'Catálogo & Papelaria Executiva (Demo Interativa)',
    whatWasDone:
      'Exploração de marca aplicada a papelaria tátil escura, catálogo interativo por coleção e simulação de encomenda.',
    result:
      'Demo interativa — explore os filtros de catálogo e detalhes em /demos/catalogo-luxo.',
    priceOrValue: 'Desde 15.000 Kz',
    imageUrl: '/src/assets/images/service_design_atelier_1797107276734.jpg',
    imageAlt: 'Conjunto editorial de cartões escuros e caderno minimalista sobre pedra',
    isDemo: true,
    demoRoute: 'demo-catalogo-luxo',
  },
  {
    id: 'demo-automacao-modular',
    category: 'Automação',
    title: 'Arquitetura de Atendimento & Fluxos WhatsApp',
    whatWasDone:
      'Estudo visual e fluxograma modular de respostas rápidas, organização de pedidos e encaminhamento inteligente.',
    result:
      'Conceito demonstrativo de organização operacional disponível para adaptação a negócios locais ou remotos.',
    priceOrValue: 'Desde 15.000 Kz',
    imageUrl: '/src/assets/images/service_automation_studio_1797107276850.jpg',
    imageAlt: 'Módulos geométricos em vidro fumado e metal escovado alinhados sobre ardósia',
    isDemo: true,
  },
  {
    id: 'demo-gaming-luxora',
    category: 'Branding & Gaming',
    title: 'Exploração Criativa LUXORA GAMING',
    whatWasDone:
      'Estudo visual autoral para comunidade gaming em alto contraste escuro, capas promocionais e identidade modular.',
    result:
      'Conceito autoral desenvolvido como direção estética comunitária sem ruído visual excessivo.',
    priceOrValue: 'Desde 28.000 Kz',
    imageUrl: '/src/assets/images/luxora_gaming_cover_1796473724793.jpg',
    imageAlt: 'Direção visual escura e minimalista para o conceito LUXORA GAMING',
    isDemo: true,
  },
  {
    id: 'demo-produto-didygram',
    category: 'Criação de Sites',
    title: 'Exploração de Interface DIDYGRAM',
    whatWasDone:
      'Protótipo conceitual de interface móvel estilo Liquid Glass com foco em leitura limpa e fluidez tátil.',
    result:
      'Conceito autoral focado na ergonomia do telemóvel e simplicidade estrutural.',
    priceOrValue: 'Desde 30.000 Kz',
    imageUrl: '/src/assets/images/didygram_cover_1796474567711.jpg',
    imageAlt: 'Dispositivo móvel em vidro escuro destacando conceito de interface minimalista',
    isDemo: true,
  },
  {
    id: 'demo-comunidade-orlando-rp',
    category: 'Redes Sociais',
    title: 'Direção Ambiental ORLANDO RP',
    whatWasDone:
      'Conceito autoral de narrativa urbana interativa com guia visual consistente para peças comunitárias e anúncios.',
    result:
      'Exploração visual focada em coesão estética e clareza na comunicação comunitária.',
    priceOrValue: 'Desde 15.000 Kz',
    imageUrl: '/src/assets/images/orlando_rp_cover_1796473727524.jpg',
    imageAlt: 'Cenário urbano atmosférico da iniciativa autoral ORLANDO RP',
    isDemo: true,
  },
];

export const PARTNERSHIPS_CONTENT = {
  kicker: 'Colaborações & Marcas',
  title: 'Parcerias & Patrocínios',
  description:
    'Aberto a parcerias estratégicas, projetos conjuntos e patrocínios com marcas, equipas, criadores e empresas que procuram direção criativa, interfaces web e automação a partir do Kilamba para dentro e fora de Angola.',
  highlights: [
    'Parcerias de co-produção',
    'Patrocínio de marcas/projetos',
    'Indicações comissionadas',
  ],
  ctaLabel: 'Propor Parceria ou Patrocínio',
  bannerImageUrl: '/src/assets/images/partnerships_banner_visual_1796586511867.jpg',
  bannerImageAlt:
    'Ambiente de estúdio criativo moderno para reuniões de parcerias estratégicas e patrocínios',
} as const;

export interface EditorialServicePanel {
  id: 'criacao-sites' | 'design-digital' | 'redes-sociais' | 'automacao';
  romanNumeral: 'I' | 'II' | 'III' | 'IV';
  variant: 'web' | 'design' | 'social' | 'automation';
  title: string;
  description: string;
  deliverables: string[];
  linkedServiceId: ServiceId;
  startingPrice: string;
  imageUrl: string;
  imageAlt: string;
  videoUrl?: string | null;
}

export const STUDIO_SERVICES_SHOWCASE: EditorialServicePanel[] = [
  {
    id: 'criacao-sites',
    romanNumeral: 'I',
    variant: 'web',
    title: 'Criação de Sites',
    description:
      'Arquitetura web pensada para leitura fluida, carregamento ágil no telemóvel e caminhos claros até ao contacto direto.',
    deliverables: [
      'Design responsivo sob medida (Desktop & Mobile)',
      'Estrutura editorial limpa e navegação suave',
      'Integração direta com WhatsApp, PayPay e Supabase',
    ],
    linkedServiceId: 'criacao-sites',
    startingPrice: '15.000 Kz',
    imageUrl: '/src/assets/images/service_web_editorial_1797107277063.jpg',
    imageAlt: 'Portátil em mesa de pedra exibindo interface editorial monocromática',
  },
  {
    id: 'design-digital',
    romanNumeral: 'II',
    variant: 'design',
    title: 'Design Digital',
    description:
      'Sistemas visuais sóbrios e identidades que dão peso, coerência e reconhecimento imediato em qualquer ponto de contacto.',
    deliverables: [
      'Logótipo, variações e sistema tipográfico',
      'Direção de arte, paleta e guia rápido de uso',
      'Peças gráficas para lançamento e papelaria digital',
    ],
    linkedServiceId: 'identidade-visual',
    startingPrice: '15.000 Kz',
    imageUrl: '/src/assets/images/service_design_atelier_1797107276734.jpg',
    imageAlt: 'Cartões de marca escuros e caderno em linho preto sobre pedra natural',
  },
  {
    id: 'redes-sociais',
    romanNumeral: 'III',
    variant: 'social',
    title: 'Gestão de Redes Sociais',
    description:
      'Curadoria de feed, linguagem visual consistente e calendário pensado para transformar atenção em conversas reais.',
    deliverables: [
      'Grelha editorial alinhada à identidade da marca',
      'Criativos gráficos e textos diretos sem ruído',
      'Organização de destaques, bio e ritmo de publicação',
    ],
    linkedServiceId: 'redes-sociais',
    startingPrice: '15.000 Kz',
    imageUrl: '/src/assets/images/service_social_direction_1797107277679.jpg',
    imageAlt: 'Smartphone exibindo grelha minimalista ao lado de folhas de contacto fotográficas',
  },
  {
    id: 'automacao',
    romanNumeral: 'IV',
    variant: 'automation',
    title: 'Automação & Fluxos Digitais',
    description:
      'Organização inteligente de atendimento, respostas rápidas no WhatsApp e fluxos que poupam tempo todos os dias.',
    deliverables: [
      'Triagem inicial e encaminhamento claro de pedidos',
      'Mensagens automáticas estruturadas por serviço',
      'Ligação prática entre formulários, site e atendimento',
    ],
    linkedServiceId: 'automacao',
    startingPrice: '15.000 Kz',
    imageUrl: '/src/assets/images/service_automation_studio_1797107276850.jpg',
    imageAlt: 'Módulos geométricos em vidro escuro e metal escovado alinhados sobre concreto',
  },
];

export interface WorkProcessStep {
  number: string;
  title: string;
  summary: string;
}

export const WORK_PROCESS_STEPS: WorkProcessStep[] = [
  {
    number: '01',
    title: 'Briefing & Alinhamento',
    summary:
      'Conversamos sobre os objetivos reais da sua marca, público e prioridades — definindo escopo, referências e prazos antes de iniciar qualquer execução.',
  },
  {
    number: '02',
    title: 'Estrutura & Direção Visual',
    summary:
      'Defino a arquitetura das secções, a hierarquia tipográfica, os enquadramentos fotográficos e a linguagem visual para validação conjunta.',
  },
  {
    number: '03',
    title: 'Construção & Refinamento',
    summary:
      'Desenvolvo as peças gráficas, páginas web responsivas ou fluxos digitais com rondas focadas de revisão e atenção fina ao desempenho.',
  },
  {
    number: '04',
    title: 'Entrega & Acompanhamento',
    summary:
      'Publicação otimizada ou entrega organizada de ficheiros finais e acessos, mantendo acompanhamento próximo para dúvidas e ajustes iniciais.',
  },
];

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'prazos',
    question: 'Quais são os prazos médios de entrega?',
    answer:
      'Peças de identidade visual e pacotes de redes sociais ficam prontos entre 3 e 7 dias úteis. Landing pages e sites completos variam entre 5 e 14 dias úteis, consoante a dimensão acordada no briefing inicial.',
  },
  {
    id: 'pagamento',
    question: 'Como funciona o pagamento via PayPay ou transferência?',
    answer:
      'Pode adjudicar diretamente pelo PayPay utilizando a Entidade 10116 e a Referência 933239701, enviando o comprovativo no WhatsApp (+244 933 239 701) para arranque imediato. Projetos completos também podem ser divididos em duas etapas acordadas previamente.',
  },
  {
    id: 'demos',
    question: 'As demos do portfólio são clientes reais ou estudos interativos?',
    answer:
      'São estudos conceituais e demonstrações funcionais construídas dentro do próprio site para que possa testar a experiência real de navegação, layout e acabamento antes de contratar — sem inventar clientes ou resultados falsos.',
  },
  {
    id: 'revisoes',
    question: 'Quantas rondas de revisão estão incluídas?',
    answer:
      'Todos os planos incluem rondas estruturadas para afinar textos, espaçamentos e detalhes visuais. Nos planos Básico e Médio incluímos até 2 rondas focadas; nos planos Premium e Plus as revisões acompanham o fecho integral do projeto.',
  },
  {
    id: 'materiais',
    question: 'Preciso já ter logótipo, textos ou fotografias antes de começar?',
    answer:
      'Não obrigatoriamente. Se ainda não tiver o material organizado, fazemos juntos um levantamento direto dos pontos essenciais do seu negócio para estruturar os textos principais e a direção estética.',
  },
  {
    id: 'suporte',
    question: 'Como funciona o suporte e entrega após concluir?',
    answer:
      'Ao concluir, recebe todos os ficheiros organizados ou o site publicado sob seu controlo. O canal no WhatsApp (+244 933 239 701) e o e-mail (orlandoalfredo46@gmail.com) continuam disponíveis para suporte e evoluções futuras.',
  },
];

export interface PrivacyPolicySection {
  number: string;
  title: string;
  body: string;
}

export const PRIVACY_POLICY_CONTENT = {
  title: 'Política de Privacidade & Termos de Uso',
  lastUpdated: 'Última atualização: Dezembro de 2026',
  sections: [
    {
      number: '1.',
      title: 'Identidade e Âmbito (Kilamba, Angola)',
      body: 'A ORLANDO | DIGITAL CREATIVE, operada a partir do Kilamba, Angola, com atuação local e internacional através do domínio orlandoalfredo.vercel.app, respeita rigorosamente a privacidade de visitantes, parceiros e clientes.',
    },
    {
      number: '2.',
      title: 'Dados Fornecidos Voluntariamente',
      body: 'O site não recolhe perfis invasivos nem monitorização publicitária. Os únicos dados tratados são aqueles que nos envia voluntariamente ao iniciar conversa via WhatsApp (+244 933 239 701), Instagram (@alfredo.clean), e-mail (orlandoalfredo46@gmail.com) ou formulários de contacto.',
    },
    {
      number: '3.',
      title: 'Finalidade do Tratamento',
      body: 'As informações partilhadas destinam-se exclusivamente a elaborar propostas, esclarecer dúvidas sobre os serviços (Criação de Sites, Design Digital, Redes Sociais e Automação), executar projetos contratados e prestar apoio técnico pós-entrega. Não vendemos nem cedemos dados a terceiros.',
    },
    {
      number: '4.',
      title: 'Pagamentos via PayPay, Vercel & Supabase',
      body: 'Os pagamentos realizados via PayPay (Entidade 10116 e Referência 933239701) decorrem diretamente nos canais oficiais financeiros; o portfólio não solicita nem guarda senhas bancárias ou códigos de cartão. A aplicação utiliza infraestrutura hospedada na Vercel e base de dados protegida via Supabase.',
    },
    {
      number: '5.',
      title: 'Armazenamento Técnico de Sessão (sessionStorage)',
      body: 'Utilizamos exclusivamente armazenamento técnico temporário no navegador (sessionStorage) para melhorar a fluidez da visita — evitando repetir a cortina inicial de entrada na mesma sessão. Não utilizamos rastreadores de publicidade de terceiros.',
    },
    {
      number: '6.',
      title: 'Direitos de Acesso, Retificação e Exclusão',
      body: 'Pode solicitar a qualquer momento a consulta, retificação ou remoção definitiva de qualquer contacto ou mensagem enviada anteriormente, escrevendo para orlandoalfredo46@gmail.com ou enviando mensagem pelo WhatsApp (+244 933 239 701).',
    },
  ] as PrivacyPolicySection[],
} as const;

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
