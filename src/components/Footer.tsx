import { ArrowUpRight, Lock, Mail } from 'lucide-react';
import {
  NAV_DESTINATIONS,
  type ContactInfoConfig,
  type PageId,
  type SiteIdentityConfig,
} from '../data/portfolioData';
import { buildMailtoUrl, buildWhatsAppUrl } from '../utils/portfolioLogic';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  identity: SiteIdentityConfig;
  contact: ContactInfoConfig;
  onNavigate: (page: PageId) => void;
  onScrollToSection?: (
    sectionId:
      | 'servicos-planos'
      | 'estudos-de-caso'
      | 'parcerias-patrocinios'
  ) => void;
  onOpenAdmin: () => void;
}

export function Footer({
  identity,
  contact,
  onNavigate,
  onScrollToSection,
  onOpenAdmin,
}: FooterProps) {
  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsappNumber,
    contact.whatsappDefaultMessage
  );
  const mailtoUrl = buildMailtoUrl(contact.professionalEmail);

  return (
    <footer className="border-t border-white/10 bg-[#050505] pt-14 pb-28 lg:pb-14">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="font-serif text-2xl font-semibold tracking-wider text-[#F5F5F5]">
              {identity.name}.
            </p>
            <p className="mt-1 text-xs font-medium tracking-[0.2em] text-[#C8A45D]">
              {identity.descriptor}
            </p>
            <p className="mt-4 font-serif text-lg italic text-[#D4D4D8]">
              “{identity.footerQuote}”
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <nav
              aria-label="Links do rodapé"
              className="flex flex-wrap gap-5 text-xs text-[#A1A1AA]"
            >
              {NAV_DESTINATIONS.map((dest) => (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => onNavigate(dest.id)}
                  className="transition-colors hover:text-[#F5F5F5]"
                >
                  {dest.shortLabel}
                </button>
              ))}
              {onScrollToSection && (
                <>
                  <button
                    type="button"
                    onClick={() => onScrollToSection('servicos-planos')}
                    className="text-[#C8A45D] transition-colors hover:text-[#F5F5F5]"
                  >
                    Serviços
                  </button>
                  <button
                    type="button"
                    onClick={() => onScrollToSection('parcerias-patrocinios')}
                    className="text-[#C8A45D] transition-colors hover:text-[#F5F5F5]"
                  >
                    Parcerias
                  </button>
                </>
              )}
            </nav>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-[#D4D4D8]">
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C8A45D]"
              >
                <span>Instagram: {contact.instagramHandle}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {whatsappUrl && contact.whatsappNumber && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C8A45D]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
                  <span>{contact.whatsappNumber}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}

              {mailtoUrl && contact.professionalEmail && (
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#C8A45D]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#C8A45D]" aria-hidden="true" />
                  <span>{contact.professionalEmail}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/8 pt-6 text-xs text-[#71717A] sm:flex-row sm:items-center">
          <p>© 2026 {identity.name}. Todos os direitos reservados.</p>
          <div className="flex items-center gap-4">
            <span>{identity.location}</span>
            <a
              href="/admin"
              onClick={(event) => {
                event.preventDefault();
                onOpenAdmin();
              }}
              className="inline-flex items-center gap-1 text-[#71717A] transition-colors hover:text-[#C8A45D]"
            >
              <Lock className="h-3 w-3" aria-hidden="true" />
              <span>Admin</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
