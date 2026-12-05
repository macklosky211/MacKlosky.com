"use client";
import { useEffect } from "react";
import posthog from "posthog-js";
import { observeOnce, useScrollDepth } from "./analytics";

// Homepage tracking: how far people scroll, and whether they reach the first highlight (half visible).
export function HomeAnalytics() {
  useScrollDepth("home_scroll_depth");

  useEffect(
    () => observeOnce(document.querySelector("#ProjectSection > section"), () => {
      posthog.capture("projects_section_viewed");
    }),
    []
  );

  return null;
}
