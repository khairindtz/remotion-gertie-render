// Video 146 Anna Bagenholm 13,7C (hormat medis, tanpa gore).
// Setup ice/rescue/hospital/payoff satu lembah salju koheren, shot terbang S4. Dissolve 10f.
// Hook frame 0: kaki+ski di atas es + termometer 13,7, duo parka besar.
// File di-generate gen-story.py — edit shot di gen-story.py lalu jalankan ulang.
export const FPS = 30;
export const TOTAL = 1706;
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
  3: [{ who: "raka", action: "point", pos: [-0.402, 0, 0.55] }, { who: "tommy", action: "shock", pos: [0.41, 0, 0.45] }],
  4: [{ who: "tommy", action: "shock", pos: [-1.55, 0, 0.35] }, { who: "raka", action: "point", pos: [-0.405, 0, 0.45] }, { who: "phillips", action: "idle", pos: [1.55, 0, 0.3] }],
  5: [{ who: "raka", action: "point", pos: [-0.402, 0, 0.55] }, { who: "tommy", action: "shock", pos: [0.41, 0, 0.45] }],
  6: [{ who: "raka", action: "point", pos: [-0.402, 0, 0.55] }, { who: "tommy", action: "shock", pos: [0.41, 0, 0.45] }],
  7: [{ who: "raka", action: "point", pos: [-0.408, 0, 0.45] }, { who: "tommy", action: "shock", pos: [0.44, 0, 0.38] }, { who: "phillips", action: "point", pos: [0.82, 0, -0.65] }],
  8: [{ who: "tommy", action: "point", pos: [-0.4, 0, 0.55] }, { who: "raka", action: "idle", pos: [0.41, 0, 0.45] }],
  9: [{ who: "raka", action: "point", pos: [-0.406, 0, 0.48] }, { who: "tommy", action: "shock", pos: [0.43, 0, 0.4] }, { who: "phillips", action: "wave", pos: [1.02, 0, -0.65] }],
  10: [{ who: "raka", action: "point", pos: [-0.402, 0, 0.55] }, { who: "tommy", action: "shock", pos: [0.41, 0, 0.45] }],
  11: [{ who: "tommy", action: "point", pos: [-0.4, 0, 0.55] }, { who: "raka", action: "idle", pos: [0.41, 0, 0.45] }],
  12: [{ who: "raka", action: "point", pos: [-0.406, 0, 0.48] }, { who: "tommy", action: "idle", pos: [0.43, 0, 0.42] }, { who: "nav", action: "point", pos: [1.02, 0, -0.65] }],
  13: [{ who: "raka", action: "point", pos: [-0.402, 0, 0.55] }, { who: "tommy", action: "neutral", pos: [0.41, 0, 0.45] }],
  14: [{ who: "tommy", action: "shock", pos: [-0.4, 0, 0.55] }, { who: "raka", action: "idle", pos: [0.41, 0, 0.45] }],
  15: [{ who: "raka", action: "point", pos: [-0.402, 0, 0.55] }, { who: "tommy", action: "shock", pos: [0.41, 0, 0.45] }],
  16: [{ who: "raka", action: "point", pos: [-0.402, 0, 0.55] }, { who: "tommy", action: "idle", pos: [0.41, 0, 0.45] }],
  17: [{ who: "raka", action: "point", pos: [-0.405, 0, 0.5] }, { who: "tommy", action: "wave", pos: [0.42, 0, 0.43] }, { who: "nav", action: "wave", pos: [0, 0, -0.75] }],
  18: [{ who: "tommy", action: "point", pos: [-0.54, 0, 0.52] }, { who: "raka", action: "wave", pos: [0.41, 0, 0.5] }, { who: "nav", action: "wave", pos: [0, 0, -0.75] }]
};
export const castFor = (id: number): (CastMember & { rotY: number })[] =>
  (CAST[id] ?? []).map((m) => { charDef(m.who); return { ...m, rotY: 0 }; });

export type ShotDef = {
  n: number; a: number; b: number; light: "calm" | "calm" | "silver" | "calm" | "night";
  setup: "ice" | "rescue" | "hospital" | "payoff"; name: string;
  camA: V3; camB: V3; lookA: V3; lookB: V3; fov: number;
  onetake: { carry: string; inFrame: string; concept: string };
};
export const SHOTS: ShotDef[] = [
  { n: 1, a: 0, b: 90, light: "calm", setup: "ice", name: "HOOK kaki+ski di atas es + termometer 13,7, duo besar",
    camA: [0.15, 1.45, 3.97], camB: [0.05, 1.38, 3.67], lookA: [0, 1.18, -0.55], lookB: [0, 1.15, -0.55], fov: 52,
    onetake: { carry: "Termometer raksasa 13,7 (taunt object) + kaki/ski hitam-kuning di lubang es", inFrame: "Frame 0: kaki+ski tengah, termometer kiri, duo 60-70%", concept: "HOOK kaki+ski di atas es + termometer 13,7, duo besar" } },
  { n: 2, a: 91, b: 167, light: "calm", setup: "ice", name: "Tommy: nobody survives that cold",
    camA: [-0.55, 1.35, 4.02], camB: [-0.45, 1.3, 3.72], lookA: [-0.05, 1.15, -0.4], lookB: [-0.05, 1.12, -0.4], fov: 52,
    onetake: { carry: "Kaki+ski tetap di belakang duo", inFrame: "Tommy menuntut bukti", concept: "Tommy: nobody survives that cold" } },
  { n: 3, a: 168, b: 234, light: "calm", setup: "ice", name: "Because: dingin memperlambat otak sebelum jantung berhenti",
    camA: [0.55, 1.55, 3.77], camB: [0.42, 1.48, 2.9], lookA: [0, 1.25, -0.7], lookB: [0, 1.22, -0.7], fov: 50,
    onetake: { carry: "Papan BRAIN SLOWS + isi termometer turun", inFrame: "Twist+because <10 dtk", concept: "Because: dingin memperlambat otak sebelum jantung berhenti" } },
  { n: 4, a: 235, b: 499, light: "calm", setup: "ice", name: "TERBANG PANJANG lembah Narvik: pinus salju -> sungai beku -> kaki/ski",
    camA: [-1.7, 1.95, 4.7], camB: [1.7, 1.8, 4.35], lookA: [-0.9, 1.3, -1.2], lookB: [0.9, 1.25, -1.2], fov: 56,
    onetake: { carry: "Kamera meluncur: papan NARVIK 1999 -> pinus -> lubang es kaki/ski", inFrame: "Lembah salju padat, RS bata di belakang, sungai es", concept: "TERBANG PANJANG lembah Narvik: pinus salju -> sungai beku -> kaki/ski" } },
  { n: 5, a: 500, b: 630, light: "calm", setup: "ice", name: "Kantong udara + Tommy: how long down there? di bawah es, gelembung naik",
    camA: [-0.5, 1.6, 4.12], camB: [-0.4, 1.52, 3.82], lookA: [-0.1, 1.3, -0.8], lookB: [-0.08, 1.27, -0.8], fov: 52,
    onetake: { carry: "Gelembung udara + papan AIR POCKET", inFrame: "Ia menemukan kantong udara", concept: "Kantong udara + Tommy: how long down there? di bawah es, gelembung naik" } },
  { n: 6, a: 631, b: 694, light: "calm", setup: "rescue", name: "40 menit: jantung berhenti, garis ECG datar",
    camA: [-0.45, 1.5, 3.82], camB: [-0.35, 1.44, 2.95], lookA: [-0.05, 1.22, -0.65], lookB: [-0.05, 1.2, -0.65], fov: 50,
    onetake: { carry: "Papan 40 MIN + monitor ECG garis datar hijau", inFrame: "Jantung berhenti sesudah 40 menit", concept: "40 menit: jantung berhenti, garis ECG datar" } },
  { n: 7, a: 695, b: 786, light: "calm", setup: "rescue", name: "Penyelamat memahat es tebal, 80 menit",
    camA: [0.5, 1.62, 3.67], camB: [0.4, 1.55, 2.82], lookA: [0, 1.3, -0.75], lookB: [0, 1.27, -0.75], fov: 50,
    onetake: { carry: "Kapak memahat retakan es + papan 80 MIN", inFrame: "Dikeluarkan sesudah 80 menit", concept: "Penyelamat memahat es tebal, 80 menit" } },
  { n: 8, a: 787, b: 860, light: "calm", setup: "rescue", name: "Tommy: eighty minutes, no heartbeat?",
    camA: [-0.55, 1.32, 4.02], camB: [-0.45, 1.27, 3.74], lookA: [-0.05, 1.12, -0.4], lookB: [-0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "Lubang es + retakan di belakang duo", inFrame: "Tommy: sudah tiada?", concept: "Tommy: eighty minutes, no heartbeat?" } },
  { n: 9, a: 861, b: 926, light: "calm", setup: "rescue", name: "CPR terus + helikopter ke RS",
    camA: [-0.5, 1.58, 3.92], camB: [-0.4, 1.5, 3.64], lookA: [-0.05, 1.28, -0.7], lookB: [-0.05, 1.25, -0.7], fov: 52,
    onetake: { carry: "Helikopter merah-putih + papan CPR", inFrame: "CPR sepanjang jalan ke RS", concept: "CPR terus + helikopter ke RS" } },
  { n: 10, a: 927, b: 1010, light: "calm", setup: "hospital", name: "Suhu inti 13,7 derajat Celsius",
    camA: [0.55, 1.35, 4.02], camB: [0.45, 1.3, 3.74], lookA: [0.05, 1.15, -0.4], lookB: [0.05, 1.12, -0.4], fov: 52,
    onetake: { carry: "Termometer 13,7 + ranjang RS + monitor", inFrame: "Diukur 13,7C di RS Tromso", concept: "Suhu inti 13,7 derajat Celsius" } },
  { n: 11, a: 1011, b: 1074, light: "calm", setup: "hospital", name: "Tommy: one of the coldest survived?",
    camA: [-0.55, 1.45, 4.07], camB: [-0.45, 1.38, 3.77], lookA: [-0.1, 1.18, -0.6], lookB: [-0.08, 1.15, -0.6], fov: 52,
    onetake: { carry: "Papan ONE OF THE COLDEST", inFrame: "Klaim hati-hati, bukan rekor abadi", concept: "Tommy: one of the coldest survived?" } },
  { n: 12, a: 1075, b: 1159, light: "calm", setup: "hospital", name: "Darah dihangatkan di luar tubuh, selang merah-biru",
    camA: [0.5, 1.55, 3.97], camB: [0.4, 1.48, 3.7], lookA: [0.1, 1.28, -0.8], lookB: [0.08, 1.25, -0.8], fov: 52,
    onetake: { carry: "Mesin bypass biru + selang merah ke ranjang", inFrame: "Penghangatan ekstrakorporeal perlahan", concept: "Darah dihangatkan di luar tubuh, selang merah-biru" } },
  { n: 13, a: 1160, b: 1248, light: "calm", setup: "hospital", name: "Suhu naik derajat demi derajat",
    camA: [-0.55, 1.32, 4.02], camB: [-0.45, 1.27, 3.74], lookA: [-0.05, 1.12, -0.4], lookB: [-0.05, 1.1, -0.4], fov: 52,
    onetake: { carry: "Isi termometer naik + pompa bypass berputar", inFrame: "Heart-lung machine menaikkan suhu", concept: "Suhu naik derajat demi derajat" } },
  { n: 14, a: 1249, b: 1320, light: "calm", setup: "hospital", name: "Tommy: her heart restarted?",
    camA: [0.5, 1.4, 4.02], camB: [0.4, 1.34, 3.74], lookA: [0, 1.16, -0.5], lookB: [0, 1.13, -0.5], fov: 52,
    onetake: { carry: "Monitor ECG masih datar", inFrame: "Tommy tak percaya", concept: "Tommy: her heart restarted?" } },
  { n: 15, a: 1321, b: 1404, light: "calm", setup: "hospital", name: "Detak pertama: ECG melonjak lagi",
    camA: [-0.4, 1.75, 4.32], camB: [-0.3, 1.66, 4.02], lookA: [0, 1.35, -0.9], lookB: [0, 1.32, -0.9], fov: 54,
    onetake: { carry: "ECG garis datar -> lonjakan detak hijau + papan IT BEAT AGAIN", inFrame: "Jantung berdetak lagi berjam-jam kemudian", concept: "Detak pertama: ECG melonjak lagi" } },
  { n: 16, a: 1405, b: 1487, light: "calm", setup: "hospital", name: "Bangun hari kemudian, pulih hampir penuh",
    camA: [-0.5, 1.38, 4.02], camB: [-0.4, 1.32, 3.74], lookA: [-0.05, 1.15, -0.5], lookB: [-0.05, 1.12, -0.5], fov: 52,
    onetake: { carry: "Selimut ranjang naik-turun bernapas + papan RECOVERED", inFrame: "Tanpa kerusakan otak", concept: "Bangun hari kemudian, pulih hampir penuh" } },
  { n: 17, a: 1488, b: 1627, light: "calm", setup: "payoff", name: "Anna jas putih kembali kerja di RS yang menyelamatkannya",
    camA: [0.5, 1.5, 3.97], camB: [0.4, 1.43, 3.7], lookA: [0.05, 1.24, -0.65], lookB: [0.05, 1.21, -0.65], fov: 52,
    onetake: { carry: "Anna dokter di tengah + gedung RS + salju", inFrame: "Callback: RS penyelamat jadi tempat kerja", concept: "Anna jas putih kembali kerja di RS yang menyelamatkannya" } },
  { n: 18, a: 1628, b: 1705, light: "calm", setup: "payoff", name: "PAYOFF termometer kembali, CTA suara",
    camA: [0.2, 1.5, 4.17], camB: [0.08, 1.4, 3.72], lookA: [0, 1.2, -0.55], lookB: [0, 1.16, -0.55], fov: 52,
    onetake: { carry: "Termometer 13,7 + papan CAME BACK TO LIFE, cahaya hangat, tanpa kartu UI", inFrame: "Duo + Anna mengangguk, CTA suara saja", concept: "PAYOFF termometer kembali, CTA suara" } }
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
const TALK_RAKA: [number, number][] = [[2, 88], [171, 233], [414, 498], [633, 693], [863, 924], [1077, 1158], [1323, 1403], [1552, 1626]];
const TALK_TOMMY: [number, number][] = [[93, 166], [350, 410], [578, 628], [789, 858], [1013, 1073], [1251, 1318], [1490, 1547]];
export const rakaTalking = (f: number): boolean => TALK_RAKA.some(([a, b]) => f >= a && f < b);
export const tommyTalking = (f: number): boolean => TALK_TOMMY.some(([a, b]) => f >= a && f < b);
export const talkAt = (f: number): number => (rakaTalking(f) || tommyTalking(f)) ? rhubarbTalkAt(f) : 0;

// ---- Rhubarb lip-sync (cue -> openness 0/0,5/1); kosong = envelope ----
export const RHUBARB_CUES: [number, number][] = [[0.0,0], [0.41,0.5], [0.55,1], [0.79,0.5], [0.95,0], [1.063,0.5], [1.177,1], [1.29,0.5], [2.03,0], [2.45,0.5], [2.73,0], [3.093,1], [3.333,0], [3.573,0.5], [3.933,0], [4.273,0.5], [4.473,1], [4.713,0], [4.893,0.5], [5.033,0], [5.173,0.5], [5.413,0], [5.69,1], [5.89,0.5], [6.01,0], [6.17,0.5], [6.45,1], [6.59,0.5], [6.81,0], [7.15,0.5], [7.37,1], [7.51,0.5], [7.69,0], [9.244,0.5], [9.311,1], [9.377,0.5], [9.444,0], [9.864,0.5], [10.324,0], [10.464,1], [10.724,0.5], [10.864,0], [11.014,0.5], [11.164,1], [11.424,0], [11.66,0.5], [11.76,0], [12.14,0.5], [12.48,1], [12.76,0.5], [13.14,0], [13.81,0.5], [13.93,1], [14.09,0.5], [14.53,0], [14.73,0.5], [14.81,1], [14.95,0.5], [15.15,0], [15.47,0.5], [15.57,1], [15.77,0.5], [15.93,0], [16.27,0.5], [16.43,0], [16.749,1], [16.929,0.5], [17.009,0], [17.209,0.5], [17.429,1], [17.589,0.5], [17.749,0], [17.989,0.5], [18.149,1], [18.349,0.5], [18.669,0], [18.929,0.5], [19.089,0], [19.266,1], [19.446,0.5], [19.566,0], [19.706,0.5], [20.186,1], [20.506,0.5], [20.726,0], [21.092,0.5], [21.312,1], [21.472,0], [21.792,0.5], [21.932,0], [22.292,0.5], [22.452,1], [22.732,0.5], [22.972,0], [23.61,0.5], [23.77,1], [23.95,0.5], [24.17,0], [24.41,0.5], [25.07,1], [25.18,0.5], [25.29,0], [25.47,0.5], [25.81,1], [26.09,0], [26.312,0.5], [26.552,0], [27.132,0.5], [27.252,1], [27.572,0], [27.832,0.5], [28.012,0], [28.212,0.5], [28.592,0], [28.763,1], [28.923,0.5], [29.083,0], [29.343,0.5], [29.423,1], [29.563,0.5], [29.903,0], [30.203,0.5], [30.303,1], [30.403,0.5], [30.443,0], [30.964,0.5], [31.064,1], [31.224,0.5], [31.484,0], [31.744,0.5], [32.044,1], [32.191,0.5], [32.337,0], [32.484,0.5], [33.264,1], [33.444,0], [33.762,0.5], [34.042,0], [34.182,0.5], [34.262,1], [34.362,0.5], [34.722,0], [34.962,0.5], [35.122,1], [35.422,0.5], [35.642,0], [36.395,0.5], [36.475,1], [36.815,0.5], [37.095,0], [37.255,0.5], [37.415,1], [37.715,0.5], [37.895,0], [38.235,0.5], [38.435,0], [38.741,1], [38.841,0.5], [39.161,0], [39.381,0.5], [39.641,1], [39.801,0.5], [40.101,0], [40.581,0.5], [40.881,1], [41.201,0.5], [41.441,0], [41.856,0.5], [42.096,1], [42.476,0], [42.636,0.5], [42.736,0], [43.196,0.5], [43.916,0], [44.097,1], [44.217,0.5], [44.337,0], [44.837,0.5], [44.997,1], [45.277,0.5], [45.357,0], [45.837,0.5], [45.917,1], [46.197,0.5], [46.597,0], [47.033,0.5], [47.133,1], [47.333,0.5], [47.593,0], [47.933,0.5], [48.233,1], [48.513,0.5], [48.733,0], [48.973,0.5], [49.153,1], [49.373,0], [49.668,0.5], [49.908,0], [50.288,0.5], [50.628,1], [50.828,0.5], [51.028,0], [51.248,0.5], [51.448,0], [51.722,1], [51.902,0], [52.182,0.5], [52.242,0], [52.462,0.5], [52.582,1], [52.802,0.5], [52.942,0], [53.202,0.5], [53.482,1], [53.762,0.5], [54.082,0], [54.815,0.5], [54.915,1], [55.075,0.5], [55.295,0], [55.555,0.5], [55.795,1], [56.115,0.5], [56.335,0], [56.475,0.5], [56.615,1], [56.755,0]];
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
