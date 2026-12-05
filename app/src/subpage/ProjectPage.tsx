"use client";
import ReactMarkdown from "react-markdown";
import posthog from "posthog-js";
import { useRef, type ReactNode } from "react";
import { getProject } from "../projects";
import { CATEGORY_GLYPH, CATEGORY_LABEL } from "../categories";
import { TechTag } from "../TechTag";
import { PreviewCardLink } from "../PreviewCardLink";
import { SkeletonImage, SkeletonVideo } from "../MediaSkeleton";
import { useInViewOnce, useScrollDepth, useSubPageTime } from "../analytics";
import { SceneCanvas } from "../highlights/SceneCanvas";
import { SCENES, SceneMedia } from "../highlights/scenes";
import { SUB_PAGES } from "./content";
import { backTarget } from "./backTarget";
import { wasNavigatedInApp } from "../NavTracker";
import styles from "./subpage.module.css";

const ART_OPTIONS = { overlay: true, wideArt: true };

/** Reports the first time one media item is on screen. */
function TrackedMedia({ children, projectName, index, src, kind }: {
  children: ReactNode; projectName: string; index: number; src: string; kind: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useInViewOnce(ref, () => {
    posthog.capture("sub_page_media_viewed", { project_name: projectName, media_index: index, media_src: src, media_kind: kind });
  });
  return <div ref={ref}>{children}</div>;
}

/**
 * One sub page: shared blocks in a fixed order, skinned by the project.
 * Highlights take their homepage scene (art, frame, chips); other projects take the site blue and their category color.
 */
export function ProjectPage({ id }: { id: string }) {
  const project = getProject(id);
  const content = SUB_PAGES[id];
  const scene = project.highlight?.scene;
  const year = project.date.slice(0, 4);
  const name = project.name;
  const openedWriteup = useRef(false);

  useSubPageTime(name);
  useScrollDepth("sub_page_scroll_depth", name);

  const skinClass = scene ? styles[scene] : `${styles.regular} ${styles[project.category]}`;
  const { links } = project;

  const goBack = (e: React.MouseEvent<HTMLAnchorElement>) => {
    posthog.capture("back_to_projects_clicked", { project_name: name });
    if (backTarget(document.referrer, window.location.origin, window.history.length, wasNavigatedInApp()) === "history") {
      e.preventDefault();
      window.history.back();
    }
  };

  const linkButton = (href: string, label: string, event: string) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.btn}
      onClick={() => posthog.capture(event, { project_name: name, url: href, location: "sub_page" })}
    >
      {label} ↗
    </a>
  );

  let media: ReactNode = null;
  if (content.gallery) {
    media = (
      <div className={styles.gallery}>
        {content.gallery.map((v, i) => (
          <TrackedMedia key={v.src} projectName={name} index={i} src={v.src} kind="video">
            <SkeletonVideo src={v.src} className="w-full h-full object-cover" />
          </TrackedMedia>
        ))}
      </div>
    );
  } else if (scene && project.media) {
    media = (
      <TrackedMedia projectName={name} index={0} src={project.media.src} kind={project.media.kind}>
        <div className={styles.sceneMedia}><SceneMedia project={project} scene={scene} /></div>
      </TrackedMedia>
    );
  } else if (project.media) {
    const m = project.media;
    media = (
      <TrackedMedia projectName={name} index={0} src={m.src} kind={m.kind}>
        <div className={styles.cardMedia}>
          {m.kind === "image"
            ? <SkeletonImage src={m.src} alt={name} width={0} height={0} sizes="(max-width: 767px) 100vw, 1100px" className="w-full h-full object-cover" />
            : <SkeletonVideo src={m.src} className="w-full h-full object-cover" />}
        </div>
      </TrackedMedia>
    );
  }

  const block = (title: string, items: string[], aside?: string) => (
    <section className={styles.blk}>
      <h2><span>{title}</span></h2>
      <ul>{items.map((t) => <li key={t}>{t}</li>)}</ul>
      {aside && <p className={styles.aside}>{aside}</p>}
    </section>
  );

  return (
    <main className={`${styles.page} ${skinClass}`}>
      {scene === "telemetry" && <div className={styles.art}><SceneCanvas draw={SCENES.telemetry.draw} /></div>}
      {scene === "island" && <div className={`${styles.art} ${styles.artRight}`}><SceneCanvas draw={SCENES.island.draw} options={ART_OPTIONS} /></div>}
      {!scene && <span className={styles.glyph} aria-hidden="true">{CATEGORY_GLYPH[project.category]}</span>}

      <div className={styles.inner}>
        {/* The rotor sits in the right half of the header, drawn over the page grid. */}
        {scene === "blueprint" && <div className={`${styles.art} ${styles.artSide}`}><SceneCanvas draw={SCENES.blueprint.draw} options={ART_OPTIONS} /></div>}
        <header className={styles.head}>
          <nav className={styles.nav} aria-label="Project">
            {/* Plain anchor: falls back to a full load of the homepage when there is no history to go back to. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/" className={styles.back} onClick={goBack}>← Back</a>
            <div className={styles.links}>
              {links.live && linkButton(links.live, "Live", "project_link_clicked")}
              {links.github && linkButton(links.github, "GitHub", "github_link_clicked")}
            </div>
          </nav>

          <div className={styles.kick}>
            {project.highlight
              ? <span>{`${project.highlight.kicker} · ${year}`}</span>
              : <><span className={styles.badge}>{CATEGORY_LABEL[project.category]}</span><span>{year}</span></>}
          </div>
          <h1 className={styles.title}><span>{name}</span></h1>
          <p className={styles.summary}>{content.summary}</p>
          <div className={styles.tags}>
            {project.technologies.map((tech) => (
              <TechTag key={tech.name} tech={tech} skin={styles.tag} />
            ))}
          </div>
        </header>

        <div className={styles.body}>
          {media && <div className={`${styles.media} ${content.mediaFit === "square" ? styles.square : ""}`} data-media={content.mediaFit ?? "wide"}>{media}</div>}

          {content.stats.length > 0 && (
            <div className={styles.strip} data-stats={content.stats.length}>
              {content.stats.map((s) => (
                <div key={s.label} className={`${styles.stat} ${s.bad ? styles.bad : ""}`}>
                  <b>{s.value}{s.bad ? " ⚠" : ""}</b>
                  <span className={styles.statLabel}>{s.label}</span>
                </div>
              ))}
            </div>
          )}

          <div className={styles.trio}>
            {block("What I built", content.built)}
            {block("How it came out", content.cameOut, project.tagline)}
            {block("What I learned", content.learned)}
          </div>

          {content.writeup ? (
            <details
              className={styles.details}
              onToggle={(e) => {
                if ((e.currentTarget as HTMLDetailsElement).open && !openedWriteup.current) {
                  openedWriteup.current = true;
                  posthog.capture("sub_page_writeup_opened", { project_name: name });
                }
              }}
            >
              <summary>Full write-up</summary>
              <div className={styles.writeup}>
                <ReactMarkdown components={{ a: ({ href, children }) => <PreviewCardLink href={href ?? ""} target="_blank">{children}</PreviewCardLink> }}>
                  {content.writeup}
                </ReactMarkdown>
              </div>
            </details>
          ) : content.note ? (
            <p className={styles.note}>{content.note}</p>
          ) : null}
        </div>
      </div>
    </main>
  );
}
