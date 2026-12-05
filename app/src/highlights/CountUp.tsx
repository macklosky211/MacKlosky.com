"use client";
import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "../usePrefersReducedMotion";

/** Counts from 0 to `to` over 1.4s (cubic ease-out) once `start` is true; the suffix appears at the end. */
export function CountUp({ to, suffix, start }: { to: number; suffix: string; start: boolean }) {
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start || reduced) return;
    let frame = 0;
    const t0 = performance.now() + 500;
    const tick = (now: number) => {
      const p = Math.max(0, Math.min((now - t0) / 1400, 1));
      setValue(Math.round(to * (1 - (1 - p) ** 3)));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, reduced, to]);

  const shown = reduced ? to : value;
  return <b>{shown}{shown === to ? suffix : ""}</b>;
}
