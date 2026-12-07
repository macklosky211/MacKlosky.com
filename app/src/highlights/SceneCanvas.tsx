"use client";
import { useEffect, useRef } from "react";
import type { DrawFn } from "./draw/types";
import { usePrefersReducedMotion } from "../usePrefersReducedMotion";

const MAX_DPR = 2;

/** Full-bleed canvas that runs `draw` every frame while on screen (or once, with reduced motion). */
export function SceneCanvas({ draw, className = "", options }: { draw: DrawFn; className?: string; options?: Record<string, unknown> }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const state: Record<string, unknown> = {
      mono: getComputedStyle(document.documentElement).getPropertyValue("--font-mono").trim() || "monospace",
      ...options,
    };
    let visible = false, frame = 0;
    const t0 = performance.now();

    const render = (now: number) => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (w && h) draw(ctx, w, h, reduced ? 0 : (now - t0) / 1000, state);
    };
    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      render(performance.now()); // resizing clears the canvas: redraw now, not next frame, or it flashes blank
    };
    const loop = (now: number) => {
      render(now);
      frame = requestAnimationFrame(loop);
    };

    const resize = new ResizeObserver(fit);
    resize.observe(canvas);
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible && !reduced) frame = requestAnimationFrame(loop);
    });
    view.observe(canvas);
    fit();

    return () => { cancelAnimationFrame(frame); resize.disconnect(); view.disconnect(); };
  }, [draw, reduced, options]);

  return <canvas ref={ref} aria-hidden="true" className={`absolute inset-0 h-full w-full ${className}`} />;
}
