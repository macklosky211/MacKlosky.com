"use client";
import { useEffect, useRef } from "react";
import { PROJECTS, groupByYear, type Category } from "../projects";
import { categoryAt, lineGradient, type LineNode } from "./lineColors";
import { TimelineCard } from "./TimelineCard";
import { useRevealOnce } from "./useRevealOnce";
import styles from "./timeline.module.css";

const GROUPS = groupByYear(PROJECTS);

function YearPill({ year }: { year: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useRevealOnce(ref);
  return <div ref={ref} className={`${styles.year} ${shown ? styles.in : ""}`}><span>{year}</span></div>;
}

/** "Everything else I've made": every project, newest first, grouped by year along a scroll-filled line. */
export function Timeline() {
  const track = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const comet = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let nodes: LineNode[] = [];
    // Where each card's node sits on the line, so the line can take that card's color right there.
    const measure = () => {
      const t = track.current;
      if (!t || !fill.current) return;
      const top = t.getBoundingClientRect().top;
      nodes = [...t.querySelectorAll<HTMLElement>("[data-cat]")].map((entry) => {
        const n = entry.querySelector("[data-node]")!.getBoundingClientRect();
        return { y: n.top + n.height / 2 - top, cat: entry.dataset.cat as Category };
      });
      fill.current.style.backgroundImage = lineGradient(nodes);
      update();
    };
    const update = () => {
      const r = track.current?.getBoundingClientRect();
      if (!r || !fill.current || !comet.current) return;
      const p = Math.max(0, Math.min(1, (window.innerHeight / 2 - r.top) / r.height));
      // Reveal the line instead of stretching it, so its colors stay put next to their cards.
      fill.current.style.clipPath = `inset(0 0 ${(1 - p) * 100}% 0)`;
      comet.current.style.top = `${p * r.height}px`;
      comet.current.style.opacity = p > 0 && p < 1 ? "1" : "0";
      const cat = categoryAt(nodes, p * r.height);
      if (cat) comet.current.style.setProperty("--c", `var(--color-cat-${cat})`);
    };
    measure();
    const resize = new ResizeObserver(measure);
    if (track.current) resize.observe(track.current);
    window.addEventListener("scroll", update, { passive: true });
    return () => { resize.disconnect(); window.removeEventListener("scroll", update); };
  }, []);

  let index = 0;
  return (
    <section id="Timeline" className={styles.tl} aria-labelledby="timeline-title">
      <h2 id="timeline-title" className={styles.title}>Everything else I&apos;ve made</h2>
      <p className={styles.sub}>Newest first. Software, games, cars, whatever I was into that month.</p>
      <div ref={track} className={styles.track}>
        <div className={styles.line} aria-hidden="true"><div ref={fill} className={styles.fill} /></div>
        <div ref={comet} className={styles.comet} aria-hidden="true" />
        {GROUPS.map(({ year, projects }) => (
          <div key={year} className={styles.ygroup}>
            <div className={styles.ybig} aria-hidden="true"><span>{year}</span></div>
            <YearPill year={year} />
            {projects.map((p) => <TimelineCard key={p.id} project={p} side={index++ % 2 === 0 ? "l" : "r"} />)}
          </div>
        ))}
      </div>
    </section>
  );
}
