import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { CaseStudyItem, CustomContentItem } from '../data/portfolioData';
import {
  buildCaseStudyWhatsAppUrl,
  buildVisualPortfolioGallery,
  filterCaseStudiesByCategory,
  getCaseStudyCategories,
} from '../utils/portfolioLogic';
import {
  handleGlassPointerLeave,
  handleGlassPointerMove,
} from '../utils/useGlassSheen';
import { ResilientImage } from './ResilientImage';
import { WhatsAppIcon } from './WhatsAppIcon';

interface CaseStudiesSectionProps {
  customItems: CustomContentItem[];
  whatsappNumber: string | null | undefined;
  sectionId?: string;
  compactHeader?: boolean;
}

export function CaseStudiesSection({
  customItems,
  whatsappNumber,
  sectionId = 'estudos-de-caso',
  compactHeader = false,
}: CaseStudiesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  const allCases: CaseStudyItem[] = buildVisualPortfolioGallery(customItems, 8);
  const categories = getCaseStudyCategories(allCases);
  const visibleCases = filterCaseStudiesByCategory(allCases, selectedCategory);
  const cloudCount = customItems.length;

  return (
    <section
      id={sectionId}
      aria-labelledby={`${sectionId}-titulo`}
      className="border-t border-white/10 bg-[#050505] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] text-[#C8A45D]">
              Portfólio &amp; Estudos de Caso
            </p>
            <h2
              id={`${sectionId}-titulo`}
              className={`mt-3 font-serif font-semibold leading-tight text-[#F5F5F5] ${
                compactHeader ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'
              }`}
            >
              Galeria visual de execução, estética e resultado comercial.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
              {cloudCount > 0
                ? `${cloudCount} ${
                    cloudCount === 1 ? 'projeto sincronizado' : 'projetos sincronizados'
                  } do catálogo com exemplos visuais complementares de entrega.`
                : '8 projetos demonstrativos entre identidade visual, sites, redes sociais, gaming e automação.'}
            </p>
          </div>

          {/* Filtros rápidos por categoria visual */}
          <div
            role="group"
            aria-label="Filtrar estudos de caso por categoria"
            data-no-swipe="true"
            className="liquid-glass-card no-scrollbar flex max-w-full items-center gap-1 self-start overflow-x-auto rounded-full p-1.5 lg:self-auto shrink-0"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`min-h-[36px] rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    active
                      ? 'liquid-glass-active text-[#F5F5F5]'
                      : 'border-transparent text-[#A1A1AA] hover:text-[#F5F5F5]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleCases.map((item, idx) => {
            const waUrl = buildCaseStudyWhatsAppUrl(
              whatsappNumber,
              item.title,
              item.category
            );
            const isHeroTile = idx === 0 && visibleCases.length === 8;

            return (
              <article
                key={item.id}
                onPointerMove={handleGlassPointerMove}
                onPointerLeave={handleGlassPointerLeave}
                className={`liquid-glass-card group flex flex-col justify-between overflow-hidden rounded-3xl ${
                  isHeroTile ? 'lg:col-span-2' : ''
                }`}
              >
                <div>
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
                    className="border-b border-white/10"
                    imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />

                  <div className="p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-xs">
                      <span className="font-medium tracking-[0.12em] text-[#C8A45D]">
                        {item.category}
                      </span>
                      {item.priceOrValue && (
                        <span className="shrink-0 tabular-nums font-medium text-[#D4D4D8]">
                          {item.priceOrValue}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2.5 font-serif text-2xl font-semibold leading-snug text-[#F5F5F5]">
                      {item.title}
                    </h3>

                    <div className="mt-4 space-y-3 border-t border-white/10 pt-4 text-xs leading-relaxed">
                      <div>
                        <p className="font-semibold text-[#E5C67D]">
                          O que foi feito
                        </p>
                        <p className="mt-1 text-[#A1A1AA]">
                          {item.whatWasDone}
                        </p>
                      </div>

                      <div>
                        <p className="font-semibold text-[#F5F5F5]">
                          Resultado
                        </p>
                        <p className="mt-1 text-[#D4D4D8]">{item.result}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-glass-button inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border-[#25D366]/30 px-5 py-2.5 text-xs font-medium text-[#F5F5F5] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#25D366]/65 active:scale-[0.98] whitespace-nowrap"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
                    <span>Quero algo parecido</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-[#C8A45D]"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
