import { ArrowUpRight, CheckCircle2, Handshake } from 'lucide-react';
import { PARTNERSHIPS_CONTENT } from '../data/portfolioData';
import { buildPartnershipWhatsAppUrl } from '../utils/portfolioLogic';
import {
  handleGlassPointerLeave,
  handleGlassPointerMove,
} from '../utils/useGlassSheen';
import { ResilientImage } from './ResilientImage';
import { ScrollReveal } from './ScrollReveal';
import { WhatsAppIcon } from './WhatsAppIcon';

interface PartnershipsSectionProps {
  whatsappNumber: string | null | undefined;
}

export function PartnershipsSection({
  whatsappNumber,
}: PartnershipsSectionProps) {
  const partnershipUrl = buildPartnershipWhatsAppUrl(whatsappNumber);

  return (
    <section
      id="parcerias-patrocinios"
      aria-labelledby="parcerias-titulo"
      className="border-t border-white/10 bg-[#050505] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <ScrollReveal>
          <div
            onPointerMove={handleGlassPointerMove}
            onPointerLeave={handleGlassPointerLeave}
            className="liquid-glass-card overflow-hidden rounded-3xl"
          >
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ResilientImage
                src={PARTNERSHIPS_CONTENT.bannerImageUrl}
                alt={PARTNERSHIPS_CONTENT.bannerImageAlt}
                fallbackTitle={PARTNERSHIPS_CONTENT.title}
                fallbackCategory={PARTNERSHIPS_CONTENT.kicker}
                aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px]"
                className="border-b border-white/10 lg:border-r lg:border-b-0"
                imgClassName="grayscale-[75%] contrast-[1.05]"
              />
            </div>

            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
              <div>
                <div className="flex items-center gap-2.5 font-mono text-xs font-medium tracking-[0.2em] text-[#A1A1AA]">
                  <Handshake className="h-4 w-4 text-white" aria-hidden="true" />
                  <span>{PARTNERSHIPS_CONTENT.kicker}</span>
                </div>

                <h2
                  id="parcerias-titulo"
                  className="mt-3 font-serif text-3xl font-medium text-white sm:text-4xl"
                >
                  {PARTNERSHIPS_CONTENT.title}
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                  {PARTNERSHIPS_CONTENT.description}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-3 border-t border-white/[0.08] pt-5 sm:grid-cols-3">
                  {PARTNERSHIPS_CONTENT.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-[#F4F4F5]"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-white"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={partnershipUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-button inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-white" />
                  <span>{PARTNERSHIPS_CONTENT.ctaLabel}</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#A1A1AA]"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
