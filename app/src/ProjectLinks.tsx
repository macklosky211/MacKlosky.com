"use client"
import posthog from "posthog-js";

type ProjectLinksProps = {
  project_name: string;
  project_link?: string;
  github_link?: string;
  location?: "card" | "sub_page";
}

const LINK_CLASS = "flex-1 bg-card-button hover:bg-card-button-hover text-card-button-text hover:scale-105 border-2 border-card-button font-semibold py-2 px-3 max-sm:py-3 rounded-md text-center shadow-md transition-all duration-300 active:scale-95 w-2/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring";

export function ProjectLinks({ project_name, project_link, github_link, location = "card" }: ProjectLinksProps) {
  return (
    <div className="flex gap-2 text-base leading-7">
      {/* Live Project Link */}
      {project_link && (
        <a
          href={project_link}
          target="_blank"
          rel="noopener noreferrer"
          className={LINK_CLASS}
          onClick={(e) => {
            e.stopPropagation();
            posthog.capture('project_link_clicked', { project_name, url: project_link, location });
          }}
          onMouseDown={(e) => e.stopPropagation()}
        >
          Live <span className="max-sm:hidden">Project</span>
        </a>
      )}

      {/* Github Link */}
      {github_link && (
        <a
          href={github_link}
          target="_blank"
          rel="noopener noreferrer"
          className={LINK_CLASS}
          onClick={(e) => {
            e.stopPropagation();
            posthog.capture('github_link_clicked', { project_name, url: github_link, location });
          }}
          onMouseDown={(e) => e.stopPropagation()}
        >
          Github
        </a>
      )}
    </div>
  );
}
