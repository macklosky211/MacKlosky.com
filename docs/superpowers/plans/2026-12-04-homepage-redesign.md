# Homepage Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the homepage project grid with three full-screen animated highlight scenes and a newest-first project timeline, with a soft scroll snap between scenes.

**Architecture:** One project data module feeds both the highlights and the timeline. Pure logic (grouping, rotor geometry, telemetry interpolation, island generation, snap choice) lives in small `.ts` modules with `bun test` unit tests. Client components render the scenes, using one canvas host that runs a per-scene draw function. The approved prototype is the visual reference and the source the draw functions are ported from.

**Tech Stack:** Next.js 16 App Router, React 19, Tailwind CSS v4, posthog-js, `bun test` (built into Bun 1.4.5, no new dependency).

**Spec:** `docs/superpowers/specs/2026-12-04-homepage-redesign-design.md`
**Visual reference:** `docs/superpowers/specs/2026-12-04-homepage-redesign-prototype.html` (open in a browser; port code from its `<script>` and `<style>`)

## Global Constraints

- Hero (`app/src/TitleCard.tsx`) and footer (`app/src/Footer.tsx`) are not changed.
- Colors live only in the `@theme` block of `app/globals.css`. New scene colors are added there as tokens; components use tokens or `var(--color-…)` (canvas code reads hex constants from one `palette.ts` file that mirrors the tokens).
- No new fonts. Use Outfit (`--font-large`), Inter (`--font-para`), IBM Plex Mono (`--font-mono`) from `app/layout.tsx`.
- Project copy is Mac's, verbatim from today's `app/page.tsx`. Do not reword descriptions or taglines.
- The element with `id="ProjectSection"` must still exist (the first highlight's wrapper): `TitleCard`'s "See my projects" button and the sub page back link `/#ProjectSection` both target it.
- `html` uses `scroll-behavior: auto`. No CSS `scroll-snap-type`.
- Canvas device pixel ratio is capped at 2. Canvases draw only while on screen.
- `prefers-reduced-motion: reduce`: one still frame per canvas, no entrance animations, no count-up, no soft snap.
- Breakpoint for stacked layouts: Tailwind `md` (768px).
- Commit after each task. Never push.

## Review Focus

1. **Reduced motion on a phone.** Visitor has reduced motion enabled: scenes show still backgrounds, text is visible immediately, nothing snaps. Test: Task 4 Step 6 and Task 7 Step 5.
2. **Rotating or resizing mid-scene.** Canvas must refit to its new size without stretching or blurring. Test: Task 4 Step 6.
3. **Arriving at `/#ProjectSection` from a sub page's back link.** The page lands on the first highlight, and the soft snap does not move it elsewhere. Test: Task 7 Step 5.
4. **Keyboard scrolling (Space, Page Down, arrow keys).** Snap never fights a key press and ends aligned to a scene. Test: Task 3 unit tests for `chooseSnapTarget` plus Task 7 Step 5.
5. **A project with no media.** Timeline card shows the striped "photos coming soon" panel, never an empty box or a broken image. Test: Task 6 Step 1.

---

### Task 1: Project data module

**Files:**
- Create: `app/src/projects.tsx`
- Create: `app/src/PreviewCardLink.tsx` (move `PreviewCardLink` out of `app/src/ProjectPreviewCard.tsx` unchanged)
- Modify: `app/components/project_page.tsx:6` (import `PreviewCardLink` from the new file)
- Modify: `package.json` (add `"test": "bun test"` to `scripts`)
- Test: `app/src/projects.test.ts`

**Interfaces:**
- Produces:
  ```ts
  export type Category = "software" | "game" | "hardware" | "car";
  export type Media = { kind: "image" | "video"; src: string };
  export type HighlightStat =
    | { kind: "count"; to: number; suffix: string; label: string }
    | { kind: "text"; text: string }
    | { kind: "faces"; faces: { label: string; value: string; bad?: boolean }[] };
  export type Highlight = { order: 1 | 2 | 3; scene: "blueprint" | "telemetry" | "island"; kicker: string; stat: HighlightStat };
  export type Project = {
    id: string; name: string; category: Category;
    date: string;            // "YYYY" or "YYYY-MM"
    dateLabel?: string;      // chip text on the timeline card, e.g. "GMTK Jam · 4 days"
    description: React.ReactNode; tagline?: string; media?: Media;
    technologies: Technology[];
    links: { live?: string; github?: string; subPage?: string };   // subPage is absolute, e.g. "/stratos"
    highlight?: Highlight;
  };
  export const PROJECTS: Project[];
  export function getHighlights(projects: Project[]): Project[];
  export function groupByYear(projects: Project[]): { year: number; projects: Project[] }[];
  ```

- [ ] **Step 1: Write the failing tests** in `app/src/projects.test.ts`:
  - `getHighlights` returns exactly `["rotary", "mouflon", "hytale-mods"]` (ids, in this order).
  - `groupByYear` returns years strictly descending, and within a year projects are sorted by `date` descending (a `"2025-11"` entry comes before `"2025"` and `"2025-03"`).
  - Every project's `id` is unique, and every `links.subPage` starts with `/`.
  - `mouflon` has no `links.subPage` (its "Read more" stays hidden until its sub page exists).
  - The rotary highlight stat is `kind: "faces"` with three faces and exactly one `bad: true`.
  - The hytale-mods highlight stat equals `{ kind: "count", to: 500, suffix: "+", label: "users!" }`.

- [ ] **Step 2: Run** `bun test app/src/projects.test.ts`. Expected: FAIL (module not found).

- [ ] **Step 3: Implement `app/src/projects.tsx`.** Port all nine projects from `app/page.tsx` with their existing names, descriptions (JSX with `PreviewCardLink` where present), taglines (from `project_description_subtext`), media, technologies and links. Category: Rotary `hardware`; Mouflon, Hytale mods, Shaders, Discord bot `software`; FLNDR, Gladiator Arena, F.A.M, Stratos `game`. Years: use the prototype's years (2026: FLNDR, Shaders; 2025: Rotary, Mouflon, Gladiator Arena, Hytale mods; 2024: F.A.M, Stratos, Discord bot), each marked `// placeholder year: confirm with Mac`. Do not add the clutch entry until Mac supplies its content. Highlights:
  - rotary: `order 1, scene "blueprint", kicker "DWG 01 — HARDWARE / ARDUINO + C"`, faces `FACE 1 98`, `FACE 2 101`, `FACE 3 62` (bad), marked `// placeholder readings: confirm with Mac`.
  - mouflon: `order 2, scene "telemetry", kicker "02 · mouflon.dev · full-stack SaaS"`, stat `{ kind: "text", text: "Lots of SQL." }`.
  - hytale-mods: `order 3, scene "island", kicker "03 · Hytale mods"`, the count stat above.

- [ ] **Step 4: Run** `bun test app/src/projects.test.ts`. Expected: PASS.

- [ ] **Step 5: Commit** `feat: add project data module for highlights and timeline`.

---

### Task 2: Scene math (rotor, telemetry, island)

**Files:**
- Create: `app/src/highlights/geometry.ts`
- Test: `app/src/highlights/geometry.test.ts`

**Interfaces:**
- Produces:
  ```ts
  export type Pt = [number, number];
  export function housingPoint(a: number, R: number, e: number, cx: number, cy: number): Pt;   // epitrochoid: cx + e·cos3a + R·cos a, cy + e·sin3a + R·sin a
  export function rotorApexes(phi: number, R: number, e: number, cx: number, cy: number): [Pt, Pt, Pt]; // rotor centre cx+e·cosφ, rotation φ/3, apexes 120° apart
  export function lineYAt(values: number[], step: number, frac: number, x: number): number;  // value of a polyline drawn at x_k = (k - frac)·step, linearly interpolated
  export type IslandCell = { gx: number; gy: number; z: number; top: "water" | "sand" | "grass" | "stone" | "snow"; under: number; v: number };
  export function generateIsland(n: number): { cells: IslandCell[]; peak: IslandCell | null };
  ```

- [ ] **Step 1: Write the failing tests:**
  - For φ in `[0, 0.7, 2, 4.1]`, each apex of `rotorApexes(φ, 100, 15, 0, 0)` lies on the housing: there is an angle `a` with `housingPoint(a, 100, 15, 0, 0)` within `1e-6` of the apex (apex k uses `a = φ/3 + k·2π/3`).
  - `lineYAt([0, 10, 20], 6, 0, 6) === 10`; `lineYAt([0, 10, 20], 6, 0, 9) === 15`; `lineYAt([0, 10, 20], 6, 0.5, 3) === 10` (fractional offset shifts the line left by half a step).
  - `generateIsland(22)` returns the same cells on two calls (deterministic), cells are sorted by `gx + gy` ascending, no cell has `top === "water"` with `z !== 1`, and `peak` is the grass cell with the largest `z`.

- [ ] **Step 2: Run** `bun test app/src/highlights/geometry.test.ts`. Expected: FAIL.

- [ ] **Step 3: Implement** by porting `hash`, `vnoise`, the `ISLAND` builder and the rotor/housing math from the prototype's `<script>` (`drawBlueprint`, `drawIsland`). Constants stay as in the prototype: noise `n = vnoise(i·.16+3.1, j·.16+7.7)·.65 + vnoise(i·.4, j·.4)·.35`, height `round((n·1.25 − d²·1.05)·9)`, tops `≤1 water, 2 sand, ≤5 grass, ≤7 stone, else snow`.

- [ ] **Step 4: Run** the tests. Expected: PASS.

- [ ] **Step 5: Commit** `feat: add rotor, telemetry and island geometry`.

---

### Task 3: Soft snap

**Files:**
- Create: `app/src/highlights/softSnap.ts`
- Test: `app/src/highlights/softSnap.test.ts`

**Interfaces:**
- Produces:
  ```ts
  // tops: getBoundingClientRect().top of [hero, highlight1, highlight2, highlight3]; returns the scroll delta to apply, or null for "don't snap"
  export function chooseSnapTarget(tops: number[], viewportH: number, dir: 1 | -1): number | null;
  export function useSoftSnap(targets: React.RefObject<HTMLElement | null>[]): void;  // client hook
  ```

- [ ] **Step 1: Write the failing tests** (viewport 1000, four targets one screen apart, so `tops = [-s, 1000 - s, 2000 - s, 3000 - s]` for scroll `s`):
  - `s = -50` (above the hero top): `null`.
  - `s = 1250, dir 1` → `750` (snaps to highlight 2, progress 0.25 > 0.2). `s = 1150, dir 1` → `-150` (stays on highlight 1, progress 0.15 < 0.2).
  - `s = 1750, dir -1` → `-750` (back to highlight 1, progress 0.75 < 0.8). `s = 1850, dir -1` → `150`.
  - Past the last (`s = 3300`): `dir 1` → `-300`; `s = 3400, dir 1` → `null`; `s = 3450, dir -1` → `-450`; `s = 3600, dir -1` → `null`.
  - Already aligned (`s = 2001`): `null` (|delta| ≤ 2).

- [ ] **Step 2: Run** `bun test app/src/highlights/softSnap.test.ts`. Expected: FAIL.

- [ ] **Step 3: Implement `chooseSnapTarget`** with the spec's thresholds: commit to the next scene at progress `> 0.2` going down and `> 0.8` going up; past the last scene snap back only if `-top < 0.35·H` (down) or `< 0.5·H` (up); ignore `|delta| ≤ 2`.

- [ ] **Step 4: Implement `useSoftSnap`** by porting the prototype's soft-snap block: track direction from scroll deltas; debounce `70ms` after the last scroll event; ease with `1 − (1 − p)^4` over `min(650, 300 + |d|·0.5)` ms via `requestAnimationFrame` + `scrollTo`; cancel on `wheel`, `touchstart`, `keydown`, `mousedown`; do nothing when `prefers-reduced-motion: reduce` matches.

- [ ] **Step 5: Run** the tests. Expected: PASS.

- [ ] **Step 6: Commit** `feat: add direction-aware soft snap`.

---

### Task 4: Canvas host and the three scene backgrounds

**Files:**
- Create: `app/src/highlights/palette.ts` (hex constants for canvas drawing, mirroring the new tokens)
- Create: `app/src/highlights/SceneCanvas.tsx`
- Create: `app/src/highlights/draw/blueprint.ts`, `draw/telemetry.ts`, `draw/island.ts`
- Create: `app/src/usePrefersReducedMotion.ts`

**Interfaces:**
- Consumes: `housingPoint`, `rotorApexes`, `lineYAt`, `generateIsland` (Task 2).
- Produces:
  ```ts
  export type DrawFn = (ctx: CanvasRenderingContext2D, w: number, h: number, t: number, state: Record<string, unknown>) => void;
  export const drawBlueprint: DrawFn; export const drawTelemetry: DrawFn; export const drawIsland: DrawFn;
  export function SceneCanvas(props: { draw: DrawFn; className?: string }): JSX.Element;
  export function usePrefersReducedMotion(): boolean;
  ```

- [ ] **Step 1: Port the three draw functions** from the prototype (`drawBlueprint`, `drawTelemetry`, `drawIsland`) to the `DrawFn` signature, unchanged in look and speed. Blueprint: keep exactly as prototyped. Telemetry: lines scroll with the fractional offset (`N = 8` frames per data step) and each label dot uses `lineYAt` at `x = w − 70`. Island: dusk gradient, stars, clouds, bobbing island, chest beam and glow, with the prototype's sizes (`s = min(w·.5, h) / (N·1.55)`, centre `w·.7, h·.2` on desktop; `w·.5, h·.06` and `s = w / (N·2.6)` below 768px).

- [ ] **Step 2: Implement `SceneCanvas`.** A full-bleed `<canvas>` (absolute, inset 0). Size the backing store to `clientWidth·dpr × clientHeight·dpr` with `dpr = min(devicePixelRatio, 2)`, and resize with a `ResizeObserver`. Run one `requestAnimationFrame` loop that calls `draw` only while an `IntersectionObserver` reports the canvas on screen. With reduced motion, call `draw` once (`t = 0`) and again on resize, with no loop.

- [ ] **Step 3: Add the tokens** to `app/globals.css` `@theme`: `--color-scene-blueprint: #1b4a86`, `--color-scene-blueprint-ink: #16407a`, `--color-scene-telemetry: #0a1222`, `--color-scene-telemetry-panel: #1c2b4a`, `--color-scene-telemetry-accent: #5eead4`, `--color-scene-dusk: #1b1f45`, `--color-scene-dusk-panel: #161a3a`, `--color-scene-dusk-chip: #2d3170`, `--color-scene-gold: #f5c542`, `--color-scene-gold-shadow: #a07a14`. Mirror the canvas colors in `palette.ts`.

- [ ] **Step 4: Run** `bun run lint` and `bunx tsc --noEmit`. Expected: no errors.

- [ ] **Step 5: Commit** `feat: add scene canvas host and highlight backgrounds`.

- [ ] **Step 6: Verify visually** after Task 5 mounts the scenes. Run `bun run dev`, open `/`, and compare each scene with the prototype side by side at 1440×900 and 390×844. Then check two things. First, with DevTools "Emulate CSS prefers-reduced-motion: reduce", each background is a still frame. Second, rotating the device emulation mid-scene refits the canvas with no stretching.

---

### Task 5: Highlight scenes

**Files:**
- Create: `app/src/highlights/HighlightScene.tsx` (shared layout, reveal, count-up, "Read more")
- Create: `app/src/highlights/scenes.tsx` (per-scene text styling and media frames: taped print, browser window, gold frame)
- Create: `app/src/highlights/HighlightDots.tsx`
- Create: `app/src/highlights/Highlights.tsx` (renders the three scenes from `getHighlights(PROJECTS)` inside `<section id="ProjectSection">`)

**Interfaces:**
- Consumes: `Project`, `getHighlights`, `PROJECTS` (Task 1); `SceneCanvas`, draw fns, `usePrefersReducedMotion` (Task 4); `useInViewOnce` from `app/src/analytics.ts`.
- Produces: `export function Highlights(props: { sceneRefs: React.RefObject<HTMLElement | null>[] }): JSX.Element` (the three refs are passed in for `useSoftSnap`).

- [ ] **Step 1: Implement the scenes** to match the prototype's `.splash`, `.s-ro`, `.s-mo`, `.s-hy` styles and spec §Highlight scenes. Sides alternate text left, right, left; they stack below `md`. Entrance: fade up 24px, staggered 0.1s, 0.8s ease-out, when 30% visible. Media rises in 0.3s later. The count stat counts 0 → 500 over 1.4s with cubic ease-out, and the suffix appears at the end. "Read more" renders only when `links.subPage` exists and fires `entered_sub_page`. Tech tags use `TechTag` with each scene's chip classes. Fire `project_card_viewed` with `{ project_name, placement: "highlight" }`.

- [ ] **Step 2: Implement `HighlightDots`.** Three fixed dots on the right edge. They show only while a scene covers the viewport's midline, the active dot stretches to 26px, and they're hidden below `md`.

- [ ] **Step 3: Run** `bun run lint` and `bunx tsc --noEmit`. Expected: no errors.

- [ ] **Step 4: Commit** `feat: add highlight scenes`.

---

### Task 6: Timeline

**Files:**
- Create: `app/src/timeline/Timeline.tsx`, `app/src/timeline/TimelineCard.tsx`
- Test: `app/src/timeline/TimelineCard.test.tsx`

**Interfaces:**
- Consumes: `PROJECTS`, `groupByYear`, `Project` (Task 1); `ProjectLinks`, `TechTag`, `useInViewOnce`.
- Produces: `export function Timeline(): JSX.Element`; `export function TimelineCard(props: { project: Project; side: "l" | "r" }): JSX.Element`.

- [ ] **Step 1: Write the failing test** (render to static markup with `react-dom/server`'s `renderToStaticMarkup`):
  - Rendering a card for a project with `media` undefined contains `photos coming soon` and no `<img` or `<video`.
  - A video project renders `<video` with `autoplay`, `loop`, `muted` and `playsinline`.
  - A highlight project's date chip text is `Highlight`; a project with `dateLabel` shows it; otherwise the chip shows the year.
  - A project with a tagline renders it in the aside element.

- [ ] **Step 2: Run** `bun test app/src/timeline`. Expected: FAIL.

- [ ] **Step 3: Implement** to match the prototype's `.tl` styles and spec §Timeline. Include:
  - the title and subtitle copy as given in the spec
  - the dot-pattern background
  - the center line, with a scroll-driven fill and a glowing leading point
  - a sticky outlined year number, plus a year pill, for each year group
  - cards alternating sides
  - category nodes (`CAR`, `▶`, `</>`, `HW`) and connectors
  - a category-colored top border on each card
  - 16:9 media that wipes open from the line side
  - a fade and 40px slide entrance, with no rotation, no parallax and no pulse rings
  - a 6px lift and a category outline on hover

  Under the text, each card shows one compact `TechTag` row and the `ProjectLinks` buttons (`location: "card"`). Clicking the card opens `links.subPage` when it exists. Fire `project_card_viewed` with `placement: "timeline"`. Category colors are tokens: `--color-cat-car: #fb923c`, `--color-cat-game: #c084fc`, `--color-cat-software: #60a5fa`, `--color-cat-hardware: #fbbf24`. Below `md`, the line moves to the left edge and every card sits to its right.

- [ ] **Step 4: Run** `bun test app/src/timeline`. Expected: PASS.

- [ ] **Step 5: Commit** `feat: add project timeline`.

---

### Task 7: Wire up the homepage and retire the grid

**Files:**
- Modify: `app/page.tsx` (render `TitleCard`, `HomeAnalytics`, `Highlights`, `Timeline` and `Footer`; remove `ProjectSection` and `ProjectCards`)
- Modify: `app/src/HomeAnalytics.tsx` (`projects_section_viewed` still observes `#ProjectSection`, which is now the first highlight)
- Modify: `app/globals.css` (add `html { scroll-behavior: auto; }` in `@layer base`)
- Delete: `app/src/ProjectPreviewCard.tsx` (once nothing imports it)
- Modify: `DESIGN.md` (add the highlight scenes, the timeline, the soft snap and the new tokens; remove the project-grid and card sections it replaces)

**Interfaces:**
- Consumes: `Highlights` (Task 5), `Timeline` (Task 6), `useSoftSnap` (Task 3).

- [ ] **Step 1: Make `app/page.tsx` a thin composition.** Add a small client wrapper, `app/src/HomeScenes.tsx`. It creates refs for the hero section and the three scenes, calls `useSoftSnap`, and renders `Highlights`. The hero ref attaches to `document.getElementById("TitleCard")`, so `TitleCard` itself is unchanged.

- [ ] **Step 2: Delete `ProjectPreviewCard.tsx`** and confirm that `grep -rn "ProjectPreviewCard" app` returns nothing.

- [ ] **Step 3: Update `DESIGN.md`.**

- [ ] **Step 4: Run** `bun test`, `bun run lint`, `bunx tsc --noEmit` and `bun run build`. Expected: all pass.

- [ ] **Step 5: Verify in the browser** (`bun run dev`, at 1440×900 and 390×844):
  1. The page matches the prototype from the hero through the footer.
  2. Stopping between two scenes snaps to one of them. Scrolling up through the timeline is free until Hytale is more than half on screen.
  3. Space, Page Down and the arrow keys move between scenes without the page jerking back.
  4. The "See my projects" button lands on highlight 1.
  5. Opening `/stratos`, then its back link, lands on highlight 1 and stays there.
  6. With reduced motion emulated, the backgrounds are still, the text is visible immediately and there's no snapping.
  7. The PostHog debug view shows `project_card_viewed` with `placement` set to `highlight` and to `timeline`.

- [ ] **Step 6: Commit** `feat: replace project grid with highlights and timeline`.
