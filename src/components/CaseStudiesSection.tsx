import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import type { CaseStudyItem, CustomContentItem } from '../data/portfolioData';
import {
  buildCaseStudyWhatsAppUrl,
  buildVisualPortfolioGallery,
  filterCaseStudiesByCategory,
  getCaseStudyCategories,
} from '../utils/portfolioLogic';
import { computeCascadeDelay } from '../utils/smoothScrollLogic';
import {
  handleGlassPointerLeave,
  handleGlassPointerMove,
} from '../utils/useGlassSheen';
import { inferNicheLoopVariant } from '../utils/nicheMediaLogic';
import { ResilientImage } from './ResilientImage';
import { SCROLL_VIEWPORT_CONFIG, ScrollReveal } from './ScrollReveal';
import { MediaShowcase } from './visuals/MediaShowcase';
import { WhatsAppIcon } from './WhatsAppIcon';

interface CaseStudiesSectionProps {
  customItems: CustomContentItem[];
  whatsappNumber: string | null | undefined;
  sectionId?: string;
}

export function CaseStudiesSection({
  customItems,
  whatsappNumber,
  sectionId = 'portfolio',
}: CaseStudiesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [activeCase, setActiveCase] = useState<CaseStudyItem | null>(null);

  const allCases: CaseStudyItem[] = buildVisualPortfolioGallery(customItems, 8);
  const categories = getCaseStudyCategories(allCases);
  const visibleCases = filterCaseStudiesByCategory(allCases, selectedCategory);
  const cloudCount = customItems.length;

  useEffect(() => {
    if (!activeCase) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveCase(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCase]);

  return (
    <section
      id={sectionId}
      aria-labelledby={`${sectionId}-titulo`}
      className="border-t border-white/[0.08] bg-[#0B0B0D] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <ScrollReveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
              Portfólio Selecionado
            </p>
            <h2
              id={`${sectionId}-titulo`}
              className="font-display-section mt-4 font-serif font-medium tracking-[-0.015em] text-white"
            >
              Trabalhos concebidos com intenção visual e resultado mensurável.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
              {cloudCount > 0
                ? `${cloudCount} ${
                    cloudCount === 1 ? 'projeto publicado' : 'projetos publicados'
                  } com seleção demonstrativa de direção criativa e web.`
                : 'Seleção editorial de identidade visual, interfaces web, redes sociais e automação.'}
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar projetos por categoria"
            data-no-swipe="true"
            className="no-scrollbar flex max-w-full items-center gap-1.5 self-start overflow-x-auto rounded-full border border-white/12 bg-white/[0.03] p-1.5 lg:self-auto shrink-0"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white text-[#050505]'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {visibleCases.map((item, idx) => {
            const isHeroTile = idx === 0 && visibleCases.length === 8;
            const useShowcase = Boolean(item.videoUrl) || !item.imageUrl || idx < 3;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_VIEWPORT_CONFIG}
                transition={{
                  duration: 0.6,
                  delay: computeCascadeDelay(idx, 3, 0.08),
                  ease: [0.22, 1, 0.36, 1],
                }}
                onPointerMove={handleGlassPointerMove}
                onPointerLeave={handleGlassPointerLeave}
                className={`liquid-glass-card liquid-glass-hover group flex flex-col justify-between overflow-hidden rounded-[24px] ${
                  isHeroTile ? 'lg:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveCase(item)}
                  className="flex flex-1 flex-col text-left focus-visible:outline-none"
                >
                  <div className="w-full overflow-hidden border-b border-white/[0.08]">
                    {useShowcase ? (
                      <MediaShowcase
                        videoUrl={item.videoUrl}
                        posterUrl={item.imageUrl}
                        variant={inferNicheLoopVariant(
                          `${item.category} ${item.title}`
                        )}
                        alt={item.imageAlt}
                        aspectClassName={
                          isHeroTile
                            ? 'aspect-[16/10] lg:aspect-[16/8]'
                            : 'aspect-[16/10]'
                        }
                      />
                    ) : (
                      <ResilientImage
                        src={item.imageUrl}
                        alt={item.imageAlt}
                        fallbackTitle={item.title}
                        fallbackCategory={item.category}
                        aspectClassName={
                          isHeroTile
                            ? 'aspect-[16/10] lg:aspect-[16/8]'
                            : 'aspect-[16/10]'
                        }
                        imgClassName="grayscale-[85%] contrast-[1.06] transition-all duration-700 ease-out group-hover:scale-105 group-hover:grayscale-[35%]"
                      />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                          {item.category}
                        </span>
                        {item.priceOrValue && (
                          <span className="shrink-0 whitespace-nowrap font-mono text-[11px] tabular-nums text-[#F4F4F5]">
                            {item.priceOrValue}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 font-serif text-2xl font-medium leading-snug text-white">
                        {item.title}
                      </h3>

                      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#A1A1AA]">
                        {item.whatWasDone}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4 text-xs font-medium text-[#F4F4F5]">
                      <span>Ver detalhes do projeto</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#A1A1AA] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Modal Liquid Glass com detalhes completos do projeto (via Portal para viewport real) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeCase && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="case-modal-title"
                data-lenis-prevent="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.24 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
                onClick={() => setActiveCase(null)}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 12 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(event) => event.stopPropagation()}
                  className="liquid-glass relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[28px] bg-[#0B0B0D]/95 p-6 sm:p-8"
                >
                  <button
                    type="button"
                    onClick={() => setActiveCase(null)}
                    aria-label="Fechar detalhes do projeto"
                    className="absolute top-5 right-5 z-10 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/15 bg-black/50 text-white transition-colors hover:bg-white/15"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <div className="overflow-hidden rounded-2xl border border-white/10">
                    {activeCase.videoUrl || !activeCase.imageUrl ? (
                      <MediaShowcase
                        videoUrl={activeCase.videoUrl}
                        posterUrl={activeCase.imageUrl}
                        variant={inferNicheLoopVariant(
                          `${activeCase.category} ${activeCase.title}`
                        )}
                        alt={activeCase.imageAlt}
                        aspectClassName="aspect-[16/9]"
                      />
                    ) : (
                      <ResilientImage
                        src={activeCase.imageUrl}
                        alt={activeCase.imageAlt}
                        fallbackTitle={activeCase.title}
                        fallbackCategory={activeCase.category}
                        aspectClassName="aspect-[16/9]"
                        imgClassName="grayscale-[55%] contrast-[1.05]"
                      />
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#A1A1AA]">
                      {activeCase.category}
                    </span>
                    {activeCase.priceOrValue && (
                      <span className="font-mono text-xs tabular-nums text-white">
                        {activeCase.priceOrValue}
                      </span>
                    )}
                  </div>

                  <h3
                    id="case-modal-title"
                    className="mt-2 font-serif text-3xl font-medium text-white"
                  >
                    {activeCase.title}
                  </h3>

                  <div className="mt-6 grid grid-cols-1 gap-5 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                        O que foi executado
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#F4F4F5]">
                        {activeCase.whatWasDone}
                      </p>
                    </div>

                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                        Impacto &amp; Resultado
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-white">
                        {activeCase.result}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] pt-6">
                    <button
                      type="button"
                      onClick={() => setActiveCase(null)}
                      className="min-h-[46px] rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-white"
                    >
                      Fechar
                    </button>
                    <a
                      href={buildCaseStudyWhatsAppUrl(
                        whatsappNumber,
                        activeCase.title,
                        activeCase.category
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#050505] transition-colors hover:bg-[#F4F4F5]"
                    >
                      <WhatsAppIcon className="h-4 w-4 text-[#050505]" />
                      <span>Quero algo parecido</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
