import { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  CreditCard,
  Layers,
  SlidersHorizontal,
} from 'lucide-react';
import {
  INTERACTIVE_DEMOS,
  PAYPAY_DETAILS,
  type PageId,
  type ServiceId,
} from '../data/portfolioData';
import { buildCaseStudyWhatsAppUrl } from '../utils/portfolioLogic';
import { WhatsAppIcon } from './WhatsAppIcon';

interface LiveDemoViewProps {
  pageId:
    | 'demo-estudo-editorial'
    | 'demo-landing-minimal'
    | 'demo-social-grid'
    | 'demo-catalogo-luxo';
  whatsappNumber: string | null | undefined;
  onSelectDemo: (page: PageId) => void;
  onBackHome: () => void;
  onGoToPlans: (serviceId: ServiceId) => void;
}

const EDITORIAL_CHAPTERS = [
  {
    index: 'I',
    title: 'Proporção & Espaço Negativo',
    summary:
      'A respiração entre secções orienta o olhar sem ruído. Cada coluna respeita margens generosas para sustentar a leitura tanto num ecrã de 1440px como no telemóvel.',
    quote: 'Menos massa visual, mais peso nas decisões de composição.',
  },
  {
    index: 'II',
    title: 'Tipografia & Ritmo de Leitura',
    summary:
      'Contrastes serifados clássicos equilibram-se com rótulos técnicos monoespaçados — criando autoridade silenciosa e hierarquia imediata em 3 segundos.',
    quote: 'A escala tipográfica organiza a atenção antes da primeira interação.',
  },
  {
    index: 'III',
    title: 'Materiais Translúcidos & Luz',
    summary:
      'Vidro fumado, reflexos finos em platina fria e gradientes subtis substituem ornamentos exagerados, preservando o contraste rigoroso do preto ao branco.',
    quote: 'Profundidade tátil sem perder nitidez nem fluidez.',
  },
];

const LANDING_SCOPES = [
  {
    id: 'link-bio',
    label: 'Página Única / Link-Bio',
    price: '15.000 Kz',
    days: '3 dias úteis',
    blocks: ['Abertura direta', 'Links principais', 'Botão WhatsApp fixo'],
  },
  {
    id: 'landing',
    label: 'Landing de Conversão',
    price: '30.000 Kz',
    days: '5 a 7 dias úteis',
    blocks: [
      'Hero + Proposta clara',
      'Apresentação visual de serviços',
      'FAQ + CTA WhatsApp & PayPay',
    ],
  },
  {
    id: 'completo',
    label: 'Site Multi-Secções',
    price: '55.000 Kz',
    days: '7 a 12 dias úteis',
    blocks: [
      'Arquitetura editorial completa',
      'Demos / Galeria filtrável',
      'Integração Supabase + Admin',
    ],
  },
];

const SOCIAL_POSTS = [
  {
    id: 'p1',
    code: '01 · Carrossel',
    title: 'Porque a consistência vence o volume aleatório',
    slides: [
      'Capa: Título curto e alto contraste em fundo grafite',
      'Desenvolvimento: 3 critérios claros de apresentação visual',
      'Fecho: Chamada direta ao WhatsApp e link na bio',
    ],
    caption:
      'Publicado às terças — foco em autoridade visual para marcas que preferem rigor a ruído.',
  },
  {
    id: 'p2',
    code: '02 · Fotografia Editorial',
    title: 'Bastidores de direção artística e alinhamento',
    slides: [
      'Enquadramento limpo monocromático com espaço negativo',
      'Nota curta sobre processo de escolha tipográfica',
    ],
    caption:
      'Mostra o padrão técnico do estúdio sem exagerar promessas comerciais.',
  },
  {
    id: 'p3',
    code: '03 · Estudo de Produto',
    title: 'Anatomia de uma página rápida no telemóvel',
    slides: [
      'Comparação direta entre ecrã confuso e hierarquia de 3 segundos',
      'Checklist prático de contraste e alvo de toque (>= 44px)',
    ],
    caption:
      'Conteúdo educativo que posiciona o serviço de Criação de Sites de forma natural.',
  },
  {
    id: 'p4',
    code: '04 · Nota Curta',
    title: 'Menos cor, mais clareza de mensagem',
    slides: ['Citação tipográfica única centrada na grelha'],
    caption: 'Respiro visual no feed para equilibrar o ritmo da semana.',
  },
  {
    id: 'p5',
    code: '05 · Catálogo Visual',
    title: 'Pacotes transparentes a partir de 15.000 Kz',
    slides: [
      'Resumo visual dos 4 planos (Básico a Plus)',
      'Instrução rápida de adesão via PayPay e envio de comprovativo',
    ],
    caption: 'Transforma interesse orgânico em pedidos diretos sem fricção.',
  },
  {
    id: 'p6',
    code: '06 · Visão & Origem',
    title: 'Do Kilamba para projetos locais e internacionais',
    slides: [
      'Posicionamento da marca e canais oficiais de contacto',
    ],
    caption: 'Encerra a grelha semanal reforçando identidade e proximidade.',
  },
];

const CATALOG_ITEMS = [
  {
    id: 'cat-1',
    line: 'Papelaria Executiva',
    title: 'Conjunto Cartões & Pasta Fosca',
    spec: 'Cartão preto 350g, reserva tipográfica prata e pasta em linho texturado.',
    estimate: 'Plano Médio · 28.000 Kz',
  },
  {
    id: 'cat-2',
    line: 'Identidade & Packaging',
    title: 'Sistema de Marca & Guia Rápido',
    spec: 'Logótipo principal, versões reduzidas, grelha digital e manual de aplicação.',
    estimate: 'Plano Premium · 45.000 Kz',
  },
  {
    id: 'cat-3',
    line: 'Sistema Digital',
    title: 'Montra Web & Catálogo Interativo',
    spec: 'Página escura otimizada para telemóvel com filtro de linhas e PayPay direto.',
    estimate: 'Plano Premium · 55.000 Kz',
  },
  {
    id: 'cat-4',
    line: 'Papelaria Executiva',
    title: 'Edição Monográfica Autoral',
    spec: 'Caderno de apresentação institucional e assinatura digital coordenada.',
    estimate: 'Plano Plus · 70.000 Kz',
  },
];

export function LiveDemoView({
  pageId,
  whatsappNumber,
  onSelectDemo,
  onBackHome,
  onGoToPlans,
}: LiveDemoViewProps) {
  const spec =
    INTERACTIVE_DEMOS.find((d) => d.pageId === pageId) ?? INTERACTIVE_DEMOS[0];

  // States para os widgets reais de cada demo
  const [chapterIdx, setChapterIdx] = useState(0);
  const [editorialScale, setEditorialScale] = useState<'compact' | 'large'>('large');
  const [scopeIdx, setScopeIdx] = useState(1);
  const [heroFraming, setHeroFraming] = useState<'editorial' | 'conversao'>('editorial');
  const [selectedPostIdx, setSelectedPostIdx] = useState(0);
  const [selectedSlideIdx, setSelectedSlideIdx] = useState(0);
  const [catalogLine, setCatalogLine] = useState<string>('Todos');
  const [selectedCatalogId, setSelectedCatalogId] = useState<string>('cat-1');

  const whatsappUrl = buildCaseStudyWhatsAppUrl(
    whatsappNumber,
    spec.title,
    spec.category
  );

  const visibleCatalog =
    catalogLine === 'Todos'
      ? CATALOG_ITEMS
      : CATALOG_ITEMS.filter((c) => c.line === catalogLine);
  const activeCatalogItem =
    CATALOG_ITEMS.find((c) => c.id === selectedCatalogId) ?? CATALOG_ITEMS[0];
  const activePost = SOCIAL_POSTS[selectedPostIdx] ?? SOCIAL_POSTS[0];
  const activeChapter =
    EDITORIAL_CHAPTERS[chapterIdx] ?? EDITORIAL_CHAPTERS[0];
  const activeScope = LANDING_SCOPES[scopeIdx] ?? LANDING_SCOPES[1];

  return (
    <section
      aria-labelledby="demo-titulo"
      className="bg-[#050505] pt-28 pb-24 lg:pt-32 lg:pb-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Aviso explícito de autenticidade + Navegação de retorno */}
        <div className="liquid-glass flex flex-col justify-between gap-4 rounded-2xl px-5 py-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/10"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Voltar ao Portfólio</span>
            </button>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA]">
              Demonstração Interativa · Conceito Construído para Teste
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#050505] transition-colors hover:bg-[#F4F4F5] whitespace-nowrap"
          >
            <WhatsAppIcon className="h-3.5 w-3.5 text-[#050505]" />
            <span>Pedir Algo Semelhante</span>
          </a>
        </div>

        {/* Troca direta entre as 4 demos interativas */}
        <div
          role="tablist"
          aria-label="Selecionar demonstração interativa"
          className="no-scrollbar mt-6 flex items-center gap-2 overflow-x-auto rounded-full border border-white/12 bg-white/[0.03] p-1.5"
        >
          {INTERACTIVE_DEMOS.map((demo) => {
            const active = demo.pageId === pageId;
            return (
              <button
                key={demo.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => onSelectDemo(demo.pageId)}
                className={`min-h-[42px] flex-1 rounded-full px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-[#050505]'
                    : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                {demo.index} · {demo.title}
              </button>
            );
          })}
        </div>

        {/* Cabeçalho da Demo */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
              {spec.category} · {spec.routePath}
            </p>
            <h1
              id="demo-titulo"
              className="font-display-section mt-3 font-serif font-medium tracking-[-0.015em] text-white"
            >
              {spec.title}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              {spec.subtitle}
            </p>
            <ul className="mt-5 space-y-2 text-xs text-[#F4F4F5]">
              {spec.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 shrink-0 text-white" aria-hidden="true" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0B0B0D] lg:col-span-5">
            <img
              src={spec.imageUrl}
              alt={spec.imageAlt}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>

        {/* ============================================================
            ÁREA DE TESTE INTERATIVA ESPECÍFICA DE CADA ROTA DEMO
            ============================================================ */}
        <div className="liquid-glass mt-12 rounded-[28px] p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
            <div className="flex items-center gap-2.5 text-xs text-[#F4F4F5]">
              <SlidersHorizontal className="h-4 w-4 text-white" aria-hidden="true" />
              <span className="font-mono uppercase tracking-[0.16em]">
                Ambiente Interativo de Demonstração
              </span>
            </div>

            <button
              type="button"
              onClick={() => onGoToPlans(spec.linkedServiceId)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/20 px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/10"
            >
              <span>Ver planos deste serviço</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* DEMO 1: Estudo Editorial */}
          {pageId === 'demo-estudo-editorial' && (
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Capítulos Editoriais
                </p>
                {EDITORIAL_CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.index}
                    type="button"
                    onClick={() => setChapterIdx(idx)}
                    className={`flex min-h-[52px] w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-xs transition-colors ${
                      chapterIdx === idx
                        ? 'border-white/50 bg-white/10 text-white'
                        : 'border-white/10 bg-white/[0.02] text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    <span className="font-medium">{ch.title}</span>
                    <span className="font-mono">{ch.index}</span>
                  </button>
                ))}

                <div className="pt-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                    Escala Tipográfica
                  </p>
                  <div className="mt-2 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setEditorialScale('compact')}
                      className={`min-h-[40px] flex-1 rounded-full border text-xs font-medium ${
                        editorialScale === 'compact'
                          ? 'border-white bg-white text-[#050505]'
                          : 'border-white/15 text-[#A1A1AA]'
                      }`}
                    >
                      Compacta
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditorialScale('large')}
                      className={`min-h-[40px] flex-1 rounded-full border text-xs font-medium ${
                        editorialScale === 'large'
                          ? 'border-white bg-white text-[#050505]'
                          : 'border-white/15 text-[#A1A1AA]'
                      }`}
                    >
                      Editorial Ampla
                    </button>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/12 bg-[#08080A] p-7 sm:p-10 lg:col-span-8">
                <span className="font-mono text-xs tracking-[0.2em] text-[#A1A1AA]">
                  CAPÍTULO {activeChapter.index}
                </span>
                <h2
                  className={`mt-4 font-serif font-medium text-white ${
                    editorialScale === 'large'
                      ? 'text-3xl sm:text-4xl'
                      : 'text-2xl sm:text-3xl'
                  }`}
                >
                  {activeChapter.title}
                </h2>
                <p
                  className={`mt-5 leading-[1.75] text-[#F4F4F5] ${
                    editorialScale === 'large' ? 'text-base sm:text-lg' : 'text-sm'
                  }`}
                >
                  {activeChapter.summary}
                </p>
                <blockquote className="mt-7 border-l-2 border-white/40 pl-4 font-serif text-lg italic text-[#A1A1AA]">
                  “{activeChapter.quote}”
                </blockquote>
              </div>
            </div>
          )}

          {/* DEMO 2: Landing Minimalista */}
          {pageId === 'demo-landing-minimal' && (
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-5">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                    1. Simulador de Formato Web
                  </p>
                  <div className="mt-3 space-y-2.5">
                    {LANDING_SCOPES.map((sc, idx) => (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => setScopeIdx(idx)}
                        className={`flex min-h-[52px] w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-xs transition-colors ${
                          scopeIdx === idx
                            ? 'border-white/50 bg-white/10 text-white'
                            : 'border-white/10 bg-white/[0.02] text-[#A1A1AA] hover:text-white'
                        }`}
                      >
                        <span className="font-medium">{sc.label}</span>
                        <span className="font-mono tabular-nums text-white">
                          {sc.price}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                    2. Enquadramento de Abertura
                  </p>
                  <div className="mt-2.5 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setHeroFraming('editorial')}
                      className={`min-h-[42px] flex-1 rounded-full border text-xs font-medium ${
                        heroFraming === 'editorial'
                          ? 'border-white bg-white text-[#050505]'
                          : 'border-white/15 text-[#A1A1AA]'
                      }`}
                    >
                      Editorial Clássico
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroFraming('conversao')}
                      className={`min-h-[42px] flex-1 rounded-full border text-xs font-medium ${
                        heroFraming === 'conversao'
                          ? 'border-white bg-white text-[#050505]'
                          : 'border-white/15 text-[#A1A1AA]'
                      }`}
                    >
                      Conversão Direta
                    </button>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/12 bg-[#08080A] p-7 sm:p-9 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
                  <span className="font-mono text-xs text-[#A1A1AA]">
                    Pré-visualização de Escopo · {activeScope.days}
                  </span>
                  <span className="font-mono text-xl font-medium tabular-nums text-white">
                    {activeScope.price}
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-2xl font-medium text-white sm:text-3xl">
                  {heroFraming === 'editorial'
                    ? `${activeScope.label} com presença editorial calma e leitura precisa.`
                    : `${activeScope.label} estruturada para gerar pedidos imediatos no WhatsApp.`}
                </h3>

                <ul className="mt-6 space-y-2.5 text-sm text-[#F4F4F5]">
                  {activeScope.blocks.map((block) => (
                    <li key={block} className="flex items-center gap-2.5">
                      <Layers className="h-4 w-4 text-[#A1A1AA]" aria-hidden="true" />
                      <span>{block}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* DEMO 3: Social Grid Instagram */}
          {pageId === 'demo-social-grid' && (
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Grelha de Feed Clicável (Toque numa peça)
                </p>
                <div className="mt-4 grid grid-cols-3 gap-2.5">
                  {SOCIAL_POSTS.map((post, idx) => {
                    const active = idx === selectedPostIdx;
                    return (
                      <button
                        key={post.id}
                        type="button"
                        onClick={() => {
                          setSelectedPostIdx(idx);
                          setSelectedSlideIdx(0);
                        }}
                        className={`flex aspect-square flex-col justify-between rounded-2xl border p-3 text-left transition-all ${
                          active
                            ? 'border-white bg-white/[0.12] text-white'
                            : 'border-white/12 bg-[#08080A] text-[#A1A1AA] hover:border-white/35 hover:text-white'
                        }`}
                      >
                        <span className="font-mono text-[10px] tracking-[0.12em]">
                          {post.code}
                        </span>
                        <span className="line-clamp-3 font-serif text-xs font-medium text-white">
                          {post.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-white/12 bg-[#08080A] p-6 sm:p-8 lg:col-span-6">
                <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
                  <span className="font-mono">{activePost.code}</span>
                  <span>
                    Slide {selectedSlideIdx + 1} de {activePost.slides.length}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-2xl font-medium text-white">
                  {activePost.title}
                </h3>

                <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-[#F4F4F5]">
                  {activePost.slides[selectedSlideIdx] ?? activePost.slides[0]}
                </div>

                {activePost.slides.length > 1 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {activePost.slides.map((_, sIdx) => (
                      <button
                        key={sIdx}
                        type="button"
                        onClick={() => setSelectedSlideIdx(sIdx)}
                        className={`min-h-[38px] rounded-full border px-3.5 py-1 text-xs font-medium ${
                          selectedSlideIdx === sIdx
                            ? 'border-white bg-white text-[#050505]'
                            : 'border-white/15 text-[#A1A1AA]'
                        }`}
                      >
                        Slide 0{sIdx + 1}
                      </button>
                    ))}
                  </div>
                )}

                <p className="mt-6 border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-[#A1A1AA]">
                  <strong className="text-white">Direção de legenda:</strong>{' '}
                  {activePost.caption}
                </p>
              </div>
            </div>
          )}

          {/* DEMO 4: Catálogo de Luxo */}
          {pageId === 'demo-catalogo-luxo' && (
            <div className="mt-8 space-y-6">
              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
                {['Todos', 'Papelaria Executiva', 'Identidade & Packaging', 'Sistema Digital'].map(
                  (line) => (
                    <button
                      key={line}
                      type="button"
                      onClick={() => setCatalogLine(line)}
                      className={`min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-medium whitespace-nowrap ${
                        catalogLine === line
                          ? 'border-white bg-white text-[#050505]'
                          : 'border-white/15 bg-white/[0.02] text-[#A1A1AA] hover:text-white'
                      }`}
                    >
                      {line}
                    </button>
                  )
                )}
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
                  {visibleCatalog.map((item) => {
                    const active = item.id === activeCatalogItem.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedCatalogId(item.id)}
                        className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-colors ${
                          active
                            ? 'border-white/50 bg-white/10'
                            : 'border-white/12 bg-[#08080A] hover:border-white/30'
                        }`}
                      >
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                          {item.line}
                        </span>
                        <h3 className="mt-2 font-serif text-xl font-medium text-white">
                          {item.title}
                        </h3>
                        <p className="mt-3 font-mono text-xs text-[#F4F4F5]">
                          {item.estimate}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-2xl border border-white/12 bg-[#08080A] p-6 lg:col-span-5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                    Ficha de Especificação
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-white">
                    {activeCatalogItem.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {activeCatalogItem.spec}
                  </p>
                  <div className="mt-5 rounded-xl border border-white/12 bg-white/[0.03] p-4 text-xs">
                    <div className="flex items-center gap-2 font-medium text-white">
                      <CreditCard className="h-4 w-4" aria-hidden="true" />
                      <span>Referência Direta PayPay</span>
                    </div>
                    <p className="mt-2 font-mono text-[#F4F4F5]">
                      Entidade {PAYPAY_DETAILS.entity} · Ref.{' '}
                      {PAYPAY_DETAILS.reference}
                    </p>
                    <p className="mt-1 text-[#A1A1AA]">
                      {activeCatalogItem.estimate}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
