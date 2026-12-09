// Timeline of Video 109 — "What If You Didn't Sleep for 30 Days?"
// (True Toon Tales). Our version of the HyperFrames TikTok reference
// "What If 30 Days. No Sleep?" (576x1024, 59.87 s) — structure only
// (5 numbered effects + laundry payoff + "DAY 30?"); the world is REAL 3D,
// the characters are our 2.98D Tommy + Raka, the script is ORIGINAL.
// Facts (verified, see SCRIPT.md): Randy Gardner, 17, San Diego, 11 days
// 25 min (264.4 h), 28 Dec 1963–8 Jan 1964, supervised by Stanford's
// William Dement; hallucinations (thought he was football player Paul Lowe,
// thought a street sign was a person); recovery sleep ~14 h 40 min;
// Guinness stopped accepting sleep-deprivation attempts 1997. Stages: 24 h
// ≈ BAC 0.10% / slow reactions / irritable; 36 h microsleeps start;
// 48 h microsleeps common + disorientation + hallucinations start; 72 h
// vivid hallucinations + delusions; 96 h+ psychosis. Fatal familial
// insomnia (FFI): rare prion disease (PRNP mutation), destroys the
// thalamus, progressive total sleeplessness, hallucinations, dementia,
// death usually 7–36 months (avg ~18), <200 cases reported.
// RAKA (navy suit + burgundy tie + quiff) is the story lead who lives the
// 30 sleepless days; TOMMY (fedora + olive field jacket + rust scarf) is
// the channel host who doubts + demands proof. DUO WAJIB (Kondo 7 Des
// 2026): both appear, both names SPOKEN (Raka says "Tommy" S3/S12/S15,
// Tommy says "Raka" S4/S9/S13/S16), they DEBATE (4 exchanges). Dialog
// lip-sync 4.2 Hz via talkAt; mouth closed otherwise. Raka voice Absorbed
// Paintbox, Tommy voice Weary Suitcase, narrator Miles.
// Vertical 9:16, 1080x1920, 30 fps, 2136 frames (71.21 s;
// voice-en-combined.mp3 71.21 s, 280 display words, last word "share."
// f2124-2130; fade f2124-2136).
// FIVE sets, ONE house + street: A. BEDROOM (0,0) — bed 2.0 m with real
// cloth sheets + plump pillows, nightstand + warm lamp, wall clock 3 AM,
// sleep calendar (11 days crossed out), desk with open book + ceramic mug
// + 4 beer glasses, window to the night; B. KITCHEN (30,0) — gas stove
// with burners + knobs, stainless pot, blue volumetric flame, fridge,
// table; C. STREET + CAR (60,0) — road, sidewalks, street lamps, houses,
// the hero car (cutaway interior: driver + passenger seats, round
// steering wheel in Raka's hands, dashboard, mirror) driving +x at
// 1.5 m/s in S11, stopped on the sidewalk in S12–S13; D. LAUNDRY ROOM
// (90,0) — front-load washer (round glass door + buttons), dryer, pile
// of folded/rumpled cloth clothes (the payoff), basket, street-sign
// poster; E. BEDROOM AT DAWN (0,0 again — callback, clock 5 AM, golden
// light through the window, Raka finally ASLEEP lying down).
// Hard cuts between shots. NO visual end card — CTA is VOICE ONLY over
// the closing scene (S19), then a plain fade out.
// Shots timed to words.json/segments.json
// (~/cartoon-shorts-10/what-if-30-days-no-sleep/voice-en/). Shot
// boundaries = segment starts; contiguous (a shot ends where the next
// starts).
// Camera grammar = REFERENSI Ricks Clips (mostly statis + slow push-in +
// HARD CUT) INSIDE the new 3D camera style (Kondo 6 Des 2026 ~04:03 WIB —
// FULL AKTIF): 3 layers per shot (foreground + midground + background),
// >=5 angles, no two consecutive shots from the same angle, helpers from
// ./camera3d.ts. Onetake: RAKA is the carrier (present in every shot) +
// the clock (S1→S5→S18), the book (S5→S6→S18), the spoon (S8→S9), the
// steering wheel (S10 hands → S11–S13), Raka's eyes (S13→S14), the laundry
// pile (S14→S17), the bed (S17→S18). One TRUE REST: S15 f1467-1503
// (1.2 s, camera dead still before the payoff).
// 2.98D v2 (Kondo 6 Des 2026 ~16:30 WIB, DISETUJUI — standar karakter):
// every character draw is wrapped in apply298 v2 (toon-tommy.ts /
// toon-raka.ts / toon.ts) and the pool key carries `|298`. Seed 7 for
// Tommy + Raka (the approved stills' deterministic faces).
// HERO OBJECTS: the SLEEP CALENDAR (30 days, 11 crossed out in red —
// drawn once here as drawCalendarFace and shared by build.ts 3D texture +
// cast.ts Fx cards, so the dates are ALWAYS the same); the STAINLESS POT
// + BLUE FLAME (ref stove-pot-boiling.jpg: blue gas ring, cast-iron
// grates, boiling water); the LAUNDRY PILE (ref laundry-pile.jpg: round
// washer door + colourful folded clothes with real folds — the payoff
// depends on it looking like real clothes, not blobs); the CAR INTERIOR
// (ref car-interior.jpg: round steering wheel, round dials, vents, gear
// stick, woven fabric seats).
// GOLD GLOW, NOT WHITE FLASHES: flashAt() is always 0 in this video —
// the glowing numbers are GOLD Fx (cast.ts), never a white overlay.
//
// WORLD LAYOUT (metres, y=0 floor; cameras stay inside the room they shoot):
// - BEDROOM (0,0): floor x -6..6, z -5..5, ceiling 3.2; bed (x -3.2..-0.2,
//   z -4.7..-2.4, top y=0.55, headboard z=-4.7); nightstand (x -4.3..-3.5,
//   z -4.7..-3.9) + lamp; wall clock (-2.6, 1.7, -4.88) 3 AM (5 AM in
//   S18–S19) — west of Raka so it reads in the hook frame;
//   desk (x 2.6..4.6, z -4.7..-3.7, top y=0.78) + chair (3.6,-3.0);
//   window on the east wall (x=+6, z 0.5..3.5); door south wall.
// - KITCHEN (30,0): floor x 25..35, z -4..4, ceiling 3.2; counter along
//   the back wall (x 26..34, z -3.9..-2.9); stove (x 29.0..30.4, z
//   -3.9..-3.0, burners on top y=0.9, knobs on the front); stainless pot
//   on the front-left burner (29.5,-3.3); fridge (x 33..34.4, z
//   -3.9..-3.0); table (x 30..32, z 0..1.5); window west wall.
// - STREET + CAR (60,0): road along x (44..78, z -2..2), sidewalks,
//   street lamps, houses on the north side (z=-6.5); the hero car drives
//   +x at 1.5 m/s in S11 (carX 60→66.75), parked on the sidewalk in
//   S12–S13 (carX 66.75). Car local: forward +x; driver seat (-0.6,-0.35),
//   passenger seat (-0.6,+0.35), steering wheel (0.1,-0.35), dashboard
//   (0.9, -0.35..0.35); wheels at local x ±1.4, radius 0.33.
// - LAUNDRY (90,0): floor x 85..95, z -4..4, ceiling 3.0; washer
//   (x 87.5..88.7, z -3.9..-3.0, round glass door faces +z); dryer
//   (x 89.0..90.2, z -3.9..-3.0); laundry pile centre (91.5,-0.8);
//   basket (92.5,-2.5); street-sign poster on the back wall (91.5, 1.8).
//
// 19 SHOT (19 narration segments = 19 shots, storyboard 1:1):
// S1 hook f0-118: LOW ANGLE CU — RAKA BIG (60-70%+) sitting on the bed
//   edge, red eyes, messy hair, lamp warm left, clock 3 AM behind him.
//   First subtitle word "Raka" at f0 (0.5 s = f15).
// S2 f118-205: MEDIUM 3/4 — Raka points at the SLEEP CALENDAR (11 days
//   crossed out red, day 30 empty); Tommy leans in. Twist kedua: "The
//   record is eleven." lands f186-196 (6.2-6.5 s, inside the 5-8 s window).
// S3 f205-298: OTS TOMMY — Raka stands tall, smug, "I can do thirty."
//   Dialog RAKA (lip-sync).
// S4 f298-407: REVERSE TWO-SHOT — Tommy challenges: record-holder
//   hallucinated by day nine. Dialog TOMMY (lip-sync).
// S5 f407-517: HIGH ANGLE + DUTCH 6° — Raka walks, swaying, bedroom →
//   desk; 4 beer glasses on the desk (the "four beers" analogy).
// S6 f517-655: MACRO — the OPEN BOOK on the desk (real pages + printed
//   text), number board "1", ceramic mug; Raka's finger traces the same
//   line again and again.
// S7 f655-740: CLOSE-UP FACE — Raka's red eyes, "Why won't the words
//   stay still?" Dialog RAKA (lip-sync). Punch-in.
// S8 f740-866: MEDIUM — the SPOON falls off the desk (slow-mo, real
//   gravity + bounce); number board "2"; Tommy enters at the door.
// S9 f866-929: LOW ANGLE — Tommy's hand on Raka's shoulder, "Breathe.";
//   Raka breathes (chest 0.45 Hz). Dialog TOMMY (lip-sync).
// S10 f929-1047: LOW ANGLE KITCHEN — the gas stove, stainless pot,
//   BLUE volumetric flame, water boiling over + steam; number board "3";
//   Raka's hand reaches SLOWLY, lagging behind the boil.
// S11 f1047-1185: SIDE TRACKING — the car drives down the night street
//   (wheels turn = distance/radius); Raka at the wheel, eyes closing for
//   a microsleep; number board "4" on the dashboard.
// S12 f1185-1258: OTS STEERING — car stopped on the sidewalk; Raka
//   panics, "Why is the car on the sidewalk?" Dialog RAKA (lip-sync).
// S13 f1258-1349: EXTREME CLOSE-UP EYES — Raka's eyes close 0.8 s (not
//   a normal 4-frame blink) then snap open. Dialog TOMMY (lip-sync,
//   off-frame). Rack focus eyes → Tommy.
// S14 f1349-1467: CRANE DOWN LAUNDRY — washer (round glass door) → the
//   LAUNDRY PILE; number board "5"; a shirt on top of the pile shifts
//   slightly, like it moved; Raka points, shock.
// S15 f1467-1550: LOW ANGLE + TRUE REST 1.2 s — the pile looms like a
//   figure (folds = shoulders + shadow head); Raka stares. CAMERA DEAD
//   STILL f1467-1503, then ONE smootherstep glide to the pile f1504-1550
//   (v4: snap 12f DIBATALKAN). Dialog RAKA (lip-sync).
// S16 f1550-1637: REVERSE — Tommy lifts one shirt (cloth falls naturally,
//   the "figure" collapses into an ordinary pile). "It is laundry."
//   Dialog TOMMY (lip-sync).
// S17 f1637-1746: WIDE LAUNDRY — Raka + Tommy sit on the floor leaning
//   on the washer; the street-sign poster on the wall (Gardner thought a
//   sign was a person); Raka points at it.
// S18 f1746-1949: SLOW PUSH-IN FACE — BEDROOM AT DAWN (callback S1):
//   golden light through the window, clock 5 AM, Raka LYING DOWN asleep
//   (flat, head on pillow, blanket over his body, eyes closed — NEVER
//   sitting up); Tommy sits in the chair, closes the book. Twist: FFI.
// S19 f1949-2136: CRANE UP + PULL-BACK — wide dawn bedroom: Raka sleeps,
//   Tommy switches the lamp off; "Day thirty?" + CTA voice; fade out
//   f2124-2136.
//
// ANGLE PLAN (camera3d anglePlan):
// S1 low | S2 medium 3/4 | S3 OTS | S4 reverse two-shot | S5 high + Dutch |
// S6 macro | S7 close-up | S8 medium | S9 low | S10 low kitchen |
// S11 side tracking | S12 OTS steering | S13 macro eyes | S14 crane down |
// S15 low (REST) | S16 reverse | S17 wide | S18 slow push-in | S19 crane up.
// 12+ distinct angles, no two consecutive the same.
//
// RIG CHECK: sleep calendar — BISA (3D card + canvas texture, diegetic);
// open book with real pages — BISA (3D: two page slabs + canvas text
// texture, not a block); spoon fall — BISA (3D spoon + gravity arc +
// bounce); blue gas flame — BISA (volumetric cones + emissive + flicker,
// NOT a pasted flame picture); car cutaway interior — BISA (seats +
// steering torus + dashboard, driver seated with contact); microsleep eye
// close — BISA (lidAt override 0.8 s); laundry pile as a figure — BISA
// (cloth blobs with folds + shadow); sleeping lying down — BISA (blanket
// mound 3D + sleeping-head Fx card on the pillow, eyes closed); walking
// forward — BISA (translate + bodySide "march" walk cycle, stride matched
// to ground speed); lip-sync — BISA (talkAt 4.2 Hz, mouth "O" override);
// S15 rest — BISA (camera function returns a constant pose for 36 f, and
// world.ts zeroes the micro-vibration during the rest).
import {
  lowAngle, highAngle, pushIn3d, trackingSide, toCamFn, ots,
  anglePlan,
} from "./camera3d";
import type { Beat, AngleChoice } from "./camera3d";

export const FPS = 30;
export const TOTAL = 2136; // 71.21 s; voice ends f2130 ("share."), fade f2124-2136
export const D0 = 0;
export const GATE_X = -30; // unused (kept for import compat)
export const FLAG_X = 30; // unused
export const FLAG_Z = 10; // unused
export const SIGN_X = 91.5; // street-sign poster, laundry back wall
export const ARSENAL_X = 28; // unused
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
// smootherstep orde-5 — v4 "SMOOTH PARAH": turunan NOL di kedua ujung
// (akselerasi mulai/berhenti bertahap, tanpa lompatan percepatan seperti
// smooth orde-3). Dipakai di carXAt + rakaWalkAt (gerakan tracking yang
// kameranya mewarisi start/stop-nya) + shirtLiftAt (u-nya juga menggerakkan
// lengan kartu "lift", jadi start/stop harus lembut); fungsi lain (boilAt,
// flameAt, microAt, pileFlatAt, lampAt, calendarGlowAt, numberGlowAt)
// TETAP pakai smooth — itu animasi prop, bukan gerakan kamera.
export const smooth5 = (x: number) => { const u = clamp01(x); return u * u * u * (u * (u * 6 - 15) + 10); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;

// ---------------- shared world constants ----------------
export const RAKA_HOME: [number, number] = [-1.7, -2.3]; // RAKA on the bed edge (S1 hook)
export const TOMMY_HOME: [number, number] = [-2.15, -2.7]; // TOMMY peeking over Raka's shoulder (S1) — v3: was (-2.35,-2.75), his hat was cut at the left frame edge in the v1 render f30
export const BED_POS: [number, number] = [-1.7, -3.55]; // bed centre
export const CLOCK_POS: [number, number] = [-2.6, -4.88]; // wall clock, back wall — west of Raka so it reads whole in the hook (f30 v2: at -0.6 only a cut arc showed at the frame edge)
export const CALENDAR_POS: [number, number] = [2.7, -4.88]; // sleep calendar, back wall
export const DESK_POS: [number, number] = [3.6, -4.2]; // desk centre
export const BOOK_POS: [number, number] = [3.4, -4.2]; // open book on the desk
export const MUG_POS: [number, number] = [4.2, -4.3]; // ceramic mug on the desk
export const STOVE_POS: [number, number] = [29.7, -3.45]; // gas stove
export const POT_POS: [number, number] = [29.5, -3.3]; // stainless pot on the burner
export const CAR_POS: [number, number] = [60, 0]; // car start (S11)
export const WASHER_POS: [number, number] = [88.1, -3.45]; // front-load washer
export const PILE_POS: [number, number] = [91.5, -0.8]; // laundry pile centre
export const BEDROOM_POS: [number, number] = [0, 0];
export const KITCHEN_POS: [number, number] = [30, 0];
export const STREET_POS: [number, number] = [60, 0];
export const LAUNDRY_POS: [number, number] = [90, 0];
// compat names (world.ts/cast.ts import some earlier-video names)
export const SOFA_POS: [number, number] = [-1.7, -2.3];
export const TABLE_POS: [number, number] = [3.6, -4.2];
export const CRT_POS: [number, number] = [29.4, -1.5];
export const BRAIN_POS: [number, number] = [30, -1.9];
export const PHONE_POS: [number, number] = [30.9, -1.2];
export const LIVING_POS: [number, number] = [0, 0];
export const LAB_POS: [number, number] = [30, 0];
export const CAMP: [number, number] = [0, -2.1];
export const CHAIR_POS: [number, number] = [3.6, -3.0];
export const TENT_POS: [number, number] = [60, -6.5];
export const SURFACE: [number, number] = [60, 0];
export const TEXAS: [number, number] = [60, -50];
export const MOUTH: [number, number] = [-1.7, -2.3];
export const JAKE_HOME: [number, number] = RAKA_HOME;
export const MACHINE_POS: [number, number] = WASHER_POS;
export const STOOL_POS: [number, number] = [3.6, -3.0];
export const FEY_HOME: [number, number] = TOMMY_HOME;
export const BELL_POS: [number, number] = [60, -6.5];
export const SCALE_POS: [number, number] = TABLE_POS;
export const VAULT_POS: [number, number] = TABLE_POS;
export const LENA_POS: [number, number] = TOMMY_HOME;
export const SIFFRE_HOME: [number, number] = RAKA_HOME;
export const TIM_HOME: [number, number] = TOMMY_HOME;

// ---------------- story beats (frames at 30 fps, from words.json) ----------------
// Shot boundaries = segment starts (segments.json): each shot starts exactly
// when its narration segment starts; shot ends where the next segment starts.
export const HOOK_END = 115;     // seg 0 ends ("time." ends f114)
export const ONE_W = 0;          // "Raka" — first word, f0 (subtitle < 0.5 s = f15)
export const RAKA_W = 205;       // "Tommy," — RAKA dialog starts (seg 2, Absorbed Paintbox)
export const FOURTEEN_W = 295;   // "me." ends f295 (seg 2)
export const TOMMY_W = 298;      // "Raka," — TOMMY dialog starts (seg 3, Weary Suitcase)
export const AGO_W = 403;        // "thirty." ends f403 (seg 3)
export const BUT_W = 407;        // "Day" — seg 4 starts (S5)
export const LOS_W = 118;        // "Nobody" — seg 1 starts (S2, twist kedua)
export const BUTTON_W = 202;     // "eleven." ends f196 (seg 1)
export const COUNT_W = 517;      // "Number" — seg 5 starts (S6, efek 1)
export const ORDER_W = 652;      // "sense." ends f652 (seg 5)
export const IN_W = 655;         // "Read" — RAKA dialog starts (seg 6, Absorbed Paintbox)
export const HERE_W = 929;       // "Number" — seg 9 starts (S10, efek 3 kompor)
export const IT_W = 1047;        // "Number" — seg 10 starts (S11, efek 4 mobil)
export const SO_W = 866;         // "It" — TOMMY dialog starts (seg 8, Weary Suitcase)
export const CHEATING_W = 926;   // "Breathe." ends f926 (seg 8)
export const LUCKILY_W = 1746;   // "And" — seg 17 starts (S18, twist FFI)
export const SCRATCH_W = 1734;   // record scratch 0.4 s before the twist (music stops)
export const SO2_W = 1258;       // "You" — TOMMY dialog starts (seg 12, Weary Suitcase)
export const SHE2_W = 1467;      // "Tommy!" — RAKA dialog starts (seg 14, Absorbed Paintbox)
export const ONLY_W = 1637;      // "The" — seg 16 starts (S17, Gardner)
export const SUBSCRIBE = 2098;   // "Subscribe," (~69.9 s)
export const SHARE_LAST = 2124;  // "share." — last word (70.8-71.0 s)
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
export const EVERY_W = 0; export const COUNT_W2 = 0; export const TWO_MIN = 0; export const ONE_W2 = 0;
export const FIVE_COUNT = 0; export const TOOK_W = 0; export const PHONE_RANG = 0; export const MICHEL_TIM = 0;
export const TEST_OVER = 0; export const THATS_W = 0; export const AUG20_W = 0; export const LOST_W = 0;
export const HALF_W = 0; export const TEN_W = 0; export const TEXAS_W = 0; export const ROCKS_W = 0;
export const LIVES_W = 0; export const DAY_LAST = SHARE_LAST;
// legacy dialog names (cast.ts compat)
export const ONE_MORE_W = RAKA_W; export const THE_ONE_W = FOURTEEN_W; export const LENA_W = TOMMY_W; export const WINNING_W = AGO_W;
export const STOPPED = HOOK_END; export const JAKE_W = LOS_W; export const ELEVEN_W = 196;
export const PLAYING_W = BUTTON_W; export const IN1895_W = BUT_W; export const SEEMED_W = ORDER_W; export const DECIDES_W = COUNT_W;
export const THEATER_W = ORDER_W; export const RIGGED_W = IN_W; export const MILLION_W = HERE_W; export const ALMOST_W = SO_W;
export const DIFF_W = CHEATING_W; export const IN2009_W = HERE_W; export const KEPT_W = IT_W; export const TRICK_W = LUCKILY_W;
export const FOREVER_W = IT_W; export const WORST_W = HERE_W; export const HIGH_W = IT_W; export const LOSING_W = IT_W;
export const COINS_W = IT_W; export const KEEPS_W = SO2_W; export const PLAYING2_W = CHEATING_W;

// ---------------- narration segments (frames) ----------------
export const SEGS: [number, number][] = [
  [0, 115], [118, 202], [205, 295], [298, 403], [407, 514],
  [517, 652], [655, 737], [740, 863], [866, 926], [929, 1044],
  [1047, 1182], [1185, 1255], [1258, 1346], [1349, 1464],
  [1467, 1547], [1550, 1634], [1637, 1743], [1746, 1946], [1949, 2136],
];
// RAKA talks (Absorbed Paintbox): segs 2, 6, 11, 14 (dialogue).
// TOMMY talks (Weary Suitcase): segs 3, 8, 12, 15 (dialogue).
// Miles narrates the rest (no lip-sync — mouth closed).
export const RAKA_TALK: [number, number][] = [[205, 295], [655, 737], [1185, 1255], [1467, 1547]];
export const TOMMY_TALK: [number, number][] = [[298, 403], [866, 926], [1258, 1346], [1550, 1634]];

// ---------------- animated states ----------------
export const carXAt = (f: number) => {
  if (f < IT_W) return 60; // parked before S11
  if (f >= 1185) return 66.75; // stopped on the sidewalk (S12–S13)
  return 60 + (66.75 - 60) * smooth5((f - IT_W) / (1185 - IT_W)); // S11 drive, 1.5 m/s — v4: smooth5 (orde-5), start/stop tanpa sentakan
};
export const wheelAt = (f: number) => {
  if (f < IT_W) return 0;
  const d = Math.min(carXAt(f) - 60, 6.75);
  return d / 0.33; // radians = distance / radius (r = 0.33 m)
};
// Spoon (S8): slides off the desk edge at f770, falls 0.78 m to the floor
// (g = 9.8 m/s² → ~0.40 s = 12 f), bounces twice (0.35 / 0.12 height), rests.
export const spoonAt = (f: number): [number, number, number, number] => {
  const x0 = 4.3, z0 = -3.55, yDesk = 0.80, yFloor = 0.02;
  if (f < 770) return [x0, yDesk, z0, 0];
  const t = (f - 770) / 30;
  if (t < 0.4) { const u = t / 0.4; return [x0 + 0.25 * u, yDesk - (yDesk - yFloor) * u * u, z0 + 0.15 * u, u * 2.2]; }
  const t2 = t - 0.4;
  if (t2 < 0.3) { const u = t2 / 0.3; return [x0 + 0.25 + 0.06 * u, yFloor + 0.35 * 4 * u * (1 - u), z0 + 0.15 + 0.05 * u, 2.2 + u * 0.6]; }
  const t3 = t2 - 0.3;
  if (t3 < 0.2) { const u = t3 / 0.2; return [x0 + 0.31 + 0.02 * u, yFloor + 0.12 * 4 * u * (1 - u), z0 + 0.20 + 0.02 * u, 2.8 + u * 0.4]; }
  return [x0 + 0.33, yFloor, z0 + 0.22, 3.2];
};
// Pot boil (S10): water level + bubbles + spill from f975; steam rises after.
export const boilAt = (f: number) => {
  if (f < HERE_W) return 0;
  if (f < 975) return smooth((f - HERE_W) / 46) * 0.5; // heating up
  return 0.5 + smooth((f - 975) / 40) * 0.5; // boiling over
};
export const flameAt = (f: number) => {
  if (f < HERE_W || f >= IT_W) return 0;
  const flick = 0.92 + 0.08 * Math.sin(f * 0.55) * Math.sin(f * 0.23);
  return (0.7 + 0.3 * smooth((f - HERE_W) / 30)) * flick;
};
export const steamAt = (f: number) => (f < 975 ? 0 : smooth((f - 975) / 45));
// Microsleep (S11–S13): Raka's eyelids close 0.8 s (f1290–1314, 24 f —
// NOT a normal 4-frame blink), then snap open. Also a slow droop in S11.
export const microAt = (f: number) => {
  if (f >= 1290 && f < 1314) return smooth((f - 1290) / 6) * (1 - smooth((f - 1308) / 6));
  if (f >= 1150 && f < 1185) return 0.45 * Math.sin((f - 1150) / 35 * Math.PI); // drooping in S11
  return 0;
};
// Laundry shadow (S14): a shirt on top of the pile shifts slightly,
// like it moved (f1400–1420), then still.
export const shadowAt = (f: number) => {
  if (f < 1400 || f >= 1420) return 0;
  return Math.sin((f - 1400) / 20 * Math.PI) * 0.05;
};
// Tommy lifts a shirt in S16 (f1560–1610, u = smooth5 over 50 f): the shirt
// rises from the pile top, swings in to Tommy's left side and is HELD at
// his side — the "figure" collapses (pileFlatAt 0→1, unchanged).
// v4-lift (9 Des 2026): the v1/v3/v4 lift only raised the shirt 0.5 m
// VERTICALLY in place, 0.85 m from Tommy — it never reached his hand and
// read as a pile disc at the frame edge (main-agent verdict 17:03 WIB).
// v4-lift r2: the FIRST lift geometry (Tommy (91.3,-1.25), hold y 1.15)
// ALSO failed its own stills — Tommy's hat was cut at the left frame edge,
// the shirt hid behind his head, his foot sank into the pile. The hold is
// therefore at WAIST height (y 0.95, below the head, left of the torso)
// and Tommy stands 0.72 m from the pile centre at (91.2,-1.45), so his
// feet clear the pile in frame (probe: feet x 369 vs pile max x 300).
// Path anchors (probe-verified against the S16 camera, az 120):
//   S (91.5,0.52,-0.8) pile top → M (91.43,0.835,-0.95) → E (91.36,0.95,-1.105)
// hold at E f1610–1637 with a small sway. TIMING (no floating shirt):
// the hand reaches the shirt FIRST (linear v 0→0.15, f1560–1567, shirt
// still on the pile), then hand + shirt travel TOGETHER (v 0.15→1) on the
// same clock — the card arm (prop "lift", toon-tommy.ts) takes the same
// linear v and applies the same split/easing, so arm + 3D fist + shirt
// meet exactly, never floating. The 3D fist (shirtFistAt) rides the
// shirt's Tommy-side edge (0.12 m toward Tommy).
export const shirtLiftAt = (f: number) => (f < 1560 ? 0 : f >= 1610 ? 1 : smooth5((f - 1560) / 50));
const SHIRT_S: V3 = [91.5, 0.52, -0.8];
const SHIRT_M: V3 = [91.43, 0.835, -0.95];
const SHIRT_E: V3 = [91.36, 0.95, -1.105];
const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
export const shirtAt = (f: number): V3 => {
  const v = clamp01((f - 1560) / 50);
  if (f >= 1610) {
    // hold: tiny sway so the held shirt stays alive, no drift
    return [SHIRT_E[0] + 0.008 * Math.sin((f - 1610) * 0.13), SHIRT_E[1] + 0.015 * Math.sin((f - 1610) * 0.18), SHIRT_E[2] + 0.008 * Math.cos((f - 1610) * 0.11)];
  }
  if (v < 0.15) return SHIRT_S; // hand is still reaching for it (f1560–1567)
  const w = (v - 0.15) / 0.85;
  if (w < 0.5) {
    const k = smooth(w / 0.5);
    const p = lerp3(SHIRT_S, SHIRT_M, k);
    // bow 0.08 m toward the camera mid-swing so the path reads as a lift, not a levitation
    const bow = 0.08 * Math.sin(Math.PI * k);
    return [p[0] + 0.677 * bow, p[1], p[2] - 0.736 * bow];
  }
  return lerp3(SHIRT_M, SHIRT_E, smooth((w - 0.5) / 0.5));
};
// 3D fist: rides the shirt's Tommy-side edge (0.21 m toward Tommy) so the
// hand is always ON the shirt, never floating beside it. 0.21 m (not
// 0.12): at 0.12 the fist was swallowed by the fat shirt ellipsoid and
// invisible in stills r2; at 0.32 it floated 112 px past the shirt's
// visible edge. 0.21 puts its screen centre (241,1091) just at the shirt's
// right edge (~230) at f1610 — a skin ball gripping the edge.
export const shirtFistAt = (f: number): V3 => {
  const p = shirtAt(f);
  const dx = 91.2 - p[0], dz = -1.45 - p[2], l = Math.hypot(dx, dz) || 1; // Tommy's S16 position
  return [p[0] + (dx / l) * 0.21, p[1], p[2] + (dz / l) * 0.21];
};
export const pileFlatAt = (f: number) => (f < 1580 ? 0 : f >= 1637 ? 1 : smooth((f - 1580) / 57));
// Clock: 3 AM through S1–S17; 5 AM at dawn (S18–S19).
export const clockAt = (f: number) => (f >= LUCKILY_W ? 5 : 3);
// Raka's walk (S5): bedroom → desk, f407–514, 5.3 m in 3.57 s (1.5 m/s),
// swaying (tired). Path: (-1.7,-2.3) → (0.5,-2.6) → (3.6,-3.0).
export const rakaWalkAt = (f: number): [number, number] => {
  const u = clamp01((f - BUT_W) / (514 - BUT_W));
  const e = smooth5(u); // v4: smooth5 (orde-5) — kamera S5 mewarisi start/stop jalan Raka
  const x = -1.7 + (3.6 - -1.7) * e;
  const z = -2.3 + (3.6 - -1.7) * 0 + (-3.0 - -2.3) * e + Math.sin(e * Math.PI) * -0.3;
  return [x, z];
};
// Lamp: warm in the bedroom all night; Tommy switches it OFF at f2070 (S19).
export const lampAt = (f: number) => (f >= 2070 ? smooth((2070 + 30 - f) / 30) : 1);
// Calendar glow: the crossed-out "11" glows gold when Raka points at it (S2).
export const calendarGlowAt = (f: number) => {
  if (f < LOS_W || f >= RAKA_W) return 0;
  const u = (f - LOS_W) / (RAKA_W - LOS_W);
  return smooth(u / 0.2) * (1 - smooth((u - 0.8) / 0.2)) * 0.85;
};
// Number boards 1–5 glow gold when their effect is named.
export const numberGlowAt = (f: number, n: number) => {
  const start = [COUNT_W, 740, HERE_W, IT_W, 1349][n - 1];
  const end = start + 90;
  if (f < start || f >= end) return 0;
  const u = (f - start) / 90;
  return smooth(u / 0.15) * (1 - smooth((u - 0.85) / 0.15)) * 0.8;
};
// Brain glow — unused in this video (kept for import compat).
export const brainGlowAt = (_f: number) => 0;
// Reel — unused in this video (kept for import compat).
export const reelAt = (_f: number) => 0;
// Envelope/email — unused (kept for import compat).
export const envelopeAt = (_f: number) => 0;
export const emailAt = (_f: number) => 0;
// Flash — ALWAYS 0 in this video (gold glow, not white flashes).
export const flashAt = (_f: number) => 0;
export const FLASHES: [number, number][] = [];
export const gateOpenAt = (_f: number) => 0;
export const flagDropAt = (_f: number) => 0;
// Rain — none in this video.
export const rainAt = (_f: number) => 0;
// Fade out: last 12 frames.
export const fadeAt = (f: number) => (f < SHARE_LAST ? 0 : clamp01((f - SHARE_LAST) / (TOTAL - SHARE_LAST)));

// ---------------- light / fog ----------------
export type LightKind = "night" | "golden";
// Night (bedroom/kitchen/street/laundry, S1–S17): the "night" preset in
// lights.ts is NOT a dark night — pale sky, warm lamps, readable faces.
// Golden dawn (S18–S19): warm sunrise through the east window.
export const lightAt = (f: number): LightKind => (f < LUCKILY_W ? "night" : "golden");
export const fogAt = (f: number) => (f < LUCKILY_W ? 0.05 : 0.02);

// ---------------- character positions ----------------
// RAKA positions per shot (x, z). Mode is chosen in cast.ts.
export const rakaAt = (f: number): [number, number] => {
  if (f < LOS_W) return RAKA_HOME; // S1: bed edge (hook)
  if (f < 205) return [1.5, -3.9]; // S2: standing by the CALENDAR, pointing at it — v3: was at the bed edge (-1.7,-2.3), 4.4 m from the calendar, out of frame in v3f186
  if (f < BUT_W) return RAKA_HOME; // S3–S4: bed edge / standing by the bed
  if (f < 514) return rakaWalkAt(f); // S5: walking to the desk
  if (f < 740) return [3.6, -3.95]; // S6–S7: seated at the desk — v3: moved north 0.95 m to the desk (was -3.0, 1.2 m south of the book); his "write" hand reaches east at chest height and only lands over the desk from here
  if (f < HERE_W) return [3.6, -2.9]; // S8–S9: standing at the desk
  if (f < IT_W) return [29.3, -2.2]; // S10: kitchen, WEST of the stove, reaching EAST to the pot (29.5) — v3: was (30.3,-2.2) east of the stove with his reach pointing away from the pot, pot hidden behind Tommy
  if (f < 1185) return [carXAt(f) - 0.6, 0.35]; // S11: driving (car-relative, driver south side)
  if (f < 1349) return [66.75 - 0.6, 0.35]; // S12–S13: stopped on the sidewalk
  if (f < 1637) return [91.0, -1.8]; // S14–S16: laundry room, pointing at the pile (f1500 v1: Raka at 90.5 was half-cut at the left frame edge)
  if (f < LUCKILY_W) return [89.5, -2.6]; // S17: sitting on the laundry floor
  return BED_POS; // S18–S19: LYING on the bed (cast renders the sleeping head + blanket)
};
export const tommyAt = (f: number): [number, number] => {
  if (f < LOS_W) return TOMMY_HOME; // S1: behind Raka's shoulder
  if (f < 205) return [0.9, -3.6]; // S2: leaning in beside Raka at the calendar — v3: was (1.2,-1.7), 2.5 m south of the wall, out of frame in v3f186
  if (f < BUT_W) return [1.2, -1.7]; // S3–S4: leaning in by the calendar — v3: was (1.6,-2.0); Tommy was half-cut at the right edge and his hat covered "RECORD: 11 DAYS" / "DAY 30?" in the v1 render f186
  if (f < 740) return [0, 3.8]; // S5–S7: at the bedroom door (off-frame mostly)
  if (f < 866) return [0.5, 3.5]; // S8: entering through the door
  if (f < HERE_W) return [2.6, -2.4]; // S9: hand on Raka's shoulder
  if (f < IT_W) return [30.7, -1.9]; // S10: kitchen, EAST of the stove, watching — v3: was (29.7,-1.9) directly south of the stove, hiding the pot + flame from the camera
  if (f < 1185) return [carXAt(f) - 0.6, -0.35]; // S11: passenger seat (car-relative)
  if (f < 1349) return [66.75 - 0.6, -0.35]; // S12–S13: passenger seat, stopped
  if (f < 1550) return [88.5, -1.2]; // S14–S15: laundry, off to the side
  if (f < 1637) return [91.2, -1.45]; // S16: beside the pile, lifting the shirt — v4-lift r2: (91.3,-1.25) put his hat half out of frame, the shirt behind his head and his foot in the pile (stills v4-s16-lift r1). Now 0.72 m from the pile centre, feet clear of the pile in frame (probe: feet x 369 vs pile max x 300), hat whole, shirt at his left side below the head
  if (f < LUCKILY_W) return [90.8, -2.6]; // S17: sitting on the laundry floor
  if (f < 2070) return [1.2, -2.6]; // S18–S19: standing beside the bed, watching Raka sleep
  return [1.2, -2.6];
};
export const rakaVisible = (f: number) => f < TOTAL;
export const tommyVisible = (f: number) => f < TOTAL;
// compat aliases
export const rookAt = rakaAt; export const mollyAt = tommyAt;
export const rookVisible = rakaVisible; export const mollyVisible = tommyVisible;
export const jakeAt = rakaAt; export const jakeVisible = rakaVisible;
export const lenaAt = tommyAt; export const lenaVisible = tommyVisible;
export const siffreAt = rakaAt; export const siffreVisible = rakaVisible;
export const timAt = tommyAt; export const timVisible = tommyVisible;
export const michelAt = tommyAt; export const michelVisible = tommyVisible;
export const pedestrianAt = (_f: number): [number, number] => [60, -6.5];
export const pedestrianPhase = (_f: number) => 0;
export const CROWD_N = 0;

// ---------------- lip-sync ----------------
// talkAt(f): 0 when silent, else a 4.2 Hz open/close cycle (mouth "O"
// override in cast.ts). Narrator segments: mouth closed for both.
export const talkAt = (f: number) => {
  const inRange = (rs: [number, number][]) => rs.some(([a, b]) => f >= a && f < b);
  if (!inRange(RAKA_TALK) && !inRange(TOMMY_TALK)) return 0;
  return 0.5 + 0.5 * Math.sin((f / FPS) * 2 * Math.PI * 4.2);
};
export const rakaTalking = (f: number) => RAKA_TALK.some(([a, b]) => f >= a && f < b);
export const tommyTalking = (f: number) => TOMMY_TALK.some(([a, b]) => f >= a && f < b);
// compat
export const jakeTalking = rakaTalking; export const lenaTalking = tommyTalking;
export const siffreTalking = rakaTalking; export const timTalking = tommyTalking;

// ---------------- sleep calendar face ----------------
// Drawn once here and shared by build.ts (3D texture) + cast.ts (Fx cards),
// so the dates are ALWAYS the same: 30 days, days 1–11 crossed out in red,
// day 30 circled in gold, "SLEEP" header, "DAY 30?" footer.
// Canvas 512x640, (0,0) top-left.
export const drawCalendarFace = (g: CanvasRenderingContext2D) => {
  const W = 512, H = 640;
  g.clearRect(0, 0, W, H);
  g.fillStyle = "#f7f2e6"; g.fillRect(0, 0, W, H);
  g.strokeStyle = "#2b2118"; g.lineWidth = 10; g.strokeRect(5, 5, W - 10, H - 10);
  g.fillStyle = "#1d3a6b"; g.fillRect(5, 5, W - 10, 84);
  g.fillStyle = "#ffffff"; g.font = "bold 52px Arial"; g.textAlign = "center";
  g.fillText("SLEEP", W / 2, 62);
  g.fillStyle = "#2b2118"; g.font = "bold 30px Arial";
  g.fillText("DAYS WITHOUT SLEEP", W / 2, 128);
  // 30 days: 6 cols x 5 rows
  const cw = 72, ch = 72, x0 = 44, y0 = 158;
  for (let d = 1; d <= 30; d++) {
    const col = (d - 1) % 6, row = Math.floor((d - 1) / 6);
    const cx = x0 + col * cw + cw / 2, cy = y0 + row * ch + ch / 2;
    g.strokeStyle = "#8a7a5c"; g.lineWidth = 2; g.strokeRect(cx - 32, cy - 32, 64, 64);
    g.fillStyle = "#2b2118"; g.font = "bold 34px Arial"; g.textAlign = "center";
    g.fillText(String(d), cx, cy + 12);
    if (d <= 11) { // crossed out in red — the record
      g.strokeStyle = "#c0392b"; g.lineWidth = 6;
      g.beginPath(); g.moveTo(cx - 28, cy - 28); g.lineTo(cx + 28, cy + 28); g.stroke();
      g.beginPath(); g.moveTo(cx + 28, cy - 28); g.lineTo(cx - 28, cy + 28); g.stroke();
    }
    if (d === 30) { // day 30 circled in gold — the question
      g.strokeStyle = "#c9a227"; g.lineWidth = 6;
      g.beginPath(); g.arc(cx, cy, 34, 0, Math.PI * 2); g.stroke();
    }
  }
  g.fillStyle = "#c0392b"; g.font = "bold 34px Arial";
  g.fillText("RECORD: 11 DAYS", W / 2, 560);
  g.fillStyle = "#1d3a6b"; g.font = "bold 40px Arial";
  g.fillText("DAY 30?", W / 2, 612);
};

// ---------------- shots ----------------
export type Light = "day" | "golden" | "night" | "silver";
export type Crowd = "hook" | "calendar" | "dialog" | "walk" | "book" | "face" | "spoon" | "shoulder" | "stove" | "car" | "steering" | "eyes" | "crane" | "pile" | "shirt" | "wide" | "sleep" | "dawn";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 118, light: "night", crowd: "hook", tau: (t) => t },
  { id: 2, a: 118, b: 205, light: "night", crowd: "calendar", tau: (t) => t },
  { id: 3, a: 205, b: 298, light: "night", crowd: "dialog", tau: (t) => t },
  { id: 4, a: 298, b: 407, light: "night", crowd: "dialog", tau: (t) => t },
  { id: 5, a: 407, b: 517, light: "night", crowd: "walk", tau: (t) => t },
  { id: 6, a: 517, b: 655, light: "night", crowd: "book", tau: (t) => t },
  { id: 7, a: 655, b: 740, light: "night", crowd: "face", tau: (t) => t },
  { id: 8, a: 740, b: 866, light: "night", crowd: "spoon", tau: (t) => t },
  { id: 9, a: 866, b: 929, light: "night", crowd: "shoulder", tau: (t) => t },
  { id: 10, a: 929, b: 1047, light: "night", crowd: "stove", tau: (t) => t },
  { id: 11, a: 1047, b: 1185, light: "night", crowd: "car", tau: (t) => t },
  { id: 12, a: 1185, b: 1258, light: "night", crowd: "steering", tau: (t) => t },
  { id: 13, a: 1258, b: 1349, light: "night", crowd: "eyes", tau: (t) => t },
  { id: 14, a: 1349, b: 1467, light: "night", crowd: "crane", tau: (t) => t },
  { id: 15, a: 1467, b: 1550, light: "night", crowd: "pile", tau: (t) => t },
  { id: 16, a: 1550, b: 1637, light: "night", crowd: "shirt", tau: (t) => t },
  { id: 17, a: 1637, b: 1746, light: "night", crowd: "wide", tau: (t) => t },
  { id: 18, a: 1746, b: 1949, light: "golden", crowd: "sleep", tau: (t) => t },
  { id: 19, a: 1949, b: 2136, light: "golden", crowd: "dawn", tau: (t) => t },
];
/** HARD CUT semua (gaya referensi Ricks Clips): tanpa dissolve. */
export const XFADE: Record<number, number> = {};

export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

// ---------------- angle plan (camera3d — GAYA KAMERA BARU full aktif) ----------------
export const BEATS: Beat[] = [
  { id: 1, kind: "hook" },
  { id: 2, kind: "establishing" },
  { id: 3, kind: "emosi" },
  { id: 4, kind: "emosi" },
  { id: 5, kind: "aksi" },
  { id: 6, kind: "emosi" },
  { id: 7, kind: "emosi" },
  { id: 8, kind: "emosi" },
  { id: 9, kind: "emosi" },
  { id: 10, kind: "aksi" },
  { id: 11, kind: "aksi" },
  { id: 12, kind: "emosi" },
  { id: 13, kind: "klimaks" },
  { id: 14, kind: "klimaks" },
  { id: 15, kind: "klimaks" },
  { id: 16, kind: "emosi" },
  { id: 17, kind: "emosi" },
  { id: 18, kind: "klimaks" },
  { id: 19, kind: "penutup" },
];
export const ANGLE_PLAN_AUTO: AngleChoice[] = anglePlan(BEATS);
export const ANGLE_PLAN: { id: number; angle: string; move: string; note: string }[] = [
  { id: 1, angle: "low", move: "lowAngle", note: "hook — RAKA BIG (60-70%+) sitting on the bed edge, red eyes, messy hair, warm lamp left, wall clock 3 AM behind him; TOMMY peeking over his shoulder" },
  { id: 2, angle: "medium 3/4", move: "pushIn3d (az +20, from the east)", note: "sleep calendar — Raka points at the calendar (11 days crossed out red, day 30 circled gold); Tommy leans in; twist kedua 'The record is eleven.' f186-196" },
  { id: 3, angle: "OTS Tommy", move: "ots (shoulder Tommy)", note: "dialog RAKA (lip-sync) — Raka stands tall, smug, 'I can do thirty. Easy. Watch me.'" },
  { id: 4, angle: "reverse two-shot", move: "ots (shoulder Raka)", note: "dialog TOMMY (lip-sync) — Tommy challenges: the record-holder hallucinated by day nine" },
  { id: 5, angle: "high + Dutch 6°", move: "pushIn3d (elev 38, roll 6°)", note: "Raka walks, swaying, bedroom → desk (translate + walk cycle, 1.5 m/s); 4 beer glasses on the desk (the 'four beers' analogy)" },
  { id: 6, angle: "macro book", move: "pushIn3d (elev 55)", note: "macro open book on the desk (real pages + printed text), number board '1', ceramic mug; Raka's finger traces the same line again" },
  { id: 7, angle: "close-up face", move: "pushIn3d (punch-in)", note: "dialog RAKA (lip-sync) — red eyes, 'Why won't the words stay still?'" },
  { id: 8, angle: "medium", move: "pushIn3d (az 20)", note: "the SPOON slides off the desk and falls (real gravity + 2 bounces); number board '2'; Tommy enters at the door" },
  { id: 9, angle: "low", move: "lowAngle", note: "dialog TOMMY (lip-sync) — Tommy's hand on Raka's shoulder, 'Breathe.'; Raka breathes (chest 0.45 Hz)" },
  { id: 10, angle: "low kitchen", move: "lowAngle", note: "gas stove, stainless pot, BLUE volumetric flame, water boiling over + steam; number board '3'; Raka's hand reaches SLOWLY, lagging the boil" },
  { id: 11, angle: "3/4 front tracking", move: "custom track (car speed 1.5 m/s, southeast)", note: "the car drives down the night street (wheels turn = distance/radius); Raka at the wheel, eyes drooping, wheel in his hands; number board '4' on the far door" },
  { id: 12, angle: "two-shot car", move: "pushIn3d (az 30, southeast)", note: "dialog RAKA (lip-sync) — car stopped on the sidewalk; Raka panics, 'Why is the car on the sidewalk?'; Tommy in the passenger seat beside him" },
  { id: 13, angle: "macro eyes", move: "pushIn3d (1.5→1.25 m, eyes y 1.7)", note: "dialog TOMMY (lip-sync, off-frame) — Raka's eyes close 0.8 s (microsleep, NOT a blink) then snap open; rack focus eyes → Tommy" },
  { id: 14, angle: "crane down", move: "custom crane", note: "washer (round glass door) → the LAUNDRY PILE; number board '5'; a shirt on top shifts slightly, like it moved; Raka points, shock" },
  { id: 15, angle: "low (REST)", move: "REST 36f + glide 46f", note: "the pile looms like a figure (folds = shoulders + shadow head); Raka stares. CAMERA DEAD STILL f1467-1503 (true rest, 1.2 s) then ONE smootherstep glide to the pile f1504-1550 (v4: snap 12f DIBATALKAN — sentakan 30,68 px/frame). Dialog RAKA (lip-sync)" },
  { id: 16, angle: "reverse", move: "pushIn3d (az 120)", note: "dialog TOMMY (lip-sync) — Tommy lifts one shirt (cloth falls naturally, the 'figure' collapses into an ordinary pile). 'It is laundry.'" },
  { id: 17, angle: "wide", move: "pushIn3d (dist 6.5→6.0)", note: "Raka + Tommy sit on the laundry floor leaning on the washer; the street-sign poster (Gardner thought a sign was a person); Raka points at it" },
  { id: 18, angle: "slow push-in face", move: "pushIn3d (3.0→1.6 m, az 32)", note: "BEDROOM AT DAWN (callback S1): golden light, clock 5 AM, Raka LYING DOWN asleep (blanket + sleeping-head card, eyes closed — NEVER sitting up); Tommy closes the book. Twist: FFI" },
  { id: 19, angle: "crane up + pull-back", move: "custom crane", note: "wide dawn bedroom: Raka sleeps, Tommy switches the lamp off; 'Day thirty?' + CTA voice; fade out f2124-2136" },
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

// S1 hook — LOW ANGLE CU on RAKA sitting on the bed edge (-1.7,-2.3),
// dist 2.5 m, fov 50 — RAKA ~60-70% of the frame; warm lamp left, wall
// clock 3 AM + sleep calendar behind him, TOMMY peeking over his shoulder.
// Camera height 0.95 / lookY 1.05: the frame shows bed + floor, not the
// dark ceiling (f30 v1 showed 40% near-black ceiling).
const S1 = toCamFn(lowAngle([-1.7, 0, -2.3], 2.5, 0.95, { azDeg: 10, lookY: 1.05, fov: 50, creep: 0.08 }), 0, 118);
// S2 — MEDIUM 3/4 (az +20, from the EAST side): RAKA points at the SLEEP
// CALENDAR on the back wall (2.7,-4.88); TOMMY leans in (1.2,-1.7).
// v3: target (1.35,-3.4), az -20 — Tommy's hat STILL covered "RECORD: 11
// DAYS" / "DAY 30?" (v3f186) and Raka was out of frame. v4: camera from
// the east (az +20) puts Tommy LEFT and the calendar RIGHT, separated —
// his hat can no longer cover the calendar text. Target (2.0,-3.7) keeps
// the 1.8 m calendar inside the 9:16 frame.
const S2 = toCamFn(pushIn3d([2.2, 0, -4.2], 7.0, 6.8, 87 / FPS, { azDeg: 5, elevDeg: 6, lookY: 1.15, fov: 52 }), 118, 87); // v3: v4 east camera (az +20, target 2.0,-3.7) showed NEITHER character + calendar cut (v3f186) — the 5.3 m spread (Raka -1.7 … calendar 3.6) cannot fit a 9:16 frame; Raka + Tommy now stand AT the calendar (rakaAt/tommyAt S2), camera pulls back to 7 m so all three fit
// S3 — OTS TOMMY: camera behind TOMMY's shoulder (1.2,-1.7) looking at
// RAKA at his REAL position (-1.7,-2.3, bed edge). Raka dialog.
// v4: the target was (0.5,-2.7) — empty space 2.2 m east of Raka — so v3f250
// showed only Tommy's back + the bed, Raka nowhere in frame.
const S3 = toCamFn(ots([-1.7, 0, -2.3], "right", { shoulderPos: [1.2, 0, -1.7], behind: 1.2, eyeH: 1.7, lookY: 1.2, fov: 48 }), 205, 93);
// S4 — REVERSE OTS: camera behind RAKA's shoulder (-1.7,-2.3, his real
// position) looking at TOMMY (1.2,-1.7). Tommy dialog.
// v4: the shoulderPos was (0.5,-2.7) — empty space — so v3f350 had no OTS
// foreground shoulder at all (just Tommy alone).
const S4 = toCamFn(ots([1.2, 0, -1.7], "left", { shoulderPos: [-1.7, 0, -2.3], behind: 1.2, eyeH: 1.7, lookY: 1.2, fov: 48 }), 298, 109);
// S5 — HIGH + DUTCH 6°: RAKA walks bedroom → desk; the camera follows from
// high above at his position, roll 6° (tired, off-balance).
// CEILING RULE (v1 render): the bedroom ceiling slab spans y 3.2–3.3 —
// any camera above y 3.3 sees only beige. elev 38° at dist ~5.6 put the
// camera at y 3.45 → the WHOLE shot was blank beige (f407–517, 3.67 s,
// freezedetect hit). elev 28° at dist 5.2→4.6 keeps the camera at
// y ≤ 2.44 — still a clear high angle, safely under the ceiling.
// WALK-TARGET BUG (v2 still f460): pushIn3d calls the target fn with
// SECONDS since shot start (u*dur), and rakaWalkAt expects an ABSOLUTE
// frame — walkTarget(t*FPS) fed it frames 0–110, so it always returned the
// walk START (-1.7,-2.3) while Raka walked away to (3.6,-3.0): f460 showed
// an empty bed, Raka out of frame. Fixed: 407 + t*FPS.
const walkTarget = (t: number): V3 => { const [x, z] = rakaWalkAt(407 + t * FPS); return [x, 0, z]; };
const S5base = toCamFn(pushIn3d(walkTarget, 5.2, 4.6, 110 / FPS, { azDeg: -30, elevDeg: 28, lookY: 0.6, fov: 50 }), 407, 110);
const S5cam = (f: number): Cam => ({ ...S5base(f), roll: 0.105 });
// S6 — MACRO on the OPEN BOOK on the desk (3.95,0.8,-4.2), elev 55 looking
// down at the real pages + printed text; mug (4.25,0.825,-4.0) beside it.
// v3e: the v3 claim "the hand projects onto the page" was DISPROVEN by
// still v3f600 — the card hand floats 0.44 m above the page, up-left of
// the book (a card hand can never touch a horizontal page: the card plane
// is vertical). Fix (wiFist family): the visible hand is a 3D finger
// (wiFinger, build.ts) ON the page; the card arm (prop "trace") is
// re-aimed at the finger base (design 559, 832 — probe calc from this
// macro at f600) with the dot shrunk to 0.6u.
const S6 = toCamFn(pushIn3d([3.95, 0.85, -4.15], 2.0, 1.7, 138 / FPS, { azDeg: 10, elevDeg: 55, lookY: 0, fov: 44 }), 517, 138);
// S7 — CLOSE-UP FACE: RAKA seated at the desk (3.6,-3.95), punch-in
// 2.2 → 1.7 m. Raka dialog. v3: target follows the seat move (was -3.0).
const S7 = toCamFn(pushIn3d([3.6, 0, -3.95], 2.2, 1.7, 85 / FPS, { azDeg: -15, elevDeg: 2, lookY: 1.25, fov: 46 }), 655, 85);
// S8 — MEDIUM: the desk (3.8,-3.2), the SPOON falls off the desk edge;
// TOMMY enters at the door (0,3.8).
const S8 = toCamFn(pushIn3d([3.8, 0, -3.2], 4.6, 4.2, 126 / FPS, { azDeg: 20, elevDeg: 8, lookY: 1.0, fov: 48 }), 740, 126);
// S9 — LOW ANGLE: TOMMY's hand on RAKA's shoulder (3.2,-2.7). Tommy dialog.
const S9 = toCamFn(lowAngle([3.2, 0, -2.7], 3.2, 0.9, { azDeg: -25, lookY: 1.2, fov: 50, creep: 0.06 }), 866, 63);
// S10 — LOW ANGLE KITCHEN: the gas stove (29.7,-3.3), stainless pot, blue
// flame; RAKA reaches slowly (29.8,-2.2).
const S10 = toCamFn(lowAngle([30.0, 0, -2.6], 4.5, 1.5, { azDeg: 10, lookY: 0.8, fov: 50, creep: 0.04 }), 929, 118); // v3: Raka west (29.3) reaching EAST to the pot (29.5), Tommy east (30.7) — pot + steam + board "3" in the gap between them; pull-back 3.2→4.5 so both fit (v3f1000: pot/flame/board-3 invisible, reach out of frame, Tommy cut)
// S11 — 3/4 FRONT TRACKING: the camera tracks the car at EXACTLY its speed
// (1.5 m/s) from the southeast (front-side), at z 1.7 — in the gap between
// the hero car (south face z 0.9) and the parked minivan (north face
// z 2.0). The 3/4 angle puts the steering wheel (east of Raka) in front of
// his torso, so it reads as in his hands; Raka ~65% of frame height, head
// whole + headroom. v2 (due-south, z 4.2): the roof band sliced Raka's
// neck, the wheel sat detached at the frame edge, the bottom 25% was
// empty road.
const S11cam = (f: number): Cam => {
  const cx = carXAt(f) - 0.6;
  return { pos: [cx + 2.2, 1.65, 1.7], look: [cx - 0.1, 1.25, -0.3], fov: 50, roll: 0 }; // v3: look further north (0.1→-0.3) — board "4" was just out of frame right in v3f1100; v4: look shifted north (0.25→0.1) — Tommy was cut at the right edge in v3f1100; car-fix: lookY 1.4→1.3 (eyes now at 1.33 with yOff 0.18); v3c: camera y 1.5→1.65 — the line of sight to the feet (y 0.18) now clears the dashboard top (1.15), so the feet on the dark cabin floor read instead of hiding behind the dash
};
// S12 — TWO-SHOT from the open southeast side: RAKA at the wheel (driver,
// near camera) + TOMMY in the passenger seat (far side), both visible
// through the cutaway opening. Raka dialog.
// (v1 render used OTS behind Tommy — the seats are only 0.7 m apart, so
// Tommy's card filled half the frame and the lower half was empty car
// interior. OTS does not work inside a car; the two-shot does.)
// v3: az 30° (was 15°) for real lateral separation between the two heads,
// look between them (66.1, 1.3, -0.05); the parked minivan was moved east
// (x 66→71) so this camera (x ~67.7, z ~2.6) no longer sits inside it.
const S12 = toCamFn(pushIn3d([66.4, 0, -0.05], 4.0, 3.7, 73 / FPS, { azDeg: 30, elevDeg: 6, lookY: 1.3, fov: 48 }), 1185, 73); // v3: pulled back 0.5 m (was 3.1→2.8) + target nudged toward the passenger side — v3f1250 was a face close-up: feet/seat cut, dashboard out of frame, the column a bar with no destination; the wider frame brings seat + dashboard in and keeps both faces whole; v3c: pulled back again (3.6→3.3 → 4.0→3.7) + target east (66.05→66.4) — the dials (world x 67.25) were 1.1 m east of Raka, outside the ~0.82 m half-frame; now they sit just inside the right edge and the column lands on the dashboard
// S13 — MACRO EYES: RAKA's eyes (66.15,1.33,+0.35), 2.2 → 1.9 m. Tommy
// dialog (off-frame). Rack focus eyes → Tommy (dofAt below).
// v3: the target was (66.15,1.35,0.35) — but a SEATED Raka's eyes are at
// y ≈ 1.7 (measured from the v2 f1250 still: head spans y 1.48–2.12), so
// the face sat at the top edge, cropped, with the roof band across the
// middle. Target y 1.7 + roof removed + dist 1.5→1.25: head whole, eyes
// centred, no band.
// CAR-FIX (Video 109 v3, parent verdict): yOff is now 0.18 (feet on the
// cabin floor), so the eyes are at y ≈ 1.33 and the old target (1.7) sat
// above his crown — the frame was face-only with no car context. Pulled
// back to 2.2→1.9, az 35°, fov 50: the wheel's top edge lands at the
// frame bottom, the headrest peeks in behind his head, Tommy's shoulder
// at the right edge — the microsleep eyes stay readable, the car reads.
const S13 = toCamFn(pushIn3d([66.15, 1.33, 0.35], 2.2, 1.9, 91 / FPS, { azDeg: 35, elevDeg: 0, lookY: 0, fov: 50 }), 1258, 91);
// S14 — CRANE DOWN: from high above the washer (91.5,3.4,2.8) down to the
// laundry pile (91.5,1.8,1.6).
const S14 = toCamFn((u: number) => ({
  pos: [91.3, 3.0 - 1.2 * smootherstep(u), 2.8 - 1.2 * smootherstep(u)] as V3,
  look: [91.2, 0.9, -0.8] as V3, fov: 48,
}), 1349, 118);
const smootherstep = (u: number) => { const x = clamp01(u); return x * x * x * (x * (x * 6 - 15) + 10); };
// S15 — LOW ANGLE + TRUE REST: CAMERA DEAD STILL f1467-1503 (36 f, 1.2 s)
// while Raka stares at the pile; then SATU glide smootherstep REST→END
// f1504-1550 (46 f, v4 "SMOOTH PARAH"). v3: snap 12 frame REST→CLOSE
// (0,8 m dalam 0,4 dtk → latar 30,68 px/frame, max|dv| 20,44 px — sentakan,
// diagnosis v4 W4). Glide tunggal melewati posisi CLOSE sebagai via-point
// (z 1,4 di u≈0,74 / f≈1538, y 1,02 vs CLOSE 1,0 — selisih 2 cm, framing tak berubah)
// dengan kecepatan puncak ~3,1x lebih rendah dari snap v3.
const S15_REST: Cam = { pos: [91.3, 0.9, 2.2], look: [91.3, 1.0, -0.8], fov: 50, roll: 0 };
// Via-point lama v3 (tidak lagi key terpisah): S15_CLOSE pos [91.3, 1.0, 1.4].
const S15_END: Cam = { pos: [91.3, 1.05, 1.2], look: [91.3, 1.0, -0.8], fov: 50, roll: 0 };
const S15cam = (f: number): Cam => {
  if (f < 1504) return S15_REST;
  return mix(S15_REST, S15_END, glide((f - 1504) / 46));
};
// S16 — REVERSE (az 120): TOMMY lifts the shirt from the pile (90.8,-1.5).
// Tommy dialog.
// FIX v4-S16 (9 Des 15:59 WIB, diagnosis koordinator — BUKAN tebak):
// az 150 MENARUH KAMERA DI LUAR RUANGAN, di utara dinding utara laundry
// (x 85-95, y 0-3,2, z -4,2..-4,0): kamera f1550 (92,59, 1,48, -4,60)
// = 0,40 m di utara dinding, merapat ke 0,06 m di f1637 — dinding menutupi
// seluruh frame f1550-1596 (1,57 dtk cokelat polos), lalu "menghilang" dari
// tengah karena near plane 0,2 m (world.ts:276) memotong dinding saat kamera
// merapat <0,2 m (ambang terlewati f1597→f1600 — cocok persis dengan frame
// v3: f1597 serpihan, f1600 dinding 60%, f1620 hanya serpihan kanan).
// az 120 menaruh kamera DI DALAM ruangan sepanjang shot (0,71→0,91 m dari
// dinding utara, 1,10→1,44 m dari dinding timur; sightline bersih: keranjang
// 0,90 m, dryer 2,30 m, rak 2,82 m, poster 1,79 m). Target/jarak/elevasi/
// lookY/fov/durasi TIDAK berubah — framing sama, hanya posisi kompas kamera.
const S16 = toCamFn(pushIn3d([90.8, 0, -1.5], 3.6, 3.2, 87 / FPS, { azDeg: 120, elevDeg: 6, lookY: 1.1, fov: 48 }), 1550, 87);
// S17 — WIDE LAUNDRY: RAKA + TOMMY sit on the floor (90.2,-1.9) leaning on
// the washer; street-sign poster behind them.
const S17 = toCamFn(pushIn3d([90.2, 0, -1.9], 6.5, 6.0, 109 / FPS, { azDeg: 0, elevDeg: 8, lookY: 1.0, fov: 50 }), 1637, 109);
// S18 — SLOW PUSH-IN FACE: RAKA LYING DOWN asleep on the bed, head on the
// pillow (-1.7,0.75,-4.2); golden dawn light; TOMMY closes the book.
// v4: target x -1.7→-1.9 + az 25→32° — v3f1900 had the 5 AM clock half-cut
// at the left edge; the westward look + eastward camera bring it fully in
// frame. Dist 3.0→1.6 so the face grows to ~45% of frame height by the end.
const S18 = toCamFn(pushIn3d([-1.7, 0.75, -3.55], 3.0, 1.9, 203 / FPS, { azDeg: 20, elevDeg: 12, lookY: 0.45, fov: 46 }), 1746, 203); // v3: target = the sleeping head itself (was (-1.9,-4.2) — head sat at the right edge, cut; v3f1900) + az 32→20, end dist 1.6→1.9 so the face stays whole
// S19 — CRANE UP + PULL-BACK: from close on the sleeping Raka up to a wide
// dawn bedroom; TOMMY switches the lamp off at f2070.
const S19 = toCamFn((u: number) => ({
  pos: [-1.7, 1.6 + 1.4 * smootherstep(u), 1.5 + 2.0 * smootherstep(u)] as V3,
  look: [-1.7, 0.9, -3.0] as V3, fov: 50,
}), 1949, 187);

const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: S1 }],
  2: [{ f: 118, s: S2 }],
  3: [{ f: 205, s: S3 }],
  4: [{ f: 298, s: S4 }],
  5: [{ f: 407, s: S5cam }],
  6: [{ f: 517, s: S6 }],
  7: [{ f: 655, s: S7 }],
  8: [{ f: 740, s: S8 }],
  9: [{ f: 866, s: S9 }],
  10: [{ f: 929, s: S10 }],
  11: [{ f: 1047, s: S11cam }],
  12: [{ f: 1185, s: S12 }],
  13: [{ f: 1258, s: S13 }],
  14: [{ f: 1349, s: S14 }],
  15: [{ f: 1467, s: S15cam }],
  16: [{ f: 1550, s: S16 }],
  17: [{ f: 1637, s: S17 }],
  18: [{ f: 1746, s: S18 }],
  19: [{ f: 1949, s: S19 }],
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
