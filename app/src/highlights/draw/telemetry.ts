import { TELEMETRY as C } from "../palette";
import { lineYAt } from "../geometry";
import { type DrawFn, monoFont } from "./types";

const STEP_PX = 6;          // horizontal distance between samples
const STEPS_PER_SEC = 7.5;  // one new sample every 8 frames at 60fps, as approved

type Series = (typeof C.series)[number];
const nextValue = (sr: Series, last: number) =>
  Math.max(sr.base - sr.amp * 2, Math.min(sr.base + sr.amp * 2, last + (Math.random() - 0.5) * sr.amp + (sr.base - last) * 0.05));

function seed(sr: Series, length: number): number[] {
  const out = [sr.base];
  while (out.length < length) out.push(nextValue(sr, out[out.length - 1]));
  return out;
}

/** Slow-scrolling dashboard graphs; each label dot sits exactly on its line. */
export const drawTelemetry: DrawFn = (ctx, w, h, t, state) => {
  const length = Math.ceil(w / STEP_PX) + 2;
  let values = state.values as number[][] | undefined;
  if (!values || values[0].length !== length) values = state.values = C.series.map((sr) => seed(sr, length));

  const pos = t * STEPS_PER_SEC, stepIndex = Math.floor(pos), frac = pos - stepIndex;
  const advance = Math.min(length, stepIndex - ((state.step as number | undefined) ?? stepIndex));
  state.step = stepIndex;
  for (let n = 0; n < advance; n++) values.forEach((arr, i) => { arr.push(nextValue(C.series[i], arr[arr.length - 1])); arr.shift(); });

  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = C.grid; ctx.lineWidth = 1;
  const off = (t * 15) % 60;
  for (let x = -off; x < w; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
  for (let y = 0; y < h; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

  ctx.font = monoFont(state, 11);
  values.forEach((arr, i) => {
    const sr = C.series[i];
    ctx.beginPath();
    arr.forEach((v, k) => { const x = (k - frac) * STEP_PX, y = v * h; if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
    ctx.strokeStyle = sr.col + "55"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fillStyle = sr.col + "08"; ctx.fill();
    const dx = w - 70, ly = lineYAt(arr, STEP_PX, frac, dx) * h;
    ctx.fillStyle = sr.col; ctx.beginPath(); ctx.arc(dx, ly, 3, 0, 7); ctx.fill();
    ctx.fillStyle = sr.col + "aa"; ctx.textAlign = "right"; ctx.fillText(sr.name, dx - 8, ly - 8); ctx.textAlign = "left";
  });
};
