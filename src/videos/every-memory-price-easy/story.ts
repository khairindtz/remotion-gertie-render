// Timeline of Video 105 — "Every Memory Has a Price" (Ricks Clips #136, True Toon Tales).
// Our version of Ricks Clips "Every Memory Has a Price"
// (https://www.youtube.com/watch?v=t3OXkhlI6NQ, 2026-10-26, 1:18).
// Beat + shot order + framing + pacing follow the Ricks pattern (hook mustahil
// -> masalah tokoh -> mekanisme bertingkat -> snap -> luckily-unluckily ->
// penjelasan analogi -> akibat -> callback + CTA); the script is ORIGINAL
// words, NOT a copy of the original narration. Facts (verified, see
// SCRIPT.md): Jill Price, born 30 Dec 1965, first person diagnosed with
// HSAM (hyperthymesia); since Tuesday 5 February 1980 (age 14) she remembers
// almost every day of her life; 8 June 2000 she emailed memory researcher
// James McGaugh at UC Irvine ("I run my entire life through my head every
// day and it drives me crazy."); first lab visit Sat 24 June 2000, tested
// with "The 20th Century Day by Day" — and she caught an ERROR in the book
// itself (Iran hostage crisis start date, 1979); NOT photographic memory;
// only ~60 documented HSAM cases worldwide; "Most have called it a gift but
// I call it a burden."; forgetting is how a healthy brain works.
// RAKA (teen in a navy suit, the story's lead demonstrator) + TOMMY (the
// channel's main host, fedora + olive field jacket + rust scarf) DEMONSTRATE
// the story — Raka is NOT Jill; the narration names Jill Price.
// DUO WAJIB (Kondo 7 Des 2026): Tommy + Raka appear in EVERY video; the
// scenes NAME them (Raka says "Tommy" S3/S6/S14, Tommy says "Raka" S4/S8);
// RAKA is the story lead; they DEBATE the fact (S3 Raka -> S4 Tommy ->
// S6 Raka -> S8 Tommy -> S13 Tommy -> S14 Raka). Dialog lip-sync 4.2 Hz via
// talkAt; mouth closed otherwise. Raka voice Absorbed Paintbox, Tommy voice
// Weary Suitcase, narrator Miles.
// Vertical 9:16, 1080x1920, 30 fps, 2070 frames (69.01 s;
// voice-en-combined.mp3 69.01 s, 270 display words, last word "share."
// f2058-2065; fade f2058-2070).
// THREE sets: A. LIVING ROOM (0,0) — sofa, diary stacks + photo albums,
// giant wall calendar, window to the LA street; B. UC IRVINE LAB (30,0) —
// lab bench, beige CRT computer (2000, email), "THE 20TH CENTURY DAY BY
// DAY" book, brain model, phone; C. LOS ANGELES STREET (60,0) — sidewalk,
// tall palms, parked cars, low houses, MANY pedestrians, golden hour.
// Hard cuts between shots. NO visual end card — CTA is VOICE ONLY over the
// closing scene (S15), then a plain fade out.
// Shots timed to words.json/segments.json
// (~/cartoon-shorts-10/every-memory-price/voice-en/). Shot boundaries =
// segment starts; contiguous (a shot ends where the next starts).
// Camera grammar = REFERENSI Ricks Clips (mostly statis + slow push-in +
// HARD CUT) INSIDE the new 3D camera style (Kondo 6 Des 2026 ~04:03 WIB —
// FULL AKTIF): 3 layers per shot (foreground + midground + background),
// >=5 angles, no two consecutive shots from the same angle, helpers from
// ./camera3d.ts. Onetake: the GIANT CALENDAR is the carrier — Raka carries
// it S1->S14 (held / on his lap / on the table / on the wall S14); every
// shot boundary carries something (see SHOT_SPEC.md, carry 14/14).
// 2.98D v2 (Kondo 6 Des 2026 ~16:30 WIB, DISETUJUI — standar karakter):
// every character draw is wrapped in apply298 v2 (toon-tommy.ts /
// toon-raka.ts / toon.ts) and the pool key carries `|298`. Seed 7 for
// Tommy + Raka (the approved stills' deterministic faces).
// HERO OBJECT: the giant wall calendar "FEBRUARY 5, 1980 — TUESDAY"
// (ref calendar-wall.jpg: monthly grid, big month header, weekday row,
// numbered date cells, hanging grommets) — drawn once here
// (drawCalendarFace) and shared by build.ts (3D texture) + cast.ts
// (Fx cards), so the date is ALWAYS the same. Feb 1980: 1 Feb = Friday,
// 29 days (leap year); 5 Feb = Tuesday (row 2, col 3).
// GOLD GLOW, NOT WHITE FLASHES: flashAt() is always 0 in this video —
// the glowing dates are GOLD Fx (cast.ts), never a white overlay.
//
// WORLD LAYOUT (metres, y=0 floor; cameras stay inside the room they shoot):
// - LIVING ROOM (0,0): floor x -6..6, z -5..5, ceiling 5.5; sofa
//   (x -2.5..0.5, z -4.6..-3.6, seat y=0.45) against the back wall;
//   coffee table (x -0.5..1.5, z -2.6..-1.6, top y=0.5); wall calendar
//   on the back wall (z=-4.9); bookshelf on the west wall; window on the
//   east wall (x=+6, z 0.5..3.5) with a palm-street backdrop outside.
// - LAB (30,0): floor x 25..35, z -4..4, ceiling 5.0; lab bench
//   (x 28.8..31.2, z -2.0..-1.0, top y=0.78); CRT on the bench (screen
//   faces south); "THE 20TH CENTURY DAY BY DAY" open on the bench;
//   whiteboard + split-screen panels on the north wall; brain model on a
//   pedestal (30,-1.9); phone on the bench (30.9,-1.2).
// - LA STREET (60,0): road along x (44..78, z -2..2), sidewalks, palm
//   rows on both sidewalks, low houses on the south side (z=+7), shops
//   on the north side (z=-6.5), parked cars, 12 pedestrians + the duo
//   walking the south sidewalk (z 3.0/3.9) in S15, downtown towers far
//   north (60,-50).
//
// 15 SHOT (15 narration segments = 15 shots, storyboard 1:1):
// S1 hook f0-100: LOW ANGLE CU — RAKA BIG (60-70%+) holding the GIANT
//   CALENDAR "FEBRUARY 5, 1980 — TUESDAY" up to the camera (date glowing
//   gold); TOMMY sceptical behind his shoulder. First subtitle word "She"
//   at f0 (0.5 s = f15).
// S2 f100-267: MEDIUM TWO-SHOT — Raka shows the calendar to Tommy,
//   pointing at 5 February 1980 (prop "write"), confident grin; Tommy
//   frowns. Dialog RAKA (lip-sync). RETENSI v2 (9 Des 2026): shot ini MAJU
//   dari S3 lama — bukti konkret "February fifth, nineteen eighty —
//   a Tuesday" mendarat ~5-7 dtk; kalender "FEBRUARY 5, 1980 — TUESDAY"
//   HARUS TERLIHAT saat Raka menyebut tanggal.
// S3 f267-411: MEDIUM TWO-SHOT REVERSE — Tommy challenges back, pointing
//   at the calendar (prop "write"), stern; Raka listens, thin smile.
//   Dialog TOMMY (lip-sync). RETENSI v2: shot ini MAJU dari S4 lama.
// S4 f411-549: MEDIUM 3/4 — LIVING ROOM: Raka SITS on the sofa, diary
//   stacks + albums + wall calendars around him; he opens a diary,
//   tired expression (the burden of memory). RETENSI v2: shot ini MUNDUR
//   dari S2 lama.
// S5 f549-684: MACRO — CALENDAR + DIARY on the coffee table: the open
//   diary (handwriting + date), the calendar with glowing dates; slow
//   push-in; the date reads clearly.
// S6 f684-851: MEDIUM 3/4 — Raka counts on the calendar, pointing one by
//   one; dates LIGHT UP gold in sequence (5, 12, 19); Tommy leans in
//   from the side. Dialog RAKA (lip-sync).
// S7 f851-1017: MEDIUM OFFICE — LAB: Raka at the lab bench, the CRT
//   glowing with the EMAIL window ("I run my entire life through my head
//   every day..."), paper stacks + book; he presses send.
// S8 f1017-1147: MEDIUM TWO-SHOT — LAB: Tommy demands proof (prop
//   "chest", hand on chest), Raka grins. Dialog TOMMY (lip-sync).
// S9 f1147-1260: MEDIUM TABLE — LAB: the book "THE 20TH CENTURY DAY BY
//   DAY" open on the bench; Raka points at one date line with a pen; one
//   line is CROSSED OUT in red (the error in the book); Tommy's eyes go
//   wide (shock). REST 30f: the camera is DEAD STILL while Raka points.
// S10 f1260-1369: MEDIUM TWO-SHOT — LUCKILY/UNLUCKILY: Raka holds up the
//   lab's reply letter (envelope + UC Irvine letterhead), Tommy nods;
//   record scratch f1298 + music STOPS (audio-side).
// S11 f1369-1518: MEDIUM — EXPLANATION 1: Raka presents the 3D BRAIN
//   MODEL (gyri + glowing gold hippocampus); behind him the split-screen:
//   left "PRESENT", right a rolling reel of memories.
// S12 f1518-1653: MACRO — the PHONE on the bench: the screen full of
//   memory photos, the delete button CROSSED OUT in red / not working;
//   Raka's finger presses the button and nothing happens.
// S13 f1653-1753: MEDIUM TWO-SHOT — Tommy asks (hands open), Raka
//   answers calmly, head bowed briefly (the burden). Dialog TOMMY
//   (lip-sync; Raka's answer is the S14 segment).
// S14 f1753-1859: MEDIUM — Raka stands before the GIANT CALENDAR WALL
//   (60+ dates glowing dim); he looks at the camera, calm-sorrowful;
//   Tommy's hand on Raka's shoulder. Dialog RAKA (lip-sync).
// S15 f1859-2070: WIDE HIGH — LOS ANGELES STREET golden hour: Raka +
//   Tommy WALK side by side along the sidewalk (walking FORWARD —
//   translate + walk cycle, NOT a treadmill), MANY pedestrians, palms,
//   parked cars; CTA voice; fade f2058-2070.
//
// ANGLE PLAN (camera3d anglePlan):
// S1 low (lowAngle) | S2 profile two-shot (east) | S3 profile two-shot
// reverse (west) | S4 medium 3/4 (sofa) | S5 macro | S6 medium 3/4 |
// S7 medium office | S8 medium two-shot | S9 medium table (REST) |
// S10 medium two-shot | S11 medium (brain) | S12 macro |
// S13 medium two-shot | S14 medium pull-back | S15 wide tracking.
// 10 distinct angles, no two consecutive the same.
// [v2: S2/S3/S4 swapped — S2 two-shot, S3 reverse, S4 sofa]
//
// RIG CHECK: giant calendar + glowing dates — BISA (3D card + canvas
// texture, diegetic prop content); dates lighting up in sequence — BISA
// (gold Fx overlay per date); email on CRT — BISA (screen card + canvas
// texture, diegetic, not mirrored); crossed-out book line — BISA (red line
// on the book texture); brain model 3D — BISA (volumetric mesh: gyri
// ridges + glowing hippocampus, NOT a flat card); phone 3D — BISA (box +
// screen canvas, photos + crossed-out delete button); split-screen reel —
// BISA (two cards + scrolling photo strip); pointing — BISA (prop
// "write"); sitting — BISA (mode "sit" on the sofa, seat y=0.45); walking
// forward — BISA (translate + bodySide "march" walk cycle, stride matched
// to ground speed); lip-sync — BISA (talkAt 4.2 Hz, mouth "O" override);
// S9 rest — BISA (camera function returns a constant pose for 30 f, and
// world.ts zeroes the micro-vibration during the rest).
import {
  lowAngle, highAngle, pushIn3d, trackingSide, toCamFn,
  anglePlan,
} from "./camera3d";
import type { Beat, AngleChoice } from "./camera3d";

export const FPS = 30;
export const TOTAL = 2070; // 69.01 s; voice ends f2065 ("share."), fade f2058-2070
export const D0 = 0;
export const GATE_X = -30; // unused (kept for import compat)
export const FLAG_X = 30; // unused
export const FLAG_Z = 10; // unused
export const SIGN_X = -70; // used by build.ts (street sign group)
export const ARSENAL_X = 28; // unused
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;

// ---------------- shared world constants ----------------
export const RAKA_HOME: [number, number] = [0.5, -1.5];   // RAKA in the living room (S1 hook)
export const TOMMY_HOME: [number, number] = [-0.3, -2.4]; // TOMMY behind Raka's shoulder (S1)
export const SOFA_POS: [number, number] = [-1.0, -4.1];   // sofa seat centre (S2)
export const TABLE_POS: [number, number] = [0.5, -2.1];   // coffee table centre (S5/S6)
export const CALENDAR_POS: [number, number] = [0, -4.9];  // giant calendar, living-room back wall
export const DESK_POS: [number, number] = [30, -1.5];     // lab bench centre
export const CRT_POS: [number, number] = [29.4, -1.5];    // CRT computer on the bench
export const BOOK_POS: [number, number] = [30.3, -1.4];   // "THE 20TH CENTURY DAY BY DAY" on the bench
export const BRAIN_POS: [number, number] = [30, -1.9];    // brain-model pedestal
export const PHONE_POS: [number, number] = [30.9, -1.2];  // phone on the bench
export const LIVING_POS: [number, number] = [0, 0];       // living-room set centre
export const LAB_POS: [number, number] = [30, 0];         // lab set centre
export const STREET_POS: [number, number] = [60, 0];      // LA street set centre
// compat names (world.ts/cast.ts import some earlier-video names)
export const CAMP: [number, number] = [0, -2.1];
export const CHAIR_POS: [number, number] = [30, -2.9];
export const TENT_POS: [number, number] = [60, -6.5];
export const SURFACE: [number, number] = [60, 0];
export const TEXAS: [number, number] = [60, -50];
export const MOUTH: [number, number] = [0, -1.5];
export const JAKE_HOME: [number, number] = RAKA_HOME;
export const MACHINE_POS: [number, number] = [29.4, -1.5];
export const STOOL_POS: [number, number] = [30, -2.9];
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
export const HOOK_END = 97;     // seg 0 ends ("forget." ends f96)
export const ONE_W = 0;          // "She" — first word, f0 (subtitle < 0.5 s = f15)
export const SHE_W = 0;          // alias
export const FORGET_W = 96;      // "forget." ends f96 (seg 0)
export const LOS_W = 411;        // "Los" — seg 3 starts (S4) [v2: dulu 100]
export const BUTTON_W = 546;     // "button." ends f546 (seg 3) [v2: dulu 235]
export const RAKA_W = 100;       // "Tommy," — RAKA dialog starts (seg 1, Absorbed Paintbox) [v2: dulu 238]
export const FOURTEEN_W = 264;   // "fourteen." ends f264 (seg 1) [v2: dulu 402]
export const TOMMY_W = 267;      // "Raka," — TOMMY dialog starts (seg 2, Weary Suitcase) [v2: dulu 405]
export const AGO_W = 408;        // "ago." ends f408 (seg 2) [v2: dulu 546]
export const BUT_W = 549;        // "But" — seg 4 starts (S5)
export const WEATHER_W = 681;    // "weather." ends f681 (seg 4)
export const COUNT_W = 684;      // "Count" — RAKA dialog starts (seg 5, Absorbed Paintbox)
export const ORDER_W = 848;      // "order." ends f848 (seg 5)
export const IN_W = 851;         // "In" — seg 6 starts (S7, email)
export const IRVINE_W = 1014;    // "Irvine." ends f1014 (seg 6)
export const SO_W = 1017;        // "So" — TOMMY dialog starts (seg 7, Weary Suitcase)
export const CHEATING_W = 1144;  // "cheating." ends f1144 (seg 7)
export const HE_W = 1147;        // "He" — seg 8 starts (S9, book test)
export const ITSELF_W = 1257;    // "itself." ends f1257 (seg 8)
export const LUCKILY_W = 1260;   // "Luckily," — seg 9 starts (S10)
export const UNLUCKILY_W = 1310; // "Unluckily," — 43.66 s (record scratch f1298, music stops)
export const SCRATCH_W = 1298;   // record scratch 0.4 s before "Unluckily"
export const REAL_W = 1366;      // "real." ends f1366 (seg 9)
export const HERE_W = 1369;      // "Here" — seg 10 starts (S11, brain)
export const YESTERDAY_W = 1515; // "yesterday." ends f1515 (seg 10)
export const IT_W = 1518;        // "It" — seg 11 starts (S12, phone)
export const WORKS_W = 1650;     // "works." ends f1650 (seg 11)
export const SO2_W = 1653;       // "So" — TOMMY dialog starts (seg 12, Weary Suitcase)
export const AWAY_W = 1750;      // "away?" ends f1750 (seg 12)
export const SHE2_W = 1753;      // "She" — RAKA dialog starts (seg 13, Absorbed Paintbox)
export const BURDEN_W = 1856;    // "burden." ends f1856 (seg 13)
export const ONLY_W = 1859;      // "Only" — seg 14 starts (S15, street walk + CTA)
export const SUBSCRIBE = 2015;   // "subscribe," (~67.2 s)
export const SHARE_LAST = 2058;  // "share." — last word (68.6-68.8 s)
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
export const STOPPED = FORGET_W; export const JAKE_W = LOS_W; export const ELEVEN_W = 0;
export const PLAYING_W = BUTTON_W; export const IN1895_W = BUT_W; export const SEEMED_W = WEATHER_W; export const DECIDES_W = COUNT_W;
export const THEATER_W = ORDER_W; export const RIGGED_W = IN_W; export const MILLION_W = IRVINE_W; export const ALMOST_W = SO_W;
export const DIFF_W = CHEATING_W; export const IN2009_W = HE_W; export const KEPT_W = ITSELF_W; export const TRICK_W = LUCKILY_W;
export const FOREVER_W = REAL_W; export const WORST_W = HERE_W; export const HIGH_W = YESTERDAY_W; export const LOSING_W = IT_W;
export const COINS_W = WORKS_W; export const KEEPS_W = SO2_W; export const PLAYING2_W = AWAY_W;

// ---------------- the GIANT CALENDAR (ref calendar-wall.jpg) ----------------
// Monthly wall calendar, landscape: black header bar with 2 brass grommets,
// "FEBRUARY" big left + "1980" big right, navy weekday row (SUNDAY..SATURDAY),
// 7x5 date grid, numbered cells with ruled lines. FEBRUARY 1980: 1 Feb was a
// FRIDAY, 29 days (leap year); 5 Feb = TUESDAY (row 1, col 2).
// NUMBER DISCIPLINE (the story's mechanism, must be exact): the grid below
// is the real February 1980 calendar — every date sits on its true weekday.
// The gold glow marks dates 5, 12, 19 (the counting sequence in S6).
export const CAL_MONTH = "FEBRUARY";
export const CAL_YEAR = "1980";
export const CAL_GRID: (number | 0)[][] = [
  [0, 0, 0, 0, 0, 1, 2],      // row 0: Fri 1, Sat 2
  [3, 4, 5, 6, 7, 8, 9],      // row 1: Sun 3 .. Sat 9 (Tue 5 = col 2)
  [10, 11, 12, 13, 14, 15, 16],
  [17, 18, 19, 20, 21, 22, 23],
  [24, 25, 26, 27, 28, 29, 0],// row 4: Sun 24 .. Fri 29
];
export const CAL_GLOW_DATES = [5, 12, 19]; // glow[0]=5, glow[1]=12, glow[2]=19
/** draw the calendar face on a canvas context (shared by build.ts 3D texture +
 *  cast.ts Fx cards, so the date is always identical). W:H = 1024:768.
 *  glow = per-date gold amount 0..1 (5, 12, 19 — the S6 counting sequence). */
export const drawCalendarFace = (g: CanvasRenderingContext2D, W: number, H: number, glow: [number, number, number] = [0, 0, 0]) => {
  const sx = W / 1024, sy = H / 768;
  g.save();
  g.scale(sx, sy);
  // paper
  g.fillStyle = "#fbfaf5"; g.fillRect(0, 0, 1024, 768);
  // black header bar + 2 brass grommets (hanging rail, ref calendar-wall.jpg)
  g.fillStyle = "#14141a"; g.fillRect(0, 0, 1024, 74);
  for (const gx of [256, 768]) {
    g.fillStyle = "#c8a24a"; g.beginPath(); g.arc(gx, 37, 17, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#14141a"; g.beginPath(); g.arc(gx, 37, 9, 0, Math.PI * 2); g.fill();
  }
  // month + year
  g.textAlign = "left"; g.textBaseline = "middle";
  g.fillStyle = "#241726"; g.font = "900 64px Arial, sans-serif";
  g.fillText("FEBRUARY", 36, 128);
  g.textAlign = "right"; g.fillStyle = "#2a4a8a";
  g.fillText("1980", 988, 128);
  // the key date, spelled out (diegetic, readable at a glance)
  g.textAlign = "center"; g.fillStyle = "#8a5a00"; g.font = "900 34px Arial, sans-serif";
  g.fillText("FEBRUARY 5, 1980 — TUESDAY", 512, 186);
  // weekday header row (navy, ref photo)
  const days = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"];
  const gx0 = 24, gy0 = 214, cw = 139, ch = 100, gap = 2;
  g.fillStyle = "#2a4a8a"; g.fillRect(gx0, gy0, 7 * cw + 6 * gap, 40);
  g.fillStyle = "#ffffff"; g.font = "900 21px Arial, sans-serif";
  for (let c = 0; c < 7; c++) g.fillText(days[c], gx0 + c * (cw + gap) + cw / 2, gy0 + 21);
  // date grid
  const gy = gy0 + 44;
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 7; c++) {
      const n = CAL_GRID[r][c];
      const x = gx0 + c * (cw + gap), y = gy + r * (ch + gap);
      const gi = CAL_GLOW_DATES.indexOf(n);
      if (n > 0 && gi >= 0 && glow[gi] > 0) {
        const gr = g.createRadialGradient(x + cw / 2, y + ch / 2, 6, x + cw / 2, y + ch / 2, 80);
        gr.addColorStop(0, `rgba(255,215,0,${0.95 * glow[gi]})`);
        gr.addColorStop(1, "rgba(255,215,0,0)");
        g.fillStyle = gr; g.fillRect(x - 10, y - 10, cw + 20, ch + 20);
        g.fillStyle = "#fff3b0"; g.fillRect(x, y, cw, ch);
      } else {
        g.fillStyle = "#ffffff"; g.fillRect(x, y, cw, ch);
      }
      g.strokeStyle = "#8a94a8"; g.lineWidth = 2; g.strokeRect(x, y, cw, ch);
      if (n > 0) {
        // date 5: big + bold + gold underline (the day her memory began)
        const is5 = n === 5;
        g.fillStyle = is5 ? "#8a5a00" : "#241726";
        g.font = is5 ? "900 44px Arial, sans-serif" : "700 34px Arial, sans-serif";
        g.textAlign = "left";
        g.fillText(String(n), x + 10, y + 30);
        if (is5) {
          g.fillStyle = "#d9a441"; g.fillRect(x + 8, y + 52, 66, 6);
          g.fillStyle = "#8a5a00"; g.font = "900 17px Arial, sans-serif";
          g.fillText("TUESDAY", x + 10, y + 82);
        }
        // ruled writing lines in each cell (ref photo)
        g.strokeStyle = "rgba(90,100,120,0.35)"; g.lineWidth = 1;
        for (let ln = 0; ln < 2; ln++) {
          g.beginPath(); g.moveTo(x + 8, y + 66 + ln * 16); g.lineTo(x + cw - 8, y + 66 + ln * 16); g.stroke();
        }
      }
    }
  }
  g.restore();
};

// ---------------- animated world state ----------------
/** NO WHITE FLASHES in this video — the glowing dates are gold Fx (cast.ts).
 *  flashAt stays 0 so the tsx white overlay never shows. */
export const FLASHES: number[] = [];
export const flashAt = (_f: number): number => 0;
export const flashU = flashAt;
export const fogAt = (_f: number): number => 0;
export const gateOpenAt = (_f: number): number => 0;
export const flagDropAt = (_f: number): number => 0;
export const emberAt = (_f: number): number => 0;
export const islandAt = (_i: number, _f: number): number => 0;
/** gold glow per date (5, 12, 19), 0..1.
 *  S1: date 5 ramps in f30-60 (the hook reveal). S2/S3: date 5 stays lit
 *  while Raka points at it (v2: S2/S3 = two-shot debat f100-411). S4:
 *  wall calendar stays lit behind the sofa (v2: S4 = sofa f411-549).
 *  S5: gentle gold (0.8) on the table calendar. S6: one by one as Raka
 *  counts (5 at f700, 12 at f740, 19 at f780). S14: all three dim gold
 *  (0.35) on the calendar wall. S15: gentle gold (0.3) in the golden hour. */
export const calendarGlowAt = (f: number): [number, number, number] => {
  const ramp = (a: number, b: number) => smooth((f - a) / Math.max(1, b - a));
  if (f < 100) return [ramp(30, 60), 0, 0];
  if (f >= 100 && f < 549) return [1, 0, 0];
  if (f >= 549 && f < 684) return [0.8, 0, 0];
  if (f >= 684 && f < 851) return [ramp(700, 715), ramp(740, 755), ramp(780, 795)];
  if (f >= 1753 && f < 1859) return [0.35, 0.35, 0.35];
  if (f >= 1859) return [0.3, 0.3, 0.3];
  return [0, 0, 0];
};
export const singletonGlowAt = calendarGlowAt;
/** S11 brain: hippocampus gold pulse 0..1 (breathing glow while Raka presents). */
export const brainGlowAt = (f: number): number => {
  if (f < 1369 || f >= 1518) return 0;
  return 0.6 + 0.4 * Math.sin(f * 0.15);
};
/** S11 split-screen reel scroll 0..1 (the memory reel keeps rolling right). */
export const reelAt = (f: number): number => {
  if (f < 1369) return 0;
  if (f >= 1518) return 1;
  return smooth((f - 1369) / 149);
};
/** S7 email: SEND pressed 0..1 (the "SENT" stamp fades in f950-980). */
export const emailAt = (f: number): number => {
  if (f < 851) return 0;
  if (f >= 1017) return 1;
  return smooth((f - 950) / 30);
};
/** S10 envelope hold-up 0..1 (Raka lifts the letter f1260-1300). */
export const envelopeAt = (f: number): number => {
  if (f < 1260) return 0;
  if (f >= 1369) return 1;
  return smooth((f - 1260) / 40);
};
/** warm ceiling lamps (the "fire" interface): lamps burn all video. */
export const fireAt = (f: number): number => 0.85 + 0.15 * Math.sin(f * 0.05);
export const neonAt = fireAt;
/** lip-sync 4.2 Hz: 0 when nobody talks; 0..1 mouth-open amount while the
 *  speaker talks. RAKA S2 f100-264 + S6 f684-848 + S14 f1753-1856;
 *  TOMMY S3 f267-408 + S8 f1017-1144 + S13 f1653-1750. (v2: S2/S3 swapped) */
export const talkAt = (f: number): number => {
  const talking = (f >= RAKA_W && f < FOURTEEN_W) || (f >= TOMMY_W && f < AGO_W) ||
    (f >= COUNT_W && f < ORDER_W) || (f >= SO_W && f < CHEATING_W) ||
    (f >= SO2_W && f < AWAY_W) || (f >= SHE2_W && f < BURDEN_W);
  if (!talking) return 0;
  return 0.35 + 0.65 * Math.abs(Math.sin(Math.PI * 4.2 * (f / FPS)));
};
export const rakaTalking = (f: number): boolean =>
  (f >= RAKA_W && f < FOURTEEN_W) || (f >= COUNT_W && f < ORDER_W) || (f >= SHE2_W && f < BURDEN_W);
export const tommyTalking = (f: number): boolean =>
  (f >= TOMMY_W && f < AGO_W) || (f >= SO_W && f < CHEATING_W) || (f >= SO2_W && f < AWAY_W);
export const mollyTalking = rakaTalking;
export const jakeTalking = tommyTalking;
export const lenaTalking = rakaTalking;
/** plain fade-out (S15 tail f2058-2070, like Video 88/90/91/92/102). */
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
export const downloadAt = emailAt;
export const drillGlowAt = brainGlowAt;
export const printerAt = (_f: number): number => 0;
export const emptySlotAt = (_f: number): boolean => false;
export const sortU = (_f: number): number => 0;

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
// RAKA: hook (0.5,-1.5) holding the giant calendar; profile debate
// (0.5,-2.7) in S2/S3; SITTING on the sofa (-1.0,-4.1, seat y=0.45) in S4;
// counting at the coffee table (0.5,-2.3) in S6; behind the lab bench
// (30,-2.6) in S7/S11; (30.5,-2.3) in S8/S13; stepping closer to the book
// (30,-2.0) in S9; (30,-2.3) holding the letter in S10; before the
// calendar wall (0,-2.3) in S14; WALKING the LA sidewalk in S15 —
// x = 52 + 1.2 m/s, z=3.0 (translate + walk cycle, NOT a treadmill).
// POSITION CHANGES ONLY EXACTLY AT SHOT CUTS (except the S15 walk).
// RETENSI v2: sofa block pindah dari f100-238 ke f411-549.
const WALK_X0 = 52; const WALK_SPEED = 1.2; const WALK_START = 1859;
export const walkXAt = (f: number): number => WALK_X0 + WALK_SPEED * Math.max(0, (f - WALK_START) / FPS);
const RAKA_X: [number, number][] = [
  [0, 0.5], [99, 0.5], [100, 0.5], [410, 0.5], [411, -1.0], [548, -1.0], [549, 0.5], [683, 0.5], [684, 0.5], [850, 0.5],
  [851, 30], [1016, 30], [1017, 30.5], [1146, 30.5], [1147, 30], [1259, 30], [1260, 30], [1368, 30],
  [1369, 30], [1517, 30], [1518, 30], [1652, 30], [1653, 30.5], [1752, 30.5], [1753, 0], [1858, 0],
  [1859, 52], [2070, 52 + 1.2 * 211 / 30],
];
const RAKA_Z: [number, number][] = [
  [0, -1.5], [99, -1.5], [100, -2.7], [410, -2.7], [411, -4.1], [548, -4.1], [549, -2.7], [683, -2.7],
  [684, -2.3], [850, -2.3], [851, -2.6], [1016, -2.6], [1017, -2.3], [1146, -2.3], [1147, -2.0], [1259, -2.0],
  [1260, -2.3], [1517, -2.3], [1518, -2.3], [1652, -2.3], [1653, -2.3], [1752, -2.3], [1753, -2.3], [1858, -2.3],
  [1859, 3.0], [2070, 3.0],
];
const RAKA_Y: [number, number][] = [
  [0, 0], [99, 0], [100, 0], [410, 0], [411, 0.45], [548, 0.45], [549, 0], [2070, 0],
];
// S15 x is LINEAR (walkXAt), NOT lerpKeys: lerpKeys eases with smootherstep,
// so at f1900 the duo would still be at x~52.5 while the linearly tracking
// camera is already at x~53.6 — the duo lagged 1.2 m behind and fell out of
// the right edge of the 9:16 frame (QA still f1900, 9 Dec 2026). Linear x
// keeps camera and characters locked together for the whole walk.
export const rakaAt = (f: number): CharState => ({
  x: f >= 1859 ? walkXAt(f) : lerpKeys(RAKA_X, f), y: lerpKeys(RAKA_Y, f), z: lerpKeys(RAKA_Z, f),
  mode: f >= 1859 ? "stroll" : f >= 411 && f < 549 ? "sit" : "stand",
});
export const rakaVisible = (f: number): boolean =>
  (f >= 0 && f < 549) || (f >= 684 && f < 851) || (f >= 851 && f < 2070);
// TOMMY: peeking over Raka's shoulder in S1 (-0.3,-2.4, close beside Raka
// so he is fully in frame, NOT hidden behind him); profile debate partner
// in S2/S3 (0.5,-1.9, 0.8 m south of Raka); NOT visible in the S4 sofa
// shot (411-549, v2 — same as old S2); leaning in from the east in S6
// (1.3,-1.8); beside Raka behind the bench in S8/S10/S13 (29.4,-2.3);
// shocked in S9 (30.7,-2.1, peeking over Raka's shoulder so his shocked
// eyes are inside the narrow 9:16 frame — at (29.0,-2.0) he was out of frame);
// hand on Raka's shoulder in S14 (1.0,-2.3); WALKING beside Raka in S15
// (same x, z=3.9 — side by side on the south sidewalk).
const TOMMY_X: [number, number][] = [
  [0, -0.3], [99, -0.3], [100, 0.5], [410, 0.5], [411, -0.3], [548, -0.3], [549, 0.5], [683, 0.5], [684, 1.3], [850, 1.3],
  [851, 1.3], [1016, 1.3], [1017, 29.4], [1146, 29.4], [1147, 30.7], [1259, 30.7], [1260, 29.4], [1752, 29.4],
  [1753, 1.0], [1858, 1.0], [1859, 52], [2070, 52 + 1.2 * 211 / 30],
];
const TOMMY_Z: [number, number][] = [
  [0, -2.4], [99, -2.4], [100, -1.9], [410, -1.9], [411, -2.4], [548, -2.4], [549, -1.9], [683, -1.9], [684, -1.8], [850, -1.8],
  [851, -1.8], [1016, -1.8], [1017, -2.3], [1146, -2.3], [1147, -2.1], [1259, -2.1], [1260, -2.3], [1752, -2.3],
  [1753, -2.3], [1858, -2.3], [1859, 3.9], [2070, 3.9],
];
export const tommyAt = (f: number): CharState => ({
  x: f >= 1859 ? walkXAt(f) - 0.8 : lerpKeys(TOMMY_X, f), y: 0, z: lerpKeys(TOMMY_Z, f),
  mode: f >= 1859 ? "stroll" : "stand",
});
export const tommyVisible = (f: number): boolean =>
  (f >= 0 && f < 411) || (f >= 684 && f < 851) ||
  (f >= 1017 && f < 1147) || (f >= 1147 && f < 1260) || (f >= 1260 && f < 1369) ||
  (f >= 1653 && f < 1859) || (f >= 1859 && f < 2070);
// compat (world.ts/cast.ts import some earlier-video names)
export const rookAt = rakaAt; export const mollyAt = tommyAt;
export const rookVisible = rakaVisible; export const mollyVisible = tommyVisible;
export const jakeAt = rakaAt; export const lenaAt = tommyAt; export const feyAt = rakaAt;
export const jakeVisible = rakaVisible; export const lenaVisible = tommyVisible; export const feyVisible = rakaVisible;
export const siffreAt = (f: number): CharState => rakaAt(f);
export const timAt = (f: number): CharState => tommyAt(f);
export const siffreVisible = (f: number): boolean => rakaVisible(f);
export const timVisible = (f: number): boolean => tommyVisible(f);
export const nelsonAt = (f: number): CharState => rakaAt(f);
export const auditorAt = (f: number): CharState => tommyAt(f);
export const leoAt = (f: number): CharState => rakaAt(f);
export const alexAt = (f: number): CharState => tommyAt(f);
export const travelerAt = (f: number): CharState => rakaAt(f);
export const novaAt = (_f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const novaVisible = (_f: number): boolean => false;
export const repAt = (_f: number): CharState => ({ x: 0, y: 0, z: 0, mode: "stand" });
export const copyAt = (f: number): CharState => tommyAt(f);
export const pattAt = (f: number): CharState => tommyAt(f);
export const pattPhase = (_f: number): number => 0;
export const hammerK = (_f: number): number => 0;
export const STRIKE_FRAMES: number[] = [];
export const SMITH_X = 0; export const SMITH_Z = -2.3;
export const ANVIL_X = 0; export const ANVIL_Z = -1.05;
// LA street pedestrians (12): spaced 2.6 m along the street (x 46-74.6),
// mostly on the SOUTH side where the tracking camera looks (z=2.5: 4,
// z=4.4: 4) so 2-3 are always inside the narrow 9:16 tracking frame;
// 4 on the north sidewalk (z=-3.2, behind the camera). The old 5.2 m
// spacing left the street looking empty in the QA still f1900. All whole
// 2.98D stickman (crowdMember in cast.ts).
export const CROWD_N = 12;
export const crowdAt_pos = (i: number): [number, number] => {
  const z = i % 3 === 0 ? -3.2 : i % 3 === 1 ? 2.5 : 4.4;
  return [47 + i * 2.6, z];
};
/** pedestrian i walks along the sidewalk during S15 (0.5 m/s, realistic
 *  stroll). Before S15 they stand still at their spot. */
export const pedestrianAt = (i: number, f: number): CharState => {
  const [x0, z] = crowdAt_pos(i);
  const dir = i % 2 === 0 ? 1 : -1;
  const dx = f >= 1859 ? dir * 0.5 * ((f - 1859) / FPS) : 0;
  let x = x0 + dx;
  if (x > 78) x -= 32; if (x < 44) x += 32;
  return { x, y: 0, z, mode: f >= 1859 ? "stroll" : "stand" };
};
/** walk-cycle phase for pedestrian i (0.5 m/s / 0.65 m step = 0.77 steps/s;
 *  phase in cycles). */
export const pedestrianPhase = (i: number, f: number): number => {
  if (f < 1859) return i * 0.37;
  return ((f - 1859) / FPS) * 0.77 + i * 0.37;
};
/** crowd member i: street pedestrian. */
export const crowdPirate = (i: number): boolean => false;
export const crowdSide = (i: number): boolean => i < 6;
export const crowdCard = (i: number): string => (i % 3 === 0 ? "LOAD" : i % 3 === 1 ? "DUCK" : "CHEER");
export const walkerAt = (i: number, f: number): CharState => pedestrianAt(i, f);
export const walkerPhase = (i: number, f: number): number => pedestrianPhase(i, f);

// ---------------- shots ----------------
export type Light = "day" | "golden" | "night" | "silver";
export type Crowd = "hook" | "sofa" | "dialog" | "macro" | "count" | "email" | "proof" | "book" | "envelope" | "brain" | "phone" | "debate" | "wall" | "street";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 100, light: "day", crowd: "hook", tau: (t) => t },
  { id: 2, a: 100, b: 267, light: "day", crowd: "dialog", tau: (t) => t },
  { id: 3, a: 267, b: 411, light: "day", crowd: "dialog", tau: (t) => t },
  { id: 4, a: 411, b: 549, light: "day", crowd: "sofa", tau: (t) => t },
  { id: 5, a: 549, b: 684, light: "day", crowd: "macro", tau: (t) => t },
  { id: 6, a: 684, b: 851, light: "day", crowd: "count", tau: (t) => t },
  { id: 7, a: 851, b: 1017, light: "day", crowd: "email", tau: (t) => t },
  { id: 8, a: 1017, b: 1147, light: "day", crowd: "proof", tau: (t) => t },
  { id: 9, a: 1147, b: 1260, light: "day", crowd: "book", tau: (t) => t },
  { id: 10, a: 1260, b: 1369, light: "day", crowd: "envelope", tau: (t) => t },
  { id: 11, a: 1369, b: 1518, light: "day", crowd: "brain", tau: (t) => t },
  { id: 12, a: 1518, b: 1653, light: "day", crowd: "phone", tau: (t) => t },
  { id: 13, a: 1653, b: 1753, light: "day", crowd: "debate", tau: (t) => t },
  { id: 14, a: 1753, b: 1859, light: "day", crowd: "wall", tau: (t) => t },
  { id: 15, a: 1859, b: TOTAL, light: "golden", crowd: "street", tau: (t) => t },
];
/** HARD CUT semua (gaya referensi Ricks Clips): tanpa dissolve. */
export const XFADE: Record<number, number> = {};

export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
/** light is per-FRAME (changes only on cuts): "day" S1-S14; "golden" S15
 *  (golden hour on the LA street). */
export const lightAt = (f: number): Light => (f < 1859 ? "day" : "golden");
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

// ---------------- angle plan (camera3d — GAYA KAMERA BARU full aktif) ----------------
export const BEATS: Beat[] = [
  { id: 1, kind: "hook" },
  { id: 2, kind: "emosi" },
  { id: 3, kind: "emosi" },
  { id: 4, kind: "establishing" },
  { id: 5, kind: "aksi" },
  { id: 6, kind: "emosi" },
  { id: 7, kind: "emosi" },
  { id: 8, kind: "emosi" },
  { id: 9, kind: "klimaks" },
  { id: 10, kind: "emosi" },
  { id: 11, kind: "emosi" },
  { id: 12, kind: "aksi" },
  { id: 13, kind: "emosi" },
  { id: 14, kind: "klimaks" },
  { id: 15, kind: "penutup" },
];
export const ANGLE_PLAN_AUTO: AngleChoice[] = anglePlan(BEATS);
export const ANGLE_PLAN: { id: number; angle: string; move: string; note: string }[] = [
  { id: 1, angle: "low", move: "lowAngle", note: "hook — RAKA BIG holding the GIANT CALENDAR up, date 5 glowing gold, TOMMY sceptical peeking over his shoulder" },
  { id: 2, angle: "profile two-shot (east)", move: "pushIn3d (az 90)", note: "dialog RAKA (lip-sync) — PROFILE debate face-to-face: Raka (0.5/-2.7) faces south/screen-left, Tommy (0.5/-1.9) faces north/screen-right; calendar between them [v2: dulu S3]" },
  { id: 3, angle: "profile two-shot reverse (west)", move: "pushIn3d (az -90)", note: "dialog TOMMY (lip-sync) — reverse profile: mirrors swap; Tommy challenges back, stern; Raka listens [v2: dulu S4]" },
  { id: 4, angle: "medium 3/4", move: "pushIn3d (az -20)", note: "sofa — Raka SITS on the sofa, diary stacks + albums + wall calendars around him; opens a diary, tired [v2: dulu S2]" },
  { id: 5, angle: "macro", move: "pushIn3d (elev 55)", note: "macro calendar + diary on the coffee table — open diary (handwriting + date), glowing dates; slow push-in; date readable" },
  { id: 6, angle: "medium 3/4", move: "pushIn3d (az -30, elev 26)", note: "count — Raka counts on the table calendar, pointing one by one; dates 5/12/19 LIGHT UP gold in sequence; Tommy leans in; HIGH angle so Raka's upper body + the table calendar show" },
  { id: 7, angle: "medium office", move: "pushIn3d (az -15)", note: "email — LAB: Raka at the bench, CRT glowing with the EMAIL window, paper stacks + book; he presses send (SENT stamp f950+)" },
  { id: 8, angle: "medium two-shot", move: "pushIn3d (az 5, elev 25)", note: "dialog TOMMY (lip-sync) — FRONT two-shot behind the bench: Tommy demands proof (hand on chest), Raka grins; HIGH angle so upper bodies + the book on the bench show" },
  { id: 9, angle: "medium table (REST)", move: "REST 30f + settle spring", note: "book test — STEEP over-the-bench shot so the open book reads + Raka/Tommy upper bodies show: Raka points at a date line with a pen; one line CROSSED OUT in red; Tommy shocked. CAMERA DEAD STILL f1147-1176 (true rest, no creep, no float)" },
  { id: 10, angle: "medium two-shot", move: "pushIn3d (az -12, elev 22)", note: "luckily/unluckily — Raka holds the lab reply letter up (envelope + UC Irvine letterhead); Tommy nods; scratch f1298" },
  { id: 11, angle: "medium", move: "pushIn3d (az 25, elev 10)", note: "brain — Raka presents the 3D BRAIN MODEL on its pedestal (gyri + glowing gold hippocampus); split-screen behind: PRESENT left, rolling memory reel right" },
  { id: 12, angle: "macro", move: "pushIn3d (az -35, elev 10)", note: "phone macro — the phone on the bench: screen full of memory photos, the delete button CROSSED OUT in red; Raka's finger presses the button" },
  { id: 13, angle: "medium two-shot", move: "pushIn3d (az 18, elev 5)", note: "debate — Tommy asks (hands open), Raka answers calmly, head bowed briefly (the burden). Dialog TOMMY (lip-sync)" },
  { id: 14, angle: "medium pull-back", move: "pushIn3d (dist 4.5 -> 6.0)", note: "calendar wall — Raka stands before the GIANT CALENDAR WALL (60+ dates glowing dim); calm-sorrowful, looks at the camera; Tommy's hand on his shoulder. Dialog RAKA (lip-sync)" },
  { id: 15, angle: "wide tracking", move: "trackingSide (speed 1.2 m/s)", note: "street — LA golden hour: Raka + Tommy WALK side by side along the south sidewalk (translate + walk cycle, camera tracks at the same speed); MANY pedestrians, palms, parked cars; CTA voice, no UI; fade out f2058-2070" },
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

// S1 hook — LOW ANGLE CU on RAKA (0.5,-1.5) holding the GIANT CALENDAR up
// at chest height (the calendar hangs from his hand at waist height —
// the card sits BELOW his chin so his whole face stays clear). dist 2.5 m,
// fov 50 — RAKA ~60% of the frame, calendar + date + TOMMY all inside;
// diary stacks + albums + wall calendars behind him, TOMMY sceptical
// peeking over his shoulder (-0.3,-2.4).
const S1 = toCamFn(lowAngle([0.5, 0, -1.5], 2.5, 0.75, { azDeg: 10, lookY: 1.25, fov: 50, creep: 0.08 }), 0, 100);
// S2 — PROFILE TWO-SHOT from the EAST (az 90, camera x +4.75, clear of
// the east window at z 0.5..3.5): RAKA (0.5,-2.7) faces south/screen-left,
// TOMMY (0.5,-1.9) faces north/screen-right — face-to-face debate, 0.8 m
// apart, the calendar between them. Raka dialog. [v2: dulu S3, f100-267]
const S2 = toCamFn(pushIn3d([0.5, 0, -2.3], 4.4, 4.1, 3.9, { azDeg: 90, elevDeg: 4, lookY: 1.2, fov: 48 }), 100, 167);
// S3 — PROFILE TWO-SHOT REVERSE from the WEST (az -90, camera x -3.75,
// clear of the west bookshelf): same pair, mirrors swap — RAKA faces
// south/screen-right, TOMMY faces north/screen-left. Tommy dialog.
// [v2: dulu S4, f267-411]
const S3 = toCamFn(pushIn3d([0.5, 0, -2.3], 4.4, 4.1, 3.9, { azDeg: -90, elevDeg: 4, lookY: 1.2, fov: 48 }), 267, 144);
// S4 — MEDIUM 3/4 (az -20): RAKA SITS on the sofa (-1.0,-4.1), diary in
// his lap (prop "notebook"), diary stacks + albums around him; camera
// south-west, the coffee table crosses the lower foreground.
// [v2: dulu S2, f411-549]
const S4 = toCamFn(pushIn3d([-1.0, 0, -4.1], 5.2, 4.6, 6.5, { azDeg: -20, elevDeg: 6, lookY: 1.0, fov: 48 }), 411, 138);
// S5 — MACRO on the calendar + diary lying on the coffee table (target
// y=0.55, the table top; elev 55, looking down at the glowing date + the
// open diary's handwriting).
const S5 = toCamFn(pushIn3d([0.5, 0.55, -2.1], 1.9, 1.6, 4.8, { azDeg: 10, elevDeg: 55, lookY: 0, fov: 44 }), 549, 135);
// S6 — MEDIUM 3/4 (az -30, elev 26): RAKA counting on the table calendar
// at the coffee table; TOMMY leans in from the east side (1.3,-1.8). The
// high angle shows his shoulders + the calendar flat on the table (at eye
// level the table would hide his body — same defect as the template's S9 v1).
const S6 = toCamFn(pushIn3d([0.3, 0, -1.6], 4.0, 3.7, 4.8, { azDeg: -30, elevDeg: 26, lookY: 1.1, fov: 48 }), 684, 167);
// S7 — MEDIUM OFFICE (az -15): RAKA at the lab bench (30,-2.6), CRT
// glowing with the email window on the bench, paper stacks + book; camera
// south-west of the bench.
const S7 = toCamFn(pushIn3d([30, 0, -2.0], 5.4, 4.8, 5.3, { azDeg: -15, elevDeg: 6, lookY: 1.15, fov: 48 }), 851, 166);
// S8 — FRONT TWO-SHOT (az 5, elev 25): both behind the lab bench, TOMMY
// (29.4,-2.3) demands proof (prop "chest"), RAKA (30.5,-2.3) grins. The
// high angle shows shoulders + chest + the book on the bench.
const S8 = toCamFn(pushIn3d([30, 0, -2.3], 4.0, 3.7, 4.4, { azDeg: 5, elevDeg: 25, lookY: 1.1, fov: 50 }), 1017, 130);
// S9 — STEEP OVER-THE-BENCH TABLE SHOT (elev ~50, dist 3.0 -> 2.8, fov 46):
// the camera looks DOWN at the bench top so the open book lies flat and
// readable and RAKA + TOMMY's upper bodies show above the bench's far edge.
// REST: the camera is DEAD STILL f1147-1176 (30 frames, exactly 1 s) while
// Raka points at the crossed-out line — no creep, no float, no drift
// (world.ts zeroes the micro-vibration during the rest). Then a 12-frame
// spring settle to a slightly closer pose, then a slow creep to the end.
const S9_REST: Cam = { pos: [30.3, 3.0, 0.5], look: [30.35, 0.8, -1.35], fov: 46, roll: 0 };
const S9_SETTLE: Cam = { pos: [30.3, 2.9, 0.42], look: [30.35, 0.8, -1.35], fov: 46, roll: 0 };
const S9_END: Cam = { pos: [30.3, 2.8, 0.35], look: [30.35, 0.8, -1.35], fov: 46, roll: 0 };
const S9cam = (f: number): Cam => {
  if (f < 1177) return S9_REST;
  if (f < 1189) return mix(S9_REST, S9_SETTLE, glide((f - 1177) / 12));
  return mix(S9_SETTLE, S9_END, glide((f - 1189) / (1260 - 1189)));
};
// S10 — MEDIUM TWO-SHOT (az -12, elev 22): RAKA holds the lab reply
// letter up; TOMMY nods in agreement. The high angle shows upper bodies
// + the envelope above the bench top.
const S10 = toCamFn(pushIn3d([30, 0, -1.2], 3.9, 3.7, 4.0, { azDeg: -12, elevDeg: 22, lookY: 1.1, fov: 46 }), 1260, 109);
// S11 — MEDIUM (az 25, elev 10): RAKA presents the 3D BRAIN MODEL on its
// pedestal (30,-1.9); the split-screen panels on the north wall behind him
// (PRESENT left, rolling memory reel right).
const S11 = toCamFn(pushIn3d([30, 0, -1.9], 4.6, 4.0, 5.3, { azDeg: 25, elevDeg: 10, lookY: 1.15, fov: 48 }), 1369, 149);
// S12 — MACRO PHONE (az -35, elev 10): the phone on the bench (30.9,0.85,
// -1.2); the screen full of memory photos + the delete button crossed out
// in red; Raka's finger presses the button.
const S12 = toCamFn(pushIn3d([30.9, 0.85, -1.2], 1.8, 1.5, 3.0, { azDeg: -35, elevDeg: 10, lookY: 0, fov: 44 }), 1518, 135);
// S13 — MEDIUM TWO-SHOT (az 18): TOMMY asks (hands open), RAKA answers
// calmly, head bowed briefly. Dialog TOMMY (lip-sync).
const S13 = toCamFn(pushIn3d([30, 0, -2.2], 4.6, 4.0, 6.4, { azDeg: 18, elevDeg: 5, lookY: 1.2, fov: 46 }), 1653, 100);
// S14 — MEDIUM PULL-BACK (dist 4.5 -> 6.0, az 0, elev 8): RAKA stands
// before the GIANT CALENDAR WALL (back wall, 60+ dates glowing dim);
// TOMMY's hand on his shoulder; Raka looks at the camera. Dialog RAKA.
const S14 = toCamFn(pushIn3d([0, 0, -2.3], 4.5, 6.0, 5.5, { azDeg: 0, elevDeg: 8, lookY: 1.2, fov: 50 }), 1753, 106);
// S15 — WIDE TRACKING along the LA sidewalk: the camera tracks beside the
// duo at EXACTLY their walking speed (1.2 m/s, dir +x, camera on the road
// at z=-0.55 looking south at the duo on the south sidewalk). The duo
// translate + walk-cycle (bodySide "march", stride matched to ground
// speed) — NOT a treadmill. Golden hour; fade out f2058-2070.
const S15 = toCamFn(trackingSide((t: number): V3 => [WALK_X0 + WALK_SPEED * t - 0.4, 0, 3.45], WALK_SPEED, 211 / FPS,
  { dir: "x", side: "left", sideDist: 4, eyeH: 1.6, lookY: 1.1, fov: 50 }), 1859, 211);

const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: S1 }],
  2: [{ f: 100, s: S2 }],
  3: [{ f: 267, s: S3 }],
  4: [{ f: 411, s: S4 }],
  5: [{ f: 549, s: S5 }],
  6: [{ f: 684, s: S6 }],
  7: [{ f: 851, s: S7 }],
  8: [{ f: 1017, s: S8 }],
  9: [{ f: 1147, s: S9cam }],
  10: [{ f: 1260, s: S10 }],
  11: [{ f: 1369, s: S11 }],
  12: [{ f: 1518, s: S12 }],
  13: [{ f: 1653, s: S13 }],
  14: [{ f: 1753, s: S14 }],
  15: [{ f: 1859, s: S15 }],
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
