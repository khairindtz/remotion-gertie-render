// What If Humans Invented Teleportation? — "WHAT IF HUMANS INVENTED TELEPORTATION?" (Video 118, True Toon Tales).
// ORIGINAL. 1080x1920, 30 fps, TOTAL 2000 frame (66,66 dtk — dari audio / segments.json, 14 segmen).
// Batas scene AKTUAL dari voice-en/segments.json:
//   S1 0.40-4.78 | S2 5.03-11.83 | S3 12.08-26.25 | S4 26.50-33.05
//   S5 33.30-44.55 | S6 44.80-51.47 | S7 51.72-66.66.
//   (S7a deadpan 51.72-54.67, S7b orbit 54.67-57.71, S7c callback 57.86-63.47, S7d CTA+fade 63.62-66.66.)
// Dialog windows (segments.json): RAKA S1 f12-143, S3-1 f362-554, S3-2
// f694-787, S5 f1274-1336, S7c f1828-1904; TOMMY S3 f558-689, S5 f1180-1270,
// S7c f1735-1823. Lip-sync 4,2 Hz untuk SEMUA dialog. ILMUWAN tidak bicara.
// DUO WAJIB (Kondo 7 Des ~22:22 WIB): TOMMY + RAKA berdua di setiap video.
// RAKA = pemeran utama (fisikawan kuantum, kamera mengikutinya); TOMMY =
// host channel (fedora khaki + jaket olive, meragukan). Nama keduanya
// diucapkan (Raka: "Tommy" S3/S5/S7; Tommy: "Raka" S3). DEBAT 3 ronde: S3, S5, S7c.
// KOSTUM CERITA (SHOT_SPEC.md): RAKA = jas lab putih di atas jas navy +
// dasi burgundy + kacamata pengaman di dahi. TOMMY = fedora khaki + jaket
// olive + kemeja krem + dasi cokelat (kanon v3). ILMUWAN = jas cokelat +
// kacamata bulat (Innsbruck 1997), TIDAK bicara.
// ILMUWAN + TEKNISI LATAR = 6-10 orang di lab/koridor/server, SEMUA stickman 2.98D.
// KARAKTER 2.98D TETAP (Kondo 8 Des ~02:40 WIB): kartu 2D di dunia 3D,
// kartu 600x1000, sol y=975, tinggi ±2,25 m, billboard yaw-only, contact
// blob, idle (napas/kedip/lip-sync), kaki menapak saat jalan.
// DUNIA: lab optik kuantum (meja optik hitam + laser merah + komponen optik)
// + ruang optik kedua (pedestal teleportasi A/B) + ruang server (rak hitam +
// lampu hijau) + koridor lab + orbit (Bumi + satelit Micius).
// KONSEP KAMERA (SHOT_SPEC.md): satu kamera terus mengikuti satu bola foton
// bercahaya — dari tangan Raka, melintasi meja optik, naik 1.400 km ke
// satelit Micius, lalu jatuh kembali jadi cahaya kecil di tangan Raka.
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
export const TOTAL = 2000; // 66,66 dtk x 30 fps (66,66*30 = 1999,8 -> 2000)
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
    name: "Raka (pemeran utama)", body: "#f4f6f8", legs: "#23272e", shoes: "#14100f",
    skin: "#FFE0BD", hat: "quiff", hatColor: "#241a12", hair: "#241a12",
    brow: "#241a12", browThick: 0.04, buttons: "#7a1f2b", pocket: "#f7f5ef", scale: 0.97,
  },
  tommy: {
    name: "Tommy (host channel)", body: "#9c8a58", legs: "#4a4238", shoes: "#3B2F2F",
    skin: "#FFE0BD", hat: "fedora", hatColor: "#6B6046",
    brow: "#17121a", browThick: 0.04, buttons: "#B08D3E", pocket: "#f2e8d5", scale: 1.0,
  },
  schauss: {
    name: "Ilmuwan Innsbruck 1997", body: "#6a4a2f", legs: "#3a3630", shoes: "#4a2f22",
    skin: "#f2c69c", hat: "hair", hatColor: "#3a2a1a", hair: "#3a2a1a",
    brow: "#3a2a1a", browThick: 0.04, buttons: "#6a4a2a", pocket: "#f7f2e8", scale: 1.0,
  },
  warga: {
    name: "Ilmuwan latar", body: "#f4f6f8", legs: "#3a3f46", shoes: "#14100f",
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
/** cast per shot (SHOT_SPEC.md + DUO WAJIB) — slot otomatis bila pos tidak diisi. */
export const CAST: Record<number, CastMember[]> = {
  1: [{ who: "raka", action: "point", pos: [0, 0, -1.0], rotY: 0 }],
  2: [
    { who: "schauss", action: "point", pos: [-8.4, 0, -0.8], rotY: 0 },
    { who: "raka", action: "idle", pos: [-7.2, 0, 0.2], rotY: 0.3 },
  ],
  3: [
    // FIX v3: duo digeser ke kiri 0,25 m (Raka 0,45->0,2, Tommy -0,65->-0,85)
    // supaya bola foton di tangan Raka tidak terpotong tepi kanan frame S3.
    { who: "raka", action: "point", pos: [0.2, 0, -0.7], rotY: -0.3 },
    { who: "tommy", action: "cross", pos: [-0.85, 0, -0.7], rotY: 0.3 },
  ],
  4: [
    // Raka BERJALAN di depan meja optik (z -1,0; meja di z -1,7) menunjuk
    // dua bola foton kembar yang melayang di sampingnya; kaki menapak: fase
    // langkah di cast.ts dihitung dari JARAK tempuh.
    { who: "raka", action: "paint", pos: [-1.2, 0, -1.0], rotY: 0 },
  ],
  5: [
    { who: "schauss", action: "idle", pos: [-8.4, 0, -0.8], rotY: 0 },
    { who: "raka", action: "point", pos: [-7.4, 0, 0.2], rotY: 0.3 },
    // FIX v3: Tommy (-7,9,-0,9) -> (-7,7,-0,4) — v2 Tommy menumpuk Schauss
    // (satu di belakang yang lain dari sudut kamera S5).
    { who: "tommy", action: "shock", pos: [-7.7, 0, -0.4], rotY: -0.3 },
  ],
  6: [
    { who: "raka", action: "idle", pos: [5.6, 0, -0.5], rotY: 0 },
    { who: "tommy", action: "idle", pos: [6.4, 0, -0.5], rotY: 0 },
  ],
  7: [
    // FIX v3: duo digeser ke kiri (Raka 0,55->0,3, Tommy -0,55->-0,8),
    // sama seperti S3/S7c (bola foton tetap di frame).
    { who: "raka", action: "idle", pos: [0.3, 0, -0.7], rotY: 0 },
    { who: "tommy", action: "idle", pos: [-0.8, 0, -0.7], rotY: 0 },
  ],
  8: [
    // S7b orbit: TIDAK ada orang — hanya satelit Micius + Bumi.
    // Duo "di dalam lab" (keys menahan posisi S7a) dan kembali di S7c.
  ],
  9: [
    // FIX v3: duo digeser ke kiri (Raka 0,6->0,35, Tommy -0,6->-0,85).
    { who: "raka", action: "grin", pos: [0.35, 0, -0.7], rotY: 0 },
    { who: "tommy", action: "grin", pos: [-0.85, 0, -0.7], rotY: 0 },
  ],
  10: [
    // FIX v3: duo mulai DI PINTU LAB (z 2,0, dari 3,6) — v2 terlalu dekat
    // kamera (1,6 m, kepala terpotong tepi frame).
    { who: "raka", action: "idle", pos: [1.0, 0, 2.0], rotY: 0 },
    { who: "tommy", action: "idle", pos: [0.0, 0, 2.0], rotY: 0 },
  ],
};
/** cast shot ini, sudah divalidasi ke registri (throw bila id tidak dikenal). */
export const castFor = (id: number): (CastMember & { pos: V3; rotY: number })[] =>
  (CAST[id] ?? []).map((m, i) => {
    charDef(m.who);
    const slot = SLOTS[i % SLOTS.length];
    return { ...m, pos: m.pos ?? slot.pos, rotY: m.rotY ?? slot.rotY };
  });

// ---------------- world layout (metres; lantai y=0) ----------------
// Lab utama pusat (0,0,0): x -2,6..2,6, z -2,4..2,4, tinggi 3,0.
// Ruang optik 2 pusat (-8,0,0): x -10..-6, z -2,4..2,4.
// Ruang server pusat (6,0,0): x 3,4..8,6, z -2,4..2,4, tinggi 4,5.
// Koridor lab: x -10..10, z 2,4..5,5, langit-langit atrium 7 m.
// Orbit: Bumi pusat (40,-28,-95) r 25; Micius di (40,6,-55).
export const LAB: { x: [number, number]; z: [number, number]; h: number } = { x: [-2.6, 2.6], z: [-2.4, 2.4], h: 3.0 };
export const OPTICS: { x: [number, number]; z: [number, number]; h: number } = { x: [-10, -6], z: [-2.4, 2.4], h: 3.0 };
export const SERVER: { x: [number, number]; z: [number, number]; h: number } = { x: [3.4, 8.6], z: [-2.4, 2.4], h: 4.5 };
export const CORRIDOR: { x: [number, number]; z: [number, number]; h: number } = { x: [-10, 10], z: [2.4, 5.5], h: 7 };
export const ORBIT: { micius: V3; earth: V3; earthR: number } = { micius: [40, 6, -55], earth: [40, -28, -95], earthR: 25 };
export const PHOTON_HEX = "#bfe4ff";
export const TABLE_POS: [number, number] = [0, -1.7];
export const TABLE2_POS: [number, number] = [-8, -1.7];
export const PEDESTAL_A: V3 = [-8.6, 0, -1.0];
export const PEDESTAL_B: V3 = [-7.0, 0, -1.0];
// compat names (world.ts/cast.ts pola pabrik)
export const CAMP: [number, number] = [0, -0.7];
export const GATE_X = 2.6; export const FLAG_X = 6; export const FLAG_Z = 2.4;
export const SIGN_X = 0; export const ARSENAL_X = 6;

// ---------------- story beats (frames at 30 fps, from segments.json) ----------------
export const RAKA_S1_W = 12;      // S1 hook "Teleportation is real..." mulai (0,40 dtk)
export const RAKA_S1_END = 143;   // S1 selesai (4,78 dtk)
export const RAKA_S3A_W = 362;    // S3 Raka-1 "One photon, Tommy..." mulai
export const RAKA_S3A_END = 554;
export const TOMMY_S3_W = 558;    // S3 Tommy "Fourteen hundred kilometers?..." mulai
export const TOMMY_S3_END = 689;
export const RAKA_S3B_W = 694;    // S3 Raka-2 "Not lunch, Tommy..." mulai
export const RAKA_S3B_END = 787;
export const TOMMY_S5_W = 1180;   // S5 Tommy "So the machine kills me here..." mulai
export const TOMMY_S5_END = 1270;
export const RAKA_S5_W = 1274;    // S5 Raka "Exactly, Tommy..." mulai
export const RAKA_S5_END = 1336;
export const TOMMY_S7_W = 1735;   // S7c Tommy "So teleportation is real..." mulai
export const TOMMY_S7_END = 1823;
export const RAKA_S7_W = 1828;    // S7c Raka "Real for light, Tommy." mulai
export const RAKA_S7_END = 1904;
export const UNLUCKILY_F = 1626;  // kata "Unluckily" (54,19 dtk) — flip + record scratch 53,79 dtk
export const LUCKILY_F = 1553;    // kata "Luckily" (51,77 dtk)
export const MUSIC_STOP = 1552;   // musik berhenti total (51,72 dtk) — deadpan S7
export const VANISH_F = 1024;     // kata "destroyed" (34,15 dtk) — foton hilang di pedestal A
export const APPEAR_F = 1099;     // kata "move" (36,63 dtk) — foton muncul di pedestal B
export const CTA_W = 1908;        // "Subscribe," mulai (63,62 dtk)
export const SUBSCRIBE = 1908;
export const SHARE_LAST = 2000;   // kata terakhir "price." (66,66 dtk)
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
/** Tidak ada kilat di video ini — flash selalu 0 (interior lab + orbit). */
export const flashAt = (_f: number): number => 0;
export const flashU = flashAt;
export const fogAt = (_f: number): number => 0;
export const gateOpenAt = (_f: number): number => 0;
export const flagDropAt = (_f: number): number => 0;
export const rainAt = (_f: number): number => 0; // interior — tidak ada hujan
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
export const schaussTalking = (_f: number): boolean => false; // ILMUWAN TIDAK bicara
export const franklinTalking = schaussTalking;
export const kaptenTalking = (_f: number): boolean => false;
/** plain fade-out (S7d tail f1968-2000). */
export const fadeAt = (f: number): number => {
  if (f < 1968) return 0;
  if (f >= TOTAL) return 1;
  return smooth((f - 1968) / 32);
};
export const scanAt = (_f: number): number => 0;
export const scanOn = (_f: number): boolean => false;
/** Foton di pedestal A: 1 sebelum VANISH_F, menyusut 0 selama 12 f setelahnya. */
export const vanishAt = (f: number): number => {
  if (f < VANISH_F) return 0;
  if (f >= VANISH_F + 12) return 1;
  return smooth((f - VANISH_F) / 12);
};
/** Foton di pedestal B: 0 sebelum APPEAR_F, membesar 1 selama 12 f setelahnya. */
export const appearAt = (f: number): number => {
  if (f < APPEAR_F) return 0;
  if (f >= APPEAR_F + 12) return 1;
  return smooth((f - APPEAR_F) / 12);
};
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
/** Kemajuan pengecatan — tidak ada di video ini (compat stub). */
export const paintAt = (_f: number): number => 0;
export const waveHeightAt = (_f: number): number => 0;
export const crestAt = (_f: number) => ({ h: 0, x: 0 });
export const troughAt = (_f: number) => ({ d: 0, x: 0 });
export const waveMeetAt = (_f: number): number => 0;
export const oceanPhaseAt = (f: number): number => f / FPS;
export const DUCK_N = 0; export const GULL_N = 0;
export const CROWD_N = 10; export const DECK_CREW_N = 10; export const PIER_CREW_N = 5;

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
/** RAKA: S1 hook di lab | S2 di ruang optik (subjek) | S3 debat |
 *  S4 BERJALAN di depan meja optik (z -1,0, x -1,2 -> 1,2, 2,4 m / 196 f
 *  = 0,37 m/s — jalan pelan sambil menunjuk bola foton kembar yang melayang
 *  di sampingnya; kaki menapak: fase langkah di cast.ts dihitung dari JARAK
 *  tempuh) | S5 demo pedestal di ruang optik | S6 di ruang server |
 *  S7a/c duo di lab | S7b/d di koridor.
 *  FIX v2 (still gate run 48540251342): jalan S4 LINEAR (bukan smoothstep) —
 *  smoothstep membuat Raka melambat sampai berhenti di akhir S4 dan
 *  freezedetect menemukan beku 0,53 dtk (f974-990). */
const RAKA_KEYS: Key[] = [
  { f: 0, p: [0, 0, -1.0] }, { f: 143, p: [0, 0, -1.0] },
  { f: 151, p: [-7.2, 0, 0.2] }, { f: 355, p: [-7.2, 0, 0.2] },
  { f: 362, p: [0.2, 0, -0.7] }, { f: 787, p: [0.2, 0, -0.7] },
  { f: 795, p: [-1.2, 0, -1.0] }, { f: 991, p: [1.2, 0, -1.0] },
  { f: 998, p: [-7.4, 0, 0.2] }, { f: 1336, p: [-7.4, 0, 0.2] },
  { f: 1343, p: [5.6, 0, -0.5] }, { f: 1544, p: [5.6, 0, -0.5] },
  { f: 1551, p: [0.3, 0, -0.7] }, { f: 1731, p: [0.3, 0, -0.7] },
  { f: 1735, p: [0.35, 0, -0.7] }, { f: 1904, p: [0.35, 0, -0.7] },
  { f: 1908, p: [1.0, 0, 2.0] }, { f: 2000, p: [1.0, 0, 0.5] },
];
export const rakaAt = (f: number): V3 => {
  // Jalan S4 LINEAR: kecepatan konstan 2,4 m / 196 f (tanpa ease-in/out).
  if (f >= 795 && f <= 991) {
    const u = (f - 795) / (991 - 795);
    return [-1.2 + 2.4 * u, 0, -1.0];
  }
  return lerpKeys(RAKA_KEYS)(f);
};
const TOMMY_KEYS: Key[] = [
  { f: 0, p: [1.6, 0, 1.0] },
  { f: 151, p: [-8.2, 0, 0.6] }, { f: 355, p: [-8.2, 0, 0.6] },
  { f: 362, p: [-0.85, 0, -0.7] }, { f: 787, p: [-0.85, 0, -0.7] },
  { f: 795, p: [1.6, 0, 1.0] }, { f: 991, p: [1.6, 0, 1.0] },
  { f: 998, p: [-7.7, 0, -0.4] }, { f: 1336, p: [-7.7, 0, -0.4] },
  { f: 1343, p: [6.4, 0, -0.5] }, { f: 1544, p: [6.4, 0, -0.5] },
  { f: 1551, p: [-0.8, 0, -0.7] }, { f: 1731, p: [-0.8, 0, -0.7] },
  { f: 1735, p: [-0.85, 0, -0.7] }, { f: 1904, p: [-0.85, 0, -0.7] },
  { f: 1908, p: [0.0, 0, 2.0] }, { f: 2000, p: [0.0, 0, 0.5] },
];
export const tommyAt = (f: number): V3 => lerpKeys(TOMMY_KEYS)(f);
const SCHAUSS_KEYS: Key[] = [
  { f: 0, p: [-8.4, 0, -0.8] },
  { f: 355, p: [-8.4, 0, -0.8] },
  { f: 998, p: [-8.4, 0, -0.8] }, { f: 1336, p: [-8.4, 0, -0.8] },
  { f: 2000, p: [-8.4, 0, -0.8] },
];
export const schaussAt = (f: number): V3 => lerpKeys(SCHAUSS_KEYS)(f);
export const franklinAt = schaussAt;
export const kaptenAt = (_f: number): V3 => [1.6, 0, 1.0];
export const walkXAt = (f: number): number => rakaAt(f)[0];

// ---------------- expressions per shot ----------------
export const rakaExpr = (f: number): string =>
  // S1 HOOK: "neutral" (mata dot TERBUKA, deadpan ala soldier Drive —
  // pelajaran Drain gate g0: "grin" = mata "happy" tertutup permanen).
  f < 143 ? "neutral" : f < 355 ? "stern" : f < 787 ? "stern" : f < 991 ? "neutral"
  : f < 1336 ? "stern" : f < 1544 ? "neutral" : f < 1731 ? "neutral"
  : f < 1904 ? "grin" : "neutral";
export const tommyExpr = (f: number): string =>
  f < 355 ? "neutral" : f < 787 ? "stern" : f < 991 ? "neutral"
  : f < 1180 ? "stern" : f < 1270 ? "shock" : f < 1336 ? "shock" : f < 1544 ? "stern"
  : f < 1731 ? "neutral" : f < 1904 ? "grin" : "neutral";
export const schaussExpr = (f: number): string => "neutral";
export const franklinExpr = schaussExpr;
export const kaptenExpr = (f: number): string => "stern";

// ---------------- props: bola foton / pedestal / benang cahaya ----------------
export type OrbState = { visible: boolean; scale: number };
/** Bola foton di TANGAN Raka: S1 hook + S3 debat (dipegang saat bicara).
 *  S4: dua bola di atas meja optik (lihat twinOrbAt). */
export const photonOrbAt = (f: number): OrbState => ({
  visible: (f >= 0 && f < 143) || (f >= 362 && f < 787),
  scale: 1,
});
export const oilCanAt = photonOrbAt;
/** Dua bola foton kembar (S4) + benang cahaya di antara keduanya.
 *  FIX v2: bola melayang di samping Raka dan ikut berjalan bersamanya
 *  (posisi per frame di world.ts) — v1 diam di atas meja, di luar frame
 *  saat Raka berjalan menjauh. */
export const twinOrbAt = (f: number): { visible: boolean } => ({ visible: f >= 795 && f < 991 });
/** Foton pedestal A (hilang saat "destroyed") + pedestal B (muncul saat "move"). */
export const pedestalOrbAt = (f: number): { a: number; b: number } => ({
  a: 1 - vanishAt(f), b: appearAt(f),
});
export const spoonAt = (_f: number): { visible: boolean; pouring: boolean } => ({ visible: false, pouring: false });
export const pondSheenAt = (_f: number): number => 0;
export const pourSheenAt = (_f: number): number => 0;
export const macroSheenAt = (_f: number): number => 0;
export const calmSheenAt = (_f: number): number => 0;
// compat (pola Drain: itemAt)
export const shoeAt = (_f: number) => ({ visible: false, x: 0, y: 0, z: 0, rot: 0 });
export const ballAt = shoeAt;
export const kiteAt = shoeAt;
export const bannerAt = (_f: number) => ({ visible: false, y: -0.5, sway: 0 });

// ---------------- crowd (ilmuwan + teknisi di lab/koridor/server) ----------------
export const crowdPos = (i: number): [number, number] => {
  const xs = [-6, -4, -2, 4, 6, 8];
  const zs = [3.2, 4.6, 3.4, 4.4, 3.2, 4.6];
  return [xs[i % xs.length], zs[i % zs.length]];
};
export const porchPos = (i: number): [number, number] => crowdPos(i);
/** Ilmuwan + teknisi latar di KORIDOR LAB (z 3,2..4,6) — jauh dari
 *  jalur jalan duo S7d (x 0..1,2, z 3,6..4,4) dan garis pandang S3. */
export const DECK_CREW: [number, number][] = [
  [-6, 3.4], [-4, 4.6], [-2.5, 3.2], [4, 4.6], [6.5, 3.2], [8, 4.4],
  [-8, 4.4], [5.5, 4.6], [-1.5, 4.6], [9.5, 3.4],
];
export const PIER_CREW: [number, number][] = [
  [-6, 3.4], [-4, 4.6], [4, 4.6], [6.5, 3.2], [8, 4.4],
];
export const CROWD: [number, number][] = DECK_CREW;
/** Ilmuwan di meja lab + teknisi di ruang server (di dalam ruangan).
 *  FIX v3: (4,6,-1,2) -> (3,8,0,5) — v2 anggota kru itu muncul setengah
 *  badan di tepi kiri frame S6. */
export const CELL_CREW: [number, number][] = [
  [-1.8, -1.5], [1.9, 0.8], [3.8, 0.5], [7.6, 0.5],
];

// ---------------- camera shake / rest ----------------
/** Camera shake: 0 kecuali saat "Unluckily" (f1626) — guncang kecil lalu
 *  decay 14 f (efek berbalik). */
export const shakeAt = (f: number): number => {
  const d = f - UNLUCKILY_F;
  if (d < 0 || d > 14) return 0;
  return (1 - d / 14) * 0.5;
};
/** Onetake float envelope: 1 normal, smoothstep ke 0 dalam 12 f sebelum rest,
 *  0 selama rest (kamera DIAM TOTAL f1968-2000). */
export const floatEnv = (f: number): number => {
  if (f >= REST.a) return 0;
  if (f >= REST.a - 12) {
    const u = (f - (REST.a - 12)) / 12;
    return 1 - (u * u * (3 - 2 * u));
  }
  return 1;
};
/** Rest benar (Onetake): S7d kamera DIAM TOTAL f1968-2000 (32 f, ~1 dtk),
 *  crane selesai f1956, lalu hold diam. */
export const REST = { a: 1968, b: 2000 };

// ---------------- SHOTS ----------------
export type ShotDef = {
  n: number; a: number; b: number; light: "day" | "calm" | "silver";
  crowd?: "hook" | "ship" | "debate" | "pond" | "pour" | "macro" | "calm" | "lifeboat" | "callback" | "cta";
  onetake?: { carry: string; inFrame: string; concept: string };
  sunDiscAz?: number; sunDiscEl?: number;
};
export const SHOTS: ShotDef[] = [
  { n: 1, a: 0, b: 143, light: "calm", crowd: "hook",
    onetake: { carry: "Raka + bola foton — hook besar jadi jangkar tiap shot berikut",
      inFrame: "Raka close-up 65%, wajah besar + jas lab putih + bola foton bercahaya + laser merah di belakang",
      concept: "Wajah dulu, foton kemudian: teleportasi itu nyata" } },
  { n: 2, a: 151, b: 355, light: "day", crowd: "ship",
    onetake: { carry: "Bola foton (memenuhi frame → jadi cahaya S3)",
      inFrame: "Ilmuwan di meja optik + sinar laser merah + kristal + bola foton",
      concept: "Dari satu foton 1997: cahaya kecil yang dipindahkan" } },
  { n: 3, a: 362, b: 787, light: "calm", crowd: "debate",
    onetake: { carry: "Raka + Tommy (duo) + bola foton",
      inFrame: "Raka vs Tommy berhadapan, bola foton di tangan Raka, ilmuwan latar di meja",
      concept: "Dua kepala beradu di lab: 1.400 km lawan makan siang?" } },
  { n: 4, a: 795, b: 991, light: "calm", crowd: "pour",
    onetake: { carry: "Benang cahaya + dua bola foton kembar",
      inFrame: "Dua bola foton + benang cahaya + tangan Raka menunjuk + meja optik",
      concept: "Kembar terjalin: ukur satu di sini, kembarannya berubah di sana" } },
  { n: 5, a: 998, b: 1336, light: "day", crowd: "macro",
    onetake: { carry: "Bola foton (pedestal A → pedestal B)",
      inFrame: "Pedestal A + B + foton hilang-muncul + wajah Tommy kaget",
      concept: "Asli dihancurkan, salinan dibangun: cut-and-paste, bukan copy" } },
  { n: 6, a: 1343, b: 1544, light: "calm", crowd: "macro",
    onetake: { carry: "Duo (kecil di bawah) + rak server",
      inFrame: "Duo kecil menatap ke atas + dinding rak server + layar 10^28",
      concept: "Crane naik: data manusia setinggi gedung server" } },
  { n: 7, a: 1551, b: 1640, light: "calm", crowd: "calm",
    onetake: { carry: "Duo + lab",
      inFrame: "Duo + meja optik + laser, cahaya hangat → dingin saat Unluckily",
      concept: "Luckily / Unluckily: foton tak keberatan dihancurkan — kamu?" } },
  { n: 8, a: 1640, b: 1731, light: "silver", crowd: "lifeboat",
    onetake: { carry: "Satelit Micius + sinar laser dari Tibet",
      inFrame: "Micius utuh + Bumi melengkung + sinar laser naik",
      concept: "1.400 km ke orbit: foton naik, manusia tinggal" } },
  { n: 9, a: 1735, b: 1904, light: "calm", crowd: "callback",
    onetake: { carry: "Duo (wajah) — debat penutup cahaya vs jalan kaki",
      inFrame: "Kedua wajah + senyum Raka",
      concept: "Nyata untuk cahaya, jalan kaki tetap menang untukmu" } },
  { n: 10, a: 1908, b: 2000, light: "calm", crowd: "cta",
    onetake: { carry: "Koridor lab + duo berjalan menjauh, lalu diam",
      inFrame: "Koridor utuh + pintu lab + duo kecil berjalan menjauh",
      concept: "Duo berjalan menjauh di koridor — lalu kamera diam, cerita selesai" } },
];
export const XFADE: Record<number, number> = {};
export const shotAt = (f: number): number => {
  for (let i = SHOTS.length - 1; i >= 0; i--) if (f >= SHOTS[i].a) return SHOTS[i].n;
  return 1;
};
/** Cahaya per frame: ruang optik terang ("day"), orbit dingin ("silver"),
 *  lab hangat-gelap ("calm"). */
export const lightAt = (f: number): "day" | "calm" | "silver" => {
  if ((f >= 151 && f < 355) || (f >= 998 && f < 1336)) return "day";
  if (f >= 1640 && f < 1731) return "silver";
  return "calm";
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
export const CAMERA_CONCEPT = "Satu kamera terus mengikuti satu bola foton bercahaya — dari tangan Raka, melintasi meja optik, naik 1.400 km ke satelit Micius, lalu jatuh kembali jadi cahaya kecil di tangan Raka.";

// ---------------- camera (Onetake: satu kamera terus per scene, carry tiap batas) ----------------
// Kurva (t80): follow sineInOut, whip expoInOut, snap expoOut (t80 0,23),
// settle spring. Chase 0,1 dtk (lookAhead 0,1 di tracking). Satu rest
// benar f1968-2000. Variasi panjang shot: terpendek S7a 89 f, terpanjang
// S3 425 f.
/** S1 HOOK — CU sepanjang shot: Raka di (0,0,-1,0), kamera di KORIDOR
 *  (dist 4,2, az -25°) menatap lewat bukaan depan lab (x -2,3..2,3),
 *  fov 38, creep 10%. Raka ~2,1 m / tinggi frame ~2,9 m = ~73% (gate hook
 *  60-70%: meja optik foreground memotong kaki → porsi terbaca ~65-70%).
 *  Dist 3,3 (draf awal) membuat Raka ~91% frame — kepala nyaris terpotong. */
export const S1_CU = lowAngle([0, 0, -1.0], 4.2, 1.6, { azDeg: -25, lookY: 1.05, fov: 38, creep: 0.10 });
// S2: crane turun dari atas ruang optik ke medium ilmuwan + bola foton.
export const S2_HIGH = { pos: [-6.1, 3.0, 2.4] as V3, look: [-7.9, 1.1, -0.3] as V3, fov: 50 };
export const S2_LOW = { pos: [-6.1, 2.0, 1.9] as V3, look: [-7.85, 1.1, -0.3] as V3, fov: 52 };
// S3: orbit two-shot debat, radius 2,9, busur 14° (az -7 -> +7) — kamera
// tetap di depan bukaan lab (x ±0,6 di z 2,4), dinding tidak melintasi wajah.
// FIX v3: target (-0,1 -> -0,3) mengikuti duo yang digeser ke kiri.
export const S3_CAM = orbit3d([-0.3, 0, -0.7], 2.9, 1.9, 14, 10.6, { startAzDeg: -7, lookY: 1.1, fov: 55 });
// S4: tracking mengikuti Raka berjalan di depan meja optik
// (x -1,2 -> 1,2, z -1,0, 0,37 m/s; kamera di z ~1,7, di selatan Raka).
// FIX v2: target = posisi Raka PERSIS (tanpa +0,35 look-ahead) supaya kedua
// bola kembar (rak.x ± 0,3) tetap di frame selama jalan.
// FIX v3 (still gate run 48546112141): dur 8,1 -> 6,53 — dur adalah DETIK
// target (196 frame / 30 fps); 8,1 membuat target berjalan 1,24x lebih
// cepat dari Raka: kamera meninggalkan Raka di f959 dan menatap ruang
// optik kosong sampai akhir S4 (freezedetect beku 0,8 dtk f972-996).
export const S4_TRACK = pushIn3d(
  (t: number) => { const p = rakaAt(795 + t * FPS); return [p[0], 0, p[2]] as V3; },
  2.8, 2.5, 6.53, { azDeg: 0, elevDeg: 12, lookY: 1.45, fov: 52 },
);
// S5: push-in + tilt down ke pedestal A/B + foton hilang-muncul.
// FIX v2: pedestal di z -1,0 (dari -0,5) — tatap titik tengah pedestal.
// FIX v3: kamera direndahkan (y 2,8->2,2 / 2,0->1,7) + tatap y 1,1->0,9 —
// v2 framing berat-bawah (subjek di 40% bawah, 60% atas dinding kosong).
export const S5_HIGH = { pos: [-6.0, 2.2, 3.0] as V3, look: [-7.8, 0.9, -1.0] as V3, fov: 48 };
export const S5_LOW = { pos: [-6.0, 1.7, 2.7] as V3, look: [-7.8, 0.9, -1.0] as V3, fov: 48 };
// S6: crane naik di ruang server (low → high, duo kecil → rak menjulang).
// FIX v2 (still gate run 48540251342): kamera ditarik ke koridor (z 3,4,
// dari 2,6) + crane lebih rendah (y maks 2,8, dari 3,6) + tatap duo di
// z -0,5 — v1: duo hanya puncak kepala di tepi bawah frame, layar 10^28
// di atas frame.
export const S6_LOW = { pos: [6.0, 1.6, 3.4] as V3, look: [6.0, 1.2, -0.5] as V3, fov: 46 };
export const S6_HIGH = { pos: [6.0, 2.8, 3.4] as V3, look: [6.0, 1.2, -0.5] as V3, fov: 46 };
// S7a: pull-back pelan medium -> wide lab.
// dist maks 6,0 m supaya kamera tetap di koridor (z <= 5,08 < dinding 5,5).
// FIX v3: target (-0,25, 0, -0,7) mengikuti duo yang digeser ke kiri.
export const S7A_CAM = pushIn3d([-0.25, 0, -0.7], 4.2, 6.0, 5.23, { azDeg: 4, elevDeg: 12, lookY: 1.0, fov: 45 });
// S7b: dolly orbit — mendekat ke Micius, Bumi melengkung di bawah.
export const S7B_START = { pos: [40, 6.5, -38] as V3, look: [40, 6, -55] as V3, fov: 44 };
export const S7B_END = { pos: [40, 8, -44] as V3, look: [40, 5, -60] as V3, fov: 44 };
// S7c: push-in lambat medium -> CU dua wajah.
// FIX v3: target (-0,25, 0, -0,7) mengikuti duo yang digeser ke kiri.
export const S7C_CAM = pushIn3d([-0.25, 0, -0.7], 4.6, 2.9, 3.83, { azDeg: 0, elevDeg: 6, lookY: 1.0, fov: 52 });
// S7d: crane naik pelan di koridor menatap duo + pintu lab + REST
// DIAM f1968-2000. Bukan craneUp(dist) — koridor hanya sedalam 3,1 m.
// FIX v2 (still gate run 48540251342): v1 kamera naik vertikal di (2,5, z 4,9)
// sampai y 5,0 tepat DI ATAS duo (sudut 80° ke bawah — top-down aneh, kepala
// jadi oval raksasa). v2: kamera di ujung selatan koridor (0,5, y 2,2->3,4,
// z 5,2) menatap pintu lab (0,5, 1,0, 2,6) — duo berjalan MENJAUH dari
// kamera masuk ke lab (z 3,6 -> 2,6), terlihat utuh dari belakang.
// FIX v3 (still gate run 48546112141): v2 duo masih terlalu dekat (1,6 m)
// dan terlalu besar (kepala terpotong tepi frame). v3: duo mulai DI PINTU
// LAB (z 2,0) dan berjalan masuk ke lab (z 0,5); crane direndahkan
// (y maks 3,4 -> 3,0), tatap pintu lab (0,5, 1,0, 2,2).
export const S7D_TOP = { pos: [0.5, 2.2, 5.2] as V3, look: [0.5, 1.0, 2.6] as V3, fov: 44 };
export const S7D_HIGH = { pos: [0.5, 3.0, 5.2] as V3, look: [0.5, 1.0, 2.2] as V3, fov: 44 };

export const S1_CAM = toCamFn((u: number) => {
  return S1_CU(u);
}, 0, 143);
export const S2_CAM = toCamFn((u: number) => {
  const g = 1 - Math.pow(1 - u, 1.6);
  const a = S2_HIGH, b = S2_LOW;
  return {
    pos: [a.pos[0] + (b.pos[0] - a.pos[0]) * g, a.pos[1] + (b.pos[1] - a.pos[1]) * g, a.pos[2] + (b.pos[2] - a.pos[2]) * g] as V3,
    look: [a.look[0] + (b.look[0] - a.look[0]) * g, a.look[1] + (b.look[1] - a.look[1]) * g, a.look[2] + (b.look[2] - a.look[2]) * g] as V3,
    fov: a.fov + (b.fov - a.fov) * g,
  };
}, 151, 204);
export const S4_CAM = toCamFn((u: number) => S4_TRACK(u), 795, 196);
export const S5_CAM = toCamFn((u: number) => {
  const g = smooth(u);
  const a = S5_HIGH, b = S5_LOW;
  return {
    pos: [a.pos[0] + (b.pos[0] - a.pos[0]) * g, a.pos[1] + (b.pos[1] - a.pos[1]) * g, a.pos[2] + (b.pos[2] - a.pos[2]) * g] as V3,
    look: [a.look[0] + (b.look[0] - a.look[0]) * g, a.look[1] + (b.look[1] - a.look[1]) * g, a.look[2] + (b.look[2] - a.look[2]) * g] as V3,
    fov: a.fov + (b.fov - a.fov) * g,
  };
}, 998, 338);
export const S6_CAM = toCamFn((u: number) => {
  const g = smooth(u);
  const a = S6_LOW, b = S6_HIGH;
  return {
    pos: [a.pos[0] + (b.pos[0] - a.pos[0]) * g, a.pos[1] + (b.pos[1] - a.pos[1]) * g, a.pos[2] + (b.pos[2] - a.pos[2]) * g] as V3,
    look: [a.look[0] + (b.look[0] - a.look[0]) * g, a.look[1] + (b.look[1] - a.look[1]) * g, a.look[2] + (b.look[2] - a.look[2]) * g] as V3,
    fov: a.fov + (b.fov - a.fov) * g,
  };
}, 1343, 201);
export const S7B_CAM = toCamFn((u: number) => {
  const g = smooth(u);
  const a = S7B_START, b = S7B_END;
  return {
    pos: [a.pos[0] + (b.pos[0] - a.pos[0]) * g, a.pos[1] + (b.pos[1] - a.pos[1]) * g, a.pos[2] + (b.pos[2] - a.pos[2]) * g] as V3,
    look: [a.look[0] + (b.look[0] - a.look[0]) * g, a.look[1] + (b.look[1] - a.look[1]) * g, a.look[2] + (b.look[2] - a.look[2]) * g] as V3,
    fov: a.fov + (b.fov - a.fov) * g,
  };
}, 1640, 91);
export const S7D_CAM = toCamFn((u: number) => {
  const g = smooth(Math.min(1, (u * 92) / 44));
  const a = S7D_TOP, b = S7D_HIGH;
  return {
    pos: [a.pos[0] + (b.pos[0] - a.pos[0]) * g, a.pos[1] + (b.pos[1] - a.pos[1]) * g, a.pos[2] + (b.pos[2] - a.pos[2]) * g] as V3,
    look: [a.look[0] + (b.look[0] - a.look[0]) * g, a.look[1] + (b.look[1] - a.look[1]) * g, a.look[2] + (b.look[2] - a.look[2]) * g] as V3,
    fov: a.fov + (b.fov - a.fov) * g,
  };
}, 1908, 92);
export const CAMS: { a: number; b: number; cam: (f: number) => { pos: V3; look: V3; fov: number } }[] = [
  { a: 0, b: 143, cam: S1_CAM },
  { a: 151, b: 355, cam: S2_CAM },
  { a: 362, b: 787, cam: toCamFn(S3_CAM, 362, 425) },
  { a: 795, b: 991, cam: S4_CAM },
  { a: 998, b: 1336, cam: S5_CAM },
  { a: 1343, b: 1544, cam: S6_CAM },
  { a: 1551, b: 1640, cam: toCamFn(S7A_CAM, 1551, 89) },
  { a: 1640, b: 1731, cam: S7B_CAM },
  { a: 1735, b: 1904, cam: toCamFn(S7C_CAM, 1735, 169) },
  { a: 1908, b: 2000, cam: S7D_CAM },
];
export const camAt = (f: number): { pos: V3; look: V3; fov: number } => {
  for (const c of CAMS) if (f >= c.a && f <= c.b) return c.cam(f);
  // di sela shot (gap 5-8 f): tahan kamera shot sebelumnya
  for (let i = CAMS.length - 1; i >= 0; i--) if (f > CAMS[i].b) return CAMS[i].cam(CAMS[i].b);
  return CAMS[0].cam(0);
};
export const keyEnd = (f: number): { pos: V3; look: V3; fov: number } => camAt(f);
export const SHAKES: Record<number, number> = { 7: UNLUCKILY_F };
export const ANGLE_PLAN: { shot: number; angle: string; move: string; curve: string; target: V3; start: V3; end: V3; fov: number; inFrame: string; carry: string; concept: string }[] = [
  { shot: 1, angle: "low", move: "close-up ditahan (slow push-in, tanpa reveal)", curve: "sineInOut, creep 10% sepanjang shot", target: [0, 1.05, -1.0], start: [-1.78, 1.6, 2.81], end: [-1.60, 1.6, 2.43], fov: 38, inFrame: "Raka close-up 65-70% sepanjang hook, wajah + jas lab putih terbaca dalam 1 dtk, bola foton + laser merah di belakang", carry: "Raka + bola foton — hook besar jadi jangkar tiap shot berikut", concept: "Wajah dulu, foton kemudian: teleportasi itu nyata" },
  { shot: 2, angle: "high", move: "crane-down (atas ruang optik → medium ilmuwan + foton)", curve: "ease dipercepat 1-(1-u)^1,6", target: [-7.85, 1.1, -0.3], start: [-6.1, 3.0, 2.4], end: [-6.1, 2.0, 1.9], fov: 52, inFrame: "Ilmuwan di meja optik + sinar laser merah + kristal + bola foton", carry: "Bola foton (memenuhi frame → jadi cahaya S3)", concept: "Dari satu foton 1997: cahaya kecil yang dipindahkan" },
  { shot: 3, angle: "eye", move: "orbit 14° di dalam lab", curve: "sineInOut", target: [-0.3, 1.1, -0.7], start: [-0.65, 1.9, 2.18], end: [0.05, 1.9, 2.18], fov: 55, inFrame: "Raka + Tommy two-shot medium (duo 75% lebar frame), meja optik di belakang", carry: "Raka + Tommy (duo) + bola foton", concept: "Dua kepala beradu di lab: 1.400 km lawan makan siang?" },
  { shot: 4, angle: "eye", move: "tracking mengikuti Raka berjalan di depan meja optik", curve: "sineInOut", target: [0, 1.3, -1.0], start: [-0.85, 2.03, 1.74], end: [1.55, 1.97, 1.45], fov: 52, inFrame: "Raka besar di frame, dua bola foton + benang cahaya melayang di sampingnya + meja optik di belakang", carry: "Benang cahaya + dua bola foton kembar", concept: "Kembar terjalin: ukur satu di sini, kembarannya berubah di sana" },
  { shot: 5, angle: "eye", move: "push-in + tilt down (medium → CU pedestal A/B)", curve: "sineInOut", target: [-7.8, 1.1, -0.9], start: [-6.0, 2.8, 3.0], end: [-6.0, 2.0, 2.7], fov: 48, inFrame: "Pedestal A + B + foton hilang-muncul + wajah Tommy kaget", carry: "Bola foton (pedestal A → pedestal B)", concept: "Asli dihancurkan, salinan dibangun: cut-and-paste, bukan copy" },
  { shot: 6, angle: "high", move: "crane-up di ruang server dari koridor (low → high)", curve: "sineInOut", target: [6.0, 1.2, -0.5], start: [6.0, 1.6, 3.4], end: [6.0, 2.8, 3.4], fov: 46, inFrame: "Duo utuh menatap ke atas + dinding rak server + layar 10^28", carry: "Duo (kecil di bawah) + rak server", concept: "Crane naik: data manusia setinggi gedung server" },
  { shot: 7, angle: "eye", move: "pull-back pelan (medium → wide lab)", curve: "sineInOut", target: [-0.25, 1.0, -0.7], start: [0.46, 1.87, 3.35], end: [0.77, 2.25, 5.08], fov: 45, inFrame: "Duo di lab + meja optik + laser, cahaya hangat → dingin saat Unluckily", carry: "Duo + lab", concept: "Luckily / Unluckily: foton tak keberatan dihancurkan — kamu?" },
  { shot: 8, angle: "high", move: "dolly orbit mendekat ke Micius", curve: "sineInOut", target: [40, 6, -55], start: [40, 6.5, -38], end: [40, 8, -44], fov: 44, inFrame: "Micius utuh + Bumi melengkung + sinar laser naik dari Tibet", carry: "Satelit Micius + sinar laser dari Tibet", concept: "1.400 km ke orbit: foton naik, manusia tinggal" },
  { shot: 9, angle: "eye", move: "push-in lambat di dalam lab (medium → CU dua wajah)", curve: "sineInOut", target: [-0.25, 1.0, -0.7], start: [-0.25, 1.48, 3.88], end: [-0.25, 1.30, 2.18], fov: 52, inFrame: "Kedua wajah + senyum Raka", carry: "Duo (wajah) — debat penutup cahaya vs jalan kaki", concept: "Nyata untuk cahaya, jalan kaki tetap menang untukmu" },
  { shot: 10, angle: "high", move: "crane-up pelan dari ujung koridor menatap duo berjalan menjauh ke pintu lab + REST DIAM f1968-2000", curve: "sineInOut, lalu NOL (rest)", target: [0.5, 1.0, 2.2], start: [0.5, 2.2, 5.2], end: [0.5, 3.0, 5.2], fov: 44, inFrame: "Koridor utuh + pintu lab + duo utuh berjalan menjauh masuk lab", carry: "Koridor lab + duo berjalan menjauh, lalu diam", concept: "Duo berjalan menjauh di koridor — lalu kamera diam, cerita selesai" },
];
export const BEATS: Beat[] = [
  { id: 1, kind: "hook" }, { id: 2, kind: "establishing" }, { id: 3, kind: "emosi" },
  { id: 4, kind: "emosi" }, { id: 5, kind: "aksi" }, { id: 6, kind: "aksi" },
  { id: 7, kind: "emosi" }, { id: 8, kind: "klimaks" }, { id: 9, kind: "emosi" },
  { id: 10, kind: "penutup" },
];
export const ANGLE_PLAN_AUTO = anglePlan(BEATS);
