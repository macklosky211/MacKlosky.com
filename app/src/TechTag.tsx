"use client";
import type React from "react";
import posthog from "posthog-js";
import type { Technology } from "./technologies";

// A technology tag. Linked to the technology's main page when `url` is set.
// Stops propagation so a tag inside a clickable card does not also open its sub page.
// `skin` replaces the default look (colors, border, padding) with a caller's class, e.g. a highlight scene's chip.
export function TechTag({ tech, skin }: { tech: Technology; skin?: string }) {
  const className = skin
    ? `${skin} align-middle transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring`
    : "border border-line-soft rounded-md p-2 align-middle transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring";
  // A skin may use the technology's own colors through --tag-bg / --tag-fg (the sub page regular skin does).
  const style = skin
    ? ({ "--tag-bg": tech.bg_color || "var(--color-surface-media)", "--tag-fg": tech.txt_color || "var(--color-hero-text)" } as React.CSSProperties)
    : { backgroundColor: tech.bg_color || "var(--color-surface-media)" };
  const label = (
    <p
      className={skin ? "hover:underline" : "text-xs align-middle font-bold hover:underline"}
      style={skin ? undefined : { color: tech.txt_color || "var(--color-hero-text)" }}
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
