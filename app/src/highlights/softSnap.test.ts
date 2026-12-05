import { describe, expect, test } from "bun:test";
import { chooseSnapTarget } from "./softSnap";

// Viewport 1000px; hero + three highlights, each one screen tall, stacked.
const H = 1000;
const tops = (s: number) => [-s, 1000 - s, 2000 - s, 3000 - s];

describe("chooseSnapTarget", () => {
  test("above the hero top: no snap", () => {
    expect(chooseSnapTarget(tops(-50), H, 1)).toBeNull();
  });

  test("scrolling down past 20% commits to the next scene", () => {
    expect(chooseSnapTarget(tops(1250), H, 1)).toBe(750);
  });

  test("scrolling down under 20% stays on the current scene", () => {
    expect(chooseSnapTarget(tops(1150), H, 1)).toBe(-150);
  });

  test("scrolling up under 80% returns to the upper scene", () => {
    expect(chooseSnapTarget(tops(1750), H, -1)).toBe(-750);
  });

  test("scrolling up over 80% stays on the lower scene", () => {
    expect(chooseSnapTarget(tops(1850), H, -1)).toBe(150);
  });

  test("just past the last scene going down snaps back", () => {
    expect(chooseSnapTarget(tops(3300), H, 1)).toBe(-300);
  });

  test("further past the last scene going down is free", () => {
    expect(chooseSnapTarget(tops(3400), H, 1)).toBeNull();
  });

  test("scrolling up from the timeline snaps once more than half the last scene shows", () => {
    expect(chooseSnapTarget(tops(3450), H, -1)).toBe(-450);
  });

  test("scrolling up from the timeline is free while less than half shows", () => {
    expect(chooseSnapTarget(tops(3600), H, -1)).toBeNull();
  });

  test("already aligned: no snap", () => {
    expect(chooseSnapTarget(tops(2001), H, 1)).toBeNull();
  });
});
