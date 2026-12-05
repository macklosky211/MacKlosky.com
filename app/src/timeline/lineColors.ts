import type { Category } from "../projects";

/** A card's node on the timeline line: its center, in px from the top of the track. */
export type LineNode = { y: number; cat: Category };

const color = (cat: Category) => `var(--color-cat-${cat})`;

/** The line's gradient: each card's category color sits at its node, blending into the next card's. */
export function lineGradient(nodes: LineNode[]): string {
  if (nodes.length === 0) return "none";
  const first = nodes[0], last = nodes[nodes.length - 1];
  const stops = [`${color(first.cat)} 0px`, ...nodes.map((n) => `${color(n.cat)} ${Math.round(n.y)}px`), `${color(last.cat)} 100%`];
  return `linear-gradient(to bottom, ${stops.join(", ")})`;
}

/** The category of the last card at or above y (the first card's before any). */
export function categoryAt(nodes: LineNode[], y: number): Category | null {
  if (nodes.length === 0) return null;
  let cat = nodes[0].cat;
  for (const n of nodes) if (n.y <= y) cat = n.cat;
  return cat;
}
