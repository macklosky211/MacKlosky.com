import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";

// Dynamic viewport units (dvh) change size whenever a phone's address bar slides in or out mid-scroll,
// which resized every scene (squish/stretch) and wiped its canvas (flicker). Use svh/lvh, which stay put.
const FILES = ["app/src/highlights/highlights.module.css", "app/src/subpage/subpage.module.css", "app/src/TitleCard.tsx"];

test("no dynamic viewport units on the homepage or sub pages", () => {
  for (const f of FILES) expect(readFileSync(f, "utf8"), f).not.toMatch(/\d*dvh\b|h-dvh/);
});

test("highlight scenes are exactly one full phone screen tall", () => {
  expect(readFileSync("app/src/highlights/highlights.module.css", "utf8")).toMatch(/min-height:\s*100lvh/);
});
