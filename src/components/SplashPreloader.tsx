import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PRELOADER_TIMELINE } from '../utils/preloaderLogic';

interface SplashPreloaderProps {
  onComplete: () => void;
}

type PreloaderPhase = 'entering' | 'breathing' | 'exiting';

export function SplashPreloader({ onComplete }: SplashPreloaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<PreloaderPhase>('entering');
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const finishOnce = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      onCompleteRef.current();
    };

    if (prefersReducedMotion) {
      const quickExitTimer = window.setTimeout(() => {
        setPhase('exiting');
      }, 80);
      const quickFinishTimer = window.setTimeout(
        finishOnce,
        PRELOADER_TIMELINE.reducedMotionDurationMs
      );
      return () => {
        window.clearTimeout(quickExitTimer);
        window.clearTimeout(quickFinishTimer);
        document.body.style.overflow = previousOverflow;
      };
    }

    const breathingTimer = window.setTimeout(() => {
      setPhase('breathing');
    }, PRELOADER_TIMELINE.typographyEndMs);

    const exitTimer = window.setTimeout(() => {
      setPhase('exiting');
    }, PRELOADER_TIMELINE.breathingEndMs);

    const completeTimer = window.setTimeout(
      finishOnce,
      PRELOADER_TIMELINE.totalDurationMs + 30
    );

    return () => {
      window.clearTimeout(breathingTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(completeTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, [prefersReducedMotion]);

  const isExiting = phase === 'exiting';

  return (
    <motion.div
      role="status"
      aria-label="A carregar portfólio ORLANDO Digital Creative"
      data-testid="liquid-glass-preloader"
      data-phase={phase}
      initial={{ y: '0%' }}
      animate={{ y: isExiting ? '-100%' : '0%' }}
      transition={
        prefersReducedMotion
          ? { duration: 0.18, ease: 'easeOut' }
          : { duration: 0.6, ease: [0.76, 0, 0.24, 1] }
      }
      className={`fixed inset-0 z-[120] flex items-center justify-center overflow-hidden bg-[#050505] select-none ${
        isExiting ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      {/* Brilho radial ambiente frio em branco/prata no centro */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.88 }}
        animate={
          isExiting
            ? { opacity: 0, scale: 1.12 }
            : { opacity: 1, scale: 1 }
        }
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="preloader-ambient-glow pointer-events-none absolute inset-0"
      />

      {/* Cápsula Liquid Glass Central */}
      <motion.div
        initial={
          prefersReducedMotion
            ? { opacity: 0, scale: 1 }
            : { opacity: 0, scale: 0.94 }
        }
        animate={
          isExiting
            ? { opacity: 0, scale: prefersReducedMotion ? 1 : 1.06 }
            : { opacity: 1, scale: 1 }
        }
        transition={
          isExiting
            ? { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
            : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
        }
        className={`preloader-glass-capsule relative mx-5 w-full max-w-[440px] overflow-hidden rounded-[28px] px-7 py-9 sm:rounded-[34px] sm:px-12 sm:py-11 ${
          isExiting ? 'preloader-glass-capsule--exiting' : ''
        }`}
      >
        {/* Borda especular luminosa (mais forte no topo e à esquerda) com respiração vítrea */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0.45 }}
          animate={
            phase === 'breathing'
              ? { opacity: [0.55, 1, 0.62] }
              : isExiting
                ? { opacity: 0 }
                : { opacity: 0.72 }
          }
          transition={
            phase === 'breathing'
              ? { duration: 0.6, ease: 'easeInOut' }
              : { duration: 0.45, ease: 'easeOut' }
          }
          className="preloader-glass-rim pointer-events-none absolute inset-0 rounded-[inherit]"
        />

        {/* Specular sweep diagonal de luz branca pela superfície do vidro */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ x: '-90%', skewX: -22, opacity: 0 }}
            animate={{ x: '270%', skewX: -22, opacity: [0, 0.95, 0.8, 0] }}
            transition={{
              delay: 0.08,
              duration: 0.66,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="preloader-specular-sweep pointer-events-none absolute inset-y-0 -left-1/3 w-2/3"
          />
        )}

        {/* Conteúdo tipográfico com máscara de revelação */}
        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="overflow-hidden py-0.5">
            <motion.p
              initial={
                prefersReducedMotion
                  ? { opacity: 1, y: '0%' }
                  : { opacity: 0, y: '115%' }
              }
              animate={{ opacity: 1, y: '0%' }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.01 }
                  : {
                      delay: 0.4,
                      duration: 0.54,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
              className="preloader-title-glow pl-[0.28em] font-sans text-[1.6rem] font-semibold tracking-[0.28em] text-white sm:text-[2.15rem]"
            >
              ORLANDO
            </motion.p>
          </div>

          <motion.div
            aria-hidden="true"
            initial={
              prefersReducedMotion
                ? { scaleX: 1, opacity: 1 }
                : { scaleX: 0, opacity: 0 }
            }
            animate={{ scaleX: 1, opacity: 1 }}
            transition={
              prefersReducedMotion
                ? { duration: 0.01 }
                : {
                    delay: 0.6,
                    duration: 0.44,
                    ease: [0.22, 1, 0.36, 1],
                  }
            }
            className="mt-3.5 h-px w-full max-w-[230px] origin-center bg-gradient-to-r from-transparent via-white/80 to-transparent sm:max-w-[280px]"
          />

          <motion.p
            initial={
              prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 6 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0.01 }
                : {
                    delay: 0.78,
                    duration: 0.34,
                    ease: [0.22, 1, 0.36, 1],
                  }
            }
            className="mt-3.5 pl-[0.28em] font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-[#A1A1AA] sm:pl-[0.34em] sm:text-xs sm:tracking-[0.34em]"
          >
            DIGITAL CREATIVE
          </motion.p>
        </div>
      </motion.div>
    </motion.div>
  );
}
