// Why Samurai Feared The Flying Thunder — "WHY SAMURAI FEARED THE FLYING THUNDER" (Video 116, True Toon Tales).
// Ricks Clips #148 (YouTube R-mWVMM-LAs). ORIGINAL. 1080x1920, 30 fps, TOTAL 2042 frame (68,06 dtk — dari audio / segments.json, 15 segmen).
// Batas scene AKTUAL dari voice-en/segments.json:
//   S1 0.40-4.32 | S2 4.57-11.46 | S3 11.71-21.28 | S4 21.53-28.28
//   S5 28.53-37.55 | S6 37.80-44.88 | S7 45.13-68.06.
//   (S7a deadpan 45.13-50.98, ledakan f1529, S7b 50.98-60.00, S7c callback
//   60.13-65.39, S7d CTA+fade 65.54-68.06.)
// Dialog windows (segments.json): RAKA S1 f12-129, S3-1 f351-474, S3-2
// f578-638, S5 f1076-1127, S7c f1899-1962; TOMMY S3 f479-573, S5 f1006-1072,
// S7c f1804-1894. Lip-sync 4,2 Hz untuk SEMUA dialog. SAMURAI BESAR + penjaga
// + samurai latar TIDAK bicara.
// DUO WAJIB (Kondo 7 Des ~22:22 WIB): TOMMY + RAKA berdua di setiap video.
// RAKA = pemeran utama (pembela muda berjubah hijau, kamera mengikutinya);
// TOMMY = kapten samurai (meragukan). Nama keduanya diucapkan (Raka: "Tommy"
// S3/S5/S7; Tommy: "Raka" S3/S5). DEBAT 3 ronde: S3, S5, S7c.
// KOSTUM CERITA (SHOT_SPEC.md): RAKA = jubah hijau tua #2a6a4a (hitatare) +
// ikat pinggang cokelat + sandal. TOMMY = armor yoroi biru-tua/indigo +
// aksen emas + kabuto gelap (topi "cap" + emas) + katana di pinggang.
// SAMURAI BESAR = armor yoroi merah + palu godam, skala 1,15.
// SAMURAI LATAR = 10–14 orang, armor yoroi variasi (biru/merah/cokelat/abu).
// KARAKTER 2.98D TETAP (Kondo 8 Des ~02:40 WIB): kartu 2D di dunia 3D,
// kartu 600x1000, sol y=975, tinggi ±2,25 m, billboard yaw-only, contact
// blob, idle (napas/kedip/lip-sync), kaki menapak saat jalan.
// DUNIA: Jepang feodal, malam pengepungan — dinding kota kayu + gerbang
// (z -6, x -16..16, tinggi 5 m, menara jaga x -8 tinggi 8 m), kamp samurai
// (z 0..22: 4 tenda + 2 api unggun + spanduk nobori + rak senjata),
// tenda kapten (pusat -10,0,-11), panggung cutaway bom (12,0,-11),
// tanah + rumput + batu + pinus di tepi. Malam bulan (silver) → fajar (golden).
// KONSEP KAMERA (SHOT_SPEC.md): satu kamera terus mengikuti bom besi hitam —
// dari tangan Raka, menggelinding masuk kamp, dibuka isinya, sampai meledak
// dan fajar menyingsing di atas kamp.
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
export const TOTAL = 2042; // 68,06 dtk x 30 fps (68,06*30 = 2041,8 -> 2042)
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
    name: "Raka (pembela muda)", body: "#2a6a4a", legs: "#2a6a4a", shoes: "#6a4a2a",
    skin: "#FFE0BD", hat: "quiff", hatColor: "#241a12", hair: "#241a12",
    brow: "#241a12", browThick: 0.04, buttons: "#8a6a3a", pocket: "#f7f5ef", scale: 0.97,
  },
  tommy: {
    name: "Tommy (kapten samurai)", body: "#2a3468", legs: "#232a4a", shoes: "#14100f",
    skin: "#FFE0BD", hat: "cap", hatColor: "#1c2340",
    brow: "#17121a", browThick: 0.04, buttons: "#c9a227", pocket: "#f2e8d5", scale: 1.0,
  },
  bigsamurai: {
    name: "Samurai Besar (palu godam)", body: "#8a2a22", legs: "#5a1e18", shoes: "#241a12",
    skin: "#E8B88A", hat: "cap", hatColor: "#5a1e18",
    brow: "#1a1210", browThick: 0.05, buttons: "#c9a227", scale: 1.15,
  },
  samurai: {
    name: "Samurai pemukul pedang", body: "#3a4a6a", legs: "#2a3450", shoes: "#241a12",
    skin: "#FFE0BD", hat: "cap", hatColor: "#2a3450",
    brow: "#17121a", browThick: 0.04, buttons: "#c9a227", scale: 1.0,
  },
  guard: {
    name: "Penjaga kamp", body: "#2a4a6a", legs: "#22384e", shoes: "#1c1610",
    skin: "#E8B88A", hat: "cap", hatColor: "#22384e",
    brow: "#17121a", browThick: 0.04, scale: 0.98,
  },
  warga: {
    name: "Samurai latar", body: "#3a4a6a", legs: "#2a3450", shoes: "#241a12",
    skin: "#FFE0BD", hat: "cap", hatColor: "#2a3450",
    brow: "#17121a", browThick: 0.03, scale: 0.95,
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
  1: [{ who: "raka", action: "point", pos: [0, 0, 7], rotY: 0 }],
  2: [
    // Raka kecil di gerbang memegang bom (wide malam); Tommy TIDAK di S2 —
    // kapten sedang tidur di dalam kota (naskah S4: "while the captain slept").
    { who: "raka", action: "idle", pos: [0, 0, -4], rotY: 0 },
  ],
  3: [
    { who: "raka", action: "point", pos: [-9.5, 0, -10.5], rotY: 0.3 },
    { who: "tommy", action: "cross", pos: [-10.6, 0, -10.5], rotY: -0.3 },
  ],
  4: [
    // Raka di gerbang menggelindingkan bom (lengan terulur, bom 3D di tangan);
    // bom-nya sendiri bergerak via bombAt (world.ts). Penjaga kamp menyelam
    // ditangani stage() (diveAt) — bukan cast statis.
    { who: "raka", action: "point", pos: [0, 0, -4.5], rotY: 0 },
  ],
  5: [
    // Samurai memukul bom dengan katana (katana 3D di tangan, patah f934);
    // Tommy shock di kiri, Raka menunjuk "the big one" di kanan;
    // Samurai Besar sudah kelihatan di tepi (foreshadow palu S7a).
    { who: "samurai", action: "strike", pos: [0.5, 0, 3.8], rotY: -0.2 },
    { who: "tommy", action: "shock", pos: [-1.8, 0, 5.0], rotY: 0.3 },
    { who: "raka", action: "point", pos: [2.2, 0, 5.0], rotY: -0.4 },
    { who: "bigsamurai", action: "idle", pos: [3.2, 0, 2.8], rotY: -0.3, scale: 1.15 },
  ],
  6: [{ who: "raka", action: "idle", pos: [10.8, 0, -9.2], rotY: -0.5 }],
  7: [
    // Deadpan kamp: Samurai Besar mengangkat palu di atas bom (tengah),
    // duo di tepi menonton. Palu 3D di tangan via hammerAt (world.ts).
    { who: "bigsamurai", action: "hammer", pos: [1.2, 0, 3.5], rotY: 0, scale: 1.15 },
    { who: "raka", action: "idle", pos: [3.2, 0, 6.2], rotY: -0.4 },
    { who: "tommy", action: "shock", pos: [-2.4, 0, 6.2], rotY: 0.4 },
  ],
  8: [
    // S7b = ledakan + fajar di atas kamp berasap, TANPA orang di frame
    // (duo "di atas dinding" — kembali di S7c).
  ],
  9: [
    { who: "raka", action: "grin", pos: [0.6, 5, -6], rotY: 0 },
    { who: "tommy", action: "grin", pos: [-0.6, 5, -6], rotY: 0 },
  ],
  10: [
    { who: "raka", action: "idle", pos: [1.0, 5, -6], rotY: 0 },
    { who: "tommy", action: "idle", pos: [0.0, 5, -6], rotY: 0 },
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
// Dinding kota (z -6, x -16..16, tinggi 5 m: dasar batu 1,2 m + palisade kayu
// 3,8 m), gerbang kayu (bukaan x -1,6..1,6), menara jaga (x -8, tinggi 8 m).
// Tenda kapten pusat (-10,0,-11): 5x4 m, tinggi 3 m, bukaan +z.
// Panggung cutaway pusat (12,0,-11): platform batu 3x2 m + bom raksasa terbelah.
// Kamp (z 0..22): 4 tenda + 2 api unggun (utama (0,0,4.5), kedua (8,0,12)) +
// spanduk nobori + rak senjata + tumpukan kayu + batu. Pinus di tepi.
export const WALL: { x: [number, number]; z: number; h: number } = { x: [-16, 16], z: -6, h: 5 };
export const GATE: { x: [number, number]; z: number; w: number } = { x: [-1.6, 1.6], z: -6, w: 3.2 };
export const TOWER: { x: number; z: number; h: number } = { x: -8, z: -6.5, h: 8 };
export const TENT_CAPTAIN: { x: number; z: number } = { x: -10, z: -11 };
export const CUTAWAY: { x: number; z: number } = { x: 12, z: -11 };
export const FIRE_MAIN: [number, number] = [0, 4.5];
export const FIRE_SECOND: [number, number] = [8, 12];
export const TABLE_POS: [number, number] = [-10, -10.2];
export const BOMB_R = 0.16; // jari-jari bom besi (m) — ref 05 bola besi
// compat names (world.ts/cast.ts pola pabrik)
export const CAMP: [number, number] = [0, 4.5];
export const GATE_X = 0; export const FLAG_X = 6; export const FLAG_Z = 2.4;
export const SIGN_X = 0; export const ARSENAL_X = 6;

// ---------------- story beats (frames at 30 fps, from segments.json) ----------------
export const RAKA_S1_W = 12;      // S1 hook "One man rolled..." mulai (0,40 dtk)
export const RAKA_S1_END = 129;   // S1 selesai (4,32 dtk)
export const RAKA_S3A_W = 351;    // S3 Raka-1 "I built it myself..." mulai
export const RAKA_S3A_END = 474;
export const TOMMY_S3_W = 479;    // S3 Tommy "A bomb that doesn't explode?..." mulai
export const TOMMY_S3_END = 573;
export const RAKA_S3B_W = 578;    // S3 Raka-2 "Give it time, Tommy..." mulai
export const RAKA_S3B_END = 638;
export const TOMMY_S5_W = 1006;   // S5 Tommy "They're standing around..." mulai
export const TOMMY_S5_END = 1072;
export const RAKA_S5_W = 1076;    // S5 Raka "Watch the big one, Tommy..." mulai
export const RAKA_S5_END = 1127;
export const TOMMY_S7_W = 1804;   // S7c Tommy "So the scariest bomb..." mulai
export const TOMMY_S7_END = 1894;
export const RAKA_S7_W = 1899;    // S7c Raka "For ten minutes, Tommy." mulai
export const RAKA_S7_END = 1962;
export const UNLUCKILY_F = 1393;  // kata "Unluckily" (46,42 dtk) — flip + record scratch 46,02 dtk
export const MUSIC_STOP = 1354;   // musik berhenti total (45,13 dtk) — deadpan S7
export const EXPLOSION_F = 1529;  // kata "powder." (50,98 dtk) — fuse mencapai mesiu, LEDAKAN
export const HAMMER_F = 1493;     // kata "hammer" (49,78 dtk) — palu terangkat penuh
export const SNAP_F = 934;        // kata "snapped" (31,14 dtk) — katana PATAH dua
export const STRIKE_F = 900;      // kata "struck" (30,00 dtk) — katana menghantam bom
export const ROLL_F = 716;        // kata "rolled" S4 (23,88 dtk) — bom mulai menggelinding
export const DIVE_F = 794;        // kata "dived" S4 (26,46 dtk) — penjaga menyelam
export const CTA_W = 1966;        // "Subscribe," mulai (65,54 dtk)
export const SUBSCRIBE = 1966;
export const SHARE_LAST = 2042;   // kata terakhir "run." (68,06 dtk)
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
export const FLASHES: number[] = [EXPLOSION_F];
/** Flash putih ledakan: 0,9 di f1529, decay 6 frame (flash yang disengaja). */
export const flashAt = (f: number): number => {
  const d = f - EXPLOSION_F;
  if (d < 0 || d > 6) return 0;
  return 0.9 * (1 - d / 6);
};
export const flashU = flashAt;
export const fogAt = (_f: number): number => 0;
export const gateOpenAt = (_f: number): number => 0;
export const flagDropAt = (_f: number): number => 0;
export const rainAt = (_f: number): number => 0; // malam kering — tidak ada hujan
export const candleAt = (f: number): number => 0.85 + 0.15 * Math.sin(f * 0.35) + 0.05 * Math.sin(f * 1.3);
export const fireAt = candleAt; // api unggun: flicker 2-sinus yang sama
export const furnaceAt = candleAt;
export const emberAt = candleAt;
export const snowAt = (_f: number): number => 0;
/** Asap ledakan: 0 sebelum ledakan, naik ke 1 selama S7b, lalu menipis di S7c/d. */
export const smokeAt = (f: number): number => {
  if (f < EXPLOSION_F) return 0;
  if (f < 1700) return smooth((f - EXPLOSION_F) / 60);
  if (f < 1966) return 1 - 0.4 * smooth((f - 1700) / 266);
  return 0.6;
};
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
/** plain fade-out (S7d tail f2010-2042). */
export const fadeAt = (f: number): number => {
  if (f < 2010) return 0;
  if (f >= TOTAL) return 1;
  return smooth((f - 2010) / 32);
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
export const BURST_FRAMES: number[] = [EXPLOSION_F];
export const helmetAt = (_f: number): number => 0;
export const copyWakeAt = (_f: number): number => 0;
export const swayAt = (f: number): number => Math.sin(f * 0.05);
export const neonAt = (f: number): number => 0.85 + 0.15 * Math.sin(f * 0.05);
export const coalAt = (_f: number): number => 1;
export const chairBurnAt = (_f: number): number => 0;
export const chairFallAt = (_f: number, _k: number): number => 0;
export const duckAt = (_i: number, _f: number) => ({ x: 0, z: 0, bob: 0 });
export const gullAt = (_i: number, _f: number) => ({ x: 0, y: 0, z: 0, sit: false });
/** Posisi bom besi hitam per frame (pusat bola, y = permukaan + r).
 *  S1 di tangan Raka (world.ts override ke posisi tangan); S2 menggelinding
 *  dari gerbang ke tengah kamp; S3 di atas meja rendah tenda; S4 menggelinding
 *  gerbang -> api unggun; S5 diangkat samurai lalu jatuh ke tanah; S6
 *  tersembunyi (panggung cutaway yang tampil); S7a di tanah di bawah palu;
 *  S7b+ hilang (meledak). */
export const bombAt = (f: number): { pos: V3; visible: boolean } => {
  // pos = GROUP ORIGIN (titik kontak bawah bola): tanah y=0, meja y=0,475,
  // tangan y=0,84 (pusat bola 0,16 di atas origin). world.ts memakai langsung.
  if (f < 137) return { pos: [0, 0.71, 6.6], visible: true }; // S1: di tangan (world.ts pindah ke tangan persis)
  if (f < 290) return { pos: [0, 0, -4], visible: true }; // S2: di kaki Raka di gerbang
  if (f < 330) { const u = smooth((f - 290) / 40); return { pos: [0, 0, -4 + 6 * u], visible: true }; } // S2: menggelinding ke kamp
  if (f < 351) return { pos: [0, 0, 2], visible: true };
  if (f < 646) return { pos: [-10, 0.475, -10.2], visible: true }; // S3: di meja rendah tenda
  if (f < ROLL_F) return { pos: [0, 0, -5], visible: true }; // S4: di gerbang
  if (f < 785) { const u = smooth((f - ROLL_F) / 69); return { pos: [0, 0, -5 + 9.2 * u], visible: true }; } // S4: menggelinding ke api unggun
  if (f < 856) return { pos: [0, 0, 4.2], visible: true }; // berhenti di samping api
  if (f < 868) return { pos: [0, 0, 4.2], visible: true };
  if (f < 940) return { pos: [0.18, 0.74, 3.98], visible: true }; // S5: di tangan kanan samurai (pusat bola 0,9) — FIX ronde 3: dulu di tengah dada, menutupi dagu/mulut; katana di tangan kiri (kanan kamera)
  if (f < 1134) return { pos: [0, 0, 4.2], visible: true }; // S5 akhir: kembali ke tanah
  if (f < 1354) return { pos: [0, 0, 4.2], visible: false }; // S6: tersembunyi (cutaway)
  if (f < EXPLOSION_F) return { pos: [0, 0, 4.2], visible: true }; // S7a: di bawah palu
  return { pos: [0, 0, 4.2], visible: false }; // S7b+: meledak
};
/** Katana samurai S5: utuh di tangan samurai sampai f934, lalu PATAH —
 *  setengah di tangan, setengah jatuh ke tanah. */
export const katanaAt = (f: number): { visible: boolean; broken: boolean } => ({
  visible: f >= 856 && f < 1134,
  broken: f >= SNAP_F,
});
/** Palu godam Samurai Besar: S5 di samping (dipegang rendah), S7a terangkat
 *  (f1400-1493 naik, lalu tahan sampai ledakan). */
export const hammerAt = (f: number): { visible: boolean; raise: number } => {
  if (f >= 856 && f < 1134) return { visible: true, raise: 0 }; // S5: dipegang rendah
  if (f >= 1354 && f < EXPLOSION_F) return { visible: true, raise: f < 1400 ? 0 : smooth((f - 1400) / 93) }; // S7a: terangkat
  return { visible: false, raise: 0 };
};
/** Bola api ledakan: skala 0 -> 1 selama f1529-1545, lalu mengecil + asap naik. */
export const explosionAt = (f: number): number => {
  if (f < EXPLOSION_F) return 0;
  if (f < EXPLOSION_F + 16) return smooth((f - EXPLOSION_F) / 16);
  // FIX gate ronde 5: dulu ekor 0,3 bertahan sampai f1799 — bola api putih
  // masih menggantung di f1650 (still s7b-dawn: bola putih raksasa di atas
  // api unggun). Kini 1 -> 0 selama f1545-1619; sesudahnya hanya asap + fajar.
  if (f < EXPLOSION_F + 90) return 1 - smooth((f - EXPLOSION_F - 16) / 74);
  return 0;
};
/** Bara sumbu di bom: redup, lalu menyala terang saat mendekati ledakan (S7a). */
export const fuseAt = (f: number): number => {
  // FIX gate ronde 3: sumbu MENYALA sejak awal (dulu 0 sampai f1354 — bara
  // tidak terlihat di S2/S4/S5, bom sulit dibaca di tanah). 0,15 di tangan,
  // 0,25 saat menggelinding/menunggu, lalu merambat ke 1,0 di S7a.
  if (f < 290) return 0.15;
  if (f < 1354) return 0.25;
  if (f < 1400) return 0.25;
  if (f < EXPLOSION_F) return 0.25 + 0.75 * smooth((f - 1400) / 129);
  return 0;
};
/** Penjaga kamp menyelam (S4): roll kartu 0 -> 1,35 rad setelah f794. */
export const diveAt = (f: number): number => {
  if (f < DIVE_F) return 0;
  return 1.35 * smooth((f - DIVE_F) / 14);
};
/** Kemajuan cat S4 pink — tidak dipakai (dunia luar, bukan sel); compat no-op. */
export const paintAt = (_f: number): number => 0;
export const waveHeightAt = (_f: number): number => 0;
export const crestAt = (_f: number) => ({ h: 0, x: 0 });
export const troughAt = (_f: number) => ({ d: 0, x: 0 });
export const waveMeetAt = (_f: number): number => 0;
export const oceanPhaseAt = (f: number): number => f / FPS;
export const DUCK_N = 0; export const GULL_N = 0;
export const CROWD_N = 12; export const DECK_CREW_N = 10; export const PIER_CREW_N = 5;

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
/** RAKA: S1 hook di depan api unggun | S2 di gerbang | S3 debat di tenda |
 *  S4 di gerbang menggelindingkan bom | S5 menunjuk Samurai Besar |
 *  S6 di panggung cutaway | S7a di tepi kamp | S7c/d duo di atas dinding (y=5). */
const RAKA_KEYS: Key[] = [
  { f: 0, p: [0, 0, 7] }, { f: 129, p: [0, 0, 7] },
  { f: 137, p: [0, 0, -4] }, { f: 344, p: [0, 0, -4] },
  { f: 351, p: [-9.5, 0, -10.5] }, { f: 638, p: [-9.5, 0, -10.5] },
  { f: 646, p: [0, 0, -4.5] }, { f: 848, p: [0, 0, -4.5] },
  { f: 856, p: [2.2, 0, 5.0] }, { f: 1127, p: [2.2, 0, 5.0] },
  { f: 1134, p: [10.8, 0, -9.2] }, { f: 1346, p: [10.8, 0, -9.2] },
  { f: 1354, p: [3.2, 0, 6.2] }, { f: 1528, p: [3.2, 0, 6.2] },
  { f: 1804, p: [0.6, 5, -6] }, { f: 1962, p: [0.6, 5, -6] },
  { f: 1966, p: [1.0, 5, -6] }, { f: 2042, p: [3.0, 5, -6] },
];
export const rakaAt = (f: number): V3 => lerpKeys(RAKA_KEYS)(f);
const TOMMY_KEYS: Key[] = [
  { f: 0, p: [2.5, 0, 8.5] }, // S1: Tommy tidak di frame (di luar CU hook)
  { f: 137, p: [2.5, 0, 8.5] },
  { f: 351, p: [-10.6, 0, -10.5] }, { f: 638, p: [-10.6, 0, -10.5] },
  { f: 646, p: [2.5, 0, 8.5] }, { f: 848, p: [2.5, 0, 8.5] }, // S4: kapten tidur (tidak di frame)
  { f: 856, p: [-1.8, 0, 5.0] }, { f: 1127, p: [-1.8, 0, 5.0] },
  { f: 1134, p: [2.5, 0, 8.5] }, { f: 1346, p: [2.5, 0, 8.5] },
  { f: 1354, p: [-2.4, 0, 6.2] }, { f: 1528, p: [-2.4, 0, 6.2] },
  { f: 1804, p: [-0.6, 5, -6] }, { f: 1962, p: [-0.6, 5, -6] },
  { f: 1966, p: [0.0, 5, -6] }, { f: 2042, p: [2.0, 5, -6] },
];
export const tommyAt = (f: number): V3 => lerpKeys(TOMMY_KEYS)(f);
/** Samurai pemukul pedang S5 — diam di dekat api unggun. */
const SAMURAI_KEYS: Key[] = [
  { f: 0, p: [0.5, 0, 3.8] }, { f: 2042, p: [0.5, 0, 3.8] },
];
export const samuraiAt = (f: number): V3 => lerpKeys(SAMURAI_KEYS)(f);
/** Samurai Besar — S5 di tepi kamp, S7a di tengah dengan palu. */
const BIG_KEYS: Key[] = [
  { f: 0, p: [3.2, 0, 2.8] }, { f: 1127, p: [3.2, 0, 2.8] },
  { f: 1354, p: [1.2, 0, 3.5] }, { f: 1528, p: [1.2, 0, 3.5] },
  { f: 2042, p: [1.2, 0, 3.5] },
];
export const bigAt = (f: number): V3 => lerpKeys(BIG_KEYS)(f);
export const walkXAt = (f: number): number => rakaAt(f)[0];

// ---------------- expressions per shot ----------------
export const rakaExpr = (f: number): string =>
  // S1 HOOK: "neutral" (mata dot TERBUKA, deadpan ala soldier Drive —
  // pelajaran Drain gate g0: "grin" = mata "happy" tertutup permanen).
  f < 129 ? "neutral" : f < 344 ? "stern" : f < 638 ? "stern" : f < 848 ? "neutral"
  : f < 1127 ? "stern" : f < 1346 ? "neutral" : f < 1528 ? "neutral"
  : f < 1804 ? "neutral" : f < 1962 ? "grin" : "neutral";
export const tommyExpr = (f: number): string =>
  f < 344 ? "neutral" : f < 638 ? "stern" : f < 848 ? "neutral"
  : f < 1006 ? "stern" : f < 1127 ? "shock" : f < 1346 ? "stern"
  : f < 1528 ? "shock" : f < 1804 ? "neutral" : f < 1962 ? "grin" : "neutral";
export const bigExpr = (_f: number): string => "stern";
export const samuraiExpr = (f: number): string => f < 934 ? "stern" : "shock";

// ---------------- props: bom / katana / palu (compat no-op untuk pola lama) ----------------
export type CanState = { visible: boolean; pouring: boolean; tilt: number };
export const paintCanAt = (_f: number): CanState => ({ visible: false, pouring: false, tilt: 0 });
export const oilCanAt = paintCanAt;
export const rollerAt = (_f: number): { visible: boolean } => ({ visible: false });
export const pinkCardAt = (_f: number): { visible: boolean; held: boolean } => ({ visible: false, held: false });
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

// ---------------- crowd (samurai latar di kamp + di balik dinding) ----------------
export const crowdPos = (i: number): [number, number] => {
  const xs = [-5, 6.5, -3, 4, -6, 7, -2, 6, 4.5, -7];
  const zs = [2, 3.5, 8, 9, 6, 4, 12, 13, 0.5, 10];
  return [xs[i % xs.length], zs[i % zs.length]];
};
export const porchPos = (i: number): [number, number] => crowdPos(i);
/** Samurai latar di KAMP (z 0..14) — di sekitar api unggun + tenda, tidak
 *  di jalur bom menggelinding (x 0, z -5..4,2) dan tidak di garis pandang S5. */
export const DECK_CREW: [number, number][] = [
  [-5, 2], [6.5, 3.5], [-3, 8], [4, 9], [-6, 6], [7, 4],
  [-2, 12], [6, 13], [4.5, 0.5], [-7, 10],
];
export const PIER_CREW: [number, number][] = [
  [-5, 2], [5, 2], [4, 9], [7, 4], [6, 13],
];
export const CROWD: [number, number][] = DECK_CREW;
/** Samurai di balik dinding kota (sisi kota, z -9) — kelihatan di S2 wide + S7d. */
export const CELL_CREW: [number, number][] = [
  [-14, -9], [-6, -9], [14, -9], [8, -9],
];
/** Dua penjaga kamp yang menyelam saat bom berhenti (S4) — posisi tetap.
 *  FIX gate ronde 7: dulu (±2,2, 4,8) — dari kamera tracking timur, penjaga
 *  kiri 20° di luar frame (still s4-dive ronde 3: hanya 1 penjaga terlihat).
 *  Dipindah ke (±1,6, 5,0): mengapit api unggun, keduanya muat di frame. */
export const GUARDS: [number, number][] = [
  [1.6, 5.0], [-1.6, 5.0],
];

// ---------------- camera shake / rest ----------------
/** Camera shake: 0 kecuali saat LEDAKAN (f1529) — guncang besar lalu
 *  decay 24 f. */
export const shakeAt = (f: number): number => {
  const d = f - EXPLOSION_F;
  if (d < 0 || d > 24) return 0;
  return (1 - d / 24) * 1.2;
};
/** Onetake float envelope: 1 normal, smoothstep ke 0 dalam 12 f sebelum rest,
 *  0 selama rest (kamera DIAM TOTAL). Dua rest: palu terangkat f1499-1528
 *  (sebelum ledakan) + S7d f2012-2042. */
export const REST = { a: 2012, b: 2042 };
export const REST_HAMMER = { a: 1499, b: 1528 };
export const floatEnv = (f: number): number => {
  if ((f >= REST_HAMMER.a && f <= REST_HAMMER.b) || (f >= REST.a && f <= REST.b)) return 0;
  if (f >= REST_HAMMER.a - 12 && f < REST_HAMMER.a) {
    const u = (f - (REST_HAMMER.a - 12)) / 12;
    return 1 - (u * u * (3 - 2 * u));
  }
  if (f >= REST.a - 12 && f < REST.a) {
    const u = (f - (REST.a - 12)) / 12;
    return 1 - (u * u * (3 - 2 * u));
  }
  return 1;
};

// ---------------- SHOTS ----------------
export type ShotDef = {
  n: number; a: number; b: number; light: "day" | "calm" | "silver" | "night" | "golden";
  crowd?: "hook" | "ship" | "debate" | "pond" | "pour" | "macro" | "calm" | "lifeboat" | "callback" | "cta";
  onetake?: { carry: string; inFrame: string; concept: string };
  sunDiscAz?: number; sunDiscEl?: number;
};
export const SHOTS: ShotDef[] = [
  { n: 1, a: 0, b: 129, light: "silver", crowd: "hook",
    onetake: { carry: "Raka + bom hitam — hook besar jadi jangkar tiap shot berikut",
      inFrame: "Raka close-up 65%, wajah besar + jubah hijau + bom hitam di tangan + api unggun di belakang",
      concept: "Wajah dulu, bom kemudian: satu orang melawan sepuluh ribu samurai" } },
  { n: 2, a: 137, b: 344, light: "silver", crowd: "ship",
    onetake: { carry: "Bom hitam (di tangan Raka di gerbang → menggelinding ke kamp)",
      inFrame: "Dinding kota + gerbang + kamp di bawah + bulan + Raka kecil di gerbang",
      concept: "Dari dinding kota ke kamp: legenda Flying Thunder dimulai" } },
  { n: 3, a: 351, b: 638, light: "night", crowd: "debate",
    onetake: { carry: "Raka + Tommy (duo) + bom di meja rendah",
      inFrame: "Raka vs Tommy berhadapan di tenda kapten, bom hitam di meja, lampion hangat",
      concept: "Dua kepala beradu di tenda: bom yang tidak meledak?" } },
  { n: 4, a: 646, b: 848, light: "silver", crowd: "pour",
    onetake: { carry: "Bom hitam menggelinding (gerbang → api unggun)",
      inFrame: "Bom menggelinding + Raka di gerbang + 2 penjaga menyelam + api unggun",
      concept: "Satu gelindingan pelan: bom berhenti di samping api — dan tidak terjadi apa-apa" } },
  { n: 5, a: 856, b: 1127, light: "silver", crowd: "macro",
    onetake: { carry: "Bom hitam + katana (patah)",
      inFrame: "Samurai mengangkat bom + katana patah dua + kerumunan bertaruh + Samurai Besar di tepi",
      concept: "Pedang patah, kerumunan bertaruh: bom yang tidak bisa dibuka" } },
  { n: 6, a: 1134, b: 1346, light: "night", crowd: "macro",
    onetake: { carry: "Bom (penampang raksasa → bom utuh)",
      inFrame: "Penampang bom raksasa: tabung kayu + gelondong sumbu menyala + mesiu",
      concept: "Sedekat isi bom: sumbu melilit seperti benang di gelondong" } },
  { n: 7, a: 1354, b: 1528, light: "silver", crowd: "calm",
    onetake: { carry: "Duo + bom + palu terangkat",
      inFrame: "Samurai Besar mengangkat palu di atas bom + sumbu menyala merayap + kerumunan diam",
      concept: "Luckily / Unluckily: palu terangkat, sumbu hampir sampai — diam total" } },
  { n: 8, a: 1529, b: 1800, light: "golden", crowd: "lifeboat",
    onetake: { carry: "Kamp + asap + fajar (bom sudah meledak)",
      inFrame: "Bola api + asap + kamp berasap + langit fajar",
      concept: "Ledakan menyalakan malam seperti fajar: bom yang menunggu paling menakutkan" } },
  { n: 9, a: 1804, b: 1962, light: "golden", crowd: "callback",
    onetake: { carry: "Duo (wajah) — debat penutup di atas dinding saat fajar",
      inFrame: "Kedua wajah + dinding kota + langit fajar",
      concept: "Bom yang tidak melakukan apa-apa? Selama sepuluh menit — lalu semuanya" } },
  { n: 10, a: 1966, b: 2042, light: "golden", crowd: "cta",
    onetake: { carry: "Dinding + kamp berasap — duo berjalan menjauh, lalu diam",
      inFrame: "Dinding kota utuh + kamp berasap + duo kecil berjalan menjauh",
      concept: "Duo berjalan menjauh di atas dinding — lalu kamera diam, cerita selesai" } },
];
export const XFADE: Record<number, number> = {};
export const shotAt = (f: number): number => {
  for (let i = SHOTS.length - 1; i >= 0; i--) if (f >= SHOTS[i].a) return SHOTS[i].n;
  return 1;
};
/** Cahaya per frame: malam bulan ("silver") di luar, tenda hangat ("night"),
 *  panggung cutaway hangat ("calm"), fajar keemasan ("golden") setelah ledakan. */
export const lightAt = (f: number): "day" | "calm" | "silver" | "night" | "golden" => {
  if (f >= 351 && f < 646) return "night"; // S3 tenda kapten
  if (f >= 1134 && f < 1354) return "night"; // S6 panggung cutaway (malam, lampu hangat)
  if (f >= 1545) return "golden"; // fajar setelah ledakan (flash selesai f1535)
  return "silver"; // malam bulan: S1/S2/S4/S5/S7a + S7b awal (ledakan)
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
export const CAMERA_CONCEPT = "Satu kamera terus mengikuti bom besi hitam — dari tangan Raka, menggelinding masuk kamp, dibuka isinya, sampai meledak dan fajar menyingsing di atas kamp.";

// ---------------- camera (Onetake: satu kamera terus per scene, carry tiap batas) ----------------
// Kurva (t80): follow sineInOut, whip expoInOut, snap expoOut (t80 0,23),
// settle spring. Chase 0,1 dtk (lookAhead 0,1 di tracking). Dua rest benar:
// palu terangkat f1499-1528 + S7d f2012-2042. Variasi panjang shot:
// terpendek S7c 158 f, terpanjang S3 287 f.
/** S1 HOOK — CU MURNI sepanjang shot: Raka di (0,0,7), kamera diagonal
 *  di depan api unggun (api di z 4,5 = di belakang Raka dari kamera),
 *  dist 3,3, fov 38, creep 10%. */
export const S1_CU = lowAngle([0, 0, 7], 3.3, 1.6, { azDeg: -25, lookY: 1.05, fov: 38, creep: 0.10 });
// S2: crane turun dari atas (y 9) ke medium (y 4), kamera di (6, y, 14)
// menatap dinding + gerbang (0, 2, -6); Raka kecil di gerbang.
export const S2_HIGH = { pos: [6, 9, 14] as V3, look: [0, 2, -6] as V3, fov: 50 };
export const S2_LOW = { pos: [6, 4, 14] as V3, look: [0, 1.5, -6] as V3, fov: 50 };
// S3: orbit two-shot debat di tenda, radius 2,9, busur 14° (az -7 -> +7) —
// kamera tetap di dalam tenda (x -12,5..-7,5, z -13..-9), bukaan +z.
export const S3_CAM = orbit3d([-10.05, 0, -10.5], 2.9, 1.9, 14, 9.57, { startAzDeg: -7, lookY: 1.1, fov: 55 });
// S4: tracking lebar mengikuti BOM menggelinding (gerbang z -5 -> api z 4,2).
// Kamera MULAI dekat di gerbang (4.5,1.6,-1.5) lalu MENJAUH + MENENGAH
// (3.5,3.0,14) — pull-back reveal: bom berhenti, kamera mundur memperlihatkan
// kedua penjaga menyelam + api + kamp. Titik tatap mengikuti bom.
// FIX gate ronde 7b: kamera tracking timur (x 3,5, zoff 3,5) membuat kedua
// penjaga ±20° dari sumbu tatap — di luar half-FOV horizontal 17° (fov 58).
// Kamera akhir dipindah ke (2.0,3.0,14) + penjaga dirapatkan ke (±1,6, 5,0).
// FIX ronde 8: jalur kamera (x 3,0->2,0) melewati TEPAT DI ATAS penjaga
// (1,6, 5,0) — di f750 wajah penjaga memenuhi 1/3 bawah frame dan terpotong
// dagu (still s4-roll ronde 7). Jalur digeser ke timur (x 4,5->3,5): di
// tengah gelinding kedua penjaga di luar frame (terlalu dekat ke lensa),
// di akhir (f800) keduanya masuk frame saat menyelam.
export const S4_CAM = toCamFn((u: number) => {
  const f = 646 + u * 202;
  const bz = bombAt(Math.round(f)).pos[2];
  const g = smooth(u);
  return {
    pos: [4.5 - 1.0 * g, 1.6 + 1.4 * g, -1.5 + 15.5 * g] as V3,
    look: [0, 0.5, bz] as V3,
    fov: 58,
  };
}, 646, 202);
// S5: push-in + tilt down ke bom + katana patah (medium -> CU).
export const S5_HIGH = { pos: [2.5, 2.4, 8.5] as V3, look: [0.3, 0.9, 4.2] as V3, fov: 48 };
export const S5_LOW = { pos: [2.0, 1.6, 6.5] as V3, look: [0.3, 0.8, 4.2] as V3, fov: 48 };
// S6: zoom-through makro penampang bom -> pull-back wide panggung.
export const S6_MACRO = { pos: [12.6, 1.6, -8.5] as V3, look: [12, 1.2, -11] as V3, fov: 40 };
export const S6_MACRO_CLOSE = { pos: [12.3, 1.4, -9.2] as V3, look: [12, 1.15, -11] as V3, fov: 40 };
export const S6_WIDE = { pos: [15.5, 2.8, -5.5] as V3, look: [11.5, 1.0, -10.5] as V3, fov: 46 };
// S7a: pull-back pelan medium -> wide kamp; gerakan SELESAI f1493 (palu
// terangkat penuh) lalu kamera DIAM sampai ledakan (rest f1499-1528).
export const S7A_PUSH = pushIn3d([0.9, 0, 4.0], 4.2, 6.0, 5.8, { azDeg: 4, elevDeg: 12, lookY: 1.3, fov: 45 });
// FIX gate ronde 4: target dulu [0,0,4] — samurai besar (x 1,2) + palu
// (x 1,58) terpotong tepi kanan frame (still s7a-hammer). Target digeser ke
// [0.6,0,4.2] supaya bom + samurai + palu muat dalam frame.
// FIX ronde 7: target [0.6,0,4.2] masih memotong KEPALA palu di pojok kanan
// atas (still s7a-hammer ronde 3: gagang terlihat, kepala di luar frame).
// Target digeser lagi ke [0.9,0,4.0], lookY 1,3 — bom (x 0) 0,9 m di kiri
// tengah, palu (x 1,57) 0,67 m di kanan tengah: keduanya muat.
// S7b: crane naik pelan (medium -> wide kamp berasap + fajar).
export const S7B_START = { pos: [3, 2.5, 12] as V3, look: [0, 1.5, 2] as V3, fov: 46 };
export const S7B_END = { pos: [3, 6, 14] as V3, look: [0, 2, -2] as V3, fov: 46 };
// S7c: push-in lambat medium -> CU dua wajah di atas dinding (y=5).
export const S7C_CAM = pushIn3d([0, 5, -6], 4.6, 2.9, 5.27, { azDeg: 0, elevDeg: 6, lookY: 0.9, fov: 52 });
// S7d: crane naik VERTIKAL di atas dinding (y 6 -> 9) + REST DIAM f2012-2042.
export const S7D_TOP = { pos: [0, 5, 14] as V3, look: [0, 2.5, -2] as V3, fov: 46 };
export const S7D_HIGH = { pos: [0, 8, 16] as V3, look: [0, 2.5, -2] as V3, fov: 46 };
// FIX gate ronde 6: kamera dulu (2.5,6,2)->(2.5,9,4) menatap (0,3,-2) —
// duo di atas dinding (y 5, z -6) 25-27° di luar frame + kamp di belakang
// kamera (still s7d-cta: hanya dinding + tanah, tanpa duo). Kamera dipindah
// ke selatan kamp (z 14->16) menatap (0,2.5,-2): kamp berasap di depan,
// dinding + duo di latar, rumah kota lewat gerbang.

export const S1_CAM = toCamFn((u: number) => {
  return S1_CU(u);
}, 0, 129);
export const S2_CAM = toCamFn((u: number) => {
  const g = 1 - Math.pow(1 - u, 1.6);
  const a = S2_HIGH, b = S2_LOW;
  return {
    pos: [a.pos[0] + (b.pos[0] - a.pos[0]) * g, a.pos[1] + (b.pos[1] - a.pos[1]) * g, a.pos[2] + (b.pos[2] - a.pos[2]) * g] as V3,
    look: [a.look[0] + (b.look[0] - a.look[0]) * g, a.look[1] + (b.look[1] - a.look[1]) * g, a.look[2] + (b.look[2] - a.look[2]) * g] as V3,
    fov: a.fov + (b.fov - a.fov) * g,
  };
}, 137, 207);
export const S5_CAM = toCamFn((u: number) => {
  const g = smooth(u);
  const a = S5_HIGH, b = S5_LOW;
  return {
    pos: [a.pos[0] + (b.pos[0] - a.pos[0]) * g, a.pos[1] + (b.pos[1] - a.pos[1]) * g, a.pos[2] + (b.pos[2] - a.pos[2]) * g] as V3,
    look: [a.look[0] + (b.look[0] - a.look[0]) * g, a.look[1] + (b.look[1] - a.look[1]) * g, a.look[2] + (b.look[2] - a.look[2]) * g] as V3,
    fov: a.fov + (b.fov - a.fov) * g,
  };
}, 856, 271);
export const S6_CAM = toCamFn((u: number) => {
  if (u < 0.25) {
    const g = smooth(u / 0.25);
    const a = S6_MACRO, b = S6_MACRO_CLOSE;
    return {
      pos: [a.pos[0] + (b.pos[0] - a.pos[0]) * g, a.pos[1] + (b.pos[1] - a.pos[1]) * g, a.pos[2] + (b.pos[2] - a.pos[2]) * g] as V3,
      look: [a.look[0] + (b.look[0] - a.look[0]) * g, a.look[1] + (b.look[1] - a.look[1]) * g, a.look[2] + (b.look[2] - a.look[2]) * g] as V3,
      fov: a.fov + (b.fov - a.fov) * g,
    };
  }
  const g = smooth((u - 0.25) / 0.75);
  const a = S6_MACRO_CLOSE, b = S6_WIDE;
  return {
    pos: [a.pos[0] + (b.pos[0] - a.pos[0]) * g, a.pos[1] + (b.pos[1] - a.pos[1]) * g, a.pos[2] + (b.pos[2] - a.pos[2]) * g] as V3,
    look: [a.look[0] + (b.look[0] - a.look[0]) * g, a.look[1] + (b.look[1] - a.look[1]) * g, a.look[2] + (b.look[2] - a.look[2]) * g] as V3,
    fov: a.fov + (b.fov - a.fov) * g,
  };
}, 1134, 212);
export const S7A_CAM = toCamFn((u: number) => {
  // gerakan selesai di u = 139/174 (f1493, palu terangkat penuh), lalu DIAM
  const u2 = Math.min(1, (u * 174) / 139);
  return S7A_PUSH(u2);
}, 1354, 174);
export const S7B_CAM = toCamFn((u: number) => {
  const g = smooth(u);
  const a = S7B_START, b = S7B_END;
  return {
    pos: [a.pos[0] + (b.pos[0] - a.pos[0]) * g, a.pos[1] + (b.pos[1] - a.pos[1]) * g, a.pos[2] + (b.pos[2] - a.pos[2]) * g] as V3,
    look: [a.look[0] + (b.look[0] - a.look[0]) * g, a.look[1] + (b.look[1] - a.look[1]) * g, a.look[2] + (b.look[2] - a.look[2]) * g] as V3,
    fov: a.fov + (b.fov - a.fov) * g,
  };
}, 1529, 271);
export const S7D_CAM = toCamFn((u: number) => {
  // crane selesai f2005 (u = 39/76), lalu DIAM (rest f2012-2042)
  const g = smooth(Math.min(1, (u * 76) / 39));
  const a = S7D_TOP, b = S7D_HIGH;
  return {
    pos: [a.pos[0] + (b.pos[0] - a.pos[0]) * g, a.pos[1] + (b.pos[1] - a.pos[1]) * g, a.pos[2] + (b.pos[2] - a.pos[2]) * g] as V3,
    look: [a.look[0] + (b.look[0] - a.look[0]) * g, a.look[1] + (b.look[1] - a.look[1]) * g, a.look[2] + (b.look[2] - a.look[2]) * g] as V3,
    fov: a.fov + (b.fov - a.fov) * g,
  };
}, 1966, 76);
export const CAMS: { a: number; b: number; cam: (f: number) => { pos: V3; look: V3; fov: number } }[] = [
  { a: 0, b: 129, cam: S1_CAM },
  { a: 137, b: 344, cam: S2_CAM },
  { a: 351, b: 638, cam: toCamFn(S3_CAM, 351, 287) },
  { a: 646, b: 848, cam: S4_CAM },
  { a: 856, b: 1127, cam: S5_CAM },
  { a: 1134, b: 1346, cam: S6_CAM },
  { a: 1354, b: 1528, cam: S7A_CAM },
  { a: 1529, b: 1800, cam: S7B_CAM },
  { a: 1804, b: 1962, cam: toCamFn(S7C_CAM, 1804, 158) },
  { a: 1966, b: 2042, cam: S7D_CAM },
];
export const camAt = (f: number): { pos: V3; look: V3; fov: number } => {
  for (const c of CAMS) if (f >= c.a && f <= c.b) return c.cam(f);
  // di sela shot (gap 5-8 f): tahan kamera shot sebelumnya
  for (let i = CAMS.length - 1; i >= 0; i--) if (f > CAMS[i].b) return CAMS[i].cam(CAMS[i].b);
  return CAMS[0].cam(0);
};
export const keyEnd = (f: number): { pos: V3; look: V3; fov: number } => camAt(f);
export const SHAKES: Record<number, number> = { 7: UNLUCKILY_F, 8: EXPLOSION_F };
export const ANGLE_PLAN: { shot: number; angle: string; move: string; curve: string; target: V3; start: V3; end: V3; fov: number; inFrame: string; carry: string; concept: string }[] = [
  { shot: 1, angle: "low", move: "close-up ditahan (slow push-in, tanpa reveal)", curve: "sineInOut, creep 10% sepanjang shot", target: [0, 1.05, 7], start: [-1.42, 1.6, 10.2], end: [-1.28, 1.6, 9.95], fov: 38, inFrame: "Raka close-up 65-70% sepanjang hook, wajah + jubah hijau + bom hitam di tangan terbaca dalam 1 dtk, api unggun + tenda di belakang", carry: "Raka + bom hitam — hook besar jadi jangkar tiap shot berikut", concept: "Wajah dulu, bom kemudian: satu orang melawan sepuluh ribu samurai" },
  { shot: 2, angle: "high", move: "crane-down (atas dinding kota → medium gerbang + kamp)", curve: "ease dipercepat 1-(1-u)^1,6", target: [0, 1.5, -6], start: [6, 9, 14], end: [6, 4, 14], fov: 50, inFrame: "Dinding kota + gerbang + kamp di bawah + bulan + Raka kecil di gerbang", carry: "Bom hitam (di tangan Raka di gerbang → menggelinding ke kamp)", concept: "Dari dinding kota ke kamp: legenda Flying Thunder dimulai" },
  { shot: 3, angle: "eye", move: "orbit 14° di dalam tenda kapten", curve: "sineInOut", target: [-10.05, 1.1, -10.5], start: [-10.4, 1.9, -7.7], end: [-9.7, 1.9, -7.7], fov: 55, inFrame: "Raka + Tommy two-shot medium (duo 75% lebar frame), bom di meja rendah, lampion hangat", carry: "Raka + Tommy (duo) + bom di meja rendah", concept: "Dua kepala beradu di tenda: bom yang tidak meledak?" },
  { shot: 4, angle: "eye", move: "tracking bom menggelinding + pull-back reveal (gerbang → wide kamp, kedua penjaga menyelam)", curve: "sineInOut (mengikuti bombAt + pull-back)", target: [0, 0.5, 0], start: [4.5, 1.6, -1.5], end: [3.5, 3.0, 14.0], fov: 58, inFrame: "Bom menggelinding + Raka di gerbang + 2 penjaga menyelam + api unggun", carry: "Bom hitam menggelinding (gerbang → api unggun)", concept: "Satu gelindingan pelan: bom berhenti di samping api — dan tidak terjadi apa-apa" },
  { shot: 5, angle: "eye", move: "push-in + tilt down (medium → CU bom + katana patah)", curve: "sineInOut", target: [0.3, 0.8, 4.2], start: [2.5, 2.4, 8.5], end: [2.0, 1.6, 6.5], fov: 48, inFrame: "Samurai mengangkat bom + katana patah dua + kerumunan bertaruh + Samurai Besar di tepi", carry: "Bom hitam + katana (patah)", concept: "Pedang patah, kerumunan bertaruh: bom yang tidak bisa dibuka" },
  { shot: 6, angle: "high", move: "push-in makro penampang bom lalu pull-back wide panggung", curve: "sineInOut (push-in) + sineInOut (pull-back)", target: [12, 1.2, -11], start: [12.6, 1.6, -8.5], end: [15.5, 2.8, -5.5], fov: 40, inFrame: "Makro: gelondong sumbu + tabung kayu + mesiu; pull-back: panggung batu + Raka tenang", carry: "Bom (penampang raksasa → bom utuh)", concept: "Sedekat isi bom: sumbu melilit seperti benang di gelondong" },
  { shot: 7, angle: "eye", move: "pull-back pelan (medium → wide kamp), selesai f1493 lalu DIAM", curve: "sineInOut, lalu NOL (rest palu terangkat)", target: [0.9, 1.3, 4.0], start: [1.19, 2.17, 8.10], end: [1.31, 2.55, 9.86], fov: 45, inFrame: "Samurai Besar + palu terangkat + bom + sumbu menyala + kerumunan diam", carry: "Duo + bom + palu terangkat", concept: "Luckily / Unluckily: palu terangkat, sumbu hampir sampai — diam total" },
  { shot: 8, angle: "high", move: "crane-up pelan (medium → wide kamp berasap + fajar)", curve: "sineInOut", target: [0, 1.5, 2], start: [3, 2.5, 12], end: [3, 6, 14], fov: 46, inFrame: "Bola api + asap + kamp berasap + langit fajar", carry: "Kamp + asap + fajar (bom sudah meledak)", concept: "Ledakan menyalakan malam seperti fajar: bom yang menunggu paling menakutkan" },
  { shot: 9, angle: "eye", move: "push-in lambat di atas dinding (medium → CU dua wajah)", curve: "sineInOut", target: [0, 5.9, -6], start: [1.5, 6.5, -1], end: [1.0, 5.8, -2.5], fov: 52, inFrame: "Kedua wajah + dinding kota + langit fajar", carry: "Duo (wajah) — debat penutup di atas dinding saat fajar", concept: "Bom yang tidak melakukan apa-apa? Selama sepuluh menit — lalu semuanya" },
  { shot: 10, angle: "high", move: "crane-up pelan dari selatan kamp menatap dinding + duo + REST DIAM f2012-2042", curve: "sineInOut, lalu NOL (rest)", target: [0, 2.5, -2], start: [0, 5, 14], end: [0, 8, 16], fov: 46, inFrame: "Dinding kota utuh + kamp berasap + duo kecil berjalan menjauh", carry: "Dinding + kamp berasap — duo berjalan menjauh, lalu diam", concept: "Duo berjalan menjauh di atas dinding — lalu kamera diam, cerita selesai" },
];
export const BEATS: Beat[] = [
  { id: 1, kind: "hook" }, { id: 2, kind: "establishing" }, { id: 3, kind: "emosi" },
  { id: 4, kind: "emosi" }, { id: 5, kind: "aksi" }, { id: 6, kind: "aksi" },
  { id: 7, kind: "emosi" }, { id: 8, kind: "klimaks" }, { id: 9, kind: "emosi" },
  { id: 10, kind: "penutup" },
];
export const ANGLE_PLAN_AUTO = anglePlan(BEATS);
