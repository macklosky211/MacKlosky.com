"use client"
import { useEffect } from "react"

export default function ScrollPolyfill() {
  useEffect(() => {
    const handler = (event: ErrorEvent) => {
      if (event.message?.includes("getComputedStyle") ||
        event.message?.includes("scrollLeft") ||
        event.message?.includes("is undefined") ||
        event.message?.includes("is not an object")
      ) {
        event.preventDefault()
        event.stopPropagation()
        return true
      }
    }

    window.addEventListener("error", handler)

    const loadPolyfill = async () => {
      if (!CSS.supports("animation-timeline: scroll()")) {
        await import("scroll-timeline-polyfill/dist/scroll-timeline.js")
      }
    }

    loadPolyfill()

    return () => {
      window.removeEventListener("error", handler)
    }
  }, [])

  return null
}
