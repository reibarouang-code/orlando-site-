import { ArrowLeft, Shield } from 'lucide-react';
import { PRIVACY_POLICY_CONTENT } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

interface PrivacyPolicySectionProps {
  onBackHome: () => void;
}

export function PrivacyPolicySection({
  onBackHome,
}: PrivacyPolicySectionProps) {
  return (
    <section
      aria-labelledby="privacidade-titulo"
      className="min-h-screen bg-[#050505] pt-32 pb-24 lg:pt-36 lg:pb-32"
    >
      <div className="mx-auto max-w-[860px] px-6 lg:px-8">
        <ScrollReveal>
          <button
            type="button"
            onClick={onBackHome}
            className="liquid-glass-button inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2 text-xs font-medium text-[#F4F4F5] transition-transform hover:-translate-x-0.5"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Voltar ao Início</span>
          </button>

          <div className="mt-10 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
            <Shield className="h-4 w-4 text-white" aria-hidden="true" />
            <span>Documento Legal</span>
          </div>

          <h1
            id="privacidade-titulo"
            className="font-display-section mt-4 font-serif font-medium tracking-[-0.02em] text-white"
          >
            {PRIVACY_POLICY_CONTENT.title}
          </h1>

          <p className="mt-3 font-mono text-xs text-[#A1A1AA]">
            {PRIVACY_POLICY_CONTENT.lastUpdated}
          </p>
        </ScrollReveal>

        <div className="mt-12 space-y-6">
          {PRIVACY_POLICY_CONTENT.sections.map((sec) => (
            <ScrollReveal key={sec.number}>
              <article className="liquid-glass rounded-[24px] p-6 sm:p-8">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-[#A1A1AA]">
                    {sec.number}
                  </span>
                  <h2 className="font-serif text-xl font-medium text-white sm:text-2xl">
                    {sec.title}
                  </h2>
                </div>
                <p className="mt-4 text-sm leading-[1.75] text-[#A1A1AA] sm:text-base">
                  {sec.body}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-12 flex justify-start border-t border-white/[0.08] pt-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#050505] transition-colors hover:bg-[#F4F4F5]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Voltar ao Início</span>
          </button>
        </div>
      </div>
    </section>
  );
}
