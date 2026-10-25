"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import s from "./hero.module.css";

/** On touch screens there's no hover — a tap explodes / collapses the layers instead. */
export function LayersTap({
  className,
  style,
  children,
}: {
  className: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div
      dir="ltr"
      className={cn(className, open && s.open)}
      style={style}
      onClick={() => {
        if (window.matchMedia("(hover: none)").matches) setOpen((o) => !o);
      }}
    >
      {children}
    </div>
  );
}
