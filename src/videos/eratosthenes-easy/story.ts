// Video 153 eratosthenes ukur keliling Bumi tongkat+bayangan Aleksandria-Syene c.240 SM, stadia diperdebatkan.
// Setup alexandria/syene/geometry/payoff Mesir kuno koheren, shot terbang S3. Dissolve 10f.
// Hook frame 0: tongkat raksasa + bayangan + bola Bumi, papan ONE STICK WHOLE EARTH, duo besar.
// File di-generate gen-story.py — edit shot di gen-story.py lalu jalankan ulang.
export const FPS = 30;
export const TOTAL = 1632;
export const D0 = 0;
export const SIGN_X = 0; // compat build.ts
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const smootherstep = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;
export const lerp3 = (a: V3, b: V3, k: number): V3 =>
  [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];

export type CharDef = { name: string; scale: number };
export const CHARACTERS: Record<string, CharDef> = {
  raka: { name: "Raka (penjelajah/pencerita)", scale: 0.97 },
  tommy: { name: "Tommy (skeptis)", scale: 1.0 },
  phillips: { name: "Eratosthenes pustakawan", scale: 1.0 },
  nav: { name: "Surveyor bematist", scale: 0.98 },
};
export const charDef = (id: string): CharDef => {
  const c = CHARACTERS[id];
  if (!c) throw new Error(`CharDef tidak dikenal: "${id}"`);
  return c;
};
export type CastMember = { who: string; action: string; pos: V3; rotY?: number; scale?: number };
export const CAST: Record<number, CastMember[]> = {
  1: [{ who: "raka", action: "point", pos: [-0.402, 0, 0.55] }, { who: "tommy", action: "shock", pos: [0.41, 0, 0.45] }],
  2: [{ who: "raka", action: "point", pos: [-0.405, 0, 0.5] }, { who: "tommy", action: "shock", pos: [0.43, 0, 0.4] }],
  3: [{ who: "tommy", action: "shock", pos: [-1.55, 0, 0.35] }, { who: "raka", action: "point", pos: [-0.405, 0, 0.45] }, { who: "nav", action: "point", pos: [0.65, 0, -0.1] }, { who: "phillips", action: "idle", pos: [1.55, 0, 0.3] }],
  4: [{ who: "raka", action: "point", pos: [-0.405, 0, 0.5] }, { who: "tommy", action: "shock", pos: [0.43, 0, 0.42] }],
  5: [{ who: "tommy", action: "point", pos: [-0.4, 0, 0.55] }, { who: "raka", action: "cross", pos: [0.41, 0, 0.45] }],
  6: [{ who: "raka", action: "point", pos: [-0.405, 0, 0.5] }, { who: "tommy", action: "idle", pos: [0.43, 0, 0.42] }],
  7: [{ who: "raka", action: "point", pos: [-0.408, 0, 0.45] }, { who: "tommy", action: "shock", pos: [0.44, 0, 0.38] }],
  8: [{ who: "tommy", action: "point", pos: [-0.4, 0, 0.55] }, { who: "raka", action: "idle", pos: [0.41, 0, 0.45] }],
  9: [{ who: "raka", action: "point", pos: [-0.406, 0, 0.48] }, { who: "tommy", action: "shock", pos: [0.43, 0, 0.4] }, { who: "nav", action: "idle", pos: [0.92, 0, -0.5] }],
  10: [{ who: "tommy", action: "point", pos: [-0.4, 0, 0.55] }, { who: "raka", action: "idle", pos: [0.41, 0, 0.45] }],
  11: [{ who: "raka", action: "point", pos: [-0.4, 0, 0.52] }, { who: "tommy", action: "idle", pos: [0.42, 0, 0.44] }],
  12: [{ who: "raka", action: "point", pos: [-0.406, 0, 0.48] }, { who: "tommy", action: "idle", pos: [0.43, 0, 0.42] }, { who: "phillips", action: "idle", pos: [1.05, 0, -0.55] }],
  13: [{ who: "raka", action: "point", pos: [-0.408, 0, 0.45] }, { who: "tommy", action: "shock", pos: [0.44, 0, 0.4] }],
  14: [{ who: "tommy", action: "point", pos: [-0.54, 0, 0.52] }, { who: "raka", action: "wave", pos: [0.41, 0, 0.5] }, { who: "phillips", action: "idle", pos: [1.05, 0, -0.45] }, { who: "nav", action: "idle", pos: [-1.08, 0, -0.5] }],
  15: [{ who: "raka", action: "wave", pos: [-0.41, 0, 0.5] }, { who: "tommy", action: "point", pos: [0.54, 0, 0.52] }, { who: "phillips", action: "idle", pos: [-1.05, 0, -0.45] }]
};
export const castFor = (id: number): (CastMember & { rotY: number })[] =>
  (CAST[id] ?? []).map((m) => { charDef(m.who); return { ...m, rotY: 0 }; });

export type ShotDef = {
  n: number; a: number; b: number; light: "day" | "golden";
  setup: "alexandria" | "syene" | "geometry" | "payoff"; name: string;
  camA: V3; camB: V3; lookA: V3; lookB: V3; fov: number;
  onetake: { carry: string; inFrame: string; concept: string };
};
export const SHOTS: ShotDef[] = [
  { n: 1, a: 0, b: 117, light: "day", setup: "alexandria", name: "HOOK satu tongkat Bumi utuh duo besar",
    camA: [0.15, 1.45, 3.97], camB: [0.05, 1.38, 3.67], lookA: [0, 1.18, -0.55], lookB: [0, 1.15, -0.55], fov: 52,
    onetake: { carry: "HOOK tongkat", inFrame: "HOOK tongkat", concept: "HOOK satu tongkat Bumi utuh duo besar" } },
  { n: 2, a: 118, b: 183, light: "day", setup: "geometry", name: "Because bayangan melengkung Bumi bulat",
    camA: [0.55, 1.55, 3.77], camB: [0.42, 1.48, 2.9], lookA: [0, 1.25, -0.7], lookB: [0, 1.22, -0.7], fov: 50,
    onetake: { carry: "because", inFrame: "because", concept: "Because bayangan melengkung Bumi bulat" } },
  { n: 3, a: 184, b: 453, light: "day", setup: "alexandria", name: "TERBANG perpustakaan Pharos Aleksandria",
    camA: [-1.7, 1.95, 4.7], camB: [1.7, 1.8, 4.35], lookA: [-0.9, 1.3, -1.2], lookB: [0.9, 1.25, -1.2], fov: 56,
    onetake: { carry: "terbang library", inFrame: "terbang library", concept: "TERBANG perpustakaan Pharos Aleksandria" } },
  { n: 4, a: 454, b: 542, light: "day", setup: "syene", name: "Sumur Syene sinar lurus ke bawah",
    camA: [-0.5, 1.6, 4.12], camB: [-0.4, 1.52, 3.82], lookA: [-0.1, 1.3, -0.8], lookB: [-0.08, 1.27, -0.8], fov: 52,
    onetake: { carry: "well", inFrame: "well", concept: "Sumur Syene sinar lurus ke bawah" } },
  { n: 5, a: 543, b: 616, light: "day", setup: "syene", name: "Syene tanpa bayangan",
    camA: [0.55, 1.3, 4.02], camB: [0.45, 1.25, 3.74], lookA: [0.05, 1.12, -0.4], lookB: [0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "no shadow", inFrame: "no shadow", concept: "Syene tanpa bayangan" } },
  { n: 6, a: 617, b: 714, light: "day", setup: "alexandria", name: "Aleksandria tongkat berbayang",
    camA: [-0.45, 1.5, 3.82], camB: [-0.35, 1.44, 2.95], lookA: [-0.05, 1.22, -0.65], lookB: [-0.05, 1.2, -0.65], fov: 50,
    onetake: { carry: "shadow", inFrame: "shadow", concept: "Aleksandria tongkat berbayang" } },
  { n: 7, a: 715, b: 775, light: "day", setup: "geometry", name: "Bayangan 7,2 derajat",
    camA: [0.5, 1.62, 3.67], camB: [0.4, 1.55, 2.82], lookA: [0, 1.3, -0.75], lookB: [0, 1.27, -0.75], fov: 50,
    onetake: { carry: "7.2 deg", inFrame: "7.2 deg", concept: "Bayangan 7,2 derajat" } },
  { n: 8, a: 776, b: 904, light: "day", setup: "geometry", name: "Seperlima puluh lingkaran",
    camA: [-0.55, 1.32, 4.02], camB: [-0.45, 1.27, 3.74], lookA: [-0.05, 1.12, -0.4], lookB: [-0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "fiftieth", inFrame: "fiftieth", concept: "Seperlima puluh lingkaran" } },
  { n: 9, a: 905, b: 993, light: "day", setup: "alexandria", name: "Surveyor melangkah 5000 stadia",
    camA: [-0.5, 1.58, 3.92], camB: [-0.4, 1.5, 3.64], lookA: [-0.05, 1.28, -0.7], lookB: [-0.05, 1.25, -0.7], fov: 52,
    onetake: { carry: "5000 stadia", inFrame: "5000 stadia", concept: "Surveyor melangkah 5000 stadia" } },
  { n: 10, a: 994, b: 1132, light: "day", setup: "geometry", name: "Kali lima puluh 250 ribu stadia",
    camA: [0.55, 1.35, 4.02], camB: [0.45, 1.3, 3.74], lookA: [0.05, 1.15, -0.4], lookB: [0.05, 1.12, -0.4], fov: 52,
    onetake: { carry: "x50", inFrame: "x50", concept: "Kali lima puluh 250 ribu stadia" } },
  { n: 11, a: 1133, b: 1210, light: "day", setup: "geometry", name: "40 ribu km nyaris tepat",
    camA: [-0.55, 1.45, 4.07], camB: [-0.45, 1.38, 3.77], lookA: [-0.1, 1.18, -0.6], lookB: [-0.08, 1.15, -0.6], fov: 52,
    onetake: { carry: "40000 km", inFrame: "40000 km", concept: "40 ribu km nyaris tepat" } },
  { n: 12, a: 1211, b: 1343, light: "day", setup: "alexandria", name: "Stadion diperdebatkan gulungan",
    camA: [0.5, 1.55, 3.97], camB: [0.4, 1.48, 3.7], lookA: [0.1, 1.28, -0.8], lookB: [0.08, 1.25, -0.8], fov: 52,
    onetake: { carry: "debated", inFrame: "debated", concept: "Stadion diperdebatkan gulungan" } },
  { n: 13, a: 1344, b: 1424, light: "day", setup: "geometry", name: "Sinar sejajar Bumi melengkung",
    camA: [-0.4, 1.75, 4.32], camB: [-0.3, 1.66, 4.02], lookA: [0, 1.35, -0.9], lookB: [0, 1.32, -0.9], fov: 54,
    onetake: { carry: "parallel rays", inFrame: "parallel rays", concept: "Sinar sejajar Bumi melengkung" } },
  { n: 14, a: 1425, b: 1561, light: "golden", setup: "payoff", name: "Callback satu tongkat Bumi utuh",
    camA: [0.2, 1.5, 4.17], camB: [0.08, 1.4, 3.72], lookA: [0, 1.2, -0.55], lookB: [0, 1.16, -0.55], fov: 52,
    onetake: { carry: "callback", inFrame: "callback", concept: "Callback satu tongkat Bumi utuh" } },
  { n: 15, a: 1562, b: 1631, light: "golden", setup: "payoff", name: "PAYOFF tongkat Bumi CTA suara",
    camA: [-0.2, 1.5, 4.17], camB: [-0.08, 1.4, 3.72], lookA: [0, 1.2, -0.55], lookB: [0, 1.16, -0.55], fov: 52,
    onetake: { carry: "payoff CTA", inFrame: "payoff CTA", concept: "PAYOFF tongkat Bumi CTA suara" } }
];
export const shotAt = (f: number): number => {
  for (let i = SHOTS.length - 1; i >= 0; i--) if (f >= SHOTS[i].a) return SHOTS[i].n;
  return 1;
};
export const camAt = (f: number): { pos: V3; look: V3; fov: number } => {
  const s = SHOTS[shotAt(f) - 1];
  const u = smootherstep((f - s.a) / Math.max(1, s.b - s.a));
  return { pos: lerp3(s.camA, s.camB, u), look: lerp3(s.lookA, s.lookB, u), fov: s.fov };
};
export const lightAt = (f: number): "day" | "golden" => SHOTS[shotAt(f) - 1].light;
export const FLASHES: number[] = [];
export const flashAt = (_f: number): number => 0;
export const shakeAt = (_f: number): number => 0;
export const floatEnv = (_f: number): number => 0; // smooth parah: tanpa micro-wobble
export const fadeAt = (f: number): number => f < TOTAL - 15 ? 0 : smooth((f - (TOTAL - 15)) / 15);

// ---- talk windows (frame); Miles = talk 0 ----
const TALK_RAKA: [number, number][] = [[2, 61], [121, 182], [360, 451], [619, 713], [851, 903], [1060, 1130], [1282, 1342], [1493, 1560]];
const TALK_TOMMY: [number, number][] = [[66, 116], [282, 355], [545, 615], [778, 847], [996, 1055], [1213, 1278], [1427, 1488]];
export const rakaTalking = (f: number): boolean => TALK_RAKA.some(([a, b]) => f >= a && f < b);
export const tommyTalking = (f: number): boolean => TALK_TOMMY.some(([a, b]) => f >= a && f < b);
export const talkAt = (f: number): number => (rakaTalking(f) || tommyTalking(f)) ? rhubarbTalkAt(f) : 0;

// ---- Rhubarb lip-sync (cue -> openness 0/0,5/1); kosong = envelope ----
export const RHUBARB_CUES: [number, number][] = [[0.0,0], [0.53,0.5], [0.59,1], [0.73,0.5], [0.89,0], [1.03,0.5], [1.27,1], [1.41,0.5], [1.65,0], [2.186,0.5], [2.446,0], [2.726,1], [2.826,0.5], [3.126,0], [3.486,0.5], [3.606,1], [3.846,0], [4.024,0.5], [4.224,0], [4.564,0.5], [4.764,1], [5.104,0.5], [5.384,0], [5.594,0.5], [5.804,1], [5.984,0], [6.22,0.5], [6.58,0], [6.96,0.5], [7.26,1], [7.4,0.5], [7.78,0], [8.22,0.5], [8.433,1], [8.647,0.5], [8.86,0], [9.414,0.5], [9.514,1], [10.054,0.5], [10.534,0], [10.714,0.5], [11.014,1], [11.494,0.5], [11.734,0], [12.556,0.5], [12.736,1], [12.916,0.5], [13.176,0], [13.556,0.5], [13.756,1], [14.116,0], [14.336,0.5], [14.496,0], [14.596,0.5], [15.016,0], [15.198,1], [15.318,0.5], [15.658,0], [15.778,0.5], [16.038,0], [16.298,1], [16.598,0.5], [16.838,0], [17.038,0.5], [17.358,1], [17.558,0.5], [17.658,0], [17.818,0.5], [17.998,0], [18.174,1], [18.414,0.5], [18.674,0], [19.014,0.5], [19.434,1], [19.654,0.5], [19.954,0], [20.194,0.5], [20.454,0], [20.639,1], [20.959,0], [21.199,0.5], [21.299,0], [21.519,0.5], [22.059,0], [22.299,1], [22.339,0.5], [22.419,0], [22.619,0.5], [22.859,0], [23.099,1], [23.179,0.5], [23.459,0], [23.908,0.5], [24.108,1], [24.288,0.5], [24.908,0], [25.055,0.5], [25.201,1], [25.348,0.5], [25.548,0], [26.228,0.5], [26.508,0], [26.848,1], [26.948,0.5], [27.288,0], [27.508,0.5], [27.848,1], [28.068,0], [28.373,0.5], [28.633,0], [29.133,0.5], [29.233,1], [29.333,0.5], [29.533,0], [29.873,0.5], [29.953,0], [30.237,1], [30.637,0.5], [30.937,0], [31.017,0.5], [31.217,1], [31.337,0.5], [32.137,0], [32.237,0.5], [32.337,1], [32.437,0.5], [32.637,0], [32.737,0.5], [32.937,0], [33.212,1], [34.132,0.5], [34.225,0], [34.319,0.5], [34.412,1], [34.632,0.5], [34.892,0], [35.799,0.5], [35.952,1], [36.106,0.5], [36.259,0], [36.879,0.5], [36.999,1], [37.119,0.5], [37.219,0], [37.379,0.5], [37.579,0], [37.83,1], [38.79,0.5], [38.883,0], [38.977,0.5], [39.07,1], [39.71,0.5], [40.01,0], [40.448,0.5], [40.608,0], [40.848,1], [40.988,0.5], [41.308,0], [41.588,0.5], [42.108,1], [42.508,0], [42.741,0.5], [42.881,0], [43.161,0.5], [43.561,1], [43.801,0.5], [44.041,0], [44.321,0.5], [44.561,0], [44.877,1], [45.057,0.5], [45.257,0], [45.557,0.5], [45.677,1], [45.797,0], [46.017,0.5], [46.297,0], [46.457,0.5], [46.617,0], [46.877,1], [46.977,0.5], [47.177,0], [47.575,0.5], [47.715,1], [48.195,0.5], [48.495,0], [48.795,0.5], [49.015,1], [49.235,0.5], [49.475,0], [49.963,0.5], [50.223,1], [50.423,0], [50.683,0.5], [50.783,0], [51.063,0.5], [51.403,1], [51.643,0.5], [51.903,0], [52.639,0.5], [52.739,1], [52.899,0.5], [53.159,0], [53.459,0.5], [53.719,1], [53.879,0.5], [54.099,0]];
export const rhubarbTalkAt = (f: number): number => {
  if (RHUBARB_CUES.length === 0) {
    const v = 0.5 + 0.5 * Math.sin(f * 0.85) * Math.sin(f * 0.31 + 1.2);
    return v > 0.72 ? 1 : v > 0.38 ? 0.5 : 0;
  }
  const t = f / FPS;
  let lo = 0, hi = RHUBARB_CUES.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (t < RHUBARB_CUES[mid][0]) hi = mid - 1;
    else if (mid + 1 < RHUBARB_CUES.length && t >= RHUBARB_CUES[mid + 1][0]) lo = mid + 1;
    else return RHUBARB_CUES[mid][1];
  }
  return 0;
};

// ---- ekspresi per shot ----
const EXPR: Record<string, string[]> = {
  raka: ["stern","neutral","stern","stern","stern","neutral","stern","stern","neutral","stern","neutral","stern","stern","grin","grin"],
  tommy: ["shock","stern","shock","shock","shock","shock","neutral","shock","shock","shock","neutral","shock","shock","grin","grin"],
  phillips: ["neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","smile","smile"],
  nav: ["neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","smile","smile"],
};
export const exprAt = (who: string, f: number): string => EXPR[who][shotAt(f) - 1] ?? "neutral";
export const rakaExpr = (f: number): string => exprAt("raka", f);
export const tommyExpr = (f: number): string => exprAt("tommy", f);
export const SHOT_DURATIONS = SHOTS.map((s) => s.b - s.a + 1);
export const CARRY = SHOTS.map((s) => s.onetake.carry);
