/** The big numbers (fixed, no count-up). `suffix` is drawn after the number, e.g. 20 + "+" → "20+". */
export const stats = [
  { key: "platforms", value: 6, suffix: "+" },
  { key: "interfaces", value: 20, suffix: "+" },
  // Counted from the case studies: ICTJ (admin, author, reviewer) + Innovate Iraq (owner, admin) + HR ERP (overview, console).
  { key: "dashboards", value: 7, suffix: "+" },
  { key: "languages", value: 3, suffix: "" },
] as const;
