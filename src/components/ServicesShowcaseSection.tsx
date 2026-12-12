import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Image as ImageIcon, Play } from 'lucide-react';
import {
  STUDIO_SERVICES_SHOWCASE,
  type ServiceId,
} from '../data/portfolioData';
import { handleCardTiltLeave, handleCardTiltMove } from '../utils/useCardTilt3D';
import { SCROLL_VIEWPORT_CONFIG, ScrollReveal } from './ScrollReveal';
import { MediaShowcase } from './visuals/MediaShowcase';

interface ServicesShowcaseSectionProps {
  onSelectServiceAndScrollToPlans: (serviceId: ServiceId) => void;
}

export function ServicesShowcaseSection({
  onSelectServiceAndScrollToPlans,
}: ServicesShowcaseSectionProps) {
  const [motionViewMap, setMotionViewMap] = useState<Record<string, boolean>>({});

  const toggleMotionView = (id: string) => {
    setMotionViewMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="servicos"
      aria-labelledby="servicos-titulo"
      className="border-t border-white/[0.08] bg-[#050505] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <ScrollReveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
              Especialidades do Estúdio
            </p>
            <h2
              id="servicos-titulo"
              className="font-display-section mt-4 font-serif font-medium tracking-[-0.015em] text-white"
            >
              Quatro áreas criativas com fotografia real e execução técnica.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            Cada serviço une direção visual sóbria, resposta rápida no telemóvel
            e entrega transparente — do conceito inicial à publicação.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {STUDIO_SERVICES_SHOWCASE.map((panel, index) => {
            const showMotion = Boolean(motionViewMap[panel.id]);

            return (
              <motion.article
                key={panel.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_VIEWPORT_CONFIG}
                transition={{
                  duration: 0.6,
                  delay: (index % 2) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onPointerMove={handleCardTiltMove}
                onPointerLeave={handleCardTiltLeave}
                className="liquid-glass-card liquid-glass-hover group flex flex-col justify-between rounded-[24px] p-6 sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A1A1AA]">
                    <span className="font-mono tracking-[0.2em] text-white">
                      {panel.romanNumeral}
                    </span>

                    <div className="flex items-center gap-3">
                      <span className="font-mono tabular-nums">
                        Desde {panel.startingPrice}
                      </span>

                      <button
                        type="button"
                        onClick={() => toggleMotionView(panel.id)}
                        aria-pressed={showMotion}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-[#F4F4F5] transition-colors hover:border-white/35 hover:text-white"
                      >
                        {showMotion ? (
                          <>
                            <ImageIcon className="h-3 w-3" aria-hidden="true" />
                            <span>Fotografia</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3 w-3" aria-hidden="true" />
                            <span>Vista em Movimento</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#0B0B0D]">
                    {showMotion ? (
                      <MediaShowcase
                        videoUrl={panel.videoUrl}
                        posterUrl={panel.imageUrl}
                        variant={panel.variant}
                        alt={`${panel.title} — Demonstração interativa`}
                        aspectClassName="aspect-[4/3]"
                      />
                    ) : (
                      <div className="relative aspect-[4/3] w-full overflow-hidden">
                        <img
                          src={panel.imageUrl}
                          alt={panel.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover grayscale-[18%] contrast-[1.06] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                        />
                      </div>
                    )}
                  </div>

                  <h3 className="mt-7 font-serif text-2xl font-medium tracking-[-0.01em] text-white sm:text-[1.75rem]">
                    {panel.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.65] text-[#A1A1AA]">
                    {panel.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5 text-xs text-[#F4F4F5]">
                    {panel.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-white/60"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectServiceAndScrollToPlans(panel.linkedServiceId)
                    }
                    className="liquid-glass-button inline-flex min-h-[46px] w-full items-center justify-between rounded-full px-5 py-2.5 text-xs font-medium text-white transition-transform duration-200 active:scale-[0.98]"
                  >
                    <span>Explorar planos ({panel.startingPrice})</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
