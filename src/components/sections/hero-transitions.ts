/**
 * How each hero world breaks in over the one before it. Every transition is a list of `clip-path`
 * frames in pixels, measured for the hero's current size. Two layers play them: a flat "lead"
 * colour first, then the new scene just behind it, which gives each edge its trim.
 */
type Box = { left: number; top: number; right: number; bottom: number };
export type Transition = {
  /** Background of the lead layer. */
  lead: string;
  leadFrames: Keyframe[];
  sceneFrames: Keyframe[];
  duration: number;
  /** How far the scene runs behind the lead, in ms. */
  lag: number;
};
type Build = (w: number, h: number, art: Box | null) => Transition;

const px = (n: number) => `${n.toFixed(1)}px`;
const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const inOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const outCubic = (t: number) => 1 - (1 - t) ** 3;
const times = (n: number) => Array.from({ length: n + 1 }, (_, i) => i / n);

/** Aurelle: an arched door opens where the artwork stands, then the visitor walks through it. */
const doorway: Build = (w, h, art) => {
  const box = art ?? { left: w * 0.3, right: w * 0.7, top: h * 0.3, bottom: h * 0.75 };
  const arch = (l: number, t: number, r: number, b: number, radius: number) =>
    `inset(${px(t)} ${px(w - r)} ${px(h - b)} ${px(l)} round ${px(radius)} ${px(radius)} 0px 0px)`;
  const doorR = (box.right - box.left) / 2;
  // Wide enough that the arch's curve has passed the top corners.
  const bigR = w * 0.75;
  const frames: Keyframe[] = [
    { clipPath: arch(box.left, box.bottom, box.right, box.bottom, doorR), easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
    { clipPath: arch(box.left, box.top, box.right, box.bottom, doorR), offset: 0.42, easing: "cubic-bezier(0.7, 0, 0.2, 1)" },
    { clipPath: arch(-w * 0.25, -bigR, w * 1.25, h, bigR) },
  ];
  return { lead: "#c0623a", leadFrames: frames, sceneFrames: frames, duration: 1500, lag: 90 };
};

/** Ledgerline: columns climb to a rising chart, pause for a beat, then fill the screen. */
const chart: Build = (w, h) => {
  const values = [0.16, 0.24, 0.2, 0.34, 0.29, 0.46, 0.4, 0.58, 0.7, 0.86];
  const n = values.length;
  const frames = times(36).map((t) => {
    const pts = [`0px ${px(h)}`];
    values.forEach((v, i) => {
      const rise = outCubic(clamp01((t - i * 0.022) / 0.3)) * v;
      const fill = inOut(clamp01((t - 0.48 - i * 0.02) / 0.32));
      const y = px(h * (1 - (rise + (1 - rise) * fill)));
      pts.push(`${px((w * i) / n)} ${y}`, `${px((w * (i + 1)) / n)} ${y}`);
    });
    pts.push(`${px(w)} ${px(h)}`);
    return { clipPath: `polygon(${pts.join(",")})` };
  });
  return { lead: "#9df0c8", leadFrames: frames, sceneFrames: frames, duration: 1500, lag: 110 };
};

/** Halden: glaze poured over the top edge, running down in uneven drips. */
const glaze: Build = (w, h) => {
  const drips = Math.max(4, Math.round(w / 170));
  const speed = (x: number) => {
    const p = x * drips;
    const i = Math.floor(p);
    const seed = Math.abs(Math.sin((i + 1) * 12.9898) * 43758.5453) % 1;
    return Math.sin((p - i) * Math.PI) ** 2 * (0.25 + 0.75 * seed);
  };
  const steps = drips * 12;
  const frames = times(30).map((t) => {
    const run = t ** 1.7;
    const pts = [`${px(w)} ${px(-10)}`, `${px(0)} ${px(-10)}`];
    for (let k = 0; k <= steps; k++) {
      const x = k / steps;
      // The sheet follows; drips run ahead of it and are swallowed at the end.
      const y = h * (1.04 * run + 0.42 * speed(x) * Math.sin(Math.min(1, t * 1.25) * Math.PI * 0.5) * clamp01(t * 3));
      pts.push(`${px(x * w)} ${px(y - 10 * (1 - t))}`);
    }
    return { clipPath: `polygon(${pts.join(",")})` };
  });
  return { lead: "#f6f0e8", leadFrames: frames, sceneFrames: frames, duration: 1600, lag: 120 };
};

/** Odd Hours: the screen shuts like an eye, squints, and opens on somewhere else. */
const blink: Build = (w, h) => {
  const eye = (open: number) => {
    const pts: string[] = [];
    const lid = (x: number) => open * h * 0.86 * (1 - ((x - 0.5) / 0.8) ** 2);
    for (let k = 0; k <= 32; k++) pts.push(`${px((-0.3 + 1.6 * (k / 32)) * w)} ${px(h / 2 - lid(-0.3 + 1.6 * (k / 32)))}`);
    for (let k = 32; k >= 0; k--) pts.push(`${px((-0.3 + 1.6 * (k / 32)) * w)} ${px(h / 2 + lid(-0.3 + 1.6 * (k / 32)))}`);
    return pts.join(",");
  };
  const lids = (open: number) =>
    `polygon(evenodd, 0px 0px, ${px(w)} 0px, ${px(w)} ${px(h)}, 0px ${px(h)}, 0px 0px, ${eye(open)}, 0px 0px)`;
  const ease = "cubic-bezier(0.6, 0, 0.3, 1)";
  return {
    lead: "#141414",
    leadFrames: [
      { clipPath: lids(1), easing: ease },
      { clipPath: lids(0), offset: 0.3 },
      { clipPath: lids(0) },
    ],
    sceneFrames: [
      { clipPath: `polygon(${eye(0)})` },
      { clipPath: `polygon(${eye(0)})`, offset: 0.34, easing: ease },
      { clipPath: `polygon(${eye(0.16)})`, offset: 0.5 },
      { clipPath: `polygon(${eye(0.16)})`, offset: 0.62, easing: ease },
      { clipPath: `polygon(${eye(1)})` },
    ],
    duration: 1400,
    lag: 0,
  };
};

/** PixelWebers: pixels light up red, green and blue from a different point each time, then resolve. */
const pixels: Build = (w, h) => {
  const cell = Math.ceil(Math.max(34, w / 26));
  const cols = Math.ceil(w / cell);
  const rows = Math.ceil(h / cell);
  const ox = Math.random() * cols;
  const oy = Math.random() * rows;
  const far = Math.hypot(Math.max(ox, cols - ox), Math.max(oy, rows - oy));
  const cells = Array.from({ length: cols * rows }, (_, i) => {
    const c = i % cols;
    const r = Math.floor(i / cols);
    return { c, r, at: 0.62 * (Math.hypot(c - ox, r - oy) / far) + 0.36 * Math.random() };
  });
  const frames = times(20).map((t) => {
    const on = cells.filter((p) => p.at <= t && t > 0);
    const d = on.map((p) => `M${p.c * cell} ${p.r * cell}h${cell}v${cell}h${-cell}z`).join("");
    return { clipPath: `path("${d || "M0 0h0"}")` };
  });
  return {
    lead: `repeating-linear-gradient(90deg, var(--color-rgb-r) 0 ${cell}px, var(--color-rgb-g) 0 ${cell * 2}px, var(--color-rgb-b) 0 ${cell * 3}px)`,
    leadFrames: frames,
    sceneFrames: frames,
    duration: 1100,
    lag: 260,
  };
};

export const TRANSITIONS: Record<string, Build> = {
  aurelle: doorway,
  ledgerline: chart,
  halden: glaze,
  oddhours: blink,
  pixelwebers: pixels,
};
