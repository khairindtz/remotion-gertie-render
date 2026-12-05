// Timeline of the Cut Nyak Dien short — "Her Husband Fell. Her Eyes Were Almost
// Blind. And the Dutch Still Feared Her." (Video 79, v2 English, True Toon Tales).
// Vertical 9:16, 720x1280, 30 fps, 2218 frames (73.92 s voice Miles EN speed 155 +
// Aria dialogue, words.json: ~/cartoon-shorts-10/cut-nyak-dien/voice-en/words.json,
// 324 heard words; sentence boundaries aligned via difflib — see
// voice-en/align-sentences-en.py). v2: rumput bilah 3D, pohon berlapis, benteng
// berdetail, hook low-angle, karakter 60-70% frame (perintah Kondo 5 Des 2026).
// Render upgrade WAJIB: ACES + shadow 4096 + PMREM + GTAO/N8AO + MSAA 4.
// Shots timed to the voice words; camera grammar from the bridge short: continuous
// slow push-ins (creeping holds), smootherstep glides 24-32 f, big reframes are cuts,
// NO camera shake anywhere (skill TANPA GLITCH/TANPA GETAR), no hand-held float,
// no whip-pans. Every visual reaction lands 0-3 frames before its word.
//
// WORLD LAYOUT (metres, y=0 ground, action along +x) — reused from Teuku Umar 65:
// - Meulaboh village: x -130..-40, stilt houses (rumah panggung), palms, jungle.
// - Dutch fort (benteng/pos Belanda): x -30..45, white stone walls, gate at x=-28,
//   governor office at (12,-18), barracks (25,-25), arsenal (24..34, 10..18) with
//   supply crates OUTSIDE it at (26.5, 7), flag pole at (0,-16), cannons by the gate.
// - Guerrilla jungle + outpost: x 55..120, palisade at x=70, huts, dense trees.
// - Modern street sign "JALAN CUT NYAK DIEN" at (-70,6) for the S8 callback.
// Cut Nyak Dien walks (march mode, never in place when the script says she moves);
// Dutch soldiers march in column; the ambush is staged — Umar falls on cue.
// Karakter TETAP stickman (Bimo dkk. — perintah Kondo 3 Des 2026).
// KOREKSI FAKTA (vs brief tugas): dia memimpin sendiri ~6 tahun setelah Umar gugur
// (1899-1905), bukan 25 tahun; total perjuangan ~32 tahun (1870-an-1905).
//
// RIG CHECK (every script action: BISA, or "Stage it as"):
// - "Suaminya gugur. Matanya hampir buta. Belanda masih takut padanya." -> Nyak
//   raises her rencong, Dutch soldiers closing in behind her — BISA (rencong = prop
//   in hand, crowd). Low angle hook, face BIG.
// - "Perang Aceh 26 tahun, Belanda punya tentara/meriam/kapal" -> Dutch column
//   marching + cannons by the fort gate — BISA (RIFLEMAN outfits + cannon props).
// - "lahir 1848, suami pertama gugur 1878, bersumpah" -> young Nyak in the village,
//   stern oath (pointing) — BISA (point + stern expr).
// - "menikah dengan Teuku Umar, memimpin gerilya 20 tahun" -> Nyak + Umar planning
//   together in the village, fighters beside them — BISA.
// - "Umar gugur 11 Feb 1899, putrinya menangis, kutipan syahid" -> Umar falls
//   (mode fall) in the jungle ambush as Dutch rifles fire; Gambang bows her head;
//   Nyak points sternly while the quote plays — BISA (fall + point; the SLAP in
//   the history books is NOT shown: rig cannot do contact, staged as stern point).
// - "mengambil alih komando, masuk hutan, serang pos, putus komunikasi, menghilang"
//   -> Nyak marches into the jungle (side tracking), fighters ambush the outpost,
//   Dutch confused — BISA (march + fall + laugh/shock).
// - "Untungnya 6 tahun tak tertangkap / Sayangnya makin rabun" -> Nyak ALONE at
//   dawn in the jungle clearing, mist, serious face — BISA (close-up + fog).
// - "petak umpet di hutan, hanya dia yang tahu jalan setapaknya" -> wide jungle,
//   Nyak + fighters vanishing between trees, Dutch column lost — BISA.
// - "Pang Laot melapor, pengepungan Beutong Leupung, melawan dengan rencong" ->
//   Dutch column through the gate, then the siege: Nyak surrounded, raising her
//   rencong; Pang Laot stands with the Dutch, sad — BISA.
// - "'Jangan kau sentuh kulitku, kafir!'" -> Nyak shouts (shock/angry expr), Dutch
//   officer recoils — BISA (expr swap + point).
// - "dibuang ke Sumedang, mengajar agama, wafat 1908" -> Nyak among village houses
//   (Sumedang), teaching gesture (wave) — BISA.
// - "Pahlawan Nasional 1964, namanya hidup di jalan-jalan" -> modern street sign
//   "JALAN CUT NYAK DIEN" + crowd waving — BISA (readable sign prop).
//
// TABEL KONTINUITAS (every change happens ON SCREEN in the named setup):
// - Nyak Dien: raising the rencong in the jungle (S1) -> in the village (S2) ->
//   young, with Umar, planning the guerrilla (S3) -> at the ambush, pointing
//   sternly as Gambang weeps (S4) -> marching into the jungle (S5) -> alone at
//   dawn, serious (S6) -> surrounded at the siege, rencong raised (S7) -> teaching
//   in Sumedang (S7c) -> proud by the street sign (S8).
// - Teuku Umar: with Nyak in the village (S3) -> fallen in the ambush (S4).
// - The Dutch: closing in on Nyak (S1) -> column + cannons (S2) -> the column
//   marching through the gate (S7a) -> surrounding Nyak (S7b).
// - Pang Laot: stands with the Dutch at the siege, sad (S7b).
// - sky: day (S1-S5, S7) -> golden dawn (S6) -> day (S7) -> golden dusk (S8).
export const FPS = 30;
export const TOTAL = 2218; // 73.92 s voice (73.92 s); end card overlays the last 5 s
export const D0 = 0; // ground (m)
export const GATE_X = -28; // fort gate
export const ARSENAL_X = 28; // supply crates / arsenal
export const OUTPOST_X = 70; // guerrilla outpost palisade
export const SIGN_X = -70; // "JALAN CUT NYAK DIEN" street sign
export const ENDCARD_START = 2068; // last 5 s: Subscribe + Like + Share (visual only)
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;

// ---------------- story beats (frames at 30 fps, from voice-en/words.json) ----------------
export const HOOK_END = 118;     // "feared." 3.92 s — hook punch word
export const YEAR = 118;         // "In" 3.92 s — start of the setting
export const WAR26 = 171;        // "26" 5.70 s — the war ran twenty-six years
export const CANNON = 199;       // "The" 6.64 s — Dutch troops, cannon, warship
export const FOREST = 259;       // "The" 8.62 s — the fighters have the forest
export const BORN = 327;         // "Cut" 10.91 s — born 1848 in Lampadang
export const HUSBAND1 = 389;     // "Her" 12.96 s — her first husband fell in 1878
export const OATH = 430;         // "She" 14.32 s — she swears the war goes on
export const MARRY = 474;        // "Then" 15.80 s — she marries Teuku Umar
export const LEAD20 = 550;       // "Together" 18.32 s — 20 years leading the guerrilla
export const UMAR_FALLS = 608;   // "Then," 20.28 s — 11 Feb 1899, Umar falls
export const DAUGHTER = 709;     // "Her" 23.64 s — her daughter weeps
export const QUOTE = 729;        // "Cut" 24.30 s — "we do not weep for a martyr" (Aria f787-865)
export const COMMAND = 867;      // "And" 28.90 s — she takes command
export const ATTACK = 895;       // "With" 29.84 s — attacking the Dutch post
export const VANISH = 1024;      // "Then" 34.14 s — then she vanishes
export const LUCKILY = 1043;     // "Luckily," 34.78 s — six years, never caught
export const UNLUCKILY = 1120;   // "Unluckily," 37.34 s — her sight fading (record scratch 0.4 s before, f 1108)
export const ANALOGY = 1195;     // "Imagine" 39.82 s — hide-and-seek in the forest
export const THOUSAND = 1290;    // "The" 43.00 s — a thousand Dutch soldiers
export const PANG = 1352;        // "In" 45.06 s — 1905, Pang Laot reports her
export const SIEGE = 1495;       // "The" 49.84 s — the Dutch surround her
export const RENCONG = 1592;     // "Rengong" 53.08 s — caught, still fighting with her rencong
export const OFFICER = 1605;     // "An" 53.51 s — an officer tried to hold her
export const JANGAN = 1661;      // "Don't" 55.36 s — "Don't touch my skin, infidel!" (Aria f1661-1696)
export const SHOUT_END = 1696;   // "infidel." ends 56.52 s — end of the shout, cut to Sumedang
export const S7C_CUT = 1708;      // REACTION HOLD (Stickman Kit §7: hold the reaction 6-12f after a punchline): the S7b->S7c cut waits 12f after the shout ends, so her defiant face lingers before the exile
export const SUMEDANG = 1730;    // "Sumadang," 57.66 s — exiled to Sumedang
export const TEACH = 1765;       // "There" 58.82 s — she teaches religion there
export const DIED = 1795;        // "She" 59.84 s — she dies 6 Nov 1908
export const HERO1964 = 1847;    // "On" 61.56 s — National Hero, 2 May 1964
export const STREETS = 1950;     // "Her" 65.00 s — her name lives on the streets
export const NEVER = 2035;       // "The" 67.82 s — she never stopped fighting
export const CTA = 2142;         // "Subscribe," 71.40 s — callback + CTA

// ---------------- beat boundaries (frames) ----------------
// Hook 0-118 | Setting 118-327 | Action 1 327-608 | Action 2 608-895 |
// Gerilya 895-1043 | Snap 1043-1195 | Consequence 1195-1847 | Callback 1847-2218 |
// End card overlay 2068-2218 (S8 in SCRIPT.md)

// ---------------- animated world state (0..1, no pop-in anywhere) ----------------
/** white flash at the TWIST (Stickman Kit §5.5/§14: 1 flash at the twist — 7 frames
 *  + shock + fast zoom): the luck turns at UNLUCKILY (f1120, the S6a->S6b cut into
 *  the eye macro) — the frame blinks white as "Unluckily" lands. */
export const FLASHES: number[] = [UNLUCKILY];
export const flashAt = (f: number): number => {
  for (const t0 of FLASHES) {
    const u = f - t0;
    if (u >= 0 && u < 7) return Math.sin((Math.PI * u) / 7);
  }
  return 0;
};
/** dawn mist: thin fog in S6 (the snap at dawn), fading out into S7 */
export const fogAt = (f: number): number => {
  if (f < LUCKILY) return 0;
  if (f < LUCKILY + 93) return 0.55 * smooth((f - LUCKILY) / 93);
  if (f < ANALOGY) return 0.55 * (1 - smooth((f - (LUCKILY + 93)) / (ANALOGY - (LUCKILY + 93))));
  return 0;
};
/** no rain in this video */
export const rainAt = (_f: number): number => 0;
/** muzzle-flash puffs when the Dutch fire in the S4 ambush (f 608-729): 3 volleys */
export const volleyAt = (f: number): number => {
  const vols = [619, 664, 709];
  for (const v of vols) {
    if (f >= v && f < v + 8) return 1 - (f - v) / 8;
  }
  return 0;
};

// ---------------- Cut Nyak Dien's position ----------------
const lerpKeys = (keys: [number, number][], f: number): number => {
  let x = keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [f0, x0] = keys[i - 1], [f1, x1] = keys[i];
    if (f >= f0 && f <= f1) return x0 + (x1 - x0) * smooth((f - f0) / Math.max(1, f1 - f0));
    x = x1;
  }
  return x;
};
// Nyak's x keys (hard cuts at shot boundaries hide the repositioning)
const NYAK_X: [number, number][] = [
  [0, 74], [118, 74], [119, -80], [327, -80], [328, -76], [608, -76], [609, 102], [895, 102],
  [896, 56], [1043, 66], [1044, 78], [1195, 78], [1196, 80], [1661, 80], [1662, -80], [1847, -80],
  [1848, -67], [2218, -67],
];
const NYAK_Z: [number, number][] = [
  [0, 2], [118, 2], [119, 4], [327, 4], [328, 2], [608, 2], [609, 4], [895, 4],
  [896, 0], [1043, 0], [1044, 0], [1195, 0], [1196, 2], [1661, 2], [1662, 4], [1847, 4],
  [1848, 8], [2218, 8],
];
export type NyakState = { x: number; y: number; z: number };
export const nyakAt = (f: number): NyakState => {
  const x = lerpKeys(NYAK_X, f), z = lerpKeys(NYAK_Z, f);
  return { x, y: 0, z };
};
/** Nyak's walk phase for march mode (S5 march into the jungle) */
export const nyakPhase = (f: number): number => {
  if (f >= 896 && f < 1043) return ((f - 896) / 30) * 0.55;
  return 0;
};

// ---------------- Teuku Umar's position (S3 village + S4 ambush only) ----------------
const UMAR_X: [number, number][] = [
  [327, -72], [608, -72], [609, 100], [895, 100],
];
const UMAR_Z: [number, number][] = [
  [327, 4], [608, 4], [609, 0], [895, 0],
];
export type UmarState = { x: number; y: number; z: number; fallen: boolean };
export const umarAt = (f: number): UmarState => {
  const x = lerpKeys(UMAR_X, f), z = lerpKeys(UMAR_Z, f);
  // he falls in the ambush at f 682 ("fell" lands ~f 682) and stays down until S5
  const fallen = f >= 682 && f < 895;
  return { x, y: 0, z, fallen };
};

// ---------------- shots ----------------
export type Light = "day" | "golden" | "night" | "silver";
export type Crowd = "hook" | "setting" | "action" | "fall" | "gerilya" | "snap" | "consequence" | "callback";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 118, light: "day", crowd: "hook", tau: (t) => t },          // hook: Nyak raises her rencong, Dutch closing in
  { id: 2, a: 118, b: 327, light: "day", crowd: "setting", tau: (t) => t },     // setting: Meulaboh village + the Dutch fort
  { id: 3, a: 327, b: 608, light: "day", crowd: "action", tau: (t) => t },      // action 1: oath, marriage to Umar, 20 years leading
  { id: 4, a: 608, b: 895, light: "night", crowd: "fall", tau: (t) => t },      // action 2: Umar falls, the quote, she takes command — BLUE NIGHT (Kondo 5 Des 03:09: palet kontras + lighting dramatis, biru malam untuk adegan perang); the volley muzzle flashes pop against the dark blue, the quote plays in moonlight
  { id: 5, a: 895, b: 1043, light: "day", crowd: "gerilya", tau: (t) => t },   // gerilya: marching into the jungle, ambush, vanish
  { id: 6, a: 1043, b: 1195, light: "golden", crowd: "snap", tau: (t) => t },   // snap: alone at dawn, the smile gone, sight fading
  { id: 7, a: 1195, b: 1847, light: "day", crowd: "consequence", tau: (t) => t }, // consequence: column, siege, rencong, Sumedang
  { id: 8, a: 1847, b: TOTAL, light: "golden", crowd: "callback", tau: (t) => t }, // callback + end card: the street sign, the name lives on
];
/** crossfades (frames) at place/time changes; longer (18 f) at the callback echo */
export const XFADE: Record<number, number> = { 2: 8, 3: 8, 4: 8, 5: 8, 6: 8, 7: 8, 8: 18 };

export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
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
const T = (f: number) => f / FPS;
const pushK = (f: number, f0: number, rate: number, punch = 0, n = 35) => {
  const x = Math.max(0, f - f0);
  let s = rate * x;
  if (punch > rate) for (let i = 0; i < Math.min(x, n); i++) s += (punch - rate) * Math.max(0, Math.min(1, (i + 0.5) / 8, (n - i - 0.5) / 8));
  return Math.exp(-s);
};
const dolly = (pos: V3, look: V3, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos: [look[0] + (pos[0] - look[0]) * k, look[1] + (pos[1] - look[1]) * k, look[2] + (pos[2] - look[2]) * k], look, ...rest });

// ---- framings (vertical 9:16: subjects centred, cameras close, characters 60-70% of frame height in medium/close-up) ----
// S1 hook — STOP SCROLL. S1a: Nyak's face BIG, rencong raised, Dutch soldiers
// closing in behind her (low angle, push-in 6-10%/s). S1b (cut f=98, v2): LOW
// ANGLE close-up from the south — camera 1.1 m looking UP at her raised rencong,
// Dutch closing in behind her. Both cameras EAST of the palisade (x=70): no ray
// ever crosses it (logs every 1.6 m would fail the pole check).
const S1a = (f: number) => dolly([74, 2.15, -1.65], [74, 1.5, 2], pushK(f, 0, 0.0012), { fov: 48 }); // HOOK 3 DETIK (Kondo 5 Des 02:32): 3.7 m from Nyak — she reads ~65% tall from frame 0 (was 4.5 m / ~50%); slow push-in to ~70% by f98, never cropped; still 2 m west of hut 1, east of the palisade
const S1b = (f: number) => dolly([74, 1.43, -1.5], [74, 2.0, 2], pushK(f, 98, 0.0012), { fov: 50 }); // v2: low angle, 3.5 m from Nyak (~65% tall, was 5.5 m / ~42%); ray stays south of hut 1 (z -10..-4) and west of the tower
// S2 setting: the village wide (S2a, boom RISE), then medium on the fort gate +
// the marching Dutch column and cannons (S2b glides in at 199f). S2b looks
// THROUGH the gate gap (z -2.2..2.2): the old camera at z=12 looked at the wall.
// S2b2 (cut f=260, v2): INSIDE the fort — the governor's office + its guards.
const S2a = (f: number) => dolly([-110, 9 + (f - 118) * 0.015, 30], [-60, 1.5, 0], pushK(f, 118, 0.0012), { fov: 52 }); // z=30: the old z=42 ray passed through the stilt house at (-88,24)
const S2b = (f: number) => dolly([-38, 2.8, 1], [-20, 1.5, 0], pushK(f, 199, 0.0015), { fov: 44 }); // v2: deeper into the courtyard (look x=-20, was -26), lower (2.8 m); z=1 (was 2): the glide ray clears the south gatepost by 1.2 m (was 0.86 m — clearance FAIL)
const S2b2 = (f: number) => dolly([20, 3, 6], [10, 1.8, -16], pushK(f, 260, -0.002, -0.002), { fov: 44 }); // v2: office front + guards (ray centre lands on the office wall at (10.9,1.9,-14)); clear of the tents (ray z -2.8 at x=16); PULL-OUT (Kit §5.2: vary moves) — starts close on the guards, pulls out to reveal the office
// S3 action 1: medium on young Nyak + Umar planning the guerrilla in the village
// (S3a); then the two of them with the fighters marching along the village path
// (S3b glides in at 421f). RITME CUT 2-3 DETIK (Kondo 5 Des 03:11): S3b splits at
// MARRY (474f, closer two-shot for the marriage) and LEAD20 (550f, wide march).
const S3a = (f: number) => dolly([-84, 2.8, 12], [-76, 1.5, 3], pushK(f, 327, 0.0015), { fov: 44 });
const S3b = (f: number) => dolly([-88, 3.0, 8], [-72, 1.6, 3], pushK(f, 421, 0.0015), { fov: 46 });
const S3b2 = (f: number) => dolly([-72, 2.0, 8], [-74, 1.5, 3], pushK(f, 474, 0.0015), { fov: 42 }); // closer two-shot: Nyak (-76,2) + Umar (-72,4), ~5.4 m, the marriage
const S3b3 = (f: number) => dolly([-92, 3.5, 14], [-74, 1.5, 3], pushK(f, 550, 0.0015), { fov: 48 }); // wide march: the column + villagers along the path, ~21 m
// S4 action 2 — the ambush in open jungle EAST of the outpost (clear of both huts).
// S4a: Umar falls as the Dutch fire (muzzle flashes). S4b (cut at QUOTE 729f):
// Nyak points sternly as Gambang bows her head, weeping.
// DUTCH ANGLE (Kondo 5 Des 03:09/03:11 — dutch = janggal): S4a rolls 0.09 rad
// (~5 deg) — the world tilts as the ambush breaks. S4b stays level (dialogue).
const S4a = (f: number) => dolly([95, 2.6, -8], [100, 1.4, 0], pushK(f, 608, 0.0015), { fov: 44, roll: 0.087 + 0.053 * glide((f - 608) / 121) }); // DUTCH -5 deg -> -8 deg over the ambush (Kit camera.ts: dutch lerp -5 to -8)
const S4b = (f: number) => dolly([98, 2.2, 0], [103, 1.5, 5], pushK(f, 729, 0.0006), { fov: 44 }); // QA stills v1: was 12.8 m from Nyak+Gambang (she read ~20% tall, wave unreadable) — now 7.1 m closing to 4.7 m, 33-50% tall; rate halved so the push-in never crops her; clear of the tower (5 m) and hut 2
// S5 gerilya — DEAD SIDE-ON tracking (Manjhi lesson: cos viewOf 0, no moonwalk):
// the camera moves WITH Nyak at the same x, 8 m south, looking due north at her
// walking line (z=0). March limited to x 56->66 so the camera never nears the
// palisade logs (x=70).
const S5a = (f: number) => { const u = nyakAt(f); return dolly([u.x, 2.2, 8], [u.x, 1.2, 0], pushK(f, 895, 0.0012), { fov: 44 }); };
// S6 snap: Nyak ALONE at dawn in the jungle clearing, mist, the smile gone —
// close-up, camera from the SE so the ray never crosses the palisade.
// S6b (cut at UNLUCKILY 1120f): MACRO / eye close-up — the camera creeps to
// 2.4 m, fov 30, her half-closed eye (lid 0.5) + brow fill the upper frame as
// the narration says her sight is fading. The twist gets its own shot.
const S6a = (f: number) => dolly([84, 2.4, 4], [78, 1.5, 0], pushK(f, 1043, 0.0018), { fov: 42 });
const S6b = (f: number) => dolly([79.8, 1.75, 1.6], [78, 1.5, 0], pushK(f, 1120, 0.002), { fov: 30 });
// S7 consequence: S7a the Dutch column marching through the fort gate (the
// consequence of Pang Laot's report) — v2: camera INSIDE the fort looking OUT
// through the gate, the column marching TOWARD the camera; S7b (cut at SIEGE
// 1495f): the siege — Nyak surrounded, rencong raised, Pang Laot standing sad
// with the Dutch; S7c (cut at SHOUT_END 1696f, after the shout so Nyak is visible
// while shouting): Sumedang — Nyak teaching among the houses.
const S7a = (f: number) => dolly([-6, 3, 6], [-26, 1.5, 0], pushK(f, 1195, 0.0012), { fov: 46 }); // v2: inside the fort, through the gate gap (ray z -0.8 at the wall plane); clear of the well (ray z 3.6 at x=-14)
const S7a2 = (f: number) => dolly([-11, 2.2, 6], [-15, 1.5, 3], pushK(f, 1290, 0.0015), { fov: 44 }); // cut at THOUSAND: medium two-shot — governor (-16,2) + Pang Laot (-14,4), ~5 m; the "thousand soldiers" irony lands on two men
const S7a3 = (f: number) => dolly([-11.5, 1.9, 5.5], [-14, 1.5, 4], pushK(f, 1352, 0.0015), { fov: 42 }); // cut at PANG: close-up on Pang Laot alone (~2.9 m), pained, head bowed — the report lands on his face
const S7bPov = (f: number) => dolly([80.5, 1.7, 1.6], [75, 1.4, 5], pushK(f, 1495, 0.001), { fov: 50 }); // POV GIMMICK (Kondo 5 Des 03:09): the siege from NYAK'S EYES — her position (80,2), looking at the closing ring (Pang Laot centre, governor + 2 Dutch flanking); Nyak herself is NOT staged during the POV (cast.ts skips her, else her card fills the lens); camera offset 0.5 m so clearance physical stays >= 0.5 m
const S7b = (f: number) => dolly([84, 2.4, -2], [80, 1.5, 2], pushK(f, 1495, 0.0015), { fov: 44, roll: 0.1 }); // v2: 4.5 m from Nyak (was 8.9 m) — she reads ~40% tall; clear of hut 2 (ray z<2) and hut 1 (ray z>-2); DUTCH ANGLE 0.1 rad (~5.7 deg, Kit -5..-8 deg) — the siege feels wrong/uneasy
const S7bClose = (f: number) => dolly([82, 2.0, 0], [80, 1.5, 2], pushK(f, 1605, 0.0015), { fov: 44 }); // cut at OFFICER: close on Nyak + the reaching governor (~2.9 m), the shout plays here
const S7c = (f: number) => dolly([-88, 3.0, 12], [-79, 1.5, 4], pushK(f, 1708, 0.0015), { fov: 44 });
const S7c2 = (f: number) => dolly([-84, 2.4, 9], [-80, 1.5, 4], pushK(f, 1765, 0.0015), { fov: 42 }); // cut at TEACH: closer on Nyak teaching (~6.5 m), students around her
// S8 callback: the street sign + the crowd waving (S8a); then Nyak standing
// proud by the sign as the crowd cheers (S8b, cut at NEVER 2035f).
// RITME: S8a splits at STREETS (1950f, closer on the sign), S8b at CTA (2142f, end-card push).
const S8a = (f: number) => dolly([-86, 3.5, 18], [-68, 1.8, 7], pushK(f, 1847, 0.0012), { fov: 50 });
const S8a2 = (f: number) => dolly([-78, 2.8, 13], [-68, 1.8, 7], pushK(f, 1950, -0.0015, -0.0015), { fov: 44 }); // PULL-OUT (Kit §5.2): starts tight on the sign, pulls out to reveal the street + crowd
const S8b = (f: number) => dolly([-74, 2.8, 11], [-63, 1.6, 2], pushK(f, 2035, 0.0015), { fov: 44 });
const S8b2 = (f: number) => dolly([-70, 1.1, 9], [-63, 1.9, 2], pushK(f, 2142, 0.0015), { fov: 42 }); // LOW ANGLE (Kit §5.3: low = powerful) — camera at 1.1 m looking UP at the National Hero for the end card; 4th dutch/low in the video (S1b low, S4a dutch, S7b dutch)

const CAMS: Record<number, Key[]> = {
  1: [
    { f: 0, s: S1a },
    { f: 98, cut: true, s: S1b }, // v2: S1a holds 0-98f (v1 cut at 60f to a 17.6 m wide)
  ],
  2: [
    { f: 118, s: S2a },
    { f: 199, dur: 30, s: S2b },
    { f: 260, cut: true, s: S2b2 }, // v2: inside the fort — office + guards
  ],
  3: [
    { f: 327, s: S3a },
    { f: 421, dur: 28, s: S3b },
    { f: 474, cut: true, s: S3b2 }, // MARRY: closer two-shot (the marriage)
    { f: 550, cut: true, s: S3b3 }, // LEAD20: wide march (leading the guerrilla)
  ],
  4: [
    { f: 608, s: S4a },
    { f: 729, cut: true, s: S4b },
  ],
  5: [
    { f: 895, s: S5a },
  ],
  6: [
    { f: 1043, s: S6a },
    { f: 1120, cut: true, s: S6b }, // UNLUCKILY (the twist): eye macro
  ],
  7: [
    { f: 1195, s: S7a },
    { f: 1290, cut: true, s: S7a2 }, // THOUSAND: governor + Pang Laot medium
    { f: 1352, cut: true, s: S7a3 }, // PANG: Pang Laot close-up
    { f: 1495, cut: true, s: S7bPov }, // SIEGE: POV — the siege from her eyes
    { f: 1560, cut: true, s: S7b }, // back to wide: rencong raised, surrounded
    { f: 1605, cut: true, s: S7bClose }, // OFFICER: close, the reach + the shout
    { f: 1708, cut: true, s: S7c }, // S7C_CUT (was 1696): 12f reaction hold after the shout
    { f: 1765, cut: true, s: S7c2 }, // TEACH: closer on Nyak teaching
  ],
  8: [
    { f: 1847, s: S8a },
    { f: 1950, cut: true, s: S8a2 }, // STREETS: closer on the sign
    { f: 2035, cut: true, s: S8b },
    { f: 2142, cut: true, s: S8b2 }, // CTA: end-card push
  ],
};

// impact kick: ONE deliberate camera kick (Stickman Kit §5.5 + skill "EFEK VISUAL +
// SFX"): Umar falls at f682 — the camera kicks for 7 frames (flip each frame,
// decay). The ONLY shake in the video; the micro-shake (±1.2 px) is separate
// and always on. The fall already has its thump SFX + the impact squash — the
// kick is the picture's punch on the same frame.
const KICKS: [number, number][] = [[682 / FPS, 1.5]];
export const kickAt = (t: number) => {
  let a = 0;
  for (const [t0, g] of KICKS) {
    const n = Math.floor((t - t0) * FPS + 1e-6);
    if (n >= 0 && n < 7) a += g * (n % 2 ? -1 : 1) * (1 - n / 7) ** 1.5;
  }
  return a;
};
export const camAt = (id: number, f: number): Cam => {
  const c = run(CAMS[id], f), a = kickAt(T(f));
  // GETARAN MIKRO (Stickman Kit §5.2, camera.ts — ported exactly): deterministic
  // noise so the camera feels handheld, never frozen. x ±1.8 px, y ±1.4 px, rot
  // ±0.08 deg on the kit's 1080 canvas — scaled to our 720 (x2/3) and converted
  // to metres at the look distance. Far below the "no shake" rule: ~6 mm at 5 m.
  const wob = (frame: number, seed = 0) =>
    Math.sin(frame * 0.131 + seed) * 0.6 +
    Math.sin(frame * 0.317 + seed * 2.1) * 0.3 +
    Math.sin(frame * 0.713 + seed * 3.7) * 0.1;
  const d: V3 = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]];
  const L = Math.hypot(...d), h = Math.hypot(d[0], d[2]) || 1;
  const mPerPx = (2 * L * Math.tan((c.fov * Math.PI) / 360)) / 1280;
  const rx = -d[2] / h, rz = d[0] / h; // camera-right unit vector (horizontal)
  const mx = wob(f, 11) * 1.2 * mPerPx, my = wob(f, 5) * 0.93 * mPerPx;
  const look: V3 = [c.look[0] + rx * mx, c.look[1] + my, c.look[2] + rz * mx];
  const roll = c.roll + wob(f, 9) * 0.0014; // ±0.08 deg
  if (!a) return { ...c, look, roll };
  const m = (3 / 640) * Math.tan((c.fov * Math.PI) / 360) * L * a;
  return { ...c, look: [look[0] - (d[2] / h) * m, look[1] + 0.6 * m, look[2] + (d[0] / h) * m], roll: roll + a * 0.004 };
};
export const keyEnd = (id: number, f: number) => {
  let e = 0;
  for (const k of CAMS[id]) if (f >= k.f) e = k.f + (k.cut ? 0 : k.dur ?? 24);
  return Math.max(f, e);
};

// ---------------- lens: EASY version has NO depth of field (all shots sharp) ----------------
export type Dof = { f: number; dur?: number; cInf: number; focus?: (f: number) => V3 };
export const DOF: Dof[] = [{ f: 0, cInf: 0 }];
export const dofAt = (_f: number) => ({ cInf: 0, focus: undefined as ((f: number) => V3) | undefined });
export const focusAt = (id: number, f: number): V3 => camAt(id, f).look;

export type Fg = { a: number; b: number; kit: string; pos: V3; s?: number; yaw?: number };
export const FOREGROUND: Fg[] = [];
