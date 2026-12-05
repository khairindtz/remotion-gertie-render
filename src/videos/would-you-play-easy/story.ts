// Timeline of Video 83 — "Would You Play?" (Ricks Clips #7, True Toon Tales).
// Our version of Ricks Clips "Would You Play? #shorts #movie"
// (https://www.youtube.com/watch?v=i8BixDcXQIk, 2026-02-07, 1:12).
// Naskah ORIGINAL kata-kata sendiri (SCRIPT.md). Premis asli TIDAK bisa
// diverifikasi dari transcript/repost (pencarian web 6 Des 2026: halaman
// YouTube hanya memberi judul + tag #shorts #movie) — versi kita adalah
// skenario ORIGINAL "Would you play?" (permainan lempar koin, taruhan
// berlipat ganda), mengikuti JUDUL + genre Ricks Clips, BUKAN klaim
// reproduksi beat asli. Fakta benar di dalamnya: paradoks St. Petersburg,
// Nicolas Bernoulli, surat 9 Sep 1713; peluang 10 heads berturut-turut
// 1/2^10 = 1 banding 1.024; $10 -> $10.240 dalam 10 flip menang.
// Vertical 9:16, 720x1280, 30 fps, 1890 frames (63.00 s; voice Miles speed 155,
// 60.71 dtk, 234 kata heard, last word "day." ends f1820; pace 4,23 kata/dtk).
// ONE city park, ONE round game table in the middle — hard cuts between shots.
// Shots timed to words.json (~/cartoon-shorts-10/would-you-play/voice-en/).
// Camera grammar = REFERENSI Ricks Clips: mostly STATIS per shot + slow push-in
// halus + HARD CUT (tanpa dissolve). No shake anywhere (skill TANPA GETAR).
//
// WORLD LAYOUT (metres, y=0 ground, camera looks north, -z):
// - Park: x -32..32, z -26..26 (lawn + paved path + plaza slab around table).
// - Game table (0, 0, -0.3): round wooden table, r=0.95, top y=0.78.
// - DANIEL (-1.25, 0, 0.5), STRANGER (1.25, 0, 0.1): face each other across
//   the table, both facing the camera (billboards).
// - Board (S8/S9): chalkboard easel at (0, 0, -3.2), face south (+z).
// - Houses north backdrop (z -20..-24), skyline towers behind; benches,
//   lamp posts, trees ring radius 14-22, bushes, rocks, grass tufts.
//
// 11 SHOT:
// S1 hook f0-162: CU two-shot Daniel + stranger at the table, gold coin
//   SPINNING in the air between them, small money pile; low angle + push-in.
// S2 f162-324: MEDIUM setting — Daniel intro, stranger tosses the coin high
//   and catches it ("caught it." f314).
// S3 f324-478: MEDIUM flips — coin spins + lands HEADS, money pile grows
//   $20 -> $40 -> $80 -> $160; Daniel grin.
// S4 f478-646: WIDE park — crowd gathers (8 -> 12), money $320 -> $5,120.
// S5 f646-819: CLOSE peak — money pile HUGE ($10,240), Daniel nervous,
//   stranger sly, "One more flip?" (f808).
// S6 f819-1004: MACRO coin — coin spins slow, falls, lands TAILS (f911);
//   flash; money pile VANISHES (f920-980); crowd gasps (f936); Daniel pained.
// S7 f1004-1129: MEDIUM two-shot deadpan — Luckily (f1010) / Unluckily (f1072).
// S8 f1129-1347: MEDIUM board — chalkboard "1713" + coin diagram, 50-50,
//   "one in a thousand", "It is a promise." (f1331).
// S9 f1347-1529: MEDIUM Bernoulli — 1713 (f1352), "proved it", "forever",
//   "zero." (f1521); Daniel + stranger at the board.
// S10 f1529-1656: MEDIUM stranger — picks up the coin (f1539), smiles sly
//   (f1561), "It is math." (f1646); crowd disperses.
// S11 f1656-1890: FINALE golden — Daniel faces the camera, asks "would you
//   play?" + end card Subscribe/Like/Share from f1750.
//
// RIG CHECK: coin toss/spin/land — BISA (coinFx in cast.ts); money pile grows
//   + vanishes — BISA (moneyPileFx, moneyAt); crowd grows/disperses — BISA;
//   board diagram — BISA (boardFx, clean cutaway); stranger picks up coin —
//   BISA (coin in hand, f>=1539); Daniel walks away S10 — BISA (walk + translate).
export const FPS = 30;
export const TOTAL = 1890; // 63.00 s; end card overlays from f1750
export const D0 = 0;
export const GATE_X = -30; // unused (kept for import compat)
export const FLAG_X = 30; // unused
export const FLAG_Z = 10; // unused
export const SIGN_X = -70; // unused
export const ARSENAL_X = 28; // unused
export const ENDCARD_START = 1750; // "Subscribe," 58.33 s
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;

// ---------------- shared world constants ----------------
export const TABLE: [number, number] = [0, -0.3];
export const DANIEL_HOME: [number, number] = [-1.25, 0.5];
export const STRANGER_HOME: [number, number] = [1.25, 0.1];
export const BOARD: [number, number] = [0, -3.2];
// crowd around the table (semicircle south of the table, x -4..4, z 2..6)
export const CROWD_4: [number, number][] = [
  [-3.2, 2.5], [-2.2, 3.5], [2.4, 3.0], [3.4, 2.2],
];
export const CROWD_8: [number, number][] = [
  ...CROWD_4, [-4.0, 3.8], [4.1, 3.6], [-1.2, 4.6], [1.4, 4.8],
];
export const CROWD_12: [number, number][] = [
  ...CROWD_8, [-3.6, 5.2], [3.8, 5.0], [-0.2, 5.6], [2.6, 5.8],
];
export const CROWD_6: [number, number][] = [
  [-3.2, 2.5], [2.4, 3.0], [-4.0, 3.8], [4.1, 3.6], [-1.2, 4.6], [1.4, 4.8],
];
// board watchers (S8/S9): 4 people flanking the board
export const BOARD_CROWD: [number, number][] = [
  [-3.4, -0.6], [3.4, -0.6], [-2.6, 0.6], [2.8, 0.4],
];

// ---------------- story beats (frames at 30 fps, from words.json) ----------------
export const HOOK_END = 162;   // "yes." ends 5.40 s
export const STRANGER = 3;     // "stranger"
export const GAME = 34;        // "game."
export const HEADS1 = 69;      // "Heads,"
export const DOUBLES = 85;     // "doubles,"
export const TAILS1 = 104;     // "Tails,"
export const LOSE = 117;       // "lose"
export const YES = 148;        // "yes."
export const DANIEL_W = 176;   // "Daniel."
export const CAUGHT = 314;     // "caught"
export const HEADS2 = 327;     // seg 2 starts ("Heads.")
export const TWENTY = 390;     // "$20" spoken (~13.0 s)
export const FORTY = 404;      // "40."
export const EIGHTY = 434;     // "80."
export const ONESIXTY = 458;   // "160."
export const CROWD_W = 484;    // "crowd"
export const THREE20 = 502;    // "320,"
export const SIX40 = 525;      // "640,"
export const ONE280 = 551;     // "1,280,"
export const TWO560 = 584;     // "2,560,"
export const FIVE120 = 619;    // "5,120."
export const FLIPS = 654;      // "flips"
export const TEN240 = 700;     // "$10,240" spoken
export const TABLE_W = 737;    // "table."
export const COIN2 = 778;      // "coin."
export const MORE = 808;       // "more"
export const FLIPQ = 811;      // "flip,"
export const SHAKING = 838;    // "shaking."
export const NODDED = 857;     // "nodded,"
export const SPUN = 885;       // "spun,"
export const TAILS2 = 911;     // "tails," — the snap
export const GASSED = 936;     // "gasped." (Whisper heard "gassed,")
export const GONE = 977;       // "gone"
export const LUCKILY = 1010;   // "Luckily,"
export const UNLUCKILY = 1072; // "Unluckily,"
export const TRICK = 1141;     // "trick."
export const PROMISE = 1331;   // "promise."
export const Y1713 = 1352;     // "1713,"
export const PROVED = 1417;    // "proved"
export const FOREVER = 1452;   // "forever,"
export const ZERO = 1521;      // "zero."
export const PICKED = 1539;    // "picked"
export const SMILED = 1561;    // "smiled."
export const MATH = 1646;      // "math."
export const TELL = 1663;      // "tell"
export const SUBSCRIBE = 1750; // "Subscribe,"
export const SHARE = 1772;     // "share"
export const DAY_LAST = 1815;  // "day." — last word
// compat aliases (cast.ts/world.ts import some Pattimura-era names)
export const YEAR156 = 0; export const NAME_LIVES = 0; export const TODAY = DAY_LAST;
export const CTA = SUBSCRIBE; export const MALUKU = 0; export const SPICE = 0; export const THOMAS = 0;
export const SANIRI_DAY = 0; export const NAME = 0; export const MORNING = 0;
export const WALL = 0; export const FALL_WORD = 0; export const RESIDENT = 0;
export const MARTHA = 0; export const DUTCH300 = 0;
export const HABIS = 0; export const WIPE = 0; export const IMAGINE = 0;
export const ONE_FORT = 0; export const THAT_IS = 0; export const ARREST = 0;
export const BETRAYED = 0; export const AGE34 = 0;

// ---------------- animated world state ----------------
/** white flash: the TAILS landing (f911) — 7 f decay. */
export const FLASHES: number[] = [911];
export const flashAt = (f: number): number => {
  for (const s of FLASHES) {
    if (f >= s && f < s + 7) {
      const u = (f - s) / 7;
      return 0.7 * (1 - u) * (1 - u);
    }
  }
  return 0;
};
export const fogAt = (_f: number): number => 0;
export const gateOpenAt = (_f: number): number => 0;
export const flagDropAt = (_f: number): number => 0;
export const emberAt = (_f: number): number => 0;
export const islandAt = (_i: number, _f: number): number => 0;
export const rainAt = (_f: number): number => 0;
/** money pile level 0..10 ($10 -> $10,240), -1 = gone (after TAILS, f>=920).
 *  Steps land on the spoken amount: $20 f390, $40 f404, $80 f434, $160 f458,
 *  $320 f502, $640 f525, $1,280 f551, $2,560 f584, $5,120 f619, $10,240 f700. */
export const moneyAt = (f: number): number => {
  if (f >= 920) return -1;
  if (f >= 700) return 10;
  if (f >= 619) return 9;
  if (f >= 584) return 8;
  if (f >= 551) return 7;
  if (f >= 525) return 6;
  if (f >= 502) return 5;
  if (f >= 458) return 4;
  if (f >= 434) return 3;
  if (f >= 404) return 2;
  if (f >= 390) return 1;
  return 0;
};
/** money vanish 0..1: the pile dissolves f920-980 ("gone in one second"). */
export const moneyVanishAt = (f: number): number => {
  if (f < 920) return 0;
  if (f >= 980) return 1;
  return smooth((f - 920) / 60);
};
/** coin spin phase (radians): fast spin while airborne, 0 when resting. */
export const coinSpinAt = (f: number): number => {
  if (f < 162) return f * 0.35;                    // S1: spinning in the air
  if (f >= 250 && f < 320) return f * 0.5;         // S2: the toss
  if (f >= 324 && f < 819) return f * 0.45;        // S3-S5: flip after flip
  if (f >= 819 && f < 911) return f * 0.22;        // S6: slow macro spin
  return 0;
};
/** coin height (m, world): S1 floats above the table; S2 toss parabola;
 *  S3/S4 spins in the air above the table (1.5); S5 rests on the table (0.86);
 *  S6 macro: floats, falls, lands TAILS; S10 picked up to the hand (0.55). */
export const coinYAt = (f: number): number => {
  if (f < 162) return 1.9 + Math.sin(f * 0.08) * 0.08;
  if (f >= 250 && f < 320) { const u = (f - 250) / 70; return 1.4 + 1.3 * Math.sin(u * Math.PI); }
  if (f >= 324 && f < 646) return 1.5 + Math.sin(f * 0.06) * 0.05;
  if (f >= 646 && f < 819) return 0.86;
  if (f >= 819 && f < 905) return 1.7 - (f - 819) * 0.002;
  if (f >= 905 && f < 911) return 1.53 - (f - 905) * 0.1;
  if (f >= 911 && f < 1539) return 0.86;
  if (f >= 1539 && f < 1560) return 0.86 + (0.55 - 0.86) * smooth((f - 1539) / 21);
  if (f >= 1560) return 0.55;
  return 0.86;
};
/** coin x/z: above the table S1/S3-S6; at the stranger's hand for the toss
 *  (S2) and after he picks it up (S10, f>=1539, lerped table -> hand). */
export const coinXZAt = (f: number): [number, number] => {
  if (f >= 250 && f < 320) { const u = (f - 250) / 70; return [1.05 - 0.65 * Math.sin(u * Math.PI), 0.15 - 0.2 * Math.sin(u * Math.PI)]; }
  if (f >= 1539 && f < 1560) { const u = smooth((f - 1539) / 21); return [0.15 + (1.56 - 0.15) * u, -0.3 + (0.35 + 0.3) * u]; }
  if (f >= 1560) return [1.56, 0.35];
  return [0.15, -0.3];
};
/** coin face: 0 = HEADS (gold $), 1 = TAILS (dark). TAILS only after f911. */
export const coinTailsAt = (f: number): boolean => f >= 911;
/** scan/compat stubs (no pod in this video) */
export const scanAt = (_f: number): number => 0;
export const scanOn = (_f: number): boolean => false;
export const vanishAt = (_f: number): number => 0;
export const BURST_FRAMES = [911];
export const matU = (_f: number): number => -1;
export const flashU = (f: number): number => {
  if (f < 911 || f >= 927) return 0;
  if (f < 916) return (f - 911) / 5;
  return 1 - (f - 916) / 11;
};
export const wipeLy = (_f: number): number => 0;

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
// Daniel: at the table S1-S7, at the board S8/S9, walks away S10, centre S11.
const DAN_X: [number, number][] = [
  [0, -1.05], [1129, -1.05], [1130, -1.7], [1529, -1.7], [1530, -1.05],
  [1561, -1.05], [1656, 0.4], [1657, 0], [1890, 0],
];
const DAN_Z: [number, number][] = [
  [0, 0.55], [1129, 0.55], [1130, -1.2], [1529, -1.2], [1530, 0.55],
  [1561, 0.55], [1656, 2.6], [1657, 0.5], [1890, 0.5],
];
export const danielAt = (f: number): CharState => ({
  x: lerpKeys(DAN_X, f), y: 0, z: lerpKeys(DAN_Z, f),
  mode: f >= 1561 && f < 1656 ? "walk" : "stand",
});
export const danielPhase = (f: number): number => {
  if (f < 1561 || f >= 1656) return 0;
  return ((f - 1561) / 30) % 1;
};
// Stranger: at the table S1-S7, at the board S8/S9, at the table S10, gone S11.
const STR_X: [number, number][] = [
  [0, 1.05], [1129, 1.05], [1130, 1.7], [1529, 1.7], [1530, 1.05], [1890, 1.05],
];
const STR_Z: [number, number][] = [
  [0, 0.15], [1129, 0.15], [1130, -1.2], [1529, -1.2], [1530, 0.15], [1890, 0.15],
];
export const strangerAt = (f: number): CharState => ({
  x: lerpKeys(STR_X, f), y: 0, z: lerpKeys(STR_Z, f), mode: "stand",
});
// compat (world.ts/cast.ts import some LifeInTheFuture names)
export const travelerAt = (f: number): CharState => danielAt(f);
export const copyAt = (f: number): CharState => strangerAt(f);
export const walkerAt = (_i: number, _f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const walkerPhase = (_i: number, _f: number): number => 0;
export const pattAt = (f: number): CharState => danielAt(f);
export const pattPhase = (_f: number): number => 0;
export const hammerK = (_f: number): number => 0;
export const STRIKE_FRAMES: number[] = [];
export const SMITH_X = -1.05; export const SMITH_Z = 0.55;
export const ANVIL_X = 1.05; export const ANVIL_Z = 0.15;

// ---------------- shots ----------------
export type Light = "day" | "golden" | "night" | "silver";
export type Crowd = "hook" | "setting" | "flips1" | "flips2" | "peak" | "snap" | "deadpan" | "trick" | "bernoulli" | "stranger" | "finale";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 162, light: "day", crowd: "hook", tau: (t) => t },
  { id: 2, a: 162, b: 324, light: "day", crowd: "setting", tau: (t) => t },
  { id: 3, a: 324, b: 478, light: "day", crowd: "flips1", tau: (t) => t },
  { id: 4, a: 478, b: 646, light: "day", crowd: "flips2", tau: (t) => t },
  { id: 5, a: 646, b: 819, light: "day", crowd: "peak", tau: (t) => t },
  { id: 6, a: 819, b: 1004, light: "day", crowd: "snap", tau: (t) => t },
  { id: 7, a: 1004, b: 1129, light: "day", crowd: "deadpan", tau: (t) => t },
  { id: 8, a: 1129, b: 1347, light: "day", crowd: "trick", tau: (t) => t },
  { id: 9, a: 1347, b: 1529, light: "day", crowd: "bernoulli", tau: (t) => t },
  { id: 10, a: 1529, b: 1656, light: "day", crowd: "stranger", tau: (t) => t },
  { id: 11, a: 1656, b: TOTAL, light: "golden", crowd: "finale", tau: (t) => t },
];
/** HARD CUT semua (gaya referensi Ricks Clips): tanpa dissolve. */
export const XFADE: Record<number, number> = {};

export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
/** light is per-FRAME (changes only on cuts): day S1-S10, golden S11. */
export const lightAt = (f: number): Light => (f < 1656 ? "day" : "golden");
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

// S1 hook — two-shot: Daniel + stranger at the table, coin spinning above
// it. Gentle push-in (rate 0.0006 + small punch 0.002 at "Tails," f104 —
// a stronger push would push Daniel out of the left edge by f161).
const S1 = (f: number) => dolly([0, 1.75, 6.2], [0, 1.45, -0.2], pushK(f, 0, 0.0006, 0.002), { fov: 55 });
// S2 setting — stranger medium (57% height) + coin toss high in frame.
const S2 = (f: number) => dolly([1.3, 1.9, 3.8], [1.0, 1.5, -0.2], pushK(f, 162, 0.0012), { fov: 55 });
// S3 flips 1 — two-shot medium: coin spins, money grows $20->$160.
const S3 = (f: number) => dolly([0, 1.8, 6.0], [0, 1.4, -0.2], pushK(f, 324, 0.0006), { fov: 55 });
// S4 flips 2 — WIDE park, high: whole table + crowd 8->12 + trees + houses.
const S4 = (f: number) => dolly([0, 3.2, 11.5], [0, 1.2, -0.5], pushK(f, 478, 0.0004), { fov: 58 });
// S5 peak — Daniel + huge pile + stranger at the right edge (fov 62 so
// both heads fit; fov 58 clipped the stranger's head at the right edge).
const S5 = (f: number) => dolly([0, 1.75, 5.8], [-0.2, 1.35, -0.1], pushK(f, 646, 0.0006), { fov: 62 });
// S6 snap — MACRO coin: coin ~77% of frame width, fall reads vertically.
const S6 = (f: number) => dolly([0.5, 1.3, 2.6], [0.1, 1.1, -0.3], pushK(f, 819, 0.0008), { fov: 45 });
// S7 deadpan — Daniel chest-up CU (79% height): Luckily / Unluckily on his
// face; stranger off-frame right (Ricks-style deadpan cut).
const S7 = (f: number) => dolly([-1.05, 1.75, 3.0], [-1.05, 1.45, 0.55], pushK(f, 1004, 0.0006), { fov: 52 });
// S8 trick — board + both men flanking it (board fully in frame).
const S8 = (f: number) => dolly([0, 1.8, 6.8], [0, 1.4, -2.0], pushK(f, 1129, 0.0006), { fov: 55 });
// S9 bernoulli — same board setup as S8 ("zero." f1521).
const S9 = (f: number) => dolly([0, 1.8, 6.8], [0, 1.4, -2.0], pushK(f, 1347, 0.0006), { fov: 55 });
// S10 stranger — MEDIUM: stranger picks up the coin, smiles sly.
const S10 = (f: number) => dolly([2.4, 1.6, 3.8], [1.1, 1.3, -0.2], pushK(f, 1529, 0.0012), { fov: 40 });
// S11 finale golden — Daniel faces the camera, crane up pelan.
const S11a = (f: number) => dolly([0, 1.7, 5.2], [0, 1.35, 0.3], pushK(f, 1656, 0.0008), { fov: 42 });
const S11b = (f: number) => dolly([0, 1.95, 5.2], [0, 1.45, 0.3], pushK(f, 1656, 0.0008), { fov: 42 });

const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: S1 }],
  2: [{ f: 162, s: S2 }],
  3: [{ f: 324, s: S3 }],
  4: [{ f: 478, s: S4 }],
  5: [{ f: 646, s: S5 }],
  6: [{ f: 819, s: S6 }],
  7: [{ f: 1004, s: S7 }],
  8: [{ f: 1129, s: S8 }],
  9: [{ f: 1347, s: S9 }],
  10: [{ f: 1529, s: S10 }],
  11: [
    { f: 1656, s: S11a },
    { f: 1656, dur: 234, s: S11b },
  ],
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
