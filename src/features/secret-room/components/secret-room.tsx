"use client";

import { CodeXml, FileText, Gift, Mail, Share, X, Zap } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { siteConfig, siteHost, whatsappUrl } from "@/config/site";
import { cn } from "@/lib/cn";
import { SparkleIcon, WhatsAppIcon } from "@/shared/components/brand-icons";
import { TrackedLink } from "@/shared/components/tracked-link";
import { useCopy } from "@/shared/hooks/use-copy";
import { useOverlay } from "@/shared/hooks/use-overlay";
import { play } from "@/shared/sound/use-sound";
import { useUi } from "@/shared/stores/ui-store";
import { OWN_STAR } from "../data/constellation";
import { useConstellationFlight } from "../hooks/use-constellation-flight";
import { useSky } from "../hooks/use-sky";
import { drawBadge } from "../utils/draw-badge";
import { FlightLayer } from "./flight-layer";
import { KeyConstellation } from "./key-constellation";
import s from "./secret-room.module.css";

const TECH = [
  "Next.js 16",
  "React 19 + Compiler",
  "TypeScript",
  "Tailwind CSS v4",
  "Scroll-driven animations",
  "View Transitions API",
  "Web Audio API",
  "CSS 3D transforms",
  "next-intl + RTL",
  "Canvas API",
  "Zustand",
  "Supabase",
];

/** 110 random twinkling dots, generated once. */
const makeSkyDots = () =>
  Array.from({ length: 110 }, () => {
    const size = (Math.random() * 2.2 + 0.6).toFixed(1);
    return {
      left: `${(Math.random() * 100).toFixed(2)}%`,
      top: `${(Math.random() * 100).toFixed(2)}%`,
      width: `${size}px`,
      height: `${size}px`,
      animationDelay: `-${(Math.random() * 3).toFixed(2)}s`,
      animationDuration: `${(2 + Math.random() * 3).toFixed(2)}s`,
    } satisfies CSSProperties;
  });

/** The easter-egg room. Loaded only when someone finds it. */
export default function SecretRoom() {
  const t = useTranslations("secretRoom");
  const common = useTranslations("common");
  const locale = useLocale();
  const flightFrom = useUi((st) => st.secretRoom.flightFrom);
  const close = useUi((st) => st.closeSecretRoom);
  const openCv = useUi((st) => st.openCv);

  const constRef = useRef<SVGSVGElement>(null);
  const flight = useConstellationFlight(flightFrom, constRef);
  const sky = useSky();
  const [dots] = useState(makeSkyDots);
  const code = useCopy();
  const giftWhatsapp = whatsappUrl(t("gift.whatsappText", { code: siteConfig.secretCode }));
  const [badgeUrl, setBadgeUrl] = useState<string | null>(null);
  const [drawing, setDrawing] = useState(false);

  // The key's twinkles / glints loop forever: stop them while the tab is hidden (the room itself is unmounted when closed).
  useEffect(() => {
    const el = constRef.current;
    const sync = () => el?.toggleAttribute("data-paused", document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  const room = useRef<HTMLDivElement>(null);
  const badge = useRef<HTMLDivElement>(null);
  useOverlay(true, close, room);
  useOverlay(badgeUrl !== null, () => setBadgeUrl(null), badge);

  const makeBadge = async () => {
    setDrawing(true);
    try {
      const url = await drawBadge(
        {
          tag: t("badge.tag"),
          lines: t.raw("badge.lines") as string[],
          explorer: t("badge.explorer"),
          question: t("badge.question"),
          host: siteHost,
          rtl: locale === "ar",
        },
        siteConfig.accent,
        sky.explorerNumber,
        sky.mine?.name ?? sky.name.trim(),
      );
      setBadgeUrl(url);
      play("chime");
    } catch {
      play("err");
    } finally {
      setDrawing(false);
    }
  };

  return (
    <>
      <FlightLayer stars={flight.stars} rect={flight.rect} go={flight.go} />

      <div
        ref={room}
        tabIndex={-1}
        className={cn(s.room, "outline-none", flight.viaFlight && s.via, flight.phase === "measuring" && s.measuring)}
        role="dialog"
        aria-modal="true"
        aria-label={t("title")}
      >
        <button type="button" className={s.close} onClick={close} aria-label={common("close")}>
          <X size={18} aria-hidden />
        </button>

        <div className={s.sky} aria-hidden>
          {dots.map((d, i) => (
            <span key={i} className={s.dot} style={d} />
          ))}
          <span className={cn(s.fstar, s.own)} style={{ left: `${OWN_STAR.x}%`, top: `${OWN_STAR.y}%` }}>
            <i />
            <b className="mono">{common("first")}</b>
          </span>
          {sky.sky.map((st) => {
            const isMe = st.id === sky.mine?.id;
            return (
              <span
                key={st.id}
                className={cn(s.fstar, isMe && s.me, isMe && sky.justLit && s.born)}
                style={{ left: `${st.x}%`, top: `${st.y}%` }}
              >
                <i />
                <b className="mono">{st.name}</b>
              </span>
            );
          })}
          <span className={s.shoot} style={{ top: "14%", left: "78%" }} />
          <span className={s.shoot} style={{ top: "36%", left: "96%", animationDelay: "2.1s" }} />
          <span className={s.shoot} style={{ top: "8%", left: "40%", animationDelay: "3.3s" }} />
        </div>

        <svg
          ref={constRef}
          className={cn(s.const, flight.viaFlight && s.drawn)}
          viewBox="0 0 420 200"
          style={{ direction: "ltr" }}
          role="img"
          aria-label={t("constellation")}
        >
          <KeyConstellation />
        </svg>

        <div className={s.card}>
          <span className="mono text-[13px] text-accent">✦ {t("tag")}</span>
          <h2 className="disp m-0 text-[clamp(34px,5vw,60px)] leading-[1.1] font-bold tracking-[-0.03em]">
            {t("title")}
          </h2>
          <p className="m-0 max-w-[720px] text-lg leading-[1.7] text-[#B9C1B6]">{t("text")}</p>
          <span className={s.count}>
            ✦ {t("count.before")}
            <b>{sky.explorerNumber}</b>
            {t("count.after")}
          </span>

          <div className={s.grid}>
            {/* Light a star */}
            <div className={s.tile}>
              <span className={s.icon} style={{ color: "#FBEBDD" }}>
                <SparkleIcon size={22} />
              </span>
              <h3 className="disp m-0 text-[22px] font-[650]">{t("star.title")}</h3>
              <p className={s.tileP}>{t("star.text")}</p>
              {sky.mine ? (
                <span className="mt-auto font-semibold text-accent">{t("star.done")}</span>
              ) : (
                <form onSubmit={sky.light} className="mt-auto flex gap-2">
                  <input
                    className={s.input}
                    type="text"
                    maxLength={20}
                    placeholder={t("star.placeholder")}
                    aria-label={t("star.placeholder")}
                    value={sky.name}
                    onChange={(e) => sky.setName(e.target.value)}
                  />
                  <button type="submit" className={s.copy} disabled={sky.status === "sending"}>
                    {t("star.button")}
                  </button>
                </form>
              )}
              {(sky.status === "error" || sky.status === "rate_limited") && (
                <span role="status" className="text-sm text-[#F4A6C0]">
                  {sky.status === "rate_limited" ? t("star.rateLimited") : t("star.error")}
                </span>
              )}
              <button type="button" className={s.act} onClick={makeBadge} disabled={drawing}>
                <Share size={18} aria-hidden />
                {t("badge.button")}
              </button>
            </div>

            {/* Gift code */}
            <div className={s.tile}>
              <span className={s.icon} style={{ color: "var(--accent)" }}>
                <Gift size={22} strokeWidth={1.8} aria-hidden />
              </span>
              <h3 className="disp m-0 text-[22px] font-[650]">{t("gift.title")}</h3>
              <p className={s.tileP}>
                {/* the important part is coloured, and it is the link that opens a WhatsApp chat with the code already typed */}
                {t.rich("gift.text", {
                  link: (chunks) => (
                    <TrackedLink
                      channel="whatsapp"
                      className={s.giftLink}
                      href={giftWhatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {chunks}
                    </TrackedLink>
                  ),
                })}
              </p>
              <div className={s.code} dir="ltr">
                <span className="mono text-lg font-medium tracking-[.08em] text-[#EDF1EA]">
                  {siteConfig.secretCode}
                </span>
                <button type="button" className={s.copy} onClick={() => code.copy(siteConfig.secretCode)}>
                  {code.copied ? t("gift.copied") : t("gift.copy")}
                </button>
              </div>
            </div>

            {/* Under the hood */}
            <div className={s.tile}>
              <span className={s.icon} style={{ color: "#C9B3F5" }}>
                <CodeXml size={22} strokeWidth={1.8} aria-hidden />
              </span>
              <h3 className="disp m-0 text-[22px] font-[650]">{t("hood.title")}</h3>
              <p className={s.tileP}>{t("hood.text")}</p>
              <div dir="ltr" className="flex flex-wrap gap-1.5">
                {TECH.map((x) => (
                  <span key={x} className={cn(s.chip, "mono")}>
                    {x}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div className={s.tile}>
              <span className={s.icon} style={{ color: "#F7B99A" }}>
                <Zap size={22} strokeWidth={1.8} aria-hidden />
              </span>
              <h3 className="disp m-0 text-[22px] font-[650]">{t("quick.title")}</h3>
              <p className={s.tileP}>{t("quick.text")}</p>
              <div className="flex flex-col gap-2">
                <button type="button" className={s.act} onClick={openCv}>
                  <FileText size={18} aria-hidden />
                  {common("viewCv")}
                </button>
                <a
                  className={s.act}
                  href={whatsappUrl(common("whatsappText"))}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon size={18} style={{ color: "#25D366" }} />
                  WhatsApp
                </a>
                <a className={s.act} href={`mailto:${siteConfig.email}`}>
                  <Mail size={18} color="#C9B3F5" aria-hidden />
                  {common("email")}
                </a>
              </div>
            </div>
          </div>

          <button type="button" className={s.back} onClick={close}>
            {t("back")}
          </button>
        </div>
      </div>

      {badgeUrl && (
        <div
          ref={badge}
          tabIndex={-1}
          className={cn(s.badge, "outline-none")}
          role="dialog"
          aria-modal="true"
          aria-label={t("badge.button")}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- generated data URL */}
          <img src={badgeUrl} alt={t("badge.alt")} />
          <div className="flex flex-wrap justify-center gap-3">
            <a className="btn btn-primary" href={badgeUrl} download="fatima-secret-room.png">
              {t("badge.download")}
            </a>
            <button type="button" className={s.back} style={{ marginTop: 0 }} onClick={() => setBadgeUrl(null)}>
              {common("close")}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
