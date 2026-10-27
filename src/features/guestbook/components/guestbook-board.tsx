"use client";

import { ChevronDown, Pin } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useId, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { DOODLES, PAPER } from "../data/paper";
import { useCardsPerRow } from "../hooks/use-cards-per-row";
import { useGuestbook } from "../hooks/use-guestbook";
import { NOTE_LIMITS } from "../data/limits";
import { formatNoteDate } from "../utils/format-date";
import { DoodleIcon } from "./doodle-icon";
import { NoteCard } from "./note-card";
import s from "./guestbook.module.css";

const MIN_SLOTS = 4;
/** The collapsed wall shows this many rows of notes. */
const COLLAPSED_ROWS = 2;

/** The interactive part of the guestbook: the form + the wall of notes. */
export function GuestbookBoard() {
  const t = useTranslations("guestbook");
  const common = useTranslations("common");
  const locale = useLocale();
  const ref = useRef<HTMLDivElement>(null);
  const { notes, loading, newId, draft, update, submit, status } = useGuestbook(ref);

  const wallId = useId();
  const wallRef = useRef<HTMLUListElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const perRow = useCardsPerRow(wallRef);

  // Cards = the welcome note + the notes from the API. The welcome note is always first, so it is never hidden.
  const limit = perRow * COLLAPSED_ROWS;
  const hiddenCount = Math.max(0, 1 + notes.length - limit);
  const collapsed = !expanded && hiddenCount > 0;
  const hide = (index: number) => collapsed && index >= limit;
  const reveal = (index: number) => (expanded && index >= limit ? index - limit : undefined);

  const toggle = () => {
    const wrap = wrapRef.current;
    // Collapsing from far down the page: bring the top of the wall back into view (only if it is above the viewport).
    const scrollBack = expanded && wrap !== null && wrap.getBoundingClientRect().top < 0;
    setExpanded(!expanded);
    if (scrollBack) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      requestAnimationFrame(() => wrap.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }));
    }
  };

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

      <div
        ref={wrapRef}
        className={cn(s.wallWrap, collapsed && s.fade, "up-item")}
        style={{ "--i": 1 } as CSSProperties}
      >
        <ul
          id={wallId}
          ref={wallRef}
          aria-busy={loading}
          className={cn(s.wall, hiddenCount > 0 && s.hasMore)}
          aria-label={t("wall")}
        >
          <NoteCard name={common("first")} message={t("hello")} color={0} doodle={3} rotation={-3} date="2026" />
          {notes.map((n, i) => (
            <NoteCard
              key={n.id}
              name={n.name}
              message={n.message}
              color={n.color}
              doodle={n.doodle}
              rotation={n.rotation}
              date={formatNoteDate(n.createdAt, locale)}
              isNew={n.id === newId}
              hidden={hide(i + 1)}
              reveal={reveal(i + 1)}
            />
          ))}
          {Array.from({ length: empties }, (_, i) =>
            loading ? (
              <li key={`skeleton-${i}`} className={cn(s.note, s.skeleton)} aria-hidden>
                <span className={s.skLine} style={{ width: "40%" }} />
                <span className={s.skLine} style={{ width: "85%" }} />
                <span className={s.skLine} style={{ width: "65%" }} />
                <span className={cn(s.skLine, s.skFoot)} />
              </li>
            ) : (
              <li key={`empty-${i}`} className={cn(s.note, s.empty)} aria-hidden>
                {t("empty")}
              </li>
            ),
          )}
        </ul>

        {hiddenCount > 0 && (
          <div className={s.more}>
            <button
              type="button"
              className={cn("btn btn-ghost", s.moreBtn)}
              aria-expanded={expanded}
              aria-controls={wallId}
              onClick={toggle}
            >
              {expanded ? t("showLess") : t("showAll", { n: hiddenCount })}
              <ChevronDown className={s.chev} size={16} aria-hidden />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
