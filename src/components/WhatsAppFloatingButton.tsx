import { Instagram } from 'lucide-react';
import type { ContactInfoConfig } from '../data/portfolioData';
import {
  buildWhatsAppUrl,
  sanitizeExternalLinkUrl,
} from '../utils/portfolioLogic';
import { WhatsAppIcon } from './WhatsAppIcon';

interface WhatsAppFloatingButtonProps {
  contact: ContactInfoConfig;
}

export function WhatsAppFloatingButton({
  contact,
}: WhatsAppFloatingButtonProps) {
  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsappNumber,
    contact.whatsappDefaultMessage
  );
  const instagramUrl = sanitizeExternalLinkUrl(contact.instagramUrl);

  if (!whatsappUrl && !instagramUrl) {
    return null;
  }

  return (
    <div
      data-no-swipe="true"
      className="fixed bottom-24 right-4 z-50 flex flex-col items-center gap-3 sm:bottom-6 sm:right-6"
    >
      {instagramUrl && (
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visitar Instagram ${contact.instagramHandle}`}
          title={`Instagram ${contact.instagramHandle}`}
          className="group inline-flex h-12 w-12 items-center justify-center rounded-full transition-transform duration-300 hover:-translate-y-1 hover:scale-105 active:scale-95 sm:h-13 sm:w-13"
        >
          <span className="liquid-glass relative flex h-full w-full items-center justify-center rounded-full border border-white/20 shadow-[0_14px_34px_rgba(0,0,0,0.8)] transition-all duration-300 group-hover:border-[#E1306C]/65 group-hover:shadow-[0_18px_40px_rgba(225,48,108,0.22)]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(225,48,108,0.16),rgba(200,164,93,0.08)_55%,transparent_75%)] opacity-85 transition-opacity duration-300 group-hover:opacity-100"
            />
            <Instagram
              className="relative h-5 w-5 text-[#F5F5F5] transition-transform duration-300 group-hover:scale-110 group-hover:text-[#F472B6]"
              aria-hidden="true"
            />
          </span>
        </a>
      )}

      {whatsappUrl && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar no WhatsApp"
          title="Falar no WhatsApp"
          className="group inline-flex h-14 w-14 items-center justify-center rounded-full transition-transform duration-300 hover:-translate-y-1 hover:scale-105 active:scale-95"
        >
          <span className="liquid-glass relative flex h-full w-full items-center justify-center rounded-full border border-white/20 shadow-[0_14px_34px_rgba(0,0,0,0.8)] transition-all duration-300 group-hover:border-[#25D366]/70 group-hover:shadow-[0_18px_42px_rgba(37,211,102,0.28)]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(37,211,102,0.18),transparent_65%)] opacity-85 transition-opacity duration-300 group-hover:opacity-100"
            />
            <WhatsAppIcon className="relative h-6 w-6 text-[#25D366] transition-transform duration-300 group-hover:scale-110" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0.5 right-0.5 h-3 w-3 rounded-full border-2 border-[#050505] bg-[#25D366]"
            />
          </span>
        </a>
      )}
    </div>
  );
}
