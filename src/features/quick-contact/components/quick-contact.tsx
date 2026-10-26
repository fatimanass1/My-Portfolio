"use client";

import { Mail, MessageCircleMore, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, type CSSProperties } from "react";
import { siteConfig } from "@/config/site";
import { track } from "@/lib/analytics/track";
import { cn } from "@/lib/cn";
import { LinkedInIcon, WhatsAppIcon } from "@/shared/components/brand-icons";
import { useCopy } from "@/shared/hooks/use-copy";
import { useUi } from "@/shared/stores/ui-store";
import s from "./quick-contact.module.css";

const delay = (d: string) => ({ transitionDelay: d }) as CSSProperties;

/** Floating chat button (bottom-left) that fans out quick contact options. */
export function QuickContact() {
  const t = useTranslations("quickContact");
  const common = useTranslations("common");
  const open = useUi((st) => st.fabOpen);
  const setFab = useUi((st) => st.setFab);
  const { copied, copy } = useCopy(2000);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFab(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setFab]);

  return (
    <div className={cn(s.fab, open && s.open)} dir="ltr">
      <div className={s.menu} id="fab-menu" inert={!open}>
        <a
          className={s.item}
          href={`mailto:${siteConfig.email}`}
          style={delay(".14s")}
          onClick={() => track("contact_click", { channel: "email" })}
        >
          <span className={s.ic} style={{ background: "#5E42B0" }}>
            <Mail size={18} aria-hidden />
          </span>
          {common("email")}
        </a>
        <a
          className={s.item}
          href={siteConfig.socials.linkedin.url}
          target="_blank"
          rel="noopener"
          style={delay(".08s")}
          onClick={() => track("contact_click", { channel: "linkedin" })}
        >
          <span className={s.ic} style={{ background: "#0A66C2" }}>
            <LinkedInIcon size={18} />
          </span>
          LinkedIn
        </a>
        <button
          type="button"
          className={s.item}
          onClick={() => {
            track("contact_click", { channel: "whatsapp" });
            void copy(siteConfig.whatsappUsername);
          }}
          style={delay(".02s")}
        >
          <span className={s.ic} style={{ background: "#1DA851" }}>
            <WhatsAppIcon size={18} />
          </span>
          <span aria-live="polite">{copied ? t("whatsappCopied") : "WhatsApp"}</span>
        </button>
      </div>

      <button
        type="button"
        className={s.btn}
        onClick={() => setFab(!open)}
        aria-expanded={open}
        aria-controls="fab-menu"
        aria-label={t("aria")}
      >
        <span className={s.ring} aria-hidden />
        {open ? <X size={24} strokeWidth={2.2} aria-hidden /> : <MessageCircleMore size={26} aria-hidden />}
      </button>
    </div>
  );
}
