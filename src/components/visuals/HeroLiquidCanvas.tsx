import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { shouldPlayProceduralCanvas } from '../../utils/nicheMediaLogic';

interface LightParticle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftAmp: number;
  phase: number;
  alpha: number;
}

function createParticles(count: number, width: number, height: number): LightParticle[] {
  const list: LightParticle[] = [];
  for (let i = 0; i < count; i++) {
    // Distribuição determinística suave sem jitter
    const seed = (i * 9301 + 49297) % 233280;
    const norm = seed / 233280;
    const norm2 = ((i * 4231 + 17931) % 233280) / 233280;
    list.push({
      x: norm * width,
      y: norm2 * height,
      radius: 0.9 + (i % 3) * 0.55,
      speedY: 0.14 + (i % 4) * 0.06,
      driftAmp: 10 + (i % 5) * 6,
      phase: i * 0.85,
      alpha: 0.14 + (i % 4) * 0.075,
    });
  }
  return list;
}

export function HeroLiquidCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isInView, setIsInView] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(
    typeof document === 'undefined' ? true : document.visibilityState === 'visible'
  );

  useEffect(() => {
    const onVisChange = () => {
      setIsTabVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', onVisChange);
    return () => document.removeEventListener('visibilitychange', onVisChange);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.clientWidth || 1200;
    let height = canvas.clientHeight || 720;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = createParticles(28, width, height);

    const resize = () => {
      width = canvas.clientWidth || 1200;
      height = canvas.clientHeight || 720;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(28, width, height);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    let rafId = 0;
    const startTime = performance.now();

    const drawFrame = (elapsedSec: number) => {
      ctx.clearRect(0, 0, width, height);

      // Brilho ambiente frio em prata platina (zero tons de cobre)
      const ambient = ctx.createRadialGradient(
        width * 0.56,
        height * 0.34,
        10,
        width * 0.56,
        height * 0.34,
        Math.max(width, height) * 0.52
      );
      ambient.addColorStop(0, 'rgba(255, 255, 255, 0.055)');
      ambient.addColorStop(0.42, 'rgba(212, 212, 216, 0.02)');
      ambient.addColorStop(1, 'rgba(5, 5, 5, 0)');
      ctx.fillStyle = ambient;
      ctx.fillRect(0, 0, width, height);

      // Ondas fluidas de refração Liquid Glass
      const ribbons = [
        { baseY: 0.28, amp: 24, freq: 0.0032, speed: 0.42, alpha: 0.075, stroke: 1.1 },
        { baseY: 0.46, amp: 32, freq: 0.0024, speed: -0.31, alpha: 0.055, stroke: 0.9 },
        { baseY: 0.68, amp: 20, freq: 0.0038, speed: 0.26, alpha: 0.045, stroke: 0.8 },
      ];

      for (const ribbon of ribbons) {
        ctx.beginPath();
        const yCenter = height * ribbon.baseY;
        const step = 28;
        for (let x = -step; x <= width + step; x += step) {
          const wave =
            Math.sin(x * ribbon.freq + elapsedSec * ribbon.speed) * ribbon.amp +
            Math.cos(x * ribbon.freq * 0.55 - elapsedSec * ribbon.speed * 0.7) *
              (ribbon.amp * 0.45);
          const y = yCenter + wave;
          if (x === -step) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        const grad = ctx.createLinearGradient(0, yCenter - 40, width, yCenter + 40);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        grad.addColorStop(0.28, `rgba(255, 255, 255, ${ribbon.alpha})`);
        grad.addColorStop(0.55, `rgba(228, 228, 231, ${ribbon.alpha * 1.3})`);
        grad.addColorStop(0.82, `rgba(255, 255, 255, ${ribbon.alpha * 0.7})`);
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = ribbon.stroke;
        ctx.stroke();
      }

      // Partículas de luz prata flutuando lentamente
      for (const p of particles) {
        const yOffset = (p.y - elapsedSec * p.speedY * 22) % height;
        const currentY = yOffset < 0 ? yOffset + height : yOffset;
        const currentX =
          p.x + Math.sin(elapsedSec * 0.45 + p.phase) * p.driftAmp;

        const glow = ctx.createRadialGradient(
          currentX,
          currentY,
          0,
          currentX,
          currentY,
          p.radius * 4.2
        );
        glow.addColorStop(0, `rgba(255, 255, 255, ${p.alpha})`);
        glow.addColorStop(0.45, `rgba(212, 212, 216, ${p.alpha * 0.35})`);
        glow.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(currentX, currentY, p.radius * 4.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const shouldPlay = shouldPlayProceduralCanvas(
      isInView,
      isTabVisible,
      prefersReducedMotion
    );

    if (!shouldPlay) {
      drawFrame(1.2);
      return () => {
        window.removeEventListener('resize', resize);
      };
    }

    const renderLoop = (now: number) => {
      const elapsedSec = (now - startTime) / 1000;
      drawFrame(elapsedSec);
      rafId = window.requestAnimationFrame(renderLoop);
    };

    rafId = window.requestAnimationFrame(renderLoop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [isInView, isTabVisible, prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="hero-liquid-canvas"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}
