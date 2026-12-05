/**
 * Where "← Back" on a sub page goes: back in history when the visitor came from this site
 * (so they return to their spot in the scenes or timeline), otherwise home.
 */
export function backTarget(referrer: string, origin: string, historyLength: number): "history" | "/" {
  if (historyLength < 2 || !referrer) return "/";
  try {
    return new URL(referrer).origin === origin ? "history" : "/";
  } catch {
    return "/";
  }
}
