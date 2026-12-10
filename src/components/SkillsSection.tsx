import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Code2,
  Compass,
  Cpu,
  MessageSquare,
  Palette,
  Search,
} from 'lucide-react';
import type { SkillDomain, SkillIconKey } from '../data/portfolioData';
import {
  filterSkillsByCategory,
  getSkillCategories,
} from '../utils/portfolioLogic';
import { computeCascadeDelay } from '../utils/smoothScrollLogic';
import {
  handleGlassPointerLeave,
  handleGlassPointerMove,
} from '../utils/useGlassSheen';
import { SCROLL_VIEWPORT_CONFIG } from './ScrollReveal';

function SkillIcon({ iconKey }: { iconKey: SkillIconKey }) {
  const cls =
    'h-5 w-5 text-white transition-transform duration-200 group-hover:scale-110';

  switch (iconKey) {
    case 'design':
      return <Palette className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case 'web':
      return <Code2 className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case 'tech':
      return <Cpu className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case 'creativity':
      return <Compass className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case 'research':
      return <Search className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case 'communication':
      return <MessageSquare className={cls} strokeWidth={1.7} aria-hidden="true" />;
  }
}

interface SkillsSectionProps {
  skills: SkillDomain[];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');

  const categories = getSkillCategories(skills);
  const visibleSkills = filterSkillsByCategory(skills, selectedCategory);

  return (
    <section
      aria-labelledby="competencias-titulo"
      className="bg-[#050505] pt-28 pb-16 lg:pt-32 lg:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium tracking-[0.22em] text-[#A1A1AA]">
              Competências &amp; Disciplinas
            </p>
            <h1
              id="competencias-titulo"
              className="mt-4 font-serif text-4xl font-medium leading-tight text-white sm:text-5xl"
            >
              Prática criativa, tecnologia e investigação contínua.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
              Áreas de atuação organizadas por domínio sem atribuir pontuações arbitrárias ou certificações não confirmadas.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar competências por categoria"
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

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleSkills.map((skill, idx) => (
            <motion.article
              key={skill.title}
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
              className="liquid-glass-card group flex flex-col justify-between rounded-3xl p-7 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/14 bg-white/[0.05]">
                    <SkillIcon iconKey={skill.iconKey} />
                  </div>
                  <div className="text-right">
                    <span className="block text-[11px] text-[#8A8A93]">
                      {skill.category}
                    </span>
                    <span className="font-mono text-xs font-medium tabular-nums text-[#F4F4F5]">
                      {skill.index}
                    </span>
                  </div>
                </div>

                <h2 className="mt-5 font-serif text-2xl font-semibold text-[#F5F5F5]">
                  {skill.title}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {skill.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="text-xs leading-relaxed text-[#8A8A93]">
                  {skill.approach}
                </p>
                {/* Indicador visual qualitativo (3 pontos de foco, sem percentagens inventadas) */}
                <p className="mt-3 text-xs font-medium text-[#D4D4D8]">
                  {skill.focusMarkers.join(' · ')}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
