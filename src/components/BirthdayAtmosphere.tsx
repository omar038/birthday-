import { useEffect, useRef } from 'react';

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: Array<{ x: number; y: number }>;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  twinkle: boolean;
}

interface AmbientGlint {
  x: number;
  y: number;
  vy: number;
  vx: number;
  size: number;
  alpha: number;
  phase: number;
  color: string;
}

const SCRATCH_FESTIVE_COLORS = [
  '#4EE6B0',
  '#53C8E8',
  '#E7DF86',
  '#F28BB2',
  '#A992F5',
  '#F5B971'
];

/** Trigger celebratory fireworks from anywhere in the app */
export function triggerBirthdayFireworks(count = 4) {
  window.dispatchEvent(new CustomEvent('birthday:fireworks', { detail: { count } }));
}

export function BirthdayAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];
    const glints: AmbientGlint[] = Array.from({ length: 28 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vy: -(0.18 + Math.random() * 0.42),
      vx: (Math.random() - 0.5) * 0.25,
      size: 1.2 + Math.random() * 2.1,
      alpha: 0.2 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
      color: SCRATCH_FESTIVE_COLORS[Math.floor(Math.random() * SCRATCH_FESTIVE_COLORS.length)]
    }));

    const launchRocket = (preferredX?: number, preferredTargetY?: number) => {
      if (rockets.length > 14) return;
      const margin = Math.min(120, width * 0.12);
      const startX =
        preferredX ?? margin + Math.random() * Math.max(100, width - margin * 2);
      const targetY =
        preferredTargetY !== undefined
          ? Math.max(height * 0.08, Math.min(height * 0.72, preferredTargetY))
          : height * (0.12 + Math.random() * 0.34);
      const color =
        SCRATCH_FESTIVE_COLORS[Math.floor(Math.random() * SCRATCH_FESTIVE_COLORS.length)];

      rockets.push({
        x: startX,
        y: height + 10,
        vx: (Math.random() - 0.5) * 1.1,
        vy: -(8.8 + Math.random() * 3.6),
        targetY,
        color,
        trail: []
      });
    };

    const explodeRocket = (rocket: Rocket) => {
      const count = 34 + Math.floor(Math.random() * 20);
      const secondaryColor =
        SCRATCH_FESTIVE_COLORS[Math.floor(Math.random() * SCRATCH_FESTIVE_COLORS.length)];

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
        const speed = 1.6 + Math.random() * 4.4;
        sparks.push({
          x: rocket.x,
          y: rocket.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.014,
          size: 1.5 + Math.random() * 2.2,
          color: i % 3 === 0 ? secondaryColor : rocket.color,
          twinkle: Math.random() > 0.45
        });
      }
    };

    const launchVolley = (count: number) => {
      const safeCount = Math.min(Math.max(1, count), 10);
      for (let i = 0; i < safeCount; i++) {
        window.setTimeout(() => {
          launchRocket();
        }, i * 190);
      }
    };

    const onCustomFireworks = (ev: Event) => {
      const detail = (ev as CustomEvent<{ count?: number }>).detail;
      launchVolley(detail?.count ?? 4);
    };

    // Launch a soft celebratory rocket whenever the user taps/clicks outside interactive game boards
    let lastTapTime = 0;
    const onScreenPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-no-fireworks="true"]')) return;
      const now = Date.now();
      if (now - lastTapTime < 500) return;
      lastTapTime = now;
      launchRocket(e.clientX, e.clientY);
    };

    window.addEventListener('birthday:fireworks', onCustomFireworks);
    window.addEventListener('pointerdown', onScreenPointerDown, { passive: true });

    const welcomeTimer = window.setTimeout(() => {
      launchVolley(4);
    }, 450);

    const ambientInterval = window.setInterval(() => {
      if (document.hidden) return;
      launchRocket();
      if (Math.random() > 0.55) {
        window.setTimeout(() => launchRocket(), 280);
      }
    }, 4200);

    let rafId = 0;
    let tick = 0;

    const animate = () => {
      tick += 0.03;
      ctx.clearRect(0, 0, width, height);

      for (const g of glints) {
        g.y += g.vy;
        g.x += g.vx + Math.sin(tick + g.phase) * 0.18;
        if (g.y < -12) {
          g.y = height + 12;
          g.x = Math.random() * width;
        }
        const twinkleAlpha = g.alpha * (0.55 + 0.45 * Math.sin(tick * 2.2 + g.phase));
        ctx.save();
        ctx.globalAlpha = twinkleAlpha;
        ctx.fillStyle = g.color;
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 9) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy *= 0.985;

        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          const ratio = (t + 1) / r.trail.length;
          ctx.save();
          ctx.globalAlpha = ratio * 0.75;
          ctx.fillStyle = r.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.2 + ratio * 1.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Bright rocket head (lightweight glow without GPU-heavy shadowBlur)
        ctx.globalAlpha = 0.35;
        ctx.fillStyle = r.color;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY || r.vy > -1.4) {
          explodeRocket(r);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.972;
        s.vy = s.vy * 0.972 + 0.055;
        s.alpha -= s.decay;

        if (s.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        const flicker = s.twinkle ? 0.65 + 0.35 * Math.sin(tick * 8 + i) : 1;
        const a = Math.max(0, s.alpha * flicker);
        ctx.globalAlpha = a * 0.28;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = a;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(welcomeTimer);
      window.clearInterval(ambientInterval);
      window.removeEventListener('resize', resize);
      window.removeEventListener('birthday:fireworks', onCustomFireworks);
      window.removeEventListener('pointerdown', onScreenPointerDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
    />
  );
}
