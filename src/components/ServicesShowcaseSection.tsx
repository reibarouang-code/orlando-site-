import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  STUDIO_SERVICES_SHOWCASE,
  type ServiceId,
} from '../data/portfolioData';
import { SCROLL_VIEWPORT_CONFIG, ScrollReveal } from './ScrollReveal';
import { MediaShowcase } from './visuals/MediaShowcase';

interface ServicesShowcaseSectionProps {
  onSelectServiceAndScrollToPlans: (serviceId: ServiceId) => void;
}

export function ServicesShowcaseSection({
  onSelectServiceAndScrollToPlans,
}: ServicesShowcaseSectionProps) {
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
              Três frentes criativas com rigor visual e foco comercial.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
            Cada projeto combina clareza estrutural, acabamento visual sóbrio e
            entrega pensada para funcionar em qualquer ecrã.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {STUDIO_SERVICES_SHOWCASE.map((panel, index) => (
            <motion.article
              key={panel.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT_CONFIG}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="liquid-glass liquid-glass-hover group flex flex-col justify-between rounded-[24px] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
                  <span className="font-mono tracking-[0.2em] text-white">
                    {panel.romanNumeral}
                  </span>
                  <span className="font-mono tabular-nums">
                    Desde {panel.startingPrice}
                  </span>
                </div>

                <div className="mt-5 overflow-hidden rounded-2xl border border-white/10">
                  <MediaShowcase
                    videoUrl={panel.videoUrl}
                    variant={panel.variant}
                    alt={`${panel.title} — Demonstração visual`}
                    aspectClassName="aspect-[16/10]"
                  />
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
                  <span>Explorar planos</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
