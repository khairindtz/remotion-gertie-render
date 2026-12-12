// Video 158 mimic-octopus gurita mimik Sulawesi lionfish/sole/ular laut.
// Setup lion/sole/snake/payoff koheren dasar laut, shot terbang S3. Dissolve 10f.
// Hook frame 0: gurita-lionfish raksasa belang lengan menyebar, papan 3 ANIMALS?!, duo besar.
// File di-generate gen-story.py — edit shot di gen-story.py lalu jalankan ulang.
export const FPS = 30;
export const TOTAL = 1639;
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
  phillips: { name: "MimicOctopus pustakawan", scale: 1.0 },
  nav: { name: "Penyelam kedua", scale: 0.98 },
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
  setup: "lion" | "sole" | "snake" | "payoff"; name: string;
  camA: V3; camB: V3; lookA: V3; lookB: V3; fov: number;
  onetake: { carry: string; inFrame: string; concept: string };
};
export const SHOTS: ShotDef[] = [
  { n: 1, a: 0, b: 124, light: "day", setup: "lion", name: "HOOK gurita lionfish raksasa",
    camA: [0.12, 1.44, 3.82], camB: [0.05, 1.38, 3.58], lookA: [0, 1.18, -0.55], lookB: [0, 1.15, -0.55], fov: 52,
    onetake: { carry: "HOOK resep", inFrame: "HOOK resep", concept: "HOOK gurita lionfish raksasa" } },
  { n: 2, a: 125, b: 193, light: "day", setup: "lion", name: "Because kopi pemburu berbisa",
    camA: [0.55, 1.55, 3.77], camB: [0.42, 1.48, 2.9], lookA: [0, 1.25, -0.7], lookB: [0, 1.22, -0.7], fov: 50,
    onetake: { carry: "because", inFrame: "because", concept: "Because kopi pemburu berbisa" } },
  { n: 3, a: 194, b: 456, light: "day", setup: "lion", name: "TERBANG Sulawesi 1998 lionfish",
    camA: [-1.7, 1.95, 4.7], camB: [1.7, 1.8, 4.35], lookA: [-0.9, 1.3, -1.2], lookB: [0.9, 1.25, -1.2], fov: 56,
    onetake: { carry: "terbang lab", inFrame: "terbang lab", concept: "TERBANG Sulawesi 1998 lionfish" } },
  { n: 4, a: 457, b: 537, light: "day", setup: "lion", name: "Hover lengan trailing",
    camA: [-0.5, 1.6, 4.12], camB: [-0.4, 1.52, 3.82], lookA: [-0.1, 1.3, -0.8], lookB: [-0.08, 1.27, -0.8], fov: 52,
    onetake: { carry: "ge hong", inFrame: "ge hong", concept: "Hover lengan trailing" } },
  { n: 5, a: 538, b: 615, light: "day", setup: "sole", name: "Flat fish?",
    camA: [0.55, 1.3, 4.02], camB: [0.45, 1.25, 3.74], lookA: [0.05, 1.12, -0.4], lookB: [0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "folklore", inFrame: "folklore", concept: "Flat fish?" } },
  { n: 6, a: 616, b: 693, light: "day", setup: "sole", name: "Sole bergelombang",
    camA: [-0.45, 1.5, 3.82], camB: [-0.35, 1.44, 2.95], lookA: [-0.05, 1.22, -0.65], lookB: [-0.05, 1.2, -0.65], fov: 50,
    onetake: { carry: "boiled fail", inFrame: "boiled fail", concept: "Sole bergelombang" } },
  { n: 7, a: 694, b: 757, light: "day", setup: "sole", name: "8 lengan 1 daun",
    camA: [0.5, 1.62, 3.67], camB: [0.4, 1.55, 2.82], lookA: [0, 1.3, -0.75], lookB: [0, 1.27, -0.75], fov: 50,
    onetake: { carry: "heat", inFrame: "heat", concept: "8 lengan 1 daun" } },
  { n: 8, a: 758, b: 822, light: "day", setup: "snake", name: "2 ular laut belang?",
    camA: [-0.55, 1.32, 4.02], camB: [-0.45, 1.27, 3.74], lookA: [-0.05, 1.12, -0.4], lookB: [-0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "cold ether", inFrame: "cold ether", concept: "2 ular laut belang?" } },
  { n: 9, a: 823, b: 904, light: "day", setup: "snake", name: "6 sembunyi 2 melambai",
    camA: [-0.5, 1.58, 3.92], camB: [-0.4, 1.5, 3.64], lookA: [-0.05, 1.28, -0.7], lookB: [-0.05, 1.25, -0.7], fov: 52,
    onetake: { carry: "100 percent", inFrame: "100 percent", concept: "6 sembunyi 2 melambai" } },
  { n: 10, a: 905, b: 970, light: "day", setup: "snake", name: "Damselfish menyerang",
    camA: [0.55, 1.35, 4.02], camB: [0.45, 1.3, 3.74], lookA: [0.05, 1.15, -0.4], lookB: [0.05, 1.12, -0.4], fov: 52,
    onetake: { carry: "self test", inFrame: "self test", concept: "Damselfish menyerang" } },
  { n: 11, a: 971, b: 1104, light: "day", setup: "snake", name: "Pilih kostum tepat",
    camA: [-0.55, 1.45, 4.07], camB: [-0.45, 1.38, 3.77], lookA: [-0.1, 1.18, -0.6], lookB: [-0.08, 1.15, -0.6], fov: 52,
    onetake: { carry: "40000 km", inFrame: "40000 km", concept: "Pilih kostum tepat" } },
  { n: 12, a: 1105, b: 1185, light: "day", setup: "payoff", name: "15 dilaporkan 3 terverifikasi",
    camA: [0.5, 1.55, 3.97], camB: [0.4, 1.48, 3.7], lookA: [0.1, 1.28, -0.8], lookB: [0.08, 1.25, -0.8], fov: 52,
    onetake: { carry: "nobel", inFrame: "nobel", concept: "15 dilaporkan 3 terverifikasi" } },
  { n: 13, a: 1186, b: 1320, light: "day", setup: "payoff", name: "Akting brilian panggung lumpur",
    camA: [-0.4, 1.75, 4.32], camB: [-0.3, 1.66, 4.02], lookA: [0, 1.35, -0.9], lookB: [0, 1.32, -0.9], fov: 54,
    onetake: { carry: "parallel rays", inFrame: "parallel rays", concept: "Akting brilian panggung lumpur" } },
  { n: 14, a: 1321, b: 1546, light: "golden", setup: "payoff", name: "Callback 3 hewan 1 gurita",
    camA: [0.2, 1.5, 4.17], camB: [0.08, 1.4, 3.72], lookA: [0, 1.2, -0.55], lookB: [0, 1.16, -0.55], fov: 52,
    onetake: { carry: "callback", inFrame: "callback", concept: "Callback 3 hewan 1 gurita" } },
  { n: 15, a: 1547, b: 1638, light: "golden", setup: "payoff", name: "PAYOFF CTA",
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
export const lightAt = (f: number): "day" | "golden" => SHOTS[shotAt(f) - 1].light;
export const FLASHES: number[] = [];
export const flashAt = (_f: number): number => 0;
export const shakeAt = (_f: number): number => 0;
export const floatEnv = (_f: number): number => 0; // smooth parah: tanpa micro-wobble
export const fadeAt = (f: number): number => f < TOTAL - 15 ? 0 : smooth((f - (TOTAL - 15)) / 15);

// ---- talk windows (frame); Miles = talk 0 ----
const TALK_RAKA: [number, number][] = [[2, 68], [128, 192], [374, 455], [618, 692], [825, 903], [1038, 1102], [1250, 1319], [1478, 1545]];
const TALK_TOMMY: [number, number][] = [[72, 123], [294, 369], [540, 614], [760, 820], [974, 1033], [1188, 1245], [1411, 1473]];
export const rakaTalking = (f: number): boolean => TALK_RAKA.some(([a, b]) => f >= a && f < b);
export const tommyTalking = (f: number): boolean => TALK_TOMMY.some(([a, b]) => f >= a && f < b);
export const talkAt = (f: number): number => (rakaTalking(f) || tommyTalking(f)) ? rhubarbTalkAt(f) : 0;

// ---- Rhubarb lip-sync (cue -> openness 0/0,5/1); kosong = envelope ----
export const RHUBARB_CUES: [number, number][] = [[0.0,0], [0.39,0.5], [0.49,1], [0.75,0.5], [1.05,0], [1.39,0.5], [1.75,1], [2.07,0], [2.401,0.5], [2.641,0], [3.021,0.5], [3.321,0], [3.621,1], [3.741,0.5], [3.841,0], [4.257,0.5], [4.417,1], [4.537,0.5], [4.777,0], [5.217,0.5], [5.437,0], [5.657,1], [5.757,0.5], [5.877,0], [6.537,0.5], [6.977,1], [8.197,0], [8.497,0.5], [8.55,0], [8.604,0.5], [8.657,1], [8.877,0.5], [8.997,0], [9.197,0.5], [9.437,1], [9.617,0], [9.806,0.5], [9.986,0], [10.326,0.5], [10.826,1], [10.966,0.5], [11.146,0], [11.266,0.5], [11.926,0], [12.046,1], [12.146,0], [12.454,0.5], [12.634,0], [13.094,0.5], [13.214,1], [13.454,0.5], [13.574,0], [13.934,0.5], [14.154,1], [14.254,0.5], [14.534,0], [15.301,0.5], [15.401,1], [15.701,0.5], [16.101,0], [16.381,0.5], [16.681,0], [16.841,1], [17.081,0.5], [17.341,0], [17.381,0.5], [17.701,0], [17.993,1], [18.233,0], [18.413,0.5], [18.493,0], [18.813,0.5], [19.083,1], [19.353,0.5], [19.573,0], [20.033,0.5], [20.353,0], [20.603,1], [20.783,0.5], [20.903,0], [21.403,0.5], [21.603,1], [22.003,0.5], [22.183,0], [22.303,0.5], [22.623,1], [22.943,0], [23.22,0.5], [23.38,0], [23.58,0.5], [23.84,1], [24.0,0.5], [24.28,0], [24.48,0.5], [24.74,1], [24.96,0.5], [25.16,0], [25.533,0.5], [25.913,1], [25.993,0.5], [26.173,0], [26.413,0.5], [26.613,1], [26.813,0.5], [27.313,0], [27.697,0.5], [27.957,0], [28.277,1], [28.397,0.5], [28.597,0], [28.997,0.5], [29.157,1], [29.357,0.5], [29.677,0], [30.237,0.5], [30.617,1], [30.817,0.5], [31.017,0], [31.177,0.5], [31.417,1], [31.557,0.5], [31.717,0], [31.917,0.5], [32.157,0], [32.454,1], [32.594,0.5], [32.954,0], [33.114,0.5], [33.474,1], [33.794,0.5], [34.034,0], [34.599,0.5], [34.859,0], [35.139,1], [35.199,0.5], [35.299,0], [35.599,0.5], [35.799,1], [36.139,0.5], [36.419,0], [36.9,0.5], [37.14,1], [37.26,0.5], [37.38,0], [38.22,0.5], [38.36,1], [38.72,0.5], [39.0,0], [39.597,0.5], [39.737,1], [40.057,0.5], [40.337,0], [40.637,0.5], [41.037,1], [41.337,0], [41.65,0.5], [41.97,0], [42.25,0.5], [42.49,1], [42.73,0.5], [42.81,0], [43.13,0.5], [43.49,1], [43.79,0], [44.102,0.5], [44.322,0], [44.582,0.5], [44.782,1], [45.202,0.5], [45.422,0], [46.042,0.5], [46.242,1], [46.502,0.5], [46.742,0], [47.201,0.5], [47.521,1], [47.781,0.5], [47.961,0], [48.101,0.5], [48.461,1], [48.801,0.5], [49.001,0], [49.391,0.5], [49.671,0], [49.831,1], [49.871,0], [50.111,0.5], [50.311,0], [50.831,0.5], [51.231,0], [51.635,1], [51.955,0], [52.135,0.5], [52.235,0], [52.415,0.5], [52.655,1], [52.935,0.5], [53.275,0], [53.555,0.5], [53.815,1], [54.135,0.5], [54.395,0]];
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
