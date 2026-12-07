"use client";
import { useEffect, type RefObject } from "react";

const SETTLE_MS = 70;
/** A notched wheel scrolls in jumps with gaps between clicks; wait until it has really stopped. */
const NOTCHED_SETTLE_MS = 450;
const ARROW_KEYS = new Set(["ArrowUp", "ArrowDown"]);
const PROGRAMMATIC_EVENT = "softsnap:programmatic";

/**
 * Smooth-scroll to an element without the soft snap catching the scroll part way
 * (a long smooth scroll can pause for a frame over a highlight, which would otherwise snap).
 */
export function smoothScrollToElement(el: HTMLElement | null): void {
  if (!el) return;
  const top = Math.round(el.getBoundingClientRect().top + window.scrollY);
  window.dispatchEvent(new CustomEvent(PROGRAMMATIC_EVENT, { detail: top }));
  window.scrollTo({ top, behavior: "smooth" });
}

/**
 * True for a mouse wheel that scrolls in clicks (one jump per notch), false for trackpads and smooth wheels.
 * Firefox reports lines (deltaMode 1); Chromium keeps the legacy wheelDeltaY at multiples of 120 per notch.
 */
export function isNotchedWheel(e: { deltaMode: number; deltaY: number; wheelDeltaY?: number }): boolean {
  if (e.deltaMode !== 0) return true;
  if (e.wheelDeltaY) return Math.abs(e.wheelDeltaY) % 120 === 0;
  return Math.abs(e.deltaY) >= 50 && Number.isInteger(e.deltaY);
}

export type SceneRect = { top: number; height: number };

/**
 * rects: viewport-relative top and height of [hero, highlight 1, highlight 2, highlight 3].
 * Returns the scroll delta to apply, or null for "don't snap".
 * Scenes may be taller than the screen (phones): inside one, scrolling is free; leaving one aligns its bottom.
 */
export function chooseSnapTarget(rects: SceneRect[], viewportH: number, dir: 1 | -1): number | null {
  if (rects.length === 0 || rects[0].top > 0) return null;
  const i = rects.findIndex((r) => r.top <= 0 && r.top + r.height > 0);
  if (i < 0) return null;

  const cur = rects[i], bottom = cur.top + cur.height;
  let target: number | null;
  if (bottom >= viewportH - 2) {
    target = cur.height > viewportH + 2 ? null : cur.top;      // inside one scene
  } else if (i === rects.length - 1) {
    const overshoot = viewportH - bottom;                        // how much of the timeline shows
    target = overshoot < viewportH * (dir > 0 ? 0.35 : 0.5) ? bottom - viewportH : null;
  } else {
    const next = rects[i + 1].top;
    const goNext = dir > 0 ? next < viewportH * 0.8 : next < viewportH * 0.2;
    target = goNext ? next : bottom - viewportH;
  }
  return target === null || Math.abs(target) <= 2 ? null : target;
}

export type SnapEnv = {
  getRects(): SceneRect[] | null;
  viewportH(): number;
  scrollY(): number;
  scrollTo(y: number): void;
  now(): number;
  raf(cb: (t: number) => void): number;
  cancelRaf(id: number): void;
  setTimeout(cb: () => void, ms: number): unknown;
  clearTimeout(id: unknown): void;
};

/**
 * The soft-snap state machine, independent of the DOM so it can be tested.
 * Touch scrolling is never snapped (it fought flicks and momentum on phones) until the next wheel; arrow keys scroll freely until the next wheel or click.
 * After a notched mouse wheel it waits longer, never pulls back, and only finishes a move that is past halfway.
 */
export function createSoftSnap(env: SnapEnv) {
  let snapping = false, frame = 0, timer: unknown, touched = false, keyFree = false, notched = false;
  let heading: number | null = null; // target of a button-driven scroll in progress
  let lastY = env.scrollY(), dir: 1 | -1 = 1;

  const cancel = () => { snapping = false; env.cancelRaf(frame); };
  const disarm = () => { env.clearTimeout(timer); timer = undefined; };

  const easeBy = (delta: number) => {
    const from = env.scrollY(), t0 = env.now(), dur = Math.min(650, 300 + Math.abs(delta) * 0.5);
    snapping = true;
    const step = (t: number) => {
      if (!snapping) return;
      const p = Math.min((t - t0) / dur, 1);
      env.scrollTo(from + delta * (1 - Math.pow(1 - p, 4)));
      if (p < 1) frame = env.raf(step);
      else snapping = false;
    };
    frame = env.raf(step);
  };

  const arm = () => {
    disarm();
    if (heading !== null && Math.abs(env.scrollY() - heading) <= 2) heading = null; // arrived: nothing to snap
    else if (heading !== null) return;
    if (touched || keyFree || snapping) return;
    timer = env.setTimeout(() => {
      const rects = env.getRects();
      if (!rects) return;
      const delta = chooseSnapTarget(rects, env.viewportH(), dir);
      if (delta === null) return;
      // Wheel clicks: never pull back, and only finish a move that is already more than half done.
      if (notched && (Math.sign(delta) !== dir || Math.abs(delta) > env.viewportH() / 2)) return;
      easeBy(delta);
    }, notched ? NOTCHED_SETTLE_MS : SETTLE_MS);
  };

  return {
    onScroll() {
      const y = env.scrollY();
      if (Math.abs(y - lastY) > 1) { dir = y > lastY ? 1 : -1; lastY = y; }
      if (!snapping) arm();
    },
    onProgrammaticScroll(target: number) { cancel(); disarm(); heading = target; },
    onKey(key: string) { cancel(); heading = null; keyFree = ARROW_KEYS.has(key); },
    onWheel(isNotched = false) { cancel(); heading = null; keyFree = false; notched = isNotched; touched = false; }, // touch never fires wheel events
    onTouchStart() { cancel(); disarm(); heading = null; touched = true; },
    onTouchMove() { cancel(); disarm(); touched = true; },
    onTouchEnd() { cancel(); disarm(); },
    dispose() { cancel(); disarm(); },
  };
}

/** Free scrolling that eases onto a nearby scene once scrolling settles. */
export function useSoftSnap(targets: RefObject<HTMLElement | null>[]): void {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Phones and tablets snap with native CSS scroll snapping instead (globals.css): this script fought flicks and momentum.
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) return;

    const snap = createSoftSnap({
      getRects: () => {
        const els = targets.map((r) => r.current);
        if (els.some((el) => !el)) return null;
        return els.map((el) => { const b = el!.getBoundingClientRect(); return { top: b.top, height: b.height }; });
      },
      viewportH: () => window.innerHeight,
      scrollY: () => window.scrollY,
      scrollTo: (y) => window.scrollTo(0, y),
      now: () => performance.now(),
      raf: (cb) => requestAnimationFrame(cb),
      cancelRaf: (id) => cancelAnimationFrame(id),
      setTimeout: (cb, ms) => window.setTimeout(cb, ms),
      clearTimeout: (id) => window.clearTimeout(id as number),
    });

    const onKey = (e: KeyboardEvent) => snap.onKey(e.key);
    const onWheel = (e: Event) => snap.onWheel(isNotchedWheel(e as WheelEvent & { wheelDeltaY?: number }));
    const onMouseDown = () => snap.onWheel();
    const onProgrammatic = (e: Event) => snap.onProgrammaticScroll((e as CustomEvent<number>).detail);
    const listeners: [string, EventListener][] = [
      ["scroll", snap.onScroll], ["wheel", onWheel], ["mousedown", onMouseDown],
      ["touchstart", snap.onTouchStart], ["touchmove", snap.onTouchMove],
      ["touchend", snap.onTouchEnd], ["touchcancel", snap.onTouchEnd], ["keydown", onKey as EventListener],
      [PROGRAMMATIC_EVENT, onProgrammatic],
    ];
    listeners.forEach(([ev, fn]) => window.addEventListener(ev, fn, { passive: true }));
    return () => { snap.dispose(); listeners.forEach(([ev, fn]) => window.removeEventListener(ev, fn)); };
  }, [targets]);
}
