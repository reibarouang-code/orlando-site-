import { ArrowUpRight, Lock, Mail } from 'lucide-react';
import {
  type ContactInfoConfig,
  type PageId,
  type SiteIdentityConfig,
} from '../data/portfolioData';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  resolveEffectiveWhatsAppNumber,
} from '../utils/portfolioLogic';
import type { HomeAnchorId } from './Navbar';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  identity: SiteIdentityConfig;
  contact: ContactInfoConfig;
  onNavigate: (page: PageId) => void;
  onScrollToAnchor: (anchor: HomeAnchorId) => void;
  onOpenAdmin: () => void;
}

export function Footer({
  identity,
  contact,
  onNavigate,
  onScrollToAnchor,
  onOpenAdmin,
}: FooterProps) {
  const effectiveWhatsApp = resolveEffectiveWhatsAppNumber(
    contact.whatsappNumber
  );
  const whatsappUrl = buildWhatsAppUrl(
    effectiveWhatsApp,
    contact.whatsappDefaultMessage
  );
  const mailtoUrl = buildMailtoUrl(contact.professionalEmail);

  return (
    <footer className="border-t border-white/[0.08] bg-[#050505] py-16">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-12 md:flex-row md:items-end">
          <div>
            <p className="font-serif text-2xl font-medium tracking-[0.14em] text-white">
              {identity.name}
            </p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
              {identity.descriptor}
            </p>
            <p className="mt-5 font-serif text-lg italic text-[#F4F4F5]">
              “{identity.footerQuote}”
            </p>
          </div>

          <div className="flex flex-col items-start gap-5 md:items-end">
            <nav
              aria-label="Navegação do rodapé"
              className="flex flex-wrap gap-x-6 gap-y-2.5 text-xs text-[#A1A1AA]"
            >
              <button
                type="button"
                onClick={() => onScrollToAnchor('servicos')}
                className="transition-colors hover:text-white"
              >
                Serviços
              </button>
              <button
                type="button"
                onClick={() => onScrollToAnchor('portfolio')}
                className="transition-colors hover:text-white"
              >
                Portfólio
              </button>
              <button
                type="button"
                onClick={() => onScrollToAnchor('processo')}
                className="transition-colors hover:text-white"
              >
                Processo
              </button>
              <button
                type="button"
                onClick={() => onScrollToAnchor('planos')}
                className="transition-colors hover:text-white"
              >
                Planos
              </button>
              <button
                type="button"
                onClick={() => onScrollToAnchor('faq')}
                className="transition-colors hover:text-white"
              >
                FAQ
              </button>
              <button
                type="button"
                onClick={() => onNavigate('sobre')}
                className="transition-colors hover:text-white"
              >
                Sobre
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contactos')}
                className="transition-colors hover:text-white"
              >
                Contactos
              </button>
            </nav>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#F4F4F5]">
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-75"
              >
                <span>Instagram: {contact.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
              </a>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-75"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 text-white" />
                  <span className="font-mono">{effectiveWhatsApp}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
                </a>
              )}

              {mailtoUrl && contact.professionalEmail && (
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-75"
                >
                  <Mail className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
                  <span className="font-mono">{contact.professionalEmail}</span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-[#A1A1AA] sm:flex-row sm:items-center">
          <p>© 2026 ORLANDO | DIGITAL CREATIVE. Todos os direitos reservados.</p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href="/privacidade"
              onClick={(event) => {
                event.preventDefault();
                onNavigate('privacidade');
              }}
              className="transition-colors hover:text-white"
            >
              Política de Privacidade
            </a>

            <a
              href="/admin"
              onClick={(event) => {
                event.preventDefault();
                onOpenAdmin();
              }}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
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
