/** The KEY constellation, drawn in a 420 × 200 coordinate space (tilted by KEY_ROTATION). */
export const CONST_VIEWBOX = { w: 420, h: 200 } as const;

/** The whole key is drawn upright and then tilted: rotate(-24 210 100). */
export const KEY_ROTATION = { deg: -24, cx: 210, cy: 100 } as const;

/** The same tilt as an SVG `transform` attribute. */
export const KEY_TRANSFORM = `rotate(${KEY_ROTATION.deg} ${KEY_ROTATION.cx} ${KEY_ROTATION.cy})`;

/** A point of the upright key, moved to where it really is after the tilt. */
export function rotateKey(x: number, y: number): [number, number] {
  const a = (KEY_ROTATION.deg * Math.PI) / 180;
  const dx = x - KEY_ROTATION.cx;
  const dy = y - KEY_ROTATION.cy;
  return [KEY_ROTATION.cx + dx * Math.cos(a) - dy * Math.sin(a), KEY_ROTATION.cy + dx * Math.sin(a) + dy * Math.cos(a)];
}

/** Round bow (an octagon), a long shaft, and a bit with two teeth. */
export const KEY_PATH =
  "M136 113 L118 131 L92 131 L74 113 L74 87 L92 69 L118 69 L136 87 Z M139 100 L318 100 L318 132 L296 132 L296 100 M276 100 L276 120 L258 120 L258 100";

/** A small dotted ring inside the bow (no stars on it). */
export const KEY_RING = { cx: 105, cy: 100, r: 14 } as const;

/** [x, y, radius]: big = key anchors, medium = bow, small = shaft */
export const KEY_STARS: [number, number, number][] = [
  [318, 100, 6.5],
  [318, 132, 4.5],
  [296, 132, 4.5],
  [258, 120, 4],
  [276, 120, 3.2],
  [139, 100, 4.5],
  [136, 113, 4.2],
  [118, 131, 3],
  [92, 131, 4.2],
  [74, 113, 3],
  [74, 87, 4.2],
  [92, 69, 3],
  [118, 69, 4.2],
  [136, 87, 3],
  [200, 100, 2.4],
  [105, 100, 2.2],
];

/** Four-point sparkles: [x, y, size, delay]. */
export const KEY_GLINTS: [number, number, number, string][] = [
  [318, 100, 15, "1.6s"],
  [105, 66, 10, "2.2s"],
  [318, 132, 8, "2.8s"],
];

/** Where each flying letter lands (in letter order), in screen-space viewBox coordinates (tilt applied). */
export const FLIGHT_TARGETS: [number, number][] = KEY_STARS.map(([x, y]) => rotateKey(x, y));

/** Fatima's own star (always in the sky). */
export const OWN_STAR = { x: 84, y: 12 } as const;
