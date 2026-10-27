import { CONST_VIEWBOX, KEY_PATH, KEY_RING, KEY_ROTATION, KEY_STARS, rotateKey } from "../data/constellation";

type BadgeText = {
  tag: string;
  lines: string[];
  explorer: string;
  question: string;
  host: string;
  rtl: boolean;
};

/**
 * Draws a 1080×1920 story-sized badge ("I found Fatima's secret room")
 * on a canvas and returns it as a PNG data URL.
 */
export async function drawBadge(text: BadgeText, accent: string, number: number, name: string): Promise<string> {
  await document.fonts?.ready;

  const W = 1080;
  const H = 1920;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const g = canvas.getContext("2d");
  if (!g) throw new Error("Canvas not supported");

  // night sky
  const bg = g.createRadialGradient(W / 2, H * 0.28, 40, W / 2, H * 0.28, H * 0.95);
  bg.addColorStop(0, "#2C2452");
  bg.addColorStop(0.45, "#13101F");
  bg.addColorStop(1, "#07080A");
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);
  for (let k = 0; k < 280; k++) {
    g.globalAlpha = Math.random() * 0.8 + 0.2;
    g.fillStyle = "#ffffff";
    g.beginPath();
    g.arc(Math.random() * W, Math.random() * H, Math.random() * 1.8 + 0.4, 0, Math.PI * 2);
    g.fill();
  }
  g.globalAlpha = 1;

  // constellation
  const sc = 1.6;
  const ox = (W - CONST_VIEWBOX.w * sc) / 2;
  const oy = 330;
  const P = (x: number, y: number): [number, number] => [ox + x * sc, oy + y * sc];
  g.strokeStyle = accent;
  g.lineWidth = 5;
  g.lineCap = "round";
  g.lineJoin = "round";
  g.shadowColor = accent;
  g.shadowBlur = 24;
  // The key is drawn upright (KEY_PATH) and tilted around its centre, exactly like the SVG in the room.
  g.save();
  g.translate(...P(KEY_ROTATION.cx, KEY_ROTATION.cy));
  g.rotate((KEY_ROTATION.deg * Math.PI) / 180);
  g.scale(sc, sc);
  g.translate(-KEY_ROTATION.cx, -KEY_ROTATION.cy);
  g.lineWidth = 5 / sc;
  g.stroke(new Path2D(KEY_PATH));
  g.shadowBlur = 0;
  g.lineWidth = 2 / sc;
  g.strokeStyle = "rgba(190,226,124,.45)";
  g.setLineDash([2, 4.5]);
  g.beginPath();
  g.arc(KEY_RING.cx, KEY_RING.cy, KEY_RING.r, 0, Math.PI * 2);
  g.stroke();
  g.restore();
  g.fillStyle = "#ffffff";
  g.shadowColor = "#ffffff";
  g.shadowBlur = 18;
  for (const [x, y, r] of KEY_STARS) {
    const [px, py] = P(...rotateKey(x, y));
    g.beginPath();
    g.arc(px, py, r * 1.4, 0, Math.PI * 2);
    g.fill();
  }

  // text
  g.shadowBlur = 0;
  g.textAlign = "center";
  g.direction = text.rtl ? "rtl" : "ltr";
  const mono = getComputedStyle(document.documentElement).getPropertyValue("--font-geist-mono") || "monospace";
  const disp = getComputedStyle(document.documentElement).getPropertyValue("--font-bricolage") || "sans-serif";
  const sans = getComputedStyle(document.documentElement).getPropertyValue("--font-geist") || "sans-serif";
  const arabicDisp = getComputedStyle(document.documentElement).getPropertyValue("--font-alexandria") || "sans-serif";
  const arabicSans = getComputedStyle(document.documentElement).getPropertyValue("--font-plex-arabic") || "sans-serif";

  g.fillStyle = accent;
  g.font = `500 30px ${mono}, ${arabicSans}`;
  g.fillText(`✦  ${text.tag}  ✦`, W / 2, 860);

  g.font = `800 ${text.rtl ? 110 : 124}px ${disp}, ${arabicDisp}`;
  text.lines.forEach((line, j) => {
    g.fillStyle = j === 1 ? accent : "#EDF1EA";
    g.fillText(line, W / 2, 1030 + j * 140);
  });

  g.fillStyle = "#B9C1B6";
  g.font = `600 46px ${sans}, ${arabicSans}`;
  g.fillText(`${text.explorer}${number}${name ? `  ·  ${name}` : ""}`, W / 2, 1460);

  g.fillStyle = "#EDF1EA";
  g.font = `600 44px ${sans}, ${arabicSans}`;
  g.fillText(text.question, W / 2, 1700);

  g.fillStyle = "#9BA39A";
  g.font = `500 32px ${mono}`;
  g.fillText(text.host, W / 2, 1770);

  return canvas.toDataURL("image/png");
}
