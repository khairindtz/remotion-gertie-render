// Video 129 Alcatraz Escape Short. 1080x1920 30fps TOTAL 2082 (69,39 dtk).
// 20 shot, setup cell/workshop/bay/morning, dissolve 10f, smootherstep.
// Raka utama vs Tommy debat, Morris/Anglin/West/guard 2.98D. Lip-sync gated.
export const FPS = 30;
export const TOTAL = 2082;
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
  raka: { name: "Raka (host, menyatakan fakta)", scale: 1.129 },
  tommy: { name: "Tommy (host, skeptis)", scale: 1.12 },
  morris: { name: "Frank Morris (denim tahanan)", scale: 1.12 },
  anglin: { name: "Anglin bersaudara (denim tahanan)", scale: 1.10 },
  west: { name: "Allen West (denim, tertinggal)", scale: 1.12 },
  guard: { name: "Sipir Alcatraz (seragam navy)", scale: 1.12 },
};
export const charDef = (id: string): CharDef => {
  const c = CHARACTERS[id];
  if (!c) throw new Error(`CharDef tidak dikenal: "${id}"`);
  return c;
};
export type CastMember = { who: string; action: string; pos: V3; rotY?: number; scale?: number };
export const CAST: Record<number, CastMember[]> = {
  1: [{ who: "raka", action: "point", pos: [-0.383, 0, 0.895] }, { who: "morris", action: "idle", pos: [0.203, 0, -0.385] }, { who: "tommy", action: "shock", pos: [0.585, 0, -0.44] }],
  2: [{ who: "tommy", action: "point", pos: [-0.248, 0, 0.685] }, { who: "raka", action: "cross", pos: [0.338, 0, 0.425] }, { who: "guard", action: "idle", pos: [0.698, 0, -0.815] }],
  3: [{ who: "raka", action: "point", pos: [-0.473, 0, 1.135] }, { who: "tommy", action: "idle", pos: [0.495, 0, 1.12] }],
  4: [{ who: "morris", action: "point", pos: [0.113, 0, 0.375] }, { who: "anglin", action: "idle", pos: [-0.338, 0, -0.075] }, { who: "west", action: "idle", pos: [0.517, 0, -0.195] }, { who: "raka", action: "idle", pos: [-0.765, 0, 0.44] }, { who: "tommy", action: "cross", pos: [0.833, 0, 0.295] }],
  5: [{ who: "tommy", action: "point", pos: [-1.485, 0, 0.16] }, { who: "raka", action: "point", pos: [-0.585, 0, 0.56] }, { who: "morris", action: "idle", pos: [0.315, 0, 0.44] }, { who: "anglin", action: "idle", pos: [1.215, 0, 0.04] }],
  6: [{ who: "tommy", action: "point", pos: [-0.315, 0, 0.74] }, { who: "raka", action: "idle", pos: [0.338, 0, 0.625] }, { who: "guard", action: "idle", pos: [0.72, 0, -0.73] }],
  7: [{ who: "morris", action: "point", pos: [0.0, 0, 0.1] }, { who: "raka", action: "point", pos: [-0.473, 0, 0.635] }, { who: "tommy", action: "idle", pos: [0.473, 0, 0.635] }],
  8: [{ who: "morris", action: "point", pos: [-0.405, 0, 0.68] }, { who: "anglin", action: "idle", pos: [0.405, 0, 0.58] }, { who: "raka", action: "idle", pos: [-0.765, 0, 0.84] }, { who: "tommy", action: "shock", pos: [0.787, 0, 0.825] }],
  9: [{ who: "tommy", action: "point", pos: [-0.27, 0, 0.77] }, { who: "raka", action: "idle", pos: [0.36, 0, 0.61] }, { who: "morris", action: "idle", pos: [0.72, 0, -0.63] }],
  10: [{ who: "raka", action: "point", pos: [-0.473, 0, 0.735] }, { who: "tommy", action: "cross", pos: [0.473, 0, 0.735] }],
  11: [{ who: "morris", action: "point", pos: [0.158, 0, 0.345] }, { who: "raka", action: "idle", pos: [-0.45, 0, 0.65] }, { who: "tommy", action: "idle", pos: [0.54, 0, 0.59] }],
  12: [{ who: "morris", action: "point", pos: [-0.383, 0, 0.795] }, { who: "anglin", action: "idle", pos: [0.068, 0, 0.805] }, { who: "west", action: "idle", pos: [0.473, 0, 0.635] }, { who: "raka", action: "idle", pos: [-0.787, 0, 0.825] }, { who: "tommy", action: "shock", pos: [0.833, 0, 0.795] }],
  13: [{ who: "west", action: "shock", pos: [0.158, 0, 0.695] }, { who: "raka", action: "point", pos: [-0.473, 0, 1.135] }, { who: "tommy", action: "idle", pos: [0.608, 0, 1.045] }],
  14: [{ who: "morris", action: "point", pos: [-0.427, 0, 0.765] }, { who: "anglin", action: "idle", pos: [0.045, 0, 0.92] }, { who: "raka", action: "idle", pos: [-0.833, 0, 0.695] }, { who: "tommy", action: "shock", pos: [0.675, 0, 0.7] }],
  15: [{ who: "raka", action: "point", pos: [-0.54, 0, 0.49] }, { who: "tommy", action: "shock", pos: [0.517, 0, 0.605] }, { who: "guard", action: "idle", pos: [0.0, 0, -0.45] }],
  16: [{ who: "guard", action: "point", pos: [-0.338, 0, 0.775] }, { who: "raka", action: "point", pos: [0.383, 0, 0.895] }, { who: "tommy", action: "shock", pos: [0.742, 0, 0.555] }],
  17: [{ who: "raka", action: "point", pos: [-0.473, 0, 0.685] }, { who: "tommy", action: "idle", pos: [0.517, 0, 0.655] }, { who: "guard", action: "idle", pos: [0.045, 0, -0.28] }],
  18: [{ who: "tommy", action: "point", pos: [-0.405, 0, 0.78] }, { who: "raka", action: "idle", pos: [0.338, 0, 0.775] }],
  19: [{ who: "raka", action: "point", pos: [-0.338, 0, 0.825] }, { who: "tommy", action: "cross", pos: [-0.72, 0, 0.37] }, { who: "guard", action: "idle", pos: [0.383, 0, 0.495] }],
  20: [{ who: "tommy", action: "point", pos: [-0.427, 0, 0.715] }, { who: "raka", action: "wave", pos: [0.427, 0, 0.715] }, { who: "morris", action: "idle", pos: [0.0, 0, -0.4] }]
};
export const castFor = (id: number): (CastMember & { rotY: number })[] =>
  (CAST[id] ?? []).map((m) => { charDef(m.who); return { ...m, rotY: 0 }; });

export type ShotDef = {
  n: number; a: number; b: number; light: "day" | "calm" | "silver" | "golden";
  setup: "cell" | "workshop" | "bay" | "morning"; name: string;
  camA: V3; camB: V3; lookA: V3; lookB: V3; fov: number;
  onetake: { carry: string; inFrame: string; concept: string };
};
export const SHOTS: ShotDef[] = [
  { n: 1, a: 0, b: 88, light: "day", setup: "cell", name: "HOOK kepala palsu",
    camA: [0.05, 1.35, 3.82], camB: [0, 1.3, 3.58], lookA: [0, 1.0, 0.2], lookB: [0, 0.98, 0.2], fov: 47,
    onetake: { carry: "Kepala palsu besar foreground + Raka menunjuk", inFrame: "Raka besar, kepala palsu di bantal, Tommy kaget, sipir latar", concept: "HOOK kepala palsu" } },
  { n: 2, a: 89, b: 154, light: "day", setup: "cell", name: "Tommy: guards spot it",
    camA: [-0.44999999999999996, 1.2, 3.12], camB: [-0.5249999999999999, 1.14, 2.62], lookA: [-0.05, 1.04, 0.2], lookB: [-0.075, 1.02, 0.2], fov: 47,
    onetake: { carry: "Kepala palsu yang sama + tanda tanya", inFrame: "Tommy menunjuk kepala palsu, Raka menyilangkan lengan", concept: "Tommy: guards spot it" } },
  { n: 3, a: 155, b: 233, light: "day", setup: "cell", name: "CU rambut manusia asli",
    camA: [0.35, 1.8, 4.32], camB: [0.35, 1.74, 3.7199999999999998], lookA: [0.0, 1.04, -0.5], lookB: [0.0, 1.02, -0.5], fov: 47,
    onetake: { carry: "Rambut asli kepala palsu close-up", inFrame: "Kepala palsu besar berambut, duo di sisi", concept: "CU rambut manusia asli" } },
  { n: 4, a: 234, b: 335, light: "day", setup: "cell", name: "11 Juni 1962 tiga tahanan",
    camA: [0.55, 1.45, 3.42], camB: [0.44999999999999996, 1.39, 2.92], lookA: [0.05, 1.04, 0.1], lookB: [0.05, 1.02, 0.1], fov: 47,
    onetake: { carry: "Papan 11 JUNE 1962 + tiga kepala di ranjang", inFrame: "Morris, Anglin, West denim di depan sel", concept: "11 Juni 1962 tiga tahanan" } },
  { n: 5, a: 336, b: 625, light: "day", setup: "cell", name: "TERBANG PANJANG ventilasi/alat/karton",
    camA: [-2.6, 1.75, 3.9], camB: [2.6, 1.7, 3.6], lookA: [-2.0, 1.0, -1.2], lookB: [2.0, 1.0, -1.2], fov: 52,
    onetake: { carry: "Kamera menyusuri sel: ventilasi -> alat bor -> grille karton", inFrame: "Ventilasi, sendok/gergaji/bor, grille karton dicat", concept: "TERBANG PANJANG ventilasi/alat/karton" } },
  { n: 6, a: 626, b: 701, light: "day", setup: "cell", name: "Tommy: nobody heard",
    camA: [-0.5, 1.85, 3.5200000000000005], camB: [-0.35, 1.79, 3.02], lookA: [0.0, 1.04, -0.6], lookB: [0.0, 1.02, -0.6], fov: 47,
    onetake: { carry: "Deret sel + sipir patroli + tanda tanya", inFrame: "Tommy kaget, sipir latar tidak sadar", concept: "Tommy: nobody heard" } },
  { n: 7, a: 702, b: 777, light: "day", setup: "cell", name: "Akordeon menutupi bor",
    camA: [-0.35, 1.15, 3.3200000000000003], camB: [-0.22499999999999998, 1.0899999999999999, 2.8200000000000003], lookA: [0.0, 1.04, 0], lookB: [0.05, 1.02, 0], fov: 47,
    onetake: { carry: "Akordeon besar foreground, alat bor di samping", inFrame: "Morris main akordeon, duo menatap", concept: "Akordeon menutupi bor" } },
  { n: 8, a: 778, b: 928, light: "day", setup: "workshop", name: "Koridor + 50 jas hujan",
    camA: [0.7, 1.85, 4.0200000000000005], camB: [0.24999999999999997, 1.79, 3.42], lookA: [0.05, 1.04, 0], lookB: [-0.05, 1.02, 0], fov: 47,
    onetake: { carry: "Tumpukan jas hujan -> rompi + papan 50+", inFrame: "Bengkel rahasia, pipa uap, rompi jas hujan", concept: "Koridor + 50 jas hujan" } },
  { n: 9, a: 929, b: 1013, light: "day", setup: "workshop", name: "Tommy: bathtub toy",
    camA: [0.0, 1.2, 3.3200000000000003], camB: [-0.07500000000000001, 1.14, 2.8200000000000003], lookA: [-0.075, 1.04, 0.2], lookB: [-0.1, 1.02, 0.2], fov: 47,
    onetake: { carry: "Rakit jas hujan di lantai bengkel", inFrame: "Tommy menunjuk rakit, Raka tenang", concept: "Tommy: bathtub toy" } },
  { n: 10, a: 1014, b: 1087, light: "day", setup: "workshop", name: "Rakit 6x14 pipa uap",
    camA: [-0.09999999999999998, 1.5, 3.5200000000000005], camB: [-0.19999999999999998, 1.44, 3.02], lookA: [0.0, 1.04, -0.3], lookB: [0.0, 1.02, -0.3], fov: 47,
    onetake: { carry: "Rakit besar + jahitan + pipa uap", inFrame: "Rakit jas hujan detail jahitan", concept: "Rakit 6x14 pipa uap" } },
  { n: 11, a: 1088, b: 1153, light: "day", setup: "workshop", name: "Dayung + concertina",
    camA: [0.5, 1.8, 3.62], camB: [0.39999999999999997, 1.74, 3.12], lookA: [0.0, 1.04, -0.8], lookB: [0.0, 1.02, -0.8], fov: 47,
    onetake: { carry: "Dayung kayu + concertina bellows", inFrame: "Prop rakit lengkap di meja kerja", concept: "Dayung + concertina" } },
  { n: 12, a: 1154, b: 1234, light: "silver", setup: "bay", name: "Malam ke atap/pantai",
    camA: [0.35, 1.2, 3.8200000000000003], camB: [0.35, 1.14, 3.2199999999999998], lookA: [0.0, 1.04, -0.2], lookB: [0.0, 1.02, -0.2], fov: 47,
    onetake: { carry: "Rakit di pantai + searchlight + cellhouse", inFrame: "Tiga tahanan malam, teluk terang, lighthouse", concept: "Malam ke atap/pantai" } },
  { n: 13, a: 1235, b: 1371, light: "silver", setup: "cell", name: "West tertinggal semen",
    camA: [-0.35, 1.8, 4.32], camB: [-0.425, 1.74, 3.7199999999999998], lookA: [0.0, 1.04, -0.5], lookB: [0.0, 1.02, -0.5], fov: 47,
    onetake: { carry: "Grille ventilasi macet semen keras", inFrame: "West panik di grille, duo menjelaskan", concept: "West tertinggal semen" } },
  { n: 14, a: 1372, b: 1435, light: "silver", setup: "bay", name: "Turun pipa lewat pagar",
    camA: [-0.44999999999999996, 1.25, 3.92], camB: [-0.27499999999999997, 1.19, 3.3200000000000003], lookA: [0.0, 1.04, -0.9], lookB: [0.0, 1.02, -0.9], fov: 47,
    onetake: { carry: "Pagar berduri + rakit + rompi", inFrame: "Tahanan di pantai timur laut", concept: "Turun pipa lewat pagar" } },
  { n: 15, a: 1436, b: 1501, light: "silver", setup: "bay", name: "Rakit lenyap ke teluk",
    camA: [0.3, 1.15, 4.0200000000000005], camB: [0.3, 1.0899999999999999, 3.42], lookA: [0.0, 1.04, 0], lookB: [0.0, 1.02, 0], fov: 47,
    onetake: { carry: "Rakit menjauh mengecil di teluk", inFrame: "Searchlight menyapu, rakit lenyap", concept: "Rakit lenyap ke teluk" } },
  { n: 16, a: 1502, b: 1624, light: "day", setup: "morning", name: "Pagi kepala menggelinding",
    camA: [0.425, 1.8, 4.32], camB: [0.35, 1.74, 3.7199999999999998], lookA: [0.0, 1.04, -0.5], lookB: [0.0, 1.02, -0.5], fov: 47,
    onetake: { carry: "Kepala palsu jatuh menggelinding + papan 7 AM", inFrame: "Sipir menyentuh, kepala palsu jatuh", concept: "Pagi kepala menggelinding" } },
  { n: 17, a: 1625, b: 1687, light: "day", setup: "morning", name: "Dummy bantal clock out",
    camA: [-0.35, 1.85, 4.22], camB: [-0.35, 1.79, 3.67], lookA: [0.0, 1.04, -0.2], lookB: [0.0, 1.02, -0.2], fov: 47,
    onetake: { carry: "Kepala palsu di bantal + jam bed check", inFrame: "Analogi dummy bantal", concept: "Dummy bantal clock out" } },
  { n: 18, a: 1688, b: 1825, light: "silver", setup: "bay", name: "Teluk beku no bodies",
    camA: [-0.175, 1.25, 4.0200000000000005], camB: [-0.07499999999999996, 1.19, 3.4699999999999998], lookA: [0.075, 1.04, 0], lookB: [0.125, 1.02, 0], fov: 47,
    onetake: { carry: "Rakit kecil ombak + papan NO BODIES", inFrame: "Duo debat nasib di pantai", concept: "Teluk beku no bodies" } },
  { n: 19, a: 1826, b: 1909, light: "day", setup: "morning", name: "FBI 1979 tutup kasus",
    camA: [-0.45, 1.7, 3.92], camB: [0.35, 1.6, 3.3200000000000003], lookA: [-0.25, 1.04, -0.4], lookB: [0.35, 1.02, -0.2], fov: 47,
    onetake: { carry: "Papan FBI 1979 + berkas + kepala palsu di meja", inFrame: "Kasus ditutup, misteri tetap", concept: "FBI 1979 tutup kasus" } },
  { n: 20, a: 1910, b: 2081, light: "golden", setup: "morning", name: "PAYOFF kepala palsu fajar",
    camA: [0.3, 1.2, 3.8200000000000003], camB: [0.3, 1.14, 2.87], lookA: [0.0, 1.04, -0.2], lookB: [0.0, 1.02, -0.2], fov: 47,
    onetake: { carry: "Kepala palsu kembali foreground, cahaya emas", inFrame: "Duo mengangguk, CTA suara saja", concept: "PAYOFF kepala palsu fajar" } }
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
export const lightAt = (f: number): "day" | "calm" | "silver" | "golden" => SHOTS[shotAt(f) - 1].light;
export const FLASHES: number[] = [];
export const flashAt = (_f: number): number => 0;
export const shakeAt = (_f: number): number => 0;
export const floatEnv = (_f: number): number => 0; // smooth parah: tanpa micro-wobble
export const fadeAt = (f: number): number => f < TOTAL - 24 ? 0 : smooth((f - (TOTAL - 24)) / 24);

// ---- talk windows dari segments.json (frame); Miles = talk 0 ----
const TALK_RAKA: [number, number][] = [[2, 87], [157, 231], [405, 474], [704, 776], [1016, 1086], [1298, 1370], [1566, 1623], [1749, 1824]];
const TALK_TOMMY: [number, number][] = [[92, 152], [338, 400], [628, 699], [931, 1012], [1237, 1294], [1504, 1561], [1684, 1745], [1912, 1991]];
export const rakaTalking = (f: number): boolean => TALK_RAKA.some(([a, b]) => f >= a && f < b);
export const tommyTalking = (f: number): boolean => TALK_TOMMY.some(([a, b]) => f >= a && f < b);
export const talkAt = (f: number): number => (rakaTalking(f) || tommyTalking(f)) ? rhubarbTalkAt(f) : 0;

// ---- Rhubarb lip-sync (cue -> openness 0/0,5/1; X/B/F=0, C/D/E/G=0,5, H/A=1) ----
export const RHUBARB_CUES: [number, number][] = [[0.0,0], [0.05,1], [0.16,0.5], [0.27,0], [0.59,0.5], [0.68,1], [0.77,0], [0.77,1], [0.9,0.5], [1.03,0], [1.03,0.5], [1.31,0], [1.31,0.5], [1.5,0], [1.595,1], [1.69,0], [2.01,0.5], [2.11,0], [2.22,1], [2.33,0], [2.33,1], [2.45,0.5], [2.57,0], [2.57,0.5], [2.65,0], [2.65,1], [2.81,0], [3.053,0.5], [3.393,0], [3.553,0.5], [3.753,0], [3.753,0.5], [3.893,0], [3.993,1], [4.093,0], [4.093,1], [4.203,0.5], [4.313,0], [4.313,0.5], [4.413,1], [4.513,0], [4.513,1], [4.603,0.5], [4.873,0], [5.227,0.5], [5.387,0], [5.387,0.5], [5.567,0], [5.747,0.5], [5.887,0], [6.017,1], [6.147,0], [6.147,1], [6.277,0.5], [6.407,0], [6.407,0.5], [6.507,1], [6.607,0], [6.607,1], [6.707,0.5], [6.807,0], [6.807,0.5], [6.947,0], [6.947,0.5], [7.147,0], [7.147,0.5], [7.247,0], [7.347,1], [7.447,0.5], [7.547,0], [7.973,1], [8.081,0], [8.081,1], [8.188,0.5], [8.296,1], [8.403,0.5], [8.51,0], [8.51,0.5], [8.617,1], [8.724,0.5], [8.939,0], [8.939,1], [9.046,0.5], [9.369,0], [9.369,0.5], [9.637,0], [9.637,0.5], [9.852,0], [9.959,0.5], [10.066,0], [10.335,1], [10.442,0.5], [10.55,1], [10.657,0.5], [10.764,0], [10.764,0.5], [10.871,1], [10.979,0.5], [11.086,0], [11.278,1], [11.378,0.5], [11.478,0], [11.478,0.5], [11.678,0], [11.678,0.5], [11.858,0], [11.858,0.5], [11.968,0], [12.178,1], [12.278,0.5], [12.378,0], [12.538,1], [12.698,0], [13.018,0.5], [13.178,0], [13.178,1], [13.318,0], [13.495,0.5], [13.615,0], [13.615,0.5], [13.875,0], [13.875,0.5], [13.975,0], [14.375,1], [14.467,0.5], [14.559,1], [14.651,0.5], [14.835,0], [14.835,0.5], [15.015,0], [15.015,1], [15.108,0.5], [15.295,0], [15.295,0.5], [15.475,0], [15.475,0.5], [15.675,0], [15.965,0.5], [16.069,0], [16.173,1], [16.277,0], [16.433,1], [16.537,0.5], [16.641,1], [16.745,0], [16.745,0.5], [16.901,0], [16.901,1], [17.005,0], [17.005,0.5], [17.291,0], [17.386,1], [17.482,0.5], [17.577,0], [17.577,0.5], [17.837,0], [17.837,0.5], [17.941,0], [18.045,1], [18.149,0], [18.253,1], [18.357,0.5], [18.461,1], [18.565,0], [18.842,1], [18.962,0.5], [19.082,0], [19.082,0.5], [19.189,1], [19.295,0.5], [19.402,0], [19.402,1], [19.522,0.5], [19.762,0], [19.762,0.5], [19.922,0], [19.922,0.5], [20.162,0], [20.282,0.5], [20.412,0], [20.939,1], [21.046,0.5], [21.152,1], [21.259,0], [21.259,0.5], [21.359,1], [21.459,0], [21.459,1], [21.572,0.5], [21.799,0], [21.799,0.5], [22.139,0], [22.139,0.5], [22.347,0], [22.451,1], [22.555,0.5], [22.659,0], [22.659,0.5], [22.769,0], [22.986,1], [23.092,0.5], [23.199,0], [23.463,1], [23.583,0.5], [23.703,0], [23.703,0.5], [23.813,1], [23.923,0], [23.923,1], [24.015,0.5], [24.291,0], [24.383,0.5], [24.563,0], [24.563,0.5], [24.763,0], [24.763,0.5], [24.873,0], [25.303,1], [25.423,0], [25.423,1], [25.533,0.5], [25.643,0], [26.01,0.5], [26.12,1], [26.23,0], [26.23,1], [26.33,0], [26.33,0.5], [26.53,0], [26.53,0.5], [26.717,0], [26.81,0.5], [26.91,0], [27.01,1], [27.11,0.5], [27.21,0], [27.33,1], [27.45,0], [27.45,1], [27.58,0.5], [27.71,0], [27.71,0.5], [27.85,0], [27.85,1], [27.95,0.5], [28.05,0], [28.333,0.5], [28.533,0], [28.733,0.5], [28.893,0], [28.893,0.5], [28.986,0], [29.08,1], [29.173,0], [29.283,1], [29.393,0.5], [29.503,1], [29.613,0], [29.613,1], [29.753,0], [29.753,0.5], [29.853,1], [29.953,0.5], [30.153,0], [30.153,1], [30.333,0], [30.333,0.5], [30.613,0], [30.613,0.5], [30.813,0], [31.045,0.5], [31.165,0], [31.26,1], [31.355,0.5], [31.45,1], [31.545,0], [31.545,1], [31.665,0.5], [31.785,0], [32.165,0.5], [32.265,1], [32.365,0], [32.365,1], [32.475,0.5], [32.585,0], [32.585,0.5], [32.765,0], [32.765,0.5], [32.905,0], [32.905,0.5], [33.0,0], [33.095,1], [33.19,0.5], [33.285,0], [33.375,1], [33.465,0.5], [33.555,1], [33.645,0], [33.875,1], [34.031,0], [34.031,0.5], [34.135,0], [34.135,1], [34.239,0.5], [34.55,0], [34.55,0.5], [34.757,0], [34.757,0.5], [35.017,0], [35.017,0.5], [35.121,0], [35.224,1], [35.328,0], [35.432,1], [35.536,0], [35.536,1], [35.666,0.5], [35.795,0], [35.795,0.5], [35.925,1], [36.055,0], [36.35,1], [36.53,0], [36.53,0.5], [36.815,0], [36.91,0.5], [37.05,0], [37.05,0.5], [37.21,0], [37.306,1], [37.402,0.5], [37.498,1], [37.594,0.5], [37.69,0], [37.69,1], [37.803,0.5], [37.917,1], [38.03,0], [38.03,0.5], [38.19,0], [38.19,1], [38.37,0], [38.551,0.5], [38.782,0], [38.782,0.5], [38.99,0], [39.095,1], [39.199,0], [39.199,0.5], [39.315,0], [39.57,1], [39.678,0.5], [39.786,1], [39.894,0], [39.894,0.5], [40.002,1], [40.11,0.5], [40.218,0], [40.218,1], [40.334,0.5], [40.449,0], [40.449,0.5], [40.727,0], [40.727,0.5], [40.866,0], [40.866,0.5], [40.959,0], [41.328,1], [41.428,0], [41.428,1], [41.588,0], [41.588,0.5], [41.695,1], [41.801,0.5], [41.908,0], [41.908,1], [42.001,0.5], [42.188,0], [42.408,0.5], [42.628,0], [42.708,0.5], [42.728,0], [42.728,0.5], [42.828,0], [43.278,1], [43.418,0], [43.418,0.5], [43.438,0], [43.438,1], [43.598,0], [43.818,0.5], [44.138,0], [44.138,0.5], [44.338,0], [44.338,0.5], [44.431,0], [44.525,1], [44.618,0], [44.718,1], [44.818,0.5], [44.918,0], [44.918,1], [45.098,0], [45.098,0.5], [45.278,0], [45.278,1], [45.371,0.5], [45.558,0], [45.824,0.5], [46.024,0], [46.024,0.5], [46.104,0], [46.104,0.5], [46.204,0], [46.404,1], [46.504,0.5], [46.604,0], [46.604,1], [46.724,0.5], [46.844,0], [46.844,0.5], [46.939,1], [47.034,0.5], [47.224,0], [47.224,1], [47.304,0], [47.304,0.5], [47.464,0], [47.464,0.5], [47.664,0], [47.945,0.5], [48.105,0], [48.212,1], [48.318,0.5], [48.425,0], [48.425,1], [48.545,0], [48.545,0.5], [48.725,0], [48.725,1], [48.845,0.5], [49.085,0], [49.085,0.5], [49.425,0], [49.425,0.5], [49.612,0], [49.705,0.5], [49.805,0], [50.149,1], [50.249,0.5], [50.349,0], [50.349,0.5], [50.439,1], [50.529,0.5], [50.709,0], [50.709,1], [50.829,0.5], [50.949,0], [50.949,0.5], [51.129,0], [51.129,0.5], [51.269,0], [51.269,0.5], [51.369,0], [51.562,1], [51.656,0.5], [51.749,0], [51.869,1], [51.949,0], [52.192,0.5], [52.292,0], [52.292,1], [52.452,0], [52.452,0.5], [52.672,0], [52.672,0.5], [52.932,0], [52.932,0.5], [53.052,0], [53.312,1], [53.472,0], [53.472,0.5], [53.632,0], [53.632,1], [53.812,0], [53.812,0.5], [54.012,0], [54.237,0.5], [54.424,0], [54.517,0.5], [54.657,0], [54.757,1], [54.857,0], [54.857,1], [54.95,0.5], [55.044,1], [55.137,0], [55.137,0.5], [55.237,1], [55.337,0.5], [55.537,0], [55.537,1], [55.637,0], [55.637,0.5], [55.797,0], [55.797,0.5], [55.957,0], [56.133,0.5], [56.253,0], [56.363,1], [56.473,0.5], [56.583,1], [56.693,0], [56.693,1], [56.823,0.5], [56.953,0], [56.953,0.5], [57.073,1], [57.193,0], [57.193,1], [57.353,0], [57.353,0.5], [57.513,0], [57.513,0.5], [57.653,0], [57.653,0.5], [57.763,0], [58.301,1], [58.411,0.5], [58.521,0], [58.801,0.5], [58.921,0], [58.921,1], [59.031,0.5], [59.141,0], [59.401,0.5], [59.481,0], [59.481,0.5], [59.741,0], [59.741,0.5], [59.841,0], [59.941,1], [60.041,0.5], [60.141,0], [60.521,1], [60.621,0.5], [60.721,0], [60.953,0.5], [61.037,0], [61.037,1], [61.149,0.5], [61.373,0], [61.373,0.5], [61.65,0], [61.743,1], [61.835,0], [61.835,0.5], [61.961,0], [61.961,0.5], [62.087,0], [62.213,1], [62.339,0], [62.339,1], [62.465,0], [62.465,0.5], [62.633,0], [62.633,1], [62.728,0.5], [63.011,0], [63.011,0.5], [63.179,0], [63.179,0.5], [63.375,0], [63.736,0.5], [63.896,0], [63.996,1], [64.096,0.5], [64.196,0], [64.196,1], [64.296,0.5], [64.396,0], [64.396,0.5], [64.536,0], [64.536,1], [64.629,0.5], [64.816,0], [64.816,0.5], [65.146,0], [65.256,0.5], [65.456,0], [65.556,0.5], [65.649,0], [65.743,1], [65.836,0], [65.936,1], [66.036,0], [66.036,1], [66.176,0], [66.176,0.5], [66.336,0], [66.526,1], [66.633,0.5], [66.846,0], [67.046,0.5], [67.146,0], [67.146,0.5], [67.306,0], [67.306,0.5], [67.436,0], [67.906,1], [68.016,0.5], [68.126,0], [68.126,0.5], [68.226,1], [68.326,0], [68.326,1], [68.426,0.5], [68.626,0], [68.626,0.5], [68.886,0], [68.886,0.5], [69.046,0], [69.046,0.5], [69.226,0]];
export const rhubarbTalkAt = (f: number): number => {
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
  raka: ["stern","stern","stern","neutral","stern","stern","grin","stern","neutral","stern","stern","stern","stern","stern","stern","grin","grin","stern","stern","grin"],
  tommy: ["shock","stern","neutral","stern","stern","shock","neutral","shock","stern","stern","neutral","shock","neutral","shock","shock","shock","neutral","stern","stern","grin"],
  morris: ["stern","neutral","neutral","stern","stern","neutral","grin","stern","neutral","stern","stern","stern","neutral","stern","neutral","neutral","neutral","neutral","neutral","grin"],
  anglin: ["neutral","neutral","neutral","stern","stern","neutral","neutral","stern","neutral","neutral","neutral","stern","neutral","stern","neutral","neutral","neutral","neutral","neutral","neutral"],
  west: ["neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","neutral","shock","shock","neutral","neutral","neutral","neutral","neutral","neutral","neutral"],
  guard: ["neutral","stern","neutral","neutral","neutral","stern","neutral","neutral","neutral","neutral","neutral","stern","neutral","stern","shock","shock","stern","neutral","stern","neutral"],
};
export const exprAt = (who: string, f: number): string => EXPR[who][shotAt(f) - 1] ?? "neutral";
export const rakaExpr = (f: number): string => exprAt("raka", f);
export const tommyExpr = (f: number): string => exprAt("tommy", f);
export const SHOT_DURATIONS = SHOTS.map((s) => s.b - s.a + 1);
export const CARRY = SHOTS.map((s) => s.onetake.carry);
