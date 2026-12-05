import { ArrowRight } from 'lucide-react';
import {
  ABOUT_PILLARS,
  ABOUT_SECTION_META,
  SITE_IDENTITY,
  type PageId,
} from '../data/portfolioData';
import {
  handleGlassPointerLeave,
  handleGlassPointerMove,
} from '../utils/useGlassSheen';

interface AboutSectionProps {
  onNavigate: (page: PageId) => void;
}

export function AboutSection({ onNavigate }: AboutSectionProps) {
  return (
    <section
      aria-labelledby="sobre-titulo"
      className="bg-[#050505] pt-24 pb-16 lg:pt-28 lg:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Coluna editorial esquerda com imagem de estudo */}
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-[0.22em] text-[#C8A45D]">
              Identidade Intelectual
            </p>
            <h1
              id="sobre-titulo"
              className="mt-4 font-serif text-4xl font-semibold leading-tight text-[#F5F5F5] sm:text-5xl"
            >
              Curiosidade intelectual, filosofia prática e criação.
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-[#A1A1AA]">
              Esta página reúne os princípios, o percurso pessoal e os campos de estudo que orientam a forma como penso e construo projetos digitais em {SITE_IDENTITY.location}.
            </p>

            <div className="liquid-glass-card mt-8 overflow-hidden rounded-2xl p-3">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#0C0C0C]">
                <img
                  src={ABOUT_SECTION_META.coverImageUrl}
                  alt={ABOUT_SECTION_META.coverImageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-3 px-1 text-xs leading-relaxed text-[#8A8A93]">
                Psicologia · Filosofia · Tecnologia · Economia · História · Sociologia
              </p>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onNavigate('publicacoes')}
                className="liquid-glass-button inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-xs font-medium text-[#F5F5F5]"
              >
                <span>Ler Biblioteca &amp; Publicações</span>
                <ArrowRight className="h-4 w-4 text-[#C8A45D]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Blocos editoriais aprofundados */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
            {ABOUT_PILLARS.map((pillar) => (
              <article
                key={pillar.title}
                onPointerMove={handleGlassPointerMove}
                onPointerLeave={handleGlassPointerLeave}
                className="liquid-glass-card flex flex-col justify-between rounded-2xl p-7 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="text-lg font-semibold text-[#F5F5F5]">
                      {pillar.title}
                    </h2>
                    <span className="text-xs font-medium tabular-nums text-[#C8A45D]">
                      {pillar.index}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                    {pillar.content}
                  </p>
                </div>

                {pillar.highlights && (
                  <p className="mt-5 border-t border-white/8 pt-4 text-xs leading-relaxed text-[#D4D4D8]">
                    {pillar.highlights.join(' · ')}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
