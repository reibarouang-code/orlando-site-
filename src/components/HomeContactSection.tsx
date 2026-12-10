import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Instagram } from 'lucide-react';
import type { ContactInfoConfig, PageId } from '../data/portfolioData';
import {
  buildWhatsAppUrl,
  resolveEffectiveWhatsAppNumber,
  sanitizeExternalLinkUrl,
} from '../utils/portfolioLogic';
import { ScrollReveal } from './ScrollReveal';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HomeContactSectionProps {
  contact: ContactInfoConfig;
  onNavigate: (page: PageId) => void;
}

export function HomeContactSection({
  contact,
  onNavigate,
}: HomeContactSectionProps) {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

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
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleCopyEmail = async () => {
    let copied = false;
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(emailAddress);
        copied = true;
      }
    } catch {
      // fallback below
    }

    if (!copied && typeof document !== 'undefined') {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = emailAddress;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    setToastMessage(
      copied
        ? 'E-mail copiado para a área de transferência'
        : `E-mail: ${emailAddress}`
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
                  Iniciar Conversa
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
                  onClick={handleCopyEmail}
                  className="liquid-glass-button inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-medium text-white hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap"
                >
                  {toastMessage ? (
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
                <span className="font-mono">
                  {effectiveWhatsApp}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('contactos')}
                className="inline-flex items-center gap-1.5 font-medium text-white transition-opacity hover:opacity-75"
              >
                <span>Abrir formulário de projeto</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Liquid Glass Toast ao copiar e-mail (via Portal para viewport real) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {toastMessage && (
              <motion.div
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2"
              >
                <div className="liquid-glass flex items-center gap-2.5 rounded-full px-5 py-3 text-xs font-medium text-white whitespace-nowrap">
                  <Check className="h-4 w-4 text-white" aria-hidden="true" />
                  <span>{toastMessage}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
