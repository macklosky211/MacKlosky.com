import type { Category } from "./projects";

/** Icon shown for each category: timeline nodes and the sub page watermark. */
export const CATEGORY_GLYPH: Record<Category, string> = { car: "CAR", game: "▶", software: "</>", hardware: "\u26A1" };
export const CATEGORY_LABEL: Record<Category, string> = { car: "Car", game: "Game", software: "Software", hardware: "Hardware" };
