import { describe, expect, test } from "bun:test";
import { housingPoint, rotorApexes, lineYAt, generateIsland } from "./geometry";

describe("rotor geometry", () => {
  test("every rotor apex lies on the epitrochoid housing", () => {
    for (const phi of [0, 0.7, 2, 4.1]) {
      const apexes = rotorApexes(phi, 100, 15, 0, 0);
      apexes.forEach(([x, y], k) => {
        const [hx, hy] = housingPoint(phi / 3 + (k * 2 * Math.PI) / 3, 100, 15, 0, 0);
        expect(Math.abs(x - hx)).toBeLessThan(1e-6);
        expect(Math.abs(y - hy)).toBeLessThan(1e-6);
      });
    }
  });
});

describe("lineYAt", () => {
  test("returns the sample value at a grid point", () => {
    expect(lineYAt([0, 10, 20], 6, 0, 6)).toBe(10);
  });
  test("interpolates linearly between samples", () => {
    expect(lineYAt([0, 10, 20], 6, 0, 9)).toBe(15);
  });
  test("fractional offset shifts the line left", () => {
    expect(lineYAt([0, 10, 20], 6, 0.5, 3)).toBe(10);
  });
});

describe("generateIsland", () => {
  const island = generateIsland(22);
  test("is deterministic", () => {
    expect(generateIsland(22)).toEqual(island);
  });
  test("cells are sorted back to front", () => {
    const keys = island.cells.map((c) => c.gx + c.gy);
    expect(keys).toEqual([...keys].sort((a, b) => a - b));
  });
  test("water always sits at height 1", () => {
    expect(island.cells.filter((c) => c.top === "water" && c.z !== 1)).toHaveLength(0);
  });
  test("peak is the tallest grass cell", () => {
    const grass = island.cells.filter((c) => c.top === "grass");
    expect(island.peak).not.toBeNull();
    expect(island.peak!.top).toBe("grass");
    expect(island.peak!.z).toBe(Math.max(...grass.map((c) => c.z)));
  });
});
