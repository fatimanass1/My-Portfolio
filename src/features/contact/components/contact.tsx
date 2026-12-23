import { ArrowRight, ArrowUpRight, FileText, Mail } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { CSSProperties } from "react";
import { siteConfig, whatsappUrl } from "@/config/site";
import { cn } from "@/lib/cn";
import { BackToTopLink } from "@/shared/components/back-to-top-link";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/shared/components/brand-icons";
import { OpenCvButton } from "@/shared/components/open-cv-button";
import { Orb } from "@/shared/components/orb";
import { SectionLabel } from "@/shared/components/section-label";
import { TrackedLink } from "@/shared/components/tracked-link";
import { CopyButton } from "./copy-button";
import { CurrentYear } from "./current-year";
import { SecretTeaser } from "./secret-teaser";
import s from "./contact.module.css";

const MARQ_COLORS = ["var(--accent-ink)", "var(--lilac)", "var(--peach)", "var(--pink)"];

export async function Contact() {
  const [t, common] = await Promise.all([getTranslations("contact"), getTranslations("common")]);
  const marquee = t.raw("marquee") as string[];
  const startProjectUrl = whatsappUrl(common("whatsappText"));
  const { github, linkedin } = siteConfig.socials;

  return (
    <section
      id="contact"
      className={cn("cv-auto", s.section)}
      style={{ "--cv-h": "855px", "--cv-hm": "1147px" } as CSSProperties}
      data-loop-zone
    >
      <div aria-hidden className="gridbg gridmove opacity-80" />
      <Orb color="var(--accent)" size={600} opacity={0.14} style={{ left: "50%", top: 120, marginLeft: -300 }} />
      <Orb color="var(--violet)" size={380} opacity={0.16} delay="-4s" style={{ left: "10%", top: 0 }} />

      <div className="relative mx-auto flex max-w-[var(--max-w)] flex-col gap-16">
        <div className={s.grid}>
          <div className={cn(s.left, "up-item")}>
            <span className={s.status}>
              <span className="c-dot" />
              {t("available")}
            </span>
            <SectionLabel>{t("label")}</SectionLabel>
            <h2 className={cn(s.title, "disp")}>
              <span className="block">{t("title.a")}</span>
              <span className={cn(s.gradText, "it")}>{t("title.b")}</span>
            </h2>
            <p className="m-0 max-w-[520px] text-lg leading-[1.7] text-muted max-sm:text-base">{t("text")}</p>
            <div className="mt-1.5 flex flex-wrap gap-3">
              <TrackedLink
                channel="whatsapp"
                className={cn("btn btn-primary", s.big)}
                href={startProjectUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("startProject")}
                <ArrowRight className="flip" size={20} aria-hidden />
              </TrackedLink>
              <OpenCvButton className={cn("btn btn-cv", s.big)}>
                {common("viewCv")}
                <FileText size={18} aria-hidden />
              </OpenCvButton>
            </div>
            {/* the secret-room line lives here, in the body of the last section, not in the tiny footer row */}
            <div className="mt-3 max-w-[520px]">
              <SecretTeaser />
            </div>
          </div>

          <div className={cn(s.card, "up-item")} style={{ "--i": 1 } as CSSProperties}>
            <div className={s.cardIn}>
              <div className="flex items-center justify-between px-3.5 pt-1 pb-3">
                <span className="mono text-[13px] text-muted2">{t("reachMe")}</span>
                <span aria-hidden className="win-dots [&>span]:!size-[9px]">
                  <span />
                  <span />
                  <span />
                </span>
              </div>

              <div className={s.row}>
                <span className={s.icon} style={{ color: "var(--lilac)" }}>
                  <Mail size={23} aria-hidden />
                </span>
                <span className={s.txt}>
                  <span className={cn(s.lb, "mono")}>{common("email")}</span>
                  <TrackedLink channel="email" className={s.val} href={`mailto:${siteConfig.email}`} dir="ltr">
                    {siteConfig.email}
                  </TrackedLink>
                </span>
                <CopyButton
                  text={siteConfig.email}
                  channel="copy_email"
                  ariaLabel={`${common("copy")} ${siteConfig.email}`}
                />
              </div>
              <div className={s.sep} />

              <div className={s.row}>
                <span className={s.icon} style={{ color: "var(--brand-wa)" }}>
                  <WhatsAppIcon size={23} />
                </span>
                <span className={s.txt}>
                  <span className={cn(s.lb, "mono")}>WhatsApp · {t("whatsappHint")}</span>
                  <TrackedLink
                    channel="whatsapp"
                    className={s.val}
                    href={startProjectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                  >
                    @{siteConfig.whatsappUsername}
                  </TrackedLink>
                </span>
                <CopyButton
                  text={siteConfig.whatsappUsername}
                  channel="whatsapp"
                  ariaLabel={`${common("copy")} WhatsApp`}
                />
              </div>
              <div className={s.sep} />

              <TrackedLink channel="linkedin" className={s.row} href={linkedin.url} target="_blank" rel="noopener">
                <span className={s.icon} style={{ color: "var(--brand-blue)" }}>
                  <LinkedInIcon size={23} />
                </span>
                <span className={s.txt}>
                  <span className={cn(s.lb, "mono")}>LinkedIn</span>
                  <span className={s.val} dir="ltr">
                    {linkedin.handle}
                  </span>
                </span>
                <ArrowUpRight className={s.arr} size={20} aria-hidden />
              </TrackedLink>
              <div className={s.sep} />

              <TrackedLink channel="github" className={s.row} href={github.url} target="_blank" rel="noopener">
                <span className={s.icon} style={{ color: "var(--text)" }}>
                  <GitHubIcon size={23} />
                </span>
                <span className={s.txt}>
                  <span className={cn(s.lb, "mono")}>GitHub</span>
                  <span className={s.val} dir="ltr">
                    github.com/{github.handle}
                  </span>
                </span>
                <ArrowUpRight className={s.arr} size={20} aria-hidden />
              </TrackedLink>
            </div>
          </div>
        </div>

        <div className={cn(s.marq, "up-item")} aria-hidden dir="ltr">
          <div className={cn("track disp", s.marqTrack)}>
            {Array.from({ length: 4 }).flatMap((_, r) =>
              marquee.map((w, i) => (
                <span key={`${r}-${i}`} className={cn("contents", r >= 2 && s.extra)}>
                  <span className={(r + i) % 2 ? "m-out" : undefined}>{w}</span>
                  <span style={{ color: MARQ_COLORS[(r * 2 + i) % 4] }}>✦</span>
                </span>
              )),
            )}
          </div>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-5 border-t border-line pt-7 max-sm:flex-col max-sm:items-start max-sm:gap-3 max-sm:pt-6">
          <span className="mono text-[13px] leading-relaxed text-muted2 max-sm:text-xs">
            {t.rich("copyright", { year: () => <CurrentYear initial={new Date().getFullYear()} /> })}
          </span>
          <BackToTopLink className={cn(s.top, "mono")}>{common("backToTop")}</BackToTopLink>
        </footer>
      </div>
    </section>
  );
}
