import { DUSK as C } from "../palette";
import { generateIsland, hash } from "../geometry";
import { type DrawFn, isNarrow } from "./types";

const N = 22;
const ISLAND = generateIsland(N);

function shade(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgb(${((n >> 16) * k) | 0},${(((n >> 8) & 255) * k) | 0},${((n & 255) * k) | 0})`;
}

/** One isometric block column: top rhombus at (X, Y), sides dropping `depth` px. */
function column(ctx: CanvasRenderingContext2D, X: number, Y: number, s: number, depth: number, top: string, side: string, lit: number) {
  ctx.fillStyle = shade(side, 0.78 * lit);
  ctx.beginPath(); ctx.moveTo(X - s, Y + s / 2); ctx.lineTo(X, Y + s); ctx.lineTo(X, Y + s + depth); ctx.lineTo(X - s, Y + s / 2 + depth); ctx.fill();
  ctx.fillStyle = shade(side, 0.56 * lit);
  ctx.beginPath(); ctx.moveTo(X, Y + s); ctx.lineTo(X + s, Y + s / 2); ctx.lineTo(X + s, Y + s / 2 + depth); ctx.lineTo(X, Y + s + depth); ctx.fill();
  ctx.fillStyle = shade(top, lit);
  ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X + s, Y + s / 2); ctx.lineTo(X, Y + s); ctx.lineTo(X - s, Y + s / 2); ctx.fill();
}

/** Floating voxel island at dusk with a loot chest and a soft gold beam. */
export const drawIsland: DrawFn = (ctx, w, h, t, state) => {
  const narrow = isNarrow(w, state);
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, C.sky[0]); sky.addColorStop(0.6, C.sky[1]); sky.addColorStop(1, C.sky[2]);
  ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);

  for (let k = 0; k < 70; k++) {
    ctx.fillStyle = `rgba(255,255,255,${0.25 + 0.25 * Math.sin(t * 0.5 + k)})`;
    ctx.fillRect(hash(k, 1) * w, hash(1, k) * h * 0.7, 2, 2);
  }
  ctx.fillStyle = C.cloud;
  for (let k = 0; k < 4; k++) {
    const x = ((hash(k, 9) * w + t * (6 + k * 2)) % (w + 400)) - 200, y = h * (0.15 + k * 0.17);
    ctx.beginPath(); ctx.ellipse(x, y, 180 + k * 40, 26, 0, 0, 7); ctx.fill();
  }

  const s = narrow ? w / (N * 2.6) : Math.min(w * 0.5, h) / (N * 1.55);
  const cx = narrow ? w * 0.5 : w * 0.7, cy = (narrow ? h * 0.06 : h * 0.2) + Math.sin(t * 0.6) * 6;
  const at = (gx: number, gy: number, z: number) => [cx + (gx - gy) * s, cy + ((gx + gy) * s) / 2 - z * s * 0.5 + 4 * s] as const;

  for (const cell of ISLAND.cells) {
    const [X, Y] = at(cell.gx, cell.gy, cell.z), [top, side] = C.blocks[cell.top], lit = 1 - cell.v;
    column(ctx, X, Y, s, (cell.z + cell.under) * s * 0.5, top, C.rock, lit);
    column(ctx, X, Y, s, s * 0.5, top, side, lit);
  }

  const p = ISLAND.peak;
  if (!p) return;
  const [X, Y0] = at(p.gx, p.gy, p.z), Y = Y0 - s * 0.35, a = 0.22 + 0.08 * Math.sin(t * 1.2);
  const beam = ctx.createLinearGradient(0, Y - h * 0.45, 0, Y);
  beam.addColorStop(0, `rgba(${C.beam},0)`); beam.addColorStop(1, `rgba(${C.beam},${a * 2})`);
  ctx.fillStyle = beam; ctx.fillRect(X - s * 0.35, Y - h * 0.45, s * 0.7, h * 0.45 + s * 0.5);
  const glow = ctx.createRadialGradient(X, Y + s * 0.4, 0, X, Y + s * 0.4, s * 3);
  glow.addColorStop(0, `rgba(${C.beam},${a * 1.6})`); glow.addColorStop(1, `rgba(${C.beam},0)`);
  ctx.fillStyle = glow; ctx.fillRect(X - s * 3, Y - s * 2.6, s * 6, s * 6);
  column(ctx, X, Y, s * 0.55, s * 0.45, C.chestTop, C.chestSide, 1);
  ctx.fillStyle = C.gold; ctx.fillRect(X - s * 0.55, Y + s * 0.5, s * 1.1, 2);
  for (let k = 0; k < 6; k++) {
    const ph = (t * 0.25 + k / 6) % 1;
    ctx.fillStyle = `rgba(${C.spark},${(1 - ph) * 0.8})`;
    ctx.fillRect(X + Math.sin(k * 2.3 + t) * s * 0.4, Y - ph * h * 0.3, 3, 3);
  }
};
