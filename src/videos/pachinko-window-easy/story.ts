// "The Window That Breaks Japan's Gambling Law" — Video 93 (Ricks Clips #125).
// EASY-RENDER version (PachinkoWindowEasy, 720x1280, 30 fps, 2151 frames FINAL).
// 17 shots = 17 script segments, storyboard 1:1, hard cut semua, 10 sudut.
// Batas frame FINAL dari words.json (287 kata, 71,70 dtk — segments.json,
// 30 fps; ditulis ke file ini + SHOT_SPEC.md 6 Des 2026). TOTAL 2151 =
// 71,70 dtk: 1,70 dtk di atas gerbang 55-70 dtk; preseden Video 92 final
// 71,58 dtk diterima/diserahkan — JANGAN re-sintesis voice; keputusan
// terima/pangkas ada di parent. Kata pertama "he" f0 (subtitle 0,0 dtk).
// Dunia: SATU parlor pachinko Jepang (x -10..10) + gang + jendela TUC
// (x 14..26) + jalan malam Tokyo (x -26..-14, z -8..6) + meja Corinth
// 1920-an (x -26..-14, z 12..24). Kamera tidak pernah keluar dunia.
// GAYA DUDUK (Kondo 6 Des 2026 ~17:54 WIB): KENJI duduk MENGHADAP MESIN
// (punggung ke kamera); kepala menoleh 3/4 hanya di shot yang butuh wajah
// (S1 hook, S7b reaksi, S12 dialog) — bodyBack look 0.85 di toon.ts.
// 2.98D v2 (DISETUJUI Kondo 6 Des ~16:30 WIB): nilai di toon.ts JANGAN diubah.
// CTA voice saja, TANPA UI end card; fade out 12 frame terakhir.
import {
  lowAngle, highAngle, pushIn3d, trackingSide, toCamFn,
  anglePlan,
} from "./camera3d";
import type { Beat, AngleChoice } from "./camera3d";

export const FPS = 30;
export const TOTAL = 2151; // 71,70 dtk FINAL; voice ends f2150, fade f2139-2151
export const D0 = 0;
export const SIGN_X = -70; // unused (build.ts legacy — Lindbergh sign helper, not used by this video)
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;

// ---------------- shared world constants ----------------
// Parlor (x -10..10, z -8..12): pintu kaca selatan (z=12), mesin hero di
// (0,-0.6) menghadap selatan, stool KENJI di (0,0.55).
export const DOOR_POS: [number, number] = [0, 10.5];      // KENJI keluar pintu (S1)
export const KENJI_HOME: [number, number] = [0, 0.55];    // KENJI + stool + mesin hero
export const MACHINE_POS: [number, number] = [0, -0.6];   // mesin pachinko hero (menghadap selatan)
export const STOOL_POS: [number, number] = [0, 0.55];     // stool parlor (dudukan merah + kaki chrome)
export const POLICE_HOME: [number, number] = [-5.5, 2.5]; // POLISI di dinding parlor (S3)
export const KENJI_POLICE: [number, number] = [-4.2, 2.9]; // KENJI di samping polisi (S3)
export const AISLE_POS: [number, number] = [0, 5];        // KENJI jalan di lorong (S4)
export const COUNTER_KENJI: [number, number] = [7.6, 3.2]; // KENJI di konter hadiah (S9/S10)
export const STAFF_POS: [number, number] = [9.4, 3.2];    // STAF PARLOR di balik konter (S9)
export const COUNTER_POS: [number, number] = [9.0, 3.2];  // konter hadiah (timur parlor)
// Gang + jendela TUC (x 14..26, z -8..6): pintu parlor barat (14.5,0.5),
// booth TUC di (20,-3) menghadap selatan, meja mini tiga toko (17.5,3.5).
export const ALLEY_START: [number, number] = [15.5, 0.5]; // KENJI mulai jalan (S11)
export const ALLEY_END: [number, number] = [20.5, 0.5];   // KENJI sampai tikungan (S11)
export const BOOTH_POS: [number, number] = [20, -3];      // jendela penukaran TUC (S12/S13)
export const KENJI_BOOTH: [number, number] = [20, -1.2];  // KENJI di depan jendela (S12)
export const MINI_TABLE_POS: [number, number] = [17.5, 3.5]; // meja diagram tiga toko (S14)
export const KENJI_MINI: [number, number] = [17.5, 4.9];  // KENJI menunjuk miniatur (S14)
// Jalan malam Tokyo (x -26..-14, z -8..6): trotoar z 3..5, jalan z -1..3.
export const STREET_KENJI: [number, number] = [-20, 3.5]; // KENJI kecil di trotoar (S15)
// Meja Corinth 1920-an (x -26..-14, z 12..24).
export const CORINTH_POS: [number, number] = [-20, 18];   // papan Corinth di atas meja kayu (S16)
// compat names (world.ts/cast.ts import some earlier-video names)
export const JAKE_HOME: [number, number] = KENJI_HOME;
export const STOOL_HOME: [number, number] = STOOL_POS;
export const CAMP: [number, number] = [0, -3];
export const TABLE_POS: [number, number] = MINI_TABLE_POS;
export const CHAIR_POS: [number, number] = STOOL_POS;
export const TENT_POS: [number, number] = [0, -5];

// ---------------- story beats (frames at 30 fps, DRAFT dari SHOT_SPEC) ----------------
// Batas = awal segmen naskah; tiap shot mulai tepat saat segmennya mulai.
export const HOOK_END = 100;   // seg 1 ends ("crime." ends f95, seg ends f100)
export const HE_W = 0;         // "he" — kata pertama, f0 (subtitle < 0,5 dtk = f15)
export const CRIME_W = 95;     // "crime." ends f95 (seg 1)
export const BECAUSE_W = 103;  // "Because" — seg 2 starts
export const GAME_W = 206;     // "game." ends f206 (seg 2)
export const ART185_W = 212;   // "Gambling" — seg 3 starts (Pasal 185)
export const YEN_W = 340;      // "yen." ends f340 (seg 3; Whisper: "yet.")
export const BUT_W = 346;      // "But" — seg 4 starts (parlor = kasino)
export const NOISE_W = 493;    // "Noise." ends f493 (seg 4; Whisper: "noise,")
export const RENTS_W = 505;    // "Kenji" — seg 5 starts (bola baja)
export const KNOB_W = 634;     // "knob." ends f634 (seg 5)
export const RAIN_W = 641;     // "The" — seg 6 starts (500 pin)
export const POCKET_W = 777;   // "pocket." ends f777 (seg 6)
export const SCREEN_W = 782;   // "The" — seg 7 starts (layar 7-7-7)
export const JACKPOT_W = 914;  // "Jackpot." ends f914 (seg 7)
export const LUCKILY_W = 924;  // "Luckily," — seg 8 starts (deadpan double)
export const UNLUCKILY_W = 979;// "Unluckily," — ekspresi berubah (f979)
export const YEN2_W = 1046;    // "yen." ends f1046 (seg 8)
export const BYLAW_W = 1053;   // "By" — seg 9 starts (hadiah, bukan uang)
export const WANTS_W = 1200;   // "wants." ends f1200 (seg 9)
export const ONEPRIZE_W = 1208;// "But" — seg 10 starts (kartu emas)
export const INSIDE_W = 1313;  // "inside." ends f1313 (seg 10)
export const TAKES_W = 1319;   // "Kenji" — seg 11 starts (around the corner)
export const WINDOW_W = 1407;  // "window." ends f1407 (seg 11)
export const ONE_GOLD_W = 1412;// "One" — DIALOG KENJI starts (seg 12, Twenty)
export const PLEASE_W = 1457;  // "please." ends f1457 (seg 12)
export const HAND_W = 1467;    // "A" — seg 13 starts (tangan tak terlihat)
export const CASH_W = 1579;    // "cash." ends f1579 (seg 13)
export const THREE_W = 1589;   // "Three" — seg 14 starts (tiga toko)
export const CUT_W = 1754;     // "cut." ends f1754 (seg 14)
export const NOBODY_W = 1763;  // "Nobody" — seg 15 starts (6000 parlor)
export const YEAR_W = 1901;    // "year." ends f1901 (seg 15)
export const STARTED_W = 1905; // "It" — seg 16 starts (mainan anak)
export const ROOM_W = 2014;    // "room." ends f2014 (seg 16)
export const LAW_W = 2021;     // "The" — seg 17 starts (finale + CTA voice)
export const SUBSCRIBE = 2120; // "subscribe," (f2120)
export const SHARE_LAST = 2150;// "share." — kata terakhir (71,68 dtk)
// compat aliases
export const TODAY = SHARE_LAST;
export const CTA = SUBSCRIBE; export const MALUKU = 0; export const SPICE = 0;
export const NAME = 0; export const MORNING = 0; export const WALL = 0;
export const FALL_WORD = 0; export const RESIDENT = 0; export const MARTHA = 0;
export const HABIS = 0; export const WIPE = 0; export const IMAGINE = 0;
export const ONE_FORT = 0; export const THAT_IS = 0; export const ARREST = 0;
export const BETRAYED_W = 0; export const AGE34 = 0; export const IN_W = 0;
export const CLOCK_END = 0; export const NO_W = 0; export const ITSELF = 0;
export const NAME_W = 0; export const CLIMBED = 0; export const FIELD_PHONE = 0;
export const DATE_W = 0; export const EVERY_W = 0; export const COUNT_W = 0;
export const TWO_MIN = 0; export const ONE_W = 0; export const FIVE_COUNT = 0;
export const TOOK_W = 0; export const PHONE_RANG = 0; export const MICHEL_TIM = 0;
export const TEST_OVER = 0; export const THATS_W = 0; export const AUG20_W = 0;
export const LOST_W = 0; export const HALF_W = 0; export const TEN_W = 0;
export const TEXAS_W = 0; export const ROCKS_W = 0; export const LIVES_W = 0;
export const DAY_LAST = SHARE_LAST;

// ---------------- animated world state ----------------
export const FLASHES: number[] = [];
export const flashAt = (_f: number): number => 0;
export const flashU = flashAt;
export const fogAt = (_f: number): number => 0;
export const gateOpenAt = (_f: number): number => 0;
export const flagDropAt = (_f: number): number => 0;
export const emberAt = (_f: number): number => 0;
export const islandAt = (_i: number, _f: number): number => 0;
/** LCD mesin (S2/S5/S7): simbol berputar pelan saat main, berhenti 7-7-7 di
 *  S7 (f871: "Three sevens" f852-871). Mengembalikan offset simbol
 *  (satuan simbol) reel k di frame f. */
export const lcdOff = (f: number, k: number): number => {
  if (f >= 780 && f < 871) return (f * 0.35 + k * 1.1) % 3; // S7a: simbol berputar cepat
  if (f >= 871) return 0; // 7-7-7 beku (jackpot)
  if (f >= 503 && f < 640) return (f * 0.08 + k * 0.7) % 3; // S5: putaran pelan saat main
  if (f >= 103 && f < 210) return (f * 0.1 + k * 0.9) % 3; // S2: idle berputar pelan
  return (f * 0.03 + k) % 3; // idle di shot lain
};
/** lampu jackpot (S7, f871-922): mesin meledak menyala saat 7-7-7 berhenti. */
export const jackpotAt = (f: number): number => {
  if (f < 871 || f >= 922) return 0;
  return 0.6 + 0.4 * Math.sin((f - 871) * 0.9);
};
/** bola baja jatuh di lapangan pin (S6, f640-780): bola memantul tik-tik
 *  makin cepat, satu bola masuk saku pemicu di f763 (lampu saku menyala). */
export const pinBallAt = (f: number, k: number): number => {
  // k=0: bola utama (jatuh ke saku di f763); k=1,2: bola latar memantul.
  if (f < 640 || f >= 780) return -1;
  const u = (f - 640) / 140;
  if (k === 0) return u < 0.88 ? u : 1; // masuk saku di u 0.88 (f763)
  return ((f - 640) * 0.011 + k * 0.37) % 1;
};
/** lampu saku pemicu (S6): menyala hijau saat bola masuk (f763-780). */
export const pocketAt = (f: number): number => (f >= 763 && f < 780 ? 1 : 0);
/** hujan bola baja ke nampan (S7b, f874-922): bola berjatuhan saat jackpot. */
export const ballRainAt = (f: number): number => {
  if (f < 874 || f >= 922) return 0;
  return smooth((f - 874) / 20);
};
/** kenop peluncur diputar (S5, f503-640): tangan KENJI memutar kenop. */
export const knobAt = (f: number): number => {
  if (f < 503 || f >= 640) return 0;
  return ((f - 503) * 0.09) % 1;
};
/** kartu emas mini berpindah antar bangunan (S14, f1588-1761): 1 -> 2 -> 3. */
export const goldCardAt = (f: number): number => {
  if (f < 1588 || f >= 1761) return 0;
  const u = (f - 1588) / 173;
  if (u < 0.33) return smooth(u / 0.33) * 0.5; // bangunan 1 -> 2
  if (u < 0.66) return 0.5 + smooth((u - 0.33) / 0.33) * 0.5; // bangunan 2 -> 3
  return 1;
};
/** koin "tiny cut" jatuh di tengah meja (S14, f1742 — "tiny cut" f1742-1754). */
export const coinCutAt = (f: number): number => {
  if (f < 1742 || f >= 1761) return 0;
  return smooth((f - 1742) / 12);
};
/** bola kayu Corinth bergulir (S16, f1904-2020): memantul di pin kayu. */
export const corinthBallAt = (f: number): number => {
  if (f < 1904 || f >= 2020) return -1;
  return (f - 1904) / 116;
};
/** tangan clerk mendorong yen keluar slot (S13): jeda 0,5 dtk (f1466-1481
 *  slot kosong), yen keluar f1481-1517 ("pushes yen" f1492-1507), tangan
 *  KENJI mengambil f1517-1547. */
export const yenOutAt = (f: number): number => {
  if (f < 1481 || f >= 1588) return 0;
  if (f < 1517) return smooth((f - 1481) / 36); // yen didorong keluar
  return 1;
};
export const kenjiTakeAt = (f: number): number => {
  if (f < 1517 || f >= 1588) return 0;
  return smooth((f - 1517) / 30); // tangan KENJI mengambil uang
};
/** neon parlor: bernapas pelan, tidak pernah gelap. */
export const neonAt = (f: number): number => 0.85 + 0.15 * Math.sin(f * 0.05);
/** lip-sync 4,2 Hz: 0 saat tidak ada yang bicara; 0..1 saat KENJI dialog
 *  S12 f1412-1457 ("One" f1412 — "please." f1457, Twenty). */
export const talkAt = (f: number): number => {
  const talking = f >= ONE_GOLD_W && f < PLEASE_W;
  if (!talking) return 0;
  return 0.35 + 0.65 * Math.abs(Math.sin(Math.PI * 4.2 * (f / FPS)));
};
export const kenjiTalking = (f: number): boolean => f >= ONE_GOLD_W && f < PLEASE_W;
/** plain fade-out (S17 tail f2139-2151, seperti Video 88/90/91/92). */
export const fadeAt = (f: number): number => {
  if (f < TOTAL - 12) return 0;
  if (f >= TOTAL) return 1;
  return smooth((f - (TOTAL - 12)) / 12);
};
/** no rain in this video (world.ts interface stubs). */
export const rainAt = (_f: number): number => 0;
export const fireAt = (f: number): number => neonAt(f);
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
// KENJI: posisi berubah HANYA tepat di batas shot (pelajaran Video 88 v1)
// — kecuali S11 (jalan di gang: lerp di DALAM shot, itu walk cycle, bukan
// teleport) dan S4/S15/S17 (jalan pelan di dalam shot).
const KENJI_X: [number, number][] = [
  [0, 0], [102, 0], [103, 0], [209, 0],
  [210, -4.2], [343, -4.2], [344, 0], [502, 0],
  [503, 0], [639, 0], [640, 0], [921, 0],
  [922, 0], [1049, 0], [1050, 7.6], [1205, 7.6],
  [1206, 7.6], [1317, 7.6], [1318, 15.5], [1410, 20.5],
  [1465, 19.7], [1587, 19.7], [1588, 17.5], [1760, 17.5],
  [1761, -20.5], [1903, -19.5], [1904, -20], [2019, -20],
  [2020, -20], [2151, -20],

];
const KENJI_Z: [number, number][] = [
  [0, 10.5], [102, 10.5], [103, 0.3], [209, 0.3],
  [210, 2.9], [343, 2.9], [344, 5], [502, 4.2],
  [503, 0.55], [639, 0.55], [640, 0.55], [921, 0.55],
  [922, 0.55], [1049, 0.55], [1050, 3.2], [1205, 3.2],
  [1206, 3.2], [1317, 3.2], [1318, 0.5], [1410, 0.5],
  [1465, -1.2], [1587, -1.2], [1588, 4.9], [1760, 4.9],
  [1761, 3.5], [1903, 3.5], [1904, 3.5], [2019, 3.5],
  [2020, 2.5], [2151, 2.1],

];
export const kenjiAt = (f: number): CharState => ({
  x: lerpKeys(KENJI_X, f), y: 0, z: lerpKeys(KENJI_Z, f),
  mode: (f >= 503 && f < 640) || (f >= 780 && f < 1050) ? "sit" : "stand",
});
export const kenjiVisible = (f: number): boolean =>
  !(f >= 640 && f < 780) && !(f >= 1466 && f < 1588) && !(f >= 1904 && f < 2020);
// POLISI: hanya S3, berdiri di dinding parlor.
export const policeAt = (f: number): CharState => ({ x: -5.5, y: 0, z: 2.5, mode: "stand" });
export const policeVisible = (f: number): boolean => f >= 210 && f < 344;
// STAF PARLOR: hanya S9, berdiri di balik konter hadiah.
export const staffAt = (f: number): CharState => ({ x: 9.4, y: 0, z: 3.2, mode: "stand" });
export const staffVisible = (f: number): boolean => f >= 1050 && f < 1206;
// compat (world.ts/cast.ts import some earlier-video names)
export const jakeAt = (f: number): CharState => kenjiAt(f);
export const jakeVisible = (f: number): boolean => kenjiVisible(f);
export const lenaAt = (f: number): CharState => ({ x: 9.4, y: 0, z: 3.2, mode: "stand" });
export const lenaVisible = (f: number): boolean => staffVisible(f);
export const feyAt = (f: number): CharState => policeAt(f);
export const feyVisible = (f: number): boolean => policeVisible(f);
export const clarkAt = (f: number): CharState => staffAt(f);
export const clarkVisible = (f: number): boolean => staffVisible(f);
export const skinnerAt = (f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const skinnerVisible = (_f: number): boolean => false;
export const siffreAt = (f: number): CharState => kenjiAt(f);
export const timAt = (f: number): CharState => staffAt(f);
export const siffreVisible = (f: number): boolean => kenjiVisible(f);
export const timVisible = (f: number): boolean => staffVisible(f);
export const nelsonAt = (f: number): CharState => kenjiAt(f);
export const auditorAt = (f: number): CharState => staffAt(f);
export const leoAt = (f: number): CharState => kenjiAt(f);
export const alexAt = (f: number): CharState => staffAt(f);
export const travelerAt = (f: number): CharState => kenjiAt(f);
export const novaAt = (_f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const novaVisible = (_f: number): boolean => false;
export const repAt = (_f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const copyAt = (f: number): CharState => staffAt(f);
export const walkerAt = (_i: number, _f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const walkerPhase = (_i: number, _f: number): number => 0;
export const pattAt = (f: number): CharState => staffAt(f);
export const pattPhase = (_f: number): number => 0;
export const hammerK = (_f: number): number => 0;
export const STRIKE_FRAMES: number[] = [];
export const SMITH_X = 0; export const SMITH_Z = 3.4;
export const ANVIL_X = -1.2; export const ANVIL_Z = -0.8;
// crowd parlor: 10 pemain (S2/S4/S5/S8/S11/S13) — baris belakang berdiri di
// mesinnya (punggung ke kamera, menghadap mesin), baris samping profil.
// Baris belakang: 6 pemain di mesin z=-6 (x ±1.8/±3.2/±4.0, z -5.2);
// baris samping: 4 pemain di mesin x=±7.0 (z -2/0.5/3), profil.
export const CROWD_N = 10;
export const crowdAt_pos = (i: number): [number, number] => {
  const P: [number, number][] = [
    [-3.2, -5.2], [-1.8, -5.2], [1.8, -5.2], [3.2, -5.2], // baris belakang, berdiri
    [-7.0, -2], [-7.0, 2], [7.0, -2], [7.0, -4.5],    // baris samping, profil (timur di utara konter)
    [-4.0, -5.2], [4.0, -5.2],                            // S4/S13 ekstra, baris belakang
  ];
  return P[i % P.length];
};
/** crowd member i: "side" (baris samping, profil menghadap mesinnya). */
export const crowdSide = (i: number): boolean => i >= 4 && i < 8;
export const crowdCard = (i: number): string => (i % 3 === 0 ? "CUP" : i % 3 === 1 ? "BTN" : "CHEER");
// pejalan kaki jalan malam (S15): 8 orang di trotoar/gang.
export const STREET_N = 8;
export const streetAt_pos = (i: number): [number, number] => {
  const P: [number, number][] = [
    [-24, 4.2], [-22, 3.6], [-18, 4.4], [-16, 3.8],
    [-23, 4.0], [-17, 4.3], [-21, -2.0], [-15, -2.2],
  ];
  return P[i % P.length];
};

// ---------------- shots ----------------
export type Light = "day" | "golden" | "night" | "silver";
export type Crowd = "hook" | "never" | "article" | "casino" | "balls" | "pins" | "jackpot" | "luckily" | "prizes" | "gold" | "corner" | "dialog" | "hand" | "loop" | "parlors" | "toy" | "finale";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 103, light: "night", crowd: "hook", tau: (t) => t },
  { id: 2, a: 103, b: 210, light: "night", crowd: "never", tau: (t) => t },
  { id: 3, a: 210, b: 344, light: "night", crowd: "article", tau: (t) => t },
  { id: 4, a: 344, b: 503, light: "night", crowd: "casino", tau: (t) => t },
  { id: 5, a: 503, b: 640, light: "night", crowd: "balls", tau: (t) => t },
  { id: 6, a: 640, b: 780, light: "night", crowd: "pins", tau: (t) => t },
  { id: 7, a: 780, b: 922, light: "night", crowd: "jackpot", tau: (t) => t },
  { id: 8, a: 922, b: 1050, light: "night", crowd: "luckily", tau: (t) => t },
  { id: 9, a: 1050, b: 1206, light: "night", crowd: "prizes", tau: (t) => t },
  { id: 10, a: 1206, b: 1318, light: "night", crowd: "gold", tau: (t) => t },
  { id: 11, a: 1318, b: 1410, light: "night", crowd: "corner", tau: (t) => t },
  { id: 12, a: 1410, b: 1466, light: "night", crowd: "dialog", tau: (t) => t },
  { id: 13, a: 1466, b: 1588, light: "night", crowd: "hand", tau: (t) => t },
  { id: 14, a: 1588, b: 1761, light: "night", crowd: "loop", tau: (t) => t },
  { id: 15, a: 1761, b: 1904, light: "night", crowd: "parlors", tau: (t) => t },
  { id: 16, a: 1904, b: 2020, light: "golden", crowd: "toy", tau: (t) => t },
  { id: 17, a: 2020, b: 2151, light: "golden", crowd: "finale", tau: (t) => t },
];
/** HARD CUT semua (gaya referensi Ricks Clips): tanpa dissolve. */
export const XFADE: Record<number, number> = {};

export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
/** light per-FRAME (berubah hanya di cut): "night" = preset kasino hangat
 *  (lights.ts — neon + lampu, bukan moonlight); "golden" = sepia S16 +
 *  neon golden S17. */
export const lightAt = (f: number): Light =>
  f < 1904 ? "night" : "golden";
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

// ---------------- angle plan (camera3d — GAYA KAMERA BARU full aktif) ----------------
export const BEATS: Beat[] = [
  { id: 1, kind: "hook" },
  { id: 2, kind: "establishing" },
  { id: 3, kind: "emosi" },
  { id: 4, kind: "establishing" },
  { id: 5, kind: "aksi" },
  { id: 6, kind: "klimaks" },
  { id: 7, kind: "klimaks" },
  { id: 8, kind: "emosi" },
  { id: 9, kind: "emosi" },
  { id: 10, kind: "klimaks" },
  { id: 11, kind: "aksi" },
  { id: 12, kind: "emosi" },
  { id: 13, kind: "klimaks" },
  { id: 14, kind: "establishing" },
  { id: 15, kind: "establishing" },
  { id: 16, kind: "establishing" },
  { id: 17, kind: "penutup" },
];
export const ANGLE_PLAN_AUTO: AngleChoice[] = anglePlan(BEATS);
export const ANGLE_PLAN: { id: number; angle: string; move: string; note: string }[] = [
  { id: 1, angle: "low CU", move: "lowAngle (az 195)", note: "hook — KENJI BESAR 60-70%+, punggung 3/4 ke kamera, kepala menoleh 3/4, tangan kanan pegang UANG YEN di depan dada, pintu kaca + neon di belakang" },
  { id: 2, angle: "medium 3/4", move: "pushIn3d (az 15)", note: "never gambled — KENJI berdiri di mesin, punggung ke kamera, kepala menoleh 3/4, tangan di kenop; deretan mesin + pemain latar" },
  { id: 3, angle: "low medium two-shot", move: "lowAngle (az -20)", note: "Pasal 185 — POLISI (seragam biru + lencana) + KENJI menunjuk buku hukum merah; papan larangan piktogram di dinding" },
  { id: 4, angle: "wide", move: "pushIn3d (az 0, elev 12)", note: "pure casino — lantai parlor dari lorong, deretan mesin + 10 pemain membelakangi kamera, KENJI kecil jalan masuk" },
  { id: 5, angle: "medium 3/4", move: "pushIn3d (az 15)", note: "steel balls — KENJI duduk di STOOL (kelihatan + kontak), punggung ke kamera, tangan kanan memutar KENOP, nampan bola baja" },
  { id: 6, angle: "macro", move: "pushIn3d (az 0)", note: "500 pins — macro lapangan pin kuningan, bola jatuh memantul, satu masuk saku pemicu (lampu hijau menyala)" },
  { id: 7, angle: "CU 3/4", move: "pushIn3d, cut ke CU wajah", note: "jackpot — CU LCD 7-7-7 (berhenti f871) -> hard cut f874 CU wajah KENJI shock-senang menoleh 3/4, hujan bola ke nampan" },
  { id: 8, angle: "medium", move: "pushIn3d (az 15)", note: "luckily/unluckily — KENJI duduk punggung ke kamera, gunungan bola di nampan, tangan mengangkat segenggam bola, ekspresi berubah di 'Unluckily'" },
  { id: 9, angle: "medium 3/4", move: "pushIn3d (az -10)", note: "prizes not cash — konter hadiah, STAF menyerahkan cokelat/rokok/RICE COOKER, KENJI menggeleng menunjuk kartu emas" },
  { id: 10, angle: "macro", move: "pushIn3d (az 0)", note: "gold sliver — macro kartu emas di telapak tangan KENJI (sparkle + bloom), latar konter blur" },
  { id: 11, angle: "tracking side", move: "trackingSide (dir +x)", note: "around the corner — KENJI BERJALAN (walk cycle maju) di gang malam, kartu emas di tangan, neon parallax" },
  { id: 12, angle: "medium", move: "tracking pushIn (az -15, target=KENJI)", note: "dialog KENJI (lip-sync 4,2 Hz) — kamera mengikuti langkahnya dari tikungan ke jendela TUC, punggung 3/4 + kepala menoleh 3/4, tangan menyelipkan kartu emas ke slot" },
  { id: 13, angle: "CU slot", move: "pushIn3d (az 0)", note: "unseen hand — CU slot: kartu masuk, hening 0,5 dtk, TANGAN CLERK (kemeja putih, tanpa wajah) mendorong YEN keluar, tangan KENJI mengambil" },
  { id: 14, angle: "high angle medium", move: "highAngle", note: "three shops one loop — diagram hidup: 3 bangunan mini di meja, kartu emas berpindah 1->2->3, koin 'tiny cut' di tengah, KENJI menunjuk" },
  { id: 15, angle: "high angle wide", move: "highAngle", note: "six thousand parlors — jalan malam Tokyo dari atas, deretan parlor neon + ratusan jendela menyala, KENJI kecil di trotoar" },
  { id: 16, angle: "cutaway top-down", move: "highAngle", note: "children's toy — papan Corinth 1920-an di meja kayu, cahaya sepia, TANGAN ANAK meluncurkan bola kayu" },
  { id: 17, angle: "slow push-in CU", move: "pushIn3d (az -8)", note: "finale — KENJI punggung penuh berjalan menjauh, neon golden, CTA VOICE, fade out, tanpa UI end card" },
];

// ---------------- camera ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
type Shot = Partial<Cam> & { pos: V3; look: V3 };
type Key = { f: number; dur?: number; cut?: boolean; s: (f: number) => Shot };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
const mix = (a: Cam, b: Cam, k: number): Cam => ({
  pos: a.pos.map((v, i) => v + (b.pos[i] - v) * k) as V3, look: a.look.map((v, i) => v + (b.look[i] - v) * k) as V3,
  fov: a.fov + (b.fov - a.fov) * k, roll: a.roll + (b.roll - a.roll) * k,
});
const full = (c: Shot): Cam => ({ fov: 40, roll: 0, ...c });
const run = (keys: Key[], f: number) => {
  let cur = full(keys[0].s(f));
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (f < k.f) break;
    cur = k.cut ? full(k.s(f)) : mix(cur, full(k.s(f)), glide((f - k.f) / (k.dur ?? 24)));
  }
  return cur;
};

// S1 hook — LOW ANGLE CU on KENJI at the parlor door (0,10.5), walking south
// toward the exit. Camera NORTH of him (az 195 — slightly west of north, so
// his RIGHT hand with the yen reads on the screen-right side of his torso),
// dist 2.3 m, fov 48 -> KENJI (1.37 m) fills ~67% of frame height. Door +
// neon sign behind him (south). Head turned 3/4 (bodyBack look 0.85).
const S1 = toCamFn(lowAngle([0, 0, 10.5], 2.3, 0.7, { azDeg: 195, lookY: 1.1, fov: 48, creep: 0.08 }), 0, 103);
// S2 — MEDIUM 3/4 push-in from the south-east (az 15): KENJI standing at the
// hero machine, back to camera, head turned 3/4, hand on the launch knob
// (east side of the machine face — az 15 keeps the knob peeking right of
// his torso, pola Video 92 S1/S8).
const S2 = toCamFn(pushIn3d([0, 0, 0.3], 5.2, 4.4, 3.4, { azDeg: 15, elevDeg: 6, lookY: 1.1, fov: 50 }), 103, 107);
// S3 — LOW ANGLE MEDIUM TWO-SHOT: POLISI (-5.5,2.5) + KENJI (-4.2,2.9),
// target midpoint (-4.85,2.7), camera south-west, low (y 0.9) looking up.
const S3 = toCamFn(lowAngle([-4.85, 0, 2.7], 4.8, 0.9, { azDeg: -20, lookY: 1.15, fov: 50, creep: 0.05 }), 210, 134);
// S4 — WIDE parlor from the aisle: camera high in the aisle (z 11.2, y 3.8)
// looking north down the aisle at (0,1.2,-1); KENJI small walking north at
// (0,5)->(0,4.2); back-row machines + 10 players fill the frame.
const S4 = toCamFn(pushIn3d([0, 0, -1], 12.5, 11.0, 3.9, { azDeg: 0, elevDeg: 12, lookY: 1.2, fov: 56 }), 344, 159);
// S5 — MEDIUM 3/4 KENJI seated at the machine (stool visible + contact),
// back to camera, right hand turning the launch knob (az 15, knob east).
const S5 = toCamFn(pushIn3d([0, 0, 0.55], 4.6, 3.8, 4.3, { azDeg: 15, elevDeg: 6, lookY: 1.05, fov: 50 }), 503, 137);
// S6 — MACRO pinfield: camera 1.2 m from the machine face, playfield fills
// the frame; brass pins + falling steel balls + start pocket (green light).
const S6 = toCamFn(pushIn3d([0, 0, -0.28], 1.2, 1.05, 4.1, { azDeg: 0, elevDeg: 3, lookY: 1.25, fov: 44 }), 640, 140);
// S7a — CU LCD: symbols spin fast, stop 7-7-7 at f871 ("Three sevens"
// f852-871). S7b — HARD CUT at f874 ("and the machine erupts") to CU of
// KENJI's shocked-happy face (head turned 3/4, body at machine).
const S7a = toCamFn(pushIn3d([0, 0, -0.28], 2.2, 1.9, 2.4, { azDeg: 0, elevDeg: 5, lookY: 1.35, fov: 44 }), 780, 94);
const S7b = toCamFn(pushIn3d([0, 0, 0.55], 2.6, 2.2, 1.7, { azDeg: 15, elevDeg: 3, lookY: 1.2, fov: 46 }), 874, 46);
// S8 — MEDIUM KENJI seated, back to camera, tray FULL of steel balls;
// his hand scoops a handful (ballHandFx at the raised hand).
const S8 = toCamFn(pushIn3d([0, 0, 0.55], 4.2, 3.6, 3.9, { azDeg: 15, elevDeg: 5, lookY: 1.05, fov: 48 }), 922, 128);
// S9 — MEDIUM 3/4 prize counter: KENJI (7.6,3.2, profile east) + STAFF
// (9.4,3.2, profile west) + rice cooker on the counter between them. Dist
// 5.8->5.0 (brute STRICT v1: at 5.0->4.2 KENJI's head was cut at the left
// edge, px -7 — pulled back so both heads fit with margin).
const S9 = toCamFn(pushIn3d([8.5, 0, 3.2], 5.8, 5.0, 4.3, { azDeg: -10, elevDeg: 8, lookY: 1.1, fov: 48 }), 1050, 156);
// S10 — MACRO gold card in KENJI's palm at the counter (hand + card only;
// KENJI's body stays out of the macro frame).
const S10 = toCamFn(pushIn3d([7.7, 0, 3.2], 1.3, 1.15, 3.6, { azDeg: 0, elevDeg: 5, lookY: 1.05, fov: 44 }), 1206, 112);
// S11 — TRACKING SIDE along the alley: KENJI walks east (15.5,0.5)->(20.5,0.5)
// at 1.6 m/s; camera south of the alley (z +3.2) moves at the same speed.
const S11 = toCamFn(trackingSide((t: number) => [15.5 + 1.6 * t, 0, 0.5] as V3, 1.6, 92 / 30, { dir: "x", sideDist: 3.2, side: "right", eyeH: 1.5, lookY: 1.1, fov: 48 }), 1318, 92);
// S12 — MEDIUM at the TUC booth: TRACKING push-in following KENJI's walk
// from the corner (20.5,0.5) to the booth (20,-1.2) — he speaks ("One",
// f1412) while stepping up to the window, back 3/4 + head turned 3/4
// (lip-sync reads); the booth face + slot stay visible behind him, his hand
// slides the gold card into the slot at the end of the shot.
const S12_TARGET = (t: number): V3 => {
  const u = clamp01(t / (56 / 30));
  const k = smooth(u);
  return [20.5 - 0.8 * k, 0, 0.5 - 1.7 * k];
};
const S12 = toCamFn(pushIn3d(S12_TARGET, 3.8, 3.2, 56 / 30, { azDeg: -15, elevDeg: 5, lookY: 1.15, fov: 48 }), 1410, 56);
// S13 — CU SLOT: static close-up on the booth slot face (20,1.0,-2.0); the card
// goes in, 0.5 s of silence, the clerk's hand pushes yen out, KENJI takes it.
const S13 = toCamFn(pushIn3d([20, 0, -2.0], 1.35, 1.15, 3.9, { azDeg: 0, elevDeg: 0, lookY: 0.95, fov: 40 }), 1466, 122);
// S14 — HIGH ANGLE MEDIUM over the mini-shops table (17.5,3.5): three mini
// buildings + the gold card travelling 1->2->3 + the tiny-cut coin pile;
// KENJI small at the south edge pointing.
const S14 = toCamFn(highAngle([17.5, 0, 3.5], 4.5, 3.2, { azDeg: 0, lookY: 0, fov: 50, creep: 0.03 }), 1588, 173);
// S15 — HIGH ANGLE WIDE over the Tokyo night street (-20,0): neon parlor
// facades + lit windows + cars + pedestrians; KENJI small on the sidewalk.
const S15 = toCamFn(highAngle([-20, 0, 3.5], 8.0, 12.0, { azDeg: 180, lookY: 0, fov: 55, creep: 0.03 }), 1761, 143);
// S16 — CUTAWAY TOP-DOWN: Corinth board on the wooden table (-20,18),
// sepia golden light; a child's hand launches one wooden ball.
const S16 = toCamFn(highAngle([-20, 0, 18], 3.2, 3.0, { azDeg: 0, lookY: 0.75, fov: 46, creep: 0.02 }), 1904, 116);
// S17 — SLOW PUSH-IN CU to KENJI from BEHIND on the night street (-20,2.5),
// golden neon behind; CTA VOICE over this scene; fade out f2139-2151.
const S17 = toCamFn(pushIn3d([-20, 0, 2.5], 3.2, 2.5, 4.8, { azDeg: -8, elevDeg: 3, lookY: 1.25, fov: 46 }), 2020, 131);

const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: S1 }],
  2: [{ f: 103, s: S2 }],
  3: [{ f: 210, s: S3 }],
  4: [{ f: 344, s: S4 }],
  5: [{ f: 503, s: S5 }],
  6: [{ f: 640, s: S6 }],
  7: [{ f: 780, s: S7a }, { f: 874, cut: true, s: S7b }],
  8: [{ f: 922, s: S8 }],
  9: [{ f: 1050, s: S9 }],
  10: [{ f: 1206, s: S10 }],
  11: [{ f: 1318, s: S11 }],
  12: [{ f: 1410, s: S12 }],
  13: [{ f: 1466, s: S13 }],
  14: [{ f: 1588, s: S14 }],
  15: [{ f: 1761, s: S15 }],
  16: [{ f: 1904, s: S16 }],
  17: [{ f: 2020, s: S17 }],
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
