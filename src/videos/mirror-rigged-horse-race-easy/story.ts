// Timeline of Video 107 — "How a Mirror Rigged a Horse Race" (Ricks Clips #139, True Toon Tales).
// Allan Taylor, Boston — U.S. Patent No. 614,673, "POST-VISUAL REFLECTOR",
// patented 22 Nov 1898 (filed 1 Jun 1897): two small adjustable mirrors on
// spectacles, so the wearer can see what is BEHIND while still looking ahead;
// "particularly adapted for races such as horse, bicycle, and boat". The patent's
// own reason: "often the front man loses the race by simply turning his head
// to see the position of his competitors, and especially when racing with a
// horse having a sensitive mouth, for the driver cannot change the position of
// his body in the slightest degree without causing some effect upon the mouth
// of the horse whereby his gait may be affected." Dramatised race (4 horses,
// 1898) is GENERIC — no named race/horse/bet is claimed. Lineage (true):
// Ray Harroun bolted a mirror to his Marmon Wasp and won the first
// Indianapolis 500, 30 May 1911 — the idea came from a mirror on a
// horse-drawn cab in Chicago (IMS Museum).
// DUO WAJIB (Kondo 7 Des 2026): TOMMY (lead host, plays the sceptical rival
// trainer — fedora khaki + field jacket olive + rust scarf, voice briggs) AND
// RAKA (protagonist, plays the jockey — yellow silks + red cap, quiff face,
// voice Twenty) appear in EVERY video; their names are SPOKEN (dialog S3/S4/
// S7/S13); they DEBATE the fact (3 exchanges: S3-S4, S7, S13). Raka = the
// protagonist, camera follows him. Lip-sync 4.2 Hz via talkAt; mouth closed
// otherwise. Script + facts: ~/cartoon-shorts-10/mirror-rigged-horse-race/SCRIPT.md.
// Vertical 9:16, 1080x1920, 30 fps, 2050 frames (68.33 s; voice-en-combined.mp3
// 68.33 s, 281 display words, last word "share." ends f2047; fade f2038-2050).
// ONE 1898 racetrack world (y=0 dirt track): dirt straight x -70..70 (z -4..7),
// white rail fences both sides, wooden grandstand NORTH (z -16..-30, facing
// south, tiers full of 2.98D spectators), 4-stall starting gate at x -46,
// finish post (blue-white) at x 20, paddock table at (8,10.5) south of the
// track, grass + layered trees + hills beyond, blue sky + puff clouds.
// Golden hour S17-S18 (low sun in the EAST = +x, orange sky).
// KAMERA — KONSEP (satu kalimat): kamera selalu menatap KE DEPAN bersama Raka
// — cerita tentang "melihat ke belakang" diceritakan lewat cermin kecil,
// pantulan, dan kepala rival yang menoleh, bukan lewat kamera yang berbalik.
// Semua shot dari sisi tribun yang SAMA (selatan, +z, melihat ke utara),
// kecuali cutaway meja S15/S16. Satu rest benar di S18 (kamera diam total
// f1990-2050, >=1 dtk sebelum CTA).
// Camera grammar = REFERENSI Ricks Clips (mostly statis + slow push-in + HARD CUT)
// INSIDE the new 3D camera style (Kondo 6 Des 2026 ~04:03 WIB — FULL AKTIF):
// 3 layers per shot (foreground + midground + background), >=5 angles, no two
// consecutive shots from the same angle, helpers from ./camera3d.ts.
// 2.98D v2 (Kondo 6 Des 2026 ~16:30 WIB, DISETUJUI): TOMMY v3 + RAKA v2 vendored
// into toon.ts. SEMUA orang (tribun, 6+ joki S14, penunggang latar) = kartu
// 2.98D yang sama — tanpa kecuali (Kondo 8 Des 2026 ~06:11 WIB).
// KUDA = 3D VOLUMETRIK (bukan kartu): badan ramping, leher, kepala + telinga,
// 4 kaki gallop bergantian (kecepatan tanah = panjang langkah x frekuensi —
// phase dihitung dari JARAK yang ditempuh, stride 3.2 m, TIDAK treadmill),
// surai + ekor bergerak, pelana + kekang kulit tersambung ke tangan joki,
// joki DUDUK DI pelana + kaki DI sanggurdi (kartu rider yOff 0.95, kaki
// tersembunyi di balik badan kuda dari kamera selatan).
import {
  lowAngle, highAngle, pushIn3d, trackingSide, craneUp, orbit3d, toCamFn,
  anglePlan,
} from "./camera3d";
import type { Beat, AngleChoice } from "./camera3d";

export const FPS = 30;
export const TOTAL = 2050; // 68.33 s; voice ends f2047 ("share."), fade f2038-2050
export const D0 = 0;
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;

// ---------------- shared world constants ----------------
export const FINISH_X = 20; // finish post (blue-white), on the track z 1.5
export const GATE_X = -46; // 4-stall starting gate, on the track z 1.5
export const TABLE_POS: [number, number] = [8, 10.5]; // paddock table (S2 + S15), south of the track
export const RAKA_HOME: [number, number] = [0, 10.2]; // RAKA hook spot (paddock edge, south of track — 3 m south of the rail so the rail falls at his waist, not his neck)
export const TOMMY_HOME: [number, number] = [0, 8.8]; // TOMMY trackside (S7)
export const RAKA_FACE_Y = 1.12; // world height of Raka's face centre (for the 3D mirror glasses): design hc = chin - H.b ≈ 454 units above soles → (975-454)*0.00216 ≈ 1.12 m (verified against toon.ts bodyFront geometry; the old 1.58 put the glasses 0.46 m too high — see stills v1)
export const HORSE_STRIDE = 3.2; // gallop stride length (m) — leg phase = distance / stride * 2PI
// race lanes (z, south -> north): RAKA leads on the SOUTHERNMOST lane
// (nearest the south camera, so he is never hidden behind a rival) and the
// others recede north behind him; 1.8 m lane gaps so the four horses read
// as four distinct horses instead of one wall of rumps (stills v1).
export const LANE_Z = [5.6, 3.8, 2.0, -0.6]; // [raka, rival, bg1 bay, bg2 roan]
// rider card offset toward the camera (south): the "sit" card hangs its legs
// at the horse's flank plane, so the card must sit just OUTSIDE the horse's
// near flank (half-width ~0.36 m) or the legs/boots hide behind the body.
// cast.ts + world.ts (glasses) use this same offset.
export const RIDER_Z_OFF = 0.40;
// compat names (world.ts/cast.ts import some earlier-video names)
export const CAMP: [number, number] = [0, 8.5];
export const CHAIR_POS: [number, number] = [0, 8.5];
export const TENT_POS: [number, number] = [0, -5];
export const CALENDAR_POS: [number, number] = [0, -7.9];
export const SURFACE: [number, number] = [0, 15.5];
export const TEXAS: [number, number] = [-46, 1.5];
export const MOUTH: [number, number] = [0, 8];
export const JAKE_HOME: [number, number] = RAKA_HOME;
export const MACHINE_POS: [number, number] = [2.8, -2];
export const STOOL_POS: [number, number] = [0, 3];
export const FEY_HOME: [number, number] = [-46, 1.5];
export const BELL_POS: [number, number] = [-46, 1.5];
export const CLARK_HOME: [number, number] = TOMMY_HOME;
export const MRI_POS: [number, number] = [-46, 1.5];
export const MONITOR_POS: [number, number] = [-46, 1.5];
export const SKINNER_HOME: [number, number] = [-1, 6];
export const SKINNER_BOX: [number, number] = [0, 5.5];
export const STRIP_POS: [number, number] = [12, -2];
export const SCALE_POS: [number, number] = TABLE_POS;
export const VAULT_POS: [number, number] = [2.5, -1];
export const LENA_POS: [number, number] = TOMMY_HOME;
export const SIFFRE_HOME: [number, number] = RAKA_HOME;
export const TIM_HOME: [number, number] = TOMMY_HOME;

// ---------------- story beats (frames at 30 fps, from segments.json) ----------------
// Shot boundaries = segment starts (segments.json): each shot starts exactly
// when its narration segment starts; shot ends where the next segment starts.
export const HOOK_END = 133;    // seg 0 ends ("mirror." ends f130)
export const THE_W = 0;          // "The" — first word, f0 (subtitle < 0.5 s = f15)
export const MIRROR_W = 130;     // "mirror." ends f130 (seg 0)
export const BOSTON_W = 136;     // "Boston," — seg 1 starts
export const TOP_W = 277;        // "top." ends f277 (seg 1)
export const RAKA1_W = 280;      // "Tommy," — RAKA dialog starts (seg 2, Twenty)
export const RAKA1_END = 384;    // "head." ends f384 (seg 2)
export const TOMMY1_W = 387;     // "Raka," — TOMMY dialog starts (seg 3, briggs)
export const TOMMY1_END = 484;   // "face!" ends f484 (seg 3)
export const BUT_W = 487;        // "But" — seg 4 starts (reins)
export const REINS_W = 577;      // "reins." ends f577 (seg 4)
export const ONE_W = 580;        // "One" — seg 5 starts (stride breaks)
export const LOSE_W = 684;       // "lose." ends f684 (seg 5)
export const TOMMY2_W = 687;     // "Ha!" — TOMMY dialog starts (seg 6, briggs)
export const TOMMY2_END = 783;   // "losing!" ends f783 (seg 6)
export const GATES_W = 786;      // "The" — seg 7 starts (gates open)
export const SHOOK_W = 890;      // "shook." ends f890 (seg 7)
export const HALFWAY_W = 893;    // "Halfway" — seg 8 starts (rival glances back)
export const WIDE_W = 998;       // "wide." ends f998 (seg 8)
export const RAKA2_W = 1001;     // "Raka" — seg 9 starts (mirror glance)
export const PUSH_W = 1125;      // "push." ends f1125 (seg 9)
export const RAKA3_W = 1128;     // "Now!" — RAKA dialog starts (seg 10, Twenty)
export const RAKA3_END = 1202;   // "us!" ends f1202 (seg 10)
export const CROSSED_W = 1205;   // "He" — seg 11 starts (photo-finish)
export const FEET_W = 1327;      // "feet." ends f1327 (seg 11)
export const TOMMY3_W = 1330;    // "All" — TOMMY dialog starts (seg 12, briggs)
export const TOMMY3_END = 1444;  // "works." ends f1444 (seg 12)
export const LUCKILY_W = 1447;   // "Luckily," — seg 13 starts (jockeys crowd)
export const MONDAY_W = 1562;    // "Monday." ends f1562 (seg 13)
export const INSIDE_W = 1565;    // "Inside" — seg 14 starts (mechanism macro)
export const BEHIND_W = 1718;    // "behind." ends f1718 (seg 14)
export const THINK_W = 1721;     // "Think" — seg 15 starts (car mirror)
export const AROUND_W = 1806;    // "around." ends f1806 (seg 15)
export const THIRTEEN_W = 1809;  // "Thirteen" — seg 16 starts (Harroun 1911)
export const HUNDRED_W = 1926;   // "Hundred." ends f1926 (seg 16)
export const NEXT_W = 1929;      // "So" — seg 17 starts (callback + CTA voice)
export const SUBSCRIBE = 1998;   // "Subscribe," (~66.6 s, from words.json)
export const SHARE_LAST = 2047;  // "share." — last word (68.23 s)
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
export const EVERY_W = 0; export const COUNT_W = 0; export const TWO_MIN = 0; export const ONE_W2 = 0;
export const FIVE_COUNT = 0; export const TOOK_W = 0; export const PHONE_RANG = 0; export const MICHEL_TIM = 0;
export const TEST_OVER = 0; export const THATS_W = 0; export const AUG20_W = 0; export const LOST_W = 0;
export const HALF_W = 0; export const TEN_W = 0; export const TEXAS_W = 0; export const ROCKS_W = 0;
export const LIVES_W = 0; export const DAY_LAST = SHARE_LAST;
// legacy dialog names (cast.ts compat)
export const ONE_MORE_W = RAKA1_W; export const THE_ONE_W = RAKA1_END; export const LENA_W = TOMMY1_W; export const WINNING_W = TOMMY1_END;
export const STOPPED = MIRROR_W; export const JAKE_W = BOSTON_W; export const ELEVEN_W = 0;
export const PLAYING_W = TOP_W; export const IN1895_W = RAKA1_W; export const SEEMED_W = RAKA1_END; export const DECIDES_W = TOMMY1_W;
export const THEATER_W = TOMMY1_END; export const RIGGED_W = BUT_W; export const MILLION_W = REINS_W; export const ALMOST_W = ONE_W;
export const DIFF_W = LOSE_W; export const IN2009_W = TOMMY2_W; export const KEPT_W = TOMMY2_END; export const TRICK_W = GATES_W;
export const FOREVER_W = SHOOK_W; export const WORST_W = HALFWAY_W; export const HIGH_W = WIDE_W; export const LOSING_W = RAKA2_W;
export const COINS_W = PUSH_W; export const KEEPS_W = RAKA3_W; export const PLAYING2_W = RAKA3_END;

// ---------------- animated world state ----------------
export const FLASHES: number[] = []; // NO flash in this video (no explosion, no lightning)
/** no flash: always 0. */
export const flashAt = (_f: number): number => 0;
export const flashU = flashAt;
export const fogAt = (_f: number): number => 0;
export const flagDropAt = (_f: number): number => 0;
export const emberAt = (_f: number): number => 0;
export const islandAt = (_i: number, _f: number): number => 0;
/** STARTING GATE — doors swing open when the gates fly (S8 f800-812). */
export const gateOpenAt = (f: number): number => {
  if (f < 800) return 0;
  if (f >= 812) return 1;
  return smooth((f - 800) / 12);
};
/** RIVAL SWERVE (z offset, metres, added to the rival lane): S6 the rival
 *  breaks stride and veers out (f630-665, back by 684); S9 he glances back
 *  and his horse swerves a full step wide (f940-985, holds wide, drifts back
 *  to his lane by f1150). */
export const rivalSwerveAt = (f: number): number => {
  if (f >= 630 && f < 684) {
    if (f < 665) return 1.4 * smooth((f - 630) / 35);
    return 1.4 * (1 - smooth((f - 665) / 19));
  }
  if (f >= 940 && f < 1150) {
    if (f < 985) return 1.7 * smooth((f - 940) / 45);
    if (f < 1100) return 1.7;
    return 1.7 * (1 - smooth((f - 1100) / 50));
  }
  return 0;
};
/** RIVAL HEAD — 0 = head down/forward, 1 = head raised + turned back
 *  (S6 stride break f630-684; S9 glance back f940-985). */
export const rivalHeadAt = (f: number): number => {
  if (f >= 630 && f < 684) return f < 650 ? smooth((f - 630) / 20) : 1 - smooth((f - 665) / 19);
  if (f >= 940 && f < 985) return smooth((f - 940) / 20) * (1 - smooth((f - 970) / 15));
  return 0;
};
// ---- race path: lead-horse (Raka) x per frame, piecewise per shot ----
// S6 demo gallop -26 -> -14 | S8 burst from the gate -46 -> -33 |
// S9 -33 -> -11 | S10 -11 -> +7 | S11 +7 -> +16 | S12 +16 -> finish 20.35
// (nose ahead) -> +26 slowing | S13 slow walk +26 -> +27.5 | S14 stand.
const RACE_KEYS: [number, number][] = [
  [580, -26], [684, -14],
  [786, -46], [800, -46], [890, -33],
  [893, -33], [998, -11],
  [1001, -11], [1125, 7],
  [1128, 7], [1202, 16],
  [1205, 16], [1235, 20.35], [1327, 26],
  [1330, 26], [1444, 27.5],
  [1447, 27.5], [1562, 27.5],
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
/** lead-horse x, or null when the horses are not racing (paddock/standing shots). */
export const raceBaseX = (f: number): number | null => {
  if ((f >= 580 && f < 684) || (f >= 786 && f < 1330)) return lerpKeys(RACE_KEYS, f);
  return null;
};
/** lane x-offsets behind the leader (rival closes to a nose at the finish).
 *  Wide stagger (1.6/3.6/5.4 m) so the four horses do not stack into one
 *  wall of rumps in the narrow 9:16 frame (stills v1). */
const laneOff = (f: number, lane: number): number => {
  if (lane === 0) return 0;
  if (lane === 1) {
    if (f >= 580 && f < 684) return 0.6; // S6: rival was ahead, falls back as his stride breaks
    if (f >= 1205 && f < 1235) return -1.6 + 1.25 * smooth((f - 1205) / 30); // closes to a nose (-0.35) at the line
    if (f >= 1235) return -0.35;
    return -1.6;
  }
  if (lane === 2) return -3.6;
  return -5.4;
};
export type HorseState = { x: number; z: number; phase: number; speed: number };
/** one horse (lane 0 = Raka bay, 1 = rival chestnut, 2 = bg bay, 3 = bg roan).
 *  phase comes from DISTANCE travelled (stride 3.2 m) — ground speed =
 *  stride x frequency, no treadmill. Standing horses (S1/S5/S7/S13/S14)
 *  are posed by world.ts from STANDING_SPOTS, not by this function. */
export const horseAt = (f: number, lane: number): HorseState | null => {
  const base = raceBaseX(f);
  if (base === null) return null;
  const x = base + laneOff(f, lane);
  // Raka is the SOUTHERNMOST lane now, so the rival swerves NORTH (away
  // from Raka, -z), not toward him.
  const z = LANE_Z[lane] - (lane === 1 ? rivalSwerveAt(f) : 0);
  const phase = (x / HORSE_STRIDE) * Math.PI * 2;
  const speed = ((lerpKeys(RACE_KEYS, Math.min(f + 1, 1562)) - lerpKeys(RACE_KEYS, Math.max(f - 1, 580))) / 2) * FPS;
  return { x, z, phase, speed: Math.max(0, speed) };
};
/** standing horses (not racing): [lane, x, z, yawDeg] — S1 hook (Raka's horse
 *  behind his shoulder), S5 (Raka's horse head + rival horse), S7 (horses
 *  waiting mid-track), S13/S14 (horses at the finish, jockeys on foot). */
export const STANDING_SPOTS: Record<number, [number, number, number, number][]> = {
  1: [[0, -0.9, 6.0, 0]],
  5: [[0, -0.6, 6.6, 0], [1, -4.2, 6.4, 0]],
  7: [[0, -16, 5.6, 0], [1, -14, 3.8, 0], [2, -18, 2.0, 0], [3, -12, -0.6, 0]],
  13: [[0, 23.0, 3.0, 0], [1, 25.0, 2.0, 0], [2, 27.0, 3.5, 0], [3, 21.0, 1.5, 0]],
  14: [[0, 23.0, 3.0, 0], [1, 25.0, 2.0, 0], [2, 27.0, 3.5, 0], [3, 21.0, 1.5, 0]],
  18: [[0, -1.5, 6.5, 20]],
};
/** MIRROR FOLD (S15 macro, f1565-1718): 0 = mirrors open (up, catching the
 *  track behind), 1 = mirrors folded down over the lenses. Fold f1620-1660,
 *  hold, unfold f1680-1720. */
export const foldAt = (f: number): number => {
  if (f < 1565 || f >= 1718) return 0;
  if (f < 1620) return 0;
  if (f < 1660) return smooth((f - 1620) / 40);
  if (f < 1680) return 1;
  return 1 - smooth((f - 1680) / 38);
};
/** MIRROR REFLECTION — the rival horse is visible IN Raka's right mirror
 *  (S10, f1001-1125; fainter in S11 while he shouts). */
export const reflectionAt = (f: number): number =>
  f >= 1001 && f < 1125 ? 1 : f >= 1128 && f < 1202 ? 0.6 : 0;
/** MARMON WASP (S16 parked for the mirror close-up; S17 golden crossing):
 *  S16 static at (2,2); S17 drives x -14 -> +22, crossing the finish (x 20)
 *  at ~f1790. Returns null outside S16/S17. */
export const carAt = (f: number): { x: number; z: number; wheel: number } | null => {
  if (f >= 1721 && f < 1809) return { x: 2, z: 2, wheel: 0 };
  if (f >= 1809 && f < 1929) {
    const u = smooth((f - 1809) / 120);
    const x = -14 + 36 * u;
    return { x, z: 1.5, wheel: (x + 14) / 0.35 };
  }
  return null;
};
/** HOOF DUST: 1 while galloping (S6, S8-S12), 0.25 while walking (S13), 0 else. */
export const dustAt = (f: number): number =>
  (f >= 580 && f < 684) || (f >= 786 && f < 1327) ? 1 : (f >= 1330 && f < 1447 ? 0.25 : 0);
/** lip-sync 4.2 Hz: 0 when nobody talks; 0..1 mouth-open amount while RAKA
 *  (seg 2 f280-384, seg 10 f1128-1202, Twenty) or TOMMY (seg 3 f387-484, seg 6
 *  f687-783, seg 12 f1330-1444, briggs) speaks. */
export const talkAt = (f: number): number => {
  const talking =
    (f >= RAKA1_W && f < RAKA1_END) || (f >= TOMMY1_W && f < TOMMY1_END) ||
    (f >= TOMMY2_W && f < TOMMY2_END) || (f >= RAKA3_W && f < RAKA3_END) ||
    (f >= TOMMY3_W && f < TOMMY3_END);
  if (!talking) return 0;
  return 0.35 + 0.65 * Math.abs(Math.sin(Math.PI * 4.2 * (f / FPS)));
};
export const rakaTalking = (f: number): boolean =>
  (f >= RAKA1_W && f < RAKA1_END) || (f >= RAKA3_W && f < RAKA3_END);
export const tommyTalking = (f: number): boolean =>
  (f >= TOMMY1_W && f < TOMMY1_END) || (f >= TOMMY2_W && f < TOMMY2_END) || (f >= TOMMY3_W && f < TOMMY3_END);
export const mollyTalking = rakaTalking;
export const jakeTalking = tommyTalking;
export const lenaTalking = rakaTalking;
/** plain fade-out (S18 tail f2038-2050, like Video 98). */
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
// v1). S1 hook (0,8.5) -> S2 table (7.2,10.8) -> S3/S4 debate (6.8,10.2) ->
// S5 by his horse's head (0.9,7.7) -> S6-S12 RIDING (pos = his horse, yOff
// 0.95, mode "sit") -> S13/S14 on foot at the finish (23.5,4.6)/(24,4.6) ->
// S18 back view (2.0,9.5). S15/S16/S17: off-screen.
const RAKA_X: [number, number][] = [
  [0, 0], [133, 0], [136, 7.2], [277, 7.2], [280, 6.8], [484, 6.8], [487, 0.9], [577, 0.9],
  [580, -26], [684, -14], [687, -14], [783, -14], [786, -46], [1327, 26], [1330, 23.5], [1444, 23.5],
  [1447, 24], [1562, 24], [1565, 24], [1926, 24], [1929, 2.0], [2050, 2.0],
];
const RAKA_Z: [number, number][] = [
  [0, 10.2], [133, 10.2], [136, 10.8], [277, 10.8], [280, 10.2], [484, 10.2], [487, 7.7], [577, 7.7],
  [580, 5.6], [684, 5.6], [687, 5.6], [783, 5.6], [786, 5.6], [1327, 5.6], [1330, 4.6], [1444, 4.6],
  [1447, 10.8], [1562, 10.8], [1565, 10.8], [1926, 10.8], [1929, 9.5], [2050, 9.5],
];
export const rakaAt = (f: number): CharState => {
  const h = horseAt(f, 0);
  const riding = h !== null;
  return {
    x: riding ? h.x : lerpKeys(RAKA_X, f),
    y: riding ? 0.95 : 0,
    z: riding ? h.z : lerpKeys(RAKA_Z, f),
    mode: riding ? "sit" : "stand",
  };
};
// TOMMY (on foot): S2 (8.8,9.8) behind the table -> S3/S4 debate (5.2,10.8) ->
// S7 trackside (0,8.8) -> S13 (22.2,5.2) / S14 (22.6,5.0) at the finish ->
// S18 back view (0.6,9.8). Off-screen in race shots (he watches from the
// grandstand side — his voice carries over the race).
const TOMMY_X: [number, number][] = [
  [0, 8.8], [133, 8.8], [136, 8.8], [277, 8.8], [280, 5.2], [484, 5.2], [487, 5.2], [577, 5.2],
  [580, 0], [783, 0], [786, 0], [1327, 0], [1330, 22.2], [1444, 22.2], [1447, 22.2], [1562, 22.2],
  [1565, 22.2], [1926, 22.2], [1929, 0.6], [2050, 0.6],
];
const TOMMY_Z: [number, number][] = [
  [0, 9.8], [133, 9.8], [136, 9.8], [277, 9.8], [280, 10.8], [484, 10.8], [487, 10.8], [577, 10.8],
  [580, 8.8], [783, 8.8], [786, 8.8], [1327, 8.8], [1330, 5.2], [1444, 5.2], [1447, 10.8], [1562, 10.8],
  [1565, 10.8], [1926, 10.8], [1929, 9.8], [2050, 9.8],
];
export const tommyAt = (f: number): CharState => ({
  x: lerpKeys(TOMMY_X, f), y: 0, z: lerpKeys(TOMMY_Z, f), mode: "stand",
});
// RIVAL JOCKEY (red silks, green cap): rides lane 1 in S6/S8-S12; on foot in
// S14 at (25.5,5.0); in S5 he is mounted on the standing rival horse.
export const rivalAt = (f: number): CharState => {
  const h = horseAt(f, 1);
  if (h) return { x: h.x, y: 0.95, z: h.z, mode: "sit" };
  if (f >= 487 && f < 580) return { x: -4.2, y: 0.95, z: 6.4, mode: "sit" }; // S5 mounted, head-turn insert
  if (f >= 1330 && f < 1447) return { x: 25.5, y: 0, z: 4.0, mode: "stand" }; // S13 on foot at the finish, beside Raka (dismounted at the S12/S13 cut)
  if (f >= 1447 && f < 1565) return { x: 26.2, y: 0, z: 9.2, mode: "stand" }; // S14 on foot, south of the rail with the crowd (right arc end, clear of Raka's sightline)
  return { x: 0, y: 0, z: 0, mode: "stand" };
};
// BACKGROUND JOCKEYS (lanes 2-3): ride in S6/S8-S12; on foot in S14.
export const bgJockeyAt = (f: number, lane: number): CharState => {
  const h = horseAt(f, lane);
  if (h) return { x: h.x, y: 0.95, z: h.z, mode: "sit" };
  if (f >= 1330 && f < 1447) {
    const P: [number, number][] = [[26.5, 5.5], [21.0, 4.5]];
    return { x: P[lane - 2][0], y: 0, z: P[lane - 2][1], mode: "stand" };
  }
  if (f >= 1447 && f < 1565) {
    const P: [number, number][] = [[27.2, 8.8], [21.4, 9.6]];
    return { x: P[lane - 2][0], y: 0, z: P[lane - 2][1], mode: "stand" };
  }
  return { x: 0, y: 0, z: 0, mode: "stand" };
};
// S14 JOCKEY CROWD (6+ around Raka, all 2.98D, varied silks): fixed spots
// SOUTH of the rail (z 8.5-9.6) in an arc BEHIND Raka + Tommy (who stand in
// the FRONT row at z 10.8) — v2's crowd stood BETWEEN the camera and the
// heroes and hid them. No crowd member sits on the sightline to a hero.
export const CROWD_JOCKEYS: [number, number][] = [
  [21.0, 8.8], [22.0, 9.6], [26.2, 8.6], [27.0, 9.4], [23.2, 8.5], [25.2, 8.5],
];
export const rakaVisible = (f: number): boolean =>
  (f >= 0 && f < 1565) || (f >= 1929 && f < 2050);
export const tommyVisible = (f: number): boolean =>
  (f >= 136 && f < 580) || (f >= 687 && f < 786) || (f >= 1330 && f < 1565) || (f >= 1929 && f < 2050);
export const rivalVisible = (f: number): boolean =>
  (f >= 487 && f < 684) || (f >= 786 && f < 1565);
export const bgJockeyVisible = (f: number): boolean =>
  (f >= 580 && f < 684) || (f >= 786 && f < 1565);
export const jockeyCrowdVisible = (f: number): boolean => f >= 1447 && f < 1565;
export const ridingNow = (f: number): boolean => horseAt(f, 0) !== null;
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
export const SIGN_X = 0; // compat: build.ts sign builder (Pattimura street sign, never built in this video — visible=false)
export const ANVIL_X = -1.2; export const ANVIL_Z = -0.8;
export const bartyFallen = (_f: number): boolean => false;
export const emperorAt = (_f: number): CharState => ({ x: 0, y: 0, z: -9.3, mode: "sit" });
export const emperorVisible = (_f: number): boolean => false;
export const historianAt = (_f: number): CharState => ({ x: 5.7, y: 0, z: -0.6, mode: "stand" });
export const historianVisible = (_f: number): boolean => false;
export const messengerAt = (f: number): CharState => rakaAt(f);
export const messengerVisible = (_f: number): boolean => false;
export const messengerRiding = (_f: number): boolean => false;
// GRANDSTAND CROWD (2.98D, 1890s dress): 5 tiers x 10 = 50 spectators,
// 5 m apart so a 9:16 wide shot still frames 15+ of them (v1: 6 per tier
// over 50 m — a wide shot only ever showed ~3).
// Tiers rise north (z -17.5 -> -25.5), y = 0.6 + tier*0.8. x spread -22.5..22.5.
export const CROWD_N = 50;
export const crowdAt_pos = (i: number): [number, number, number] => {
  const tier = Math.floor(i / 10), k = i % 10;
  const x = -22.5 + k * 5 + (tier % 2 ? 1.2 : 0);
  const z = -17.5 - tier * 2;
  const y = 0.8 + tier * 0.8; // soles ON the tier top (tier i top = 0.8*(i+1))
  return [x, z, y];
};
/** crowd member (i<50) is a grandstand spectator. */
export const crowdPirate = (i: number): boolean => i < 30;
export const crowdSide = (i: number): boolean => i % 2 === 0;
export const crowdCard = (i: number): string => (i % 3 === 0 ? "LOAD" : i % 3 === 1 ? "DUCK" : "CHEER");

// ---------------- shots ----------------
export type Light = "day" | "golden" | "night" | "silver";
export type Crowd = "hook" | "paddock" | "debate1" | "debate1b" | "reins" | "stride" | "debate2" | "start" | "tracking" | "mirror" | "shout" | "finish" | "debate3" | "crowd" | "mechanism" | "analogy" | "indy" | "finale";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number; sunAz?: number; sunEl?: number };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 136, light: "day", crowd: "hook", tau: (t) => t },
  { id: 2, a: 136, b: 280, light: "day", crowd: "paddock", tau: (t) => t },
  { id: 3, a: 280, b: 387, light: "day", crowd: "debate1", tau: (t) => t },
  { id: 4, a: 387, b: 487, light: "day", crowd: "debate1b", tau: (t) => t },
  { id: 5, a: 487, b: 580, light: "day", crowd: "reins", tau: (t) => t },
  { id: 6, a: 580, b: 687, light: "day", crowd: "stride", tau: (t) => t },
  { id: 7, a: 687, b: 786, light: "day", crowd: "debate2", tau: (t) => t },
  { id: 8, a: 786, b: 893, light: "day", crowd: "start", tau: (t) => t },
  { id: 9, a: 893, b: 1001, light: "day", crowd: "tracking", tau: (t) => t },
  { id: 10, a: 1001, b: 1128, light: "day", crowd: "mirror", tau: (t) => t },
  { id: 11, a: 1128, b: 1205, light: "day", crowd: "shout", tau: (t) => t },
  { id: 12, a: 1205, b: 1330, light: "day", crowd: "finish", tau: (t) => t },
  { id: 13, a: 1330, b: 1447, light: "day", crowd: "debate3", tau: (t) => t },
  { id: 14, a: 1447, b: 1565, light: "day", crowd: "crowd", tau: (t) => t },
  { id: 15, a: 1565, b: 1721, light: "day", crowd: "mechanism", tau: (t) => t },
  { id: 16, a: 1721, b: 1809, light: "day", crowd: "analogy", tau: (t) => t },
  { id: 17, a: 1809, b: 1929, light: "golden", crowd: "indy", tau: (t) => t },
  { id: 18, a: 1929, b: TOTAL, light: "golden", crowd: "finale", tau: (t) => t, sunAz: 8, sunEl: 8 }, // sun LOW on the horizon, ~8 deg off the camera axis: INSIDE the 9:16 frame (v2: az -15 was outside the narrow horizontal half-angle ~13 deg, so no sun was visible)
];
/** HARD CUT semua kecuali 1 dissolve di bawah (day -> golden S16->S17).
 *  XFADE lama (kosong) dipertahankan sebagai kompat impor. */
export const XFADE: Record<number, number> = {};

export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
/** light is per-FRAME (changes only on cuts): "day" S1-S16, "golden" S17-S18. */
export const lightAt = (f: number): Light => (f >= 1809 ? "golden" : "day");
/** DISSOLVE day->golden (S16 -> S17, cut f1809, 30 f post-cut): siang ke
 *  golden hour tanpa lompatan mentah (aturan luminance: tidak ada lonjakan
 *  >40 antar detik). Layer BAWAH = shot baru (alpha 1, dibekukan di frame cut
 *  selama f<cut, lalu hidup), layer ATAS = shot lama (alpha 1->0, hidup
 *  sampai cut lalu dibekukan di cut-1). */
export type LayerDef = { id: number; alpha: number; frame: number };
export const DISSOLVES: { cut: number; from: number; to: number; dur: number; start: number }[] = [
  { cut: 1809, from: 16, to: 17, dur: 30, start: 1809 }, // S16 analogy -> S17 golden Indy (post-cut)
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
/** DAWN BLEND: selama dissolve siang->golden (f1809-1839) kedua layer HARUS
 *  memakai tone yang sama — campuran day->golden, LINEAR dari frame GLOBAL. */
export const dawnBlendAt = (f: number): number => {
  if (f < 1809 || f >= 1839) return 0;
  return (f - 1809) / 30;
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
  { id: 1, angle: "low", move: "lowAngle", note: "hook — RAKA BIG (60-70%+) + mirror glasses glinting, horse head behind his shoulder, grandstand + dust behind" },
  { id: 2, angle: "medium 3/4", move: "pushIn3d (az -18, dist 4.2->3.6, fov 46)", note: "paddock — RAKA holds the mirror glasses up to camera (hero prop readable), TOMMY behind, track + grandstand behind" },
  { id: 3, angle: "medium two-shot", move: "pushIn3d (az -20)", note: "debate 1 — RAKA dialog (lip-sync) points back over his shoulder without turning, TOMMY arms crossed" },
  { id: 4, angle: "medium", move: "pushIn3d (az 18)", note: "debate 1b — TOMMY dialog (lip-sync) points at Raka's mirror glasses, shakes his head; Raka bows briefly" },
  { id: 5, angle: "macro hands", move: "pushIn3d + whip (az -30)", note: "hands + reins CU — Raka's steady hands on the reins (fingers closed), whip to the rival glancing back + tugging his reins" },
  { id: 6, angle: "side-tracking", move: "trackingSide (speed = horse speed)", note: "rival stride breaks — chestnut stumbles, head up, veers wide; Raka steady ahead" },
  { id: 7, angle: "medium", move: "pushIn3d (az -12)", note: "debate 2 — TOMMY dialog (lip-sync) trackside, laughing + dismissive wave, grandstand full behind" },
  { id: 8, angle: "wide crane", move: "pushIn3d (az +15, elev 18)", note: "start — 4 gate stalls fly open, 4 horses burst out toward the right + small dust, grandstand full behind" },
  { id: 9, angle: "side-tracking", move: "trackingSide (follows Raka's horse)", note: "mid-track — rival glances back, his horse swerves a full step wide (dust); Raka straight ahead" },
  { id: 10, angle: "front 3/4 tracking", move: "pushIn3d (az +38, dist 6.5->5.5)", note: "Raka front 3/4 tracking — eyes forward; MIRROR GLINT: rival horse visible IN his right mirror, not by turning" },
  { id: 11, angle: "close-up", move: "pushIn3d (az +32, dist 4.5->3.8)", note: "shout — RAKA dialog (lip-sync) 'Now! Go now!', whip raised, horse at full gallop + dust" },
  { id: 12, angle: "wide finish", move: "tracking + whip to finish post", note: "photo-finish — blue-white post; Raka wins by a nose (his horse's head ahead), grandstand leaps up" },
  { id: 13, angle: "medium two-shot", move: "pushIn3d (az -25)", note: "debate 3 — TOMMY dialog (lip-sync) doubt turns to wonder, Raka smiles holding the mirror glasses" },
  { id: 14, angle: "wide pull-back", move: "pushIn3d (dist 7.5->8.5)", note: "luckily/unlucky — 6+ jockeys (2.98D) crowd Raka, hands reaching for the glasses; Tommy shrugs beside him" },
  { id: 15, angle: "macro orbit", move: "orbit3d (r 2.2, arc 40)", note: "mechanism — BIG mirror glasses on the paddock table; mirrors FOLD over the lenses, then open again (action must be seen)" },
  { id: 16, angle: "macro", move: "pushIn3d (az -60, dist 1.6->1.2)", note: "analogy — old car side mirror reflecting the road + a horse behind; 1911 car fragment + dusty road behind" },
  { id: 17, angle: "crane wide golden", move: "craneUp (h 2->6, dist 12)", note: "Indy 1911 golden — yellow Marmon Wasp (small mirror on the bonnet) crosses the finish amid crowd + grandstand, golden hour" },
  { id: 18, angle: "slow push-in (REST)", move: "pushIn3d then STATIC f1990-2050", note: "callback — Raka from BEHIND (full back, head not turned) gazing at the track + golden sunset; Tommy beside; CTA VOICE; ONE TRUE REST >=1 s before CTA" },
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
// tracking target fn: (t seconds since move start) -> horse position.
// t maps back to absolute frame via the shot's start frame.
const trackFn = (f0: number, lane: number) => (t: number): [number, number, number] => {
  const h = horseAt(Math.round(f0 + t * FPS), lane);
  return h ? [h.x, 0, h.z] : [0, 0, LANE_Z[lane]];
};
// S1 hook — LOW ANGLE CU on RAKA (0,10.2), dist 2.2 m, fov 48: visible height
// ~2.05 m at the subject, RAKA (2.16 m) fills ~65-70% of frame height; his
// horse's head behind his shoulder, grandstand + dust behind.
// Camera LEVEL (height 1.15 = lookY 1.15, not a low 0.7 m worm's view) and
// Raka 3 m south of the rail: the rail now falls at his waist, never his
// neck (stills v1: low camera + Raka 1.3 m from the rail put it across his neck).
const S1 = toCamFn(lowAngle([0, 0, 10.2], 2.2, 1.15, { azDeg: 10, lookY: 1.15, fov: 48, creep: 0.08 }), 0, 136);
// S2 — MEDIUM 3/4 from the south-west (az -18, dist 5.0->4.4, fov 48): RAKA
// at the paddock table holds the mirror glasses up; TOMMY behind him (north
// of the table); track + grandstand in the background. Target = midpoint
// Raka/Tommy so BOTH stay in frame (stills v1: Tommy was cut at the edge).
const S2 = toCamFn(pushIn3d([8.0, 0, 10.3], 5.0, 4.4, 4.8, { azDeg: -18, elevDeg: 6, lookY: 1.1, fov: 48 }), 136, 144);
// S3 — MEDIUM TWO-SHOT (az -20): RAKA dialog (lip-sync) points back over his
// shoulder without turning; TOMMY arms crossed, sceptical.
const S3 = toCamFn(pushIn3d([6, 0, 10.5], 4.6, 4.2, 3.2, { azDeg: -20, elevDeg: 5, lookY: 1.2, fov: 46 }), 280, 107);
// S4 — MEDIUM on TOMMY (az 18, the mirror of S3): TOMMY dialog (lip-sync)
// points at Raka's mirror glasses, shakes his head; RAKA bows briefly.
const S4 = toCamFn(pushIn3d([5.2, 0, 10.8], 3.8, 3.4, 2.9, { azDeg: 18, elevDeg: 5, lookY: 1.2, fov: 46 }), 387, 100);
// S5 — HANDS + REINS macro, two beats: Raka's steady hands on the reins
// (f487-530), whip to the rival glancing back + tugging his reins (f530-560),
// whip back to Raka's hands (f560-580).
const S5a = toCamFn(pushIn3d([0.9, 0, 7.7], 2.6, 2.4, 2.2, { azDeg: -30, elevDeg: 8, lookY: 1.1, fov: 44 }), 487, 43);
const S5b = toCamFn(pushIn3d([-4.2, 0, 6.4], 3.0, 2.8, 2.2, { azDeg: -25, elevDeg: 8, lookY: 1.3, fov: 44 }), 530, 30);
// S6 — TELEPHOTO SIDE TRACKING (sideDist 20, eye 7.5, fov 28): follows the
// horses at their own speed (target fn = Raka's horse); the rival breaks
// stride and veers wide mid-shot. HIGH eye (7.5 m, not 4.5): from 4.5 m the
// NORTH rail behind the horses lined up exactly with their necks (stills
// v1); from 7.5 m + Raka on the southmost lane the rail clears above the
// horses' ears. TELEPHOTO (not 8 m): at 8 m the rival in lane 1 was 1.5x
// bigger than Raka and filled the lens (stills v1/v2 S9); at 20 m all four
// horses read the same size, all in focus.
const S6 = toCamFn(trackingSide(trackFn(580, 0), 3.46, 104 / FPS, { dir: "x", sideDist: 20, side: "right", eyeH: 7.5, lookY: 1.5, fov: 28 }), 580, 107);
// S7 — MEDIUM on TOMMY trackside (az -12): TOMMY dialog (lip-sync) laughs +
// waves dismissively; the full grandstand stands behind him across the track.
const S7 = toCamFn(pushIn3d([0, 0, 8.8], 4.2, 3.8, 3.0, { azDeg: -12, elevDeg: 5, lookY: 1.2, fov: 46 }), 687, 99);
// S8 — WIDE START from the SOUTH-EAST, low (az 10, elev 8, dist 13->11.5,
// fov 52): the 4 gate stalls fly open, 4 horses burst out toward the right
// + dust at the doors; the GRANDSTAND stands behind them across the track.
// Camera CLOSE (13 m, not 22) so the horses are BIG in frame (stills v1:
// horses tiny, gate 3 black boxes at the edge). The gate front is ~13 deg
// off-axis at fov 52 — inside the frame.
const S8 = toCamFn(pushIn3d([-43, 0, 1.5], 13, 11.5, 5.0, { azDeg: 10, elevDeg: 8, lookY: 1.3, fov: 52 }), 786, 107);
// S9 — TELEPHOTO SIDE TRACKING mid-track: camera keeps pace with Raka's
// horse (target fn); the rival glances back (f940-970) and his horse swerves
// wide. TELEPHOTO (sideDist 20, eye 7.5, fov 28): the near lanes stay
// proportional instead of filling the lens (stills v1/v2); the high eye
// keeps the north rail above the horses' ears (see S6 note).
const S9 = toCamFn(trackingSide(trackFn(893, 0), 6.3, 108 / FPS, { dir: "x", sideDist: 20, side: "right", eyeH: 7.5, lookY: 1.5, fov: 28 }), 893, 108);
// S10 — FRONT 3/4 TRACKING push-in on RAKA's horse (target fn, az +34,
// dist 8.5->7.5, fov 46, lookY 1.7): the horses run TOWARD the camera, so
// Raka's face + the mirror glint face the lens; eyes forward, mirror glint
// — the rival is visible IN his right mirror (world.ts reflection), not by
// turning. FARTHER than v1 (6.5 m): at 6.5 m the horse's head was cut at
// the frame edge (stills v1); at 8 m the whole head + neck fit.
const S10 = toCamFn(pushIn3d(trackFn(1001, 0), 8.5, 7.5, 4.13, { azDeg: 34, elevDeg: 10, lookY: 1.7, fov: 46 }), 1001, 127);
// S11 — FRONT 3/4 CLOSE-UP on RAKA (target fn, az +32, dist 5.2->4.4,
// fov 46): RAKA dialog (lip-sync) "Now! Go now!", whip raised, horse at
// full gallop toward the camera.
const S11 = toCamFn(pushIn3d(trackFn(1128, 0), 5.2, 4.4, 2.47, { azDeg: 32, elevDeg: 8, lookY: 1.8, fov: 46 }), 1128, 77);
// S12 — FINISH: tracking with the horses to the line (f1205-1235), then whip
// to the finish post (f1235-1245) and hold on the post + both horses' heads +
// the leaping grandstand.
const S12a = toCamFn(trackingSide(trackFn(1205, 0), 5.0, 30 / FPS, { dir: "x", sideDist: 20, side: "right", eyeH: 7.5, lookY: 1.5, fov: 28 }), 1205, 30);
const S12b = toCamFn(pushIn3d([21, 0, 2.5], 14, 13, 3.0, { azDeg: -25, elevDeg: 20, lookY: 1.5, fov: 50 }), 1235, 95); // SOUTH of the post, looking north: post + both horses' heads + the grandstand + crowd behind (v2: dist 12 cut Raka's horse at the bottom-right corner — he leads past the post and sits close to the lens)
// S13 — MEDIUM TWO-SHOT (az -25): TOMMY dialog (lip-sync) doubt turns to
// wonder; RAKA smiles, holding the mirror glasses; horses standing behind.
const S13 = toCamFn(pushIn3d([23, 0, 4.8], 4.6, 4.2, 3.0, { azDeg: -25, elevDeg: 5, lookY: 1.2, fov: 46 }), 1330, 117);
// S14 — PULL-BACK (dist 9->10, fov 52): Raka FRONT-CENTRE (z 10.8) holding
// the glasses up, Tommy beside him in the front row; 6+ jockeys arc BEHIND
// them (z 8.5-9.6) + the four horses waiting further back. The rail is
// BEHIND the crowd now — it can never cross a face.
const S14 = toCamFn(pushIn3d([23.5, 0, 10.0], 9.0, 10.0, 3.5, { azDeg: -12, elevDeg: 6, lookY: 1.15, fov: 52 }), 1447, 118);
// S15 — MACRO ORBIT around the paddock table (r 2.2, height 1.6, arc 40 deg,
// startAz -10): the BIG mirror glasses in the middle of the frame; the
// mirrors FOLD over the lenses, then open again (foldAt). Front-ish orbit
// (az -10..30): both lenses stay side by side — at az 64 the lenses
// overlapped and the pair stopped reading (stills v3).
const S15 = toCamFn(orbit3d([8, 0, 10.5], 2.2, 1.6, 40, 156 / FPS, { startAzDeg: -10, lookY: 0.95, fov: 44 }), 1565, 156);
// S16 — MACRO push-in on the old car's side mirror (target = the mirror at
// (2.6,1.35,2.55), dist 1.6->1.2, fov 44): the painted reflection shows the
// road + a horse behind; 1911 car fragment + dusty road behind.
const S16 = toCamFn(pushIn3d([2.6, 0, 2.55], 1.6, 1.2, 2.0, { azDeg: -60, elevDeg: 10, lookY: 1.35, fov: 44 }), 1721, 88);
// S17 — CRANE-UP wide golden (h 2->6, dist 12, az -55, fov 52): the yellow
// Marmon Wasp crosses the finish amid the crowd + grandstand, golden hour.
const S17 = toCamFn(craneUp([4, 0, 1.5], 2.0, 6.0, 120 / FPS, { dist: 12, azDeg: -55, lookY: 1.2, fov: 52 }), 1809, 120);
// S18 — FINALE: slow push-in from the south (az 15, dist 6.5->6.0, fov 46)
// to RAKA from BEHIND (full back, head not turned) + TOMMY beside him,
// gazing at the track + golden sunset; then ONE TRUE REST: the camera is
// STATIC f1990-2050 (dist 6.0 = dist 6.0, no creep, no float) before the CTA.
// Dist 6.0 (not 3.6): the two 1.23 m-wide cards 1.4 m apart need 5+ m of
// frame — at 3.6 m both were cut at the edges (stills v3).
const S18a = toCamFn(pushIn3d([1.3, 0, 9.6], 6.5, 6.0, 4.0, { azDeg: 15, elevDeg: 4, lookY: 1.3, fov: 46 }), 1929, 61);
const S18b = toCamFn(pushIn3d([1.3, 0, 9.6], 6.0, 6.0, 4.0, { azDeg: 15, elevDeg: 4, lookY: 1.3, fov: 46 }), 1990, 60);

const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: S1 }],
  2: [{ f: 136, s: S2 }],
  3: [{ f: 280, s: S3 }],
  4: [{ f: 387, s: S4 }],
  5: [{ f: 487, s: S5a }, { f: 530, dur: 10, s: S5b }, { f: 560, dur: 10, s: S5a }],
  6: [{ f: 580, s: S6 }],
  7: [{ f: 687, s: S7 }],
  8: [{ f: 786, s: S8 }],
  9: [{ f: 893, s: S9 }],
  10: [{ f: 1001, s: S10 }],
  11: [{ f: 1128, s: S11 }],
  12: [{ f: 1205, s: S12a }, { f: 1235, dur: 10, s: S12b }],
  13: [{ f: 1330, s: S13 }],
  14: [{ f: 1447, s: S14 }],
  15: [{ f: 1565, s: S15 }],
  16: [{ f: 1721, s: S16 }],
  17: [{ f: 1809, s: S17 }],
  18: [{ f: 1929, s: S18a }, { f: 1990, s: S18b }],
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
