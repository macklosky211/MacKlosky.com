"use client";
import { useEffect, useRef, type RefObject } from "react";
import posthog from "posthog-js";

export const SCROLL_MILESTONES = [25, 50, 75, 100];

// Calls onVisible once, the first time at least half of the element is on screen.
export function observeOnce(el: Element | null, onVisible: () => void): () => void {
  if (!el || typeof IntersectionObserver === "undefined") return () => {};
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        onVisible();
        observer.disconnect();
      }
    },
    { threshold: 0.5 }
  );
  observer.observe(el);
  return () => observer.disconnect();
}

// Fires once when the element with this ref first becomes visible.
export function useInViewOnce(ref: RefObject<Element | null>, onVisible: () => void) {
  const callback = useRef(onVisible);
  useEffect(() => {
    callback.current = onVisible;
  });
  useEffect(() => observeOnce(ref.current, () => callback.current()), [ref]);
}

// Fires `event` at 25/50/75/100% of page scroll, once per milestone per page view.
export function useScrollDepth(event: string, projectName?: string) {
  useEffect(() => {
    const fired = new Set<number>();
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const percent = scrollable <= 0 ? 100 : Math.round((window.scrollY / scrollable) * 100);
      for (const milestone of SCROLL_MILESTONES) {
        if (percent >= milestone && !fired.has(milestone)) {
          fired.add(milestone);
          posthog.capture(event, { ...(projectName ? { project_name: projectName } : {}), depth_percent: milestone });
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [event, projectName]);
}

// Records a sub page view and how long the visitor stayed. Time is sent once, on
// in-app navigation away or when the tab is hidden or closed.
export function useSubPageTime(projectName: string) {
  useEffect(() => {
    const start = performance.now();
    let sent = false;
    posthog.capture("sub_page_viewed", { project_name: projectName });

    const sendTime = () => {
      if (sent) return;
      sent = true;
      posthog.capture("sub_page_time_spent", {
        project_name: projectName,
        seconds: Math.round((performance.now() - start) / 1000),
      });
    };

    window.addEventListener("pagehide", sendTime);
    return () => {
      sendTime();
      window.removeEventListener("pagehide", sendTime);
    };
  }, [projectName]);
}
