// Video 144 immortal jellyfish menua mundur (tidak benar-benar abadi di alam).
// Setup reef/club/bubble/payoff satu reef koheren, shot terbang S4. Dissolve 10f.
// Hook frame 0: lonceng bening perut merah + panah mundur, duo penyelam besar.
// File di-generate gen-story.py — edit shot di gen-story.py lalu jalankan ulang.
export const FPS = 30;
export const TOTAL = 1713;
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
  raka: { name: "Raka (pelaut/pencerita)", scale: 0.97 },
  tommy: { name: "Tommy (skeptis)", scale: 1.0 },
  phillips: { name: "Captain Phillips", scale: 1.0 },
  nav: { name: "Navigator sextant", scale: 0.98 },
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
  4: [{ who: "tommy", action: "shock", pos: [-0.4, 0, 0.5] }, { who: "raka", action: "point", pos: [0.41, 0, 0.45] }],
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
  setup: "reef" | "club" | "bubble" | "payoff"; name: string;
  camA: V3; camB: V3; lookA: V3; lookB: V3; fov: number;
  onetake: { carry: string; inFrame: string; concept: string };
};
export const SHOTS: ShotDef[] = [
  { n: 1, a: 0, b: 86, light: "calm", setup: "reef", name: "HOOK jelly ages backwards, duo besar",
    camA: [0.15, 1.45, 3.97], camB: [0.05, 1.38, 3.67], lookA: [0, 1.18, -0.55], lookB: [0, 1.15, -0.55], fov: 52,
    onetake: { carry: "Mash daun hijau di flange Rakus (taunt object) + daun hero di tangan", inFrame: "Frame 0: Rakus tengah mengoles pipi, Raka 60-70% menunjuk, Tommy kaget", concept: "HOOK jelly ages backwards, duo besar" } },
  { n: 2, a: 87, b: 149, light: "calm", setup: "reef", name: "Tommy: nothing ages backwards",
    camA: [-0.55, 1.35, 4.02], camB: [-0.45, 1.3, 3.72], lookA: [-0.05, 1.15, -0.4], lookB: [-0.05, 1.12, -0.4], fov: 52,
    onetake: { carry: "Rakus + mash daun tetap terlihat di belakang duo", inFrame: "Tommy menuntut bukti, Raka menyilangkan lengan", concept: "Tommy: nothing ages backwards" } },
  { n: 3, a: 150, b: 239, light: "calm", setup: "club", name: "Because: menyusut jadi polip bayi",
    camA: [0.55, 1.55, 3.77], camB: [0.42, 1.48, 2.9], lookA: [0, 1.25, -0.7], lookB: [0, 1.22, -0.7], fov: 50,
    onetake: { carry: "Tetes jus hijau dari jari ke luka, daun dikunyah", inFrame: "Twist+because: kunyah, oles jus tepat ke pipi", concept: "Because: menyusut jadi polip bayi" } },
  { n: 4, a: 240, b: 488, light: "calm", setup: "reef", name: "TERBANG pinky nail -> 4.5mm perut merah",
    camA: [-1.7, 1.95, 4.7], camB: [1.7, 1.8, 4.35], lookA: [-0.9, 1.3, -1.2], lookB: [0.9, 1.25, -1.2], fov: 56,
    onetake: { carry: "Kamera meluncur: papan GUNUNG LEUSER -> tripod peneliti -> liana Akar Kuning", inFrame: "Hutan padat berlapis, peneliti, liana berdaun oval besar", concept: "TERBANG pinky nail -> 4.5mm perut merah" } },
  { n: 5, a: 489, b: 566, light: "calm", setup: "reef", name: "90 tentakel putih",
    camA: [-0.5, 1.6, 4.12], camB: [-0.4, 1.52, 3.82], lookA: [-0.1, 1.3, -0.8], lookB: [-0.08, 1.27, -0.8], fov: 52,
    onetake: { carry: "Luka merah di flange kanan Rakus + rival ber-flange di belakang", inFrame: "Tiga hari sebelumnya: luka akibat berkelahi", concept: "90 tentakel putih" } },
  { n: 6, a: 567, b: 639, light: "calm", setup: "reef", name: "Tommy: sekecil itu?",
    camA: [0.55, 1.3, 4.02], camB: [0.45, 1.25, 3.74], lookA: [0.05, 1.12, -0.4], lookB: [0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "Daun hero di tangan Rakus, liana di kanan", inFrame: "Tommy meremehkan: cuma makan siang?", concept: "Tommy: sekecil itu?" } },
  { n: 7, a: 640, b: 705, light: "calm", setup: "club", name: "Koloni polip di lantai laut",
    camA: [-0.45, 1.5, 3.82], camB: [-0.35, 1.44, 2.95], lookA: [-0.05, 1.22, -0.65], lookB: [-0.05, 1.2, -0.65], fov: 50,
    onetake: { carry: "Papan 7 MINUTES + jam berputar, rahang Rakus mengunyah", inFrame: "Kunyah 7 menit tanpa menelan", concept: "Koloni polip di lantai laut" } },
  { n: 8, a: 706, b: 788, light: "calm", setup: "club", name: "Buds lepas berenang dewasa",
    camA: [0.5, 1.62, 3.67], camB: [0.4, 1.55, 2.82], lookA: [0, 1.3, -0.75], lookB: [0, 1.27, -0.75], fov: 50,
    onetake: { carry: "Tetes jus hijau + jari panjang Rakus di luka", inFrame: "Olesan presisi hanya ke luka", concept: "Buds lepas berenang dewasa" } },
  { n: 9, a: 789, b: 944, light: "calm", setup: "reef", name: "Tommy die? Raka reverse flip",
    camA: [-0.55, 1.32, 4.02], camB: [-0.45, 1.27, 3.74], lookA: [-0.05, 1.12, -0.4], lookB: [-0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "Lengan/bulu Rakus bersih, luka satu-satunya sasaran", inFrame: "Tommy memeriksa: bukan lengan, bukan bulu?", concept: "Tommy die? Raka reverse flip" } },
  { n: 10, a: 945, b: 1026, light: "calm", setup: "reef", name: "Bell menyusut tentakel pudar kista",
    camA: [-0.5, 1.58, 3.92], camB: [-0.4, 1.5, 3.64], lookA: [-0.05, 1.28, -0.7], lookB: [-0.05, 1.25, -0.7], fov: 52,
    onetake: { carry: "Lalat mengelilingi luka lalu mash hijau menutupnya", inFrame: "Plester daun dibuat saat lalat berkumpul", concept: "Bell menyusut tentakel pudar kista" } },
  { n: 11, a: 1027, b: 1097, light: "calm", setup: "reef", name: "Kupu jadi ulat analogi",
    camA: [0.55, 1.35, 4.02], camB: [0.45, 1.3, 3.74], lookA: [0.05, 1.15, -0.4], lookB: [0.05, 1.12, -0.4], fov: 52,
    onetake: { carry: "Papan GREEN BANDAGE? + mash di pipi Rakus", inFrame: "Tommy mulai percaya: plester hijau buatan sendiri", concept: "Kupu jadi ulat analogi" } },
  { n: 12, a: 1098, b: 1188, light: "calm", setup: "reef", name: "24-36 jam polip baru tumbuh",
    camA: [-0.55, 1.45, 4.07], camB: [-0.45, 1.38, 3.77], lookA: [-0.1, 1.18, -0.6], lookB: [-0.08, 1.15, -0.6], fov: 52,
    onetake: { carry: "Mortar herbal + papan AKAR KUNING + liana", inFrame: "Warga lokal memakai tanaman ini untuk nyeri/sembuh", concept: "24-36 jam polip baru tumbuh" } },
  { n: 13, a: 1189, b: 1280, light: "calm", setup: "bubble", name: "Sel reprogram transdifferentiation",
    camA: [0.5, 1.55, 3.97], camB: [0.4, 1.48, 3.7], lookA: [0.1, 1.28, -0.8], lookB: [0.08, 1.25, -0.8], fov: 52,
    onetake: { carry: "Perisai senyawa biru menghadang bakteri pink, latar hutan terang", inFrame: "Antibakteri + anti-inflamasi di studi laboratorium", concept: "Sel reprogram transdifferentiation" } },
  { n: 14, a: 1281, b: 1334, light: "calm", setup: "reef", name: "Tommy: lives forever?",
    camA: [-0.55, 1.32, 4.02], camB: [-0.45, 1.27, 3.74], lookA: [-0.05, 1.12, -0.4], lookB: [-0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "Mash daun di pipi Rakus di belakang duo", inFrame: "Tommy menuntut klaim sebab-akibat", concept: "Tommy: lives forever?" } },
  { n: 15, a: 1335, b: 1397, light: "calm", setup: "reef", name: "Predator + penyakit tetap membunuh",
    camA: [0.5, 1.4, 4.02], camB: [0.4, 1.34, 3.74], lookA: [0, 1.16, -0.5], lookB: [0, 1.13, -0.5], fov: 52,
    onetake: { carry: "Papan CAN'T PROVE IT YET", inFrame: "Kejujuran ilmiah: belum terbukti daun penyebabnya", concept: "Predator + penyakit tetap membunuh" } },
  { n: 16, a: 1398, b: 1473, light: "calm", setup: "bubble", name: "Umur tua saja tidak bisa",
    camA: [-0.4, 1.75, 4.32], camB: [-0.3, 1.66, 4.02], lookA: [0, 1.35, -0.9], lookB: [0, 1.32, -0.9], fov: 54,
    onetake: { carry: "Ubin DAY 1-5 pop berurutan, bekas luka samar", inFrame: "Lima hari: luka tertutup tanpa infeksi", concept: "Umur tua saja tidak bisa" } },
  { n: 17, a: 1474, b: 1542, light: "calm", setup: "bubble", name: "Cheats old age not death",
    camA: [-0.5, 1.38, 4.02], camB: [-0.4, 1.32, 3.74], lookA: [-0.05, 1.15, -0.5], lookB: [-0.05, 1.12, -0.5], fov: 52,
    onetake: { carry: "Kalender 5 hari tetap terlihat", inFrame: "Tommy takjub, bertanya sebulan kemudian", concept: "Cheats old age not death" } },
  { n: 18, a: 1543, b: 1625, light: "calm", setup: "reef", name: "Ages backwards again and again",
    camA: [0.5, 1.5, 3.97], camB: [0.4, 1.43, 3.7], lookA: [0.05, 1.24, -0.65], lookB: [0.05, 1.21, -0.65], fov: 52,
    onetake: { carry: "Papan FIRST KNOWN CASE + bekas luka samar di flange", inFrame: "Payoff: hanya bekas samar, kasus pertama yang diketahui", concept: "Ages backwards again and again" } },
  { n: 19, a: 1626, b: 1712, light: "calm", setup: "payoff", name: "PAYOFF buds + CTA suara",
    camA: [0.2, 1.5, 4.17], camB: [0.08, 1.4, 3.72], lookA: [0, 1.2, -0.55], lookB: [0, 1.16, -0.55], fov: 52,
    onetake: { carry: "Mash daun hijau kembali di pipi Rakus, cahaya emas, tanpa kartu UI", inFrame: "Duo mengangguk ke kamera, CTA suara saja", concept: "PAYOFF buds + CTA suara" } }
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
const TALK_RAKA: [number, number][] = [[2, 84], [152, 238], [395, 487], [642, 704], [859, 943], [1100, 1187], [1338, 1396], [1545, 1624]];
const TALK_TOMMY: [number, number][] = [[89, 148], [331, 390], [569, 638], [791, 854], [1029, 1096], [1283, 1333], [1477, 1540]];
export const rakaTalking = (f: number): boolean => TALK_RAKA.some(([a, b]) => f >= a && f < b);
export const tommyTalking = (f: number): boolean => TALK_TOMMY.some(([a, b]) => f >= a && f < b);
export const talkAt = (f: number): number => (rakaTalking(f) || tommyTalking(f)) ? rhubarbTalkAt(f) : 0;

// ---- Rhubarb lip-sync (cue -> openness 0/0,5/1); kosong = envelope ----
export const RHUBARB_CUES: [number, number][] = [[0.0,0], [0.49,0.5], [0.59,1], [0.91,0.5], [1.31,0], [1.55,0.5], [2.05,1], [2.45,0.5], [2.61,0], [2.96,0.5], [3.18,0], [3.38,1], [3.94,0.5], [4.1,0], [4.52,0.5], [4.62,1], [4.72,0.5], [4.9,0], [5.273,0.5], [5.533,1], [5.673,0.5], [5.793,0], [5.953,0.5], [6.273,0], [6.453,1], [6.513,0.5], [6.733,0], [7.073,0.5], [7.293,1], [7.393,0.5], [7.593,0], [8.083,0.5], [8.263,1], [8.843,0.5], [9.343,0], [9.443,0.5], [9.703,1], [9.943,0.5], [10.303,0], [10.463,0.5], [10.543,1], [10.703,0.5], [10.843,0], [11.371,0.5], [11.551,1], [11.651,0.5], [11.951,0], [12.291,0.5], [12.631,1], [12.851,0], [13.164,0.5], [13.224,0], [13.284,0.5], [13.344,1], [14.124,0.5], [14.544,0], [14.784,0.5], [14.924,1], [15.224,0.5], [15.464,0], [15.764,0.5], [16.044,0], [16.371,1], [16.511,0.5], [16.611,0], [16.911,0.5], [17.211,1], [17.631,0.5], [17.851,0], [18.031,0.5], [18.451,1], [18.731,0], [18.971,0.5], [19.431,0], [19.951,0.5], [20.171,1], [20.511,0.5], [20.751,0], [21.406,0.5], [21.526,1], [21.726,0.5], [21.886,0], [22.006,0.5], [22.366,1], [22.606,0.5], [22.846,0], [22.986,0.5], [23.026,1], [23.166,0.5], [23.346,0], [23.918,0.5], [24.018,1], [24.238,0], [24.438,0.5], [24.558,0], [24.998,0.5], [25.078,1], [25.258,0.5], [25.478,0], [25.778,0.5], [26.098,0], [26.379,1], [26.539,0.5], [26.939,0], [27.239,0.5], [27.599,1], [27.919,0.5], [28.079,0], [28.632,0.5], [28.812,1], [28.932,0.5], [29.072,0], [29.432,0.5], [29.652,1], [29.912,0.5], [30.092,0], [30.292,0.5], [30.552,1], [30.812,0.5], [31.192,0], [31.725,0.5], [31.885,1], [32.225,0], [32.405,0.5], [32.625,0], [33.125,0.5], [33.165,1], [33.265,0.5], [33.485,0], [33.765,0.5], [33.845,1], [33.985,0], [34.302,0.5], [34.509,0], [34.715,0.5], [34.922,1], [35.102,0.5], [35.382,0], [35.782,0.5], [36.022,1], [36.502,0], [36.681,0.5], [36.981,0], [37.321,0.5], [38.201,1], [38.301,0.5], [38.401,0], [38.701,0.5], [38.741,1], [38.901,0.5], [39.221,0], [39.718,0.5], [39.818,1], [40.098,0.5], [40.678,0], [41.138,0.5], [41.318,1], [41.518,0.5], [41.678,0], [42.774,0.5], [42.974,1], [43.234,0.5], [43.574,0], [43.894,0.5], [44.234,0], [44.586,1], [44.766,0], [44.886,0.5], [44.986,0], [45.526,0.5], [45.646,1], [45.846,0.5], [46.026,0], [46.246,0.5], [46.426,1], [46.506,0], [46.682,0.5], [46.822,0], [47.022,0.5], [47.162,1], [47.422,0.5], [47.722,0], [48.082,0.5], [48.282,1], [48.522,0.5], [48.922,0], [49.363,0.5], [49.483,1], [49.903,0.5], [50.083,0], [50.563,0.5], [50.663,1], [50.943,0.5], [51.203,0], [52.04,0.5], [52.08,0], [52.34,1], [52.44,0.5], [52.6,0], [53.24,0.5], [53.48,1], [53.72,0.5], [53.98,0], [54.798,0.5], [54.878,0], [55.038,1], [55.038,0.5], [55.278,0], [55.578,0.5], [55.998,1], [56.178,0.5], [56.438,0]];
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
