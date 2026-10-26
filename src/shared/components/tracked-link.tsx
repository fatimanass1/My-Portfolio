"use client";

import type { AnchorHTMLAttributes } from "react";
import { track, type ContactChannel } from "@/lib/analytics/track";

/** A normal link that also reports `contact_click` (the navigation itself is never delayed or blocked). */
export function TrackedLink({
  channel,
  onClick,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { channel: ContactChannel }) {
  return (
    <a
      {...props}
      onClick={(e) => {
        track("contact_click", { channel });
        onClick?.(e);
      }}
    />
  );
}
