import { motion } from 'motion/react';
import { WORK_PROCESS_STEPS } from '../data/portfolioData';
import { SCROLL_VIEWPORT_CONFIG, ScrollReveal } from './ScrollReveal';

export function ProcessSection() {
  return (
    <section
      id="processo"
      aria-labelledby="processo-titulo"
      className="border-t border-white/[0.08] bg-[#050505] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <ScrollReveal className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
            Método de Trabalho
          </p>
          <h2
            id="processo-titulo"
            className="font-display-section mt-4 font-serif font-medium tracking-[-0.015em] text-white"
          >
            Quatro etapas claras, do primeiro alinhamento à entrega.
          </h2>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 border-y border-white/[0.08] md:grid-cols-2 lg:grid-cols-4">
          {WORK_PROCESS_STEPS.map((step, index) => (
            <motion.article
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT_CONFIG}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`flex flex-col justify-between py-9 md:px-6 lg:px-7 ${
                index === 0 ? 'lg:pl-0' : ''
              } ${
                index === WORK_PROCESS_STEPS.length - 1 ? 'lg:pr-0' : ''
              } ${
                index > 0
                  ? 'border-t border-white/[0.08] md:border-t-0 lg:border-l'
                  : ''
              } ${
                index === 1 || index === 3
                  ? 'md:border-l md:border-white/[0.08]'
                  : ''
              } ${
                index >= 2
                  ? 'md:border-t md:border-white/[0.08] lg:border-t-0'
                  : ''
              }`}
            >
              <div>
                <span className="font-mono text-xs tracking-[0.2em] text-[#A1A1AA]">
                  {step.number}
                </span>
                <h3 className="mt-5 font-serif text-2xl font-medium text-white">
                  {step.title}
                </h3>
              </div>

              <p className="mt-5 text-sm leading-[1.7] text-[#A1A1AA]">
                {step.summary}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
