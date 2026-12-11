// The Dog Who Waited Nine Years — "HACHIKŌ" (Video 123, True Toon Tales).
// ORIGINAL. 1080x1920, 30 fps, TOTAL 2005 frame (66,84 dtk — dari audio / segments.json, 14 segmen).
// Batas scene AKTUAL dari voice-en/segments.json:
//   S1 0.40-4.39 | S2 4.64-10.51 | S3 10.76-21.75 | S4 22.00-27.62
//   S5 27.87-41.06 | S6 41.31-48.04 | S7 48.29-66.84.
//   (S3: Raka-1 10.76-15.18 [kilas-balik S3b tersemat], Tommy 15.33-18.47,
//   Raka-2 18.62-21.75; S5: narasi 27.87-34.21, Tommy 34.36-37.40,
//   Raka 37.55-41.06; S7: narasi-1 48.29-55.57, Tommy 55.72-58.13,
//   Raka 58.28-62.72, CTA 62.87-66.84.)
// Dialog windows (segments.json): RAKA S1 f12-132, S3-1 f323-455, S3-2
// f559-652, S5 f1126-1232, S7 f1748-1882; TOMMY S3 f460-554, S5 f1031-1122,
// S7 f1672-1744. Lip-sync 4,2 Hz untuk SEMUA dialog (Rhubarb TIDAK
// tersedia di environment ini — timing terukur dari words.json).
// UENO TIDAK bicara (hanya S2: turun kereta + jalan bersama Hachi).
// DUO WAJIB (Kondo 7 Des ~22:22 WIB): TOMMY + RAKA berdua di setiap video.
// RAKA = pemeran utama (peneliti/pencerita kisah Hachi, kamera mengikutinya);
// TOMMY = host channel (fedora khaki + jaket olive). Nama keduanya diucapkan
// (Raka: "Tommy" S3/S5/S7; Tommy: "Raka" S3). DEBAT 3 ronde: S3, S5, S7.
// KOSTUM CERITA (SHOT_SPEC.md): RAKA = jas navy + dasi burgundy + quiff.
// TOMMY = fedora khaki + jaket olive. UENO = jas gelap + dasi + kacamata
// bulat + fedora era Taisho + tas kulit, TIDAK bicara.
// ORANG LATAR STASIUN = 8-12 orang, kimono / jas era 1920-an / seragam
// stasiun, SEMUA stickman 2.98D.
// HACHIKŌ = hewan 3D volumetrik (BUKAN kartu): anjing Akita krem-putih
// asli 100% (ref 01): badan sedang berbulu tebal, telinga tegak segitiga,
// moncong lebar, ekor melingkar, kaki kokoh, kalung kulit gelap.
// KARAKTER 2.98D TETAP (Kondo 8 Des ~02:40 WIB): kartu 2D di dunia 3D,
// kartu 600x1000, sol y=975, tinggi ±2,25 m, billboard yaw-only, contact
// blob, idle (napas/kedip/lip-sync), kaki menapak saat jalan.
// DUNIA: Stasiun Shibuya era 1920-an, Tokyo — plaza utama (pusat 0,0,0):
// bangunan stasiun bata merah + menara jam, gerbang tiket + papan "SHIBUYA",
// trotoar batu, pohon sakura + pohon jalanan BANYAK, lampu jalan 1920-an,
// papan jadwal kereta. PERON + KERETA (pusat -8,0,0): kereta Jepang 1920-an
// (lokomotif uap + gerbong kayu, ref 04), rel + peron batu. ALUN-ALUN
// PATUNG (pusat 8,0,0): patung perunggu Hachikō di atas alas batu (ref 02).
// KONSEP KAMERA (SHOT_SPEC.md): satu kamera terus mengikuti Hachi — dari
// gerbang tiket Shibuya, melewati musim demi musim menunggu, sampai ke
// patung perunggunya yang masih berdiri.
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
export const TOTAL = 2005; // 66,84 dtk x 30 fps (66,84*30 = 2005,2 -> 2005)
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
    name: "Raka (pemeran utama)", body: "#22304f", legs: "#2a2a30", shoes: "#1e1e22",
    skin: "#FFE0BD", hat: "quiff", hatColor: "#241a12", hair: "#241a12",
    brow: "#241a12", browThick: 0.04, buttons: "#f7f5ef", pocket: "#f7f5ef", scale: 0.97,
  },
  tommy: {
    name: "Tommy (host channel)", body: "#6f7248", legs: "#4a4238", shoes: "#3B2F2F",
    skin: "#FFE0BD", hat: "fedora", hatColor: "#6B6046",
    brow: "#17121a", browThick: 0.04, buttons: "#B08D3E", pocket: "#f2e8d5", scale: 1.0,
  },
  ueno: {
    name: "Profesor Hidesaburo Ueno", body: "#2a2a30", legs: "#2a2a30", shoes: "#1e1e22",
    skin: "#f2c69c", hat: "fedora", hatColor: "#3a2f28", hair: "#3a2a1a",
    brow: "#3a2a1a", browThick: 0.04, buttons: "#6a4a2a", pocket: "#f7f2e8", scale: 1.0,
  },
  warga: {
    name: "Orang latar stasiun", body: "#3f6fb5", legs: "#3b3f52", shoes: "#4a3426",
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
 *  Shot 1 (hook) r7: Hachi 3D + Raka BERLUTUT/DUDUK di sampingnya (mode
 *  "sit", CAST[1]) — hook tiga-perempat depan, wajah keduanya kelihatan.
 *  Shot 3 (kilas-balik S3b): Hachi 3D + penumpang latar (stage() khusus).
 *  Shot 5 (S4 musim): Hachi 3D saja. Ueno HANYA shot 2 (S2). */
export const CAST: Record<number, CastMember[]> = {
  // r7: S1 hook kini Raka BERLUTUT/DUDUK di samping Hachi (mode "sit" —
  // duduk di tanah di samping anjing, kepala ~1,30 m, wajah menghadap
  // kamera). Posisi (0,38,0,-1,85): di kanan Hachi, 0,45 m di belakangnya
  // (dekat gerbang), di dalam frame 9:16 dari kamera hook baru.
  1: [{ who: "raka", action: "sit", pos: [0.38, 0, -1.85], rotY: 0 }],
  2: [{ who: "ueno", action: "walk", pos: [-7.0, 0, -1.6], rotY: 0 }],
  3: [],
  4: [
    { who: "raka", action: "point", pos: [0.45, 0, -0.6], rotY: -0.3 },
    { who: "tommy", action: "cross", pos: [-0.65, 0, -0.6], rotY: 0.3 },
  ],
  5: [],
  6: [
    { who: "raka", action: "point", pos: [0.9, 0, 2.2], rotY: -0.15 },
    { who: "tommy", action: "cross", pos: [2.0, 0, 2.2], rotY: 0.15 },
  ],
  7: [
    { who: "raka", action: "idle", pos: [8.6, 0, 2.2], rotY: -0.15 },
    { who: "tommy", action: "idle", pos: [10.4, 0, 2.2], rotY: 0.15 },
  ],
  8: [
    { who: "raka", action: "idle", pos: [8.8, 0, 1.9], rotY: -0.1 },
    { who: "tommy", action: "idle", pos: [10.2, 0, 1.9], rotY: 0.1 },
  ],
  9: [
    { who: "raka", action: "grin", pos: [8.9, 0, 2.0], rotY: -0.1 },
    { who: "tommy", action: "grin", pos: [10.1, 0, 2.0], rotY: 0.1 },
  ],
  10: [
    { who: "raka", action: "idle", pos: [9.0, 0, 2.0], rotY: 0 },
    { who: "tommy", action: "idle", pos: [10.0, 0, 2.0], rotY: 0 },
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
// Plaza stasiun pusat (0,0,0): bangunan stasiun bata merah (depan z=-7,
// menara jam x=-6,5), gerbang tiket (0,0,-2,6) + papan "SHIBUYA".
// Peron + kereta pusat (-8,0,0): rel z=-1,8, kereta x -15..-5, pintu (-11,0,0,-0,6).
// Alun-alun patung pusat (8,0,0): patung perunggu (9,5,0,0,5) di alas batu.
// Bangku stasiun S5: (-2,5,0,1,4) — sisi BARAT plaza, di luar garis pandang
// kamera crane S4 (x ~1,2) supaya tidak menutupi Hachi, dan di luar volume
// kamera S1 (x -0,71); tetap di belakang duo S5 dari sudut kamera selatan.
// Papan jadwal: (3,4,0,-2,2).
export const GATE_POS: V3 = [0, 0, -2.6];
export const HACHI_SPOT: V3 = [0, 0, -1.4];
export const STATUE_POS: V3 = [9.5, 0, 0.5];
export const STATUE_TOP_Y = 2.1; // patung + alas batu rendah (r7: alas 0,72 m)
export const TRAIN_DOOR: V3 = [-11.0, 0, -0.6];
export const TRAIN_Z = -1.8;
export const PLATFORM: { x: [number, number]; z: [number, number] } = { x: [-16, -6], z: [-0.5, 3.0] };
export const BENCH_POS: V3 = [-2.5, 0, 1.4];
export const TIMETABLE_POS: V3 = [3.4, 0, -2.2];
export const STATION_FRONT_Z = -7;
export const CLOCK_TOWER: V3 = [-6.5, 0, -7.5];
export const SIGN_X = 0;
// compat names (world.ts/cast.ts pola pabrik)
export const CAMP: [number, number] = [0, -1.4];
export const GATE_X = 0; export const FLAG_X = 6; export const FLAG_Z = 2.4;
export const ARSENAL_X = 6;
export const CELL_PINK: { x: [number, number]; z: [number, number]; h: number } = { x: [-2.6, 2.6], z: [-2.4, 2.4], h: 2.8 };
export const CELL_GREY: { x: [number, number]; z: [number, number]; h: number } = { x: [3.4, 8.6], z: [-2.4, 2.4], h: 2.8 };
export const TEST_ROOM: { x: [number, number]; z: [number, number]; h: number } = { x: [-16, -6], z: [-2.4, 2.4], h: 2.8 };
export const CORRIDOR: { x: [number, number]; z: [number, number]; h: number } = { x: [-16, 14], z: [2.4, 5.5], h: 7 };

// ---------------- story beats (frames at 30 fps, from segments.json) ----------------
export const RAKA_S1_W = 12;      // S1 hook "This dog waited nine years..." mulai (0,40 dtk)
export const RAKA_S1_END = 132;   // S1 selesai (4,39 dtk)
export const RAKA_S3A_W = 323;    // S3 Raka-1 "One day in May..." mulai (10,76 dtk) — kilas-balik S3b
export const RAKA_S3A_END = 455;
export const TOMMY_S3_W = 460;    // S3 Tommy "Never? Come on, Raka..." mulai
export const TOMMY_S3_END = 554;
export const RAKA_S3B_W = 559;    // S3 Raka-2 "Not this dog, Tommy..." mulai
export const RAKA_S3B_END = 652;
export const TOMMY_S5_W = 1031;   // S5 Tommy "So he wasn't waiting for a train..." mulai
export const TOMMY_S5_END = 1122;
export const RAKA_S5_W = 1126;    // S5 Raka "Exactly, Tommy..." mulai
export const RAKA_S5_END = 1232;
export const TOMMY_S7_W = 1672;   // S7 Tommy "Nine years of waiting..." mulai
export const TOMMY_S7_END = 1744;
export const RAKA_S7_W = 1748;    // S7 Raka "Never, Tommy..." mulai
export const RAKA_S7_END = 1882;
export const UNLUCKILY_F = 1555;  // kata "Unluckily" (51,825 dtk) — flip + record scratch ~51,4 dtk
export const MUSIC_STOP = 1449;   // musik berhenti total (48,29 dtk) — deadpan S7a
export const CTA_W = 1886;        // "Subscribe," mulai (62,87 dtk)
export const SUBSCRIBE = 1886;
export const SHARE_LAST = 2005;   // kata terakhir "years." (66,84 dtk)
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
/** Tidak ada kilat di video ini — flash selalu 0 (siang hangat / hujan / salju). */
export const flashAt = (_f: number): number => 0;
export const flashU = flashAt;
export const fogAt = (_f: number): number => 0;
export const gateOpenAt = (_f: number): number => 0;
export const flagDropAt = (_f: number): number => 0;
/** Hujan S4 f660-719 (rinik di gerbang tiket); 0 di luar jendela. */
export const rainAt = (f: number): number => (f >= 660 && f < 720 ? 1 : 0);
/** Salju S4 f720-779 (putih lembut di gerbang tiket); 0 di luar jendela. */
export const snowAt = (f: number): number => (f >= 720 && f < 780 ? 1 : 0);
export const candleAt = (f: number): number => 0.85 + 0.15 * Math.sin(f * 0.35) + 0.05 * Math.sin(f * 1.3);
export const fireAt = candleAt;
export const furnaceAt = candleAt;
export const emberAt = candleAt;
export const smokeAt = (_f: number): number => 0;
/** Asap lokomotif tipis: 0,25 saat kereta di frame (S2 + S3b), 0,12 sisanya. */
export const steamAt = (f: number): number => ((f >= 139 && f < 316) || (f >= 323 && f < 456) ? 0.25 : 0.12);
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
export const uenoTalking = (_f: number): boolean => false; // Ueno TIDAK bicara
export const schaussTalking = uenoTalking;
export const franklinTalking = uenoTalking;
export const kaptenTalking = (_f: number): boolean => false;
export const carverTalking = uenoTalking;
/** plain fade-out (S7c tail f1973-2005). */
export const fadeAt = (f: number): number => {
  if (f < 1973) return 0;
  if (f >= TOTAL) return 1;
  return smooth((f - 1973) / 32);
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
/** Kubus wombat — tidak ada di video ini (compat: selalu 0). */
export const gutCubeAt = (_f: number): number => 0;
export const cubeDropAt = (_f: number): number => 0;
export const waveHeightAt = (_f: number): number => 0;
export const crestAt = (_f: number) => ({ h: 0, x: 0 });
export const troughAt = (_f: number) => ({ d: 0, x: 0 });
export const waveMeetAt = (_f: number): number => 0;
export const oceanPhaseAt = (f: number): number => f / FPS;
export const DUCK_N = 0; export const GULL_N = 0;
export const CROWD_N = 10; export const DECK_CREW_N = 8; export const PIER_CREW_N = 4;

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
/** RAKA: S1 suara saja (di luar frame) | S3a debat di plaza |
 *  S5 di bangku (koran) | S6/S7a/S7b di alun-alun patung |
 *  S7c berjalan menjauh ke utara (ke stasiun). */
const RAKA_KEYS: Key[] = [
  { f: 0, p: [1.1, 0, -0.5] }, { f: 132, p: [1.1, 0, -0.5] },
  { f: 139, p: [1.1, 0, -0.5] }, { f: 315, p: [1.1, 0, -0.5] },
  { f: 322, p: [1.1, 0, -0.5] }, // TAHAN sampai 1 f sebelum cut — lompat keras di f323, bukan slide saat dissolve
  { f: 323, p: [0.45, 0, -0.6] }, { f: 653, p: [0.45, 0, -0.6] },
  { f: 660, p: [0.45, 0, -0.6] }, { f: 829, p: [0.45, 0, -0.6] },
  { f: 835, p: [0.45, 0, -0.6] }, // TAHAN — lompat keras di f836
  { f: 836, p: [0.9, 0, 2.2] }, { f: 1232, p: [0.9, 0, 2.2] },
  { f: 1238, p: [0.9, 0, 2.2] }, // TAHAN — lompat keras di f1239
  { f: 1239, p: [8.6, 0, 2.2] }, { f: 1441, p: [8.6, 0, 2.2] },
  { f: 1447, p: [8.6, 0, 2.2] }, // TAHAN — lompat keras di f1448
  { f: 1448, p: [8.8, 0, 1.9] }, { f: 1667, p: [8.8, 0, 1.9] },
  { f: 1671, p: [8.8, 0, 1.9] }, // TAHAN — lompat keras di f1672
  { f: 1672, p: [8.9, 0, 2.0] }, { f: 1882, p: [8.9, 0, 2.0] },
  { f: 1885, p: [8.9, 0, 2.0] }, // TAHAN — lompat keras di f1886
  { f: 1886, p: [9.0, 0, 2.0] }, { f: 1975, p: [8.2, 0, -2.0] }, { f: 2005, p: [8.2, 0, -2.0] },
];
export const rakaAt = (f: number): V3 => lerpKeys(RAKA_KEYS)(f);
const TOMMY_KEYS: Key[] = [
  { f: 0, p: [-0.65, 0, -0.6] }, { f: 132, p: [-0.65, 0, -0.6] },
  { f: 139, p: [-0.65, 0, -0.6] }, { f: 315, p: [-0.65, 0, -0.6] },
  { f: 323, p: [-0.65, 0, -0.6] }, { f: 653, p: [-0.65, 0, -0.6] },
  { f: 660, p: [-0.65, 0, -0.6] }, { f: 829, p: [-0.65, 0, -0.6] },
  { f: 835, p: [-0.65, 0, -0.6] }, // TAHAN — lompat keras di f836
  { f: 836, p: [2.0, 0, 2.2] }, { f: 1232, p: [2.0, 0, 2.2] },
  { f: 1238, p: [2.0, 0, 2.2] }, // TAHAN — lompat keras di f1239
  { f: 1239, p: [10.4, 0, 2.2] }, { f: 1441, p: [10.4, 0, 2.2] },
  { f: 1447, p: [10.4, 0, 2.2] }, // TAHAN — lompat keras di f1448
  { f: 1448, p: [10.2, 0, 1.9] }, { f: 1667, p: [10.2, 0, 1.9] },
  { f: 1671, p: [10.2, 0, 1.9] }, // TAHAN — lompat keras di f1672
  { f: 1672, p: [10.1, 0, 2.0] }, { f: 1882, p: [10.1, 0, 2.0] },
  { f: 1885, p: [10.1, 0, 2.0] }, // TAHAN — lompat keras di f1886
  { f: 1886, p: [10.0, 0, 2.0] }, { f: 1975, p: [9.4, 0, -2.2] }, { f: 2005, p: [9.4, 0, -2.2] },
];
export const tommyAt = (f: number): V3 => lerpKeys(TOMMY_KEYS)(f);
/** UENO: S2 saja — turun dari kereta (pintu -11,0,-0,6) lalu berjalan ke
 *  timur bersama Hachi ke plaza (-4,0,0,0,2). Kecepatan ~7,1 m / 5,9 dtk
 *  = 1,2 m/dtk (jalan santai profesor). */
const UENO_KEYS: Key[] = [
  { f: 0, p: [-11.0, 0, -0.6] },
  { f: 139, p: [-11.0, 0, -0.6] }, { f: 315, p: [-4.0, 0, 0.2] },
  { f: 2005, p: [-4.0, 0, 0.2] },
];
export const uenoAt = (f: number): V3 => lerpKeys(UENO_KEYS)(f);
export const schaussAt = uenoAt;
export const carverAt = uenoAt;
export const franklinAt = uenoAt;
export const kaptenAt = (_f: number): V3 => [1.6, 0, 1.0];
export const walkXAt = (f: number): number => rakaAt(f)[0];

/** HACHIKŌ (3D): S1 duduk menunggu di gerbang tiket | S2 BERJALAN
 *  mengikuti Ueno dari peron ke plaza (7,1 m / 5,9 dtk = 1,2 m/dtk) |
 *  S3b menatap pintu kereta kosong | S3a/S4 duduk di titik yang sama |
 *  S5 duduk di SAMPING Raka (r7: (-0,35,0,2,05) — SALAH: dari kamera S5
 *  (x 1,45, fov 50, half-horizontal 14,7°) Hachi di x -0,35 = 26° di luar
 *  sumbu pandang → TIDAK KELIHATAN di still r7. r8: (1,45,0,2,0) — di
 *  TENGAH duo (di antara Raka 0,9 dan Tommy 2,0), 0,2 m di depan mereka,
 *  tepat di sumbu kamera) | S6/S7 berdiri/duduk di samping patungnya |
 *  S7a berbaring (tua, "lay down") | S7c berjalan menjauh kecil ke utara. */
const HACHI_KEYS: Key[] = [
  { f: 0, p: [0, 0, -1.4] }, { f: 132, p: [0, 0, -1.4] },
  { f: 138, p: [0, 0, -1.4] }, // TAHAN — lompat keras di f139 (teleport ke peron)
  { f: 139, p: [-11.1, 0, -1.0] }, { f: 315, p: [-4.1, 0, 0.7] },
  { f: 322, p: [-3.4, 0, 0.7] }, // TAHAN — lompat keras di f323 (teleport antar shot)
  { f: 323, p: [0, 0, -1.4] }, { f: 835, p: [0, 0, -1.4] }, // TAHAN — lompat keras di f836 (ke samping Raka)
  { f: 836, p: [1.45, 0, 2.0] }, { f: 1232, p: [1.45, 0, 2.0] },
  { f: 1238, p: [1.45, 0, 2.0] }, // TAHAN — lompat keras di f1239 (teleport ke patung)
  { f: 1239, p: [9.5, 0, 1.6] }, { f: 1882, p: [9.5, 0, 1.6] },
  { f: 1886, p: [9.5, 0, 1.6] }, { f: 1975, p: [9.0, 0, -3.5] }, { f: 2005, p: [9.0, 0, -3.5] },
];
export const hachiAt = (f: number): V3 => lerpKeys(HACHI_KEYS)(f);
export const wombatAt = hachiAt;
/** Arah hadap Hachi (yaw, radian): menghadap arah jalan / arah pandang.
 *  r7 — Hachi TIDAK PERNAH membelakangi kamera lagi di shot diam:
 *  S1/S3a/S4 = three-quarter front (-0,35, wajah menghadap kamera,
 *  menatap ke arah gerbang/kereta); S3b = ke pintu kereta (barat);
 *  S5 = sedikit ke Raka (0,3); S6/S7 = ke kamera (selatan); S7c menjauh.
 *  (v1: S1/S3a/S4 yaw π = punggung penuh ke kamera.) */
export const hachiYawAt = (f: number): number => {
  if (f < 139) return -0.35; // S1 hook: three-quarter front ke kamera/gerbang
  if (f < 316) return Math.PI / 2 - 0.35; // berjalan ke +x (ke plaza), sedikit ke kamera
  if (f < 456) return -Math.PI / 2; // S3b kilas-balik: menoleh ke pintu kereta (barat, -x) — wajah terlihat dari kamera tenggara
  if (f < 654) return -0.35; // S3a debat: three-quarter front ke kamera
  if (f < 830) return -0.35; // S4 musim: three-quarter front ke kamera crane
  if (f < 1239) return -0.25; // S5: di tengah duo, menoleh ke Raka (barat)
  if (f < 1886) return 0; // di patung: menghadap kamera (selatan, +z)
  return Math.PI; // S7c: berjalan menjauh ke utara (-z)
};
export const wombatYawAt = hachiYawAt;
/** Hachi TUA berbaring (S7a "the old dog lay down"): 0 duduk/berdiri,
 *  1 berbaring penuh. Transisi halus f1555-1600, kembali duduk f1672. */
export const hachiLieAt = (f: number): number => {
  if (f < 1555) return 0;
  if (f < 1600) return smooth((f - 1555) / 45);
  if (f < 1672) return 1;
  if (f < 1700) return 1 - smooth((f - 1672) / 28);
  return 0;
};

// ---------------- expressions per shot ----------------
export const rakaExpr = (f: number): string =>
  f < 132 ? "neutral" : f < 315 ? "neutral" : f < 455 ? "stern" : f < 554 ? "neutral"
  : f < 652 ? "stern" : f < 829 ? "neutral" : f < 1122 ? "neutral"
  : f < 1232 ? "stern" : f < 1441 ? "neutral" : f < 1667 ? "neutral"
  : f < 1882 ? "grin" : "neutral";
export const tommyExpr = (f: number): string =>
  f < 315 ? "neutral" : f < 455 ? "neutral" : f < 554 ? "stern" : f < 652 ? "neutral"
  : f < 829 ? "neutral" : f < 1031 ? "neutral" : f < 1122 ? "shock" : f < 1232 ? "shock"
  : f < 1441 ? "neutral" : f < 1667 ? "neutral" : f < 1744 ? "stern"
  : f < 1882 ? "grin" : "neutral";
export const uenoExpr = (f: number): string => "neutral";
export const schaussExpr = uenoExpr;
export const carverExpr = uenoExpr;
export const franklinExpr = uenoExpr;
export const kaptenExpr = (f: number): string => "stern";

// ---------------- props: koran 1932 / tas kulit Ueno ----------------
export type CubeState = { visible: boolean; inHand: boolean };
/** Koran 1932 di tangan Raka (S5 mekanisme + S6 patung): headline terbaca. */
export const newspaperAt = (f: number): { visible: boolean } => ({ visible: f >= 836 && f < 1442 });
/** Tas kulit Ueno di tangan/sisi Ueno (S2 saja). */
export const uenoBagAt = (f: number): { visible: boolean } => ({ visible: f >= 139 && f < 316 });
/** Penumpang turun dari kereta (S3b kilas-balik): 3 orang berjalan dari
 *  pintu kereta ke plaza selama f323-455. */
export const passengersAt = (f: number): V3[] => {
  if (f < 323 || f >= 456) return [];
  const u = smooth((f - 323) / 132);
  return [
    [-11.0 + u * 6.5, 0, -0.6 + u * 1.6],
    [-11.0 + u * 6.0, 0, -0.6 + u * 2.2],
    [-11.0 + u * 5.5, 0, -0.6 + u * 1.2],
  ];
};
// compat (pola pabrik)
export const cubeInHandAt = (f: number): CubeState => ({ visible: false, inHand: false });
export const gutModelAt = (f: number): { visible: boolean } => ({ visible: false });
export const ringAt = (f: number): { visible: boolean } => ({ visible: false });
export const notebookAt = (f: number): { visible: boolean } => ({ visible: false });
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

// ---------------- crowd (orang latar stasiun, SEMUA stickman 2.98D) ----------------
export const crowdPos = (i: number): [number, number] => {
  const xs = [-3.5, -2, 3.5, 4.5, -4.5, 1.5, -1, 5.5];
  const zs = [1.5, 3.5, 1.0, 3.5, 3.0, 4.5, 5.0, 0.5];
  return [xs[i % xs.length], zs[i % zs.length]];
};
export const porchPos = (i: number): [number, number] => crowdPos(i);
/** Orang latar di PLAZA (10 — r8: -2 yang jadi raksasa di foreground wide
 *  S2 + 2 dipindah dari garis pandang Ueno/Hachi): pejalan kaki +
 *  penumpang menunggu di sekitar gerbang tiket — jauh dari jalur jalan
 *  Ueno+Hachi S2 (x -7..-1,5) dan tidak di garis pandang S1 (sumbu kamera
 *  S1: x -0,5..0, z 0,1..-1,4).
 *  r8: (-3,5,1,5) → (-6,5,2,5) — wanita merah itu 0,31 m dari garis
 *  pandang kamera wide S2 ke Hachi → menutupi Hachi/Ueno di still r7;
 *  (-2,3,5) → (-0,5,3,5) — menyinggung garis pandang yang sama;
 *  (-1,6,5,6) + (-3,3,8) DIHAPUS — 3-4 m dari kamera wide = kepala
 *  raksasa memenuhi foreground; (-5,5,4,8) + (-0,5,4,6) dipertahankan
 *  (di luar frame wide + di luar koridor kamera S5 x 0,5..2,5 z 3..5). */
export const DECK_CREW: [number, number][] = [
  [-6.5, 2.5], [-0.5, 3.5], [3.5, 1.0], [4.5, 3.5],
  [-4.5, 3.0], [4.0, 5.0], [-1, 5.0], [5.5, 0.5],
  [-5.5, 4.8], [-0.5, 4.6],
];
/** Orang latar di PERON (4): menunggu kereta di dekat pintu. */
export const PIER_CREW: [number, number][] = [
  [-10, 1.5], [-12, 0.5], [-9, 2.5], [-11, -0.2],
];
export const CROWD: [number, number][] = DECK_CREW;
/** Orang latar di ALUN-ALUN PATUNG (4): kerumunan 1934 + modern. */
export const CELL_CREW: [number, number][] = [
  [7.0, 2.5], [11.5, 2.0], [7.5, -1.5], [12.0, 0.5],
];

// ---------------- camera shake / rest ----------------
/** Camera shake: 0 kecuali saat "Unluckily" (f1555) — guncang kecil lalu
 *  decay 14 f (Hachi tua berbaring). */
export const shakeAt = (f: number): number => {
  const d = f - UNLUCKILY_F;
  if (d < 0 || d > 14) return 0;
  return (1 - d / 14) * 0.5;
};
/** Onetake float envelope: 1 normal, smoothstep ke 0 dalam 12 f sebelum rest,
 *  0 selama rest (kamera DIAM TOTAL f1975-2005). */
export const floatEnv = (f: number): number => {
  if (f >= REST.a) return 0;
  if (f >= REST.a - 12) {
    const u = (f - (REST.a - 12)) / 12;
    return 1 - (u * u * (3 - 2 * u));
  }
  return 1;
};
/** Rest benar (Onetake): S7c kamera DIAM TOTAL f1975-2005 (30 f, 1 dtk),
 *  crane selesai f1975, lalu hold diam. */
export const REST = { a: 1975, b: 2005 };

// ---------------- SHOTS ----------------
export type ShotDef = {
  n: number; a: number; b: number; light: "day" | "calm" | "silver" | "golden";
  crowd?: "hook" | "ship" | "debate" | "pond" | "pour" | "macro" | "calm" | "lifeboat" | "callback" | "cta";
  onetake?: { carry: string; inFrame: string; concept: string };
  sunDiscAz?: number; sunDiscEl?: number;
};
export const SHOTS: ShotDef[] = [
  { n: 1, a: 0, b: 132, light: "golden", crowd: "hook",
    onetake: { carry: "Hachikō duduk menunggu di gerbang tiket — hook besar jadi jangkar tiap shot berikut",
      inFrame: "Hachi CU 60-70% three-quarter front (wajah + mata kelihatan) + Raka berlutut di sampingnya + gerbang tiket + papan SHIBUYA terbaca",
      concept: "Anjing dulu, stasiun kemudian: seekor anjing menunggu sembilan tahun" } },
  { n: 2, a: 139, b: 315, light: "day", crowd: "ship",
    onetake: { carry: "Ueno + Hachi (duo berjalan) + kereta 1920-an",
      inFrame: "Tracking: Ueno + Hachi berjalan; pull-back: peron + kereta uap + plaza Shibuya",
      concept: "Dari pintu kereta ke plaza: rutinitas sore yang sama setiap hari" } },
  { n: 3, a: 323, b: 455, light: "day", crowd: "debate",
    onetake: { carry: "Kereta + pintu kosong + Hachi menatap (kilas-balik)",
      inFrame: "Pintu kereta terbuka + penumpang turun — Ueno TIDAK ada; push-in ke wajah Hachi",
      concept: "Kereta datang, profesor tidak pernah turun" } },
  { n: 4, a: 460, b: 653, light: "golden", crowd: "debate",
    onetake: { carry: "Raka + Tommy (duo) + gerbang tiket",
      inFrame: "Raka vs Tommy berhadapan, gerbang tiket + papan SHIBUYA di belakang",
      concept: "Dua kepala beradu di plaza: seekor anjing menunggu seminggu, lalu pergi?" } },
  { n: 5, a: 660, b: 829, light: "golden", crowd: "calm",
    onetake: { carry: "Hachi di titik yang sama + gerbang tiket (musim berubah)",
      inFrame: "Hachi + gerbang tiket + hujan → salju → cerah, Hachi tetap di tengah",
      concept: "Sembilan tahun di titik yang sama: hujan, salju, matahari" } },
  { n: 6, a: 836, b: 1232, light: "day", crowd: "debate",
    onetake: { carry: "Duo + koran 1932 + jam stasiun",
      inFrame: "Kedua wajah + koran (headline terbaca) + bangku + menara jam di belakang",
      concept: "Anjing tidak menghitung hari — mereka menghitung rutinitas" } },
  { n: 7, a: 1239, b: 1441, light: "golden", crowd: "calm",
    onetake: { carry: "Patung perunggu + Hachi tua",
      inFrame: "Patung utuh + Hachi tua di sampingnya + kerumunan 1934",
      concept: "Tokyo membangunkan patung — dan Hachi berdiri di sampingnya" } },
  { n: 8, a: 1448, b: 1667, light: "golden", crowd: "calm",
    onetake: { carry: "Duo + plaza + patung + Hachi tua berbaring",
      inFrame: "Duo + patung + Hachi tua berbaring, cahaya hangat → dingin saat Unluckily",
      concept: "Luckily / Unluckily: anjing tua berbaring dan tidak pernah bangun" } },
  { n: 9, a: 1672, b: 1882, light: "golden", crowd: "callback",
    onetake: { carry: "Duo (wajah) + patung",
      inFrame: "Kedua wajah + patung di belakang, senyum Raka",
      concept: "Sembilan tahun menunggu... dan dia tidak pernah menyerah?" } },
  { n: 10, a: 1886, b: 2005, light: "golden", crowd: "cta",
    onetake: { carry: "Plaza + patung + duo kecil berjalan menjauh",
      inFrame: "Alun-alun utuh + patung + duo + Hachi kecil berjalan menjauh",
      concept: "Duo + Hachi berjalan ke stasiun — lalu kamera diam, cerita selesai" } },
];
export const XFADE: Record<number, number> = {};
export const shotAt = (f: number): number => {
  for (let i = SHOTS.length - 1; i >= 0; i--) if (f >= SHOTS[i].a) return SHOTS[i].n;
  return 1;
};
/** Cahaya per frame: S2/S5 siang ("day"), S4 hujan ("rain" f660-719) →
 *  salju ("silver" f720-779) → cerah ("golden" f780-829), S7a dingin
 *  setelah "Unluckily" ("silver" f1555-1667), sisanya golden hour.
 *  Transisi dalam-shot diblend halus di world.ts (20 f). */
export const lightAt = (f: number): "day" | "calm" | "silver" | "golden" | "rain" => {
  if (f >= 660 && f < 720) return "rain";
  if (f >= 720 && f < 780) return "silver";
  if (f >= 139 && f < 316) return "day";
  if (f >= 836 && f < 1233) return "day";
  if (f >= UNLUCKILY_F && f < 1672) return "silver";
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
export const CAMERA_CONCEPT = "Satu kamera terus mengikuti Hachi — dari gerbang tiket Shibuya, melewati musim demi musim menunggu, sampai ke patung perunggunya yang masih berdiri.";

// ---------------- camera (Onetake: satu kamera terus per scene, carry tiap batas) ----------------
// Kurva (t80): follow sineInOut, whip expoInOut, snap expoOut (t80 0,23),
// settle spring. Chase 0,1 dtk (lookAhead 0,1 di tracking). Satu rest
// benar f1975-2005. Variasi panjang shot: terpendek S7c 120 f, terpanjang
// S5 397 f.
/** S1 HOOK — CU Hachi + Raka berlutut di gerbang tiket (r7 REBUILD):
 *  v1: kamera di SELATAN, Hachi yaw π (punggung penuh, pantat 60% frame),
 *  Raka tidak ada, papan SHIBUYA terpotong. r7: Hachi yaw -0,35
 *  (three-quarter front, wajah + mata menghadap kamera/gerbang), Raka
 *  duduk-berlutut di (0,38,0,-1,85) di kanan Hachi, kamera membidik
 *  TITIK TENGAH pasangan (0,1,0,-1,55 — x 0,1 supaya titik foreground
 *  audit cek 8 tetap di frame), dist 2,35, fov 48, lensa rendah (y 0,7)
 *  menatap naik (lookY 0,75) → Hachi utuh kepala-sampai-cakar 63% di
 *  tengah shot → 69% di akhir, Raka utuh di kanan, papan SHIBUYA
 *  (diturunkan ke y 1,95) terbaca penuh di atas gerbang.
 *  (r7a: dist 2,1 + lookY 1,0 = TERLALU DEKAT — kepala Hachi (menjorok
 *  0,44 m ke kamera) + kepala besar Raka memenuhi frame, keduanya
 *  terpotong tepi; r7b: dist 2,6 + lookY 0,9 — framing membaik tapi cakar
 *  depan Hachi TEPAT di tepi bawah frame; r7c: dist 2,75 + lookY 0,85 —
 *  Hachi utuh tapi hanya ~50% tinggi (di bawah target hook 60-70%).
 *  r8 Hachi 59% dan cakar TERPOTONG tipis di tepi bawah (perhitungan
 *  paws -0,97 ndc = 946 px, nyata ~955+ px — sudut kamera creep membuat
 *  cakar keluar di akhir shot. r9: dist 2,4 + lookY 0,75 (sumbu pandang
 *  lebih menunduk): Hachi 60% di tengah shot → 66% di akhir, cakar
 *  -0,92 ndc di akhir shot = di dalam frame. — NYATA r9: Hachi 57% di
 *  tengah shot (telinga ~395 px, cakar ~940 px) — 3 poin di bawah target
 *  60% (cakar sudah aman di dalam frame). r10: dist 2,35 → Hachi 63%
 *  tengah → 69% akhir, cakar -0,96 ndc di akhir = tetap di frame. */
export const S1_CU = lowAngle([0.1, 0, -1.55], 2.35, 0.7, { azDeg: 0, lookY: 0.75, fov: 48, creep: 0.08 });
// S2: tracking side mengikuti Ueno + Hachi (u<0,25) -> pull-back wide peron + kereta.
export const S2_TRACK = trackingSide(
  (t: number) => { const p = uenoAt(139 + t * FPS); return [p[0], 0, p[2]] as V3; },
  0, 5.87, { dir: "x", sideDist: 3.0, side: "right", eyeH: 1.5, lookY: 0.9, fov: 46, lookAhead: 0.1 },
);
// r7: wide DIPINDAH ke tenggara plaza (0,5,3,2,8,2) menatap barat-laut
// (-6,5,1,0,-0,5): Ueno+Hachi (f306: x -4,3) kini DI DEPAN hidung lokomotif
// (bukan tersembunyi di belakangnya — v1: kamera (-1,5,3,4,7,5) menatap
// (-6,1,-1,2), lokomotif 0,6 m LEBIH DEKAT dari Ueno dan menutupinya +
// bangku menutupi kaki Hachi + tiang lampu (-3,3) membelah frame).
// fov 50: kereta + peron + plaza + kerumunan terbaca; Ueno ndc ~0,62.
export const S2_WIDE = { pos: [0.5, 3.2, 8.2] as V3, look: [-6.5, 1.0, -0.5] as V3, fov: 50 };
// S3b: tilt + tracking mengikuti pintu kereta -> push-in ke wajah Hachi.
export const S3B_DOOR = { pos: [-4.2, 1.9, 2.8] as V3, look: [-11.0, 1.3, -0.6] as V3, fov: 46 };
export const S3B_FACE = { pos: [-1.5, 1.0, -0.6] as V3, look: [-0.2, 0.65, -1.4] as V3, fov: 44 }; // CU wajah Hachi dari BARAT (di depan moncong — Hachi menghadap barat, tatap muka head-on): tatap di dada (-0,2,0,65) supaya kepala (ndcX -0,40) + hero + titik FG audit semua di frame
// S3a: orbit two-shot debat, radius 2,9, busur 30° (az -15 -> +15).
export const S3A_CAM = orbit3d([0, 0, -0.6], 2.9, 1.9, 30, 6.43, { startAzDeg: -15, lookY: 1.1, fov: 50 });
// S5: push-in lambat medium -> CU dua wajah + koran di bangku.
export const S5_CAM = pushIn3d([1.45, 0, 2.2], 4.8, 3.0, 13.2, { azDeg: 0, elevDeg: 8, lookY: 1.0, fov: 50 });
// S6: tilt-up reveal patung -> orbit pelan mengelilingi patung + Hachi.
export const S6_TILT_A = { pos: [9.5, 0.7, 4.6] as V3, look: [9.5, 0.7, 0.5] as V3, fov: 46 };
export const S6_TILT_B = { pos: [9.5, 1.0, 4.2] as V3, look: [9.5, 2.3, 0.5] as V3, fov: 46 };
export const S6_ORBIT = orbit3d([9.5, 0, 2.2], 3.4, 1.6, 40, 6.73, { startAzDeg: 0, lookY: 1.2, fov: 46 }); // pusat = titik tengah DUO (9,5,0,2,2), bukan patung — patung tetap di BG
// S7a: pull-back pelan medium -> wide plaza + patung.
export const S7A_CAM = pushIn3d([9.5, 0, 1.9], 4.4, 6.2, 7.3, { azDeg: 0, elevDeg: 10, lookY: 1.0, fov: 46 });
// S7b: push-in lambat medium -> CU dua wajah.
export const S7B_CAM = pushIn3d([9.5, 0, 2.0], 4.6, 3.0, 7.0, { azDeg: 0, elevDeg: 6, lookY: 1.05, fov: 50 });
// S7c: crane naik pelan di alun-alun patung + REST DIAM f1975-2005.
export const S7C_TOP = { pos: [9.5, 2.5, 8.5] as V3, look: [9.5, 1.0, 0.5] as V3, fov: 44 };
export const S7C_HIGH = { pos: [9.5, 5.0, 8.5] as V3, look: [9.5, 1.0, 0.5] as V3, fov: 44 };

const lerp3 = (a: V3, b: V3, g: number): V3 => [a[0] + (b[0] - a[0]) * g, a[1] + (b[1] - a[1]) * g, a[2] + (b[2] - a[2]) * g];
const lerpKey = (a: { pos: V3; look: V3; fov: number }, b: { pos: V3; look: V3; fov: number }, g: number) => ({
  pos: lerp3(a.pos, b.pos, g), look: lerp3(a.look, b.look, g), fov: a.fov + (b.fov - a.fov) * g,
});

export const S1_CAM = toCamFn((u: number) => {
  return S1_CU(u);
}, 0, 132);
export const S2_CAM = toCamFn((u: number) => {
  // fase tracking (u<0,45) -> blend -> wide (u>0,55). Tracking memakai
  // uenoAt(f) — dipanggil lewat toCamFn(f) di bawah, bukan lewat u.
  return S2_TRACK(u);
}, 139, 176);
const S2_CAM_F = (f: number): { pos: V3; look: V3; fov: number } => {
  const u = clamp01((f - 139) / 176);
  if (u < 0.25) return S2_TRACK(u); // tracking penuh di 25% awal
  // blend TUNGGAL 0,25 -> 1,0 (f183 -> f315, ~4,4 dtk) dari tracking beku
  // ke wide — ~11,6 m dalam 4,4 dtk (maks ~0,13 m/frame, di bawah batas
  // audit 0,15), tanpa lompatan. (v1: blend 0,35->0,95 ke wide lama.)
  // POSISI diblend dari tracking beku, tapi LOOK mengikuti Ueno HIDUP
  // (bug lama: look beku di Ueno f200, Ueno berjalan menjauh -> keluar frame).
  const g = smooth((u - 0.25) / 0.75);
  const t = S2_TRACK(0.25);
  const up = uenoAt(f);
  const liveLook: V3 = [up[0], 0.9, up[2]];
  return {
    pos: lerp3(t.pos, S2_WIDE.pos, g),
    look: lerp3(liveLook, S2_WIDE.look, g),
    fov: t.fov + (S2_WIDE.fov - t.fov) * g,
  };
};
export const S3B_CAM = toCamFn((u: number) => {
  if (u < 0.35) {
    // fase A: dolly pelan ke timur, TATAPAN TETAP DI PINTU (-11,1,3,-0,6) —
    // pintu + penumpang turun tetap terbingkai (bug lama: look menjauh
    // ke (-4,1,-1,6) sehingga pintu meluncur keluar frame kiri).
    const g = smooth(u / 0.35);
    return lerpKey(S3B_DOOR, { pos: [-2.5, 1.7, 2.4] as V3, look: [-11.0, 1.3, -0.6] as V3, fov: 44 }, g);
  }
  // fase B: pan + push-in dari pintu ke wajah Hachi (ujung di atas bangku,
  // y=1,15 — tidak menabrak sandaran bangku). Look menyapu CEPAT (u 0,35-0,65)
  // supaya Hachi sudah terbingkai penuh di f413; posisi dolly halus penuh.
  const g = smooth((u - 0.35) / 0.65);
  const gl = clamp01((u - 0.35) / 0.3);
  const mid = { pos: lerp3([-2.5, 1.7, 2.4], S3B_FACE.pos, g), look: lerp3([-11.0, 1.3, -0.6], S3B_FACE.look, gl), fov: 44 + (S3B_FACE.fov - 44) * g };
  return mid;
}, 323, 132);
export const S4_CAM = toCamFn((u: number) => {
  // crane naik: tinggi lensa 1,3 -> 4,6, jarak tetap 6,5, az 12°.
  // pushIn3d dengan dist sama + elev naik memberi crane murni.
  const g = smooth(u);
  const h = 1.3 + (4.6 - 1.3) * g;
  const el = 12 + 18 * g; // elevasi naik: tatapan turun ke Hachi dari atas
  const az = (12 * Math.PI) / 180;
  const d = 6.5;
  return {
    pos: [0 + d * Math.cos((el * Math.PI) / 180) * Math.sin(az), h, -1.4 + d * Math.cos((el * Math.PI) / 180) * Math.cos(az)] as V3,
    look: [0, 0.5, -1.4] as V3,
    fov: 46,
  };
}, 660, 169);
export const S6_CAM = toCamFn((u: number) => {
  if (u < 0.3) {
    const g = smooth(u / 0.3);
    return lerpKey(S6_TILT_A, S6_TILT_B, g);
  }
  const g = smooth((u - 0.3) / 0.15);
  const o = S6_ORBIT((u - 0.3) / 0.7);
  if (u < 0.45) return lerpKey(S6_TILT_B, o, g);
  return o;
}, 1239, 202);
export const S7C_CAM = toCamFn((u: number) => {
  // crane selesai di f1975 (u = 89/119), lalu HOLD diam sampai f2005.
  const g = smooth(Math.min(1, (u * 119) / 89));
  const a = S7C_TOP, b = S7C_HIGH;
  return {
    pos: [a.pos[0] + (b.pos[0] - a.pos[0]) * g, a.pos[1] + (b.pos[1] - a.pos[1]) * g, a.pos[2] + (b.pos[2] - a.pos[2]) * g] as V3,
    look: [a.look[0] + (b.look[0] - a.look[0]) * g, a.look[1] + (b.look[1] - a.look[1]) * g, a.look[2] + (b.look[2] - a.look[2]) * g] as V3,
    fov: a.fov + (b.fov - a.fov) * g,
  };
}, 1886, 119);
export const CAMS: { a: number; b: number; cam: (f: number) => { pos: V3; look: V3; fov: number } }[] = [
  { a: 0, b: 132, cam: S1_CAM },
  { a: 139, b: 315, cam: S2_CAM_F },
  { a: 323, b: 455, cam: S3B_CAM },
  { a: 460, b: 653, cam: toCamFn(S3A_CAM, 460, 193) },
  { a: 660, b: 829, cam: S4_CAM },
  { a: 836, b: 1232, cam: toCamFn(S5_CAM, 836, 396) },
  { a: 1239, b: 1441, cam: S6_CAM },
  { a: 1448, b: 1667, cam: toCamFn(S7A_CAM, 1448, 219) },
  { a: 1672, b: 1882, cam: toCamFn(S7B_CAM, 1672, 210) },
  { a: 1886, b: 2005, cam: S7C_CAM },
];
export const camAt = (f: number): { pos: V3; look: V3; fov: number } => {
  for (const c of CAMS) if (f >= c.a && f <= c.b) return c.cam(f);
  // di sela shot (gap 5-8 f): tahan kamera shot sebelumnya
  for (let i = CAMS.length - 1; i >= 0; i--) if (f > CAMS[i].b) return CAMS[i].cam(CAMS[i].b);
  return CAMS[0].cam(0);
};
export const keyEnd = (f: number): { pos: V3; look: V3; fov: number } => camAt(f);
export const SHAKES: Record<number, number> = { 8: UNLUCKILY_F };
export const ANGLE_PLAN: { shot: number; angle: string; move: string; curve: string; target: V3; start: V3; end: V3; fov: number; inFrame: string; carry: string; concept: string }[] = [
  { shot: 1, angle: "low", move: "close-up Hachi + Raka berlutut (slow push-in, tanpa reveal)", curve: "sineInOut, creep 8% sepanjang shot", target: [0.1, 0.75, -1.55], start: [0.1, 0.7, 0.8], end: [0.1, 0.7, 0.61], fov: 48, inFrame: "Hachi CU 60-70% three-quarter front, Akita krem-putih + telinga tegak + wajah/mata terbaca dalam 1 dtk, Raka berlutut di kanan Hachi, gerbang tiket + papan SHIBUYA terbaca di belakang", carry: "Hachikō duduk menunggu di gerbang tiket — hook besar jadi jangkar tiap shot berikut", concept: "Anjing dulu, stasiun kemudian: seekor anjing menunggu sembilan tahun" },
  { shot: 2, angle: "side-tracking", move: "tracking mengikuti Ueno + Hachi lalu pull-back wide peron + kereta", curve: "sineInOut (tracking) + sineInOut (pull-back)", target: [-4.5, 1.0, -0.8], start: [-7.0, 1.5, 1.4], end: [0.5, 3.2, 8.2], fov: 50, inFrame: "Tracking: Ueno + Hachi berjalan; pull-back: peron + kereta uap + plaza Shibuya", carry: "Ueno + Hachi (duo berjalan) + kereta 1920-an", concept: "Dari pintu kereta ke plaza: rutinitas sore yang sama setiap hari" },
  { shot: 3, angle: "eye", move: "tilt + tracking mengikuti pintu kereta -> push-in ke wajah Hachi", curve: "sineInOut", target: [-5.5, 1.0, -0.6], start: [-4.2, 1.9, 2.8], end: [1.7, 1.15, 0.7], fov: 40, inFrame: "Pintu kereta terbuka + penumpang turun — Ueno TIDAK ada; wajah Hachi menatap", carry: "Kereta + pintu kosong + Hachi menatap (kilas-balik)", concept: "Kereta datang, profesor tidak pernah turun" },
  { shot: 4, angle: "eye", move: "orbit 30° di plaza (debat)", curve: "sineInOut", target: [0, 1.1, -0.6], start: [-0.75, 1.9, 2.2], end: [0.75, 1.9, 2.2], fov: 50, inFrame: "Raka + Tommy two-shot medium (duo 75% lebar frame), gerbang tiket di belakang", carry: "Raka + Tommy (duo) + gerbang tiket", concept: "Dua kepala beradu di plaza: seekor anjing menunggu seminggu, lalu pergi?" },
  { shot: 5, angle: "high", move: "crane naik pelan di atas gerbang tiket + dissolve musim", curve: "sineInOut", target: [0, 0.5, -1.4], start: [1.32, 1.3, 4.82], end: [1.17, 4.6, 4.11], fov: 46, inFrame: "Hachi + gerbang tiket + hujan → salju → cerah, Hachi tetap di tengah", carry: "Hachi di titik yang sama + gerbang tiket (musim berubah)", concept: "Sembilan tahun di titik yang sama: hujan, salju, matahari" },
  { shot: 6, angle: "eye", move: "push-in lambat di bangku (medium → CU dua wajah + koran)", curve: "sineInOut", target: [1.45, 1.0, 2.2], start: [1.45, 1.67, 6.95], end: [1.45, 1.42, 5.17], fov: 50, inFrame: "Kedua wajah + koran 1932 (headline terbaca) + menara jam di belakang", carry: "Duo + koran 1932 + jam stasiun", concept: "Anjing tidak menghitung hari — mereka menghitung rutinitas" },
  { shot: 7, angle: "eye", move: "tilt-up reveal patung -> orbit 40° mengelilingi duo + patung", curve: "sineInOut", target: [9.5, 1.2, 2.2], start: [9.5, 0.7, 4.6], end: [11.7, 1.6, 4.8], fov: 46, inFrame: "Patung utuh + Hachi tua di sampingnya + kerumunan 1934", carry: "Patung perunggu + Hachi tua", concept: "Tokyo membangunkan patung — dan Hachi berdiri di sampingnya" },
  { shot: 8, angle: "eye", move: "pull-back pelan (medium → wide plaza + patung)", curve: "sineInOut", target: [9.5, 1.0, 1.9], start: [9.5, 1.76, 6.23], end: [9.5, 2.08, 8.01], fov: 46, inFrame: "Duo + patung + Hachi tua berbaring, cahaya hangat → dingin saat Unluckily", carry: "Duo + plaza + patung + Hachi tua berbaring", concept: "Luckily / Unluckily: anjing tua berbaring dan tidak pernah bangun" },
  { shot: 9, angle: "eye", move: "push-in lambat di alun-alun patung (medium → CU dua wajah)", curve: "sineInOut", target: [9.5, 1.05, 2.0], start: [9.5, 1.53, 6.57], end: [9.5, 1.36, 4.98], fov: 50, inFrame: "Kedua wajah + senyum Raka + patung di belakang", carry: "Duo (wajah) + patung", concept: "Sembilan tahun menunggu... dan dia tidak pernah menyerah?" },
  { shot: 10, angle: "high", move: "crane-up pelan di alun-alun patung menatap duo + patung + REST DIAM f1975-2005", curve: "sineInOut, lalu NOL (rest)", target: [9.5, 1.0, 0.5], start: [9.5, 2.5, 8.5], end: [9.5, 5.0, 8.5], fov: 44, inFrame: "Alun-alun utuh + patung + duo kecil + Hachi berjalan menjauh", carry: "Plaza + patung + duo kecil berjalan menjauh", concept: "Duo + Hachi berjalan ke stasiun — lalu kamera diam, cerita selesai" },
];
export const BEATS: Beat[] = [
  { id: 1, kind: "hook" }, { id: 2, kind: "establishing" }, { id: 3, kind: "emosi" },
  { id: 4, kind: "emosi" }, { id: 5, kind: "aksi" }, { id: 6, kind: "emosi" },
  { id: 7, kind: "aksi" }, { id: 8, kind: "emosi" }, { id: 9, kind: "emosi" },
  { id: 10, kind: "penutup" },
];
export const ANGLE_PLAN_AUTO = anglePlan(BEATS);
export { expoInOut };
