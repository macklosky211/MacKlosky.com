"use client";
import Image from "next/image";
import { ProjectLinks } from "./ProjectLinks";
import { ReactNode, useRef } from "react";
import { useRouter } from "next/navigation";
import posthog from "posthog-js";
import { Skeleton, useMediaLoaded } from "./MediaSkeleton";
import { TechTag } from "./TechTag";
import { useInViewOnce } from "./analytics";

type ProjectPreviewCardProps = {
  project_name: string;
  image_url?: string;
  video_url?: string;
  project_link?: string;
  github_link?: string;
  technologies?: Technology[];
  sub_page_url?: string;
  preview_content: {
    project_description?: string | ReactNode;
    project_description_subtext?: string;
  };
}

type Technology = {
  name: string;
  bg_color?: string;
  txt_color?: string;
}

export function ProjectPreviewCard(props: ProjectPreviewCardProps) {
  const previewRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const image = useMediaLoaded();
  const video = useMediaLoaded();
  const hoverStart = useRef<number | null>(null);

  useInViewOnce(previewRef, () => {
    posthog.capture('project_card_viewed', { project_name: props.project_name });
  });

  return (
    <div ref={previewRef} className="h-full w-full">
      <div
        className={`
          from-surface-card to-surface-card-end bg-linear-to-b
          w-full max-w-sm max-sm:max-w-xs 
          min-h-96 h-full overflow-hidden border border-accent/35 rounded-lg mx-auto
          shadow-[0_4px_6px_-1px_color-mix(in_srgb,var(--color-shadow-card)_25%,transparent),0_14px_28px_-8px_color-mix(in_srgb,var(--color-shadow-card)_45%,transparent)]
          hover:shadow-[0_6px_10px_-2px_color-mix(in_srgb,var(--color-shadow-card)_30%,transparent),0_22px_40px_-10px_color-mix(in_srgb,var(--color-shadow-card)_55%,transparent)]
          hover:scale-110
          hover:ring-2 hover:ring-accent
          duration-300 transition-all
          flex flex-col flex-wrap 
          active:scale-95
          ${props.sub_page_url ? "cursor-pointer" : "cursor-default"}
        `}
        onMouseEnter={() => {
          hoverStart.current = performance.now();
        }}
        onMouseLeave={() => {
          if (hoverStart.current === null) return;
          const dwellMs = Math.round(performance.now() - hoverStart.current);
          hoverStart.current = null;
          // Ignore brief passes over the card; keep only deliberate hovers.
          if (dwellMs >= 500) {
            posthog.capture('project_card_hovered', { project_name: props.project_name, dwell_ms: dwellMs });
          }
        }}
        onClick={() => {
          if (!props.sub_page_url) return;
          posthog.capture('entered_sub_page', { project_name: props.project_name });
          setTimeout(() => router.push(props.sub_page_url!), 100);
        }}
      >
        {/* Image Section */}
        {props.image_url && (
          <div className="w-full h-56 overflow-hidden bg-surface-media relative">
            <Skeleton visible={!image.loaded} />
            <div className={`absolute inset-0 transition-opacity duration-700 ${image.loaded ? "opacity-100" : "opacity-0"}`}>
              <Image
                src={props.image_url}
                alt={props.project_name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 hover:scale-105"
                priority={true}
                placeholder="empty"
                ref={image.ref}
                onLoad={image.onLoad}
              />
            </div>
          </div>
        )}

        {/* Video Section */}
        {props.video_url && (
          <div className="w-full h-56 overflow-hidden bg-surface-media relative">
            <Skeleton visible={!video.loaded} />
            <video
              ref={video.ref}
              onLoadedData={video.onLoad}
              autoPlay
              loop
              muted
              playsInline
              className={`w-full h-full object-cover transition-opacity duration-700 ${video.loaded ? "opacity-100" : "opacity-0"}`}
            >
              <source src={props.video_url} type="video/mp4" />
            </video>
          </div>
        )}

        {/* Content Section */}
        <div className="flex flex-col grow p-6">
          <h2 className="text-2xl font-(--font-large) font-bold text-hero-text mb-3">
            {props.project_name}
          </h2>

          {/* Technologies Section */}
          {props.technologies && props.technologies.length > 0 && (
            <div className="mb-4">
              <div className="flex flex-wrap gap-2">
                {props.technologies.map((tech, index) => (
                  <TechTag key={index} tech={tech} />
                ))}
              </div>
            </div>
          )}

          {props.preview_content.project_description && (
            <p className="text-hero-text text-lg mb-2 leading-relaxed">
              {props.preview_content.project_description}
            </p>
          )}

          {props.preview_content.project_description_subtext && (
            <p className="text-hero-muted text-base mb-4 leading-relaxed">
              {props.preview_content.project_description_subtext}
            </p>
          )}

          <div className="mt-auto">
            <ProjectLinks
              project_name={props.project_name}
              project_link={props.project_link}
              github_link={props.github_link}
            />
          </div>
        </div>
      </div>
    </div >
  );
}

interface PreviewCardLinkProps {
  href: string
  target: string
  children: ReactNode
}

export function PreviewCardLink(props: PreviewCardLinkProps) {
  return (
    <a className="text-hero-text italic no-underline hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring" href={props.href} target={props.target} rel="noopener noreferrer"
      onClick={(e) => {
        e.stopPropagation();
        posthog.capture('preview_card_link_clicked', { url: props.href });
      }}>
      {props.children}
    </a>
  );
}
