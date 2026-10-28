/** The big numbers (fixed, no count-up). `suffix` is drawn after the number, e.g. 20 + "+" → "20+". */
export const stats = [
  { key: "platforms", value: 8, suffix: "", color: "var(--accent-ink)" },
  { key: "interfaces", value: 20, suffix: "+", color: "var(--lilac)" },
  // The tools of the first row of the marquee in src/features/stack/data/tech.ts (features never import each other).
  { key: "tools", value: 11, suffix: "", color: "var(--peach)" },
  { key: "languages", value: 3, suffix: "", color: "var(--sky)" },
] as const;
