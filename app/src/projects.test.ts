import { describe, expect, test } from "bun:test";
import { PROJECTS, getHighlights, groupByYear, type Project } from "./projects";

const byId = (id: string) => PROJECTS.find((p) => p.id === id)!;

describe("getHighlights", () => {
  test("returns rotary, mouflon, hytale-mods in highlight order", () => {
    expect(getHighlights(PROJECTS).map((p) => p.id)).toEqual(["rotary", "mouflon", "hytale-mods"]);
  });
});

describe("groupByYear", () => {
  test("years are strictly descending", () => {
    const years = groupByYear(PROJECTS).map((g) => g.year);
    expect(years).toEqual([...years].sort((a, b) => b - a));
    expect(new Set(years).size).toBe(years.length);
  });

  test("within a year, projects are sorted by date descending", () => {
    const mk = (id: string, date: string) => ({ ...PROJECTS[0], id, date, highlight: undefined }) as Project;
    const groups = groupByYear([mk("a", "2025"), mk("b", "2025-11"), mk("c", "2025-03"), mk("d", "2024")]);
    expect(groups.map((g) => g.year)).toEqual([2025, 2024]);
    expect(groups[0].projects.map((p) => p.id)).toEqual(["b", "c", "a"]);
  });
});

describe("PROJECTS data", () => {
  test("ids are unique", () => {
    const ids = PROJECTS.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  test("every sub page link is absolute", () => {
    for (const p of PROJECTS) if (p.links.subPage) expect(p.links.subPage.startsWith("/")).toBe(true);
  });

  test("mouflon has no sub page yet", () => {
    expect(byId("mouflon").links.subPage).toBeUndefined();
  });

  test("rotary stat lists three faces with exactly one bad", () => {
    const stat = byId("rotary").highlight!.stat;
    expect(stat.kind).toBe("faces");
    if (stat.kind !== "faces") return;
    expect(stat.faces).toHaveLength(3);
    expect(stat.faces.filter((f) => f.bad)).toHaveLength(1);
  });

  test("hytale-mods stat counts to 500+ users", () => {
    expect(byId("hytale-mods").highlight!.stat).toEqual({ kind: "count", to: 500, suffix: "+", label: "users!" });
  });
});
