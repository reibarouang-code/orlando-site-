import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Check, Copy, CreditCard, MessageCircle, X } from 'lucide-react';
import {
  PAYPAY_DETAILS,
  type ServiceCatalogItem,
  type ServicePlanTier,
} from '../data/portfolioData';
import {
  buildPayPayProofWhatsAppUrl,
  buildPayPayQuestionWhatsAppUrl,
} from '../utils/portfolioLogic';
import { WhatsAppIcon } from './WhatsAppIcon';

interface PayPayCheckoutModalProps {
  selection: {
    service: ServiceCatalogItem;
    plan: ServicePlanTier;
  } | null;
  whatsappNumber: string | null | undefined;
  onClose: () => void;
}

async function copyTextSafe(value: string): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // fallback below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function PayPayCheckoutModal({
  selection,
  whatsappNumber,
  onClose,
}: PayPayCheckoutModalProps) {
  const [copiedField, setCopiedField] = useState<'entity' | 'reference' | null>(
    null
  );

  useEffect(() => {
    if (!selection) return;
    setCopiedField(null);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selection, onClose]);

  if (!selection || typeof document === 'undefined') return null;

  const { service, plan } = selection;

  const proofUrl = buildPayPayProofWhatsAppUrl(
    whatsappNumber,
    service.title,
    plan.name,
    plan.priceLabel
  );
  const questionUrl = buildPayPayQuestionWhatsAppUrl(
    whatsappNumber,
    service.title,
    plan.name,
    plan.priceLabel
  );

  const handleCopy = async (field: 'entity' | 'reference', value: string) => {
    const ok = await copyTextSafe(value);
    if (ok) {
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2200);
    }
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-paypay-titulo"
      data-no-swipe="true"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/84 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="liquid-glass max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#C8A45D]/40 bg-[#C8A45D]/12 text-[#C8A45D]">
              <CreditCard className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[11px] font-medium tracking-[0.18em] text-[#C8A45D]">
                PAGAMENTO VIA {PAYPAY_DETAILS.methodName.toUpperCase()}
              </p>
              <h2
                id="modal-paypay-titulo"
                className="font-serif text-2xl font-semibold text-[#F5F5F5]"
              >
                Aderir ao Plano {plan.name}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de pagamento PayPay"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#F5F5F5] transition-colors hover:border-[#C8A45D]/60"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Resumo do pedido */}
        <div className="mt-5 rounded-2xl border border-white/12 bg-[#0B0B0D]/90 p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-xs text-[#8A8A93]">Serviço selecionado</p>
              <p className="mt-0.5 text-sm font-semibold text-[#F5F5F5]">
                {service.title}
              </p>
              <p className="mt-1 text-xs text-[#C8A45D]">
                Plano {plan.name} · {plan.deliverables}
              </p>
            </div>
            <p className="font-serif text-2xl font-semibold tabular-nums text-[#F5F5F5]">
              {plan.priceLabel}
            </p>
          </div>
        </div>

        {/* Dados PayPay com botões de copiar */}
        <div className="mt-5 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#8A8A93]">Método de Pagamento</span>
            <span className="font-semibold text-[#F5F5F5]">
              {PAYPAY_DETAILS.methodName}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-[#0B0B0D] px-4 py-3">
            <div>
              <p className="text-[11px] font-medium tracking-[0.12em] text-[#8A8A93]">
                ENTIDADE
              </p>
              <p className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-[#F5F5F5]">
                {PAYPAY_DETAILS.entity}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void handleCopy('entity', PAYPAY_DETAILS.entity)}
              aria-label="Copiar Entidade PayPay 10116"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#C8A45D]/60 whitespace-nowrap shrink-0"
            >
              {copiedField === 'entity' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
                  <span className="text-[#25D366]">Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#C8A45D]" aria-hidden="true" />
                  <span>Copiar</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-[#0B0B0D] px-4 py-3">
            <div>
              <p className="text-[11px] font-medium tracking-[0.12em] text-[#8A8A93]">
                REFERÊNCIA
              </p>
              <p className="mt-0.5 font-mono text-lg font-semibold tabular-nums text-[#F5F5F5]">
                {PAYPAY_DETAILS.reference}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                void handleCopy('reference', PAYPAY_DETAILS.reference)
              }
              aria-label="Copiar Referência PayPay 933239701"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#C8A45D]/60 whitespace-nowrap shrink-0"
            >
              {copiedField === 'reference' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
                  <span className="text-[#25D366]">Copiado!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#C8A45D]" aria-hidden="true" />
                  <span>Copiar</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Instrução clara pós-pagamento */}
        <p className="mt-4 rounded-2xl border border-[#C8A45D]/30 bg-[#C8A45D]/10 px-4 py-3 text-xs leading-relaxed text-[#E5C67D]">
          Após efetuar o pagamento no PayPay (Entidade{' '}
          <strong className="font-semibold tabular-nums">10116</strong> ·
          Referência{' '}
          <strong className="font-semibold tabular-nums">933239701</strong>),
          clique abaixo em <strong>“Enviar Comprovativo no WhatsApp”</strong>{' '}
          para iniciar o seu projeto de imediato.
        </p>

        {/* Ações WhatsApp */}
        <div className="mt-6 flex flex-col gap-3">
          <a
            href={proofUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass-button inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border-[#25D366]/45 px-6 py-3 text-sm font-medium text-[#F5F5F5] transition-all hover:-translate-y-0.5 hover:border-[#25D366]/80"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
            <span>Enviar Comprovativo no WhatsApp</span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#C8A45D]" aria-hidden="true" />
          </a>

          <a
            href={questionUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/14 bg-white/[0.04] px-5 py-2.5 text-xs font-medium text-[#D4D4D8] transition-colors hover:border-[#C8A45D]/50 hover:text-[#F5F5F5]"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-[#C8A45D]" aria-hidden="true" />
            <span>Tirar Dúvida no WhatsApp</span>
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}
