import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  PAGE_TRANSITION_TIMING,
  shouldTriggerVeilTransition,
  type VeilPhase,
} from '../utils/pageTransitionLogic';

interface PageTransitionProps {
  routeKey: string;
  onBeforeReveal?: () => void;
  children: ReactNode;
}

export function PageTransition({
  routeKey,
  onBeforeReveal,
  children,
}: PageTransitionProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [veilPhase, setVeilPhase] = useState<VeilPhase>('idle');
  const prevRouteRef = useRef(routeKey);
  const onBeforeRevealRef = useRef(onBeforeReveal);
  onBeforeRevealRef.current = onBeforeReveal;

  useEffect(() => {
    const prevKey = prevRouteRef.current;
    if (prevKey === routeKey) return;
    prevRouteRef.current = routeKey;

    if (!shouldTriggerVeilTransition(prevKey, routeKey, prefersReducedMotion)) {
      onBeforeRevealRef.current?.();
      setVeilPhase('idle');
      return;
    }

    setVeilPhase('covering');

    // Rede de segurança caso uma troca rápida interrompa callbacks intermediários
    const safetyTimer = window.setTimeout(() => {
      setVeilPhase('idle');
    }, 1150);

    return () => {
      window.clearTimeout(safetyTimer);
    };
  }, [routeKey, prefersReducedMotion]);

  const handleExitComplete = () => {
    onBeforeRevealRef.current?.();
    if (!prefersReducedMotion) {
      setVeilPhase('revealing');
    } else {
      setVeilPhase('idle');
    }
  };

  return (
    <>
      <AnimatePresence
        mode="wait"
        initial={false}
        onExitComplete={handleExitComplete}
      >
        <motion.div
          key={routeKey}
          initial={
            prefersReducedMotion
              ? { opacity: 0, scale: 1 }
              : { opacity: 0, scale: PAGE_TRANSITION_TIMING.enterInitialScale }
          }
          animate={{
            opacity: 1,
            scale: 1,
            transition: prefersReducedMotion
              ? { duration: 0.08 }
              : {
                  duration: PAGE_TRANSITION_TIMING.enterDurationSec,
                  ease: PAGE_TRANSITION_TIMING.pageEnterEase,
                },
          }}
          exit={
            prefersReducedMotion
              ? { opacity: 0, scale: 1, transition: { duration: 0.06 } }
              : {
                  opacity: 0,
                  scale: PAGE_TRANSITION_TIMING.exitScale,
                  transition: {
                    duration: PAGE_TRANSITION_TIMING.exitDurationSec,
                    ease: PAGE_TRANSITION_TIMING.veilEase,
                  },
                }
          }
          className="will-change-[transform,opacity]"
        >
          {children}
        </motion.div>
      </AnimatePresence>

      {/* Película Liquid Glass escura cobrindo a viewport fora do ancestral com transform */}
      {veilPhase !== 'idle' && (
        <motion.div
          aria-hidden="true"
          data-testid="liquid-glass-page-veil"
          data-veil-phase={veilPhase}
          initial={{ y: '100%' }}
          animate={
            veilPhase === 'covering'
              ? {
                  y: '0%',
                  transition: {
                    duration: PAGE_TRANSITION_TIMING.exitDurationSec,
                    ease: PAGE_TRANSITION_TIMING.veilEase,
                  },
                }
              : {
                  y: '-100%',
                  transition: {
                    duration: PAGE_TRANSITION_TIMING.enterDurationSec,
                    ease: PAGE_TRANSITION_TIMING.veilEase,
                  },
                }
          }
          onAnimationComplete={() => {
            if (veilPhase === 'revealing') {
              setVeilPhase('idle');
            }
          }}
          className="page-transition-veil pointer-events-none fixed inset-0 z-[105] flex items-center justify-center overflow-hidden"
        >
          {/* Reflexo especular frio platina ultrafino na borda da cortina de vidro */}
          <div className="h-px w-40 bg-gradient-to-r from-transparent via-white/75 to-transparent sm:w-56" />
        </motion.div>
      )}
    </>
  );
}
