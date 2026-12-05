/** Draws one frame of a scene background. `state` persists between frames; `state.mono` holds the mono font family. */
export type DrawFn = (ctx: CanvasRenderingContext2D, w: number, h: number, t: number, state: Record<string, unknown>) => void;

export const NARROW = 768;

/** Matches the stacked layout in highlights.module.css: narrow screens, or short ones (landscape phones). */
export const isCompact = (w: number) => w < NARROW || (typeof window !== "undefined" && window.innerHeight <= 600);
export const monoFont = (state: Record<string, unknown>, px: number) => `${px}px ${(state.mono as string) || "monospace"}`;
