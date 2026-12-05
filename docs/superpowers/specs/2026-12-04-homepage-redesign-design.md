# Homepage Redesign: Design

Status: approved 2026-12-04
Date: 2026-12-04
Prototype: `docs/superpowers/specs/2026-12-04-homepage-redesign-prototype.html` (open it in a browser; it is the visual reference for everything below)
Related: sub pages get their own design. See `2026-12-04-sub-pages-design.md` (to be revisited separately).

## Intent

People open the site, scroll once, glance at the project grid and leave. The work is not the problem; the presentation is. Nine equal cards in creation order (which nothing on the page explains) put a self-described "very basic" game jam entry first and bury the strongest work: 500+ mod users, a hardware tool built for a real engine, a full-stack SaaS.

Most visitors are recruiters and people reviewing the resume, but this is a personal site, not a portfolio. It should read as Mac: someone who builds and fixes things, software and otherwise (a clutch job belongs here as much as a shader).

## Goals

- Stop the glance-and-leave. Lead with the three strongest projects as full-screen, animated "highlight" scenes that each feel like their own world.
- Make the rest of the work browsable as a clear, newest-first timeline that explains its own order (years, dates).
- Make room for non-software projects (cars, hardware, anything) with a category system.
- Keep motion lively but calm: it should feel crafted, not busy.
- Keep measuring: PostHog should tell us whether visitors now reach and open projects.

## Non-goals

- No change to the hero. It is a business card on purpose: scanning the QR code on a phone shows name, role, contact links and resume on one screen.
- No change to the footer.
- No new media capture. Projects are old and have little footage; the design must look good with the existing thumbnails.
- Sub pages are out of scope here (separate design).

## Anti-goals (a failure even if it works)

- Reads as an AI-generated template: blurred-image backgrounds with dark gradient overlays, generic kicker text, stock layouts.
- Newspaper-plain: rows of text and small images.
- Too much motion: swinging cards, parallax, pulsing rings, fast backgrounds all at once.
- Rewording Mac's own copy. Use the existing descriptions and taglines ("Lots of SQL.", "500+ users!", "My RX8 was, in fact, not okay...") as written.
- Snapping that fights the visitor or traps them.

## Constraints

- Next.js 16 App Router, React 19, Tailwind v4, PostHog. `motion` is already a dependency.
- `DESIGN.md` rule: all colors live in the `@theme` block of `app/globals.css`. New scene colors must be added there as tokens.
- Fonts already loaded in `app/layout.tsx`: Outfit (`--font-large`), Inter (`--font-para`), IBM Plex Mono (`--font-mono`). No new fonts (a pixel font was tried and rejected as unreadable).
- Mobile matters (QR-code visitors). Highlights must stack and stay readable on phones.

## Approaches considered

1. **Single dated timeline:** everything in one newest-first list. Clear ordering, but recruiters scroll past car work to find code.
2. **Separate sections** (Software & Games / Garage & Other): tidy, but reads as a portfolio rather than a personal site.
3. **Highlights + timeline (chosen):** a few standout projects first, then everything newest first. Fixes "best work buried" and "order unexplained" together and lets non-software work in without making recruiters dig.

Within approach 3, the first static mockups (card grid, list, vertical timeline) were rejected as plain. Mac asked for "splash screen" highlights and an animated timeline; the prototype went through nine iterations to the approved version.

## Page structure

1. **Hero** (`TitleCard`): unchanged.
2. **Highlights**: three full-viewport scenes, in this order:
   1. Rotary Compression Tester
   2. Mouflon.dev
   3. Hytale Mods Collection
3. **Timeline**: "Everything else I've made", newest first, all projects including the highlights.
4. **Footer**: unchanged.

The old "Projects" heading and the `ProjectPreviewCard` grid are removed from the homepage.

## Highlight scenes

Shared layout: two columns (text block + framed media), alternating sides (text left, right, left). On narrow screens, a single column with the media below the text. Each scene is `100vh` (use `100dvh` where available).

Shared text block, in order: kicker (number + category), title, description (Mac's text), a stat or tagline, tech tags, a "Read more" link.

Shared entrance animation (once, when 30% of the scene is visible): text items fade up 24px in sequence (~0.1s stagger, 0.8s ease-out); the media rises in 0.3s later. The "500+" stat counts up from 0 over ~1.4s.

A right-edge progress indicator (three dots; the active one stretches) shows only while a scene is on screen. Hidden on mobile.

Each scene has its own background, drawn on a `<canvas>` in code (not an image):

### 01 Rotary Compression Tester: blueprint (approved; keep exactly as prototyped)

- Blueprint-blue field with a minor/major grid.
- An animated Wankel rotor turning inside an epitrochoid housing, drawn in white line art, with apex labels, center lines and dimension callouts ("13B RENESIS HOUSING — NOT TO SCALE").
- Type: IBM Plex Mono, uppercase title. Kicker "DWG 01 — HARDWARE / ARDUINO + C".
- Stat: per-face compression readings, with the bad face flagged in a warm red. **Values in the prototype are placeholders.**
- Tags: solid white chips with blue text.
- "Read more": solid white button, blue text, hard offset shadow (it must stand out from the blueprint).
- Media: the thumbnail as a taped-on photo print, slightly rotated, captioned.

### 02 Mouflon.dev: live telemetry dashboard

- Dark navy field with a faint grid that drifts slowly.
- Four slow-scrolling graph lines (`players_online`, `tps`, `chunk_loads/s`, `events/s`) in teal, sky, violet and pink. Each line has a dot and label that must sit exactly on the line (interpolate the line's y at the dot's x; scroll continuously with a fractional offset, never in jumps).
- Kicker in mono with a slow blinking "live" dot.
- Description: Mac's original text. Stat slot shows Mac's tagline "Lots of SQL.".
- Tags: Java, Postgres, ClickHouse, Hytale, as high-contrast chips (white text on solid navy, teal border).
- Media: the thumbnail inside a browser-window frame titled `mouflon.dev/dashboard`, with an "archived" chip (the project is no longer live; this turns that into part of the story).

### 03 Hytale Mods Collection: floating voxel island at dusk

- Dusk sky gradient (deep navy to violet), faint twinkling stars, a few slow translucent clouds.
- An isometric floating island of blocks generated from noise: water, sand, grass, stone and snow tops, with rocky underside hanging below. It bobs gently.
- A loot chest on the highest grass block, with a soft gold light beam, a glow and a few rising sparks (ties to the loot box mod).
- Text in a navy panel with a thin gold border. Type is Outfit throughout (no pixel font).
- Stat: "500+" counting up, with "users!" beside it, in gold.
- Tags: white text on solid indigo. "Read more": gold button with navy text.
- Media: screenshot in a navy frame with a gold edge, placed below the island on desktop.

## Timeline

- Section title "Everything else I've made", subtitle "Newest first. Software, games, cars, whatever I was into that month."
- Background: the site's section blue with a subtle dot pattern.
- A central vertical line that fills as you scroll, with a gradient through the category colors and a soft glowing point at the fill's leading edge. On mobile the line moves to the left edge and all cards sit to its right.
- Entries grouped by year. Each year has a small pill on the line and a huge outlined year number that stays pinned behind the cards (`position: sticky`) while that year scrolls past.
- Entries alternate left/right of the line. Each has a round node on the line showing its category (`CAR`, `▶`, `</>`, `HW`), a short connector to its card, and the card.
- Card: category-colored top border; media always visible (16:9; videos autoplay muted, as shaders do today); a date chip on the media; category badge; title; Mac's description; the project's tagline as an italic aside when it has one.
- Projects without media get a striped "photos coming soon" panel.
- Category colors: Car orange, Game purple, Software blue, Hardware amber.
- Motion (calm, as approved): cards fade and slide in 40px from their side; the media wipes open from the line side; the node scales in; the connector draws. Hover lifts the card 6px and adds a category-colored outline; the image zooms slightly. No rotation, no parallax, no pulse rings.

## Scrolling

Native browser scroll-snap is not used. Instead, a "soft snap":

- Scrolling is completely free while the visitor is scrolling.
- ~70ms after scrolling stops, if the viewport is between the top of the hero and the last highlight, ease onto a scene (quartic ease-out, 300–650ms depending on distance).
- Direction-aware: scrolling down, 20% into the next scene commits to it; scrolling up, the same in reverse.
- Below the last highlight: scrolling down, snap back to it only if within 35% of a screen; scrolling up from the timeline, snap only once more than half of the last highlight is visible. Otherwise the timeline scrolls freely.
- Any wheel, touch, key or mouse-down cancels a snap in progress.
- `html` must use `scroll-behavior: auto` (smooth scrolling breaks the per-frame easing).

## Behavior details

- Canvases only animate while their scene is on screen, and scale to device pixel ratio (cap at 2 for phones).
- `prefers-reduced-motion`: draw each background once (a still frame), skip entrance animations and count-ups, and disable the soft snap.
- All links keep the existing focus rings and tap-target sizes from `DESIGN.md`.

## Analytics

Keep the existing events (`home_scroll_depth`, `projects_section_viewed`, `project_card_viewed`, `entered_sub_page`, `project_link_clicked`, `github_link_clicked`, `tech_link_clicked`). Fire `project_card_viewed` for both highlights and timeline cards with a `placement` property (`highlight` or `timeline`), so before/after can be compared. `projects_section_viewed` fires when the first highlight is half visible.

## Data

Move the project list out of `app/page.tsx` into one data file. Each project has: name, category, date (year at minimum), description, optional tagline, media (image or video), tech list, links (live, GitHub, sub page), and an optional highlight config (order, stat). Both the highlights and the timeline read from it.

## Content Mac must supply

- Real dates (at least the year) for every project. Done: Mac set the years, 2026-12-05.
- Real compression readings for the rotary highlight. Done: 54.7 / 53.7 / 58.6, all faces bad.
- The clutch replacement entry: deferred until Mac has collected its date, description and photos. The `car` category is ready for it.

## Calls made during write-up (check these)

- **Highlights also appear in the timeline**, so the timeline is a complete record. Their date chip reads "Highlight".
- **Timeline cards keep the Live and GitHub links** from today's cards, as small buttons under the text. Clicking the card itself opens the sub page when there is one, as it does now.
- **Timeline cards keep the tech tags**, as one compact row under the title, still linking out with `tech_link_clicked`.
- **"Read more" on a highlight opens that project's sub page.** Rotary and Hytale have one. Mouflon gets a new sub page (decided below).
- **Highlight scene colors become `@theme` tokens** (blueprint, telemetry, dusk), per the `DESIGN.md` rule.

## Decided

- **Mouflon gets a sub page.** It has none today and the project is archived. Its "Read more" links to a new Mouflon sub page, which the sub pages design adds. Until that page exists, the link is hidden.

## Left to the builder

- Component breakdown and file layout.
- Whether to use the `motion` library or plain CSS transitions with IntersectionObserver (the prototype uses the latter).
- Exact canvas code structure, as long as the result matches the prototype.
- Updating `DESIGN.md` to describe the highlight scenes, timeline and new tokens.
