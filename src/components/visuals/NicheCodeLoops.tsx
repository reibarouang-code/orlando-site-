import { motion, useReducedMotion } from 'motion/react';
import type { NicheLoopVariant } from '../../utils/nicheMediaLogic';

interface LoopProps {
  reducedMotion: boolean;
}

/**
 * 1) Loop "Criação de Sites":
 * Wireframe/interface Liquid Glass montando-se e deslizando dentro de moldura vítrea (60fps, GPU-only)
 */
function WebCreationLoop({ reducedMotion }: LoopProps) {
  return (
    <div
      data-testid="niche-loop-web"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#050505] p-3.5 sm:p-4"
    >
      {/* Grade técnica sutil em prata fria */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />

      {/* Moldura de vidro Liquid Glass simulando viewport */}
      <div className="relative z-10 flex h-full w-full max-w-[340px] flex-col overflow-hidden rounded-xl border border-white/20 bg-white/[0.04] p-2.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.24),0_16px_36px_rgba(0,0,0,0.8)] backdrop-blur-md">
        {/* Barra superior de janela */}
        <div className="flex items-center justify-between border-b border-white/12 pb-2">
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-white/45" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
          </div>
          <motion.div
            animate={reducedMotion ? undefined : { opacity: [0.45, 0.85, 0.45] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            className="h-2 w-24 rounded-full bg-white/14"
          />
          <div className="h-2 w-4 rounded-full bg-white/20" />
        </div>

        {/* Blocos de wireframe se montando e deslizando suavemente */}
        <div className="mt-2.5 grid flex-1 grid-cols-12 gap-2">
          <motion.div
            animate={
              reducedMotion
                ? undefined
                : { y: [8, 0, 0, -4], opacity: [0.35, 1, 1, 0.4] }
            }
            transition={{
              duration: 4.4,
              repeat: Infinity,
              ease: [0.22, 1, 0.36, 1],
              times: [0, 0.25, 0.78, 1],
            }}
            className="col-span-7 flex flex-col justify-between rounded-lg border border-white/15 bg-white/[0.05] p-2"
          >
            <div className="space-y-1.5">
              <div className="h-1.5 w-10 rounded-full bg-white/40" />
              <div className="h-2.5 w-full rounded bg-white/80" />
              <div className="h-2.5 w-4/5 rounded bg-white/55" />
            </div>
            <div className="mt-2 flex items-center gap-1.5">
              <div className="h-3.5 w-14 rounded-full border border-white/40 bg-white/20" />
              <div className="h-3.5 w-10 rounded-full border border-white/15 bg-white/[0.05]" />
            </div>
          </motion.div>

          <motion.div
            animate={
              reducedMotion
                ? undefined
                : { x: [10, 0, 0, 6], opacity: [0.3, 0.95, 0.95, 0.35] }
            }
            transition={{
              duration: 4.4,
              delay: 0.22,
              repeat: Infinity,
              ease: [0.22, 1, 0.36, 1],
              times: [0, 0.28, 0.78, 1],
            }}
            className="col-span-5 flex flex-col justify-between rounded-lg border border-white/18 bg-gradient-to-br from-white/14 to-white/[0.02] p-2"
          >
            <div className="h-full w-full rounded border border-white/15 bg-white/[0.04]" />
          </motion.div>

          {/* Linha inferior modular */}
          {[0, 1, 2].map((col) => (
            <motion.div
              key={col}
              animate={
                reducedMotion
                  ? undefined
                  : { y: [6, 0, 0, 4], opacity: [0.35, 0.9, 0.9, 0.35] }
              }
              transition={{
                duration: 4.4,
                delay: 0.35 + col * 0.12,
                repeat: Infinity,
                ease: [0.22, 1, 0.36, 1],
                times: [0, 0.3, 0.78, 1],
              }}
              className="col-span-4 h-7 rounded-md border border-white/12 bg-white/[0.04] p-1.5"
            >
              <div className="h-1.5 w-8 rounded-full bg-white/45" />
            </motion.div>
          ))}
        </div>

        {/* Cursor luminoso deslizando com precisão */}
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            animate={{
              x: [14, 150, 210, 88, 14],
              y: [46, 28, 74, 88, 46],
            }}
            transition={{
              duration: 5.4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 rounded-full border border-white bg-white/85 shadow-[0_0_12px_rgba(255,255,255,0.85)]"
          />
        )}
      </div>
    </div>
  );
}

/**
 * 2) Loop "Design Digital":
 * Grelha de alinhamento (grid system), formas geométricas vítreas e vetores ajustando com precisão
 */
function DigitalDesignLoop({ reducedMotion }: LoopProps) {
  return (
    <div
      data-testid="niche-loop-design"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#050505]"
    >
      <svg
        viewBox="0 0 360 210"
        className="h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="platGlassGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#A1A1AA" stopOpacity="0.03" />
          </linearGradient>
          <linearGradient id="platStroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#A1A1AA" stopOpacity="0.22" />
          </linearGradient>
        </defs>

        {/* Grid system de precisão */}
        {[60, 120, 180, 240, 300].map((x) => (
          <line
            key={`vx-${x}`}
            x1={x}
            y1="0"
            x2={x}
            y2="210"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />
        ))}
        {[42, 84, 126, 168].map((y) => (
          <line
            key={`hy-${y}`}
            x1="0"
            y1={y}
            x2="360"
            y2={y}
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />
        ))}

        {/* Círculo de proporção áurea */}
        <motion.circle
          cx="180"
          cy="105"
          r="58"
          stroke="url(#platStroke)"
          strokeWidth="1"
          strokeDasharray="4 4"
          animate={reducedMotion ? undefined : { rotate: [0, 90, 180] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '180px 105px' }}
        />

        {/* Plano geométrico vítreo esquerdo */}
        <motion.rect
          x="104"
          y="48"
          width="88"
          height="112"
          rx="14"
          fill="url(#platGlassGrad)"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1"
          animate={
            reducedMotion
              ? undefined
              : { x: [104, 118, 104], y: [48, 42, 48] }
          }
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Plano geométrico vítreo direito */}
        <motion.rect
          x="168"
          y="62"
          width="94"
          height="94"
          rx="47"
          fill="url(#platGlassGrad)"
          stroke="rgba(255,255,255,0.34)"
          strokeWidth="1"
          animate={
            reducedMotion
              ? undefined
              : { x: [168, 154, 168], y: [62, 68, 62] }
          }
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Curva vetor Bezier de precisão e pontos âncora */}
        <motion.path
          d="M 78 144 C 132 56, 224 156, 286 64"
          stroke="#FFFFFF"
          strokeOpacity="0.82"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={{ pathLength: reducedMotion ? 1 : 0.25 }}
          animate={
            reducedMotion
              ? undefined
              : { pathLength: [0.25, 1, 1, 0.25], opacity: [0.5, 1, 1, 0.5] }
          }
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Linhas tangentes & nós vetoriais */}
        <line
          x1="78"
          y1="144"
          x2="132"
          y2="56"
          stroke="rgba(255,255,255,0.24)"
          strokeWidth="1"
        />
        <line
          x1="286"
          y1="64"
          x2="224"
          y2="156"
          stroke="rgba(255,255,255,0.24)"
          strokeWidth="1"
        />
        {[
          { cx: 78, cy: 144 },
          { cx: 132, cy: 56 },
          { cx: 224, cy: 156 },
          { cx: 286, cy: 64 },
        ].map((node, idx) => (
          <motion.circle
            key={idx}
            cx={node.cx}
            cy={node.cy}
            r="3.2"
            fill="#050505"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            animate={reducedMotion ? undefined : { scale: [0.85, 1.15, 0.85] }}
            transition={{
              duration: 2.8,
              delay: idx * 0.25,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
          />
        ))}
      </svg>
    </div>
  );
}

/**
 * 3) Loop "Social Media":
 * Cards de feed/stories deslizando com métricas minimalistas subindo suavemente
 */
function SocialMediaLoop({ reducedMotion }: LoopProps) {
  return (
    <div
      data-testid="niche-loop-social"
      className="relative flex h-full w-full items-center justify-center gap-3 overflow-hidden bg-[#050505] p-3.5 sm:p-4"
    >
      {/* Coluna esquerda: Feed/Stories deslizando */}
      <div className="relative h-full w-[54%] max-w-[175px] overflow-hidden rounded-xl border border-white/18 bg-white/[0.03] p-2 shadow-[inset_0_1px_1px_rgba(255,255,255,0.22)]">
        {/* Stories row */}
        <div className="flex items-center gap-1.5 border-b border-white/10 pb-2">
          {[0, 1, 2, 3].map((story) => (
            <motion.div
              key={story}
              animate={
                reducedMotion
                  ? undefined
                  : { opacity: [0.5, 1, 0.5] }
              }
              transition={{
                duration: 2.6,
                delay: story * 0.35,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="h-5 w-5 shrink-0 rounded-full border border-white/40 bg-white/10"
            />
          ))}
        </div>

        {/* Feed cards em movimento suave vertical */}
        <motion.div
          animate={reducedMotion ? undefined : { y: [0, -34, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-2 space-y-2"
        >
          {[0, 1, 2].map((card) => (
            <div
              key={card}
              className="rounded-lg border border-white/14 bg-white/[0.05] p-2"
            >
              <div className="h-11 w-full rounded bg-gradient-to-br from-white/18 via-white/[0.06] to-transparent" />
              <div className="mt-1.5 flex items-center justify-between">
                <div className="h-1.5 w-14 rounded-full bg-white/45" />
                <div className="h-1.5 w-5 rounded-full bg-white/25" />
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Coluna direita: Painel minimalista de métricas em ascensão */}
      <div className="flex h-full w-[42%] max-w-[140px] flex-col justify-between rounded-xl border border-white/18 bg-white/[0.04] p-2.5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.22)]">
        <div className="space-y-1">
          <div className="h-1.5 w-12 rounded-full bg-white/40" />
          <div className="h-2.5 w-16 rounded bg-white/80" />
        </div>

        {/* Gráfico ascendente em prata platina */}
        <svg viewBox="0 0 110 56" className="my-1 w-full" fill="none" aria-hidden="true">
          <line
            x1="0"
            y1="52"
            x2="110"
            y2="52"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1"
          />
          <motion.path
            d="M 6 46 Q 32 42 48 28 T 104 8"
            stroke="#FFFFFF"
            strokeWidth="1.75"
            strokeLinecap="round"
            initial={{ pathLength: reducedMotion ? 1 : 0.15 }}
            animate={
              reducedMotion
                ? undefined
                : { pathLength: [0.15, 1, 1, 0.15] }
            }
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>

        {/* Barras verticais de alcance */}
        <div className="flex h-10 items-end justify-between gap-1.5 pt-1">
          {[38, 56, 74, 96].map((pct, i) => (
            <motion.div
              key={pct}
              style={{ height: `${pct}%`, transformOrigin: 'bottom' }}
              animate={
                reducedMotion
                  ? undefined
                  : { scaleY: [0.35, 1, 0.85, 0.35] }
              }
              transition={{
                duration: 3.8,
                delay: i * 0.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="flex-1 rounded-t border border-white/25 bg-gradient-to-t from-white/10 to-white/45"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * 4) Loop "Automação Digital":
 * Nós vítreos interligados com pulsos contínuos em prata platina
 */
function AutomationFlowLoop({ reducedMotion }: LoopProps) {
  return (
    <div
      data-testid="niche-loop-automation"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#050505]"
    >
      <svg viewBox="0 0 360 210" className="h-full w-full" fill="none" aria-hidden="true">
        <line
          x1="74"
          y1="105"
          x2="180"
          y2="105"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.2"
        />
        <path
          d="M 180 105 C 220 105, 224 62, 276 62"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.2"
        />
        <path
          d="M 180 105 C 220 105, 224 148, 276 148"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.2"
        />

        {/* Pulso de sinal prata */}
        {!reducedMotion && (
          <>
            <motion.circle
              r="3"
              fill="#FFFFFF"
              animate={{ cx: [74, 180], cy: [105, 105], opacity: [0, 1, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.circle
              r="3"
              fill="#E4E4E7"
              animate={{
                cx: [180, 228, 276],
                cy: [105, 62, 62],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2.2,
                delay: 0.7,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <motion.circle
              r="3"
              fill="#E4E4E7"
              animate={{
                cx: [180, 228, 276],
                cy: [105, 148, 148],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2.2,
                delay: 1.1,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </>
        )}

        {/* Nós Liquid Glass */}
        {[
          { x: 46, y: 81, w: 48, h: 48 },
          { x: 154, y: 79, w: 52, h: 52 },
          { x: 268, y: 40, w: 46, h: 44 },
          { x: 268, y: 126, w: 46, h: 44 },
        ].map((box, idx) => (
          <motion.g
            key={idx}
            animate={reducedMotion ? undefined : { opacity: [0.75, 1, 0.75] }}
            transition={{
              duration: 3,
              delay: idx * 0.35,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <rect
              x={box.x}
              y={box.y}
              width={box.w}
              height={box.h}
              rx="12"
              fill="rgba(255,255,255,0.06)"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="1"
            />
            <line
              x1={box.x + 12}
              y1={box.y + box.h / 2}
              x2={box.x + box.w - 12}
              y2={box.y + box.h / 2}
              stroke="rgba(255,255,255,0.55)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </motion.g>
        ))}
      </svg>
    </div>
  );
}

interface NicheCodeLoopProps {
  variant: NicheLoopVariant;
}

export function NicheCodeLoop({ variant }: NicheCodeLoopProps) {
  const reducedMotion = Boolean(useReducedMotion());

  switch (variant) {
    case 'web':
      return <WebCreationLoop reducedMotion={reducedMotion} />;
    case 'social':
      return <SocialMediaLoop reducedMotion={reducedMotion} />;
    case 'automation':
      return <AutomationFlowLoop reducedMotion={reducedMotion} />;
    case 'design':
    default:
      return <DigitalDesignLoop reducedMotion={reducedMotion} />;
  }
}
