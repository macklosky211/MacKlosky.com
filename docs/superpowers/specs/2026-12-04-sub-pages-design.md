# Sub Pages Redesign: Design

Status: awaiting approval (layout approved in the mockup; copy awaiting Mac's proofread)
Date: 2026-12-04
Replaces: the earlier draft of this file (the plain `ProjectPage` template, already built)
Visual reference: `docs/superpowers/specs/2026-12-04-sub-pages-prototype.html` (approved mockup v3)
Visual rules: `DESIGN.md`

## Intent

The homepage now pulls visitors in with three animated highlight scenes and a timeline. The sub pages, reached by "Read more" and by timeline card titles, still use the older plain template and show the project's GitHub README as one long block.

A visitor (mostly recruiters, but the site is a personal site) should get a high-level overview from a sub page: what the project is, what Mac built, and how it turned out. They should get it in under a minute, without reading paragraphs. Anyone who wants the details can still open them.

## Goals

- Every sub page uses one shared format: same blocks, same order, same type scale and spacing.
- Each page takes its project's look:
  - The three highlights (Rotary, Mouflon.dev, Hytale mods) carry their homepage scene art.
  - The other pages use the site blue tinted with their category color.
- Readable at a glance: short bullets and a few stats, no paragraphs above the fold.
- Nothing is lost: the current long write-ups stay on the page, collapsed.
- Mouflon.dev gets a sub page, and its "Read more" appears on the homepage.
- The homepage Rotary highlight switches to the real readings (54.7 / 53.7 / 58.6), replacing the placeholders.
- Copy sounds like Mac: short, casual, a bit dry.

## Non-goals

- No change to the homepage beyond adding Mouflon's link.
- No new media assets. The pages use the existing images and videos.
- No sub pages for projects that only link out (FLNDR, F.A.M).
- No change to the README files on GitHub.

## Anti-goals

- Inconsistent type: every element uses the type scale below, with no one-off sizes. Mac called the first mockup "low effort" for this.
- Copy that reads as rewritten by someone else. All drafted copy goes through Mac's proofread before it ships.
- Visible seams: the page background is one continuous surface, never a header color that ends where the photo overlaps it.

## Approaches considered

- **A. One plain template.** Every page looks the same, only the content differs.
  - Rejected: clicking "Read more" from a highlight scene would land on a generic page.
- **B. One template, skinned per project.** (Chosen by Mac.)
  - Same blocks everywhere; each page takes its project's colors and header art.
  - Per-page exceptions are block swaps, not new layouts.
- **C. Fully custom pages for the highlights.**
  - Rejected: three one-off pages to maintain, and "same format" would only hold for half the site.

## The template

Top to bottom:

1. **Nav row.** "← Back" on the left; the project's link buttons (Live, GitHub) on the right.
2. **Kicker.**
   - Highlight pages: the scene kicker plus the year, e.g. "DWG 01 — HARDWARE / ARDUINO + C · 2025".
   - Regular pages: a category badge plus the year.
3. **Title** (`h1`).
4. **One-line summary.** One sentence, at most about 25 words.
5. **Tech tags.**
6. **Media**, overlapping the bottom of the header area.
   - Highlight pages use their homepage frame: the taped print on Rotary, the archived browser window on Mouflon, the gold frame on Hytale.
   - Regular pages use a rounded card.
7. **Stat strip.** One to three stats; each is a large value with its label directly underneath. Stats never go inside the blocks.
8. **Three blocks** side by side (stacked on phones): **What I built / How it came out / What I learned**.
   - Each block holds only a heading and two to four bullets.
   - "How it came out" may end with the project's tagline as an italic aside.
9. **Full write-up**, collapsed (`<details>`) with a single rotating arrow. It contains the current markdown write-up.

### Type scale (one scale for every page and element)

| Token | Size | Face | Used for |
|---|---|---|---|
| label | 13px | mono, 600, uppercase, 0.06em tracking | back link, kicker, tags, buttons, block headings, stat labels |
| body | 16px | Outfit 400, line-height 1.55 | bullets, aside, write-up text, write-up summary (700) |
| lead | 19px | Outfit, line-height 1.5 | one-line summary |
| stat | 32px | mono 600 | stat values |
| h1 | 52px desktop / 36px phone | Outfit 800 (Rotary: mono 600 uppercase) | title |

- The full write-up's markdown headings step down from body: `h2` 20px, `h3` 17px, both Outfit 700.
- The scale lives as tokens; nothing on these pages sets a font size outside it.

### Skins

The page owns one continuous background: the header and body are transparent over it.

| Page | Background | Header art | Media frame |
|---|---|---|---|
| Rotary | blueprint grid (`scene-blueprint` tokens) | rotor diagram drawn with the homepage geometry (`housingPoint`, `rotorApexes`), slowly turning | taped print |
| Mouflon.dev | telemetry dark (`scene-telemetry` tokens) | the telemetry line graph, behind the header only | archived browser window |
| Hytale mods | dusk (`scene-dusk` tokens) | the voxel island, behind the header only | gold frame |
| Regular pages | site blue gradient (`surface-page` → `surface-section`) with the faint dot pattern | large faint category glyph (`</>`, `▶`, `⚡`, `CAR`) | rounded card |

- Regular pages show their category color as a 6px stripe down the left edge, a top border on each block, and a tinted category badge.
- Header art on highlight pages reuses the homepage draw functions through `SceneCanvas`. It keeps the existing rules: it pauses offscreen, draws one still frame with reduced motion, and caps DPR at 2. On phones it sits faint behind the text, the same as on the homepage scenes.

### Exceptions (block swaps allowed by the format)

- **Shaders:** the media slot becomes a grid of all 10 videos (2 columns on desktop, 1 on phones), with no stat strip.
- **Mouflon.dev:** has no write-up, so there is no "Full write-up" section. Its place is a short note: "No longer live. Want to see the code? Reach out."
- A page with no stats omits the strip.

### Behavior

- **Back link:** goes back in history when the visitor came from this site, so they return to where they were in the timeline or scenes. Otherwise it goes to `/`. It still fires `back_to_projects_clicked`. *(My call.)*
- **Analytics:** keep the existing sub-page analytics (time on page, scroll depth, media views, link clicks), and add `sub_page_writeup_opened` when the write-up is expanded. *(My call; follows the `DESIGN.md` §10 snake_case rule.)*
- **Mobile:** the blocks and stats stack, tap targets stay at least 44px, and the h1 drops to 36px.
- **Mouflon route:** `/mouflon`. Add `subPage: "/mouflon"` to its project data, which makes its homepage "Read more" and timeline title link appear.

### Data

- Shared facts (name, category, year, tech, links, media, tagline, highlight scene) come from `PROJECTS` in `app/src/projects.tsx`, looked up by id, so nothing is duplicated.
- Each page file holds only its page content: summary, stats, the three bullet lists, the write-up markdown, and any exception.
- The shared component replaces `app/components/project_page.tsx`.

## Draft copy (needs Mac's proofread)

All of this was drafted by Claude from the existing write-ups. Treat every "What I learned" list as a guess: the write-ups never say what Mac learned. Lines marked ❓ need a fact from Mac.

### Rotary Engine Compression Tester
- **Summary:** A homemade compression tester that reads each rotor face separately, so you can tell which face is the problem.
- **Stats:** 54.7 · Face 1 / 53.7 · Face 2 / 58.6 · Face 3 (Mac's real readings; relative, uncalibrated). No face is flagged ❓ unless Mac says one was the problem.
- **What I built:**
  - An Arduino Nano and a 0–200 PSI sensor that screw into the spark plug hole
  - A sampling loop fast enough to catch each face's peak while cranking
  - Results on a tiny screen at the end of the test, so no filming a gauge
  - One button to test again, no power cycling
- **How it came out:**
  - It worked, with readings for each face at the end of every test
  - Readings are relative, not calibrated PSI, which was enough to compare faces
  - *My RX8 was, in fact, not okay...*
- **What I learned:**
  - Getting an airtight seal between the adapter and the fitting was harder than the code
  - How fast you sample matters more than how precise each reading is

### Mouflon.dev
- **Summary:** A telemetry platform for Hytale servers, built with my brother Ben. It collected, stored and graphed server stats.
- **Stats:** 2 · Databases / ~1 month · Live
- **What I built:**
  - A server plugin (basically a game mod) that collected live stats from Hytale servers
  - Postgres for the website side, ClickHouse for fast access to a lot of telemetry
  - Dashboards for players online, TPS and more
- **How it came out:**
  - Live for about a month
  - We couldn't get users, and we ran out of budget
  - *Lots of SQL.*
- **What I learned:**
  - A lot of database tooling
  - Reverse engineering Java applications (Hytale itself)
- **Instead of the write-up:** No longer live. Want to see the code? Reach out.

### Hytale Mod's Collection
- **Summary:** A few Hytale server mods (loot boxes, daily rewards and the library they share), used by 500+ people.
- **Stats:** 500+ · Users / 3 · Mods
- **What I built:**
  - KatsiLib: a shared library that handles JSON config, so the other mods don't repeat it
  - RewardBoxes: loot crates you open with keys, with rewards set by the server
  - DailyLoginRewards: daily rewards with streaks, which can hand out RewardBoxes
- **How it came out:**
  - 500+ users on CurseForge
  - Not maintained anymore, but it still works as a reference
  - *500+ users!*
- **What I learned:**
  - How Hytale's server modding works
  - A shared library early saves a lot of copy-pasting later

### Godot Shader Collection
- **Summary:** A bunch of GLSL shaders for Godot. Everything that looks 3D is actually ray-marched on a flat 2D plane.
- **Stats:** none. The video grid is the exception.
- **What I built:**
  - 10 shaders with tweakable parameters
  - 3D-looking scenes made with ray-marching on 2D planes
  - Fractals, terrain, tunnels and noise effects
- **How it came out:**
  - They look cool, but the parameters are hard to show in a video
  - Want to see one in particular? Reach out
- **What I learned:**
  - Ray-marching, mostly from iquilezles.org
  - The math behind fractals and signed-distance shapes
- **Write-up:** the current text and credits (iquilezles.org, jbaker.graphics).

### Gladiator Arena Browser Game
- **Summary:** A movement-focused arena fighting game for CS325, playable in your browser.
- **Stats:** 1 · Dev (everything but the audio) / 200 MB · itch.io size limit
- **What I built:**
  - Momentum-based movement inspired by Quake and Blade & Sorcery
  - Simple state machines for the player and the NPCs
  - Modular components, so changes stay quick
- **How it came out:**
  - It's playable on itch.io in a browser
  - The textures are low-res on purpose to fit itch.io's 200 MB limit
- **What I learned:**
  - State machines make AI behavior easier to reason about
  - Squeezing a 3D game into a browser download

### Stratos
- **Summary:** A fast arena shooter with Quake-style movement and peer-to-peer multiplayer.
- **Stats:** P2P · Multiplayer / Alpha · On hiatus
- **What I built:**
  - Sliding, vaulting and momentum-based movement
  - Peer-to-peer co-op multiplayer
  - A modular weapon system: new weapons don't need spawner changes
- **How it came out:**
  - A working alpha, with mechanics over polish
  - On hiatus for now
  - *P2P networking included!*
- **What I learned:**
  - Networking fundamentals and keeping movement in sync
  - Keeping data, behavior and spawning separate makes adding things easy

### Fair Role Distributor Discord Bot
- **Summary:** A Discord bot that hands out roles fairly, so the same person doesn't get stuck with the role nobody wants every game.
- **Stats:** 6 · Players per game / 4 · Things it weighs
- **What I built:**
  - React with emojis to say which roles you want
  - A priority queue (a hand-rolled linked list) picks who gets what
  - It weighs how long you've waited and how often you've had each role
  - The poll cleans itself up when it's done
- **How it came out:**
  - Did its job for our group
  - More than 6 people at once will probably break it
  - *There's a full priority system!*
- **What I learned:**
  - "Fair" is a lot harder to define than "random"
  - Working with the discord.js event and reaction APIs

## Constraints

- Next.js 16 App Router, React 19, Tailwind v4. Colors only as tokens (`DESIGN.md`).
- Mobile and Firefox are first-class targets.
- Reduced motion: header art draws one still frame, and nothing animates in.
- Commit to the `homepage-redesign` branch; never push.

## Calls I made (check these while reading)

- The back link goes back in history, or falls back to `/`.
- A new `sub_page_writeup_opened` analytics event.
- Shaders drops the stat strip; Mouflon replaces the write-up with a contact note.
- Shared facts come from `PROJECTS`, so a page can't disagree with the homepage.
- Write-up headings step down to 20px and 17px.

## Left to the builder

- Exact spacing within the `DESIGN.md` scale.
- How the scene draw functions are sized for a header-height canvas (header only, not the full page).
- Markdown component overrides for the write-up.

## Verification

- `bun test`, `bun x tsc --noEmit`, `bun run lint` (only the existing MediaSkeleton errors allowed), `bun run build`.
- Screenshots of every sub page at 1440×900 and 390×844, and with reduced motion. Compare them with the prototype.
- Check every element's computed font size against the type scale.
