"use client";
import Link from "next/link";
import posthog from "posthog-js";
import { useEffect, useRef, useState, type RefObject } from "react";
import type { Project } from "../projects";
import { TechTag } from "../TechTag";
import { useInViewOnce } from "../analytics";
import { SceneCanvas } from "./SceneCanvas";
import { CountUp } from "./CountUp";
import { SCENES, SceneMedia } from "./scenes";
import styles from "./highlights.module.css";

/** One full-screen highlight: canvas background, staggered text, framed media. */
export function HighlightScene({ project, sceneRef }: { project: Project; sceneRef: RefObject<HTMLElement | null> }) {
  const highlight = project.highlight!;
  const scene = SCENES[highlight.scene];
  const [shown, setShown] = useState(false);
  const viewed = useRef<HTMLDivElement>(null);

  useInViewOnce(viewed, () => posthog.capture("project_card_viewed", { project_name: project.name, placement: "highlight" }));

  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [sceneRef]);

  const { stat } = highlight;
  const enterSubPage = () => posthog.capture("entered_sub_page", { project_name: project.name, placement: "highlight" });
  const text = (
    <div ref={viewed} className={scene.panel ? styles.panel : undefined}>
      <div className={`${styles.kick} ${styles.rv}`}>{highlight.kicker}</div>
      <h2 className={`${styles.title} ${styles.rv}`}>
        <span>
          {project.links.subPage
            ? <Link href={project.links.subPage} className={styles.titleLink} onClick={enterSubPage}>{project.name}</Link>
            : project.name}
        </span>
      </h2>
      <div className={`${styles.desc} ${styles.rv}`}>
        {project.description}
        {stat.kind === "faces" && project.tagline && <p className={styles.tagline}>{project.tagline}</p>}
      </div>
      {stat.kind === "faces" ? (
        <div className={`${styles.faces} ${styles.rv}`}>
          {stat.faces.map((f) => (
            <div key={f.label} className={f.bad ? styles.bad : undefined}>{f.label}<b>{f.value}{f.bad ? " ⚠" : ""}</b></div>
          ))}
        </div>
      ) : (
        <div className={`${styles.stat} ${styles.rv}`}>
          {stat.kind === "count" ? <><CountUp to={stat.to} suffix={stat.suffix} start={shown} /><span>{stat.label}</span></> : <b>{stat.text}</b>}
        </div>
      )}
      <div className={`${styles.tags} ${styles.rv}`}>
        {project.technologies.map((tech) => <TechTag key={tech.name} tech={tech} skin={scene.chip} />)}
      </div>
      {project.links.subPage && (
        <div className={styles.rv}>
          <Link
            href={project.links.subPage}
            className={styles.cta}
            onClick={enterSubPage}
          >
            {scene.arrow}
          </Link>
        </div>
      )}
    </div>
  );

  return (
    <section
      ref={sceneRef}
      aria-label={project.name}
      className={`${styles.scene} ${scene.className} ${scene.flip ? styles.flip : ""} ${shown ? styles.in : ""}`}
    >
      <SceneCanvas draw={scene.draw} />
      <div className={styles.wrap}>
        {text}
        <SceneMedia project={project} scene={highlight.scene} />
      </div>
    </section>
  );
}
