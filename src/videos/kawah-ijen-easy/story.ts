// Video 150 kawah-ijen regrow kaki/jantung/bagian otak tanpa bekas luka (bukan otak utuh, manusia terbatas).
// Setup crater/vent/lake/payoff satu kawah malam koheren, shot terbang S4. Dissolve 10f.
// Hook frame 0: sungai api biru besar + papan NOT BLUE LAVA, duo besar.
// File di-generate gen-story.py — edit shot di gen-story.py lalu jalankan ulang.
export const FPS = 30;
export const TOTAL = 1688;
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
  phillips: { name: "Penjaga chinampa", scale: 1.0 },
  nav: { name: "Petani chinampa", scale: 0.98 },
};
export const charDef = (id: string): CharDef => {
  const c = CHARACTERS[id];
  if (!c) throw new Error(`CharDef tidak dikenal: "${id}"`);
  return c;
};
export type CastMember = { who: string; action: string; pos: V3; rotY?: number; scale?: number };
export const CAST: Record<number, CastMember[]> = {
  1: [{ who: "raka", action: "point", pos: [-0.402, 0, 0.55] }, { who: "tommy", action: "shock", pos: [0.41, 0, 0.45] }],
  2: [{ who: "tommy", action: "point", pos: [-0.4, 0, 0.55] }, { who: "raka", action: "cross", pos: [0.41, 0, 0.45] }],
  3: [{ who: "raka", action: "point", pos: [-0.405, 0, 0.5] }, { who: "tommy", action: "shock", pos: [0.43, 0, 0.4] }],
  4: [{ who: "tommy", action: "shock", pos: [-1.55, 0, 0.35] }, { who: "raka", action: "point", pos: [-0.405, 0, 0.45] }, { who: "nav", action: "point", pos: [0.65, 0, -0.1] }, { who: "phillips", action: "idle", pos: [1.55, 0, 0.3] }],
  5: [{ who: "raka", action: "point", pos: [-0.405, 0, 0.5] }, { who: "tommy", action: "shock", pos: [0.43, 0, 0.42] }],
  6: [{ who: "tommy", action: "point", pos: [-0.4, 0, 0.55] }, { who: "raka", action: "cross", pos: [0.41, 0, 0.45] }],
  7: [{ who: "raka", action: "point", pos: [-0.405, 0, 0.5] }, { who: "tommy", action: "idle", pos: [0.43, 0, 0.42] }],
  8: [{ who: "raka", action: "point", pos: [-0.408, 0, 0.45] }, { who: "tommy", action: "shock", pos: [0.44, 0, 0.38] }],
  9: [{ who: "tommy", action: "point", pos: [-0.4, 0, 0.55] }, { who: "raka", action: "idle", pos: [0.41, 0, 0.45] }],
  10: [{ who: "raka", action: "point", pos: [-0.406, 0, 0.48] }, { who: "tommy", action: "shock", pos: [0.43, 0, 0.4] }],
  11: [{ who: "tommy", action: "point", pos: [-0.4, 0, 0.55] }, { who: "raka", action: "idle", pos: [0.41, 0, 0.45] }, { who: "phillips", action: "idle", pos: [1.08, 0, -0.5] }],
  12: [{ who: "raka", action: "point", pos: [-0.4, 0, 0.52] }, { who: "tommy", action: "idle", pos: [0.42, 0, 0.44] }, { who: "phillips", action: "idle", pos: [1.05, 0, -0.55] }],
  13: [{ who: "raka", action: "point", pos: [-0.406, 0, 0.48] }, { who: "tommy", action: "idle", pos: [0.43, 0, 0.42] }],
  14: [{ who: "raka", action: "point", pos: [-0.408, 0, 0.45] }, { who: "tommy", action: "wave", pos: [0.44, 0, 0.4] }, { who: "phillips", action: "idle", pos: [1.08, 0, -0.5] }, { who: "nav", action: "idle", pos: [-1.08, 0, -0.5] }],
  15: [{ who: "tommy", action: "point", pos: [-0.54, 0, 0.52] }, { who: "raka", action: "wave", pos: [0.41, 0, 0.5] }, { who: "phillips", action: "idle", pos: [1.05, 0, -0.45] }]
};
export const castFor = (id: number): (CastMember & { rotY: number })[] =>
  (CAST[id] ?? []).map((m) => { charDef(m.who); return { ...m, rotY: 0 }; });

export type ShotDef = {
  n: number; a: number; b: number; light: "night";
  setup: "crater" | "vent" | "lake" | "payoff"; name: string;
  camA: V3; camB: V3; lookA: V3; lookB: V3; fov: number;
  onetake: { carry: string; inFrame: string; concept: string };
};
export const SHOTS: ShotDef[] = [
  { n: 1, a: 0, b: 81, light: "night", setup: "crater", name: "HOOK api biru duo besar NOT BLUE LAVA",
    camA: [0.15, 1.45, 3.97], camB: [0.05, 1.38, 3.67], lookA: [0, 1.18, -0.55], lookB: [0, 1.15, -0.55], fov: 52,
    onetake: { carry: "HOOK api biru", inFrame: "HOOK api biru", concept: "HOOK api biru duo besar NOT BLUE LAVA" } },
  { n: 2, a: 82, b: 151, light: "night", setup: "crater", name: "Tommy lava orange proof",
    camA: [-0.55, 1.35, 4.02], camB: [-0.45, 1.3, 3.72], lookA: [-0.05, 1.15, -0.4], lookB: [-0.05, 1.12, -0.4], fov: 52,
    onetake: { carry: "proof", inFrame: "proof", concept: "Tommy lava orange proof" } },
  { n: 3, a: 152, b: 222, light: "night", setup: "vent", name: "Because gas belerang ignites air",
    camA: [0.55, 1.55, 3.77], camB: [0.42, 1.48, 2.9], lookA: [0, 1.25, -0.7], lookB: [0, 1.22, -0.7], fov: 50,
    onetake: { carry: "because", inFrame: "because", concept: "Because gas belerang ignites air" } },
  { n: 4, a: 223, b: 445, light: "night", setup: "crater", name: "TERBANG kawah danau api biru penambang",
    camA: [-1.7, 1.95, 4.7], camB: [1.7, 1.8, 4.35], lookA: [-0.9, 1.3, -1.2], lookB: [0.9, 1.25, -1.2], fov: 56,
    onetake: { carry: "terbang kawah", inFrame: "terbang kawah", concept: "TERBANG kawah danau api biru penambang" } },
  { n: 5, a: 446, b: 533, light: "night", setup: "vent", name: "Gas 600C dari celah",
    camA: [-0.5, 1.6, 4.12], camB: [-0.4, 1.52, 3.82], lookA: [-0.1, 1.3, -0.8], lookB: [-0.08, 1.27, -0.8], fov: 52,
    onetake: { carry: "600C", inFrame: "600C", concept: "Gas 600C dari celah" } },
  { n: 6, a: 534, b: 670, light: "night", setup: "vent", name: "Api leap 5 meters",
    camA: [0.55, 1.3, 4.02], camB: [0.45, 1.25, 3.74], lookA: [0.05, 1.12, -0.4], lookB: [0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "5 meters", inFrame: "5 meters", concept: "Api leap 5 meters" } },
  { n: 7, a: 671, b: 757, light: "night", setup: "vent", name: "Belerang cair mengalir menyala biru",
    camA: [-0.45, 1.5, 3.82], camB: [-0.35, 1.44, 2.95], lookA: [-0.05, 1.22, -0.65], lookB: [-0.05, 1.2, -0.65], fov: 50,
    onetake: { carry: "liquid sulfur", inFrame: "liquid sulfur", concept: "Belerang cair mengalir menyala biru" } },
  { n: 8, a: 758, b: 903, light: "night", setup: "vent", name: "Dingin jadi belerang kuning",
    camA: [0.5, 1.62, 3.67], camB: [0.4, 1.55, 2.82], lookA: [0, 1.3, -0.75], lookB: [0, 1.27, -0.75], fov: 50,
    onetake: { carry: "yellow sulfur", inFrame: "yellow sulfur", concept: "Dingin jadi belerang kuning" } },
  { n: 9, a: 904, b: 989, light: "night", setup: "lake", name: "Danau asam terbesar",
    camA: [-0.55, 1.32, 4.02], camB: [-0.45, 1.27, 3.74], lookA: [-0.05, 1.12, -0.4], lookB: [-0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "acid lake", inFrame: "acid lake", concept: "Danau asam terbesar" } },
  { n: 10, a: 990, b: 1140, light: "night", setup: "lake", name: "pH near zero never swim",
    camA: [-0.5, 1.58, 3.92], camB: [-0.4, 1.5, 3.64], lookA: [-0.05, 1.28, -0.7], lookB: [-0.05, 1.25, -0.7], fov: 52,
    onetake: { carry: "pH zero", inFrame: "pH zero", concept: "pH near zero never swim" } },
  { n: 11, a: 1141, b: 1226, light: "night", setup: "crater", name: "Penambang pikul keranjang uphill",
    camA: [0.55, 1.35, 4.02], camB: [0.45, 1.3, 3.74], lookA: [0.05, 1.15, -0.4], lookB: [0.05, 1.12, -0.4], fov: 52,
    onetake: { carry: "miners baskets", inFrame: "miners baskets", concept: "Penambang pikul keranjang uphill" } },
  { n: 12, a: 1227, b: 1392, light: "night", setup: "crater", name: "Gas beracun berbahaya hormat",
    camA: [-0.55, 1.45, 4.07], camB: [-0.45, 1.38, 3.77], lookA: [-0.1, 1.18, -0.6], lookB: [-0.08, 1.15, -0.6], fov: 52,
    onetake: { carry: "dangerous", inFrame: "dangerous", concept: "Gas beracun berbahaya hormat" } },
  { n: 13, a: 1393, b: 1536, light: "night", setup: "crater", name: "Api biru hanya gelap",
    camA: [0.5, 1.55, 3.97], camB: [0.4, 1.48, 3.7], lookA: [0.1, 1.28, -0.8], lookB: [0.08, 1.25, -0.8], fov: 52,
    onetake: { carry: "darkness", inFrame: "darkness", concept: "Api biru hanya gelap" } },
  { n: 14, a: 1537, b: 1611, light: "night", setup: "payoff", name: "Respect Ijen miners payoff",
    camA: [-0.4, 1.75, 4.32], camB: [-0.3, 1.66, 4.02], lookA: [0, 1.35, -0.9], lookB: [0, 1.32, -0.9], fov: 54,
    onetake: { carry: "respect", inFrame: "respect", concept: "Respect Ijen miners payoff" } },
  { n: 15, a: 1612, b: 1687, light: "night", setup: "payoff", name: "PAYOFF api biru kembali CTA suara",
    camA: [0.2, 1.5, 4.17], camB: [0.08, 1.4, 3.72], lookA: [0, 1.2, -0.55], lookB: [0, 1.16, -0.55], fov: 52,
    onetake: { carry: "payoff CTA", inFrame: "payoff CTA", concept: "PAYOFF api biru kembali CTA suara" } }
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
export const lightAt = (f: number): "night" => SHOTS[shotAt(f) - 1].light;
export const FLASHES: number[] = [];
export const flashAt = (_f: number): number => 0;
export const shakeAt = (_f: number): number => 0;
export const floatEnv = (_f: number): number => 0; // smooth parah: tanpa micro-wobble
export const fadeAt = (f: number): number => f < TOTAL - 15 ? 0 : smooth((f - (TOTAL - 15)) / 15);

// ---- talk windows (frame); Miles = talk 0 ----
const TALK_RAKA: [number, number][] = [[2, 78], [156, 219], [382, 442], [610, 667], [834, 900], [1061, 1138], [1313, 1389], [1541, 1608]];
const TALK_TOMMY: [number, number][] = [[86, 148], [311, 374], [538, 603], [762, 827], [994, 1053], [1231, 1305], [1466, 1533]];
export const rakaTalking = (f: number): boolean => TALK_RAKA.some(([a, b]) => f >= a && f < b);
export const tommyTalking = (f: number): boolean => TALK_TOMMY.some(([a, b]) => f >= a && f < b);
export const talkAt = (f: number): number => (rakaTalking(f) || tommyTalking(f)) ? rhubarbTalkAt(f) : 0;

// ---- Rhubarb lip-sync (cue -> openness 0/0,5/1); kosong = envelope ----
export const RHUBARB_CUES: [number, number][] = [[0.0,0], [0.47,0.5], [0.59,1], [0.97,0.5], [1.31,0], [1.85,0.5], [2.13,1], [2.33,0.5], [2.49,0], [3.392,0.5], [3.652,1], [3.832,0.5], [4.132,0], [4.572,0.5], [4.672,1], [4.852,0], [5.208,0.5], [5.368,0], [5.668,0.5], [5.888,1], [6.228,0.5], [6.348,0], [6.688,0.5], [6.848,1], [7.028,0.5], [7.228,0], [7.813,0.5], [8.053,1], [8.453,0.5], [8.753,0], [9.033,0.5], [9.333,1], [9.593,0.5], [9.933,0], [10.562,0.5], [10.962,1], [11.242,0], [11.482,0.5], [11.602,0], [11.942,0.5], [12.182,1], [12.382,0], [12.741,0.5], [13.061,0], [13.521,0.5], [13.601,1], [13.701,0.5], [13.941,0], [14.221,0.5], [14.441,1], [14.641,0], [15.005,0.5], [15.365,0], [15.505,0.5], [15.825,1], [16.025,0.5], [16.265,0], [16.965,0.5], [17.045,1], [17.125,0.5], [17.205,0], [17.928,0.5], [18.178,1], [18.428,0.5], [18.728,0], [18.828,0.5], [19.088,1], [19.428,0.5], [19.888,0], [20.788,0.5], [20.868,1], [21.028,0.5], [21.168,0], [21.648,0.5], [21.778,1], [21.908,0.5], [22.148,0], [22.635,0.5], [22.875,1], [23.355,0], [23.535,0.5], [23.655,0], [24.335,0.5], [24.415,1], [24.655,0.5], [24.875,0], [25.393,0.5], [25.553,1], [25.913,0.5], [26.093,0], [26.333,0.5], [26.693,1], [27.273,0.5], [27.433,0], [28.215,0.5], [28.315,1], [28.535,0.5], [28.775,0], [29.035,0.5], [29.335,1], [29.655,0.5], [29.895,0], [30.586,0.5], [30.746,0], [30.866,1], [30.946,0.5], [31.126,0], [31.486,0.5], [31.846,1], [32.226,0.5], [32.526,0], [33.144,0.5], [33.284,1], [33.724,0.5], [33.924,0], [34.244,0.5], [34.384,1], [34.504,0.5], [34.804,0], [35.369,0.5], [35.729,1], [36.009,0.5], [36.169,0], [36.629,0.5], [36.729,1], [37.029,0.5], [37.229,0], [37.469,0.5], [37.809,0], [38.177,1], [38.517,0.5], [38.697,0], [38.937,0.5], [39.277,1], [39.537,0.5], [39.817,0], [40.077,0.5], [40.377,1], [40.597,0], [41.023,0.5], [41.203,0], [41.623,0.5], [41.963,1], [42.303,0.5], [42.403,0], [42.663,0.5], [43.123,1], [43.363,0], [43.768,0.5], [43.988,0], [44.448,0.5], [44.548,1], [44.728,0.5], [44.948,0], [45.628,0.5], [45.908,1], [46.188,0], [46.57,0.5], [46.71,0], [46.85,0.5], [47.13,1], [47.53,0.5], [47.71,0], [47.93,0.5], [48.13,1], [48.39,0], [48.862,0.5], [49.022,0], [49.502,0.5], [49.882,1], [50.082,0.5], [50.602,0], [50.742,0.5], [51.002,0], [51.369,1], [51.629,0], [51.849,0.5], [52.049,0], [52.449,0.5], [52.749,1], [53.029,0.5], [53.189,0], [53.849,0.5], [54.149,0], [54.349,1], [54.429,0.5], [54.609,0], [54.849,0.5], [55.189,1], [55.529,0.5], [55.709,0], [55.929,0.5], [56.169,0]];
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
