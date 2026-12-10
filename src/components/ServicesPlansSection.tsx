import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Check, CreditCard } from 'lucide-react';
import {
  SERVICE_PLANS,
  type ServiceCatalogItem,
  type ServiceId,
  type ServicePlanTier,
} from '../data/portfolioData';
import { computeCascadeDelay } from '../utils/smoothScrollLogic';
import {
  handleGlassPointerLeave,
  handleGlassPointerMove,
} from '../utils/useGlassSheen';
import { inferNicheLoopVariant } from '../utils/nicheMediaLogic';
import { PayPayCheckoutModal } from './PayPayCheckoutModal';
import { SCROLL_VIEWPORT_CONFIG, ScrollReveal } from './ScrollReveal';
import { MediaShowcase } from './visuals/MediaShowcase';

interface ServicesPlansSectionProps {
  whatsappNumber: string | null | undefined;
  selectedServiceId?: ServiceId;
  onSelectServiceId?: (serviceId: ServiceId) => void;
}

export function ServicesPlansSection({
  whatsappNumber,
  selectedServiceId,
  onSelectServiceId,
}: ServicesPlansSectionProps) {
  const [internalServiceId, setInternalServiceId] =
    useState<ServiceId>('identidade-visual');
  const [activeTierIndex, setActiveTierIndex] = useState<number>(2);
  const [checkoutSelection, setCheckoutSelection] = useState<{
    service: ServiceCatalogItem;
    plan: ServicePlanTier;
  } | null>(null);

  const mobileTrackRef = useRef<HTMLDivElement | null>(null);

  const activeServiceId = selectedServiceId ?? internalServiceId;
  const setActiveServiceId = (next: ServiceId) => {
    setInternalServiceId(next);
    onSelectServiceId?.(next);
  };

  const activeService =
    SERVICE_PLANS.find((item) => item.id === activeServiceId) ??
    SERVICE_PLANS[0];

  const handleJumpToTier = (tierIdx: number) => {
    setActiveTierIndex(tierIdx);
    const track = mobileTrackRef.current;
    if (!track) return;
    const card = track.children[tierIdx] as HTMLElement | undefined;
    card?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  };

  return (
    <section
      id="planos"
      aria-labelledby="planos-titulo"
      data-no-swipe="true"
      className="border-t border-white/[0.08] bg-[#0B0B0D] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <ScrollReveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
              Investimento Transparente
            </p>
            <h2
              id="planos-titulo"
              className="font-display-section mt-4 font-serif font-medium tracking-[-0.015em] text-white"
            >
              Planos claros para cada momento da tua marca.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Seleciona a área de atuação para comparar os 4 níveis de entrega
              — desde peças essenciais a sistemas digitais completos, com
              adesão rápida via PayPay.
            </p>
          </div>

          <p className="font-mono text-xs tabular-nums text-[#F4F4F5]">
            {activeService.shortTitle} · Desde {activeService.startingPrice}
          </p>
        </ScrollReveal>

        {/* Seletor das 4 áreas de serviço */}
        <div
          role="tablist"
          aria-label="Selecionar especialidade de serviço"
          className="no-scrollbar mt-12 flex items-center gap-1.5 overflow-x-auto rounded-full border border-white/12 bg-white/[0.03] p-1.5"
        >
          {SERVICE_PLANS.map((service) => {
            const active = service.id === activeService.id;
            return (
              <button
                key={service.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveServiceId(service.id)}
                className={`min-h-[44px] flex-1 rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-[#050505]'
                    : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                {service.shortTitle}
              </button>
            );
          })}
        </div>

        {/* Cartão resumo editorial da especialidade selecionada */}
        <div className="liquid-glass mt-8 flex flex-col gap-6 overflow-hidden rounded-[24px] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex min-w-0 flex-1 flex-col gap-5 sm:flex-row sm:items-center">
            <MediaShowcase
              videoUrl={activeService.videoUrl}
              posterUrl={activeService.imageUrl}
              variant={inferNicheLoopVariant(activeService.id)}
              alt={activeService.imageAlt}
              aspectClassName="aspect-[16/10] sm:aspect-[4/3]"
              widthClassName="w-full sm:w-36 md:w-40"
              className="shrink-0 rounded-2xl"
            />
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                Especialidade Ativa
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-medium text-white sm:text-3xl">
                {activeService.title}
              </h3>
              <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                {activeService.subtitle}
              </p>
            </div>
          </div>

          <div className="shrink-0 border-t border-white/[0.08] pt-4 text-left sm:border-t-0 sm:pt-0 sm:text-right">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA]">
              Base Inicial
            </p>
            <p className="mt-1 font-mono text-2xl font-medium tabular-nums text-white">
              {activeService.startingPrice}
            </p>
          </div>
        </div>

        {/* Atalho rápido de comparação no telemóvel (Básico / Médio / Premium / Plus) */}
        <div
          aria-label="Comparar níveis no telemóvel"
          className="mt-6 flex items-center justify-between gap-2 sm:hidden"
        >
          {activeService.plans.map((plan, idx) => (
            <button
              key={plan.id}
              type="button"
              onClick={() => handleJumpToTier(idx)}
              className={`min-h-[40px] flex-1 rounded-full border px-2 py-1.5 text-[11px] font-medium transition-colors ${
                activeTierIndex === idx
                  ? 'border-white/50 bg-white/15 text-white'
                  : 'border-white/12 bg-white/[0.02] text-[#A1A1AA]'
              }`}
            >
              {plan.name}
            </button>
          ))}
        </div>

        {/* 4 Planos: carrossel horizontal snap no mobile + grelha de 4 colunas no desktop */}
        <div
          ref={mobileTrackRef}
          className="no-scrollbar -mx-6 mt-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 sm:mx-0 sm:mt-8 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4"
        >
          {activeService.plans.map((plan, planIdx) => {
            const isRecommended = Boolean(plan.recommended);
            return (
              <motion.article
                key={`${activeService.id}-${plan.id}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={SCROLL_VIEWPORT_CONFIG}
                transition={{
                  duration: 0.56,
                  delay: computeCascadeDelay(planIdx, 4, 0.08),
                  ease: [0.22, 1, 0.36, 1],
                }}
                onPointerMove={handleGlassPointerMove}
                onPointerLeave={handleGlassPointerLeave}
                className={`liquid-glass-card liquid-glass-hover flex min-w-[82vw] max-w-[330px] snap-center shrink-0 flex-col justify-between overflow-hidden rounded-[24px] p-6 sm:min-w-0 sm:max-w-none ${
                  isRecommended
                    ? 'border-white/55 bg-white/[0.04] shadow-[0_24px_60px_-18px_rgba(255,255,255,0.16)]'
                    : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#F4F4F5]">
                      {plan.name}
                    </span>
                    {isRecommended && (
                      <span className="liquid-glass rounded-full px-3 py-1 text-[10px] font-medium tracking-[0.06em] text-white">
                        Mais Escolhido
                      </span>
                    )}
                  </div>

                  <p className="mt-5 font-mono text-3xl font-medium tabular-nums tracking-tight text-white">
                    {plan.priceLabel}
                  </p>

                  <div className="mt-6 flex items-start gap-2.5 border-t border-white/[0.08] pt-5 text-xs leading-[1.65] text-[#F4F4F5]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-white"
                      aria-hidden="true"
                    />
                    <span>{plan.deliverables}</span>
                  </div>
                </div>

                <div className="mt-8 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      setCheckoutSelection({ service: activeService, plan })
                    }
                    className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-200 active:scale-[0.98] whitespace-nowrap ${
                      isRecommended
                        ? 'bg-white text-[#050505] hover:bg-[#F4F4F5]'
                        : 'liquid-glass-button text-white'
                    }`}
                  >
                    <CreditCard className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Aderir via PayPay</span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <PayPayCheckoutModal
        selection={checkoutSelection}
        whatsappNumber={whatsappNumber}
        onClose={() => setCheckoutSelection(null)}
      />
    </section>
  );
}
