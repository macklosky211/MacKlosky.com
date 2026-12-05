/**
 * Where "← Back" on a sub page goes: back in history when the visitor came from this site
 * (so they return to their spot in the scenes or timeline), otherwise home.
 * inApp: the visitor reached this page by client-side navigation, which leaves document.referrer unchanged.
 */
export function backTarget(referrer: string, origin: string, historyLength: number, inApp = false): "history" | "/" {
  if (historyLength < 2) return "/";
  if (inApp) return "history";
  if (!referrer) return "/";
  try {
    return new URL(referrer).origin === origin ? "history" : "/";
  } catch {
    return "/";
  }
}
