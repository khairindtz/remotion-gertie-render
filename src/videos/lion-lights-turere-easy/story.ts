// Video 137 Richard Turere Lion Lights Kenya.
// Setup boma/lion/scrap/payoff satu boma savana malam koheren, shot terbang S4. Dissolve 10f.
// Hook frame 0: singa mundur dari LED chasing pagar boma, duo besar.
// File di-generate gen-story.py — edit shot di gen-story.py lalu jalankan ulang.
export const FPS = 30;
export const TOTAL = 1716;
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
  raka: { name: "Raka (pencerita)", scale: 0.97 },
  tommy: { name: "Tommy (skeptis)", scale: 1.0 },
  phillips: { name: "Richard Turere", scale: 1.0 },
  nav: { name: "Herder Maasai", scale: 0.98 },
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
  12: [{ who: "raka", action: "point", pos: [-0.4, 0, 0.52] }, { who: "tommy", action: "idle", pos: [0.42, 0, 0.44] }, { who: "nav", action: "point", pos: [1.05, 0, -0.35] }],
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
  setup: "boma" | "lion" | "scrap" | "payoff"; name: string;
  camA: V3; camB: V3; lookA: V3; lookB: V3; fov: number;
  onetake: { carry: string; inFrame: string; concept: string };
};
export const SHOTS: ShotDef[] = [
  { n: 1, a: 0, b: 86, light: "calm", setup: "boma", name: "HOOK Rakus oles mash daun ke pipi, duo besar",
    camA: [0.15, 1.45, 3.97], camB: [0.05, 1.38, 3.67], lookA: [0, 1.18, -0.55], lookB: [0, 1.15, -0.55], fov: 52,
    onetake: { carry: "Mash daun hijau di flange Rakus (taunt object) + daun hero di tangan", inFrame: "Frame 0: Rakus tengah mengoles pipi, Raka 60-70% menunjuk, Tommy kaget", concept: "HOOK Rakus oles mash daun ke pipi, duo besar" } },
  { n: 2, a: 87, b: 166, light: "calm", setup: "boma", name: "Tommy: animals don't make medicine",
    camA: [-0.55, 1.35, 4.02], camB: [-0.45, 1.3, 3.72], lookA: [-0.05, 1.15, -0.4], lookB: [-0.05, 1.12, -0.4], fov: 52,
    onetake: { carry: "Rakus + mash daun tetap terlihat di belakang duo", inFrame: "Tommy menuntut bukti, Raka menyilangkan lengan", concept: "Tommy: animals don't make medicine" } },
  { n: 3, a: 167, b: 253, light: "calm", setup: "lion", name: "Because: kunyah lalu tekan jus ke pipi",
    camA: [0.55, 1.55, 3.77], camB: [0.42, 1.48, 2.9], lookA: [0, 1.25, -0.7], lookB: [0, 1.22, -0.7], fov: 50,
    onetake: { carry: "Tetes jus hijau dari jari ke luka, daun dikunyah", inFrame: "Twist+because: kunyah, oles jus tepat ke pipi", concept: "Because: kunyah lalu tekan jus ke pipi" } },
  { n: 4, a: 254, b: 488, light: "calm", setup: "boma", name: "TERBANG PANJANG Leuser peneliti ke liana Akar Kuning",
    camA: [-1.7, 1.95, 4.7], camB: [1.7, 1.8, 4.35], lookA: [-0.9, 1.3, -1.2], lookB: [0.9, 1.25, -1.2], fov: 56,
    onetake: { carry: "Kamera meluncur: papan GUNUNG LEUSER -> tripod peneliti -> liana Akar Kuning", inFrame: "Hutan padat berlapis, peneliti, liana berdaun oval besar", concept: "TERBANG PANJANG Leuser peneliti ke liana Akar Kuning" } },
  { n: 5, a: 489, b: 566, light: "calm", setup: "boma", name: "Luka flange kanan, rival di pohon",
    camA: [-0.5, 1.6, 4.12], camB: [-0.4, 1.52, 3.82], lookA: [-0.1, 1.3, -0.8], lookB: [-0.08, 1.27, -0.8], fov: 52,
    onetake: { carry: "Luka merah di flange kanan Rakus + rival ber-flange di belakang", inFrame: "Tiga hari sebelumnya: luka akibat berkelahi", concept: "Luka flange kanan, rival di pohon" } },
  { n: 6, a: 567, b: 637, light: "calm", setup: "boma", name: "Tommy: lunch near a cut?",
    camA: [0.55, 1.3, 4.02], camB: [0.45, 1.25, 3.74], lookA: [0.05, 1.12, -0.4], lookB: [0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "Daun hero di tangan Rakus, liana di kanan", inFrame: "Tommy meremehkan: cuma makan siang?", concept: "Tommy: lunch near a cut?" } },
  { n: 7, a: 638, b: 707, light: "calm", setup: "lion", name: "Kunyah tanpa menelan 7 menit",
    camA: [-0.45, 1.5, 3.82], camB: [-0.35, 1.44, 2.95], lookA: [-0.05, 1.22, -0.65], lookB: [-0.05, 1.2, -0.65], fov: 50,
    onetake: { carry: "Papan 7 MINUTES + jam berputar, rahang Rakus mengunyah", inFrame: "Kunyah 7 menit tanpa menelan", concept: "Kunyah tanpa menelan 7 menit" } },
  { n: 8, a: 708, b: 782, light: "calm", setup: "lion", name: "Jari mengoles jus tepat luka",
    camA: [0.5, 1.62, 3.67], camB: [0.4, 1.55, 2.82], lookA: [0, 1.3, -0.75], lookB: [0, 1.27, -0.75], fov: 50,
    onetake: { carry: "Tetes jus hijau + jari panjang Rakus di luka", inFrame: "Olesan presisi hanya ke luka", concept: "Jari mengoles jus tepat luka" } },
  { n: 9, a: 783, b: 927, light: "calm", setup: "boma", name: "Tommy only the wound? Raka: again and again",
    camA: [-0.55, 1.32, 4.02], camB: [-0.45, 1.27, 3.74], lookA: [-0.05, 1.12, -0.4], lookB: [-0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "Lengan/bulu Rakus bersih, luka satu-satunya sasaran", inFrame: "Tommy memeriksa: bukan lengan, bukan bulu?", concept: "Tommy only the wound? Raka: again and again" } },
  { n: 10, a: 928, b: 1024, light: "calm", setup: "boma", name: "Lalat datang, mash menutup luka",
    camA: [-0.5, 1.58, 3.92], camB: [-0.4, 1.5, 3.64], lookA: [-0.05, 1.28, -0.7], lookB: [-0.05, 1.25, -0.7], fov: 52,
    onetake: { carry: "Lalat mengelilingi luka lalu mash hijau menutupnya", inFrame: "Plester daun dibuat saat lalat berkumpul", concept: "Lalat datang, mash menutup luka" } },
  { n: 11, a: 1025, b: 1085, light: "calm", setup: "boma", name: "Tommy: green bandage?",
    camA: [0.55, 1.35, 4.02], camB: [0.45, 1.3, 3.74], lookA: [0.05, 1.15, -0.4], lookB: [0.05, 1.12, -0.4], fov: 52,
    onetake: { carry: "Papan GREEN BANDAGE? + mash di pipi Rakus", inFrame: "Tommy mulai percaya: plester hijau buatan sendiri", concept: "Tommy: green bandage?" } },
  { n: 12, a: 1086, b: 1162, light: "calm", setup: "boma", name: "Penggunaan lokal Akar Kuning, mortar",
    camA: [-0.55, 1.45, 4.07], camB: [-0.45, 1.38, 3.77], lookA: [-0.1, 1.18, -0.6], lookB: [-0.08, 1.15, -0.6], fov: 52,
    onetake: { carry: "Mortar herbal + papan AKAR KUNING + liana", inFrame: "Warga lokal memakai tanaman ini untuk nyeri/sembuh", concept: "Penggunaan lokal Akar Kuning, mortar" } },
  { n: 13, a: 1163, b: 1224, light: "calm", setup: "scrap", name: "Senyawa vs bakteri, perisai",
    camA: [0.5, 1.55, 3.97], camB: [0.4, 1.48, 3.7], lookA: [0.1, 1.28, -0.8], lookB: [0.08, 1.25, -0.8], fov: 52,
    onetake: { carry: "Perisai senyawa biru menghadang bakteri pink, latar hutan terang", inFrame: "Antibakteri + anti-inflamasi di studi laboratorium", concept: "Senyawa vs bakteri, perisai" } },
  { n: 14, a: 1225, b: 1291, light: "calm", setup: "boma", name: "Tommy: did the leaf heal him?",
    camA: [-0.55, 1.32, 4.02], camB: [-0.45, 1.27, 3.74], lookA: [-0.05, 1.12, -0.4], lookB: [-0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "Mash daun di pipi Rakus di belakang duo", inFrame: "Tommy menuntut klaim sebab-akibat", concept: "Tommy: did the leaf heal him?" } },
  { n: 15, a: 1292, b: 1388, light: "calm", setup: "boma", name: "Raka: can't prove it yet",
    camA: [0.5, 1.4, 4.02], camB: [0.4, 1.34, 3.74], lookA: [0, 1.16, -0.5], lookB: [0, 1.13, -0.5], fov: 52,
    onetake: { carry: "Papan CAN'T PROVE IT YET", inFrame: "Kejujuran ilmiah: belum terbukti daun penyebabnya", concept: "Raka: can't prove it yet" } },
  { n: 16, a: 1389, b: 1466, light: "calm", setup: "scrap", name: "Kalender 5 hari luka menutup",
    camA: [-0.4, 1.75, 4.32], camB: [-0.3, 1.66, 4.02], lookA: [0, 1.35, -0.9], lookB: [0, 1.32, -0.9], fov: 54,
    onetake: { carry: "Ubin DAY 1-5 pop berurutan, bekas luka samar", inFrame: "Lima hari: luka tertutup tanpa infeksi", concept: "Kalender 5 hari luka menutup" } },
  { n: 17, a: 1467, b: 1542, light: "calm", setup: "scrap", name: "Tommy: five days? a month later?",
    camA: [-0.5, 1.38, 4.02], camB: [-0.4, 1.32, 3.74], lookA: [-0.05, 1.15, -0.5], lookB: [-0.05, 1.12, -0.5], fov: 52,
    onetake: { carry: "Kalender 5 hari tetap terlihat", inFrame: "Tommy takjub, bertanya sebulan kemudian", concept: "Tommy: five days? a month later?" } },
  { n: 18, a: 1543, b: 1637, light: "calm", setup: "boma", name: "Bekas samar, first known case",
    camA: [0.5, 1.5, 3.97], camB: [0.4, 1.43, 3.7], lookA: [0.05, 1.24, -0.65], lookB: [0.05, 1.21, -0.65], fov: 52,
    onetake: { carry: "Papan FIRST KNOWN CASE + bekas luka samar di flange", inFrame: "Payoff: hanya bekas samar, kasus pertama yang diketahui", concept: "Bekas samar, first known case" } },
  { n: 19, a: 1638, b: 1715, light: "calm", setup: "payoff", name: "PAYOFF plester daun kembali, CTA suara",
    camA: [0.2, 1.5, 4.17], camB: [0.08, 1.4, 3.72], lookA: [0, 1.2, -0.55], lookB: [0, 1.16, -0.55], fov: 52,
    onetake: { carry: "Mash daun hijau kembali di pipi Rakus, cahaya emas, tanpa kartu UI", inFrame: "Duo mengangguk ke kamera, CTA suara saja", concept: "PAYOFF plester daun kembali, CTA suara" } }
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
const TALK_RAKA: [number, number][] = [[2, 85], [169, 252], [419, 487], [641, 705], [852, 926], [1089, 1161], [1294, 1386], [1545, 1636]];
const TALK_TOMMY: [number, number][] = [[89, 164], [354, 415], [569, 636], [785, 847], [1028, 1084], [1227, 1289], [1469, 1541]];
export const rakaTalking = (f: number): boolean => TALK_RAKA.some(([a, b]) => f >= a && f < b);
export const tommyTalking = (f: number): boolean => TALK_TOMMY.some(([a, b]) => f >= a && f < b);
export const talkAt = (f: number): number => (rakaTalking(f) || tommyTalking(f)) ? rhubarbTalkAt(f) : 0;

// ---- Rhubarb lip-sync (cue -> openness 0/0,5/1); kosong = envelope ----
export const RHUBARB_CUES: [number, number][] = [[0.0,0], [0.47,0.5], [0.91,0], [1.17,1], [1.22,0.5], [1.27,0], [1.59,0.5], [1.91,1], [2.15,0.5], [2.39,0], [2.967,0.5], [3.247,0], [3.447,1], [3.807,0.5], [4.007,0], [4.347,0.5], [4.667,0], [4.987,1], [5.127,0.5], [5.227,0], [5.628,0.5], [5.868,1], [6.228,0.5], [6.508,0], [6.848,0.5], [7.028,1], [7.268,0.5], [7.528,0], [7.668,0.5], [7.888,1], [8.308,0], [8.543,0.5], [8.743,0], [9.303,0.5], [9.843,1], [10.003,0.5], [10.163,0], [10.463,0.5], [10.783,1], [11.123,0.5], [11.363,0], [11.815,0.5], [11.915,1], [12.175,0.5], [12.595,0], [12.935,0.5], [13.255,0], [13.555,1], [13.735,0], [13.978,0.5], [14.078,0], [14.698,0.5], [14.788,1], [14.878,0.5], [15.298,0], [15.478,0.5], [15.598,1], [16.018,0], [16.39,0.5], [16.53,0], [16.63,0.5], [16.97,0], [17.15,1], [17.31,0.5], [17.49,0], [17.59,0.5], [17.69,1], [18.31,0.5], [18.53,0], [18.968,0.5], [19.268,1], [19.588,0.5], [19.928,0], [20.308,0.5], [20.548,1], [20.748,0.5], [20.928,0], [21.351,0.5], [21.451,1], [21.571,0.5], [21.991,0], [22.211,0.5], [22.451,1], [22.631,0.5], [22.771,0], [23.071,0.5], [23.351,0], [23.665,1], [23.785,0.5], [23.985,0], [24.165,0.5], [24.325,1], [24.685,0], [24.985,0.5], [25.145,0], [25.365,0.5], [25.545,1], [25.765,0.5], [25.985,0], [26.329,0.5], [26.649,1], [26.729,0.5], [26.849,0], [27.069,0.5], [27.409,1], [27.629,0.5], [27.949,0], [28.685,0.5], [28.785,0], [29.045,1], [29.125,0.5], [29.285,0], [29.525,0.5], [29.965,1], [30.125,0.5], [30.425,0], [31.019,0.5], [31.279,1], [31.539,0.5], [31.879,0], [32.159,0.5], [32.379,1], [32.659,0.5], [33.039,0], [33.239,0.5], [33.579,1], [33.639,0.5], [33.899,0], [34.795,0.5], [34.895,1], [35.315,0.5], [35.475,0], [35.635,0.5], [35.955,0], [36.288,1], [36.528,0], [36.728,0.5], [36.908,0], [37.108,0.5], [37.328,1], [37.428,0.5], [37.608,0], [37.868,0.5], [38.228,1], [38.668,0], [38.849,0.5], [39.009,0], [39.389,0.5], [39.489,1], [39.589,0], [39.749,0.5], [40.009,0], [40.119,0.5], [40.229,1], [40.389,0.5], [40.449,0], [40.895,0.5], [41.055,1], [41.435,0.5], [41.695,0], [42.055,0.5], [42.295,1], [42.495,0.5], [42.755,0], [43.626,0.5], [43.786,1], [44.006,0.5], [44.326,0], [44.726,0.5], [45.006,1], [45.406,0.5], [45.786,0], [46.363,0.5], [46.603,0], [46.763,1], [46.863,0.5], [47.063,0], [47.243,0.5], [47.463,1], [48.183,0.5], [48.25,0], [48.316,0.5], [48.383,1], [48.603,0.5], [48.763,0], [49.083,0.5], [49.193,1], [49.733,0.5], [49.973,0], [50.253,0.5], [50.673,1], [50.833,0.5], [51.213,0], [51.761,0.5], [52.021,0], [52.181,1], [52.241,0.5], [52.361,0], [52.641,0.5], [52.901,0], [53.141,1], [53.241,0.5], [53.641,0], [53.781,0.5], [53.981,1], [54.181,0], [54.668,0.5], [54.948,0], [55.228,0.5], [55.368,1], [55.608,0], [55.808,0.5], [56.008,0], [56.268,0.5], [56.668,1], [56.728,0.5], [56.948,0]];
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
