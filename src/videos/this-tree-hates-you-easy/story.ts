// Timeline of Video 88 — "This Tree Hates You" (Ricks Clips #120, True Toon Tales).
// Our version of Ricks Clips "This Tree Hates You?"
// (https://www.youtube.com/watch?v=uRkLhDrKQeU, 2026-10-10, 1:09, Cerita).
// Beat + shot order + framing + pacing follow the original as closely as possible
// (verified from 3 independent summaries — see SCRIPT.md); the script is ORIGINAL
// words, NOT a copy of the original narration. Facts: Guinness 2011 manchineel =
// "most dangerous tree in the world"; milky sap blisters skin, blinds eyes,
// rain under the tree blisters; one bite of the little green apple burns mouth/
// throat; burning the wood makes blinding smoke; 451°F + "strip paint off a car"
// are the ORIGINAL video's claims, kept as story beats.
// Vertical 9:16, 720x1280, 30 fps, 1871 frames (62.37 s; voice Miles speed 155,
// 61.47 dtk, 265 kata heard, last word "day!" ends f1843; pace 4.28 kata/dtk).
// ONE tropical beach, hard cuts between shots. NO visual end card — CTA is VOICE
// ONLY over the closing scene (S10).
// Shots timed to words.json (~/cartoon-shorts-10/this-tree-hates-you/voice-en/).
// Camera grammar = REFERENSI Ricks Clips (mostly statis + slow push-in + HARD CUT)
// INSIDE the new 3D camera style (Kondo 6 Des 2026 ~04:03 WIB — FULL AKTIF):
// 3 layers per shot (foreground + midground + background), >=5 angles, no two
// consecutive shots from the same angle, helpers from ./camera3d.ts (vendored
// copy of src/assets/camera/camera3d.ts — the composition is self-contained).
//
// WORLD LAYOUT (metres, y=0 sand, camera looks north, -z):
// - Beach: sand x -60..60, z -40..30. Sea (turquoise) north of the shoreline
//   z=-14; waves break at z -14..-10.
// - Manchineel hero tree at (0,-2): grey-brown grooved trunk (r 0.45, h 5 m),
//   layered round canopy (r ~4 m, y 5-8.5 m), oval leaves, green apple fruits,
//   thick RED X painted on the trunk facing south (+z, toward the cameras).
// - 5+ palms: (-9,-6), (-14,2), (8,-8), (13,1), (-6,-12), (16,-6); bushes +
//   grass tufts at the edges; shells + starfish + rocks scattered on the sand.
// - Campfire at (2.6,1.6): stone ring + teepee wood + orange flames + smoke
//   (lit S7-S8, thin smoke S9, gone S10).
// - Tourists (2-3, far): S4 only, at (-8,6), (-6,8), (10,5).
// - LEO sits IN THE SAND at (-4.5,6.0) in S9-S10 (contact clear, no chair).
//
// 10 SHOT (10 narration segments = 10 shots, storyboard 1:1):
// S1 hook f0-158: LOW ANGLE CU — LEO BIG (70%+) reaching for a little green
//   apple on a low branch, manchineel + RED X behind him, sun + turquoise sea.
//   First subtitle word "You're" at f0.
// S2 f158-460: OTS — over LEO's shoulder to the RED X on the trunk + milky
//   white sap dripping from a bark crack; LEO points at the sign, wary.
// S3 f460-795: ORBIT (STORM NIGHT, silver light so the frame stays READABLE —
//   lesson from Video 87 v1 t=29-31, ~85% black void) — heavy rain, LEO
//   shelters under the tree, milky rain drips sap onto his arm, red blisters
//   rise; lightning flash (7 f) at f600.
// S4 f795-916: HIGH ANGLE WIDE (DAY) — whole beach: manchineel + LEO holding
//   a fruit + smelling it (aroma wisps) + sea + 5 palms + tourists far away.
// S5 f916-1111: MACRO/PUSH-IN on the fruit — LEO bites (bite mark appears),
//   his face turns RED (emotion = colour), hand at his throat.
// S6 f1111-1288: THREE-QUARTER — LEO grabs a big soft leaf, wipes (from
//   behind, tasteful), then HOPS in pain, new red blisters; leaf falls.
// S7 f1288-1456: LOW ANGLE (NIGHT) — campfire from manchineel wood, smoke
//   curls up into LEO's eyes, eyes red + watery, LEO coughs; firelight
//   carries the dark scene (not a black frame).
// S8 f1456-1524: CRANE UP (NIGHT) — punch 68 f: LEO's chest glows ORANGE
//   (lungs 451°F) + heat shimmer; smoke swirls.
// S9 f1524-1720: WIDE (DAY, golden) — LEO SITS IN THE SAND far from the tree,
//   red X visible small in the distance; rule: sand = safe. Blisters GONE
//   (healed in the sand — stage-it-as, recorded in SCRIPT.md).
// S10 f1720-1871: FINALE push-in to LEO's face — he faces the camera, asks
//   "would you sit under this tree?" + CTA VOICE over this scene (no UI),
//   plain fade out.
//
// ANGLE PLAN (camera3d anglePlan):
// S1 low (lowAngle) | S2 ots | S3 orbit (orbit3d) | S4 high (highAngle) |
// S5 push-in (pushIn3d az -25) | S6 three-quarter (pushIn3d az 40) |
// S7 low (lowAngle az -20) | S8 crane (craneUp) | S9 wide (pushIn3d far) |
// S10 push-in (pushIn3d eye-level). 7 distinct angles, no two consecutive
// the same (low repeats S1/S7 with different azimuth + 6 shots between).
//
// RIG CHECK: manchineel tree + red X — BISA (treeFx in build.ts + redXFx in
// cast.ts); sap dripping — BISA (sapFx); rain washing sap + blisters — BISA
// (rainFx + blisterFx); fruit bite + red face — BISA (biteFx + headTint);
// leaf wipe — BISA (leafFx, tasteful from behind); campfire + smoke to eyes
// — BISA (fireFx + smokeFx); lungs 451°F glow — BISA (lungsFx, number 451
// from the subtitle, NOT text in frame); sit in the sand — BISA (mode "sit"
// on sand + contact blob); CTA voice over closing scene — BISA (no end card).
import {
  lowAngle, highAngle, orbit3d, craneUp, ots, pushIn3d, toCamFn,
  anglePlan,
} from "./camera3d";
import type { Beat, AngleChoice } from "./camera3d";

export const FPS = 30;
export const TOTAL = 1871; // 62.37 s; voice ends f1843 ("day!"), 28 f tail for fade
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
export const TREE: [number, number] = [0, -2];        // manchineel hero tree
export const FIRE: [number, number] = [2.6, 1.6];     // campfire (S7-S8)
export const SAND_SIT: [number, number] = [-4.5, 6.0]; // LEO sits here S9-S10
export const LEO_HOME: [number, number] = [0.9, -0.6];
export const TOURISTS: [number, number][] = [[-3.5, -7], [3, -9], [5, -5]];
export const PALMS: [number, number][] = [[-9, -6], [-14, 2], [8, -8], [13, 1], [-6, -12], [16, -6]];

// ---------------- story beats (frames at 30 fps, from words.json) ----------------
export const HOOK_END = 158;   // seg 0 ends ("dead." f146-153)
export const WHAT = 0;         // "You're" — first word, f0
export const DEAD = 146;       // "dead."
export const POISON = 449;     // "poison."
export const STORM = 475;      // "storm" (15.84 s)
export const RAIN_W = 580;     // "Rain" (19.32 s)
export const BLISTERS = 694;   // "blisters" (23.14 s)
export const SWEET = 894;      // "sweet."
export const BITE = 916;       // "One" — the bite (30.52 s)
export const FIRE_MOUTH = 949; // "fire" (mouth on fire, 31.62 s)
export const GLASS = 1094;     // "glass."
export const LEAF = 1183;      // "leaf" (39.42 s)
export const DEATH = 1277;     // "death."
export const FIRE_BUILD = 1348;// "fire" (build a fire, 44.92 s)
export const SMOKE = 1389;     // "smoke" (46.30 s)
export const BLIND = 1439;     // "blind."
export const FOUR51 = 1481;    // "451" (49.38 s)
export const LUCKILY = 1525;   // "Luckily," (50.82 s)
export const SIT_W = 1573;     // "Sit" (52.42 s)
export const RESCUE = 1702;    // "rescue."
export const SO_W = 1720;      // "So" — finale starts
export const SUBSCRIBE = 1763; // "Subscribe," (58.78 s)
export const DAY_LAST = 1840;  // "day!" — last word
// compat aliases (cast.ts/world.ts import some earlier-video names)
export const YEAR156 = 0; export const NAME_LIVES = 0; export const TODAY = DAY_LAST;
export const CTA = SUBSCRIBE; export const MALUKU = 0; export const SPICE = 0; export const THOMAS = 0;
export const SANIRI_DAY = 0; export const NAME = 0; export const MORNING = 0;
export const WALL = 0; export const FALL_WORD = 0; export const RESIDENT = 0;
export const MARTHA = 0; export const DUTCH300 = 0;
export const HABIS = 0; export const WIPE = 0; export const IMAGINE = 0;
export const ONE_FORT = 0; export const THAT_IS = 0; export const ARREST = 0;
export const BETRAYED = 0; export const AGE34 = 0;

// ---------------- animated world state ----------------
/** lightning flash frames (S3 storm): f600, 7-frame envelope (like 87 slice flash). */
export const FLASHES: number[] = [600];
export const flashAt = (f: number): number => {
  for (const fl of FLASHES) {
    if (f >= fl && f < fl + 7) {
      if (f < fl + 2) return (f - fl) / 2;
      return 1 - (f - fl - 2) / 5;
    }
  }
  return 0;
};
export const flashU = flashAt;
export const fogAt = (_f: number): number => 0;
export const gateOpenAt = (_f: number): number => 0;
export const flagDropAt = (_f: number): number => 0;
export const emberAt = (_f: number): number => 0;
export const islandAt = (_i: number, _f: number): number => 0;
/** rain 0..1: heavy in S3 (f460-795), ramps in/out over 20 f. */
export const rainAt = (f: number): number => {
  if (f < 460 || f >= 795) return 0;
  if (f < 480) return smooth((f - 460) / 20);
  if (f >= 775) return 1 - smooth((f - 775) / 20);
  return 1;
};
/** milky sap drips 0..1: S2 (from "red" f363) + S3 (rain washes it down). */
export const sapAt = (f: number): number => {
  if (f < 363) return 0;
  if (f >= 795) return 0;
  if (f < 395) return smooth((f - 363) / 32);
  return 1;
};
/** blisters 0..1: rise from "blisters" f694 through S3, stay S4-S8, gone S9 (healed). */
export const blisterAt = (f: number): number => {
  if (f < 694) return 0;
  if (f >= 1524) return 0;
  if (f < 760) return smooth((f - 694) / 66);
  return 1;
};
/** face turns red 0..1: from the BITE f916 (mouth starts burning) through S6, fading S7-S8. */
export const faceRedAt = (f: number): number => {
  if (f < 916) return 0;
  if (f >= 1288) return f < 1456 ? 0.4 : 0;
  if (f < 967) return smooth((f - 916) / 51);
  return 1;
};
/** fruit is bitten 0..1: bite mark appears at the bite f916-930. */
export const biteAt = (f: number): number => {
  if (f < 916) return 0;
  if (f >= 930) return 1;
  return smooth((f - 916) / 14);
};
/** sweet aroma wisps 0..1: S4 while LEO smells the fruit (f795-916). */
export const aromaAt = (f: number): number => {
  if (f < 795 || f >= 916) return 0;
  if (f < 815) return smooth((f - 795) / 20);
  if (f >= 896) return 1 - smooth((f - 896) / 20);
  return 1;
};
/** campfire 0..1: lit S7-S8 (f1288-1524), thin smoke only S9 (0.15), gone S10. */
export const fireAt = (f: number): number => {
  if (f < 1288) return 0;
  if (f >= 1720) return 0;
  if (f < 1310) return smooth((f - 1288) / 22);
  if (f >= 1524) return 0.15;
  return 1;
};
/** smoke curling to LEO's eyes 0..1: S7-S8. */
export const smokeAt = (f: number): number => {
  if (f < 1348 || f >= 1524) return 0;
  if (f < 1380) return smooth((f - 1348) / 32);
  return 1;
};
/** eyes red + watery 0..1: from "smoke" f1389 through S8. */
export const eyeRedAt = (f: number): number => {
  if (f < 1389 || f >= 1524) return 0;
  if (f < 1420) return smooth((f - 1389) / 31);
  return 1;
};
/** lungs glow orange 0..1: S8 punch (f1456-1524), ramps with "451" f1481. */
export const lungsAt = (f: number): number => {
  if (f < 1456 || f >= 1524) return 0;
  if (f < 1490) return smooth((f - 1456) / 34);
  return 1;
};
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
export const BURST_FRAMES = [600];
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
// LEO: beside the tree S1-S2, under the canopy S3, holding fruit S4-S5,
// reaching a leaf S6, crouching at the fire S7-S8, sitting in the sand S9-S10.
// Jumps between positions are hidden by hard cuts at shot boundaries.
const LEO_X: [number, number][] = [
  [0, 0.9], [460, 0.9], [461, -0.9], [795, -0.9], [796, 1.6], [916, 1.6], [917, 0.9], [1111, 0.9], [1112, -1.3], [1288, -1.3], [1289, 1.5], [1524, 1.5], [1525, -4.5], [1871, -4.5],
];
const LEO_Z: [number, number][] = [
  [0, -1.0], [460, -1.0], [461, -1.4], [795, -1.4], [796, 0.8], [916, 0.8], [917, -0.6], [1111, -0.6], [1112, -0.8], [1288, -0.8], [1289, 1.9], [1524, 1.9], [1525, 6.0], [1871, 6.0],
];
export const leoAt = (f: number): CharState => ({
  x: lerpKeys(LEO_X, f), y: 0, z: lerpKeys(LEO_Z, f),
  mode: f >= 1524 ? "sit" : "stand",
});
export const leoVisible = (_f: number): boolean => true;
// compat (world.ts/cast.ts import some earlier-video names)
export const alexAt = (f: number): CharState => leoAt(f);
export const travelerAt = (f: number): CharState => leoAt(f);
export const novaAt = (_f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const novaVisible = (_f: number): boolean => false;
export const repAt = (_f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const copyAt = (f: number): CharState => leoAt(f);
export const walkerAt = (_i: number, _f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const walkerPhase = (_i: number, _f: number): number => 0;
export const pattAt = (f: number): CharState => leoAt(f);
export const pattPhase = (_f: number): number => 0;
export const hammerK = (_f: number): number => 0;
export const STRIKE_FRAMES: number[] = [];
export const SMITH_X = 0.9; export const SMITH_Z = -0.6;
export const ANVIL_X = -1.2; export const ANVIL_Z = -0.8;

// ---------------- shots ----------------
export type Light = "day" | "golden" | "night" | "silver";
export type Crowd = "hook" | "xmark" | "storm" | "morning" | "bite" | "leaf" | "fire" | "lungs" | "sand" | "finale";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 158, light: "day", crowd: "hook", tau: (t) => t },
  { id: 2, a: 158, b: 460, light: "day", crowd: "xmark", tau: (t) => t },
  { id: 3, a: 460, b: 795, light: "silver", crowd: "storm", tau: (t) => t },
  { id: 4, a: 795, b: 916, light: "day", crowd: "morning", tau: (t) => t },
  { id: 5, a: 916, b: 1111, light: "day", crowd: "bite", tau: (t) => t },
  { id: 6, a: 1111, b: 1288, light: "day", crowd: "leaf", tau: (t) => t },
  { id: 7, a: 1288, b: 1456, light: "night", crowd: "fire", tau: (t) => t },
  { id: 8, a: 1456, b: 1524, light: "night", crowd: "lungs", tau: (t) => t },
  { id: 9, a: 1524, b: 1720, light: "golden", crowd: "sand", tau: (t) => t },
  { id: 10, a: 1720, b: TOTAL, light: "golden", crowd: "finale", tau: (t) => t },
];
/** HARD CUT semua (gaya referensi Ricks Clips): tanpa dissolve. */
export const XFADE: Record<number, number> = {};

export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
/** light is per-FRAME (changes only on cuts): day S1-S2/S4-S6, silver S3
 *  (storm night kept READABLE — moonlit silver, not black), night S7-S8
 *  (firelight carries the scene), golden S9-S10. */
export const lightAt = (f: number): Light => (f < 460 ? "day" : f < 795 ? "silver" : f < 1288 ? "day" : f < 1524 ? "night" : "golden");
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

// ---------------- angle plan (camera3d — GAYA KAMERA BARU full aktif) ----------------
export const BEATS: Beat[] = [
  { id: 1, kind: "hook" },
  { id: 2, kind: "emosi" },
  { id: 3, kind: "aksi" },
  { id: 4, kind: "establishing" },
  { id: 5, kind: "emosi" },
  { id: 6, kind: "aksi" },
  { id: 7, kind: "emosi" },
  { id: 8, kind: "klimaks" },
  { id: 9, kind: "establishing" },
  { id: 10, kind: "penutup" },
];
export const ANGLE_PLAN_AUTO: AngleChoice[] = anglePlan(BEATS);
export const ANGLE_PLAN: { id: number; angle: string; move: string; note: string }[] = [
  { id: 1, angle: "low", move: "lowAngle", note: "hook — LEO BIG (70%+) reaching for the green apple + red X behind him" },
  { id: 2, angle: "ots", move: "ots", note: "emotion — over LEO's shoulder to the red X + milky sap" },
  { id: 3, angle: "orbit", move: "orbit3d", note: "storm — orbit around the tree + LEO sheltering under it, rain + sap + blisters" },
  { id: 4, angle: "high", move: "highAngle", note: "establishing — whole beach + sea + palms + tourists, LEO smells the fruit" },
  { id: 5, angle: "push-in", move: "pushIn3d (az -25)", note: "macro — the bite + face turning red" },
  { id: 6, angle: "three-quarter", move: "pushIn3d (az 40)", note: "leaf — LEO grabs the leaf, wipes, hops in pain" },
  { id: 7, angle: "low", move: "lowAngle (az -20)", note: "fire night — campfire + smoke into LEO's eyes (az differs from S1)" },
  { id: 8, angle: "crane", move: "craneUp", note: "punch 68 f — chest glowing orange (451°F)" },
  { id: 9, angle: "wide", move: "pushIn3d (dist far)", note: "rule — LEO sits in the sand far from the tree, golden hour" },
  { id: 10, angle: "push-in", move: "pushIn3d (eye-level)", note: "finale — eye contact + CTA voice, no UI" },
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

// S1 hook — LOW ANGLE CU on LEO + the apple + red X (target between LEO
// (0.9,-1.0) and the low branch, lens 0.9 m up, dist 3.3 m, fov 50, look
// 1.4 m = LEO's chest): LEO fills ~70%+ of frame height head-to-toe, the
// green apple on the low branch at his hand, the red X on the trunk behind.
const S1 = toCamFn(lowAngle([0.75, 0.5, -1.5], 3.3, 0.9, { azDeg: 0, lookY: 0.7, fov: 50, creep: 0.05 }), 0, 158);
// S2 — OTS: over LEO's right shoulder (LEO at 0.9,-0.6) to the trunk + red X.
const S2 = toCamFn(ots([0.5, 0, -2], "right", { shoulderPos: [0.9, 1.6, -0.6], behind: 1.0, eyeH: 1.7, lookY: 1.2, fov: 46, creep: 0.04 }), 158, 302);
// S3 — ORBIT 60° around the tree (storm: rain + sap + blisters from all sides).
const S3 = toCamFn(orbit3d([0, 1.2, -2], 5.0, 1.9, 60, 11.17, { startAzDeg: 35, lookY: 0.4, fov: 50 }), 460, 335);
// S4 — HIGH ANGLE WIDE: whole beach, tree + LEO + sea + palms + tourists.
const S4 = toCamFn(highAngle([0, 1.0, -2], 10, 4.0, { azDeg: 0, lookY: 0.5, fov: 55, creep: 0.05 }), 795, 121);
// S5 — MACRO push-in on LEO's face + the fruit in his hand (the bite).
const S5 = toCamFn(pushIn3d([0.9, 1.2, -0.6], 4.2, 3.0, 6.5, { azDeg: -25, elevDeg: 0, lookY: 0, fov: 42 }), 916, 195);
// S6 — THREE-QUARTER push-in (az 40) on LEO reaching the leaf.
const S6 = toCamFn(pushIn3d([-1.3, 1.0, -0.8], 4.5, 3.8, 5.9, { azDeg: 40, elevDeg: 2, lookY: 0, fov: 46 }), 1111, 177);
// S7 — LOW ANGLE (az -20, differs from S1) on the campfire + LEO crouching.
const S7 = toCamFn(lowAngle([2.0, 0.8, 1.7], 4.5, 0.8, { azDeg: -20, lookY: 0.8, fov: 48, creep: 0.04 }), 1288, 168);
// S8 — CRANE UP punch: LEO's chest glowing orange (451°F).
const S8 = toCamFn(craneUp([1.9, 1.0, 1.8], 1.8, 3.0, 2.27, { dist: 4.5, azDeg: -15, lookY: 1.0, fov: 50 }), 1456, 68);
// S9 — WIDE golden: LEO sitting in the sand far from the tree.
const S9 = toCamFn(pushIn3d([-4.5, 0.9, 6.0], 9, 7.5, 6.53, { azDeg: 0, elevDeg: 3, lookY: 0, fov: 50 }), 1524, 196);
// S10 — FINALE slow push-in to LEO's face (eye contact, golden light).
const S10 = toCamFn(pushIn3d([-4.5, 0.9, 6.0], 3.4, 2.8, 5.03, { azDeg: 0, elevDeg: 1, lookY: 0.15, fov: 46 }), 1720, 151);

const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: S1 }],
  2: [{ f: 158, s: S2 }],
  3: [{ f: 460, s: S3 }],
  4: [{ f: 795, s: S4 }],
  5: [{ f: 916, s: S5 }],
  6: [{ f: 1111, s: S6 }],
  7: [{ f: 1288, s: S7 }],
  8: [{ f: 1456, s: S8 }],
  9: [{ f: 1524, s: S9 }],
  10: [{ f: 1720, s: S10 }],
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
