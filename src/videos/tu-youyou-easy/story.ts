// Video 154 tu-youyou resep Ge Hong 1600 tahun artemisinin Nobel 2015.
// Setup lab/scroll/extract/payoff koheren, shot terbang S3. Dissolve 10f.
// Hook frame 0: gulungan kuno raksasa + wormwood + vial bercahaya, papan 1,600-YEAR-OLD RECIPE, duo besar.
// File di-generate gen-story.py — edit shot di gen-story.py lalu jalankan ulang.
export const FPS = 30;
export const TOTAL = 1733;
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
  phillips: { name: "TuYouyou pustakawan", scale: 1.0 },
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
  setup: "lab" | "scroll" | "extract" | "payoff"; name: string;
  camA: V3; camB: V3; lookA: V3; lookB: V3; fov: number;
  onetake: { carry: string; inFrame: string; concept: string };
};
export const SHOTS: ShotDef[] = [
  { n: 1, a: 0, b: 146, light: "day", setup: "lab", name: "HOOK resep kuno duo besar",
    camA: [0.15, 1.45, 3.97], camB: [0.05, 1.38, 3.67], lookA: [0, 1.18, -0.55], lookB: [0, 1.15, -0.55], fov: 52,
    onetake: { carry: "HOOK resep", inFrame: "HOOK resep", concept: "HOOK resep kuno duo besar" } },
  { n: 2, a: 147, b: 215, light: "day", setup: "extract", name: "Because rebus hancurkan obat",
    camA: [0.55, 1.55, 3.77], camB: [0.42, 1.48, 2.9], lookA: [0, 1.25, -0.7], lookB: [0, 1.22, -0.7], fov: 50,
    onetake: { carry: "because", inFrame: "because", concept: "Because rebus hancurkan obat" } },
  { n: 3, a: 216, b: 486, light: "day", setup: "lab", name: "TERBANG lab 1969 Project 523",
    camA: [-1.7, 1.95, 4.7], camB: [1.7, 1.8, 4.35], lookA: [-0.9, 1.3, -1.2], lookB: [0.9, 1.25, -1.2], fov: 56,
    onetake: { carry: "terbang lab", inFrame: "terbang lab", concept: "TERBANG lab 1969 Project 523" } },
  { n: 4, a: 487, b: 578, light: "day", setup: "scroll", name: "Gulungan Ge Hong wormwood",
    camA: [-0.5, 1.6, 4.12], camB: [-0.4, 1.52, 3.82], lookA: [-0.1, 1.3, -0.8], lookB: [-0.08, 1.27, -0.8], fov: 52,
    onetake: { carry: "ge hong", inFrame: "ge hong", concept: "Gulungan Ge Hong wormwood" } },
  { n: 5, a: 579, b: 662, light: "day", setup: "scroll", name: "Folklore wormwood",
    camA: [0.55, 1.3, 4.02], camB: [0.45, 1.25, 3.74], lookA: [0.05, 1.12, -0.4], lookB: [0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "folklore", inFrame: "folklore", concept: "Folklore wormwood" } },
  { n: 6, a: 663, b: 730, light: "day", setup: "lab", name: "Rebus gagal panci",
    camA: [-0.45, 1.5, 3.82], camB: [-0.35, 1.44, 2.95], lookA: [-0.05, 1.22, -0.65], lookB: [-0.05, 1.2, -0.65], fov: 50,
    onetake: { carry: "boiled fail", inFrame: "boiled fail", concept: "Rebus gagal panci" } },
  { n: 7, a: 731, b: 797, light: "day", setup: "extract", name: "Panas pecah bahan aktif",
    camA: [0.5, 1.62, 3.67], camB: [0.4, 1.55, 2.82], lookA: [0, 1.3, -0.75], lookB: [0, 1.27, -0.75], fov: 50,
    onetake: { carry: "heat", inFrame: "heat", concept: "Panas pecah bahan aktif" } },
  { n: 8, a: 798, b: 946, light: "day", setup: "extract", name: "Ekstrak dingin eter",
    camA: [-0.55, 1.32, 4.02], camB: [-0.45, 1.27, 3.74], lookA: [-0.05, 1.12, -0.4], lookB: [-0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "cold ether", inFrame: "cold ether", concept: "Ekstrak dingin eter" } },
  { n: 9, a: 947, b: 1028, light: "day", setup: "lab", name: "100 persen parasit hilang",
    camA: [-0.5, 1.58, 3.92], camB: [-0.4, 1.5, 3.64], lookA: [-0.05, 1.28, -0.7], lookB: [-0.05, 1.25, -0.7], fov: 52,
    onetake: { carry: "100 percent", inFrame: "100 percent", concept: "100 persen parasit hilang" } },
  { n: 10, a: 1029, b: 1169, light: "day", setup: "extract", name: "Uji diri sendiri",
    camA: [0.55, 1.35, 4.02], camB: [0.45, 1.3, 3.74], lookA: [0.05, 1.15, -0.4], lookB: [0.05, 1.12, -0.4], fov: 52,
    onetake: { carry: "self test", inFrame: "self test", concept: "Uji diri sendiri" } },
  { n: 11, a: 1170, b: 1255, light: "day", setup: "extract", name: "21 pasien artemisinin",
    camA: [-0.55, 1.45, 4.07], camB: [-0.45, 1.38, 3.77], lookA: [-0.1, 1.18, -0.6], lookB: [-0.08, 1.15, -0.6], fov: 52,
    onetake: { carry: "40000 km", inFrame: "40000 km", concept: "21 pasien artemisinin" } },
  { n: 12, a: 1256, b: 1402, light: "day", setup: "lab", name: "Tanpa doktor Nobel",
    camA: [0.5, 1.55, 3.97], camB: [0.4, 1.48, 3.7], lookA: [0.1, 1.28, -0.8], lookB: [0.08, 1.25, -0.8], fov: 52,
    onetake: { carry: "nobel", inFrame: "nobel", concept: "Tanpa doktor Nobel" } },
  { n: 13, a: 1403, b: 1484, light: "day", setup: "extract", name: "Jutaan selamat malaria",
    camA: [-0.4, 1.75, 4.32], camB: [-0.3, 1.66, 4.02], lookA: [0, 1.35, -0.9], lookB: [0, 1.32, -0.9], fov: 54,
    onetake: { carry: "parallel rays", inFrame: "parallel rays", concept: "Jutaan selamat malaria" } },
  { n: 14, a: 1485, b: 1644, light: "golden", setup: "payoff", name: "Callback resep kuno",
    camA: [0.2, 1.5, 4.17], camB: [0.08, 1.4, 3.72], lookA: [0, 1.2, -0.55], lookB: [0, 1.16, -0.55], fov: 52,
    onetake: { carry: "callback", inFrame: "callback", concept: "Callback resep kuno" } },
  { n: 15, a: 1645, b: 1732, light: "golden", setup: "payoff", name: "PAYOFF resep CTA",
    camA: [-0.2, 1.5, 4.17], camB: [-0.08, 1.4, 3.72], lookA: [0, 1.2, -0.55], lookB: [0, 1.16, -0.55], fov: 52,
    onetake: { carry: "payoff CTA", inFrame: "payoff CTA", concept: "PAYOFF resep CTA" } }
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
const TALK_RAKA: [number, number][] = [[2, 88], [149, 213], [396, 485], [666, 729], [886, 945], [1106, 1167], [1315, 1401], [1572, 1643]];
const TALK_TOMMY: [number, number][] = [[92, 144], [308, 391], [582, 661], [800, 882], [1031, 1101], [1259, 1311], [1487, 1567]];
export const rakaTalking = (f: number): boolean => TALK_RAKA.some(([a, b]) => f >= a && f < b);
export const tommyTalking = (f: number): boolean => TALK_TOMMY.some(([a, b]) => f >= a && f < b);
export const talkAt = (f: number): number => (rakaTalking(f) || tommyTalking(f)) ? rhubarbTalkAt(f) : 0;

// ---- Rhubarb lip-sync (cue -> openness 0/0,5/1); kosong = envelope ----
export const RHUBARB_CUES: [number, number][] = [[0.0,0], [0.45,0.5], [0.53,1], [1.45,0.5], [1.69,0], [2.05,0.5], [2.35,1], [2.57,0.5], [2.79,0], [3.573,0.5], [3.653,1], [3.753,0.5], [4.053,0], [4.433,0.5], [4.553,1], [4.733,0], [4.964,0.5], [5.144,0], [5.484,0.5], [5.624,1], [6.004,0.5], [6.244,0], [6.404,0.5], [6.684,1], [7.004,0], [7.261,0.5], [8.201,0], [8.508,0.5], [8.574,1], [8.641,0.5], [8.941,0], [9.221,0.5], [9.381,1], [9.741,0.5], [9.981,0], [10.445,0.5], [11.005,1], [11.345,0.5], [11.705,0], [11.905,0.5], [12.225,1], [12.665,0.5], [12.925,0], [13.418,0.5], [13.648,1], [13.888,0.5], [14.968,0], [15.235,0.5], [15.281,1], [15.328,0.5], [15.648,0], [16.308,0.5], [16.508,1], [17.068,0.5], [17.408,0], [17.648,0.5], [17.908,1], [18.168,0.5], [18.428,0], [18.788,0.5], [19.208,0], [19.388,1], [19.648,0.5], [20.108,0], [20.268,0.5], [20.768,0], [20.968,1], [21.168,0.5], [21.408,0], [21.548,0.5], [21.848,0], [22.191,1], [22.291,0.5], [22.451,0], [22.751,0.5], [22.891,1], [23.091,0], [23.451,0.5], [23.651,0], [23.831,0.5], [24.111,0], [24.443,1], [24.563,0.5], [24.723,0], [24.923,0.5], [25.223,1], [25.443,0.5], [25.723,0], [26.083,0.5], [26.383,0], [26.671,1], [26.831,0], [27.011,0.5], [27.111,0], [27.591,0.5], [28.031,0], [28.251,1], [28.311,0.5], [28.731,0], [29.151,0.5], [29.351,0], [29.535,1], [29.835,0], [30.035,0.5], [30.115,0], [30.275,0.5], [30.575,1], [30.695,0.5], [30.895,0], [31.175,0.5], [31.415,0], [31.641,1], [31.781,0.5], [31.921,0], [32.061,0.5], [32.321,0], [32.601,1], [32.621,0.5], [32.801,0], [33.181,0.5], [33.521,1], [33.861,0.5], [34.201,0], [34.521,0.5], [34.667,1], [34.814,0.5], [35.474,0], [35.774,0.5], [36.054,1], [36.214,0.5], [36.314,0], [36.851,0.5], [36.991,1], [37.291,0.5], [37.491,0], [37.651,0.5], [37.951,1], [38.251,0.5], [38.391,0], [38.451,0.5], [38.671,0], [39.059,1], [39.639,0.5], [39.779,0], [39.919,0.5], [40.239,1], [40.679,0.5], [41.219,0], [41.439,0.5], [41.679,0], [41.954,1], [42.094,0.5], [42.374,0], [42.494,0.5], [42.774,1], [43.094,0.5], [43.234,0], [43.843,0.5], [44.023,1], [44.383,0], [44.503,0.5], [44.663,0], [44.943,0.5], [45.123,1], [45.263,0.5], [45.483,0], [45.883,0.5], [46.063,1], [46.283,0.5], [46.503,0], [46.918,0.5], [47.158,1], [47.458,0.5], [47.638,0], [47.858,0.5], [48.278,1], [48.638,0.5], [49.018,0], [49.568,0.5], [49.728,1], [50.108,0.5], [50.428,0], [50.848,0.5], [51.368,1], [51.668,0.5], [52.128,0], [52.632,0.5], [52.912,1], [53.192,0], [53.352,0.5], [53.492,0], [54.052,0.5], [54.312,1], [54.472,0.5], [54.692,0], [55.403,0.5], [55.523,0], [55.643,1], [55.683,0.5], [55.903,0], [56.223,0.5], [56.563,1], [56.823,0.5], [57.103,0]];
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
