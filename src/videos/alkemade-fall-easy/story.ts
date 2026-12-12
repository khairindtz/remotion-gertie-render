// Video 160 alkemade-fall Nicholas Alkemade 1944 jatuh tanpa parasut.
// Setup sky/fall/forest/payoff koheren malam pinus salju, shot terbang S3. Dissolve 10f.
// Hook frame 0: Lancaster terbakar raksasa + airman jatuh, papan NO PARACHUTE!, duo besar.
// File di-generate gen-story.py — edit shot di gen-story.py lalu jalankan ulang.
export const FPS = 30;
export const TOTAL = 1826;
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
  phillips: { name: "Nicholas Alkemade RAF", scale: 1.0 },
  nav: { name: "Awak Lancaster", scale: 0.98 },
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
  7: [{ who: "tommy", action: "point", pos: [-0.4, 0, 0.55] }, { who: "raka", action: "shock", pos: [0.44, 0, 0.38] }],
  8: [{ who: "raka", action: "point", pos: [-0.4, 0, 0.55] }, { who: "tommy", action: "idle", pos: [0.41, 0, 0.45] }],
  9: [{ who: "raka", action: "point", pos: [-0.406, 0, 0.48] }, { who: "tommy", action: "shock", pos: [0.43, 0, 0.4] }, { who: "phillips", action: "idle", pos: [0.92, 0, -0.5] }],
  10: [{ who: "tommy", action: "point", pos: [-0.4, 0, 0.55] }, { who: "raka", action: "idle", pos: [0.41, 0, 0.45] }],
  11: [{ who: "raka", action: "point", pos: [-0.4, 0, 0.52] }, { who: "tommy", action: "idle", pos: [0.42, 0, 0.44] }],
  12: [{ who: "tommy", action: "idle", pos: [-0.406, 0, 0.48] }, { who: "raka", action: "idle", pos: [0.43, 0, 0.42] }, { who: "phillips", action: "idle", pos: [1.05, 0, -0.55] }],
  13: [{ who: "raka", action: "point", pos: [-0.408, 0, 0.45] }, { who: "tommy", action: "shock", pos: [0.44, 0, 0.4] }],
  14: [{ who: "tommy", action: "point", pos: [-0.54, 0, 0.52] }, { who: "raka", action: "wave", pos: [0.41, 0, 0.5] }, { who: "phillips", action: "idle", pos: [1.05, 0, -0.45] }, { who: "nav", action: "idle", pos: [-1.08, 0, -0.5] }],
  15: [{ who: "raka", action: "wave", pos: [-0.41, 0, 0.5] }, { who: "tommy", action: "point", pos: [0.54, 0, 0.52] }, { who: "phillips", action: "idle", pos: [-1.05, 0, -0.45] }]
};
export const castFor = (id: number): (CastMember & { rotY: number })[] =>
  (CAST[id] ?? []).map((m) => { charDef(m.who); return { ...m, rotY: 0 }; });

export type ShotDef = {
  n: number; a: number; b: number; light: "night" | "golden";
  setup: "sky" | "fall" | "forest" | "payoff"; name: string;
  camA: V3; camB: V3; lookA: V3; lookB: V3; fov: number;
  onetake: { carry: string; inFrame: string; concept: string };
};
export const SHOTS: ShotDef[] = [
  { n: 1, a: 0, b: 181, light: "night", setup: "sky", name: "HOOK Lancaster terbakar no parachute",
    camA: [0.12, 1.44, 3.2], camB: [0.05, 1.38, 3.02], lookA: [0, 1.18, -0.55], lookB: [0, 1.15, -0.55], fov: 52,
    onetake: { carry: "HOOK", inFrame: "HOOK", concept: "HOOK Lancaster terbakar no parachute" } },
  { n: 2, a: 182, b: 257, light: "night", setup: "forest", name: "Because pinus salju",
    camA: [0.55, 1.55, 3.77], camB: [0.42, 1.48, 2.9], lookA: [0, 1.25, -0.7], lookB: [0, 1.22, -0.7], fov: 50,
    onetake: { carry: "because", inFrame: "because", concept: "Because pinus salju" } },
  { n: 3, a: 258, b: 528, light: "night", setup: "sky", name: "TERBANG Maret 1944 Lancaster",
    camA: [-1.7, 1.95, 4.7], camB: [1.7, 1.8, 4.35], lookA: [-0.9, 1.3, -1.2], lookB: [0.9, 1.25, -1.2], fov: 56,
    onetake: { carry: "terbang", inFrame: "terbang", concept: "TERBANG Maret 1944 Lancaster" } },
  { n: 4, a: 529, b: 595, light: "night", setup: "sky", name: "Parasut terbakar",
    camA: [-0.5, 1.6, 4.12], camB: [-0.4, 1.52, 3.82], lookA: [-0.1, 1.3, -0.8], lookB: [-0.08, 1.27, -0.8], fov: 52,
    onetake: { carry: "parasut", inFrame: "parasut", concept: "Parasut terbakar" } },
  { n: 5, a: 596, b: 686, light: "night", setup: "fall", name: "18000 kaki gelap",
    camA: [0.55, 1.3, 4.02], camB: [0.45, 1.25, 3.74], lookA: [0.05, 1.12, -0.4], lookB: [0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "18000", inFrame: "18000", concept: "18000 kaki gelap" } },
  { n: 6, a: 687, b: 844, light: "night", setup: "fall", name: "About 120 mph pingsan",
    camA: [-0.45, 1.5, 3.82], camB: [-0.35, 1.44, 2.95], lookA: [-0.05, 1.22, -0.65], lookB: [-0.05, 1.2, -0.65], fov: 50,
    onetake: { carry: "120mph", inFrame: "120mph", concept: "About 120 mph pingsan" } },
  { n: 7, a: 845, b: 925, light: "night", setup: "forest", name: "Ground walked away",
    camA: [0.5, 1.62, 3.67], camB: [0.4, 1.55, 2.82], lookA: [0, 1.3, -0.75], lookB: [0, 1.27, -0.75], fov: 50,
    onetake: { carry: "ground", inFrame: "ground", concept: "Ground walked away" } },
  { n: 8, a: 926, b: 1006, light: "night", setup: "forest", name: "Ranting membengkok",
    camA: [-0.55, 1.32, 4.02], camB: [-0.45, 1.27, 3.74], lookA: [-0.05, 1.12, -0.4], lookB: [-0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "ranting", inFrame: "ranting", concept: "Ranting membengkok" } },
  { n: 9, a: 1007, b: 1079, light: "night", setup: "forest", name: "Kasur salju 18 inci",
    camA: [-0.5, 1.58, 3.92], camB: [-0.4, 1.5, 3.64], lookA: [-0.05, 1.28, -0.7], lookB: [-0.05, 1.25, -0.7], fov: 52,
    onetake: { carry: "salju", inFrame: "salju", concept: "Kasur salju 18 inci" } },
  { n: 10, a: 1080, b: 1245, light: "night", setup: "forest", name: "No broken bones",
    camA: [0.55, 1.35, 4.02], camB: [0.45, 1.3, 3.74], lookA: [0.05, 1.15, -0.4], lookB: [0.05, 1.12, -0.4], fov: 52,
    onetake: { carry: "bones", inFrame: "bones", concept: "No broken bones" } },
  { n: 11, a: 1246, b: 1328, light: "night", setup: "forest", name: "3 jam bintang lubang pinus",
    camA: [-0.55, 1.45, 4.07], camB: [-0.45, 1.38, 3.77], lookA: [-0.1, 1.18, -0.6], lookB: [-0.08, 1.15, -0.6], fov: 52,
    onetake: { carry: "bintang", inFrame: "bintang", concept: "3 jam bintang lubang pinus" } },
  { n: 12, a: 1329, b: 1472, light: "night", setup: "payoff", name: "Hormat 4 awak gugur",
    camA: [0.5, 1.55, 3.97], camB: [0.4, 1.48, 3.7], lookA: [0.1, 1.28, -0.8], lookB: [0.08, 1.25, -0.8], fov: 52,
    onetake: { carry: "hormat", inFrame: "hormat", concept: "Hormat 4 awak gugur" } },
  { n: 13, a: 1473, b: 1564, light: "night", setup: "payoff", name: "Sertifikat resmi Jerman",
    camA: [-0.4, 1.75, 4.32], camB: [-0.3, 1.66, 4.02], lookA: [0, 1.35, -0.9], lookB: [0, 1.32, -0.9], fov: 54,
    onetake: { carry: "sertifikat", inFrame: "sertifikat", concept: "Sertifikat resmi Jerman" } },
  { n: 14, a: 1565, b: 1741, light: "night", setup: "payoff", name: "Callback pinus salju sertifikat",
    camA: [0.2, 1.5, 4.17], camB: [0.08, 1.4, 3.72], lookA: [0, 1.2, -0.55], lookB: [0, 1.16, -0.55], fov: 52,
    onetake: { carry: "callback", inFrame: "callback", concept: "Callback pinus salju sertifikat" } },
  { n: 15, a: 1742, b: 1825, light: "night", setup: "payoff", name: "PAYOFF CTA",
    camA: [-0.2, 1.5, 4.17], camB: [-0.08, 1.4, 3.72], lookA: [0, 1.2, -0.55], lookB: [0, 1.16, -0.55], fov: 52,
    onetake: { carry: "payoff CTA", inFrame: "payoff CTA", concept: "PAYOFF CTA" } }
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
export const lightAt = (f: number): "night" | "golden" => SHOTS[shotAt(f) - 1].light;
export const FLASHES: number[] = [];
export const flashAt = (_f: number): number => 0;
export const shakeAt = (_f: number): number => 0;
export const floatEnv = (_f: number): number => 0; // smooth parah: tanpa micro-wobble
export const fadeAt = (f: number): number => f < TOTAL - 15 ? 0 : smooth((f - (TOTAL - 15)) / 15);

// ---- talk windows (frame); Miles = talk 0 ----
const TALK_RAKA: [number, number][] = [[2, 86], [184, 256], [436, 527], [689, 762], [928, 1005], [1161, 1244], [1399, 1471], [1665, 1739]];
const TALK_TOMMY: [number, number][] = [[91, 180], [363, 431], [598, 684], [848, 924], [1082, 1156], [1331, 1394], [1568, 1661]];
export const rakaTalking = (f: number): boolean => TALK_RAKA.some(([a, b]) => f >= a && f < b);
export const tommyTalking = (f: number): boolean => TALK_TOMMY.some(([a, b]) => f >= a && f < b);
export const talkAt = (f: number): number => (rakaTalking(f) || tommyTalking(f)) ? rhubarbTalkAt(f) : 0;

// ---- Rhubarb lip-sync (cue -> openness 0/0,5/1); kosong = envelope ----
export const RHUBARB_CUES: [number, number][] = [[0.0,0], [0.47,0.5], [0.55,1], [1.05,0.5], [1.283,0], [1.517,0.5], [1.75,1], [1.85,0.5], [1.95,0], [2.39,0.5], [2.67,0], [3.027,1], [3.307,0], [3.547,0.5], [3.647,0], [3.767,0.5], [4.287,0], [4.507,1], [4.747,0.5], [5.067,0], [5.247,0.5], [5.427,1], [5.627,0.5], [5.827,0], [6.385,0.5], [6.805,1], [7.065,0.5], [7.325,0], [7.525,0.5], [7.725,1], [7.985,0.5], [8.285,0], [8.673,0.5], [8.933,1], [9.293,0.5], [9.653,0], [10.053,0.5], [10.333,0], [10.593,1], [10.773,0.5], [11.273,0], [11.413,0.5], [11.733,0], [12.089,1], [12.249,0], [12.449,0.5], [12.529,0], [12.649,0.5], [12.729,1], [13.049,0.5], [13.329,0], [13.569,0.5], [14.029,1], [14.349,0], [14.53,0.5], [14.73,0], [15.41,0.5], [15.55,1], [15.83,0.5], [16.05,0], [16.65,0.5], [16.93,1], [17.07,0.5], [17.17,0], [17.713,0.5], [17.833,1], [18.093,0.5], [18.273,0], [18.393,0.5], [18.613,0], [18.833,1], [18.973,0.5], [19.233,0], [19.433,0.5], [19.533,1], [19.693,0], [19.929,0.5], [20.089,0], [20.409,0.5], [20.589,1], [21.189,0.5], [21.389,0], [21.589,0.5], [21.789,1], [22.189,0.5], [22.589,0], [23.921,0.5], [23.981,1], [24.041,0.5], [24.101,0], [24.481,0.5], [24.581,1], [24.881,0.5], [25.021,0], [25.161,0.5], [25.301,0], [25.534,1], [25.634,0.5], [25.774,0], [26.414,0.5], [26.514,1], [26.794,0.5], [27.041,0], [27.287,0.5], [27.534,1], [27.774,0.5], [27.934,0], [28.252,0.5], [28.472,1], [28.832,0.5], [28.972,0], [29.072,0.5], [29.292,1], [29.592,0.5], [30.012,0], [30.372,0.5], [30.652,0], [30.936,1], [31.136,0.5], [31.376,0], [31.956,0.5], [32.116,1], [32.396,0.5], [32.636,0], [32.876,0.5], [33.096,1], [33.216,0.5], [33.396,0], [34.207,0.5], [34.337,1], [34.467,0.5], [34.607,0], [34.807,0.5], [35.007,1], [35.287,0.5], [35.447,0], [36.06,0.5], [36.3,0], [36.48,1], [36.54,0.5], [36.98,0], [37.3,0.5], [37.42,1], [37.56,0.5], [37.78,0], [38.24,0.5], [38.38,0], [38.689,1], [38.849,0.5], [39.049,0], [39.589,0.5], [39.889,0], [40.129,1], [40.189,0.5], [40.409,0], [40.869,0.5], [40.969,1], [41.249,0], [41.615,0.5], [41.735,0], [41.895,0.5], [42.135,0], [42.315,1], [42.395,0.5], [42.655,0], [42.855,0.5], [43.135,1], [43.415,0.5], [43.715,0], [44.372,0.5], [44.492,1], [44.952,0.5], [45.252,0], [45.572,0.5], [45.692,1], [45.792,0.5], [46.032,0], [46.212,0.5], [46.372,0], [46.632,1], [46.812,0], [46.992,0.5], [47.132,0], [47.492,0.5], [47.632,1], [47.692,0.5], [47.992,0], [48.432,0.5], [48.592,1], [48.792,0], [48.832,0.5], [48.992,0], [49.369,0.5], [49.649,1], [49.869,0.5], [50.089,0], [50.729,0.5], [50.929,1], [51.229,0.5], [51.669,0], [51.799,0.5], [51.929,0], [52.258,1], [52.418,0.5], [52.778,0], [52.958,0.5], [53.438,1], [53.818,0.5], [54.138,0], [54.658,0.5], [54.938,1], [55.258,0], [55.513,0.5], [55.873,0], [56.293,0.5], [56.353,1], [56.533,0.5], [56.793,0], [57.193,0.5], [57.253,1], [57.453,0.5], [57.813,0], [58.13,0.5], [58.43,0], [58.65,1], [58.75,0], [58.89,0.5], [58.89,0], [59.37,0.5], [59.43,1], [59.63,0.5], [59.77,0], [59.97,0.5], [60.27,1], [60.37,0.5], [60.65,0]];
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
  raka: ["stern","neutral","stern","stern","stern","neutral","stern","stern","neutral","stern","neutral","neutral","stern","grin","grin"],
  tommy: ["shock","stern","shock","shock","shock","shock","neutral","shock","shock","shock","neutral","neutral","shock","grin","grin"],
  phillips: ["neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","smile","smile"],
  nav: ["neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","smile","smile"],
};
export const exprAt = (who: string, f: number): string => EXPR[who][shotAt(f) - 1] ?? "neutral";
export const rakaExpr = (f: number): string => exprAt("raka", f);
export const tommyExpr = (f: number): string => exprAt("tommy", f);
export const SHOT_DURATIONS = SHOTS.map((s) => s.b - s.a + 1);
export const CARRY = SHOTS.map((s) => s.onetake.carry);
