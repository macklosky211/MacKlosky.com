import { describe, expect, test } from "bun:test";
import { lineGradient, categoryAt } from "./lineColors";

const nodes = [{ y: 100, cat: "game" as const }, { y: 500, cat: "hardware" as const }, { y: 900, cat: "software" as const }];

describe("timeline line colors follow the cards", () => {
  test("each node's color sits exactly at that node, blending between neighbours", () => {
    expect(lineGradient(nodes)).toBe(
      "linear-gradient(to bottom, var(--color-cat-game) 0px, var(--color-cat-game) 100px, var(--color-cat-hardware) 500px, var(--color-cat-software) 900px, var(--color-cat-software) 100%)",
    );
  });
  test("the comet takes the color of the last card it passed (the first card's before it)", () => {
    expect(categoryAt(nodes, 50)).toBe("game");
    expect(categoryAt(nodes, 499)).toBe("game");
    expect(categoryAt(nodes, 500)).toBe("hardware");
    expect(categoryAt(nodes, 2000)).toBe("software");
  });
  test("no nodes: no gradient, no category", () => {
    expect(lineGradient([])).toBe("none");
    expect(categoryAt([], 10)).toBeNull();
  });
});
