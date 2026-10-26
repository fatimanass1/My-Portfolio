"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * How many note cards fit on one row of the wall. It follows the layout (3 → 2 → 1 as the screen narrows),
 * so the "collapsed" state always shows exactly two rows. Measured only when the wall is resized.
 */
export function useCardsPerRow(wallRef: RefObject<HTMLElement | null>, initial = 3) {
  const [perRow, setPerRow] = useState(initial);

  useEffect(() => {
    const wall = wallRef.current;
    if (!wall) return;

    // The ResizeObserver also fires once when it starts observing, so this covers the first measurement too.
    const measure = () => {
      const card = wall.firstElementChild as HTMLElement | null; // the welcome note is always rendered first
      if (!card) return;
      const css = getComputedStyle(wall);
      const gap = parseFloat(css.columnGap) || 0;
      const inner = wall.clientWidth - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight);
      setPerRow(Math.max(1, Math.floor((inner + gap) / (card.offsetWidth + gap) + 0.01)));
    };

    const observer = new ResizeObserver(measure);
    observer.observe(wall);
    return () => observer.disconnect();
  }, [wallRef]);

  return perRow;
}
