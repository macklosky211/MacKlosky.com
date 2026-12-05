"use client";
import type { RefObject } from "react";
import { PROJECTS, getHighlights } from "../projects";
import { HighlightScene } from "./HighlightScene";
import { HighlightDots } from "./HighlightDots";

const HIGHLIGHTS = getHighlights(PROJECTS);

/** The three full-screen highlight scenes. `#ProjectSection` is kept for the hero button and sub page back links. */
export function Highlights({ sceneRefs }: { sceneRefs: RefObject<HTMLElement | null>[] }) {
  return (
    <div id="ProjectSection">
      {HIGHLIGHTS.map((project, i) => <HighlightScene key={project.id} project={project} sceneRef={sceneRefs[i]} />)}
      <HighlightDots sceneRefs={sceneRefs} />
    </div>
  );
}
