// Video 152 greenland-shark estimasi 392+-120 tahun lahir sekitar 1624 (bukan pasti, hewan studi mati bycatch).
// Setup ice/deep/lens/payoff satu laut Arktik koheren, shot terbang S4. Dissolve 10f.
// Hook frame 0: hiu Greenland raksasa foreground + papan BORN AROUND 1624, duo besar di es.
// File di-generate gen-story.py — edit shot di gen-story.py lalu jalankan ulang.
export const FPS = 30;
export const TOTAL = 1983;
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
  11: [{ who: "tommy", action: "point", pos: [-0.4, 0, 0.55] }, { who: "raka", action: "idle", pos: [0.41, 0, 0.45] }],
  12: [{ who: "raka", action: "point", pos: [-0.4, 0, 0.52] }, { who: "tommy", action: "idle", pos: [0.42, 0, 0.44] }],
  13: [{ who: "raka", action: "point", pos: [-0.406, 0, 0.48] }, { who: "tommy", action: "idle", pos: [0.43, 0, 0.42] }],
  14: [{ who: "tommy", action: "point", pos: [-0.4, 0, 0.55] }, { who: "raka", action: "cross", pos: [0.41, 0, 0.45] }],
  15: [{ who: "raka", action: "point", pos: [-0.404, 0, 0.52] }, { who: "tommy", action: "idle", pos: [0.42, 0, 0.44] }],
  16: [{ who: "raka", action: "point", pos: [-0.408, 0, 0.45] }, { who: "tommy", action: "shock", pos: [0.44, 0, 0.4] }],
  17: [{ who: "tommy", action: "shock", pos: [-0.4, 0, 0.55] }, { who: "raka", action: "idle", pos: [0.41, 0, 0.45] }],
  18: [{ who: "raka", action: "point", pos: [-0.405, 0, 0.5] }, { who: "tommy", action: "wave", pos: [0.42, 0, 0.43] }],
  19: [{ who: "tommy", action: "point", pos: [-0.54, 0, 0.52] }, { who: "raka", action: "wave", pos: [0.41, 0, 0.5] }]
};
export const castFor = (id: number): (CastMember & { rotY: number })[] =>
  (CAST[id] ?? []).map((m) => { charDef(m.who); return { ...m, rotY: 0 }; });

export type ShotDef = {
  n: number; a: number; b: number; light: "calm" | "calm" | "silver" | "calm" | "night";
  setup: "ice" | "deep" | "lens" | "payoff"; name: string;
  camA: V3; camB: V3; lookA: V3; lookB: V3; fov: number;
  onetake: { carry: string; inFrame: string; concept: string };
};
export const SHOTS: ShotDef[] = [
  { n: 1, a: 0, b: 79, light: "calm", setup: "ice", name: "HOOK hiu raksasa papan BORN 1624 duo besar",
    camA: [0.15, 1.45, 3.97], camB: [0.05, 1.38, 3.67], lookA: [0, 1.18, -0.55], lookB: [0, 1.15, -0.55], fov: 52,
    onetake: { carry: "HOOK hiu raksasa papan BORN 1624 duo besar", inFrame: "HOOK hiu raksasa papan BORN 1624 duo besar", concept: "HOOK hiu raksasa papan BORN 1624 duo besar" } },
  { n: 2, a: 80, b: 164, light: "calm", setup: "ice", name: "Tommy four centuries proof",
    camA: [-0.55, 1.35, 4.02], camB: [-0.45, 1.3, 3.72], lookA: [-0.05, 1.15, -0.4], lookB: [-0.05, 1.12, -0.4], fov: 52,
    onetake: { carry: "Tommy four centuries proof", inFrame: "Tommy four centuries proof", concept: "Tommy four centuries proof" } },
  { n: 3, a: 165, b: 249, light: "calm", setup: "lens", name: "Because lensa mata 392 cutaway",
    camA: [0.55, 1.55, 3.77], camB: [0.42, 1.48, 2.9], lookA: [0, 1.25, -0.7], lookB: [0, 1.22, -0.7], fov: 50,
    onetake: { carry: "Because lensa mata 392 cutaway", inFrame: "Because lensa mata 392 cutaway", concept: "Because lensa mata 392 cutaway" } },
  { n: 4, a: 250, b: 517, light: "calm", setup: "ice", name: "TERBANG Arktik es kapal merah",
    camA: [-1.7, 1.95, 4.7], camB: [1.7, 1.8, 4.35], lookA: [-0.9, 1.3, -1.2], lookB: [0.9, 1.25, -1.2], fov: 56,
    onetake: { carry: "TERBANG Arktik es kapal merah", inFrame: "TERBANG Arktik es kapal merah", concept: "TERBANG Arktik es kapal merah" } },
  { n: 5, a: 518, b: 596, light: "calm", setup: "deep", name: "Tumbuh 1 cm penggaris",
    camA: [-0.5, 1.6, 4.12], camB: [-0.4, 1.52, 3.82], lookA: [-0.1, 1.3, -0.8], lookB: [-0.08, 1.27, -0.8], fov: 52,
    onetake: { carry: "Tumbuh 1 cm penggaris", inFrame: "Tumbuh 1 cm penggaris", concept: "Tumbuh 1 cm penggaris" } },
  { n: 6, a: 597, b: 690, light: "calm", setup: "ice", name: "Tommy fingernail faster",
    camA: [0.55, 1.3, 4.02], camB: [0.45, 1.25, 3.74], lookA: [0.05, 1.12, -0.4], lookB: [0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "Tommy fingernail faster", inFrame: "Tommy fingernail faster", concept: "Tommy fingernail faster" } },
  { n: 7, a: 691, b: 770, light: "calm", setup: "deep", name: "Dewasa 156 garis waktu",
    camA: [-0.45, 1.5, 3.82], camB: [-0.35, 1.44, 2.95], lookA: [-0.05, 1.22, -0.65], lookB: [-0.05, 1.2, -0.65], fov: 50,
    onetake: { carry: "Dewasa 156 garis waktu", inFrame: "Dewasa 156 garis waktu", concept: "Dewasa 156 garis waktu" } },
  { n: 8, a: 771, b: 853, light: "calm", setup: "deep", name: "Rangka lunak tanpa cincin",
    camA: [0.5, 1.62, 3.67], camB: [0.4, 1.55, 2.82], lookA: [0, 1.3, -0.75], lookB: [0, 1.27, -0.75], fov: 50,
    onetake: { carry: "Rangka lunak tanpa cincin", inFrame: "Rangka lunak tanpa cincin", concept: "Rangka lunak tanpa cincin" } },
  { n: 9, a: 854, b: 1043, light: "calm", setup: "lens", name: "Radiocarbon protein lensa",
    camA: [-0.55, 1.32, 4.02], camB: [-0.45, 1.27, 3.74], lookA: [-0.05, 1.12, -0.4], lookB: [-0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "Radiocarbon protein lensa", inFrame: "Radiocarbon protein lensa", concept: "Radiocarbon protein lensa" } },
  { n: 10, a: 1044, b: 1125, light: "calm", setup: "lens", name: "Inti lensa sebelum lahir",
    camA: [-0.5, 1.58, 3.92], camB: [-0.4, 1.5, 3.64], lookA: [-0.05, 1.28, -0.7], lookB: [-0.05, 1.25, -0.7], fov: 52,
    onetake: { carry: "Inti lensa sebelum lahir", inFrame: "Inti lensa sebelum lahir", concept: "Inti lensa sebelum lahir" } },
  { n: 11, a: 1126, b: 1208, light: "calm", setup: "ice", name: "Tommy birth certificate eye",
    camA: [0.55, 1.35, 4.02], camB: [0.45, 1.3, 3.74], lookA: [0.05, 1.15, -0.4], lookB: [0.05, 1.12, -0.4], fov: 52,
    onetake: { carry: "Tommy birth certificate eye", inFrame: "Tommy birth certificate eye", concept: "Tommy birth certificate eye" } },
  { n: 12, a: 1209, b: 1303, light: "calm", setup: "deep", name: "Betina terbesar 392",
    camA: [-0.55, 1.45, 4.07], camB: [-0.45, 1.38, 3.77], lookA: [-0.1, 1.18, -0.6], lookB: [-0.08, 1.15, -0.6], fov: 52,
    onetake: { carry: "Betina terbesar 392", inFrame: "Betina terbesar 392", concept: "Betina terbesar 392" } },
  { n: 13, a: 1304, b: 1391, light: "calm", setup: "lens", name: "Plus minus 120 jujur",
    camA: [0.5, 1.55, 3.97], camB: [0.4, 1.48, 3.7], lookA: [0.1, 1.28, -0.8], lookB: [0.08, 1.25, -0.8], fov: 52,
    onetake: { carry: "Plus minus 120 jujur", inFrame: "Plus minus 120 jujur", concept: "Plus minus 120 jujur" } },
  { n: 14, a: 1392, b: 1509, light: "calm", setup: "ice", name: "272 atau 512",
    camA: [-0.55, 1.32, 4.02], camB: [-0.45, 1.27, 3.74], lookA: [-0.05, 1.12, -0.4], lookB: [-0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "272 atau 512", inFrame: "272 atau 512", concept: "272 atau 512" } },
  { n: 15, a: 1510, b: 1595, light: "calm", setup: "deep", name: "Vertebrata terpanjang terdokumentasi",
    camA: [0.5, 1.4, 4.02], camB: [0.4, 1.34, 3.74], lookA: [0, 1.16, -0.5], lookB: [0, 1.13, -0.5], fov: 52,
    onetake: { carry: "Vertebrata terpanjang terdokumentasi", inFrame: "Vertebrata terpanjang terdokumentasi", concept: "Vertebrata terpanjang terdokumentasi" } },
  { n: 16, a: 1596, b: 1685, light: "calm", setup: "ice", name: "Bycatch jaring tanpa gore",
    camA: [-0.4, 1.75, 4.32], camB: [-0.3, 1.66, 4.02], lookA: [0, 1.35, -0.9], lookB: [0, 1.32, -0.9], fov: 54,
    onetake: { carry: "Bycatch jaring tanpa gore", inFrame: "Bycatch jaring tanpa gore", concept: "Bycatch jaring tanpa gore" } },
  { n: 17, a: 1686, b: 1809, light: "calm", setup: "ice", name: "Callback lahir 1624 nets",
    camA: [-0.5, 1.38, 4.02], camB: [-0.4, 1.32, 3.74], lookA: [-0.05, 1.15, -0.5], lookB: [-0.05, 1.12, -0.5], fov: 52,
    onetake: { carry: "Callback lahir 1624 nets", inFrame: "Callback lahir 1624 nets", concept: "Callback lahir 1624 nets" } },
  { n: 18, a: 1810, b: 1887, light: "calm", setup: "payoff", name: "Protect slow lives payoff",
    camA: [0.5, 1.5, 3.97], camB: [0.4, 1.43, 3.7], lookA: [0.05, 1.24, -0.65], lookB: [0.05, 1.21, -0.65], fov: 52,
    onetake: { carry: "Protect slow lives payoff", inFrame: "Protect slow lives payoff", concept: "Protect slow lives payoff" } },
  { n: 19, a: 1888, b: 1982, light: "calm", setup: "payoff", name: "PAYOFF hiu kembali CTA suara",
    camA: [0.2, 1.5, 4.17], camB: [0.08, 1.4, 3.72], lookA: [0, 1.2, -0.55], lookB: [0, 1.16, -0.55], fov: 52,
    onetake: { carry: "PAYOFF hiu kembali CTA suara", inFrame: "PAYOFF hiu kembali CTA suara", concept: "PAYOFF hiu kembali CTA suara" } }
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
export const lightAt = (f: number): "calm" | "calm" | "silver" | "calm" | "night" => SHOTS[shotAt(f) - 1].light;
export const FLASHES: number[] = [];
export const flashAt = (_f: number): number => 0;
export const shakeAt = (_f: number): number => 0;
export const floatEnv = (_f: number): number => 0; // smooth parah: tanpa micro-wobble
export const fadeAt = (f: number): number => f < TOTAL - 15 ? 0 : smooth((f - (TOTAL - 15)) / 15);

// ---- talk windows (frame); Miles = talk 0 ----
const TALK_RAKA: [number, number][] = [[2, 78], [167, 248], [425, 516], [694, 769], [935, 1041], [1212, 1302], [1513, 1594], [1812, 1886]];
const TALK_TOMMY: [number, number][] = [[82, 162], [345, 421], [600, 689], [857, 930], [1128, 1207], [1395, 1508], [1688, 1807]];
export const rakaTalking = (f: number): boolean => TALK_RAKA.some(([a, b]) => f >= a && f < b);
export const tommyTalking = (f: number): boolean => TALK_TOMMY.some(([a, b]) => f >= a && f < b);
export const talkAt = (f: number): number => (rakaTalking(f) || tommyTalking(f)) ? rhubarbTalkAt(f) : 0;

// ---- Rhubarb lip-sync (cue -> openness 0/0,5/1); kosong = envelope ----
export const RHUBARB_CUES: [number, number][] = [[0.0,0], [0.41,0.5], [0.55,1], [0.85,0.5], [1.09,0], [1.25,0.5], [1.37,1], [1.59,0.5], [2.45,0], [3.226,0.5], [3.406,1], [3.646,0.5], [3.826,0], [4.086,0.5], [4.406,1], [5.126,0.5], [5.213,0], [5.299,0.5], [5.386,0], [5.563,1], [5.763,0.5], [5.923,0], [6.063,0.5], [6.203,1], [6.623,0.5], [7.01,0], [7.396,0.5], [7.783,1], [7.983,0.5], [8.183,0], [8.563,0.5], [8.663,1], [9.003,0.5], [9.263,0], [9.523,0.5], [9.843,1], [10.243,0.5], [10.343,0], [10.463,0.5], [10.763,1], [11.043,0.5], [11.303,0], [11.608,0.5], [11.908,1], [12.128,0.5], [12.568,0], [13.148,0.5], [13.188,1], [13.288,0.5], [13.568,0], [14.178,0.5], [14.418,1], [14.698,0], [14.918,0.5], [15.318,0], [15.558,0.5], [15.778,1], [15.958,0.5], [16.198,0], [16.798,0.5], [16.858,1], [17.058,0], [17.335,0.5], [17.435,0], [17.615,0.5], [17.915,1], [18.455,0.5], [18.595,0], [18.735,0.5], [19.035,1], [19.135,0.5], [19.495,0], [19.989,0.5], [20.229,1], [20.809,0.5], [21.109,0], [21.409,0.5], [21.889,1], [22.009,0.5], [22.289,0], [22.749,0.5], [22.849,0], [23.117,1], [23.337,0.5], [23.597,0], [23.877,0.5], [23.997,1], [24.257,0.5], [24.497,0], [24.677,0.5], [24.93,1], [25.184,0.5], [25.437,0], [25.916,0.5], [26.136,1], [26.436,0.5], [26.656,0], [26.916,0.5], [27.176,1], [27.416,0.5], [27.596,0], [27.956,0.5], [28.096,1], [28.236,0], [28.557,0.5], [28.677,0], [28.797,0.5], [29.077,1], [29.377,0.5], [29.577,0], [29.877,0.5], [30.057,1], [30.597,0.5], [30.877,0], [31.495,0.5], [31.575,0], [31.835,1], [31.975,0.5], [32.855,0], [33.215,0.5], [33.615,1], [33.975,0.5], [34.135,0], [34.285,0.5], [34.435,0], [34.86,1], [35.02,0.5], [35.23,0], [35.44,0.5], [35.82,1], [36.08,0.5], [36.36,0], [36.58,0.5], [36.72,1], [36.98,0.5], [37.28,0], [37.851,0.5], [38.131,1], [38.411,0.5], [38.851,0], [39.211,0.5], [39.671,1], [39.871,0.5], [39.991,0], [40.388,0.5], [40.728,0], [40.988,1], [41.048,0.5], [41.328,0], [41.588,0.5], [41.788,1], [42.068,0.5], [42.208,0], [43.028,0.5], [43.268,0], [43.547,1], [43.707,0.5], [44.087,0], [44.367,0.5], [44.567,1], [44.847,0.5], [45.387,0], [45.867,0.5], [46.167,0], [46.489,1], [46.629,0.5], [46.989,0], [47.949,0.5], [48.269,1], [48.649,0.5], [48.909,0], [49.289,0.5], [50.089,0], [50.423,1], [50.603,0.5], [50.763,0], [51.063,0.5], [51.123,1], [51.223,0.5], [51.343,0], [52.043,0.5], [52.463,1], [52.663,0.5], [53.003,0], [53.84,0.5], [53.9,1], [54.18,0.5], [54.42,0], [54.7,0.5], [55.0,1], [55.32,0.5], [55.6,0], [56.273,0.5], [56.553,1], [56.813,0.5], [57.833,0], [58.453,0.5], [58.853,0], [59.113,1], [59.213,0.5], [59.613,0], [59.753,0.5], [59.853,1], [60.033,0], [60.398,0.5], [60.678,0], [61.098,0.5], [61.298,1], [61.558,0.5], [61.938,0], [62.198,0.5], [62.278,1], [62.538,0], [62.678,0.5], [62.758,0], [63.531,0.5], [63.631,0], [63.771,1], [63.771,0.5], [63.991,0], [64.391,0.5], [64.751,1], [64.971,0.5], [65.231,0]];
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
  raka: ["stern","neutral","stern","stern","stern","neutral","stern","stern","stern","stern","smile","stern","stern","neutral","stern","smile","neutral","grin","grin"],
  tommy: ["shock","stern","shock","shock","shock","stern","neutral","shock","stern","shock","neutral","neutral","neutral","stern","neutral","shock","shock","grin","grin"],
  phillips: ["neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","smile"],
  nav: ["neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","stern","neutral","neutral","neutral","neutral","neutral","neutral","smile"],
};
export const exprAt = (who: string, f: number): string => EXPR[who][shotAt(f) - 1] ?? "neutral";
export const rakaExpr = (f: number): string => exprAt("raka", f);
export const tommyExpr = (f: number): string => exprAt("tommy", f);
export const SHOT_DURATIONS = SHOTS.map((s) => s.b - s.a + 1);
export const CARRY = SHOTS.map((s) => s.onetake.carry);
