import { describe, expect, mock, test } from "bun:test";

// TimelineCard uses the App Router; give it a router outside Next.
mock.module("next/navigation", () => ({ useRouter: () => ({ push: () => {} }), usePathname: () => "/" }));

const { renderToStaticMarkup } = await import("react-dom/server");
const { TimelineCard } = await import("./TimelineCard");
const { PROJECTS } = await import("../projects");
type Project = (typeof PROJECTS)[number];

const base = PROJECTS.find((p) => p.id === "stratos")!;
const render = (p: Project) => renderToStaticMarkup(<TimelineCard project={p} side="l" />);

describe("TimelineCard", () => {
  test("a project without media shows the photos-coming-soon panel", () => {
    const html = render({ ...base, media: undefined });
    expect(html).toContain("photos coming soon");
    expect(html).not.toContain("<img");
    expect(html).not.toContain("<video");
  });

  test("a video project autoplays muted and inline on loop", () => {
    const html = render({ ...base, media: { kind: "video", src: "/images/shaders/noisy_grid.mp4" } });
    expect(html).toContain("<video");
    for (const attr of ["autoPlay", "loop", "muted", "playsInline"]) expect(html.toLowerCase()).toContain(attr.toLowerCase());
  });

  test("a highlight project's date chip reads Highlight", () => {
    expect(render(PROJECTS.find((p) => p.id === "rotary")!)).toContain(">Highlight<");
  });

  test("dateLabel is used when present, otherwise the year", () => {
    expect(render({ ...base, dateLabel: "GMTK Jam · 4 days" })).toContain(">GMTK Jam · 4 days<");
    expect(render({ ...base, date: "2023", dateLabel: undefined })).toContain(">2023<");
  });

  test("a tagline is rendered as the aside", () => {
    expect(render({ ...base, tagline: "P2P networking included!" })).toMatch(/data-aside[^>]*>P2P networking included!</);
  });
});
