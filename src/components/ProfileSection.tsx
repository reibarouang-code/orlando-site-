import {
  ArrowRight,
  Compass,
  Globe,
  Instagram,
  Layers,
  Mail,
  MapPin,
  Milestone,
  UserCheck,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  PROFILE_DATA,
  type ContactInfoConfig,
  type PageId,
  type SiteIdentityConfig,
  type SocialChannelConfig,
} from '../data/portfolioData';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  getConfirmedSocialChannels,
} from '../utils/portfolioLogic';
import {
  handleGlassPointerLeave,
  handleGlassPointerMove,
} from '../utils/useGlassSheen';

interface ProfileSectionProps {
  identity: SiteIdentityConfig;
  contact: ContactInfoConfig;
  socials: SocialChannelConfig[];
  portraitUrl: string | null;
  onNavigate: (page: PageId) => void;
}

export function ProfileSection({
  identity,
  contact,
  socials,
  portraitUrl,
  onNavigate,
}: ProfileSectionProps) {
  const confirmedSocials = getConfirmedSocialChannels(socials);
  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsappNumber,
    contact.whatsappDefaultMessage
  );
  const mailtoUrl = buildMailtoUrl(contact.professionalEmail);

  return (
    <section
      aria-labelledby="perfil-titulo"
      className="bg-[#050505] pt-24 pb-16 lg:pt-28 lg:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] text-[#C8A45D]">
              Perfil Profissional
            </p>
            <h1
              id="perfil-titulo"
              className="mt-4 font-serif text-4xl font-semibold leading-tight text-[#F5F5F5] sm:text-5xl"
            >
              Identidade profissional, direção criativa e propósito.
            </h1>
          </div>

          <p className="text-xs text-[#8A8A93]">
            {identity.name} · {identity.descriptor} · {identity.location}
          </p>
        </div>

        {/* Bloco superior completo: Fotografia + Apresentação + Identidade */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div
            onPointerMove={handleGlassPointerMove}
            onPointerLeave={handleGlassPointerLeave}
            className="liquid-glass-card overflow-hidden rounded-3xl p-4 sm:p-5 lg:col-span-4"
          >
            <div className="aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#0A0A0A]">
              {portraitUrl ? (
                <img
                  src={portraitUrl}
                  alt={identity.portrait.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-between p-6 text-center">
                  <div className="flex w-full items-center justify-between text-[11px] tracking-[0.18em] text-[#8A8A93]">
                    <span>PERFIL</span>
                    <span className="text-[#C8A45D]">{identity.location}</span>
                  </div>
                  <div className="my-auto">
                    <UserCheck
                      className="mx-auto h-10 w-10 text-[#C8A45D]/80"
                      aria-hidden="true"
                    />
                    <p className="mt-4 font-serif text-xl text-[#F5F5F5]">
                      {identity.brand}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#8A8A93]">
                      Espaço sincronizado com a fotografia original configurada na página inicial.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('casa')}
                    className="text-xs font-medium text-[#C8A45D] underline underline-offset-4 hover:text-[#E2C587]"
                  >
                    Carregar pré-visualização na Casa
                  </button>
                </div>
              )}
            </div>
          </div>

          <article
            onPointerMove={handleGlassPointerMove}
            onPointerLeave={handleGlassPointerLeave}
            className="liquid-glass-card flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-8"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <UserCheck className="h-5 w-5 text-[#C8A45D]" aria-hidden="true" />
                  <h2 className="text-lg font-semibold text-[#F5F5F5]">
                    Apresentação &amp; Identidade Profissional
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA]">
                  <MapPin className="h-3.5 w-3.5 text-[#C8A45D]" aria-hidden="true" />
                  <span>{identity.location}</span>
                </span>
              </div>

              <p className="mt-6 text-base leading-relaxed text-[#D4D4D8] sm:text-lg">
                {PROFILE_DATA.summary}
              </p>

              <div className="mt-6 border-t border-white/8 pt-6">
                <div className="flex items-center gap-2 text-xs font-medium text-[#C8A45D]">
                  <Milestone className="h-4 w-4" aria-hidden="true" />
                  <span>Percurso</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {PROFILE_DATA.journey}
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
              <div>
                <p className="text-xs text-[#71717A]">Nome</p>
                <p className="mt-1 text-sm font-medium text-[#F5F5F5]">
                  {identity.name}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#71717A]">Identidade profissional</p>
                <p className="mt-1 text-sm font-medium text-[#F5F5F5]">
                  {PROFILE_DATA.identity}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#71717A]">Localização</p>
                <p className="mt-1 text-sm font-medium text-[#F5F5F5]">
                  {identity.location}
                </p>
              </div>
            </div>
          </article>
        </div>

        {/* Blocos detalhados: Áreas de atuação, Competências, Objetivos e Redes Sociais */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <article
            onPointerMove={handleGlassPointerMove}
            onPointerLeave={handleGlassPointerLeave}
            className="liquid-glass-card rounded-3xl p-7"
          >
            <div className="flex items-center gap-2.5">
              <Compass className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
              <h3 className="text-base font-semibold text-[#F5F5F5]">
                Áreas de Atuação
              </h3>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D4D4D8]">
              {PROFILE_DATA.areasOfAction.map((area) => (
                <li
                  key={area}
                  className="border-b border-white/6 pb-2.5 last:border-none last:pb-0"
                >
                  {area}
                </li>
              ))}
            </ul>
          </article>

          <article
            onPointerMove={handleGlassPointerMove}
            onPointerLeave={handleGlassPointerLeave}
            className="liquid-glass-card rounded-3xl p-7"
          >
            <div className="flex items-center gap-2.5">
              <Layers className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
              <h3 className="text-base font-semibold text-[#F5F5F5]">
                Competências &amp; Interesses
              </h3>
            </div>
            <div className="mt-4 space-y-4">
              <div>
                <p className="text-xs text-[#71717A]">Competências práticas</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#D4D4D8]">
                  {PROFILE_DATA.coreCompetencies.join(' · ')}
                </p>
              </div>
              <div className="border-t border-white/8 pt-4">
                <p className="text-xs text-[#71717A]">Interesses intelectuais</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                  {PROFILE_DATA.interests.join(' · ')}
                </p>
              </div>
            </div>
          </article>

          <article
            onPointerMove={handleGlassPointerMove}
            onPointerLeave={handleGlassPointerLeave}
            className="liquid-glass-card rounded-3xl p-7"
          >
            <div className="flex items-center gap-2.5">
              <Globe className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
              <h3 className="text-base font-semibold text-[#F5F5F5]">
                Objetivos
              </h3>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
              {PROFILE_DATA.objectives}
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => onNavigate('sobre')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C8A45D] transition-colors hover:text-[#E2C587]"
              >
                <span>Aprofundar identidade intelectual em Sobre Mim</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>

          <article
            onPointerMove={handleGlassPointerMove}
            onPointerLeave={handleGlassPointerLeave}
            className="liquid-glass-card flex flex-col justify-between rounded-3xl p-7"
          >
            <div>
              <div className="flex items-center gap-2.5">
                <Instagram className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
                <h3 className="text-base font-semibold text-[#F5F5F5]">
                  Contactos &amp; Redes Oficiais
                </h3>
              </div>
              <p className="mt-3 text-sm text-[#A1A1AA]">
                Canais oficiais confirmados para acompanhamento profissional e contacto direto.
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass-button inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2 text-xs font-medium text-[#F5F5F5]"
              >
                <Instagram className="h-3.5 w-3.5 text-[#C8A45D]" aria-hidden="true" />
                <span>{contact.instagramHandle}</span>
              </a>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-button inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#F5F5F5]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
                  <span>Falar no WhatsApp</span>
                </a>
              )}

              {mailtoUrl && (
                <a
                  href={mailtoUrl}
                  className="liquid-glass-button inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#F5F5F5]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#C8A45D]" aria-hidden="true" />
                  <span>E-mail</span>
                </a>
              )}

              {confirmedSocials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-button inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#F5F5F5]"
                >
                  <span>{social.label}</span>
                </a>
              ))}

              <button
                type="button"
                onClick={() => onNavigate('contactos')}
                className="inline-flex min-h-[42px] items-center rounded-full border border-white/14 px-4 py-2 text-xs font-medium text-[#D4D4D8] transition-colors hover:border-[#C8A45D]/60 hover:text-[#F5F5F5]"
              >
                Abrir página de Contactos
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
