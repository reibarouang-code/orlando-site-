import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import type {
  CustomContentItem,
  PageId,
  ProjectItem,
} from '../data/portfolioData';
import {
  filterProjectsByCategory,
  getProjectCategories,
} from '../utils/portfolioLogic';
import { computeCascadeDelay } from '../utils/smoothScrollLogic';
import {
  handleGlassPointerLeave,
  handleGlassPointerMove,
} from '../utils/useGlassSheen';
import { inferNicheLoopVariant } from '../utils/nicheMediaLogic';
import { CaseStudiesSection } from './CaseStudiesSection';
import { SCROLL_VIEWPORT_CONFIG } from './ScrollReveal';
import { LiquidGlassMediaLoop } from './visuals/LiquidGlassMediaLoop';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  customItems: CustomContentItem[];
  whatsappNumber: string | null | undefined;
  onNavigate: (page: PageId) => void;
}

export function ProjectsSection({
  projects,
  customItems,
  whatsappNumber,
  onNavigate,
}: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);

  const categories = getProjectCategories(projects);
  const visibleProjects = filterProjectsByCategory(projects, selectedCategory);

  const openProjectModal = (project: ProjectItem) => {
    setActiveProject(project);
    setGalleryIndex(0);
  };

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      } else if (event.key === 'ArrowRight' && activeProject.gallery.length > 1) {
        setGalleryIndex((prev) => (prev + 1) % activeProject.gallery.length);
      } else if (event.key === 'ArrowLeft' && activeProject.gallery.length > 1) {
        setGalleryIndex(
          (prev) =>
            (prev - 1 + activeProject.gallery.length) %
            activeProject.gallery.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  const currentGalleryItem =
    activeProject && activeProject.gallery.length > 0
      ? activeProject.gallery[galleryIndex] ?? activeProject.gallery[0]
      : null;

  return (
    <section
      aria-labelledby="projetos-titulo"
      className="bg-[#050505] pt-28 pb-16 lg:pt-32 lg:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium tracking-[0.22em] text-[#A1A1AA]">
              Portfólio &amp; Iniciativas
            </p>
            <h1
              id="projetos-titulo"
              className="mt-4 font-serif text-4xl font-medium leading-tight text-white sm:text-5xl"
            >
              Projetos construídos com intenção estética e visão.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
              Apresentação individual das iniciativas próprias entre entretenimento digital, reflexão filosófica, narrativa interativa, produto e exploração futura.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar projetos por categoria"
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
                  className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 ${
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

        {/* Grelha extensa de cartões de projetos */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT_CONFIG}
              transition={{
                duration: 0.58,
                delay: computeCascadeDelay(idx, 3, 0.08),
                ease: [0.22, 1, 0.36, 1],
              }}
              onPointerMove={handleGlassPointerMove}
              onPointerLeave={handleGlassPointerLeave}
              className={`liquid-glass-card group flex flex-col overflow-hidden rounded-3xl hover:-translate-y-1 ${
                idx === 0 && visibleProjects.length === 5 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              {project.videoUrl || !project.imageUrl ? (
                <LiquidGlassMediaLoop
                  videoUrl={project.videoUrl}
                  posterUrl={project.imageUrl}
                  variant={inferNicheLoopVariant(
                    `${project.category} ${project.title}`
                  )}
                  alt={project.imageAlt}
                  aspectClassName={
                    idx === 0 && visibleProjects.length === 5
                      ? 'aspect-[16/9]'
                      : 'aspect-[4/3]'
                  }
                  className="border-b border-white/10"
                />
              ) : (
                <div
                  className={`relative w-full overflow-hidden border-b border-white/10 bg-[#111111] ${
                    idx === 0 && visibleProjects.length === 5
                      ? 'aspect-[16/9]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs text-[#8A8A93]">
                    <span>
                      {project.category}
                      <span className="mx-2 text-white/25" aria-hidden="true">
                        ·
                      </span>
                      {project.statusLabel}
                    </span>
                    <span className="font-mono tabular-nums text-[#F4F4F5]">
                      {project.index}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight text-white sm:text-3xl">
                      {project.title}
                    </h2>
                    {project.priceOrValue && (
                      <span className="mt-3 rounded-full border border-white/25 bg-white/[0.06] px-3 py-0.5 font-mono text-xs font-medium text-[#F4F4F5]">
                        {project.priceOrValue}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {project.shortDescription}
                  </p>

                  <p className="mt-4 border-t border-white/[0.08] pt-3 text-xs leading-relaxed text-[#A1A1AA]">
                    <span className="text-white">Objetivo:</span>{' '}
                    {project.objective}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => openProjectModal(project)}
                    className="liquid-glass-button inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full px-5 py-2 text-xs font-medium text-white transition-all duration-200 active:scale-[0.98]"
                  >
                    <span>{project.linkLabel}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#A1A1AA]"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>

      <div className="mt-16">
        <CaseStudiesSection
          customItems={customItems}
          whatsappNumber={whatsappNumber}
          sectionId="projetos-estudos-caso"
          onOpenDemo={onNavigate}
        />
      </div>

      {/* Apresentação visual completa do projeto (com galeria interativa) */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-projeto-titulo"
          data-no-swipe="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
          onClick={() => setActiveProject(null)}
        >
          <div
            data-lenis-prevent="true"
            className="liquid-glass max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/12 bg-[#0D0D10]/90 px-6 py-4 backdrop-blur-xl">
              <p className="font-mono text-xs font-medium text-[#A1A1AA]">
                {activeProject.category}
                <span className="mx-2 text-white/25" aria-hidden="true">
                  ·
                </span>
                <span className="text-white">{activeProject.statusLabel}</span>
              </p>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label={`Fechar detalhes de ${activeProject.title}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors hover:border-white/60"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Galeria interativa do projeto */}
            {currentGalleryItem && currentGalleryItem.url && (
              <div className="border-b border-white/10 bg-[#09090B]">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={currentGalleryItem.url}
                    alt={currentGalleryItem.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />

                  {activeProject.gallery.length > 1 && (
                    <div className="absolute inset-x-4 top-1/2 flex -translate-y-1/2 items-center justify-between">
                      <button
                        type="button"
                        onClick={() =>
                          setGalleryIndex(
                            (prev) =>
                              (prev - 1 + activeProject.gallery.length) %
                              activeProject.gallery.length
                          )
                        }
                        aria-label="Imagem anterior da galeria"
                        className="liquid-glass inline-flex h-10 w-10 items-center justify-center rounded-full text-[#F5F5F5] transition-transform hover:scale-105"
                      >
                        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setGalleryIndex(
                            (prev) => (prev + 1) % activeProject.gallery.length
                          )
                        }
                        aria-label="Próxima imagem da galeria"
                        className="liquid-glass inline-flex h-10 w-10 items-center justify-center rounded-full text-[#F5F5F5] transition-transform hover:scale-105"
                      >
                        <ChevronRight className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3 text-xs text-[#A1A1AA]">
                  <span>{currentGalleryItem.caption}</span>
                  {activeProject.gallery.length > 1 && (
                    <div className="flex items-center gap-1.5">
                      {activeProject.gallery.map((item, idx) => (
                        <button
                          key={item.caption}
                          type="button"
                          onClick={() => setGalleryIndex(idx)}
                          aria-label={`Ver imagem ${idx + 1} da galeria`}
                          aria-pressed={galleryIndex === idx}
                          className={`h-2 rounded-full transition-all ${
                            galleryIndex === idx
                              ? 'w-6 bg-white'
                              : 'w-2 bg-white/25 hover:bg-white/45'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="bg-[#0C0C0F]/90 p-6 sm:p-8">
              <h2
                id="modal-projeto-titulo"
                className="font-serif text-3xl font-semibold text-[#F5F5F5]"
              >
                {activeProject.title}
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
                {activeProject.fullDescription}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 border-t border-white/10 pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium text-[#8A8A93]">Objetivo</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#F5F5F5]">
                    {activeProject.objective}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-[#8A8A93]">
                    Estado &amp; Tecnologias
                  </p>
                  <p className="mt-1.5 text-sm text-[#F5F5F5]">
                    {activeProject.statusLabel}
                  </p>
                  <p className="mt-1 text-xs text-[#A1A1AA]">
                    {activeProject.technologies
                      ? activeProject.technologies.join(' · ')
                      : activeProject.technologiesNote}
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="text-xs font-medium text-[#8A8A93]">
                  Eixos do projeto
                </p>
                <p className="mt-1 text-sm text-[#F5F5F5]">
                  {activeProject.focusAreas.join(' · ')}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                {activeProject.externalUrl ? (
                  <a
                    href={activeProject.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-glass-button inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium text-[#F5F5F5]"
                  >
                    <span>Aceder ao projeto</span>
                    <ArrowUpRight className="h-4 w-4 text-[#A1A1AA]" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveProject(null);
                      onNavigate('contactos');
                    }}
                    className="liquid-glass-button inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-medium text-white"
                  >
                    <span>Conversar sobre este projeto</span>
                    <ArrowUpRight className="h-4 w-4 text-[#A1A1AA]" aria-hidden="true" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-[#D4D4D8] transition-colors hover:border-white/30 hover:text-[#F5F5F5]"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
