import { expect, test } from "bun:test";
import { backTarget } from "./backTarget";

test("came from this site: go back in history", () => expect(backTarget("https://macklosky.com/", "https://macklosky.com", 3)).toBe("history"));
test("opened directly (no referrer): go home", () => expect(backTarget("", "https://macklosky.com", 1)).toBe("/"));
test("came from another site: go home", () => expect(backTarget("https://google.com/", "https://macklosky.com", 2)).toBe("/"));
test("same-origin referrer but a fresh tab (history length 1): go home", () => expect(backTarget("https://macklosky.com/", "https://macklosky.com", 1)).toBe("/"));
test("opened from the homepage by an in-app link (referrer still the original entry): go back in history", () =>
  expect(backTarget("", "https://macklosky.com", 2, true)).toBe("history"));
test("in-app flag but nothing to go back to: go home", () =>
  expect(backTarget("", "https://macklosky.com", 1, true)).toBe("/"));
