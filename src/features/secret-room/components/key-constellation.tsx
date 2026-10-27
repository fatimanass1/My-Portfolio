import { KEY_GLINTS, KEY_PATH, KEY_RING, KEY_STARS, KEY_TRANSFORM } from "../data/constellation";
import s from "./secret-room.module.css";

/** A four-point sparkle centred on (x, y). The transform lives on a wrapper so the CSS animation can own the path's. */
function Glint({ x, y, size, delay }: { x: number; y: number; size: number; delay: string }) {
  const k = size * 0.09;
  const d = `M0 ${-size} Q ${k} ${-k} ${size} 0 Q ${k} ${k} 0 ${size} Q ${-k} ${k} ${-size} 0 Q ${-k} ${-k} 0 ${-size} Z`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className={s.glint} d={d} fill="#fff" style={{ animationDelay: delay }} />
    </g>
  );
}

/** The inside of the room's constellation <svg viewBox="0 0 420 200">: the tilted key. */
export function KeyConstellation() {
  return (
    <>
      <defs>
        <radialGradient id="keyHalo">
          <stop offset="0" stopColor="#E8F7C4" stopOpacity=".9" />
          <stop offset=".45" stopColor="#BEE27C" stopOpacity=".28" />
          <stop offset="1" stopColor="#BEE27C" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform={KEY_TRANSFORM}>
        {/* soft wide line under the main line */}
        <path
          d={KEY_PATH}
          fill="none"
          stroke="#BEE27C"
          strokeOpacity=".12"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* the main line draws itself */}
        <path
          className={s.line}
          pathLength={1}
          d={KEY_PATH}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* dotted ring inside the bow, no stars on it */}
        <circle
          cx={KEY_RING.cx}
          cy={KEY_RING.cy}
          r={KEY_RING.r}
          fill="none"
          stroke="rgba(190,226,124,.4)"
          strokeDasharray="2 4.5"
        />
        {KEY_STARS.map(([x, y, r], i) => (
          <g key={i} className={s.star} style={{ animationDelay: `${0.3 + i * 0.09}s` }}>
            <circle cx={x} cy={y} r={r * 3.4} fill="url(#keyHalo)" opacity=".55" />
            <circle
              className={s.tw}
              style={{ animationDelay: `-${((i * 0.37) % 3).toFixed(2)}s` }}
              cx={x}
              cy={y}
              r={r}
              fill="#fff"
            />
            <circle cx={x} cy={y} r={r * 0.45} fill="#FFFDF2" />
          </g>
        ))}
        {KEY_GLINTS.map(([x, y, size, delay]) => (
          <Glint key={`${x}-${y}`} x={x} y={y} size={size} delay={delay} />
        ))}
      </g>
    </>
  );
}
