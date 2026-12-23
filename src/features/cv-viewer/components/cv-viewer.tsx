"use client";

import { Download, ExternalLink, X } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import { siteConfig } from "@/config/site";
import { track } from "@/lib/analytics/track";
import { cn } from "@/lib/cn";
import { useOverlay } from "@/shared/hooks/use-overlay";
import { useUi } from "@/shared/stores/ui-store";
import page1 from "../assets/page-1.webp";
import page2 from "../assets/page-2.webp";
import s from "./cv-viewer.module.css";

const pages = [page1, page2];

/**
 * CV preview: the visitor SEES the CV first; downloading is their choice (button inside).
 * Pages are images, so it works on every phone (PDF embeds don't on iOS).
 */
export default function CvViewer() {
  const t = useTranslations("cvViewer");
  const common = useTranslations("common");
  const closeCv = useUi((st) => st.closeCv);
  const dialog = useRef<HTMLDivElement>(null);
  useOverlay(true, closeCv, dialog);

  return (
    <div
      ref={dialog}
      tabIndex={-1}
      className={cn(s.backdrop, "outline-none")}
      role="dialog"
      aria-modal="true"
      aria-label={t("title")}
      onClick={(e) => e.target === e.currentTarget && closeCv()}
    >
      <div className={s.panel}>
        <div className={s.bar}>
          <div className="flex flex-col gap-0.5">
            <span className="disp text-lg font-bold">{common("name")}</span>
            <span className="mono text-xs text-muted2">{t("title")} · PDF</span>
          </div>
          <div className="flex items-center gap-2">
            <a
              className={cn("btn btn-primary", s.download)}
              href={siteConfig.cvPath}
              download="Fatima-Nasser-CV.pdf"
              onClick={() => track("cv_download")}
            >
              <Download size={16} aria-hidden />
              {t("download")}
            </a>
            <a
              className="icon-btn"
              href={siteConfig.cvPath}
              target="_blank"
              rel="noopener"
              aria-label={t("openTab")}
              title={t("openTab")}
            >
              <ExternalLink size={17} aria-hidden />
            </a>
            <button type="button" className="icon-btn" onClick={closeCv} aria-label={common("close")}>
              <X size={17} aria-hidden />
            </button>
          </div>
        </div>

        <div className={s.body}>
          {pages.map((src, i) => (
            <Image
              key={i}
              src={src}
              alt={`${t("title")} — ${t("page", { n: i + 1 })}`}
              className={s.page}
              sizes="(max-width: 820px) 100vw, 780px"
              quality={80}
              priority={i === 0}
              placeholder="blur"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
