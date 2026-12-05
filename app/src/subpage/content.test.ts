import { describe, expect, test } from "bun:test";
import { PROJECTS, getProject } from "../projects";
import { SUB_PAGES } from "./content";

const withPages = PROJECTS.filter((p) => p.links.subPage);

describe("SUB_PAGES", () => {
  test("every project with a sub page has content", () => {
    for (const p of withPages) expect(SUB_PAGES[p.id]).toBeDefined();
  });
  test("every content entry belongs to a project with a sub page", () => {
    for (const id of Object.keys(SUB_PAGES)) expect(getProject(id).links.subPage).toBeTruthy();
  });
  test("blocks hold 2 to 4 bullets and the summary is at most 25 words", () => {
    for (const [id, c] of Object.entries(SUB_PAGES)) {
      for (const list of [c.built, c.cameOut, c.learned]) {
        expect(list.length, id).toBeGreaterThanOrEqual(2);
        expect(list.length, id).toBeLessThanOrEqual(4);
      }
      expect(c.summary.split(/\s+/).length, id).toBeLessThanOrEqual(25);
    }
  });
  test("stats strip has at most 3 stats", () => {
    for (const c of Object.values(SUB_PAGES)) expect(c.stats.length).toBeLessThanOrEqual(3);
  });
  test("mouflon has a note instead of a write-up; shaders has a gallery of 10 and no stats", () => {
    expect(SUB_PAGES.mouflon.writeup).toBeUndefined();
    expect(SUB_PAGES.mouflon.note).toBe("No longer live. Want to see the code? Reach out.");
    expect(SUB_PAGES.shaders.gallery).toHaveLength(10);
    expect(SUB_PAGES.shaders.stats).toEqual([]);
  });
  test("rotary's stats are the three faces, all bad", () => {
    expect(SUB_PAGES.rotary.stats).toEqual([
      { value: "54.7", label: "Face 1", bad: true },
      { value: "53.7", label: "Face 2", bad: true },
      { value: "58.6", label: "Face 3", bad: true },
    ]);
  });
});
