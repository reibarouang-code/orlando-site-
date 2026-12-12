import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Instagram } from 'lucide-react';
import type { ContactInfoConfig, PageId } from '../data/portfolioData';
import {
  buildWhatsAppUrl,
  resolveEffectiveWhatsAppNumber,
  sanitizeExternalLinkUrl,
} from '../utils/portfolioLogic';
import { emitLiquidToast } from '../utils/toastBus';
import { ScrollReveal } from './ScrollReveal';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HomeContactSectionProps {
  contact: ContactInfoConfig;
  onNavigate: (page: PageId) => void;
}

async function copyContactValueSafe(value: string): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // fallback abaixo
  }

  if (typeof document !== 'undefined') {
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

  return false;
}

export function HomeContactSection({
  contact,
  onNavigate,
}: HomeContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'whatsapp' | null>(null);

  const effectiveWhatsApp = resolveEffectiveWhatsAppNumber(
    contact.whatsappNumber
  );
  const whatsappUrl = buildWhatsAppUrl(
    effectiveWhatsApp,
    contact.whatsappDefaultMessage
  );
  const instagramUrl = sanitizeExternalLinkUrl(contact.instagramUrl);
  const emailAddress = contact.professionalEmail || 'orlandoalfredo46@gmail.com';

  useEffect(() => {
    if (!copiedField) return;
    const timer = window.setTimeout(() => {
      setCopiedField(null);
    }, 2800);
    return () => window.clearTimeout(timer);
  }, [copiedField]);

  const handleCopy = async (
    field: 'email' | 'whatsapp',
    value: string,
    label: string
  ) => {
    const copied = await copyContactValueSafe(value);
    setCopiedField(field);
    emitLiquidToast(
      copied
        ? `${label} copiado para a área de transferência`
        : `${label}: ${value}`
    );
  };

  return (
    <section
      id="contactos"
      aria-labelledby="home-contactos-titulo"
      className="border-t border-white/[0.08] bg-[#0B0B0D] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <ScrollReveal>
          <div className="liquid-glass rounded-[28px] p-8 sm:p-12 lg:p-16">
            <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
                  Iniciar Conversa · {contact.locationLabel}
                </p>
                <h2
                  id="home-contactos-titulo"
                  className="font-display-section mt-4 font-serif font-medium tracking-[-0.015em] text-white"
                >
                  Pronto para dar uma presença à altura do teu negócio?
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-[1.65] text-[#A1A1AA] sm:text-base">
                  Falamos diretamente sobre os objetivos da tua marca, definimos o
                  formato certo e arrancamos sem burocracia.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#050505] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#F4F4F5] active:scale-[0.98] whitespace-nowrap"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#050505]" />
                    <span>Falar no WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                {instagramUrl && (
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="liquid-glass-button inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-medium text-white hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap"
                  >
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                    <span>{contact.instagramHandle}</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={() =>
                    void handleCopy('whatsapp', effectiveWhatsApp, 'WhatsApp')
                  }
                  className="liquid-glass-button inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap"
                >
                  {copiedField === 'whatsapp' ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>Copiar WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    void handleCopy('email', emailAddress, 'E-mail')
                  }
                  className="liquid-glass-button inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>Copiar E-mail</span>
                </button>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-[#A1A1AA]">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <span className="font-mono">{emailAddress}</span>
                <span className="font-mono">{effectiveWhatsApp}</span>
                <span className="font-mono">{contact.instagramHandle}</span>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('contactos')}
                className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-white transition-opacity hover:opacity-75"
              >
                <span>Abrir formulário de projeto</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
