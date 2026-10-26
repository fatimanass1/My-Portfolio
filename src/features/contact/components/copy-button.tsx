"use client";

import { useTranslations } from "next-intl";
import { track, type ContactChannel } from "@/lib/analytics/track";
import { cn } from "@/lib/cn";
import { useCopy } from "@/shared/hooks/use-copy";
import s from "./contact.module.css";

/** "Copy" button that turns green with "Copied ✓" for a moment. */
export function CopyButton({ text, ariaLabel, channel }: { text: string; ariaLabel: string; channel: ContactChannel }) {
  const common = useTranslations("common");
  const { copied, copy } = useCopy();
  return (
    <button
      type="button"
      className={cn(s.act, copied && s.done)}
      aria-label={ariaLabel}
      onClick={() => {
        track("contact_click", { channel });
        void copy(text);
      }}
    >
      <span aria-live="polite">{copied ? common("copied") : common("copy")}</span>
    </button>
  );
}
