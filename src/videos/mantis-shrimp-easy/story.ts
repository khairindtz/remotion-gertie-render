// Video 136 mantis shrimp pukulan ganda kavitasi (tanpa klaim sepanas matahari).
// Setup reef/club/bubble/payoff satu reef koheren, shot terbang S4. Dissolve 10f.
// Hook frame 0: club memukul cangkang + gelembung kavitasi, duo penyelam besar.
// File di-generate gen-story.py — edit shot di gen-story.py lalu jalankan ulang.
export const FPS = 30;
export const TOTAL = 1765;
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
  setup: "reef" | "club" | "bubble" | "payoff"; name: string;
  camA: V3; camB: V3; lookA: V3; lookB: V3; fov: number;
  onetake: { carry: string; inFrame: string; concept: string };
};
export const SHOTS: ShotDef[] = [
  { n: 1, a: 0, b: 83, light: "calm", setup: "reef", name: "HOOK Rakus oles mash daun ke pipi, duo besar",
    camA: [0.15, 1.45, 3.97], camB: [0.05, 1.38, 3.67], lookA: [0, 1.18, -0.55], lookB: [0, 1.15, -0.55], fov: 52,
    onetake: { carry: "Mash daun hijau di flange Rakus (taunt object) + daun hero di tangan", inFrame: "Frame 0: Rakus tengah mengoles pipi, Raka 60-70% menunjuk, Tommy kaget", concept: "HOOK Rakus oles mash daun ke pipi, duo besar" } },
  { n: 2, a: 84, b: 163, light: "calm", setup: "reef", name: "Tommy: animals don't make medicine",
    camA: [-0.55, 1.35, 4.02], camB: [-0.45, 1.3, 3.72], lookA: [-0.05, 1.15, -0.4], lookB: [-0.05, 1.12, -0.4], fov: 52,
    onetake: { carry: "Rakus + mash daun tetap terlihat di belakang duo", inFrame: "Tommy menuntut bukti, Raka menyilangkan lengan", concept: "Tommy: animals don't make medicine" } },
  { n: 3, a: 164, b: 257, light: "calm", setup: "club", name: "Because: kunyah lalu tekan jus ke pipi",
    camA: [0.55, 1.55, 3.77], camB: [0.42, 1.48, 2.9], lookA: [0, 1.25, -0.7], lookB: [0, 1.22, -0.7], fov: 50,
    onetake: { carry: "Tetes jus hijau dari jari ke luka, daun dikunyah", inFrame: "Twist+because: kunyah, oles jus tepat ke pipi", concept: "Because: kunyah lalu tekan jus ke pipi" } },
  { n: 4, a: 258, b: 503, light: "calm", setup: "reef", name: "TERBANG PANJANG Leuser peneliti ke liana Akar Kuning",
    camA: [-1.7, 1.95, 4.7], camB: [1.7, 1.8, 4.35], lookA: [-0.9, 1.3, -1.2], lookB: [0.9, 1.25, -1.2], fov: 56,
    onetake: { carry: "Kamera meluncur: papan GUNUNG LEUSER -> tripod peneliti -> liana Akar Kuning", inFrame: "Hutan padat berlapis, peneliti, liana berdaun oval besar", concept: "TERBANG PANJANG Leuser peneliti ke liana Akar Kuning" } },
  { n: 5, a: 504, b: 605, light: "calm", setup: "reef", name: "Luka flange kanan, rival di pohon",
    camA: [-0.5, 1.6, 4.12], camB: [-0.4, 1.52, 3.82], lookA: [-0.1, 1.3, -0.8], lookB: [-0.08, 1.27, -0.8], fov: 52,
    onetake: { carry: "Luka merah di flange kanan Rakus + rival ber-flange di belakang", inFrame: "Tiga hari sebelumnya: luka akibat berkelahi", concept: "Luka flange kanan, rival di pohon" } },
  { n: 6, a: 606, b: 686, light: "calm", setup: "reef", name: "Tommy: lunch near a cut?",
    camA: [0.55, 1.3, 4.02], camB: [0.45, 1.25, 3.74], lookA: [0.05, 1.12, -0.4], lookB: [0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "Daun hero di tangan Rakus, liana di kanan", inFrame: "Tommy meremehkan: cuma makan siang?", concept: "Tommy: lunch near a cut?" } },
  { n: 7, a: 687, b: 771, light: "calm", setup: "club", name: "Kunyah tanpa menelan 7 menit",
    camA: [-0.45, 1.5, 3.82], camB: [-0.35, 1.44, 2.95], lookA: [-0.05, 1.22, -0.65], lookB: [-0.05, 1.2, -0.65], fov: 50,
    onetake: { carry: "Papan 7 MINUTES + jam berputar, rahang Rakus mengunyah", inFrame: "Kunyah 7 menit tanpa menelan", concept: "Kunyah tanpa menelan 7 menit" } },
  { n: 8, a: 772, b: 846, light: "calm", setup: "club", name: "Jari mengoles jus tepat luka",
    camA: [0.5, 1.62, 3.67], camB: [0.4, 1.55, 2.82], lookA: [0, 1.3, -0.75], lookB: [0, 1.27, -0.75], fov: 50,
    onetake: { carry: "Tetes jus hijau + jari panjang Rakus di luka", inFrame: "Olesan presisi hanya ke luka", concept: "Jari mengoles jus tepat luka" } },
  { n: 9, a: 847, b: 1000, light: "calm", setup: "reef", name: "Tommy only the wound? Raka: again and again",
    camA: [-0.55, 1.32, 4.02], camB: [-0.45, 1.27, 3.74], lookA: [-0.05, 1.12, -0.4], lookB: [-0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "Lengan/bulu Rakus bersih, luka satu-satunya sasaran", inFrame: "Tommy memeriksa: bukan lengan, bukan bulu?", concept: "Tommy only the wound? Raka: again and again" } },
  { n: 10, a: 1001, b: 1081, light: "calm", setup: "reef", name: "Lalat datang, mash menutup luka",
    camA: [-0.5, 1.58, 3.92], camB: [-0.4, 1.5, 3.64], lookA: [-0.05, 1.28, -0.7], lookB: [-0.05, 1.25, -0.7], fov: 52,
    onetake: { carry: "Lalat mengelilingi luka lalu mash hijau menutupnya", inFrame: "Plester daun dibuat saat lalat berkumpul", concept: "Lalat datang, mash menutup luka" } },
  { n: 11, a: 1082, b: 1134, light: "calm", setup: "reef", name: "Tommy: green bandage?",
    camA: [0.55, 1.35, 4.02], camB: [0.45, 1.3, 3.74], lookA: [0.05, 1.15, -0.4], lookB: [0.05, 1.12, -0.4], fov: 52,
    onetake: { carry: "Papan GREEN BANDAGE? + mash di pipi Rakus", inFrame: "Tommy mulai percaya: plester hijau buatan sendiri", concept: "Tommy: green bandage?" } },
  { n: 12, a: 1135, b: 1216, light: "calm", setup: "reef", name: "Penggunaan lokal Akar Kuning, mortar",
    camA: [-0.55, 1.45, 4.07], camB: [-0.45, 1.38, 3.77], lookA: [-0.1, 1.18, -0.6], lookB: [-0.08, 1.15, -0.6], fov: 52,
    onetake: { carry: "Mortar herbal + papan AKAR KUNING + liana", inFrame: "Warga lokal memakai tanaman ini untuk nyeri/sembuh", concept: "Penggunaan lokal Akar Kuning, mortar" } },
  { n: 13, a: 1217, b: 1296, light: "calm", setup: "bubble", name: "Senyawa vs bakteri, perisai",
    camA: [0.5, 1.55, 3.97], camB: [0.4, 1.48, 3.7], lookA: [0.1, 1.28, -0.8], lookB: [0.08, 1.25, -0.8], fov: 52,
    onetake: { carry: "Perisai senyawa biru menghadang bakteri pink, latar hutan terang", inFrame: "Antibakteri + anti-inflamasi di studi laboratorium", concept: "Senyawa vs bakteri, perisai" } },
  { n: 14, a: 1297, b: 1361, light: "calm", setup: "reef", name: "Tommy: did the leaf heal him?",
    camA: [-0.55, 1.32, 4.02], camB: [-0.45, 1.27, 3.74], lookA: [-0.05, 1.12, -0.4], lookB: [-0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "Mash daun di pipi Rakus di belakang duo", inFrame: "Tommy menuntut klaim sebab-akibat", concept: "Tommy: did the leaf heal him?" } },
  { n: 15, a: 1362, b: 1430, light: "calm", setup: "reef", name: "Raka: can't prove it yet",
    camA: [0.5, 1.4, 4.02], camB: [0.4, 1.34, 3.74], lookA: [0, 1.16, -0.5], lookB: [0, 1.13, -0.5], fov: 52,
    onetake: { carry: "Papan CAN'T PROVE IT YET", inFrame: "Kejujuran ilmiah: belum terbukti daun penyebabnya", concept: "Raka: can't prove it yet" } },
  { n: 16, a: 1431, b: 1518, light: "calm", setup: "bubble", name: "Kalender 5 hari luka menutup",
    camA: [-0.4, 1.75, 4.32], camB: [-0.3, 1.66, 4.02], lookA: [0, 1.35, -0.9], lookB: [0, 1.32, -0.9], fov: 54,
    onetake: { carry: "Ubin DAY 1-5 pop berurutan, bekas luka samar", inFrame: "Lima hari: luka tertutup tanpa infeksi", concept: "Kalender 5 hari luka menutup" } },
  { n: 17, a: 1519, b: 1601, light: "calm", setup: "bubble", name: "Tommy: five days? a month later?",
    camA: [-0.5, 1.38, 4.02], camB: [-0.4, 1.32, 3.74], lookA: [-0.05, 1.15, -0.5], lookB: [-0.05, 1.12, -0.5], fov: 52,
    onetake: { carry: "Kalender 5 hari tetap terlihat", inFrame: "Tommy takjub, bertanya sebulan kemudian", concept: "Tommy: five days? a month later?" } },
  { n: 18, a: 1602, b: 1679, light: "calm", setup: "reef", name: "Bekas samar, first known case",
    camA: [0.5, 1.5, 3.97], camB: [0.4, 1.43, 3.7], lookA: [0.05, 1.24, -0.65], lookB: [0.05, 1.21, -0.65], fov: 52,
    onetake: { carry: "Papan FIRST KNOWN CASE + bekas luka samar di flange", inFrame: "Payoff: hanya bekas samar, kasus pertama yang diketahui", concept: "Bekas samar, first known case" } },
  { n: 19, a: 1680, b: 1764, light: "calm", setup: "payoff", name: "PAYOFF plester daun kembali, CTA suara",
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
const TALK_RAKA: [number, number][] = [[2, 82], [166, 255], [425, 502], [690, 770], [912, 999], [1137, 1215], [1364, 1429], [1604, 1678]];
const TALK_TOMMY: [number, number][] = [[87, 162], [359, 421], [608, 685], [849, 907], [1084, 1133], [1300, 1360], [1521, 1600]];
export const rakaTalking = (f: number): boolean => TALK_RAKA.some(([a, b]) => f >= a && f < b);
export const tommyTalking = (f: number): boolean => TALK_TOMMY.some(([a, b]) => f >= a && f < b);
export const talkAt = (f: number): number => (rakaTalking(f) || tommyTalking(f)) ? rhubarbTalkAt(f) : 0;

// ---- Rhubarb lip-sync (cue -> openness 0/0,5/1); kosong = envelope ----
export const RHUBARB_CUES: [number, number][] = [[0.0,0], [0.47,0.5], [0.59,1], [0.89,0.5], [1.13,0], [1.41,0.5], [1.81,1], [2.05,0.5], [2.19,0], [2.43,0.5], [2.63,0], [2.89,1], [3.15,0], [3.43,0.5], [3.57,0], [3.83,0.5], [4.13,1], [4.27,0.5], [4.57,0], [4.99,0.5], [5.09,1], [5.29,0], [5.544,0.5], [5.704,0], [5.944,0.5], [6.184,1], [6.524,0.5], [6.664,0], [7.064,0.5], [7.164,1], [7.604,0.5], [7.884,0], [8.144,0.5], [8.424,0], [8.663,1], [8.823,0.5], [9.003,0], [9.383,0.5], [9.663,1], [9.863,0], [10.243,0.5], [10.313,0], [10.383,0.5], [10.743,1], [11.003,0.5], [11.163,0], [11.303,0.5], [11.543,1], [11.763,0], [11.983,0.5], [12.323,0], [12.723,0.5], [13.083,1], [13.343,0.5], [13.623,0], [14.175,0.5], [14.355,1], [14.555,0.5], [14.795,0], [14.955,0.5], [15.515,1], [15.875,0.5], [16.095,0], [16.515,0.5], [16.595,0], [16.881,1], [17.361,0.5], [17.441,0], [17.521,0.5], [17.601,1], [18.141,0.5], [18.281,0], [18.701,0.5], [18.871,1], [19.041,0.5], [19.321,0], [19.641,0.5], [19.771,1], [19.901,0.5], [20.061,0], [21.059,0.5], [21.166,1], [21.272,0.5], [21.379,0], [21.499,0.5], [21.859,1], [22.239,0.5], [22.399,0], [22.519,0.5], [22.719,0], [22.984,1], [23.124,0.5], [23.564,0], [23.844,0.5], [24.144,1], [24.444,0], [24.564,0.5], [24.684,0], [25.104,0.5], [25.284,1], [25.464,0], [25.803,0.5], [25.883,0], [26.123,0.5], [26.383,1], [26.603,0.5], [26.763,0], [26.923,0.5], [27.203,0], [27.383,1], [27.463,0.5], [27.763,0], [28.307,0.5], [28.447,1], [28.767,0.5], [28.987,0], [29.247,0.5], [29.507,1], [29.707,0.5], [29.967,0], [30.384,0.5], [30.564,0], [30.684,1], [30.804,0], [31.024,0.5], [31.224,0], [31.524,0.5], [31.744,1], [32.784,0.5], [32.917,0], [33.051,0.5], [33.184,0], [33.444,1], [33.644,0.5], [33.824,0], [33.984,0.5], [34.144,1], [34.384,0.5], [34.644,0], [34.944,0.5], [35.504,1], [35.704,0.5], [35.944,0], [36.606,0.5], [36.906,1], [36.986,0.5], [37.386,0], [37.915,0.5], [38.115,1], [38.415,0], [38.615,0.5], [38.695,0], [38.775,0.5], [39.055,0], [39.375,1], [39.435,0.5], [39.675,0], [39.835,0.5], [40.135,1], [40.375,0], [40.635,0.5], [40.795,0], [40.988,0.5], [41.182,1], [41.375,0.5], [41.635,0], [41.835,0.5], [42.035,1], [42.235,0.5], [42.875,0], [43.321,0.5], [43.441,1], [43.721,0.5], [44.141,0], [44.601,0.5], [45.101,0], [45.478,1], [45.638,0.5], [45.838,0], [46.078,0.5], [46.278,1], [46.358,0.5], [46.478,0], [46.705,0.5], [46.931,1], [47.158,0.5], [47.498,0], [47.893,0.5], [48.133,0], [48.393,1], [48.553,0.5], [48.673,0], [48.893,0.5], [49.113,0], [49.273,1], [49.533,0.5], [49.913,0], [50.073,0.5], [50.133,1], [50.253,0.5], [50.433,0], [50.886,0.5], [51.246,1], [51.426,0.5], [51.626,0], [52.246,0.5], [52.386,1], [52.866,0.5], [53.126,0], [53.792,0.5], [54.072,0], [54.332,1], [54.432,0.5], [54.692,0], [55.052,0.5], [55.492,1], [55.792,0], [56.072,0.5], [56.392,0], [56.852,0.5], [56.892,1], [57.152,0.5], [57.472,0], [57.692,0.5], [58.112,1], [58.412,0.5], [58.592,0]];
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
