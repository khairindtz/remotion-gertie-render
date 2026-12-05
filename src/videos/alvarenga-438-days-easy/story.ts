// Timeline of Video 85 — "He Survived 438 Days Alone at Sea" (José Salvador Alvarenga).
// Vertical 9:16, 720x1280, 30 fps, 2100 frames (70.00 s; voice Miles speed 155,
// 68.72 dtk, 260 kata, last word "day." ends f2057; pace ~3.8 kata/dtk).
// ONE ocean world: a 25-ft Mexican panga (white + blue) in the Pacific —
// hard cuts hide the months passing (15 lunar cycles). Camera grammar =
// mostly STATIS per shot + slow push-in halus + HARD CUT (tanpa dissolve).
// One signature move: crane-up reveal of Ebon Atoll in S8.
//
// WORLD LAYOUT (metres, y=0 water surface, camera looks north, -z):
// - Panga boat at origin, length along x (-3.8..3.8, bow +x), beam 1.9 m, deck y=0.45.
// - Harbour (S2): pier z -6..-10, houses x -25..25, z -22..-30, palms.
// - Ebon Atoll (S8-S9): sand disc centre (0,0,-55), r=20, y=0.15; lagoon ring
//   turquoise r 20..45; palms + rocks on the sand.
// - Big ship far away at (-28,0,-70) — S6e only.
// - Sea turtle beside the boat at (2.2,0,1.8) — S6b only.
// - Current map board (S7 cutaway): board at (0,2.2,-14) facing +z.
// - Moon (S6d, night sub-beat): disc at (-25,28,-90).
//
// 10 SHOT (frames from words.json ~/cartoon-shorts-10/alvarenga-438-days/voice-en/):
// S1 hook f0-101: CU Alvarenga in the boat, big waves + rain, shocked face, boat heeling.
// S2 f102-374: WIDE Costa Azul harbour morning — small boat, two fishermen, village
//   + palms in the distance, small crowd on the pier; the two sail out.
// S3 f375-507: STORM — boat on giant waves, heavy rain, lightning, dark sky;
//   Alvarenga at the tiller, Córdoba holding the gunwale.
// S4 f508-806: MEDIUM calm boat — two men eat raw fish caught by hand; Córdoba
//   grows weaker, then lies down still (sleep = lying flat, eyes closed).
// S5 f807-875: DAWN — half-empty boat, Alvarenga alone staring at the sea; wide
//   ocean, orange dawn sky; loneliness reads.
// S6 f876-1140: SURVIVAL MONTAGE, internal hard cuts:
//   a f876-958 catch + eat fish by hand; b f959-1016 sea turtle macro beside boat;
//   c f1017-1050 drink rainwater / turtle blood; d f1051-1088 full moon, Alvarenga
//   points up (15 moons); e f1089-1140 big ship passes far away, Alvarenga waves — unseen.
// S7 f1141-1444: CUTAWAY mechanism — Pacific current map: dashed line Mexico ->
//   Marshall Islands, little boat drifting like a leaf in a river.
// S8 f1445-1638: LAND — mist, green atoll appears; Alvarenga stands in the boat
//   pointing; then SWIMS ashore at Tile Islet (shallow turquoise water, white sand).
// S9 f1639-1907: FINALE golden — Alvarenga on the atoll beach, boat on the sand,
//   palms + turquoise sea; "He left for a thirty-hour trip. He came home 438 days later."
// S10 f1908-2100: END CARD — Alvarenga faces the camera, question + Subscribe/Like/Share.
//
// RIG CHECK: catch fish by hand (fish fx + hand-to-mouth) — BISA; eat raw fish
// (EAT: hand to mouth, chew 3 Hz) — BISA; drink rainwater (DRINK: hand to mouth,
// head back) — BISA; point at the moon (POINT_UP: raised arm) — BISA; wave at the
// ship (WAVE) — BISA; swim ashore (SWIM: body horizontal sideways, splash) — BISA
// (fx card, bodySide rotated 90 deg); sleep = lying flat (roll 90 deg card,
// eyes closed) — BISA; engine dead (pull starter gesture) — BISA (gestur).
export const FPS = 30;
export const TOTAL = 2100; // 70.00 s; end card overlays from f1990
export const D0 = 0;
export const GATE_X = -30; // unused (kept for import compat)
export const FLAG_X = 30; // unused
export const FLAG_Z = 10; // unused
export const SIGN_X = -70; // unused
export const ARSENAL_X = 28; // unused
export const ENDCARD_START = 1990; // "Subscribe," 66.32 s
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;

// ---------------- shared world constants ----------------
export const BOAT: [number, number] = [0, 0]; // boat centre (x,z); deck y = 0.45
export const DECK_Y = 0.08; // feet on the boat's interior floor (gunwale 0.45, hull bottom -0.4)
export const ATOLL: [number, number] = [0, -55]; // atoll sand centre (x,z)
export const ATOLL_R = 20;
export const SHIP_POS: [number, number] = [-22, -54]; // v4: lebih dekat + besar (dulu -28,-70); haluan di -10 supaya tidak keluar tepi kanan frame S6e
export const TURTLE_POS: [number, number] = [2.2, 1.8];
export const MAP_POS: [number, number] = [0, -14];
export const MOON_POS: V3 = [-25, 28, -90];
// harbour crowd on the pier (S2) — x -6..6, z -7..-9, inside the narrow 9:16 frustum
export const PIER_CROWD: [number, number][] = [
  [-5.5, -7.5], [-3.5, -8.5], [-1.5, -7.5], [1.5, -8], [3.5, -7.5], [5.5, -8.5],
  [-4.5, -6.8], [0.5, -6.8], [4.5, -6.8],
];
// islanders welcoming on the beach (S9) — Tile Islet locals
// v4 (6 Des 2026, verifikasi render v85): posisi LAMA x ±4..6, z -47..-51 di
// LUAR frustum 9:16 (kamera S9 fov 42-44, half-width cuma ~2 m di jarak 8 m).
// Baru: berimpit di sekitar Alvarenga (z -44), x ±1,2..1,6, z -45,8..-47,2
// (half-width frame di kedalaman itu cuma ~1,9 m — lebih lebar pasti keluar).
export const BEACH_CROWD: [number, number][] = [[-1.2, -45.8], [1.2, -46.2], [-1.6, -47.0], [1.6, -47.2]];

// ---------------- story beats (frames at 30 fps, from words.json) ----------------
export const HOOK_END = 101;   // "alive." ends 3.38 s
export const NOV17 = 113;      // "On" 3.78 s — S2 starts
export const TRIP = 366;       // "trip." ends 12.20 s
export const TWO_DAYS = 375;   // "Two" 12.50 s — S3 starts
export const ENGINE = 430;     // "engine" 14.32 s
export const AWAY = 508;       // "away." ends 16.92 s — S4 starts
export const LUCKILY = 520;    // "Luckily," 17.32 s
export const FOUR_MONTHS = 606;// "For" 20.20 s
export const CORDOBA_WEAK = 690; // "Cordoba stopped eating" 23.04 s
export const NOT_WAKE = 800;   // "up." ends 26.68 s
export const ALONE = 812;      // "Alvarenga was alone" 27.06 s — S5 starts
export const AHEAD = 876;      // "ahead." ends 29.20 s — S6 starts
export const EAT_FISH = 876;   // "He ate raw fish" 29.20 s
export const TURTLES_W = 914;  // "sea turtles" 30.48 s
export const RAINWATER = 959;  // "He drank rainwater" 31.96 s
export const TURTLE_BLOOD = 1017; // "turtle blood" 33.90 s
export const MOONS = 1051;     // "He counted the moons" 35.02 s
export const FIFTEEN = 1078;   // "15." 35.94 s
export const SHIPS = 1103;     // "Ships passed" 36.78 s
export const NONE_SAW = 1124;  // "none saw him" 37.46 s
export const CRAZY = 1152;     // "Here is the crazy part" 38.40 s — S7 starts
export const CURRENTS = 1350;  // "The currents pushed" 44.90 s
export const MILES6700 = 1375; // "6,700 miles" 45.82 s
export const JAN30 = 1459;     // "On January 30th" 48.62 s — S8 starts
export const GREEN = 1544;     // "green" 51.48 s
export const ISLAND = 1576;    // "island." 52.52 s
export const SWAM = 1595;      // "He swam ashore" 53.16 s
export const EBON = 1620;      // "Ebon Atoll" 54.00 s
export const MARSHALL = 1647;  // "In the Marshall Islands" 54.90 s — S9 starts
export const FIRST_PERSON = 1674; // "the first person" 55.80 s
export const LEFT30 = 1796;    // "He left for a 30-hour trip" 59.88 s
export const CAME_HOME = 1845; // "He came home" 61.50 s
export const DAYS438 = 1856;   // "438 days later" 61.86 s
export const SO_TELL = 1919;   // "So tell me" 63.98 s — S10 starts
export const SUBSCRIBE = 1990; // "Subscribe," 66.32 s
export const SHARE = 2010;     // "share" 67.00 s
export const DAY_LAST = 2057;  // "day." — last word 68.56 s
// compat aliases (cast.ts/world.ts import some older names)
export const YEAR156 = 0; export const NAME_LIVES = 0; export const TODAY = DAY_LAST;
export const CTA = SUBSCRIBE; export const UNLUCKILY = 0;
export const MALUKU = 0; export const SPICE = 0; export const THOMAS = 0;
export const SANIRI_DAY = 0; export const NAME = 0; export const MORNING = 0;
export const WALL = 0; export const FALL_WORD = 0; export const RESIDENT = 0;
export const MARTHA = 0; export const DUTCH300 = 0;
export const HABIS = 0; export const WIPE = 0; export const IMAGINE = 0;
export const ONE_FORT = 0; export const THAT_IS = 0; export const ARREST = 0;
export const BETRAYED = 0; export const AGE34 = 0;

// ---------------- animated world state ----------------
/** lightning flashes (white-blue): storm S3 f420 + f460 — 7 f decay. */
export const FLASHES: number[] = [420, 460];
export const flashAt = (f: number): number => {
  for (const s of FLASHES) {
    if (f >= s && f < s + 7) {
      const u = (f - s) / 7;
      return 0.55 * (1 - u) * (1 - u);
    }
  }
  return 0;
};
/** rain 0..1: S1 hook drizzle 0.45, S3 storm 1.0, S6c rain-drink 0.6; 12 f fades. */
export const rainAt = (f: number): number => {
  if (f < 102) return f < 12 ? smooth(f / 12) : f >= 90 ? 0.45 * (1 - smooth((f - 90) / 12)) : 0.45;
  if (f >= 375 && f < 508) {
    if (f < 387) return smooth((f - 375) / 12);
    if (f >= 496) return 1 - smooth((f - 496) / 12);
    return 1;
  }
  if (f >= 1017 && f < 1051) {
    if (f < 1029) return 0.6 * smooth((f - 1017) / 12);
    if (f >= 1039) return 0.6 * (1 - smooth((f - 1039) / 12));
    return 0.6;
  }
  return 0;
};
/** wave height factor 0..1.6: calm harbour 0.15, hook 1.0, storm 1.6. */
export const waveAt = (f: number): number => {
  if (f < 102) return 1.0;
  if (f < 375) return 0.15;
  if (f < 508) return 1.6;
  if (f < 807) return 0.3;
  if (f < 876) return 0.25;
  if (f < 1141) return 0.35;
  if (f < 1445) return 0; // map cutaway — no sea
  if (f < 1639) return 0.3;
  return 0.2; // lagoon calm
};
export const fogAt = (f: number): number => {
  // S8 mist v4 (6 Des 2026): TERBALIK dari v1 — kabut TEBAL di f1445 (reveal
  // belum terjadi) lalu MENGHILANG f1445->1560, atol hijau makin jelas.
  // v1: smooth((f-1445)/55) MENAIKKAN kabut sesudah reveal (f1540 putih pucat).
  if (f < 1445 || f >= 1639) return 0;
  return 1 - smooth((f - 1445) / 115);
};
export const gateOpenAt = (_f: number): number => 0;
export const flagDropAt = (_f: number): number => 0;
export const emberAt = (_f: number): number => 0;
export const islandAt = (_i: number, _f: number): number => 0;
export const scanAt = (_f: number): number => 0;
export const scanOn = (_f: number): boolean => false;
export const vanishAt = (_f: number): number => 0;
export const BURST_FRAMES: number[] = [];
export const matU = (_f: number): number => -1;
export const flashU = (_f: number): number => 0;
export const wipeLy = (_f: number): number => 0;
/** Córdoba lies down (weakens) f720-806: 0 = sitting, 1 = lying flat. */
export const lieAt = (f: number): number => {
  if (f < 720) return 0;
  if (f >= 780) return 1;
  return smooth((f - 720) / 60);
};
/** mini boat on the current map (S7): 0 = Mexico, 1 = Marshall Islands. */
export const mapBoatU = (f: number): number => {
  if (f < 1141) return 0;
  if (f >= 1445) return 1;
  return smooth((f - 1200) / 200);
};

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
// Alvarenga x in the boat per shot (z = 0 in the boat; y = DECK_Y handled in cast).
// S8b swim: x 0.5 -> 0, z 0 -> -30 (boat to shoreline); S9/S10 on the beach.
const ALV_X: [number, number][] = [
  [0, 0.3], [101, 0.3], [102, -0.8], [374, -0.8], [375, 0.6], [507, 0.6],
  [508, 0.5], [806, 0.5], [807, 0.5], [875, 0.5], [876, 0.4], [1088, 0.4],
  [1089, 0.2], [1140, 0.2], // v4: S6e Alvarenga di tengah perahu (dulu -1,2, jatuh ke tepi kiri frame)
  [1141, 0.5], [1444, 0.5], [1445, 0.5], [1594, 0.5], [1595, 0.2], [1638, 0],
  [1639, 0], [2100, 0],
];
const ALV_Z: [number, number][] = [
  [0, 0], [1594, 0], [1595, -2], [1638, -30], [1639, -44], [2100, -44],
];
export const alvarengaAt = (f: number): CharState => ({
  x: lerpKeys(ALV_X, f), y: f >= 1639 ? 0.15 : DECK_Y, z: lerpKeys(ALV_Z, f),
  mode: f >= 1595 && f < 1639 ? "swim" : "stand",
});
/** swimming 0..1 inside S8b (f1595-1638): body horizontal, moving to shore. */
export const swimU = (f: number): number => {
  if (f < 1595) return 0;
  if (f >= 1638) return 1;
  return (f - 1595) / 43;
};
/** Córdoba (green shirt, brown cap) — S2-S4 only; x in the boat, z 0.
 * v3c (STRICT 6 Des 2026): x S4 -1.2 -> -0.85 — kepala terpotong tepi kiri
 * (x -8..107) saat rebahan f750. */
const COR_X: [number, number][] = [
  [0, 99], [102, 1.2], [374, 1.2], [375, -0.9], [507, -0.9], [508, -0.85], [806, -0.85],
];
export const cordobaAt = (f: number): CharState => ({
  x: lerpKeys(COR_X, f), y: DECK_Y, z: 0,
  mode: f >= 720 ? "lie" : f >= 690 ? "weak" : "stand",
});
// compat (template cast imported these names)
export const travelerAt = (f: number): CharState => alvarengaAt(f);
export const copyAt = (f: number): CharState => cordobaAt(f);
export const pattAt = (f: number): CharState => alvarengaAt(f);
export const pattPhase = (_f: number): number => 0;
export const hammerK = (_f: number): number => 0;
export const STRIKE_FRAMES: number[] = [];
export const SMITH_X = 0; export const SMITH_Z = 0;
export const ANVIL_X = 0; export const ANVIL_Z = 0;
export const walkerAt = (i: number, _f: number): CharState => ({ x: PIER_CROWD[i % PIER_CROWD.length][0], y: 0, z: PIER_CROWD[i % PIER_CROWD.length][1], mode: "stand" });
export const walkerPhase = (_i: number, _f: number): number => 0;
export const NY_POD: [number, number] = [0, 0];
export const TOKYO_POD: [number, number] = [0, -55];

// ---------------- shots ----------------
export type Light = "day" | "golden" | "night" | "silver" | "storm";
export type Crowd = "hook" | "wide" | "crowd" | "scan" | "tokyo" | "glitch" | "two" | "alone" | "phone" | "finale";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 102, light: "day", crowd: "hook", tau: (t) => t },
  { id: 2, a: 102, b: 375, light: "day", crowd: "wide", tau: (t) => t },
  { id: 3, a: 375, b: 508, light: "storm", crowd: "crowd", tau: (t) => t },
  { id: 4, a: 508, b: 807, light: "day", crowd: "scan", tau: (t) => t },
  { id: 5, a: 807, b: 876, light: "golden", crowd: "alone", tau: (t) => t },
  { id: 6, a: 876, b: 1141, light: "day", crowd: "tokyo", tau: (t) => t },
  { id: 7, a: 1141, b: 1445, light: "day", crowd: "glitch", tau: (t) => t },
  { id: 8, a: 1445, b: 1639, light: "day", crowd: "two", tau: (t) => t },
  { id: 9, a: 1639, b: 1908, light: "golden", crowd: "finale", tau: (t) => t },
  { id: 10, a: 1908, b: TOTAL, light: "golden", crowd: "finale", tau: (t) => t },
];
/** HARD CUT semua (gaya referensi Ricks Clips): tanpa dissolve. */
export const XFADE: Record<number, number> = {};

export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
/** light is per-FRAME (changes only on cuts): day, golden dawn S5, golden S9-S10,
 *  night only for the moon sub-beat S6d (f1051-1088). */
export const lightAt = (f: number): Light => {
  if (f >= 1051 && f < 1089) return "night";
  if (f >= 375 && f < 508) return "storm"; // S3 badai: langit gelap (bukan "day")
  if (f >= 807 && f < 876) return "golden";
  if (f >= 1639) return "golden";
  return "day";
};
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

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
const T = (f: number) => f / FPS;
const pushK = (f: number, f0: number, rate: number, punch = 0, n = 35) => {
  const x = Math.max(0, f - f0);
  let s = rate * x;
  if (punch > rate) for (let i = 0; i < Math.min(x, n); i++) s += (punch - rate) * Math.max(0, Math.min(1, (i + 0.5) / 8, (n - i - 0.5) / 8));
  return Math.exp(-s);
};
const dolly = (pos: V3, look: V3, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos: [look[0] + (pos[0] - look[0]) * k, look[1] + (pos[1] - look[1]) * k, look[2] + (pos[2] - look[2]) * k], look, ...rest });

// S1 hook — CU Alvarenga in the boat (~65% frame), big waves + rain behind.
// Low angle from front-right; slow push-in, punch at "438" f35.
// v3c (STRICT 6 Des 2026): jarak 4.8 -> 3.6 m — karakter TERLIHAT cuma 1,57 m
// (kepala di kanvas y~250, bukan 2,1 m), jadi di 4,8 m dia cuma 40-47% frame.
// Target hook 60-70%: jarak ~3,6 m.
// v4 (verifikasi render v85): tampak cuma 42-45% (tubuh bawah tertutup lambung)
// -> jarak 3,6 -> 3,3 m.
// v4b (STRICT: kaki f100 py 1316 keluar bawah — push-in terlalu jauh):
// rate 0,0012 -> 0,0008, punch 0,003 -> 0,002 supaya kaki tetap di frame.
const S1 = (f: number) => dolly([1.58, 1.35, 2.99], [0.2, 1.15, 0], pushK(f, 0, 0.0008, 0.002), { fov: 38, roll: 0.06 });
// S2 wide harbour — boat at the pier, houses + palms behind, crowd on the pier.
// v2: more frontal (was x 10 — Alvarenga clipped at the left edge at f300).
// v4: kamera mundur + fov 70 (half-width di desa ~15 m) + desa dirapatkan di
// build.ts supaya 6 rumah + 7 palem masuk frame (v1: cuma ~3,5 rumah + 3 palem).
const S2 = (f: number) => dolly([5, 6, 19], [0, 1.5, -14], pushK(f, 102, 0.0004), { fov: 70 });
// S3 storm — low side angle, boat heeling on a giant wave, rain + lightning.
// v3b (framing numerik 6 Des 2026): kamera mundur lagi ke [-6.4, 2.6, 6.4]
// (haluan masih ndc x 1.01-1.06 — persis di luar tepi).
// v4 (verifikasi render v85: badai tidak terbaca, lambung putih menutupi
// setengah bawah frame, karakter kecil): mundur + NAIK ([-7.5, 3.4, 7.5],
// look y 1.5, fov 50) supaya karakter + ombak raksasa terbaca, lambung ≤30%.
const S3 = (f: number) => dolly([-7.5, 3.4, 7.5], [0, 1.5, 0], pushK(f, 375, 0.0006), { fov: 50, roll: 0.07 });
// S4 medium — both men in the boat, eating raw fish; Córdoba weakens, lies down.
// v2: look x 0.0 + Alvarenga x 0.5 (was look -0.3 / x 0.8 — Alvarenga clipped right at f750).
// v4 (verifikasi render v85): push-in DIBEKUKAN di f700 (pushK dihitung dari
// min(f,700)) supaya kamera tidak bergerak melewati Córdoba saat rebahan;
// keyframe S4b di f720: kamera mundur ke [5,4, 2,6, 6,7] + look ke kiri
// (x −0,5) — tubuh rebahan lieFx (kepala di x≈−2,0) utuh di frame f720-780.
const S4 = (f: number) => dolly([3.0, 1.6, 3.6], [0, 1.0, 0], pushK(Math.min(f, 700), 508, 0.0005), { fov: 42 });
// v5 (verifikasi render v2: f750 tersandar, f780 HILANG — tubuh rebahan di
// y 0,08-0,33 tersembunyi di dalam lambung solid + di balik gunwale jauh):
// rebahan digambar kartu lieFx di ATAS dek (kepala di x≈-2,0, y≈0,72 —
// JAUH di kiri); kamera HARUS mundur + melihat ke kiri supaya kepala
// rebahan masuk frame (kamera v4 (3,63,1,97,4,37) efektif: kepala di px -142
// = keluar kiri). Pos efektif [5.4,2.6,6.7] (TANPA dolly-shrink k=0,78 v4 —
// k=1,0 supaya posisi tertulis = posisi efektif), look [-0.5,0.9,0], fov 44:
// kepala rebahan px ~130, kaki px ~316, Alvarenga px ~499 — semua di frame.
const S4b = (_f: number): Shot => ({ pos: [5.4, 2.6, 6.7], look: [-0.5, 0.9, 0], fov: 44, roll: 0 });
// S5 dawn — Alvarenga alone in the half-empty boat, orange dawn sky, wide ocean.
const S5 = (f: number) => dolly([-2.8, 1.5, 3.8], [0.3, 1.1, 0], pushK(f, 807, 0.001), { fov: 42 });
// S6a catch + eat fish by hand — medium, Alvarenga leaning over the gunwale.
// v2: pulled back + look up (was look y 0.9 — head cut at the top at f900).
const S6a = (f: number) => dolly([2.4, 1.5, 3.0], [0.2, 1.1, 0], pushK(f, 876, 0.0012), { fov: 42 });
// S6b turtle macro — camera close on the turtle beside the boat.
// v3 (framing numerik 6 Des 2026): look naik (kepala Alvarenga terpotong atas,
// ndc y 1.18) — look y 0.1 -> 0.7 supaya kepala utuh, kura-kura tetap di tengah.
const S6b = (f: number) => dolly([4.6, 1.8, 6.0], [1.4, 0.7, 1.2], pushK(f, 959, 0.001), { fov: 38 });
// S6c drink rainwater / turtle blood — medium, head tilted back, cup at the mouth.
const S6c = (f: number) => dolly([1.8, 1.5, 2.8], [0, 1.2, 0], pushK(f, 1017, 0.001), { fov: 40 });
// S6d moon — night, Alvarenga points up at the full moon (moon at (-25,28,-90)).
// v2: look elevation ~5 deg (was 10 deg — feet cut below the frame at f1070).
// v3d (STRICT 6 Des 2026): look y 4.6 SALAH ARAH (kaki 1285 -> 1311 —
// menaikkan look = kamera menengadah = isi frame turun). Turunkan look ke 3.8
// (kaki naik ~50 px ke ~1259, bulan tetap di frame).
const S6d = (f: number) => dolly([2.2, 1.5, 4.6], [-6, 3.8, -25], pushK(f, 1051, 0.001), { fov: 46 });
// S6e ship passes — wide toward the north-west, Alvarenga waves in the foreground.
// v2: camera far south-east + look bisects boat/ship (was looking straight at the
// ship — Alvarenga fell completely out of frame left at f1120); fov 55.
// v4b (STRICT: kepala f1120 px -39 keluar kiri — kamera x 2,6 terlalu ke
// kanan Alvarenga): kamera x 1,8 + look x 0,2 (membidik Alvarenga).
const S6e = (f: number) => dolly([1.8, 1.7, 3.8], [0.2, 1.3, -4], pushK(f, 1089, 0.0005), { fov: 55 });
// S7 map cutaway — straight-on to the current map board.
// v2: camera pulled back to z 6 (was -6.5 — the 8 m board filled 3x the frame).
const S7 = (f: number) => dolly([0, 2.6, 6], [0, 2.4, -14], pushK(f, 1141, 0.0004), { fov: 46 });
// S8a crane-up reveal — SIGNATURE MOVE: low at the boat, crane up to reveal the atoll.
// v3 (framing numerik 6 Des 2026): crane 6.0 -> 4.2 m (kaki Alvarenga terpotong
// bawah ndc y -1.21 di tengah crane) — perahu + karakter tetap utuh selama reveal.
// v4 (verifikasi render v85: Alvarenga cuma ~5% frame di puncak crane):
// crane direndahkan/didekatkan lagi (naik 1,5 m bukan 3,0 m; z +1,5 bukan +4;
// look tidak menjauh sejauh dulu) supaya karakter tetap terbaca saat reveal.
const S8a = (f: number) => {
  const u = glide((f - 1445) / 92);
  const pos: V3 = [0 + 0 * u, 1.2 + 1.5 * u, 6 + 1.5 * u];
  const look: V3 = [0, 1.3 - 0.2 * u, -18 - 6 * u];
  return { pos, look, fov: 40, roll: 0 };
};
// S8b swim — tracking camera beside the swimmer (head + shoulders above water).
// v5 (verifikasi render v2: hanya kepala oval raksasa — kartu 2,2 m mengisi
// ~96% lebar frame): kamera DIDEKATKAN ([+3,2,+4,5] -> [+2,8,+3,9], jarak
// 5,6 -> 4,9 m) supaya perenang 1,6 m mengisi ~77% lebar frame — kepala +
// torso + lengan terangkat terbaca, bukan raksasa.
const S8b = (f: number) => {
  const at = alvarengaAt(f);
  return dolly([at.x + 2.8, 1.25, at.z + 3.9], [at.x, 0.45, at.z], pushK(f, 1595, 0.0008), { fov: 40 });
};
// S9 beach golden — Alvarenga on the sand, boat beached, palms + turquoise lagoon.
// v4 (verifikasi render v85: perahu terdampar terpotong di pojok kanan bawah +
// kotak gelap menutupi sepertiga kanan — perahu di (4.5,-42) cuma 2,5 m di
// depan kamera): kamera mundur (z -38, fov 46) + perahu dipindah JAUH ke
// belakang Alvarenga (0.2,-52, miring 0,9 rad — memanjang ke dalam frame,
// bukan menyamping) supaya haluan+buritan utuh terbaca di world.ts.
const S9 = (f: number) => dolly([0.5, 2.0, -38.0], [0, 1.1, -45], pushK(f, 1639, 0.0006), { fov: 46 });
// S10 finale golden — Alvarenga faces the camera, asks the question.
// v3b (framing numerik 6 Des 2026): kamera z -39.4 (JAUH dari karakter di z -44 —
// -41.5 SALAH arah, malah mendekat ke 2.5 m). Target tinggi 65-70% di ujung shot.
// v4 (verifikasi render v85: karakter cuma ~38% — diukur dari tinggi tergambar
// 1,37 m, bukan 2,1 m): kamera z -40,5 (jarak 3,5 m -> ~55% tergambar; z -41,0
// memberi ~60% tapi titik kepala +2,1 m frame-check keluar frame 14 px) +
// panel end card diturunkan di AlvarengaEasy.tsx.
const S10 = (f: number) => dolly([0, 1.7, -40.5], [0, 1.2, -44], pushK(f, 1908, 0.0003), { fov: 40 });

const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: S1 }],
  2: [{ f: 102, s: S2 }],
  3: [{ f: 375, s: S3 }],
  4: [
    { f: 508, s: S4 },
    // v4: keyframe dolly-out f720 (tanpa cut) — kamera berhenti mendekat dan
    // mundur sedikit supaya Córdoba rebahan utuh di frame f720-780.
    { f: 720, s: S4b },
  ],
  5: [{ f: 807, s: S5 }],
  6: [
    { f: 876, s: S6a },
    { f: 959, cut: true, s: S6b },
    { f: 1017, cut: true, s: S6c },
    { f: 1051, cut: true, s: S6d },
    { f: 1089, cut: true, s: S6e },
  ],
  7: [{ f: 1141, s: S7 }],
  8: [
    { f: 1445, s: S8a },
    { f: 1595, cut: true, s: S8b },
  ],
  9: [{ f: 1639, s: S9 }],
  10: [{ f: 1908, s: S10 }],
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
