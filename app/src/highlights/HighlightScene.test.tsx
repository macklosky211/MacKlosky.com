import { describe, expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { HighlightScene } from "./HighlightScene";
import { PROJECTS } from "../projects";

describe("HighlightScene", () => {
  test("each highlight title links to its sub page", () => {
    for (const p of PROJECTS.filter((x) => x.highlight && x.links.subPage)) {
      const html = renderToStaticMarkup(<HighlightScene project={p} sceneRef={{ current: null }} />);
      const h2 = html.match(/<h2[^>]*>.*?<\/h2>/)?.[0] ?? "";
      expect(h2, p.id).toContain(`href="${p.links.subPage}"`);
      expect(h2, p.id).toContain(p.name);
    }
  });
});
