import { useState } from 'react';
import { Check, CreditCard } from 'lucide-react';
import {
  SERVICE_PLANS,
  type ServiceCatalogItem,
  type ServiceId,
  type ServicePlanTier,
} from '../data/portfolioData';
import {
  handleGlassPointerLeave,
  handleGlassPointerMove,
} from '../utils/useGlassSheen';
import { PayPayCheckoutModal } from './PayPayCheckoutModal';
import { ResilientImage } from './ResilientImage';

interface ServicesPlansSectionProps {
  whatsappNumber: string | null | undefined;
}

export function ServicesPlansSection({
  whatsappNumber,
}: ServicesPlansSectionProps) {
  const [activeServiceId, setActiveServiceId] =
    useState<ServiceId>('identidade-visual');
  const [checkoutSelection, setCheckoutSelection] = useState<{
    service: ServiceCatalogItem;
    plan: ServicePlanTier;
  } | null>(null);

  const activeService =
    SERVICE_PLANS.find((item) => item.id === activeServiceId) ??
    SERVICE_PLANS[0];

  return (
    <section
      id="servicos-planos"
      aria-labelledby="servicos-planos-titulo"
      data-no-swipe="true"
      className="border-t border-white/10 bg-[#070709] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] text-[#C8A45D]">
              Serviços &amp; Planos Exclusivos
            </p>
            <h2
              id="servicos-planos-titulo"
              className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#F5F5F5] sm:text-4xl lg:text-[2.65rem]"
            >
              Escolha o serviço e o plano ideal para a sua marca.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Soluções organizadas em 4 frentes estratégicas com planos claros a partir de 15.000 Kz, pagamento rápido por PayPay (Entidade 10116) e acompanhamento direto no WhatsApp.
            </p>
          </div>

          <p className="text-xs font-medium text-[#C8A45D]">
            {activeService.title} · Desde {activeService.startingPrice}
          </p>
        </div>

        {/* Cartões visuais dos 4 Serviços (com miniatura real + seleção direta) */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_PLANS.map((service, index) => {
            const active = service.id === activeService.id;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveServiceId(service.id)}
                aria-pressed={active}
                onPointerMove={handleGlassPointerMove}
                onPointerLeave={handleGlassPointerLeave}
                className={`liquid-glass-card group flex flex-col overflow-hidden rounded-2xl text-left transition-all duration-200 hover:-translate-y-0.5 ${
                  active
                    ? 'border-[#C8A45D]/70 shadow-[0_18px_42px_-14px_rgba(200,164,93,0.28)]'
                    : 'opacity-85 hover:opacity-100'
                }`}
              >
                <ResilientImage
                  src={service.imageUrl}
                  alt={service.imageAlt}
                  fallbackTitle={service.shortTitle}
                  fallbackCategory={`0${index + 1}`}
                  aspectClassName="aspect-[16/9]"
                  className="border-b border-white/10"
                  imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-medium tracking-[0.12em] text-[#C8A45D]">
                      0{index + 1}.
                    </span>
                    <span className="tabular-nums text-[#D4D4D8]">
                      Desde {service.startingPrice}
                    </span>
                  </div>
                  <p className="mt-1.5 font-serif text-lg font-semibold leading-snug text-[#F5F5F5]">
                    {service.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Barra rápida de navegação entre os 4 Serviços */}
        <div
          role="tablist"
          aria-label="Selecionar serviço"
          className="liquid-glass-card no-scrollbar mt-6 flex items-center gap-1.5 overflow-x-auto rounded-full p-1.5"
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
                className={`min-h-[42px] flex-1 rounded-full border px-4 py-2 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${
                  active
                    ? 'liquid-glass-active text-[#F5F5F5]'
                    : 'border-transparent text-[#A1A1AA] hover:text-[#F5F5F5]'
                }`}
              >
                {service.shortTitle}
              </button>
            );
          })}
        </div>

        {/* Faixa de apresentação visual do serviço ativo */}
        <div className="liquid-glass-card mt-8 flex flex-col gap-5 overflow-hidden rounded-3xl p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-center gap-4 sm:gap-5">
            <ResilientImage
              src={activeService.imageUrl}
              alt={activeService.imageAlt}
              fallbackTitle={activeService.shortTitle}
              aspectClassName="aspect-[4/3]"
              className="w-24 shrink-0 rounded-2xl border border-white/12 sm:w-32"
            />
            <div>
              <p className="text-[11px] font-medium tracking-[0.16em] text-[#C8A45D]">
                SERVIÇO SELECIONADO
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold text-[#F5F5F5] sm:text-3xl">
                {activeService.title}
              </h3>
              <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                {activeService.subtitle}
              </p>
            </div>
          </div>

          <div className="shrink-0 text-left sm:text-right">
            <p className="text-[11px] text-[#8A8A93]">Investimento inicial</p>
            <p className="mt-0.5 font-serif text-2xl font-semibold tabular-nums text-[#E5C67D]">
              {activeService.startingPrice}
            </p>
          </div>
        </div>

        {/* 4 Planos: Básico, Médio, Premium e Plus */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {activeService.plans.map((plan) => {
            const isRecommended = Boolean(plan.recommended);
            return (
              <article
                key={`${activeService.id}-${plan.id}`}
                onPointerMove={handleGlassPointerMove}
                onPointerLeave={handleGlassPointerLeave}
                className={`liquid-glass-card flex flex-col justify-between overflow-hidden rounded-3xl p-6 ${
                  isRecommended
                    ? 'border-[#C8A45D]/50 shadow-[0_20px_50px_-14px_rgba(200,164,93,0.2)]'
                    : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold tracking-[0.14em] text-[#C8A45D]">
                      {plan.name.toUpperCase()}
                    </span>
                    {isRecommended && (
                      <span className="text-[11px] font-medium text-[#E5C67D]">
                        Mais procurado
                      </span>
                    )}
                  </div>

                  <p className="mt-3 font-serif text-3xl font-semibold tabular-nums text-[#F5F5F5]">
                    {plan.priceLabel}
                  </p>

                  <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.02] p-2.5">
                    <ResilientImage
                      src={activeService.imageUrl}
                      alt={`${activeService.shortTitle} — Plano ${plan.name}`}
                      fallbackTitle={plan.name}
                      aspectClassName="aspect-square"
                      className="h-12 w-12 shrink-0 rounded-xl border border-white/10"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-medium text-[#F5F5F5]">
                        {activeService.shortTitle}
                      </p>
                      <p className="truncate text-[11px] text-[#8A8A93]">
                        Plano {plan.name} · PayPay
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-start gap-2.5 border-t border-white/10 pt-4 text-xs leading-relaxed text-[#D4D4D8]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A45D]"
                      aria-hidden="true"
                    />
                    <span>{plan.deliverables}</span>
                  </div>
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      setCheckoutSelection({ service: activeService, plan })
                    }
                    className={`liquid-glass-button inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium text-[#F5F5F5] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap ${
                      isRecommended ? 'border-[#C8A45D]/55' : ''
                    }`}
                  >
                    <CreditCard
                      className="h-3.5 w-3.5 shrink-0 text-[#C8A45D]"
                      aria-hidden="true"
                    />
                    <span>Pagar / Aderir com PayPay</span>
                  </button>
                </div>
              </article>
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
