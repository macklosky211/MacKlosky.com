import { expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { PROJECTS } from "../projects";

test("every subPage route has a page file", () => {
  for (const p of PROJECTS.filter((p) => p.links.subPage))
    expect(existsSync(join(import.meta.dir, "../..", p.links.subPage!.slice(1), "page.tsx")), p.id).toBe(true);
});
