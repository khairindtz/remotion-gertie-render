// Timeline of Video 95 — "An Unstoppable Spear vs an Unbreakable Shield" (Ricks Clips #127, True Toon Tales).
// Our version of Ricks Clips "An Unstoppable Spear vs an Unbreakable Shield"
// (https://www.youtube.com/watch?v=PLe2Gu3FDuA, 2026-10-17, 0:45).
// Beat + shot order + framing + pacing follow the Ricks pattern (hook mustahil
// -> masalah tokoh -> sejarah singkat -> mekanisme tersembunyi -> twist ->
// punchline); the script is ORIGINAL words, NOT a copy of the original
// narration. Facts (verified, see SCRIPT.md): Han Feizi, bab "Nan Yi", Han Fei
// (c. 280-233 BCE), akhir Warring States; penjual senjata dari negara Chu di
// pasar; pertanyaan "What would happen if you used your spear to pierce your
// shield?"; kata Mandarin "maodun" = tombak-perisai = kontradiksi; tombak mao:
// mata perunggu/ besi bentuk daun 16-25 cm, gagang kayu 2-2.5 m (penjual pasar),
// rumbai merah; perisai dun: kayu willow/mulberry + kulit mentah dilak, persegi
// melengkung ~60-90 cm (PERKIRAAN — foto artefak dun persegi tidak ketemu,
// lihat REFERENCES.md), boss perunggu.
// SELLER + CHALLENGER + HAN FEI are FICTIONAL characters created for this
// script — their lines are dramatization, not data.
// Vertical 9:16, 720x1280, 30 fps, 1956 frames (65.21 s; mix-repo.wav 65.207 s,
// 284 words heard, last word "share." ends f1955; fade f1944-1956).
// ONE ancient Chinese market (S1-S9, S11-S14) + Han Fei's study (S10). Hard
// cuts between shots. NO visual end card — CTA is VOICE ONLY over the closing
// scene (S14), then a plain fade out.
// Shots timed to words.json (~/cartoon-shorts-10/spear-vs-shield/voice-en/).
// Camera grammar = REFERENSI Ricks Clips (mostly statis + slow push-in + HARD CUT)
// INSIDE the new 3D camera style (Kondo 6 Des 2026 ~04:03 WIB — FULL AKTIF):
// 3 layers per shot (foreground + midground + background), >=5 angles, no two
// consecutive shots from the same angle, helpers from ./camera3d.ts (vendored
// copy of src/assets/camera/camera3d.ts — the composition is self-contained).
// DIALOG (Kondo 6 Des 2026 ~14:15 WIB — KARAKTER HARUS BERBICARA): SELLER speaks
// (voice Briggs) in seg 2 ("My shield is so strong, nothing in the world can
// pierce it!", f220-306) and seg 3 ("And my spear is so sharp, there is
// nothing it cannot pierce!", f309-395); CHALLENGER speaks (voice Aria) in
// seg 5 ("What happens when your spear meets your shield?", f544-610).
// Lip-sync 4.2 Hz while either of them talks (talkAt); mouth closed otherwise.
// 2.98D v2 (Kondo 6 Des 2026 ~16:30 WIB, DISETUJUI — standar karakter): every
// character draw is wrapped in apply298 v2 (toon.ts, copied unchanged from
// Video 91/92 — top-light 0.62 + head-ball + torso trio + terminator + core
// shadow 0.40 + reflected 0.32 + crisp rim 0.85 + AO 0.20-0.22) and the pool
// key carries `|298`.
//
// WORLD LAYOUT (metres, y=0 floor, cameras mostly south (+z) looking north (-z)):
// - MARKET (x -12..12, z -10..14): stone street, SELLER's weapon stall at
//   (0,-0.6) facing south (table + cloth canopy + baskets + spears + shields),
//   SELLER stands behind it at (0,-1.6) facing south (toward the crowd/camera
//   — a seller pitching his wares faces his customers; he STANDS, so the
//   sit/back rule does not apply to him); houses with grey curved tile roofs
//   along the north (z=-8) and sides (x=+-10); pine + willow trees, Taihu
//   rocks, grass tufts, stone lanterns, red paper lanterns on poles.
//   The crowd stands in a semicircle south of the stall (z 1..5), backs to
//   the camera, facing the SELLER (v2 rule: watchers face the action).
// - HAN FEI'S STUDY (x 14..26, z -8..6): wood floor, low desk at (20,-2)
//   with bamboo scrolls, brush, warm lantern, shelf of scrolls.
// - LOCK TABLE (S11): a wooden table at (3.5,-2.5) in the market with a big
//   padlock + a big key (the contradiction as OBJECTS, no on-screen text).
// - SPEAR RACK (S12): a rack of real mao spears + shields against the north
//   houses at (-5,-7); soldiers march along the street in profile.
//
// 14 SHOT (14 narration segments = 14 shots, storyboard 1:1):
// S1 hook f0-76: LOW ANGLE CU — SELLER BIG (60-70%+) holding the SPEAR and
//   the SHIELD CROSSED above his head; crowd behind. First subtitle word "A"
//   at f0 (0.5 s = f15).
// S2 f76-220: WIDE -> MEDIUM — the Chu market: rows of stalls + lanterns +
//   baskets; SELLER at his weapon stall (spears + shields on display);
//   the crowd (MANY, whole) draws closer.
// S3 f220-309: MEDIUM 3/4 — SELLER dialog (lip-sync 4.2 Hz): he raises the
//   SHIELD high and knocks it with his knuckles (lacquered wood + leather,
//   curved); proud face.
// S4 f309-398: MEDIUM 3/4 — SELLER dialog (lip-sync 4.2 Hz): he brandishes
//   the SPEAR, bronze leaf-head gleaming (red tassel under the head); proud.
// S5 f398-544: MEDIUM — the crowd (MANY, whole) leans in, pointing at the
//   spear + shield; SELLER smiles wide in the middle.
// S6 f544-613: CLOSE-UP — CHALLENGER dialog (lip-sync 4.2 Hz): one challenger
//   from the crowd steps forward, points at the spear then the shield,
//   eyebrows raised.
// S7 f613-780: MEDIUM — SELLER freezes: mouth opens then closes, eyes flick
//   spear <-> shield; the crowd holds its breath, silence; spear + shield
//   now lean crossed on the stall.
// S8 f780-916: CLOSE-UP (objects) — spear and shield lean crossed, still;
//   SELLER bowed in the background (deadpan beat — the picture is still,
//   the narration talks).
// S9 f916-1054: WIDE — SELLER packs his stall (folding cloth, lifting a
//   crate); the crowd drifts away slowly; afternoon sun.
// S10 f1054-1227: MEDIUM — HAN FEI (philosopher's robe, bamboo scroll)
//   writes at a low desk with a brush; the Han Feizi scroll open; warm lantern.
// S11 f1227-1403: MACRO CLOSE-UP — the analogy as OBJECTS (no text): a big
//   PADLOCK + a big KEY side by side on a wooden table; the key slides into
//   the lock — it does not fit.
// S12 f1403-1618: MEDIUM + CUTAWAY — a rack of real mao spears (bronze head
//   + wooden shaft); cutaway of a dun shield up close (wood + leather +
//   lacquer + bronze boss); ancient Chinese soldiers march with spear +
//   shield (MANY, whole).
// S13 f1618-1782: MEDIUM — old SELLER (time passed) smiles small and shakes
//   his head; children listen to the story; the "maodun" symbol as OBJECTS:
//   spear + shield crossed above the stall (no on-screen text).
// S14 f1782-1956: SLOW PUSH-IN CU — spear and shield crossed under the
//   evening sky, crowd far behind; CTA VOICE over this scene (no UI);
//   fade out 12 frame terakhir.
//
// ANGLE PLAN (camera3d anglePlan):
// S1 low | S2 wide->medium | S3 medium 3/4 | S4 medium 3/4 (other side) |
// S5 medium | S6 close-up | S7 medium | S8 macro objects | S9 wide |
// S10 medium | S11 macro | S12 medium + cutaway | S13 medium | S14 slow push-in CU.
// 10 distinct angles, no two consecutive the same.
//
// RIG CHECK: spear mao (bronze leaf head + wooden shaft + red tassel) — BISA
// (spearFx card + 3D rack spears, refs 01-04); shield dun (square curved
// wood + leather + lacquer + bronze boss) — BISA (shieldFx card, refs 05-08
// rattan round + tiger shield; square Han dun is PERKIRAAN, noted honestly);
// market stall + curved tile roofs — BISA (buildRandom.ts, refs 09-12);
// hanfu robes + conical hats — BISA (cast.ts outfits, refs 13-15); crowd
// semicircle facing the seller — BISA (bodyBack stand, refs 16-17); stall +
// bamboo baskets — BISA (refs 18-19); pine/willow + Taihu rock + stone road
// — BISA (refs 20-22, 24); low wooden stool — BISA (refs 23-24, used only
// if a character sits — nobody sits in this video); lock + key — BISA
// (lockKeyFx cards, everyday objects); SELLER/CHALLENGER dialog lip-sync —
// BISA (talkAt 4.2 Hz, mouth "O" override); CTA voice, no UI — BISA
// (no end card component anywhere in the tsx).
import {
  lowAngle, highAngle, pushIn3d, ots, toCamFn,
  anglePlan,
} from "./camera3d";
import type { Beat, AngleChoice } from "./camera3d";

export const FPS = 30;
export const TOTAL = 1956; // 65.21 s; voice ends f1956 ("share." ends f1955), fade f1944-1956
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
export const SELLER_HOME: [number, number] = [0, -0.1]; // SELLER in front of his stall (close shots), facing south
export const STALL_POS: [number, number] = [0, -0.6];   // weapon stall table (faces south)
export const CHALLENGER_HOME: [number, number] = [1.2, 0.8]; // CHALLENGER steps out of the crowd
export const HANFEI_HOME: [number, number] = [20, -2];  // Han Fei at his low desk (study, east)
export const LOCK_TABLE: [number, number] = [3.5, -2.5]; // lock + key table (S11)
export const RACK_POS: [number, number] = [-5, -6];     // spear rack against the north houses (S12)
export const DESK_POS: [number, number] = [20, -2];     // Han Fei's low desk
// compat names (world.ts/cast.ts import some earlier-video names)
export const JAKE_HOME: [number, number] = SELLER_HOME;
export const MACHINE_POS: [number, number] = STALL_POS;
export const STOOL_POS: [number, number] = [0, 0.55];
export const FEY_HOME: [number, number] = HANFEI_HOME;
export const BELL_POS: [number, number] = [20, -4.5];
export const CLARK_HOME: [number, number] = [1.2, 0.8];
export const MRI_POS: [number, number] = [0, -0.6];
export const MONITOR_POS: [number, number] = [3.5, -2.5];
export const SKINNER_HOME: [number, number] = HANFEI_HOME;
export const SKINNER_BOX: [number, number] = DESK_POS;
export const STRIP_POS: [number, number] = [0, 3.5];
export const SCALE_POS: [number, number] = LOCK_TABLE;
export const VAULT_POS: [number, number] = [2.5, 1.8];
export const LENA_POS: [number, number] = CHALLENGER_HOME;
export const CAMP: [number, number] = [0, -3];
export const TABLE_POS: [number, number] = LOCK_TABLE;
export const CHAIR_POS: [number, number] = STOOL_POS;
export const TENT_POS: [number, number] = [0, -5];
export const CALENDAR_POS: [number, number] = [0, -7.9];
export const SURFACE: [number, number] = [0, 15.5];
export const TEXAS: [number, number] = [20, -2];
export const MOUTH: [number, number] = [0, 8];
export const SIFFRE_HOME: [number, number] = SELLER_HOME;
export const TIM_HOME: [number, number] = CHALLENGER_HOME;

// ---------------- story beats (frames at 30 fps, from words.json) ----------------
// Shot boundaries = segment starts (segments.json): each shot starts exactly
// when its narration segment starts; shot ends where the next segment starts.
export const HOOK_END = 76;     // seg 1 ends ("everything." ends f73)
export const HE_W = 0;           // "A" — first word, f0 (subtitle < 0.5 s = f15)
export const STOPPED = 73;       // "everything." ends f73 (seg 0)
export const JAKE_W = 76;        // "More" — seg 1 starts
export const ELEVEN_W = 99;      // compat
export const PLAYING_W = 217;    // "once." ends f217 (seg 1)
export const IN1895_W = 220;     // "My" — SELLER dialog 1 starts (seg 2, Briggs)
export const SEEMED_W = 306;     // "it!" ends f306 (seg 2)
export const DECIDES_W = 309;    // "And" — SELLER dialog 2 starts (seg 3, Briggs)
export const THEATER_W = 395;    // "pierce!" ends f395 (seg 3)
export const RIGGED_W = 398;     // "The" — seg 4 starts (crowd leans in)
export const MILLION_W = 541;    // "paradox." ends f541 (seg 4)
export const ALMOST_W = 544;     // "What" — CHALLENGER dialog starts (seg 5, Aria)
export const DIFF_W = 610;       // "shield?" ends f610 (seg 5)
export const IN2009_W = 613;     // "Silence." — seg 6 starts (seller freezes)
export const KEPT_W = 777;       // "was." ends f777 (seg 6)
export const ONE_MORE_W = 220;   // SELLER dialog 1 start (reused name: first dialog)
export const THE_ONE_W = 306;    // SELLER dialog 1 end
export const TRICK_W = 780;      // "Luckily," — seg 7 starts (deadpan)
export const FOREVER_W = 914;    // "lost." ends f914 (seg 7)
export const WORST_W = 916;      // "The" — seg 8 starts (packing up)
export const HIGH_W = 1052;      // "answer." ends f1052 (seg 8)
export const LOSING_W = 1054;    // "The" — seg 9 starts (Han Fei)
export const COINS_W = 1224;     // "way." ends f1224 (seg 9)
export const LENA_W = 544;       // CHALLENGER dialog start (reused name: challenger dialog)
export const WINNING_W = 610;    // CHALLENGER dialog end
export const KEEPS_W = 1227;     // "It" — seg 10 starts (lock + key)
export const PLAYING2_W = 1400;  // "lie." ends f1400 (seg 10)
export const NEXT_W = 1782;      // "So" — seg 13 starts (finale + CTA voice)
export const SUBSCRIBE = 1926;   // "subscribe," (~64.2 s)
export const SHARE_LAST = 1956;  // "share." — last word ends f1955 (65.21 s)
// dialog windows (from segments.json — used by talkAt)
export const SELLER_D1_A = 220; export const SELLER_D1_B = 306; // "My shield…" (Briggs)
export const SELLER_D2_A = 309; export const SELLER_D2_B = 395; // "And my spear…" (Briggs)
export const CHALL_D_A = 544; export const CHALL_D_B = 610;     // "What happens…" (Aria)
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
/** spear sway (S1 hook): the raised spear + shield bob gently with the
 *  seller's boast (S3/S4 the raised prop bobs on the stressed word). */
export const reelOff = (f: number, k: number): number => {
  void k;
  if (f < 76) return Math.sin(f * 0.12) * 0.04; // S1: gentle boast bob
  return 0;
};
/** lantern glow pulse (market lanterns, warm). */
export const chipAt = (f: number): number => 0.5 + 0.5 * Math.sin(f * 0.08);
/** shield knock (S3): the seller knocks the shield at f~250 — the shield
 *  card tilts a touch on the knock. */
export const bellAt = (f: number): number => {
  if (f < 245 || f >= 265) return 0;
  return Math.sin((f - 245) * Math.PI / 20) * 0.5;
};
/** spear brandish (S4): the spear tip flashes up at f~340. */
export const leverAt = (f: number): number => {
  if (f < 330 || f >= 360) return 0;
  return Math.sin((f - 330) * Math.PI / 30);
};
/** brush stroke (S10): Han Fei's brush dips once per ~2 s. */
export const peckAt = (f: number): number => {
  if (f < 1054 || f >= 1227) return 0;
  const ph = (((f - 1054) / 30) * 0.5) % 1;
  return ph < 0.3 ? Math.sin((ph / 0.3) * Math.PI) : 0;
};
/** key slide (S11): the key slides into the lock f1300-1350, stops — it
 *  does not fit (the teeth jam at 70% of the way in). */
export const monitorAt = (f: number): number => {
  if (f < 1300) return 0;
  if (f >= 1350) return 0.7;
  return 0.7 * smooth((f - 1300) / 50);
};
/** lock rattle (S11): the lock shakes a little when the key jams. */
export const needleAt = (f: number): number => {
  if (f < 1350 || f >= 1403) return 0;
  return Math.sin(f * 1.4) * 0.06;
};
/** study lantern glow (S10): warm, steady. */
export const brainGlowAt = (f: number): number => {
  if (f < 1054 || f >= 1227) return 0;
  return 0.7 + 0.3 * Math.sin(f * 0.05);
};
/** crowd lean (S5): the crowd leans in f420-460, then holds. */
export const coinRainAt = (f: number): number => {
  if (f < 420) return 0;
  if (f >= 460) return 1;
  return smooth((f - 420) / 40);
};
/** lantern flicker (market): warm lanterns breathe slowly, never dark. */
export const neonAt = (f: number): number => 0.85 + 0.15 * Math.sin(f * 0.05);
/** lip-sync 4.2 Hz: 0 when nobody talks; 0..1 mouth-open amount while a
 *  character speaks. Dialog windows from segments.json:
 *  SELLER seg 2 f220-306 + seg 3 f309-395 (Briggs), CHALLENGER seg 5
 *  f544-610 (Aria). */
export const talkAt = (f: number): number => {
  const talking = (f >= SELLER_D1_A && f < SELLER_D1_B) || (f >= SELLER_D2_A && f < SELLER_D2_B) || (f >= CHALL_D_A && f < CHALL_D_B);
  if (!talking) return 0;
  return 0.35 + 0.65 * Math.abs(Math.sin(Math.PI * 4.2 * (f / FPS)));
};
export const jakeTalking = (f: number): boolean => (f >= SELLER_D1_A && f < SELLER_D1_B) || (f >= SELLER_D2_A && f < SELLER_D2_B);
export const lenaTalking = (f: number): boolean => f >= CHALL_D_A && f < CHALL_D_B;
export const sellerTalking = jakeTalking;
export const challengerTalking = lenaTalking;
/** plain fade-out (S14 tail f1944-1956, like Video 88/90/91/92). */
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
// SELLER: a pitchman steps FORWARD of his stall to show his wares (S1 hook,
// S3/S4 dialog, S13 storytelling — z -0.1, in front of the table, fully
// visible) and stands BEHIND it in the wide shots (S2/S5/S7/S8/S9 — z -1.6).
// FIX (stills v1): with the seller behind the stall in the CLOSE shots, the
// stall table + the 3D shields on it blocked his torso and the hook read as
// a small head behind a counter (brute 52-56%, not 60-70%). Stepping forward
// puts him in front of the goods — a seller pitching to the crowd.
// POSITION CHANGES ONLY EXACTLY AT SHOT CUTS (lesson Video 88 v1).
const SELLER_X: [number, number][] = [[0, 0], [1956, 0]];
const SELLER_Z: [number, number][] = [
  [0, -0.1], [75, -0.1], [76, -1.6], [219, -1.6], [220, -0.1], [397, -0.1],
  [398, -0.1], [543, -0.1], [544, -1.6], [612, -1.6], [613, -0.1], [779, -0.1],
  [780, -1.6], [1617, -1.6], [1618, -0.1],
  [1781, -0.1], [1956, -0.1],
];
export const sellerAt = (f: number): CharState => ({
  x: lerpKeys(SELLER_X, f), y: 0, z: lerpKeys(SELLER_Z, f), mode: "stand",
});
export const sellerVisible = (f: number): boolean =>
  (f >= 0 && f < 1054) || (f >= 1618 && f < 1782);
export const jakeAt = sellerAt;
export const jakeVisible = sellerVisible;
// CHALLENGER: only S6, steps out of the crowd to (1.2, 0.8).
export const challengerAt = (f: number): CharState => ({ x: 1.2, y: 0, z: 0.8, mode: "stand" });
export const challengerVisible = (f: number): boolean => f >= 544 && f < 613;
export const lenaAt = challengerAt;
export const lenaVisible = challengerVisible;
// HAN FEI: only S10, seated at his low desk in the study (20,-2) — seated
// on a low stool, BACK to camera (v2 sit rule: he faces his desk/scroll,
// punggung ke kamera), head turns 3/4 only never (no dialog) — full back.
export const hanfeiAt = (f: number): CharState => ({ x: 20, y: 0, z: -0.95, mode: "sit" });
export const hanfeiVisible = (f: number): boolean => f >= 1054 && f < 1227;
export const feyAt = hanfeiAt;
export const feyVisible = hanfeiVisible;
// CLARK/SKINNER compat (unused in this video — nobody stands there).
export const clarkAt = (f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const clarkVisible = (_f: number): boolean => false;
export const skinnerAt = (f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const skinnerVisible = (_f: number): boolean => false;
// compat (world.ts/cast.ts import some earlier-video names)
export const siffreAt = (f: number): CharState => sellerAt(f);
export const timAt = (f: number): CharState => challengerAt(f);
export const siffreVisible = (f: number): boolean => sellerVisible(f);
export const timVisible = (f: number): boolean => challengerVisible(f);
export const nelsonAt = (f: number): CharState => sellerAt(f);
export const auditorAt = (f: number): CharState => challengerAt(f);
export const leoAt = (f: number): CharState => sellerAt(f);
export const alexAt = (f: number): CharState => challengerAt(f);
export const travelerAt = (f: number): CharState => sellerAt(f);
export const novaAt = (_f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const novaVisible = (_f: number): boolean => false;
export const repAt = (_f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const copyAt = (f: number): CharState => challengerAt(f);
export const walkerAt = (_i: number, _f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const walkerPhase = (_i: number, _f: number): number => 0;
export const pattAt = (f: number): CharState => challengerAt(f);
export const pattPhase = (_f: number): number => 0;
export const hammerK = (_f: number): number => 0;
export const STRIKE_FRAMES: number[] = [];
export const SMITH_X = 0; export const SMITH_Z = 3.4;
export const ANVIL_X = -1.2; export const ANVIL_Z = -0.8;
// crowd: 12 market watchers in a semicircle south of the stall (z 1..5,
// facing NORTH toward the seller — backs to the camera, bodyBack stand).
// S9: 6 of them drift away (only the first 6 stay); S13: 6 children sit/stand
// in front of the old seller (positions reused, scale 0.75 in cast.ts);
// S12 soldiers are a separate side-marching group (soldierAt_pos below).
export const CROWD_N = 12;
export const crowdAt_pos = (i: number): [number, number] => {
  const P: [number, number][] = [
    [-3.6, 2.2], [-2.4, 1.4], [-1.2, 2.6], [0, 1.6], [1.2, 2.4], [2.4, 1.5],
    [3.6, 2.4], [-4.6, 3.6], [-1.8, 4.2], [0.6, 4.4], [2.8, 4.0], [4.6, 3.8],
  ];
  return P[i % P.length];
};
/** crowd member i: "front" (faces the camera — never used here) or "side"
 *  (profile). The market crowd is BACK view (faces the seller, north). */
export const crowdSide = (i: number): boolean => false;
export const crowdCard = (i: number): string => (i % 3 === 0 ? "POINT" : i % 3 === 1 ? "BASKET" : "CHEER");
// soldiers (S12): 8 soldiers march west->east along the street in profile
// (bodySide "march"), spear + shield carried.
export const SOLDIER_N = 8;
export const soldierAt_pos = (i: number, f: number): [number, number] => {
  // march: x moves -4 -> +6 across S12 (f1403-1618), staggered by i.
  // FIX (brute STRICT f1450): was -6 -> +6 over 180 f — the first soldiers
  // sat at x -2.9..-5.3, outside the 9:16 frame (half-width ~1.3 m at the
  // soldiers' depth), so early S12a had NO soldier in frame. Now the march
  // crosses the visible band from the first seconds of the shot.
  const u = clamp01((f - 1403 - i * 12) / 120);
  return [-4 + u * 10, 1.5 + (i % 2) * 1.2];
};
export const soldierMarch = (f: number): number => f / 30;

// ---------------- shots ----------------
export type Light = "day" | "golden" | "night" | "silver";
export type Crowd = "hook" | "market" | "shield" | "spear" | "lean" | "question" | "freeze" | "deadpan" | "packing" | "hanfei" | "lock" | "real" | "story" | "finale";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 76, light: "day", crowd: "hook", tau: (t) => t },
  { id: 2, a: 76, b: 220, light: "day", crowd: "market", tau: (t) => t },
  { id: 3, a: 220, b: 309, light: "day", crowd: "shield", tau: (t) => t },
  { id: 4, a: 309, b: 398, light: "day", crowd: "spear", tau: (t) => t },
  { id: 5, a: 398, b: 544, light: "day", crowd: "lean", tau: (t) => t },
  { id: 6, a: 544, b: 613, light: "day", crowd: "question", tau: (t) => t },
  { id: 7, a: 613, b: 780, light: "day", crowd: "freeze", tau: (t) => t },
  { id: 8, a: 780, b: 916, light: "day", crowd: "deadpan", tau: (t) => t },
  { id: 9, a: 916, b: 1054, light: "golden", crowd: "packing", tau: (t) => t },
  { id: 10, a: 1054, b: 1227, light: "golden", crowd: "hanfei", tau: (t) => t },
  { id: 11, a: 1227, b: 1403, light: "day", crowd: "lock", tau: (t) => t },
  { id: 12, a: 1403, b: 1618, light: "day", crowd: "real", tau: (t) => t },
  { id: 13, a: 1618, b: 1782, light: "day", crowd: "story", tau: (t) => t },
  { id: 14, a: 1782, b: TOTAL, light: "golden", crowd: "finale", tau: (t) => t },
];
/** HARD CUT semua (gaya referensi Ricks Clips): tanpa dissolve. */
export const XFADE: Record<number, number> = {};

export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
/** light is per-FRAME (changes only on cuts): "day" for the market, "golden"
 *  for the afternoon packing (S9), Han Fei's lantern-lit study (S10) and the
 *  sunset finale (S14). */
export const lightAt = (f: number): Light =>
  f < 916 ? "day" : f < 1227 ? "golden" : f < 1782 ? "day" : "golden";
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

// ---------------- angle plan (camera3d — GAYA KAMERA BARU full aktif) ----------------
export const BEATS: Beat[] = [
  { id: 1, kind: "hook" },
  { id: 2, kind: "establishing" },
  { id: 3, kind: "emosi" },
  { id: 4, kind: "emosi" },
  { id: 5, kind: "establishing" },
  { id: 6, kind: "emosi" },
  { id: 7, kind: "emosi" },
  { id: 8, kind: "klimaks" },
  { id: 9, kind: "establishing" },
  { id: 10, kind: "emosi" },
  { id: 11, kind: "klimaks" },
  { id: 12, kind: "establishing" },
  { id: 13, kind: "emosi" },
  { id: 14, kind: "penutup" },
];
export const ANGLE_PLAN_AUTO: AngleChoice[] = anglePlan(BEATS);
export const ANGLE_PLAN: { id: number; angle: string; move: string; note: string }[] = [
  { id: 1, angle: "low", move: "lowAngle", note: "hook — SELLER BIG (60-70%+) standing, spear + shield crossed above his head, crowd behind" },
  { id: 2, angle: "wide -> medium", move: "pushIn3d (az -20)", note: "market — stalls + lanterns + baskets, crowd (MANY) draws closer to the weapon stall" },
  { id: 3, angle: "medium 3/4", move: "pushIn3d (az 15)", note: "dialog SELLER (lip-sync) — shield raised high, knocked with knuckles" },
  { id: 4, angle: "medium 3/4", move: "pushIn3d (az -15)", note: "dialog SELLER (lip-sync) — spear brandished, bronze head gleaming, red tassel" },
  { id: 5, angle: "medium", move: "pushIn3d (az -15)", note: "crowd leans in (MANY, whole), pointing at spear + shield; SELLER smiles wide" },
  { id: 6, angle: "close-up", move: "pushIn3d (az 0)", note: "dialog CHALLENGER (lip-sync) — steps forward, points spear then shield" },
  { id: 7, angle: "medium", move: "pushIn3d (az -10)", note: "SELLER freezes — mouth opens then closes, eyes flick spear <-> shield" },
  { id: 8, angle: "macro objects", move: "pushIn3d (az 0)", note: "spear + shield lean crossed, still; SELLER bowed in the background" },
  { id: 9, angle: "wide", move: "pushIn3d (az -20)", note: "SELLER packs his stall (folding cloth, crate); crowd drifts away; afternoon sun" },
  { id: 10, angle: "medium", move: "pushIn3d (az -15)", note: "HAN FEI writes Han Feizi at his low desk, bamboo scroll, warm lantern" },
  { id: 11, angle: "macro", move: "pushIn3d (az 0)", note: "lock + key on a table — key slides in, does not fit" },
  { id: 12, angle: "medium + cutaway", move: "pushIn3d, cut to macro", note: "soldiers march with spear + shield; cutaway: spear rack + dun shield close-up" },
  { id: 13, angle: "medium", move: "pushIn3d (az 10)", note: "old SELLER tells children the story; spear + shield crossed above the stall" },
  { id: 14, angle: "slow push-in CU", move: "pushIn3d (eye-level)", note: "finale — spear + shield crossed under the evening sky, crowd far behind; CTA voice, no UI" },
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

// S1 hook — LOW ANGLE CU on standing SELLER (0,-0.1, in front of his stall) holding spear + shield
// crossed above his head. dist 2.5 m, fov 48 -> brute f30: SELLER 60%+
// (was 53% at dist 2.9 — hook gate needs 60-70%); the crossed weapons
// rise above his head, the crowd + market behind him.
const S1 = toCamFn(lowAngle([0, 0, -0.1], 2.5, 0.7, { azDeg: 15, lookY: 1.1, fov: 48, creep: 0.08 }), 0, 76);
// S2 — WIDE/MEDIUM market push-in from the south-west (az -20): the stall
// in the middle, houses + lanterns behind, crowd drawing closer.
const S2 = toCamFn(pushIn3d([0, 0, -0.6], 7.5, 6.0, 5.6, { azDeg: -20, elevDeg: 8, lookY: 1.0, fov: 52 }), 76, 144);
// S3 — MEDIUM 3/4 on SELLER dialog (shield): dist 3.4 -> 2.8, az 15.
const S3 = toCamFn(pushIn3d([0, 0, -0.1], 3.4, 2.8, 3.0, { azDeg: 15, elevDeg: 5, lookY: 1.2, fov: 46 }), 220, 89);
// S4 — MEDIUM 3/4 on SELLER dialog (spear): other side, az -15.
const S4 = toCamFn(pushIn3d([0, 0, -0.1], 3.4, 2.8, 3.0, { azDeg: -15, elevDeg: 5, lookY: 1.2, fov: 46 }), 309, 89);
// S5 — MEDIUM on the leaning crowd + SELLER smiling: dist 5.5 -> 4.5, az -15.
const S5 = toCamFn(pushIn3d([0, 0, 0], 5.5, 4.5, 4.8, { azDeg: -15, elevDeg: 6, lookY: 1.1, fov: 50 }), 398, 146);
// S6 — CLOSE-UP on CHALLENGER (1.2,0.8): dist 2.6 -> 2.2, az 0.
const S6 = toCamFn(pushIn3d([1.2, 0, 0.8], 2.6, 2.2, 2.2, { azDeg: 0, elevDeg: 3, lookY: 1.2, fov: 46 }), 544, 69);
// S7 — MEDIUM on frozen SELLER: dist 3.6 -> 3.0, az -10.
const S7 = toCamFn(pushIn3d([0, 0, -0.1], 3.6, 3.0, 5.5, { azDeg: 20, elevDeg: 5, lookY: 1.15, fov: 46 }), 613, 167);
// S8 — MACRO on the crossed spear + shield leaning on the stall (0,-0.6):
// dist 2.2 -> 1.9, lookY 1.0 (the weapons' crossing point).
const S8 = toCamFn(pushIn3d([-0.2, 0, -0.8], 2.6, 2.3, 4.5, { azDeg: 0, elevDeg: 8, lookY: 1.0, fov: 44 }), 780, 136);
// S9 — WIDE packing-up: dist 8.5 -> 7.0, az -20, elev 10 (afternoon).
const S9 = toCamFn(pushIn3d([0, 0, -0.6], 8.5, 7.0, 4.6, { azDeg: -20, elevDeg: 10, lookY: 1.0, fov: 54 }), 916, 138);
// S10 — MEDIUM Han Fei's study: low desk at (20,-2), dist 4.5 -> 3.6, az -15.
const S10 = toCamFn(pushIn3d([20, 0, -2], 4.6, 3.8, 5.7, { azDeg: -25, elevDeg: 12, lookY: 1.0, fov: 48 }), 1054, 173);
// S11 — MACRO lock + key on the table (3.5,-2.5): dist 1.9 -> 1.6, elev 15.
const S11 = toCamFn(pushIn3d([3.5, 0, -2.5], 1.9, 1.6, 5.8, { azDeg: 0, elevDeg: 15, lookY: 0.9, fov: 44 }), 1227, 176);
// S12 — MEDIUM soldiers marching along the street, then HARD CUT at f1520
// to a cutaway of the spear rack + dun shield close-up at (-5,-7).
const S12a = toCamFn(pushIn3d([0, 0, 2], 5.0, 4.4, 3.9, { azDeg: 0, elevDeg: 6, lookY: 1.0, fov: 50 }), 1403, 117);
const S12b = toCamFn(pushIn3d([-5, 0, -6], 3.2, 2.8, 2.6, { azDeg: -10, elevDeg: 6, lookY: 1.0, fov: 44 }), 1520, 98);
// S13 — MEDIUM old SELLER + children: dist 4.2 -> 3.6, az 10.
const S13 = toCamFn(pushIn3d([0, 0, -0.1], 4.2, 3.6, 5.3, { azDeg: 10, elevDeg: 6, lookY: 1.1, fov: 46 }), 1618, 164);
// S14 — FINALE slow push-in CU to the crossed spear + shield (0,-0.6),
// golden hour. dist 3.2 -> 2.6, az -8, elev 5; fade out f1944-1956.
const S14 = toCamFn(pushIn3d([0, 0, -0.6], 3.0, 2.6, 5.8, { azDeg: -8, elevDeg: 6, lookY: 1.2, fov: 46 }), 1782, 174);

const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: S1 }],
  2: [{ f: 76, s: S2 }],
  3: [{ f: 220, s: S3 }],
  4: [{ f: 309, s: S4 }],
  5: [{ f: 398, s: S5 }],
  6: [{ f: 544, s: S6 }],
  7: [{ f: 613, s: S7 }],
  8: [{ f: 780, s: S8 }],
  9: [{ f: 916, s: S9 }],
  10: [{ f: 1054, s: S10 }],
  11: [{ f: 1227, s: S11 }],
  12: [{ f: 1403, s: S12a }, { f: 1520, cut: true, s: S12b }],
  13: [{ f: 1618, s: S13 }],
  14: [{ f: 1782, s: S14 }],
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
