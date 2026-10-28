"use client";

import type { CSSProperties, ReactNode } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/cn";
import { SparkleIcon } from "@/shared/components/brand-icons";
import { useUi } from "@/shared/stores/ui-store";
import { useNameClicks } from "../hooks/use-name-clicks";
import s from "./hero.module.css";

const SIZES = [0, 14, 20, 28, 38];
const COLORS = ["", "#EDF1EA", "#C9B3F5", "#F7B99A", "var(--accent)"];

type Props = {
  className: string;
  oneMore: string;
  clickHint: string;
  children: ReactNode;
};

/** Wraps the name: counts clicks for the easter egg and hides the name while its letters fly. */
export function NameTrigger({ className, oneMore, clickHint, children }: Props) {
  const { hints, armed, onClick } = useNameClicks();
  const flying = useUi((st) => st.secretRoom.open && !!st.secretRoom.flightFrom);

  return (
    <>
      <div data-name data-armed={armed ? "" : undefined} className={cn(className, flying && s.gone)} onClick={onClick}>
        {children}
        {/* Decorative hint: appears after hovering ~2s, after the first tap on touch, or during the footer's "look here". */}
        <span className={s.clickHint} aria-hidden>
          <ArrowUp size={14} strokeWidth={2.4} className={s.hintArrow} />
          <b className="mono">{clickHint}</b>
        </span>
      </div>
      {hints.map((h) => (
        <span key={h.id} className={s.hstar} aria-hidden style={{ left: h.x, top: h.y } as CSSProperties}>
          <SparkleIcon size={SIZES[h.level]} style={{ color: COLORS[h.level] }} />
          {h.level === 4 && <b className="mono">{oneMore}</b>}
        </span>
      ))}
    </>
  );
}
