"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// True once the visitor has moved between pages inside the app (client-side navigation).
// document.referrer does not change on client navigation, so sub page "Back" needs this to know
// the homepage is behind it in history. Resets on a full page load.
let navigatedInApp = false;
export const wasNavigatedInApp = () => navigatedInApp;

/** Mounted once in the root layout; marks the first pathname change after load. */
export function NavTracker() {
  const pathname = usePathname();
  const first = useRef(pathname);
  useEffect(() => {
    if (pathname !== first.current) navigatedInApp = true;
  }, [pathname]);
  return null;
}
