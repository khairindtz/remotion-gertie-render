// Dashcam Road — "WHY EVERY DRIVER IN RUSSIA FILMS THE ROAD" (Video 112, True Toon Tales).
// Ricks Clips "Why Drivers Started Filming The Road" (versi kita — ORIGINAL). 1080x1920, 30 fps,
// TOTAL 2011 frame (67,041 dtk — dari audio voice-en/segments.json, 15 segmen).
// Batas scene AKTUAL dari voice-en/segments.json:
//   S1 0.00-3.74 | S2 3.99-9.81 | S3 10.06-18.46 | S4 18.71-25.90
//   S5 26.15-36.12 | S6 36.37-45.33 | S7 45.58-67.04.
//   (S7a deadpan 45.58-50.55, S7b konsekuensi 50.70-60.01, S7c callback
//   60.16-64.62, S7d CTA+fade 64.77-67.04.)
// Dialog windows (segments.json): RAKA S1 f0-112, S3-1 f301-392, S3-2
// f489-553, S5 f1006-1083, S7c f1883-1938; TOMMY S3 f396-484, S5 f931-1001,
// S7c f1804-1879. Lip-sync 4,2 Hz untuk SEMUA dialog. DRIVER + SCAMMER +
// POLISI tidak bicara (hanya mengemudi / melompat / menerima uang / menonton).
// GERBANG RETENSI (aktual, dari words.json): "because" 4,22 dtk (<10 dtk);
// "meteor" (terdengar "media") 6,76 dtk (5-8 dtk); hook "In" 0,0 dtk.
// DUO WAJIB (Kondo 7 Des ~22:22 WIB): TOMMY + RAKA berdua di setiap video.
// RAKA = pemeran utama (pengemudi, kamera mengikutinya); TOMMY = karakter
// utama channel (penumpang). Nama keduanya diucapkan (Raka: "Tommy" S3/S5/S7;
// Tommy: "Raka" S3/S5). DEBAT 3 ronde: S3, S5, S7c.
// KOSTUM CERITA (SHOT_SPEC.md): RAKA = pengemudi musim dingin (jaket puffer
// biru gelap + syal merah + topi rajut). TOMMY = desain v3 resmi (fedora
// khaki + jaket olive + syal rust). DRIVER RUSIA = jaket tebal abu + topi
// ushanka cokelat. SCAMMER = mantel abu panjang + topi hitam. POLISI =
// seragam biru gelap + topi polisi. PEJALAN KAKI LATAR = 10 orang musim dingin.
// KARAKTER 2.98D TETAP: kartu 2D di dunia 3D, kartu 600x1000, sol y=975,
// tinggi ±2,25 m, billboard yaw-only, contact blob, idle (napas/kedip/lip-sync).
// DUNIA: jalan kota Rusia bersalju + Lada biru gelap (hero) di [0,0,0]
// menghadap +x; jalan sepanjang sumbu X (z -3,5..3,5), trotoar z ±(3,5..6,5),
// gedung + pohon birch bersalju + lampu jalan; mobil latar; langit pagi
// biru pucat; meteorit S2 (bola api + jejak asap ganda); kota senja S7b.
// KONSEP KAMERA (SHOT_SPEC.md): satu kamera terus menunggangi mobil Raka —
// dunia lewat dari balik kaca depan; meteorit dan penipu datang lewat
// gerakan kamera, bukan lewat cut acak.
// FOV: wide 50 / medium 45-50 / close-up 35-40. Half-FOV horizontal 9:16
// cuma ~13° — karakter >±0,5 m dari sumbu kamera di 2-4 m ke depan jatuh
// di luar frame. Hitung posisi dari kode.
import {
  lowAngle, highAngle, pushIn3d, ots, toCamFn, trackingSide, orbit3d, craneUp,
  anglePlan,
} from "./camera3d";
import type { Beat, AngleChoice } from "./camera3d";

export const FPS = 30;
export const TOTAL = 2011; // 67,041 dtk x 30 fps (67,041*30 = 2011,23 -> 2011)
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
    name: "Raka (pengemudi, pemeran utama)", body: "#1f3a5f", legs: "#3a3630", shoes: "#2a2018",
    skin: "#FFE0BD", hat: "quiff", hatColor: "#241a12", hair: "#241a12",
    brow: "#241a12", browThick: 0.04, buttons: "#c9a227", pocket: "#f7f5ef", scale: 0.97,
  },
  tommy: {
    name: "Tommy (penumpang)", body: "#9c8a58", legs: "#4a4238", shoes: "#3B2F2F",
    skin: "#FFE0BD", hat: "fedora", hatColor: "#6B6046",
    brow: "#17121a", browThick: 0.04, buttons: "#B08D3E", pocket: "#f2e8d5", scale: 1.0,
  },
  driver: {
    name: "Pengemudi Rusia", body: "#6a6f75", legs: "#3a3630", shoes: "#2a2320",
    skin: "#FFE0BD", hat: "cap", hatColor: "#6d4c2f",
    brow: "#241a12", browThick: 0.04, buttons: "#c9a227", pocket: "#f7f2e8", scale: 1.0,
  },
  scammer: {
    name: "Penipu tabrak-lari", body: "#5a5a60", legs: "#3a3630", shoes: "#2a2320",
    skin: "#E8B88A", hat: "cap", hatColor: "#1f1a16",
    brow: "#241a12", browThick: 0.04, buttons: "#c9a227", pocket: "#f7f2e8", scale: 1.0,
  },
  police: {
    name: "Polisi lalu lintas", body: "#1f2a4a", legs: "#1f2a30", shoes: "#2a2018",
    skin: "#FFE0BD", hat: "captain", hatColor: "#1f2a4a",
    brow: "#241a12", browThick: 0.04, buttons: "#c9a227", pocket: "#f7f2e8", scale: 1.0,
  },
  warga: {
    name: "Pejalan kaki latar (musim dingin)", body: "#5a6a8a", legs: "#3a3630", shoes: "#2a2320",
    skin: "#FFE0BD", hat: "hair", hatColor: "#241a12",
    brow: "#241a12", browThick: 0.03, scale: 0.95,
  },
};
export const charDef = (id: string): CharDef => {
  const c = CHARACTERS[id];
  if (!c) throw new Error(`CharDef tidak dikenal: "${id}" — karakter hilang diam-diam dilarang`);
  return c;
};

// ---------------- CastGroup slots ----------------
export const SLOTS: { pos: V3; rotY: number }[] = [
  { pos: [1.8, 0, 2.2], rotY: 0.25 },
  { pos: [2.9, 0, 2.4], rotY: -0.3 },
  { pos: [4.5, 0, 4.4], rotY: 0.4 },
  { pos: [7.0, 0, 2.0], rotY: -0.4 },
];
export type CastMember = { who: string; action: string; pos?: V3; rotY?: number; scale?: number };
export const CAST: Record<number, CastMember[]> = {
  1: [{ who: "raka", action: "point", pos: [1.8, 0, 2.2], rotY: 0 }],
  2: [
    { who: "raka", action: "idle", pos: [1.8, 0, 2.2], rotY: 0 },
    { who: "tommy", action: "idle", pos: [2.9, 0, 2.4], rotY: 0 },
  ],
  3: [
    { who: "raka", action: "point", pos: [1.8, 0, 2.2], rotY: -0.3 },
    { who: "tommy", action: "cross", pos: [2.9, 0, 2.4], rotY: 0.3 },
  ],
  4: [
    { who: "scammer", action: "jump", pos: [4.5, 0, 0.7], rotY: 0 },
    { who: "driver", action: "idle", pos: [6.5, 0, 0.8], rotY: 0 },
    { who: "police", action: "idle", pos: [7.0, 0, 2.0], rotY: 0 },
  ],
  5: [
    { who: "raka", action: "point", pos: [2.6, 0, 2.0], rotY: 0 },
    { who: "tommy", action: "shock", pos: [2.9, 0, 2.4], rotY: 0.3 },
  ],
  6: [
    { who: "police", action: "idle", pos: [7.0, 0, 2.0], rotY: 0 },
    { who: "scammer", action: "walk", pos: [9.0, 0, 3.0], rotY: 0 },
  ],
  7: [
    { who: "raka", action: "idle", pos: [1.8, 0, 2.2], rotY: 0 },
    { who: "tommy", action: "idle", pos: [2.9, 0, 2.4], rotY: 0 },
  ],
  8: [],
  9: [
    { who: "raka", action: "grin", pos: [1.8, 0, 2.2], rotY: 0 },
    { who: "tommy", action: "grin", pos: [2.9, 0, 2.4], rotY: 0 },
  ],
  10: [
    { who: "raka", action: "idle", pos: [1.8, 0, 2.2], rotY: 0 },
    { who: "tommy", action: "idle", pos: [2.9, 0, 2.4], rotY: 0 },
  ],
};
export const castFor = (id: number): (CastMember & { pos: V3; rotY: number })[] =>
  (CAST[id] ?? []).map((m, i) => {
    charDef(m.who);
    const slot = SLOTS[i % SLOTS.length];
    return { ...m, pos: m.pos ?? slot.pos, rotY: m.rotY ?? slot.rotY };
  });

// ---------------- world layout (metres; jalan y=0, trotoar y=0,12) ----------------
// Jalan sepanjang sumbu X (z -3,5..3,5) | trotoar z ±(3,5..6,5) | gedung
// z ±(7..14) | pohon birch di trotoar | Lada hero di [0,0,0] menghadap +x
// (panjang 4,07, lebar 1,61, tinggi 1,38) | mobil latar maroon di [9,5,0,-0,5]
// | dashcam di kaca depan [0,8,1,25,-0,1] | meteorit di langit (-30,55,-25).
export const ROAD_Z: [number, number] = [-3.5, 3.5];
export const ROAD_Y = 0;
export const SIDEWALK_Y = 0.12;
export const CAR_POS: V3 = [0, 0, 0];
export const CAR2_POS: V3 = [9.5, 0, -0.5];
export const DASHCAM_POS: V3 = [0.8, 1.25, -0.1]; // di permukaan DALAM kaca depan (kaca di x≈0,84 pada y=1,25)
export const METEOR_POS: V3 = [-25, 40, -2];
export const SCAMMER_START: V3 = [4.5, 0, 4.4];
export const SCAMMER_FALL: V3 = [4.5, 0, 0.7];
export const POLICE_POS: V3 = [7.0, 0, 2.0];
export const DRIVER_POS: V3 = [8.5, 0, -1.0];
// compat names (world.ts/cast.ts pola pabrik)
export const CAMP: [number, number] = [1.2, 0.9];
export const TABLE_POS: [number, number] = [0, 1.2];
export const GATE_X = -11; export const FLAG_X = 11; export const FLAG_Z = 3;
export const SIGN_X = -11; export const ARSENAL_X = 11;

// ---------------- story beats (frames at 30 fps, from segments.json) ----------------
export const RAKA_S1_W = 0;       // S1 hook "In Russia..." mulai
export const RAKA_S1_END = 112;   // S1 selesai (3,74 dtk)
export const RAKA_S3A_W = 301;    // S3 Raka-1 "A space rock..." mulai
export const RAKA_S3A_END = 392;
export const TOMMY_S3_W = 396;    // S3 Tommy "A camera won't stop..." mulai
export const TOMMY_S3_END = 484;
export const RAKA_S3B_W = 489;    // S3 Raka-2 "No. But it stops the lie..." mulai
export const RAKA_S3B_END = 553;
export const TOMMY_S5_W = 931;    // S5 Tommy "A camera as a witness?..." mulai
export const TOMMY_S5_END = 1001;
export const RAKA_S5_W = 1006;    // S5 Raka "Sad? Watch this, Tommy..." mulai
export const RAKA_S5_END = 1083;
export const TOMMY_S7_W = 1804;   // S7c Tommy "So the camera watches..." mulai
export const TOMMY_S7_END = 1879;
export const RAKA_S7_W = 1883;    // S7c Raka "The road behaves..." mulai
export const RAKA_S7_END = 1938;
export const METEOR_F = 208;      // kata "exploded" (6,94 dtk) — bola api + ledakan
export const BRAKE_F = 599;       // kata "jumps" (19,96 dtk) — rem + klakson + penipu melompat
export const MUSIC_STOP = 1367;   // musik berhenti total (45,58 dtk) — deadpan S7
export const CTA_W = 1943;        // "Subscribe," mulai (64,77 dtk)
export const SUBSCRIBE = 1943;
export const SHARE_LAST = 2011;   // kata terakhir "blinks." (67,04 dtk)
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
export const LIGHTNING_F = METEOR_F;
export const POUR_F = 1006;
export const SPOON_F = 600;

// ---------------- animated world state ----------------
export const FLASHES: number[] = [];
/** TIDAK ADA flash putih (aturan kecerahan rata): meteorit = bola api 3D +
 *  jejak asap + boost cahaya hangat, BUKAN overlay putih. */
export const flashAt = (_f: number): number => 0;
export const flashU = flashAt;
export const fogAt = (_f: number): number => 0;
export const gateOpenAt = (_f: number): number => 0;
export const flagDropAt = (_f: number): number => 0;
/** Salju: 1 normal S1-S6, 0,3 reda S7 (f1520+), 0 saat rest akhir. */
export const snowAt = (f: number): number => (f >= 1981 ? 0 : f >= 1520 ? 0.3 : 1);
export const rainAt = snowAt;
export const candleAt = (f: number): number => 0.85 + 0.15 * Math.sin(f * 0.35) + 0.05 * Math.sin(f * 1.3);
export const fireAt = candleAt;
export const furnaceAt = candleAt;
export const emberAt = candleAt;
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
export const franklinTalking = (_f: number): boolean => false;
export const kaptenTalking = (_f: number): boolean => false;
export const driverTalking = (_f: number): boolean => false;
export const scammerTalking = (_f: number): boolean => false;
export const policeTalking = (_f: number): boolean => false;
/** plain fade-out (S7d tail f1979-2011). */
export const fadeAt = (f: number): number => {
  if (f < 1979) return 0;
  if (f >= TOTAL) return 1;
  return smooth((f - 1979) / 32);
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
/** Salju di tanah: datar (0,02) — jalan bersalju bertekstur, bukan ombak. */
export const waveHeightAt = (_f: number): number => 0.02;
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
/** RAKA: di depan mobil hero sepanjang video (kecuali S4 cutaway penipuan,
 *  ia tetap di tempat — kamera yang pindah). S5 ia maju ke ujung DEPAN mobil
 *  [2,6,0,2,0] (bukan [1,6,0,2,0]) supaya jalur kamera S5 (push-in ke dashcam
 *  dari tenggara) tidak menembus kartu karakternya — jarak terdekat jalur ke
 *  Raka 0,73 m (f940, dihitung proyeksi NDC 10 Des 2026); di [1,6,0,2,0]
 *  jalur itu menembus kepalanya (f950). */
const RAKA_KEYS: Key[] = [
  { f: 0, p: [1.8, 0, 2.2] }, { f: 783, p: [1.8, 0, 2.2] },
  { f: 784, p: [2.6, 0, 2.0] }, { f: 1083, p: [2.6, 0, 2.0] },
  { f: 1090, p: [1.8, 0, 2.2] }, { f: 2011, p: [1.8, 0, 2.2] },
];
export const rakaAt = (f: number): V3 => lerpKeys(RAKA_KEYS)(f);
const TOMMY_KEYS: Key[] = [
  { f: 0, p: [2.9, 0, 2.4] }, { f: 2011, p: [2.9, 0, 2.4] },
];
export const tommyAt = (f: number): V3 => lerpKeys(TOMMY_KEYS)(f);
/** DRIVER RUSIA: di mobil maroon [8,5,0,-1,0]; S4 keluar mendekati penipu. */
const DRIVER_KEYS: Key[] = [
  { f: 0, p: [8.5, 0, -1.0] }, { f: 560, p: [8.5, 0, -1.0] },
  { f: 620, p: [6.5, 0, 0.8] }, { f: 777, p: [6.5, 0, 0.8] },
  { f: 784, p: [8.5, 0, -1.0] }, { f: 2011, p: [8.5, 0, -1.0] },
];
export const driverAt = (f: number): V3 => lerpKeys(DRIVER_KEYS)(f);
export const franklinAt = driverAt;
/** SCAMMER: trotoar [4,5,0,4,4] -> MELOMPAT ke jalan [4,5,0,0,7] f600-660
 *  (saat kata "jumps" f599) -> berbaring f660-1359 -> berjalan pergi S6. */
const SCAMMER_KEYS: Key[] = [
  { f: 0, p: [4.5, 0, 4.4] }, { f: 599, p: [4.5, 0, 4.4] },
  { f: 660, p: [4.5, 0, 0.7] }, { f: 1359, p: [4.5, 0, 0.7] },
  { f: 1400, p: [9.0, 0, 3.0] }, { f: 2011, p: [12.0, 0, 4.5] },
];
export const scammerAt = (f: number): V3 => lerpKeys(SCAMMER_KEYS)(f);
/** Penipu berbaring (jatuh) f660-1359 — kartu di-roll 90° (terbaring). */
export const scammerFallen = (f: number): boolean => f >= 660 && f < 1360;
export const scammerJumping = (f: number): boolean => f >= 599 && f < 660;
const POLICE_KEYS: Key[] = [
  { f: 0, p: [7.0, 0, 2.0] }, { f: 2011, p: [7.0, 0, 2.0] },
];
export const policeAt = (f: number): V3 => lerpKeys(POLICE_KEYS)(f);
export const kaptenAt = policeAt;
export const walkXAt = (f: number): number => rakaAt(f)[0];

// ---------------- expressions per shot ----------------
export const rakaExpr = (f: number): string =>
  f < 112 ? "neutral" : f < 294 ? "stern" : f < 553 ? "stern" : f < 777 ? "neutral"
  : f < 926 ? "stern" : f < 1001 ? "shock" : f < 1083 ? "stern" : f < 1359 ? "neutral"
  : f < 1516 ? "neutral" : f < 1800 ? "neutral" : f < 1938 ? "grin" : "neutral";
export const tommyExpr = (f: number): string =>
  f < 294 ? "neutral" : f < 553 ? "stern" : f < 777 ? "neutral"
  : f < 926 ? "neutral" : f < 1001 ? "shock" : f < 1083 ? "shock" : f < 1359 ? "stern"
  : f < 1516 ? "neutral" : f < 1800 ? "neutral" : f < 1938 ? "grin" : "neutral";
export const franklinExpr = (f: number): string => "neutral";
export const kaptenExpr = (f: number): string => "stern";
export const driverExpr = franklinExpr;
export const policeExpr = kaptenExpr;
export const scammerExpr = (f: number): string => (f >= 660 && f < 1360 ? "shock" : "stern");

// ---------------- dashcam / meteor ----------------
export type CanState = { visible: boolean; pouring: boolean; tilt: number };
/** Dashcam: SELALU terlihat (prop kunci di kaca depan mobil hero). */
export const oilCanAt = (_f: number): CanState => ({ visible: true, pouring: false, tilt: 0 });
export const dashcamAt = oilCanAt;
/** Meteorit S2: bola api + jejak asap ganda terlihat f119-294; kilau
 *  memuncak di kata "exploded" f208, lalu meredup. */
export const meteorAt = (f: number): number => {
  if (f < 119 || f >= 294) return 0;
  if (f < METEOR_F) return smooth((f - 119) / (METEOR_F - 119));
  return 1 - 0.7 * smooth((f - METEOR_F) / 86);
};
export const spoonAt = (_f: number): { visible: boolean; pouring: boolean } => ({ visible: false, pouring: false });
export const pondSheenAt = (_f: number): number => 0;
export const pourSheenAt = (_f: number): number => 0;
export const macroSheenAt = (_f: number): number => 0;
export const calmSheenAt = (_f: number): number => 0;
export const shoeAt = (_f: number) => ({ visible: false, x: 0, y: 0, z: 0, rot: 0 });
export const ballAt = shoeAt;
export const kiteAt = shoeAt;
export const bannerAt = (_f: number) => ({ visible: false, y: -0.5, sway: 0 });

// ---------------- crowd (pejalan kaki di trotoar, 2.98D) ----------------
export const crowdPos = (i: number): [number, number] => {
  const xs = [-6, -4, -2, 4, 6, 8];
  const zs = [4.8, -4.8, 5.2, -5.0, 4.6, -4.6];
  return [xs[i % xs.length], zs[i % zs.length]];
};
export const porchPos = (i: number): [number, number] => crowdPos(i);
/** Pejalan kaki latar di trotoar (z ±4,6..5,2) — JAUH dari jalan supaya
 *  tidak menghalangi mobil / penipu; tidak di garis pandang S3/S5. */
export const DECK_CREW: [number, number][] = [
  [-8, 4.8], [-5, -4.8], [-3, 5.2], [3, -5.0], [5.5, 4.6], [7, -4.6],
  [-10, -5.0], [10, 5.0], [-1, -4.8], [12, -5.2],
];
export const PIER_CREW: [number, number][] = [
  [-6, 4.8], [-4, -4.8], [-2, 5.2], [4, -5.0], [6, 4.6],
];
export const CROWD: [number, number][] = DECK_CREW;

// ---------------- camera shake / rest ----------------
/** Camera shake: 0 kecuali saat ledakan meteorit (f208) — guncang lalu
 *  decay 14 f; dan saat rem S4 (f599) — guncang kecil 10 f. */
export const shakeAt = (f: number): number => {
  const d1 = f - METEOR_F;
  if (d1 >= 0 && d1 <= 14) return (1 - d1 / 14) * 0.6;
  const d2 = f - BRAKE_F;
  if (d2 >= 0 && d2 <= 10) return (1 - d2 / 10) * 0.4;
  return 0;
};
/** Onetake float envelope: 1 normal, smoothstep ke 0 dalam 12 f sebelum rest,
 *  0 selama rest (kamera DIAM TOTAL f1981-2011). */
export const floatEnv = (f: number): number => {
  if (f >= REST.a) return 0;
  if (f >= REST.a - 12) {
    const u = (f - (REST.a - 12)) / 12;
    return 1 - (u * u * (3 - 2 * u));
  }
  return 1;
};
/** Rest benar (Onetake): S7d kamera DIAM TOTAL f1981-2011 (30 f, 1 dtk),
 *  crane selesai f1981, lalu hold diam sambil mobil melaju ke matahari. */
export const REST = { a: 1981, b: 2011 };

// ---------------- SHOTS ----------------
export type ShotDef = {
  n: number; a: number; b: number; light: "storm" | "calm";
  crowd?: "hook" | "ship" | "debate" | "pond" | "pour" | "macro" | "calm" | "lifeboat" | "callback" | "cta";
  onetake?: { carry: string; inFrame: string; concept: string };
  sunDiscAz?: number; sunDiscEl?: number;
};
export const SHOTS: ShotDef[] = [
  { n: 1, a: 0, b: 112, light: "storm", crowd: "hook",
    onetake: { carry: "Raka + mobil Lada + dashcam — hook besar jadi jangkar tiap shot berikut",
      inFrame: "Raka close-up 65%, wajah besar + mobil Lada + dashcam di kaca depan",
      concept: "Wajah dulu, mobil kemudian: pengemudi Rusia memfilmkan jalan" } },
  { n: 2, a: 119, b: 294, light: "storm", crowd: "ship",
    onetake: { carry: "Mobil + jalan bersalju (lokasi sama) — kamera naik ke langit meteorit",
      inFrame: "Mobil + bola api + jejak asap ganda di langit",
      concept: "Dari jalan naik ke langit: kamera yang dipasang lawan penipu malah merekam batu angkasa" } },
  { n: 3, a: 301, b: 553, light: "storm", crowd: "debate",
    onetake: { carry: "Raka + Tommy (duo) dari S2 berdebat di depan mobil",
      inFrame: "Raka vs Tommy berhadapan, dashcam di kaca depan, pejalan kaki di belakang",
      concept: "Dua kepala beradu di jalan bersalju: kamera melawan meteor atau kecelakaan?" } },
  { n: 4, a: 561, b: 777, light: "storm", crowd: "pond",
    onetake: { carry: "Mobil + jalan (lokasi sama) — cutaway persimpangan penipuan",
      inFrame: "Penipu melompat + jatuh berbaring + mobil maroon + polisi",
      concept: "Satu lompatan pura-pura: penipu jatuh, pengemudi disalahkan" } },
  { n: 5, a: 784, b: 1083, light: "storm", crowd: "pour",
    onetake: { carry: "Dashcam (prop sama) — Raka menunjuk kotak hitam di kaca depan",
      inFrame: "Layar dashcam + lampu REC merah + jari Raka menunjuk",
      concept: "Satu kotak hitam kecil: saksi yang tidak pernah berkedip" } },
  { n: 6, a: 1090, b: 1359, light: "storm", crowd: "macro",
    onetake: { carry: "Layar dashcam (subjek sama) — dari CU layar ke wide jalan",
      inFrame: "Timestamp + rekaman + polisi menonton + penipu berjalan pergi",
      concept: "Sedekat layar: rekaman + timestamp membongkar kebohongan" } },
  { n: 7, a: 1367, b: 1516, light: "storm", crowd: "calm",
    onetake: { carry: "Duo + mobil — jalan tenang, salju reda",
      inFrame: "Duo + jalan tenang bersalju + salju reda",
      concept: "Luckily / Unluckily: satu kamera mengubah satu negara jadi saksi" } },
  { n: 8, a: 1520, b: 1800, light: "calm", crowd: "lifeboat",
    onetake: { carry: "Jalan + mobil-mobil — kota modern senja",
      inFrame: "≥5 mobil + titik REC merah di kaca depan + gedung senja",
      concept: "Dari satu mobil ke seluruh kota: kotak hitam kecil naik ke mana-mana" } },
  { n: 9, a: 1804, b: 1938, light: "calm", crowd: "callback",
    onetake: { carry: "Duo (wajah) — debat penutup jalan yang berperilaku",
      inFrame: "Kedua wajah + senyum Raka",
      concept: "Kamera mengawasi, jalan berperilaku: dua wajah, satu jawaban" } },
  { n: 10, a: 1943, b: 2011, light: "calm", crowd: "cta",
    sunDiscAz: -11, sunDiscEl: 10,
    onetake: { carry: "Mobil + jalan bersalju — melaju ke matahari musim dingin, lalu diam",
      inFrame: "Mobil utuh + matahari + salju",
      concept: "Mobil melaju tenang ke matahari — lalu kamera diam, cerita selesai" } },
];
export const XFADE: Record<number, number> = {};
export const shotAt = (f: number): number => {
  for (let i = SHOTS.length - 1; i >= 0; i--) if (f >= SHOTS[i].a) return SHOTS[i].n;
  return 1;
};
export const lightAt = (f: number): "storm" | "calm" => (f < 1520 ? "storm" : "calm");
export const layersAt = (f: number): number => {
  if (f < 0 || f >= TOTAL) return -1;
  return 0;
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
export const CAMERA_CONCEPT = "Satu kamera terus menunggangi mobil Raka — dunia lewat dari balik kaca depan; meteorit dan penipu datang lewat gerakan kamera, bukan lewat cut acak.";

// ---------------- camera ----------------
export const S1_CU = lowAngle([1.8, 0, 2.2], 4.4, 1.7, { azDeg: 35, lookY: 1.35, fov: 38, creep: 0.10 });
// S2: crane dari langit (bola api + asap) turun ke medium mobil + duo menengadah.
export const S2_HIGH = { pos: [2, 9, -7] as V3, look: [-25, 40, -2] as V3, fov: 50 };
export const S2_LOW = { pos: [-2, 2.5, -4] as V3, look: [1.8, 1.2, 2.2] as V3, fov: 50 };
export const S3_CAM = orbit3d([2.35, 0, 2.3], 5.2, 2.4, 30, 11.4, { startAzDeg: -25, lookY: 1.1, fov: 48 });
// S4: tracking penipu — DARI BARAT, menatap ke timur sepanjang jalan.
// Pelajaran f650 v2 (10 Des 2026): kamera dari utara/selatan TIDAK PERNAH
// muat — mobil maroon (panjang 4 m, x 7,5..11,5) + penipu + polisi membentang
// 7 m melintang sumbu pandang, half-FOV horizontal 9:16 cuma ~13°. Dari barat,
// bentangan itu jadi KEDALAMAN (sumbu pandang), bukan lebar — semua subjek
// muat (dihitung proyeksi NDC: ALL IN f561–f777, termasuk penipu di trotoar
// f561–f590 berkat look z=1,2 di HIGH). HIGH wide persimpangan -> LOW medium.
export const S4_HIGH = { pos: [-4, 5, 5] as V3, look: [7, 0.8, 1.2] as V3, fov: 50 };
export const S4_LOW = { pos: [0, 2.8, 5] as V3, look: [7, 0.8, 0.3] as V3, fov: 48 };
// S5: push-in Raka menunjuk -> CU dashcam (layar + REC). Kamera masuk ke DALAM
// kabin (kabin Lada TERBUKA sejak remodel 10 Des 2026 — bukan kotak biru padat;
// jalur masuk LEWAT KACA DEPAN transparan, bukan menembus dinding/atap).
// PELAJARAN render v1 (frame @33 dtk / f1005): lerp LURUS dari [4,2.2,5]
// menembus ATAP (y 1,39-1,45) — frame penuh permukaan atap/kap, dashcam
// tidak terlihat, Raka kecil. Karena itu jalur posisi BEZIER KUBIK lewat
// C1 (3,2,2.5) di selatan Raka (jarak min 0,80 m, fly-by) lalu C2 (1,1.3,0)
// di atas kap, masuk kabin lewat kaca depan (x 0,88, z ~0,2 — jauh dari
// dashcam z -0,1 + pilar A z ±0,68). Dihitung NDC 10 Des 2026 (smoothstep!):
// tanpa clip atap, layar tengah dari f963, terbaca penuh dari f1010
// (kamera di barat layar).
// Tatapan converge CEPAT u 0,50-0,58 (bukan 0,45-0,85): kamera sudah 0,4 m
// dari layar di f1000 — lg 0,95 saja = layar 18° di luar FOV (kamera dekat,
// FOV efektif sempit). Layar baru tengah kalau lg = 1,0 SEBELUM masuk kabin.
// Converge cepat juga supaya tatapan tidak lama menatap ATAP saat pan
// (lerp Raka->layar melewati atap; f950 render v1 penuh atap).
export const S5_START = { pos: [4.0, 2.2, 5.0] as V3, look: [2.6, 1.7, 2.0] as V3, fov: 44 };
export const S5_END = { pos: [0.25, 1.28, 0.15] as V3, look: [0.74, 1.25, -0.1] as V3, fov: 35 };
// S6: zoom-through CU layar dashcam -> pull-back wide jalan. Makro sampai u=0,25,
// lalu pull-back CEPAT (1-(1-v)^2) ke wide BARAT [-6,4,5] — dari barat, penipu +
// polisi + pengemudi + mobil maroon sebaris sepanjang sumbu pandang (ALL IN,
// dihitung NDC); wide selatan gagal karena gedung z 7..14 memblokir pandangan.
// Kamera keluar kabin lewat atas bagasi (y 1,84 di x=-1,15, bagasi cuma 1,09).
export const S6_MACRO = { pos: [0.3, 1.25, 0.15] as V3, look: [0.74, 1.25, -0.1] as V3, fov: 35 };
export const S6_WIDE = { pos: [-6, 4, 5] as V3, look: [7, 0.8, 0.5] as V3, fov: 48 };
// S7a: pull-back pelan medium -> wide duo + jalan tenang.
export const S7A_CAM = pushIn3d([2.35, 0, 2.3], 5, 8.5, 5.23, { azDeg: 15, elevDeg: 15, lookY: 1.0, fov: 45 });
// S7b: fly-over kota senja — drone RENDAH di atas jalan (z 5..6, di atas
// trotoar, TIDAK masuk gedung z 7..14), menatap ke timur sepanjang jalan:
// mobil-mobil berjejer surut sepanjang sumbu vertikal frame 9:16 (5-6 mobil
// per frame, dihitung NDC; V1/V3/V4 dari ketinggian 14-16 m cuma muat 0-2 mobil
// karena half-FOV horizontal cuma ~13°).
export const S7B_TOP = { pos: [-16, 10, 5] as V3, look: [10, 0.5, 0] as V3, fov: 52 };
export const S7B_SHIP = { pos: [2, 12, 6] as V3, look: [18, 0.5, 0] as V3, fov: 52 };
// S7c: push-in lambat medium -> CU dua wajah.
export const S7C_CAM = pushIn3d([2.35, 0, 2.3], 5, 3.6, 3.83, { azDeg: 30, elevDeg: 15, lookY: 1.0, fov: 40 }); // az 30 (bukan 0): az 0 = tepat di selatan target = segaris dengan birch (2,4,5,6) — kamera akhir [2,35,1,99,5,98] cuma 0,38 m dari batang birch (f1900 v3: frame penuh batang krem). az 30 → jarak terdekat ke birch 1,67 m, kedua kepala tetap IN (Raka -0,53/+0,67, Tommy +0,65/+0,66, dihitung NDC 10 Des 2026).
// S7d: crane naik pelan + REST DIAM f1981-2011.
// PELAJARAN render v1 (frame @65 dtk / f1950): crane lama dist 30 az 25
// = kamera (13,7,3-7,27,2) di SELATAN gedung (z 7..14, tinggi 8-15 m) —
// pandangan ke mobil TERHALANG fasad gedung, frame cuma gedung + salju.
// Kamera HARUS di koridor jalan (z -7..7) atau di atas gedung. Baru:
// dist 6 az 280 = kamera (-4,91,2,5-4,1,04) di jalan, barat mobil,
// menatap ke timur — mobil utuh di tengah-bawah + maroon di latar
// (dihitung NDC 10 Des 2026). Matahari (el 10°, NNW) TIDAK masuk frame:
// ngarai jalan memblokir matahari rendah dari level jalan, dan kamera
// tinggi melihat ke bawah melewatinya — akhir bersih mobil + jalan.
// (Tidak ada mobil latar di x -8..0, bg terdekat (-6,-1,2) di belakang kamera.)
export const S7D_CRANE = craneUp([1, 0, 0], 2.5, 4.0, 1.47, { dist: 6, azDeg: 280, lookY: 1.0, fov: 44 });

const lerpCam = (a: { pos: V3; look: V3; fov: number }, b: { pos: V3; look: V3; fov: number }, g: number) => ({
  pos: [a.pos[0] + (b.pos[0] - a.pos[0]) * g, a.pos[1] + (b.pos[1] - a.pos[1]) * g, a.pos[2] + (b.pos[2] - a.pos[2]) * g] as V3,
  look: [a.look[0] + (b.look[0] - a.look[0]) * g, a.look[1] + (b.look[1] - a.look[1]) * g, a.look[2] + (b.look[2] - a.look[2]) * g] as V3,
  fov: a.fov + (b.fov - a.fov) * g,
});
export const S1_CAM = toCamFn((u: number) => S1_CU(u), 0, 112);
export const S2_CAM = toCamFn((u: number) => {
  // Kamera menahan tatapan ke meteorit sampai puncaknya (f198), baru crane
  // turun ke duo — kalau lerp langsung, meteorit keburu keluar frame.
  const v = Math.max(0, (u - 0.45) / 0.55);
  const g = 1 - Math.pow(1 - v, 1.6);
  return lerpCam(S2_HIGH, S2_LOW, g);
}, 119, 175);
export const S4_CAM = toCamFn((u: number) => lerpCam(S4_HIGH, S4_LOW, smooth(u)), 561, 216);
export const S5_CAM = toCamFn((u: number) => {
  const t = smooth(u);
  // Bezier kubik START -> C1 -> C2 -> END (lihat komentar S5 di atas).
  const mt = 1 - t;
  const pos: V3 = [
    mt * mt * mt * S5_START.pos[0] + 3 * mt * mt * t * 3.0 + 3 * mt * t * t * 1.0 + t * t * t * S5_END.pos[0],
    mt * mt * mt * S5_START.pos[1] + 3 * mt * mt * t * 2.0 + 3 * mt * t * t * 1.30 + t * t * t * S5_END.pos[1],
    mt * mt * mt * S5_START.pos[2] + 3 * mt * mt * t * 2.5 + 3 * mt * t * t * 0.0 + t * t * t * S5_END.pos[2],
  ];
  const lg = smooth(clamp01((u - 0.50) / 0.08));
  return {
    pos,
    look: [
      S5_START.look[0] + (S5_END.look[0] - S5_START.look[0]) * lg,
      S5_START.look[1] + (S5_END.look[1] - S5_START.look[1]) * lg,
      S5_START.look[2] + (S5_END.look[2] - S5_START.look[2]) * lg,
    ] as V3,
    fov: S5_START.fov + (S5_END.fov - S5_START.fov) * t,
  };
}, 784, 299);
export const S6_CAM = toCamFn((u: number) => {
  if (u < 0.25) {
    const g = smooth(u / 0.25);
    return lerpCam(S6_MACRO, { pos: [0.1, 1.28, 0.1] as V3, look: [0.74, 1.25, -0.1] as V3, fov: 35 }, g);
  }
  const v = (u - 0.25) / 0.75;
  const g = 1 - (1 - v) * (1 - v);
  return lerpCam({ pos: [0.1, 1.28, 0.1] as V3, look: [0.74, 1.25, -0.1] as V3, fov: 35 }, S6_WIDE, g);
}, 1090, 269);
export const S7B_CAM = toCamFn((u: number) => lerpCam(S7B_TOP, S7B_SHIP, smooth(u)), 1520, 280);
export const S7D_CAM = toCamFn((u: number) => S7D_CRANE(Math.min(1, (u * 68) / 38)), 1943, 68);
export const CAMS: { a: number; b: number; cam: (f: number) => { pos: V3; look: V3; fov: number } }[] = [
  { a: 0, b: 112, cam: S1_CAM },
  { a: 119, b: 294, cam: S2_CAM },
  { a: 301, b: 553, cam: toCamFn(S3_CAM, 301, 252) },
  { a: 561, b: 777, cam: S4_CAM },
  { a: 784, b: 1083, cam: S5_CAM },
  { a: 1090, b: 1359, cam: S6_CAM },
  { a: 1367, b: 1516, cam: toCamFn(S7A_CAM, 1367, 149) },
  { a: 1520, b: 1800, cam: S7B_CAM },
  { a: 1804, b: 1938, cam: toCamFn(S7C_CAM, 1804, 134) },
  { a: 1943, b: 2011, cam: S7D_CAM },
];
export const camAt = (f: number): { pos: V3; look: V3; fov: number } => {
  for (const c of CAMS) if (f >= c.a && f <= c.b) return c.cam(f);
  for (let i = CAMS.length - 1; i >= 0; i--) if (f > CAMS[i].b) return CAMS[i].cam(CAMS[i].b);
  return CAMS[0].cam(0);
};
export const keyEnd = (f: number): { pos: V3; look: V3; fov: number } => camAt(f);
export const SHAKES: Record<number, number> = { 2: METEOR_F, 4: BRAKE_F };
export const ANGLE_PLAN: { shot: number; angle: string; move: string; curve: string; target: V3; start: V3; end: V3; fov: number; inFrame: string; carry: string; concept: string }[] = [
  { shot: 1, angle: "low", move: "close-up ditahan (slow push-in, tanpa reveal)", curve: "sineInOut creep 10% sepanjang shot", target: [1.8, 1.35, 2.2], start: [4.32, 1.7, 5.8], end: [4.1, 1.7, 5.6], fov: 38, inFrame: "Raka close-up 65-70% sepanjang hook, wajah + mobil Lada + dashcam terbaca dalam 1 dtk", carry: "Raka + mobil Lada + dashcam — hook besar jadi jangkar tiap shot berikut", concept: "Wajah dulu, mobil kemudian: pengemudi Rusia memfilmkan jalan" },
  { shot: 2, angle: "high", move: "crane-down (langit meteorit ~9 m → medium mobil)", curve: "ease dipercepat 1-(1-u)^1,6", target: [1.8, 1.2, 2.2], start: [2, 9, -7], end: [-2, 2.5, -4], fov: 50, inFrame: "Bola api + jejak asap ganda di langit, lalu mobil + duo menengadah", carry: "Mobil + jalan bersalju (lokasi sama) — kamera naik ke langit meteorit", concept: "Dari jalan naik ke langit: kamera lawan penipu malah merekam batu angkasa" },
  { shot: 3, angle: "eye", move: "orbit 30°", curve: "sineInOut + lookAhead 0,1 dtk (chase)", target: [1.7, 1.1, 1.0], start: [0.5, 2.4, 5.5], end: [2.2, 2.4, 5.9], fov: 48, inFrame: "Raka + Tommy two-shot medium (duo 75% lebar frame), dashcam di kaca depan", carry: "Raka + Tommy (duo) dari S2 berdebat di depan mobil", concept: "Dua kepala beradu di jalan bersalju: kamera melawan meteor atau kecelakaan?" },
  { shot: 4, angle: "eye", move: "tracking penipu + tilt down (wide persimpangan → medium penipu jatuh)", curve: "sineInOut", target: [7, 0.8, 0.3], start: [-4, 5, 5], end: [0, 2.8, 5], fov: 50, inFrame: "Penipu melompat + jatuh berbaring + mobil maroon + polisi (dari BARAT — semua muat, NDC ALL IN f561–f777)", carry: "Mobil + jalan (lokasi sama) — cutaway persimpangan penipuan", concept: "Satu lompatan pura-pura: penipu jatuh, pengemudi disalahkan" },
  { shot: 5, angle: "eye", move: "push-in Bezier kubik (medium Raka → CU dashcam + layar REC, masuk kabin lewat kaca depan)", curve: "sineInOut (posisi Bezier) + converge tatapan CEPAT u 0,50–0,60", target: [0.74, 1.25, -0.1], start: [4.0, 2.2, 5.0], end: [0.25, 1.28, 0.15], fov: 35, inFrame: "Layar dashcam + lampu REC merah (CU dalam kabin f1050, layar tengah dari f963); jari Raka menunjuk di awal S5 (f784–900, Raka di [2,6,0,2,0])", carry: "Dashcam (prop sama) — Raka menunjuk kotak hitam di kaca depan", concept: "Satu kotak hitam kecil: saksi yang tidak pernah berkedip" },
  { shot: 6, angle: "high", move: "zoom-through CU layar → pull-back wide jalan (makro u<0,25, lalu cepat ke barat)", curve: "sineInOut (makro) + 1-(1-v)^2 (pull-back)", target: [7, 0.8, 0.5], start: [0.3, 1.25, 0.15], end: [-6, 4, 5], fov: 48, inFrame: "Timestamp + rekaman (makro f1150) + polisi menonton + penipu berbaring + mobil maroon (wide barat f1250–1359)", carry: "Layar dashcam (subjek sama) — dari CU layar ke wide jalan", concept: "Sedekat layar: rekaman + timestamp membongkar kebohongan" },
  { shot: 7, angle: "eye", move: "pull-back pelan (medium → wide duo + jalan tenang)", curve: "sineInOut", target: [1.7, 1.0, 1.0], start: [3.0, 2.3, 5.2], end: [4.1, 3.2, 8.4], fov: 45, inFrame: "Duo + jalan tenang bersalju + salju reda", carry: "Duo + mobil — jalan tenang, salju reda", concept: "Luckily / Unluckily: satu kamera mengubah satu negara jadi saksi" },
  { shot: 8, angle: "high", move: "fly-over drone RENDAH di atas jalan (z 5..6, menatap ke timur)", curve: "cubicInOut", target: [18, 0.5, 0], start: [-16, 10, 5], end: [2, 12, 6], fov: 52, inFrame: "≥5 mobil + titik REC merah di kaca depan + gedung senja (5-6 mobil per frame, dihitung NDC)", carry: "Jalan + mobil-mobil — kota modern senja", concept: "Dari satu mobil ke seluruh kota: kotak hitam kecil naik ke mana-mana" },
  { shot: 9, angle: "eye", move: "push-in lambat (medium → CU dua wajah, dari tenggara az 30)", curve: "sineInOut", target: [2.35, 1.0, 2.3], start: [4.77, 2.29, 6.48], end: [4.19, 1.99, 5.49], fov: 40, inFrame: "Kedua wajah + senyum Raka", carry: "Duo (wajah) — debat penutup jalan yang berperilaku", concept: "Kamera mengawasi, jalan berperilaku: dua wajah, satu jawaban" },
  { shot: 10, angle: "high", move: "crane-up pelan + REST DIAM f1981-2011", curve: "sineInOut, lalu NOL (rest)", target: [1, 1.0, 0], start: [-4.91, 2.5, 1.04], end: [-4.91, 4.0, 1.04], fov: 44, inFrame: "Mobil utuh (dist 6 m, barat mobil di koridor jalan) + maroon di latar + salju — matahari tidak masuk frame (ngarai jalan memblokir matahari rendah)", carry: "Mobil + jalan bersalju — melaju ke matahari musim dingin, lalu diam", concept: "Mobil melaju tenang ke matahari — lalu kamera diam, cerita selesai" },
];
export const BEATS: Beat[] = [
  { id: 1, kind: "hook" }, { id: 2, kind: "establishing" }, { id: 3, kind: "emosi" },
  { id: 4, kind: "emosi" }, { id: 5, kind: "aksi" }, { id: 6, kind: "aksi" },
  { id: 7, kind: "emosi" }, { id: 8, kind: "klimaks" }, { id: 9, kind: "emosi" },
  { id: 10, kind: "penutup" },
];
export const ANGLE_PLAN_AUTO = anglePlan(BEATS);
