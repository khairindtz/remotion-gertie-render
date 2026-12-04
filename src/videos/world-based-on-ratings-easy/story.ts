// Timeline of the World Based On Ratings short — "A World Based On Ratings"
// (Video 78, Global, True Toon Tales; versi kita dari Ricks Clips "A World
// Based On Ratings #shorts #movie", https://www.youtube.com/watch?v=PY3K4ePzby0,
// 2026-02-01, durasi asli 1:35 — mengikuti aslinya SEDEKAT MUNGKIN per aturan
// Ricks Clips "HARUS MIRIP SEKALI": cerita dan beat SAMA, shot dan framing
// SAMA, pacing SAMA, hook detik 1 SAMA; yang beda hanya karakter stickman
// kita, dunia 3D kita, suara kita (Miles), dan CTA subscribe/like/share).
// Vertical 9:16, 720x1280, 30 fps, 2105 frames (70.15 s voice Miles 155 ->
// atempo 0.85, words.json: ~/cartoon-shorts-10/world-based-on-ratings/voice/words.json,
// 278 kata terdeteksi (naskah 281), last word "day." ends 69.86 s; pace 4.01 kata/dtk, DALAM gate).
// NARASI (yang direkam — ground truth = words.json):
// "One bad review sent her to prison. Three weeks earlier, Mia had four point
// nine stars. And in her city, stars were everything. Five stars meant respect.
// Free coffee. The best table. The front seat. One star meant the door slammed
// in your face. Mia spent her whole month's pay on a single tiny cookie. She did
// not even taste it. She just photographed it, posted it, and waited for the
// likes to lift her rating. Every morning, she traded five-star reviews with
// strangers. Every smile was rehearsed. Every thank you was a transaction. Then
// one afternoon, a waiter spilled coffee on her dress. Mia snapped at him. One
// sharp word. And the waiter tapped his phone. One star. Her rating fell like a
// stone. Four point nine. Three point one. One point two. Strangers on the street
// stared at the number above her head and stepped aside. Desperate, Mia begged
// people with high scores to save her. She went to her best friend's wedding,
// sure that important guests would lift her up again. But her boyfriend gave her
// one star. Her driver gave her one star. Even strangers at the next table gave
// her one star. At the wedding, they laughed at her dress. They laughed at her
// speech. And the stars kept falling, one after another, until the number above
// her head hit zero. Luckily, the police arrived quickly. Unluckily, they were
// not there to help. They were there to arrest her. A zero rating means prison.
// And in prison, Mia finally learned the truth. A number never knew who she was.
// It only knew what strangers thought. Subscribe, like, and share for a new true
// story every day!"
// CERITA INI FIKSI (dramatisasi fiktif seperti film pendek aslinya — satir
// distopia ala "Nosedive"; latar nyatanya: sistem rating aplikasi/kredit sosial
// memang menentukan akses orang). Tokoh Mia, pelayan, pacar, sopir, tamu, polisi
// adalah tokoh fiksi ala referensi.
// Shots timed to the voice words; camera grammar = REFERENSI Ricks Clips:
// mostly STATIS per shot + slow push-in halus + HARD CUT (tanpa dissolve).
// GAYA CAMERA 3D: tiap shot 3 lapisan (foreground + midground + background),
// min 5 sudut berbeda (low / high / OTS / three-quarter / side / top-down-ish),
// 1 signature move (S12 pushIn3d ke wajah Mia). Helper camera3d.ts dipakai
// untuk S6a (lowAngle), S7a (ots), S7b (highAngle), S9a (highAngle), S10a
// (lowAngle), S12 (pushIn3d); sisanya dolly/pushK pola template yang terbukti.
// Every visual reaction lands 0-3 frames before its word. NO camera shake
// anywhere (skill TANPA GLITCH/TANPA GETAR), except TWO deliberate 7 f impact
// kicks: f885 (bintang merah jatuh menimpa Mia) dan f1677 (rating mencapai nol).
// NOTE: whisper menulis "met" untuk "meant" (f203, f313) dan "guess" untuk
// "guests" (f1294) — naskah yang benar dipakai subtitle, bukan hasil whisper.
//
// WORLD LAYOUT (metres, y=0 ground) — HARUS SAMA dengan build.ts / cast.ts /
// world.ts (agen build/cast memakai konstanta di file ini sebagai sumber
// kebenaran tunggal):
// - Plaza: x -30..+30, z -20..+20 (ubin besar + garis nat). Rumah-rumah di tepi
//   plaza (utara z=-25, timur x=28, selatan z=25, barat x=-28). Balai kota
//   melengkung (20,0,-22) = latar pernikahan.
// - Kafe: teras di (5,0,4.5) — meja bundar + kursi + payung + stan kue.
//   Pelayan di (4,0,3.5). Mia di meja (4.7,0,4.5) — 0,3 m di barat meja
//   supaya kartu rating "4.9" tidak tertutup tiang payung (QA stills).
// - Jalan (tukar review + rating jatuh): (0,0,8).
// - Pernikahan: lengkung bunga di (16,0,-13); kursi tamu menghadap lengkung;
//   Mia memohon di (13,0,-10.5); pacar (15,0,-12); sopir (17,0,-9);
//   tamu meja sebelah (11,0,-13); polisi datang di (15,0,-7.5).
// - Sel penjara: pusat (-20.5,0,-2); jeruji menghadap timur (x=-18.4,
//   z -4..0); bangku sel di (-21.5,0,-2); Mia di (-20.5,0,-2).
// Camera safety: no tall prop within 5 m of any camera path — enforced in
// world.ts (camClear) and verified by check-clearance.py.
//
// 12 SHOT:
// S1 hook penjara (0-49): close-up Mia di balik jeruji, rating 0.0 + 1 bintang
//   merah di atas kepala, low angle, push-in (punch "prison." f49).
// S2 jalan lebar (49-344): S2a wide kota — semua orang punya bintang emas di
//   atas kepala; S2b cut f179 ("everything."): medium Mia 4.9 + 2 penonton.
// S3 kafe kue (344-553): S3a Mia memegang kue kecil mahal + HP; S3b cut f458
//   ("it."): close-up kue + HP memotret.
// S4 tukar review (553-716): S4a two-shot Mia + orang asing, dua HP; S4b cut
//   f645 ("rehearsed."): close-up HP + jempol.
// S5 insiden kopi (716-930): S5a pelayan menumpahkan kopi ke gaun Mia, Mia
//   membentak; S5b cut f866 ("word,"): pelayan mengetuk HP, SATU bintang merah
//   jatuh + kick f885.
// S6 rating jatuh (930-1147): S6a angka 4.9 -> 3.1 -> 1.2, bintang jatuh satu
//   per satu (low angle); S6b cut f1062 ("1 .2."): orang asing menatap + menjauh.
// S7 pernikahan memohon (1147-1320): S7a OTS Mia memohon ke tamu 5 bintang;
//   S7b cut f1267 ("wedding,"): high angle aula pernikahan.
// S8 tiga bintang satu (1320-1478): S8a pacar (1320-1371), S8b sopir
//   (1371-1414), S8c orang asing di meja sebelah (1414-1478).
// S9 ditertawakan + nol (1478-1677): S9a tamu menertawakan gaun + pidato Mia
//   (high angle); S9b cut f1560 ("speech,"): bintang jatuh beruntun, angka 0.0.
// S10 polisi (1677-1860): S10a polisi datang (low angle); S10b cut f1747
//   ("Unluckily,"): borgol + penangkapan.
// S11 sel tenang (1860-2010): close-up Mia di sel, wajah tenang, cahaya hangat
//   dari jendela kecil, jeruji foreground.
// S12 finale golden (2010-2105): pushIn3d ke wajah Mia tersenyum + kota golden
//   hour di belakang + end card (ENDCARD_START 2026).
//
// RIG CHECK (every script action: BISA, or "Stage it as"):
// - "One bad review sent her to prison" -> Mia di balik jeruji, rating 0.0 —
//   BISA (close-up + jeruji Fx + kartu bintang).
// - "spent her whole month's pay on a single tiny cookie" -> Mia memegang piring
//   + kue kecil + HP memotret — BISA (prop cookie Fx + phone Fx).
// - "traded five-star reviews with strangers" -> dua karakter, HP di tangan,
//   jempol ke atas — BISA (phone Fx + wave).
// - "waiter spilled coffee on her dress" -> pelayan + nampan miring + cipratan
//   kopi Fx — BISA (nampan + splash Fx).
// - "waiter tapped his phone. One star." -> pelayan mengetuk HP, kartu bintang
//   merah jatuh — BISA (Fx star jatuh, animasi + kick f885).
// - "rating fell like a stone" -> angka + bintang jatuh satu per satu — BISA
//   (Fx cards, animasi jatuh).
// - "begged people with high scores" -> Mia tangan memohon ke tamu 5 bintang —
//   BISA (pose memohon + kartu bintang emas).
// - "boyfriend gave her one star. driver gave her one star." -> pacar + sopir
//   mengetuk HP, bintang merah — BISA (dua kartu bintang, cut berurutan).
// - "they laughed at her dress" -> tamu menunjuk + tertawa — BISA (point + laugh expr).
// - "police arrived... to arrest her" -> polisi + borgol, Mia tangan di depan —
//   BISA (polisi + borgol Fx).
// - "A zero rating means prison" -> Mia duduk di sel, jeruji — BISA (sel + jeruji).
// - CTA voice over end card — BISA (end card overlay dari ENDCARD_START).
//
// TABEL KONTINUITAS (every change happens ON SCREEN in the named setup):
// - Mia: sel hook (S1) -> jalan 4.9 (S2) -> kafe kue (S3) -> tukar review (S4)
//   -> insiden kopi (S5) -> rating jatuh (S6) -> pernikahan memohon (S7) ->
//   tiga bintang satu (S8) -> ditertawakan (S9) -> ditangkap (S10) -> sel (S11)
//   -> finale (S12). Gaun: blus kuning + rok (S2-S6), gaun merah (S7-S10),
//   seragam penjara abu-abu (S1, S11, S12).
// - Rating Mia: 4.9 (S1 flashback/S2-S4) -> 3.1 (S5 akhir) -> 1.2 (S6) ->
//   0.0 (S9 akhir, S10-S12). Angka + bintang di atas kepala Mia SELALU cocok
//   dengan ratingAt(f) story.ts — cast.ts TIDAK hardcode angka.
// - Pelayan: kafe (S3, S5). Pacar + sopir: pernikahan (S7, S8). Tamu:
//   pernikahan (S7, S8, S9). Polisi: penangkapan (S10). Pengantin: lengkung (S7b).
// - HP: di tangan Mia (S3, S4), pelayan (S5), pacar + sopir (S8). Kue: di piring
//   Mia (S3). Kopi: nampan pelayan (S5). Borgol: tangan Mia (S10b).
// - Langit: siang hangat (S1-S11) -> golden hour (S12). Matahari tidak
//   melompat di tengah shot; cahaya berubah hanya saat cut.
export const FPS = 30;
export const TOTAL = 2105; // 70.15 s voice (69.86 s last word); end card overlays from f 2026
export const D0 = 0; // ground (m)
export const ENDCARD_START = 2026; // "Subscribe," 67.52 s: Subscribe + Like + Share (visual only)
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;

import { toCamFn, lowAngle, highAngle, ots, pushIn3d } from "./camera3d";

// ---------------- shared world constants (single source of truth) ----------------
export const CAFE: [number, number] = [5, 4.5];       // Mia at the café table
export const WAITER_AT: [number, number] = [4, 3.5]; // waiter by the café table
export const STREET: [number, number] = [0, 8];      // trading + falling zone
export const WEDDING_ARCH: [number, number] = [16, -13]; // flower arch
export const MIA_BEG: [number, number] = [13, -10.5];    // Mia begging at the wedding
export const BOYFRIEND_AT: [number, number] = [15, -12];
export const DRIVER_AT: [number, number] = [17, -9];
export const GUEST_TABLE: [number, number] = [11, -13];  // strangers' table
export const POLICE_AT: [number, number] = [15, -7.5];   // arrest spot
export const PRISON_CELL: [number, number] = [-20.5, -1.8]; // Mia in the cell — z=-1.8 sits HALFWAY between bars (bars every 0.4 m: -2.0/-1.6), so the "0.0" badge is never split by a bar (Kondo 5 Des gate)
export const BARS_X = -18.4; // prison bars plane (faces east, z -4..0)
export const BRIDE_AT: [number, number] = [16.0, -12.3]; // bride by the arch — inside the S7b high-angle frame (Kondo 5 Des gate: no empty hall)

// ---------------- story beats (frames at 30 fps, from words.json) ----------------
export const PRISON = 49;     // "prison." 1.64 s — hook punch word (first line)
export const EVERYTHING = 179; // "everything." 5.98 s — "...stars were everything."
export const FACE = 344;      // "face." 11.48 s — "...slammed in your face."
export const RATING1 = 553;   // "rating." 18.44 s — "...lift her rating."
export const TRANSACTION = 716; // "transaction." 23.88 s — "...was a transaction."
export const WORD = 866;      // "word," 28.86 s — "One sharp word."
export const STAR1 = 930;     // "star," 31.00 s — "One star." (the waiter's)
export const STONE = 971;     // "stone." 32.38 s — "...fell like a stone."
export const NUM12 = 1062;    // "1 .2." 35.40 s — rating reaches 1.2
export const ASIDE = 1147;    // "aside." 38.24 s — "...and stepped aside."
export const HER = 1225;      // "her." 40.84 s — "...to save her."
export const WEDDING = 1267;  // "wedding," 42.24 s — "...best friend's wedding,"
export const AGAIN = 1320;    // "again." 44.02 s — "...lift her up again."
export const BFSTAR = 1371;   // "star." 45.70 s — boyfriend's one star
export const DRSTAR = 1414;   // "star." 47.14 s — driver's one star
export const STSTAR = 1478;   // "star." 49.28 s — strangers' one star
export const DRESS = 1531;    // "dress." 51.04 s — "...at her dress."
export const SPEECH = 1564;   // "speech," 52.14 s — "...at her speech,"
export const ZERO = 1677;     // "zero." 55.92 s — "...hit zero." (+ kick)
export const QUICKLY = 1732;  // "quickly." 57.74 s — "...arrived quickly."
export const UNLUCKILY = 1747; // "Unluckily," 58.22 s — deadpan pivot
export const PRISON2 = 1860;  // "prison." 62.00 s — "A zero rating means prison."
export const THOUGHT = 2010; // "thought." 67.02 s — "...what strangers thought."
export const SUBSCRIBE = 2026; // "Subscribe," 67.52 s — CTA voice starts
export const DAY = 2096;      // "day." 69.86 s — last word

// ---------------- animated world state (0..1, no pop-in anywhere) ----------------
/** no white flash in this video (no explosion, no lightning) */
/** Flash putih 7 frame di TWIST (skill stickman-2.5d-video §5.5/§7 + QA 14 poin:
 *  "1 flash di twist" — kaget + zoom cepat). f1677 = polisi datang ("Luckily,
 *  the police arrived quickly") — S10a low angle + wajah kaget Mia + flash.
 *  Opacity 0.9 di frame pertama, memudar linear sampai 0 di frame ke-7.
 *  Overlay putih sudah terpasang di WorldBasedOnRatingsEasy.tsx
 *  ({flash > 0 && <AbsoluteFill background #ffffff opacity flash />}). */
export const FLASHES: number[] = [1677];
export const flashAt = (f: number): number => {
  for (const s of FLASHES) {
    if (f >= s && f < s + 7) return 0.9 * (1 - (f - s) / 7);
  }
  return 0;
};
/** Mia's rating (the number above her head): 4.9 until the waiter's star
 *  (f930), then 4.9 -> 3.1 -> 1.2 as the numbers are spoken (f986-1062),
 *  1.2 until the wedding avalanche (f1560), then falling to 0.0 by f1677
 *  ("zero."). Cast reads this — never hardcode the number in cast.ts. */
export const miaRatingAt = (f: number): number => {
  if (f < 986) return 4.9;
  if (f < 1003) return 4.9;
  if (f < 1021) return 3.1;
  if (f < 1037) return 3.1;
  if (f < 1062) return 1.2;
  if (f < 1560) return 1.2;
  if (f < 1677) return 1.2 * (1 - smooth((f - 1560) / 117));
  return 0;
};
/** stars falling 0 (all up) .. 1 (all down): S6a (930-1062, the numbers fall)
 *  and S9b (1560-1677, the avalanche to zero). */
export const starsFallAt = (f: number): number => {
  if (f >= 930 && f < 1062) return smooth((f - 930) / 132);
  if (f >= 1560 && f < 1677) return smooth((f - 1560) / 117);
  if (f >= 1062 && f < 1560) return 1;
  return 0;
};
/** the waiter's red star: 0 (not yet) .. 1 (slammed onto Mia): the waiter taps
 *  his phone at f885 ("tapped" 29.50 s); the star drops 885-915 and stays. */
export const redStarAt = (f: number): number => {
  if (f < 885) return 0;
  if (f < 915) return smooth((f - 885) / 30);
  return 1;
};
/** coffee spill 0 (cup upright) .. 1 (coffee all over Mia's dress): the waiter
 *  spills at f771 ("spilled" 25.70 s); the splash blooms 771-800. */
export const spillAt = (f: number): number => {
  if (f < 771) return 0;
  if (f < 800) return smooth((f - 771) / 29);
  return 1;
};
/** handcuffs 0 (off) .. 1 (on Mia's wrists): the police arrest her at f1806
 *  ("arrest" 60.20 s); the cuffs click 1806-1830. */
export const arrestAt = (f: number): number => {
  if (f < 1806) return 0;
  if (f < 1830) return smooth((f - 1806) / 24);
  return 1;
};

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
/** Mia: prison hook (S1) -> street 4.9 (S2) -> café cookie (S3) -> street trade
 *  (S4) -> café spill (S5) -> street falling (S6) -> wedding beg (S7-S9) ->
 *  arrest (S10) -> cell calm (S11-S12). Hard cuts hide repositioning. */
const MIA_X: [number, number][] = [
  [0, -20.5], [49, -20.5], [50, 0], [344, 0], [345, 4.7], [553, 4.7], [554, 0], [716, 0],
  [717, 4.7], [930, 4.7], [931, 0], [1147, 0], [1148, 13], [1677, 13], [1678, 14], [1860, 14],
  [1861, -20.5], [2105, -20.5],
];
const MIA_Z: [number, number][] = [
  [0, -1.8], [49, -1.8], [50, 4], [344, 4], [345, 4.5], [553, 4.5], [554, 8], [716, 8],
  [717, 4.5], [930, 4.5], [931, 8], [1147, 8], [1148, -10.5], [1677, -10.5], [1678, -8],
  [1860, -8], [1861, -1.8], [2105, -1.8],
];
export const miaAt = (f: number): CharState => {
  const mode = f < 49 ? "shock" : f < 344 ? "smile" : f < 553 ? "smile" : f < 716 ? "grin"
    : f < 930 ? "nervous" : f < 1147 ? "shock" : f < 1320 ? "nervous" : f < 1478 ? "shock"
    : f < 1677 ? "nervous" : f < 1860 ? "shock" : f < 2010 ? "relief" : "smile";
  return { x: lerpKeys(MIA_X, f), y: 0, z: lerpKeys(MIA_Z, f), mode };
};
/** Waiter: at the café table, S3 + S5 only. */
export const waiterAt = (_f: number): CharState => ({ x: WAITER_AT[0], y: 0, z: WAITER_AT[1], mode: "serve" });
/** Boyfriend: at the wedding, S7b + S8a. */
export const boyfriendAt = (_f: number): CharState => ({ x: BOYFRIEND_AT[0], y: 0, z: BOYFRIEND_AT[1], mode: "tap" });
/** Driver: at the wedding, S8b. */
export const driverAt = (_f: number): CharState => ({ x: DRIVER_AT[0], y: 0, z: DRIVER_AT[1], mode: "tap" });
/** Police officers: two, arrive S10a, arrest S10b. */
export const policeAt = (k: number): CharState =>
  k === 0 ? { x: 16, y: 0, z: -7, mode: "arrest" } : { x: 17.2, y: 0, z: -6.2, mode: "arrest" };
/** Bride: by the flower arch, S7b only. */
export const brideAt = (_f: number): CharState => ({ x: BRIDE_AT[0], y: 0, z: BRIDE_AT[1], mode: "smile" });
/** Seated wedding guests (static, S7b-S9). */
export const guestSeatAt = (k: number): CharState => {
  const seats: [number, number][] = [[11, -13], [12.5, -13.5], [18.5, -12], [19.5, -10.5], [10.5, -11]];
  const [x, z] = seats[k % seats.length];
  return { x, y: 0, z, mode: "sit" };
};

// ---------------- shots ----------------
export type Light = "day" | "golden" | "night" | "silver";
export type Crowd = "hook" | "street" | "cafe" | "trade" | "spill" | "falling" | "wedding" | "onestar" | "laugh" | "police" | "cell" | "finale";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 49, light: "day", crowd: "hook", tau: (t) => t },        // hook: STOP SCROLL — Mia di balik jeruji, 0.0
  { id: 2, a: 49, b: 344, light: "day", crowd: "street", tau: (t) => t },    // wide jalan kota, bintang emas di atas kepala
  { id: 3, a: 344, b: 553, light: "day", crowd: "cafe", tau: (t) => t },     // kafe: kue kecil mahal + HP memotret
  { id: 4, a: 553, b: 716, light: "day", crowd: "trade", tau: (t) => t },    // tukar review di jalan
  { id: 5, a: 716, b: 930, light: "day", crowd: "spill", tau: (t) => t },    // kopi tumpah + satu bintang merah (kick f885)
  { id: 6, a: 930, b: 1147, light: "day", crowd: "falling", tau: (t) => t },  // rating jatuh 4.9 -> 3.1 -> 1.2
  { id: 7, a: 1147, b: 1320, light: "day", crowd: "wedding", tau: (t) => t }, // memohon di pernikahan
  { id: 8, a: 1320, b: 1478, light: "day", crowd: "onestar", tau: (t) => t }, // pacar, sopir, orang asing: satu bintang
  { id: 9, a: 1478, b: 1677, light: "day", crowd: "laugh", tau: (t) => t },   // ditertawakan + bintang jatuh ke nol
  { id: 10, a: 1677, b: 1860, light: "day", crowd: "police", tau: (t) => t }, // polisi datang + borgol
  { id: 11, a: 1860, b: 2010, light: "day", crowd: "cell", tau: (t) => t },   // sel tenang, cahaya hangat
  { id: 12, a: 2010, b: TOTAL, light: "golden", crowd: "finale", tau: (t) => t }, // golden hour + end card
];
/** HARD CUT semua (gaya referensi Ricks Clips): tanpa dissolve. XFADE kosong. */
export const XFADE: Record<number, number> = {};

export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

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

// ---- framings: tiap shot memakai ruang 3D — foreground + midground +
// background jelas, arah kamera BERVARIASI, JANGAN dua shot berurutan dari
// sudut yang sama (aturan 30°: geser ≥30° ATAU ganti 2 ukuran).
// CATATAN 9:16: horizontal half-fov cuma ~12° di fov 40 — karakter HARUS
// dekat garis pandang (look = posisi karakter). Semua kamera dihitung supaya
// kaki karakter utuh.
// S1 hook — low angle dari timur sel: kamera di timur jeruji (x=-16.4), Mia
// BESAR di balik jeruji (jeruji = foreground), rating 0.0 di atas kepala.
// Kondo 5 Des gate: Mia 65-70% tinggi frame — ukur stills v2: 59% di fov 44,
// jadi fov 44 -> 40 (65%). Badge "0.0" tidak terbelah jeruji (z=-1,8 di celah).
const S1a = (f: number) => dolly([-16.4, 1.25, -1.9], [-20.5, 1.4, -1.8], pushK(f, 0, 0.0022), { fov: 40 });
// S2: jalan lebar — S2a dari tenggara atas (toko + kafe + pohon latar, Mia +
// keramaian di tengah); S2b cut f=179: medium 3/4 Mia + 2 penonton, geser ~60°.
const S2a = (f: number) => dolly([16, 6.0, 18], [0, 1.8, 2], pushK(f, 49, 0.0012), { fov: 50 });
const S2b = (f: number) => dolly([4.5, 1.9, 9.5], [0.5, 1.2, 4.5], pushK(f, 179, 0.0015), { fov: 44 });
// S3: kafe — S3a 3/4 dari tenggara (Mia di meja, kue + HP, payung kafe di
// latar); S3b cut f=458 ("it."): close-up kue + HP.
const S3a = (f: number) => dolly([8.8, 1.9, 8.2], [5, 1.1, 4.5], pushK(f, 344, 0.0015), { fov: 44 });
const S3b = (f: number) => dolly([2.6, 1.6, 6.8], [5, 1.0, 4.5], pushK(f, 458, 0.0018), { fov: 48 });
// S4: tukar review — S4a two-shot dari tenggara (Mia + orang asing, dua HP);
// S4b cut f=645: close-up HP + jempol.
const S4a = (f: number) => dolly([4.2, 1.9, 12.5], [0.9, 1.2, 8.2], pushK(f, 553, 0.0015), { fov: 42 });
const S4b = (f: number) => dolly([2.4, 1.5, 10.4], [0.9, 1.1, 8.2], pushK(f, 645, 0.0018), { fov: 48 });
// S5: insiden kopi — S5a 3/4 dari tenggara (pelayan + Mia, nampan miring,
// kopi tumpah); S5b cut f=866 ("word,"): MEDIUM dua orang dari barat-daya
// (pelayan mengetuk HP + Mia di kanan, bintang merah jatuh ke kepala Mia —
// kamera HARUS memuat keduanya, 9:16 sempit: jangan close-up satu orang).
const S5a = (f: number) => dolly([8.8, 1.8, 7.6], [4.5, 1.1, 4], pushK(f, 716, 0.0015), { fov: 44 });
const S5b = (f: number) => dolly([1.8, 1.9, 7.2], [4.5, 1.2, 4.0], pushK(f, 866, 0.002), { fov: 44 });
// S6: rating jatuh — S6a LOW ANGLE (camera3d lowAngle): kamera rendah mendongak
// ke Mia, bintang-bintang jatuh di langit di atasnya; S6b cut f=1062: orang
// asing menatap + menjauh (medium, geser ~50°).
const S6a = toCamFn(lowAngle([0, 0, 8], 4.6, 1.1, { azDeg: 25, lookY: 1.6, fov: 44 }), 930, 132);
const S6b = (f: number) => dolly([5.2, 2.0, 12.2], [-1, 1.2, 8.5], pushK(f, 1062, 0.0015), { fov: 42 });
// S7: pernikahan — S7a OTS (camera3d ots): lensa di belakang bahu Mia, menatap
// tamu 5 bintang; S7b cut f=1267: HIGH ANGLE (camera3d highAngle) aula
// pernikahan + lengkung bunga.
const S7a = toCamFn(ots([13.8, 0, -12.5], "right", { shoulderPos: [13, 0, -10.5], behind: 2.5, shoulderOff: 0.25, eyeH: 1.7, lookY: 1.2, fov: 42 }), 1147, 120);
const S7b = toCamFn(highAngle([14, 0, -11], 9, 4.5, { azDeg: 30, lookY: 0.8, fov: 50 }), 1267, 53);
// S8: tiga bintang satu — S8a pacar (3/4 dari timur, look TEPAT di pacar —
// look lama 1 m meleset, pacar terpotong di tepi 9:16), S8b sopir (3/4 dari
// utara, look TEPAT di sopir + look y 1,5 supaya kepala 2,16 m tidak
// terpotong atas), S8c orang asing di meja sebelah (medium dari selatan).
const S8a = (f: number) => dolly([17.6, 1.9, -8.4], [15, 1.4, -12], pushK(f, 1320, 0.0015), { fov: 44 });
const S8b = (f: number) => dolly([18.2, 1.9, -12.6], [17, 1.5, -9], pushK(f, 1371, 0.0015), { fov: 44 });
const S8c = (f: number) => dolly([11.2, 1.9, -9.6], [11.2, 1.4, -13], pushK(f, 1414, 0.0015), { fov: 44 });
// S9: ditertawakan — S9a HIGH ANGLE (camera3d highAngle): tamu menatap ke bawah
// ke Mia; S9b cut f=1560 ("speech,"): close-up Mia, bintang jatuh beruntun,
// angka di atas kepala mencapai 0.0.
const S9a = toCamFn(highAngle([13.5, 0, -10.5], 7, 3.5, { azDeg: 30, lookY: 0.8, fov: 44 }), 1478, 82);
const S9b = (f: number) => dolly([15.2, 1.7, -8.2], [13.5, 1.65, -10.5], pushK(f, 1560, 0.002), { fov: 48 });
// S10: polisi — S10a LOW ANGLE (camera3d lowAngle): polisi menjulang; S10b cut
// f=1747 ("Unluckily,"): close-up borgol + penangkapan.
const S10a = toCamFn(lowAngle([15, 0, -7.5], 5, 1.0, { azDeg: 90, lookY: 1.3, fov: 42 }), 1677, 70);
const S10b = (f: number) => dolly([16.6, 1.7, -5.2], [14.6, 1.1, -8], pushK(f, 1747, 0.0018), { fov: 46 });
// S11: sel tenang — close-up Mia dari timur-laut (sudut beda dari S1 yang dari
// timur lurus): jeruji foreground kiri, cahaya hangat dari jendela kecil.
// Kondo 5 Des gate: Mia 60-70% — ukur stills v2: 52,5% di fov 44, jadi
// fov 44 -> 38 (62%). Sightline memotong bidang jeruji di z=-0,6 = celah
// (badge "0.0" tidak terbelah).
const S11a = (f: number) => dolly([-17.0, 1.45, 0.2], [-20.5, 1.35, -1.8], pushK(f, 1860, 0.0006), { fov: 38 });
// S12: finale golden — SIGNATURE MOVE (camera3d pushIn3d): push-in pelan ke
// wajah Mia tersenyum, kota golden hour di belakang, end card overlay.
// NOTE: d1 3.2 DICOBA lalu DIBATALKAN (5 Des ~02:00 WIB) — clearance FAIL:
// kamera akhir 0,45 m dari jeruji + 1,41 m dari atap sel. 4.6→3.6 LULUS
// clearance; Mia di akhir push ~65% tinggi frame (lolos gerbang 60-70%).
// NOTE 2 (stills v2, 5 Des ~02:30 WIB): az 55 MENEMBUS WAJAH Mia dengan jeruji
// (sightline memotong bidang jeruji di z=-0,33, cuma 0,07 m dari jeruji -0,4).
// az 55 -> 60: sightline memotong di z=-0,59 = celah jeruji (jeruji membingkai
// wajah, bukan menembusnya — jeruji terdekat 9,4 derajat dari tengah frame).
// az 53 DICOBA lalu DIBATALKAN: wajah bersih, TAPI clearance FAIL atap sel
// 1,36 m (< 1,5). az 60: atap sel 1,62 m LULUS. lookY tetap 1,35 (lookY 1,5
// juga bikin atap sel FAIL) — badge "0.0" terpotong tepi atas di akhir
// push-in, tapi itu sudah begitu sejak desain awal v1 (fokus S12 = senyum Mia
// + end card, badge sudah tampil penuh sepanjang video + awal S12).
const S12a = toCamFn(pushIn3d([-20.5, 0, -1.8], 4.6, 3.6, 3.2, { azDeg: 60, elevDeg: 6, lookY: 1.35, fov: 40 }), 2010, 95);

const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: S1a }],
  2: [
    { f: 49, s: S2a },
    { f: 179, cut: true, s: S2b },
  ],
  3: [
    { f: 344, s: S3a },
    { f: 458, cut: true, s: S3b },
  ],
  4: [
    { f: 553, s: S4a },
    { f: 645, cut: true, s: S4b },
  ],
  5: [
    { f: 716, s: S5a },
    { f: 866, cut: true, s: S5b },
  ],
  6: [
    { f: 930, s: S6a },
    { f: 1062, cut: true, s: S6b },
  ],
  7: [
    { f: 1147, s: S7a },
    { f: 1267, cut: true, s: S7b },
  ],
  8: [
    { f: 1320, s: S8a },
    { f: 1371, cut: true, s: S8b },
    { f: 1414, cut: true, s: S8c },
  ],
  9: [
    { f: 1478, s: S9a },
    { f: 1560, cut: true, s: S9b },
  ],
  10: [
    { f: 1677, s: S10a },
    { f: 1747, cut: true, s: S10b },
  ],
  11: [{ f: 1860, s: S11a }],
  12: [{ f: 2010, s: S12a }],
};

// impact kicks: f885 bintang merah jatuh menimpa Mia ("tapped"), f1677 rating
// mencapai nol ("zero."). Decay 7 f. Tidak ada shake lain di mana pun.
const KICKS: [number, number][] = [[885 / FPS, 0.7], [1677 / FPS, 1.0]];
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
  if (!a) return c;
  const d: V3 = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]];
  const L = Math.hypot(...d), h = Math.hypot(d[0], d[2]) || 1;
  const m = (3 / 640) * Math.tan((c.fov * Math.PI) / 360) * L * a;
  return { ...c, look: [c.look[0] - (d[2] / h) * m, c.look[1] + 0.6 * m, c.look[2] + (d[0] / h) * m], roll: c.roll + a * 0.004 };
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
/** No foreground kits: the prison bars are world props (build.ts), not a kit. */
export const FOREGROUND: Fg[] = [];
