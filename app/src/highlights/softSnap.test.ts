import { describe, expect, test } from "bun:test";
import { chooseSnapTarget, createSoftSnap, isNotchedWheel, type SceneRect } from "./softSnap";

// Viewport 1000px; hero + three highlights, each one screen tall, stacked.
const H = 1000;
const rects = (s: number, heights = [1000, 1000, 1000, 1000]): SceneRect[] => {
  let y = 0;
  return heights.map((h) => { const r = { top: y - s, height: h }; y += h; return r; });
};
const tops = (s: number) => rects(s);

describe("chooseSnapTarget (one-screen scenes)", () => {
  test("above the hero top: no snap", () => expect(chooseSnapTarget(tops(-50), H, 1)).toBeNull());
  test("scrolling down past 20% commits to the next scene", () => expect(chooseSnapTarget(tops(1250), H, 1)).toBe(750));
  test("scrolling down under 20% stays on the current scene", () => expect(chooseSnapTarget(tops(1150), H, 1)).toBe(-150));
  test("scrolling up under 80% returns to the upper scene", () => expect(chooseSnapTarget(tops(1750), H, -1)).toBe(-750));
  test("scrolling up over 80% stays on the lower scene", () => expect(chooseSnapTarget(tops(1850), H, -1)).toBe(150));
  test("just past the last scene going down snaps back", () => expect(chooseSnapTarget(tops(3300), H, 1)).toBe(-300));
  test("further past the last scene going down is free", () => expect(chooseSnapTarget(tops(3400), H, 1)).toBeNull());
  test("scrolling up from the timeline snaps once more than half the last scene shows", () => expect(chooseSnapTarget(tops(3450), H, -1)).toBe(-450));
  test("scrolling up from the timeline is free while less than half shows", () => expect(chooseSnapTarget(tops(3600), H, -1)).toBeNull());
  test("already aligned: no snap", () => expect(chooseSnapTarget(tops(2001), H, 1)).toBeNull());
});

describe("chooseSnapTarget (scenes taller than the screen, e.g. phones)", () => {
  // hero 1000, highlight 1 is 1400 tall (spans 1000..2400), highlight 2 at 2400.
  const tall = (s: number) => rects(s, [1000, 1400, 1000, 1000]);
  test("inside a tall scene with no other scene on screen: no snap", () => {
    expect(chooseSnapTarget(tall(1250), H, 1)).toBeNull();
    expect(chooseSnapTarget(tall(1390), H, -1)).toBeNull();
  });
  test("bottom of a tall scene with the next under 20% in, going down: align the tall scene's bottom", () => {
    expect(chooseSnapTarget(tall(1550), H, 1)).toBe(-150);
  });
  test("next scene more than 20% in, going down: snap to the next scene", () => {
    expect(chooseSnapTarget(tall(1650), H, 1)).toBe(750);
  });
  test("going up into a tall scene: align its bottom, not its top", () => {
    expect(chooseSnapTarget(tall(1700), H, -1)).toBe(-300);
  });
});

/** Fake browser for the controller: manual timers and frames. */
function fakeEnv(scroll = 1000) {
  let lastMs = 0, y = scroll, timers: (() => void)[] = [], frames: ((t: number) => void)[] = [], clock = 0;
  const env = {
    getRects: () => rects(y), viewportH: () => H, scrollY: () => y,
    scrollTo: (v: number) => { y = v; }, now: () => clock,
    raf: (cb: (t: number) => void) => frames.push(cb), cancelRaf: () => { frames = []; },
    setTimeout: (cb: () => void, ms: number) => { lastMs = ms; return timers.push(cb); }, clearTimeout: () => { timers = []; },
  };
  const flush = () => {
    const t = timers; timers = []; t.forEach((cb) => cb());
    for (let i = 0; i < 100 && frames.length; i++) { clock += 50; const f = frames; frames = []; f.forEach((cb) => cb(clock)); }
  };
  return { env, flush, set: (v: number) => { y = v; }, get y() { return y; }, get lastMs() { return lastMs; } };
}

describe("createSoftSnap controller", () => {
  test("snaps after scrolling settles", () => {
    const f = fakeEnv(1000); const snap = createSoftSnap(f.env);
    f.set(1250); snap.onScroll(); f.flush();
    expect(f.y).toBe(2000);
  });
  test("touch scrolling is never snapped: not while the finger is down, after lift, or during momentum", () => {
    const f = fakeEnv(1000); const snap = createSoftSnap(f.env);
    snap.onTouchStart(); f.set(1250); snap.onScroll(); f.flush();
    expect(f.y).toBe(1250);
    snap.onTouchEnd(); f.flush();
    expect(f.y).toBe(1250);
    f.set(1150); snap.onScroll(); f.flush(); // momentum keeps scrolling after lift
    expect(f.y).toBe(1150);
  });
  test("a touchscreen laptop: after a tap, the mouse wheel or trackpad snaps again", () => {
    const f = fakeEnv(1000); const snap = createSoftSnap(f.env);
    snap.onTouchStart(); snap.onTouchEnd();
    snap.onWheel(false); f.set(1250); snap.onScroll(); f.flush();
    expect(f.y).toBe(2000);
  });
  test("a touchmove cancels a snap in progress", () => {
    const f = fakeEnv(1000); const snap = createSoftSnap(f.env);
    f.set(1250); snap.onScroll();
    snap.onTouchMove(); f.flush();
    expect(f.y).toBe(1250);
  });
  test("arrow keys scroll freely without being undone", () => {
    const f = fakeEnv(1000); const snap = createSoftSnap(f.env);
    snap.onKey("ArrowDown"); f.set(1040); snap.onScroll(); f.flush();
    expect(f.y).toBe(1040);
  });
  test("after arrow keys, the next wheel scroll snaps again", () => {
    const f = fakeEnv(1000); const snap = createSoftSnap(f.env);
    snap.onKey("ArrowDown"); f.set(1040); snap.onScroll(); f.flush();
    snap.onWheel(); f.set(1250); snap.onScroll(); f.flush();
    expect(f.y).toBe(2000);
  });
  test("a button-driven scroll to the top is not snapped part way (Back to Top)", () => {
    const f = fakeEnv(3600); const snap = createSoftSnap(f.env);
    snap.onProgrammaticScroll(0);
    f.set(2250); snap.onScroll(); f.flush();   // the smooth scroll pauses over Mouflon
    expect(f.y).toBe(2250);
    f.set(0); snap.onScroll(); f.flush();
    expect(f.y).toBe(0);
  });
  test("after a button-driven scroll arrives, snapping resumes", () => {
    const f = fakeEnv(3600); const snap = createSoftSnap(f.env);
    snap.onProgrammaticScroll(1000);
    f.set(1000); snap.onScroll(); f.flush();
    snap.onWheel(); f.set(1250); snap.onScroll(); f.flush();
    expect(f.y).toBe(2000);
  });
  test("user input during a button-driven scroll hands control back to the snap", () => {
    const f = fakeEnv(3600); const snap = createSoftSnap(f.env);
    snap.onProgrammaticScroll(0);
    snap.onWheel(); f.set(1250); snap.onScroll(); f.flush();
    expect(f.y).toBe(1000); // moving up, so it settles back onto highlight 1
  });
  test("Page Down still ends aligned", () => {
    const f = fakeEnv(1000); const snap = createSoftSnap(f.env);
    snap.onKey("PageDown"); f.set(1875); snap.onScroll(); f.flush();
    expect(f.y).toBe(2000);
  });
});

describe("notched mouse wheels (one jump per click) get a gentler snap", () => {
  test("detects a notched wheel and a smooth one", () => {
    expect(isNotchedWheel({ deltaMode: 1, deltaY: 3 })).toBe(true);               // Firefox, lines
    expect(isNotchedWheel({ deltaMode: 0, deltaY: 100, wheelDeltaY: -120 })).toBe(true); // Chrome/Edge mouse
    expect(isNotchedWheel({ deltaMode: 0, deltaY: 4.5, wheelDeltaY: -9 })).toBe(false);  // trackpad
    expect(isNotchedWheel({ deltaMode: 0, deltaY: 2 })).toBe(false);                     // smooth wheel, no legacy field
  });
  test("waits for the wheel to stop (not just a gap between clicks) before snapping", () => {
    const f = fakeEnv(1000); const snap = createSoftSnap(f.env);
    snap.onWheel(true); f.set(1100); snap.onScroll();
    expect(f.lastMs).toBeGreaterThanOrEqual(400);
  });
  test("never pulls back against the direction you scrolled", () => {
    const f = fakeEnv(1000); const snap = createSoftSnap(f.env);
    snap.onWheel(true); f.set(1150); snap.onScroll(); f.flush();
    expect(f.y).toBe(1150);
  });
  test("a couple of clicks into the next scene: left where you stopped", () => {
    const f = fakeEnv(1000); const snap = createSoftSnap(f.env);
    snap.onWheel(true); f.set(1300); snap.onScroll(); f.flush();
    expect(f.y).toBe(1300);
  });
  test("past halfway: finishes the move onto the next scene", () => {
    const f = fakeEnv(1000); const snap = createSoftSnap(f.env);
    snap.onWheel(true); f.set(1600); snap.onScroll(); f.flush();
    expect(f.y).toBe(2000);
  });
  test("a trackpad keeps the quick snap", () => {
    const f = fakeEnv(1000); const snap = createSoftSnap(f.env);
    snap.onWheel(false); f.set(1150); snap.onScroll();
    expect(f.lastMs).toBeLessThan(100);
    f.flush(); expect(f.y).toBe(1000);
  });
});
