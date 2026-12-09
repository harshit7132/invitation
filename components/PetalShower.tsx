"use client";

import { useEffect, useRef } from "react";

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  w: number;
  h: number;
  color: string;
  alpha: number;
  phase: number;
  isBurst: boolean;
  isConfetti: boolean;
  life: number;
  maxLife: number;
}

const AMBIENT_COLORS = ["#d94f63", "#f59e0b", "#f1d98a", "#e86b7d"];
const BURST_COLORS = ["#e85d75", "#f59e0b", "#f1d98a", "#c92a42", "#fbbf24", "#fda4af"];

export function triggerCelebrationBurst() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("celebration-burst"));
  }
}

export function PetalShower() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    // DPR=1 keeps pixel fill 4x lighter on laptop/desktop GPUs while soft petals remain crisp
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    resize();

    const makeAmbient = (randomY: boolean): Petal => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -20 - Math.random() * 40,
      vx: (Math.random() - 0.5) * 16,
      vy: 26 + Math.random() * 20,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 2.0,
      w: 5 + Math.random() * 3,
      h: 7 + Math.random() * 4,
      color: AMBIENT_COLORS[Math.floor(Math.random() * AMBIENT_COLORS.length)],
      alpha: 0.42 + Math.random() * 0.28,
      phase: Math.random() * Math.PI * 2,
      isBurst: false,
      isConfetti: false,
      life: 0,
      maxLife: Infinity,
    });

    const petals: Petal[] = Array.from({ length: 8 }, () => makeAmbient(true));

    const spawnBurst = () => {
      const originX = width * 0.5;
      const originY = height * 0.42;
      for (let i = 0; i < 36; i++) {
        const angle = (Math.PI * 2 * i) / 36 + (Math.random() - 0.5) * 0.25;
        const speed = 150 + Math.random() * 250;
        const isConfetti = i % 3 === 0;
        petals.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 90,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 9,
          w: isConfetti ? 4.5 : 6 + Math.random() * 3.5,
          h: isConfetti ? 7 : 8 + Math.random() * 4,
          color: BURST_COLORS[i % BURST_COLORS.length],
          alpha: 0.95,
          phase: Math.random() * Math.PI * 2,
          isBurst: true,
          isConfetti,
          life: 0,
          maxLife: 1.65 + Math.random() * 0.55,
        });
      }
    };

    let last = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      if (document.hidden) {
        rafId = 0;
        return;
      }

      // Run at full 60fps during confetti bursts, throttle gentle idle drifting to ~28fps
      const hasActiveBurst = petals.length > 8;
      const elapsedMs = now - last;
      if (!hasActiveBurst && elapsedMs < 34) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      const dt = Math.min(0.06, elapsedMs / 1000);
      last = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        p.life += dt;

        if (p.isBurst) {
          p.vy += 380 * dt;
          p.vx *= Math.pow(0.25, dt);
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.rot += p.vrot * dt;

          const progress = p.life / p.maxLife;
          if (progress >= 1 || p.y > height + 30) {
            petals.splice(i, 1);
            continue;
          }
          p.alpha = progress > 0.6 ? Math.max(0, (1 - progress) / 0.4) : 0.95;
        } else {
          p.phase += dt * 1.5;
          p.x += (p.vx + Math.sin(p.phase) * 18) * dt;
          p.y += p.vy * dt;
          p.rot += p.vrot * dt;

          if (p.y > height + 24) {
            Object.assign(p, makeAmbient(false));
          }
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;

        if (p.isConfetti) {
          ctx.fillRect(-p.w * 0.5, -p.h * 0.5, p.w, p.h);
        } else {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.w * 0.55, p.h * 0.72, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (!document.hidden && !rafId) {
        last = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("celebration-burst", spawnBurst);
    document.addEventListener("visibilitychange", onVisibility);

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("celebration-burst", spawnBurst);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
}
