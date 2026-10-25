/** The "F" constellation, drawn in a 420 × 200 coordinate space. */
export const CONST_VIEWBOX = { w: 420, h: 200 } as const;

export const CONST_PATH = "M165 180 L165 20 L285 20 M165 98 L255 98";

/** [x, y, radius, pop-in delay (s)] */
export const CONST_STARS: [number, number, number, number][] = [
  [165, 180, 6, 0.2],
  [165, 140, 3, 0.3],
  [165, 98, 5, 0.4],
  [165, 20, 7, 0.5],
  [228, 20, 3, 0.6],
  [285, 20, 6, 0.7],
  [255, 98, 5, 0.8],
  [330, 150, 2.5, 1],
  [92, 62, 2.5, 1.1],
];

/** Where each flying letter lands (in letter order). Extra letters scatter around. */
export const FLIGHT_TARGETS: [number, number][] = [
  [165, 180],
  [165, 98],
  [165, 20],
  [285, 20],
  [255, 98],
  [228, 20],
  [165, 140],
  [330, 150],
  [92, 62],
];

/** Fatima's own star (always in the sky). */
export const OWN_STAR = { x: 84, y: 12 } as const;
