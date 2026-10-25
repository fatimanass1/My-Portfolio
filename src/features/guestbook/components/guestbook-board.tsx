"use client";

import { Pin } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useRef, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { DOODLES, PAPER } from "../data/paper";
import { useGuestbook } from "../hooks/use-guestbook";
import { NOTE_LIMITS } from "../schemas/note.schema";
import { formatNoteDate } from "../utils/format-date";
import { DoodleIcon } from "./doodle-icon";
import { NoteCard } from "./note-card";
import s from "./guestbook.module.css";

const MIN_SLOTS = 3;

/** The interactive part of the guestbook: the form + the wall of notes. */
export function GuestbookBoard() {
  const t = useTranslations("guestbook");
  const common = useTranslations("common");
  const locale = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  const { notes, newId, draft, update, submit, status } = useGuestbook(ref);

  const errorKey = status.kind === "error" ? status.code : null;
  const errorText = errorKey
    ? t.has(`errors.${errorKey}` as "errors.default")
      ? t(`errors.${errorKey}` as "errors.default")
      : t("errors.default")
    : "";

  const empties = Math.max(0, MIN_SLOTS - notes.length);

  return (
    <div ref={ref} className={s.grid}>
      <form className={cn(s.form, "up-item")} onSubmit={submit} noValidate>
        <div className={s.field}>
          <label className="mono" htmlFor="gb-name">
            {t("name")}
          </label>
          <input
            id="gb-name"
            className={s.input}
            type="text"
            autoComplete="name"
            maxLength={NOTE_LIMITS.name}
            placeholder={t("namePlaceholder")}
            value={draft.name}
            onChange={(e) => update("name", e.target.value)}
          />
        </div>

        <div className={s.field}>
          <div className="flex justify-between gap-3">
            <label className="mono" htmlFor="gb-msg">
              {t("message")}
            </label>
            <span className="mono" dir="ltr" aria-live="polite">
              {draft.message.length} / {NOTE_LIMITS.message}
            </span>
          </div>
          <textarea
            id="gb-msg"
            className={s.input}
            rows={3}
            maxLength={NOTE_LIMITS.message}
            placeholder={t("messagePlaceholder")}
            value={draft.message}
            onChange={(e) => update("message", e.target.value)}
          />
        </div>

        {/* Hidden from humans — bots fill it and get rejected */}
        <input
          className={s.honeypot}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          name="website"
          value={draft.website}
          onChange={(e) => update("website", e.target.value)}
        />

        <div className={s.field}>
          <span className="mono">{t("paper")}</span>
          <div className="flex flex-wrap gap-2.5">
            {PAPER.map((c, i) => (
              <button
                key={c}
                type="button"
                className={s.swatch}
                style={{ background: c }}
                aria-label={t("paperAria", { n: i + 1 })}
                aria-pressed={draft.color === i}
                onClick={() => update("color", i)}
              />
            ))}
          </div>
        </div>

        <div className={s.field}>
          <span className="mono">{t("doodle")}</span>
          <div className="flex gap-2.5">
            {DOODLES.map((d, i) => (
              <button
                key={d}
                type="button"
                className={s.doodleBtn}
                aria-label={t(`doodles.${d}`)}
                aria-pressed={draft.doodle === i}
                onClick={() => update("doodle", i)}
              >
                <DoodleIcon index={i} />
              </button>
            ))}
          </div>
        </div>

        <button type="submit" className="btn btn-primary justify-center" disabled={status.kind === "sending"}>
          {status.kind === "sending" ? t("sending") : t("submit")}
          <Pin size={18} aria-hidden />
        </button>
        <span
          role="status"
          className="min-h-[22px] text-sm"
          style={{ color: status.kind === "error" ? "var(--pink)" : "var(--pist)" }}
        >
          {status.kind === "success" ? t("thanks") : errorText}
        </span>
      </form>

      <ul className={cn(s.wall, "up-item")} style={{ "--i": 1 } as CSSProperties} aria-label={t("wall")}>
        <NoteCard name={common("first")} message={t("hello")} color={0} doodle={3} rotation={-3} date="2026" />
        {notes.map((n) => (
          <NoteCard
            key={n.id}
            name={n.name}
            message={n.message}
            color={n.color}
            doodle={n.doodle}
            rotation={n.rotation}
            date={formatNoteDate(n.createdAt, locale)}
            isNew={n.id === newId}
          />
        ))}
        {Array.from({ length: empties }, (_, i) => (
          <li key={`empty-${i}`} className={cn(s.note, s.empty)} aria-hidden>
            {t("empty")}
          </li>
        ))}
      </ul>
    </div>
  );
}
