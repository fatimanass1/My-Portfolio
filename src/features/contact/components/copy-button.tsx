"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/lib/cn";
import { useCopy } from "@/shared/hooks/use-copy";
import s from "./contact.module.css";

/** "Copy" button that turns green with "Copied ✓" for a moment. */
export function CopyButton({ text, ariaLabel }: { text: string; ariaLabel: string }) {
  const common = useTranslations("common");
  const { copied, copy } = useCopy();
  return (
    <button type="button" className={cn(s.act, copied && s.done)} aria-label={ariaLabel} onClick={() => copy(text)}>
      <span aria-live="polite">{copied ? common("copied") : common("copy")}</span>
    </button>
  );
}
