// Video 163 dung beetle Milky Way savana malam gaya baru 3D rig Maya/Ben. Setup savanna/arena/planetarium/payoff, shot terbang S3. Dissolve 10f. Hook frame 0 kumbang raksasa+bola di bawah lengkung Milky Way, papan MILKY WAY NAVIGATOR, duo besar.
// File di-generate gen-story.py — edit shot di gen-story.py lalu jalankan ulang.
export const FPS = 30;
export const TOTAL = 1813;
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
  phillips: { name: "Derinkuyu pustakawan", scale: 1.0 },
  nav: { name: "Warga kuno 2", scale: 0.98 },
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
  5: [{ who: "raka", action: "point", pos: [-0.405, 0, 0.5] }, { who: "tommy", action: "idle", pos: [0.43, 0, 0.42] }],
  6: [{ who: "raka", action: "point", pos: [-0.408, 0, 0.45] }, { who: "tommy", action: "shock", pos: [0.44, 0, 0.38] }],
  7: [{ who: "tommy", action: "point", pos: [-0.4, 0, 0.55] }, { who: "raka", action: "idle", pos: [0.41, 0, 0.45] }],
  8: [{ who: "raka", action: "point", pos: [-0.405, 0, 0.5] }, { who: "tommy", action: "shock", pos: [0.43, 0, 0.42] }],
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
  n: number; a: number; b: number; light: "silver" | "silver";
  setup: "savanna" | "arena" | "planetarium" | "payoff"; name: string;
  camA: V3; camB: V3; lookA: V3; lookB: V3; fov: number;
  onetake: { carry: string; inFrame: string; concept: string };
};
export const SHOTS: ShotDef[] = [
  { n: 1, a: 0, b: 172, light: "silver", setup: "savanna", name: "HOOK kumbang Milky Way duo besar",
    camA: [0.15, 1.45, 3.97], camB: [0.05, 1.38, 3.67], lookA: [0, 1.18, -0.55], lookB: [0, 1.15, -0.55], fov: 52,
    onetake: { carry: "HOOK cutaway", inFrame: "HOOK cutaway", concept: "HOOK kumbang Milky Way duo besar" } },
  { n: 2, a: 173, b: 255, light: "silver", setup: "savanna", name: "Because lurus tanpa bulan",
    camA: [0.25, 1.55, 3.77], camB: [0.15, 1.48, 2.9], lookA: [0, 1.25, -0.7], lookB: [0, 1.22, -0.7], fov: 50,
    onetake: { carry: "because", inFrame: "because", concept: "Because lurus tanpa bulan" } },
  { n: 3, a: 256, b: 525, light: "silver", setup: "savanna", name: "TERBANG rival mundur kaki belakang",
    camA: [-1.7, 1.95, 4.7], camB: [1.7, 1.8, 4.35], lookA: [-0.9, 1.3, -1.2], lookB: [0.9, 1.25, -1.2], fov: 56,
    onetake: { carry: "terbang levels", inFrame: "terbang levels", concept: "TERBANG rival mundur kaki belakang" } },
  { n: 4, a: 526, b: 679, light: "silver", setup: "savanna", name: "Escape lurus kegelapan",
    camA: [-0.5, 1.6, 4.12], camB: [-0.4, 1.52, 3.82], lookA: [-0.1, 1.3, -0.8], lookB: [-0.08, 1.27, -0.8], fov: 52,
    onetake: { carry: "stables", inFrame: "stables", concept: "Escape lurus kegelapan" } },
  { n: 5, a: 680, b: 762, light: "silver", setup: "savanna", name: "Moonless tetap lurus",
    camA: [-0.45, 1.5, 3.82], camB: [-0.35, 1.44, 2.95], lookA: [-0.05, 1.22, -0.65], lookB: [-0.05, 1.2, -0.65], fov: 50,
    onetake: { carry: "schools", inFrame: "schools", concept: "Moonless tetap lurus" } },
  { n: 6, a: 763, b: 844, light: "silver", setup: "arena", name: "Topi kardus",
    camA: [0.2, 1.62, 3.67], camB: [0.12, 1.55, 2.82], lookA: [0, 1.3, -0.75], lookB: [0, 1.27, -0.75], fov: 50,
    onetake: { carry: "stone doors", inFrame: "stone doors", concept: "Topi kardus" } },
  { n: 7, a: 845, b: 928, light: "silver", setup: "arena", name: "Topi kardus compass",
    camA: [-0.55, 1.32, 4.02], camB: [-0.45, 1.27, 3.74], lookA: [-0.05, 1.12, -0.4], lookB: [-0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "half ton", inFrame: "half ton", concept: "Topi kardus compass" } },
  { n: 8, a: 929, b: 1028, light: "silver", setup: "arena", name: "Jalur loopy",
    camA: [0.55, 1.35, 4.02], camB: [0.45, 1.3, 3.74], lookA: [0.05, 1.15, -0.4], lookB: [0.05, 1.12, -0.4], fov: 52,
    onetake: { carry: "half ton", inFrame: "half ton", concept: "Jalur loopy" } },
  { n: 9, a: 1029, b: 1089, light: "silver", setup: "arena", name: "Topi transparan",
    camA: [-0.5, 1.58, 3.92], camB: [-0.4, 1.5, 3.64], lookA: [-0.05, 1.28, -0.7], lookB: [-0.05, 1.25, -0.7], fov: 52,
    onetake: { carry: "shafts", inFrame: "shafts", concept: "Topi transparan" } },
  { n: 10, a: 1090, b: 1253, light: "silver", setup: "planetarium", name: "Planetarium skies on off",
    camA: [0.55, 1.35, 4.02], camB: [0.45, 1.3, 3.74], lookA: [0.05, 1.15, -0.4], lookB: [0.05, 1.12, -0.4], fov: 52,
    onetake: { carry: "well", inFrame: "well", concept: "Planetarium skies on off" } },
  { n: 11, a: 1254, b: 1317, light: "silver", setup: "planetarium", name: "Band only lurus",
    camA: [-0.55, 1.45, 4.07], camB: [-0.45, 1.38, 3.77], lookA: [-0.1, 1.18, -0.6], lookB: [-0.08, 1.15, -0.6], fov: 52,
    onetake: { carry: "months", inFrame: "months", concept: "Band only lurus" } },
  { n: 12, a: 1318, b: 1470, light: "silver", setup: "planetarium", name: "18 stars gagal band",
    camA: [0.5, 1.55, 3.97], camB: [0.4, 1.48, 3.7], lookA: [0.1, 1.28, -0.8], lookB: [0.08, 1.25, -0.8], fov: 52,
    onetake: { carry: "1963", inFrame: "1963", concept: "18 stars gagal band" } },
  { n: 13, a: 1471, b: 1554, light: "silver", setup: "savanna", name: "First documented",
    camA: [-0.4, 1.75, 4.32], camB: [-0.3, 1.66, 4.02], lookA: [0, 1.35, -0.9], lookB: [0, 1.32, -0.9], fov: 54,
    onetake: { carry: "rooms", inFrame: "rooms", concept: "First documented" } },
  { n: 14, a: 1555, b: 1727, light: "silver", setup: "payoff", name: "Callback galaxy compass",
    camA: [0.2, 1.5, 4.17], camB: [0.08, 1.4, 3.72], lookA: [0, 1.2, -0.55], lookB: [0, 1.16, -0.55], fov: 52,
    onetake: { carry: "callback", inFrame: "callback", concept: "Callback galaxy compass" } },
  { n: 15, a: 1728, b: 1812, light: "silver", setup: "payoff", name: "PAYOFF Milky Way CTA",
    camA: [-0.2, 1.5, 4.17], camB: [-0.08, 1.4, 3.72], lookA: [0, 1.2, -0.55], lookB: [0, 1.16, -0.55], fov: 52,
    onetake: { carry: "payoff CTA", inFrame: "payoff CTA", concept: "PAYOFF Milky Way CTA" } }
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
export const lightAt = (f: number): "silver" | "silver" => SHOTS[shotAt(f) - 1].light;
export const FLASHES: number[] = [];
export const flashAt = (_f: number): number => 0;
export const shakeAt = (_f: number): number => 0;
export const floatEnv = (_f: number): number => 0; // smooth parah: tanpa micro-wobble
export const fadeAt = (f: number): number => f < TOTAL - 15 ? 0 : smooth((f - (TOTAL - 15)) / 15);

// ---- talk windows (frame); Miles = talk 0 ----
const TALK_RAKA: [number, number][] = [[2, 82], [175, 254], [449, 523], [683, 761], [931, 1027], [1169, 1252], [1402, 1468], [1647, 1726]];
const TALK_TOMMY: [number, number][] = [[87, 170], [370, 444], [593, 678], [847, 926], [1093, 1164], [1320, 1397], [1558, 1642]];
export const rakaTalking = (f: number): boolean => TALK_RAKA.some(([a, b]) => f >= a && f < b);
export const tommyTalking = (f: number): boolean => TALK_TOMMY.some(([a, b]) => f >= a && f < b);
export const talkAt = (f: number): number => (rakaTalking(f) || tommyTalking(f)) ? rhubarbTalkAt(f) : 0;

// ---- Rhubarb lip-sync (cue -> openness 0/0,5/1); kosong = envelope ----
export const RHUBARB_CUES: [number, number][] = [[0.0,0], [0.45,0.5], [0.63,1], [0.91,0.5], [1.15,0], [1.71,0.5], [1.81,1], [1.89,0.5], [2.15,0], [2.35,0.5], [2.51,0], [2.885,1], [3.245,0], [3.485,0.5], [3.565,0], [3.885,0.5], [4.165,1], [4.325,0.5], [4.405,0], [4.685,0.5], [5.005,0], [5.145,1], [5.265,0.5], [5.505,0], [5.987,0.5], [6.067,1], [6.247,0.5], [6.647,0], [7.227,0.5], [7.367,1], [7.527,0.5], [7.827,0], [8.047,0.5], [8.367,0], [8.625,1], [8.865,0.5], [9.125,0], [9.725,0.5], [10.245,1], [10.705,0.5], [10.945,0], [11.245,0.5], [11.545,1], [11.745,0.5], [11.985,0], [12.56,0.5], [12.82,0], [13.06,1], [13.2,0.5], [13.52,0], [13.72,0.5], [13.96,1], [14.14,0.5], [14.42,0], [14.966,0.5], [15.206,0], [15.486,1], [15.566,0.5], [15.746,0], [16.286,0.5], [16.406,1], [16.666,0], [16.906,0.5], [17.026,0], [17.166,0.5], [17.346,0], [17.596,1], [17.696,0.5], [17.876,0], [18.156,0.5], [18.376,1], [18.516,0.5], [18.676,0], [19.156,0.5], [19.316,1], [19.536,0], [19.776,0.5], [19.916,0], [20.316,0.5], [20.656,1], [20.916,0.5], [21.356,0], [21.716,0.5], [22.136,0], [22.356,1], [22.476,0.5], [22.576,0], [23.118,0.5], [23.338,1], [23.558,0], [23.698,0.5], [24.018,0], [24.418,0.5], [24.618,1], [24.778,0.5], [24.978,0], [25.517,0.5], [25.817,1], [26.117,0.5], [26.337,0], [26.497,0.5], [26.677,1], [26.937,0.5], [27.237,0], [27.637,0.5], [27.917,0], [28.24,1], [28.38,0], [28.6,0.5], [28.7,0], [29.08,0.5], [29.34,1], [29.66,0.5], [29.92,0], [30.34,0.5], [30.7,0], [31.031,1], [31.251,0], [31.491,0.5], [31.691,0], [31.931,0.5], [32.271,1], [32.391,0.5], [32.731,0], [33.451,0.5], [33.851,1], [34.051,0], [34.381,0.5], [34.681,0], [34.841,0.5], [35.061,1], [35.301,0], [35.501,0.5], [35.601,0], [35.881,0.5], [36.061,1], [36.181,0], [36.422,0.5], [36.682,0], [36.782,0.5], [37.022,1], [37.302,0.5], [37.682,0], [38.042,0.5], [38.382,1], [38.682,0], [38.964,0.5], [39.404,0], [39.884,0.5], [40.164,1], [40.464,0.5], [40.844,0], [41.104,0.5], [41.404,1], [41.484,0.5], [41.644,0], [42.03,0.5], [42.25,1], [42.35,0.5], [42.51,0], [42.67,0.5], [42.91,0], [43.09,1], [43.23,0.5], [43.35,0], [43.999,0.5], [44.539,1], [44.679,0.5], [44.819,0], [45.079,0.5], [45.459,1], [45.959,0.5], [46.179,0], [46.399,0.5], [46.539,0], [46.728,1], [47.048,0], [47.248,0.5], [47.308,0], [47.468,0.5], [47.628,1], [47.848,0.5], [48.148,0], [48.348,0.5], [48.568,1], [48.828,0], [49.096,0.5], [49.236,0], [49.316,0.5], [49.436,1], [49.656,0.5], [50.276,0], [50.636,0.5], [50.816,1], [51.156,0.5], [51.376,0], [51.923,0.5], [52.103,1], [52.523,0], [52.823,0.5], [53.023,0], [53.263,0.5], [53.543,1], [53.823,0.5], [54.123,0], [54.343,0.5], [54.403,1], [54.603,0], [54.899,0.5], [55.119,0], [55.419,0.5], [55.679,1], [55.979,0.5], [56.299,0], [56.679,0.5], [56.939,1], [57.139,0.5], [57.299,0], [57.681,0.5], [58.001,0], [58.261,1], [58.401,0], [58.541,0.5], [58.581,0], [58.841,0.5], [59.141,1], [59.381,0.5], [59.601,0], [59.881,0.5], [60.041,1], [60.221,0.5], [60.381,0]];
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
