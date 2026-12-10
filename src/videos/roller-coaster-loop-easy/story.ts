// Timeline of Video 111 — "This Shape Saved Roller Coasters" (Ricks Clips, True Toon Tales).
// Flip Flap Railway, Coney Island 1895: the first looping coaster in America,
// a PERFECT CIRCLE loop (25 ft across) that slammed riders with ~12G at the
// bottom — necks whipped back, some fainted, the ride closed within a few
// years. 1976: Werner Stengel fed the loop into a computer and BENT it — the
// CLOTHOID (teardrop: wide + gentle at the bottom where the train is fastest,
// tight at the top where it crawls) dropped the squeeze to ~4G. Revolution,
// Six Flags Magic Mountain, opened 8 May 1976 — the first modern looping
// coaster. Facts: ~/cartoon-shorts-10/roller-coaster-loop/SCRIPT.md.
// DUO WAJIB (Kondo 7 Des 2026): TOMMY (lead host, sceptic — fedora khaki +
// field jacket olive + rust scarf, voice briggs) AND RAKA (protagonist,
// teal shirt + round glasses, voice Twenty) appear in EVERY video; their
// names are SPOKEN (dialog S4/S5/S8/S9/S13); they DEBATE the fact (3
// exchanges: S4-S5, S8-S9, S13). Raka = the protagonist, camera follows him.
// Lip-sync 4.2 Hz via talkAt; mouth closed otherwise. WERNER STENGEL
// (supporting, 2.98D: white hair + dark suit + striped shirt, ref 10) appears
// S10 + S11 + S16, does NOT speak.
// Vertical 9:16, 1080x1920, 30 fps, 2076 frames (69.19 s; voice-en-combined.mp3
// 69.19 s, 271 display words, last word "share." ends f2075; fade f2064-2076).
// ONE amusement-park world (y=0): 1895 fairground WEST (circle wooden loop
// at (-12,0,-8), R 3.75 m, entrance sign FLIP FLAP, ticket booth, stalls,
// lamps, fences, 1895-dress crowd) + modern park EAST (clothoid steel loop
// at (14,0,-8), teardrop 9.6 wide x 12 high, white rails + blue trim) +
// workshop shed at (26,0,4) (table + blueprint + wire loop model + old
// computer, warm lamp) + highway along z=26 (sedan, S15) + railway along
// z=-26 (train, S16). Golden hour S16-S17 (low sun, orange sky).
// KAMERA — KONSEP (satu kalimat): kamera selalu menatap loop dari samping —
// bentuknya yang bercerita: lingkaran yang menghantam, lalu tetesan air mata
// yang menyelamatkan. Semua shot dari sisi selatan yang SAMA (+z, melihat ke
// utara), kecuali cutaway workshop S10/S11 + analogi highway S15. Satu rest
// benar di S17 (kamera diam total f2000-2076, >=1 dtk sebelum CTA f2048).
// Camera grammar = REFERENSI Ricks Clips (mostly statis + slow push-in + HARD CUT)
// INSIDE the new 3D camera style (Kondo 6 Des 2026 ~04:03 WIB — FULL AKTIF):
// 3 layers per shot (foreground + midground + background), >=5 angles, no two
// consecutive shots from the same angle, helpers from ./camera3d.ts.
// 2.98D v2 (Kondo 6 Des 2026 ~16:30 WIB, DISETUJUI): TOMMY v3 + RAKA v2 vendored
// into toon.ts. SEMUA orang (fairground, modern crowd, train riders) = kartu
// 2.98D yang sama — tanpa kecuali (Kondo 8 Des 2026 ~06:11 WIB).
// KERETA = 3D VOLUMETRIK (bukan kartu): 3 cars, steel body + bogies + wheels
// on tubular rails + lap bars; riders sit IN the cars (mode "sit", hands
// near the lap bar). Train path = ONE path (straight + circle loop + straight
// + clothoid loop + straight); car orientation from the path tangent, up =
// loop-plane normal x tangent (so the train INVERTS at the loop top, heads
// toward the loop centre — like a real loop-the-loop).
import * as THREE from "three";
import {
  lowAngle, highAngle, pushIn3d, trackingSide, craneUp, orbit3d, toCamFn,
  anglePlan,
} from "./camera3d";
import type { Beat, AngleChoice } from "./camera3d";

export const FPS = 30;
export const TOTAL = 2076; // 69.19 s; voice ends f2075 ("share."), fade f2064-2076
export const D0 = 0;
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;

// ---------------- shared world constants ----------------
export const CIRCLE_C: V3 = [-12, 3.75, -8]; // circle loop centre (1895), R 3.75 m
export const CIRCLE_R = 3.75;
export const CLOTHOID_C: V3 = [14, 0, -8]; // clothoid loop base centre (1976)
export const CLOTHOID_W = 9.6; // teardrop width (ref 01: height ~1.25x width)
export const CLOTHOID_H = 12;
export const SIGN_POS: V3 = [-8.7, 0, -4.2]; // FLIP FLAP entrance sign (stills v2b: -9.0 still left a blank sliver in the S6 slam frame at f620 — the board must clear the S6 camera axis + flip-shake; -8.7 + a narrower board does. S3 loses the sign from its frame — accepted, Raka's gesture + the loop carry S3.)
export const WORKSHOP: V3 = [26, 0, 4]; // workshop shed (open front faces south)
export const TABLE_POS: V3 = [26, 0, 2.2]; // workshop table (S10/S11)
export const RAKA_HOME: V3 = [-12.8, 0, -2.0]; // RAKA hook spot (south of the circle loop)
export const TOMMY_HOME: V3 = [-10.6, 0, -2.4]; // TOMMY trackside
export const RAKA_MODERN: V3 = [13.0, 0, -2.0]; // RAKA at the modern loop (S13/S14)
export const TOMMY_MODERN: V3 = [15.2, 0, -2.4]; // TOMMY at the modern loop
export const STENGEL_SPOT: V3 = [26, 0, 1.4]; // STENGEL behind the workshop table (stills v2: z=0.6 put him BEHIND the shed back wall z=1.0 — invisible in S10/S11)
export const STENGEL_GOLDEN: V3 = [14, 0, -16]; // STENGEL between loop + railway (S16)
export const HIGHWAY_Z = 26; // highway along x (S15)
export const RAILWAY_Z = -26; // railway along x (S16)
export const RAKA_FACE_Y = 1.12; // world height of Raka's face centre (same as Video 107)
export const CAR_SPACING = 2.3; // metres between coaster cars along the path
export const CAR_SEAT_H = 0.55; // car floor above the rail
export const RIDER_Z_OFF = 0.40; // riders sit 0.40 m toward the camera (south) of the car centre

// ---------------- loop curves (pure math — shared by story + build + world) ----------------
/** circle loop point at angle phi (phi=-PI/2 bottom, 0 east side, PI/2 top, PI west side). */
export const circlePointAt = (phi: number): V3 => [
  CIRCLE_C[0] + CIRCLE_R * Math.cos(phi),
  CIRCLE_C[1] + CIRCLE_R * Math.sin(phi),
  CIRCLE_C[2],
];
/** clothoid (teardrop) control points, local to CLOTHOID_C (x rel, y abs, z rel). */
export const CLOTHOID_PTS: V3[] = [
  [0, 0, 0], [4.6, 0.3, 0], [4.8, 2.5, 0], [3.6, 6, 0], [2.2, 9.5, 0],
  [0, 12, 0], [-2.2, 9.5, 0], [-3.6, 6, 0], [-4.8, 2.5, 0], [-4.6, 0.3, 0],
];
const clothoidCurve = new THREE.CatmullRomCurve3(
  CLOTHOID_PTS.map(([x, y, z]) => new THREE.Vector3(CLOTHOID_C[0] + x, CLOTHOID_C[1] + y, CLOTHOID_C[2] + z)),
  true, "centripetal",
);
export const CLOTHOID_LEN = clothoidCurve.getLength();
export const clothoidPointAt = (u: number): V3 => {
  const p = clothoidCurve.getPointAt(clamp01(u));
  return [p.x, p.y, p.z];
};
export const clothoidTangentAt = (u: number): V3 => {
  const t = clothoidCurve.getTangentAt(clamp01(u));
  return [t.x, t.y, t.z];
};
// Path segments (arc length along the full ride path):
// A straight (-30..-12) 18 m | B circle loop 2*PI*R | C straight (-12..14) 26 m |
// D clothoid loop CLOTHOID_LEN | E straight (14..30) 16 m.
export const PATH_A = 18;
export const PATH_B = PATH_A + 2 * Math.PI * CIRCLE_R; // 41.562
export const PATH_C = PATH_B + 26; // 67.562
export const PATH_D = PATH_C + CLOTHOID_LEN;
export const PATH_E = PATH_D + 16;
export type PathFrame = { pos: V3; tan: V3; up: V3 };
const LOOP_N: V3 = [0, 0, 1]; // loop-plane normal (both loops lie in XY planes)
/** position + tangent + up (loop normal x tangent — train inverts at the top) at arc length s. */
export const trainPathAt = (s: number): PathFrame => {
  const n = LOOP_N;
  let pos: V3, tan: V3;
  if (s < PATH_A) {
    pos = [-30 + s, 0, -8]; tan = [1, 0, 0];
  } else if (s < PATH_B) {
    const phi = -Math.PI / 2 + (s - PATH_A) / CIRCLE_R;
    pos = circlePointAt(phi);
    tan = [-Math.sin(phi), Math.cos(phi), 0];
  } else if (s < PATH_C) {
    pos = [-12 + (s - PATH_B), 0, -8]; tan = [1, 0, 0];
  } else if (s < PATH_D) {
    const u = (s - PATH_C) / CLOTHOID_LEN;
    pos = clothoidPointAt(u);
    tan = clothoidTangentAt(u);
  } else {
    pos = [14 + (s - PATH_D), 0, -8]; tan = [1, 0, 0];
  }
  // up = n x tan (toward the loop centre at the top = inverted)
  const up: V3 = [
    n[1] * tan[2] - n[2] * tan[1],
    n[2] * tan[0] - n[0] * tan[2],
    n[0] * tan[1] - n[1] * tan[0],
  ];
  const ul = Math.hypot(up[0], up[1], up[2]) || 1;
  return { pos, tan, up: [up[0] / ul, up[1] / ul, up[2] / ul] };
};

// ---------------- story beats (frames at 30 fps, from segments.json) ----------------
// Shot boundaries = segment starts (segments.json): each shot starts exactly
// when its narration segment starts; shot ends where the next segment starts.
export const THE_W = 0;          // "The" — first word, f0 (subtitle < 0.5 s = f15)
export const NECKS_W = 67;       // "necks." ends f75 (seg 0)
export const TWELVE_W = 81;      // "Twelve" — seg 1 starts (12G)
export const BECAUSE_W = 139;    // "because" — the reason, before 10 s (seg 1)
export const CIRCLE_W = 177;     // "circle." ends f186 (seg 1)
export const CONEY_W = 194;      // "Coney Island," — seg 2 starts
export const FLIP_W = 246;       // "Flip" (the Flip Flap sign)
export const RAKA1_W = 333;      // "Tommy," — RAKA dialog starts (seg 3, Twenty)
export const RAKA1_END = 446;    // "wrong?" ends f446 (seg 3)
export const TOMMY1_W = 449;     // "Raka," — TOMMY dialog starts (seg 4, briggs)
export const TOMMY1_END = 580;   // "both!" ends f580 (seg 4)
export const SLAMMED_W = 616;    // "slammed" — the 12G hit (seg 5)
export const WHIPPED_W = 671;    // "whipped" — necks whip back
export const FAINTED_W = 701;    // "fainted." ends f717 (seg 5)
export const CLOSED_W = 728;     // "closed" — the ride closed (seg 6)
export const TOMMY2_W = 824;     // "Ha!" — TOMMY dialog starts (seg 7, briggs)
export const TOMMY2_END = 942;   // "merry-go-round!" ends f942 (seg 7)
export const RAKA2_W = 945;      // "No," — RAKA dialog starts (seg 8, Twenty)
export const RAKA2_END = 1056;   // "did." ends f1056 (seg 8)
export const STENGEL_W = 1121;   // "Stengel," — seg 9 starts (computer)
export const COMPUTER_W = 1159;  // "computer" — seg 9
export const BENT_W = 1181;      // "bent" — seg 9
export const GENTLE_W = 1244;    // "gentle" — seg 10 (clothoid mechanism)
export const CRAWLS2_W = 1329;   // "crawls." ends f1338 (seg 10)
export const CLOTHOID_WD = 1443;  // "clothoid." — seg 11 ends
export const TOMMY3_W = 1462;    // "All" — TOMMY dialog starts (seg 12, briggs)
export const TOMMY3_END = 1566;  // "hero." ends f1566 (seg 12)
export const LUCKILY_W = 1570;   // "Luckily," — seg 13 starts
export const UNLUCKILY_W = 1626; // "Unluckily," — music already stopped (scratch f1614)
export const HIGHWAY_W = 1709;   // "highway" — seg 14 starts (analogy)
export const CAR_W = 1792;       // "car" — seg 14 ends
export const TEARDROP_W = 1832;  // "teardrop" — seg 15 starts (golden)
export const SUBSCRIBE = 2048;   // "Subscribe," (~68.3 s, from words.json)
export const SHARE_LAST = 2075;  // "share." — last word (69.16 s)
export const SLAM_F = 620;       // the 12G impact frame (S6, "slammed" f616-625)

// ---------------- animated world state ----------------
export const FLASHES: number[] = []; // NO flash in this video (no explosion, no lightning)
export const flashAt = (_f: number): number => 0;
export const flashU = flashAt;
export const fogAt = (_f: number): number => 0;
export const flagDropAt = (_f: number): number => 0;
export const emberAt = (_f: number): number => 0;
export const islandAt = (_i: number, _f: number): number => 0;
/** TRAIN — lead-car arc position s per frame (piecewise keys, smooth easing).
 *  Position changes ONLY exactly at shot cuts (lesson Video 88 v1).
 *  S1 parked at circle bottom (18) | S2 enters the loop (12->26) |
 *  S3/S4 parked at bottom (18) | S5 crawls over the top (27->32) |
 *  S6 SLAMS down to the bottom (32->41.56 by f620, the impact) then east (46) |
 *  S7/S8/S9 parked east of the loop (46) | S12 glides the clothoid (62->101.5) |
 *  S13 passes behind the duo (101.5->112) | S14 parked at clothoid bottom (67.562) |
 *  S16 parked at clothoid bottom (67.562) | S17 INVERTED at the clothoid top (84.5). */
const TRAIN_KEYS: [number, number][] = [
  [0, 18], [79, 18],
  [79, 12], [191, 26],
  [191, 18], [333, 18], [449, 18],
  [449, 27], [583, 32],
  [583, 32], [620, 41.56], [719, 46],
  [722, 46], [1059, 46],
  [1342, 62], [1459, 101.5],
  [1462, 101.5], [1566, 112],
  [1569, 67.562], [1821, 67.562],
  [1942, 67.562 + CLOTHOID_LEN / 2], [2076, 67.562 + CLOTHOID_LEN / 2],
];
const lerpKeys = (keys: [number, number][], f: number): number => {
  let x = keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [f0, x0] = keys[i - 1], [f1, x1] = keys[i];
    if (f >= f0 && f <= f1) return x0 + (x1 - x0) * smooth((f - f0) / Math.max(1, f1 - f0));
    x = x1;
  }
  return x;
};
/** lead-car arc position, or null when the train is off-screen (workshop S10/S11, highway S15). */
export const trainLeadS = (f: number): number | null => {
  if ((f >= 1059 && f < 1342) || (f >= 1701 && f < 1821)) return null;
  return lerpKeys(TRAIN_KEYS, f);
};
export type CarState = { pos: V3; tan: V3; up: V3; roll: number };
/** the 3 cars: lead + 2 trailing (spacing CAR_SPACING behind the lead, along the path). */
export const trainCarsAt = (f: number): CarState[] | null => {
  const s0 = trainLeadS(f);
  if (s0 === null) return null;
  const out: CarState[] = [];
  for (let k = 0; k < 3; k++) {
    const fr = trainPathAt(Math.max(0, s0 - k * CAR_SPACING));
    // roll of the rider card = angle of the car's up from world-up (0 upright, PI inverted)
    out.push({ ...fr, roll: Math.atan2(fr.up[0], fr.up[1]) });
  }
  return out;
};
/** train speed (m/s) — for wheel spin + dust. */
export const trainSpeedAt = (f: number): number => {
  const s0 = trainLeadS(f);
  if (s0 === null) return 0;
  const a = lerpKeys(TRAIN_KEYS, Math.max(0, f - 1));
  const b = lerpKeys(TRAIN_KEYS, Math.min(TOTAL - 1, f + 1));
  return Math.max(0, ((b - a) / 2) * FPS);
};
/** IMPACT SHAKE (S6): 0 outside the slam window; 1 at the impact, decaying
 *  over ~28 f. The 7-frame flip-shake (f616-623) flips sign every frame. */
export const shakeAt = (f: number): number => {
  if (f < 612 || f >= 640) return 0;
  return Math.max(0, 1 - (f - 612) / 28);
};
/** LOOP DUST: 1 at the S6 slam (f600-719), 0.5 lingering in S7 (f722-770), 0 else. */
export const loopDustAt = (f: number): number =>
  (f >= 600 && f < 719) ? 1 : (f >= 722 && f < 770 ? 0.5 : 0);
/** SEDAN (S15 highway): drives x -25 -> +25, z=26, wheel spin from distance. */
export const sedanAt = (f: number): { x: number; z: number; wheel: number } | null => {
  if (f < 1701 || f >= 1821) return null;
  const u = smooth((f - 1701) / 117);
  const x = -25 + 50 * u;
  return { x, z: HIGHWAY_Z, wheel: (x + 25) / 0.35 };
};
/** RAILWAY TRAIN (S16 golden): locomotive + 2 cars drive x 8 -> 40, z=-26. */
export const railwayTrainAt = (f: number): { x: number; z: number } | null => {
  if (f < 1821 || f >= 1942) return null;
  const u = smooth((f - 1821) / 118);
  return { x: 8 + 32 * u, z: RAILWAY_Z };
};
/** DIAGRAM LIGHT LINE (S11 macro): 0..1 progress of the glowing line
 *  travelling along the teardrop model (wide at the bottom -> tight at the top). */
export const diagramAt = (f: number): number => {
  if (f < 1202 || f >= 1342) return -1;
  return smooth((f - 1202) / 137);
};
/** lip-sync 4.2 Hz: 0 when nobody talks; 0..1 mouth-open amount while RAKA
 *  (seg 3 f333-446, seg 8 f945-1056, Twenty) or TOMMY (seg 4 f449-580, seg 7
 *  f824-942, seg 12 f1462-1566, briggs) speaks. */
export const talkAt = (f: number): number => {
  const talking =
    (f >= RAKA1_W && f < RAKA1_END) || (f >= TOMMY1_W && f < TOMMY1_END) ||
    (f >= TOMMY2_W && f < TOMMY2_END) || (f >= RAKA2_W && f < RAKA2_END) ||
    (f >= TOMMY3_W && f < TOMMY3_END);
  if (!talking) return 0;
  return 0.35 + 0.65 * Math.abs(Math.sin(Math.PI * 4.2 * (f / FPS)));
};
export const rakaTalking = (f: number): boolean =>
  (f >= RAKA1_W && f < RAKA1_END) || (f >= RAKA2_W && f < RAKA2_END);
export const tommyTalking = (f: number): boolean =>
  (f >= TOMMY1_W && f < TOMMY1_END) || (f >= TOMMY2_W && f < TOMMY2_END) || (f >= TOMMY3_W && f < TOMMY3_END);
export const mollyTalking = rakaTalking;
export const jakeTalking = tommyTalking;
export const lenaTalking = rakaTalking;
/** plain fade-out (S17 tail f2064-2076, like Video 98). */
export const fadeAt = (f: number): number => {
  if (f < TOTAL - 12) return 0;
  if (f >= TOTAL) return 1;
  return smooth((f - (TOTAL - 12)) / 12);
};
/** no rain in this video (world.ts interface stubs). */
export const rainAt = (_f: number): number => 0;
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
// compat animated stubs (world.ts interface)
export const mastTiltAt = (_f: number): number => 0;
export const mastFallAt = (_f: number): number => 0;
export const sailTornAt = (_f: number): boolean => false;
export const whiteFlagAt = (_f: number): boolean => false;
export const capturedAt = (_f: number): boolean => false;
export const fireAt = (_f: number): number => 0;
export const lanternAt = (_f: number): number => 0;
export const neonAt = fireAt;
export const ballWestAt = (_f: number): number => 0;
export const jawWestAt = (_f: number): number => 0;
export const cutBallAt = (_f: number): number => 0;
export const cutJawAt = (_f: number): number => 0;
export const pendulumAt = (_f: number): number => 0;
export const rodWestAt = (_f: number): number => 0;
export const jarTrembleAt = (_f: number): number => 0;
export const truckAt = (_f: number): number | null => null;
export const rippleAt = (_f: number): number => 0;

// ---------------- character positions ----------------
export type CharState = { x: number; y: number; z: number; mode: string };
// RAKA (on foot): POSITION CHANGES ONLY EXACTLY AT SHOT CUTS (lesson Video 88
// v1). S1 hook (-12.8,-2) -> S2/S3/S4 debate (-12.8,-2) -> S5 by the loop
// (-13.2,-2.2) -> S7/S8/S9 same fairground spots -> S10 peeking at the shed
// door (24.8,5.6) -> S13/S14 modern loop (13,-2) -> S17 back view (12.6,0.5).
// S11/S12/S15/S16: off-screen (S16: Raka is NOT in the golden wide — only Stengel).
// (render v1 bug, fixed round 7: the keys [824,-12.8]->[1059,24.8] made Raka
// WALK 37 m across the fairground DURING S8+S9, so both debate shots lost
// the debaters mid-shot. The move is now an instant jump at the S9->S10
// cut f1059: [1059,-12.8],[1059,24.8]. Same for Tommy.)
const RAKA_X: [number, number][] = [
  [0, -12.8], [449, -12.8], [449, -13.2], [824, -13.2], [824, -12.8], [1059, -12.8], [1059, 24.8],
  [1202, 24.8], [1342, 24.8], [1462, 13.0], [1569, 13.5], [1701, 13.5],
  [1821, 13.5], [1942, 12.6], [2076, 12.6],
];
const RAKA_Z: [number, number][] = [
  [0, -2.0], [449, -2.0], [449, -2.2], [824, -2.2], [824, -2.0], [1059, -2.0], [1059, 5.6],
  [1202, 5.6], [1342, 5.6], [1462, -2.0], [1569, -2.0], [1701, -2.0],
  [1821, -2.0], [1942, 0.5], [2076, 0.5],
];
export const rakaAt = (f: number): CharState => ({
  x: lerpKeys(RAKA_X, f), y: 0, z: lerpKeys(RAKA_Z, f), mode: "stand",
});
// TOMMY (on foot): S1 (-10.6,-2.4) -> S2/S3/S4 debate (-10.6,-2.4) -> S5
// (-11,-2) -> S7/S8/S9 same -> S10 peeking at the shed door (27.4,5.6) ->
// S13/S14 modern loop (15.2,-2.4) -> S17 back view (14.6,0.5).
const TOMMY_X: [number, number][] = [
  [0, -10.6], [449, -10.6], [449, -11.0], [824, -11.0], [824, -10.6], [1059, -10.6], [1059, 27.4],
  [1202, 27.4], [1342, 27.4], [1462, 15.2], [1569, 15.5], [1701, 15.5],
  [1821, 15.5], [1942, 14.6], [2076, 14.6],
];
const TOMMY_Z: [number, number][] = [
  [0, -2.4], [449, -2.4], [449, -2.0], [824, -2.0], [824, -2.4], [1059, -2.4], [1059, 5.6],
  [1202, 5.6], [1342, 5.6], [1462, -2.4], [1569, -2.2], [1701, -2.2],
  [1821, -2.2], [1942, 0.5], [2076, 0.5],
];
export const tommyAt = (f: number): CharState => ({
  x: lerpKeys(TOMMY_X, f), y: 0, z: lerpKeys(TOMMY_Z, f), mode: "stand",
});
// STENGEL (supporting, no dialog): S10/S11 behind the workshop table,
// S16 standing between the clothoid loop and the railway.
export const stengelAt = (f: number): CharState => {
  if (f >= 1821 && f < 1942) return { x: STENGEL_GOLDEN[0], y: 0, z: STENGEL_GOLDEN[2], mode: "stand" };
  return { x: STENGEL_SPOT[0], y: 0, z: STENGEL_SPOT[2], mode: "stand" };
};
export const rakaVisible = (f: number): boolean =>
  (f >= 0 && f < 1202) || (f >= 1342 && f < 1701) || (f >= 1942 && f < 2076);
export const tommyVisible = (f: number): boolean =>
  (f >= 0 && f < 1202) || (f >= 1342 && f < 1701) || (f >= 1942 && f < 2076);
export const stengelVisible = (f: number): boolean =>
  (f >= 1059 && f < 1342) || (f >= 1821 && f < 1942);
export const ridersVisible = (f: number): boolean =>
  (f >= 79 && f < 1059) || (f >= 1342 && f < 1701) || (f >= 1942 && f < 2076);
// compat (world.ts/cast.ts import some earlier-video names)
export const rookAt = tommyAt; export const mollyAt = rakaAt; export const bartyAt = tommyAt; export const feyAt = tommyAt; export const clarkAt = tommyAt; export const skinnerAt = tommyAt;
export const rookVisible = tommyVisible; export const mollyVisible = rakaVisible; export const bartyVisible = tommyVisible; export const feyVisible = tommyVisible; export const clarkVisible = tommyVisible; export const skinnerVisible = tommyVisible;
export const jakeAt = rakaAt; export const lenaAt = tommyAt; export const jakeVisible = rakaVisible; export const lenaVisible = tommyVisible;
export const siffreAt = (f: number): CharState => tommyAt(f);
export const timAt = (f: number): CharState => rakaAt(f);
export const siffreVisible = (f: number): boolean => tommyVisible(f);
export const timVisible = (f: number): boolean => rakaVisible(f);
export const nelsonAt = (f: number): CharState => tommyAt(f);
export const auditorAt = (f: number): CharState => rakaAt(f);
export const leoAt = (f: number): CharState => rakaAt(f);
export const alexAt = (f: number): CharState => tommyAt(f);
export const travelerAt = (f: number): CharState => rakaAt(f);
export const novaAt = (_f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const novaVisible = (_f: number): boolean => false;
export const repAt = (_f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const copyAt = (f: number): CharState => tommyAt(f);
export const walkerAt = (_i: number, _f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const walkerPhase = (_i: number, _f: number): number => 0;
export const pattAt = (f: number): CharState => tommyAt(f);
export const pattPhase = (_f: number): number => 0;
export const hammerK = (_f: number): number => 0;
export const STRIKE_FRAMES: number[] = [];
export const SMITH_X = 0; export const SMITH_Z = 3.4;
export const SIGN_X = 0;
export const ANVIL_X = -1.2; export const ANVIL_Z = -0.8;
export const bartyFallen = (_f: number): boolean => false;
export const emperorAt = (_f: number): CharState => ({ x: 0, y: 0, z: -9.3, mode: "sit" });
export const emperorVisible = (_f: number): boolean => false;
export const historianAt = (_f: number): CharState => ({ x: 5.7, y: 0, z: -0.6, mode: "stand" });
export const historianVisible = (_f: number): boolean => false;
export const messengerAt = (f: number): CharState => rakaAt(f);
export const messengerVisible = (_f: number): boolean => false;
export const messengerRiding = (_f: number): boolean => false;
// FAIRGROUND CROWD 1895 (2.98D, 1890s dress): 12 spectators around the
// circle loop, x -20..-4, z -4..4, facing the loop (north).
export const CROWD_FAIR: [number, number][] = [
  [-19, -3], [-17, 1.5], [-15, -4], [-14, 3], [-10, 3.5], [-8, -3.5],
  [-6, 1], [-5, -3], [-18, -1], [-9, 2.5], [-12, 3.8], [-16, 3.2],
];
// MODERN CROWD 1976 (2.98D, summer dress): 10 spectators around the clothoid
// loop, x 6..22, z -4..4, facing the loop (north).
export const CROWD_MODERN: [number, number][] = [
  [7, -3], [9, 2.5], [11, -3.5], [17, 3], [19, -3], [21, 1.5],
  [8, 1], [20, 3.2], [12, 3.5], [16, -3.8],
];
// S14 CROWD (8+, all 2.98D): arc SOUTH of the clothoid loop, watching + pointing.
// (stills v2f: the old 12.5 m-wide arc x 8.5-21 was outside the S14 camera's
// 27 deg horizontal fov — NO crowd member was in frame. Tightened to 4 m.)
export const CROWD_S14: [number, number][] = [
  [12, 0.5], [13, 1], [14, 0.5], [15, 1], [16, 0.5], [12.5, -0.5], [15.5, -0.8], [14, -0.3],
];
export const CROWD_N = 12;
export const crowdAt_pos = (i: number): [number, number, number] => {
  const p = CROWD_FAIR[i % CROWD_FAIR.length];
  return [p[0], p[1], 0];
};
export const crowdPirate = (i: number): boolean => i < 30;
export const crowdSide = (i: number): boolean => i % 2 === 0;
export const crowdCard = (i: number): string => (i % 3 === 0 ? "LOAD" : i % 3 === 1 ? "DUCK" : "CHEER");

// ---------------- shots ----------------
export type Light = "day" | "golden" | "night" | "silver";
export type Crowd = "hook" | "wide1895" | "debate1" | "debate1b" | "top" | "slam" | "closed" | "debate2" | "debate2b" | "workshop" | "diagram" | "clothoid" | "debate3" | "crowd" | "highway" | "golden" | "finale";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number; sunAz?: number; sunEl?: number };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 79, light: "day", crowd: "hook", tau: (t) => t },
  { id: 2, a: 79, b: 191, light: "day", crowd: "wide1895", tau: (t) => t },
  { id: 3, a: 191, b: 333, light: "day", crowd: "debate1", tau: (t) => t },
  { id: 4, a: 333, b: 449, light: "day", crowd: "debate1b", tau: (t) => t },
  { id: 5, a: 449, b: 583, light: "day", crowd: "top", tau: (t) => t },
  { id: 6, a: 583, b: 722, light: "day", crowd: "slam", tau: (t) => t },
  { id: 7, a: 722, b: 824, light: "day", crowd: "closed", tau: (t) => t },
  { id: 8, a: 824, b: 945, light: "day", crowd: "debate2", tau: (t) => t },
  { id: 9, a: 945, b: 1059, light: "day", crowd: "debate2b", tau: (t) => t },
  { id: 10, a: 1059, b: 1202, light: "day", crowd: "workshop", tau: (t) => t },
  { id: 11, a: 1202, b: 1342, light: "day", crowd: "diagram", tau: (t) => t },
  { id: 12, a: 1342, b: 1462, light: "day", crowd: "clothoid", tau: (t) => t },
  { id: 13, a: 1462, b: 1569, light: "day", crowd: "debate3", tau: (t) => t },
  { id: 14, a: 1569, b: 1701, light: "day", crowd: "crowd", tau: (t) => t },
  { id: 15, a: 1701, b: 1821, light: "day", crowd: "highway", tau: (t) => t },
  { id: 16, a: 1821, b: 1942, light: "golden", crowd: "golden", tau: (t) => t },
  { id: 17, a: 1942, b: TOTAL, light: "golden", crowd: "finale", tau: (t) => t, sunAz: 8, sunEl: 8 },
];
export const XFADE: Record<number, number> = {};

export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
/** light is per-FRAME (changes only on cuts): "day" S1-S15, "golden" S16-S17. */
export const lightAt = (f: number): Light => (f >= 1821 ? "golden" : "day");
/** DISSOLVE day->golden (S15 -> S16, cut f1821, 30 f post-cut): siang ke
 *  golden hour tanpa lompatan mentah (aturan luminance: tidak ada lonjakan
 *  >40 antar detik). Layer BAWAH = shot baru (alpha 1, dibekukan di frame cut
 *  selama f<cut, lalu hidup), layer ATAS = shot lama (alpha 1->0, hidup
 *  sampai cut lalu dibekukan di cut-1). */
export type LayerDef = { id: number; alpha: number; frame: number };
export const DISSOLVES: { cut: number; from: number; to: number; dur: number; start: number }[] = [
  { cut: 1821, from: 15, to: 16, dur: 30, start: 1821 },
];
export const layersAt = (f: number): LayerDef[] => {
  for (const d of DISSOLVES) {
    if (f >= d.start && f < d.start + d.dur) {
      const u = (f - d.start) / d.dur;
      return [
        { id: d.to, alpha: 1, frame: Math.max(f, d.cut) },
        { id: d.from, alpha: 1 - u, frame: Math.min(f, d.cut - 1) },
      ];
    }
  }
  return [{ id: shotAt(f).id, alpha: 1, frame: f }];
};
/** DAWN BLEND: selama dissolve siang->golden (f1821-1851) kedua layer HARUS
 *  memakai tone yang sama — campuran day->golden, LINEAR dari frame GLOBAL. */
export const dawnBlendAt = (f: number): number => {
  if (f < 1821 || f >= 1851) return 0;
  return (f - 1821) / 30;
};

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
// tracking target fn: (t seconds since move start) -> train lead-car position.
// t maps back to absolute frame via the shot's start frame.
const trackFn = (f0: number) => (t: number): [number, number, number] => {
  const s = trainLeadS(Math.round(f0 + t * FPS));
  const p = trainPathAt(s ?? 18).pos;
  return [p[0], p[1], p[2]];
};
const sedanFn = (f0: number) => (t: number): [number, number, number] => {
  const s = sedanAt(Math.round(f0 + t * FPS));
  return s ? [s.x, 0.8, s.z] : [0, 0.8, HIGHWAY_Z];
};
// S1 hook — LOW ANGLE CU on RAKA (-12.8,-2), dist 2.2 m, fov 48: visible
// height ~2.05 m at the subject, RAKA (2.16 m) fills ~65-70% of frame
// height; the wooden circle loop + flag behind his shoulder, fairground +
// dust behind. Camera LEVEL (height 1.0 = lookY 1.15, not a worm's view).
const S1 = toCamFn(lowAngle([RAKA_HOME[0], 0, RAKA_HOME[2]], 2.2, 1.0, { azDeg: 10, lookY: 1.15, fov: 48, creep: 0.08 }), 0, 79);
// S2 — TELEPHOTO SIDE TRACKING (sideDist 17, eye 4, fov 44): follows the
// train as it enters the circle loop; crowd + fairground behind.
// (stills v2: sideDist 14 / fov 40 cut the 7.5 m loop at both edges.)
const S2 = toCamFn(trackingSide(trackFn(79), 0, 112 / FPS, { dir: "x", sideDist: 17, side: "right", eyeH: 4, lookY: 1.5, fov: 44 }), 79, 112);
// S3 — MEDIUM 3/4 from the south-west (az -12, dist 7.0->6.5, fov 46): Raka
// points at the FLIP FLAP sign, Tommy beside, the circle loop behind.
// (stills v2c/v2d: dist 4.5->4.0 cut both; 5.5->5.0 STILL cut Raka — the
// az asymmetry stretches the duo's angular width (Raka 16 deg off-axis at
// az 18). dist 7.0 + az 12 keeps both inside 13.4 deg half-fov.)
// RENDER v2 LESSON (ronde 8): push-in 7.0->6.5 STILL cut a character at the
// SHOT END (S3 Tommy ~50% f330, S4 Raka ~15% f445, S9 Raka ~15% f950+,
// S13 Tommy ~60% f1565) — the still gate sampled MID-shot only and missed
// it. dist 8.0->7.5 keeps both whole at the tightest frame. For push-in
// shots the END frame must be still-checked, not just mid-shot.
const S3 = toCamFn(pushIn3d([-11.7, 0, -3.3], 8.0, 7.5, 142 / FPS, { azDeg: -12, elevDeg: 5, lookY: 1.4, fov: 46 }), 191, 142);
// S4 — MEDIUM TWO-SHOT (az 12, the mirror of S3): RAKA dialog (lip-sync)
// points at the loop; TOMMY arms crossed, sceptical. (dist 8.0->7.5, az 12:
// see S3 — the duo must fit inside 13.4 deg half-fov from both sides.)
const S4 = toCamFn(pushIn3d([-11.7, 0, -3.0], 8.0, 7.5, 116 / FPS, { azDeg: 12, elevDeg: 5, lookY: 1.4, fov: 46 }), 333, 116);
// S5 — MEDIUM WIDE (dist 9->8, fov 52, lookY 2.5): TOMMY dialog (lip-sync)
// points at the train crawling over the loop top; Tommy + train both in frame.
const S5 = toCamFn(pushIn3d([-11.5, 0, -5], 9, 8, 134 / FPS, { azDeg: -12, elevDeg: 5, lookY: 2.5, fov: 52 }), 449, 134);
// S6 — SIDE TRACKING (sideDist 14, eye 4, lookY 2.2, fov 42) + IMPACT SHAKE in
// world.ts: the train SLAMS into the loop bottom (f620), dust + riders whip back.
// (stills v2: sideDist 10 / fov 36 showed no loop at all — the 7.5 m loop
// was outside the frame; the train slammed against a bare hill.)
const S6 = toCamFn(trackingSide(trackFn(583), 0, 139 / FPS, { dir: "x", sideDist: 14, side: "right", eyeH: 4, lookY: 2.2, fov: 42 }), 583, 139);
// S7 — WIDE PULL-BACK (dist 14->16, fov 46): the fairground goes quiet —
// CLOSED sign on the loop, crowd walks away, dust lingers.
const S7 = toCamFn(pushIn3d([-12, 0, -6], 14, 16, 102 / FPS, { azDeg: 0, elevDeg: 5, lookY: 3, fov: 46 }), 722, 102);
// S8 — MEDIUM (az -12): TOMMY dialog (lip-sync) laughs + dismissive wave.
// (dist 8.0->7.5, az 12: see S3 — the duo must fit.)
const S8 = toCamFn(pushIn3d([-11.7, 0, -3.0], 8.0, 7.5, 121 / FPS, { azDeg: -12, elevDeg: 5, lookY: 1.4, fov: 46 }), 824, 121);
// S9 — MEDIUM (az 12, the mirror of S8): RAKA dialog (lip-sync) points
// toward the workshop (warm light in the shed door). (dist 8.0->7.5, az 12:
// see S3 — the duo must fit.)
const S9 = toCamFn(pushIn3d([-11.7, 0, -3.0], 8.0, 7.5, 114 / FPS, { azDeg: 12, elevDeg: 5, lookY: 1.4, fov: 46 }), 945, 114);
// S10 — MEDIUM WORKSHOP (az 0, dist 3.6->3.2, fov 46): STENGEL at the table
// — blueprint + wire loop model + old computer; duo peeks from the shed door.
const S10 = toCamFn(pushIn3d([26, 0, 2.2], 3.6, 3.2, 143 / FPS, { azDeg: 0, elevDeg: 5, lookY: 1.2, fov: 46 }), 1059, 143);
// S11 — MACRO ORBIT around the workshop table (r 4.5, height 2.0, arc 40 deg):
// the circle model vs the teardrop model; the light line travels the
// teardrop; Stengel points. Front-ish orbit (az -10..30): both models stay
// side by side. (stills v2: r 3.0 cut both models at the frame edges and
// filled the frame with bare tabletop; v2b: r 4.0 still cut the teardrop top.)
const S11 = toCamFn(orbit3d([26, 0, 2.2], 4.5, 2.0, 40, 140 / FPS, { startAzDeg: -10, lookY: 0.95, fov: 44 }), 1202, 140);
// S12 — WIDE TRACKING (sideDist 20, eye 4.5, lookY 2.0, fov 46): match-cut from the model
// — the train glides SMOOTHLY through the clothoid loop, riders smile, arms up.
// (stills v2: sideDist 14 / fov 40 cut the 9.6 m teardrop at the left edge.)
const S12 = toCamFn(trackingSide(trackFn(1342), 0, 120 / FPS, { dir: "x", sideDist: 20, side: "right", eyeH: 4.5, lookY: 2.0, fov: 46 }), 1342, 120);
// S13 — MEDIUM TWO-SHOT (az -12): TOMMY dialog (lip-sync) doubt turns to
// wonder; the train passes behind the duo. (dist 8.0->7.5, az 12: see S3.)
const S13 = toCamFn(pushIn3d([14.1, 0, -3.0], 8.0, 7.5, 107 / FPS, { azDeg: -12, elevDeg: 5, lookY: 1.4, fov: 46 }), 1462, 107);
// S14 — WIDE PULL-BACK (dist 12->13, fov 46, lookY 1.2): crowd 8+ watches +
// points at the clothoid loop; Tommy shrugs. (stills v2f: dist 9->10 / lookY 3
// cut the duo at the bottom edge and put the whole crowd outside the fov.
// lookY 1.2 centres the crowd + duo; dist 12-13 fits the tightened 4 m arc.)
const S14 = toCamFn(pushIn3d([14, 0, -4], 12, 13, 132 / FPS, { azDeg: 0, elevDeg: 5, lookY: 1.2, fov: 46 }), 1569, 132);
// S15 — SIDE TRACKING on the sedan (sideDist 13, eye 2.2, fov 46): the car
// exits the highway, wide then tight, no jerk. sideDist 13 (not 8): at 8 m
// the 3.6 m sedan was wider than the 3.45 m frame and cut at both edges
// (stills v1).
const S15 = toCamFn(trackingSide(sedanFn(1701), 0, 120 / FPS, { dir: "x", sideDist: 13, side: "right", eyeH: 2.2, lookY: 0.8, fov: 46 }), 1701, 120);
// S16 — CRANE-UP wide golden (h 3->8, dist 23, az 0, fov 46): the clothoid
// loop + the railway curve + the train passing; Stengel between them.
// Dist 23 (not 16): at 16 m the 12 m loop did not fit the frame at all —
// the camera sat inside the loop's shadow and only saw a support column
// (stills v1). Target = the loop centre (14,0,-8), lookY 4.
const S16 = toCamFn(craneUp([14, 0, -8], 3.0, 8.0, 121 / FPS, { dist: 23, azDeg: 0, lookY: 4, fov: 46 }), 1821, 121);
// S17 — FINALE: slow push-in from the south (az 0, dist 7.0->6.5, fov 46)
// to RAKA + TOMMY from BEHIND (full back, heads not turned) gazing at the
// loop + sunset, the train inverted at the clothoid top; then ONE TRUE REST:
// the camera is STATIC f2000-2076 (dist 6.5 = dist 6.5, no creep, no float)
// before the CTA. Target = the DUO's midpoint (13.6,0,0.5), lookY 3.2
// (stills v2d/v2e: lookY 1.3 hid the loop entirely; 2.2 showed only the
// rails at the top corners — the duo gazes at a loop the audience cannot
// see. 3.2 brings the loop's top (12 m) in frame; the duo is cut at the
// shins, a standard medium framing for an upward gaze.)
const S17a = toCamFn(pushIn3d([13.6, 0, 0.5], 7.0, 6.5, 58 / FPS, { azDeg: 0, elevDeg: 4, lookY: 3.2, fov: 46 }), 1942, 58);
const S17b = toCamFn(pushIn3d([13.6, 0, 0.5], 6.5, 6.5, 76 / FPS, { azDeg: 0, elevDeg: 4, lookY: 3.2, fov: 46 }), 2000, 76);

const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: S1 }],
  2: [{ f: 79, s: S2 }],
  3: [{ f: 191, s: S3 }],
  4: [{ f: 333, s: S4 }],
  5: [{ f: 449, s: S5 }],
  6: [{ f: 583, s: S6 }],
  7: [{ f: 722, s: S7 }],
  8: [{ f: 824, s: S8 }],
  9: [{ f: 945, s: S9 }],
  10: [{ f: 1059, s: S10 }],
  11: [{ f: 1202, s: S11 }],
  12: [{ f: 1342, s: S12 }],
  13: [{ f: 1462, s: S13 }],
  14: [{ f: 1569, s: S14 }],
  15: [{ f: 1701, s: S15 }],
  16: [{ f: 1821, s: S16 }],
  17: [{ f: 1942, s: S17a }, { f: 2000, s: S17b }],
};

// No impact kick in this video (no explosion — skill TANPA GETAR).
export const kickAt = (_t: number) => 0;
export const camAt = (id: number, f: number): Cam => run(CAMS[id], f);
export const keyEnd = (id: number, f: number) => {
  let e = 0;
  for (const k of CAMS[id] ?? []) if (f >= k.f) e = k.f + (k.dur ?? 24);
  return e;
};
/** LIGHTING per shot: day S1-S15, golden S16-S17 (sun low in the WEST = -x). */
export const SUNS: { a: number; b: number; az: number; el: number }[] = [
  { a: 0, b: 1821, az: 165, el: 55 },
  { a: 1821, b: TOTAL, az: 8, el: 8 },
];
export const sunAt = (f: number): { az: number; el: number } =>
  SUNS.find((s) => f >= s.a && f < s.b) ?? SUNS[SUNS.length - 1];

export const BEATS: Beat[] = [
  { id: 1, kind: "hook" },
  { id: 2, kind: "aksi" },
  { id: 3, kind: "emosi" },
  { id: 4, kind: "emosi" },
  { id: 5, kind: "emosi" },
  { id: 6, kind: "klimaks" },
  { id: 7, kind: "establishing" },
  { id: 8, kind: "emosi" },
  { id: 9, kind: "emosi" },
  { id: 10, kind: "emosi" },
  { id: 11, kind: "aksi" },
  { id: 12, kind: "klimaks" },
  { id: 13, kind: "emosi" },
  { id: 14, kind: "establishing" },
  { id: 15, kind: "aksi" },
  { id: 16, kind: "klimaks" },
  { id: 17, kind: "penutup" },
];
export const ANGLE_PLAN_AUTO: AngleChoice[] = anglePlan(BEATS);
export const ANGLE_PLAN: { id: number; angle: string; move: string; note: string }[] = [
  { id: 1, angle: "low", move: "lowAngle", note: "hook — RAKA BIG (60-70%+) + circle loop behind, flag + dust" },
  { id: 2, angle: "wide side-tracking", move: "trackingSide", note: "train enters the circle loop, crowd + fairground behind" },
  { id: 3, angle: "medium 3/4", move: "pushIn3d (az -20)", note: "Raka points at the FLIP FLAP sign, Tommy beside, loop behind" },
  { id: 4, angle: "medium two-shot", move: "pushIn3d (az 18)", note: "debate 1 — RAKA dialog (lip-sync), points at the loop; TOMMY arms crossed" },
  { id: 5, angle: "medium wide", move: "pushIn3d (dist 9, lookY 2.5)", note: "TOMMY dialog (lip-sync) points at the train crawling over the loop top" },
  { id: 6, angle: "side-tracking", move: "trackingSide + shake", note: "train SLAMS into the loop bottom: shake + dust + riders whip back" },
  { id: 7, angle: "wide pull-back", move: "pushIn3d (dist 14->16)", note: "fairground quiet — CLOSED sign, crowd walks away, dust lingers" },
  { id: 8, angle: "medium", move: "pushIn3d (az -12)", note: "debate 2 — TOMMY dialog (lip-sync) laughs + dismissive wave" },
  { id: 9, angle: "medium", move: "pushIn3d (az 25)", note: "debate 2b — RAKA dialog (lip-sync) points toward the workshop (warm light)" },
  { id: 10, angle: "medium workshop", move: "pushIn3d (az 0)", note: "STENGEL at the table: blueprint + wire loop model + old computer; duo peeks from the door" },
  { id: 11, angle: "macro orbit", move: "orbit3d (r 2.2, arc 40)", note: "diagram — circle model vs teardrop model; light line travels the teardrop; Stengel points" },
  { id: 12, angle: "wide tracking", move: "trackingSide + match cut from model", note: "train glides SMOOTHLY through the clothoid loop, riders smile, arms up" },
  { id: 13, angle: "medium two-shot", move: "pushIn3d (az -25)", note: "debate 3 — TOMMY dialog (lip-sync) doubt turns to wonder; train passes behind" },
  { id: 14, angle: "wide pull-back", move: "pushIn3d (dist 9->10)", note: "crowd 8+ watches + points at the clothoid loop; Tommy shrugs" },
  { id: 15, angle: "side-tracking", move: "trackingSide", note: "analogy — sedan exits the highway, wide then tight, no jerk" },
  { id: 16, angle: "crane wide golden", move: "craneUp (h 3->8, dist 23)", note: "golden — clothoid loop + railway curve + train passing; Stengel between them" },
  { id: 17, angle: "slow push-in (REST)", move: "pushIn3d then STATIC f2000-2076", note: "callback — Raka + Tommy from BEHIND gazing at the loop + sunset; train inverted at the top; CTA VOICE; ONE TRUE REST >=1 s before CTA" },
];
