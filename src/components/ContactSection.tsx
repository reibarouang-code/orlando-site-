import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Music2,
  Send,
} from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import type {
  ContactInfoConfig,
  SocialChannelConfig,
  SocialPlatformId,
} from '../data/portfolioData';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  getConfirmedSocialChannels,
  hasValidationErrors,
  sanitizeContactInput,
  validateContactForm,
  type ContactFormValues,
  type ContactValidationErrors,
} from '../utils/portfolioLogic';
import {
  handleGlassPointerLeave,
  handleGlassPointerMove,
} from '../utils/useGlassSheen';

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function SocialIcon({ id }: { id: SocialPlatformId }) {
  const cls = 'h-4 w-4 text-[#C8A45D]';
  switch (id) {
    case 'linkedin':
      return <Linkedin className={cls} aria-hidden="true" />;
    case 'github':
      return <Github className={cls} aria-hidden="true" />;
    case 'tiktok':
      return <Music2 className={cls} aria-hidden="true" />;
  }
}

interface ContactSectionProps {
  contact: ContactInfoConfig;
  socials: SocialChannelConfig[];
}

export function ContactSection({ contact, socials }: ContactSectionProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(
    null
  );
  const [copiedKey, setCopiedKey] = useState<'ig' | 'email' | 'wa' | null>(null);
  const [channelNotice, setChannelNotice] = useState<string | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsappNumber,
    contact.whatsappDefaultMessage
  );
  const mailtoUrl = buildMailtoUrl(contact.professionalEmail);
  const confirmedSocials = getConfirmedSocialChannels(socials);

  const handleFieldChange = (
    field: keyof ContactFormValues,
    nextValue: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);

    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    const sanitized = sanitizeContactInput(values);
    setSubmittedData(sanitized);
    setValues(INITIAL_VALUES);
    setErrors({});
    setChannelNotice(null);
  };

  const handleReset = () => {
    setSubmittedData(null);
    setErrors({});
  };

  const handleCopy = async (key: 'ig' | 'email' | 'wa', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleUnconfiguredWhatsApp = () => {
    setChannelNotice(
      `Contacto direto por WhatsApp preparado para configuração. Entretanto, utilize o Instagram ${contact.instagramHandle} ou o formulário.`
    );
  };

  const handleUnconfiguredEmail = () => {
    setChannelNotice(
      'Endereço de email profissional preparado para configuração. Pode enviar a sua mensagem diretamente pelo formulário ao lado.'
    );
    nameInputRef.current?.focus();
  };

  return (
    <section
      aria-labelledby="contacto-titulo"
      className="bg-[#050505] pt-24 pb-16 lg:pt-28 lg:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.22em] text-[#C8A45D]">
                Contactos Oficiais
              </p>
              <h1
                id="contacto-titulo"
                className="mt-4 font-serif text-4xl font-semibold leading-tight text-[#F5F5F5] sm:text-5xl"
              >
                Vamos construir ideias em conjunto.
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                Canais oficiais para conversas profissionais, parcerias digitais e troca de ideias criativas.
              </p>

              <div className="mt-8 space-y-4">
                {/* Instagram oficial */}
                <div
                  onPointerMove={handleGlassPointerMove}
                  onPointerLeave={handleGlassPointerLeave}
                  className="liquid-glass-card rounded-3xl p-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04]">
                      <Instagram
                        className="h-5 w-5 text-[#C8A45D]"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p className="text-xs text-[#8A8A93]">Instagram</p>
                      <p className="text-base font-semibold text-[#F5F5F5]">
                        {contact.instagramHandle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="liquid-glass-button inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[#F5F5F5] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                    >
                      <span>Visitar Instagram</span>
                      <ArrowUpRight className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopy('ig', contact.instagramHandle)}
                      aria-label="Copiar utilizador do Instagram"
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-white/14 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-[#D4D4D8] transition-colors hover:border-[#C8A45D]/60 hover:text-[#F5F5F5]"
                    >
                      {copiedKey === 'ig' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#C8A45D]" aria-hidden="true" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* WhatsApp e Email oficiais */}
                <div
                  onPointerMove={handleGlassPointerMove}
                  onPointerLeave={handleGlassPointerLeave}
                  className="liquid-glass-card space-y-5 rounded-3xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs text-[#8A8A93]">WhatsApp direto</p>
                      {contact.whatsappNumber && (
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy('wa', contact.whatsappNumber!)
                          }
                          aria-label="Copiar número do WhatsApp"
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-[#A1A1AA] transition-colors hover:text-[#C8A45D]"
                        >
                          {copiedKey === 'wa' ? (
                            <>
                              <Check className="h-3 w-3 text-[#C8A45D]" aria-hidden="true" />
                              <span>Copiado</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" aria-hidden="true" />
                              <span>Copiar número</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                    <p className="mt-1 text-base font-semibold text-[#F5F5F5]">
                      {contact.whatsappNumber ?? contact.whatsappPlaceholder}
                    </p>
                    <div className="mt-3">
                      {whatsappUrl ? (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="liquid-glass-button inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border-[#25D366]/35 px-5 py-2.5 text-sm font-medium text-[#F5F5F5] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#25D366]/70 active:scale-[0.98]"
                        >
                          <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                          <span>Falar no WhatsApp</span>
                          <ArrowUpRight className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={handleUnconfiguredWhatsApp}
                          className="liquid-glass-button inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#F5F5F5]"
                        >
                          <WhatsAppIcon className="h-4 w-4 text-[#C8A45D]" />
                          <span>Falar no WhatsApp</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-4">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs text-[#8A8A93]">E-mail oficial</p>
                      {contact.professionalEmail && (
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy('email', contact.professionalEmail!)
                          }
                          aria-label="Copiar endereço de e-mail"
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-[#A1A1AA] transition-colors hover:text-[#C8A45D]"
                        >
                          {copiedKey === 'email' ? (
                            <>
                              <Check className="h-3 w-3 text-[#C8A45D]" aria-hidden="true" />
                              <span>Copiado</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" aria-hidden="true" />
                              <span>Copiar e-mail</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>
                    <p className="mt-1 break-all text-sm font-semibold text-[#F5F5F5]">
                      {contact.professionalEmail ??
                        contact.professionalEmailPlaceholder}
                    </p>
                    <div className="mt-3">
                      {mailtoUrl ? (
                        <a
                          href={mailtoUrl}
                          className="liquid-glass-button inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#F5F5F5] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
                        >
                          <Mail className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
                          <span>Enviar e-mail</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#C8A45D]" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={handleUnconfiguredEmail}
                          className="liquid-glass-button inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#F5F5F5]"
                        >
                          <Mail className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
                          <span>E-mail profissional</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {channelNotice && (
                    <p
                      role="status"
                      aria-live="polite"
                      className="border-t border-white/8 pt-3 text-xs leading-relaxed text-[#C8A45D]"
                    >
                      {channelNotice}
                    </p>
                  )}
                </div>

                {/* LinkedIn, GitHub e TikTok renderizados apenas quando tiverem link confirmado */}
                {confirmedSocials.length > 0 && (
                  <div className="liquid-glass-card rounded-3xl p-6">
                    <p className="text-xs font-medium text-[#8A8A93]">
                      Outras redes confirmadas
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      {confirmedSocials.map((social) => (
                        <a
                          key={social.id}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="liquid-glass-button inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#F5F5F5] transition-all duration-200 hover:-translate-y-0.5"
                        >
                          <SocialIcon id={social.id} />
                          <span>{social.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#C8A45D]" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <p className="mt-8 text-xs text-[#71717A]">
              {contact.locationLabel}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div
              onPointerMove={handleGlassPointerMove}
              onPointerLeave={handleGlassPointerLeave}
              className="liquid-glass-card rounded-3xl p-6 sm:p-9"
            >
              {submittedData ? (
                <div role="status" aria-live="polite" className="py-6">
                  <div className="flex items-center gap-3 text-[#C8A45D]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    <h2 className="font-serif text-2xl font-semibold text-[#F5F5F5]">
                      Mensagem registada com sucesso
                    </h2>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                    Obrigado, {submittedData.name}. A sua mensagem sobre{' '}
                    <span className="text-[#F5F5F5]">
                      “{submittedData.subject}”
                    </span>{' '}
                    foi validada. Para contacto imediato, utilize o WhatsApp ou o Instagram{' '}
                    <a
                      href={contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#C8A45D] underline underline-offset-4 hover:text-[#E2C587]"
                    >
                      {contact.instagramHandle}
                    </a>
                    .
                  </p>

                  <div className="mt-6 border-t border-white/10 pt-4 text-xs leading-relaxed text-[#A1A1AA]">
                    <p>
                      <span className="text-[#71717A]">Email indicado:</span>{' '}
                      {submittedData.email}
                    </p>
                    <p className="mt-1.5">
                      <span className="text-[#71717A]">Mensagem:</span>{' '}
                      {submittedData.message}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-6 py-2.5 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-[#C8A45D]/70 hover:text-[#C8A45D]"
                  >
                    Enviar nova mensagem
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  aria-label="Formulário de contacto"
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#D4D4D8]"
                      >
                        Nome
                      </label>
                      <input
                        ref={nameInputRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) =>
                          handleFieldChange('name', e.target.value)
                        }
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'contact-name-error' : undefined
                        }
                        placeholder="O seu nome"
                        className="mt-2 w-full rounded-xl border border-white/12 bg-[#090909]/85 px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#62626B] transition-colors focus:border-[#C8A45D] focus:outline-none"
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          role="alert"
                          className="mt-1.5 text-xs text-red-400"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#D4D4D8]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) =>
                          handleFieldChange('email', e.target.value)
                        }
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'contact-email-error' : undefined
                        }
                        placeholder="seu@email.com"
                        className="mt-2 w-full rounded-xl border border-white/12 bg-[#090909]/85 px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#62626B] transition-colors focus:border-[#C8A45D] focus:outline-none"
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          role="alert"
                          className="mt-1.5 text-xs text-red-400"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-[#D4D4D8]"
                    >
                      Assunto
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) =>
                        handleFieldChange('subject', e.target.value)
                      }
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={
                        errors.subject ? 'contact-subject-error' : undefined
                      }
                      placeholder="Ex.: Colaboração, projeto ou conversa"
                      className="mt-2 w-full rounded-xl border border-white/12 bg-[#090909]/85 px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#62626B] transition-colors focus:border-[#C8A45D] focus:outline-none"
                    />
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        role="alert"
                        className="mt-1.5 text-xs text-red-400"
                      >
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#D4D4D8]"
                    >
                      Mensagem
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={values.message}
                      onChange={(e) =>
                        handleFieldChange('message', e.target.value)
                      }
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      placeholder="Partilhe a sua ideia ou proposta..."
                      className="mt-2 w-full resize-y rounded-xl border border-white/12 bg-[#090909]/85 px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#62626B] transition-colors focus:border-[#C8A45D] focus:outline-none"
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        role="alert"
                        className="mt-1.5 text-xs text-red-400"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="liquid-glass-button inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-medium text-[#F5F5F5] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] sm:w-auto"
                    >
                      <span>Enviar mensagem</span>
                      <Send className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
