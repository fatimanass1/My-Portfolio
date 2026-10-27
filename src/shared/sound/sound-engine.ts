/**
 * Tiny UI sound synthesizer (Web Audio API) — no audio files to download.
 * Every sound is a couple of short oscillator "tones".
 */
export type SoundName = "hover" | "click" | "chime" | "whoosh" | "post" | "egg" | "err";

type Wave = OscillatorType;

let ctx: AudioContext | null = null;

function getContext() {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC =
      window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function tone(ac: AudioContext, f1: number, f2: number, dur: number, vol: number, delay = 0, wave: Wave = "sine") {
  const now = ac.currentTime;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = wave;
  osc.frequency.setValueAtTime(f1, now + delay);
  osc.frequency.exponentialRampToValueAtTime(f2, now + delay + dur);
  gain.gain.setValueAtTime(0.0001, now + delay);
  gain.gain.exponentialRampToValueAtTime(vol, now + delay + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(now + delay);
  osc.stop(now + delay + dur + 0.03);
}

const recipes: Record<SoundName, (ac: AudioContext) => void> = {
  hover: (ac) => tone(ac, 1700, 1400, 0.05, 0.012),
  click: (ac) => tone(ac, 540, 280, 0.12, 0.05),
  whoosh: (ac) => tone(ac, 260, 880, 0.28, 0.03),
  err: (ac) => tone(ac, 220, 170, 0.2, 0.04, 0, "triangle"),
  chime: (ac) => {
    tone(ac, 660, 660, 0.3, 0.04, 0, "triangle");
    tone(ac, 990, 990, 0.45, 0.03, 0.09, "triangle");
  },
  post: (ac) => {
    tone(ac, 587, 587, 0.25, 0.04, 0, "triangle");
    tone(ac, 740, 740, 0.25, 0.04, 0.1, "triangle");
    tone(ac, 880, 880, 0.45, 0.04, 0.2, "triangle");
  },
  egg: (ac) => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(ac, f, f, 0.55, 0.035, i * 0.12)),
};

/**
 * Browsers only allow audio after the visitor has interacted with the page. iOS Safari only counts `touchend` /
 * `click` (not `pointerdown`) as an activation, so the context is resumed on every one of them until it is running.
 */
let unlocked = false;
if (typeof window !== "undefined") {
  const events = ["pointerup", "touchend", "click", "keydown"] as const;
  const unlock = () => {
    unlocked = true;
    // iOS mutes Web Audio while the silent switch is on, unless the page declares itself "playback".
    const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
    if (session) session.type = "playback";
    const ac = getContext();
    if (ac?.state === "running") events.forEach((e) => window.removeEventListener(e, unlock, true));
  };
  events.forEach((e) => window.addEventListener(e, unlock, { capture: true, passive: true }));
}

export function playSound(name: SoundName) {
  if (!unlocked && name === "hover") return;
  try {
    const ac = getContext();
    if (!ac) return;
    // A context that is still resuming (first tap on a phone) must be running before tones are scheduled.
    if (ac.state === "running") recipes[name](ac);
    else
      void ac.resume().then(
        () => recipes[name](ac),
        () => {},
      );
  } catch {
    /* audio is a nice-to-have — never break the UI */
  }
}
