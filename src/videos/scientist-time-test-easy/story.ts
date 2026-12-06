// Timeline of Video 91 — "The Scientist's Insane Time Test" (Ricks Clips #123, True Toon Tales).
// Our version of Ricks Clips "The Scientist's Insane Time Test"
// (https://www.youtube.com/watch?v=hdhggSABEws, 2026-10-14, 0:40, Cerita).
// Beat + shot order + framing + pacing follow the original as closely as possible;
// the script is ORIGINAL words, NOT a copy of the original narration. Facts
// (verified >=2 sources — Cabinet Magazine 2008 Foer interview, IFLScience,
// Wikipedia, NYT/Boston Globe obits, ScienceBlog): Michel Siffre, French
// geologist, 23, descended 16 Jul 1962 into the Scarasson glacial cave
// (Maritime Alps, 130 m down), planned 15 days, stayed 63 days (out 14 Sep
// 1962), no watch/sun/calendar, field telephone only, team forbidden to tell
// him the date; count test 1-120 at 1/s should take 2 min, took 5 min;
// on 14 Sep he thought it was 20 Aug — lost 25 days; sleep-wake cycle ~24.5 h;
// 1972: Midnight Cave, Texas, 14 Feb-5 Sep, 205 days, 48-hour day
// (36 h awake + 12 h asleep). Human chronobiology was born.
// Vertical 9:16, 720x1280, 30 fps, 2091 frames (69.70 s; mix-repo.wav 69.702 s,
// 278 words heard, last word "day." ends f2090; 28 f tail for fade).
// ONE ice cave 1962 (S1-S6, S9) + Texas cave 1972 (S7) + Alpine exit (S8, S10).
// Hard cuts between shots. NO visual end card — CTA is VOICE ONLY over the
// closing scene (S10), then a plain fade out.
// Shots timed to words.json (~/cartoon-shorts-10/scientist-time-test/voice-en/).
// Camera grammar = REFERENSI Ricks Clips (mostly statis + slow push-in + HARD CUT)
// INSIDE the new 3D camera style (Kondo 6 Des 2026 ~04:03 WIB — FULL AKTIF):
// 3 layers per shot (foreground + midground + background), >=5 angles, no two
// consecutive shots from the same angle, helpers from ./camera3d.ts (vendored
// copy of src/assets/camera/camera3d.ts — the composition is self-contained).
// DIALOG (Kondo 6 Des 2026 ~14:15 WIB — KARAKTER HARUS BERBICARA, Video 91
// video PERTAMA di bawah aturan ini): SIFFRE speaks (voice History) in
// seg 1 ("No clock. No sun…"), seg 4 (counting "One… two…"), seg 8
// ("That's impossible. It's only August 20th."); TIM speaks (voice NoSugar)
// in seg 7 ("Michel, it's September 14th. The test is over."). Lip-sync
// 4.2 Hz while any of them talks (talkAt); mouth closed otherwise.
// 2.98D REMAKE (Kondo 6 Des 2026 ~14:49 WIB): apply298 v2 in toon.ts —
// highlight 0.62 + head-ball + torso trio + terminator + core shadow 0.40 +
// reflected 0.32 + crisp rim 0.85 + AO 0.20-0.22. v1 values REJECTED, never used.
//
// WORLD LAYOUT (metres, y=0 floor, cameras mostly south (+z) looking north (-z)):
// - CAVE (x -8..8, z -12..10): ice-blue layered walls, stalactites, rock
//   floor, cave mouth arch at z=8 (opening x -3..3). Descent shaft at
//   (0, z 6): rope hangs from a ledge y 8 down to the floor.
// - CAMP (x -5..4, z -8..2): tent at (-3.2,-5), sleeping bag, folding table
//   at (1.6,-3) with field telephone EE-8 + logbook + carbide lamp above,
//   camp chair at (0.5,-2.2) facing south, ice boulders + drips everywhere.
// - CALENDAR WALL: back wall z=-8, calendar Fx at (0, 2.0, -7.9).
// - SURFACE (x -8..8, z 12..26): daylight, TIM's tent at (-4.2,21.5),
//   mountains backdrop z=26, blue sky. TIM stands at (-5.5, 20).
// - TEXAS (x 14..26, z -6..6): red-earth floor, warm glowing tent at
//   (20,-4), sleeping area + electrodes at (20,-2), 48-hour dial Fx above.
// - EXIT (z 8..18): SIFFRE walks out of the mouth toward the sun; crowd of
//   12 journalists in two wings (aisle |x| < 0.75) + 3 tripod cameras at
//   z 12..16; Alps behind.
// - SIFFRE stands/sits facing south (+z, toward the cameras) — the chair
//   back is NORTH of him, the table is SOUTH of him in S4; neither blocks
//   his face from any camera in this video. S9 he stands at (0, 4.6), S10
//   at (2.5, 11) — see the camera notes below for why those moved.
//
// 10 SHOT (12 narration segments = 10 shots, storyboard 1:1):
// S1 hook f0-247: LOW ANGLE CU — SIFFRE BIG (70%+) at the cave mouth, raises
//   his wristwatch and THROWS it (watch flies off right); headlamp on, breath
//   fog. First subtitle word "In" at f0. Dialog seg 1: "No clock. No sun…"
// S2 f248-449: CRANE DOWN — rope descent into the ice cave, blue layered ice
//   walls, stalactites, headlamp beam sweeping the ice; SIFFRE slides down
//   the rope y 6.5 -> 1.0.
// S3 f450-698: WIDE/MEDIUM camp — tent, sleeping bag, table + field phone +
//   logbook, carbide lamp warm glow; SIFFRE sits IN THE CHAIR writing the log.
// S4 f699-927: CLOSE-UP 3/4 — SIFFRE counts on his fingers, lips moving
//   (dialog counting, lip-sync); stopwatch on the table foreground, ticking.
// S5 f928-1268: MEDIUM OTS — field phone rings, SIFFRE answers, shock;
//   hard cut to TIM at the surface tent holding the phone (dialog, lip-sync).
// S6 f1269-1483: MACRO calendar — "AUGUST 20" crossed out -> "SEPTEMBER 14"
//   circled red; cut to SIFFRE's shocked face (small pupils, "O" mouth).
// S7 f1484-1650: TOP-DOWN dial 24 -> 48 h (needle spins 2x); SIFFRE lying
//   asleep with electrodes, warm Texas tent glowing.
// S8 f1651-1827: LOW ANGLE WIDE exit — SIFFRE walks out into harsh sun,
//   dark goggles, hand shielding his eyes; CROWD OF 12 journalists + cameras
//   (MANY, whole) + Alps + strong sun bloom.
// S9 f1828-1960: PUSH-IN MEDIUM callback — SIFFRE's calm face + GREEN
//   pulsing heartbeat (the biological clock, 1 Hz) beside him; the thrown
//   watch lies on the ground in the foreground.
// S10 f1961-2091: FINALE slow push-in CU — SIFFRE faces the camera, smiles,
//   golden-hour sun behind + CTA VOICE over this scene (no UI), plain fade
//   out f2063-2091.
//
// ANGLE PLAN (camera3d anglePlan):
// S1 low (lowAngle) | S2 crane down (craneDown) | S3 wide push-in (pushIn3d
// az -25) | S4 close-up 3/4 (pushIn3d az 20) | S5 OTS -> medium (ots, cut to
// pushIn3d az 0) | S6 macro + CU (pushIn3d) | S7 top-down (highAngle, cut to
// pushIn3d) | S8 low wide (lowAngle) | S9 medium push-in (pushIn3d az -15) |
// S10 slow push-in CU (pushIn3d eye-level). 8 distinct angles, no two
// consecutive the same.
//
// RIG CHECK: watch throw — BISA (watchFx in cast.ts, flies f110-140);
// rope descent — BISA (siffreAt y keys + rope 3D in buildRandom.ts);
// camp + field phone EE-8 — BISA (buildRandom.ts, ref field-telephone-ee8.jpg);
// count on fingers + lip-sync — BISA (talkAt 4.2 Hz, mouth "O" override);
// stopwatch — BISA (stopwatchFx, ref stopwatch-westclox-1960s.jpg);
// phone ring + Tim cut — BISA (two camera keys, cut at f1124);
// calendar cross/circle — BISA (calendarFx, ref calendar-september-1962.jpg);
// 48-hour dial — BISA (dialFx, needle spins 2x); sleeping + electrodes —
// BISA (sleepingFx card); exit crowd of 12 — BISA (crowdFx, townsfolk);
// goggles — BISA (goggleFx, ref siffre-goggles-closeup.jpg); heartbeat —
// BISA (heartFx, green pulse 1 Hz); CTA voice, no UI — BISA (no end card
// component anywhere in the tsx).
//
// NUMBERS IN FRAME ARE INTENTIONAL (story is about numbers): "AUGUST 20" /
// "SEPTEMBER 14", "24" / "48" — recorded like the road signs of Videos
// 82/83, NOT an OCR defect.
import {
  lowAngle, highAngle, pushIn3d, craneDown, ots, toCamFn,
  anglePlan,
} from "./camera3d";
import type { Beat, AngleChoice } from "./camera3d";

export const FPS = 30;
export const TOTAL = 2091; // 69.70 s; voice ends f2090 ("day."), 28 f tail for fade
export const D0 = 0;
export const GATE_X = -30; // unused (kept for import compat)
export const FLAG_X = 30; // unused
export const FLAG_Z = 10; // unused
export const SIGN_X = -70; // unused
export const ARSENAL_X = 28; // unused
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;

// ---------------- shared world constants ----------------
export const CAMP: [number, number] = [0, -3];          // cave camp centre
export const TABLE_POS: [number, number] = [1.6, -3];   // folding table + field phone
export const CHAIR_POS: [number, number] = [0.5, -2.2]; // camp chair (sitter faces south)
export const TENT_POS: [number, number] = [-3.2, -5];   // cave tent
export const CALENDAR_POS: [number, number] = [0, -7.9];// calendar on the back wall
export const SURFACE: [number, number] = [0, 15.5];     // Tim's surface tent area
export const TEXAS: [number, number] = [20, -2];        // Texas cave sleeping area
export const MOUTH: [number, number] = [0, 8];          // cave mouth
export const SIFFRE_HOME: [number, number] = [0, 1.0];
export const TIM_HOME: [number, number] = [-5.5, 20];
// Count-test numbers (SCRIPT.md, verified): 1-120 in 5 min, felt like 2.
export const COUNT_N = 120;
export const COUNT_REAL_MIN = 5;
export const COUNT_FELT_MIN = 2;
export const DAYS_LOST = 25;
export const CYCLE_1962_H = 24.5;
export const DAYS_1972 = 205;
export const DAY_48_AWAKE_H = 36;
export const DAY_48_SLEEP_H = 12;

// ---------------- story beats (frames at 30 fps, from words.json) ----------------
export const HOOK_END = 247;   // seg 1 ends ("itself." ends f245)
export const IN_W = 0;         // "In" — first word, f0
export const CLOCK_END = 132;  // "clock." ends f132 (seg 0)
export const NO_W = 139;       // "No" — Siffre dialog starts (seg 1)
export const ITSELF = 245;     // "itself." ends f245
export const NAME_W = 251;     // "His" — seg 2 starts
export const CLIMBED = 323;    // "climbed" (10.76 s)
export const FIELD_PHONE = 618;// "field" (20.6 s, telephone introduced)
export const DATE_W = 694;     // "date." ends f694 (seg 2)
export const EVERY_W = 702;    // "Every" — seg 3 starts
export const COUNT_W = 746;    // "Count" (24.86 s)
export const TWO_MIN = 845;    // "two minutes." ends f845 (seg 3)
export const ONE_W = 839;      // "One…" — counting dialog starts (seg 4)
export const FIVE_COUNT = 926; // last "five…" ends f926 (seg 4)
export const TOOK_W = 929;     // "It" — seg 5 starts
export const PHONE_RANG = 1066;// "Then," — seg 6 starts (phone rings)
export const MICHEL_TIM = 1124;// "Michel," — Tim dialog starts (seg 7)
export const TEST_OVER = 1207; // "over." ends f1207 (seg 7)
export const THATS_W = 1211;   // "That's" — Siffre shock dialog (seg 8)
export const AUG20_W = 1268;   // "20th." ends f1268 (seg 8)
export const LOST_W = 1271;    // "He" — seg 9 starts (lost 25 days)
export const HALF_W = 1483;    // "half." ends f1483 (seg 9, 24 and a half)
export const TEN_W = 1487;     // "Ten" — seg 10 starts (1972)
export const TEXAS_W = 1651;   // S8 starts (36 h awake — exit visual)
export const ROCKS_W = 1830;   // "He" — seg 11 starts
export const LIVES_W = 1961;   // "It" — S10 starts (lives inside us)
export const SUBSCRIBE = 2020; // "Subscribe," (67.3 s)
export const DAY_LAST = 2090;  // "day." — last word (69.67 s)
// compat aliases (cast.ts/world.ts import some earlier-video names)
export const YEAR156 = 0; export const NAME_LIVES = 0; export const TODAY = DAY_LAST;
export const CTA = SUBSCRIBE; export const MALUKU = 0; export const SPICE = 0; export const THOMAS = 0;
export const SANIRI_DAY = 0; export const NAME = 0; export const MORNING = 0;
export const WALL = 0; export const FALL_WORD = 0; export const RESIDENT = 0;
export const MARTHA = 0; export const DUTCH300 = 0;
export const HABIS = 0; export const WIPE = 0; export const IMAGINE = 0;
export const ONE_FORT = 0; export const THAT_IS = 0; export const ARREST = 0;
export const BETRAYED_W = 0; export const AGE34 = 0;

// ---------------- animated world state ----------------
export const FLASHES: number[] = [PHONE_RANG];
export const flashAt = (f: number): number => {
  // tiny 7-frame shock flash when the phone rings (S5)
  if (f < PHONE_RANG || f >= PHONE_RANG + 7) return 0;
  return 0.25 * (1 - (f - PHONE_RANG) / 7);
};
export const flashU = flashAt;
export const fogAt = (_f: number): number => 0;
export const gateOpenAt = (_f: number): number => 0;
export const flagDropAt = (_f: number): number => 0;
export const emberAt = (_f: number): number => 0;
export const islandAt = (_i: number, _f: number): number => 0;
/** the thrown watch (S1): in SIFFRE's raised hand f0-110, flies f110-140,
 *  gone (off-frame right) after f140; the SAME watch lies on the ground in S9. */
export const watchAt = (f: number): number => {
  if (f < 110) return 0;
  if (f >= 140) return 1;
  return smooth((f - 110) / 30);
};
/** SIFFRE counts "One… two… three… four… five…" (S4, f848-926): finger k =
 *  number of fingers raised (0..5), one per counted word (~16 f apart). */
export const countAt = (f: number): number => {
  if (f < ONE_W) return 0;
  if (f >= FIVE_COUNT) return 5;
  return Math.min(5, 1 + Math.floor((f - ONE_W) / 16));
};
/** phone ring shake (S5, f1066-1124): the field phone vibrates until answered. */
export const ringAt = (f: number): number => (f >= PHONE_RANG && f < MICHEL_TIM ? 1 : 0);
/** calendar: "AUGUST 20" crossed out (S6, draws f1211-1240), "SEPTEMBER 14"
 *  circled red (draws f1269-1300, stays). */
export const crossAt = (f: number): number => {
  if (f < THATS_W) return 0;
  if (f >= THATS_W + 30) return 1;
  return smooth((f - THATS_W) / 30);
};
export const circleCalAt = (f: number): number => {
  if (f < LOST_W) return 0;
  if (f >= LOST_W + 30) return 1;
  return smooth((f - LOST_W) / 30);
};
/** 48-hour dial needle (S7): spins 2 full turns f1484-1650. */
export const dialAt = (f: number): number => {
  if (f < TEN_W) return 0;
  if (f >= TEXAS_W) return 2;
  return 2 * smooth((f - TEN_W) / (TEXAS_W - TEN_W));
};
/** green heartbeat pulse (S9): 1 Hz, peak at each beat. */
export const heartAt = (f: number): number => {
  if (f < ROCKS_W) return 0;
  const ph = ((f - ROCKS_W) / 30) % 1;
  return ph < 0.18 ? 1 - ph / 0.18 : 0.25 + 0.75 * Math.max(0, 1 - (ph - 0.18) / 0.4);
};
/** carbide lamp glow (S3 camp + S7 Texas tent): warm light on in the cave. */
export const lampAt = (f: number): number => {
  if (f >= 450 && f < 1651) return 1; // S3-S7: camp lamp / Texas tent lamp
  return 0;
};
/** lip-sync 4.2 Hz: 0 when nobody talks; 0..1 mouth-open amount while a
 *  character speaks. Dialog windows from segments.json:
 *  SIFFRE seg 1 f136-247, counting seg 4 f848-927, TIM seg 7 f1124-1207,
 *  SIFFRE seg 8 f1210-1268. */
export const talkAt = (f: number): number => {
  const talking = (f >= 136 && f < 247) || (f >= 848 && f < 927) || (f >= 1124 && f < 1268);
  if (!talking) return 0;
  return 0.35 + 0.65 * Math.abs(Math.sin(Math.PI * 4.2 * (f / FPS)));
};
export const siffreTalking = (f: number): boolean =>
  (f >= 136 && f < 247) || (f >= 848 && f < 927) || (f >= 1210 && f < 1268);
export const timTalking = (f: number): boolean => f >= 1124 && f < 1207;
/** plain fade-out (S10 tail f2063-2091, like Video 88/90). */
export const fadeAt = (f: number): number => {
  if (f < DAY_LAST - 27) return 0;
  if (f >= TOTAL) return 1;
  return smooth((f - (DAY_LAST - 27)) / 28);
};
/** no rain and no fire in this video (world.ts interface stubs). */
export const rainAt = (_f: number): number => 0;
export const fireAt = (f: number): number => lampAt(f);
export const scanAt = (_f: number): number => 0;
export const scanOn = (_f: number): boolean => false;
export const vanishAt = (_f: number): number => 0;
export const matU = (_f: number): number => -1;
export const wipeLy = (_f: number): number => 0;
export const neuronFadeAt = (_f: number): number => 0;
export const oxygenAt = (_f: number): number => 0;
export const brainGlowAt = (_f: number): number => 0;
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
// SIFFRE: hook S1 (cave mouth, throws watch) -> S2 descending the rope
// (y 6.5 -> 1.0) -> S3 seated at the camp chair writing the log -> S4
// standing at the table counting -> S5 at the field phone -> S6 by the
// calendar wall -> S7 lying asleep in Texas -> S8 walking OUT of the mouth
// (z 6 -> 10.5) -> S9 standing by the mouth -> S10 outside facing camera.
// POSITION CHANGES ONLY EXACTLY AT SHOT CUTS (lesson Video 88 v1: a jump at
// a+1 while the new camera already frames the new position at a = character
// missing for 1 frame). Every key pair below is [cut-1, old] -> [cut, new].
const SIFFRE_X: [number, number][] = [
  [0, 0], [247, 0], [248, 0], [449, 0], [450, 0.5], [698, 0.5], [699, 0],
  [927, 0], [928, 1.5], [1268, 1.5], [1269, 0], [1483, 0], [1484, 20],
  [1650, 20], [1651, 0], [1827, 0], [1828, 0], [1960, 0], [1961, 3.5], [2091, 3.5],
];
const SIFFRE_Z: [number, number][] = [
  [0, 1.0], [247, 1.0], [248, 5.7], [449, 5.7], [450, -2.2], [698, -2.2],
  [699, 0.5], [927, 0.5], [928, -2.0], [1268, -2.0], [1269, -6.0], [1483, -6.0],
  [1484, -2.0], [1650, -2.0], [1651, 6.0], [1827, 10.5], [1828, 4.6],
  [1960, 4.6], [1961, 11.0], [2091, 11.0],
];
const SIFFRE_Y: [number, number][] = [
  [0, 0], [247, 0], [248, 6.5], [449, 1.0], [450, 0], [2091, 0],
];
export const siffreAt = (f: number): CharState => {
  const x = lerpKeys(SIFFRE_X, f);
  const z = lerpKeys(SIFFRE_Z, f);
  const y = lerpKeys(SIFFRE_Y, f);
  // S8 exit walk is mid-shot (allowed: slow walk, not a jump) — the Z keys
  // above already glide z 6 -> 10.5 across f1651-1827.
  return { x, y, z, mode: f >= 450 && f < 699 ? "sit" : "stand" };
};
export const siffreVisible = (f: number): boolean => !(f >= 1484 && f < 1651); // S7: asleep as an Fx card, not an Actor
// TIM: absent except S5 (surface tent, f928-1268; on screen only after the
// hard cut at f1124, when he speaks). Stands at (-5.5, 20), west of the S8
// crowd, in front of his tent (-4.2, 21.5) with the Alps behind.
const TIM_X: [number, number][] = [[0, -5.5], [2091, -5.5]];
const TIM_Z: [number, number][] = [[0, 20], [2091, 20]];
export const timAt = (f: number): CharState => ({
  x: lerpKeys(TIM_X, f), y: 0, z: lerpKeys(TIM_Z, f), mode: "stand",
});
export const timVisible = (f: number): boolean => f >= 1124 && f < 1269;
// compat (world.ts/cast.ts import some earlier-video names)
export const nelsonAt = (f: number): CharState => siffreAt(f);
export const auditorAt = (f: number): CharState => timAt(f);
export const leoAt = (f: number): CharState => siffreAt(f);
export const alexAt = (f: number): CharState => timAt(f);
export const travelerAt = (f: number): CharState => siffreAt(f);
export const novaAt = (_f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const novaVisible = (_f: number): boolean => false;
export const repAt = (_f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const copyAt = (f: number): CharState => timAt(f);
export const walkerAt = (_i: number, _f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const walkerPhase = (_i: number, _f: number): number => 0;
export const pattAt = (f: number): CharState => timAt(f);
export const pattPhase = (_f: number): number => 0;
export const hammerK = (_f: number): number => 0;
export const STRIKE_FRAMES: number[] = [];
export const SMITH_X = 0; export const SMITH_Z = 3.4;
export const ANVIL_X = -1.2; export const ANVIL_Z = -0.8;
// crowd member i (S8): 12 journalists in TWO WINGS with a clear central
// aisle |x| < 0.75 m (SIFFRE walks out through it, x 0, z 6 -> 10.5).
// Front row 8 (wings of 4 at x ±0.75/±1.25/±1.7/±2.15, z 12.5), back row 4
// (x ±1.0/±1.8, z 13.5). All whole, all doing something (holding a camera,
// a mic, a notepad, waving).
// FRAMING (brute-force 6 Des): the S8 low-angle camera (dist 13, fov 56)
// has half-width ~0.30 x depth — at the front row (depth 8.5 m) that is
// 2.54 m, so the crowd MUST fit inside |x| < 2.5 m. Wider = off-frame.
// AISLE (stills-v1 6 Des): a solid row hid SIFFRE completely — he walks
// out BEHIND the front row, so the row must leave a gap on his line.
export const CROWD_N = 12;
export const crowdAt_pos = (i: number): [number, number] => {
  const row = i < 8 ? 0 : 1;
  const col = i < 8 ? i : i - 8;
  if (row === 0) {
    const wing = [-2.15, -1.7, -1.25, -0.75, 0.75, 1.25, 1.7, 2.15];
    return [wing[col], 12.5];
  }
  const back = [-1.8, -1.0, 1.0, 1.8];
  return [back[col], 13.5];
};
export const crowdCard = (i: number): string => (i % 3 === 0 ? "CAM" : i % 3 === 1 ? "MIC" : "PAD");

// ---------------- shots ----------------
export type Light = "day" | "golden" | "night" | "silver";
export type Crowd = "hook" | "descent" | "camp" | "count" | "phone" | "calendar" | "dial48" | "exit" | "callback" | "finale";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 248, light: "night", crowd: "hook", tau: (t) => t },
  { id: 2, a: 248, b: 450, light: "night", crowd: "descent", tau: (t) => t },
  { id: 3, a: 450, b: 699, light: "night", crowd: "camp", tau: (t) => t },
  { id: 4, a: 699, b: 928, light: "night", crowd: "count", tau: (t) => t },
  { id: 5, a: 928, b: 1269, light: "night", crowd: "phone", tau: (t) => t },
  { id: 6, a: 1269, b: 1484, light: "night", crowd: "calendar", tau: (t) => t },
  { id: 7, a: 1484, b: 1651, light: "night", crowd: "dial48", tau: (t) => t },
  { id: 8, a: 1651, b: 1828, light: "day", crowd: "exit", tau: (t) => t },
  { id: 9, a: 1828, b: 1961, light: "night", crowd: "callback", tau: (t) => t },
  { id: 10, a: 1961, b: TOTAL, light: "golden", crowd: "finale", tau: (t) => t },
];
/** HARD CUT semua (gaya referensi Ricks Clips): tanpa dissolve. */
export const XFADE: Record<number, number> = {};

export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
/** light is per-FRAME (changes only on cuts): "night" here is the CAVE light
 *  (retuned cold-blue preset in lights.ts — the cave is lit by headlamp +
 *  carbide lamp, not by moonlight); day S8 (harsh Alpine sun), golden S10.
 *  S5's second half (Tim at the surface tent, f1124-1268) is DAYLIGHT — the
 *  change lands exactly on the hard cut at f1124 (S5a -> S5b), so the grade
 *  never pops mid-shot. The old version kept it "night" there and the
 *  stills-v1 review proved it wrong: Tim read as "still in the cave".
 *  (The tsx bloom still samples the mid-shot light — night 0.35 for S5 —
 *  so S5b gets slightly stronger bloom on the sun disc; acceptable.) */
export const lightAt = (f: number): Light => (f < 1124 ? "night" : f < 1269 ? "day" : f < 1651 ? "night" : f < 1828 ? "day" : f < 1961 ? "night" : "golden");
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

// ---------------- angle plan (camera3d — GAYA KAMERA BARU full aktif) ----------------
export const BEATS: Beat[] = [
  { id: 1, kind: "hook" },
  { id: 2, kind: "establishing" },
  { id: 3, kind: "establishing" },
  { id: 4, kind: "emosi" },
  { id: 5, kind: "emosi" },
  { id: 6, kind: "klimaks" },
  { id: 7, kind: "klimaks" },
  { id: 8, kind: "establishing" },
  { id: 9, kind: "emosi" },
  { id: 10, kind: "penutup" },
];
export const ANGLE_PLAN_AUTO: AngleChoice[] = anglePlan(BEATS);
export const ANGLE_PLAN: { id: number; angle: string; move: string; note: string }[] = [
  { id: 1, angle: "low", move: "lowAngle", note: "hook — SIFFRE BIG (70%+) at the cave mouth, throws his watch, headlamp on" },
  { id: 2, angle: "crane down", move: "craneDown", note: "descent — rope into the ice cave, blue layered ice, SIFFRE slides down" },
  { id: 3, angle: "wide push-in", move: "pushIn3d (az -25)", note: "camp — tent + sleeping bag + table + field phone + lamp, SIFFRE sits IN THE CHAIR writing the log" },
  { id: 4, angle: "close-up 3/4", move: "pushIn3d (az 20)", note: "count test — SIFFRE counts on his fingers (lip-sync), stopwatch on the table foreground" },
  { id: 5, angle: "OTS -> medium", move: "ots, cut to pushIn3d (az 0)", note: "phone — OTS SIFFRE answers, shock; hard cut to TIM at the surface tent (dialog, lip-sync)" },
  { id: 6, angle: "macro + CU", move: "pushIn3d", note: "calendar — AUGUST 20 crossed out, SEPTEMBER 14 circled red; cut to SIFFRE's shocked face" },
  { id: 7, angle: "top-down", move: "highAngle, cut to pushIn3d", note: "48-hour dial top-down (needle spins 2x); SIFFRE asleep with electrodes, Texas tent glowing" },
  { id: 8, angle: "low wide", move: "lowAngle", note: "exit — SIFFRE walks out into harsh sun, dark goggles, crowd of 12 journalists + cameras + Alps" },
  { id: 9, angle: "medium push-in", move: "pushIn3d (az -15)", note: "callback — SIFFRE's calm face + green pulsing heartbeat + the thrown watch on the ground" },
  { id: 10, angle: "slow push-in CU", move: "pushIn3d (eye-level)", note: "finale — SIFFRE faces the camera, smiles, golden hour + CTA voice, no UI" },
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

// S1 hook — LOW ANGLE CU on SIFFRE (0,1.0) at the cave mouth.
// dist 2.2 m, fov 48 -> visible height ~1.96 m at the subject, SIFFRE
// (1.37 m crown) fills ~70% of frame height; the cave mouth arch + dark
// ice behind him, dusk sky above the mouth.
const S1 = toCamFn(lowAngle([0, 0, 1.0], 2.2, 0.7, { azDeg: 0, lookY: 1.2, fov: 48, creep: 0.08 }), 0, 248);
// S2 — CRANE DOWN following SIFFRE down the rope at (0, z 6): camera drops
// from y 7.5 to y 2.0, target tracks his height (y 6.5 -> 1.0) so he stays
// framed while the ice shaft walls slide past (parallax).
// azDeg 90 (FIX stills-v1 6 Des): the camera stands EAST of the rope, INSIDE
// the cave, looking west at his profile. azDeg 0 put the camera SOUTH of the
// mouth (z 11.5), outside the cave — the sightline crossed the mouth arch
// (opening h 4.2) above the lintel for the first ~53% of the shot, so SIFFRE
// was hidden behind the arch wall (f350 still: wall + rope, no character).
// The shaft side slabs are REMOVED in buildRandom.ts (they blocked this
// side camera); the north shaft wall stays (behind the sightline).
// SIFFRE rides 0.3 m NORTH of the rope (z 5.7, FIX stills-v2): at z 6.0 the
// rope ran straight through his face from this side camera; beside the rope
// it reads as his hands gripping it, chest-clear.
const S2 = toCamFn(craneDown((t: number) => [0, 6.5 - 5.5 * Math.min(1, t / 6.7), 6.0], 7.5, 2.0, 6.7, { dist: 5.5, azDeg: 90, lookY: 0.4, fov: 50 }), 248, 202);
// S3 — WIDE/MEDIUM camp push-in from the south-west (az -25): tent left,
// table + phone right, SIFFRE seated at the chair writing the log.
// elev 12° so the camp floor reads and nothing is an edge-on sliver.
const S3 = toCamFn(pushIn3d([0, 0, -3.0], 7.5, 6.0, 8.3, { azDeg: -25, elevDeg: 12, lookY: 1.0, fov: 50 }), 450, 249);
// S4 — CLOSE-UP 3/4 on SIFFRE counting (0, 0.5): dist 3.6 -> 2.9, fov 46,
// his raised counting hand + face sharp; the stopwatch sits on the table
// in the foreground (Fx card, not a cut).
const S4 = toCamFn(pushIn3d([0, 0, 0.5], 3.6, 2.9, 7.6, { azDeg: 20, elevDeg: 10, lookY: 1.1, fov: 46 }), 699, 229);
// S5 — OTS from behind SIFFRE's shoulder at the field phone (1.6,-3),
// then HARD CUT at f1124 to TIM at the surface tent (-5.5, 20), medium.
// S5b (FIX stills-v1 6 Des): the camera stands NORTH of Tim looking SOUTH
// (azDeg 180) — Tim + his tent + the Alps + blue sky behind him. The old
// S5b looked NORTH from (0.5,19.3): Tim stood against the cave mouth wall
// under night light and read as "still in the cave at night", and his tent
// (at (-3,18)) was behind the camera. Tim moved west to (-5.5,20) so the
// S8 crowd (z 12.5-13.5, x -2.5..2.5) is never in this shot's frame.
const S5a = toCamFn(ots([1.6, 0, -3.0], "right", { shoulderPos: [1.6, 0, -1.4], behind: 1.1, eyeH: 1.7, lookY: 1.15, fov: 46 }), 928, 196);
const S5b = toCamFn(pushIn3d([-5.5, 0, 20.0], 3.8, 3.2, 4.8, { azDeg: 180, elevDeg: 4, lookY: 1.2, fov: 46 }), 1124, 145);
// S6 — MACRO on the calendar wall (0, 2.0, -7.9), then HARD CUT at f1380
// to a CU of SIFFRE's shocked face at (0,-6).
// S6a dist 4.4->3.8 (FIX stills-v1 6 Des): at dist 3.2->2.6 the 1.7 m wide
// calendar was cropped at both edges ("SEPTEMBER 14" touched the frame);
// at ~4.1 m the visible width is ~1.86 m, so the whole page fits.
const S6a = toCamFn(pushIn3d([0, 0, -7.9], 4.4, 3.8, 3.7, { azDeg: 0, elevDeg: 0, lookY: 2.0, fov: 44 }), 1269, 111);
const S6b = toCamFn(pushIn3d([0, 0, -6.0], 3.0, 2.5, 3.4, { azDeg: 0, elevDeg: 3, lookY: 1.2, fov: 46 }), 1380, 104);
// S7 — TOP-DOWN on the 48-hour dial at (20,-2), then HARD CUT at f1561 to
// a medium of SIFFRE asleep with electrodes in the glowing Texas tent.
const S7a = toCamFn(highAngle([20, 0, -2.0], 5.5, 6.0, { azDeg: 0, lookY: 0, fov: 50, creep: 0.03 }), 1484, 77);
const S7b = toCamFn(pushIn3d([20, 0, -2.0], 4.5, 3.8, 3.0, { azDeg: -20, elevDeg: 10, lookY: 0.6, fov: 48 }), 1561, 90);
// S8 — LOW ANGLE WIDE at the mouth: SIFFRE walks out (z 6 -> 10.5) toward
// the camera and the harsh sun; crowd flanks him at z 12.5/13.5, Alps behind.
// dist 13, fov 56 -> visible height ~13.9 m at the mouth, crowd + sun fit;
// SIFFRE grows 8% -> 12% of frame height as he walks out (it is a WIDE).
// CROWD AISLE (FIX stills-v1 6 Des): the crowd stands in TWO WINGS with a
// clear central aisle |x| < 0.75 m so SIFFRE (x 0, walking out BEHIND the
// front row at z 12.5) stays visible through the gap the whole shot. The
// old solid rows hid him completely behind the journalists (f1750 still:
// crowd, no SIFFRE — he walks out at z 6->10.5, the crowd is at z 12.5,
// between the camera and him).
const S8 = toCamFn(lowAngle([0, 0, 8.0], 13.0, 1.0, { azDeg: 0, lookY: 1.3, fov: 56, creep: 0.05 }), 1651, 177);
// S9 — MEDIUM push-in callback at the mouth (0, 4.6): SIFFRE calm, green
// heartbeat pulsing beside him, the thrown watch on a rock in the foreground.
// elev 12° (looking slightly down) so the foreground rock + watch stay in
// frame — a level camera puts any ground prop below the frame (brute-force).
// z 4.6 (FIX stills-v1 6 Des): 0.6 m clear of the north shaft wall's south
// face (z 4.0) — his billboard was coplanar with it at z 4.0; with the side
// shaft slabs removed (buildRandom.ts) nothing stands between this camera
// and him any more.
// dist 4.5->3.7 (FIX stills-v2, tuned v3): at dist 4.2->3.4 the camera sat
// 1.2 m from the descent rope (0, 6) and the rope read as a thick grey pole
// across the heartbeat; at 4.8->4.0 the figure shrank to 33% (medium gate
// needs >=35%). 4.5->3.7 keeps the figure at ~36% and the rope a thin line
// at the frame's right edge.
const S9 = toCamFn(pushIn3d([0, 0, 4.6], 4.5, 3.7, 4.4, { azDeg: -15, elevDeg: 12, lookY: 1.2, fov: 46 }), 1828, 133);
// S10 — FINALE slow push-in CU to SIFFRE's face (3.5, 11), golden hour.
// x 3.5 (FIX stills-v2): at x 0 the DARK cave interior (seen through the
// mouth opening) sat behind him and the descent rope (0, 6) ran through his
// head; at x 2.5 the tripod at (2.4, 13) — 1.4 m in front of the camera —
// filled the frame as a giant box. At x 3.5 he stands in front of the
// sunlit EAST PILLAR of the mouth arch (warm brown rock + god rays), the
// rope is 3.5 m off-axis, and both right tripods are >35° off-axis.
const S10 = toCamFn(pushIn3d([3.5, 0, 11.0], 3.4, 2.7, 4.3, { azDeg: -8, elevDeg: 3, lookY: 1.25, fov: 46 }), 1961, 130);

const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: S1 }],
  2: [{ f: 248, s: S2 }],
  3: [{ f: 450, s: S3 }],
  4: [{ f: 699, s: S4 }],
  5: [{ f: 928, s: S5a }, { f: 1124, cut: true, s: S5b }],
  6: [{ f: 1269, s: S6a }, { f: 1380, cut: true, s: S6b }],
  7: [{ f: 1484, s: S7a }, { f: 1561, cut: true, s: S7b }],
  8: [{ f: 1651, s: S8 }],
  9: [{ f: 1828, s: S9 }],
  10: [{ f: 1961, s: S10 }],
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
