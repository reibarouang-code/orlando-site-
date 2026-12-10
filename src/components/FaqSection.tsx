import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-titulo"
      className="border-t border-white/[0.08] bg-[#050505] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <ScrollReveal className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
              Dúvidas Frequentes
            </p>
            <h2
              id="faq-titulo"
              className="font-display-section mt-4 font-serif font-medium tracking-[-0.015em] text-white"
            >
              Respostas diretas antes de começarmos.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
              Prazos, forma de pagamento via PayPay, rondas de revisão e suporte
              após a entrega — tudo explicado com transparência.
            </p>
          </ScrollReveal>

          <div className="border-t border-white/[0.08] lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="border-b border-white/[0.08]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex min-h-[64px] w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-white"
                  >
                    <div className="flex items-baseline gap-4 pr-4">
                      <span className="font-mono text-xs text-[#A1A1AA]">
                        0{idx + 1}
                      </span>
                      <span className="font-serif text-xl font-medium text-[#F4F4F5] sm:text-2xl">
                        {item.question}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white"
                    >
                      <Plus
                        className={`h-4 w-4 transition-transform duration-300 ease-out ${
                          isOpen ? 'rotate-45' : 'rotate-0'
                        }`}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${item.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{
                          duration: 0.28,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pl-8 text-sm leading-[1.7] text-[#A1A1AA] sm:pl-9">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
