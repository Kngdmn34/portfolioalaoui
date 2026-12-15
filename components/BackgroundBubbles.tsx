import type { CSSProperties } from "react";

type Bubble = {
  id: string;
  /** Diameter; vw keeps it proportional to the window. */
  size: string;
  top: string;
  left: string;
  tone: "accent" | "cool";
  blur: number;
  /** Seconds. Long, prime-ish durations keep the motion from syncing up. */
  duration: number;
  /** Negative so each bubble starts partway through its own path. */
  delay: number;
  /** Three drift offsets (x, y) in px. */
  drift: [number, number, number, number, number, number];
  /** Scale at the first and second drift points. */
  scale: [number, number];
  /** Hidden on small screens to keep the phone GPU calm. */
  compact?: boolean;
};

const BUBBLES: Bubble[] = [
  {
    id: "a",
    size: "clamp(360px, 44vw, 640px)",
    top: "-16%",
    left: "-12%",
    tone: "accent",
    blur: 90,
    duration: 42,
    delay: -11,
    drift: [140, -70, -60, 120, 100, 50],
    scale: [1.08, 0.94],
  },
  {
    id: "b",
    size: "clamp(320px, 38vw, 520px)",
    top: "48%",
    left: "58%",
    tone: "cool",
    blur: 100,
    duration: 48,
    delay: -23,
    drift: [-120, 60, 70, -90, -80, -50],
    scale: [0.92, 1.07],
  },
  {
    id: "c",
    size: "clamp(240px, 30vw, 400px)",
    top: "4%",
    left: "52%",
    tone: "accent",
    blur: 70,
    duration: 34,
    delay: -6,
    drift: [90, 80, -110, 40, 50, -100],
    scale: [1.05, 0.96],
    compact: true,
  },
  {
    id: "d",
    size: "clamp(260px, 32vw, 440px)",
    top: "58%",
    left: "2%",
    tone: "cool",
    blur: 95,
    duration: 44,
    delay: -31,
    drift: [110, -90, -50, 70, 70, 110],
    scale: [0.95, 1.06],
  },
  {
    id: "e",
    size: "clamp(180px, 22vw, 300px)",
    top: "30%",
    left: "28%",
    tone: "accent",
    blur: 60,
    duration: 28,
    delay: -14,
    drift: [-80, 60, 90, -50, -40, 90],
    scale: [1.06, 0.94],
    compact: true,
  },
  {
    id: "f",
    size: "clamp(160px, 20vw, 280px)",
    top: "74%",
    left: "42%",
    tone: "cool",
    blur: 55,
    duration: 31,
    delay: -4,
    drift: [70, -70, -90, 60, 60, 80],
    scale: [0.93, 1.05],
    compact: true,
  },
];

function bubbleStyle(bubble: Bubble): CSSProperties {
  const [x1, y1, x2, y2, x3, y3] = bubble.drift;
  return {
    width: bubble.size,
    height: bubble.size,
    top: bubble.top,
    left: bubble.left,
    filter: `blur(${bubble.blur}px)`,
    animationDuration: `${bubble.duration}s`,
    animationDelay: `${bubble.delay}s`,
    background:
      bubble.tone === "accent"
        ? "radial-gradient(circle at 38% 34%, rgb(var(--accent-rgb) / var(--bubble-a)), rgb(var(--accent-rgb) / 0) 70%)"
        : "radial-gradient(circle at 38% 34%, rgb(var(--bubble-cool) / var(--bubble-b)), rgb(var(--bubble-cool) / 0) 70%)",
    "--bx1": `${x1}px`,
    "--by1": `${y1}px`,
    "--bx2": `${x2}px`,
    "--by2": `${y2}px`,
    "--bx3": `${x3}px`,
    "--by3": `${y3}px`,
    "--bs1": `${bubble.scale[0]}`,
    "--bs2": `${bubble.scale[1]}`,
  } as CSSProperties;
}

/**
 * Decorative backdrop: a handful of very soft, slowly drifting ink-and-emerald
 * bubbles behind the dossier. Purely presentational, so it stays out of the
 * accessibility tree and never intercepts pointer input. Motion is CSS-only and
 * disabled under `prefers-reduced-motion`.
 */
export function BackgroundBubbles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {BUBBLES.map((bubble) => (
        <span
          key={bubble.id}
          className={bubble.compact ? "bubble bubble--optional" : "bubble"}
          style={bubbleStyle(bubble)}
        />
      ))}
    </div>
  );
}
