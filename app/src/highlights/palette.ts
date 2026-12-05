// Canvas colors for the highlight scenes. Mirrors the --color-scene-* tokens in app/globals.css.
export const BLUEPRINT = {
  bg: "#1b4a86", gridMinor: "#ffffff0d", gridMajor: "#ffffff22", housing: "#e6f1ffcc", centerLine: "#e6f1ff44",
  rotorFill: "#ffffff0f", rotor: "#ffffff", hub: "#ffffff88", apex: "#ffb4a2", label: "#cfe3ffcc", dimension: "#cfe3ff88",
};
export const TELEMETRY = {
  bg: "#0a1222", grid: "#ffffff0a",
  series: [
    { name: "players_online", col: "#5eead4", base: 0.3, amp: 0.08 },
    { name: "tps", col: "#7dd3fc", base: 0.52, amp: 0.03 },
    { name: "chunk_loads/s", col: "#a78bfa", base: 0.7, amp: 0.1 },
    { name: "events/s", col: "#f472b6", base: 0.86, amp: 0.05 },
  ],
};
export const DUSK = {
  sky: ["#1b1f45", "#3b2f63", "#6b4a73"], cloud: "#ffffff0c", rock: "#5b3f28",
  blocks: { water: ["#4f9bd8", "#2f6ea8"], sand: ["#e6d396", "#a8885a"], grass: ["#79b852", "#7a5634"], stone: ["#a3a9b2", "#6c727b"], snow: ["#f1f4f8", "#7b818a"] },
  chestTop: "#c8913a", chestSide: "#8a5a26", gold: "#f5c542", beam: "255,214,102", spark: "255,226,140",
};
