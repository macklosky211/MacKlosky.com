import { BLUEPRINT as C } from "../palette";
import { housingPoint, rotorApexes } from "../geometry";
import { type DrawFn, isNarrow, monoFont } from "./types";

/** Blueprint grid with a Wankel rotor turning inside its epitrochoid housing. */
export const drawBlueprint: DrawFn = (ctx, w, h, t, state) => {
  ctx.lineWidth = 1;
  // state.overlay: drawn over a page that already has the blueprint grid (sub page header), so no background.
  if (state.overlay) ctx.clearRect(0, 0, w, h);
  else {
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 20) { ctx.strokeStyle = x % 100 ? C.gridMinor : C.gridMajor; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y < h; y += 20) { ctx.strokeStyle = y % 100 ? C.gridMinor : C.gridMajor; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
  }

  // On phones the text fills the scene, so the rotor sits large and faint behind it, without callouts.
  const narrow = isNarrow(w, state), cx = narrow ? w * 0.5 : w * 0.7, cy = narrow ? h * 0.5 : h * 0.38;
  const R = Math.min(w, h) * (narrow ? 0.36 : 0.24), e = R * 0.15;
  ctx.save();
  if (narrow) ctx.globalAlpha = 0.3;

  ctx.strokeStyle = C.housing; ctx.lineWidth = 2; ctx.beginPath();
  for (let a = 0; a <= Math.PI * 2 + 0.01; a += 0.02) {
    const [x, y] = housingPoint(a, R + 6, e, cx, cy);
    if (a) ctx.lineTo(x, y); else ctx.moveTo(x, y);
  }
  ctx.stroke();

  ctx.setLineDash([6, 6]); ctx.strokeStyle = C.centerLine; ctx.lineWidth = 1; ctx.beginPath();
  ctx.moveTo(cx - R * 1.5, cy); ctx.lineTo(cx + R * 1.5, cy); ctx.moveTo(cx, cy - R * 1.4); ctx.lineTo(cx, cy + R * 1.4); ctx.stroke();
  ctx.setLineDash([]);

  const phi = t * 0.9, rx = cx + e * Math.cos(phi), ry = cy + e * Math.sin(phi);
  const ap = rotorApexes(phi, R, e, cx, cy);
  ctx.beginPath(); ctx.moveTo(ap[0][0], ap[0][1]);
  for (let k = 0; k < 3; k++) {
    const A = ap[k], B = ap[(k + 1) % 3], mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2;
    ctx.quadraticCurveTo(mx + (mx - rx) * 0.32, my + (my - ry) * 0.32, B[0], B[1]);
  }
  ctx.fillStyle = C.rotorFill; ctx.fill(); ctx.strokeStyle = C.rotor; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.arc(rx, ry, R * 0.28, 0, 7); ctx.strokeStyle = C.hub; ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, R * 0.12, 0, 7); ctx.stroke();

  if (narrow) { ctx.restore(); return; }
  ctx.font = monoFont(state, 11);
  ap.forEach(([x, y], k) => {
    ctx.fillStyle = C.apex; ctx.fillRect(x - 3, y - 3, 6, 6);
    ctx.fillStyle = C.label; ctx.fillText(`APEX ${k + 1}`, x + 8, y - 6);
  });

  ctx.strokeStyle = C.dimension; ctx.fillStyle = C.label; ctx.lineWidth = 1;
  const top = cy - R - e - 30;
  ctx.beginPath(); ctx.moveTo(cx - R - e, top); ctx.lineTo(cx + R + e, top); ctx.stroke();
  ctx.fillText("13B RENESIS HOUSING — NOT TO SCALE", cx - R - e, top - 8);
  ctx.fillText(`e = ${e | 0}px`, cx + R * 0.55, cy + R * 1.25);
  ctx.restore();
};
