# Sub Pages Redesign: Design

Status: draft, awaiting approval
Date: 2026-12-04
Source of truth for visual rules: `DESIGN.md`

## Intent

The six project sub pages (`app/shaders`, `app/rotary_project`, `app/discord_bot`, `app/stratos`, `app/hytale_mods`, `app/arena_game`) look and behave inconsistently. Five use a shared `SubPage` component that shows a raw GitHub README beside a thumbnail. Shaders is a one-off. Several READMEs contain typos and broken markdown copied from the source repos. Nothing in `DESIGN.md` defines what a sub page is.

Goal: every sub page follows one designed template that matches the front-page cards, so each project page reads as a finished piece of the site.

## Goals

- One page template used by all six sub pages.
- Each page has the same structure, spacing, type, and media treatment.
- Content is readable: no typos, no broken markdown, no fixed-height panels that trap scrolling.
- The template follows `DESIGN.md` (tokens, type scale, skeletons, tap targets, focus rings, PostHog events).
- `DESIGN.md` gains a section that defines sub pages, so future pages follow the same rules.

## Non-goals

- No changes to the front page or to `ProjectPreviewCard`.
- No new projects, and no removal of existing ones.
- No changes to the source repos or the README files on GitHub.
- No git commit. Changes stay in the working tree for review.

## Constraints

- Next.js App Router, Tailwind v4, PostHog. Mobile and Firefox are first-class targets (`DESIGN.md` §12).
- Media is existing `/public/images` thumbnails and `.mp4` files. No new assets are required.
- Sub pages are client-side navigations from cards using `router.push` (`ProjectPreviewCard`).

## Approach (chosen)

**Designed project page.** Each sub page is data plus a shared layout component. The component renders:

1. Back link ("← Projects") to `/#ProjectSection`.
2. Title (`h1`, Outfit, `text-6xl` / `max-sm:text-4xl`, bold, `text-shadow-lg`).
3. Summary line (`text-lg`, `text-primary-white-200`, `leading-relaxed`).
4. Tech tags, colored by category (`DESIGN.md` §2.2).
5. Link row: Live Project and/or Github, reusing `ProjectLinks`.
6. Media grid: `SkeletonImage` / `SkeletonVideo`, 1 column below `md`, 2 at `md` and up, gap `gap-4`.
7. Details: the project write-up, rendered as markdown in one prose container below the media.

Rejected alternative: keep the README view and only clean up the shared component. It keeps the repo-dump feel and leaves the inconsistency in the content.

## Design

### Shared component: `app/components/project_page.tsx`

```
ProjectPage({
  title: string;
  summary: string;
  technologies?: Technology[];
  links?: { project_link?: string; github_link?: string };
  media?: { kind: "image" | "video"; src: string; alt: string }[];
  details?: string;          // markdown
})
```

- Replaces `SubPage` and `readme_preview.tsx`. Both are deleted once no page imports them.
- `details` renders through `ReactMarkdown` with `PreviewCardLink` for links, as now.
- Details container: `bg-primary-blue-500`, `border-3 border-primary-blue-900`, `rounded-xl`, `p-6`, `prose prose-invert`. Prose text uses `primary-white-200`.
- No `h-dvh`, no `overflow-y-auto` panels. The page scrolls normally.
- Page wrapper: `max-w-7xl mx-auto px-4 py-16`, background inherits the `html` blue.

### Shared technology data

Move the `*_CARD` constants out of `app/page.tsx` into `app/src/technologies.ts`. Both the front page and the sub pages import them, so tag colors come from one place. Front-page output does not change.

### Per-page content

Each page file becomes data only:

- `title`, `summary`, `technologies`, `links`, `media`, `details`.
- Summary text is drawn from the front-page card description for that project.
- `details` is the README text, with typos and broken markdown fixed. Content is not otherwise rewritten.

### Shaders page

- Summary: the front-page card description.
- Details: the current paragraph, with the credits as a list. `<br />` tags are removed.
- Media: the ten existing `.mp4` files, 2-column grid on `md` and up.

### Motion, focus, and accessibility

- Cards and links use `DESIGN.md` §8.3 scales and `duration-300`.
- Links and the back link get a `focus-visible` ring (`primary-purple-500`).
- Images keep descriptive `alt` text. Skeletons stay `aria-hidden`.
- Tap targets are at least 44 px tall on mobile (`ProjectLinks` already uses `py-2`, so increase to `max-sm:py-3`).

### Analytics

- Link clicks reuse the existing `project_link_clicked` and `github_link_clicked` events.
- The back link fires a new `back_to_projects_clicked` event, following the `snake_case` rule in `DESIGN.md` §10.

### `DESIGN.md` changes

- Add §15 "Sub pages": template structure, spacing, media rules, and content rules above.
- Add a checklist item: new sub pages use `ProjectPage` and shared technology constants.
- Mark the `SubPage` and `readme_preview` references as removed where they appear.

## My calls (not confirmed by you)

- Back link text is "← Projects" and it points to `/#ProjectSection`.
- The details section sits below the media, not beside it.
- Summaries reuse the front-page card descriptions word for word. Any change to wording needs your approval.
- Technology constants move to `app/src/technologies.ts`.
- Verification: `npm run build` must pass, and each page is checked at 360, 390, 768, and 1024 px with the `run` skill.

## What's left to the builder

- Exact spacing values within the `DESIGN.md` scale.
- Markdown component overrides for headings and lists inside the details block.
- Whether `SkeletonImage` gets a `fill` variant for the grid, or uses its existing `aspect-video` wrapper.

## Approval

Waiting on the user's approval of this document. Nothing is built until it is approved.
