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
      className="fixed bottom-5 right-5 z-40 hidden flex-col items-center gap-3 sm:flex"
    >
      {instagramUrl && (
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visitar Instagram ${contact.instagramHandle}`}
          title={`Instagram ${contact.instagramHandle}`}
          className="group inline-flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-300 hover:-translate-y-1 active:scale-95"
        >
          <span className="liquid-glass flex h-full w-full items-center justify-center rounded-full">
            <Instagram
              className="h-4 w-4 text-[#F4F4F5] transition-transform duration-300 group-hover:scale-110"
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
          className="group inline-flex h-12 w-12 items-center justify-center rounded-full transition-transform duration-300 hover:-translate-y-1 active:scale-95"
        >
          <span className="liquid-glass flex h-full w-full items-center justify-center rounded-full">
            <WhatsAppIcon className="h-5 w-5 text-white transition-transform duration-300 group-hover:scale-110" />
          </span>
        </a>
      )}
    </div>
  );
}
