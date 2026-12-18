import { ArrowUpRight, Lock, Mail } from 'lucide-react';
import {
  INTERACTIVE_DEMOS,
  PAYPAY_DETAILS,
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
import { BrandMark } from './BrandMark';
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
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Coluna 1: Marca e Origem */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <BrandMark
                variant="inline"
                decorative
                className="h-6 w-6 opacity-95"
              />
              <p className="font-serif text-2xl font-medium tracking-[0.14em] text-white">
                {identity.name}
              </p>
            </div>
            <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
              {identity.descriptor} · Kilamba, Angola
            </p>
            <p className="mt-5 font-serif text-lg italic text-[#F4F4F5]">
              “{identity.footerQuote}”
            </p>
            <p className="mt-4 font-mono text-xs text-[#A1A1AA]">
              {PAYPAY_DETAILS.methodName} · Entidade {PAYPAY_DETAILS.entity} ·
              Ref. {PAYPAY_DETAILS.reference}
            </p>
          </div>

          {/* Coluna 2: Secções & Demos ao Vivo */}
          <div className="grid grid-cols-2 gap-8 md:col-span-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
                Estúdio
              </p>
              <nav
                aria-label="Navegação do estúdio no rodapé"
                className="mt-3 flex flex-col gap-2 text-xs text-[#A1A1AA]"
              >
                <button
                  type="button"
                  onClick={() => onScrollToAnchor('manifesto')}
                  className="text-left transition-colors hover:text-white"
                >
                  Manifesto
                </button>
                <button
                  type="button"
                  onClick={() => onScrollToAnchor('servicos')}
                  className="text-left transition-colors hover:text-white"
                >
                  Serviços
                </button>
                <button
                  type="button"
                  onClick={() => onScrollToAnchor('demos')}
                  className="text-left transition-colors hover:text-white"
                >
                  Demos
                </button>
                <button
                  type="button"
                  onClick={() => onScrollToAnchor('processo')}
                  className="text-left transition-colors hover:text-white"
                >
                  Processo
                </button>
                <button
                  type="button"
                  onClick={() => onScrollToAnchor('planos')}
                  className="text-left transition-colors hover:text-white"
                >
                  Planos
                </button>
                <button
                  type="button"
                  onClick={() => onScrollToAnchor('faq')}
                  className="text-left transition-colors hover:text-white"
                >
                  FAQ
                </button>
              </nav>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
                Demos Ao Vivo
              </p>
              <nav
                aria-label="Demos interativas no rodapé"
                className="mt-3 flex flex-col gap-2 text-xs text-[#A1A1AA]"
              >
                {INTERACTIVE_DEMOS.map((demo) => (
                  <a
                    key={demo.id}
                    href={demo.routePath}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(demo.pageId);
                    }}
                    className="transition-colors hover:text-white"
                  >
                    {demo.title}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => onNavigate('sobre')}
                  className="text-left transition-colors hover:text-white"
                >
                  Sobre mim
                </button>
              </nav>
            </div>
          </div>

          {/* Coluna 3: Canais Diretos */}
          <div className="md:col-span-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
              Canais Oficiais
            </p>
            <div className="mt-3 flex flex-col gap-2.5 text-xs font-medium text-[#F4F4F5]">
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

              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-75"
              >
                <span>Instagram: {contact.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
              </a>

              {mailtoUrl && contact.professionalEmail && (
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-75"
                >
                  <Mail className="h-3.5 w-3.5 text-[#A1A1AA]" aria-hidden="true" />
                  <span className="font-mono break-all">
                    {contact.professionalEmail}
                  </span>
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-[#A1A1AA] sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <BrandMark
              variant="watermark"
              decorative
              className="h-5 w-5 opacity-60 transition-opacity duration-200 hover:opacity-100"
            />
            <p>
              © 2026 ORLANDO | DIGITAL CREATIVE · Kilamba, Angola · Todos os direitos reservados.
            </p>
          </div>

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
