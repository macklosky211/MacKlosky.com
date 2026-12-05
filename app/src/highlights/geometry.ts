export type Pt = [number, number];

/** Point on the Wankel housing (epitrochoid) at angle a. */
export function housingPoint(a: number, R: number, e: number, cx: number, cy: number): Pt {
  return [cx + e * Math.cos(3 * a) + R * Math.cos(a), cy + e * Math.sin(3 * a) + R * Math.sin(a)];
}

/** Rotor apexes for eccentric-shaft angle phi: rotor centre orbits by e, rotor turns at phi / 3. */
export function rotorApexes(phi: number, R: number, e: number, cx: number, cy: number): [Pt, Pt, Pt] {
  const rx = cx + e * Math.cos(phi), ry = cy + e * Math.sin(phi), th = phi / 3;
  const apex = (k: number): Pt => [rx + R * Math.cos(th + (k * 2 * Math.PI) / 3), ry + R * Math.sin(th + (k * 2 * Math.PI) / 3)];
  return [apex(0), apex(1), apex(2)];
}

/** Value of a polyline whose sample k is drawn at x = (k - frac) * step, interpolated at x. */
export function lineYAt(values: number[], step: number, frac: number, x: number): number {
  const u = x / step + frac;
  const k = Math.max(0, Math.min(values.length - 2, Math.floor(u)));
  return values[k] + (values[k + 1] - values[k]) * (u - k);
}

export function hash(x: number, y: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5;
  return s - Math.floor(s);
}

function vnoise(x: number, y: number): number {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

export type IslandCell = { gx: number; gy: number; z: number; top: "water" | "sand" | "grass" | "stone" | "snow"; under: number; v: number };

/** Floating voxel island on an n×n grid, sorted back to front for painter's-order drawing. */
export function generateIsland(n: number): { cells: IslandCell[]; peak: IslandCell | null } {
  const cells: IslandCell[] = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const gx = i - n / 2 + 0.5, gy = j - n / 2 + 0.5, d = Math.hypot(gx, gy) / (n / 2);
    const noise = vnoise(i * 0.16 + 3.1, j * 0.16 + 7.7) * 0.65 + vnoise(i * 0.4, j * 0.4) * 0.35;
    const hgt = Math.round((noise * 1.25 - d * d * 1.05) * 9);
    if (hgt < 1 || d > 1) continue;
    const top: IslandCell["top"] = hgt <= 1 ? "water" : hgt === 2 ? "sand" : hgt <= 5 ? "grass" : hgt <= 7 ? "stone" : "snow";
    cells.push({ gx, gy, z: top === "water" ? 1 : hgt, top, under: Math.round((1 - d) * 7 + hash(i, j) * 2), v: hash(j, i) * 0.08 });
  }
  cells.sort((a, b) => a.gx + a.gy - (b.gx + b.gy));
  let peak: IslandCell | null = null;
  for (const c of cells) if (c.top === "grass" && (!peak || c.z > peak.z)) peak = c;
  return { cells, peak };
}
