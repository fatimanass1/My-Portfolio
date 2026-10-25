import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { LayersTap } from "./layers-tap";
import s from "./hero.module.css";

type Props = {
  labels: { design: string; code: string; ui: string; hint: string; hire: string };
  name: string;
  role: string;
  dir: "ltr" | "rtl";
};

const dashed = (extra: CSSProperties = {}): CSSProperties => ({ border: "1.5px dashed var(--lilac)", ...extra });
const chip: CSSProperties = {
  fontSize: 11,
  padding: "4px 10px",
  borderRadius: 999,
  background: "var(--chip2)",
  color: "var(--soft)",
};

/** Three stacked layers (design → code → interface) that separate in 3D on hover / tap. */
export function LayersScene({ labels, name, role, dir }: Props) {
  return (
    <LayersTap className={cn(s.lx, "fade-in")} style={{ "--d": "2.8s" } as CSSProperties}>
      <div className={s.shadow} aria-hidden />
      <div className={s.float}>
        <div className={s.iso}>
          {/* 1 · Design wireframe */}
          <div className={cn(s.ly, s.ly1)}>
            <div
              aria-hidden
              className="absolute inset-0 rounded-[26px]"
              style={{
                backgroundImage: "radial-gradient(var(--dot) 1px, transparent 1.4px)",
                backgroundSize: "16px 16px",
              }}
            />
            <div className="absolute inset-[22px] flex flex-col gap-3.5">
              <div className="h-[110px] rounded-2xl" style={dashed()} />
              <div
                className="-mt-[46px] ml-[18px] size-[62px] rounded-full"
                style={dashed({ background: "var(--ly1)" })}
              />
              <div className="h-3.5 w-[70%] rounded-md opacity-80" style={dashed()} />
              <div className="h-2.5 w-[45%] rounded-md opacity-60" style={dashed()} />
              <div className="flex gap-2 opacity-60">
                <div className="h-6 w-[60px] rounded-full" style={dashed()} />
                <div className="h-6 w-[60px] rounded-full" style={dashed()} />
              </div>
              <div className="h-10 rounded-full" style={dashed()} />
            </div>
            <div className={cn(s.lyLabel, "mono")} style={{ color: "var(--lilac)" }}>
              <span />
              {labels.design}
            </div>
          </div>

          {/* 2 · Code */}
          <div className={cn(s.ly, s.ly2)}>
            <div className="mono absolute inset-[22px] flex flex-col gap-[7px] overflow-hidden text-xs leading-normal whitespace-nowrap text-[#B9C1B6]">
              <div className="win-dots mb-2 [&>span]:!size-[9px]">
                <span />
                <span />
                <span />
              </div>
              <div>
                <span className="text-[#F4A6C0]">export const</span> <span className="text-[#8FD3F4]">Card</span> = ()
                =&gt; (
              </div>
              <div className="pl-3.5">
                <span className="text-[#F4A6C0]">&lt;div</span> <span className="text-[#C9B3F5]">className</span>=
                <span className="text-[#F7B99A]">&quot;card&quot;</span>
                <span className="text-[#F4A6C0]">&gt;</span>
              </div>
              <div className="pl-7">
                <span className="text-[#F4A6C0]">&lt;</span>
                <span className="text-[#8FD3F4]">Cover</span> <span className="text-[#F4A6C0]">/&gt;</span>
              </div>
              <div className="pl-7">
                <span className="text-[#F4A6C0]">&lt;</span>
                <span className="text-[#8FD3F4]">Avatar</span> <span className="text-[#C9B3F5]">name</span>=
                <span className="text-[#F7B99A]">&quot;FN&quot;</span> <span className="text-[#F4A6C0]">/&gt;</span>
              </div>
              <div className="pl-7">
                <span className="text-[#F4A6C0]">&lt;h2&gt;</span>
                <span className="text-[#EDF1EA]">{name}</span>
                <span className="text-[#F4A6C0]">&lt;/h2&gt;</span>
              </div>
              <div className="pl-7">
                <span className="text-[#F4A6C0]">&lt;</span>
                <span className="text-[#8FD3F4]">Tags</span> <span className="text-[#C9B3F5]">list</span>={"{stack}"}{" "}
                <span className="text-[#F4A6C0]">/&gt;</span>
              </div>
              <div className="pl-7">
                <span className="text-[#F4A6C0]">&lt;</span>
                <span className="text-[#8FD3F4]">Button</span>
                <span className="text-[#F4A6C0]">&gt;</span>
                <span className="text-[#EDF1EA]">{labels.hire}</span>
                <span className="text-[#F4A6C0]">&lt;/</span>
                <span className="text-[#8FD3F4]">Button</span>
                <span className="text-[#F4A6C0]">&gt;</span>
              </div>
              <div className="pl-3.5">
                <span className="text-[#F4A6C0]">&lt;/div&gt;</span>
              </div>
              <div>
                )<span className={s.caret} />
              </div>
            </div>
            <div className={cn(s.lyLabel, "mono")} style={{ color: "var(--sky)" }}>
              <span />
              {labels.code}
            </div>
          </div>

          {/* 3 · Finished interface */}
          <div className={cn(s.ly, s.ly3)}>
            <div dir={dir} className="absolute inset-[22px] flex flex-col gap-3.5">
              <div className={s.cover} />
              <div
                className="disp ms-[18px] -mt-[46px] flex size-[62px] items-center justify-center rounded-full text-xl font-bold"
                style={{
                  background: "var(--tile2)",
                  border: "3px solid var(--tile2)",
                  boxShadow: "0 0 0 2px var(--accent)",
                  color: "var(--accent-ink)",
                }}
              >
                FN
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="disp text-[22px] leading-tight font-bold tracking-[-0.02em] text-text">{name}</span>
                <span className="text-[13px] text-muted2">{role}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {["React", "TypeScript", "Next.js"].map((x) => (
                  <span key={x} style={chip}>
                    {x}
                  </span>
                ))}
              </div>
              <div className="flex h-10 items-center justify-center rounded-full bg-accent text-sm font-semibold text-[#0B0D0C]">
                {labels.hire}
              </div>
            </div>
            <div className={cn(s.lyLabel, "mono")} style={{ color: "var(--accent-ink)" }}>
              <span />
              {labels.ui}
            </div>
          </div>
        </div>
      </div>

      <span className={cn(s.hint, "mono")}>{labels.hint}</span>

      <div className={s.badge} aria-hidden>
        <div className={s.spin}>
          <svg viewBox="0 0 120 120" width="120" height="120">
            <defs>
              <path id="circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
            </defs>
            <text fontFamily="var(--font-geist-mono), monospace" fontSize="10.5" letterSpacing="3.2" fill="var(--soft)">
              <textPath href="#circ">OPEN TO WORK · FRONTEND DEVELOPER · </textPath>
            </text>
          </svg>
        </div>
        <div className="absolute top-[42px] left-[42px] size-9 rounded-full bg-accent" />
      </div>
    </LayersTap>
  );
}
