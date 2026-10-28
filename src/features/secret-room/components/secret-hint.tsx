"use client";

import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { track } from "@/lib/analytics/track";
import { cn } from "@/lib/cn";
import { SparkleIcon } from "@/shared/components/brand-icons";
import { useUi } from "@/shared/stores/ui-store";
import { lookAtName } from "@/shared/utils/look-at-name";
import { FINDER_KEY } from "../data/storage-keys";
import s from "./secret-hint.module.css";

const SEEN_KEY = "fn-room-hint";
const SHOW_MS = 14000;
const LEAVE_MS = 300;

/** Already shown in this tab, or this browser has already found the room. */
function alreadyKnown() {
  try {
    return sessionStorage.getItem(SEEN_KEY) !== null || localStorage.getItem(FINDER_KEY) !== null;
  } catch {
    return false;
  }
}

/**
 * A small card that appears once per visit, when the visitor has scrolled about two thirds down the page:
 * "a secret is hiding in my name". It only watches one section with an IntersectionObserver (no scroll listener).
 * "Show me" scrolls back up and makes the name pulse.
 */
export function SecretHint() {
  const t = useTranslations("secretRoom");
  const [shown, setShown] = useState(false);
  const [leaving, setLeaving] = useState(false);
  // Never on top of another overlay.
  const covered = useUi((st) => st.secretRoom.open || st.cvOpen || st.caseSlug !== null || st.menuOpen);

  useEffect(() => {
    if (alreadyKnown()) return;
    const section = document.getElementById("journey");
    if (!section) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        try {
          sessionStorage.setItem(SEEN_KEY, "1");
        } catch {
          /* ignore */
        }
        track("secret_hint_shown");
        setShown(true);
      },
      { threshold: 0.15 },
    );
    io.observe(section);
    return () => io.disconnect();
  }, []);

  const close = () => {
    setLeaving(true);
    window.setTimeout(() => setShown(false), LEAVE_MS);
  };

  // Hides by itself after a while, and with Escape.
  useEffect(() => {
    if (!shown) return;
    const timer = window.setTimeout(close, SHOW_MS);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
    };
  }, [shown]);

  if (!shown || covered) return null;

  return (
    <div className={s.wrap}>
      <aside className={cn(s.card, leaving && s.leaving)} role="status">
        <span className={s.spark} aria-hidden>
          <SparkleIcon size={18} />
        </span>
        <div className={s.body}>
          <b className="disp">{t("hint.title")}</b>
          <span>{t("hint.text")}</span>
        </div>
        <button
          type="button"
          className={s.go}
          onClick={() => {
            track("secret_hint_click");
            close();
            lookAtName();
          }}
        >
          {t("hint.action")}
        </button>
        <button type="button" className={s.x} onClick={close} aria-label={t("hint.close")}>
          <X size={16} aria-hidden />
        </button>
      </aside>
    </div>
  );
}
