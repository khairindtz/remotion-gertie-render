// Timeline of Video 90 — "Why Humans Can't Pick Random Numbers" (Ricks Clips #122, True Toon Tales).
// Our version of Ricks Clips "Why Humans Can't Pick Random Numbers"
// (https://www.youtube.com/watch?v=TgyHSIttwdM, 2026-10-14, 0:48, Cerita).
// Beat + shot order + framing + pacing follow the original as closely as possible
// (verified from an independent summary — see SCRIPT.md); the script is ORIGINAL
// words, NOT a copy of the original narration. Facts: Wayne James Nelson,
// Arizona State Treasurer, early 1990s, 23 checks to a non-existent vendor,
// ~$2 million, most just under $100,000, State of Arizona v. Wayne James Nelson
// (1993), guilty; forensic accountant Mark Nigrini, Journal of Accountancy;
// Benford's Law (Newcomb 1881, Benford 1938): first digit 1 ~30%, 2 ~18%,
// 9 ~5%; humans pick 37 / avoid round numbers; fake coin flips avoid long runs.
// Vertical 9:16, 720x1280, 30 fps, 2054 frames (68.47 s; voice Miles speed 155,
// 67.56 dtk, 281 kata heard, last word "day." ends f2026; 28 f tail for fade).
// ONE 1990s office (S1-S4) + clean blue chart stage (S5-S7) + city street
// (S8-S9) + golden finale (S10). Hard cuts between shots. NO visual end card —
// CTA is VOICE ONLY over the closing scene (S10), then a plain fade out.
// Shots timed to words.json (~/cartoon-shorts-10/random-numbers/voice-en/).
// Camera grammar = REFERENSI Ricks Clips (mostly statis + slow push-in + HARD CUT)
// INSIDE the new 3D camera style (Kondo 6 Des 2026 ~04:03 WIB — FULL AKTIF):
// 3 layers per shot (foreground + midground + background), >=5 angles, no two
// consecutive shots from the same angle, helpers from ./camera3d.ts (vendored
// copy of src/assets/camera/camera3d.ts — the composition is self-contained).
//
// WORLD LAYOUT (metres, y=0 floor, cameras mostly south (+z) looking north (-z)):
// - OFFICE (x -14..14, z -8..10): wooden floor, desk at (0, 2.0) with
//   typewriter + corded phone + lamp + paper stacks, chair at (0, 3.4) BEHIND
//   the sitter (never between lens and face — lesson Video 89 v1), filing
//   cabinets at (-8,-4) and (8,-4), back wall z=-8 with a window showing the
//   Arizona desert + saguaro, money bags at (-1.6, 0.4) and (1.7, 0.6).
// - STAGE (x -10..10, z -26..-12): raised platform, bright clean BLUE backdrop
//   wall at z=-26, Benford bar chart (9 bars) at z=-22, number line at z=-19,
//   REAL vs FAKE charts at z=-22 (S7).
// - STREET (x -16..16, z 12..36): asphalt road + sidewalks, buildings + trees
//   on both sides, crowd of 100 people in rows z 22..30, coin board at z=24.
// - NELSON sits BEHIND the desk facing south (+z, toward the cameras) — the
//   chair back is NORTH of him, the desk is SOUTH of him; neither blocks his
//   face from any camera in this video (calibrated, see /tmp/s90check).
//
// 10 SHOT (10 narration segments = 10 shots, storyboard 1:1):
// S1 hook f0-116: LOW ANGLE CU — NELSON BIG (70%+) holding a check, sly grin,
//   first digit "9" circled in BIG RED, 2 money bags + gold coins behind him.
//   First subtitle word "A" at f0.
// S2 f116-292: WIDE office — NELSON SITS IN THE CHAIR (chair + contact
//   visible) at the desk writing a check with a pen, then slips it into an
//   envelope; typewriter + phone + paper stacks + desert window behind.
// S3 f292-478: TOP-DOWN desk — thick RED "$100,000" threshold line, 5 checks
//   floating JUST BELOW the line (99,847 / 87,320 / 91,205 / 78,940 / 96,110);
//   NELSON points at the line, pleased.
// S4 f478-717: EYE-LEVEL desk — AUDITOR with a magnifier, 23 checks spread in
//   a 5x5 grid, digits 7/8/9 circled red one by one; NELSON small in the
//   background, panicking.
// S5 f717-965: FRONTAL stage — GIANT Benford bar chart digits 1->9 (bar 1
//   tallest ~30%, bar 9 shortest ~5%), AUDITOR at the left pointing at bar 1.
// S6 f965-1229: LOW THREE-QUARTER number line — LONG arrow 1->2 ("DOUBLE") vs
//   SHORT arrow 9->1 ("11%"); NELSON walks the long arrow, AUDITOR explains.
// S7 f1229-1492: SPLIT-FRONTAL — "REAL" chart (Benford slope, green) vs "FAKE"
//   chart (flat ~11% each digit, red) + big RED FINGERPRINT stamp on FAKE;
//   AUDITOR in the middle, firm.
// S8 f1492-1646: HIGH ANGLE WIDE street — CROWD OF 100 (MANY, whole), most
//   holding "37" cards above their heads, ONE lonely person holding "50";
//   AUDITOR in front counting on his fingers.
// S9 f1646-1815: MACRO — big US quarter SPINNING in the air, board behind:
//   "H H H H H H"; NELSON shakes his head, AUDITOR catches the coin.
// S10 f1815-2054: FINALE slow push-in CU — AUDITOR faces the camera, asks
//   "what number would you pick?" + a GEARED BRAIN floating beside him +
//   CTA VOICE over this scene (no UI), plain fade out f2026-2054.
//
// ANGLE PLAN (camera3d anglePlan):
// S1 low (lowAngle) | S2 wide push-in (pushIn3d az -35) | S3 top-down
// (highAngle) | S4 eye-level desk (pushIn3d az 25) | S5 frontal stage
// (pushIn3d az 0) | S6 low three-quarter (pushIn3d az -30) | S7 split-frontal
// (pushIn3d az 20) | S8 high angle wide (highAngle) | S9 macro (pushIn3d) |
// S10 slow push-in CU (pushIn3d eye-level). 10 distinct angles, no two
// consecutive the same.
//
// RIG CHECK: fake checks + money bags — BISA (checkFx in cast.ts + money
// bags 3D in buildRandom.ts); writing a check — BISA (deskFx: pen touches
// paper); threshold line — BISA (thresholdFx: red line + 5 checks below it);
// counting first digits — BISA (auditFx: 23 checks + magnifier + red circles);
// Benford chart — BISA (chartFx: 9 bars + % labels, follows benford-chart.png);
// double vs 11% arrows — BISA (arrowFx); fingerprint — BISA (fingerprintFx);
// crowd of 100 with 37/50 cards — BISA (crowdFx); spinning quarter + HHHHHH
// — BISA (coinFx); geared brain — BISA (brainFx); CTA voice, no UI — BISA
// (no end card component anywhere in the tsx).
//
// NUMBERS IN FRAME ARE INTENTIONAL (story is about numbers): digits 1-9,
// 37, 50, HHHHHH, $100,000, 99,847 etc. — recorded like the road signs of
// Videos 82/83, NOT an OCR defect.
import {
  lowAngle, highAngle, pushIn3d, toCamFn,
  anglePlan,
} from "./camera3d";
import type { Beat, AngleChoice } from "./camera3d";

export const FPS = 30;
export const TOTAL = 2054; // 68.47 s; voice ends f2026 ("day."), 28 f tail for fade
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
export const DESK: [number, number] = [0, 2.0];        // office desk centre
export const CHAIR_POS: [number, number] = [0, 3.4];   // chair behind the desk
export const STAGE: [number, number] = [0, -20];       // chart stage centre
export const CHART_Z = -22;                              // bar chart line
export const STREET: [number, number] = [0, 25];        // crowd street centre
export const NELSON_HOME: [number, number] = [0, 1.0];
export const AUDITOR_HOME: [number, number] = [0, 3.4];
// Benford first-digit % (SCRIPT.md, verified): 1≈30 2≈18 3≈12 4≈9 5≈8 6≈7 7≈6 8≈5 9≈5
export const BENFORD = [30, 18, 12, 9, 8, 7, 6, 5, 5];
export const FAKE_PCT = 11; // humans spread digits evenly, ~11% each
export const CHECK_AMOUNTS = ["99,847", "87,320", "91,205", "78,940", "96,110"];

// ---------------- story beats (frames at 30 fps, from words.json) ----------------
export const HOOK_END = 116;   // seg 0 ends ("math." ends f108)
export const WHAT = 0;         // "A" — first word, f0
export const MATH_W = 100;     // "math." (3.34 s)
export const WAYNE = 116;      // "Wayne" — S2 starts
export const EXIST = 276;      // "exist." (9.2 s)
export const CLEVER = 292;     // "He" — S3 starts (9.72 s)
export const PERFECT = 464;    // "perfect." (15.46 s)
export const BETRAYED = 478;   // "But" — S4 starts (15.92 s)
export const SEVEN = 640;      // "seven" (21.34 s, SFX blip digit)
export const EIGHT = 652;      // "eight" (21.72 s)
export const NINE_W = 662;     // "nine" (22.08 s)
export const THAT = 713;       // "that." — S4 ends (23.68 s)
export const HERES = 717;      // "Here's" — S5 starts (23.9 s)
export const THIRTY = 758;     // "thirty" (25.28 s, bar 1 blip)
export const EIGHTEEN = 823;   // "eighteen" (27.44 s, bar 2 blip)
export const FIVE_PCT = 877;   // "five" (29.24 s, bar 9 blip)
export const BENFORD_W = 956;  // "Benford's" (31.82 s)
export const REASON = 965;     // "The" — S6 starts (32.16 s)
export const DOUBLE_W = 1002;  // "double" (33.4 s, boing)
export const ELEVEN = 1077;    // "eleven" (35.9 s, slide)
export const SMALL = 1217;     // "small." — S6 ends (40.56 s)
export const HUMANS = 1229;    // "But" — S7 starts (40.96 s)
export const FINGERPRINT_W = 1429; // "fingerprint" (47.66 s, stamp SFX)
export const UP = 1484;        // "up." — S7 ends (49.46 s)
export const AND_W = 1492;     // "And" — S8 starts (49.72 s)
export const THIRTYSEVEN = 1592; // "37." (53.06 s)
export const FIFTY_W = 1637;   // "5." (fifty, heard as "5.", 54.56 s)
export const FAKE_W = 1646;    // "Fake" — S9 starts (54.86 s)
export const SIXHEADS = 1719;  // "Six" (57.32 s, clink)
export const TIME_W = 1804;    // "time." — S9 ends (60.12 s)
export const YOUR = 1815;      // "Your" — S10 starts (60.5 s)
export const SUBSCRIBE = 1957; // "Subscribe," (65.24 s)
export const DAY_LAST = 2026;  // "day." — last word (67.4 s)
// compat aliases (cast.ts/world.ts import some earlier-video names)
export const YEAR156 = 0; export const NAME_LIVES = 0; export const TODAY = DAY_LAST;
export const CTA = SUBSCRIBE; export const MALUKU = 0; export const SPICE = 0; export const THOMAS = 0;
export const SANIRI_DAY = 0; export const NAME = 0; export const MORNING = 0;
export const WALL = 0; export const FALL_WORD = 0; export const RESIDENT = 0;
export const MARTHA = 0; export const DUTCH300 = 0;
export const HABIS = 0; export const WIPE = 0; export const IMAGINE = 0;
export const ONE_FORT = 0; export const THAT_IS = 0; export const ARREST = 0;
export const BETRAYED_W = BETRAYED; export const AGE34 = 0;

// ---------------- animated world state ----------------
export const FLASHES: number[] = [];
export const flashAt = (_f: number): number => 0;
export const flashU = flashAt;
export const fogAt = (_f: number): number => 0;
export const gateOpenAt = (_f: number): number => 0;
export const flagDropAt = (_f: number): number => 0;
export const emberAt = (_f: number): number => 0;
export const islandAt = (_i: number, _f: number): number => 0;
/** checks drop below the threshold line one by one (S3, stagger 8 f from f300). */
export const checkAt = (i: number, f: number): number => {
  const start = 300 + i * 8;
  if (f < start) return 0;
  if (f >= start + 14) return 1;
  return smooth((f - start) / 14);
};
/** red circle around the "9" on the hook check (S1): draws in f20-40, stays. */
export const circleAt = (f: number): number => {
  if (f < 20) return 0;
  if (f >= 40) return 1;
  return smooth((f - 20) / 20);
};
/** audit red circles on digits 7/8/9 (S4): one per word, 12 f each. */
export const auditAt = (i: number, f: number): number => {
  const start = [SEVEN, EIGHT, NINE_W][i];
  if (f < start) return 0;
  if (f >= start + 12) return 1;
  return smooth((f - start) / 12);
};
/** Benford bars grow one by one (S5, stagger 18 f from f725). */
export const chartAt = (i: number, f: number): number => {
  const start = 725 + i * 18;
  if (f < start) return 0;
  if (f >= start + 24) return 1;
  return smooth((f - start) / 24);
};
/** long arrow 1->2 grows (S6 from DOUBLE_W), short arrow 9->1 pops at ELEVEN. */
export const arrowAt = (i: number, f: number): number => {
  const start = i === 0 ? DOUBLE_W : ELEVEN;
  if (f < start) return 0;
  if (f >= start + 20) return 1;
  return smooth((f - start) / 20);
};
/** fingerprint stamp falls on the FAKE chart (S7, FINGERPRINT_W). */
export const stampAt = (f: number): number => {
  if (f < FINGERPRINT_W) return 0;
  if (f >= FINGERPRINT_W + 10) return 1;
  return smooth((f - FINGERPRINT_W) / 10);
};
/** crowd raises "37" cards in a wave (S8 from THIRTYSEVEN-30). */
export const crowdAt = (i: number, f: number): number => {
  const start = 1562 + (i % 10) * 4;
  if (f < start) return 0;
  if (f >= start + 12) return 1;
  return smooth((f - start) / 12);
};
/** coin spin 0..1 phase (S9): rotates continuously, caught at SIXHEADS+18. */
export const coinAt = (f: number): number => {
  if (f < 1646 || f >= 1737) return 0;
  return (f - 1646) / 91;
};
/** coin caught in AUDITOR's palm (S9 from SIXHEADS+18). */
export const coinCaughtAt = (f: number): number => {
  if (f < 1737) return 0;
  if (f >= 1755) return 1;
  return smooth((f - 1737) / 18);
};
/** geared brain rotates slowly (S10, from YOUR). */
export const brainAt = (f: number): number => {
  if (f < YOUR) return 0;
  return (f - YOUR) / 239;
};
/** plain fade-out (S10 tail f2026-2054, like Video 88). */
export const fadeAt = (f: number): number => {
  if (f < DAY_LAST) return 0;
  if (f >= TOTAL) return 1;
  return smooth((f - DAY_LAST) / 28);
};
/** no rain and no fire in this video (world.ts interface stubs). */
export const rainAt = (_f: number): number => 0;
export const fireAt = (_f: number): number => 0;
/** scan/compat stubs */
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
// NELSON: hook S1 (standing by the money bags) -> S2 seated at the desk ->
// S3 standing beside the desk pointing -> S4 small in the background, panicking
// -> S6 walking the long arrow -> S9 shaking his head at the coin -> gone S10.
// POSITION CHANGES ONLY EXACTLY AT SHOT CUTS (lesson Video 88 v1: a jump at
// a+1 while the new camera already frames the new position at a = character
// missing for 1 frame). Every key pair below is [cut-1, old] -> [cut, new].
const NELSON_X: [number, number][] = [
  [0, 0], [291, 0], [292, 0.2], [477, 0.2], [478, -2.0], [716, -2.0], [717, -2.0],
  [964, -2.0], [965, -3.0], [1228, -3.0], [1229, -3.0], [1491, -3.0], [1492, -3.0],
  [1645, -3.0], [1646, -0.8], [1814, -0.8], [1815, -0.8], [2054, -0.8],
];
const NELSON_Z: [number, number][] = [
  [0, 1.0], [115, 1.0], [116, 0.6], [291, 0.6], [292, 4.4], [477, 4.4], [478, -1.0],
  [716, -1.0], [717, -1.0], [964, -1.0], [965, -19.0], [1228, -19.0], [1229, -19.0],
  [1491, -19.0], [1492, -19.0], [1645, -19.0], [1646, 25.5], [1814, 25.5], [1815, 25.5], [2054, 25.5],
];
// NELSON walks the long arrow in S6: x -3.0 -> -0.5 between f1002-1180 (slow
// walk, 1 m in ~6 s — the "doubling" distance is walked, not teleported).
const NELSON_WALK_X = (f: number): number => {
  if (f < 1002) return -3.0;
  if (f >= 1180) return -0.5;
  return -3.0 + 2.5 * smooth((f - 1002) / 178);
};
export const nelsonAt = (f: number): CharState => {
  const x = f >= 965 && f < 1229 ? NELSON_WALK_X(f) : lerpKeys(NELSON_X, f);
  const z = lerpKeys(NELSON_Z, f);
  // S6 walk is mid-shot (allowed: slow glide, not a jump) — but the Z jump
  // at the S5->S6 cut happens exactly at f965 (see NELSON_Z keys).
  return { x, y: 0, z, mode: f >= 116 && f < 292 ? "sit" : "stand" };
};
export const nelsonVisible = (f: number): boolean => !(f >= 717 && f < 965) && !(f >= 1229 && f < 1646) && f < 1815;
// AUDITOR: absent S1-S3 -> S4 seated at the desk -> S5 stage left pointing ->
// S6 stage right explaining -> S7 centre stage -> S8 front of the crowd ->
// S9 catching the coin -> S10 finale facing the camera.
const AUDITOR_X: [number, number][] = [
  [0, 0], [477, 0], [478, 0], [716, 0], [717, -3.0], [964, -3.0], [965, 1.55],
  [1228, 1.55], [1229, 0], [1491, 0], [1492, 0], [1645, 0], [1646, 0.8],
  [1814, 0.8], [1815, 0], [2054, 0],
];
const AUDITOR_Z: [number, number][] = [
  [0, 3.4], [477, 3.4], [478, 0.6], [716, 0.6], [717, -18.8], [964, -18.8], [965, -18.0],
  [1228, -18.0], [1229, -18.0], [1491, -18.0], [1492, 20.0], [1645, 20.0], [1646, 25.5],
  [1814, 25.5], [1815, 1.0], [2054, 1.0],
];
export const auditorAt = (f: number): CharState => ({
  x: lerpKeys(AUDITOR_X, f), y: 0, z: lerpKeys(AUDITOR_Z, f),
  mode: f >= 478 && f < 717 ? "sit" : "stand",
});
export const auditorVisible = (f: number): boolean => f >= 478;
// compat (world.ts/cast.ts import some earlier-video names)
export const leoAt = (f: number): CharState => nelsonAt(f);
export const alexAt = (f: number): CharState => auditorAt(f);
export const travelerAt = (f: number): CharState => nelsonAt(f);
export const novaAt = (_f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const novaVisible = (_f: number): boolean => false;
export const repAt = (_f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const copyAt = (f: number): CharState => auditorAt(f);
export const walkerAt = (_i: number, _f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const walkerPhase = (_i: number, _f: number): number => 0;
export const pattAt = (f: number): CharState => auditorAt(f);
export const pattPhase = (_f: number): number => 0;
export const hammerK = (_f: number): number => 0;
export const STRIKE_FRAMES: number[] = [];
export const SMITH_X = 0; export const SMITH_Z = 3.4;
export const ANVIL_X = -1.2; export const ANVIL_Z = -0.8;
// crowd member i (S8): rows z 22..29.2, x -4.5..4.5, grid 10 x 10 = 100 people.
// Tight 1.0 m / 0.8 m spacing so the whole crowd fits the narrow 9:16 frame.
export const CROWD_N = 100;
export const crowdAt_pos = (i: number): [number, number] => {
  const row = Math.floor(i / 10), col = i % 10;
  return [-3.825 + col * 0.85, 22 + row * 0.8];
};
export const crowdCard = (i: number): string => (i === 87 ? "50" : "37");

// ---------------- shots ----------------
export type Light = "day" | "golden" | "night" | "silver";
export type Crowd = "hook" | "office" | "threshold" | "audit" | "chart" | "arrows" | "realfake" | "crowd37" | "coin" | "finale";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 116, light: "day", crowd: "hook", tau: (t) => t },
  { id: 2, a: 116, b: 292, light: "day", crowd: "office", tau: (t) => t },
  { id: 3, a: 292, b: 478, light: "day", crowd: "threshold", tau: (t) => t },
  { id: 4, a: 478, b: 717, light: "day", crowd: "audit", tau: (t) => t },
  { id: 5, a: 717, b: 965, light: "day", crowd: "chart", tau: (t) => t },
  { id: 6, a: 965, b: 1229, light: "day", crowd: "arrows", tau: (t) => t },
  { id: 7, a: 1229, b: 1492, light: "day", crowd: "realfake", tau: (t) => t },
  { id: 8, a: 1492, b: 1646, light: "day", crowd: "crowd37", tau: (t) => t },
  { id: 9, a: 1646, b: 1815, light: "day", crowd: "coin", tau: (t) => t },
  { id: 10, a: 1815, b: TOTAL, light: "golden", crowd: "finale", tau: (t) => t },
];
/** HARD CUT semua (gaya referensi Ricks Clips): tanpa dissolve. */
export const XFADE: Record<number, number> = {};

export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
/** light is per-FRAME (changes only on cuts): day S1-S9 (the S5-S7 stage is
 *  bright blue via its backdrop wall, NOT a dark light), golden S10. */
export const lightAt = (f: number): Light => (f < 1815 ? "day" : "golden");
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

// ---------------- angle plan (camera3d — GAYA KAMERA BARU full aktif) ----------------
export const BEATS: Beat[] = [
  { id: 1, kind: "hook" },
  { id: 2, kind: "establishing" },
  { id: 3, kind: "aksi" },
  { id: 4, kind: "emosi" },
  { id: 5, kind: "establishing" },
  { id: 6, kind: "aksi" },
  { id: 7, kind: "klimaks" },
  { id: 8, kind: "establishing" },
  { id: 9, kind: "emosi" },
  { id: 10, kind: "penutup" },
];
export const ANGLE_PLAN_AUTO: AngleChoice[] = anglePlan(BEATS);
export const ANGLE_PLAN: { id: number; angle: string; move: string; note: string }[] = [
  { id: 1, angle: "low", move: "lowAngle", note: "hook — NELSON BIG (70%+) + check + red-circled 9 + money bags" },
  { id: 2, angle: "wide push-in", move: "pushIn3d (az -35)", note: "office — NELSON sits IN THE CHAIR at the desk, writes a check, envelope" },
  { id: 3, angle: "top-down", move: "highAngle", note: "threshold — red $100,000 line + 5 checks just below it" },
  { id: 4, angle: "eye-level desk", move: "pushIn3d (az 25)", note: "audit — AUDITOR + magnifier + 23 checks, 7/8/9 circled red" },
  { id: 5, angle: "frontal stage", move: "pushIn3d (az 0)", note: "Benford bar chart 1->9, AUDITOR points at bar 1" },
  { id: 6, angle: "low three-quarter", move: "pushIn3d (az -30)", note: "long arrow 1->2 DOUBLE vs short arrow 9->1 11%, NELSON walks the long one" },
  { id: 7, angle: "split-frontal", move: "pushIn3d (az 20)", note: "REAL vs FAKE charts + red fingerprint stamp on FAKE" },
  { id: 8, angle: "high angle wide", move: "highAngle", note: "crowd of 100 with 37 cards + one lonely 50" },
  { id: 9, angle: "macro", move: "pushIn3d", note: "spinning quarter + HHHHHH board, AUDITOR catches it" },
  { id: 10, angle: "slow push-in CU", move: "pushIn3d (eye-level)", note: "finale — AUDITOR faces the camera + geared brain + CTA voice, no UI" },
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

// S1 hook — LOW ANGLE CU on NELSON (0,1.0) + the check + red-circled 9.
// dist 3.6 m, fov 50 -> visible height ~3.35 m at the subject, NELSON
// (2.16 m) fills ~64% of frame height; money bags flank his legs at ±0.85 m.
const S1 = toCamFn(lowAngle([0, 0, 1.0], 2.4, 1.5, { azDeg: 0, lookY: 1.35, fov: 48, creep: 0.08 }), 0, 116);
// S2 — WIDE office push-in from the south-west (az -18): desk foreground,
// NELSON seated behind it facing the camera, chair back NORTH of him.
// v2 (root fix 6 Des 2026): elev 8° -> 16° + dist 6.5->5.2 / 5.2->4.4 + more
// frontal (az -35 -> -18) — the v1 camera was so low and far that the desk
// top edge cut across NELSON's chin (only his head cleared it) and the flat
// check on the desk was a foreshortened sliver. At 16° the desk top reads,
// head + shoulders + chest + reaching arm all clear the desk edge.
// v2b: fov 46 -> 50 + target x -0.2 so the typewriter (desk NW corner) stays
// in frame at the close end of the push-in.
const S2 = toCamFn(pushIn3d([-0.2, 0, 0.8], 5.2, 4.4, 5.87, { azDeg: -18, elevDeg: 16, lookY: 1.0, fov: 50 }), 116, 176);
// S3 — TOP-DOWN 70° on the desk: threshold line + 5 checks, NELSON at the side.
const S3 = toCamFn(highAngle([0, 0, 2.0], 4.5, 4.2, { azDeg: 0, lookY: 0, fov: 50, creep: 0.04 }), 292, 186);
// S4 — EYE-LEVEL desk push-in from the south-east (az 22): AUDITOR seated,
// 23 checks on the desk, NELSON small in the background (north).
// v2 (root fix 6 Des 2026): elev 6° -> 20° + dist 5.5->5.2 / 4.6->4.4 — the
// v1 camera was so low the desk edge cut across the AUDITOR's chin (only his
// head showed) and the flat checks read as blank white paper. At 20° the desk
// top reads, the checks show their print, and the magnifier can sit ON a check.
const S4 = toCamFn(pushIn3d([0, 0, 0.8], 5.2, 4.4, 7.97, { azDeg: 22, elevDeg: 20, lookY: 1.0, fov: 46 }), 478, 239);
// S5 — FRONTAL stage: the giant Benford chart at z=-22, AUDITOR at the left.
// Target shifted -0.3 so the AUDITOR (x -3.5) stays in the narrow frame;
// dist 12.5, fov 56 -> ~7.5 m visible width, chart (5.6 m) + AUDITOR fit.
const S5 = toCamFn(pushIn3d([-0.8, 0, -21.0], 11.5, 10.5, 8.27, { azDeg: 0, elevDeg: 4, lookY: 1.5, fov: 60 }), 717, 248);
// S6 — LOW THREE-QUARTER on the number line (az -20): long vs short arrow.
// v2 (root fix 6 Des 2026): dist 12->11.5 / 10.5->10.5 + elev 3° -> 14° +
// lookY 1.0 -> 1.5 + fov 62 — the v1 camera was so far and flat that the
// floor arrows were edge-on slivers (the short arrow invisible), the
// characters tiny, and the lower half of the frame empty grey floor. At 14°
// the floor reads and the arrows are big; lookY 1.5 puts the number line
// below the frame centre so the floor band shrinks to ~1/3. (v2 first try:
// dist 8.5 / fov 56 cut digit 1 + NELSON's walk start off the left edge —
// the 7 m line needs the wider coverage, so dist stays ~11.)
const S6 = toCamFn(pushIn3d([0, 0, -19], 11.5, 10.5, 8.8, { azDeg: -20, elevDeg: 14, lookY: 1.5, fov: 62 }), 965, 264);
// S7 — SPLIT-FRONTAL (az 20): REAL vs FAKE chart cards (4.9 m total) + stamp.
// Camera at z ~-10.2 (north of the office wall/desert plane).
const S7 = toCamFn(pushIn3d([0, 0, -20], 10.5, 9.0, 8.77, { azDeg: 20, elevDeg: 4, lookY: 1.4, fov: 52 }), 1229, 263);
// S8 — HIGH ANGLE WIDE on the street crowd (target crowd centre, z=25.5).
// Crowd spans 7.65 x 7.2 m; dist 16, height 8, fov 58 -> back row (nearest
// the camera) fits: half-width at 12.3 m is ~3.85 m, crowd half-width 3.83 m.
const S8 = toCamFn(highAngle([0, 0, 25.5], 16, 8.0, { azDeg: 0, lookY: 0, fov: 58, creep: 0.04 }), 1492, 154);
// S9 — MACRO on the spinning quarter (0, 2.3, 25.5), NELSON + AUDITOR flanking
// at ±1.5 m (dist 6.5, fov 44 -> ~3 m visible width, all three fit).
const S9 = toCamFn(pushIn3d([0, 1.2, 25.5], 6.5, 5.8, 5.63, { azDeg: 0, elevDeg: 2, lookY: 1.0, fov: 44 }), 1646, 169);
// S10 — FINALE slow push-in CU to AUDITOR's face (0, 3.4), golden light.
const S10 = toCamFn(pushIn3d([0, 0, 1.0], 3.4, 2.7, 7.97, { azDeg: 0, elevDeg: 3, lookY: 1.25, fov: 46 }), 1815, 239);

const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: S1 }],
  2: [{ f: 116, s: S2 }],
  3: [{ f: 292, s: S3 }],
  4: [{ f: 478, s: S4 }],
  5: [{ f: 717, s: S5 }],
  6: [{ f: 965, s: S6 }],
  7: [{ f: 1229, s: S7 }],
  8: [{ f: 1492, s: S8 }],
  9: [{ f: 1646, s: S9 }],
  10: [{ f: 1815, s: S10 }],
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
