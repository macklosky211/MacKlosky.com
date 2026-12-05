import type { Category } from "./projects";

/** Icon shown for each category: timeline nodes and the sub page watermark. */
export const CATEGORY_GLYPH: Record<Category, string> = { car: "CAR", game: "▶", software: "</>", hardware: "\u26ED\uFE0E" }; // \u26ED gear without hub; FE0E asks for the plain glyph, not a color emoji
export const CATEGORY_LABEL: Record<Category, string> = { car: "Car", game: "Game", software: "Software", hardware: "Hardware" };
