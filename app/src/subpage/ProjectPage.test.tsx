import { describe, expect, mock, test } from "bun:test";

mock.module("next/navigation", () => ({ useRouter: () => ({ push: () => {} }), usePathname: () => "/" }));

const { renderToStaticMarkup } = await import("react-dom/server");
const { ProjectPage } = await import("./ProjectPage");

const render = (id: string) => renderToStaticMarkup(<ProjectPage id={id} />);

describe("ProjectPage", () => {
  test("blocks render in template order", () => {
    const html = render("discord-bot");
    const order = ["What I built", "How it came out", "What I learned", "Full write-up"].map((s) => html.indexOf(s));
    expect(order.every((i) => i >= 0)).toBe(true);
    expect(order).toEqual([...order].sort((a, b) => a - b));
  });
  test("stats sit in their own strip, never inside a block", () => {
    const html = render("discord-bot");
    expect(html).toContain('data-stats="2"');
    expect(html.indexOf("Players per game")).toBeLessThan(html.indexOf("What I built"));
  });
  test("rotary flags all three faces", () => expect(render("rotary").match(/⚠/g)?.length).toBe(3));
  test("mouflon shows its note and no write-up", () => {
    const html = render("mouflon");
    expect(html).toContain("No longer live. Want to see the code? Reach out.");
    expect(html).not.toContain("<details");
  });
  test("shaders shows 10 videos and no stats strip", () => {
    const html = render("shaders");
    expect(html.match(/<video/g)?.length).toBe(10);
    expect(html).not.toContain("data-stats=");
  });
  test("the tagline closes the came-out block", () => expect(render("stratos")).toContain("P2P networking included!"));
  test("square media (the Hytale icon) is shown square, not cropped wide", () => {
    expect(render("hytale-mods")).toContain('data-media="square"');
    expect(render("discord-bot")).not.toContain('data-media="square"');
  });
  test("the back link points home", () => expect(render("arena")).toMatch(/<a[^>]*href="\/"[^>]*>← Back<\/a>/));
});
