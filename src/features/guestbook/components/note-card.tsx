import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { PAPER, PINS } from "../data/paper";
import { DoodleIcon } from "./doodle-icon";
import s from "./guestbook.module.css";

type Props = {
  name: string;
  message: string;
  color: number;
  doodle: number;
  rotation: number;
  date: string;
  isNew?: boolean;
};

/** One sticky note on the wall. */
export function NoteCard({ name, message, color, doodle, rotation, date, isNew }: Props) {
  return (
    <li
      className={cn(s.note, isNew && s.new)}
      style={{ background: PAPER[color] ?? PAPER[0], "--r": `${rotation}deg` } as CSSProperties}
    >
      <span className={s.pinHead} style={{ background: PINS[color] ?? PINS[0] }} aria-hidden />
      <DoodleIcon index={doodle} size={22} />
      <p className={s.text}>{message}</p>
      <span className={cn(s.by, "mono")}>
        — {name} · {date}
      </span>
    </li>
  );
}
