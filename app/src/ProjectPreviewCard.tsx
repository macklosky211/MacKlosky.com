"use client";
import Image from "next/image";
import { ProjectLinks } from "./ProjectLinks";
import { ReactNode, useRef } from "react";
import { useRouter } from "next/navigation";
import posthog from "posthog-js";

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

  return (
    <div ref={previewRef} className="h-full w-full">
      <div
        className={`
          from-primary-blue-300 to-primary-blue-500 bg-linear-to-br
          w-full max-w-sm max-sm:max-w-xs 
          min-h-96 h-full overflow-hidden card-border rounded-lg mx-auto 
          shadow-[10px_10px_5px_5px] shadow-primary-blue-600 
          hover:scale-110
          hover:ring-2 hover:ring-primary-purple-500
          duration-300 transition-all
          flex flex-col flex-wrap 
          active:scale-95
          ${props.sub_page_url ? "cursor-pointer" : "cursor-default"}
        `}
        onClick={() => {
          if (!props.sub_page_url) return;
          posthog.capture('entered_sub_page', { project_name: props.project_name });
          setTimeout(() => router.push(props.sub_page_url!), 100);
        }}
      >
        {/* Image Section */}
        {props.image_url && (
          <div className="w-full h-56 overflow-hidden bg-primary-blue-900 relative">
            <Image
              src={props.image_url}
              alt={props.project_name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover hover:scale-105 transition-transform duration-300"
              priority={true}
              placeholder="empty"
            />
          </div>
        )}

        {/* Video Section */}
        {props.video_url && (
          <div className="w-full h-56 overflow-hidden bg-primary-blue-900 relative">
            <video autoPlay loop muted playsInline className="w-full h-full object-cover">
              <source src={props.video_url} type="video/mp4" />
            </video>
          </div>
        )}

        {/* Content Section */}
        <div className="flex flex-col grow p-6">
          <h2 className="text-2xl font-[--font-large] font-bold text-primary-white-100 mb-3">
            {props.project_name}
          </h2>

          {/* Technologies Section */}
          {props.technologies && props.technologies.length > 0 && (
            <div className="mb-4">
              <div className="flex flex-wrap gap-2">
                {props.technologies.map((tech, index) => (
                  <div
                    key={index}
                    style={{ backgroundColor: tech.bg_color || 'var(--primary-blue-500)' }}
                    className="border border-primary-blue-900 rounded-md p-2 align-middle transition-opacity duration-200 cursor-default"
                  >
                    <p
                      className="text-xs align-middle font-bold"
                      style={{ color: tech.txt_color || 'var(--primary-white-100)' }}
                    >
                      {tech.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {props.preview_content.project_description && (
            <p className="text-primary-white-200 text-lg mb-2 leading-relaxed">
              {props.preview_content.project_description}
            </p>
          )}

          {props.preview_content.project_description_subtext && (
            <p className="text-primary-white-400 text-base mb-4 leading-relaxed">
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
    <a className="text-primary-white-200 italic hover:underline" href={props.href} target={props.target}
      onClick={(e) => {
        e.stopPropagation();
        posthog.capture('preview_card_link_clicked', { url: props.href });
      }}>
      {props.children}
    </a>
  );
}
