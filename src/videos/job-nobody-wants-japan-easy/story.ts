// Video 99 — "The Job Nobody Wants in Japan" (Ricks Clips #132).
// 1080x1920, 30 fps, TOTAL 2084 frame (69,452 dtk — dari voice-en-combined.mp3
// / voice-en/segments.json, 279 kata, pace 4,02 kata/dtk). 14 shot = 14 segmen
// naskah (storyboard 1:1). Batas shot dari segments.json (start x 30):
//   S1 0-108 | S2 108-246 | S3 246-391 | S4 391-557 | S5 557-678 | S6 678-788
//   S7 788-925 | S8 925-1086 | S9 1086-1262 | S10 1262-1393 | S11 1393-1586
//   S12 1586-1748 | S13 1748-1912 | S14 1912-2084.
//   v3 ROOT FIX F1-F4 (8 Des 2026): range shot BERSAMBUNGAN, tanpa celah
//   2 frame — v2 punya celah (S1 berakhir f105/S2 mulai f108, dst.) dan
//   visibility karakter putus di celah itu, sehingga 2 frame gap menampilkan
//   dunia kosong / karakter hilang (flash f106-107, f786-787, f1084-1085,
//   f1910-1911). Tiap shot kini berakhir tepat saat shot berikut mulai.
// Dialog windows (segments.json): RAKA S5 f557-675, TOMMY S6 f678-785,
// RAKA S7 f788-922. Lip-sync 4,2 Hz untuk SEMUA dialog.
// DUO WAJIB (Kondo 7 Des ~22:22 WIB): TOMMY + RAKA berdua di setiap video.
// RAKA = pemeran utama (lead visual, kamera mengikutinya); TOMMY = karakter
// utama channel (fedora khaki v3 + jaket lapangan olive + syal rust).
// FORMAT DEBAT (Kondo 7 Des ~22:25 WIB, kanonik): RAKA menyatakan fakta
// mengejutkan -> TOMMY meragukan/menantang ("Rubbish!") -> RAKA membuktikan
// (40 orang, buku teknik, laporan harian). Nama keduanya disebut di debat.
// TANI = Shusaku Tani (orang NYATA, 51 thn, Sony 32 thn): kemeja putih +
// dasi + kacamata. MANAGER = manajer Sony generik (jas gelap).
// DUNIA: satu kantor Tokyo + satu ruangan kosong dalam satu koordinat, y=0
// lantai. Kantor open-plan x -14..14, z -8..8 (dinding jendela besar z -8,
// skyline Tokyo di luar, z -45..-30). Koridor x -8..8, z 10..13,5 (terbuka
// ke kantor, tanpa dinding selatan). Ruangan oidashibeya x -5..5, z 13,5..21
// (pintu ganda 2,4 m terbuka lebar di z 13,5). Pabrik kaset x -34..-18,
// z -8..8 (shutter timur di x -18). Kamera tidak pernah melihat zona lain.
// FOV (Kondo 7 Des ~15:57 WIB): wide 50 / medium 45-50 / close-up 35-40.
// Satu gerak lambat per scene + handheld mikro ±0,004 (di world.ts, pola
// pabrik) + ritme low-angle hook -> medium pabrik -> high shutter -> medium
// ruangan -> orbit debat -> CU Tommy -> wide ruangan -> 3/4 tawaran ->
// macro buku hukum -> high ruangan -> push-in + high skyline -> tracking
// window-seat -> medium golden -> crane up penutup.
// 14 sudut, tidak ada dua shot berurutan dari sudut sama.
// CHARACTERS: registri CharDef pola template KapalShort v2 (SKILL-
// kapalshort-template.md §1a-b): tommy / raka / tani / manager / worker.
// Karakter yang id-nya tidak ada di registri = BUILD GAGAL (throw),
// bukan hilang diam-diam.
// 2.98D v2 (Kondo 6 Des 2026 ~16:30 WIB, DISETUJUI): semua draw karakter
// dibungkus apply298 v2 (toon.ts) dan pool key membawa `|298`.
// GAYA DUDUK (Kondo 6 Des 2026 ~17:54 WIB): yang duduk menghadap BELAKANG
// (punggung ke kamera) kecuali shot yang butuh wajah; S4 TANI duduk
// membelakangi kamera (menatap jendela utara); S12 window-seat membelakangi
// kamera (menatap luar jendela); S7 holdout menghadap kamera (wajah
// dibutuhkan — sedang membaca koran/buku).
// PERANGKAP: ruangan oidashibeya HARUS terasa kosong (satu meja + kursi +
// jam + koran saja) vs kantor HARUS BANYAK (meja, kursi, pekerja, tanaman,
// papan, jendela); shutter S3 BENAR-BENAR menutup (shutterAt); amplop S8
// BENAR-BENAR bergeser (envelopeAt); halaman kalender S13 BENAR-BENAR
// jatuh 2x (calendarAt); kursi S10 BENAR-BENAR diseret (chairDragAt).
// Tanpa teks/label diegetik yang berisiko cermin (plakat pintu polos
// kuningan, tanpa huruf). Tanpa watermark.
import {
  lowAngle, highAngle, pushIn3d, ots, toCamFn, trackingSide, orbit3d, craneUp,
  anglePlan,
} from "./camera3d";
import type { Beat, AngleChoice } from "./camera3d";

export const FPS = 30;
export const TOTAL = 2084; // 69,452 dtk x 30 fps (ceil 69,452*30); voice-en-combined.mp3
export const D0 = 0;
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;

// ---------------- CharDef registry (pola template KapalShort v2 §1a) ----------------
export type CharDef = {
  name: string; body: string; legs: string; shoes: string; skin: string;
  hat: "peaked" | "pickelhaube" | "quiff" | "cap" | "hair" | "none" | "fedora"; hatColor: string;
  hair?: string; mustache?: string; brow: string; browThick: number; buttons?: string;
  pocket?: string; scale: number;
};
export const CHARACTERS: Record<string, CharDef> = {
  tommy: {
    name: "Tommy (karakter utama)", body: "#9c8a58", legs: "#4a4238", shoes: "#3B2F2F",
    skin: "#FFE0BD", hat: "fedora", hatColor: "#6B6046",
    brow: "#17121a", browThick: 0.04, buttons: "#B08D3E", pocket: "#f2e8d5", scale: 1.0,
  },
  raka: {
    name: "Raka (pemeran utama)", body: "#1f3a5f", legs: "#23272e", shoes: "#14100f",
    skin: "#ffe2c2", hat: "quiff", hatColor: "#241a12", hair: "#241a12",
    brow: "#241a12", browThick: 0.04, buttons: "#B08D3E", scale: 0.97,
  },
  tani: {
    name: "Shusaku Tani (51 thn, Sony)", body: "#e8e4da", legs: "#3b3f52", shoes: "#1a1a1a",
    skin: "#FFE0BD", hat: "hair", hatColor: "#2e2822", hair: "#2e2822",
    brow: "#2e2822", browThick: 0.03, buttons: "#8a8578", scale: 1.0,
  },
  manager: {
    name: "Manajer Sony (generik)", body: "#2f3542", legs: "#23272e", shoes: "#14100f",
    skin: "#FFE0BD", hat: "hair", hatColor: "#1a1a1a", hair: "#1a1a1a",
    brow: "#1a1a1a", browThick: 0.03, buttons: "#8a8578", scale: 1.05,
  },
  worker: {
    name: "Pekerja kantor/pabrik (crowd)", body: "#3f6fb5", legs: "#3b3f52", shoes: "#4a3426",
    skin: "#FFE0BD", hat: "hair", hatColor: "#2e2822", hair: "#2e2822",
    brow: "#2e2822", browThick: 0.03, buttons: "#8a8578", scale: 0.95,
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
  { pos: [-0.9, 0, 11.6], rotY: 0.25 },
  { pos: [0.9, 0, 11.6], rotY: -0.3 },
  { pos: [-2.2, 0, 11.6], rotY: 0.4 },
  { pos: [2.4, 0, 11.6], rotY: -0.4 },
];
export type CastMember = { who: string; action: string; pos?: V3; rotY?: number; scale?: number };
/** cast per shot (SHOT_SPEC.md + DUO WAJIB) — slot otomatis bila pos tidak diisi. */
export const CAST: Record<number, CastMember[]> = {
  1: [
    { who: "raka", action: "point", pos: [0.3, 0, 11.6], rotY: 0 },
    { who: "tommy", action: "idle", pos: [-0.3, 0, 11.6], rotY: 0 },
  ],
  2: [
    { who: "tani", action: "inspect", pos: [-26, 0, 0], rotY: 0.3 },
  ],
  3: [
    { who: "tani", action: "idle", pos: [-26, 0, 0], rotY: 0 },
  ],
  4: [
    { who: "tani", action: "sit", pos: [0, 0, 17.0], rotY: 0 },
  ],
  5: [
    { who: "raka", action: "point", pos: [0.65, 0, 11.6], rotY: 0 },
    { who: "tommy", action: "idle", pos: [-0.65, 0, 11.6], rotY: 0 },
  ],
  6: [
    { who: "tommy", action: "wave", pos: [-0.9, 0, 11.6], rotY: 0 },
    { who: "raka", action: "listen", pos: [-0.35, 0, 12.3], rotY: 0 },
  ],
  7: [
    { who: "tani", action: "write", pos: [0, 0, 17.0], rotY: 0 },
    { who: "raka", action: "peek", pos: [0.7, 0, 12.9], rotY: 0 },
    { who: "tommy", action: "peek", pos: [-0.7, 0, 12.9], rotY: 0 },
  ],
  8: [
    { who: "tani", action: "refuse", pos: [-0.7, 0, 16.6], rotY: 0 },
    { who: "manager", action: "slide", pos: [0.7, 0, 18.4], rotY: 0 },
  ],
  9: [
    { who: "tani", action: "sit", pos: [0, 0, 17.0], rotY: 0 },
  ],
  10: [
    { who: "tani", action: "sit", pos: [0, 0, 17.0], rotY: 0 },
    { who: "raka", action: "point", pos: [0.9, 0, 14.5], rotY: 0 },
  ],
  11: [
    { who: "tani", action: "hold", pos: [-2, 0, -1], rotY: 0 },
  ],
  12: [],
  13: [
    { who: "tani", action: "read", pos: [0, 0, 17.0], rotY: 0 },
  ],
  14: [
    { who: "raka", action: "point", pos: [0.9, 0, 11.6], rotY: 0 },
    { who: "tommy", action: "idle", pos: [-0.9, 0, 11.6], rotY: 0 },
    { who: "tani", action: "walk", pos: [-2, 0, 6], rotY: 0 },
  ],
};
/** cast shot ini, sudah divalidasi ke registri (throw bila id tidak dikenal). */
export const castFor = (id: number): (CastMember & { pos: V3; rotY: number })[] =>
  (CAST[id] ?? []).map((m, i) => {
    charDef(m.who);
    const slot = SLOTS[i % SLOTS.length];
    return { ...m, pos: m.pos ?? slot.pos, rotY: m.rotY ?? slot.rotY };
  });

// ---------------- world layout (metres, y=0 lantai) ----------------
// Kantor open-plan x -14..14, z -8..8 (dinding jendela z -8) |
// koridor x -8..8, z 10..13,5 (terbuka ke kantor) |
// ruangan oidashibeya x -5..5, z 13,5..21 (pintu ganda 4,4 m di z 13,5 —
// v3 F7: dilebarkan dari 2,4 m supaya 6 holdout terlihat utuh lewat pintu) |
// pabrik kaset x -34..-18, z -8..8 (shutter freestanding x -20) |
// skyline: 3 menara x -8..8, z -45..-30.
export const OFFICE_X: [number, number] = [-14, 14];
export const OFFICE_Z: [number, number] = [-8, 8];
export const ROOM_X: [number, number] = [-5, 5];
export const ROOM_Z: [number, number] = [13.5, 21];
export const ROOM_DOOR: V3 = [0, 0, 13.5];
export const TANI_DESK: V3 = [0, 0, 17.5];
export const FACTORY_X: [number, number] = [-34, -18];
export const FACTORY_Z: [number, number] = [-8, 8];
export const SHUTTER_X = -20; // pintu roller freestanding di tengah lantai pabrik (bukan dinding timur — supaya terlihat dari kamera high S3)
export const TOWERS: { x: number; z: number; w: number; d: number; h: number; base: string; lit: string; spire: boolean }[] = [
  { x: -8, z: -38, w: 6, d: 6, h: 18, base: "#5a6a7a", lit: "#ffd98a", spire: false },
  { x: 0, z: -42, w: 8, d: 8, h: 32, base: "#3f4a5a", lit: "#ffe9b0", spire: true },
  { x: 8, z: -36, w: 6, d: 6, h: 24, base: "#6a5a4a", lit: "#ffd98a", spire: false },
];
// compat names (world.ts/cast.ts pola pabrik)
export const CAMP: [number, number] = [0, 11.6];
export const TABLE_POS: [number, number] = [0, 17.5];
export const GATE_X = 0; export const FLAG_X = 0; export const FLAG_Z = 13.5;
export const SIGN_X = 0; export const ARSENAL_X = -26;

// ---------------- story beats (frames at 30 fps, from segments.json) ----------------
export const SILENT_W = 0;      // "In" — kata pertama, f0 (subtitle ≤0,5 dtk)
export const RAKA_S5_W = 557;   // debat RAKA S5 mulai (18,57 dtk)
export const RAKA_S5_END = 675; // debat RAKA S5 selesai (22,50 dtk)
export const TOMMY_S6_W = 678;  // debat TOMMY S6 mulai (22,60 dtk)
export const TOMMY_S6_END = 785;// debat TOMMY S6 selesai (26,17 dtk)
export const RAKA_S7_W = 788;   // debat RAKA S7 mulai (26,27 dtk)
export const RAKA_S7_END = 922; // debat RAKA S7 selesai (30,73 dtk)
export const ENVELOPE_W = 950;  // amplop bergeser ("fifty-four months", ~31,7 dtk)
export const SHUTTER_W = 246;   // shutter mulai menutup (8,20 dtk)
export const SHUTTER_END = 388; // shutter tertutup penuh (12,93 dtk)
export const CAL1_W = 1780;     // halaman kalender 1 jatuh (~59,3 dtk)
export const CAL2_W = 1850;     // halaman kalender 2 jatuh (~61,7 dtk)
export const CHAIR_W = 1280;    // kursi mulai diseret (~42,7 dtk)
export const SUBSCRIBE = 1990;  // "subscribe," (~66,3 dtk)
export const SHARE_LAST = 2075; // "share." — kata terakhir (~69,2 dtk)
// compat aliases
export const BULB_W = 0; export const PURPLE_W = RAKA_S5_W; export const CAPTAIN_END = RAKA_S5_END;
export const WAKE_W = RAKA_S7_W; export const WELDER_END = RAKA_S7_END;
export const SECRET_W = 1086; export const CANCEL_W = 1262;
export const CTA = SUBSCRIBE; export const TODAY = SHARE_LAST; export const DAY_LAST = SHARE_LAST;

// ---------------- animated world state ----------------
export const FLASHES: number[] = [];
export const flashAt = (_f: number): number => 0;
export const flashU = flashAt;
export const fogAt = (_f: number): number => 0;
export const gateOpenAt = (_f: number): number => 0;
export const flagDropAt = (_f: number): number => 0;
export const rainAt = (_f: number): number => 0;
/** Lampu ruangan hangat: menyala pelan (pola template §1d). */
export const candleAt = (f: number): number => 0.85 + 0.15 * Math.sin(f * 0.35) + 0.05 * Math.sin(f * 1.3);
export const fireAt = candleAt;
export const furnaceAt = candleAt;
export const emberAt = candleAt;
/** Tidak ada salju di kantor Tokyo (interior + siang cerah). */
export const snowAt = (_f: number): number => 0;
export const artyAt = (_f: number, _i: number): number => 0;
/** S3: shutter pabrik menutup pelan dari terbuka (0) ke tertutup penuh (1). */
export const shutterAt = (f: number): number => {
  if (f < SHUTTER_W) return 0;
  if (f >= SHUTTER_END) return 1;
  return smooth((f - SHUTTER_W) / (SHUTTER_END - SHUTTER_W));
};
/** S8: amplop severance digeser manajer ke arah Tani (0 -> 1). */
export const envelopeAt = (f: number): number => {
  if (f < ENVELOPE_W) return 0;
  if (f >= ENVELOPE_W + 45) return 1;
  return smooth((f - ENVELOPE_W) / 45);
};
/** S13: halaman kalender jatuh — halaman 1 di CAL1_W, halaman 2 di CAL2_W. */
export const calendarAt = (f: number, k: number): number => {
  const F = k === 0 ? CAL1_W : CAL2_W;
  if (f < F) return 0;
  if (f >= F + 24) return 1;
  return smooth((f - F) / 24);
};
/** S10: kursi kedua diseret keluar ruangan (0 -> 1). */
export const chairDragAt = (f: number): number => {
  if (f < CHAIR_W) return 0;
  if (f >= CHAIR_W + 60) return 1;
  return smooth((f - CHAIR_W) / 60);
};
/** S10: holdout berjalan pergi dari tengah ruangan (-0,8,15,5) ke pintu (0 -> 1). */
export const holdoutExitAt = (f: number): number => {
  if (f < 1262) return 0;
  if (f >= 1393) return 1;
  return smooth((f - 1262) / 131);
};
/** Lip-sync 4,2 Hz: 0 saat tidak bicara; 0..1 mulut terbuka saat dialog.
 *  RAKA S5 + S7, TOMMY S6. */
const TALK_WINDOWS: [number, number][] = [
  [RAKA_S5_W, RAKA_S5_END], [TOMMY_S6_W, TOMMY_S6_END], [RAKA_S7_W, RAKA_S7_END],
];
export const talkAt = (f: number): number => {
  const talking = TALK_WINDOWS.some(([a, b]) => f >= a && f < b);
  if (!talking) return 0;
  return 0.35 + 0.65 * Math.abs(Math.sin(Math.PI * 4.2 * (f / FPS)));
};
export const tommyTalking = (f: number): boolean => f >= TOMMY_S6_W && f < TOMMY_S6_END;
export const rakaTalking = (f: number): boolean =>
  (f >= RAKA_S5_W && f < RAKA_S5_END) || (f >= RAKA_S7_W && f < RAKA_S7_END);
export const taniTalking = (_f: number): boolean => false;
/** plain fade-out (S14 tail f2052-2084). */
export const fadeAt = (f: number): number => {
  if (f < 2052) return 0;
  if (f >= TOTAL) return 1;
  return smooth((f - 2052) / 32);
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
export const smokeAt = (_f: number): number => 0;
export const steamAt = (_f: number): number => 0;
export const shovelAt = (f: number, start: number): number => ((f - start) % 40) / 40;
export const walkXAt = (f: number): number => taniAt(f).x;
export const chairBurnAt = (_f: number): number => 0;
export const chairFallAt = (_f: number, _k: number): number => 0;
export const duckAt = (_i: number, _f: number) => ({ x: 0, z: 0, bob: 0 });
export const gullAt = (_i: number, _f: number) => ({ x: 0, y: 0, z: 0, sit: false });
export const waveHeightAt = (_f: number): number => 0;
export const crestAt = (_f: number) => ({ h: 0, x: 0 });
export const troughAt = (_f: number) => ({ d: 0, x: 0 });
export const waveMeetAt = (_f: number): number => 0;
export const oceanPhaseAt = (f: number): number => f / FPS;
export const DUCK_N = 0; export const GULL_N = 0;
export const CROWD_N = 10; export const DECK_CREW_N = 9; export const PIER_CREW_N = 5;

// ---------------- character positions ----------------
const lerpKeys = (keys: [number, number][], f: number): number => {
  let x = keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [f0, x0] = keys[i - 1], [f1, x1] = keys[i];
    if (f >= f0 && f <= f1) return x0 + (x1 - x0) * smooth((f - f0) / Math.max(1, f1 - f0));
    x = x1;
  }
  return x;
};
export type CharState = { x: number; y: number; z: number; mode: string };
// TOMMY: S1 hook rapat (-0,30,0,11,6) -> S5 debat (-0,65,0,11,6) -> S6 CU
// (-0,9,0,11,6) -> S7 mengintip dari pintu (-0,70,0,12,9, pas lebar pintu
// 2,4 m) -> S14 koridor (-0,9,0,11,6).
// POSISI BERUBAH HANYA TEPAT DI CUT (pelajaran Video 88 v1).
const TOMMY_X: [number, number][] = [
  [0, -0.3], [107, -0.3], [108, -0.9], [556, -0.9], [557, -0.65], [677, -0.65],
  [678, -0.9], [787, -0.9], [788, -0.7], [924, -0.7], [925, -0.9], [2083, -0.9],
];
const TOMMY_Z: [number, number][] = [
  [0, 11.6], [787, 11.6], [788, 12.9], [924, 12.9], [925, 11.6], [2083, 11.6],
];
// RAKA (LEAD): S1 hook rapat (0,30,0,11,6) -> S5 debat (0,65,0,11,6) ->
// S6 tepi frame (-0,35,0,12,3, selangkah di belakang Tommy) -> S7 mengintip
// dari pintu (0,70,0,12,9, pas lebar pintu 2,4 m) -> S10 menunjuk dari
// pintu (0,9,0,14,5, di dalam ambang pintu) -> S14 koridor (0,9,0,11,6).
const RAKA_X: [number, number][] = [
  [0, 0.3], [107, 0.3], [108, 0.9], [556, 0.9], [557, 0.65], [677, 0.65],
  [678, -0.35], [787, -0.35], [788, 0.7], [924, 0.7], [925, 0.9], [2083, 0.9],
];
const RAKA_Z: [number, number][] = [
  [0, 11.6], [677, 11.6], [678, 12.3], [787, 12.3], [788, 12.9], [924, 12.9], [925, 11.6], [1262, 14.5], [1392, 14.5], [1912, 11.6], [2083, 11.6],
];
// TANI: pabrik S2/S3 (-26,0,0) -> ruangan S4/S7 (0,0,17,0) -> S8 di meja
// (-0,7,0,16,6) -> S9/S10 ruangan (0,0,17,0) -> S11 kantor (-2,0,-1) ->
// S13 ruangan (0,0,17,0) -> S14 BERJALAN keluar (x -2 -> 0,5, z 6).
const TANI_X: [number, number][] = [
  [0, -26], [390, -26], [391, 0], [924, 0], [925, -0.7], [1085, -0.7], [1086, 0],
  [1392, 0], [1393, -2], [1585, -2], [1586, 0], [1911, 0], [1912, -2], [2083, 0.5],
];
const TANI_Z: [number, number][] = [
  [0, 0], [390, 0], [391, 17.0], [924, 17.0], [925, 16.6], [1085, 16.6], [1086, 17.0],
  [1392, 17.0], [1393, -1], [1585, -1], [1586, 17.0], [1911, 17.0], [1912, 6], [2083, 6],
];
// MANAGER: S8 saja, di sisi utara meja ruangan (0,7,0,18,4).
const MANAGER_X: [number, number][] = [[0, 0.7], [2083, 0.7]];
const MANAGER_Z: [number, number][] = [[0, 18.4], [2083, 18.4]];
export const tommyAt = (f: number): CharState => ({ x: lerpKeys(TOMMY_X, f), y: 0, z: lerpKeys(TOMMY_Z, f), mode: "stand" });
export const rakaAt = (f: number): CharState => ({ x: lerpKeys(RAKA_X, f), y: 0, z: lerpKeys(RAKA_Z, f), mode: "stand" });
export const taniAt = (f: number): CharState => ({ x: lerpKeys(TANI_X, f), y: 0, z: lerpKeys(TANI_Z, f), mode: f >= 1912 ? "walk" : "stand" });
export const managerAt = (f: number): CharState => ({ x: lerpKeys(MANAGER_X, f), y: 0, z: lerpKeys(MANAGER_Z, f), mode: "stand" });
export const tommyVisible = (f: number): boolean =>
  (f < 108) || (f >= 557 && f < 925) || f >= 1912;
export const rakaVisible = (f: number): boolean =>
  (f < 108) || (f >= 557 && f < 925) || (f >= 1262 && f < 1393) || f >= 1912;
export const taniVisible = (f: number): boolean =>
  (f >= 108 && f < 557) || (f >= 788 && f < 1586) ||
  (f >= 1748 && f < 2084);
export const managerVisible = (f: number): boolean => f >= 925 && f < 1086;
// compat (world.ts/cast.ts pola pabrik)
export const captainAt = tommyAt; export const welderAt = taniAt;
export const marcusAt = tommyAt; export const amaraAt = rakaAt;
export const stoneAt = tommyAt; export const hoffmannAt = taniAt;
export const jakeAt = tommyAt; export const lenaAt = rakaAt;
export const feyAt = tommyAt; export const clarkAt = taniAt;
export const skinnerAt = tommyAt; export const siffreAt = tommyAt; export const timAt = rakaAt;
export const nelsonAt = tommyAt; export const auditorAt = managerAt;
export const leoAt = rakaAt; export const alexAt = tommyAt;
export const travelerAt = tommyAt;
export const captainVisible = tommyVisible; export const welderVisible = taniVisible;
export const marcusVisible = tommyVisible; export const amaraVisible = rakaVisible;
export const stoneVisible = tommyVisible; export const hoffmannVisible = taniVisible;
export const jakeVisible = tommyVisible; export const lenaVisible = rakaVisible;
export const feyVisible = tommyVisible; export const clarkVisible = taniVisible;
export const skinnerVisible = tommyVisible; export const siffreVisible = tommyVisible;
export const timVisible = rakaVisible; export const nelsonVisible = tommyVisible;
export const auditorVisible = managerVisible; export const leoVisible = rakaVisible;
export const alexVisible = tommyVisible; export const travelerVisible = tommyVisible;
export const novaAt = (_f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const novaVisible = (_f: number): boolean => false;
export const repAt = (_f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const copyAt = (f: number): CharState => taniAt(f);
export const walkerAt = (_i: number, _f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const walkerPhase = (_i: number, _f: number): number => 0;
export const pattAt = (f: number): CharState => taniAt(f);
export const pattPhase = (_f: number): number => 0;
export const hammerK = (_f: number): number => 0;
export const STRIKE_FRAMES: number[] = [];
export const SMITH_X = -26; export const SMITH_Z = 0;
export const ANVIL_X = -1.2; export const ANVIL_Z = -0.8;
// ---- crowds (HARUS BANYAK — posisi seeded, deterministik) ----
/** 5 pekerja pabrik S2 di lantai pabrik (x -31..-20, z -4..3). */
export const factoryWorkers_pos = (i: number): [number, number] => {
  const P: [number, number][] = [[-30, 2], [-22, -3], [-28, -4], [-20, 3], [-31, -2]];
  return P[i % P.length];
};
/** 4 pekerja keluar pabrik S3 (berjalan ke timur, x -30 -> -18). */
export const factoryExit_pos = (i: number): [number, number] => {
  const P: [number, number][] = [[-30, -2], [-28, 2], [-24, -3], [-22, 3]];
  return P[i % P.length];
};
/** 6 holdout S7 di ruangan (meja masing-masing, TANI di tengah (0,17,0)).
 *  v3 F7: susunan 3 baris TERLIHAT LEWAT PINTU — v2 (depan ±3,5/±1,5,
 *  belakang ±4,3) terpotong kusen pintu + di luar half-FOV horizontal 9:16
 *  (±14,7° dari kamera S7, dist 11 m): di z15,5 frame hanya ±2,5 m, di
 *  z19,5 hanya ±3,5 m, dan bukaan pintu 2,4 m menutupi sisanya. Kini:
 *  depan z15,5 di ±1,5 (tepi luar ±1,8), tengah z17,5 di ±2,0, belakang
 *  z19,5 di ±2,8 (tepi luar ±3,1) — keenamnya utuh di dalam frame DAN di
 *  dalam bukaan pintu 4,4 m (lihat buildRandom.ts). Sinkron dengan meja
 *  holdout di buildRandom.ts. */
export const holdouts_pos = (i: number): [number, number] => {
  const P: [number, number][] = [[-1.5, 15.5], [1.5, 15.5], [-2.0, 17.5], [2.0, 17.5], [-2.8, 19.5], [2.8, 19.5]];
  return P[i % P.length];
};
/** 7 pekerja window-seat S12 di sepanjang jendela besar (z -7,2). */
export const windowSeat_pos = (i: number): [number, number] => {
  const P: [number, number][] = [[-7.5, -7.2], [-5, -7.2], [-2.5, -7.2], [0, -7.2], [2.5, -7.2], [5, -7.2], [7.5, -7.2]];
  return P[i % P.length];
};
/** 6 pekerja kantor S11 di meja open-plan (grid x -10/-2/6, z -4/2). */
export const officeWorkers_pos = (i: number): [number, number] => {
  const P: [number, number][] = [[-10, -1], [-2, -1], [6, -1], [-10, 4], [-2, 4], [6, 4]];
  return P[i % P.length];
};
/** 4 pekerja koridor S1/S5 latar (berjalan di koridor, x -6..6, z 12). */
export const corridorWalkers_pos = (i: number): [number, number] => {
  const P: [number, number][] = [[-6, 12], [-3, 12.5], [3, 12], [6, 12.5]];
  return P[i % P.length];
};
export const crowdAt_pos = (i: number): [number, number] => officeWorkers_pos(i);
export const crowdSide = (i: number): boolean => i % 3 === 1;
export const crowdCard = (i: number): string => (i % 2 ? "CUP" : "BTN");
export const deckCrewAt_pos = officeWorkers_pos;
export const pierCrewAt_pos = corridorWalkers_pos;
// ---- ekspresi per shot (ganti di titik emosi, jangan tahan >±4 dtk) ----
export const tommyExpr = (f: number): string => {
  if (f < 108) return "nervous";                        // S1 skeptis mendengarkan hook
  if (f < 557) return "neutral";
  if (f < 675) return "stern";                          // S5 mendengarkan klaim Raka
  if (f < 788) return "stern";                          // S6 "Rubbish!" — tidak percaya
  if (f < 925) return "nervous";                        // S7 ditantang bukti Raka
  if (f < 1912) return "neutral";
  return "smile";                                       // S14 mengangguk setuju
};
export const rakaExpr = (f: number): string => {
  if (f < 108) return "grin";                           // S1 yakin menyatakan hook
  if (f < 557) return "neutral";
  if (f < 675) return "grin";                           // S5 menyatakan fakta dengan yakin
  if (f < 788) return "smile";                          // S6 mendengarkan Tommy
  if (f < 925) return "grin";                           // S7 bukti menang
  if (f < 1262) return "neutral";
  if (f < 1393) return "grin";                          // S10 menunjuk dari pintu
  if (f < 1912) return "neutral";
  return "grin";                                        // S14 menunjuk kamera (ajakan)
};
export const taniExpr = (f: number): string => {
  if (f < 108) return "neutral";
  if (f < 246) return "neutral";                        // S2 bekerja 32 tahun
  if (f < 391) return "nervous";                        // S3 pabrik tutup
  if (f < 557) return "neutral";                        // S4 duduk tenang di ruangan
  if (f < 788) return "neutral";
  if (f < 925) return "neutral";                        // S7 menulis laporan
  if (f < 1086) return "stern";                         // S8 menolak: "I won't leave."
  if (f < 1262) return "nervous";                       // S9 bosan menatap jam
  if (f < 1393) return "neutral";                       // S10 tetap duduk
  if (f < 1586) return "smile";                         // S11 gaji tetap (senyum tipis)
  if (f < 1748) return "neutral";
  if (f < 1912) return "smile";                         // S13 tenang membaca
  return "relief";                                      // S14 berjalan bebas
};
export const managerExpr = (_f: number): string => "stern";
export const captainExpr = tommyExpr;
export const welderExpr = taniExpr;

// ---------------- shots ----------------
export type Light = "day" | "golden" | "night" | "silver";
export type Crowd = "hook" | "factory" | "shutter" | "room" | "debate" | "offer" | "law" | "empty" | "towers" | "window" | "golden" | "finale";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 108, light: "day", crowd: "hook", tau: (t) => t },
  { id: 2, a: 108, b: 246, light: "day", crowd: "factory", tau: (t) => t },
  { id: 3, a: 246, b: 391, light: "day", crowd: "shutter", tau: (t) => t },
  { id: 4, a: 391, b: 557, light: "day", crowd: "room", tau: (t) => t },
  { id: 5, a: 557, b: 678, light: "day", crowd: "debate", tau: (t) => t },
  { id: 6, a: 678, b: 788, light: "day", crowd: "debate", tau: (t) => t },
  { id: 7, a: 788, b: 925, light: "day", crowd: "room", tau: (t) => t },
  { id: 8, a: 925, b: 1086, light: "day", crowd: "offer", tau: (t) => t },
  { id: 9, a: 1086, b: 1262, light: "day", crowd: "law", tau: (t) => t },
  { id: 10, a: 1262, b: 1393, light: "day", crowd: "empty", tau: (t) => t },
  { id: 11, a: 1393, b: 1586, light: "day", crowd: "towers", tau: (t) => t },
  { id: 12, a: 1586, b: 1748, light: "golden", crowd: "window", tau: (t) => t },
  { id: 13, a: 1748, b: 1912, light: "golden", crowd: "golden", tau: (t) => t },
  { id: 14, a: 1912, b: TOTAL, light: "golden", crowd: "finale", tau: (t) => t },
];
/** HARD CUT semua (gaya referensi Ricks Clips): tanpa dissolve. */
export const XFADE: Record<number, number> = {};

// TIDAK ADA celah antar shot (v3 root fix F1-F4): tiap shot berakhir tepat
// saat shot berikut mulai, jadi shotAt(f) selalu menemukan shot-nya sendiri.
// Fallback di bawah hanya pengaman (tidak pernah terpicu selama range
// bersambungan); dulu fallback ke shot terakhir menampilkan S14 sekilas di
// tiap cut (cacat pola Christmas).
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? [...SHOTS].reverse().find((s) => s.a <= f) ?? SHOTS[0];
/** light per-FRAME (berubah hanya di cut). */
export const lightAt = (f: number): Light => (f < 1586 ? "day" : "golden");
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

// ---------------- angle plan (camera3d — GAYA KAMERA BARU full aktif) ----------------
export const BEATS: Beat[] = [
  { id: 1, kind: "hook" },
  { id: 2, kind: "establishing" },
  { id: 3, kind: "klimaks" },
  { id: 4, kind: "emosi" },
  { id: 5, kind: "emosi" },
  { id: 6, kind: "emosi" },
  { id: 7, kind: "establishing" },
  { id: 8, kind: "emosi" },
  { id: 9, kind: "klimaks" },
  { id: 10, kind: "emosi" },
  { id: 11, kind: "klimaks" },
  { id: 12, kind: "aksi" },
  { id: 13, kind: "emosi" },
  { id: 14, kind: "penutup" },
];
export const ANGLE_PLAN_AUTO: AngleChoice[] = anglePlan(BEATS);
export const ANGLE_PLAN: { id: number; angle: string; move: string; note: string }[] = [
  { id: 1, angle: "low CU", move: "lowAngle", note: "hook — duo rapat ±0,30, RAKA ~62% menunjuk pintu, TOMMY utuh di samping, kata 'In' f0, dist 3,1, FOV 38" },
  { id: 2, angle: "medium 3/4", move: "pushIn3d (az -35)", note: "pabrik kaset — TANI memeriksa gulungan tape + 5 pekerja di latar, FOV 46" },
  { id: 3, angle: "high", move: "highAngle", note: "shutter MENUTUP (shutterAt, target tengah -23) + pekerja berjalan keluar + TANI diam menatap, dist 16, FOV 50" },
  { id: 4, angle: "medium wide", move: "pushIn3d (az 180)", note: "ruangan KOSONG — TANI duduk membelakangi kamera, jam berdetak, koran di meja, FOV 46" },
  { id: 5, angle: "orbit", move: "orbit3d", note: "DEBAT RAKA — two-shot koridor duo ±0,65, RAKA menunjuk pintu (lip-sync f557-675), TOMMY lengan terlipat, radius 4,4, FOV 46" },
  { id: 6, angle: "medium CU", move: "pushIn3d (az 180)", note: "DEBAT TOMMY — CU TOMMY 'Rubbish!' + koran di tangan (lip-sync f678-785), RAKA di tepi frame, FOV 40" },
  { id: 7, angle: "medium wide", move: "pushIn3d (az 180)", note: "ruangan — TANI menulis laporan + 6 holdout membaca (3 baris ±1,5/±2,0/±2,8, utuh lewat pintu 4,4 m — v3 F7) + RAKA/TOMMY mengintip dari pintu, push-in 11 -> 10 m, FOV 50" },
  { id: 8, angle: "medium frontal", move: "pushIn3d (az 180)", note: "tawaran 54 bulan — MANAJER menggeser AMPLOP (envelopeAt) + TANI menggeleng menolak, push-in 5,8 -> 5,0, FOV 46" },
  { id: 9, angle: "macro + medium", move: "pushIn3d + hard cut", note: "buku hukum + palu + timbangan (macro) -> cut ke TANI bosan menatap jam, FOV 40/46" },
  { id: 10, angle: "high", move: "highAngle", note: "ruangan makin kosong — kamera dari UTARA ruangan (az 0, lensa 4,5 m, 0,5 m di utara dinding, v3 F5) melihat TANI duduk + kursi DISERET (chairDragAt) + holdout pergi membawa tumpukan kerja + RAKA menunjuk dari pintu; v2 dari koridor selatan: dinding selatan menutupi Tani (hanya puncak kepala) + Raka, FOV 46" },
  { id: 11, angle: "medium + high skyline", move: "pushIn3d + hard cut", note: "TANI terima slip gaji -> cut ke TIGA MENARA skyline Tokyo (x -8/0/8, dist 55, lookY 10), FOV 46/50" },
  { id: 12, angle: "side tracking", move: "trackingSide", note: "window-seat tribe — 7 pekerja duduk sepanjang JENDELA BESAR, slow pan, cahaya sore hangat, FOV 46" },
  { id: 13, angle: "medium golden", move: "pushIn3d (az 200)", note: "TANI bertahan — buku teknik + kalender halaman JATUH 2x (calendarAt) + tumpukan laporan, golden hour, FOV 46" },
  { id: 14, angle: "crane up", move: "craneUp", note: "finale — crane dari DALAM ruangan lewat pintu: RAKA + TOMMY two-shot golden + TANI BERJALAN di latar kantor + jendela/skyline senja, fade out f2052-2084, FOV 46" },
];

// ---------------- camera ----------------
// FOV OVERRIDE (Kondo 7 Des ~15:57 WIB): CU 35-40, medium 45-50, wide 50.
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
type Shot = Partial<Cam> & { pos: V3; look: V3 };
type Key = { f: number; dur?: number; cut?: boolean; s: (f: number) => Shot };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
const mix = (a: Cam, b: Cam, k: number): Cam => ({
  pos: a.pos.map((v, i) => v + (b.pos[i] - v) * k) as V3, look: a.look.map((v, i) => v + (b.look[i] - v) * k) as V3,
  fov: a.fov + (b.fov - a.fov) * k, roll: a.roll + (b.roll - a.roll) * k,
});
const full = (c: Shot): Cam => ({ fov: 38, roll: 0, ...c });
const run = (keys: Key[], f: number) => {
  let cur = full(keys[0].s(f));
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (f < k.f) break;
    cur = k.cut ? full(k.s(f)) : mix(cur, full(k.s(f)), glide((f - k.f) / (k.dur ?? 24)));
  }
  return cur;
};

// S1 hook — LOW ANGLE CU: duo RAPAT (±0,30) dari selatan (az 180), dist
// 3,1, fov 38 (CU 35-40) — RAKA ~62% frame + TOMMY utuh di samping + pintu
// ruangan kosong di tengah latar (plakat kuningan polos) + koridor terang.
// (v1: duo ±0,90 di dist 2,6 — TOMMY di luar frame + pintu terpotong;
// akar: half-width CU cuma 0,50 m, duo 1,8 m tidak mungkin masuk.)
const S1 = toCamFn(lowAngle([0, 0, 11.6], 3.1, 0.9, { azDeg: 180, lookY: 1.05, fov: 38, creep: 0.02 }), 0, 108);
// S2 — MEDIUM 3/4 pabrik, push-in 6 -> 4,8 m, fov 46: TANI memeriksa
// gulungan tape + 5 pekerja pabrik + mesin + rak kaset di latar.
// (v1: push-in 8 -> 6,5 m — TANI cuma 21% frame, gulungan tidak terbaca.)
const S2 = toCamFn(pushIn3d([-26, 0, 0], 6, 4.8, 4.5, { azDeg: -35, elevDeg: 8, lookY: 1.0, fov: 46 }), 108, 138);
// S3 — HIGH ANGLE pabrik, fov 50: shutter FREESTANDING (x -20) MENUTUP
// (shutterAt) + pekerja berjalan keluar + TANI berdiri diam menatap.
// (v1: target TANI (-26,0,0), dist 9 — shutter 6 m di timur target, di luar
// frame kanan; akar: kamera mengarah ke TANI, bukan ke shutter. v2: target
// tengah (-23,0,0), dist 16 — shutter + TANI + pekerja keluar masuk frame.)
const S3 = toCamFn(highAngle([-23, 0, 0], 16, 9.5, { azDeg: 45, lookY: 0.8, fov: 50, creep: 0.05 }), 246, 145);
// S4 — MEDIUM WIDE ruangan kosong, dari pintu (az 180), push-in 3,8 -> 3,2 m,
// fov 46: TANI duduk MEMBELAKANGI kamera menatap jendela kecil; jam dinding
// + koran di meja; koridor ramai samar lewat pintu terbuka di latar.
const S4 = toCamFn(pushIn3d([0, 0, 17.5], 3.8, 3.2, 5.4, { azDeg: 180, elevDeg: 6, lookY: 1.0, fov: 46 }), 391, 166);
// S5 — ORBIT 30° mengelilingi duo debat di koridor (0,0,11,6), radius 4,4,
// fov 46: RAKA menunjuk pintu (lip-sync) + TOMMY lengan terlipat skeptis.
// (v1: radius 4 + duo ±0,90 — kepala duo terpotong di kedua tepi; v2:
// radius 4,4 + duo ±0,65.)
const S5 = toCamFn(orbit3d([0, 0, 11.6], 4.4, 1.6, 30, 3.9, { startAzDeg: 180, lookY: 1.0, fov: 46 }), 557, 121);
// S6 — MEDIUM CU TOMMY: push-in 2,8 -> 2,4 m, fov 40: TOMMY mengangkat koran
// + menepis (lip-sync f678-785); RAKA di tepi frame mendengarkan.
const S6 = toCamFn(pushIn3d([-0.9, 0, 11.6], 2.8, 2.4, 3.6, { azDeg: 180, elevDeg: 4, lookY: 1.1, fov: 40 }), 678, 110);
// S7 — MEDIUM WIDE ruangan dari koridor (az 180), push-in 11 -> 10 m,
// fov 50: TANI menulis laporan + 6 holdout membaca + RAKA/TOMMY mengintip
// dari pintu (duo ±0,70 — pas lebar pintu 2,4 m; v1: ±1,30, lebih lebar
// dari pintu + terpotong dua sisi).
// v2 (still S7 v1 GAGAL): kamera ditarik mundur 8,5 -> 11 m — half-FOV
// horizontal 9:16 cuma ±14,7°, dari 8,5 m holdout ±1,5 terpotong setengah
// di tepi frame; dari 11 m mereka masuk penuh + Tani terbaca di atas
// sandaran kursi rendah. Holdout baris belakang pindah ke ±4,3 (di luar
// frame penuh, bukan setengah wajah di tepi).
// v3 F7 (8 Des 2026): v2 TETAP gagal — 2 holdout terpotong kusen pintu,
// hanya ~3 terlihat. Akar ganda: (a) bukaan pintu 2,4 m menutupi holdout
// luar (sinar dari kamera ke holdout ±1,5 sudah menyentuh kusen ±1,2);
// (b) frame 9:16 sempit: di z15,5 hanya ±2,5 m masuk frame, di z19,5
// hanya ±3,5 m — baris ±3,5/±4,3 memang di luar frame. Perbaikan: pintu
// dilebarkan ke 4,4 m (buildRandom.ts) + holdout disusun 3 baris
// (±1,5 z15,5 / ±2,0 z17,5 / ±2,8 z19,5, story.ts holdouts_pos) —
// keenamnya utuh di dalam frame DAN di dalam bukaan pintu.
const S7 = toCamFn(pushIn3d([0, 0, 17], 11, 10, 4.5, { azDeg: 180, elevDeg: 10, lookY: 1.0, fov: 50 }), 788, 137);
// S8 — MEDIUM FRONTAL tawaran, push-in 5,8 -> 5,0 m, fov 46: MANAJER
// menggeser AMPLOP (envelopeAt) ke arah TANI; TANI menggeleng, tangan
// menolak. (v1: az 150 + dist 4,5 -> 3,8 — TANI terpotong kanan + MANAJER
// terpotong kiri; akar: kamera SE terlalu dekat untuk dua orang di dua sisi
// meja. v2: az 180 frontal + jarak lebih jauh — keduanya masuk frame.)
const S8 = toCamFn(pushIn3d([0, 0, 17.5], 5.8, 5.0, 5.3, { azDeg: 180, elevDeg: 8, lookY: 1.0, fov: 46 }), 925, 161);
// S9 — MACRO buku hukum (fov 40, elev 20) -> hard cut -> MEDIUM TANI bosan
// (fov 46): jam berdetak, kepala tertunduk.
const S9a = toCamFn(pushIn3d([0, 0, 17.5], 2.2, 2.0, 2.8, { azDeg: 180, elevDeg: 20, lookY: 0.9, fov: 40 }), 1086, 84);
const S9b = toCamFn(pushIn3d([0, 0, 17.5], 4, 3.6, 3.0, { azDeg: 180, elevDeg: 6, lookY: 1.0, fov: 46 }), 1170, 92);
// S10 — HIGH ANGLE ruangan, fov 46: kursi kedua DISERET keluar
// (chairDragAt) + holdout berjalan pergi membawa tumpukan kerja
// (holdoutExitAt + carriedStackFx di cast.ts) + TANI tetap duduk.
// v3 F5 (8 Des 2026): kamera PINDAH ke UTARA ruangan (az 0, dist 4,5,
// tinggi 4,5 — lensa 0,5 m di utara dinding utara z21, menghadap selatan
// ke pintu; jarak 0,5 m disengaja: puncak dinding (y3,0) terlihat 72° ke
// bawah, di luar tepi bawah frame 62°, jadi dinding TIDAK masuk frame —
// dari dist 5 m puncak dinding masih di tepi bawah frame). v2 dari
// koridor selatan (az 180, dist 7, tinggi 5, lensa z10): dinding selatan
// ruangan (z13,56, tinggi 3 m) tepat di antara lensa dan Tani — garis
// pandang ke kepala Tani (y~1,2) melewati dinding di y~3,1, jadi hanya
// puncak kepala + mata yang terlihat di atas "partisi putih", dan Raka di
// pintu (z14,5, 1 m di balik dinding) ikut tertutup. Dari utara tidak ada
// dinding antara lensa dan Tani/meja/kursi diseret/holdout pergi/Raka di
// pintu — semuanya terbaca dalam 1 detik. (v1: target x 0 — RAKA
// terpotong kiri 43 px; v2: target x 0,3. v2b: RAKA pindah ke dalam pintu
// (z 14,5) — di z 12,9 dia 2,7 m di depan kamera high, cuma sepotong
// kepala di tepi bawah frame. Holdout keluar lewat jalur tengah
// (-0,8,15,5) — dari jalur barat dia di luar half-width kamera high di
// kedalaman itu.)
const S10 = toCamFn(highAngle([0.3, 0, 17], 4.5, 4.5, { azDeg: 0, lookY: 0.8, fov: 46, creep: 0.05 }), 1262, 131);
// S11 — MEDIUM TANI terima slip gaji (fov 46) -> hard cut -> HIGH skyline
// TIGA MENARA (fov 50): menara berdiri jelas + awan + burung.
// (v1: dist 30, lookY 6, menara x -12/0/13 — cuma menara tengah yang
// masuk frame; akar: lebar skyline 25 m vs half-width 7,9 m. v2: dist 55,
// lookY 10 + menara dirapatkan ke x -8/0/8 — ketiganya + puncak menara
// tertinggi masuk frame.)
const S11a = toCamFn(pushIn3d([-2, 0, -1], 6, 5, 3.0, { azDeg: 30, elevDeg: 8, lookY: 1.0, fov: 46 }), 1393, 90);
const S11b = toCamFn(highAngle([0, 0, -38], 55, 16, { azDeg: 0, lookY: 10, fov: 50, creep: 0.03 }), 1483, 103);
// S12 — SIDE TRACKING sepanjang jendela besar (target bergerak x -4 -> 4,
// z -7,2), fov 46: 7 pekerja window-seat duduk menatap luar, koran/buku
// di pangkuan, kota Tokyo di luar jendela.
// v2 (still S12 v1 GAGAL): sideDist 4,7 -> 10 — dari 4,7 m half-width frame
// cuma 1,1 m jadi hanya 1 pekerja yang terlihat; dari 10 m muat 2-3
// pekerja sekaligus (deretan terbaca) + meja kantor jadi foreground bawah.
const S12 = toCamFn(trackingSide((t: number) => {
  return [-4 + 1.5 * t, 0, -7.2] as V3;
}, 1.5, 5.3, { dir: "x", sideDist: 10, side: "right", eyeH: 1.6, lookY: 0.9, fov: 46 }), 1586, 162);
// S13 — MEDIUM GOLDEN ruangan, push-in 4,5 -> 3,8 m, fov 46: TANI membaca
// buku teknik + halaman kalender JATUH 2x (calendarAt) + tumpukan laporan
// tumbuh + sinar sore hangat lewat jendela (bloom).
const S13 = toCamFn(pushIn3d([0, 0, 17.5], 4.5, 3.8, 5.4, { azDeg: 200, elevDeg: 8, lookY: 1.0, fov: 46 }), 1748, 164);
// S14 — CRANE UP koridor golden: naik 1,6 -> 3,2 m membuka panorama
// (RAKA + TOMMY two-shot + TANI BERJALAN di latar + skyline senja),
// fov 46, fade out f2052-2084.
const S14 = toCamFn(craneUp([0, 0, 11.6], 1.6, 3.0, 5.7, { dist: 5, azDeg: 0, lookY: 1.0, fov: 46 }), 1912, 172);

const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: S1 }],
  2: [{ f: 108, s: S2 }],
  3: [{ f: 246, s: S3 }],
  4: [{ f: 391, s: S4 }],
  5: [{ f: 557, s: S5 }],
  6: [{ f: 678, s: S6 }],
  7: [{ f: 788, s: S7 }],
  8: [{ f: 925, s: S8 }],
  9: [{ f: 1086, s: S9a }, { f: 1170, cut: true, s: S9b }],
  10: [{ f: 1262, s: S10 }],
  11: [{ f: 1393, s: S11a }, { f: 1483, cut: true, s: S11b }],
  12: [{ f: 1586, s: S12 }],
  13: [{ f: 1748, s: S13 }],
  14: [{ f: 1912, s: S14 }],
};

// No impact kick in this video (no explosion — skill TANPA GETAR).
export const kickAt = (_t: number) => 0;
export const camAt = (id: number, f: number): Cam => run(CAMS[id], f);
export const keyEnd = (id: number, f: number) => {
  let e = 0;
  for (const k of CAMS[id]) if (f >= k.f) e = k.f + (k.cut ? 0 : k.dur ?? 24);
  return Math.max(f, e);
};

export type Dof = { f: number; dur?: number; cInf: number; focus?: (f: number) => V3 };
export const DOF: Dof[] = [{ f: 0, cInf: 0 }];
export const dofAt = (_f: number) => ({ cInf: 0, focus: undefined as ((f: number) => V3) | undefined });
export const focusAt = (id: number, f: number): V3 => camAt(id, f).look;

export type Fg = { a: number; b: number; kit: string; pos: V3; s?: number; yaw?: number };
export const FOREGROUND: Fg[] = [];
