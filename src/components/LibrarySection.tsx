import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PublicationItem } from '../data/portfolioData';
import {
  filterPublicationsByCategory,
  getPublicationCategories,
} from '../utils/portfolioLogic';
import { computeCascadeDelay } from '../utils/smoothScrollLogic';
import {
  handleGlassPointerLeave,
  handleGlassPointerMove,
} from '../utils/useGlassSheen';
import { SCROLL_VIEWPORT_CONFIG } from './ScrollReveal';

interface LibrarySectionProps {
  publications: PublicationItem[];
}

export function LibrarySection({ publications }: LibrarySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [activePublication, setActivePublication] =
    useState<PublicationItem | null>(null);

  const categories = getPublicationCategories(publications);
  const visiblePublications = filterPublicationsByCategory(
    publications,
    selectedCategory
  );

  useEffect(() => {
    if (!activePublication) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActivePublication(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePublication]);

  const stepPublication = (delta: -1 | 1) => {
    if (!activePublication) return;
    const idx = visiblePublications.findIndex(
      (item) => item.id === activePublication.id
    );
    if (idx === -1) return;
    const nextIdx =
      (idx + delta + visiblePublications.length) % visiblePublications.length;
    setActivePublication(visiblePublications[nextIdx]);
  };

  return (
    <section
      aria-labelledby="biblioteca-titulo"
      className="bg-[#050505] pt-28 pb-16 lg:pt-32 lg:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium tracking-[0.22em] text-[#A1A1AA]">
              Biblioteca &amp; Publicações
            </p>
            <h1
              id="biblioteca-titulo"
              className="mt-4 font-serif text-4xl font-medium leading-tight text-white sm:text-5xl"
            >
              Artigos, reflexões e investigações intelectuais.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
              Espaço dedicado à escrita autoral entre filosofia, psicologia, tecnologia, economia, sociedade e método científico.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar publicações por categoria"
            data-no-swipe="true"
            className="liquid-glass-card no-scrollbar flex max-w-full items-center gap-1 self-start overflow-x-auto rounded-full p-1.5 lg:self-auto shrink-0"
          >
            {categories.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isSelected}
                  className={`min-h-[36px] rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'liquid-glass-active text-[#F5F5F5]'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F5]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Lista editorial de publicações */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visiblePublications.map((pub, idx) => (
            <motion.article
              key={pub.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT_CONFIG}
              transition={{
                duration: 0.58,
                delay: computeCascadeDelay(idx, 2, 0.08),
                ease: [0.22, 1, 0.36, 1],
              }}
              onPointerMove={handleGlassPointerMove}
              onPointerLeave={handleGlassPointerLeave}
              className={`liquid-glass-card group flex flex-col justify-between overflow-hidden rounded-3xl hover:-translate-y-1 ${
                idx === 0 && visiblePublications.length > 2 ? 'md:col-span-2' : ''
              }`}
            >
              <div
                className={`grid grid-cols-1 ${
                  idx === 0 && visiblePublications.length > 2
                    ? 'lg:grid-cols-12'
                    : ''
                }`}
              >
                {pub.coverImageUrl && (
                  <div
                    className={`overflow-hidden border-b border-white/10 bg-[#0D0D0D] ${
                      idx === 0 && visiblePublications.length > 2
                        ? 'aspect-[16/10] lg:col-span-5 lg:aspect-auto lg:border-r lg:border-b-0'
                        : 'aspect-[16/9]'
                    }`}
                  >
                    <img
                      src={pub.coverImageUrl}
                      alt={pub.coverImageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                )}

                <div
                  className={`flex flex-col justify-between p-6 sm:p-8 ${
                    idx === 0 && visiblePublications.length > 2
                      ? 'lg:col-span-7'
                      : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 text-xs text-[#8A8A93]">
                      <span>
                        {pub.category}
                        <span className="mx-2 text-white/25" aria-hidden="true">
                          ·
                        </span>
                        {pub.formatLabel}
                      </span>
                      <span className="font-mono tabular-nums text-[#F4F4F5]">
                        {pub.index}
                      </span>
                    </div>

                    <h2 className="mt-3 font-serif text-2xl font-medium leading-snug text-white sm:text-3xl">
                      {pub.title}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                      {pub.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <button
                      type="button"
                      onClick={() => setActivePublication(pub)}
                      className="liquid-glass-button inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2 text-xs font-medium text-white"
                    >
                      <BookOpen className="h-4 w-4 text-white" aria-hidden="true" />
                      <span>Ler publicação</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Leitor editorial Liquid Glass */}
      {activePublication && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-publicacao-titulo"
          data-no-swipe="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
          onClick={() => setActivePublication(null)}
        >
          <article
            data-lenis-prevent="true"
            className="liquid-glass max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/12 bg-[#0D0D10]/90 px-6 py-4 backdrop-blur-xl">
              <p className="font-mono text-xs font-medium text-[#A1A1AA]">
                {activePublication.category}
                <span className="mx-2 text-white/25" aria-hidden="true">
                  ·
                </span>
                <span className="text-white">
                  {activePublication.formatLabel}
                </span>
              </p>

              <button
                type="button"
                onClick={() => setActivePublication(null)}
                aria-label="Fechar publicação"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors hover:border-white/60"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {activePublication.coverImageUrl && (
              <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#0A0A0A]">
                <img
                  src={activePublication.coverImageUrl}
                  alt={activePublication.coverImageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="bg-[#0C0C0F]/92 p-6 sm:p-9">
              <h2
                id="modal-publicacao-titulo"
                className="font-serif text-3xl font-medium leading-tight text-white"
              >
                {activePublication.title}
              </h2>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#F4F4F5] sm:text-base">
                {activePublication.bodyParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7 border-t border-white/10 pt-5">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-white">
                  Questões para reflexão
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#A1A1AA]">
                  {activePublication.keyQuestions.map((question) => (
                    <li key={question}>· {question}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                {visiblePublications.length > 1 ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepPublication(-1)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/14 px-4 py-2 text-xs font-medium text-[#F4F4F5] hover:border-white/45 hover:text-white"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      <span>Anterior</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => stepPublication(1)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/14 px-4 py-2 text-xs font-medium text-[#F4F4F5] hover:border-white/45 hover:text-white"
                    >
                      <span>Seguinte</span>
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <span />
                )}

                <button
                  type="button"
                  onClick={() => setActivePublication(null)}
                  className="liquid-glass-button inline-flex min-h-[42px] items-center rounded-full px-6 py-2 text-xs font-medium text-[#F5F5F5]"
                >
                  Fechar leitura
                </button>
              </div>
            </div>
          </article>
        </div>
      )}
    </section>
  );
}
