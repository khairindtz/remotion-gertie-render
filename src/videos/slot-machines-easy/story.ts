// Timeline of Video 92 — "The Science Behind Slot Machines" (Ricks Clips #124, True Toon Tales).
// Our version of Ricks Clips "The Science Behind Slot Machines"
// (https://www.youtube.com/watch?v=CJwgTrfrHL0, 2026-10-15, 0:31, Mikro).
// Beat + shot order + framing + pacing follow the Ricks pattern (hook mustahil
// -> masalah tokoh -> sejarah singkat -> mekanisme tersembunyi -> twist otak ->
// punchline produk); the script is ORIGINAL words, NOT a copy of the original
// narration. Facts (verified, see SCRIPT.md): Liberty Bell 1895, Charles Fey,
// San Francisco, 3 reels, 1 lever; RNG decides in a millisecond, reels are
// theater; weighted virtual reel, jackpot ~1 in 50 million (Megabucks);
// near-miss: Reid 1986, Clark et al. 2009 Neuron 61(3) 481-490 (ventral
// striatum lights up like a win); Skinner pigeons 1950s, variable-ratio
// reinforcement (Ferster & Skinner 1957); Fiorillo, Tobler & Schultz 2003
// Science 299, 1898-1902 (dopamine fires hardest at ~50% uncertainty); LDW
// (Dixon et al.); house edge ~10 cents per dollar (RTP typical 85-92%).
// JAKE + LENA are FICTIONAL characters created for this script — their numbers
// ("eleven spins", "forty dollars", "three") are dramatization, not data.
// Vertical 9:16, 720x1280, 30 fps, 2147 frames (71.58 s; mix-repo.wav 71.581 s,
// 291 words heard, last word "share." ends f2147; fade f2135-2147).
// DURATION DECISION (coordinator, 6 Dec 2026): 71.58 s is 1.58 s over the
// 55-70 s gate — ACCEPTED as-is, precedent Video 86 (72.90 s) accepted by
// Kondo as-is; cutting words would weaken the script.
// ONE casino floor (S1-S2, S4-S6, S8, S10-S14) + 1895 saloon (S3) + fMRI lab
// 2009 (S7) + Skinner lab 1950s (S9). Hard cuts between shots. NO visual end
// card — CTA is VOICE ONLY over the closing scene (S14), then a plain fade out.
// Shots timed to words.json (~/cartoon-shorts-10/slot-machines/voice-en/).
// Camera grammar = REFERENSI Ricks Clips (mostly statis + slow push-in + HARD CUT)
// INSIDE the new 3D camera style (Kondo 6 Des 2026 ~04:03 WIB — FULL AKTIF):
// 3 layers per shot (foreground + midground + background), >=5 angles, no two
// consecutive shots from the same angle, helpers from ./camera3d.ts (vendored
// copy of src/assets/camera/camera3d.ts — the composition is self-contained).
// DIALOG (Kondo 6 Des 2026 ~14:15 WIB — KARAKTER HARUS BERBICARA): JAKE speaks
// (voice Briggs) in seg 7 ("One more spin. I can feel it. This one's the
// one.", f1124-1180); LENA speaks (voice Aria) in seg 11 ("Jake. You put in
// forty dollars. You won back three. That's not winning.", f1726-1823).
// Lip-sync 4.2 Hz while either of them talks (talkAt); mouth closed otherwise.
// 2.98D v2 (Kondo 6 Des 2026 ~16:30 WIB, DISETUJUI — standar karakter): every
// character draw is wrapped in apply298 v2 (toon.ts, copied unchanged from
// Video 91 — top-light 0.62 + head-ball + torso trio + terminator + core
// shadow 0.40 + reflected 0.32 + crisp rim 0.85 + AO 0.20-0.22) and the pool
// key carries `|298`.
//
// WORLD LAYOUT (metres, y=0 floor, cameras mostly south (+z) looking north (-z)):
// - CASINO (x -10..10, z -8..12): red patterned carpet, hero slot machine at
//   (0,-0.6) facing south, JAKE sits on a chrome stool at (0,0.55) facing
//   north into the machine; side table + coin cup at (0.9,1.6) (foreground);
//   back row of 6 machines at z=-6 (x -6..6); side rows at x=+-7.5 (z -2,0.5,3)
//   facing inward; neon wall panels + hanging lamps; coin tray + vault box.
// - SALOON 1895 (x 14..26, z -8..6): wood floor, bar counter along the north
//   wall (z=-5), Liberty Bell on the counter at (20,-4.5), FEY at (20,-3.2)
//   facing south, tool wall, window, bottles, round table + stools.
// - SCANNER LAB 2009 (x -26..-14, z -8..6): white floor, MRI tube at (-20,1.5)
//   along z, patient lying on the bed (Fx card), monitor on the north wall at
//   (-20,-5.5) showing the glowing reward centre, CLARK at (-18.5,-3.0).
// - SKINNER LAB 1950s (x -26..-14, z 12..24): table at (-20,18) with the
//   Skinner box (lever + lamp + food cup), white PIGEON pecking inside,
//   SKINNER at (-19.5,19.0) with a notebook.
// - VIRTUAL REEL STRIP (S5): giant strip lying on the casino floor RUNNING
//   NORTH-SOUTH (x -3.7..-1.3, z 0..7 — 9:16 reads depth as length), one gold
//   jackpot symbol at the far (north) end; JAKE stands small at that end
//   (-2.5,-0.3), looking down the strip toward the camera.
// - DOPAMINE SCALE (S10): brass balance scale on a table at (3.5,-2.5), two
//   equal coin stacks + a gauge with a trembling needle + a glowing blue
//   brain; JAKE sits in the background at his machine.
// - JAKE sits facing north (+z is south, toward the cameras) INTO the
//   machine — his BACK is to the cameras (v2, Kondo 6 Des 2026 ~17:54 WIB:
//   pemain slot duduk menghadap mesin, punggung ke penonton). The stool is
//   round and BACKLESS; the machine is NORTH of him. Stool seat y 0.45-0.52,
//   JAKE's seated crown 1.34 (bodyBack "sit" — geometri SAMA dengan
//   bodyFront "sit"). In face shots (S1 hook, S6b reaction, S8 dialog) his
//   HEAD turns 3/4 to the camera (bodyBack look 0.85) so the face + lip-sync
//   still read; in non-dialog seated shots (S2/S11/S14) full back.
//
// 14 SHOT (14 narration segments = 14 shots, storyboard 1:1):
// S1 hook f0-87: LOW ANGLE CU — JAKE BIG (60-70%+) seated at the hero machine,
//   BACK to camera, head turned 3/4 so the face reads; right arm reaching to
//   press the red SPIN button; reels spinning blurred behind-right of him.
//   First subtitle word "He" at f0 (0.5 s = f15).
// S2 f87-238: MEDIUM 3/4 — JAKE seated on the STOOL (visible + butt contact),
//   BACK to camera, watching the reels stop losing; coin stack thinning beside
//   him; crowd of players behind (MANY, whole), backs to camera at their machines.
// S3 f238-425: WIDE -> MEDIUM — 1895 saloon: CHARLES FEY (apron + moustache +
//   bowler) assembling the Liberty Bell (brass reels + big lever + bell);
//   he pulls the lever, the bell rings.
// S4 f425-582: MACRO CLOSE-UP — JAKE's finger on SPIN; hard cut to the RNG
//   chip glowing green inside the machine; back to the reels turning slowly
//   like puppets.
// S5 f582-787: HIGH ANGLE — the giant virtual reel strip on the
//   floor, one gold jackpot symbol at its far end; JAKE small at that end.
// S6 f787-909: CLOSE-UP 3/4 — reel window: 7 - 7 - third reel stops one
//   symbol short (cherry); hard cut to JAKE's tense face, eyes wide — head
//   turned 3/4 to the camera, body still facing the machine.
// S7 f909-1124: MEDIUM OTS — 2009 lab: player lying in the fMRI scanner,
//   OTS from CLARK's shoulder to the monitor (reward centre glowing orange
//   on a near-miss); cut to the patient in the tube.
// S8 f1124-1183: CLOSE-UP — JAKE dialog (lip-sync 4.2 Hz): "One more spin…"
//   confident grin on the TURNED 3/4 face; his right arm extends to press
//   SPIN again at the end (no lever — modern video slots have none; only the
//   Liberty Bell in S3 has a lever).
// S9 f1183-1352: WIDE — Skinner lab 1950s: white PIGEON in the Skinner box
//   pecking the lever; lamp lights at random; food pellets drop; SKINNER
//   notes it in his book.
// S10 f1352-1564: MEDIUM 3/4 PUSH-IN — brass balance scale, two coin stacks
//   perfectly EQUAL (fifty-fifty as OBJECTS, no on-screen text); gauge needle
//   trembling at centre; blue brain pulsing beside it. (JAKE is NOT in this
//   shot's frame — the scale table fills it; he returns in S11.)
// S11 f1564-1726: WIDE CASINO — JAKE's machine ERUPTS in celebration (strobe
//   lights, coin rain) — IRONY: his coin cup is nearly empty (LDW); JAKE,
//   back to camera, raises one arm half-cheering; crowd behind cheers at
//   their machines (MANY, whole).
// S12 f1726-1826: MEDIUM TWO-SHOT — LENA dialog (lip-sync 4.2 Hz) beside
//   seated JAKE: JAKE's empty wallet open in her hand + three coins in her
//   palm; JAKE, back to camera, head BOWED down.
// S13 f1826-1962: HIGH ANGLE WIDE — casino floor from above: rows of machines
//   + players (MANY, whole — centre floor; the outer side rows sit just
//   outside this 9:16 frame, accepted); house edge as OBJECTS — of 10 coins,
//   9 slide back to the player, 1 drops into the machine vault.
// S14 f1962-2147: SLOW PUSH-IN CU — JAKE from BEHIND (v2: punggung penuh,
//   tanpa dialog — the knowing smile is now VOICE + golden light only, see
//   PROGRESS.md), warm golden casino behind; CTA VOICE over this scene (no UI);
//   fade out f2135-2147.
//
// ANGLE PLAN (camera3d anglePlan):
// S1 low (lowAngle) | S2 medium 3/4 push-in | S3 wide->medium push-in |
// S4 macro + cutaway | S5 high | S6 CU 3/4 | S7 OTS -> medium |
// S8 CU | S9 wide->medium | S10 medium 3/4 push-in | S11 wide |
// S12 medium two-shot | S13 high wide | S14 slow push-in CU.
// 10 distinct angles, no two consecutive the same.
//
// RIG CHECK: slot machine hero (3 reels + SPIN + credit display + lever on
// the Liberty Bell) — BISA (buildSlotMachines.ts, refs slot-modern-front.jpg,
// slot-button-panel.png, slot-reels-closeup.webp); stool visible + contact —
// BISA (stool 3D + bodyFront "sit"); RNG chip cutaway — BISA (chipFx card);
// virtual reel strip — BISA (stripFx flat card, gold jackpot symbol);
// near-miss 7-7-cherry — BISA (reelFx); fMRI scanner + monitor glow — BISA
// (buildSlotMachines + monitorFx); JAKE dialog lip-sync — BISA (talkAt 4.2 Hz,
// mouth "O" override); pigeon pecking — BISA (pigeonFx, peck cycle); balance
// scale + gauge + brain — BISA (scale 3D + gaugeFx + brainFx); LDW coin rain
// — BISA (coinRainFx); LENA dialog + wallet + 3 coins — BISA (walletFx);
// house edge 10 coins — BISA (coins3D + vault); CTA voice, no UI — BISA
// (no end card component anywhere in the tsx).
import {
  lowAngle, highAngle, pushIn3d, ots, toCamFn,
  anglePlan,
} from "./camera3d";
import type { Beat, AngleChoice } from "./camera3d";

export const FPS = 30;
export const TOTAL = 2147; // 71.58 s; voice ends f2147 ("share."), fade f2135-2147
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
export const JAKE_HOME: [number, number] = [0, 0.55];   // JAKE + stool + hero machine
export const MACHINE_POS: [number, number] = [0, -0.6]; // hero slot machine (faces south)
export const STOOL_POS: [number, number] = [0, 0.55];   // chrome casino stool
export const FEY_HOME: [number, number] = [20, -3.2];   // Charles Fey in the saloon
export const BELL_POS: [number, number] = [20, -4.5];   // Liberty Bell on the bar counter
export const CLARK_HOME: [number, number] = [-18.5, -3.0]; // Luke Clark in the scanner lab
export const MRI_POS: [number, number] = [-20, 1.5];    // fMRI tube + patient bed
export const MONITOR_POS: [number, number] = [-20, -5.5]; // lab monitor (reward glow)
export const SKINNER_HOME: [number, number] = [-19.5, 19.0]; // B.F. Skinner (table south-east corner — was (-18,19.5), cut off at the right edge in brute f1250; moved again: at dist 5.5 he was still cut off)
export const SKINNER_BOX: [number, number] = [-20, 18]; // Skinner box on the table
export const STRIP_POS: [number, number] = [-2.5, 3.5]; // virtual reel strip centre (runs north-south)
export const SCALE_POS: [number, number] = [3.5, -2.5]; // dopamine balance scale table
export const VAULT_POS: [number, number] = [2.5, 1.8];  // house-edge vault + coins
export const LENA_POS: [number, number] = [1.0, 0.9];   // LENA standing beside JAKE (S12)
// compat names (world.ts/cast.ts import some earlier-video names)
export const CAMP: [number, number] = [0, -3];
export const TABLE_POS: [number, number] = SCALE_POS;
export const CHAIR_POS: [number, number] = STOOL_POS;
export const TENT_POS: [number, number] = [0, -5];
export const CALENDAR_POS: [number, number] = [0, -7.9];
export const SURFACE: [number, number] = [0, 15.5];
export const TEXAS: [number, number] = [20, -2];
export const MOUTH: [number, number] = [0, 8];
export const SIFFRE_HOME: [number, number] = JAKE_HOME;
export const TIM_HOME: [number, number] = LENA_POS;

// ---------------- story beats (frames at 30 fps, from words.json) ----------------
// Shot boundaries = segment starts (segments.json): each shot starts exactly
// when its narration segment starts; shot ends where the next segment starts.
export const HOOK_END = 87;    // seg 1 ends ("stopped." ends f84)
export const HE_W = 0;          // "He" — first word, f0 (subtitle < 0.5 s = f15)
export const STOPPED = 84;      // "stopped." ends f84 (seg 0)
export const JAKE_W = 87;       // "Jake" — seg 1 starts
export const ELEVEN_W = 99;     // "11" (3.3 s)
export const PLAYING_W = 235;   // "playing." ends f235 (seg 1)
export const IN1895_W = 238;    // "In" — seg 2 starts (Fey 1895)
export const SEEMED_W = 422;    // "seemed." ends f422 (seg 2)
export const DECIDES_W = 425;   // "A" — seg 3 starts (RNG)
export const THEATER_W = 579;   // "theater." ends f579 (seg 3)
export const RIGGED_W = 582;    // "And" — seg 4 starts (virtual reel)
export const MILLION_W = 784;   // "million." ends f784 (seg 4)
export const ALMOST_W = 787;    // "Then" — seg 5 starts (near-miss)
export const DIFF_W = 906;      // "difference." ends f906 (seg 5)
export const IN2009_W = 909;    // "In" — seg 6 starts (Clark 2009)
export const KEPT_W = 1121;     // "playing." ends f1121 (seg 6)
export const ONE_MORE_W = 1124; // "One" — JAKE dialog starts (seg 7, Briggs)
export const THE_ONE_W = 1180;  // "one." ends f1180 (seg 7)
export const TRICK_W = 1183;    // "It's" — seg 8 starts (Skinner)
export const FOREVER_W = 1349;  // "forever." ends f1349 (seg 8)
export const WORST_W = 1352;    // "Here's" — seg 9 starts (dopamine 50%)
export const HIGH_W = 1561;     // "high." ends f1561 (seg 9)
export const LOSING_W = 1564;   // "Losing" — seg 10 starts (LDW)
export const COINS_W = 1723;    // "coins." ends f1723 (seg 10)
export const LENA_W = 1726;     // "Jake." — LENA dialog starts (seg 11, Aria)
export const WINNING_W = 1823;  // "winning." ends f1823 (seg 11)
export const KEEPS_W = 1826;    // "The" — seg 12 starts (house edge)
export const PLAYING2_W = 1959; // "playing." ends f1959 (seg 12)
export const NEXT_W = 1962;     // "So" — seg 13 starts (finale + CTA voice)
export const SUBSCRIBE = 2080;  // "subscribe," (~69.3 s)
export const SHARE_LAST = 2147; // "share." — last word (71.58 s)
// compat aliases (cast.ts/world.ts import some earlier-video names)
export const YEAR156 = 0; export const NAME_LIVES = 0; export const TODAY = SHARE_LAST;
export const CTA = SUBSCRIBE; export const MALUKU = 0; export const SPICE = 0; export const THOMAS = 0;
export const SANIRI_DAY = 0; export const NAME = 0; export const MORNING = 0;
export const WALL = 0; export const FALL_WORD = 0; export const RESIDENT = 0;
export const MARTHA = 0; export const DUTCH300 = 0;
export const HABIS = 0; export const WIPE = 0; export const IMAGINE = 0;
export const ONE_FORT = 0; export const THAT_IS = 0; export const ARREST = 0;
export const BETRAYED_W = 0; export const AGE34 = 0;
export const IN_W = 0; export const CLOCK_END = 0; export const NO_W = 0; export const ITSELF = 0;
export const NAME_W = 0; export const CLIMBED = 0; export const FIELD_PHONE = 0; export const DATE_W = 0;
export const EVERY_W = 0; export const COUNT_W = 0; export const TWO_MIN = 0; export const ONE_W = 0;
export const FIVE_COUNT = 0; export const TOOK_W = 0; export const PHONE_RANG = 0; export const MICHEL_TIM = 0;
export const TEST_OVER = 0; export const THATS_W = 0; export const AUG20_W = 0; export const LOST_W = 0;
export const HALF_W = 0; export const TEN_W = 0; export const TEXAS_W = 0; export const ROCKS_W = 0;
export const LIVES_W = 0; export const DAY_LAST = SHARE_LAST;

// ---------------- animated world state ----------------
export const FLASHES: number[] = [];
export const flashAt = (_f: number): number => 0;
export const flashU = flashAt;
export const fogAt = (_f: number): number => 0;
export const gateOpenAt = (_f: number): number => 0;
export const flagDropAt = (_f: number): number => 0;
export const emberAt = (_f: number): number => 0;
export const islandAt = (_i: number, _f: number): number => 0;
/** reel spin: S1 all reels blur fast; S2 they stop one by one (cherry-lemon-
 *  BAR); S4 slow puppet spin; S6 reel 3 slows to cherry (7-7-cherry).
 *  Returns the symbol offset (in symbol units) for reel k at frame f. */
export const reelOff = (f: number, k: number): number => {
  if (f < 87) return (f * 0.45 + k * 1.3) % 3; // S1: fast blur
  if (f < 238) { // S2: stop staggered (reel k stops at f 110/140/170)
    const stop = 110 + k * 30;
    if (f >= stop) return [1.4, 2.7, 3.5][k]; // cherry - lemon - BAR (losing)
    return (f * 0.45 + k * 1.3) % 3;
  }
  if (f >= 425 && f < 582) return (f * 0.12 + k * 1.1) % 3; // S4: slow puppet spin
  if (f >= 787 && f < 909) { // S6: reels 1-2 frozen on 7, reel 3 slows to cherry
    if (k < 2) return 0;
    const stop = 830; // VIDEO 92 FIX (stills v2): was 860 — AFTER the S6a->S6b cut at f847, so the frozen 7-7-cherry was never visible in the reel CU; now it reads f830-847, then the cut to JAKE's shocked face lands right on the stop.
    if (f >= stop) return 1; // cherry (one symbol short of 7)
    return (f * 0.3) % 3;
  }
  return (f * 0.05 + k) % 3; // idle elsewhere: slow drift
};
/** RNG chip blink (S4 cutaway, f485-530): green LEDs chase. */
export const chipAt = (f: number): number => {
  if (f < 485 || f >= 530) return 0;
  return 0.5 + 0.5 * Math.sin((f - 485) * 0.9);
};
/** Liberty Bell ring (S3): FEY pulls the lever at f~350, bell swings f350-425. */
export const bellAt = (f: number): number => {
  if (f < 350) return 0;
  if (f >= 425) return 0;
  return Math.sin((f - 350) * 0.55) * (1 - (f - 350) / 75);
};
/** JAKE pulls the machine lever at the end of his dialog (S8, f1160-1183). */
export const leverAt = (f: number): number => {
  if (f < 1160) return 0;
  if (f >= 1183) return 1;
  return smooth((f - 1160) / 23);
};
/** pigeon peck cycle (S9): ~2 pecks per second, head bobs down. */
export const peckAt = (f: number): number => {
  if (f < 1183 || f >= 1352) return 0;
  const ph = (((f - 1183) / 30) * 2) % 1;
  return ph < 0.25 ? Math.sin((ph / 0.25) * Math.PI) : 0;
};
/** fMRI monitor reward glow (S7): ramps up as the near-miss is described. */
export const monitorAt = (f: number): number => {
  if (f < 909 || f >= 1124) return 0;
  if (f < 1000) return smooth((f - 909) / 91) * 0.6;
  return 0.6 + 0.4 * smooth((f - 1000) / 124);
};
/** dopamine gauge needle (S10): trembles around centre (fifty-fifty). */
export const needleAt = (f: number): number => Math.sin(f * 0.7) * 0.12 + Math.sin(f * 1.9) * 0.05;
/** dopamine brain pulse (S10): 1 Hz glow. */
export const brainGlowAt = (f: number): number => {
  if (f < 1352 || f >= 1564) return 0;
  const ph = ((f - 1352) / 30) % 1;
  return ph < 0.2 ? 1 - ph / 0.2 : 0.3 + 0.7 * Math.max(0, 1 - (ph - 0.2) / 0.5);
};
/** LDW coin rain (S11): coins fall f1590-1726, then settle. */
export const coinRainAt = (f: number): number => {
  if (f < 1590 || f >= 1726) return 0;
  return smooth((f - 1590) / 30);
};
/** neon lamp flicker (casino): warm neon breathes slowly, never dark. */
export const neonAt = (f: number): number => 0.85 + 0.15 * Math.sin(f * 0.05);
/** lip-sync 4.2 Hz: 0 when nobody talks; 0..1 mouth-open amount while a
 *  character speaks. Dialog windows from segments.json:
 *  JAKE seg 7 f1124-1180 (Briggs), LENA seg 11 f1726-1823 (Aria). */
export const talkAt = (f: number): number => {
  const talking = (f >= ONE_MORE_W && f < THE_ONE_W) || (f >= LENA_W && f < WINNING_W);
  if (!talking) return 0;
  return 0.35 + 0.65 * Math.abs(Math.sin(Math.PI * 4.2 * (f / FPS)));
};
export const jakeTalking = (f: number): boolean => f >= ONE_MORE_W && f < THE_ONE_W;
export const lenaTalking = (f: number): boolean => f >= LENA_W && f < WINNING_W;
/** plain fade-out (S14 tail f2135-2147, like Video 88/90/91). */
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
// JAKE: seated at his machine (S1-S2, S4, S6, S8, S11-S14) — stands small at
// the north end of the virtual reel strip in S5 only. POSITION CHANGES ONLY
// EXACTLY AT SHOT CUTS (lesson Video 88 v1). Every key pair below is
// [cut-1, old] -> [cut, new].
const JAKE_X: [number, number][] = [
  [0, 0], [581, 0], [582, -2.5], [786, -2.5], [787, 0], [2147, 0],
];
const JAKE_Z: [number, number][] = [
  [0, 0.55], [581, 0.55], [582, -0.3], [786, -0.3], [787, 0.55], [2147, 0.55],
];
export const jakeAt = (f: number): CharState => ({
  x: lerpKeys(JAKE_X, f), y: 0, z: lerpKeys(JAKE_Z, f),
  mode: f >= 582 && f < 787 ? "stand" : "sit",
});
export const jakeVisible = (f: number): boolean => !(f >= 238 && f < 425) && !(f >= 909 && f < 1124) && !(f >= 1183 && f < 1352);
// LENA: only S12, standing beside seated JAKE.
export const lenaAt = (f: number): CharState => ({ x: 1.0, y: 0, z: 0.9, mode: "stand" });
export const lenaVisible = (f: number): boolean => f >= 1726 && f < 1826;
// FEY: only S3, standing at the bar counter in the saloon.
export const feyAt = (f: number): CharState => ({ x: 20, y: 0, z: -3.2, mode: "stand" });
export const feyVisible = (f: number): boolean => f >= 238 && f < 425;
// CLARK: only S7, standing by the monitor in the scanner lab.
export const clarkAt = (f: number): CharState => ({ x: -18.5, y: 0, z: -3.0, mode: "stand" });
export const clarkVisible = (f: number): boolean => f >= 909 && f < 1124;
// SKINNER: only S9, standing by the Skinner box table.
export const skinnerAt = (f: number): CharState => ({ x: -19.5, y: 0, z: 19.0, mode: "stand" });
export const skinnerVisible = (f: number): boolean => f >= 1183 && f < 1352;
// compat (world.ts/cast.ts import some earlier-video names)
export const siffreAt = (f: number): CharState => jakeAt(f);
export const timAt = (f: number): CharState => lenaAt(f);
export const siffreVisible = (f: number): boolean => jakeVisible(f);
export const timVisible = (f: number): boolean => lenaVisible(f);
export const nelsonAt = (f: number): CharState => jakeAt(f);
export const auditorAt = (f: number): CharState => lenaAt(f);
export const leoAt = (f: number): CharState => jakeAt(f);
export const alexAt = (f: number): CharState => lenaAt(f);
export const travelerAt = (f: number): CharState => jakeAt(f);
export const novaAt = (_f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const novaVisible = (_f: number): boolean => false;
export const repAt = (_f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const copyAt = (f: number): CharState => lenaAt(f);
export const walkerAt = (_i: number, _f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const walkerPhase = (_i: number, _f: number): number => 0;
export const pattAt = (f: number): CharState => lenaAt(f);
export const pattPhase = (_f: number): number => 0;
export const hammerK = (_f: number): number => 0;
export const STRIKE_FRAMES: number[] = [];
export const SMITH_X = 0; export const SMITH_Z = 3.4;
export const ANVIL_X = -1.2; export const ANVIL_Z = -0.8;
// crowd: 8 casino players (S2/S11) + 2 more in the S13 high wide = 10.
// Back row: 4 standing between their machines (facing south, chatting —
// front view reads; x ±1.8/±3.2 sit inside the S2/S11 medium frames, the
// outer machines at ±4.5/±6 are unmanned in those shots); side rows: 4
// standing at the side machines in profile (visible in the S13 high wide).
// All whole, all doing something (pressing buttons, holding a coin cup, cheering).
export const CROWD_N = 10;
export const crowdAt_pos = (i: number): [number, number] => {
  const P: [number, number][] = [
    [-3.2, -5.2], [-1.8, -5.2], [1.8, -5.2], [3.2, -5.2], // back row, standing
    [-7.0, -2], [-7.0, 2], [7.0, -2], [7.0, 2],       // side rows, seated
    [-4.0, -5.2], [4.0, -5.2],                            // S13 extra, back row (was ±5.2 — outside the S13 9:16 frame; ±4.0 reads in S11+S13)
  ];
  return P[i % P.length];
};
/** crowd member i: "front" (back row, faces the camera) or "side" (side rows,
 *  profile facing their machine). */
export const crowdSide = (i: number): boolean => i >= 4 && i < 8;
export const crowdCard = (i: number): string => (i % 3 === 0 ? "CUP" : i % 3 === 1 ? "BTN" : "CHEER");

// ---------------- shots ----------------
export type Light = "day" | "golden" | "night" | "silver";
export type Crowd = "hook" | "eleven" | "fey" | "rng" | "strip" | "nearmiss" | "scanner" | "dialog" | "skinner" | "dopamine" | "ldw" | "lena" | "edge" | "finale";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 87, light: "night", crowd: "hook", tau: (t) => t },
  { id: 2, a: 87, b: 238, light: "night", crowd: "eleven", tau: (t) => t },
  { id: 3, a: 238, b: 425, light: "golden", crowd: "fey", tau: (t) => t },
  { id: 4, a: 425, b: 582, light: "night", crowd: "rng", tau: (t) => t },
  { id: 5, a: 582, b: 787, light: "night", crowd: "strip", tau: (t) => t },
  { id: 6, a: 787, b: 909, light: "night", crowd: "nearmiss", tau: (t) => t },
  { id: 7, a: 909, b: 1124, light: "day", crowd: "scanner", tau: (t) => t },
  { id: 8, a: 1124, b: 1183, light: "night", crowd: "dialog", tau: (t) => t },
  { id: 9, a: 1183, b: 1352, light: "day", crowd: "skinner", tau: (t) => t },
  { id: 10, a: 1352, b: 1564, light: "night", crowd: "dopamine", tau: (t) => t },
  { id: 11, a: 1564, b: 1726, light: "night", crowd: "ldw", tau: (t) => t },
  { id: 12, a: 1726, b: 1826, light: "night", crowd: "lena", tau: (t) => t },
  { id: 13, a: 1826, b: 1962, light: "night", crowd: "edge", tau: (t) => t },
  { id: 14, a: 1962, b: TOTAL, light: "golden", crowd: "finale", tau: (t) => t },
];
/** HARD CUT semua (gaya referensi Ricks Clips): tanpa dissolve. */
export const XFADE: Record<number, number> = {};

export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
/** light is per-FRAME (changes only on cuts): "night" here is the CASINO
 *  light (retuned warm preset in lights.ts — neon + lamps, not moonlight);
 *  "day" for the two labs (S7 scanner, S9 Skinner); "golden" for the 1895
 *  saloon (S3, lamplight) and the finale (S14, golden casino). */
export const lightAt = (f: number): Light =>
  f < 238 ? "night" : f < 425 ? "golden" : f < 909 ? "night" : f < 1124 ? "day" : f < 1183 ? "night" : f < 1352 ? "day" : f < 1962 ? "night" : "golden";
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

// ---------------- angle plan (camera3d — GAYA KAMERA BARU full aktif) ----------------
export const BEATS: Beat[] = [
  { id: 1, kind: "hook" },
  { id: 2, kind: "establishing" },
  { id: 3, kind: "establishing" },
  { id: 4, kind: "emosi" },
  { id: 5, kind: "klimaks" },
  { id: 6, kind: "klimaks" },
  { id: 7, kind: "emosi" },
  { id: 8, kind: "emosi" },
  { id: 9, kind: "establishing" },
  { id: 10, kind: "emosi" },
  { id: 11, kind: "klimaks" },
  { id: 12, kind: "emosi" },
  { id: 13, kind: "establishing" },
  { id: 14, kind: "penutup" },
];
export const ANGLE_PLAN_AUTO: AngleChoice[] = anglePlan(BEATS);
export const ANGLE_PLAN: { id: number; angle: string; move: string; note: string }[] = [
  { id: 1, angle: "low", move: "lowAngle", note: "hook — JAKE BIG (60-70%+) seated, BACK to camera, head turned 3/4, arm reaching to SPIN, reels spinning behind" },
  { id: 2, angle: "medium 3/4", move: "pushIn3d (az -25)", note: "eleven spins — JAKE on the stool, BACK to camera, coin stack thinning, crowd behind at their machines" },
  { id: 3, angle: "wide -> medium", move: "pushIn3d (az -25)", note: "Fey 1895 — saloon, Liberty Bell on the bar, lever pull + bell ring" },
  { id: 4, angle: "macro + cutaway", move: "pushIn3d, cut to chip, cut to reel", note: "RNG — macro SPIN button -> green chip cutaway -> slow puppet reels" },
  { id: 5, angle: "high", move: "highAngle", note: "virtual reel — giant strip running north-south on the floor, one gold jackpot at the far end, JAKE small at that end" },
  { id: 6, angle: "CU 3/4", move: "pushIn3d, cut to CU face", note: "near-miss — reel window 7-7-cherry, cut to JAKE's tense face (head turned 3/4, body at the machine)" },
  { id: 7, angle: "OTS -> medium", move: "ots, cut to pushIn3d (az -20)", note: "scanner 2009 — OTS CLARK to the glowing monitor, cut to the patient in the tube" },
  { id: 8, angle: "close-up", move: "pushIn3d (az 20)", note: "dialog JAKE (lip-sync) — confident grin on the turned 3/4 face, arm extends to SPIN at the end (no lever on a modern machine)" },
  { id: 9, angle: "wide -> medium", move: "pushIn3d (az -20)", note: "Skinner 1950s — white pigeon pecking the lever in the Skinner box" },
  { id: 10, angle: "medium 3/4 push-in", move: "pushIn3d (az 20)", note: "dopamine 50% — brass scale, equal coin stacks, trembling gauge needle, pulsing brain" },
  { id: 11, angle: "wide", move: "pushIn3d (az 0)", note: "LDW — machine erupts, coin rain, cup nearly empty, JAKE half-cheers (back to camera, arm raised), crowd cheers" },
  { id: 12, angle: "medium two-shot", move: "pushIn3d (az -10)", note: "dialog LENA (lip-sync) — empty wallet + three coins in her palm, JAKE seated with his back to camera, head bowed" },
  { id: 13, angle: "high wide", move: "highAngle", note: "house edge — casino floor from above, 10 coins: 9 back, 1 into the vault" },
  { id: 14, angle: "slow push-in CU", move: "pushIn3d (eye-level)", note: "finale — JAKE from behind (full back), golden casino + CTA voice, no UI" },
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

// S1 hook — LOW ANGLE CU on seated JAKE (0,0.55), BACK to camera.
// dist 2.3 m, fov 48 -> visible height ~2.05 m at the subject, JAKE seated
// (crown 1.34) fills ~65% of frame height; the hero machine + spinning reels
// behind him, neon warm behind that.
// v2 (Kondo 6 Des 2026 ~17:54 WIB — GAYA DUDUK): JAKE menghadap mesin
// (punggung ke kamera), kepala menoleh 3/4 ke kamera (bodyBack look 0.85)
// supaya wajah + hook tetap terbaca; lengan kanan terulur menekan tombol
// SPIN (REACH_S1). Kamera az 15 (was 0): az 30 TERBUKTI merusak hook —
// meja samping (0.9, 0.72, 1.6) memotong pinggang JAKE sebagai band gelap
// + tiang stool kanan (x+0.18, z 0.79) memotong wajah/dadanya; az 0
// menyembunyikan tombol SPIN di balik torso. az 15: tombol di (523,800),
// tepat di kanan torso, tangan mendarat di tengah tombol (REACH_S1);
// tiang stool di tepi torso, meja samping keluar frame (stills v3 hook-az15).
const S1 = toCamFn(lowAngle([0, 0, 0.55], 2.3, 0.7, { azDeg: 15, lookY: 1.15, fov: 48, creep: 0.08 }), 0, 87);
// S2 — MEDIUM 3/4 push-in from the south-west (az -25): JAKE on the stool,
// coin stack thinning on the side table, crowd + machine rows behind.
// elev 6° (was 10 — the flatter angle keeps the empty foreground carpet out
// of the frame) so the casino floor reads and nothing is an edge-on sliver.
const S2 = toCamFn(pushIn3d([0, 0, 0.55], 5.8, 4.6, 5.0, { azDeg: -25, elevDeg: 6, lookY: 1.1, fov: 50 }), 87, 151);
// S3 — WIDE/MEDIUM saloon push-in from the south-west (az -25): bar counter
// north, Liberty Bell on it, FEY at (20,-3.2) assembling it; tools on the
// wall, window light warm. dist 6.5 -> 5.2 (was 7.5 -> 6.0 — stills v1 showed
// ~45% empty floor; the tighter push-in makes FEY + the Bell read bigger).
const S3 = toCamFn(pushIn3d([20, 0, -3.2], 6.5, 5.2, 6.2, { azDeg: -25, elevDeg: 12, lookY: 1.0, fov: 50 }), 238, 187);
// S4 — MACRO on the SPIN button (dist 1.7, fov 44), then HARD CUT at f485
// to the RNG chip cutaway (green chip card at the machine face), then HARD
// CUT at f530 to a medium of the reels turning slowly like puppets.
const S4a = toCamFn(pushIn3d([0.15, 0, -0.28], 1.7, 1.5, 2.0, { azDeg: 0, elevDeg: 5, lookY: 0.95, fov: 44 }), 425, 60);
const S4b = toCamFn(pushIn3d([0, 0, -0.28], 1.8, 1.6, 1.5, { azDeg: 0, elevDeg: 0, lookY: 1.0, fov: 44 }), 485, 45);
const S4c = toCamFn(pushIn3d([0, 0, 0.55], 3.6, 3.0, 1.7, { azDeg: 15, elevDeg: 8, lookY: 1.1, fov: 46 }), 530, 52);
// S5 — HIGH ANGLE over the giant virtual reel strip (centre (-2.5,3.5),
// running north-south): the camera looks down the strip from the south at
// height 5.5 m — the strip recedes into the distance (9:16 reads depth as
// length), the gold jackpot glows at the far end, JAKE stands small at that
// end (-2.5,-0.3) looking down the strip toward the camera.
const S5 = toCamFn(highAngle([-2.5, 0, 3.5], 6.5, 5.5, { azDeg: 0, lookY: 0, fov: 52, creep: 0.03 }), 582, 205);
// S6 — CU on the reel window (dist 2.4, fov 44, lookY 1.35 = reel height),
// then HARD CUT at f847 to a CU of JAKE's tense face (head turned 3/4,
// body still facing the machine).
const S6a = toCamFn(pushIn3d([0, 0, -0.28], 2.4, 2.1, 2.0, { azDeg: 0, elevDeg: 5, lookY: 1.35, fov: 44 }), 787, 60);
const S6b = toCamFn(pushIn3d([0, 0, 0.55], 2.8, 2.4, 2.0, { azDeg: 0, elevDeg: 3, lookY: 1.2, fov: 46 }), 847, 62);
// S7 — OTS from behind CLARK's shoulder at the monitor (-20,-5.5), then HARD
// CUT at f1029 to a medium of the patient lying in the MRI tube (-20,1.5).
// The monitor is on the NORTH wall; CLARK stands south of it, so the OTS
// camera looks north — the lab + tube behind the monitor stay out of frame.
const S7a = toCamFn(ots([-20, 0, -5.5], "right", { shoulderPos: [-18.5, 0, -3.0], behind: 1.1, eyeH: 1.7, lookY: 1.4, fov: 46 }), 909, 120);
const S7b = toCamFn(pushIn3d([-20, 0, 1.5], 4.5, 3.8, 3.0, { azDeg: -20, elevDeg: 10, lookY: 0.6, fov: 48 }), 1029, 95);
// S8 — CLOSE-UP dialog: JAKE seated, back to camera, head turned 3/4
// (lip-sync on the turned face), dist 2.9 -> 2.4, fov 46, az 20 (was 15,
// lalu 30): az 30 membuat tiang stool kanan memotong dada JAKE + tombol
// terlalu ke tepi; az 15 menyembunyikan setengah tombol di balik torso.
// az 20: tombol di (548,736) f1170, tangan mendarat di tengah tombol
// (REACH_S8), tiang stool di sepertiga kanan torso. Confident grin; NO
// lever — modern video slots have none (see cast.ts).
const S8 = toCamFn(pushIn3d([0, 0, 0.55], 2.9, 2.4, 2.0, { azDeg: 20, elevDeg: 5, lookY: 1.2, fov: 46 }), 1124, 59);
// S9 — WIDE/MEDIUM Skinner lab push-in from the south-west (az -20): the
// table + Skinner box at (-20,18), SKINNER at (-19.5,19.0) with his notebook.
// dist 5.5 -> 4.5 (was 7.5 -> 6.0 — stills v1 was BLANK: the camera sat
// OUTSIDE the lab's south wall (z 24.4 > wall 24.0) and filmed the wall;
// the camera must stay north of z 23.7, i.e. dist < 6.0).
const S9 = toCamFn(pushIn3d([-20, 0, 18], 5.5, 4.5, 5.6, { azDeg: -20, elevDeg: 12, lookY: 1.0, fov: 50 }), 1183, 169);
// S10 — MEDIUM 3/4 PUSH-IN on the brass scale table (3.5,-2.5): dist 4.5 ->
// 3.5, az 20, elev 10; JAKE is NOT in this shot's frame (verified by
// projection — he sits 4.6 m off-axis); the scale table fills the frame.
const S10 = toCamFn(pushIn3d([3.5, 0, -2.5], 4.5, 3.5, 7.1, { azDeg: 20, elevDeg: 10, lookY: 1.0, fov: 48 }), 1352, 212);
// S11 — WIDE casino: JAKE's machine erupts (coin rain + strobe), crowd
// cheers behind; dist 8.5 -> 7.5, elev 4 (was 8 — flatter, less empty
// foreground carpet), lookY 1.1, fov 56 (wide enough that the back-row
// players at x ±3.2 read — the S2/S11 mediums are 9:16-narrow).
const S11 = toCamFn(pushIn3d([0, 0, 0.55], 8.5, 7.5, 5.4, { azDeg: 0, elevDeg: 4, lookY: 1.1, fov: 56 }), 1564, 162);
// S12 — MEDIUM TWO-SHOT: JAKE seated + LENA standing at (1.0,0.9) holding
// the empty wallet + three coins; dist 4.2 -> 3.6, az -10.
const S12 = toCamFn(pushIn3d([0.4, 0, 0.7], 4.2, 3.6, 3.3, { azDeg: -10, elevDeg: 6, lookY: 1.1, fov: 46 }), 1726, 100);
// S13 — HIGH ANGLE WIDE over the casino floor: look point (0,0,-1.5) (was
// (0,0,0) — stills v1 showed ~50% empty near carpet), dist 11, height 9,
// fov 55 — the centre floor (hero machine + back-row players at
// x ±1.8/±3.2/±4.0 + vault + scale table) reads from above; the outer side
// rows sit just outside this 9:16 frame (accepted — see the S13 header note).
const S13 = toCamFn(highAngle([0, 0, -1.5], 11.0, 9.0, { azDeg: 0, lookY: 0, fov: 55, creep: 0.03 }), 1826, 136);
// S14 — FINALE slow push-in CU to JAKE from BEHIND (0,0.55), golden hour
// casino. dist 3.4 -> 2.7, az -8, elev 3; fade out f2135-2147. (v2: the
// knowing smile is voice + golden light only — no face in frame.)
const S14 = toCamFn(pushIn3d([0, 0, 0.55], 3.4, 2.7, 6.2, { azDeg: -8, elevDeg: 3, lookY: 1.25, fov: 46 }), 1962, 185);

const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: S1 }],
  2: [{ f: 87, s: S2 }],
  3: [{ f: 238, s: S3 }],
  4: [{ f: 425, s: S4a }, { f: 485, cut: true, s: S4b }, { f: 530, cut: true, s: S4c }],
  5: [{ f: 582, s: S5 }],
  6: [{ f: 787, s: S6a }, { f: 847, cut: true, s: S6b }],
  7: [{ f: 909, s: S7a }, { f: 1029, cut: true, s: S7b }],
  8: [{ f: 1124, s: S8 }],
  9: [{ f: 1183, s: S9 }],
  10: [{ f: 1352, s: S10 }],
  11: [{ f: 1564, s: S11 }],
  12: [{ f: 1726, s: S12 }],
  13: [{ f: 1826, s: S13 }],
  14: [{ f: 1962, s: S14 }],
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
