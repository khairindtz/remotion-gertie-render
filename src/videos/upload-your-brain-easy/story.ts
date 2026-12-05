// Timeline of Video 87 — "Would You Upload Your Brain?" (Ricks Clips #119, True Toon Tales).
// Our version of Ricks Clips "Would You Upload Your Brain?"
// (https://www.youtube.com/watch?v=eSRnuL-fVSE, 2026-10-08, 0:57, 3.9M views).
// Beat + shot order + framing + pacing follow the original as closely as possible
// (verified from 3 independent summaries — see SCRIPT.md); the script is ORIGINAL
// words, NOT a copy of the original narration. Facts in it: 86B neurons; neurons
// die within minutes without oxygen; C. elegans 302 neurons (1986); fruit fly
// 139,255 neurons, FlyWire Nature Oct 2024 + Eon Systems 2024 embodied emulation;
// destructive slicing is the WBE roadmap method (Sandberg & Bostrom 2008);
// EVERMORE is FICTIONAL (from the original); no human brain has ever been uploaded.
// Vertical 9:16, 720x1280, 30 fps, 1890 frames (63.00 s; voice Miles speed 155,
// 62.31 dtk, 266 kata heard, last word "day." ends f1863; pace 4.28 kata/dtk).
// ONE futuristic lab, hard cuts between shots. NO visual end card (Kondo 6 Des
// 2026 ~03:59 WIB) — CTA is VOICE ONLY over the closing scene (S11).
// Shots timed to words.json (~/cartoon-shorts-10/upload-your-brain/voice-en/).
// Camera grammar = REFERENSI Ricks Clips (mostly statis + slow push-in + HARD CUT)
// INSIDE the new 3D camera style (Kondo 6 Des 2026 ~04:03 WIB — FULL AKTIF):
// 3 layers per shot (foreground + midground + background), >=5 angles, no two
// consecutive shots from the same angle, helpers from ./camera3d.ts (vendored
// copy of src/assets/camera/camera3d.ts — the composition is self-contained).
//
// WORLD LAYOUT (metres, y=0 floor, camera looks north, -z):
// - Lab room: x -14..14, z -12..10. Back wall z=-12 with a big window (x -6..6)
//   onto a garden (grass tufts, trees, houses, rocks — HARUS BANYAK, visible
//   through the window as the background layer).
// - Lab bench (steel table, top y=0.9) at (0, 0, -2); brain jar on it.
// - Oxygen machine at (-2.4, 0, -2.6); tubes jar <-> machine.
// - Big screen at (4.5, 2.2, -6.5) facing south; server racks x 7..11, z -8.5.
// - Upload chair at (-4.5, 0, 1.0), facing south (+z, toward the camera).
// - Operating table at (4.5, 0, 2.0), length along x.
// - EVERMORE board easel at (-6, 0, -6.5), facing south.
// - Slicer machine on the bench at (1.9, 0.9, -2.2).
// - Shelves with jars on the west wall; plant pots as foreground props.
//
// 11 SHOT (11 narration segments = 11 shots, storyboard 1:1):
// S1 hook f0-88: LOW ANGLE CU — ALEX SHOCKED, BIG (60-70%+ of frame, face +
//   emotion readable in 1 s) beside the glowing pink brain in the glass jar,
//   bubbles rising. v2 REBUILD (Kondo 6 Des ~04:44 WIB): v1 had NO character
//   in the first 3 s (jar only) — HOOK FAILED. Now ALEX stands at (0.7,-1.1)
//   facing the camera, shocked, jar over his left shoulder; first subtitle
//   word "What" at f0. ALEX enters S2 at his home (0.9,-0.6) — the jump is
//   hidden by the hard cut at f88.
// S2 f88-228: OTS — DR. NOVA (over ALEX's shoulder) points at the jar; neurons
//   dim one by one (red dots fading); ALEX pales.
// S3 f228-395: ORBIT 60° — oxygen machine pumps (fast bubbles, green lamp),
//   brain lights up bright, memory icons float up (cake, family, bike).
//   lookY 0.3 (v2): the low orbit no longer sees sky over the 6 m wall.
// S4 f395-664: HIGH ANGLE WIDE — whole lab: jar -> cables -> big screen, the
//   connection pattern flows from brain to screen; 6 scientists watch.
//   v2: target z -3 / lookY 0.5 — less empty foreground floor in frame.
// S5 f664-989: THREE-QUARTER MACRO on the big screen — CUTAWAY digital fly:
//   the fly walks in a virtual world looking for food; "139,000 neurons".
//   v2 REBUILD (Kondo 6 Des ~04:44 WIB): v1 was ~85% black void for >=2 s —
//   the fly card now carries its own BRIGHT virtual world (sky + sun +
//   clouds + green ground) and a BIG tan fly with huge red eyes (ref:
//   fruit-fly.webp), card 3.0 x 2.0 m covering most of the screen.
// S6 f989-1213: STEEP HIGH ANGLE (v2 OVERRIDE of top-down — true top-down put
//   the lens ABOVE the ceiling beams at y 7.0 (giant brown band in frame),
//   squashed the billboarded characters flat and cut "100% FATAL" off the
//   right edge; v1 f1050 BROKEN) — lens 4.4 m, 38 deg down, below the beams:
//   slicer + jar + thin slice readable, red "100% FATAL" warning in frame;
//   ALEX covers his mouth.
// S7 f1213-1341: PUSH-IN — REP EVERMORE points at the "EVERMORE — LIVE FOREVER"
//   board; queue of 8 people signing up, raising hands.
// S8 f1341-1470: CRANE DOWN — ALEX SITS in the UPLOAD CHAIR (chair + backrest
//   visible, contact clear), scanner helmet lowers onto his head; nervous.
//   v2: chair is LIGHT GREY-BLUE vinyl (dental-chair.png ref) so ALEX's teal
//   jacket no longer blends into it; helmet rests ON the head (ring at 1.45 m).
// S9 f1470-1700: CRANE UP KLIMAKS — operating table (ALEX's body under a sheet,
//   still) + big screen: the digital copy WAKES UP, smiles, "It's me!"
//   v2: NOVA stands EAST of the table (5.4, 0.6) — v1 had her cut at the
//   bottom-left edge; the (3.2, 4.2) plant pot that blocked her is moved to
//   (6.0, 4.8); sheet body reshaped (head + chest + hip mounds, reads as a
//   body, not a slug); night lamps shrunk + the bench lamp moved off-axis
//   (v1 lamp read as a moon).
// S10 f1700-1753: WIDE punch — screen copy insists ("I remember my birthday...
//   my bike!") vs the still body; DR. NOVA looks back and forth, shock.
//   53 f punch cut (deliberate — Ricks-style deadpan beat, same set as S9).
//   v2: camera pulled back (dist 10.5, fov 50) + look lowered (1.6) — v1 cut
//   the table/sheet body at the bottom edge and cut NOVA at the left edge.
// S11 f1753-1890: FINALE push-in to ALEX's face — he faces the camera, asks
//   "would you still sign up?" + CTA VOICE over this scene (no UI), fade out.
//   v2: look lowered to his chest (1.3) + dist 3.4 -> 2.8 — v1 aimed at y 2.3
//   (above his head) so he read only ~30% with his legs cut; now 60-70%+.
//
// ANGLE PLAN (camera3d anglePlan + 2 documented overrides — see SHOT_SPEC.md):
// S1 low (lowAngle) | S2 ots | S3 orbit (override: subject is static — tracking
// needs a moving subject) | S4 high (highAngle) | S5 three-quarter macro
// (pushIn3d az -25) | S6 top-down | S7 push-in | S8 crane-down | S9 crane-up |
// S10 wide | S11 push-in (override: finale needs eye-level eye contact, not
// worms-eye). 9 distinct angles, no two consecutive the same.
//
// RIG CHECK: brain jar + bubbles — BISA (jarFx); neurons dimming — BISA
// (neuronFx); oxygen pump + brain lighting up — BISA (oxygenFx + brainGlow);
// memory icons — BISA (memoryFx); flow brain -> screen — BISA (flowFx);
// digital fly walking — BISA (flyFx on the screen card); slicer — BISA
// (sliceFx); EVERMORE board — BISA (boardFx, intentional text, recorded in
// shot-spec); queue signing up — BISA; sitting in upload chair — BISA
// (mode "sit" + 3D chair, contact verified at f1400); copy wakes on screen —
// BISA (copyFx); body under sheet — BISA (stage-it-as: sheet-covered shape,
// NOT a lying character card — rig cannot lie a character down; recorded in
// the evidence ledger); CTA voice over closing scene — BISA (no end card UI).
import {
  lowAngle, highAngle, orbit3d, craneUp, craneDown, ots, pushIn3d, toCamFn,
  anglePlan,
} from "./camera3d";
import type { Beat, AngleChoice } from "./camera3d";

export const FPS = 30;
export const TOTAL = 1890; // 63.00 s; voice ends f1863 ("day."), 27 f tail for fade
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
export const BENCH: [number, number] = [0, -2];       // lab bench centre
export const JAR: [number, number] = [0, -2];         // brain jar (on the bench)
export const OXYGEN: [number, number] = [-2.4, -2.6]; // oxygen machine
export const SCREEN: [number, number] = [4.5, -6.5];  // big screen (on the north wall)
export const CHAIR: [number, number] = [-4.5, 1.0];   // upload chair
export const OPTABLE: [number, number] = [4.5, 2.0];  // operating table
export const BOARD: [number, number] = [-6, -6.5];    // EVERMORE board easel
export const SLICER: [number, number] = [1.9, -2.2];  // slicer machine (on the bench)
export const ALEX_HOME: [number, number] = [0.9, -0.6];
export const NOVA_HOME: [number, number] = [-1.2, -0.8];
// queue signing up (S7): line facing north toward the board
// v2: back-row member (-5.5,-3.4) moved to (-3.2,-3.4) EAST of the board —
// v1 his head projected onto "SIGN UP TODAY"; (-3.0,-4.2) -> (-3.5,-4.2)
// (was cut at the frame's right edge in S7).
export const QUEUE_8: [number, number][] = [
  [-9.0, -4.6], [-8.0, -4.2], [-7.0, -4.6], [-5.0, -4.2],
  [-4.0, -4.6], [-3.5, -4.2], [-8.8, -3.4], [-3.2, -3.4],
];
// lab scientists watching (S4): ring around the bench/screen axis
export const LAB_6: [number, number][] = [
  [-3.4, 0.6], [3.4, 0.6], [-2.6, 2.2], [2.8, 2.0], [-4.6, -0.6], [5.6, -0.4],
];
export const LAB_2: [number, number][] = [[-3.2, 1.2], [3.2, 1.0]];
// v2.1: scientists for S9-S10 ONLY — the S9/S10 cameras look at the table
// (4.5, 2.0) from the south, so LAB_2's (-3.2, 1.2) is 62 deg off-axis
// (invisible) and (3.2, 1.0) sits at the frame's left edge, half cut off
// (f1550). LAB_9 flanks the table inside the S9/S10 frames.
export const LAB_9: [number, number][] = [[4.0, 0.5], [6.0, 0.5]];

// ---------------- story beats (frames at 30 fps, from words.json) ----------------
export const HOOK_END = 88;    // seg 0 ends ("jar." f77-82)
export const WHAT = 0;         // "What" — first word, f0
export const JAR_W = 77;       // "jar."
export const SECONDS = 109;    // "seconds."
export const MINUTE = 220;     // "minute."
export const OXYGEN_W = 254;   // "oxygen,"
export const FIRING = 290;     // "firing."
export const THINK = 316;      // "think."
export const COPY_W = 484;     // "COPY"
export const COMPUTER = 574;   // "computer,"
export const FOREVER = 598;    // "forever."
export const CABLE = 653;      // "cable."
export const WORM = 722;       // "worm's" (~f722)
export const FLY = 814;        // "fly,"
export const REAL = 981;       // "real."
export const CATCH = 1007;     // "catch."
export const HAIR = 1087;      // "hair,"
export const FATAL = 1202;     // "fatal."
export const EVERMORE = 1230;  // "EVERMORE,"
export const SIGNING = 1327;   // "signing"
export const LUCKILY = 1344;   // "Luckily,"
export const UNLUCKILY = 1420; // "Unluckily,"
export const BIRTHDAY = 1560;  // "birthday,"
export const BIKE = 1600;      // "bike."
export const DEAD = 1693;      // "dead."
export const LIVES = 1709;     // "lives"
export const TELL = 1756;      // "tell"
export const SIGN = 1778;      // "sign"
export const SUBSCRIBE = 1796; // "Subscribe,"
export const DAY_LAST = 1863;  // "day." — last word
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
export const FLASHES: number[] = [];
export const flashAt = (_f: number): number => 0;
export const fogAt = (_f: number): number => 0;
export const gateOpenAt = (_f: number): number => 0;
export const flagDropAt = (_f: number): number => 0;
export const emberAt = (_f: number): number => 0;
export const islandAt = (_i: number, _f: number): number => 0;
export const rainAt = (_f: number): number => 0;
/** neurons dimming 0..1: red dots on the brain fade out f88-220 ("die every minute"). */
export const neuronFadeAt = (f: number): number => {
  if (f < 88) return 0;
  if (f >= 220) return 1;
  return smooth((f - 88) / 132);
};
/** oxygen pump 0..1: bubbles + green lamp, ramps in f228-260, full until f392. */
export const oxygenAt = (f: number): number => {
  if (f < 228) return 0;
  if (f >= 392) return 0;
  if (f < 260) return smooth((f - 228) / 32);
  return 1;
};
/** brain glow 0..1: the brain lights up as it "wakes" f260-392. */
export const brainGlowAt = (f: number): number => {
  if (f < 260) return 0;
  if (f >= 392) return 1;
  return smooth((f - 260) / 132);
};
/** memory icons rise 0..1: birthday cake / family / bike float up f300-392. */
export const memoryAt = (f: number): number => {
  if (f < 300) return 0;
  if (f >= 392) return 1;
  return smooth((f - 300) / 92);
};
/** pattern flow 0..1: connections stream brain -> screen f395-661 ("COPY it... computer"). */
export const flowAt = (f: number): number => {
  if (f < 395) return 0;
  if (f >= 661) return 1;
  return smooth((f - 395) / 266);
};
/** slicer blade 0..1: blade descends and slices f1007-1120 ("catch" -> "hair"). */
export const sliceAt = (f: number): number => {
  if (f < 1007) return 0;
  if (f >= 1120) return 1;
  return smooth((f - 1007) / 113);
};
/** slice spark burst frames (blade contact): f1087 ("hair,"). */
export const BURST_FRAMES = [1087];
export const flashU = (f: number): number => {
  if (f < 1087 || f >= 1103) return 0;
  if (f < 1092) return (f - 1087) / 5;
  return 1 - (f - 1092) / 11;
};
/** scanner helmet 0..1: lowers onto ALEX's head f1380-1440 (S8). */
export const helmetAt = (f: number): number => {
  if (f < 1380) return 0;
  if (f >= 1440) return 1;
  return smooth((f - 1380) / 60);
};
/** digital copy wakes 0..1: eyes open + smile on the screen f1470-1560. */
export const copyWakeAt = (f: number): number => {
  if (f < 1470) return 0;
  if (f >= 1560) return 1;
  return smooth((f - 1470) / 90);
};
/** scan/compat stubs (no pod in this video) */
export const scanAt = (_f: number): number => 0;
export const scanOn = (_f: number): boolean => false;
export const vanishAt = (_f: number): number => 0;
export const matU = (_f: number): number => -1;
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
// ALEX: at the jar S1-S7, in the UPLOAD CHAIR S8 (sit), body under sheet S9-S10
// (not a card — the sheet shape in build.ts), facing camera S11.
// v2: S1 he stands BESIDE the jar at (0.7,-1.1) facing the camera, shocked
// (the hook — v1 had him at (0.9,-0.6), 26 deg off the S1 axis, out of
// frame); the jump to (0.9,-0.6) at f89 is hidden by the hard cut at f88.
// (0.7, not 0.85: at 0.85 his head's right edge sat 12 px past the strict
// frame margin at f1/f44.)
const ALEX_X: [number, number][] = [
  [0, 0.7], [88, 0.7], [89, 0.9], [1213, 0.9], [1214, -4.5], [1470, -4.5], [1471, 0.9], [1890, 0.9],
];
const ALEX_Z: [number, number][] = [
  [0, -1.1], [88, -1.1], [89, -0.6], [1213, -0.6], [1214, 1.0], [1470, 1.0], [1471, -0.6], [1890, -0.6],
];
export const alexAt = (f: number): CharState => ({
  x: lerpKeys(ALEX_X, f), y: 0, z: lerpKeys(ALEX_Z, f),
  mode: f >= 1341 && f < 1470 ? "sit" : "stand",
});
// DR. NOVA: at the jar S1-S6, gone S7-S8, beside the operating table S9-S10
// (v2: 5.4, 0.6 — EAST of the table, near the S9/S10 view axis; v1 had her
// at 3.4, -0.5, cut at the frame edge in both shots), gone S11.
const NOVA_X: [number, number][] = [
  [0, -1.2], [1213, -1.2], [1214, -1.2], [1470, 5.4], [1753, 5.4], [1890, 5.4],
];
const NOVA_Z: [number, number][] = [
  [0, -0.8], [1213, -0.8], [1214, -0.8], [1470, 0.6], [1753, 0.6], [1890, 0.6],
];
export const novaAt = (f: number): CharState => ({
  x: lerpKeys(NOVA_X, f), y: 0, z: lerpKeys(NOVA_Z, f), mode: "stand",
});
export const novaVisible = (f: number): boolean =>
  (f < 1213) || (f >= 1470 && f < 1753);
// REP EVERMORE: only S7, beside the board (1.1 m from the board centre —
// at 1.8 m he sat half out of the frame's right edge, strict f1250).
export const repAt = (_f: number): CharState => ({ x: -4.9, y: 0, z: -6.2, mode: "stand" });
// compat (world.ts/cast.ts import some earlier-video names)
export const travelerAt = (f: number): CharState => alexAt(f);
export const copyAt = (f: number): CharState => novaAt(f);
export const walkerAt = (_i: number, _f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const walkerPhase = (_i: number, _f: number): number => 0;
export const pattAt = (f: number): CharState => alexAt(f);
export const pattPhase = (_f: number): number => 0;
export const hammerK = (_f: number): number => 0;
export const STRIKE_FRAMES: number[] = [];
export const SMITH_X = 0.9; export const SMITH_Z = -0.6;
export const ANVIL_X = -1.2; export const ANVIL_Z = -0.8;

// ---------------- shots ----------------
export type Light = "day" | "golden" | "night" | "silver";
export type Crowd = "hook" | "neuron" | "oxygen" | "upload" | "fly" | "slice" | "evermore" | "chair" | "twist" | "punch" | "finale";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 88, light: "day", crowd: "hook", tau: (t) => t },
  { id: 2, a: 88, b: 228, light: "day", crowd: "neuron", tau: (t) => t },
  { id: 3, a: 228, b: 395, light: "day", crowd: "oxygen", tau: (t) => t },
  { id: 4, a: 395, b: 664, light: "day", crowd: "upload", tau: (t) => t },
  { id: 5, a: 664, b: 989, light: "day", crowd: "fly", tau: (t) => t },
  { id: 6, a: 989, b: 1213, light: "day", crowd: "slice", tau: (t) => t },
  { id: 7, a: 1213, b: 1341, light: "day", crowd: "evermore", tau: (t) => t },
  { id: 8, a: 1341, b: 1470, light: "day", crowd: "chair", tau: (t) => t },
  { id: 9, a: 1470, b: 1700, light: "night", crowd: "twist", tau: (t) => t },
  { id: 10, a: 1700, b: 1753, light: "night", crowd: "punch", tau: (t) => t },
  { id: 11, a: 1753, b: TOTAL, light: "golden", crowd: "finale", tau: (t) => t },
];
/** HARD CUT semua (gaya referensi Ricks Clips): tanpa dissolve. */
export const XFADE: Record<number, number> = {};

export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
/** light is per-FRAME (changes only on cuts): day S1-S8, night S9-S10 (twist),
 *  golden S11 (finale). */
export const lightAt = (f: number): Light => (f < 1470 ? "day" : f < 1753 ? "night" : "golden");
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

// ---------------- angle plan (camera3d — GAYA KAMERA BARU full aktif) ----------------
export const BEATS: Beat[] = [
  { id: 1, kind: "hook" },
  { id: 2, kind: "emosi" },
  { id: 3, kind: "aksi" },
  { id: 4, kind: "establishing" },
  { id: 5, kind: "emosi" },
  { id: 6, kind: "klimaks" },
  { id: 7, kind: "emosi" },
  { id: 8, kind: "aksi" },
  { id: 9, kind: "klimaks" },
  { id: 10, kind: "emosi" },
  { id: 11, kind: "penutup" },
];
/** anglePlan() output (mechanical) — 2 overrides in ANGLE_PLAN (final):
 *  S3 side-tracking -> orbit (subject is static; tracking needs a moving subject;
 *  orbit shows the waking brain from all sides) and S11 worms-eye -> push-in
 *  (finale needs eye-level eye contact with the viewer). */
export const ANGLE_PLAN_AUTO: AngleChoice[] = anglePlan(BEATS);
export const ANGLE_PLAN: { id: number; angle: string; move: string; note: string }[] = [
  { id: 1, angle: "low", move: "lowAngle", note: "hook v2 — ALEX shocked BIG (60-70%+) + brain jar beside him; the impossible moment WITH the character reacting" },
  { id: 2, angle: "ots", move: "ots", note: "emotion — over ALEX's shoulder to NOVA + jar" },
  { id: 3, angle: "orbit", move: "orbit3d", note: "OVERRIDE of side-tracking — waking brain, energy rising" },
  { id: 4, angle: "high", move: "highAngle", note: "establishing — whole lab + flow to the screen" },
  { id: 5, angle: "three-quarter", move: "pushIn3d (az -25)", note: "macro on the screen — the digital fly in its BRIGHT virtual world" },
  { id: 6, angle: "high", move: "highAngle (lens 4.4 m, 38 deg down)", note: "OVERRIDE of top-down (v2) — true top-down put the lens above the beams + squashed billboarded characters; steep high keeps slicer + ALEX readable" },
  { id: 7, angle: "push-in", move: "pushIn3d", note: "tension rising — REP + EVERMORE board + queue" },
  { id: 8, angle: "crane", move: "craneDown", note: "arrival — descending into the upload chair" },
  { id: 9, angle: "crane", move: "craneUp", note: "climax — rising over table + waking copy" },
  { id: 10, angle: "wide", move: "pushIn3d (dist far, fov 50)", note: "punch — body AND screen in one frame" },
  { id: 11, angle: "push-in", move: "pushIn3d", note: "OVERRIDE of worms-eye — eye contact with the viewer" },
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

// S1 hook v2 — LOW ANGLE CU on ALEX + the jar (target between them, lens
// 0.9 m up, dist 3.3 m, fov 50, look 1.4 m = ALEX's chest): ALEX fills ~75%
// of frame height head-to-toe (60-70%+ gate), jar 47% of frame width over
// his left shoulder — the impossible moment WITH the character reacting,
// readable in 1 s. v1 aimed at the jar alone (dist 1.9, fov 55) with ALEX
// 26 deg off-axis — NO character in the first 3 s, HOOK FAILED.
const S1 = toCamFn(lowAngle([0.35, 0.5, -1.5], 3.3, 0.9, { azDeg: 0, lookY: 0.9, fov: 50, creep: 0.05 }), 0, 88);
// S2 — OTS: over ALEX's right shoulder (shoulder = ALEX at 0.9,-0.6) to NOVA + jar.
// Target y=0 (ground) so eyeH 1.7 puts the lens at 1.7 m — low enough that
// ALEX's shoulder enters the frame edge (OTS grammar); target y=1.2 would
// lift the lens to 2.9 m and lose the shoulder entirely (strict f100).
const S2 = toCamFn(ots([-1.2, 0, -0.8], "right", { shoulderPos: [0.9, 1.6, -0.6], behind: 1.2, eyeH: 1.7, lookY: 1.2, fov: 46, creep: 0.04 }), 88, 140);
// S3 — ORBIT 60° around the jar (energy rising as the brain wakes).
// lookY 0.3 (v2): the low orbit's top ray stays below the 6 m wall top, so
// no sky shows above the wall (v1 f300 read as outdoors).
const S3 = toCamFn(orbit3d([0, 1.2, -2], 4.2, 1.9, 60, 5.57, { startAzDeg: 20, lookY: 0.3, fov: 50 }), 228, 167);
// S4 — HIGH ANGLE WIDE: whole lab, jar -> screen flow.
// v2: target z -3 / lookY 0.5 / height 3.2 — the frame's bottom edge lands
// at z ~1.9, so the empty south floor (v1 f500: bottom half blank) is out.
const S4 = toCamFn(highAngle([0, 1.0, -3], 9, 3.2, { azDeg: 0, lookY: 0.5, fov: 55, creep: 0.05 }), 395, 269);
// S5 — THREE-QUARTER MACRO push-in on the big screen (the digital fly).
const S5 = toCamFn(pushIn3d([4.5, 2.2, -6.5], 4.2, 3.3, 10.83, { azDeg: -25, elevDeg: 0, lookY: 0, fov: 42 }), 664, 325);
// S6 v2 — STEEP HIGH ANGLE over the bench (slicer + jar + thin slice).
// highAngle(target, dist 3.4, height 4.4): lens BELOW the ceiling beams
// (5.5-5.8), 38 deg down — v1 used height 7.0 (ABOVE the beams: a giant
// brown band filled the frame) at 64 deg down (billboarded characters
// squashed flat, "100% FATAL" cut off the right edge). Target between ALEX
// (0.9,-0.6) and the slicer (1.9,-2.2) so both stay in frame.
const S6 = toCamFn(highAngle([1.4, 1.0, -1.6], 3.4, 4.4, { azDeg: 10, lookY: 0.7, fov: 48, creep: 0.04 }), 989, 224);
// S7 — PUSH-IN toward REP + EVERMORE board + queue.
const S7 = toCamFn(pushIn3d([-6, 1.4, -6.5], 7.5, 6.4, 4.27, { azDeg: -12, elevDeg: 4, lookY: 1.0, fov: 46 }), 1213, 128);
// S8 — CRANE DOWN into the upload chair (arrival).
const S8 = toCamFn(craneDown([-4.5, 1.0, 1.0], 4.5, 1.7, 4.3, { dist: 4.5, azDeg: 10, lookY: 1.0, fov: 50 }), 1341, 129);
// S9 — CRANE UP over the operating table + waking copy on the screen.
// v2: dist 6 -> 5.2 — tighter on the table, less empty night floor.
const S9 = toCamFn(craneUp([4.5, 1.2, 2.0], 1.8, 4.2, 7.67, { dist: 5.2, azDeg: -15, lookY: 1.0, fov: 50 }), 1470, 230);
// S10 — WIDE punch: operating table (still body) + screen (copy) in one frame.
// v2: dist 8.5 -> 10.5, fov 46 -> 50, target y 1.6 -> 1.0, lookY 1.0 -> 0.6
// (look 1.6) — v1 cut the table/sheet body at the bottom edge (look 2.6 was
// above the table) and cut NOVA at the left edge.
const S10 = toCamFn(pushIn3d([4.5, 1.0, -2], 10.5, 10.0, 1.77, { azDeg: 0, elevDeg: 3, lookY: 0.6, fov: 50 }), 1700, 53);
// S11 — FINALE slow push-in to ALEX's face (eye contact, golden light).
// v2: target y 1.2 -> 0.3, lookY 1.1 -> 1.0 (look 1.3 = his chest), dist
// 4.2 -> 3.4 to 2.8 — v1 looked at y 2.3 (ABOVE his head) so he read ~30%
// with his legs cut; now head-to-toe ~75-85% in frame.
const S11 = toCamFn(pushIn3d([0.9, 0.3, -0.6], 3.4, 2.8, 4.57, { azDeg: 0, elevDeg: 2, lookY: 1.0, fov: 46 }), 1753, 137);

const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: S1 }],
  2: [{ f: 88, s: S2 }],
  3: [{ f: 228, s: S3 }],
  4: [{ f: 395, s: S4 }],
  5: [{ f: 664, s: S5 }],
  6: [{ f: 989, s: S6 }],
  7: [{ f: 1213, s: S7 }],
  8: [{ f: 1341, s: S8 }],
  9: [{ f: 1470, s: S9 }],
  10: [{ f: 1700, s: S10 }],
  11: [{ f: 1753, s: S11 }],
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
