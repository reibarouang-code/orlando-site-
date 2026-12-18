import { motion } from 'motion/react';
import { MANIFESTO_CONTENT } from '../data/portfolioData';
import { BrandMark } from './BrandMark';
import { SCROLL_VIEWPORT_CONFIG, ScrollReveal } from './ScrollReveal';

export function ManifestoSection() {
  return (
    <section
      id="manifesto"
      aria-labelledby="manifesto-titulo"
      className="border-t border-white/[0.08] bg-[#0B0B0D] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <ScrollReveal className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <BrandMark
                variant="avatar"
                shape="circle"
                decorative
                className="h-12 w-12 shrink-0"
              />
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
                {MANIFESTO_CONTENT.kicker}
              </p>
            </div>
            <h2
              id="manifesto-titulo"
              className="font-display-section mt-4 font-serif font-medium tracking-[-0.015em] text-white"
            >
              {MANIFESTO_CONTENT.title}
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#A1A1AA]">
              {MANIFESTO_CONTENT.originLabel}
            </p>

            <div className="liquid-glass mt-8 overflow-hidden rounded-[24px] p-2.5">
              <div className="overflow-hidden rounded-[18px] bg-[#050505]">
                <img
                  src={MANIFESTO_CONTENT.imageUrl}
                  alt={MANIFESTO_CONTENT.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover grayscale-[20%] contrast-[1.06]"
                />
              </div>
            </div>
          </ScrollReveal>

          <div className="lg:col-span-7">
            <ScrollReveal>
              <p className="font-serif text-xl leading-[1.6] text-[#F4F4F5] sm:text-2xl">
                {MANIFESTO_CONTENT.lead}
              </p>

              <div className="mt-6 space-y-4 text-sm leading-[1.75] text-[#A1A1AA] sm:text-base">
                {MANIFESTO_CONTENT.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </ScrollReveal>

            <div className="mt-10 grid grid-cols-1 gap-5 border-t border-white/[0.08] pt-8 sm:grid-cols-3">
              {MANIFESTO_CONTENT.pillars.map((pillar, index) => (
                <motion.div
                  key={pillar.index}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={SCROLL_VIEWPORT_CONFIG}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-5"
                >
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#A1A1AA]">
                    {pillar.index}
                  </span>
                  <h3 className="mt-3 font-serif text-lg font-medium text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                    {pillar.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
