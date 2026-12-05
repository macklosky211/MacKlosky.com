"use client";
import Image from "next/image";
import Link from "next/link";
import posthog from "posthog-js";
import { useRouter } from "next/navigation";
import { useRef } from "react";
import type { Category, Project } from "../projects";
import { ProjectLinks } from "../ProjectLinks";
import { TechTag } from "../TechTag";
import { useInViewOnce } from "../analytics";
import { useRevealOnce } from "./useRevealOnce";
import styles from "./timeline.module.css";

const NODE: Record<Category, string> = { car: "CAR", game: "▶", software: "</>", hardware: "⚙︎" };
const BADGE: Record<Category, string> = { car: "Car", game: "Game", software: "Software", hardware: "Hardware" };

function chipText(p: Project) {
  if (p.highlight) return "Highlight";
  return p.dateLabel ?? p.date.slice(0, 4);
}

/** One timeline entry: category node on the line, connector, and the card. */
export function TimelineCard({ project, side }: { project: Project; side: "l" | "r" }) {
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const shown = useRevealOnce(ref);
  const { media, links } = project;

  useInViewOnce(ref, () => posthog.capture("project_card_viewed", { project_name: project.name, placement: "timeline" }));

  const openSubPage = () => {
    if (!links.subPage) return;
    posthog.capture("entered_sub_page", { project_name: project.name, placement: "timeline" });
    router.push(links.subPage);
  };

  return (
    <div ref={ref} className={`${styles.entry} ${styles[side]} ${styles[project.category]} ${shown ? styles.in : ""}`}>
      <span className={styles.node} aria-hidden="true">{NODE[project.category]}</span>
      <article className={`${styles.card} ${links.subPage ? styles.clickable : ""}`} onClick={openSubPage}>
        <div className={styles.media}>
          {!media && <div className={styles.soon}>photos coming soon</div>}
          {media?.kind === "image" && (
            <Image src={media.src} alt={project.name} fill sizes="(max-width: 767px) 90vw, 480px" className={styles.pic} />
          )}
          {media?.kind === "video" && (
            <video className={styles.pic} src={media.src} autoPlay loop muted playsInline aria-label={project.name} />
          )}
          <span className={styles.when}>{chipText(project)}</span>
        </div>
        <div className={styles.body}>
          <span className={styles.badge}>{BADGE[project.category]}</span>
          <h3>
            {links.subPage
              ? <Link href={links.subPage} onClick={(e) => { e.preventDefault(); e.stopPropagation(); openSubPage(); }}>{project.name}</Link>
              : project.name}
          </h3>
          {project.technologies.length > 0 && (
            <div className={styles.tags}>{project.technologies.map((t) => <TechTag key={t.name} tech={t} />)}</div>
          )}
          <div className={styles.desc}>{project.description}</div>
          {project.tagline && <p className={styles.aside} data-aside="">{project.tagline}</p>}
          <ProjectLinks project_name={project.name} project_link={links.live} github_link={links.github} location="card" />
        </div>
      </article>
    </div>
  );
}
