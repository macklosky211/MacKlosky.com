"use client";
import posthog from "posthog-js";
import type { Technology } from "./technologies";

// A technology tag. Linked to the technology's main page when `url` is set.
// Stops propagation so a tag inside a clickable card does not also open its sub page.
export function TechTag({ tech }: { tech: Technology }) {
  const className =
    "border border-line-soft rounded-md p-2 align-middle transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring";
  const style = { backgroundColor: tech.bg_color || "var(--color-surface-media)" };
  const label = (
    <p
      className="text-xs align-middle font-bold hover:underline"
      style={{ color: tech.txt_color || "var(--color-hero-text)" }}
    >
      {tech.name}
    </p>
  );

  if (!tech.url) {
    return (
      <div style={style} className={`${className} cursor-default`}>
        {label}
      </div>
    );
  }

  return (
    <a
      href={tech.url}
      target="_blank"
      rel="noopener noreferrer"
      style={style}
      className={`${className} cursor-pointer hover:opacity-80`}
      onClick={(e) => {
        e.stopPropagation();
        posthog.capture("tech_link_clicked", { technology: tech.name, url: tech.url });
      }}
    >
      {label}
    </a>
  );
}
