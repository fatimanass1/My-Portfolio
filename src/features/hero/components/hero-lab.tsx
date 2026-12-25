"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { play } from "@/shared/sound/use-sound";
import s from "./hero-lab.module.css";

type Props = {
  name: string;
  role: string;
  dir: "ltr" | "rtl";
  labels: {
    tabPrev: string;
    tabCode: string;
    ship: string;
    shipped: string;
    lhP: string;
    tokens: string;
    curName: string;
  };
};

type Tab = "preview" | "code";

const STACK = ["React", "TypeScript", "Next.js"];
const SWATCHES = ["var(--accent)", "#C9B3F5", "#F7B99A", "#8FD3F4"];

const kw = "text-[#F4A6C0]";
const cmp = "text-[#8FD3F4]";
const prop = "text-[#C9B3F5]";
const str = "text-[#F7B99A]";
const txt = "text-[#EDF1EA]";

const delay = (d: number) => ({ animationDelay: `${d}s` }) as CSSProperties;

/**
 * "Interface lab": a mini-site that builds itself, gets "shipped" by a fake cursor, and flips to show its code.
 * Everything is CSS-driven: the 10s story plays once, while the stage is on screen (on phones it sits below the fold).
 */
export function HeroLab({ name, role, dir, labels }: Props) {
  const [tab, setTab] = useState<Tab>("preview");
  const code = tab === "code";
  const stage = useRef<HTMLDivElement>(null);

  // The story plays once, so it waits until someone can see it: the intro is over and the stage is on screen.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const root = document.documentElement;
    let onScreen = false;
    let state: "new" | "waiting" | "started" = "new";

    const update = () => {
      const wait = !onScreen || root.dataset.intro !== "skip";
      if (!wait && state === "waiting") {
        // whatever ran before this was hidden: start from the first frame
        for (const a of el.getAnimations({ subtree: true })) {
          if (a instanceof CSSAnimation && (a.effect as KeyframeEffect).target !== el) a.currentTime = 0;
        }
      }
      if (state !== "started") state = wait ? "waiting" : "started";
      el.toggleAttribute("data-wait", wait);
    };
    const introWatch = new MutationObserver(update);
    introWatch.observe(root, { attributes: true, attributeFilter: ["data-intro"] });
    const io = new IntersectionObserver(
      ([en]) => {
        onScreen = en.intersectionRatio >= 0.4;
        update();
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      introWatch.disconnect();
    };
  }, []);

  const choose = (next: Tab) => {
    play("click");
    setTab(next);
  };

  return (
    <div ref={stage} dir="ltr" className={cn(s.lab, "fade-in")} style={{ "--d": "2.8s" } as CSSProperties}>
      <div className={s.tilt}>
        <div className={s.win}>
          <div className={s.bar}>
            <i style={{ background: "#FF6159" }} aria-hidden />
            <i style={{ background: "#FFBD2E" }} aria-hidden />
            <i style={{ background: "#28C941" }} aria-hidden />
            <span className={cn(s.url, "mono")} aria-hidden>
              fatima.dev
            </span>
            <div className={s.tabs} role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={!code}
                className={cn(s.tab, !code && s.on)}
                onClick={() => choose("preview")}
              >
                {labels.tabPrev}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={code}
                className={cn(s.tab, code && s.on)}
                onClick={() => choose("code")}
              >
                {labels.tabCode}
              </button>
            </div>
          </div>

          <div className={s.body}>
            <div className={cn(s.flip, code && s.code)}>
              <div dir={dir} className={cn(s.face, s.front)} aria-hidden={code}>
                <div className={cn(s.cover, s.bld)} />
                <div className={cn(s.avatar, s.bld, "disp")} style={delay(0.25)}>
                  FN
                </div>
                <div className={s.bld} style={delay(0.5)}>
                  <b className={cn(s.name, "disp")}>{name}</b>
                  <span className={s.role}>{role}</span>
                </div>
                <div dir="ltr" className={cn(s.chips, s.bld)} style={delay(0.75)}>
                  {STACK.map((x) => (
                    <span key={x} className={s.chip}>
                      {x}
                    </span>
                  ))}
                </div>
                <div className={cn(s.ship, s.bld)} style={delay(1)} aria-hidden>
                  {labels.ship}
                </div>
                <div className={s.toast} aria-hidden>
                  <i>
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path
                        d="M2 5.2l2 2L8 3"
                        stroke="#fff"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </i>
                  {labels.shipped}
                </div>
              </div>

              <div className={cn(s.face, s.back, "mono")} aria-hidden={!code}>
                <div>
                  <span className={kw}>export const</span> <span className={cmp}>Hero</span> = () =&gt; (
                </div>
                <div className="pl-3.5">
                  <span className={kw}>&lt;</span>
                  <span className={cmp}>Card</span> <span className={prop}>tilt glow</span>
                  <span className={kw}>&gt;</span>
                </div>
                <div className="pl-7">
                  <span className={kw}>&lt;</span>
                  <span className={cmp}>Avatar</span> <span className={prop}>initials</span>=
                  <span className={str}>&quot;FN&quot;</span> <span className={kw}>/&gt;</span>
                </div>
                <div className="pl-7">
                  <span className={kw}>&lt;h2&gt;</span>
                  <span className={txt}>{name}</span>
                  <span className={kw}>&lt;/h2&gt;</span>
                </div>
                <div className="pl-7">
                  <span className={kw}>&lt;</span>
                  <span className={cmp}>Tags</span> <span className={prop}>list</span>={"{stack}"}{" "}
                  <span className={kw}>/&gt;</span>
                </div>
                <div className="pl-7">
                  <span className={kw}>&lt;</span>
                  <span className={cmp}>Button</span> <span className={prop}>onClick</span>={"{ship}"}
                  <span className={kw}>&gt;</span>
                  <span className={txt}>{labels.ship}</span>
                  <span className={kw}>&lt;/</span>
                  <span className={cmp}>Button</span>
                  <span className={kw}>&gt;</span>
                </div>
                <div className="pl-3.5">
                  <span className={kw}>&lt;/</span>
                  <span className={cmp}>Card</span>
                  <span className={kw}>&gt;</span>
                </div>
                <div>
                  )<span className={s.caret} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={cn(s.sat, s.s1)} aria-hidden>
          <svg width="40" height="40" viewBox="0 0 40 40">
            <circle cx="20" cy="20" r="16" fill="none" stroke="var(--line2)" strokeWidth="4" />
            <circle
              className={s.ring}
              cx="20"
              cy="20"
              r="16"
              fill="none"
              stroke="#28C941"
              strokeWidth="4"
              strokeLinecap="round"
              pathLength={100}
              transform="rotate(-90 20 20)"
            />
            <text x="20" y="24" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text)">
              100
            </text>
          </svg>
          <div>
            <b>Lighthouse</b>
            {labels.lhP}
          </div>
        </div>

        <div className={cn(s.sat, s.s2)} aria-hidden>
          <span className={s.lang}>
            <span>Hello</span>
            <span>أهلاً</span>
          </span>
          <span className="mono text-[11px]">LTR ⇄ RTL</span>
        </div>

        <div className={cn(s.sat, s.s3)} aria-hidden>
          <span className="flex">
            {SWATCHES.map((c) => (
              <i key={c} className={s.sw} style={{ background: c }} />
            ))}
          </span>
          {labels.tokens}
        </div>
      </div>

      <div className={s.cursor} aria-hidden>
        <svg width="22" height="26" viewBox="0 0 22 26" fill="none">
          <path
            d="M3 2l0 18 4.6-4.2 3.2 7.2 3.4-1.5-3.2-7H18L3 2z"
            fill="#C9B3F5"
            stroke="#0B0D0C"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
        <b>{labels.curName}</b>
      </div>
    </div>
  );
}
