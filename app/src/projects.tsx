import type { ReactNode } from "react";
import { PreviewCardLink } from "./PreviewCardLink";
import {
  type Technology,
  C_CARD, JAVA_CARD, GDSCRIPT_CARD, JAVASCRIPT_CARD, GLSL_CARD, POSTGRES_CARD, CLICKHOUSE_CARD, B13_CARD,
  BLENDER_CARD, ADOBE_SUBSTANCE_CARD, ASEPRITE_CARD, LORE_CARD, GIT_CARD, ARDUINO_CARD, DISCORD_CARD,
  HYTALE_CARD, GODOT_CARD,
} from "./technologies";

export type Category = "software" | "game" | "hardware" | "car";
export type Media = { kind: "image" | "video"; src: string };
export type HighlightStat =
  | { kind: "count"; to: number; suffix: string; label: string }
  | { kind: "text"; text: string }
  | { kind: "faces"; faces: { label: string; value: string; bad?: boolean }[] };
export type Highlight = { order: 1 | 2 | 3; scene: "blueprint" | "telemetry" | "island"; kicker: string; stat: HighlightStat };
export type Project = {
  id: string;
  name: string;
  category: Category;
  /** "YYYY" or "YYYY-MM" */
  date: string;
  /** Chip text on the timeline card, e.g. "GMTK Jam · 4 days" */
  dateLabel?: string;
  description: ReactNode;
  tagline?: string;
  media?: Media;
  technologies: Technology[];
  /** subPage is absolute, e.g. "/stratos" */
  links: { live?: string; github?: string; subPage?: string };
  highlight?: Highlight;
};

const ABARR = <PreviewCardLink href="https://github.com/Abarr27" target="_blank">@Abarr27</PreviewCardLink>;

export const PROJECTS: Project[] = [
  {
    id: "flndr",
    name: "FLNDR: Floundering about",
    category: "game",
    date: "2026", // placeholder year: confirm with Mac
    dateLabel: "Game jam",
    media: { kind: "image", src: "/images/flounder_thumbnail.png" },
    technologies: [GODOT_CARD, ASEPRITE_CARD, GDSCRIPT_CARD, LORE_CARD],
    links: { live: "https://hollowhunts.itch.io/floundering-about" },
    description: (
      <span>
        A very basic game created for the The Very Serious Juniper Dev Game Jam.
        Created with my friend {ABARR}
      </span>
    ),
  },
  {
    id: "shaders",
    name: "Godot Shader Collection",
    category: "software",
    date: "2026", // placeholder year: confirm with Mac
    media: { kind: "video", src: "/images/shaders/noisy_grid.mp4" },
    technologies: [GODOT_CARD, GLSL_CARD, GIT_CARD],
    links: { subPage: "/shaders" },
    description: "A collection of custom shaders written in GLSL for Godot, exploring various visual effects and rendering techniques.",
  },
  {
    id: "rotary",
    name: "Rotary Engine Compression Tester",
    category: "hardware",
    date: "2025", // placeholder year: confirm with Mac
    media: { kind: "image", src: "/images/RotaryCompressionTester_thumbnail.png" },
    technologies: [ARDUINO_CARD, C_CARD, B13_CARD, GIT_CARD],
    links: { github: "https://github.com/macklosky211/rotary-compression-tester", subPage: "/rotary_project" },
    description: "A hardware and software tool used to measure compression across individual chambers in a rotary engine for diagnostics and engine health analysis.",
    tagline: "My RX8 was, in fact, not okay...",
    highlight: {
      order: 1,
      scene: "blueprint",
      kicker: "DWG 01 — HARDWARE / ARDUINO + C",
      // Mac's readings: under 60 PSI is basically a non-working rotary, so every face is bad.
      stat: { kind: "faces", faces: [{ label: "FACE 1", value: "54.7", bad: true }, { label: "FACE 2", value: "53.7", bad: true }, { label: "FACE 3", value: "58.6", bad: true }] },
    },
  },
  {
    id: "mouflon",
    name: "Mouflon.dev",
    category: "software",
    date: "2025", // placeholder year: confirm with Mac
    media: { kind: "image", src: "/images/Mouflon_thumbnail.png" },
    technologies: [HYTALE_CARD, JAVA_CARD, POSTGRES_CARD, CLICKHOUSE_CARD, GIT_CARD],
    links: { subPage: "/mouflon" },
    description: (
      <span>
        A full-stack SaaS platform built to collect, store, and visualize telemetry
        data from Hytale servers, designed with scalability and heavy database usage in mind.
        Created with my brother: <PreviewCardLink href="https://benklosky.com" target="_blank">@BenKlosky.com</PreviewCardLink>
        <br />
        NOTE: this project is no longer live.
        <br />
        If you wish to view the source code please reach out to me directly.
      </span>
    ),
    tagline: "Lots of SQL.",
    highlight: { order: 2, scene: "telemetry", kicker: "02 · mouflon.dev · full-stack SaaS", stat: { kind: "text", text: "Lots of SQL." } },
  },
  {
    id: "arena",
    name: "Gladiator Arena Browser Game",
    category: "game",
    date: "2025", // placeholder year: confirm with Mac
    dateLabel: "School project",
    media: { kind: "image", src: "/images/gladiator_arena_thumbnail.png" },
    technologies: [GODOT_CARD, GDSCRIPT_CARD, BLENDER_CARD, ADOBE_SUBSTANCE_CARD, GIT_CARD],
    links: { live: "https://hollowhunts.itch.io/cs-325-project", github: "https://github.com/macklosky211/cs-325-project", subPage: "/arena_game" },
    description: "A browser-based arena fighting game focused on momentum-driven movement and combo-based combat, created as part of a school project.",
  },
  {
    id: "hytale-mods",
    name: "Hytale Mod's Collection",
    category: "software",
    date: "2025", // placeholder year: confirm with Mac
    media: { kind: "image", src: "/images/hytale_mods_thumbnail.png" },
    technologies: [HYTALE_CARD, JAVA_CARD, GIT_CARD],
    links: { live: "https://www.curseforge.com/members/katsi/projects", github: "https://github.com/macklosky211/HytaleModsCollection", subPage: "/hytale_mods" },
    description: "A collection of Hytale mods developed to extend gameplay systems and improve server customization. Features projects such as daily login rewards, and loot boxes.",
    tagline: "500+ users!",
    highlight: { order: 3, scene: "island", kicker: "03 · Hytale mods", stat: { kind: "count", to: 500, suffix: "+", label: "users!" } },
  },
  {
    id: "fam",
    name: "GMTK Game Jam - F.A.M",
    category: "game",
    date: "2024", // placeholder year: confirm with Mac
    dateLabel: "GMTK Jam · 4 days",
    media: { kind: "image", src: "/images/FAM_thumbnail.png" },
    technologies: [GODOT_CARD, GDSCRIPT_CARD, BLENDER_CARD, ADOBE_SUBSTANCE_CARD, GIT_CARD],
    links: { live: "https://hollowhunts.itch.io/forced-action-manipulator" },
    description: (
      <span>
        A puzzle game built in four days for the GMTK Game Jam.
        Created with my friend {ABARR}
      </span>
    ),
    tagline: "I'm sorry about the 'music' I created...",
  },
  {
    id: "stratos",
    name: "Stratos",
    category: "game",
    date: "2024", // placeholder year: confirm with Mac
    media: { kind: "image", src: "/images/Stratos_thumbnail.png" },
    technologies: [GODOT_CARD, GDSCRIPT_CARD, BLENDER_CARD, GIT_CARD],
    links: { github: "https://github.com/macklosky211/Stratos", subPage: "/stratos" },
    description: "A movement-based arena shooter featuring peer-to-peer multiplayer, built to explore fast traversal mechanics and networking fundamentals.",
    tagline: "P2P networking included!",
  },
  {
    id: "discord-bot",
    name: "Fair Role Distributor Discord Bot",
    category: "software",
    date: "2024", // placeholder year: confirm with Mac
    media: { kind: "image", src: "/images/Fair_Role_Distro_thumbnail.png" },
    technologies: [DISCORD_CARD, JAVASCRIPT_CARD, GIT_CARD],
    links: { github: "https://github.com/macklosky211/Fair-Role-Distributor-Discord-Bot", subPage: "/discord_bot" },
    description: "A Discord bot that fairly distributes roles using a time based priority system.",
    tagline: "There's a full priority system!",
  },
];

/** The project with this id; throws for an unknown id so a typo fails loudly. */
export function getProject(id: string): Project {
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) throw new Error(`Unknown project: ${id}`);
  return project;
}

export function getHighlights(projects: Project[]): Project[] {
  return projects.filter((p) => p.highlight).sort((a, b) => a.highlight!.order - b.highlight!.order);
}

export function groupByYear(projects: Project[]): { year: number; projects: Project[] }[] {
  const groups = new Map<number, Project[]>();
  for (const p of projects) {
    const year = Number(p.date.slice(0, 4));
    groups.set(year, [...(groups.get(year) ?? []), p]);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => b - a)
    .map(([year, list]) => ({ year, projects: [...list].sort((a, b) => b.date.localeCompare(a.date)) }));
}
