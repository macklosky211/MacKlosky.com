# MacKlosky.com — Design System

Derived from the front page (`app/page.tsx`, `app/src/TitleCard.tsx`, `app/src/highlights/`, `app/src/timeline/`, `app/src/Footer.tsx`) and the global theme (`app/globals.css`, `app/layout.tsx`). Stack: Next.js App Router, Tailwind CSS v4, PostHog analytics.

---

## 1. Principles

- **Light, pastel, calm base.** Pale blue surfaces carry the page. Deep indigo text sits on them.
- **One accent.** Pastel violet is the only interactive highlight color. It marks hover, focus and "action" states.
- **Big, bold, centered display type.** Hero and section titles are oversized and centered. Body text is left-aligned inside cards.
- **Playful motion, used sparingly.** Hover scale, letter-by-letter reveals and the name scrambler add personality. Motion always has a clear cause (hover, click, scroll).
- **Everything is a link or a card.** Cards, social icons and footer items all change color or scale on hover.

---

## 2. Color

**Single source:** every color value lives in the `@theme` block at the top of `app/globals.css`. Components use the tokens. Tech tag colors reach the code as `var(--color-tag-*)` through `app/src/technologies.ts`. To retheme the site, change that block and nothing else.

The palette is pastel: a mid dusty-blue page, rose project cards, and pastel tags. The page is a mid tone (not near-white) so the white social icons stay visible without a backing.

### 2.1 Core palette (tokens in `globals.css`)

| Role | Token | Hex | Usage |
|---|---|---|---|
| Page background | `surface-page` | `#7a98bb` | `html` background |
| Section background | `surface-section` | `#9cb6d4` | Timeline background, hero gradient end, footer gradient |
| Media panel | `surface-media` | `#6a87a9` | Image and video placeholder, tag fallback |
| Card gradient start | `surface-card` | `#f0d8e6` | Card `bg-linear-to-br` from (soft rose) |
| Card gradient end | `surface-card-end` | `#ebd5e4` | Card `bg-linear-to-br` to |
| Card shadow | `shadow-card` | `#33415f` | Card hard offset shadow |
| Heading text (on cards and sections) | `ink-strong` | `#1c2540` | Card titles, section heading, footer, button text |
| Body text (on cards and sections) | `ink-body` | `#2a3456` | Card descriptions, detail text |
| Muted text (on cards) | `ink-muted` | `#3b3e62` | Card subtext |
| Hero text (on page background) | `hero-text` | `#ffffff` | Hero name, role, social icons, scroll cue |
| Hero muted text | `hero-muted` | `#e6f4f2` | Hero role, resume border |
| Lines | `line` | `#9a6f8e` | Button and tag borders, card-border utility |
| Soft lines | `line-soft` | `#c9a6bf` | Footer rule |
| **Accent fill** | `accent` | `#cbc4f2` | Link buttons, resume hover border |
| Accent hover fill | `accent-hover` | `#ddd8f8` | Button hover background |
| **Accent text** | `accent-text` | `#2b2660` | Hover text on cards and sections |
| Focus ring | `accent-ring` | `#3d3290` | `ring-2` on focus and card hover |

Use these tokens only. Do not add raw hex values in components.

Hero text and hover: the hero sits on the mid-tone page, where a color hover would be unreadable. Hero links use `hover:underline` instead of a color change.

Display text has no text shadow. Hierarchy comes from size and weight only.

### 2.1b Highlight scene and category tokens

Highlight scenes use their own `--color-scene-*` tokens (blueprint, telemetry, dusk, gold); canvas code mirrors them in `app/src/highlights/palette.ts`. Timeline categories use `--color-cat-car` (orange), `--color-cat-game` (purple), `--color-cat-software` (blue) and `--color-cat-hardware` (amber).

### 2.2 Technology tag colors

Tags are colored by category. Text is always `ink-strong`.

| Category | Token | Hex | Example |
|---|---|---|---|
| Languages | `tag-languages` | `#cfe0f7` | C, Java, GDScript, JavaScript, GLSL |
| Databases | `tag-databases` | `#c6e9f0` | Postgres, Clickhouse |
| Hardware | `tag-hardware` | `#f7d6bd` | 13B Renesis |
| Creative tools | `tag-tools` | `#e0d4f7` | Blender, Substance Painter, Aseprite |
| Version control | `tag-vcs` | `#fbeec0` | Git, Lore |
| Platforms / libraries | `tag-platforms` | `#f2dccf` | Godot, Hytale, Arduino, Discord.js |

Rule: a new technology reuses the color of its category. Do not invent a new color.

Every tag links to the technology's most relevant page (`url` in `app/src/technologies.ts`). Tags render through `app/src/TechTag.tsx`, which opens the link in a new tab (`rel="noopener noreferrer"`), stops the click from also opening a card's sub page, and fires `tech_link_clicked`.

---

## 3. Typography

### 3.1 Font families

| Role | Font | CSS variable | Notes |
|---|---|---|---|
| Display / headings / names | **Outfit** (400–800) | `--font-large` | All `h1`–`h6`, card titles, hero name, section titles |
| Body / UI text | **Inter** (100–700) | `--font-para` | Default `html` font |
| Fallback / code | **IBM Plex Mono** (100–700) | `--font-mono` | Fallback only in the `html` stack |

`html` font stack: `var(--font-para), var(--font-mono), var(--font-large), sans-serif`.
Headings override this with `var(--font-large), sans-serif`.

### 3.2 Type scale (as used on the front page)

| Element | Size (Tailwind) | Weight | Example |
|---|---|---|---|
| Hero name | `text-6xl` (`max-sm:text-4xl`) | bold (700) | "Samuel Mac Klosky" |
| Hero role | `text-4xl` (`max-sm:text-2xl`) | medium (500), `ink-muted` | "Software Engineer" |
| Hero social row | `text-5xl` (`max-sm:text-sm`) | — | Icon row |
| Hero resume button | `text-2xl` | — | "RESUME" |
| Hero scroll cue | `text-xl uppercase` | — | "See my projects" |
| Section title | `text-6xl` (`max-sm:text-4xl`) | bold | "Projects" |
| Card title | `text-2xl` | bold | Project name |
| Card description | `text-lg` `leading-relaxed` | regular | Project summary |
| Card subtext | `text-base` `leading-relaxed` | regular | "Lots of SQL." |
| Tech tag | `text-xs` | bold | GDScript |
| Card buttons | `text-base` `leading-7` | semibold | Live / Github |
| Footer links | `text-3xl` | regular | Email, Back to Top |
| Footer name | `text-6xl` (`max-sm:text-4xl`) | bold | Samuel Mac Klosky |

Base `h1`–`h6` sizes (`globals.css`): 36 / 30 / 24 / 20 / 18 / 16 px. Components override these with Tailwind classes.

### 3.3 Text effects

- No text shadow anywhere. Display text relies on size and weight.
- Links in body copy: `italic hover:underline`, color `ink-body`.
- Footer links: `underline`, changing to purple on hover.

---

## 4. Layout and spacing

- **Homepage order:** hero → three highlight scenes (§6.5) → timeline (§6.6) → footer.
- **Highlight scenes:** each `100dvh`, two columns (text + framed media), max width 1200px, stacked below `md` (and allowed to grow past one screen there).
- **Timeline:** centered line in a 1080px track; cards alternate sides at 50% width; below `md` the line moves to the left edge and every card sits to its right.
- **Hero:** full viewport (`h-screen`), content centered vertically and horizontally. The scroll cue is absolutely positioned at `bottom-10`.
- **Spacing scale in use:** `gap-2` (tags and buttons), `gap-3` (scroll cue), `space-x-5` (social row), `mb-3` / `mb-4` / `mb-16` between title, tags and text.
- **Breakpoints:** `sm` (640px), `md` (768px), `lg` (1024px), and `max-sm:` overrides for mobile. On mobile, icon-only social links, smaller type and stacked footer.

---

## 5. Surfaces and elevation

### 5.1 Timeline cards

- `timeline-card` background (`#dbe5f1`, a light tint of the page blue, softer than white), `14px` radius, a 5px top border in the project's category color, soft navy drop shadow.
- Text: title `ink-strong`, description `ink-body` (in-text links are `ink-strong` here), tagline italic and muted.
- Media is always visible at 16:9; projects without media show a striped "photos coming soon" panel.

### 5.2 Section and footer surfaces

- Timeline: section blue gradient with a faint white dot pattern.
- Footer: continues the timeline seamlessly: the same faint dot pattern over a gradient from `surface-page` (the timeline's bottom color) down to `surface-media`.

### 5.3 Borders

- Tags and buttons: `border border-line`.
- Resume button: `border-2 border-ink-muted`.
- Scroll cue: `border-2 border-ink-strong`.

---

## 6. Components

### 6.1 Hero (`TitleCard`)

Structure, top to bottom:
1. Name: "Samuel [Mac] Klosky". The middle word is a click target (see §8.2).
2. Role: "Software Engineer".
3. Social row: LinkedIn, email, GitHub. Each is an icon with a label that expands on hover (see §7.2).
4. RESUME button: outlined, uppercase-free, border turns purple on hover.
5. Scroll cue at the bottom: "SEE MY PROJECTS" (uppercase) with an animated mouse-wheel icon.

Rules:
- The hero always fills the viewport.
- Content is centered at every size. Left-aligned hero was tried and rejected.
- The role sits one step below the name and softer in color, so the name is the only strong focal point.
- Icons are 1em tall and wide on desktop, 3em on mobile.

### 6.2 Section header

- The timeline's title ("Everything else I've made") is the only section header on the homepage: centered, white, `clamp(44px, 6vw, 84px)`, with a one-line subtitle.

### 6.3 Project data (`app/src/projects.tsx`)

Every homepage project lives in one list. Both the highlights and the timeline read from it. Each project has a category (`software`, `game`, `hardware`, `car`), a date (`YYYY` or `YYYY-MM`), Mac's own description and optional tagline (never reworded), optional media, technologies, links (live, GitHub, absolute sub page path) and an optional `highlight` (order, scene, kicker, stat).

#### Card link buttons (`ProjectLinks`)

- Two buttons side by side, `flex-1`, `w-2/5`, `py-2 px-3`, `rounded-md`, `font-semibold`.
- Default: `bg-accent`, text `ink-strong`, border `line`.
- Hover: `bg-accent-hover`, `hover:scale-105`.
- Active: `scale-95`.
- Label "Live Project" hides "Project" on mobile.
- Clicks stop propagation so the card does not also navigate.

#### In-text links (`PreviewCardLink`)

- `italic`, `ink-body`, underline on hover.
- Opens in a new tab. Clicks stop propagation.

### 6.5 Highlight scenes (`app/src/highlights/`)

Three full-screen scenes, in this order: Rotary tester (blueprint), Mouflon.dev (telemetry dashboard), Hytale mods (dusk voxel island). Each has its own canvas background drawn in code (`draw/*.ts`, run by `SceneCanvas`), its own type and chip skin (`highlights.module.css`) and its own media frame (taped print, archived browser window, gold frame).

- Text order: kicker, title, description, stat or tagline, tech tags (`TechTag` with a `skin`), "Read more" (only when the project has a sub page).
- Entrance once 30% is visible: text fades up 24px with a 0.1s stagger; media rises in 0.3s later; a count stat counts up over 1.4s.
- Right-edge progress dots appear only while a scene covers the viewport's midline (hidden below `md`).
- Canvases cap device pixel ratio at 2 and only draw while on screen.
- Avoid: blurred-image backgrounds with dark gradients, pixel fonts, fast or busy motion. These were tried and rejected.

### 6.6 Timeline (`app/src/timeline/`)

- Newest first, grouped by year. Each year has a pill on the line and a huge outlined year that stays pinned behind its cards.
- A line fills as you scroll, led by a soft glowing point. Each stretch of the line takes the category color of the card beside it, blending between neighbouring cards (`lineColors.ts`); the line is revealed with `clip-path`, never stretched, so colors stay next to their cards. The glow takes the color of the last card it passed.
- Each card has a category node on the line (`CAR`, `▶`, `</>`, `HW`) and a short connector.
- Motion: cards fade and slide 40px in from their side, media wipes open from the line, hover lifts 6px with a category outline. No rotation, parallax or pulse rings.
- The card title links to the sub page; clicking the card does too. Live/GitHub buttons (`ProjectLinks`) and tech tags stay on the card.

### 6.4 Footer

Three columns on desktop, stacked on mobile:
- Left: email, `underline`, `text-3xl`.
- Center: name, `text-5xl`, bold, slightly rotated (`-rotate-z-1`), straightens on hover.
- Right: "Back to Top", `underline`, `text-3xl`.

All three change to purple on hover and scale up slightly.

---

## 7. Iconography and imagery

### 7.1 Icons

- Social icons are white SVG/PNG assets (`InBug-White.png`, `mail_icon.svg`, `GitHub_Invertocat_White.svg`). They cannot be recolored, so they stay white and must sit on the mid-tone page background (`surface-page`). Do not place them on a light surface such as the pink cards.
- Icon size: `1em` on desktop, `3em` on mobile, matched to the text size next to it.

### 7.2 Label reveal pattern

Social links hide their text label (`max-w-0`) and expand it on hover (`group-hover:max-w-xs`). Each letter is a `<span>` with a staggered `delay-*` class, so the label appears one letter at a time. Reuse this pattern for any icon-plus-label link.

### 7.3 Project imagery

- Thumbnails: `/images/*_thumbnail.png`, shown in the `h-56` media area with `object-cover`.
- Videos: `.mp4` only (GIFs were removed in favor of MP4). Autoplay, loop, muted, `playsInline`.
- Image hover: `hover:scale-105` inside the card.

---

## 8. Motion and interaction

### 8.1 Timing

| Use | Duration |
|---|---|
| Hover color / border | `duration-300` |
| Card scale and ring | `duration-300` |
| Media fade-in | `duration-700` |
| Hero intro (`shift-in`) | 2s ease-in-out |
| Scroll cue bounce | Tailwind `animate-bounce` |
| Letter reveal stagger | 10ms steps (`delay-50` … `delay-250`) |

### 8.2 Easter eggs and reveals

- **Name scrambler:** clicking "Mac" in the hero scrambles the letters with random characters, then resolves back to "Mac" over 50 steps at 30ms. Keep this behavior.
- **Hover-expanding labels** on social icons (§7.2).
- **Hero intro:** the title block drifts down 15px and fades in over 2s.

### 8.3 Hover and press rules

- Interactive text: `hover:text-accent`.
- Clickable images and icons: `hover:scale-110` (icons), `hover:scale-105` (buttons and footer items).
- Press feedback: `active:scale-95` on buttons, `active:scale-105` on icons.

### 8.4 Scrolling

- `html` uses `scroll-behavior: auto`. Do not set it to `smooth`: the homepage soft snap animates `scrollTo` per frame.
- Hero scroll cue and footer "Back to Top" use `scrollIntoView({ behavior: "smooth" })` on `ProjectSection` and `TitleCard` IDs. `#ProjectSection` wraps the highlights. Sub page back links go back in history (or home), §15.
- **Soft snap** (`useSoftSnap`): scrolling is free; ~70ms after it stops, between the hero and the last highlight, the page eases onto a scene (direction-aware: 20% into the next scene commits to it). Past the last highlight it snaps back only within 35% of a screen going down, or once more than half of it is visible going up. Any wheel, touch, key or click cancels it. Off with reduced motion. Off on touch devices (phones and tablets), where it fought flicks and momentum on some phones: those use the browser's own `scroll-snap-type: y proximity` instead (globals.css), with snap points on the hero, each highlight and the top of the timeline. On a touchscreen laptop, finger scrolling is never snapped; the next wheel or trackpad scroll turns the script snap back on. Mouse wheels that scroll in clicks (`isNotchedWheel`) get a gentler version: it waits 450ms, never pulls back against the scroll, and only finishes a move that is more than half a screen done.

---

## 9. Loading states

Media uses a shared skeleton pattern (`MediaSkeleton.tsx`):
- Placeholder: `absolute inset-0 animate-pulse bg-ink-muted0/40`.
- Minimum visible time: 800ms, so the skeleton never flashes.
- Media fades in with `transition-opacity duration-700` once loaded.
- The skeleton sits in a `relative` parent with the same aspect ratio as the media.

---

## 10. Analytics

PostHog events are fired on user actions. Every new interactive element should follow this pattern:

| Event | Fired by |
|---|---|
| `entered_sub_page` | Highlight "Read more" or timeline card click (with project name, `placement`) |
| `project_link_clicked` | Live Project button |
| `github_link_clicked` | Github button |
| `preview_card_link_clicked` | In-text link |
| `tech_link_clicked` | Technology tag link (with technology name and URL) |
| `social_link_clicked` | Hero and footer social/email links (with platform) |
| `resume_downloaded` | Resume button |
| `scroll_to_projects_clicked` | Hero scroll cue |
| `scroll_to_top_clicked` | Footer Back to Top |
| `name_scrambler_clicked` | Name scrambler |
| `back_to_projects_clicked` | Sub page back link (with project name) |
| `project_card_viewed` | A highlight or timeline card first becomes half visible (with project name, `placement`: `highlight` or `timeline`) |
| `sub_page_viewed` | A sub page loads, from a card or a direct visit (with project name) |
| `sub_page_time_spent` | Leaving a sub page or hiding the tab (with project name, `seconds`) |
| `sub_page_scroll_depth` | Sub page scroll reaches 25/50/75/100% (with project name, `depth_percent`) |
| `sub_page_writeup_opened` | A sub page's "Full write-up" is first expanded (with project name) |
| `sub_page_media_viewed` | A screenshot or video first becomes half visible (with project name, `media_index`, `media_src`, `media_kind`) |
| `home_scroll_depth` | Homepage scroll reaches 25/50/75/100% (`depth_percent`) |
| `projects_section_viewed` | The first highlight first becomes half visible on the homepage |

Link events (`project_link_clicked`, `github_link_clicked`) also carry `location`: `card` on the homepage, `sub_page` on a sub page.

Use these to see what people look at and what holds their interest: card views vs. clicks show what gets skipped, and `sub_page_time_spent` with scroll depth and media views shows how far people read.

Event names are `snake_case`. Pass context as the second argument object.

---

## 11. Accessibility

- Images use descriptive `alt` text (project name, or "LinkedIn Icon", etc.).
- Skeletons are `aria-hidden`.
- Videos are muted and `playsInline`. Do not add audio.
- Links that open a new tab use `target="_blank" rel="noopener noreferrer"`. The `PreviewCardLink` component currently omits `rel`. Add it when touching that component.
- Focus states currently rely on hover styles. Add a visible `focus-visible` ring to all links and buttons.

---

## 12. Mobile and cross-browser compatibility

Mobile and Firefox are first-class targets. Every component must work in both, not just in desktop Chrome.

### 12.1 Test matrix

| Target | Minimum check |
|---|---|
| Firefox desktop (latest stable, Windows) | Full front page, all hover states, video autoplay, hero animation |
| Firefox Android (latest stable) | Hero height, card tap behavior, video, scroll |
| iOS Safari (latest, iPhone) | Hero height with the toolbar, video autoplay, tap targets |
| Chrome Android | Same as Firefox Android; use as the baseline when a Firefox bug appears |
| Viewports | 360px, 390px, 768px, 1024px, 1440px wide |

Use Firefox's responsive design mode and a real phone for final checks. Emulators miss toolbar and touch behavior.

### 12.2 Mobile rules

- **No hover-only information.** Hover is a bonus, not a requirement. Touch devices have no hover, and tapped elements can stay in a hover state. Never hide a link or label behind hover alone. The social labels are already hidden on `max-sm`, which is correct, since the icon stays visible.
- **Tap targets at least 44×44 px.** Card buttons (`py-2`, about 36 px tall) and the name scrambler span are below this. Increase padding on mobile (`max-sm:py-3`) and enlarge the scrambler's hit area.
- **Viewport height.** The hero uses `h-screen` (`100vh`). On mobile, `100vh` is taller than the visible area when the browser toolbar is shown, which pushes the RESUME button and scroll cue off screen. Use `h-dvh` (or `min-h-dvh` with a `100svh` fallback) instead.
- **Video autoplay.** Keep `muted`, `playsInline` and `autoPlay` on every video. iOS Low Power Mode and some Android battery savers still block autoplay. Add a `poster` image so the card never shows a blank panel.
- **Tap on cards.** A card with `sub_page_url` navigates on tap. Make sure the `active:scale-95` state is visible on touch, and confirm a tap on a card does not also trigger its Live or Github button.
- **Horizontal overflow.** The hard card shadow (`10px 10px`) and hover scales can push content past the viewport. `body` has `overflow-x: hidden`, which hides the problem instead of fixing it. Check each card at 360px wide for clipped content.
- **Type scale.** `text-7xl` "Projects" and `text-6xl` hero name must step down under `max-sm`. Verify that long names (e.g. "Rotary Engine Compression Tester") wrap cleanly at 360px.
- **Smooth scroll on iOS.** `scrollIntoView({ behavior: "smooth" })` requires iOS 15.4+. Older iOS jumps instantly, which is acceptable as a fallback.

### 12.3 Firefox rules

- **Individual transform properties.** Tailwind v4 emits `scale-*`, `rotate-z-*` and `rotate-x-*` using the CSS `scale`, `rotate` and `translate` properties. Firefox supports these (since v72), so the footer rotation and card scaling work. Do not write raw `transform:` values that mix with these classes, since the two can override each other.
- **Scroll-driven animations.** Firefox does not support `animation-timeline`. The repo handles this in `app/src/ScrollPolyfill.tsx`, which loads `scroll-timeline-polyfill` when `CSS.supports("animation-timeline: scroll()")` is false. Any new scroll-linked effect must go through the polyfill path and be tested in Firefox. `TitleCard` uses the class `scroll-dramatic-grow-out`, but no CSS rule for it exists in `globals.css` or the component, so it currently does nothing. Either define it or delete it. *Resolved: deleted.*
- **Modern color functions.** Opacity modifiers such as `bg-line-soft` compile to `color-mix()`, and Tailwind's defaults use `oklch()`. Both are supported in Firefox 113+. Test on older ESR builds if any users run them.
- **Video formats.** Keep all videos as H.264 MP4. Firefox plays it on all platforms. Do not add WebM-only sources.
- **Scrollbar and font rendering.** Firefox renders Outfit and Inter with slightly different weights than Chrome. Check that bold names do not look thinner than the rest of the page.
- **Link and focus behavior.** Firefox shows focus rings differently from Chrome. Use `focus-visible:` styles (see §11) so keyboard focus is visible in every browser.
- **Image sizing.** `next/image` with `fill` needs a sized parent. The card media area (`h-56`) provides this. Keep it when editing cards.

### 12.4 Shared rules

- Use only features supported in the last two versions of Chrome, Firefox, Safari (iOS and macOS) and Chrome Android. Check [caniuse.com](https://caniuse.com) before adding a new CSS or JS feature.
- Feature-detect with `CSS.supports()` when a feature is needed and has a fallback. Do not check browser names.
- A visual bug that appears in only one browser is a bug. Fix it or add a documented fallback.

---

## 13. Known inconsistencies

These differ from the principles above. Fix them when next touching the related file.

1. **Three display sizes for section-level titles.** Hero name `text-6xl`, section title `text-7xl`, footer name `text-5xl`. Pick one display scale and use it consistently. *Resolved: all display titles use `text-6xl` (`max-sm:text-4xl`).*
2. **Footer links are `h2` elements with `underline`.** The in-text links are italic, not underlined. Choose one link style for text links. *Resolved: footer links are `<p>` elements with underline (§6.4); in-text links stay italic (§6.3).*
3. **Hover scale varies.** Cards use `scale-110`, buttons `scale-105`, icons `scale-110`, footer items `scale-105`. Consider a single hover scale per element type. *Resolved: each element type has one scale; the footer name now scales on hover.*
4. **`rel` missing on `PreviewCardLink`.** Add `rel="noopener noreferrer"` (see §11). *Resolved.*
5. **Mixed CSS variable syntax.** `font-(--font-large)` in `TitleCard` and `font-[--font-large]` in `ProjectPreviewCard`. Both work, but standardize on one. *Resolved: `font-(--font-large)`.*
6. **Card hover uses a purple ring, but card buttons use purple fill.** Both are valid accent uses. Keep them, but document them as the two accent patterns.
7. **Console memory logging.** `ProjectSection` logs `process.memoryUsage()` on every render. This is a debugging leftover, not a design item. Remove it before shipping. *Resolved: removed.*

---

## 14. Checklist for new pages and components

- [ ] Colors come from the theme tokens in §2. No raw hex except tag colors in §2.2.
- [ ] Headings use Outfit (`--font-large`). Body uses Inter (`--font-para`).
- [ ] Text on blue backgrounds uses `ink-strong` (headings) or `ink-body` (body).
- [ ] Interactive elements change to `accent` on hover.
- [ ] Hover and press transitions use `duration-300` and the scale values in §8.3.
- [ ] Cards use the gradient, rounded corners and offset shadow from §5.1.
- [ ] Images and videos show a skeleton until loaded (§9).
- [ ] Mobile layout is checked at 360px, 390px, 768px and 1024px (§12).
- [ ] No information is hidden behind hover only; tap targets are at least 44×44 px (§12.2).
- [ ] Tested in Firefox desktop and Firefox Android (§12.1, §12.3).
- [ ] Any scroll-linked effect runs through the scroll polyfill path (§12.3).
- [ ] User actions fire a PostHog event (§10).
- [ ] New tech tags use an existing category color (§2.2).
- [ ] Sub pages are `<ProjectPage id>` (§15) with copy in `SUB_PAGES`; every element uses the sub page type scale.

---

## 15. Sub pages

Every project sub page is one line, `<ProjectPage id="…" />` (`app/src/subpage/ProjectPage.tsx`). Shared facts (name, category, year, tech, links, media, tagline, highlight scene) come from `PROJECTS`; the page copy comes from `SUB_PAGES` in `app/src/subpage/content.tsx`. Styles live in `app/src/subpage/subpage.module.css`. Approved mockup: `docs/superpowers/specs/2026-12-04-sub-pages-prototype.html`.

Order, top to bottom (the same on every page):
1. **Nav:** "← Back" on the left, the project's Live/GitHub buttons on the right (`project_link_clicked` / `github_link_clicked`, `location: "sub_page"`). Back goes back in history when the visitor came from this site, otherwise to `/` (`backTarget`), and fires `back_to_projects_clicked`.
2. **Kicker:** the highlight kicker plus year, or a category badge plus year.
3. **Title** (`h1`).
4. **Summary:** one sentence, at most 25 words.
5. **Tech tags** (`TechTag` with the page's skin).
6. **Media**, overlapping the bottom of the header. Highlights use their homepage frame; other pages a rounded card. Square images (`mediaFit: "square"`) show 1:1, at most 420px wide.
7. **Stats strip:** up to 3 stats, value over label. Stats never go inside a block. A `bad` stat shows ⚠ in the bad color.
8. **Three blocks:** What I built / How it came out / What I learned. Each is a heading plus 2–4 bullets. "How it came out" ends with the project's tagline as an italic aside.
9. **Full write-up**, collapsed (`<details>`, one rotating ▸). Opening it fires `sub_page_writeup_opened`. A page without a write-up shows its `note` instead.

Type scale (tokens `--text-sub-*`); no other font sizes on these pages:

| Token | Size | Used for |
|---|---|---|
| label | 13px mono 600, uppercase, 0.06em | back link, kicker, tags, buttons, block headings, stat labels, frame captions |
| body | 16px Outfit, 1.55 | bullets, aside, note, write-up |
| lead | 19px | summary |
| stat | 32px mono 600 | stat values |
| h1 | 52px (36px under 768px) | title |

Write-up markdown headings are 20px (`h2`) and 17px (`h3`). The decorative category glyph (180px / 120px, `aria-hidden`) is the only exception.

Skins: the page owns one continuous background; header and body are transparent over it.

| Page | Background | Header art |
|---|---|---|
| Rotary | blueprint color plus a CSS grid matching the canvas grid (20px / 100px) | rotor drawn over the grid (`overlay`), right half of the header |
| Mouflon.dev | telemetry dark | telemetry graph, full width, masked out at the bottom |
| Hytale mods | dusk | voxel island, right of the header, masked on the left and bottom |
| Others | `sub-page-top` → `surface-page` → `surface-section` with the dot pattern | faint category glyph; 6px category stripe on the left; block top borders in the category color |

Exceptions are block swaps only: Shaders replaces the media with a 10-video grid and has no stats; Mouflon has a note instead of a write-up.

Copy rules: drafted copy is proofread by Mac before it ships; taglines are never reworded.
