"use client";
import posthog from "posthog-js";
import type { ReactNode } from "react";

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
