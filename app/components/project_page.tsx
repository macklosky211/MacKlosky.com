"use client";
import ReactMarkdown from "react-markdown";
import posthog from "posthog-js";
import { ProjectLinks } from "@/app/src/ProjectLinks";
import { SkeletonImage, SkeletonVideo } from "@/app/src/MediaSkeleton";
import { PreviewCardLink } from "@/app/src/ProjectPreviewCard";
import type { Technology } from "@/app/src/technologies";
import { TechTag } from "@/app/src/TechTag";
import { useInViewOnce, useScrollDepth, useSubPageTime } from "@/app/src/analytics";
import { useRef, type ReactNode } from "react";

// Wraps one media item and reports the first time it is on screen.
function TrackedMedia({ children, projectName, index, src, kind }: {
  children: ReactNode; projectName: string; index: number; src: string; kind: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useInViewOnce(ref, () => {
    posthog.capture("sub_page_media_viewed", { project_name: projectName, media_index: index, media_src: src, media_kind: kind });
  });
  return <div ref={ref}>{children}</div>;
}

export type ProjectPageProps = {
  title: string;
  summary: string;
  technologies?: Technology[];
  links?: { project_link?: string; github_link?: string };
  media?: { kind: "image" | "video"; src: string; alt: string }[];
  details?: string; // markdown
};

export function ProjectPage(props: ProjectPageProps) {
  const { title, summary, technologies, links, media, details } = props;
  const hasLinks = !!(links?.project_link || links?.github_link);

  useSubPageTime(title);
  useScrollDepth("sub_page_scroll_depth", title);

  return (
    <main className="w-full min-h-dvh bg-linear-to-b from-surface-card to-surface-card-end">
    <div className="max-w-7xl mx-auto px-4 py-16 flex flex-col gap-10">
      {/* Plain anchor on purpose: a hash navigation back to the home page section. */}
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a
        href="/#ProjectSection"
        className="text-hero-text hover:text-accent transition-colors duration-300 min-h-11 inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring rounded-sm self-start"
        onClick={() => posthog.capture("back_to_projects_clicked", { project_name: title })}
      >
        ← Projects
      </a>

      <h1 className="text-6xl max-sm:text-4xl font-bold font-(--font-large) text-hero-text text-center">
        {title}
      </h1>

      <p className="text-lg text-hero-text leading-relaxed text-center max-w-3xl mx-auto">
        {summary}
      </p>

      {technologies && technologies.length > 0 && (
        <div className="flex flex-wrap justify-center gap-2">
          {technologies.map((tech, index) => (
            <TechTag key={index} tech={tech} />
          ))}
        </div>
      )}

      {hasLinks && (
        <div className="flex justify-center [&_a]:max-sm:py-3 [&_button]:max-sm:py-3">
          <ProjectLinks
            project_name={title}
            project_link={links?.project_link}
            github_link={links?.github_link}
            location="sub_page"
          />
        </div>
      )}

      {media && media.length > 0 && (
        <div className={`grid grid-cols-1 gap-4 ${media.length > 1 ? "md:grid-cols-2" : ""}`}>
          {media.map((item, index) => (
            <TrackedMedia key={index} projectName={title} index={index} src={item.src} kind={item.kind}>
              {item.kind === "image" ? (
                <SkeletonImage
                  src={item.src}
                  alt={item.alt}
                  width={0}
                  height={0}
                  sizes="100vw"
                  className="w-full h-auto rounded-xl"
                />
              ) : (
                <SkeletonVideo
                  src={item.src}
                  className="w-full h-full object-cover rounded-xl"
                />
              )}
            </TrackedMedia>
          ))}
        </div>
      )}

      {details && (
        <section className="bg-surface-card-end border-3 border-line rounded-xl p-6 prose prose-invert max-w-none text-hero-text text-wrap wrap-break-word">
          <ReactMarkdown
            components={{
              a: ({ href, children }) => (
                <PreviewCardLink href={href ?? ""} target="_blank">{children}</PreviewCardLink>
              ),
            }}
          >
            {details}
          </ReactMarkdown>
        </section>
      )}
    </div>
    </main>
  );
}
