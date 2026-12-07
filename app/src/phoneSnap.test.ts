import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// Phones snap with the browser's own scroll snapping, which rides along with flicks and momentum
// (the script snap fought them on some phones). Proximity: only when you stop near a section.
const read = (f: string) => readFileSync(join(import.meta.dir, f), "utf8");

test("touch devices get native proximity snapping on the page", () => {
  expect(read("../globals.css")).toMatch(/@media \(hover: none\) and \(pointer: coarse\) and \(prefers-reduced-motion: no-preference\)\s*{\s*html\s*{\s*scroll-snap-type:\s*y proximity;/);
});

test("the hero, each highlight and the timeline are snap points", () => {
  expect(read("TitleCard.tsx")).toMatch(/id="TitleCard"[^>]*\bsnap-start\b/);
  expect(read("highlights/highlights.module.css")).toMatch(/\.scene\s*{[^}]*scroll-snap-align:\s*start/);
  expect(read("timeline/timeline.module.css")).toMatch(/\.tl\s*{[^}]*scroll-snap-align:\s*start/);
});
