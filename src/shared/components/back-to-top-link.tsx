"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";

/**
 * "Back to top" link. A plain `#top` anchor stops half-way on phones (the sections below are lazily rendered with
 * `content-visibility`, so their height changes while the browser is still smooth-scrolling), so scroll explicitly.
 */
export function BackToTopLink({ onClick, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    // Safari can drop a long smooth scroll when layout shifts underneath it: make sure we really arrive.
    window.setTimeout(() => window.scrollY > 4 && window.scrollTo({ top: 0, behavior: "auto" }), 900);
  };
  return <a href="#top" {...props} onClick={handle} />;
}
