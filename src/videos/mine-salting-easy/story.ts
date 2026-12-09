// Timeline of Video 114 — "How Mine Salting Worked" (Ricks Clips #140, True Toon Tales).
// Bre-X Minerals / Busang, Kalimantan Timur: salting — gold dust fired into the
// rock with a shotgun, sprinkled into drill cores, injected with a needle.
// Facts (verified 10 Dec 2026): Bre-X bought the land Mar 1993; giant discovery
// announced Oct 1995; shares ~30 cents -> ~$250 (1997); ~$6 billion valuation;
// 30M oz (1995) -> 60M -> 70-71M oz (1997, Kilborn); head geologist Michael de
// Guzman fell from a helicopter 19 Mar 1997; Freeport found almost no gold
// 10 Mar 1997; Strathcona confirmed "salted" samples 4 May 1997; some gold came
// from shavings of de Guzman's wedding ring; ~40,000 investors lost everything;
// company collapsed May 1997; nobody was criminally convicted. The shotgun-firing
// and sprinkling scenes are GENERIC dramatisations of the salting mechanism —
// NOT claims that a named person did X on date Y. Script + facts:
// ~/cartoon-shorts-10/mine-salting/SCRIPT.md.
// DUO WAJIB (Kondo 7 Des 2026): TOMMY (lead host, plays the sceptical investor —
// fedora khaki + field jacket olive + rust scarf, voice briggs) AND RAKA
// (protagonist, plays the young geologist — yellow hard hat + field vest +
// round glasses, voice Twenty) appear in EVERY video; their names are SPOKEN
// (dialog S3/S4/S7/S11/S14); they DEBATE the fact (3 exchanges: S3-S4, S7, S14).
// Raka = the protagonist, camera follows him. Lip-sync 4.2 Hz via talkAt;
// mouth closed otherwise. Vertical 9:16, 1080x1920, 30 fps, 2100 frames
// (70.00 s; voice-en-combined.mp3 70.00 s, 280 display words, last word
// "share." ends f2100; fade f2088-2100).
// ONE Busang mine world (y=0 jungle floor): open-pit benches on the hill NORTH
// (z -22..-36), tunnel mouth at z -4 (tunnel runs north z -4..-22, timber
// supports + rails + lamps), sample table (5.5,7) east of the mouth, investor
// office table (-8,9) + chart board (-8,12.5), soup table (1.5,9.5), helipad
// clearing east (17,0), dirt road z 5..7.5, dense layered Kalimantan forest
// all around. Golden hour S17-S18 (low sun in the WEST = -x, orange sky).
// KAMERA — KONSEP (satu kalimat): kamera mengikuti aliran serbuk emas seperti
// kamera Storm Oil mengikuti aliran minyak — tilt turun mengikuti emas dari
// laras shotgun ke dinding tambang, lalu push-in ke ancaman (core yang
// berkilau), dengan kontras skala close-up serbuk <-> wide hutan Kalimantan.
// Semua shot terowongan dari sisi yang SAMA (selatan, +z, melihat ke utara),
// kecuali cutaway meja S6/S16. Satu rest benar di S18 (kamera diam total
// f2030-2100, >=1 dtk sebelum CTA).
// Camera grammar = REFERENSI Ricks Clips (mostly statis + slow push-in + HARD CUT)
// INSIDE the new 3D camera style (Kondo 6 Des 2026 ~04:03 WIB — FULL AKTIF):
// 3 layers per shot (foreground + midground + background), >=5 angles, no two
// consecutive shots from the same angle, helpers from ./camera3d.ts.
// 2.98D v2 (Kondo 6 Des 2026 ~16:30 WIB, DISETUJUI): TOMMY v3 + RAKA v2 vendored
// into toon.ts + "helmet" hard-hat branch added for this video (Video 114).
// SEMUA orang (penambang, investor, tim Freeport, kerumunan) = kartu 2.98D
// yang sama — tanpa kecuali (Kondo 8 Des 2026 ~06:11 WIB).
// PROP 3D VOLUMETRIK: drill core (silinder batu + urat emas), shotgun tua
// (laras ganda + popor kayu), bongkahan emas, helikopter Bell 206, palu,
// jarum suntik, mangkuk sup + sendok emas.
import {
  lowAngle, highAngle, pushIn3d, trackingSide, craneUp, orbit3d, toCamFn,
  anglePlan,
} from "./camera3d";
import type { Beat, AngleChoice } from "./camera3d";

export const FPS = 30;
export const TOTAL = 2100; // 70.00 s; voice ends f2100 ("share."), fade f2088-2100
export const D0 = 0;
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;

// ---------------- shared world constants ----------------
export const TUNNEL_MOUTH_Z = -4; // tunnel mouth plane (tunnel runs north z -4..-22)
export const TUNNEL_X = 3.5; // tunnel half-width
export const TABLE_POS: [number, number] = [5.5, 7]; // sample table (S2/S3/S6/S10/S11/S16)
export const OFFICE_POS: [number, number] = [-8, 9]; // investor office table (S8/S14/S15)
export const CHART_POS: [number, number] = [-8, 12.5]; // chart board (S8/S9/S14/S15)
export const SOUP_POS: [number, number] = [1.5, 9.5]; // soup table (S17)
export const HELIPAD: [number, number] = [17, 0]; // helipad clearing (S13)
export const RAKA_HOME: [number, number] = [0.2, -5.5]; // RAKA hook spot (inside the tunnel mouth)
export const TOMMY_HOME: [number, number] = [0, -1]; // TOMMY at the mouth (S7)
export const RAKA_FACE_Y = 1.12; // world height of Raka's face centre (same 2.98D card geometry as the template)
// compat names (build.ts imports D0 + SIGN_X; cast.ts/world.ts import some earlier-video names)
export const CAMP: [number, number] = [0, 2];
export const CHAIR_POS: [number, number] = [-6.5, 10.5];
export const TENT_POS: [number, number] = [0, -5];
export const CALENDAR_POS: [number, number] = [-8, 12.5];
export const SURFACE: [number, number] = [5.5, 7];
export const TEXAS: [number, number] = [17, 0];
export const MOUTH: [number, number] = [0, -4];
export const JAKE_HOME: [number, number] = RAKA_HOME;
export const MACHINE_POS: [number, number] = [5.5, 7];
export const STOOL_POS: [number, number] = [5.5, 8.5];
export const FEY_HOME: [number, number] = [0, -1];
export const BELL_POS: [number, number] = [17, 0];
export const CLARK_HOME: [number, number] = TOMMY_HOME;
export const MRI_POS: [number, number] = [5.5, 7];
export const MONITOR_POS: [number, number] = [-8, 12.5];
export const SKINNER_HOME: [number, number] = [-1.8, -9];
export const SKINNER_BOX: [number, number] = [5.5, 7];
export const STRIP_POS: [number, number] = [0, -14];
export const SCALE_POS: [number, number] = TABLE_POS;
export const VAULT_POS: [number, number] = [2.5, -1];
export const LENA_POS: [number, number] = TOMMY_HOME;
export const SIFFRE_HOME: [number, number] = RAKA_HOME;
export const TIM_HOME: [number, number] = TOMMY_HOME;
export const SIGN_X = 0;

// ---------------- story beats (frames at 30 fps, from segments.json) ----------------
// Shot boundaries = segment starts (segments.json): each shot starts exactly
// when its narration segment starts; shot ends where the next segment starts.
export const HOOK_END = 120;    // seg 0 ends ("dollars." ends f~107)
export const HE_W = 0;           // "He" — first word, f0 (subtitle < 0.5 s = f15)
export const DOLLARS_W = 107;    // "dollars." ends f107 (seg 0)
export const EVERY_W = 123;      // "Every" — seg 1 starts
export const ALL_W = 231;        // "all." ends f231 (seg 1)
export const RAKA1_W = 234;      // "Tommy," — RAKA dialog starts (seg 2, Twenty)
export const RAKA1_END = 345;    // "century!" ends f345 (seg 2)
export const TOMMY1_W = 348;     // "Raka," — TOMMY dialog starts (seg 3, briggs)
export const TOMMY1_END = 470;   // "lie." ends f470 (seg 3)
export const IT_W = 473;         // "It" — seg 4 starts (salting)
export const MINE_W = 575;       // "mine." ends f575 (seg 4)
export const THEY_W = 578;       // "They" — seg 5 starts (three techniques)
export const NEEDLE_W = 692;     // "needle." ends f692 (seg 5)
export const TOMMY2_W = 695;     // "Ha!" — TOMMY dialog starts (seg 6, briggs)
export const TOMMY2_END = 821;   // "party!" ends f821 (seg 6)
export const IN_W = 824;         // "In" — seg 7 starts (Bre-X buys land)
export const EXPLODED_W = 980;   // "exploded." ends f980 (seg 7)
export const THIRTY_W = 983;     // "Thirty" — seg 8 starts (shares explode)
export const SEVENTY_W = 1101;   // "seventy." ends f1101 (seg 8)
export const GEOLOGIST_W = 1104; // "Geologist" — seg 9 starts (de Guzman)
export const GOLD2_W = 1218;     // "gold." ends f1218 (seg 9)
export const RAKA2_W = 1221;     // "Tommy," — RAKA dialog starts (seg 10, Twenty)
export const RAKA2_END = 1310;   // "me!" ends f1310 (seg 10)
export const THEN_W = 1313;      // "Then" — seg 11 starts (Freeport checks)
export const ALL2_W = 1419;      // "all." ends f1419 (seg 11)
export const NINE_W = 1422;      // "Nine" — seg 12 starts (helicopter fall)
export const EVERYTHING_W = 1562;// "everything." ends f1562 (seg 12)
export const TOMMY3_W = 1565;    // "All" — TOMMY dialog starts (seg 13, briggs)
export const TOMMY3_END = 1657;  // "ground." ends f1657 (seg 13)
export const LUCKILY_W = 1660;   // "Luckily," — seg 14 starts
export const GONE_W = 1775;      // "gone." ends f1775 (seg 14)
export const CORES_W = 1778;     // "The" — seg 15 starts (cores crushed)
export const RING_W = 1880;      // "ring." ends f1880 (seg 15)
export const LIKE_W = 1883;      // "Like" — seg 16 starts (soup analogy)
export const RESTAURANT_W = 1970;// "restaurant." ends f1970 (seg 16)
export const NEXT_W = 1973;      // "Next" — seg 17 starts (callback + CTA voice)
export const SUBSCRIBE = 2067;   // "Subscribe," (~68.9 s, from words.json)
export const SHARE_LAST = 2100;  // "share." — last word (70.00 s)
// compat aliases (cast.ts/world.ts import some earlier-video names)
export const YEAR156 = 0; export const NAME_LIVES = 0; export const TODAY = SHARE_LAST;
export const CTA = SUBSCRIBE; export const MALUKU = 0; export const SPICE = 0; export const THOMAS = 0;
export const SANIRI_DAY = 0; export const NAME = 0; export const MORNING = 0;
export const WALL = 0; export const FALL_WORD = 0; export const RESIDENT = 0;
export const MARTHA = 0; export const DUTCH300 = 0;
export const HABIS = 0; export const WIPE = 0; export const IMAGINE = 0;
export const ONE_FORT = 0; export const THAT_IS = 0; export const ARREST = 0;
export const BETRAYED_W = 0; export const AGE34 = 0;
export const CLOCK_END = 0; export const NO_W = 0; export const ITSELF = 0;
export const NAME_W = 0; export const CLIMBED = 0; export const FIELD_PHONE = 0; export const DATE_W = 0;
export const EVERY2_W = 0; export const COUNT_W = 0; export const TWO_MIN = 0; export const ONE_W2 = 0;
export const FIVE_COUNT = 0; export const TOOK_W = 0; export const PHONE_RANG = 0; export const MICHEL_TIM = 0;
export const TEST_OVER = 0; export const THATS_W = 0; export const AUG20_W = 0; export const LOST_W = 0;
export const HALF_W = 0; export const TEN_W = 0; export const TEXAS_W = 0; export const ROCKS_W = 0;
export const LIVES_W = 0; export const DAY_LAST = SHARE_LAST;
// legacy dialog names (cast.ts compat)
export const ONE_MORE_W = RAKA1_W; export const THE_ONE_W = RAKA1_END; export const LENA_W = TOMMY1_W; export const WINNING_W = TOMMY1_END;
export const STOPPED = DOLLARS_W; export const JAKE_W = EVERY_W; export const ELEVEN_W = 0;
export const PLAYING_W = ALL_W; export const IN1895_W = RAKA1_W; export const SEEMED_W = RAKA1_END; export const DECIDES_W = TOMMY1_W;
export const THEATER_W = TOMMY1_END; export const RIGGED_W = IT_W; export const MILLION_W = MINE_W; export const ALMOST_W = THEY_W;
export const DIFF_W = NEEDLE_W; export const IN2009_W = TOMMY2_W; export const KEPT_W = TOMMY2_END; export const TRICK_W = IN_W;
export const FOREVER_W = EXPLODED_W; export const WORST_W = THIRTY_W; export const HIGH_W = SEVENTY_W; export const LOSING_W = GEOLOGIST_W;
export const COINS_W = GOLD2_W; export const KEEPS_W = RAKA2_W; export const PLAYING2_W = RAKA2_END;

// ---------------- animated world state ----------------
export const FLASHES: number[] = []; // NO flash in this video (no explosion, no lightning)
/** no flash: always 0. */
export const flashAt = (_f: number): number => 0;
export const flashU = flashAt;
export const fogAt = (_f: number): number => 0;
export const flagDropAt = (_f: number): number => 0;
export const emberAt = (_f: number): number => 0;
export const islandAt = (_i: number, _f: number): number => 0;
/** SHOTGUN BLAST (S1 hook + S5 salting): gold-dust burst from the muzzle to
 *  the wall. 0 = no burst, 1 = full burst. S1: fires f14-26, holds, fades
 *  f100-120. S5: miner fires f500-512, holds, fades f560-575. */
export const burstAt = (f: number): number => {
  if (f >= 14 && f < 120) {
    if (f < 26) return smooth((f - 14) / 12);
    if (f < 100) return 1;
    return 1 - smooth((f - 100) / 20);
  }
  if (f >= 500 && f < 575) {
    if (f < 512) return smooth((f - 500) / 12);
    if (f < 560) return 1;
    return 1 - smooth((f - 560) / 15);
  }
  return 0;
};
/** GOLD FLECKS embedded in the tunnel wall (visible after the blast sticks):
 *  S1 from f26 on, S5 from f512 on — they STAY (the wall "becomes a gold mine"). */
export const flecksAt = (f: number): number =>
  (f >= 26 && f < 578) || f >= 512 ? 1 : 0;
/** HELICOPTER ROTOR (S13): spins fast while the helicopter is on screen;
 *  parked (angle 0) otherwise. Angle in radians. */
export const rotorAt = (f: number): number =>
  f >= 1422 && f < 1562 ? (f - 1422) * 0.9 : 0;
/** FALLING FIGURE (S13): a small silhouette drops from the helicopter door
 *  (y 2.0 -> 0.2, f1430-1520) then disappears below the canopy — the camera
 *  NEVER follows it to the ground (no graphic detail). */
export const fallAt = (f: number): { y: number; visible: boolean } => {
  if (f < 1430 || f >= 1522) return { y: 2.0, visible: false };
  const u = smooth((f - 1430) / 90);
  return { y: 2.0 - 1.8 * u, visible: true };
};
/** HAMMER SMASH (S16 macro): 0 = hammer raised over the core, 1 = struck.
 *  Strike f1820-1832; core fragments appear f>=1832. */
export const hammerAt = (f: number): number => {
  if (f < 1778 || f >= 1880) return 0;
  if (f < 1820) return 0;
  if (f < 1832) return smooth((f - 1820) / 12);
  return 1;
};
export const fragmentsAt = (f: number): boolean => f >= 1832 && f < 1880;
/** CORE GLINT (gold vein shimmer on the drill core): pulses 0..1, strongest
 *  while Raka shows it off (S3/S11) and on the table (S2/S10). */
export const glintAt = (f: number): number => {
  const base = 0.35 + 0.3 * Math.abs(Math.sin(Math.PI * 0.8 * (f / FPS)));
  if ((f >= 234 && f < 345) || (f >= 1221 && f < 1310)) return Math.min(1, base + 0.35);
  if ((f >= 123 && f < 231) || (f >= 1104 && f < 1218)) return base;
  return 0;
};
/** SOUP STEAM (S17): 0..1 puffs rising over the bowl. */
export const steamAt = (f: number): number =>
  f >= 1883 && f < 1970 ? 0.5 + 0.5 * Math.abs(Math.sin(Math.PI * 1.1 * (f / FPS))) : 0;
/** GOLD DUST SPRINKLE (S6 insert a + S16 ring shavings): fine gold specks
 *  falling onto the core / into the sample bag. */
export const sprinkleAt = (f: number): number =>
  (f >= 578 && f < 620) || (f >= 1840 && f < 1880) ? 1 : 0;
/** lip-sync 4.2 Hz: 0 when nobody talks; 0..1 mouth-open amount while RAKA
 *  (seg 2 f234-345, seg 10 f1221-1310, Twenty) or TOMMY (seg 3 f348-470, seg 6
 *  f695-821, seg 13 f1565-1657, briggs) speaks. */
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
/** plain fade-out (S18 tail f2088-2100, like Video 98). */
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
const lerpKeys = (keys: [number, number][], f: number): number => {
  let x = keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [f0, x0] = keys[i - 1], [f1, x1] = keys[i];
    if (f >= f0 && f <= f1) return x0 + (x1 - x0) * smooth((f - f0) / Math.max(1, f1 - f0));
    x = x1;
  }
  return x;
};
// RAKA (on foot, always): POSITION CHANGES ONLY EXACTLY AT SHOT CUTS
// (lesson Video 88 v1). S1 hook in the tunnel mouth (0.2,-5.5) -> S2/S3/S4
// at the sample table (5.5,8.3) -> S5 watching inside the mouth (1.8,-4.5) ->
// S7 at the mouth (1.3,-1.2) -> S10/S11 at the table (5.5,8.3) -> S12
// stepped aside (2.2,-3) -> S14/S15 at the office (-8.6,8.2)/(-7.2,8.0) ->
// S18 back view (0.3,2.5). Off-screen in macros (S6/S16/S17), office wides
// (S8/S9) and the helicopter shot (S13).
const RAKA_X: [number, number][] = [
  [0, 0.2], [123, 0.2], [123, 5.5], [473, 5.5], [473, 1.8], [695, 1.8], [695, 1.3],
  [1104, 1.3], [1104, 5.5], [1313, 5.5], [1313, 2.2], [1565, 2.2], [1565, -8.6],
  [1660, -8.6], [1660, -7.2], [1973, -7.2], [1973, 0.3], [2100, 0.3],
];
const RAKA_Z: [number, number][] = [
  [0, -5.5], [123, -5.5], [123, 8.3], [473, 8.3], [473, -4.5], [695, -4.5], [695, -1.2],
  [1104, -1.2], [1104, 8.3], [1313, 8.3], [1313, -3], [1565, -3], [1565, 8.2],
  [1660, 8.2], [1660, 8.0], [1973, 8.0], [1973, 2.5], [2100, 2.5],
];
export const rakaAt = (f: number): CharState => ({
  x: lerpKeys(RAKA_X, f), y: 0, z: lerpKeys(RAKA_Z, f), mode: "stand",
});
// TOMMY (on foot): S2/S3/S4 at the table (5.3,5.6)/(7.0,6.8) -> S5 inside
// the mouth (2.4,-3.8) -> S7 centre of the mouth (0,-1) -> S14/S15 at the office
// (-7.0,8.4)/(-9.4,9.6) -> S18 back view (1.7,2.7). Off-screen in S1, S6,
// S8-S13, S16-S17.
const TOMMY_X: [number, number][] = [
  [0, 5.3], [234, 5.3], [234, 7.0], [473, 7.0], [473, 2.4], [695, 2.4], [695, 0],
  [1565, 0], [1565, -7.0], [1660, -7.0], [1660, -9.4], [1973, -9.4], [1973, 1.7], [2100, 1.7],
];
const TOMMY_Z: [number, number][] = [
  [0, 5.6], [234, 5.6], [234, 6.8], [473, 6.8], [473, -3.8], [695, -3.8], [695, -1],
  [1565, -1], [1565, 8.4], [1660, 8.4], [1660, 9.6], [1973, 9.6], [1973, 2.7], [2100, 2.7],
];
export const tommyAt = (f: number): CharState => ({
  x: lerpKeys(TOMMY_X, f), y: 0, z: lerpKeys(TOMMY_Z, f), mode: "stand",
});
// THE MINER (S5 only): fires the shotgun at the west wall from (-0.9,-7.5)
// — moved east (v2 -1.5) so the muzzle + burst stay inside the frame.
export const minerAt = (_f: number): CharState => ({ x: -0.9, y: 0, z: -7.5, mode: "stand" });
// DE GUZMAN (S10-S12): head geologist, white shirt + white hard hat, no
// dialog — named only by the narration. Stands north of the sample table.
export const deguzmanAt = (_f: number): CharState => ({ x: 5.5, y: 0, z: 5.6, mode: "stand" });
// FREEPORT TEAM (S12 only): 3 inspectors (white helmets, orange vests)
// entering the tunnel with a test-equipment case.
export const freeportAt = (i: number): CharState => {
  const P: [number, number][] = [[-0.6, -2.2], [0.6, -2.8], [1.6, -1.8]];
  return { x: P[i][0], y: 0, z: P[i][1], mode: "stand" };
};
// INVESTOR CROWD (S8 + S15, 6+ around the office table; S9 cheering under
// the chart board). All 2.98D, varied suits, fixed spots.
export const INVESTORS: [number, number][] = [
  [-9.8, 7.8], [-6.4, 7.6], [-10.2, 9.8], [-5.8, 10.2], [-9.2, 11.0], [-6.8, 11.2],
];
export const INVESTORS_S9: [number, number][] = [
  [-10.5, 10.8], [-8, 11.2], [-5.5, 10.8],
];
// HELIPAD CROWD (S13): 6 small figures below the helicopter, looking up.
export const HELI_CROWD: [number, number][] = [
  [14.5, 3.5], [16, 4], [17.5, 3.5], [19, 4], [15, 5], [18.5, 5],
];
// TUNNEL MINERS (S5 background): 2 more miners deeper in the tunnel.
export const TUNNEL_MINERS: [number, number][] = [[1.2, -10.5], [-1.8, -12]];
export const rakaVisible = (f: number): boolean =>
  (f >= 0 && f < 578) || (f >= 695 && f < 824) || (f >= 1104 && f < 1422) ||
  (f >= 1565 && f < 1778) || (f >= 1973 && f < 2100);
export const tommyVisible = (f: number): boolean =>
  (f >= 123 && f < 578) || (f >= 695 && f < 824) || (f >= 1565 && f < 1778) ||
  (f >= 1973 && f < 2100);
export const minerVisible = (f: number): boolean => f >= 473 && f < 578;
export const deguzmanVisible = (f: number): boolean => f >= 1104 && f < 1422;
export const freeportVisible = (f: number): boolean => f >= 1313 && f < 1422;
export const investorsVisible = (f: number): boolean =>
  (f >= 824 && f < 980) || (f >= 983 && f < 1101) || (f >= 1660 && f < 1778);
export const heliCrowdVisible = (f: number): boolean => f >= 1422 && f < 1562;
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
export const hammerK = (f: number): number => hammerAt(f);
export const STRIKE_FRAMES: number[] = [1820];
export const SMITH_X = 5.5; export const SMITH_Z = 7;
export const ANVIL_X = 5.5; export const ANVIL_Z = 7;
export const bartyFallen = (_f: number): boolean => false;
export const emperorAt = (_f: number): CharState => ({ x: 0, y: 0, z: -9.3, mode: "sit" });
export const emperorVisible = (_f: number): boolean => false;
export const historianAt = (_f: number): CharState => ({ x: 5.7, y: 0, z: -0.6, mode: "stand" });
export const historianVisible = (_f: number): boolean => false;
export const messengerAt = (f: number): CharState => rakaAt(f);
export const messengerVisible = (_f: number): boolean => false;
export const messengerRiding = (_f: number): boolean => false;
// S8/S15 investor crowd as a position function (cast.ts crowd loop).
export const CROWD_N = 6;
export const crowdAt_pos = (i: number): [number, number, number] => {
  const P = INVESTORS[i % INVESTORS.length];
  return [P[0], P[1], 0];
};
/** crowd member (i<50) is an investor (compat). */
export const crowdPirate = (i: number): boolean => i < 30;
export const crowdSide = (i: number): boolean => i % 2 === 0;
export const crowdCard = (i: number): string => (i % 3 === 0 ? "LOAD" : i % 3 === 1 ? "DUCK" : "CHEER");
export const CROWD_JOCKEYS: [number, number][] = INVESTORS;

// ---------------- shots ----------------
export type Light = "day" | "golden" | "night" | "silver";
export type Crowd = "hook" | "table" | "debate1" | "debate1b" | "tunnel" | "macro" | "debate2" | "office" | "tracking" | "handoff" | "shout" | "freeport" | "heli" | "debate3" | "crowd" | "mechanism" | "analogy" | "finale";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number; sunAz?: number; sunEl?: number };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 123, light: "day", crowd: "hook", tau: (t) => t },
  { id: 2, a: 123, b: 234, light: "day", crowd: "table", tau: (t) => t },
  { id: 3, a: 234, b: 348, light: "day", crowd: "debate1", tau: (t) => t },
  { id: 4, a: 348, b: 473, light: "day", crowd: "debate1b", tau: (t) => t },
  { id: 5, a: 473, b: 578, light: "day", crowd: "tunnel", tau: (t) => t },
  { id: 6, a: 578, b: 695, light: "day", crowd: "macro", tau: (t) => t },
  { id: 7, a: 695, b: 824, light: "day", crowd: "debate2", tau: (t) => t },
  { id: 8, a: 824, b: 983, light: "day", crowd: "office", tau: (t) => t },
  { id: 9, a: 983, b: 1104, light: "day", crowd: "tracking", tau: (t) => t },
  { id: 10, a: 1104, b: 1221, light: "day", crowd: "handoff", tau: (t) => t },
  { id: 11, a: 1221, b: 1313, light: "day", crowd: "shout", tau: (t) => t },
  { id: 12, a: 1313, b: 1422, light: "day", crowd: "freeport", tau: (t) => t },
  { id: 13, a: 1422, b: 1565, light: "day", crowd: "heli", tau: (t) => t },
  { id: 14, a: 1565, b: 1660, light: "day", crowd: "debate3", tau: (t) => t },
  { id: 15, a: 1660, b: 1778, light: "day", crowd: "crowd", tau: (t) => t },
  { id: 16, a: 1778, b: 1883, light: "day", crowd: "mechanism", tau: (t) => t },
  { id: 17, a: 1883, b: 1973, light: "golden", crowd: "analogy", tau: (t) => t },
  { id: 18, a: 1973, b: TOTAL, light: "golden", crowd: "finale", tau: (t) => t, sunAz: -8, sunEl: 8 }, // sun LOW in the WEST (-x), ~8 deg off the camera axis: INSIDE the 9:16 frame
];
/** HARD CUT semua kecuali 1 dissolve di bawah (day -> golden S16->S17).
 *  XFADE lama (kosong) dipertahankan sebagai kompat impor. */
export const XFADE: Record<number, number> = {};

export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
/** light is per-FRAME (changes only on cuts): "day" S1-S16, "golden" S17-S18. */
export const lightAt = (f: number): Light => (f >= 1883 ? "golden" : "day");
/** DISSOLVE day->golden (S16 -> S17, cut f1883, 30 f post-cut): siang ke
 *  golden hour tanpa lompatan mentah (aturan luminance: tidak ada lonjakan
 *  >40 antar detik). Layer BAWAH = shot baru (alpha 1, dibekukan di frame cut
 *  selama f<cut, lalu hidup), layer ATAS = shot lama (alpha 1->0, hidup
 *  sampai cut lalu dibekukan di cut-1). */
export type LayerDef = { id: number; alpha: number; frame: number };
export const DISSOLVES: { cut: number; from: number; to: number; dur: number; start: number }[] = [
  { cut: 1883, from: 16, to: 17, dur: 30, start: 1883 }, // S16 mechanism -> S17 golden soup (post-cut)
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
/** DAWN BLEND: selama dissolve siang->golden (f1883-1913) kedua layer HARUS
 *  memakai tone yang sama — campuran day->golden, LINEAR dari frame GLOBAL. */
export const dawnBlendAt = (f: number): number => {
  if (f < 1883 || f >= 1913) return 0;
  return (f - 1883) / 30;
};

// ---------------- angle plan (camera3d — GAYA KAMERA BARU full aktif) ----------------
export const BEATS: Beat[] = [
  { id: 1, kind: "hook" },
  { id: 2, kind: "establishing" },
  { id: 3, kind: "emosi" },
  { id: 4, kind: "emosi" },
  { id: 5, kind: "aksi" },
  { id: 6, kind: "aksi" },
  { id: 7, kind: "emosi" },
  { id: 8, kind: "klimaks" },
  { id: 9, kind: "aksi" },
  { id: 10, kind: "aksi" },
  { id: 11, kind: "klimaks" },
  { id: 12, kind: "klimaks" },
  { id: 13, kind: "emosi" },
  { id: 14, kind: "establishing" },
  { id: 15, kind: "aksi" },
  { id: 16, kind: "emosi" },
  { id: 17, kind: "klimaks" },
  { id: 18, kind: "penutup" },
];
export const ANGLE_PLAN_AUTO: AngleChoice[] = anglePlan(BEATS);
export const ANGLE_PLAN: { id: number; angle: string; move: string; note: string }[] = [
  { id: 1, angle: "low", move: "lowAngle", note: "hook — RAKA BIG (60-70%+) aims the old shotgun at the tunnel wall, gold dust bursts from the muzzle" },
  { id: 2, angle: "medium 3/4", move: "pushIn3d (az -15, dist 4.6->4.0, fov 48)", note: "sample table — Raka sets the glowing drill core down; Tommy behind, sceptical" },
  { id: 3, angle: "medium two-shot", move: "pushIn3d (az -20)", note: "debate 1 — RAKA dialog (lip-sync) holds the core high, proud; Tommy arms crossed" },
  { id: 4, angle: "medium", move: "pushIn3d (az 18)", note: "debate 1b — TOMMY dialog (lip-sync) points at the core, then at the shotgun; Raka bows briefly" },
  { id: 5, angle: "wide tunnel", move: "pushIn3d (az 0, dist 8->7.5, fov 52)", note: "definition — miner fires the shotgun at the rock wall; TILT FOLLOWS the gold dust to the wall (Storm Oil style)" },
  { id: 6, angle: "macro", move: "whip expoInOut between 3 inserts", note: "three techniques — (a) dust sprinkled on a core, (b) syringe injects gold chloride, (c) gold hidden in a cigarette" },
  { id: 7, angle: "medium", move: "pushIn3d (az -12)", note: "debate 2 — TOMMY dialog (lip-sync) at the mine mouth, laughing + dismissive wave, layered jungle behind" },
  { id: 8, angle: "wide crane", move: "pushIn3d (az 170, elev 12)", note: "office — 6+ investors crowd the big table, sign the 1993 papers; the chart starts rising behind" },
  { id: 9, angle: "side-tracking", move: "trackingSide (speed = chart rise)", note: "chart explodes — camera tracks along the board: 30 cents -> $250, 30M oz -> 60M -> 70M; investors cheer below" },
  { id: 10, angle: "low tracking", move: "pushIn3d (az -18)", note: "handoff — Raka passes the glowing core to de Guzman (white shirt + white hard hat); stack of cores behind" },
  { id: 11, angle: "close-up", move: "snap expoOut to close-up (t80 0,23), settle spring", note: "shout — RAKA dialog (lip-sync) 'They'll name a mountain after me!', core raised, gold glint on his face" },
  { id: 12, angle: "wide", move: "pushIn3d + whip to the test table", note: "Freeport arrives — white helmets + orange vests enter the tunnel with test cases; the new test core does NOT glint (plain stone)" },
  { id: 13, angle: "high angle crane", move: "craneUp (h 6->10, dist 12)", note: "helicopter — Bell 206 on the jungle clearing, rotor spinning; a small figure falls from the door (far, no graphic detail)" },
  { id: 14, angle: "medium two-shot", move: "pushIn3d (az 160)", note: "debate 3 — TOMMY dialog (lip-sync) doubt turns to understanding; Raka holds the PLAIN core; empty office behind" },
  { id: 15, angle: "wide pull-back", move: "pushIn3d (dist 7.5->8.5)", note: "luckily/unlucky — 6+ investors crowd the empty table, hands reaching for the falling chart; Tommy shrugs" },
  { id: 16, angle: "macro orbit", move: "orbit3d (r 2.0, arc 40)", note: "mechanism — BIG drill core on the field table; the HAMMER SMASHES it (action must be seen); insert: wedding ring filed, shavings fall" },
  { id: 17, angle: "macro", move: "pushIn3d (az -25, dist 1.6->1.2)", note: "analogy — soup bowl steaming; a hand sprinkles salt, then lifts the golden spoon; warm kitchen + jungle window" },
  { id: 18, angle: "slow push-in (REST)", move: "pushIn3d then STATIC f2030-2100", note: "callback — Raka from BEHIND (full back, yellow hard hat) gazing at the mine mouth + golden sunset over the canopy; Tommy beside holding the plain core; CTA VOICE; ONE TRUE REST >=1 s before CTA" },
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
// S1 hook — LOW ANGLE CU on RAKA (0.2,-5.5) inside the tunnel mouth, dist 2.4 m,
// fov 48: visible height ~2.05 m at the subject, RAKA (2.16 m) fills ~65-70%
// of frame height; the shotgun points at the east wall, gold dust bursts
// from the muzzle; timber supports + lamps behind. Camera LEVEL (height 1.0
// = lookY 1.15) from the south-east (az 55) so his front + the gun read.
const S1 = toCamFn(lowAngle([0.2, 0, -5.5], 2.4, 1.0, { azDeg: 35, lookY: 1.15, fov: 48, creep: 0.08 }), 0, 123);
// S2 — MEDIUM 3/4 from the south-west (az -15, dist 4.6->4.0, fov 48): RAKA
// at the sample table sets the glowing core down; TOMMY behind the table;
// map + sample bags behind. Target = the table so BOTH stay in frame.
const S2 = toCamFn(pushIn3d([5.5, 0, 7.0], 4.6, 4.0, 3.2, { azDeg: -15, elevDeg: 6, lookY: 1.1, fov: 48 }), 123, 111);
// S3 — MEDIUM TWO-SHOT (az -20): RAKA dialog (lip-sync) holds the core high,
// proud; TOMMY arms crossed, sceptical.
const S3 = toCamFn(pushIn3d([6.2, 0, 7.6], 4.2, 3.8, 3.0, { azDeg: -20, elevDeg: 5, lookY: 1.2, fov: 46 }), 234, 114);
// S4 — MEDIUM on TOMMY (az 18, the mirror of S3): TOMMY dialog (lip-sync)
// points at the core, then at the shotgun on the wall; RAKA bows briefly.
const S4 = toCamFn(pushIn3d([7.0, 0, 6.8], 3.6, 3.2, 2.9, { azDeg: 18, elevDeg: 5, lookY: 1.2, fov: 46 }), 348, 125);
// S5 — WIDE TUNNEL from the south (az 0, dist 5.5->5.0, elev 8, fov 46): the
// miner fires the shotgun at the west wall in profile; the gold dust TILT
// follows the burst to the wall; timber supports + rails + lamps along the
// tunnel; Raka + Tommy watch from inside the mouth at the frame edge.
const S5 = toCamFn(pushIn3d([-1.2, 0, -8.5], 5.5, 5.0, 3.4, { azDeg: 0, elevDeg: 8, lookY: 1.4, fov: 46 }), 473, 105);
// S6 — MACRO, three inserts on the sample table, whipped between (8 f
// transitions): (a) dust sprinkled on the core (az -30, elev 35), (b) the
// syringe injecting the core (az 10, elev 35), (c) gold hidden in a
// cigarette falling into a sample (az 45, elev 35). All dist 1.4->1.1.
const S6a = toCamFn(pushIn3d([5.5, 0, 7.0], 1.4, 1.1, 1.2, { azDeg: -30, elevDeg: 35, lookY: 0.9, fov: 44 }), 578, 42);
const S6b = toCamFn(pushIn3d([5.5, 0, 7.0], 1.4, 1.1, 1.2, { azDeg: 10, elevDeg: 35, lookY: 0.9, fov: 44 }), 620, 36);
const S6c = toCamFn(pushIn3d([5.5, 0, 7.0], 1.4, 1.1, 1.2, { azDeg: 45, elevDeg: 35, lookY: 0.9, fov: 44 }), 656, 39);
// S7 — MEDIUM on TOMMY at the mine mouth (az -12): TOMMY dialog (lip-sync)
// laughs + waves dismissively; the layered jungle stands behind him.
const S7 = toCamFn(pushIn3d([0, 0, -1.0], 4.2, 3.8, 3.0, { azDeg: -12, elevDeg: 5, lookY: 1.2, fov: 46 }), 695, 129);
// S8 — WIDE OFFICE from the NORTH (az 170, elev 12, dist 9->8, fov 52):
// the big table + 6+ investors signing; the chart board rises behind them
// (south). Camera north so the board is BEHIND the table, never between
// the lens and the people.
const S8 = toCamFn(pushIn3d([-8, 0, 10.5], 9.0, 8.0, 4.5, { azDeg: 170, elevDeg: 12, lookY: 1.2, fov: 52 }), 824, 159);
// S9 — SIDE TRACKING along the chart board (dir +x, speed 1.6 m/s, side
// "left" = camera NORTH of the board at z 8, looking south): the red line
// climbs 30 cents -> $250, numbers 30M -> 60M -> 70M appear in order;
// investors cheer below the board.
const S9 = toCamFn(trackingSide([-11, 0, 12.5], 1.6, 3.9, { dir: "x", sideDist: 4.5, side: "left", eyeH: 1.8, lookY: 1.5, fov: 40 }), 983, 121);
// S10 — LOW TRACKING push-in on the sample table (az -18, dist 4.4->3.8):
// Raka hands the glowing core to de Guzman (white shirt + white hard hat);
// a stack of other cores behind.
const S10 = toCamFn(pushIn3d([5.5, 0, 7.0], 4.4, 3.8, 3.2, { azDeg: -18, elevDeg: 4, lookY: 1.1, fov: 46 }), 1104, 117);
// S11 — CLOSE-UP on RAKA (az -8, dist 3.0->2.4, fov 44): snap to close-up
// in 24 f (t80 0.23 of the 89 f shot), then settle with a slow creep.
// RAKA dialog (lip-sync) "They'll name a mountain after me!", core raised,
// gold glint on his face.
const S11a = toCamFn(pushIn3d([5.5, 0, 8.3], 3.0, 2.4, 0.8, { azDeg: -8, elevDeg: 8, lookY: 1.3, fov: 44 }), 1221, 24);
const S11b = toCamFn(pushIn3d([5.5, 0, 8.3], 2.4, 2.2, 2.2, { azDeg: -8, elevDeg: 8, lookY: 1.3, fov: 44 }), 1245, 68);
// S12 — FREEPORT: wide from the south-east (az 15, dist 8->7.5, fov 52) as
// the white-helmet team enters the tunnel; whip (10 f) to the test table
// (az -15, dist 3.5->3.0) where the new test core lies PLAIN (no glint).
const S12a = toCamFn(pushIn3d([0, 0, -5], 8.0, 7.5, 3.5, { azDeg: 15, elevDeg: 10, lookY: 1.3, fov: 52 }), 1313, 57);
const S12b = toCamFn(pushIn3d([5.5, 0, 7.0], 3.5, 3.0, 2.0, { azDeg: -15, elevDeg: 8, lookY: 1.0, fov: 46 }), 1370, 52);
// S13 — HIGH ANGLE CRANE over the helipad (h 6->10, dist 12, az 30, fov 50):
// the Bell 206 on the clearing, rotor spinning; the small crowd below
// looks up; the falling figure drops from the door (far, no detail).
const S13 = toCamFn(craneUp([17, 0, 0], 6.0, 10.0, 4.7, { dist: 12, azDeg: 30, lookY: 0.5, fov: 50 }), 1422, 143);
// S14 — MEDIUM TWO-SHOT at the office (az 160): TOMMY dialog (lip-sync)
// doubt turns to understanding; Raka holds the PLAIN core; the empty
// office behind (overturned chair, scattered papers, fallen chart).
const S14 = toCamFn(pushIn3d([-7.8, 0, 8.3], 4.4, 4.0, 3.0, { azDeg: 160, elevDeg: 5, lookY: 1.2, fov: 46 }), 1565, 95);
// S15 — PULL-BACK (dist 7.5->8.5, fov 52): Raka FRONT-CENTRE holding the
// plain core, Tommy shrugging beside him; 6+ investors crowd the empty
// table, hands reaching for the falling chart.
const S15 = toCamFn(pushIn3d([-8, 0, 10.5], 7.5, 8.5, 3.8, { azDeg: 170, elevDeg: 10, lookY: 1.2, fov: 52 }), 1660, 118);
// S16 — MACRO ORBIT around the sample table (r 2.0, height 1.5, arc 40 deg,
// startAz -10): the BIG drill core in the middle of the frame; the HAMMER
// SMASHES it (hammerAt), fragments scatter; insert: the wedding ring filed,
// shavings fall into the sample bag.
const S16 = toCamFn(orbit3d([5.5, 0, 7.0], 2.0, 1.5, 40, 3.5, { startAzDeg: -10, lookY: 0.95, fov: 44 }), 1778, 105);
// S17 — MACRO push-in on the soup bowl (az -25, elev 25, dist 1.6->1.2,
// fov 44): the steaming bowl; a hand sprinkles salt, then lifts the golden
// spoon; warm kitchen + jungle window behind.
const S17 = toCamFn(pushIn3d([1.5, 0, 9.5], 1.6, 1.2, 2.0, { azDeg: -25, elevDeg: 25, lookY: 0.95, fov: 44 }), 1883, 90);
// S18 — FINALE: slow push-in from the south (az 12, dist 6.5->6.0, fov 46)
// to RAKA from BEHIND (full back, yellow hard hat) + TOMMY beside him,
// gazing at the mine mouth + golden sunset over the canopy; then ONE TRUE
// REST: the camera is STATIC f2030-2100 (dist 6.0 = dist 6.0, no creep,
// no float) before the CTA. Dist 6.0 (not 3.6): the two 1.23 m-wide cards
// 1.4 m apart need 5+ m of frame — at 3.6 m both were cut at the edges
// (template lesson, stills v3).
const S18a = toCamFn(pushIn3d([1.0, 0, 2.6], 6.5, 6.0, 1.9, { azDeg: 12, elevDeg: 4, lookY: 1.3, fov: 46 }), 1973, 57);
const S18b = toCamFn(pushIn3d([1.0, 0, 2.6], 6.0, 6.0, 1.9, { azDeg: 12, elevDeg: 4, lookY: 1.3, fov: 46 }), 2030, 70);

const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: S1 }],
  2: [{ f: 123, s: S2 }],
  3: [{ f: 234, s: S3 }],
  4: [{ f: 348, s: S4 }],
  5: [{ f: 473, s: S5 }],
  6: [{ f: 578, s: S6a }, { f: 620, dur: 8, s: S6b }, { f: 656, dur: 8, s: S6c }],
  7: [{ f: 695, s: S7 }],
  8: [{ f: 824, s: S8 }],
  9: [{ f: 983, s: S9 }],
  10: [{ f: 1104, s: S10 }],
  11: [{ f: 1221, s: S11a }, { f: 1245, dur: 10, s: S11b }],
  12: [{ f: 1313, s: S12a }, { f: 1370, dur: 10, s: S12b }],
  13: [{ f: 1422, s: S13 }],
  14: [{ f: 1565, s: S14 }],
  15: [{ f: 1660, s: S15 }],
  16: [{ f: 1778, s: S16 }],
  17: [{ f: 1883, s: S17 }],
  18: [{ f: 1973, s: S18a }, { f: 2030, s: S18b }],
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
