"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "./ThemeProvider";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobileViewport = window.innerWidth < 768;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = isMobileViewport ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    let animId = 0;
    let isVisible = !document.hidden;
    let lastFrameTime = 0;
    const FRAME_INTERVAL_MS = 33; // ~30fps cap for ultra-smooth, low-CPU ambient drift

    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = width < 768 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const particleCount = isMobileViewport ? 16 : 40;
    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      radius: Math.random() * 1.4 + 0.6,
      alpha: Math.random() * 0.5 + 0.25,
      twinkleSpeed: Math.random() * 0.015 + 0.005,
      phase: Math.random() * Math.PI * 2,
    }));

    let shootingStar: ShootingStar | null = null;
    let nextStarTimer = 180;

    const spawnShootingStar = () => {
      const startX = Math.random() * width * 0.75 + width * 0.1;
      const startY = Math.random() * height * 0.35;
      shootingStar = {
        x: startX,
        y: startY,
        vx: 5.5 + Math.random() * 2.5,
        vy: 2.2 + Math.random() * 1.4,
        length: 70 + Math.random() * 45,
        life: 0,
        maxLife: 45,
      };
    };

    const drawFrame = (now = 0) => {
      const shouldAnimate = !reducedMotion && !isMobileViewport && isVisible;
      if (shouldAnimate && now > 0 && now - lastFrameTime < FRAME_INTERVAL_MS) {
        animId = window.requestAnimationFrame(drawFrame);
        return;
      }
      lastFrameTime = now;

      ctx.clearRect(0, 0, width, height);
      const isDark = themeRef.current === "dark";

      // Update & draw drifting stars / particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (shouldAnimate) {
          p.x += p.vx;
          p.y += p.vy;
          p.phase += p.twinkleSpeed;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        const twinkle = 0.65 + 0.35 * Math.sin(p.phase);
        const dotAlpha = isDark
          ? Math.min(0.85, p.alpha * twinkle * 1.15)
          : Math.min(0.42, p.alpha * twinkle * 0.7);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(226, 232, 240, ${dotAlpha})`
          : `rgba(15, 118, 110, ${dotAlpha})`;
        ctx.fill();

        // Subtle constellation lines between nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const distSq = dx * dx + dy * dy;
          const maxDist = 118;
          if (distSq < maxDist * maxDist) {
            const ratio = 1 - Math.sqrt(distSq) / maxDist;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = isDark
              ? `rgba(148, 163, 184, ${ratio * 0.14})`
              : `rgba(15, 118, 110, ${ratio * 0.11})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        // Gentle cursor attraction line
        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const mDistSq = mdx * mdx + mdy * mdy;
        const maxMouseDist = 145;
        if (mDistSq < maxMouseDist * maxMouseDist) {
          const ratio = 1 - Math.sqrt(mDistSq) / maxMouseDist;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = isDark
            ? `rgba(45, 212, 191, ${ratio * 0.25})`
            : `rgba(15, 118, 110, ${ratio * 0.18})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }

      // Occasional subtle shooting star in Dark Mode
      if (isDark && !reducedMotion) {
        if (!shootingStar) {
          nextStarTimer -= 1;
          if (nextStarTimer <= 0) {
            spawnShootingStar();
            nextStarTimer = 260 + Math.floor(Math.random() * 240);
          }
        } else {
          shootingStar.x += shootingStar.vx;
          shootingStar.y += shootingStar.vy;
          shootingStar.life += 1;

          const progress = shootingStar.life / shootingStar.maxLife;
          const fade = Math.sin(progress * Math.PI);
          const tailX = shootingStar.x - shootingStar.vx * (shootingStar.length / 8);
          const tailY = shootingStar.y - shootingStar.vy * (shootingStar.length / 8);

          const grad = ctx.createLinearGradient(
            shootingStar.x,
            shootingStar.y,
            tailX,
            tailY
          );
          grad.addColorStop(0, `rgba(226, 232, 240, ${fade * 0.75})`);
          grad.addColorStop(1, "rgba(226, 232, 240, 0)");

          ctx.beginPath();
          ctx.moveTo(shootingStar.x, shootingStar.y);
          ctx.lineTo(tailX, tailY);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.25;
          ctx.stroke();

          if (shootingStar.life >= shootingStar.maxLife) {
            shootingStar = null;
          }
        }
      }

      if (!reducedMotion && !isMobileViewport && isVisible) {
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const onVisibilityChange = () => {
      isVisible = !document.hidden;
      if (isVisible && !reducedMotion && !isMobileViewport) {
        window.cancelAnimationFrame(animId);
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    const onResize = () => {
      resize();
      if (isMobileViewport || reducedMotion) {
        drawFrame(0);
      }
    };

    window.addEventListener("resize", onResize);
    if (!isMobileViewport) {
      window.addEventListener("mousemove", onMouseMove, { passive: true });
      window.addEventListener("mouseleave", onMouseLeave);
    }
    document.addEventListener("visibilitychange", onVisibilityChange);

    drawFrame(0);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  // Re-draw static mobile canvas cleanly when switching Light/Dark theme
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.innerWidth < 768) {
      window.dispatchEvent(new Event("resize"));
    }
  }, [theme]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Slow-drifting Aurora / Nebula Mesh Layer (GPU-accelerated CSS, lighter on mobile) */}
      <div className="aurora-blob-1 absolute -left-24 -top-24 h-[300px] w-[300px] rounded-full bg-teal-200/45 blur-[70px] dark:bg-teal-900/30 sm:h-[460px] sm:w-[460px] sm:blur-[110px]" />
      <div className="aurora-blob-2 absolute -right-24 top-1/4 h-[320px] w-[320px] rounded-full bg-sky-200/45 blur-[75px] dark:bg-indigo-900/35 sm:h-[520px] sm:w-[520px] sm:blur-[120px]" />
      <div className="aurora-blob-3 absolute bottom-[-120px] left-1/3 h-[280px] w-[280px] rounded-full bg-indigo-200/35 blur-[70px] dark:bg-slate-800/40 sm:h-[440px] sm:w-[440px] sm:blur-[115px]" />

      {/* Lightweight 60fps Drifting Galaxy / Constellation Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
