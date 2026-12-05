"use client";
import { useEffect, type RefObject } from "react";

const SETTLE_MS = 70;

/**
 * tops: getBoundingClientRect().top of [hero, highlight 1, highlight 2, highlight 3].
 * Returns the scroll delta to apply, or null for "don't snap".
 */
export function chooseSnapTarget(tops: number[], viewportH: number, dir: 1 | -1): number | null {
  const last = tops.length - 1;
  if (tops.length === 0 || tops[0] > 0) return null;

  let target: number | null;
  if (tops[last] <= 0) {
    const limit = viewportH * (dir > 0 ? 0.35 : 0.5);
    target = -tops[last] < limit ? tops[last] : null;
  } else {
    const i = tops.findIndex((t, k) => t <= 0 && tops[k + 1] > 0);
    const progress = -tops[i] / viewportH;
    const goNext = dir > 0 ? progress > 0.2 : progress > 0.8;
    target = tops[goNext ? i + 1 : i];
  }
  return target === null || Math.abs(target) <= 2 ? null : target;
}

/** Free scrolling that eases onto a nearby scene once scrolling settles. */
export function useSoftSnap(targets: RefObject<HTMLElement | null>[]): void {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let snapping = false, timer: ReturnType<typeof setTimeout> | undefined, frame = 0;
    let lastY = window.scrollY, dir: 1 | -1 = 1;

    const easeBy = (delta: number) => {
      const from = window.scrollY, t0 = performance.now(), dur = Math.min(650, 300 + Math.abs(delta) * 0.5);
      snapping = true;
      const step = (t: number) => {
        if (!snapping) return;
        const p = Math.min((t - t0) / dur, 1);
        window.scrollTo(0, from + delta * (1 - Math.pow(1 - p, 4)));
        if (p < 1) frame = requestAnimationFrame(step);
        else snapping = false;
      };
      frame = requestAnimationFrame(step);
    };

    const cancel = () => { snapping = false; cancelAnimationFrame(frame); };
    const onScroll = () => {
      if (Math.abs(window.scrollY - lastY) > 1) { dir = window.scrollY > lastY ? 1 : -1; lastY = window.scrollY; }
      if (snapping) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        const els = targets.map((r) => r.current);
        if (els.some((el) => !el)) return;
        const delta = chooseSnapTarget(els.map((el) => el!.getBoundingClientRect().top), window.innerHeight, dir);
        if (delta !== null) easeBy(delta);
      }, SETTLE_MS);
    };

    const cancelEvents = ["wheel", "touchstart", "keydown", "mousedown"] as const;
    cancelEvents.forEach((ev) => window.addEventListener(ev, cancel, { passive: true }));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancel();
      clearTimeout(timer);
      cancelEvents.forEach((ev) => window.removeEventListener(ev, cancel));
      window.removeEventListener("scroll", onScroll);
    };
  }, [targets]);
}
