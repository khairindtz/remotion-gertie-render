// The Chicken That Lived 18 Months Without a Head — Video 121, True Toon Tales.
// ORIGINAL. 1080x1920, 30 fps, TOTAL 1930 frame (64,33 dtk — dari audio / segments.json, 14 segmen).
// Batas scene AKTUAL dari voice-en/segments.json:
//   S1 0.40-3.17 | S2 3.42-8.62 | S3 8.88-19.18 | S4 19.43-24.98
//   S5 25.22-31.85 | S5-debat Tommy 31.99-35.66, Raka 35.80-39.93
//   S6 40.17-48.81 | S7 49.05-55.47 | S7-debat Tommy 55.61-58.01, Raka 58.05-61.73
//   S7-CTA 61.77-64.54. ("because" 7,04 dtk = f211; "missed" 3,76 dtk = f113;
//   "Luckily," 49,05 dtk = f1472; "Unluckily," 51,39 dtk = f1542;
//   record scratch 50,99 dtk = f1530; musik berhenti 49,05 dtk = f1472;
//   "Subscribe," 61,77 dtk = f1853.)
// Dialog windows (segments.json): RAKA S1 f12-95, S3-1 f266-377, S3-2 f480-575,
// S5 f1074-1198, S7 f1742-1852; TOMMY S3 f381-476, S5 f960-1070, S7 f1668-1740.
// Lip-sync 4,2 Hz untuk SEMUA dialog. LLOYD + ILMUWAN tidak bicara.
// DUO WAJIB (Kondo 7 Des ~22:22 WIB): TOMMY + RAKA berdua di setiap video.
// RAKA = pemeran utama (peneliti lapangan, kamera mengikutinya);
// TOMMY = host channel (fedora khaki + jaket olive). Nama keduanya diucapkan
// (Raka: "Tommy" S3/S5/S7; Tommy: "Raka" S3). DEBAT 3 ronde: S3, S5/S6, S7.
// KOSTUM CERITA (SHOT_SPEC.md): RAKA = kemeja khaki + celana cargo cokelat +
// sepatu bot (quiff tetap). TOMMY = fedora khaki + jaket olive.
// LLOYD OLSEN = petani Colorado 1945 — topi jerami + kemeja kotak merah +
// overall denim, TIDAK bicara. ILMUWAN UTAH = jas putih + kacamata.
// PENONTON SIDESHOW = 6-8 orang 1940-an di depan tenda, SEMUA stickman 2.98D.
// MIKE = ayam Wyandotte TANPA KEPALA 3D volumetrik (BUKAN kartu): badan berbulu
// putih/keemasan, leher buntung, sayap, kaki kuning, ekor; berjalan + mematuk
// + mencoba berkokok.
// KARAKTER 2.98D TETAP (Kondo 8 Des ~02:40 WIB): kartu 2D di dunia 3D,
// kartu 600x1000, sol y=975, tinggi ±2,25 m, billboard yaw-only, contact
// blob, idle (napas/kedip/lip-sync), kaki menapak saat jalan.
// DUNIA: peternakan Fruita, Colorado 1945, siang hangat — halaman utama
// (pusat 0,0,0): rumah petani putih, lumbung merah, kandang ayam, balok potong,
// pagar, jerami, ladang jagung, pohon cottonwood, Pegunungan Rocky jauh.
// SIDESHOW (pusat -9,0,0): tenda garis merah-putih + loket + papan MIKE +
// meja ilmuwan + model otak ayam. MOTEL PHOENIX (pusat 9,0,0): fasad motel +
// pintu + jendela hangat + papan neon MOTEL, malam biru dingin (S9).
// KONSEP KAMERA (SHOT_SPEC.md): satu kamera terus mengikuti Mike — dari kapak
// Lloyd, ke pipet di kerongkongannya, ke panggung sideshow, ke kamar motel
// Phoenix, lalu ke festival Fruita.
// FOV (skill): wide 50 / medium 45-50 / close-up 35-40. Half-FOV horizontal
// 9:16 cuma ~13° — karakter >±0,5 m dari sumbu kamera di 2-4 m ke depan
// jatuh di luar frame (pelajaran Drain ronde 2). Hitung posisi dari kode.
// BAHASA KAMERA (Kondo 8 Des ~00:43 WIB): kamera HARUS GERAK TERUS —
// JALAN-JALAN (dolly), KE KARAKTER (push-in), MUNDUR (pull-back), TERBANG
// (fly-over/drone/crane), TRACKING, ORBIT. TIAP SHOT: awal vs akhir
// framing HARUS BEDA. Satu gerakan jelas + beralasan per shot.
import {
  lowAngle, pushIn3d, orbit3d, toCamFn, trackingSide,
  anglePlan, expoInOut,
} from "./camera3d";
import type { Beat, AngleChoice } from "./camera3d";

export const FPS = 30;
export const TOTAL = 1930; // 64,33 dtk x 30 fps (64,33*30 = 1929,9 -> 1930)
export const D0 = 0;
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;

// ---------------- CharDef registry (pola template KapalShort v2 §1a) ----------------
export type CharDef = {
  name: string; body: string; legs: string; shoes: string; skin: string;
  hat: "fedora" | "hair-short" | "hair-long" | "captain" | "quiff" | "cap" | "hair" | "none"; hatColor: string;
  hair?: string; mustache?: string; brow: string; browThick: number; buttons?: string;
  pocket?: string; scale: number;
};
export const CHARACTERS: Record<string, CharDef> = {
  raka: {
    name: "Raka (pemeran utama)", body: "#b8a06a", legs: "#8a6a42", shoes: "#5a3b2a",
    skin: "#FFE0BD", hat: "quiff", hatColor: "#241a12", hair: "#241a12",
    brow: "#241a12", browThick: 0.04, buttons: "#f7f5ef", pocket: "#f7f5ef", scale: 0.97,
  },
  tommy: {
    name: "Tommy (host channel)", body: "#6f7248", legs: "#4a4238", shoes: "#3B2F2F",
    skin: "#FFE0BD", hat: "fedora", hatColor: "#6B6046",
    brow: "#17121a", browThick: 0.04, buttons: "#B08D3E", pocket: "#f2e8d5", scale: 1.0,
  },
  olsen: {
    name: "Lloyd Olsen (petani Fruita 1945)", body: "#b91c1c", legs: "#3a5a8a", shoes: "#5a3b2a",
    skin: "#f2c69c", hat: "fedora", hatColor: "#d8b96a", hair: "#3a2a1a",
    brow: "#3a2a1a", browThick: 0.04, buttons: "#f7f5ef", pocket: "#f7f5ef", scale: 1.0,
  },
  schauss: {
    name: "Ilmuwan University of Utah", body: "#f2ede4", legs: "#3a3f52", shoes: "#3B2F2F",
    skin: "#f2c69c", hat: "cap", hatColor: "#8a6a42", hair: "#e8e0d0",
    brow: "#3a2a1a", browThick: 0.04, buttons: "#6a4a2a", pocket: "#f7f2e8", scale: 1.0,
  },
  warga: {
    name: "Penonton sideshow 1940-an", body: "#b8a06a", legs: "#8a6a42", shoes: "#5a3b2a",
    skin: "#FFE0BD", hat: "hair", hatColor: "#241a12",
    brow: "#241a12", browThick: 0.03, scale: 0.95,
  },
};
/** registri lookup — id tidak dikenal = throw (pola template: gagal keras). */
export const charDef = (id: string): CharDef => {
  const c = CHARACTERS[id];
  if (!c) throw new Error(`CharDef tidak dikenal: "${id}" — karakter hilang diam-diam dilarang`);
  return c;
};

// ---------------- CastGroup slots (pola template §1b) ----------------
export const SLOTS: { pos: V3; rotY: number }[] = [
  { pos: [-0.7, 0, -0.7], rotY: 0.25 },
  { pos: [0.7, 0, -0.7], rotY: -0.3 },
  { pos: [-1.8, 0, 1.0], rotY: 0.4 },
  { pos: [1.8, 0, 1.0], rotY: -0.4 },
];
export type CastMember = { who: string; action: string; pos?: V3; rotY?: number; scale?: number };
/** cast per shot (SHOT_SPEC.md + DUO WAJIB) — slot otomatis bila pos tidak diisi.
 *  PERINGATAN (Video 121, 11 Des ~07:35 WIB): stage() memakai pos CAST ini
 *  untuk shot 1-10, BUKAN *_KEYS (KEYS hanya dipakai S11 + prop di world.ts).
 *  Ubah posisi karakter SELALU di CAST ini; KEYS hanya untuk prop/S11. */
export const CAST: Record<number, CastMember[]> = {
  1: [{ who: "raka", action: "carry", pos: [0, 0, -0.8], rotY: 0 }],
  2: [
    { who: "olsen", action: "axe", pos: [1.5, 0, -0.5], rotY: 0.3 },
    { who: "raka", action: "idle", pos: [-0.9, 0, -0.6], rotY: 0.3 },
  ],
  3: [
    { who: "raka", action: "point", pos: [0.45, 0, -0.7], rotY: -0.3 },
    { who: "tommy", action: "cross", pos: [-0.65, 0, -0.7], rotY: 0.3 },
  ],
  4: [
    { who: "olsen", action: "feed", pos: [1.2, 0, 0.3], rotY: -0.3 },
    { who: "raka", action: "idle", pos: [0.6, 0, 0.4], rotY: 0.3 },
  ],
  5: [
    { who: "schauss", action: "point", pos: [-9.6, 0, -0.8], rotY: 0 },
    { who: "raka", action: "idle", pos: [-8.2, 0, 0.8], rotY: 0.3 },
    { who: "tommy", action: "idle", pos: [-7.6, 0, 1.2], rotY: -0.2 },
  ],
  6: [
    { who: "raka", action: "point", pos: [-8.3, 0, 1.0], rotY: -0.3 },
    { who: "tommy", action: "cross", pos: [-9.3, 0, 1.0], rotY: 0.3 },
  ],
  7: [
    { who: "raka", action: "carry", pos: [0.5, 0, 0.6], rotY: -0.2 },
    { who: "tommy", action: "idle", pos: [-0.7, 0, 0.8], rotY: 0.2 },
  ],
  8: [
    { who: "raka", action: "idle", pos: [0.25, 0, -0.4], rotY: 0 },
    { who: "tommy", action: "idle", pos: [-0.75, 0, -0.4], rotY: 0 },
  ],
  9: [
    { who: "olsen", action: "search", pos: [8.6, 0, 0.8], rotY: 0.2 },
  ],
  10: [
    { who: "raka", action: "grin", pos: [0.3, 0, -0.4], rotY: 0 },
    { who: "tommy", action: "grin", pos: [-0.8, 0, -0.4], rotY: 0 },
  ],
  11: [
    { who: "raka", action: "idle", pos: [1.0, 0, 3.6], rotY: 0 },
    { who: "tommy", action: "idle", pos: [0.0, 0, 3.6], rotY: 0 },
  ],
};
/** cast shot ini, sudah divalidasi ke registri (throw bila id tidak dikenal). */
export const castFor = (id: number): (CastMember & { pos: V3; rotY: number })[] =>
  (CAST[id] ?? []).map((m, i) => {
    charDef(m.who);
    const slot = SLOTS[i % SLOTS.length];
    return { ...m, pos: m.pos ?? slot.pos, rotY: m.rotY ?? slot.rotY };
  });

// ---------------- world layout (metres; tanah y=0) ----------------
// Halaman utama pusat (0,0,0): rumah petani (-4,-4), lumbung (4,5,-3,5),
// kandang ayam (-2,5,2), balok potong (1,5,-0,5), ladang jagung (z -8..-12).
// Sideshow pusat (-9,0,0): tenda (-9,5,-1,5), meja ilmuwan (-9,0,0,3).
// Motel Phoenix pusat (9,0,0): fasad (9,0,-1), pintu (9,0,0,5).
export const CHOP_BLOCK: { x: number; z: number } = { x: 1.5, z: -0.5 };
export const FARMHOUSE: { x: number; z: number } = { x: -4, z: -4 };
export const BARN: { x: number; z: number } = { x: 4.5, z: -3.5 };
export const COOP: { x: number; z: number } = { x: -2.5, z: 2 };
export const TENT: { x: number; z: number } = { x: -9.5, z: -1.5 };
export const SCIENCE_TABLE: [number, number] = [-9, 0.3];
export const BRAIN_MODEL_POS: V3 = [-9, 0.82, 0.3];
export const MOTEL: { x: number; z: number } = { x: 9, z: -1 };
export const MOTEL_DOOR: { x: number; z: number } = { x: 9, z: 0.5 };
export const BURROW: { x: number; z: number } = { x: -1.8, z: -2.2 };
export const FLAT_ROCK: { x: number; z: number; topY: number } = { x: 1.4, z: -1.0, topY: 0.35 };
export const LOG_POS: { x: number; z: number; yaw: number } = { x: 2.6, z: 0.8, yaw: 0.5 };
export const FIELD_TABLE: [number, number] = [-9, 0.3];
export const GUT_MODEL_POS: V3 = [-9, 0.82, 0.3];
export const CUBE_HEX = "#4a3524";
export const CAMP: [number, number] = [0, -0.7];
export const GATE_X = 2.6; export const FLAG_X = 6; export const FLAG_Z = 2.4;
export const SIGN_X = 0; export const ARSENAL_X = 6;
// compat names (world.ts/cast.ts pola pabrik)
export const CELL_PINK: { x: [number, number]; z: [number, number]; h: number } = { x: [-2.6, 2.6], z: [-2.4, 2.4], h: 2.8 };
export const CELL_GREY: { x: [number, number]; z: [number, number]; h: number } = { x: [3.4, 8.6], z: [-2.4, 2.4], h: 2.8 };
export const TEST_ROOM: { x: [number, number]; z: [number, number]; h: number } = { x: [-10, -6], z: [-2.4, 2.4], h: 2.8 };
export const CORRIDOR: { x: [number, number]; z: [number, number]; h: number } = { x: [-10, 10], z: [2.4, 5.5], h: 7 };

// ---------------- story beats (frames at 30 fps, from segments.json) ----------------
export const RAKA_S1_W = 12;      // S1 hook "They cut off his head..." mulai (0,40 dtk)
export const RAKA_S1_END = 95;    // S1 selesai (3,17 dtk)
export const RAKA_S3A_W = 266;    // S3 Raka-1 "Most of his brain stem..." mulai
export const RAKA_S3A_END = 377;
export const TOMMY_S3_W = 381;    // S3 Tommy "No head, Raka?..." mulai
export const TOMMY_S3_END = 476;
export const RAKA_S3B_W = 480;    // S3 Raka-2 "Mike did, Tommy..." mulai
export const RAKA_S3B_END = 575;
export const TOMMY_S5_W = 960;    // S6 Tommy "Four thousand five hundred..." mulai
export const TOMMY_S5_END = 1070;
export const RAKA_S5_W = 1074;    // S6 Raka "For a chicken with no head..." mulai
export const RAKA_S5_END = 1198;
export const TOMMY_S7_W = 1668;   // S10 Tommy "So a dinner that went wrong..." mulai
export const TOMMY_S7_END = 1740;
export const RAKA_S7_W = 1742;    // S10 Raka "A legend, Tommy..." mulai
export const RAKA_S7_END = 1852;
export const UNLUCKILY_F = 1542;  // kata "Unluckily" (51,39 dtk) — flip + record scratch 50,99 dtk
export const MUSIC_STOP = 1472;   // musik berhenti total (49,05 dtk) — deadpan S8
export const CTA_W = 1853;        // "Subscribe," mulai (61,77 dtk)
export const SUBSCRIBE = 1853;
export const SHARE_LAST = 1930;   // kata terakhir "day!" (64,54 dtk)
// compat aliases
export const RAKA_W1 = RAKA_S1_W; export const RAKA_W1_END = RAKA_S1_END;
export const RAKA_S3A_W_ALIAS = RAKA_S3A_W; export const RAKA_S3A_END_ALIAS = RAKA_S3A_END;
export const TOMMY_S3_END_ALIAS = TOMMY_S3_END;
export const RAKA1_W = RAKA_S3A_W; export const RAKA1_END = RAKA_S3A_END;
export const RAKA2_W = RAKA_S3B_W; export const RAKA2_END = RAKA_S3B_END;
export const TOMMY_S5_W_ALIAS = TOMMY_S5_W; export const RAKA_S5_W_ALIAS = RAKA_S5_W; export const RAKA_S5_END_ALIAS = RAKA_S5_END;
export const TOMMY_S6_W = TOMMY_S7_W; export const TOMMY_S6_END = TOMMY_S7_END;
export const RAKA_S6_W = RAKA_S7_W; export const RAKA_S6_END = RAKA_S7_END;
export const RAKA_S7_W_ALIAS = RAKA_S7_W; export const RAKA_S7_END_ALIAS = RAKA_S7_END;
export const SILENT_W = 0; export const FRITZ_W = TOMMY_S3_W; export const FRITZ_END = TOMMY_S3_END;
export const CTA = SUBSCRIBE; export const TODAY = SHARE_LAST; export const DAY_LAST = SHARE_LAST;

// ---------------- animated world state ----------------
export const FLASHES: number[] = [];
/** Flash putih 6 frame saat kapak turun (S2, f~200) — momen kepala terpenggal,
 *  tanpa gore: flash menutupi transisi. */
export const flashAt = (f: number): number => {
  if (f >= 198 && f < 204) return 0.85;
  return 0;
};
export const flashU = flashAt;
export const fogAt = (_f: number): number => 0;
export const gateOpenAt = (_f: number): number => 0;
export const flagDropAt = (_f: number): number => 0;
export const rainAt = (_f: number): number => 0;
export const candleAt = (f: number): number => 0.85 + 0.15 * Math.sin(f * 0.35) + 0.05 * Math.sin(f * 1.3);
export const fireAt = candleAt;
export const furnaceAt = candleAt;
export const emberAt = candleAt;
export const snowAt = (_f: number): number => 0;
export const smokeAt = (_f: number): number => 0;
export const steamAt = (_f: number): number => 0;
export const shovelAt = (f: number, start: number): number => ((f - start) % 40) / 40;
/** Lip-sync 4,2 Hz: 0 saat tidak bicara; 0..1 mulut terbuka saat dialog. */
const TALK_WINDOWS_RAKA: [number, number][] = [
  [RAKA_S1_W, RAKA_S1_END], [RAKA_S3A_W, RAKA_S3A_END], [RAKA_S3B_W, RAKA_S3B_END],
  [RAKA_S5_W, RAKA_S5_END], [RAKA_S7_W, RAKA_S7_END],
];
const TALK_WINDOWS_TOMMY: [number, number][] = [
  [TOMMY_S3_W, TOMMY_S3_END], [TOMMY_S5_W, TOMMY_S5_END], [TOMMY_S7_W, TOMMY_S7_END],
];
export const talkAt = (f: number): number => {
  const talking = [...TALK_WINDOWS_RAKA, ...TALK_WINDOWS_TOMMY].some(([a, b]) => f >= a && f < b);
  if (!talking) return 0;
  return 0.35 + 0.65 * Math.abs(Math.sin(Math.PI * 4.2 * (f / FPS)));
};
export const rakaTalking = (f: number): boolean => TALK_WINDOWS_RAKA.some(([a, b]) => f >= a && f < b);
export const tommyTalking = (f: number): boolean => TALK_WINDOWS_TOMMY.some(([a, b]) => f >= a && f < b);
export const schaussTalking = (_f: number): boolean => false; // Ilmuwan TIDAK bicara
export const olsenTalking = (_f: number): boolean => false; // Lloyd TIDAK bicara
export const franklinTalking = schaussTalking;
export const kaptenTalking = (_f: number): boolean => false;
export const carverTalking = schaussTalking;
/** plain fade-out (S11 tail f1898-1930). */
export const fadeAt = (f: number): number => {
  if (f < 1898) return 0;
  if (f >= TOTAL) return 1;
  return smooth((f - 1898) / 32);
};
export const scanAt = (_f: number): number => 0;
export const scanOn = (_f: number): boolean => false;
export const vanishAt = (_f: number): number => 0;
export const matU = (_f: number): number => -1;
export const wipeLy = (_f: number): number => 0;
export const neuronFadeAt = (_f: number): number => 0;
export const oxygenAt = (_f: number): number => 0;
export const memoryAt = (_f: number): number => 0;
export const flowAt = (_f: number): number => 0;
export const sliceAt = (_f: number): number => 0;
export const BURST_FRAMES: number[] = [];
export const helmetAt = (_f: number): number => 0;
export const copyWakeAt = (_f: number): number => 0;
export const swayAt = (f: number): number => Math.sin(f * 0.05);
export const neonAt = (f: number): number => 0.85 + 0.15 * Math.sin(f * 0.05);
export const coalAt = (_f: number): number => 1;
export const chairBurnAt = (_f: number): number => 0;
export const chairFallAt = (_f: number, _k: number): number => 0;
export const duckAt = (_i: number, _f: number) => ({ x: 0, z: 0, bob: 0 });
export const gullAt = (_i: number, _f: number) => ({ x: 0, y: 0, z: 0, sit: false });
/** Tetes pipet S4 (f583-749): 0 -> 1, tetes jatuh dari pipet ke kerongkongan. */
export const gutCubeAt = (f: number): number => {
  if (f < 640) return 0;
  if (f >= 700) return 1;
  return smooth((f - 640) / 60);
};
/** Mike mematuk S3 (f266-575): 0 di atas -> 1 menapak tanah (patuk berulang). */
export const cubeDropAt = (f: number): number => {
  if (f < 300) return 0;
  if (f >= 340) return 1;
  return smooth((f - 300) / 40);
};
export const waveHeightAt = (_f: number): number => 0;
export const crestAt = (_f: number) => ({ h: 0, x: 0 });
export const troughAt = (_f: number) => ({ d: 0, x: 0 });
export const waveMeetAt = (_f: number): number => 0;
export const oceanPhaseAt = (f: number): number => f / FPS;
export const DUCK_N = 0; export const GULL_N = 0;
export const CROWD_N = 8; export const DECK_CREW_N = 8; export const PIER_CREW_N = 4;

// ---------------- character positions (keys per shot) ----------------
type Key = { f: number; p: V3 };
const lerpKeys = (keys: Key[]) => (f: number): V3 => {
  if (keys.length === 0) return [0, 0, 0];
  if (f <= keys[0].f) return keys[0].p;
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (f <= b.f) {
      const u = b.f === a.f ? 1 : smooth((f - a.f) / (b.f - a.f));
      return [a.p[0] + (b.p[0] - a.p[0]) * u, a.p[1] + (b.p[1] - a.p[1]) * u, a.p[2] + (b.p[2] - a.p[2]) * u];
    }
  }
  return keys[keys.length - 1].p;
};
/** RAKA: S1 hook | S2 menonton Lloyd | S3 debat | S4 menonton pipet |
 *  S5/S6 sideshow | S7 majalah | S8/S10 duo halaman | S11 berjalan menjauh. */
const RAKA_KEYS: Key[] = [
  { f: 0, p: [0, 0, -0.8] }, { f: 95, p: [0, 0, -0.8] },
  { f: 103, p: [-0.9, 0, -0.6] }, { f: 259, p: [-0.9, 0, -0.6] },
  { f: 266, p: [0.45, 0, -0.7] }, { f: 575, p: [0.45, 0, -0.7] },
  { f: 583, p: [0.6, 0, 0.4] }, { f: 749, p: [0.6, 0, 0.4] },
  { f: 757, p: [-10.3, 0, 0.6] }, { f: 956, p: [-10.3, 0, 0.6] },
  { f: 960, p: [-8.3, 0, 1.0] }, { f: 1198, p: [-8.3, 0, 1.0] },
  { f: 1205, p: [0.5, 0, 0.6] }, { f: 1464, p: [0.5, 0, 0.6] },
  { f: 1472, p: [0.25, 0, -0.4] }, { f: 1664, p: [0.25, 0, -0.4] },
  { f: 1668, p: [0.3, 0, -0.4] }, { f: 1852, p: [0.3, 0, -0.4] },
  { f: 1853, p: [0.3, 0, -0.2] }, { f: 1930, p: [-0.8, 0, -1.5] }, // S11: berjalan menjauh ke kandang (utara), di frame crane-up
];
export const rakaAt = (f: number): V3 => lerpKeys(RAKA_KEYS)(f);
const TOMMY_KEYS: Key[] = [
  { f: 0, p: [1.6, 0, 1.0] },
  { f: 103, p: [-1.8, 0, 0.6] }, { f: 259, p: [-1.8, 0, 0.6] },
  { f: 266, p: [-0.65, 0, -0.7] }, { f: 575, p: [-0.65, 0, -0.7] },
  { f: 583, p: [-0.2, 0, 0.8] }, { f: 749, p: [-0.2, 0, 0.8] },
  { f: 757, p: [-7.7, 0, 0.6] }, { f: 956, p: [-7.7, 0, 0.6] },
  { f: 960, p: [-9.3, 0, 1.0] }, { f: 1198, p: [-9.3, 0, 1.0] },
  { f: 1205, p: [-0.7, 0, 0.8] }, { f: 1464, p: [-0.7, 0, 0.8] },
  { f: 1472, p: [-0.75, 0, -0.4] }, { f: 1664, p: [-0.75, 0, -0.4] },
  { f: 1668, p: [-0.8, 0, -0.4] }, { f: 1852, p: [-0.8, 0, -0.4] },
  { f: 1853, p: [-0.8, 0, -0.2] }, { f: 1930, p: [-1.5, 0, -1.3] }, // S11: Tommy ikut ke kandang
];
export const tommyAt = (f: number): V3 => lerpKeys(TOMMY_KEYS)(f);
/** LLOYD OLSEN: S2 di balok potong | S4 memberi makan Mike | S9 di pintu motel |
 *  sisanya di balok potong / halaman (off-frame di sideshow). */
const OLSEN_KEYS: Key[] = [
  { f: 0, p: [1.5, 0, -0.5] }, { f: 575, p: [1.5, 0, -0.5] },
  { f: 583, p: [1.2, 0, 0.3] }, { f: 749, p: [1.2, 0, 0.3] },
  { f: 757, p: [1.5, 0, -0.5] }, { f: 1541, p: [1.5, 0, -0.5] },
  { f: 1542, p: [8.6, 0, 0.8] }, { f: 1664, p: [8.6, 0, 0.8] },
  { f: 1668, p: [1.5, 0, -0.5] }, { f: 1930, p: [1.5, 0, -0.5] },
];
export const olsenAt = (f: number): V3 => lerpKeys(OLSEN_KEYS)(f);
const SCHAUSS_KEYS: Key[] = [
  { f: 0, p: [-9.6, 0, 0.9] },
  { f: 956, p: [-9.6, 0, 0.9] }, // S5: di belakang meja ilmuwan
  { f: 960, p: [-11.0, 0, 0.6] }, { f: 1198, p: [-11.0, 0, 0.6] }, // S6: melangkah ke barat, duo debat di meja
  { f: 1205, p: [-9.6, 0, 0.9] },
  { f: 1930, p: [-9.6, 0, 0.9] }, // ilmuwan tahan di meja sideshow di luar S6
];
export const schaussAt = (f: number): V3 => lerpKeys(SCHAUSS_KEYS)(f);
export const carverAt = schaussAt;
export const franklinAt = schaussAt;
export const kaptenAt = (_f: number): V3 => [1.6, 0, 1.0];
export const walkXAt = (f: number): number => rakaAt(f)[0];

/** MIKE (ayam 3D tanpa kepala): S1 di belakang Raka | S2 di balok potong |
 *  S3 mematuk | S4 diberi pipet | S5/S6 panggung sideshow | S7 halaman |
 *  S8 di antara duo | S9 di ambang pintu motel | S10 halaman | S11 ke kandang. */
const MIKE_KEYS: Key[] = [
  { f: 0, p: [0.9, 0, -1.6] }, { f: 95, p: [0.9, 0, -1.6] },
  { f: 103, p: [1.5, 0, -1.2] }, { f: 259, p: [1.5, 0, -1.2] },
  { f: 266, p: [0.9, 0, -1.1] }, { f: 575, p: [0.9, 0, -1.1] },
  { f: 583, p: [1.2, 0, 0.0] }, { f: 749, p: [1.2, 0, 0.0] },
  { f: 757, p: [-9.0, 0, 1.9] }, { f: 956, p: [-9.0, 0, 1.9] },
  { f: 960, p: [-8.8, 0, 1.8] }, { f: 1198, p: [-8.8, 0, 1.8] },
  { f: 1205, p: [1.2, 0, -0.8] }, { f: 1464, p: [1.2, 0, -0.8] },
  { f: 1472, p: [0, 0, -0.2] }, { f: 1541, p: [0, 0, -0.2] },
  { f: 1542, p: [9.0, 0, 0.6] }, { f: 1664, p: [9.0, 0, 0.6] },
  { f: 1668, p: [0.6, 0, 0.4] }, { f: 1852, p: [0.6, 0, 0.4] },
  { f: 1853, p: [0.5, 0, 1.0] }, { f: 1930, p: [-0.5, 0, -1.8] },
];
export const mikeAt = (f: number): V3 => lerpKeys(MIKE_KEYS)(f);
/** Arah hadap Mike (yaw, radian): menghadap arah jalan / arah pandang. */
export const mikeYawAt = (f: number): number => {
  if (f < 103) return -0.56; // S1: menghadap kamera
  if (f < 266) return 0.4; // S2: di balok, menghadap Lloyd
  if (f < 583) return 0.4; // S3: mematuk, menghadap kamera
  if (f < 757) return -0.3; // S4: menghadap Lloyd/pipet
  if (f < 960) return 0.4; // S5: panggung sideshow, menghadap kerumunan
  if (f < 1205) return 0.4;
  if (f < 1472) return -0.5; // S7: menghadap kamera
  if (f < 1542) return 0.4; // S8: di antara duo
  if (f < 1668) return 2.2; // S9: di ambang pintu, menghadap Lloyd
  if (f < 1853) return -0.5; // S10: menghadap kamera
  return 2.6; // S11: berjalan ke kandang
};
// compat aliases (world.ts pola pabrik)
export const wombatAt = mikeAt;
export const wombatYawAt = mikeYawAt;

// ---------------- expressions per shot ----------------
export const rakaExpr = (f: number): string =>
  f < 266 ? "neutral" : f < 575 ? "stern" : f < 960 ? "neutral"
  : f < 1198 ? "stern" : f < 1668 ? "neutral"
  : f < 1852 ? "grin" : "neutral";
export const tommyExpr = (f: number): string =>
  f < 266 ? "neutral" : f < 575 ? "stern" : f < 960 ? "neutral"
  : f < 1070 ? "shock" : f < 1198 ? "shock" : f < 1668 ? "neutral"
  : f < 1852 ? "grin" : "neutral";
export const schaussExpr = (f: number): string => "neutral";
export const olsenExpr = (f: number): string => f >= 1542 && f < 1668 ? "stern" : "neutral";
export const carverExpr = schaussExpr;
export const franklinExpr = schaussExpr;
export const kaptenExpr = (f: number): string => "stern";

// ---------------- props: kapak / pipet / model otak / majalah / spuit ----------------
export type CubeState = { visible: boolean; inHand: boolean };
/** Pipet kaca di tangan Raka (S1 hook) + di tangan Lloyd saat memberi makan (S4).
 *  world.ts memakai cubeInHandGroup untuk posisi prop di telapak tangan. */
export const cubeInHandAt = (f: number): CubeState => ({
  visible: (f >= 0 && f < 95) || (f >= 583 && f < 749),
  inHand: true,
});
export const eyedropperAt = cubeInHandAt;
/** Kapak Lloyd: di tangan saat S2, lalu bersandar di balok potong sampai S4. */
export const axeAt = (f: number): { visible: boolean } => ({ visible: f >= 103 && f < 749 });
/** Model otak ayam di atas meja ilmuwan (S5 narasi + S6 debat). */
export const gutModelAt = (f: number): { visible: boolean } => ({ visible: f >= 757 && f < 1198 });
export const brainModelAt = gutModelAt;
/** Majalah Life di tangan Raka (S7 "Miracle Mike"). */
export const magazineAt = (f: number): { visible: boolean } => ({ visible: f >= 1205 && f < 1464 });
/** Spuit di meja ilmuwan (S5 narasi + S6 debat) — di S9 TIDAK ADA di motel:
 *  narasi S9 "the syringe was miles away, back at the sideshow" — spuit
 *  tertinggal di sideshow sementara Mike tersedak di Phoenix. (Perbaikan
 *  still gate 11 Des: spuit lama di anak tangga motel = salah cerita.) */
export const syringeAt = (f: number): { visible: boolean } => ({ visible: f >= 757 && f < 1198 });
/** Cincin bundar (tidak dipakai di video ini — compat). */
export const ringAt = (f: number): { visible: boolean } => ({ visible: false });
/** Buku catatan lapangan di tangan Raka (S5, di meja ilmuwan). */
export const notebookAt = (f: number): { visible: boolean } => ({ visible: f >= 757 && f < 956 });
// compat (pola pabrik)
export const paintCanAt = (_f: number): { visible: boolean; pouring: boolean; tilt: number } => ({ visible: false, pouring: false, tilt: 0 });
export const oilCanAt = paintCanAt;
export const rollerAt = (_f: number): { visible: boolean } => ({ visible: false });
export const pinkCardAt = (_f: number): { visible: boolean; held: boolean } => ({ visible: false, held: false });
export const paintAt = (_f: number): number => 0;
export const spoonAt = (_f: number): { visible: boolean; pouring: boolean } => ({ visible: false, pouring: false });
export const pondSheenAt = (_f: number): number => 0;
export const pourSheenAt = (_f: number): number => 0;
export const macroSheenAt = (_f: number): number => 0;
export const calmSheenAt = (_f: number): number => 0;
export const shoeAt = (_f: number) => ({ visible: false, x: 0, y: 0, z: 0, rot: 0 });
export const ballAt = shoeAt;
export const kiteAt = shoeAt;
export const bannerAt = (_f: number) => ({ visible: false, y: -0.5, sway: 0 });

// ---------------- crowd (penonton sideshow + warga halaman) ----------------
export const crowdPos = (i: number): [number, number] => {
  const xs = [-11.6, -10.9, -11.3, -10.4, -11.8, -10.1, -11, -7];
  const zs = [2.2, 3.1, 1.2, 3.8, 3.0, 2.0, 0.5, 0.8];
  return [xs[i % xs.length], zs[i % zs.length]];
};
export const porchPos = (i: number): [number, number] => crowdPos(i);
/** Penonton sideshow di depan tenda — cluster BARAT (x -11,8..-10,1) + utara.
 *  Koridor tengah (x -9,8..-7,8, z 2,5..3,5) DIKOSONGKAN: kamera S6 push-in
 *  dari selatan (x -8,8, z 6,0->3,9) sempat terhalang penonton di (-8,5, 3,5)
 *  — wajah raksasa memenuhi frame (still gate 11 Des putaran 4). */
export const DECK_CREW: [number, number][] = [
  [-11.6, 2.2], [-10.9, 3.1], [-11.3, 1.2], [-10.4, 3.8],
  [-11.8, 3.0], [-10.1, 2.0], [-11, 0.5], [-7, 0.8],
];
export const PIER_CREW: [number, number][] = [
  [-11.6, 2.2], [-10.9, 3.1], [-11.3, 1.2], [-10.4, 3.8],
];
export const CROWD: [number, number][] = DECK_CREW;
/** Warga halaman peternakan (latar utara/selatan clearing). */
export const CELL_CREW: [number, number][] = [
  [-3, 3.5], [3, 2.5], [-5, 1], [5, 3],
];

// ---------------- camera shake / rest ----------------
/** Camera shake: 0 kecuali saat "Unluckily" (f1542) — guncang kecil lalu
 *  decay 14 f (Mike tersedak). */
export const shakeAt = (f: number): number => {
  const d = f - UNLUCKILY_F;
  if (d < 0 || d > 14) return 0;
  return (1 - d / 14) * 0.5;
};
/** Onetake float envelope: 1 normal, smoothstep ke 0 dalam 12 f sebelum rest,
 *  0 selama rest (kamera DIAM TOTAL f1900-1930). */
export const floatEnv = (f: number): number => {
  if (f >= REST.a) return 0;
  if (f >= REST.a - 12) {
    const u = (f - (REST.a - 12)) / 12;
    return 1 - (u * u * (3 - 2 * u));
  }
  return 1;
};
/** Rest benar (Onetake): S11 kamera DIAM TOTAL f1900-1930 (30 f, 1 dtk),
 *  crane selesai f1900, lalu hold diam. */
export const REST = { a: 1900, b: 1930 };

// ---------------- SHOTS ----------------
export type ShotDef = {
  n: number; a: number; b: number; light: "day" | "calm" | "silver" | "golden";
  crowd?: "hook" | "ship" | "debate" | "pond" | "pour" | "macro" | "calm" | "lifeboat" | "callback" | "cta";
  onetake?: { carry: string; inFrame: string; concept: string };
  sunDiscAz?: number; sunDiscEl?: number;
};
export const SHOTS: ShotDef[] = [
  { n: 1, a: 0, b: 95, light: "golden", crowd: "hook",
    onetake: { carry: "Raka + Mike tanpa kepala — hook besar jadi jangkar tiap shot berikut",
      inFrame: "Raka close-up 65%, wajah besar + kemeja khaki + pipet di tangan + Mike di belakang",
      concept: "Wajah dulu, ayam tanpa kepala kemudian: mereka memenggalnya untuk makan malam" } },
  { n: 2, a: 103, b: 259, light: "golden", crowd: "ship",
    onetake: { carry: "Kapak + Mike (dari hook)",
      inFrame: "Lloyd mengangkat kapak di atas balok potong; kapak turun; Mike berdiri tanpa kepala",
      concept: "Kapak turun, ayam tetap berdiri: the axe missed" } },
  { n: 3, a: 266, b: 575, light: "golden", crowd: "debate",
    onetake: { carry: "Raka + Tommy (duo) + Mike mematuk",
      inFrame: "Raka vs Tommy berhadapan, Mike mematuk di latar, halaman + lumbung",
      concept: "Dua kepala beradu di halaman: otak tanpa kepala?" } },
  { n: 4, a: 583, b: 749, light: "golden", crowd: "pour",
    onetake: { carry: "Pipet (prop kunci baru) + Mike",
      inFrame: "Makro: pipet kaca menetes ke kerongkongan; pull-back: Lloyd + Mike + halaman",
      concept: "Makan lewat pipet: susu dan butir jagung langsung ke kerongkongan" } },
  { n: 5, a: 757, b: 956, light: "day", crowd: "macro",
    onetake: { carry: "Model otak ayam (mekanisme) + Mike",
      inFrame: "Ilmuwan Utah memeriksa Mike di meja; model otak ayam; kerumunan sideshow",
      concept: "Meja sideshow: ilmuwan menunjukkan batang otak yang selamat" } },
  { n: 6, a: 960, b: 1198, light: "day", crowd: "debate",
    onetake: { carry: "Duo + tenda sideshow",
      inFrame: "Kedua wajah + tenda garis merah-putih + papan MIKE + kerumunan",
      concept: "Empat ribu lima ratus dolar sebulan — untuk ayam tanpa kepala?" } },
  { n: 7, a: 1205, b: 1464, light: "golden", crowd: "calm",
    onetake: { carry: "Majalah + Mike",
      inFrame: "Raka memegang majalah Life; papan Guinness; Mike gemuk 8 pon di halaman",
      concept: "Mike jadi bintang: Life, Time, dan rekor dunia Guinness" } },
  { n: 8, a: 1472, b: 1541, light: "golden", crowd: "calm",
    onetake: { carry: "Duo + Mike (hangat)",
      inFrame: "Duo di halaman hangat, Mike di antara mereka, cahaya golden hour",
      concept: "Luckily: Mike mengalahkan semua ayam tanpa kepala dalam sejarah" } },
  { n: 9, a: 1542, b: 1664, light: "silver", crowd: "calm",
    onetake: { carry: "Mike (carry dingin) + cahaya berubah",
      inFrame: "Motel Phoenix MALAM BIRU; Mike tersedak di ambang pintu; Lloyd mencari spuit",
      concept: "Unluckily: satu malam di Phoenix, spuitnya bermil-mil jauhnya" } },
  { n: 10, a: 1668, b: 1852, light: "golden", crowd: "callback",
    onetake: { carry: "Duo + bunting festival",
      inFrame: "Kedua wajah + senyum Raka + bunting festival Fruita + Mike",
      concept: "Makan malam yang gagal jadi legenda: festival setiap Mei" } },
  { n: 11, a: 1853, b: 1930, light: "golden", crowd: "cta",
    onetake: { carry: "Halaman + festival — cerita selesai",
      inFrame: "Peternakan utuh + kandang + duo kecil + Mike berjalan menjauh",
      concept: "Duo + Mike berjalan ke kandang — lalu kamera diam, cerita selesai" } },
];
export const XFADE: Record<number, number> = {};
export const shotAt = (f: number): number => {
  for (let i = SHOTS.length - 1; i >= 0; i--) if (f >= SHOTS[i].a) return SHOTS[i].n;
  return 1;
};
/** Cahaya per frame: sideshow terang ("day"), motel malam dingin ("silver"
 *  f1542-1664), sisanya golden hour ("golden"). */
export const lightAt = (f: number): "day" | "calm" | "silver" | "golden" => {
  if (f >= 757 && f < 1198) return "day";
  if (f >= UNLUCKILY_F && f < 1668) return "silver";
  return "golden";
};
export const layersAt = (f: number): number => {
  if (f < 0 || f >= TOTAL) return -1;
  return 0; // satu layer @remotion/effects per komposisi (Kondo 7 Des ~16:21 WIB)
};
export const DOF = { f2: 4, f3: 6, f5: 2.5, f8: 8 };
export const dofAt = (f: number): { f: number; range: number } => {
  void f;
  return { f: 4, range: 1.2 };
};
export const focusAt = (f: number): number => 1.2;
export const FOREGROUND: { n: number; x: number; z: number; scale: number; seed: number }[] = [];
export const DOLPHIN_W = 0;
export const DOLPHIN_HOME: [number, number] = [0, 0];
export const SHOT_DURATIONS = SHOTS.map((s) => s.b - s.a + 1);
export const CARRY = SHOTS.map((s) => s.onetake?.carry ?? "");
export const CAMERA_CONCEPT = "Satu kamera terus mengikuti Mike — dari kapak Lloyd, ke pipet di kerongkongannya, ke panggung sideshow, ke kamar motel Phoenix, lalu ke festival Fruita.";

// ---------------- camera (Onetake: satu kamera terus per scene, carry tiap batas) ----------------
// Kurva (t80): follow sineInOut, whip expoInOut, snap expoOut (t80 0,23),
// settle spring. Chase 0,1 dtk (lookAhead 0,1 di tracking). Satu rest
// benar f1900-1930. Variasi panjang shot: terpendek S8 70 f, terpanjang
// S3 310 f.
/** S1 HOOK — CU MURNI sepanjang shot: Raka di (0,0,-0,8), kamera diagonal
 *  di halaman (-1,52, 1,6, 2,26), dist 3,6, fov 38, creep 10%.
 *  Mike di belakang Raka (0,9, -1,6) — di frame, tidak menutupi wajah. */
export const S1_CU = lowAngle([0, 0, -0.8], 3.3, 1.6, { azDeg: -25, lookY: 1.05, fov: 38, creep: 0.10 });
// S2: Lloyd + kapak di balok potong — push-in pelan ke balok.
export const S2_HIGH = { pos: [2.6, 2.2, 1.2] as V3, look: [1.5, 1.0, -0.5] as V3, fov: 48 };
export const S2_LOW = { pos: [2.2, 1.6, 0.8] as V3, look: [1.5, 0.8, -0.5] as V3, fov: 42 };
// S3: orbit two-shot debat, radius 2,9, busur 14° (az -7 -> +7).
export const S3_CAM = orbit3d([-0.1, 0, -0.7], 2.9, 1.9, 14, 10.6, { startAzDeg: -7, lookY: 1.1, fov: 55 });
// S4: makro pipet di tangan Lloyd -> pull-back medium halaman. Makro RENDAH
// (y 0,55, setinggi leher Mike, dari timur) supaya wajah BESAR Lloyd (y 1,5)
// tidak masuk frame — kamera lama (1,6, 1,3, 1,0) terlalu dekat dengan wajahnya
// (f600/f666: wajah raksasa memenuhi frame, pipet + Mike tidak terbaca).
// Perbaikan still gate 11 Des putaran 7: macro (2,1, 0,55, 0,9) look leher
// Mike (1,2, 0,5, 0,15); titik tengah pull-back (2,3, 1,5, 1,6) menjauh ke timur.
export const S4_MACRO = { pos: [2.1, 0.55, 0.9] as V3, look: [1.2, 0.5, 0.15] as V3, fov: 38 };
export const S4_WIDE = { pos: [2.4, 2.2, 2.8] as V3, look: [1.0, 0.9, 0.0] as V3, fov: 48 };
// S5: crane turun dari TENGGARA meja ilmuwan ke medium (azimut tenggara
// supaya cut S4->S5 >=30°: kamera S4 menatap barat-laut, S5 menatap barat-laut
// dari sisi berlawanan). Panggung + meja KELUAR dari tenda (dulu di dalam
// silinder tenda r=2,2 — ilmuwan/model otak/Mike tersembunyi di balik dinding).
// Tenda jadi latar utara, papan tanda di barat (di luar frame), ilmuwan +
// model otak + Mike di panggung terbaca (perbaikan still gate 11 Des putaran 2).
export const S5_HIGH = { pos: [-4.0, 3.4, 2.8] as V3, look: [-9.0, 0.9, 1.4] as V3, fov: 50 };
export const S5_LOW = { pos: [-5.0, 2.2, 2.4] as V3, look: [-9.0, 0.9, 1.4] as V3, fov: 52 };
// S6: push-in lambat medium -> CU dua wajah di depan tenda.
export const S6_CAM = pushIn3d([-8.8, 0, 1.0], 5.0, 2.9, 4.2, { azDeg: 0, elevDeg: 6, lookY: 1.0, fov: 52 });
// S7: push-in lambat medium -> CU Raka + majalah.
export const S7_CAM = pushIn3d([0.5, 0, 0.6], 4.6, 2.9, 3.6, { azDeg: 0, elevDeg: 6, lookY: 1.0, fov: 52 });
// S8: pull-back pelan medium -> wide halaman, az -32° (barat) supaya cut
// S7->S8 >=30° (32°) dan S8->S9 >=30° (kamera menjauh dari sisi berlawanan).
export const S8_CAM = pushIn3d([0, 0, -0.4], 4.2, 5.6, 4.9, { azDeg: -32, elevDeg: 12, lookY: 1.0, fov: 45 });
// S9: push-in lambat ke pintu motel (malam biru), az +45° (TIMUR) supaya cut
// S8->S9 >=30°: pintu motel terlihat three-quarter dari timur.
export const S9_CAM = pushIn3d([9.0, 0, 0.6], 4.4, 2.8, 3.6, { azDeg: 45, elevDeg: 8, lookY: 0.9, fov: 46 });
// S10: push-in lambat medium -> CU dua wajah (callback).
export const S10_CAM = pushIn3d([0, 0, -0.4], 4.6, 2.9, 3.8, { azDeg: 0, elevDeg: 6, lookY: 1.0, fov: 52 });
// S11: crane naik VERTIKAL di halaman (x 0,5, z 4, y 2,5 -> 5,0) + REST
// DIAM f1900-1930. Kamera naik lurus di tempat, menatap duo + kandang.
export const S11_TOP = { pos: [0.5, 2.5, 4.9] as V3, look: [-0.6, 1.0, -1.0] as V3, fov: 44 };
export const S11_HIGH = { pos: [0.5, 4.2, 4.9] as V3, look: [-0.6, 1.0, -1.0] as V3, fov: 44 };

export const S1_CAM = toCamFn((u: number) => {
  return S1_CU(u);
}, 0, 95);
export const S2_CAM = toCamFn((u: number) => {
  const g = smooth(u);
  const a = S2_HIGH, b = S2_LOW;
  return {
    pos: [a.pos[0] + (b.pos[0] - a.pos[0]) * g, a.pos[1] + (b.pos[1] - a.pos[1]) * g, a.pos[2] + (b.pos[2] - a.pos[2]) * g] as V3,
    look: [a.look[0] + (b.look[0] - a.look[0]) * g, a.look[1] + (b.look[1] - a.look[1]) * g, a.look[2] + (b.look[2] - a.look[2]) * g] as V3,
    fov: a.fov + (b.fov - a.fov) * g,
  };
}, 103, 156);
export const S4_CAM = toCamFn((u: number) => {
  if (u < 0.35) {
    const g = smooth(u / 0.35);
    const a = S4_MACRO, b = { pos: [2.3, 1.5, 1.6] as V3, look: [1.2, 0.8, 0.0] as V3, fov: 40 };
    return {
      pos: [a.pos[0] + (b.pos[0] - a.pos[0]) * g, a.pos[1] + (b.pos[1] - a.pos[1]) * g, a.pos[2] + (b.pos[2] - a.pos[2]) * g] as V3,
      look: [a.look[0] + (b.look[0] - a.look[0]) * g, a.look[1] + (b.look[1] - a.look[1]) * g, a.look[2] + (b.look[2] - a.look[2]) * g] as V3,
      fov: a.fov + (b.fov - a.fov) * g,
    };
  }
  const g = smooth((u - 0.35) / 0.65);
  const a = { pos: [2.3, 1.5, 1.6] as V3, look: [1.2, 0.8, 0.0] as V3, fov: 40 }, b = S4_WIDE;
  return {
    pos: [a.pos[0] + (b.pos[0] - a.pos[0]) * g, a.pos[1] + (b.pos[1] - a.pos[1]) * g, a.pos[2] + (b.pos[2] - a.pos[2]) * g] as V3,
    look: [a.look[0] + (b.look[0] - a.look[0]) * g, a.look[1] + (b.look[1] - a.look[1]) * g, a.look[2] + (b.look[2] - a.look[2]) * g] as V3,
    fov: a.fov + (b.fov - a.fov) * g,
  };
}, 583, 166);
export const S5_CAM = toCamFn((u: number) => {
  const g = 1 - Math.pow(1 - u, 1.6);
  const a = S5_HIGH, b = S5_LOW;
  return {
    pos: [a.pos[0] + (b.pos[0] - a.pos[0]) * g, a.pos[1] + (b.pos[1] - a.pos[1]) * g, a.pos[2] + (b.pos[2] - a.pos[2]) * g] as V3,
    look: [a.look[0] + (b.look[0] - a.look[0]) * g, a.look[1] + (b.look[1] - a.look[1]) * g, a.look[2] + (b.look[2] - a.look[2]) * g] as V3,
    fov: a.fov + (b.fov - a.fov) * g,
  };
}, 757, 199);
export const S11_CAM = toCamFn((u: number) => {
  const g = smooth(Math.min(1, (u * 77) / 47));
  const a = S11_TOP, b = S11_HIGH;
  return {
    pos: [a.pos[0] + (b.pos[0] - a.pos[0]) * g, a.pos[1] + (b.pos[1] - a.pos[1]) * g, a.pos[2] + (b.pos[2] - a.pos[2]) * g] as V3,
    look: [a.look[0] + (b.look[0] - a.look[0]) * g, a.look[1] + (b.look[1] - a.look[1]) * g, a.look[2] + (b.look[2] - a.look[2]) * g] as V3,
    fov: a.fov + (b.fov - a.fov) * g,
  };
}, 1853, 77);
export const CAMS: { a: number; b: number; cam: (f: number) => { pos: V3; look: V3; fov: number } }[] = [
  { a: 0, b: 95, cam: S1_CAM },
  { a: 103, b: 259, cam: S2_CAM },
  { a: 266, b: 575, cam: toCamFn(S3_CAM, 266, 309) },
  { a: 583, b: 749, cam: S4_CAM },
  { a: 757, b: 956, cam: S5_CAM },
  { a: 960, b: 1198, cam: toCamFn(S6_CAM, 960, 238) },
  { a: 1205, b: 1464, cam: toCamFn(S7_CAM, 1205, 259) },
  { a: 1472, b: 1541, cam: toCamFn(S8_CAM, 1472, 69) },
  { a: 1542, b: 1664, cam: toCamFn(S9_CAM, 1542, 122) },
  { a: 1668, b: 1852, cam: toCamFn(S10_CAM, 1668, 184) },
  { a: 1853, b: 1930, cam: S11_CAM },
];
export const camAt = (f: number): { pos: V3; look: V3; fov: number } => {
  for (const c of CAMS) if (f >= c.a && f <= c.b) return c.cam(f);
  // di sela shot (gap 5-8 f): tahan kamera shot sebelumnya
  for (let i = CAMS.length - 1; i >= 0; i--) if (f > CAMS[i].b) return CAMS[i].cam(CAMS[i].b);
  return CAMS[0].cam(0);
};
export const keyEnd = (f: number): { pos: V3; look: V3; fov: number } => camAt(f);
export const SHAKES: Record<number, number> = { 9: UNLUCKILY_F };
export const ANGLE_PLAN: { shot: number; angle: string; move: string; curve: string; target: V3; start: V3; end: V3; fov: number; inFrame: string; carry: string; concept: string }[] = [
  { shot: 1, angle: "low", move: "close-up ditahan (slow push-in, tanpa reveal)", curve: "sineInOut, creep 10% sepanjang shot", target: [0, 1.05, -0.8], start: [-1.39, 1.6, 1.99], end: [-1.25, 1.6, 1.74], fov: 38, inFrame: "Raka close-up 65-70% sepanjang hook, wajah + kemeja khaki + pipet di tangan terbaca dalam 1 dtk, Mike di belakang", carry: "Raka + Mike tanpa kepala — hook besar jadi jangkar tiap shot berikut", concept: "Wajah dulu, ayam tanpa kepala kemudian: mereka memenggalnya untuk makan malam" },
  { shot: 2, angle: "high", move: "push-in pelan ke balok potong (Lloyd + kapak)", curve: "sineInOut", target: [1.5, 1.0, -0.5], start: [2.6, 2.2, 1.2], end: [2.2, 1.6, 0.8], fov: 42, inFrame: "Lloyd mengangkat kapak di atas balok potong; kapak turun; Mike berdiri tanpa kepala", carry: "Kapak + Mike (dari hook)", concept: "Kapak turun, ayam tetap berdiri: the axe missed" },
  { shot: 3, angle: "eye", move: "orbit 14° di halaman", curve: "sineInOut", target: [-0.1, 1.1, -0.7], start: [-0.45, 1.9, 2.18], end: [0.25, 1.9, 2.18], fov: 55, inFrame: "Raka + Tommy two-shot medium (duo 75% lebar frame), lumbung di tepi frame", carry: "Raka + Tommy (duo) + Mike mematuk", concept: "Dua kepala beradu di halaman: otak tanpa kepala?" },
  { shot: 4, angle: "eye", move: "makro pipet lalu pull-back wide halaman", curve: "sineInOut (makro) + sineInOut (pull-back)", target: [1.2, 0.5, 0.15], start: [2.1, 0.55, 0.9], end: [2.4, 2.2, 2.8], fov: 48, inFrame: "Makro: pipet kaca + tetes susu + leher Mike (wajah Lloyd di luar frame); pull-back: Lloyd + Mike + halaman", carry: "Pipet (prop kunci baru) + Mike", concept: "Makan lewat pipet: susu dan butir jagung langsung ke kerongkongan" },
  { shot: 5, angle: "high", move: "crane-down dari TENGGARA meja ilmuwan (tinggi → medium, ilmuwan + model otak + Mike di panggung)", curve: "ease dipercepat 1-(1-u)^1,6", target: [-9.0, 0.9, 1.4], start: [-4.0, 3.4, 2.8], end: [-5.0, 2.2, 2.4], fov: 52, inFrame: "Ilmuwan Utah memeriksa Mike di meja; model otak ayam; kerumunan sideshow", carry: "Model otak ayam (mekanisme) + Mike", concept: "Meja sideshow: ilmuwan menunjukkan batang otak yang selamat" },
  { shot: 6, angle: "eye", move: "push-in lambat di depan meja ilmuwan (medium → CU dua wajah)", curve: "sineInOut", target: [-8.8, 1.0, 1.0], start: [-8.8, 1.48, 6.0], end: [-8.8, 1.30, 3.9], fov: 52, inFrame: "Kedua wajah + tenda garis merah-putih + model otak di meja + kerumunan", carry: "Duo + tenda sideshow", concept: "Empat ribu lima ratus dolar sebulan — untuk ayam tanpa kepala?" },
  { shot: 7, angle: "eye", move: "push-in lambat di halaman (medium → CU Raka + majalah)", curve: "sineInOut", target: [0.5, 1.0, 0.6], start: [0.5, 1.48, 5.2], end: [0.5, 1.30, 3.5], fov: 52, inFrame: "Raka memegang majalah Life; papan Guinness; Mike gemuk 8 pon di halaman", carry: "Majalah + Mike", concept: "Mike jadi bintang: Life, Time, dan rekor dunia Guinness" },
  { shot: 8, angle: "eye", move: "pull-back pelan dari BARAT (medium → wide halaman)", curve: "sineInOut", target: [0, 1.0, -0.4], start: [-2.18, 1.87, 3.08], end: [-2.90, 2.16, 4.24], fov: 45, inFrame: "Duo di halaman hangat, Mike di antara mereka, cahaya golden hour", carry: "Duo + Mike (hangat)", concept: "Luckily: Mike mengalahkan semua ayam tanpa kepala dalam sejarah" },
  { shot: 9, angle: "eye", move: "push-in lambat dari TIMUR ke pintu motel (malam biru, three-quarter)", curve: "sineInOut", target: [9.0, 0.9, 0.6], start: [12.08, 1.51, 3.68], end: [10.96, 1.29, 2.56], fov: 46, inFrame: "Motel Phoenix MALAM BIRU; Mike tersedak di ambang pintu; Lloyd mencari spuit", carry: "Mike (carry dingin) + cahaya berubah", concept: "Unluckily: satu malam di Phoenix, spuitnya bermil-mil jauhnya" },
  { shot: 10, angle: "eye", move: "push-in lambat di halaman (medium → CU dua wajah)", curve: "sineInOut", target: [0, 1.0, -0.4], start: [0, 1.48, 4.2], end: [0, 1.30, 2.5], fov: 52, inFrame: "Kedua wajah + senyum Raka + bunting festival Fruita + Mike", carry: "Duo + bunting festival", concept: "Makan malam yang gagal jadi legenda: festival setiap Mei" },
  { shot: 11, angle: "high", move: "crane-up pelan di halaman menatap duo + kandang + REST DIAM f1900-1930", curve: "sineInOut, lalu NOL (rest)", target: [-0.6, 1.0, -1.0], start: [0.5, 2.5, 4.9], end: [0.5, 4.2, 4.9], fov: 44, inFrame: "Peternakan utuh + kandang + duo kecil + Mike berjalan menjauh", carry: "Halaman + festival — cerita selesai", concept: "Duo + Mike berjalan ke kandang — lalu kamera diam, cerita selesai" },
];
export const BEATS: Beat[] = [
  { id: 1, kind: "hook" }, { id: 2, kind: "establishing" }, { id: 3, kind: "emosi" },
  { id: 4, kind: "emosi" }, { id: 5, kind: "aksi" }, { id: 6, kind: "emosi" },
  { id: 7, kind: "aksi" }, { id: 8, kind: "emosi" }, { id: 9, kind: "emosi" },
  { id: 10, kind: "emosi" }, { id: 11, kind: "penutup" },
];
export const ANGLE_PLAN_AUTO = anglePlan(BEATS);
