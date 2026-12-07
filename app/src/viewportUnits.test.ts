import { expect, test } from "bun:test";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

// Dynamic viewport units (dvh) change size whenever a phone's address bar slides in or out mid-scroll,
// which resized every scene (squish/stretch) and wiped its canvas (flicker). Use svh/lvh, which stay put.
const APP = join(import.meta.dir, "..");
const sources = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? sources(join(dir, e.name)) : /\.(css|tsx)$/.test(e.name) ? [join(dir, e.name)] : []);

test("no dynamic viewport units anywhere in the app", () => {
  for (const f of sources(APP)) {
    const code = readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
    expect(code, f).not.toMatch(/\b\d+dvh\b|\bh-dvh\b|min-h-dvh/);
  }
});

test("highlight scenes are one full phone screen tall (toolbar hidden)", () => {
  expect(readFileSync(join(import.meta.dir, "highlights/highlights.module.css"), "utf8")).toMatch(/min-height:\s*100lvh/);
});
