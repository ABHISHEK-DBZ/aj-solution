'use client';

import React, { useEffect, useRef } from 'react';

/**
 * Restrained interactive semiconductor wafer lattice behind the hero typography.
 * Pure Canvas 2D, DPR-capped, pauses when offscreen or under prefers-reduced-motion.
 */
export default function HeroLatticeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    let time = 0;

    // Smoothed pointer position in canvas space
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };

    const SPACING = 56;
    const INFLUENCE_RADIUS = 190;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) drawFrame(0);
    };

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      // Ease pointer toward target for silk-like damping
      pointer.x += (pointer.tx - pointer.x) * 0.14;
      pointer.y += (pointer.ty - pointer.y) * 0.14;

      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      const offsetX = ((width - (cols - 1) * SPACING) / 2);
      const offsetY = ((height - (rows - 1) * SPACING) / 2);

      // Subtle traveling diagonal signal wave (wafer clock sweep)
      const wavePos = ((t * 0.16) % 1.8) - 0.4;

      // First pass: crisp micro-crosshairs & active trace lines near cursor
      const activeNodes: { x: number; y: number; intensity: number }[] = [];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * SPACING;
          const y = offsetY + r * SPACING;

          // Diagonal clock wave contribution
          const diag = (x / Math.max(width, 1) + y / Math.max(height, 1)) * 0.5;
          const waveDist = Math.abs(diag - wavePos);
          const wave = waveDist < 0.12 ? (1 - waveDist / 0.12) * 0.22 : 0;

          // Pointer proximity contribution
          let prox = 0;
          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < INFLUENCE_RADIUS) {
              prox = Math.pow(1 - dist / INFLUENCE_RADIUS, 1.7);
            }
          }

          if (prox > 0.12) {
            activeNodes.push({ x, y, intensity: prox });
          }

          const baseAlpha = 0.08 + wave * 0.4;

          if (prox > 0.05) {
            // Active acid-lime silicon node
            const size = 1.4 + prox * 2.2;
            ctx.fillStyle = `rgba(200, 255, 61, ${(0.18 + prox * 0.72).toFixed(3)})`;
            ctx.fillRect(x - size / 2, y - size / 2, size, size);

            // Tiny crosshair on closest nodes
            if (prox > 0.45) {
              ctx.strokeStyle = `rgba(200, 255, 61, ${(prox * 0.32).toFixed(3)})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(x - 6, y);
              ctx.lineTo(x + 6, y);
              ctx.moveTo(x, y - 6);
              ctx.lineTo(x, y + 6);
              ctx.stroke();
            }
          } else {
            // Quiet warm-white lattice point
            ctx.fillStyle = wave > 0.06
              ? `rgba(200, 255, 61, ${(0.08 + wave * 0.65).toFixed(3)})`
              : `rgba(242, 240, 234, ${baseAlpha.toFixed(3)})`;
            ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
          }
        }
      }

      // Draw crisp orthogonal Manhattan PCB-style traces between nearby active nodes
      if (activeNodes.length > 1) {
        ctx.lineWidth = 1;
        for (let i = 0; i < activeNodes.length; i++) {
          const a = activeNodes[i];
          for (let j = i + 1; j < activeNodes.length; j++) {
            const b = activeNodes[j];
            const dx = Math.abs(a.x - b.x);
            const dy = Math.abs(a.y - b.y);
            if ((dx < SPACING + 4 && dy < 4) || (dy < SPACING + 4 && dx < 4)) {
              const alpha = Math.min(a.intensity, b.intensity) * 0.32;
              ctx.strokeStyle = `rgba(200, 255, 61, ${alpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }
    };

    const tick = () => {
      raf = 0;
      if (!visible) return;
      time += 0.016;
      drawFrame(time);
      raf = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!reduced && visible && !raf) raf = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= -40 && x <= rect.width + 40 && y >= -40 && y <= rect.height + 40) {
        if (!pointer.active) {
          pointer.x = x;
          pointer.y = y;
        }
        pointer.tx = x;
        pointer.ty = y;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((en) => en.isIntersecting);
        if (visible) startLoop();
        else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);

    resize();
    startLoop();

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-90"
    />
  );
}
