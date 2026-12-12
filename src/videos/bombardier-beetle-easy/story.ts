// Video 141 bombardier beetle pukulan ganda kavitasi (tanpa klaim sepanas matahari).
// Setup forest/reactor/spray/payoff satu hutan koheren, shot terbang S4. Dissolve 10f.
// Hook frame 0: beetle spray uap ke semut, duo explorer besar.
// File di-generate gen-story.py — edit shot di gen-story.py lalu jalankan ulang.
export const FPS = 30;
export const TOTAL = 1857;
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
  setup: "forest" | "reactor" | "spray" | "payoff"; name: string;
  camA: V3; camB: V3; lookA: V3; lookB: V3; fov: number;
  onetake: { carry: string; inFrame: string; concept: string };
};
export const SHOTS: ShotDef[] = [
  { n: 1, a: 0, b: 93, light: "calm", setup: "forest", name: "HOOK beetle spray uap ke semut, duo besar",
    camA: [0.15, 1.45, 3.97], camB: [0.05, 1.38, 3.67], lookA: [0, 1.18, -0.55], lookB: [0, 1.15, -0.55], fov: 52,
    onetake: { carry: "Beetle + spray uap taunt object", inFrame: "Frame 0: beetle spray, duo 60-70%", concept: "HOOK beetle spray uap ke semut, duo besar" } },
  { n: 2, a: 94, b: 177, light: "calm", setup: "forest", name: "Tommy: boiling spray? proof",
    camA: [-0.55, 1.35, 4.02], camB: [-0.45, 1.3, 3.72], lookA: [-0.05, 1.15, -0.4], lookB: [-0.05, 1.12, -0.4], fov: 52,
    onetake: { carry: "Rakus + mash daun tetap terlihat di belakang duo", inFrame: "Tommy menuntut bukti, Raka menyilangkan lengan", concept: "Tommy: boiling spray? proof" } },
  { n: 3, a: 178, b: 269, light: "calm", setup: "reactor", name: "Because: cutaway reaktor perut meledak",
    camA: [0.55, 1.55, 3.77], camB: [0.42, 1.48, 2.9], lookA: [0, 1.25, -0.7], lookB: [0, 1.22, -0.7], fov: 50,
    onetake: { carry: "Tetes jus hijau dari jari ke luka, daun dikunyah", inFrame: "Twist+because: kunyah, oles jus tepat ke pipi", concept: "Because: cutaway reaktor perut meledak" } },
  { n: 4, a: 270, b: 505, light: "calm", setup: "forest", name: "TERBANG hutan daun ke beetle cannon 100C",
    camA: [-1.7, 1.95, 4.7], camB: [1.7, 1.8, 4.35], lookA: [-0.9, 1.3, -1.2], lookB: [0.9, 1.25, -1.2], fov: 56,
    onetake: { carry: "Kamera meluncur: papan GUNUNG LEUSER -> tripod peneliti -> liana Akar Kuning", inFrame: "Hutan padat berlapis, peneliti, liana berdaun oval besar", concept: "TERBANG hutan daun ke beetle cannon 100C" } },
  { n: 5, a: 506, b: 580, light: "calm", setup: "spray", name: "10 m/s spray",
    camA: [-0.5, 1.6, 4.12], camB: [-0.4, 1.52, 3.82], lookA: [-0.1, 1.3, -0.8], lookB: [-0.08, 1.27, -0.8], fov: 52,
    onetake: { carry: "Luka merah di flange kanan Rakus + rival ber-flange di belakang", inFrame: "Tiga hari sebelumnya: luka akibat berkelahi", concept: "10 m/s spray" } },
  { n: 6, a: 581, b: 671, light: "calm", setup: "forest", name: "Tommy: boiling dari badan sendiri?",
    camA: [0.55, 1.3, 4.02], camB: [0.45, 1.25, 3.74], lookA: [0.05, 1.12, -0.4], lookB: [0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "Daun hero di tangan Rakus, liana di kanan", inFrame: "Tommy meremehkan: cuma makan siang?", concept: "Tommy: boiling dari badan sendiri?" } },
  { n: 7, a: 672, b: 765, light: "calm", setup: "reactor", name: "Gland berpasangan reservoir",
    camA: [-0.45, 1.5, 3.82], camB: [-0.35, 1.44, 2.95], lookA: [-0.05, 1.22, -0.65], lookB: [-0.05, 1.2, -0.65], fov: 50,
    onetake: { carry: "Papan 7 MINUTES + jam berputar, rahang Rakus mengunyah", inFrame: "Kunyah 7 menit tanpa menelan", concept: "Gland berpasangan reservoir" } },
  { n: 8, a: 766, b: 869, light: "calm", setup: "reactor", name: "25% peroksida 10% hidrokuinon jauh enzim",
    camA: [0.5, 1.62, 3.67], camB: [0.4, 1.55, 2.82], lookA: [0, 1.3, -0.75], lookB: [0, 1.27, -0.75], fov: 50,
    onetake: { carry: "Tetes jus hijau + jari panjang Rakus di luka", inFrame: "Olesan presisi hanya ke luka", concept: "25% peroksida 10% hidrokuinon jauh enzim" } },
  { n: 9, a: 870, b: 1045, light: "calm", setup: "reactor", name: "Valve satu droplet masuk reaksi",
    camA: [-0.55, 1.32, 4.02], camB: [-0.45, 1.27, 3.74], lookA: [-0.05, 1.12, -0.4], lookB: [-0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "Lengan/bulu Rakus bersih, luka satu-satunya sasaran", inFrame: "Tommy memeriksa: bukan lengan, bukan bulu?", concept: "Valve satu droplet masuk reaksi" } },
  { n: 10, a: 1046, b: 1139, light: "calm", setup: "reactor", name: "Enzim katalase peroksidase meledak",
    camA: [-0.5, 1.58, 3.92], camB: [-0.4, 1.5, 3.64], lookA: [-0.05, 1.28, -0.7], lookB: [-0.05, 1.25, -0.7], fov: 52,
    onetake: { carry: "Lalat mengelilingi luka lalu mash hijau menutupnya", inFrame: "Plester daun dibuat saat lalat berkumpul", concept: "Enzim katalase peroksidase meledak" } },
  { n: 11, a: 1140, b: 1221, light: "calm", setup: "forest", name: "Tommy: match inside bomb?",
    camA: [0.55, 1.35, 4.02], camB: [0.45, 1.3, 3.74], lookA: [0.05, 1.15, -0.4], lookB: [0.05, 1.12, -0.4], fov: 52,
    onetake: { carry: "Papan GREEN BANDAGE? + mash di pipi Rakus", inFrame: "Tommy mulai percaya: plester hijau buatan sendiri", concept: "Tommy: match inside bomb?" } },
  { n: 12, a: 1222, b: 1309, light: "calm", setup: "spray", name: "Tekanan tutup valve semprot keluar",
    camA: [-0.55, 1.45, 4.07], camB: [-0.45, 1.38, 3.77], lookA: [-0.1, 1.18, -0.6], lookB: [-0.08, 1.15, -0.6], fov: 52,
    onetake: { carry: "Mortar herbal + papan AKAR KUNING + liana", inFrame: "Warga lokal memakai tanaman ini untuk nyeri/sembuh", concept: "Tekanan tutup valve semprot keluar" } },
  { n: 13, a: 1310, b: 1381, light: "calm", setup: "spray", name: "Tekanan turun valve buka tembak lagi",
    camA: [0.5, 1.55, 3.97], camB: [0.4, 1.48, 3.7], lookA: [0.1, 1.28, -0.8], lookB: [0.08, 1.25, -0.8], fov: 52,
    onetake: { carry: "Perisai senyawa biru menghadang bakteri pink, latar hutan terang", inFrame: "Antibakteri + anti-inflamasi di studi laboratorium", concept: "Tekanan turun valve buka tembak lagi" } },
  { n: 14, a: 1382, b: 1459, light: "calm", setup: "forest", name: "Tommy: how fast repeat?",
    camA: [-0.55, 1.32, 4.02], camB: [-0.45, 1.27, 3.74], lookA: [-0.05, 1.12, -0.4], lookB: [-0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "Beetle + spray uap taunt object", inFrame: "Tommy menuntut klaim sebab-akibat", concept: "Tommy: how fast repeat?" } },
  { n: 15, a: 1460, b: 1553, light: "calm", setup: "spray", name: "700 denyut per detik",
    camA: [0.5, 1.4, 4.02], camB: [0.4, 1.34, 3.74], lookA: [0, 1.16, -0.5], lookB: [0, 1.13, -0.5], fov: 52,
    onetake: { carry: "Papan CAN'T PROVE IT YET", inFrame: "Kejujuran ilmiah: belum terbukti daun penyebabnya", concept: "700 denyut per detik" } },
  { n: 16, a: 1554, b: 1616, light: "calm", setup: "spray", name: "Aim attacker 30 cm",
    camA: [-0.4, 1.75, 4.32], camB: [-0.3, 1.66, 4.02], lookA: [0, 1.35, -0.9], lookB: [0, 1.32, -0.9], fov: 54,
    onetake: { carry: "Ubin DAY 1-5 pop berurutan, bekas luka samar", inFrame: "Lima hari: luka tertutup tanpa infeksi", concept: "Aim attacker 30 cm" } },
  { n: 17, a: 1617, b: 1685, light: "calm", setup: "forest", name: "Tommy: boiling machine gun?",
    camA: [-0.5, 1.38, 4.02], camB: [-0.4, 1.32, 3.74], lookA: [-0.05, 1.15, -0.5], lookB: [-0.05, 1.12, -0.5], fov: 52,
    onetake: { carry: "Kalender 5 hari tetap terlihat", inFrame: "Tommy takjub, bertanya sebulan kemudian", concept: "Tommy: boiling machine gun?" } },
  { n: 18, a: 1686, b: 1776, light: "calm", setup: "payoff", name: "Payoff machine gun tak masak diri",
    camA: [0.5, 1.5, 3.97], camB: [0.4, 1.43, 3.7], lookA: [0.05, 1.24, -0.65], lookB: [0.05, 1.21, -0.65], fov: 52,
    onetake: { carry: "Papan FIRST KNOWN CASE + bekas luka samar di flange", inFrame: "Payoff: hanya bekas samar, kasus pertama yang diketahui", concept: "Payoff machine gun tak masak diri" } },
  { n: 19, a: 1777, b: 1856, light: "calm", setup: "payoff", name: "PAYOFF spray lagi CTA suara",
    camA: [0.2, 1.5, 4.17], camB: [0.08, 1.4, 3.72], lookA: [0, 1.2, -0.55], lookB: [0, 1.16, -0.55], fov: 52,
    onetake: { carry: "Beetle + spray uap taunt object", inFrame: "Duo mengangguk ke kamera, CTA suara saja", concept: "PAYOFF spray lagi CTA suara" } }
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
const TALK_RAKA: [number, number][] = [[2, 92], [180, 267], [430, 504], [674, 764], [957, 1044], [1224, 1307], [1462, 1551], [1688, 1774]];
const TALK_TOMMY: [number, number][] = [[96, 176], [370, 425], [584, 669], [872, 953], [1143, 1220], [1384, 1457], [1619, 1684]];
export const rakaTalking = (f: number): boolean => TALK_RAKA.some(([a, b]) => f >= a && f < b);
export const tommyTalking = (f: number): boolean => TALK_TOMMY.some(([a, b]) => f >= a && f < b);
export const talkAt = (f: number): number => (rakaTalking(f) || tommyTalking(f)) ? rhubarbTalkAt(f) : 0;

// ---- Rhubarb lip-sync (cue -> openness 0/0,5/1); kosong = envelope ----
export const RHUBARB_CUES: [number, number][] = [[0.0,0], [0.45,0.5], [0.63,1], [0.85,0.5], [1.15,0], [1.49,0.5], [1.83,1], [2.13,0.5], [2.47,0], [2.61,0.5], [2.73,1], [2.95,0], [3.203,0.5], [3.503,0], [3.903,0.5], [4.243,0], [4.483,1], [4.563,0.5], [4.663,0], [4.843,0.5], [5.143,0], [5.363,1], [5.483,0.5], [5.583,0], [6.007,0.5], [6.187,1], [6.447,0.5], [6.827,0], [7.087,0.5], [7.467,1], [7.667,0.5], [8.147,0], [8.507,0.5], [8.667,0], [8.707,1], [8.787,0], [9.063,0.5], [9.243,0], [9.443,0.5], [9.903,1], [10.143,0], [10.323,0.5], [10.383,0], [10.723,0.5], [11.043,1], [11.363,0.5], [11.603,0], [11.783,0.5], [11.983,0], [12.327,1], [12.427,0.5], [12.687,0], [13.047,0.5], [13.267,1], [13.587,0.5], [13.807,0], [13.927,0.5], [14.047,0], [14.329,1], [14.469,0.5], [14.729,0], [15.009,0.5], [15.869,1], [15.942,0.5], [16.016,0], [16.089,0.5], [16.449,0], [16.629,1], [16.669,0], [16.944,0.5], [17.124,0], [17.364,0.5], [17.684,0], [17.844,1], [18.144,0.5], [18.244,0], [18.724,0.5], [18.814,1], [18.904,0.5], [19.064,0], [19.452,0.5], [19.732,1], [20.112,0.5], [20.412,0], [20.832,0.5], [21.032,1], [21.192,0.5], [21.532,0], [22.032,0.5], [22.292,0], [22.466,1], [22.726,0.5], [22.886,0], [23.346,0.5], [23.506,1], [23.746,0.5], [24.086,0], [24.526,0.5], [24.926,1], [25.426,0], [25.609,0.5], [25.719,0], [25.829,0.5], [26.349,1], [27.349,0.5], [27.569,0], [27.789,0.5], [28.009,0], [28.129,1], [28.209,0.5], [28.349,0], [28.489,0.5], [28.689,0], [29.083,1], [29.223,0.5], [29.643,0], [29.923,0.5], [30.043,1], [30.263,0.5], [30.583,0], [30.863,0.5], [31.263,1], [31.583,0], [31.907,0.5], [32.047,0], [32.347,0.5], [32.567,1], [32.807,0.5], [33.107,0], [33.487,0.5], [33.867,1], [34.067,0.5], [34.187,0], [34.427,0.5], [34.707,0], [34.947,1], [35.167,0], [35.347,0.5], [35.787,0], [35.847,0.5], [36.287,1], [36.487,0.5], [36.827,0], [36.967,0.5], [37.247,1], [37.487,0.5], [37.827,0], [38.804,0.5], [38.944,0], [39.124,1], [39.484,0.5], [39.624,0], [39.844,0.5], [40.164,1], [40.304,0.5], [40.464,0], [41.072,0.5], [41.452,1], [41.552,0.5], [41.692,0], [41.932,0.5], [42.212,1], [42.552,0.5], [42.952,0], [43.272,0.5], [43.472,0], [43.726,1], [43.846,0.5], [43.906,0], [44.046,0.5], [44.306,0], [44.566,1], [44.606,0.5], [44.766,0], [45.286,0.5], [45.366,1], [45.546,0.5], [45.726,0], [46.144,0.5], [46.444,1], [46.684,0.5], [47.024,0], [47.304,0.5], [47.584,1], [47.744,0.5], [47.824,0], [48.144,0.5], [48.444,0], [48.73,1], [48.85,0.5], [49.61,0], [49.75,0.5], [49.89,1], [50.03,0.5], [50.39,0], [50.85,0.5], [51.13,1], [51.39,0], [51.57,0.5], [51.63,0], [52.025,0.5], [52.205,1], [52.345,0.5], [52.505,0], [52.585,0.5], [52.685,1], [53.285,0.5], [53.415,0], [53.545,0.5], [53.785,0], [53.967,1], [54.107,0.5], [54.427,0], [54.727,0.5], [54.947,1], [55.067,0.5], [55.447,0], [55.787,0.5], [56.007,0], [56.283,1], [56.603,0.5], [56.983,0], [57.243,0.5], [57.543,1], [57.823,0.5], [58.063,0], [58.223,0.5], [58.623,1], [58.803,0.5], [58.983,0], [59.792,0.5], [59.912,1], [60.112,0.5], [60.352,0], [60.672,0.5], [60.932,1], [61.112,0.5], [61.472,0]];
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
