"use client";
import { useEffect, useState, type RefObject } from "react";
import styles from "./highlights.module.css";

/** Right-edge progress dots, visible only while a highlight covers the viewport's midline. */
export function HighlightDots({ sceneRefs }: { sceneRefs: RefObject<HTMLElement | null>[] }) {
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const update = () => {
      const mid = window.innerHeight / 2;
      setActive(sceneRefs.findIndex((r) => {
        const b = r.current?.getBoundingClientRect();
        return !!b && b.top < mid && b.bottom > mid;
      }));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [sceneRefs]);

  return (
    <div aria-hidden="true" className={`${styles.dots} ${active >= 0 ? styles.show : ""}`}>
      {sceneRefs.map((_, i) => <i key={i} className={i === active ? styles.on : undefined} />)}
    </div>
  );
}
